import { createClient } from '@supabase/supabase-js';
import ws from 'ws';
import { config } from './config.js';
import { addBrazilMobileNine, normalizePhone, removeBrazilMobileNine } from './phone.js';
import { createUazapiClient } from './uazapi/client.js';

/**
 * Chaves novas do Supabase (sb_secret_*) não são JWT.
 * Se forem enviadas em Authorization: Bearer, o PostgREST retorna "Invalid API key".
 * Legacy service_role (eyJ...) continua usando Bearer normalmente.
 */
function createSupabaseFetch() {
  const { supabaseServiceRoleKey: key, supabaseKeyType: keyType } = config;

  return async (input, init = {}) => {
    const headers = new Headers(init.headers ?? {});
    headers.set('apikey', key);

    if (keyType === 'legacy_jwt') {
      headers.set('Authorization', `Bearer ${key}`);
    } else {
      headers.delete('Authorization');
    }

    return fetch(input, { ...init, headers });
  };
}

export const supabase = createClient(config.supabaseUrl, config.supabaseServiceRoleKey, {
  auth: {
    autoRefreshToken: false,
    persistSession: false,
  },
  realtime: {
    transport: ws,
  },
  global: {
    fetch: createSupabaseFetch(),
  },
});

export function getSupabaseKeyInfo() {
  return {
    keyType: config.supabaseKeyType,
    url: config.supabaseUrl.replace(/^(https:\/\/)([^.]+).*/, '$1$2***'),
  };
}

export async function validateSupabaseConnection() {
  if (config.supabaseKeyType === 'sb_publishable') {
    throw new Error(
      'SUPABASE_SERVICE_ROLE_KEY parece ser publishable (sb_publishable_). Use a secret key (sb_secret_) ou a service_role legada (eyJ...).',
    );
  }

  const { error } = await supabase.from('SAAS_Disparos').select('id').limit(1);

  if (!error) return;

  const message = String(error.message).toLowerCase();

  if (message.includes('invalid api key') || message.includes('invalid jwt')) {
    throw new Error(
      'Falha de autenticação no Supabase. Confira SUPABASE_URL e SUPABASE_SERVICE_ROLE_KEY do mesmo projeto. ' +
        'Aceito: service_role legada (eyJ...) ou secret key nova (sb_secret_...).',
    );
  }

  throw new Error(`Falha ao conectar no Supabase: ${error.message}`);
}

function mapSupabaseError(error, context) {
  const message = String(error.message).toLowerCase();

  if (message.includes('invalid api key') || message.includes('invalid jwt')) {
    return new Error(
      `${context}: autenticação Supabase inválida. Verifique URL + service_role (eyJ...) ou sb_secret_...`,
    );
  }

  return new Error(`${context}: ${error.message}`);
}

export class ContaBloqueadaError extends Error {
  constructor(contaId) {
    super(`Conta ${contaId || 'desconhecida'} bloqueada`);
    this.name = 'ContaBloqueadaError';
    this.code = 'CONTA_BLOQUEADA';
    this.contaId = contaId || null;
  }
}

/** status=true e a unica condicao que libera processamento operacional. */
export async function isContaAtiva(contaId) {
  if (!contaId) return false;

  const { data, error } = await supabase
    .from('SAAS_Contas')
    .select('status')
    .eq('id', contaId)
    .maybeSingle();

  if (error) throw mapSupabaseError(error, `Erro ao verificar status da conta ${contaId}`);
  return data?.status === true;
}

export async function assertContaAtiva(contaId) {
  if (!(await isContaAtiva(contaId))) throw new ContaBloqueadaError(contaId);
}

export async function fetchContasAtivas(contaIds) {
  const ids = [...new Set((contaIds || []).filter(Boolean))];
  if (!ids.length) return new Set();

  const { data, error } = await supabase
    .from('SAAS_Contas')
    .select('id')
    .in('id', ids)
    .eq('status', true);

  if (error) throw mapSupabaseError(error, 'Erro ao buscar contas ativas');
  return new Set((data || []).map((row) => row.id));
}

const INACTIVE_DISPARO = new Set(['pausado', 'cancelado', 'finalizado']);
/** Após o horário agendado, ainda processa por até 7 dias (antes: 1 dia — campanhas atrasadas ficavam pending para sempre). */
const AGENDAMENTO_TOLERANCIA_MS = 7 * 24 * 60 * 60 * 1000;

/** StatusDisparo e TipoDisparo: comparação case insensitive */
export function isDisparoInactive(statusDisparo) {
  return INACTIVE_DISPARO.has(String(statusDisparo || '').toLowerCase());
}

export function isDisparoApiOficial(tipoDisparo) {
  return String(tipoDisparo || '').toLowerCase() === 'apioficial';
}

export function isDisparoEmail(tipoDisparo) {
  return String(tipoDisparo || '').toLowerCase() === 'email';
}

export function isDisparoScheduledForFuture(dataAgendamento) {
  if (!dataAgendamento) return false;
  return new Date(dataAgendamento).getTime() > Date.now();
}

/** Ignora se DataAgendamento passou há mais de 7 dias */
export function isDisparoAgendamentoExpirado(dataAgendamento) {
  if (!dataAgendamento) return false;
  return new Date(dataAgendamento).getTime() < Date.now() - AGENDAMENTO_TOLERANCIA_MS;
}

export function isDisparoEligible(disparo) {
  if (!disparo) return false;
  if (!isDisparoApiOficial(disparo.TipoDisparo)) return false;
  if (isDisparoInactive(disparo.StatusDisparo)) return false;
  if (isDisparoScheduledForFuture(disparo.DataAgendamento)) return false;
  if (isDisparoAgendamentoExpirado(disparo.DataAgendamento)) return false;
  return true;
}

export function isDisparoEmailEligible(disparo) {
  if (!disparo) return false;
  if (!isDisparoEmail(disparo.TipoDisparo)) return false;
  if (isDisparoInactive(disparo.StatusDisparo)) return false;
  if (isDisparoScheduledForFuture(disparo.DataAgendamento)) return false;
  if (isDisparoAgendamentoExpirado(disparo.DataAgendamento)) return false;
  return true;
}

/**
 * Busca só API Oficial ativos no banco (evita o limite ~1000 do PostgREST
 * que, sem filtro, devolvia os disparos mais antigos e ignorava campanhas novas).
 */
