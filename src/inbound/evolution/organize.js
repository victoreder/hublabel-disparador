import { extrairTextoMensagem, horarioEnvio, unwrapMessage } from './conteudo.js';

const TIPOS_EMBRULHO = new Set([
  'ephemeralMessage',
  'viewOnceMessage',
  'viewOnceMessageV2',
  'viewOnceMessageV2Extension',
  'documentWithCaptionMessage',
  'deviceSentMessage',
  'editedMessage',
]);

/** Tipo real quando a Evolution informa só o embrulho (ex.: documentWithCaptionMessage). */
function resolverTipoMensagem(messageType, message) {
  const tipo = messageType || '';
  if (tipo && !TIPOS_EMBRULHO.has(tipo)) return tipo;
  const interno = Object.keys(unwrapMessage(message)).find(
    (k) => k !== 'messageContextInfo' && !TIPOS_EMBRULHO.has(k),
  );
  return interno || tipo || 'conversation';
}

/** Monta payload para f_ingestao_mensagem a partir do webhook Evolution. */
export function buildIngestaoPayload({ conexao, organized }) {
  return {
    conexao: { id: conexao.id },
    contaId: conexao.contaId,
    data: {
      remoteJid: organized.remoteJid,
      lid: organized.lid || '',
      pushName: organized.pushName,
      fromMe: organized.fromMe,
      id: organized.messageId,
      conversation: organized.conversation,
      messageType: organized.messageType,
      arquivoUrl: organized.arquivoUrl,
      mensagemRespondida: organized.mensagemRespondida,
      // Horário real de envio (created_at); null + horarioIncerto quando não dá para confiar.
      createdAt: organized.createdAt ?? null,
      horarioIncerto: Boolean(organized.horarioIncerto),
    },
    evolu: {
      server_url: organized.serverUrl,
      instance: organized.instance,
      apikey: organized.apikey,
    },
  };
}

/** Extrai e normaliza campos do body Evolution (nó ORGANIZAR - INFOS). */
export function organizeEvolutionWebhook(body) {
  const data = body?.data || {};
  const key = data.key || {};

  const jids = [key.remoteJidAlt || '', key.remoteJid || ''].filter(Boolean);

  const isValidJid = (jid) => {
    if (!jid) return false;
    const num = jid.split('@')[0];
    return /^\d+$/.test(num) && num.length >= 10 && num.length <= 13;
  };

  let jid = jids.find(isValidJid) || jids[1] || jids[0] || '';
  const sufixo = jid.match(/@.+$/)?.[0] || '';
  let numero = jid.replace(/@.+$/, '').replace(/\D/g, '');

  if (numero.length === 10) {
    const ddd = numero.slice(0, 2);
    const restante = numero.slice(2);
    numero = `${ddd}9${restante}`;
  }

  const remoteJid = numero + sufixo;
  const lid = jids.find((j) => j.endsWith('@lid')) || '';

  const messageId = key.id ?? null;
  const fromMe = Boolean(key.fromMe);
  const horario = horarioEnvio({ messageTimestamp: data.messageTimestamp, fromMe, messageId });

  return {
    remoteJid,
    lid,
    pushName: key.fromMe === false ? data.pushName ?? null : null,
    fromMe,
    messageId,
    conversation: extrairTextoMensagem(data.message),
    messageType: resolverTipoMensagem(data.messageType, data.message),
    createdAt: horario.createdAt,
    horarioIncerto: horario.horarioIncerto,
    arquivoNomeOriginal: extractOriginalFileName(data.message),
    source: data.source ?? null,
    serverUrl: body.server_url ?? null,
    instance: body.instance ?? null,
    apikey: body.apikey ?? null,
    mensagemRespondida: data.contextInfo?.stanzaId ?? null,
    arquivoUrl: null,
  };
}

export function isAllowedEvolutionChat(remoteJid) {
  if (!remoteJid) return false;
  return remoteJid.includes('@s.whatsapp.net') || remoteJid.includes('@lid');
}

export function isMediaMessageType(messageType) {
  return ['imageMessage', 'videoMessage', 'audioMessage', 'documentMessage', 'stickerMessage'].includes(
    messageType || '',
  );
}

export function extractOriginalFileName(source) {
  if (!source || typeof source !== 'object') return null;

  const stack = [source];
  const seen = new Set();

  while (stack.length) {
    const current = stack.pop();
    if (!current || typeof current !== 'object' || seen.has(current)) continue;
    seen.add(current);

    const fileName = current.fileName || current.filename || current.file_name || current.originalFileName;
    if (typeof fileName === 'string' && fileName.trim()) {
      return fileName.trim();
    }

    for (const value of Object.values(current)) {
      if (value && typeof value === 'object') {
        stack.push(value);
      }
    }
  }

  return null;
}
