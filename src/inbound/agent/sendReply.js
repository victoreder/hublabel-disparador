import { createEvolutionClient, EvolutionError } from '../../evolution/client.js';
import {
  isEnderecamentoFallbackError,
  isLidJid,
  normalizeLidJid,
  resolveLidDoTelefone,
} from '../../evolution/lid.js';
import { assertContaAtiva, saveMensagemIA, updateConversaUltimaMensagem } from '../../supabase.js';
import { logger } from '../../logger.js';
import { prepararAudioOficial } from '../chat/audioOficial.js';
import { metaUploadWhatsAppMedia } from '../meta/graph.js';
import {
  createUazapiClient,
  extractUazapiMessageId,
  mapEvolutionMediaTypeToUazapi,
} from '../../uazapi/client.js';
import { stripActionMarkers } from './parseActions.js';
import { waitForMediaSettlement } from './mediaDeliveryBarrier.js';
import {
  classifyChunk,
  extractMediaUrl,
  fileNameFromUrl,
  guessMimeFromUrl,
  normalizeMediaUrl,
  plainTextFromChunk,
} from './parseResponse.js';

/** Evita reenviar a mesma URL de midia para o mesmo contato (ação + markdown, jobs paralelos). */
const recentMediaSends = new Map();
const MEDIA_DEDUPE_MS = 120_000;

function telefoneDigits(remoteJid) {
  return String(remoteJid || '').replace('@s.whatsapp.net', '').replace(/\D/g, '');
}

function evolutionClientFromJob(job) {
  const { serverUrl, apikey } = job.envio ?? {};
  if (!serverUrl || !apikey) return null;
  return createEvolutionClient({
    evolutionBaseUrl: String(serverUrl).replace(/\/+$/, ''),
    evolutionApiKey: apikey,
  });
}

function destinosEvolutionDoJob(job) {
  const telefone = job.telefone;
  const lid = normalizeLidJid(job.lid);
  if (!telefone && !lid) return [];
  if (lid && telefone) return [lid, telefone];
  if (lid) return [lid];
  return [telefone];
}

function mediaDedupeKey(job, url) {
  const who = job?.conversaId || job?.telefone || 'x';
  return `${who}:${normalizeMediaUrl(url)}`;
}

function shouldSkipDuplicateMedia(job, url) {
  const norm = normalizeMediaUrl(url);
  if (!norm) return false;
  const key = mediaDedupeKey(job, norm);
  const now = Date.now();
  const prev = recentMediaSends.get(key);
  if (prev && now - prev < MEDIA_DEDUPE_MS) return true;
  recentMediaSends.set(key, now);
  if (recentMediaSends.size > 2000) {
    for (const [k, ts] of recentMediaSends) {
      if (now - ts > MEDIA_DEDUPE_MS) recentMediaSends.delete(k);
    }
  }
  return false;
}

