import { createHash } from 'node:crypto';
import { config } from '../../config.js';
import { logger } from '../../logger.js';
import { supabase } from '../../supabase.js';
import { HttpError } from '../meta/httpError.js';

/**
 * Pixel da Meta (API de Conversões) por conta.
 *
 * - Configurações > Pixel grava o pixel e o token em SAAS_Contas_Pixel_Meta (só service_role;
 *   a tela nunca recebe o token de volta, só os últimos dígitos).
 * - Card que entra numa etapa do tipo "venda" no CRM: o trigger trg_cards_pixel_venda (SQL do
 *   setup) enfileira o evento em SAAS_Pixel_Eventos; o cron daqui envia.
 * - Chat (detalhes da conversa): o atendente escolhe o evento e ele sai na hora.
 *
 * Os dados do contato vão com hash SHA-256, como a Meta exige.
 */

export const EVENTOS_PADRAO = Object.freeze([
  'Purchase',
  'Lead',
  'CompleteRegistration',
  'Contact',
  'Schedule',
  'SubmitApplication',
  'InitiateCheckout',
  'AddPaymentInfo',
  'AddToCart',
  'AddToWishlist',
  'ViewContent',
  'Subscribe',
  'StartTrial',
  'Search',
  'CustomizeProduct',
  'Donate',
  'FindLocation',
]);

const MAX_TENTATIVAS = 5;
const TABELA_CONFIG = 'SAAS_Contas_Pixel_Meta';
const TABELA_EVENTOS = 'SAAS_Pixel_Eventos';
const MSG_SEM_SQL = 'O banco ainda não tem as tabelas do Pixel. Rode o SQL do setup (criar-tabelas.sql).';

let avisouSemTabela = false;

function tabelaAusente(error) {
  return error && (error.code === '42P01' || error.code === 'PGRST205' || /SAAS_(Contas_Pixel_Meta|Pixel_Eventos)/.test(error.message || ''));
}

function sha256(valor) {
  return createHash('sha256').update(valor).digest('hex');
}

/** Telefone só com dígitos (com DDI). JID de grupo/LID não é telefone. */
export function normalizarTelefone(raw) {
  const texto = String(raw ?? '').trim();
  if (!texto || /@(g\.us|lid)\b/i.test(texto)) return null;
  const digitos = texto.split('@')[0].replace(/\D/g, '');
  if (digitos.length < 10 || digitos.length > 15) return null;
  // Número brasileiro salvo sem DDI (DDD + 8/9 dígitos).
  if (digitos.length <= 11 && !digitos.startsWith('55')) return `55${digitos}`;
  return digitos;
}

function normalizarNome(raw) {
  return String(raw ?? '')
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z\s]/g, '')
    .trim();
}

/** user_data da API de Conversões (tudo com hash). */
export function montarUserData({ telefone, email, nome, contatoId } = {}) {
  const userData = {};
  const ph = normalizarTelefone(telefone);
  if (ph) userData.ph = [sha256(ph)];
  const em = String(email ?? '').trim().toLowerCase();
  if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em)) userData.em = [sha256(em)];
  const partes = normalizarNome(nome).split(/\s+/).filter(Boolean);
  if (partes.length) userData.fn = [sha256(partes[0])];
  if (partes.length > 1) userData.ln = [sha256(partes[partes.length - 1])];
  if (contatoId != null) userData.external_id = [sha256(String(contatoId))];
  else if (ph) userData.external_id = [sha256(ph)];
  if (ph?.startsWith('55')) userData.country = [sha256('br')];
  return userData;
}

/** Corpo do POST /{pixel}/events. */
export function montarPayloadEvento({ evento, eventId, eventTime, userData, valor, moeda, testEventCode }) {
  const dados = {
    event_name: evento,
    event_time: eventTime ?? Math.floor(Date.now() / 1000),
    event_id: eventId,
    action_source: 'chat',
    user_data: userData,
  };
  const numero = Number(valor);
  if (Number.isFinite(numero) && numero > 0) {
    dados.custom_data = { value: Math.round(numero * 100) / 100, currency: String(moeda || 'BRL').toUpperCase() };
  } else if (evento === 'Purchase') {
    // A Meta exige value/currency no Purchase.
    dados.custom_data = { value: 0, currency: String(moeda || 'BRL').toUpperCase() };
  }
  const body = { data: [dados] };
  if (testEventCode) body.test_event_code = testEventCode;
  return body;
}

