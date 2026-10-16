import { logger } from '../../logger.js';
import { fetchMensagemArquivoUrl } from '../../supabase.js';
import { lembrarDescricaoImagem } from './imageInput.js';
import { modelosTranscricao, modelosVisao, nomeArquivoAudio } from './midiaModelos.js';
import { sendTextReply } from './sendReply.js';

const MEDIA_MESSAGE_TYPES = new Set(['imageMessage', 'audioMessage', 'videoMessage', 'documentMessage', 'stickerMessage']);

async function resolveArquivoUrl(job) {
  if (job.arquivoUrl) return job.arquivoUrl;
  if (!job.mensagemId) return null;
  try {
    return await fetchMensagemArquivoUrl(job.mensagemId);
  } catch (error) {
    logger.warn('Falha ao buscar arquivoUrl da mensagem', {
      mensagemId: job.mensagemId,
      message: error.message,
    });
    return null;
  }
}

async function fetchBufferFromUrl(url) {
  const response = await fetch(url);
  if (!response.ok) throw new Error(`Falha ao baixar arquivo: ${response.status}`);
  const arrayBuffer = await response.arrayBuffer();
  return { buffer: Buffer.from(arrayBuffer), contentType: response.headers.get('content-type') || '' };
}

/** Tenta cada modelo da lista até um responder; o modelo do agente nunca entra aqui. */
async function comFallbackDeModelo(modelos, tarefa, chamar) {
  let ultimoErro;
  for (const model of modelos) {
    try {
      return await chamar(model);
    } catch (error) {
      ultimoErro = error;
      logger.warn(`Falha em ${tarefa} — tentando próximo modelo`, { model, message: error.message });
    }
  }
  throw ultimoErro;
}

async function transcribeAudio(agentConfig, buffer, filename = 'audio.ogg') {
  return comFallbackDeModelo(modelosTranscricao(agentConfig), 'transcrição de áudio', async (model) => {
    const form = new FormData();
    form.append('file', new Blob([buffer]), filename);
    form.append('model', model);
    form.append('language', 'pt');

    const response = await fetch('https://api.openai.com/v1/audio/transcriptions', {
      method: 'POST',
      headers: { Authorization: `Bearer ${agentConfig.openaiApiKey}` },
      body: form,
    });

    const json = await response.json().catch(() => ({}));
    if (!response.ok) {
      throw new Error(json?.error?.message || `Falha na transcrição (${response.status})`);
    }
    return json.text?.trim() || '';
  });
}

async function analyzeImage(agentConfig, buffer, mimeType = 'image/jpeg') {
  const base64 = buffer.toString('base64');
  return comFallbackDeModelo(modelosVisao(agentConfig), 'análise de imagem', async (model) => {
    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${agentConfig.openaiApiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model,
        messages: [
          {
            role: 'user',
            content: [
              {
                type: 'text',
                text: 'Descreva de forma objetiva e detalhada o que aparece nesta imagem: objetos, pessoas, produtos, cores, textos visíveis e contexto. Responda apenas com a descrição.',
              },
              {
                type: 'image_url',
                image_url: { url: `data:${mimeType};base64,${base64}` },
              },
            ],
          },
        ],
      }),
    });

    const json = await response.json().catch(() => ({}));
    if (!response.ok) {
      throw new Error(json?.error?.message || `Falha na análise de imagem (${response.status})`);
    }
    return json.choices?.[0]?.message?.content?.trim() || '';
  });
}

/**
 * Retorna texto para o agente, ou null para abortar (mensagem fallback já enviada).
 */
export async function preprocessInput(job, agente, agentConfig) {
  const type = job.messageType || 'conversation';
  const texto = job.textoEntrada?.trim() || '';

  if (MEDIA_MESSAGE_TYPES.has(type) && !job.arquivoUrl) {
    job.arquivoUrl = await resolveArquivoUrl(job);
  }

  if (type === 'conversation' || type === 'documentMessage') {
    if ((job.isButtonReply || job.idInterativo) && texto) {
      return `O contato clicou no botão: "${texto}"`;
    }
    return texto || '(mensagem vazia)';
  }

  if (type === 'audioMessage') {
    if (!agente?.ouvirAudio) {
      await sendTextReply(
        job,
        'infelizmente não consigo ouvir audios, pode digitar por favor',
        agentConfig,
      );
      return null;
    }
    if (!job.arquivoUrl) return texto || '(áudio sem URL)';
    try {
      const { buffer, contentType } = await fetchBufferFromUrl(job.arquivoUrl);
      const filename = nomeArquivoAudio(contentType, job.arquivoUrl);
      return (await transcribeAudio(agentConfig, buffer, filename)) || '(áudio sem fala detectada)';
    } catch (error) {
      logger.warn('Falha ao transcrever áudio', {
        agenteId: agente?.id ?? null,
        conversaId: job.conversaId ?? null,
        message: error.message,
      });
      return texto || '(falha ao transcrever áudio)';
    }
  }

  if (type === 'imageMessage') {
    if (!agente?.analisarImagens) {
      return texto || '(imagem recebida)';
    }
    if (!job.arquivoUrl) return texto || '(imagem sem URL)';
    try {
      const { buffer, contentType } = await fetchBufferFromUrl(job.arquivoUrl);
      const mime = contentType.split(';')[0].trim().toLowerCase();
      const descricao = await analyzeImage(agentConfig, buffer, mime.startsWith('image/') ? mime : 'image/jpeg');
      if (!descricao) return texto || '(imagem)';
      lembrarDescricaoImagem(job.conversaId, descricao);
      return texto ? `${descricao}\n\n${texto}` : descricao;
    } catch (error) {
      logger.warn('Falha ao analisar imagem', {
        agenteId: agente?.id ?? null,
        conversaId: job.conversaId ?? null,
        message: error.message,
      });
      return texto || '(falha ao analisar imagem)';
    }
  }

  return texto || `(${type})`;
}
