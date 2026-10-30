import { spawn } from 'node:child_process';
import { randomUUID } from 'node:crypto';
import { unlink, writeFile, readFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { HttpError } from '../meta/httpError.js';

// A Meta recusa o "audio/ogg" puro para voz: sem o codec o celular não baixa nem toca.
const MIME_OGG = 'audio/ogg; codecs=opus';

/**
 * Decide pelo conteúdo, não pelo mimetype/nome: o MediaRecorder do Chrome manda
 * "audio/webm;codecs=opus" e um .ogg pode ser Vorbis — nenhum dos dois toca no celular.
 * Só passa direto OGG com Opus mono (cabeçalho OpusHead na primeira página).
 */
function jaEhOggOpusMono(buffer) {
  if (buffer.length < 47 || buffer.toString('latin1', 0, 4) !== 'OggS') return false;
  const inicio = buffer.indexOf('OpusHead', 0, 'latin1');
  if (inicio < 0 || inicio > 64) return false;
  return buffer[inicio + 9] === 1;
}

function converterComFfmpeg(inputPath, outputPath) {
  return new Promise((resolve, reject) => {
    const proc = spawn(
      'ffmpeg',
      [
        '-hide_banner',
        '-loglevel',
        'error',
        '-y',
        '-i',
        inputPath,
        '-c:a',
        'libopus',
        '-b:a',
        '24k',
        '-application',
        'voip',
        '-ar',
        '48000',
        '-ac',
        '1',
        '-vn',
        '-map_metadata',
        '-1',
        '-f',
        'ogg',
        outputPath,
      ],
      { stdio: ['ignore', 'ignore', 'pipe'] },
    );

    let stderr = '';
    proc.stderr.on('data', (chunk) => {
      stderr += String(chunk);
    });
    proc.on('error', (error) => {
      if (error?.code === 'ENOENT') {
        reject(new HttpError('ffmpeg nao encontrado para converter o audio.', 500));
        return;
      }
      reject(error);
    });
    proc.on('close', (code) => {
      if (code === 0) {
        resolve();
        return;
      }
      reject(new HttpError(`Falha ao converter audio para ogg/opus. ${stderr.trim()}`.trim(), 502));
    });
  });
}

export async function prepararAudioOficial(file) {
  if (!file?.buffer?.length) throw new HttpError('Arquivo obrigatorio.', 400);

  if (jaEhOggOpusMono(file.buffer)) {
    return {
      buffer: file.buffer,
      originalname: String(file.originalname || 'audio.ogg').replace(/\.[^.]+$/, '') + '.ogg',
      mimetype: MIME_OGG,
      convertido: false,
    };
  }

  const id = randomUUID();
  const inputPath = join(tmpdir(), `${id}-in`);
  const outputPath = join(tmpdir(), `${id}.ogg`);

  await writeFile(inputPath, file.buffer);
  try {
    await converterComFfmpeg(inputPath, outputPath);
    const buffer = await readFile(outputPath);
    if (!buffer.length) throw new HttpError('Conversao de audio gerou arquivo vazio.', 502);
    return {
      buffer,
      originalname: 'audio.ogg',
      mimetype: MIME_OGG,
      convertido: true,
    };
  } finally {
    await Promise.all([unlink(inputPath).catch(() => {}), unlink(outputPath).catch(() => {})]);
  }
}