export async function fetchActiveDisparoIds() {
  const { data, error } = await supabase
    .from('SAAS_Disparos')
    .select('id, contaId, StatusDisparo, TipoDisparo, DataAgendamento')
    .ilike('TipoDisparo', 'apioficial')
    .in('StatusDisparo', ['Aguardando', 'Em andamento'])
    .order('id', { ascending: false })
    .limit(1000);

  if (error) throw mapSupabaseError(error, 'Erro ao buscar disparos ativos');

  const contasAtivas = await fetchContasAtivas((data ?? []).map((disparo) => disparo.contaId));
  return (data ?? [])
    .filter((disparo) => contasAtivas.has(disparo.contaId) && isDisparoEligible(disparo))
    .map((disparo) => disparo.id);
}

export async function fetchActiveEmailDisparoIds() {
  const { data, error } = await supabase
    .from('SAAS_Disparos')
    .select('id, contaId, StatusDisparo, TipoDisparo, DataAgendamento')
    .ilike('TipoDisparo', 'email')
    .in('StatusDisparo', ['Aguardando', 'Em andamento'])
    .order('id', { ascending: false })
    .limit(1000);

  if (error) throw mapSupabaseError(error, 'Erro ao buscar disparos de e-mail ativos');

  const contasAtivas = await fetchContasAtivas((data ?? []).map((disparo) => disparo.contaId));
  return (data ?? [])
    .filter((disparo) => contasAtivas.has(disparo.contaId) && isDisparoEmailEligible(disparo))
    .map((disparo) => disparo.id);
}

export async function fetchPendingDetails(disparoIds, limit = 1) {
  if (!disparoIds.length) return [];

  const nowIso = new Date().toISOString();
  const { data, error } = await supabase
    .from('SAAS_Detalhes_Disparos')
    .select('id, idDisparo, idContato, Mensagem, idConexao, Status, KeyRedis, respostaHttp, Payload')
    .eq('Status', 'pending')
    .in('idDisparo', disparoIds)
    // create_disparo_oficial grava dataEnvio (= schedule ou now+2min); respeitar antes de enviar.
    .or(`dataEnvio.is.null,dataEnvio.lte."${nowIso}"`)
    .order('id', { ascending: true })
    .limit(limit);

  if (error) throw mapSupabaseError(error, 'Erro ao buscar detalhes pending');
  return data ?? [];
}

export async function fetchDisparo(idDisparo) {
  const { data, error } = await supabase
    .from('SAAS_Disparos')
    .select('id, contaId, StatusDisparo, TipoDisparo, DataAgendamento, mostrarMensagem')
    .eq('id', idDisparo)
    .maybeSingle();

  if (error) throw mapSupabaseError(error, `Erro ao buscar disparo ${idDisparo}`);
  return data;
}

export async function claimDetail(detailId) {
  const { data, error } = await supabase
    .from('SAAS_Detalhes_Disparos')
    .update({ Status: 'processing' })
    .eq('id', detailId)
    .eq('Status', 'pending')
    .select('id, idDisparo, idContato, Mensagem, idConexao, Status, KeyRedis, respostaHttp, Payload')
    .maybeSingle();

  if (error) throw mapSupabaseError(error, `Erro ao claim do detalhe ${detailId}`);
  return data;
}

export async function releaseDetail(detailId) {
  const { error } = await supabase
    .from('SAAS_Detalhes_Disparos')
    .update({ Status: 'pending' })
    .eq('id', detailId)
    .eq('Status', 'processing');

  if (error) throw mapSupabaseError(error, `Erro ao liberar detalhe ${detailId}`);
}

export async function fetchConexao(idConexao) {
  const { data, error } = await supabase
    .from('SAAS_Conexões')
    .select('id, apiOficial, access_token, phone_number_id, waba_id, NomeConexao, contaId')
    .eq('id', idConexao)
    .maybeSingle();

  if (error) throw mapSupabaseError(error, `Erro ao buscar conexão ${idConexao}`);
  return data;
}

export async function fetchContato(idContato) {
  const { data, error } = await supabase
    .from('SAAS_Contatos')
    .select('id, telefone, nome, email, variaveis, contaId, validado')
    .eq('id', idContato)
    .maybeSingle();

  if (error) throw mapSupabaseError(error, `Erro ao buscar contato ${idContato}`);
  return data;
}

export async function fetchContatoValoresCampos(idContato) {
  const { data, error } = await supabase
    .from('SAAS_Valores_Campos_Personalizados')
    .select('idCampo, valor')
    .eq('idContato', idContato);

  if (error) throw mapSupabaseError(error, `Erro ao buscar campos do contato ${idContato}`);
  return data ?? [];
}

export async function fetchCamposPersonalizados(contaId) {
  if (!contaId) return [];

  const { data, error } = await supabase
    .from('SAAS_Campos_Personalizados')
    .select('id, nome, tipo')
    .eq('contaId', contaId);

  if (error) throw mapSupabaseError(error, `Erro ao buscar campos personalizados da conta ${contaId}`);
  return data ?? [];
}

export async function fetchTemplateMeta(templateId) {
  const { data, error } = await supabase
    .from('SAAS_Templates_Meta')
    .select('id, nome, idioma, status, categoria, conexaoId, componentes, variaveisCampos, metaTemplateId')
    .eq('id', templateId)
    .maybeSingle();

  if (error) throw mapSupabaseError(error, `Erro ao buscar template ${templateId}`);
  return data;
}

export async function markDetailSent(detailId, { statusHttp, respostaHttp }) {
  const { error } = await supabase
    .from('SAAS_Detalhes_Disparos')
    .update({
      Status: 'sent',
      statusHttp: String(statusHttp),
      mensagemErro: null,
      respostaHttp,
      dataEnvio: new Date().toISOString(),
    })
    .eq('id', detailId)
    .eq('Status', 'processing');

  if (error) throw mapSupabaseError(error, `Erro ao marcar detalhe ${detailId} como sent`);
}

export async function markDetailFailed(detailId, { statusHttp, mensagemErro, respostaHttp }) {
  const { error } = await supabase
    .from('SAAS_Detalhes_Disparos')
    .update({
      Status: 'failed',
      statusHttp: statusHttp != null ? String(statusHttp) : null,
      mensagemErro,
      respostaHttp: respostaHttp ?? null,
      dataEnvio: new Date().toISOString(),
    })
    .eq('id', detailId)
    .eq('Status', 'processing');

  if (error) throw mapSupabaseError(error, `Erro ao marcar detalhe ${detailId} como failed`);
}

export async function fetchConfigApiOficial(fields = 'verifyToken') {
  const { data, error } = await supabase
    .from('SAAS_Config_ApiOficial')
    .select(fields)
    .eq('id', 1)
    .maybeSingle();

  if (error) throw mapSupabaseError(error, 'Erro ao buscar SAAS_Config_ApiOficial');
  return data;
}

