import test from 'node:test';
import assert from 'node:assert/strict';

import { EvolutionError } from '../src/evolution/client.js';
import { UazapiError } from '../src/uazapi/client.js';
import { comRetryEnvio, isFalhaTransitoriaEnvio } from '../src/inbound/chat/retry.js';

process.env.SUPABASE_SERVICE_ROLE_KEY ??= 'test';
process.env.SUPABASE_URL ??= 'http://localhost';

const { isChatSendRequest } = await import('../src/inbound/routes/chatSend.js');

const semEspera = { esperas: [0, 0] };

test('Connection Closed em HTTP 500 é transitório e reenvia até dar certo', async () => {
  let chamadas = 0;
  const resultado = await comRetryEnvio(async () => {
    chamadas += 1;
    if (chamadas < 3) throw new EvolutionError(500, 'Error: Connection Closed', { message: 'Error: Connection Closed' });
    return { key: { id: 'ABC' } };
  }, semEspera);

  assert.equal(chamadas, 3);
  assert.deepEqual(resultado, { key: { id: 'ABC' } });
});

test('desiste após 3 tentativas e devolve o último erro', async () => {
  let chamadas = 0;
  await assert.rejects(
    comRetryEnvio(async () => {
      chamadas += 1;
      throw new EvolutionError(500, 'Error: Connection Closed');
    }, semEspera),
    /Connection Closed/,
  );
  assert.equal(chamadas, 3);
});

test('erros definitivos e 504 não são repetidos', async () => {
  for (const erro of [
    new EvolutionError(400, 'Bad Request'),
    new EvolutionError(500, 'number is not on whatsapp'),
    new EvolutionError(504, 'Gateway Timeout'),
    new Error('bug'),
  ]) {
    let chamadas = 0;
    await assert.rejects(
      comRetryEnvio(async () => {
        chamadas += 1;
        throw erro;
      }, semEspera),
    );
    assert.equal(chamadas, 1, erro.message);
  }
});

test('classifica falhas transitórias de Evolution, UazAPI e rede', () => {
  assert.equal(isFalhaTransitoriaEnvio(new EvolutionError(503, 'Service Unavailable')), true);
  assert.equal(isFalhaTransitoriaEnvio(new EvolutionError(502, 'Bad Gateway')), true);
  assert.equal(isFalhaTransitoriaEnvio(new UazapiError(500, 'connection closed')), true);
  assert.equal(isFalhaTransitoriaEnvio(new TypeError('fetch failed')), true);
  assert.equal(isFalhaTransitoriaEnvio(new UazapiError(401, 'unauthorized')), false);
});

test('rota do chat aceita a ação reenviarMensagem', () => {
  assert.equal(
    isChatSendRequest({ body: { acao: 'reenviarMensagem', idConexao: 1, idMensagem: 2 } }),
    true,
  );
});
