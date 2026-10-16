import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';
import { modelosTranscricao, modelosVisao, nomeArquivoAudio } from '../src/inbound/agent/midiaModelos.js';

// preprocess.js importa o supabase (exige env); por isso a checagem é feita no fonte.
const preprocessSource = await readFile(new URL('../src/inbound/agent/preprocess.js', import.meta.url), 'utf8');

test('áudio e imagem usam modelos fixos, nunca o modelo do agente', () => {
  assert.doesNotMatch(preprocessSource, /agente\??\.modelo|resolverModeloAgente/);
  assert.deepEqual(modelosTranscricao({ whisperModel: 'whisper-1' }), ['whisper-1', 'gpt-4o-mini-transcribe']);
  assert.deepEqual(modelosVisao({ visionModel: 'gpt-4o-mini' }), ['gpt-4o-mini', 'gpt-5-mini']);
});

test('modelo do .env vem primeiro e os padrões ficam de reserva', () => {
  assert.deepEqual(modelosTranscricao({ whisperModel: 'gpt-4o-transcribe' }), [
    'gpt-4o-transcribe',
    'whisper-1',
    'gpt-4o-mini-transcribe',
  ]);
  assert.deepEqual(modelosVisao({}), ['gpt-4o-mini', 'gpt-5-mini']);
});

test('nome do arquivo de áudio segue o formato real', () => {
  assert.equal(nomeArquivoAudio('audio/ogg; codecs=opus', 'https://x/a'), 'audio.ogg');
  assert.equal(nomeArquivoAudio('audio/mpeg', 'https://x/a.ogg'), 'audio.mp3');
  assert.equal(nomeArquivoAudio('application/octet-stream', 'https://x/arq.m4a?t=1'), 'audio.m4a');
  assert.equal(nomeArquivoAudio('', 'https://x/arq.opus'), 'audio.ogg');
  assert.equal(nomeArquivoAudio('', 'https://x/arq.bin'), 'audio.ogg');
});