export async function fetchOpenAIApiKey() {
  const { data, error } = await supabase
    .from('SAAS_Config_IA')
    .select('apikey, tipoIA')
    .eq('id', 1)
    .eq('tipoIA', 'openai')
    .maybeSingle();

  if (error) throw mapSupabaseError(error, 'Erro ao buscar SAAS_Config_IA');
  if (!data?.apikey?.trim()) {
    throw new Error('apikey OpenAI não configurada em SAAS_Config_IA (id=1, tipoIA=openai).');
  }
  return data.apikey.trim();
}

export async function fetchConfigEmails() {
  const { data, error } = await supabase
    .from('SAAS_Config_Emails')
    .select('smtp_email, smtp_name, smtp_host, smtp_port, smtp_user, smtp_apikey')
    .eq('id', 1)
    .maybeSingle();

  if (error) throw mapSupabaseError(error, 'Erro ao buscar SAAS_Config_Emails');
  return data;
}

export async function fetchRemetenteEmail(remetenteId) {
  const id = Number.parseInt(String(remetenteId ?? ''), 10);
  if (!Number.isFinite(id)) return null;

  const { data, error } = await supabase
    .from('SAAS_RemetentesEmails')
    .select('id, contaId, nome, smtp_email, smtp_name, smtp_host, smtp_port, smtp_user, smtp_apikey')
    .eq('id', id)
    .maybeSingle();

  if (error) throw mapSupabaseError(error, `Erro ao buscar remetente ${id}`);
  return data;
}

export async function fetchEmailsSuperAdmin() {
  const { data, error } = await supabase
    .from('SAAS_Usuarios')
    .select('"Email"')
    .eq('super_admin', true);

  if (error) throw mapSupabaseError(error, 'Erro ao buscar e-mails dos super admins');

  return [
    ...new Set(
      (data || [])
        .map((row) => String(row?.Email ?? '').trim().toLowerCase())
        .filter(Boolean),
    ),
  ];
}

export async function fetchConexaoApiOficialById(conexaoId) {
  const { data, error } = await supabase
    .from('SAAS_Conexões')
    .select('*')
    .eq('id', conexaoId)
    .maybeSingle();

  if (error) throw mapSupabaseError(error, `Erro ao buscar conexão ${conexaoId}`);
  return data;
}

export async function fetchConexaoApiOficialByPhone(phoneNumberId) {
  const { data, error } = await supabase
    .from('SAAS_Conexões')
    .select('*')
    .eq('phone_number_id', phoneNumberId)
    .maybeSingle();

  if (error) throw mapSupabaseError(error, `Erro ao buscar conexão por phone ${phoneNumberId}`);
  return data;
}

export async function fetchAllConexoesApiOficial() {
  const { data, error } = await supabase
    .from('SAAS_Conexões')
    .select('id, NomeConexao, access_token, expires_at, apiOficial')
    .eq('apiOficial', true);

  if (error) throw mapSupabaseError(error, 'Erro ao listar conexões API Oficial');
  return data ?? [];
}

export async function createConexaoApiOficial(payload) {
  const { data, error } = await supabase
    .from('SAAS_Conexões')
    .insert(payload)
    .select('id, contaId, NomeConexao, business_id, waba_id, phone_number_id, Telefone, expires_in, apiOficial, metaPhoneStatus')
    .single();

  if (error) throw mapSupabaseError(error, 'Erro ao criar conexão API Oficial');
  return data;
}

export async function updateConexaoApiOficial(conexaoId, payload) {
  const { data, error } = await supabase
    .from('SAAS_Conexões')
    .update(payload)
    .eq('id', conexaoId)
    .select('id, contaId, NomeConexao, business_id, waba_id, phone_number_id, Telefone, expires_in, apiOficial, metaPhoneStatus')
    .single();

  if (error) throw mapSupabaseError(error, `Erro ao atualizar conexão ${conexaoId}`);
  return data;
}

export async function insertTemplateMeta(payload) {
  const { data, error } = await supabase
    .from('SAAS_Templates_Meta')
    .insert(payload)
    .select('id, status')
    .single();

  if (error) throw mapSupabaseError(error, 'Erro ao salvar template em SAAS_Templates_Meta');
  return data;
}

/**
 * Upsert por (conexaoId, nome, idioma). Não envia variaveisCampos para preservar
 * o mapeamento local em updates (no insert a coluna usa default {}).
 */
export async function upsertTemplatesMeta(rows) {
  if (!Array.isArray(rows) || !rows.length) return [];

  const { data, error } = await supabase
    .from('SAAS_Templates_Meta')
    .upsert(rows, { onConflict: 'conexaoId,nome,idioma' })
    .select('id, nome, idioma, status, metaTemplateId');

  if (error) throw mapSupabaseError(error, 'Erro ao upsert templates em SAAS_Templates_Meta');
  return data ?? [];
}

export async function deleteTemplateMetaRow(templateId) {
  const { error } = await supabase.from('SAAS_Templates_Meta').delete().eq('id', templateId);

  if (error) throw mapSupabaseError(error, `Erro ao excluir template ${templateId}`);
}

export async function processMetaEvent(evento) {
  const { data, error } = await supabase.rpc('f_meta_processar_evento', {
    p_evento: evento,
  });

  if (error) throw mapSupabaseError(error, 'Erro em f_meta_processar_evento');
  return data;
}

export async function fetchConexaoForMedia(phoneNumberId, wabaId) {
  if (phoneNumberId) {
    const { data, error } = await supabase
      .from('SAAS_Conexões')
      .select('id, contaId, access_token')
      .eq('apiOficial', true)
      .eq('phone_number_id', phoneNumberId)
      .maybeSingle();

    if (error) throw mapSupabaseError(error, 'Erro ao buscar conexão por phone_number_id');
    if (data) return data;
  }

  if (wabaId) {
    const { data, error } = await supabase
      .from('SAAS_Conexões')
      .select('id, contaId, access_token')
      .eq('apiOficial', true)
      .eq('waba_id', wabaId)
      .limit(1);

    if (error) throw mapSupabaseError(error, 'Erro ao buscar conexão por waba_id');
    return data?.[0] ?? null;
  }

  return null;
}

export async function saveMetaMediaJob({
  conexaoId,
  contaId,
  telefone,
  mensagem,
  tipo_mensagem,
  meta_message_id,
  link,
  nome_contato,
  mensagemRespondida,
  from_me = false,
}) {
  const { data, error } = await supabase.rpc('f_meta_salvar_mensagem_midia_job', {
    p_job: {
      conexaoId,
      contaId,
      telefone,
      mensagem,
      tipo_mensagem,
      meta_message_id,
      link,
      nome_contato: nome_contato,
      mensagemRespondida: mensagemRespondida ?? null,
      from_me,
    },
  });

  if (error) throw mapSupabaseError(error, 'Erro em f_meta_salvar_mensagem_midia_job');

  if (data?.ok === false) {
    throw new Error(data.error || 'f_meta_salvar_mensagem_midia_job retornou erro');
  }

  return data;
}

