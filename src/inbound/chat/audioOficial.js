import { spawn } from 'node:child_process';
import { randomUUID } from 'node:crypto';
import { unlink, writeFile, readFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { HttpError } from '../meta/httpError.js';

/*
 * Áudio da API oficial vai como M4A/AAC comum (sem "voice"). O OGG/Opus gerado pelo
 * ffmpeg chega como mensagem de voz, toca no Android e no Web, mas o WhatsApp do iPhone
 * diz "Não foi possível baixar o áudio". M4A/AAC toca em todos.
 */
const MIME_M4A = 'audio/mp4';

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
        '-vn',
        '-map_metadata',
        '-1',
        '-map_chapters',
        '-1',
        '-c:a',
        'aac',
        '-b:a',
        '64k',
        '-ar',
        '44100',
        '-ac',
        '1',
        '-movflags',
        '+faststart',
        '-f',
        'mp4',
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
      reject(new HttpError(`Falha ao converter audio para m4a. ${stderr.trim()}`.trim(), 502));
    });
  });
}

export async function prepararAudioOficial(file) {
  if (!file?.buffer?.length) throw new HttpError('Arquivo obrigatorio.', 400);

  const id = randomUUID();
  const inputPath = join(tmpdir(), `${id}-in`);
  const outputPath = join(tmpdir(), `${id}.m4a`);

  await writeFile(inputPath, file.buffer);
  try {
    await converterComFfmpeg(inputPath, outputPath);
    const buffer = await readFile(outputPath);
    if (!buffer.length) throw new HttpError('Conversao de audio gerou arquivo vazio.', 502);
    return {
      buffer,
      originalname: 'audio.m4a',
      mimetype: MIME_M4A,
      convertido: true,
    };
  } finally {
    await Promise.all([unlink(inputPath).catch(() => {}), unlink(outputPath).catch(() => {})]);
  }
}
