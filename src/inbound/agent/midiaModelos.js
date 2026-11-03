/**
 * Modelos fixos para ler mídia (transcrever áudio e descrever imagem).
 * Não dependem do modelo escolhido no agente: o agente só "pensa" com o modelo
 * dele, e a leitura de mídia fica sempre num modelo barato que aceita áudio/imagem.
 * Se o primeiro falhar, tenta o próximo da lista.
 */
export const MODELOS_TRANSCRICAO_PADRAO = ['whisper-1', 'gpt-4o-mini-transcribe'];
export const MODELOS_VISAO_PADRAO = ['gpt-4o-mini', 'gpt-5-mini'];

function semRepetir(lista) {
  return [...new Set(lista.map((m) => String(m || '').trim()).filter(Boolean))];
}

/** Modelo do .env (OPENAI_WHISPER_MODEL) primeiro, depois os padrões. */
export function modelosTranscricao(agentConfig) {
  return semRepetir([agentConfig?.whisperModel, ...MODELOS_TRANSCRICAO_PADRAO]);
}

/** Modelo do .env (OPENAI_VISION_MODEL) primeiro, depois os padrões. */
export function modelosVisao(agentConfig) {
  return semRepetir([agentConfig?.visionModel, ...MODELOS_VISAO_PADRAO]);
}

const EXTENSAO_POR_MIME = {
  'audio/ogg': 'ogg',
  'audio/opus': 'ogg',
  'audio/mpeg': 'mp3',
  'audio/mp3': 'mp3',
  'audio/mp4': 'm4a',
  'audio/x-m4a': 'm4a',
  'audio/m4a': 'm4a',
  'audio/aac': 'm4a',
  'audio/wav': 'wav',
  'audio/x-wav': 'wav',
  'audio/webm': 'webm',
  'audio/flac': 'flac',
  'video/mp4': 'mp4',
  'video/webm': 'webm',
};

const EXTENSOES_ACEITAS = new Set(['ogg', 'oga', 'opus', 'mp3', 'mp4', 'm4a', 'mpeg', 'mpga', 'wav', 'webm', 'flac']);

/**
 * Nome do arquivo enviado à transcrição. A OpenAI decide o formato pela
 * extensão, então um mp3/m4a enviado como "audio.ogg" é recusado.
 */
export function nomeArquivoAudio(contentType, url) {
  const mime = String(contentType || '').split(';')[0].trim().toLowerCase();
  if (EXTENSAO_POR_MIME[mime]) return `audio.${EXTENSAO_POR_MIME[mime]}`;
  let caminho = '';
  try {
    caminho = new URL(String(url || '')).pathname;
  } catch {
    caminho = String(url || '').split('?')[0];
  }
  const ext = caminho.match(/\.([a-z0-9]+)$/i)?.[1]?.toLowerCase();
  if (ext && EXTENSOES_ACEITAS.has(ext)) return ext === 'opus' || ext === 'oga' ? 'audio.ogg' : `audio.${ext}`;
  return 'audio.ogg';
}