export async function fetchConexaoById(idConexao) {
  const { data, error } = await supabase
    .from('SAAS_Conexões')
    .select(
      'id, contaId, apiOficial, access_token, phone_number_id, NomeConexao, idAgente, instanceName, Apikey, provedorApi, urlApi, Telefone, FotoPerfil',
    )
    .eq('id', idConexao)
    .maybeSingle();

  if (error) throw mapSupabaseError(error, `Erro ao buscar conexão ${idConexao}`);
  return data;
}

export async function fetchConfigUazapi() {
  const { data, error } = await supabase
    .from('SAAS_Config_Uazapi')
    .select('id, url, token')
    .eq('id', 1)
    .maybeSingle();

  if (error) throw mapSupabaseError(error, 'Erro ao buscar SAAS_Config_Uazapi');
  return data;
}

export async function fetchContaComPlano(contaId) {
  const { data, error } = await supabase
    .from('vw_Contas_Com_Plano')
    .select('*')
    .eq('id', contaId)
    .maybeSingle();

  if (error) throw mapSupabaseError(error, `Erro ao buscar plano da conta ${contaId}`);
  return data;
}

export async function obterApiNaoOficialConta(contaId) {
  const { data, error } = await supabase.rpc('obter_api_nao_oficial_conta', {
    p_conta_id: contaId,
  });

  if (error) {
    // Fallback se a RPC ainda não foi aplicada: lê o plano via view/conta.
    const conta = await fetchContaComPlano(contaId);
    if (conta?.apiNaoOficial) return String(conta.apiNaoOficial);
    if (conta?.plano_id != null) {
      const { data: plano, error: planoError } = await supabase
        .from('SAAS_Planos')
        .select('apiNaoOficial')
        .eq('id', conta.plano_id)
        .maybeSingle();
      if (planoError) throw mapSupabaseError(planoError, 'Erro ao buscar apiNaoOficial do plano');
      return plano?.apiNaoOficial || 'evolution';
    }
    return 'evolution';
  }

  return data || 'evolution';
}

export async function insertConexaoNaoOficial(payload) {
  const { data, error } = await supabase
    .from('SAAS_Conexões')
    .insert(payload)
    .select('id, instanceName, NomeConexao, contaId, Apikey, provedorApi, urlApi')
    .single();

  if (error) throw mapSupabaseError(error, 'Erro ao criar conexão');
  return data;
}


export async function upsertConversasAgentes(items) {
  const { data, error } = await supabase.rpc('f_upsert_conversas_agentes', {
    p_items: items,
  });

  if (error) throw mapSupabaseError(error, 'Erro em f_upsert_conversas_agentes');
  return data;
}


export async function updateConexaoByInstanceName(instanceName, payload) {
  const { data, error } = await supabase
    .from('SAAS_Conexões')
    .update(payload)
    .eq('instanceName', instanceName)
    .select('id, instanceName, NomeConexao, Telefone, FotoPerfil, provedorApi, urlApi, Apikey')
    .maybeSingle();

  if (error) throw mapSupabaseError(error, `Erro ao atualizar conexão ${instanceName}`);
  return data;
}


export async function fetchConexaoByInstanceName(instanceName) {
  if (!instanceName) return null;

  const { data, error } = await supabase
    .from('SAAS_Conexões')
    .select(
      'id, contaId, instanceName, NomeConexao, Apikey, provedorApi, urlApi, Telefone, FotoPerfil, apiOficial',
    )
    .eq('instanceName', instanceName)
    .order('id', { ascending: false })
    .limit(1)
    .maybeSingle();

  if (error) {
    throw mapSupabaseError(error, `Erro ao buscar conexão ${instanceName}`);
  }
  return data;
}

export async function updateGrupoParticipantesCount(whatsAppId, participantes) {
  const wid = String(whatsAppId || '').trim();
  if (!wid) return { updated: 0, target: null };

  // Modelo legado SAAS_Grupos (se ainda existir no projeto)
  const grupos = await supabase
    .from('SAAS_Grupos')
    .update({ participantes })
    .eq('WhatsAppId', wid)
    .select('id');

  if (!grupos.error && (grupos.data?.length || 0) > 0) {
    return { updated: grupos.data.length, target: 'SAAS_Grupos' };
  }

  // Modelo atual: grupos em SAAS_Contatos (tipo=grupo, whatsappId em variaveis)
  const { data: contatos, error } = await supabase
    .from('SAAS_Contatos')
    .select('id, variaveis')
    .eq('tipo', 'grupo')
    .filter('variaveis->>whatsappId', 'eq', wid);

  if (error) throw mapSupabaseError(error, 'Erro ao buscar grupo em SAAS_Contatos');

  let updated = 0;
  for (const row of contatos || []) {
    const variaveis = {
      ...(row.variaveis && typeof row.variaveis === 'object' ? row.variaveis : {}),
      participantes,
    };
    const { error: upErr } = await supabase
      .from('SAAS_Contatos')
      .update({ variaveis })
      .eq('id', row.id);
    if (upErr) throw mapSupabaseError(upErr, `Erro ao atualizar participantes do grupo ${row.id}`);
    updated += 1;
  }

  return { updated, target: 'SAAS_Contatos' };
}

export async function fetchConexaoByContaAndInstance(contaId, instanceName) {
  const { data, error } = await supabase
    .from('SAAS_Conexões')
    .select(
      'id, contaId, instanceName, NomeConexao, Apikey, provedorApi, urlApi, Telefone, FotoPerfil, apiOficial',
    )
    .eq('contaId', contaId)
    .eq('instanceName', instanceName)
    .maybeSingle();

  if (error) {
    throw mapSupabaseError(
      error,
      `Erro ao buscar conexão ${instanceName} da conta ${contaId}`,
    );
  }
  return data;
}

