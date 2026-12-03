import { getEvolutionConfig } from '../../config.js';
import { logger } from '../../logger.js';
import { resolveProvedorApi } from '../../provedorApi.js';
import { fetchConfigUazapi, supabase } from '../../supabase.js';
import { HttpError } from '../meta/httpError.js';

const TIMEOUT_MS = 15_000;

function semBarraFinal(url) {
  return String(url || '').trim().replace(/\/+$/, '');
}

/** Mesmo critério das telas (HubLabelApi): provedorApi ou nome "uazapi-...". */
function provedorDaConexao(cx) {
  const provedor = resolveProvedorApi(cx);
  if (provedor !== 'evolution') return provedor;
  return String(cx.instanceName || '').toLowerCase().startsWith('uazapi-') ? 'uazapi' : 'evolution';
}

async function chamar(url, init) {
  const res = await fetch(url, { ...init, signal: AbortSignal.timeout(TIMEOUT_MS) });
  const corpo = await res.text().catch(() => '');
  return { ok: res.ok, status: res.status, corpo: corpo.slice(0, 300) };
}

/** 404: a instância já não existe no servidor — conta como removida. */
const removida = (r) => r.ok || r.status === 404;

async function excluirEvolution(cx, { baseUrl, apiKeyGlobal }) {
  const base = semBarraFinal(cx.urlApi) || baseUrl;
  if (!base) throw new Error('URL da Evolution não configurada');
  const nome = encodeURIComponent(cx.instanceName);
  const headers = { apikey: apiKeyGlobal || cx.Apikey || '' };
  // Desconecta o WhatsApp antes de apagar; falha no logout (ex.: já desconectada) não impede o delete.
  await chamar(`${base}/instance/logout/${nome}`, { method: 'DELETE', headers }).catch(() => null);
  const r = await chamar(`${base}/instance/delete/${nome}`, { method: 'DELETE', headers });
  if (!removida(r)) throw new Error(`Evolution HTTP ${r.status}: ${r.corpo}`);
}

async function excluirUazapi(cx, { uazapiUrl }) {
  const base = semBarraFinal(cx.urlApi) || uazapiUrl;
  if (!base) throw new Error('URL da UazAPI não configurada');
  if (!cx.Apikey) throw new Error('Conexão sem token da UazAPI');
  const headers = { token: cx.Apikey, 'Content-Type': 'application/json' };
  await chamar(`${base}/instance/disconnect`, { method: 'POST', headers, body: '{}' }).catch(() => null);
  const r = await chamar(`${base}/instance`, { method: 'DELETE', headers });
  if (!removida(r)) throw new Error(`UazAPI HTTP ${r.status}: ${r.corpo}`);
}

/**
 * Antes de apagar uma conta: desconecta e exclui no servidor (Evolution / UazAPI) as
 * instâncias de todas as conexões dela. Conexões da API oficial (Meta) não têm instância
 * a apagar e são apenas listadas. Não mexe no banco: a exclusão em cascata
 * (f_admin_excluir_conta_cascade) apaga as linhas de SAAS_Conexões depois.
 */
export async function excluirConexoesConta(contaId) {
  const id = String(contaId ?? '').trim();
  if (!id) throw new HttpError('contaId é obrigatório', 400);

  const { data: conexoes, error } = await supabase
    .from('SAAS_Conexões')
    .select('id, instanceName, Apikey, apiOficial, provedorApi, urlApi')
    .eq('contaId', id);
  if (error) throw new HttpError(`Erro ao buscar conexões da conta: ${error.message}`, 500);

  const { evolutionBaseUrl, evolutionApiKey } = getEvolutionConfig();
  let uazapiUrl = null;
  const precisaUazapi = (conexoes || []).some((cx) => provedorDaConexao(cx) === 'uazapi' && !cx.urlApi);
  if (precisaUazapi) {
    uazapiUrl = semBarraFinal((await fetchConfigUazapi().catch(() => null))?.url) || null;
  }

  const resultado = { excluidas: [], oficiais: [], falhas: [] };
  for (const cx of conexoes || []) {
    const provedor = provedorDaConexao(cx);
    const item = { id: cx.id, instanceName: cx.instanceName || null, provedor };
    if (provedor === 'oficial') {
      resultado.oficiais.push(item);
      continue;
    }
    if (!cx.instanceName) {
      resultado.falhas.push({ ...item, erro: 'Conexão sem instanceName' });
      continue;
    }
    try {
      if (provedor === 'uazapi') await excluirUazapi(cx, { uazapiUrl });
      else await excluirEvolution(cx, { baseUrl: evolutionBaseUrl, apiKeyGlobal: evolutionApiKey });
      resultado.excluidas.push(item);
    } catch (err) {
      resultado.falhas.push({ ...item, erro: err?.message || String(err) });
    }
  }

  logger.info('[excluir-conta] instâncias das conexões', {
    contaId: id,
    excluidas: resultado.excluidas.length,
    oficiais: resultado.oficiais.length,
    falhas: resultado.falhas,
  });
  return resultado;
}
