import { test } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { mkdtempSync, readFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { prepararAudioOficial } from '../src/inbound/chat/audioOficial.js';

const dir = mkdtempSync(join(tmpdir(), 'audio-oficial-'));

function gerar(nome, args) {
  const saida = join(dir, nome);
  execFileSync('ffmpeg', ['-hide_banner', '-loglevel', 'error', '-y', '-f', 'lavfi', '-i', 'sine=duration=1', ...args, saida]);
  return readFileSync(saida);
}

function ehOggOpusMono(buffer) {
  const i = buffer.indexOf('OpusHead', 0, 'latin1');
  return buffer.toString('latin1', 0, 4) === 'OggS' && i >= 0 && buffer[i + 9] === 1;
}

test('WebM do MediaRecorder com mimetype "codecs=opus" é convertido', async () => {
  const buffer = gerar('a.webm', ['-c:a', 'libopus']);
  const r = await prepararAudioOficial({ buffer, mimetype: 'audio/webm;codecs=opus', originalname: 'audio.webm' });
  assert.equal(r.convertido, true);
  assert.ok(ehOggOpusMono(r.buffer));
  // A Meta não aceita "audio/ogg" puro para voz.
  assert.equal(r.mimetype, 'audio/ogg; codecs=opus');
});

test('.ogg com Vorbis é convertido', async () => {
  const buffer = gerar('v.ogg', ['-c:a', 'libvorbis']);
  const r = await prepararAudioOficial({ buffer, mimetype: 'audio/ogg', originalname: 'a.ogg' });
  assert.equal(r.convertido, true);
  assert.ok(ehOggOpusMono(r.buffer));
});

test('OGG/Opus mono passa direto', async () => {
  const buffer = gerar('m.ogg', ['-ac', '1', '-c:a', 'libopus']);
  const r = await prepararAudioOficial({ buffer, mimetype: 'application/octet-stream', originalname: 'x' });
  assert.equal(r.convertido, false);
  assert.equal(r.buffer, buffer);
});