export async function fetchContextoEnvioChat(idMensagem, idConexao) {
  const { data: mensagem, error: mensagemError } = await supabase
    .from('SAAS_Mensagens')
    .select('id, contaId, conexaoId, conversaId, mensagem, tipoMensagem, arquivoUrl, enviada')
    .eq('id', idMensagem)
    .maybeSingle();

  if (mensagemError) {
    throw mapSupabaseError(mensagemError, `Erro ao buscar mensagem ${idMensagem}`);
  }
  if (!mensagem || Number(mensagem.conexaoId) !== Number(idConexao)) return null;

  const { data: conversa, error: conversaError } = await supabase
    .from('SAAS_Conversas_Agentes')
    .select('id, contaId, idConexao, contatoId, telefone')
    .eq('id', mensagem.conversaId)
    .maybeSingle();

  if (conversaError) {
    throw mapSupabaseError(conversaError, `Erro ao buscar conversa ${mensagem.conversaId}`);
  }
  if (
    !conversa ||
    Number(conversa.idConexao) !== Number(idConexao) ||
    conversa.contaId !== mensagem.contaId
  ) {
    return null;
  }

  let contato = null;
  if (conversa.contatoId) {
    const { data, error } = await supabase
      .from('SAAS_Contatos')
      .select('id, contaId, telefone, lid')
      .eq('id', conversa.contatoId)
      .maybeSingle();

    if (error) {
      throw mapSupabaseError(error, `Erro ao buscar contato ${conversa.contatoId}`);
    }
    if (data?.contaId === mensagem.contaId) contato = data;
  }

  return { mensagem, conversa, contato };
}

export async function marcarMensagemChatEnviada(
  idMensagem,
  { tipoMensagem, arquivoUrl, messageEvolutionId, metaMessageId, metaStatus },
) {
  const payload = {
    enviada: true,
    tipoMensagem: tipoMensagem || 'conversation',
    messageEvolutionId: messageEvolutionId ?? null,
  };

  if (arquivoUrl !== undefined) payload.arquivoUrl = arquivoUrl;
  if (metaMessageId !== undefined) payload.metaMessageId = metaMessageId;
  if (metaStatus !== undefined) payload.metaStatus = metaStatus;

  const { error } = await supabase.from('SAAS_Mensagens').update(payload).eq('id', idMensagem);

  if (error) {
    throw mapSupabaseError(error, `Erro ao marcar mensagem ${idMensagem} como enviada`);
  }
}

/** Grava o arquivo da mídia antes do envio, para o reenvio não depender do upload original. */
export async function salvarArquivoMensagemChat(idMensagem, arquivoUrl) {
  const { error } = await supabase
    .from('SAAS_Mensagens')
    .update({ arquivoUrl })
    .eq('id', idMensagem);

  if (error) {
    throw mapSupabaseError(error, `Erro ao salvar arquivo da mensagem ${idMensagem}`);
  }
}

export async function fetchEvolutionConexaoDaConta(contaId) {
  if (!contaId) return null;

  const { data, error } = await supabase
    .from('SAAS_Conexões')
    .select('id, instanceName, Apikey, provedorApi, urlApi')
    .eq('contaId', contaId)
    .eq('apiOficial', false)
    .not('instanceName', 'is', null)
    .order('id', { ascending: true })
    .limit(1)
    .maybeSingle();

  if (error) throw mapSupabaseError(error, 'Erro ao buscar conexão Evolution da conta');
  return data;
}

export async function fetchContatoFotoPerfil(contatoId) {
  const { data, error } = await supabase
    .from('SAAS_Contatos')
    .select('fotoPerfil')
    .eq('id', contatoId)
    .maybeSingle();

  if (error) throw mapSupabaseError(error, `Erro ao buscar fotoPerfil do contato ${contatoId}`);
  return data?.fotoPerfil ?? null;
}

export async function atualizarContatoFotoPerfil(contatoId, fotoPerfil) {
  const { error } = await supabase
    .from('SAAS_Contatos')
    .update({ fotoPerfil })
    .eq('id', contatoId);

  if (error) throw mapSupabaseError(error, `Erro ao atualizar fotoPerfil do contato ${contatoId}`);

  await supabase
    .from('SAAS_Conversas_Agentes')
    .update({ fotoPerfil })
    .eq('contatoId', contatoId);
}

export async function preencherNomeContatoEConversa({ contatoId, conversaId, nome }) {
  const nomeLimpo = String(nome || '').trim();
  if (!contatoId || !nomeLimpo) return;

  const { data: contato, error: contatoError } = await supabase
    .from('SAAS_Contatos')
    .select('nome')
    .eq('id', contatoId)
    .maybeSingle();

  if (contatoError) {
    throw mapSupabaseError(contatoError, `Erro ao buscar nome do contato ${contatoId}`);
  }

  if (!String(contato?.nome || '').trim()) {
    const { error } = await supabase
      .from('SAAS_Contatos')
      .update({ nome: nomeLimpo })
      .eq('id', contatoId);
    if (error) throw mapSupabaseError(error, `Erro ao atualizar nome do contato ${contatoId}`);
  }

  if (!conversaId) return;

  const { data: conversa, error: conversaError } = await supabase
    .from('SAAS_Conversas_Agentes')
    .select('nomeConversa')
    .eq('id', conversaId)
    .maybeSingle();

  if (conversaError) {
    throw mapSupabaseError(conversaError, `Erro ao buscar nome da conversa ${conversaId}`);
  }

  if (!String(conversa?.nomeConversa || '').trim()) {
    const { error } = await supabase
      .from('SAAS_Conversas_Agentes')
      .update({ nomeConversa: nomeLimpo })
      .eq('id', conversaId);
    if (error) throw mapSupabaseError(error, `Erro ao atualizar nomeConversa ${conversaId}`);
  }
}

export async function ingestaoMensagem(payload) {
  const { data, error } = await supabase.rpc('f_ingestao_mensagem', {
    p_input: payload,
  });

  if (error) throw mapSupabaseError(error, 'Erro em f_ingestao_mensagem');
  return data;
}

export async function fetchAgente(idAgente) {
  const { data, error } = await supabase
    .from('SAAS_AgentesIA')
    .select('*')
    .eq('id', idAgente)
    .maybeSingle();

  if (error) throw mapSupabaseError(error, `Erro ao buscar agente ${idAgente}`);
  return data;
}

export async function addTokensUsuarioPorAgente(params) {
  const { data, error } = await supabase.rpc('f_add_tokens_usuario_por_agente', {
    p_params: params,
  });

  if (error) throw mapSupabaseError(error, 'Erro em f_add_tokens_usuario_por_agente');
  return data;
}

export async function fetchCreditosConta(contaId) {
  const { data, error } = await supabase
    .from('vw_Contas_Com_Plano')
    .select('id, status, "planoQntCreditos", total_creditos')
    .eq('id', contaId)
    .maybeSingle();

  if (error) throw mapSupabaseError(error, 'Erro ao buscar créditos da conta');
  return data;
}