function finalDoToken(token) {
  const t = String(token || '');
  return t.length > 8 ? `...${t.slice(-4)}` : null;
}

async function lerConfig(contaId) {
  const { data, error } = await supabase.from(TABELA_CONFIG).select('*').eq('contaId', contaId).maybeSingle();
  if (error) {
    if (tabelaAusente(error)) throw new HttpError(MSG_SEM_SQL, 503);
    throw new HttpError(`Erro ao ler o pixel da conta: ${error.message}`, 500);
  }
  return data;
}

function configCompleta(cfg) {
  return Boolean(cfg && cfg.ativo && String(cfg.pixelId || '').trim() && String(cfg.accessToken || '').trim());
}

/** POST na Graph API. Erro devolve { ok:false, status, mensagem, transitorio }. */
async function enviarParaMeta(cfg, body) {
  const url = `https://graph.facebook.com/${config.metaGraphApiVersion}/${encodeURIComponent(cfg.pixelId)}/events`;
  let res;
  try {
    res = await fetch(url, {
      method: 'POST',
      headers: { Authorization: `Bearer ${cfg.accessToken}`, 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
      signal: AbortSignal.timeout(20_000),
    });
  } catch (error) {
    return { ok: false, status: 0, mensagem: `Não foi possível falar com a Meta: ${error.message}`, transitorio: true };
  }
  const json = await res.json().catch(() => ({}));
  if (!res.ok || json.error) {
    const mensagem = json.error?.error_user_msg || json.error?.message || `Meta respondeu ${res.status}`;
    return { ok: false, status: res.status, mensagem, resposta: json, transitorio: res.status === 429 || res.status >= 500 };
  }
  return { ok: true, status: res.status, resposta: json };
}

/** Para a tela de Configurações e para o chat (mostrar ou não o botão). Nunca devolve o token. */
export async function statusPixelConta(contaId, { comHistorico = false } = {}) {
  if (!contaId) throw new HttpError('contaId é obrigatório', 400);
  let cfg;
  try {
    cfg = await lerConfig(contaId);
  } catch (error) {
    if (error.statusCode === 503) return { ok: true, disponivel: false, configurado: false, eventos: EVENTOS_PADRAO, erro: MSG_SEM_SQL };
    throw error;
  }
  const resposta = {
    ok: true,
    disponivel: true,
    configurado: configCompleta(cfg),
    ativo: cfg ? cfg.ativo !== false : true,
    pixelId: cfg?.pixelId || '',
    tokenFinal: finalDoToken(cfg?.accessToken),
    testEventCode: cfg?.testEventCode || '',
    enviarVendaCrm: cfg ? cfg.enviarVendaCrm !== false : true,
    eventoVenda: cfg?.eventoVenda || 'Purchase',
    moeda: cfg?.moeda || 'BRL',
    eventos: EVENTOS_PADRAO,
  };
  if (comHistorico) {
    const { data } = await supabase
      .from(TABELA_EVENTOS)
      .select('id, created_at, origem, evento, valor, moeda, status, erro, "enviadoEm"')
      .eq('contaId', contaId)
      .order('id', { ascending: false })
      .limit(15);
    resposta.historico = data || [];
  }
  return resposta;
}

/**
 * Confere pixel + token na Meta antes de salvar.
 *
 * O token da API de Conversões gerado no Gerenciador de Eventos só pode ENVIAR eventos: ler o
 * pixel (GET /{pixel}?fields=...) dá "Missing Permission". Por isso o teste é um POST /events
 * com test_event_code — evento de teste não conta nas conversões e aparece em "Eventos de teste"
 * quando o código informado é o da tela.
 */
export const CODIGO_TESTE_VALIDACAO = 'TEST_HUBLABEL';

export async function validarPixel(pixelId, accessToken, testEventCode) {
  const body = montarPayloadEvento({
    evento: 'Lead',
    eventId: `validacao-${pixelId}-${Date.now()}`,
    userData: { external_id: [sha256(`hublabel-validacao-${pixelId}`)] },
    testEventCode: testEventCode || CODIGO_TESTE_VALIDACAO,
  });
  const resultado = await enviarParaMeta({ pixelId, accessToken }, body);
  if (!resultado.ok) {
    if (resultado.status === 0) throw new HttpError(resultado.mensagem, 502);
    throw new HttpError(`A Meta recusou o pixel/token: ${resultado.mensagem}`, 400);
  }
  return resultado.resposta;
}

/** Salva a configuração. Token vazio mantém o atual; `remover` apaga tudo. */
export async function salvarPixelConta(contaId, body = {}) {
  if (!contaId) throw new HttpError('contaId é obrigatório', 400);
  const atual = await lerConfig(contaId);

  if (body.remover === true) {
    const { error } = await supabase.from(TABELA_CONFIG).delete().eq('contaId', contaId);
    if (error) throw new HttpError(`Erro ao remover o pixel: ${error.message}`, 500);
    logger.info('[pixel-meta] pixel removido', { contaId });
    return statusPixelConta(contaId, { comHistorico: true });
  }

  const pixelId = String(body.pixelId ?? '').trim();
  if (!/^\d{5,25}$/.test(pixelId)) throw new HttpError('ID do pixel inválido: use só os números do pixel.', 400);

  const tokenNovo = String(body.accessToken ?? '').trim();
  const accessToken = tokenNovo || atual?.accessToken || '';
  if (!accessToken) throw new HttpError('Informe o token de acesso da API de Conversões.', 400);
  if (/\s/.test(accessToken) || accessToken.length < 20) throw new HttpError('Token de acesso inválido.', 400);

  const eventoVenda = String(body.eventoVenda || 'Purchase').trim();
  if (!/^[A-Za-z][\w]{1,49}$/.test(eventoVenda)) throw new HttpError('Nome do evento de venda inválido.', 400);
  const moeda = String(body.moeda || 'BRL').trim().toUpperCase();
  if (!/^[A-Z]{3}$/.test(moeda)) throw new HttpError('Moeda inválida (use o código de 3 letras, ex.: BRL).', 400);
  const testEventCode = String(body.testEventCode ?? '').trim().slice(0, 40);

  if (tokenNovo || pixelId !== atual?.pixelId) await validarPixel(pixelId, accessToken, testEventCode);

  const { error } = await supabase.from(TABELA_CONFIG).upsert(
    {
      contaId,
      pixelId,
      accessToken,
      testEventCode: testEventCode || null,
      ativo: body.ativo !== false,
      enviarVendaCrm: body.enviarVendaCrm !== false,
      eventoVenda,
      moeda,
      updated_at: new Date().toISOString(),
    },
    { onConflict: 'contaId' },
  );
  if (error) throw new HttpError(`Erro ao salvar o pixel: ${error.message}`, 500);
  logger.info('[pixel-meta] pixel salvo', { contaId, pixelId });
  return statusPixelConta(contaId, { comHistorico: true });
}

async function dadosDoContato(contatoId) {
  if (!contatoId) return null;
  const { data } = await supabase
    .from('SAAS_Contatos')
    .select('id, nome, telefone, email, "contaId"')
    .eq('id', contatoId)
    .maybeSingle();
  return data || null;
}

async function registrarEvento(linha) {
  const { data, error } = await supabase.from(TABELA_EVENTOS).insert(linha).select('id').single();
  if (error) {
    if (tabelaAusente(error)) throw new HttpError(MSG_SEM_SQL, 503);
    throw new HttpError(`Erro ao registrar o evento: ${error.message}`, 500);
  }
  return data.id;
}

async function atualizarEvento(id, campos) {
  const { error } = await supabase
    .from(TABELA_EVENTOS)
    .update({ ...campos, updated_at: new Date().toISOString() })
    .eq('id', id);
  if (error) logger.warn('[pixel-meta] falha ao atualizar evento', { id, message: error.message });
}

/** "1.234,56", "1234.56" ou número → número (vazio → null). */
export function lerValor(raw) {
  if (raw == null || raw === '') return null;
  let valor = raw;
  if (typeof raw !== 'number') {
    const texto = String(raw).replace(/[^\d.,-]/g, '');
    if (!/\d/.test(texto)) throw new HttpError('Valor inválido.', 400);
    valor = Number(texto.includes(',') ? texto.replace(/\./g, '').replace(',', '.') : texto);
  }
  if (!Number.isFinite(valor) || valor < 0) throw new HttpError('Valor inválido.', 400);
  return valor;
}

/**
 * Chat: envia o evento escolhido para a conversa. `usuario` = req.usuario.
 * @returns {{ ok: true, evento, eventsReceived }}
 */
export async function enviarEventoConversa(usuario, body = {}) {
  const conversaId = Number.parseInt(body.conversaId, 10);
  if (!Number.isFinite(conversaId)) throw new HttpError('conversaId é obrigatório', 400);
  const evento = String(body.evento ?? '').trim();
  if (!/^[A-Za-z][\w]{1,49}$/.test(evento)) throw new HttpError('Escolha um evento válido.', 400);

  const valor = lerValor(body.valor);

  const { data: conversa, error } = await supabase
    .from('SAAS_Conversas_Agentes')
    .select('id, "contaId", "contatoId", telefone, "nomeConversa"')
    .eq('id', conversaId)
    .maybeSingle();
  if (error) throw new HttpError(`Erro ao buscar a conversa: ${error.message}`, 500);
  if (!conversa) throw new HttpError('Conversa não encontrada.', 404);
  if (!usuario.superAdmin && conversa.contaId !== usuario.contaId) throw new HttpError('Conversa de outra conta.', 403);

  const contaId = conversa.contaId;
  const cfg = await lerConfig(contaId);
  if (!configCompleta(cfg)) {
    throw new HttpError('Pixel da Meta não configurado. Cadastre em Configurações > Pixel.', 400);
  }

  const contato = await dadosDoContato(conversa.contatoId);
  const userData = montarUserData({
    telefone: contato?.telefone || conversa.telefone,
    email: contato?.email,
    nome: contato?.nome || conversa.nomeConversa,
    contatoId: contato?.id ?? null,
  });
  if (!userData.ph && !userData.em) throw new HttpError('A conversa não tem telefone nem e-mail para identificar o contato.', 400);

  const moeda = cfg.moeda || 'BRL';
  const eventId = `chat-${conversaId}-${evento}-${Date.now()}`;
  const id = await registrarEvento({
    contaId,
    origem: 'chat',
    evento,
    eventId,
    conversaId,
    contatoId: contato?.id ?? conversa.contatoId ?? null,
    usuarioId: usuario.usuarioId ?? null,
    valor,
    moeda,
    status: 'enviando',
    tentativas: 1,
  });

  const resultado = await enviarParaMeta(
    cfg,
    montarPayloadEvento({ evento, eventId, userData, valor, moeda, testEventCode: cfg.testEventCode }),
  );
  if (!resultado.ok) {
    await atualizarEvento(id, { status: 'erro', erro: resultado.mensagem, resposta: resultado.resposta ?? null });
    throw new HttpError(`A Meta recusou o evento: ${resultado.mensagem}`, 400);
  }
  await atualizarEvento(id, {
    status: 'enviado',
    erro: null,
    resposta: resultado.resposta,
    enviadoEm: new Date().toISOString(),
  });
  logger.info('[pixel-meta] evento do chat enviado', { contaId, conversaId, evento });
  return { ok: true, evento, eventsReceived: resultado.resposta?.events_received ?? null };
}

async function etapaEhVenda(etapaId) {
  if (!etapaId) return false;
  const { data } = await supabase.from('SAAS_Etapas_Quadros').select('"tipoEtapa"').eq('id', etapaId).maybeSingle();
  return data?.tipoEtapa === 'venda';
}

/** Um evento da fila (origem CRM). */
async function processarEventoFila(ev) {
  const cfg = await lerConfig(ev.contaId);
  if (!configCompleta(cfg)) {
    await atualizarEvento(ev.id, { status: 'descartado', erro: 'Pixel desativado ou removido antes do envio.' });
    return;
  }

  let valor = ev.valor;
  let contatoId = ev.contatoId;
  if (ev.cardId) {
    const { data: card } = await supabase
      .from('SAAS_Cards_Quadros')
      .select('id, valor, "contatoId", "etapaQuadroId"')
      .eq('id', ev.cardId)
      .maybeSingle();
    if (!card) {
      await atualizarEvento(ev.id, { status: 'descartado', erro: 'Card excluído antes do envio.' });
      return;
    }
    if (!(await etapaEhVenda(card.etapaQuadroId))) {
      await atualizarEvento(ev.id, { status: 'descartado', erro: 'Card saiu da etapa de venda antes do envio.' });
      return;
    }
    if (card.valor != null) valor = card.valor;
    contatoId = card.contatoId ?? contatoId;
  }

  const contato = await dadosDoContato(contatoId);
  const userData = montarUserData({
    telefone: contato?.telefone,
    email: contato?.email,
    nome: contato?.nome,
    contatoId: contato?.id ?? null,
  });
  if (!userData.ph && !userData.em) {
    await atualizarEvento(ev.id, { status: 'erro', erro: 'Card sem contato com telefone ou e-mail.' });
    return;
  }

  const resultado = await enviarParaMeta(
    cfg,
    montarPayloadEvento({
      evento: ev.evento,
      eventId: ev.eventId,
      eventTime: Math.floor(new Date(ev.created_at).getTime() / 1000) || undefined,
      userData,
      valor,
      moeda: ev.moeda || cfg.moeda,
      testEventCode: cfg.testEventCode,
    }),
  );
  if (resultado.ok) {
    await atualizarEvento(ev.id, {
      status: 'enviado',
      valor,
      contatoId: contato?.id ?? contatoId ?? null,
      erro: null,
      resposta: resultado.resposta,
      enviadoEm: new Date().toISOString(),
    });
    logger.info('[pixel-meta] venda do CRM enviada', { contaId: ev.contaId, cardId: ev.cardId, evento: ev.evento });
    return;
  }

  const tentativas = (ev.tentativas ?? 0) + 1;
  if (resultado.transitorio && tentativas < MAX_TENTATIVAS) {
    const espera = 60_000 * 2 ** (tentativas - 1);
    await atualizarEvento(ev.id, {
      status: 'pendente',
      tentativas,
      erro: resultado.mensagem,
      proximaTentativa: new Date(Date.now() + espera).toISOString(),
    });
  } else {
    await atualizarEvento(ev.id, { status: 'erro', tentativas, erro: resultado.mensagem, resposta: resultado.resposta ?? null });
  }
  logger.warn('[pixel-meta] falha ao enviar venda do CRM', { id: ev.id, tentativas, message: resultado.mensagem });
}

/** Pega os eventos vencidos da fila. 'enviando' parado há 5 min (réplica caiu) volta para a fila. */
export async function processarFilaPixel(limite = 25) {
  const agora = new Date();
  const travado = new Date(agora.getTime() - 5 * 60_000).toISOString();
  const { data, error } = await supabase
    .from(TABELA_EVENTOS)
    .select('*')
    .or(`status.eq.pendente,and(status.eq.enviando,updated_at.lt.${travado})`)
    .lte('proximaTentativa', agora.toISOString())
    .order('id', { ascending: true })
    .limit(limite);
  if (error) {
    if (tabelaAusente(error)) {
      if (!avisouSemTabela) {
        avisouSemTabela = true;
        logger.warn('[pixel-meta] tabela SAAS_Pixel_Eventos ausente — rode o SQL do setup para enviar vendas do CRM ao pixel.');
      }
      return 0;
    }
    throw error;
  }

  let n = 0;
  for (const ev of data || []) {
    // Reserva o evento (outra réplica pode ter pego no mesmo instante).
    const { data: reservado } = await supabase
      .from(TABELA_EVENTOS)
      .update({ status: 'enviando', updated_at: new Date().toISOString() })
      .eq('id', ev.id)
      .eq('status', ev.status)
      .eq('updated_at', ev.updated_at)
      .select('id');
    if (!reservado?.length) continue;
    try {
      await processarEventoFila(ev);
    } catch (err) {
      logger.warn('[pixel-meta] erro ao processar evento', { id: ev.id, message: err.message });
      const tentativas = (ev.tentativas ?? 0) + 1;
      await atualizarEvento(ev.id, {
        status: tentativas < MAX_TENTATIVAS ? 'pendente' : 'erro',
        tentativas,
        erro: err.message,
        proximaTentativa: new Date(Date.now() + 60_000).toISOString(),
      });
    }
    n += 1;
  }
  return n;
}

let timer;
let rodando = false;

export function startPixelCron(intervaloMs = 15_000) {
  if (timer) return;
  const executar = async () => {
    if (rodando) return;
    rodando = true;
    try {
      const n = await processarFilaPixel();
      if (n > 0) logger.info('[pixel-meta] eventos da fila processados', { quantidade: n });
    } catch (err) {
      logger.warn('[pixel-meta] cron', { message: err.message });
    } finally {
      rodando = false;
    }
  };
  timer = setInterval(() => void executar(), intervaloMs);
  setTimeout(() => void executar(), 5_000);
  logger.info('[pixel-meta] cron da fila do pixel iniciado', { intervaloMs });
}
