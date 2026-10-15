import { logger } from '../../logger.js';
import { fetchOpenAIApiKey, supabase } from '../../supabase.js';
import { HttpError } from '../meta/httpError.js';

/**
 * Qual chave da OpenAI cada conta usa.
 *
 * Padrão: a chave global do super admin (SAAS_Config_IA id=1), com consumo
 * medido em créditos. Se o plano da conta tem "iaChaveCliente" = true, a conta
 * usa a chave que cadastrou em Configurações (SAAS_Contas_Config_IA) e fica sem
 * limite de créditos (planoQntCreditos sai nulo em vw_Contas_Com_Plano).
 * Nesse caso a chave do admin NUNCA é usada como reserva: sem chave cadastrada,
 * a IA da conta não roda.
 */

const TTL_MS = 60_000;
const ADMIN_TTL_MS = 5 * 60_000;
const cache = new Map();
let adminCache = null;
let avisouSemColuna = false;

export const MSG_CHAVE_CLIENTE_AUSENTE =
  'Seu plano usa a sua própria chave de IA. Cadastre a API key da OpenAI em Configurações > Inteligência Artificial.';

export class ChaveIaClienteAusenteError extends HttpError {
  constructor(contaId) {
    super(MSG_CHAVE_CLIENTE_AUSENTE, 400);
    this.name = 'ChaveIaClienteAusenteError';
    this.code = 'CHAVE_IA_CLIENTE_AUSENTE';
    this.contaId = contaId || null;
  }
}

async function chaveAdmin() {
  if (adminCache && adminCache.expira > Date.now()) return adminCache.valor;
  const valor = await fetchOpenAIApiKey();
  adminCache = { valor, expira: Date.now() + ADMIN_TTL_MS };
  return valor;
}

/** true quando o plano da conta manda usar a chave do próprio cliente. */
export async function planoUsaChaveCliente(contaId) {
  if (!contaId) return false;
  const { data, error } = await supabase
    .from('vw_Contas_Com_Plano')
    .select('iaChaveCliente')
    .eq('id', contaId)
    .maybeSingle();

  if (error) {
    // Banco ainda sem o SQL novo do setup: segue tudo na chave do admin.
    if (error.code === '42703' || /iaChaveCliente/.test(error.message || '')) {
      if (!avisouSemColuna) {
        avisouSemColuna = true;
        logger.warn('Coluna iaChaveCliente ausente — rode o SQL do setup. Usando a chave de IA do admin.');
      }
      return false;
    }
    throw new Error(`Erro ao buscar plano da conta ${contaId}: ${error.message}`);
  }
  return data?.iaChaveCliente === true;
}

async function buscarChaveDaConta(contaId) {
  const { data, error } = await supabase
    .from('SAAS_Contas_Config_IA')
    .select('apikey')
    .eq('contaId', contaId)
    .maybeSingle();
  if (error) throw new Error(`Erro ao buscar a chave de IA da conta: ${error.message}`);
  return String(data?.apikey ?? '').trim() || null;
}

/**
 * Chave que a conta deve usar agora.
 * @returns {Promise<{ apiKey: string, chaveCliente: boolean }>}
 * @throws {ChaveIaClienteAusenteError} plano com chave do cliente e nenhuma cadastrada
 */
export async function resolverChaveIa(contaId) {
  if (!contaId) return { apiKey: await chaveAdmin(), chaveCliente: false };

  const cached = cache.get(contaId);
  let info = cached && cached.expira > Date.now() ? cached.valor : null;
  if (!info) {
    const chaveCliente = await planoUsaChaveCliente(contaId);
    info = { chaveCliente, apiKey: chaveCliente ? await buscarChaveDaConta(contaId) : null };
    cache.set(contaId, { valor: info, expira: Date.now() + TTL_MS });
  }

  if (!info.chaveCliente) return { apiKey: await chaveAdmin(), chaveCliente: false };
  if (!info.apiKey) throw new ChaveIaClienteAusenteError(contaId);
  return { apiKey: info.apiKey, chaveCliente: true };
}

/** Só a string da chave (atalho para as rotas). */
export async function chaveIaDaConta(contaId) {
  return (await resolverChaveIa(contaId)).apiKey;
}

export function limparCacheChaveIa(contaId) {
  if (contaId) cache.delete(contaId);
  else cache.clear();
}

function finalDaChave(apikey) {
  const chave = String(apikey || '');
  return chave.length > 8 ? `...${chave.slice(-4)}` : null;
}

/** Para a tela de Configurações: nunca devolve a chave, só os últimos dígitos. */
export async function statusChaveConta(contaId) {
  const iaChaveCliente = await planoUsaChaveCliente(contaId);
  if (!iaChaveCliente) return { iaChaveCliente: false, configurada: false, final: null };
  const apikey = await buscarChaveDaConta(contaId);
  return { iaChaveCliente: true, configurada: Boolean(apikey), final: finalDaChave(apikey) };
}

/** Confere a chave na OpenAI antes de salvar (lista de modelos não gasta tokens). */
async function validarNaOpenAi(apikey) {
  let res;
  try {
    res = await fetch('https://api.openai.com/v1/models', {
      headers: { Authorization: `Bearer ${apikey}` },
      signal: AbortSignal.timeout(15_000),
    });
  } catch (error) {
    throw new HttpError(`Não foi possível falar com a OpenAI: ${error.message}`, 502);
  }
  if (res.status === 401) throw new HttpError('A OpenAI recusou essa API key (inválida ou revogada).', 400);
  if (!res.ok) {
    const json = await res.json().catch(() => null);
    throw new HttpError(`OpenAI respondeu ${res.status}: ${json?.error?.message || 'erro desconhecido'}`, 400);
  }
}

/** Salva (ou remove, com apikey vazia) a chave da conta. Só para planos com chave do cliente. */
export async function salvarChaveConta(contaId, apikeyBruta) {
  if (!contaId) throw new HttpError('contaId é obrigatório', 400);
  if (!(await planoUsaChaveCliente(contaId))) {
    throw new HttpError('O plano desta conta usa a IA do sistema; não é possível cadastrar uma chave própria.', 403);
  }

  const apikey = String(apikeyBruta ?? '').trim();
  if (apikey) {
    if (!/^sk-[\w-]{20,}$/.test(apikey)) {
      throw new HttpError('API key inválida. A chave da OpenAI começa com "sk-".', 400);
    }
    await validarNaOpenAi(apikey);
  }

  const { error } = await supabase
    .from('SAAS_Contas_Config_IA')
    .upsert(
      { contaId, tipoIA: 'openai', apikey: apikey || null, updated_at: new Date().toISOString() },
      { onConflict: 'contaId' },
    );
  if (error) throw new HttpError(`Erro ao salvar a chave de IA: ${error.message}`, 500);

  limparCacheChaveIa(contaId);
  logger.info('[config-ia-conta] chave da conta atualizada', { contaId, removida: !apikey });
  return { ok: true, iaChaveCliente: true, configurada: Boolean(apikey), final: finalDaChave(apikey) };
}