export async function addTokensConta({ contaId, qntTokens }) {
  const creditos = Number(qntTokens) || 0;
  if (!contaId || creditos <= 0) return { ok: true, ignorado: true };

  const { data, error } = await supabase.rpc('f_add_tokens_conta', {
    p_conta_id: contaId,
    p_qnt_tokens: creditos,
  });

  if (!error) return data;

  const { data: conta, error: readError } = await supabase
    .from('SAAS_Contas')
    .select('tokens')
    .eq('id', contaId)
    .maybeSingle();
  if (readError) throw mapSupabaseError(readError, 'Erro ao ler tokens da conta');
  if (!conta) return { ok: false, error: 'Conta não encontrada' };

  const tokensNovo = Number(conta.tokens || 0) + creditos;
  const { error: updError } = await supabase
    .from('SAAS_Contas')
    .update({ tokens: tokensNovo })
    .eq('id', contaId);
  if (updError) throw mapSupabaseError(updError, 'Erro ao debitar créditos da conta');
  return { ok: true, contaId, tokensNovo, fallback: true };
}

export async function fetchMensagemArquivoUrl(idMensagem) {
  const { data, error } = await supabase
    .from('SAAS_Mensagens')
    .select('arquivoUrl')
    .eq('id', idMensagem)
    .maybeSingle();

  if (error) throw mapSupabaseError(error, `Erro ao buscar arquivoUrl da mensagem ${idMensagem}`);
  const url = data?.arquivoUrl?.trim();
  return url || null;
}

export async function saveMensagemIA({
  contaId,
  conexaoId,
  conversaId,
  mensagem,
  tipoMensagem,
  arquivoUrl,
  messageEvolutionId,
  metaMessageId,
  metaStatus,
}) {
  const { error } = await supabase.from('SAAS_Mensagens').insert({
    contaId,
    conexaoId,
    conversaId,
    mensagem,
    tipoMensagem: tipoMensagem || 'conversation',
    arquivoUrl: arquivoUrl ?? null,
    fromMe: true,
    enviada: true,
    IA: true,
    messageEvolutionId: messageEvolutionId ?? null,
    metaMessageId: metaMessageId ?? null,
    metaStatus: metaStatus ?? null,
  });

  if (error) throw mapSupabaseError(error, 'Erro ao salvar mensagem IA');
}

export async function updateConversaUltimaMensagem({ telefone, conexaoId, agenteId }) {
  const { error } = await supabase
    .from('SAAS_Conversas_Agentes')
    .update({
      ultimaMensagem: new Date().toISOString(),
      idAgente: agenteId ?? undefined,
    })
    .eq('telefone', telefone)
    .eq('idConexao', conexaoId);

  if (error) throw mapSupabaseError(error, 'Erro ao atualizar conversa do agente');
}

export async function abrirAtendimentoHumano({ telefone, conexaoId }) {
  const { error } = await supabase
    .from('SAAS_Conversas_Agentes')
    .update({
      statusAtendimento: 'aberto',
      pausado: true,
      idAgente: null,
    })
    .eq('telefone', telefone)
    .eq('idConexao', conexaoId);

  if (error) throw mapSupabaseError(error, 'Erro ao abrir atendimento humano');
}

export async function buscarAtendenteAleatorio(contaId) {
  if (!contaId) return null;

  const { data, error } = await supabase
    .from('SAAS_Usuarios')
    .select('id')
    .eq('contaId', contaId);

  if (error) throw mapSupabaseError(error, 'Erro ao buscar atendentes da conta');
  if (!data?.length) return null;

  return data[Math.floor(Math.random() * data.length)].id;
}

export async function buscarAtendenteAleatorioSetor(setorId, contaId) {
  if (!setorId) return buscarAtendenteAleatorio(contaId);

  const { data, error } = await supabase
    .from('SAAS_Setores_Usuarios')
    .select('usuarioId')
    .eq('setorId', setorId);

  if (error) throw mapSupabaseError(error, 'Erro ao buscar membros do setor');
  if (!data?.length) return null;

  return data[Math.floor(Math.random() * data.length)].usuarioId;
}

export async function transferirConversaHumano({ conversaId, atendenteId, pausado = true, statusAtendimento = 'aberto' }) {
  const update = {
    atendente: atendenteId ?? null,
    pausado,
    statusAtendimento,
    idAgente: null,
  };

  const { error } = await supabase.from('SAAS_Conversas_Agentes').update(update).eq('id', conversaId);
  if (error) throw mapSupabaseError(error, 'Erro ao transferir conversa para atendente');
}

export async function transferirConversaSetor({ conversaId, setorId, atendenteId, pausado, statusAtendimento }) {
  const update = {
    setorId,
    atendente: atendenteId ?? null,
  };

  if (pausado != null) update.pausado = pausado;
  if (statusAtendimento) update.statusAtendimento = statusAtendimento;
  // Com atendente vinculado: sai da IA e vai para aberto
  if (atendenteId) {
    update.idAgente = null;
    update.statusAtendimento = statusAtendimento || 'aberto';
    update.pausado = pausado != null ? pausado : true;
  }

  const { error } = await supabase.from('SAAS_Conversas_Agentes').update(update).eq('id', conversaId);
  if (error) throw mapSupabaseError(error, 'Erro ao transferir conversa para setor');
}

export async function transferirConversaAgenteIA({ conversaId, agenteId }) {
  const { error } = await supabase
    .from('SAAS_Conversas_Agentes')
    .update({ idAgente: agenteId })
    .eq('id', conversaId);

  if (error) throw mapSupabaseError(error, 'Erro ao transferir conversa para agente IA');
}

export async function adicionarEtiquetaContato({ contatoId, etiquetaId, contaId }) {
  const { error } = await supabase.from('SAAS_Contatos_Etiquetas').insert({
    contatoId,
    etiquetaId,
    contaId,
  });

  if (error && error.code !== '23505') {
    throw mapSupabaseError(error, 'Erro ao adicionar etiqueta');
  }
}

export async function removerEtiquetaContato({ contatoId, etiquetaId }) {
  const { error } = await supabase
    .from('SAAS_Contatos_Etiquetas')
    .delete()
    .eq('contatoId', contatoId)
    .eq('etiquetaId', etiquetaId);

  if (error) throw mapSupabaseError(error, 'Erro ao remover etiqueta');
}

export async function atualizarCampoPersonalizado({ contatoId, campoId, contaId, valor }) {
  const { error } = await supabase.from('SAAS_Valores_Campos_Personalizados').upsert(
    { idContato: contatoId, idCampo: campoId, contaId, valor },
    { onConflict: 'idContato,idCampo' },
  );

  if (error) throw mapSupabaseError(error, 'Erro ao salvar campo personalizado');
}

export async function buscarCardContato({ contatoId, quadroId = null }) {
  let query = supabase
    .from('SAAS_Cards_Quadros')
    .select('id, quadroId, etapaQuadroId, observacoes, valor, tarefas')
    .eq('contatoId', contatoId)
    .order('id', { ascending: false })
    .limit(1);

  if (quadroId) query = query.eq('quadroId', quadroId);

  const { data, error } = await query.maybeSingle();
  if (error) throw mapSupabaseError(error, 'Erro ao buscar card CRM');
  return data;
}