async function evolutionRequest(job, path, body) {
  const { serverUrl, instance, apikey } = job.envio ?? {};
  if (!serverUrl || !instance || !apikey) {
    throw new Error('Dados Evolution ausentes no job');
  }

  const baseUrl = serverUrl.replace(/\/+$/, '');
  const response = await fetch(`${baseUrl}${path}`, {
    method: 'POST',
    headers: {
      apikey,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(body),
  });

  const json = await response.json().catch(() => null);
  if (!response.ok) {
    const message = json?.message || json?.error || `Evolution HTTP ${response.status}`;
    throw new EvolutionError(response.status, String(message), json);
  }
  return json;
}

async function metaRequest(job, payload, agentConfig) {
  const { accessToken, phoneNumberId } = job.envio ?? {};
  if (!accessToken || !phoneNumberId) {
    throw new Error('Dados Meta ausentes no job');
  }

  const response = await fetch(
    `https://graph.facebook.com/${agentConfig.metaGraphApiVersion}/${phoneNumberId}/messages`,
    {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${accessToken}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    },
  );

  const json = await response.json().catch(() => ({}));
  if (!response.ok || json.error) {
    throw new Error(json.error?.message || `Meta HTTP ${response.status}`);
  }
  return json;
}

function buildMetaPayload(to, type, data) {
  const payload = {
    messaging_product: 'whatsapp',
    recipient_type: 'individual',
    to,
    type,
  };
  payload[type] = data;
  return payload;
}

export async function sendTextReply(job, text, agentConfig) {
  return sendAgentChunk(job, { kind: 'text', text }, agentConfig);
}

export async function sendAgentChunk(job, chunk, agentConfig) {
  await assertContaAtiva(job?.contaId);

  const sendStartedAt = Date.now();
  const kind = chunk.kind || classifyChunk(chunk.text);
  const text = stripActionMarkers(chunk.text);
  if (!text) return null;

  if (kind !== 'text') {
    const mediaUrl = extractMediaUrl(text);
    if (mediaUrl && shouldSkipDuplicateMedia(job, mediaUrl)) {
      logger.info('Midia bloqueada (duplicata recente)', {
        conversaId: job?.conversaId,
        kind,
        url: normalizeMediaUrl(mediaUrl),
      });
      return { skipped: true, reason: 'duplicate-media', arquivoUrl: mediaUrl };
    }
  }

  const apiOficial = Boolean(job.envio?.apiOficial);
  const provedorApi = String(job.envio?.provedorApi || '').toLowerCase();
  const number = job.telefone;
  const to = telefoneDigits(number);

  let sendResult;
  let mensagemSalvar;
  let tipoMensagem = 'conversation';
  let arquivoUrl = null;

  if (apiOficial) {
    sendResult = await sendMetaChunk(job, kind, text, to, agentConfig);
  } else if (provedorApi === 'uazapi' || job.canal === 'uazapi') {
    sendResult = await sendUazapiChunk(job, kind, text, to, agentConfig);
  } else {
    sendResult = await sendEvolutionChunk(job, kind, text, number, agentConfig);
  }

  if (kind === 'text') {
    mensagemSalvar = plainTextFromChunk(text);
    tipoMensagem = 'conversation';
  } else {
    arquivoUrl = extractMediaUrl(text);
    mensagemSalvar = '';
    tipoMensagem =
      kind === 'image'
        ? 'imageMessage'
        : kind === 'video'
          ? 'videoMessage'
          : kind === 'audio'
            ? 'audioMessage'
            : 'documentMessage';
  }

  const messageId =
    sendResult?.key?.id ||
    sendResult?.messages?.[0]?.id ||
    sendResult?.messageId ||
    extractUazapiMessageId(sendResult) ||
    null;

  await saveMensagemIA({
    contaId: job.contaId,
    conexaoId: job.conexaoId,
    conversaId: job.conversaId,
    mensagem: mensagemSalvar,
    tipoMensagem,
    arquivoUrl,
    ...(apiOficial
      ? { metaMessageId: messageId, metaStatus: 'sent' }
      : { messageEvolutionId: messageId }),
  });

  const mediaSettleMs = await waitForMediaSettlement(kind, agentConfig);

  logger.info('Agente: item enviado em ordem', {
    conversaId: job?.conversaId,
    kind,
    messageId,
    provedor: apiOficial ? 'meta' : provedorApi || 'evolution',
    confirmadoPeloProvedor: true,
    mediaSettleMs,
    durationMs: Date.now() - sendStartedAt,
  });

  // Não bloqueia o próximo chunk — update de conversa pode ir em background.
  Promise.resolve()
    .then(() =>
      updateConversaUltimaMensagem({
        telefone: job.telefone,
        conexaoId: job.conexaoId,
        agenteId: job.agenteId,
      }),
    )
    .catch((error) => {
      logger.warn('Falha ao atualizar última mensagem da conversa', {
        conversaId: job?.conversaId,
        message: error?.message || String(error),
      });
    });

  return { messageId, mensagem: mensagemSalvar, tipoMensagem, arquivoUrl, mediaSettleMs };
}

async function sendEvolutionOnce(job, kind, text, number, agentConfig) {
  const instance = job.envio.instance;
  const delay = Math.max(0, Number(agentConfig?.evolutionSendDelayMs ?? 300) || 0);

  if (kind === 'text') {
    return evolutionRequest(job, `/message/sendText/${instance}`, {
      number,
      text,
      delay,
    });
  }

  const mediaUrl = extractMediaUrl(text);
  if (!mediaUrl) {
    return evolutionRequest(job, `/message/sendText/${instance}`, {
      number,
      text: plainTextFromChunk(text) || text,
      delay,
    });
  }

  if (kind === 'audio') {
    return evolutionRequest(job, `/message/sendWhatsAppAudio/${instance}`, {
      number,
      audio: mediaUrl,
    });
  }

  const mediatype = kind === 'image' ? 'image' : kind === 'video' ? 'video' : 'document';
  const body = { number, mediatype, media: mediaUrl };

  if (mediatype === 'document') {
    body.mimetype = guessMimeFromUrl(mediaUrl);
    body.fileName = fileNameFromUrl(mediaUrl);
  }

  return evolutionRequest(job, `/message/sendMedia/${instance}`, body);
}

async function sendUazapiChunk(job, kind, text, to, agentConfig) {
  const { serverUrl, apikey } = job.envio ?? {};
  if (!serverUrl || !apikey) {
    throw new Error('Dados UazAPI ausentes no job');
  }

  const number = String(to || '').replace(/\D/g, '');
  if (!number) throw new Error('Destino UazAPI ausente no job');

  const client = createUazapiClient({
    baseUrl: String(serverUrl).replace(/\/+$/, ''),
    instanceToken: apikey,
  });

  const delay = Math.max(0, Number(agentConfig?.evolutionSendDelayMs ?? 300) || 0);

  if (kind === 'text') {
    return client.sendText(number, plainTextFromChunk(text) || text, { delay });
  }

  const mediaUrl = extractMediaUrl(text);
  if (!mediaUrl) {
    return client.sendText(number, plainTextFromChunk(text) || text, { delay });
  }

  const type = mapEvolutionMediaTypeToUazapi(
    kind === 'audio'
      ? 'audioMessage'
      : kind === 'image'
        ? 'imageMessage'
        : kind === 'video'
          ? 'videoMessage'
          : 'documentMessage',
  );

  return client.sendMedia({
    number,
    type,
    file: mediaUrl,
    ...(kind === 'document' ? { docName: fileNameFromUrl(mediaUrl) } : {}),
  });
}

/**
 * Contatos migrados para @lid falham no telefone (Nack 463).
 * Preferir lid do inbound quando conhecido; senão telefone + fallback on-demand.
 */
async function sendEvolutionChunk(job, kind, text, _number, agentConfig) {
  const destinos = destinosEvolutionDoJob(job);
  if (!destinos.length) throw new Error('Destino Evolution ausente no job');

  const tentados = new Set();
  let ultimoErro;

  while (destinos.length) {
    const destino = destinos.shift();
    if (!destino || tentados.has(destino)) continue;
    tentados.add(destino);

    try {
      const result = await sendEvolutionOnce(job, kind, text, destino, agentConfig);
      if (isLidJid(destino)) {
        logger.info('Agente enviou via @lid', {
          conversaId: job?.conversaId,
          enderecamento: 'lid',
        });
      }
      return result;
    } catch (err) {
      if (!isEnderecamentoFallbackError(err)) throw err;
      ultimoErro = err;

      logger.warn('Agente: falha de endereçamento Evolution — tentando outro JID', {
        conversaId: job?.conversaId,
        destino,
        message: err instanceof Error ? err.message : String(err),
      });

      if (!destinos.length && !isLidJid(destino)) {
        const evolution = evolutionClientFromJob(job);
        const lidResolvido = await resolveLidDoTelefone({
          evolutionClient: evolution,
          instanceName: job.envio?.instance,
          telefone: destino,
        });
        if (lidResolvido) destinos.push(lidResolvido);
      }
    }
  }

  throw ultimoErro || new Error('Falha ao enviar pela Evolution');
}

const AUDIO_META_MAX_BYTES = 16 * 1024 * 1024;

/**
 * A Meta só toca como mensagem de voz no celular OGG/Opus; mp3/webm/vorbis por link chegam
 * quebrados. Baixa, converte e sobe como mídia, igual ao envio de áudio do chat.
 */
async function enviarAudioMeta(job, to, mediaUrl, agentConfig) {
  try {
    const res = await fetch(mediaUrl);
    if (!res.ok) throw new Error(`HTTP ${res.status} ao baixar o audio`);
    const buffer = Buffer.from(await res.arrayBuffer());
    if (buffer.length > AUDIO_META_MAX_BYTES) throw new Error('Audio maior que 16 MB');
    const audio = await prepararAudioOficial({
      buffer,
      mimetype: String(res.headers.get('content-type') || ''),
      originalname: fileNameFromUrl(mediaUrl),
    });
    const mediaId = await metaUploadWhatsAppMedia({
      version: agentConfig.metaGraphApiVersion,
      phoneNumberId: job.envio?.phoneNumberId,
      accessToken: job.envio?.accessToken,
      buffer: audio.buffer,
      mimeType: audio.mimetype,
      filename: audio.originalname,
    });
    return metaRequest(job, buildMetaPayload(to, 'audio', { id: mediaId, voice: true }), agentConfig);
  } catch (error) {
    logger.warn('Agente: falha ao converter audio para a Meta — enviando por link', {
      message: error instanceof Error ? error.message : String(error),
    });
    return metaRequest(job, buildMetaPayload(to, 'audio', { link: mediaUrl }), agentConfig);
  }
}

async function sendMetaChunk(job, kind, text, to, agentConfig) {
  if (kind === 'text') {
    return metaRequest(
      job,
      buildMetaPayload(to, 'text', { body: plainTextFromChunk(text) || text }),
      agentConfig,
    );
  }

  const mediaUrl = extractMediaUrl(text);
  if (!mediaUrl) {
    return metaRequest(
      job,
      buildMetaPayload(to, 'text', { body: plainTextFromChunk(text) || text }),
      agentConfig,
    );
  }

  if (kind === 'image') {
    return metaRequest(job, buildMetaPayload(to, 'image', { link: mediaUrl }), agentConfig);
  }
  if (kind === 'video') {
    return metaRequest(job, buildMetaPayload(to, 'video', { link: mediaUrl }), agentConfig);
  }
  if (kind === 'audio') {
    return enviarAudioMeta(job, to, mediaUrl, agentConfig);
  }

  return metaRequest(
    job,
    buildMetaPayload(to, 'document', {
      link: mediaUrl,
      filename: fileNameFromUrl(mediaUrl),
    }),
    agentConfig,
  );
}

export async function notifyTokenUsage(job, agentConfig) {
  if (!agentConfig.calcularTokenUrl) return;
  try {
    await fetch(agentConfig.calcularTokenUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        idAgente: job.agenteId,
        telefone: job.telefone,
        origem: 'disparador-inbound',
      }),
    });
  } catch (error) {
    logger.warn('Falha ao notificar tokens', { message: error.message });
  }
}
