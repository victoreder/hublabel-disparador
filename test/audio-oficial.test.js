import { test } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { mkdtempSync, readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { prepararAudioOficial } from '../src/inbound/chat/audioOficial.js';

const dir = mkdtempSync(join(tmpdir(), 'audio-oficial-'));

function gerar(nome, args) {
  const saida = join(dir, nome);
  execFileSync('ffmpeg', ['-hide_banner', '-loglevel', 'error', '-y', '-f', 'lavfi', '-i', 'sine=duration=1', ...args, saida]);
  return readFileSync(saida);
}

function sonda(buffer) {
  const arquivo = join(dir, `sonda-${Math.random()}.m4a`);
  writeFileSync(arquivo, buffer);
  return JSON.parse(
    execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'stream=codec_name,channels:format=format_name', '-of', 'json', arquivo]),
  );
}

for (const [nome, args, mimetype] of [
  ['webm', ['-c:a', 'libopus', '-f', 'webm'], 'audio/webm;codecs=opus'],
  ['ogg', ['-ac', '1', '-c:a', 'libopus'], 'audio/ogg'],
  ['mp3', ['-ac', '2'], 'audio/mpeg'],
]) {
  test(`${nome} vira M4A/AAC mono (iPhone não toca o OGG/Opus do ffmpeg)`, async () => {
    const buffer = gerar(`a.${nome}`, args);
    const r = await prepararAudioOficial({ buffer, mimetype, originalname: `a.${nome}` });
    assert.equal(r.mimetype, 'audio/mp4');
    assert.equal(r.originalname, 'audio.m4a');
    const info = sonda(r.buffer);
    assert.match(info.format.format_name, /mp4|m4a/);
    assert.equal(info.streams[0].codec_name, 'aac');
    assert.equal(info.streams[0].channels, 1);
  });
}