async function proximaOrdemCardCrm(etapaId) {
  const { data, error } = await supabase
    .from('SAAS_Cards_Quadros')
    .select('ordem')
    .eq('etapaQuadroId', etapaId)
    .order('ordem', { ascending: false })
    .limit(1)
    .maybeSingle();

  if (error) throw mapSupabaseError(error, 'Erro ao calcular ordem do card CRM');
  return Number(data?.ordem ?? 0) + 1;
}

/**
 * Cria card no quadro/etapa. Se já existir card do contato no quadro, reutiliza
 * (e move para a etapa pedida quando necessário).
 */
export async function criarCardCrm({
  quadroId,
  etapaId,
  contatoId,
  telefone,
  nome = null,
  observacoes = null,
  valor = null,
  tarefas = [],
}) {
  if (!quadroId || !etapaId || !contatoId) {
    throw new Error('quadroId, etapaId e contatoId são obrigatórios para criar card');
  }

  const existente = await buscarCardContato({ contatoId, quadroId });
  if (existente?.id) {
    if (etapaId && Number(existente.etapaQuadroId) !== Number(etapaId)) {
      await moverCardCrm({ cardId: existente.id, etapaId, quadroId });
    }
    return { cardId: existente.id, criado: false };
  }

  const telefoneDigits = String(telefone || '').replace(/\D/g, '') || null;
  const ordem = await proximaOrdemCardCrm(etapaId);

  const { data, error } = await supabase
    .from('SAAS_Cards_Quadros')
    .insert({
      quadroId,
      etapaQuadroId: etapaId,
      contatoId,
      nome: (nome && String(nome).trim()) || telefoneDigits,
      contato: telefoneDigits,
      observacoes: observacoes || null,
      valor: valor != null && valor !== '' && Number.isFinite(Number(valor)) ? Number(valor) : null,
      tarefas: Array.isArray(tarefas) ? tarefas : [],
      ordem,
      historicoCRM: [
        {
          tipo: 'criacao',
          etapaDestinoId: etapaId,
          data: new Date().toISOString(),
          origem: 'ia',
        },
      ],
    })
    .select('id')
    .single();

  if (error) throw mapSupabaseError(error, 'Erro ao criar card CRM');
  return { cardId: data.id, criado: true };
}

export async function moverCardCrm({ cardId, etapaId, quadroId }) {
  const { data: card, error: fetchError } = await supabase
    .from('SAAS_Cards_Quadros')
    .select('historicoCRM, etapaQuadroId, quadroId')
    .eq('id', cardId)
    .maybeSingle();

  if (fetchError) throw mapSupabaseError(fetchError, 'Erro ao buscar card para mover');

  const historico = Array.isArray(card?.historicoCRM) ? card.historicoCRM : [];
  // Mesmo formato que a tela do CRM lê (etapaOrigemId/etapaDestinoId/data). A dashboard usa
  // esta data para saber quando o card entrou na etapa de venda/agendamento.
  historico.push({
    tipo: 'movimentacao',
    etapaOrigemId: card?.etapaQuadroId ?? null,
    etapaDestinoId: etapaId,
    data: new Date().toISOString(),
    origem: 'ia',
  });

  const { error } = await supabase
    .from('SAAS_Cards_Quadros')
    .update({
      etapaQuadroId: etapaId,
      quadroId: quadroId ?? card?.quadroId,
      historicoCRM: historico,
    })
    .eq('id', cardId);

  if (error) throw mapSupabaseError(error, 'Erro ao mover card CRM');
}

export async function preencherCardCrm({ cardId, observacoes, valor, criarTarefa, textoTarefa, prazoTarefa }) {
  const { data: card, error: fetchError } = await supabase
    .from('SAAS_Cards_Quadros')
    .select('observacoes, valor, tarefas')
    .eq('id', cardId)
    .maybeSingle();

  if (fetchError) throw mapSupabaseError(fetchError, 'Erro ao buscar card para preencher');

  const update = {};

  if (observacoes) {
    const atual = String(card?.observacoes || '').trim();
    update.observacoes = atual ? `${atual}\n\n${observacoes}` : observacoes;
  }

  if (valor != null && valor !== '' && Number.isFinite(Number(valor))) {
    update.valor = Number(valor);
  }

  if (criarTarefa) {
    // Formato do CRM (chat/crm-etapas): { descricao, data: 'YYYY-MM-DD', concluida }
    const descricao = String(textoTarefa || '').trim() || 'Tarefa criada pelo agente IA';
    const data = normalizarDataTarefaCrm(prazoTarefa);
    const tarefas = Array.isArray(card?.tarefas) ? [...card.tarefas] : [];
    tarefas.push({
      descricao,
      data,
      concluida: false,
    });
    update.tarefas = tarefas;
  }

  if (!Object.keys(update).length) return;

  const { error } = await supabase.from('SAAS_Cards_Quadros').update(update).eq('id', cardId);
  if (error) throw mapSupabaseError(error, 'Erro ao preencher card CRM');
}

/**
 * Converte prazo livre do modelo para YYYY-MM-DD (input type=date do CRM).
 * Aceita: YYYY-MM-DD, DD/MM/YYYY, DD-MM-YYYY, DD MM YYYY, ISO datetime.
 */
export function normalizarDataTarefaCrm(raw) {
  if (raw == null) return null;
  const s = String(raw).trim();
  if (!s) return null;

  if (/^\d{4}-\d{2}-\d{2}$/.test(s)) return s;

  const iso = s.match(/^(\d{4}-\d{2}-\d{2})[T\s]/);
  if (iso) return iso[1];

  const br = s.match(/^(\d{1,2})[\/\-\s.](\d{1,2})[\/\-\s.](\d{4})$/);
  if (br) {
    const dia = br[1].padStart(2, '0');
    const mes = br[2].padStart(2, '0');
    const ano = br[3];
    const d = Number(dia);
    const m = Number(mes);
    if (m >= 1 && m <= 12 && d >= 1 && d <= 31) return `${ano}-${mes}-${dia}`;
  }

  const parsed = Date.parse(s);
  if (Number.isFinite(parsed)) {
    const dt = new Date(parsed);
    const y = dt.getFullYear();
    const m = String(dt.getMonth() + 1).padStart(2, '0');
    const d = String(dt.getDate()).padStart(2, '0');
    if (y >= 2000 && y <= 2100) return `${y}-${m}-${d}`;
  }

  return null;
}

export async function notificarHumanoWhatsapp({ job, whatsappDestino, mensagem }) {
  const { serverUrl, instance, apikey, apiOficial, accessToken, phoneNumberId } = job.envio ?? {};

  if (apiOficial) {
    const to = String(whatsappDestino).replace(/\D/g, '');
    const response = await fetch(
      `https://graph.facebook.com/${process.env.META_GRAPH_API_VERSION || 'v25.0'}/${phoneNumberId}/messages`,
      {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${accessToken}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          messaging_product: 'whatsapp',
          recipient_type: 'individual',
          to,
          type: 'text',
          text: { body: mensagem },
        }),
      },
    );
    const json = await response.json().catch(() => ({}));
    if (!response.ok || json.error) {
      throw new Error(json.error?.message || 'Falha ao notificar humano via Meta');
    }
    return;
  }

  const provedorApi = String(job.envio?.provedorApi || '').toLowerCase();
  if (provedorApi === 'uazapi' || job.canal === 'uazapi') {
    if (!serverUrl || !apikey) {
      throw new Error('Dados UazAPI ausentes para notificar humano');
    }
    const number = String(whatsappDestino).replace(/\D/g, '');
    if (!number) throw new Error('WhatsApp de destino inválido para notificar humano');

    const client = createUazapiClient({ baseUrl: serverUrl, instanceToken: apikey });
    try {
      await client.sendText(number, mensagem);
    } catch (error) {
      throw new Error(error?.message || 'Falha ao notificar humano via UazAPI');
    }
    return;
  }

  if (!serverUrl || !instance || !apikey) {
    throw new Error('Dados Evolution ausentes para notificar humano');
  }

  const baseUrl = serverUrl.replace(/\/+$/, '');
  const response = await fetch(`${baseUrl}/message/sendText/${instance}`, {
    method: 'POST',
    headers: { apikey, 'Content-Type': 'application/json' },
    body: JSON.stringify({ number: whatsappDestino, text: mensagem }),
  });

  const json = await response.json().catch(() => null);
  if (!response.ok) {
    throw new Error(json?.message || 'Falha ao notificar humano via Evolution');
  }
}

async function conversaExisteParaDisparoChat({ conexaoId, contaId, telefone }) {
  const digits = normalizePhone(telefone);
  if (!digits) return false;

  const alt = addBrazilMobileNine(digits) ?? removeBrazilMobileNine(digits);
  const telefones = [
    digits,
    `${digits}@s.whatsapp.net`,
    alt,
    alt ? `${alt}@s.whatsapp.net` : null,
  ].filter(Boolean);

  const { data: contatos, error: contatoError } = await supabase
    .from('SAAS_Contatos')
    .select('id')
    .eq('contaId', contaId)
    .in('telefone', telefones)
    .limit(1);

  if (contatoError) {
    throw mapSupabaseError(contatoError, 'Erro ao verificar contato do disparo no chat');
  }
  const contatoId = contatos?.[0]?.id;
  if (!contatoId) return false;

  const { data: conversa, error: conversaError } = await supabase
    .from('SAAS_Conversas_Agentes')
    .select('id')
    .eq('contatoId', contatoId)
    .eq('idConexao', conexaoId)
    .limit(1)
    .maybeSingle();

  if (conversaError) {
    throw mapSupabaseError(conversaError, 'Erro ao verificar conversa do disparo no chat');
  }

  return !!conversa?.id;
}

export async function saveTemplateMessageToChat({
  conexaoId,
  contaId,
  telefone,
  mensagem,
  tipoMensagem,
  metaMessageId,
  arquivoUrl,
  nomeContato,
}) {
  if (!conexaoId || !contaId || !telefone) {
    throw new Error('conexaoId, contaId e telefone são obrigatórios para salvar no chat');
  }

  const conversaJaExistia = await conversaExisteParaDisparoChat({ conexaoId, contaId, telefone });

  const { data, error } = await supabase.rpc('f_meta_salvar_mensagem_chat', {
    p_conexao_id: conexaoId,
    p_conta_id: contaId,
    p_telefone: telefone,
    p_mensagem: mensagem ?? null,
    p_tipo_mensagem: tipoMensagem || 'conversation',
    p_from_me: true,
    p_meta_message_id: metaMessageId ?? null,
    p_meta_status: metaMessageId ? 'sent' : null,
    p_arquivo_url: arquivoUrl ?? null,
    p_nome_contato: nomeContato ?? null,
  });

  if (error) throw mapSupabaseError(error, 'Erro ao salvar mensagem de template no chat');

  if (data?.ok === false) {
    throw new Error(data.error || 'f_meta_salvar_mensagem_chat retornou erro');
  }

  if (!conversaJaExistia && data?.conversaId) {
    const { error: statusError } = await supabase
      .from('SAAS_Conversas_Agentes')
      .update({ statusAtendimento: 'aguardando', pausado: false })
      .eq('id', data.conversaId);

    if (statusError) {
      throw mapSupabaseError(statusError, 'Erro ao definir status aguardando no disparo Meta');
    }
  }

  return data;
}

/** Custo API Oficial: liga o wamid do template ao disparo (o webhook completa com o pricing da Meta). */
export async function registrarEnvioCobranca({ wamid, conexaoId, contaId, telefone, disparoId, detalheId, categoriaTemplate }) {
  const { error } = await supabase.rpc('f_meta_registrar_envio_cobranca', {
    p_wamid: wamid,
    p_conexao_id: conexaoId ?? null,
    p_conta_id: contaId ?? null,
    p_telefone: telefone ?? null,
    p_disparo_id: disparoId ?? null,
    p_detalhe_id: detalheId ?? null,
    p_categoria_template: categoriaTemplate ?? null,
  });
  if (error) throw mapSupabaseError(error, 'Erro ao registrar envio em SAAS_Meta_Cobrancas');
}

/** Mensagens entregues (as que a Meta cobra/conta) agrupadas por categoria/cobrança/tipo. */
export async function fetchResumoCobrancas({ conexaoId = null, inicio = null, fim = null, disparoId = null }) {
  const { data, error } = await supabase.rpc('f_meta_resumo_cobrancas', {
    p_conexao_id: conexaoId,
    p_inicio: inicio,
    p_fim: fim,
    p_disparo_id: disparoId,
  });
  if (error) throw mapSupabaseError(error, 'Erro ao resumir SAAS_Meta_Cobrancas');
  return data ?? [];
}

/** Templates do disparo ainda sem entrega confirmada pela Meta (nem falha). */
export async function contarCobrancasAguardando(disparoId) {
  const { count, error } = await supabase
    .from('SAAS_Meta_Cobrancas')
    .select('id', { count: 'exact', head: true })
    .eq('idDisparo', disparoId)
    .is('entregueEm', null)
    .is('falhouEm', null);
  if (error) throw mapSupabaseError(error, 'Erro ao contar SAAS_Meta_Cobrancas');
  return count ?? 0;
}
