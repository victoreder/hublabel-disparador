import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import test from 'node:test';

process.env.SUPABASE_SERVICE_ROLE_KEY ??= 'test';
process.env.SUPABASE_URL ??= 'http://localhost';

const { lerValor, montarPayloadEvento, montarUserData, normalizarTelefone } = await import(
  '../src/inbound/pixel/metaPixel.js'
);
const { ROTAS_PROTEGIDAS, NIVEL } = await import('../src/inbound/auth/autenticar.js');

const sha = (v) => createHash('sha256').update(v).digest('hex');

test('telefone: só dígitos com DDI; grupo e LID não são telefone', () => {
  assert.equal(normalizarTelefone('5548999998888@s.whatsapp.net'), '5548999998888');
  assert.equal(normalizarTelefone('+55 (48) 99999-8888'), '5548999998888');
  assert.equal(normalizarTelefone('48999998888'), '5548999998888');
  assert.equal(normalizarTelefone('120363000000000000@g.us'), null);
  assert.equal(normalizarTelefone('123456789@lid'), null);
  assert.equal(normalizarTelefone(''), null);
});

test('user_data vai com hash SHA-256 e normalizado', () => {
  const ud = montarUserData({ telefone: '5548999998888', email: ' Joao@Email.com ', nome: 'João da Silva', contatoId: 7 });
  assert.deepEqual(ud.ph, [sha('5548999998888')]);
  assert.deepEqual(ud.em, [sha('joao@email.com')]);
  assert.deepEqual(ud.fn, [sha('joao')]);
  assert.deepEqual(ud.ln, [sha('silva')]);
  assert.deepEqual(ud.external_id, [sha('7')]);
  assert.deepEqual(ud.country, [sha('br')]);
  assert.deepEqual(montarUserData({ email: 'invalido' }), {});
});

test('payload do evento: valor/moeda, Purchase sempre com custom_data e código de teste', () => {
  const body = montarPayloadEvento({
    evento: 'Purchase',
    eventId: 'crm-1',
    eventTime: 100,
    userData: { ph: ['x'] },
    valor: 199.999,
    moeda: 'brl',
    testEventCode: 'TEST1',
  });
  assert.equal(body.test_event_code, 'TEST1');
  assert.deepEqual(body.data[0], {
    event_name: 'Purchase',
    event_time: 100,
    event_id: 'crm-1',
    action_source: 'chat',
    user_data: { ph: ['x'] },
    custom_data: { value: 200, currency: 'BRL' },
  });
  assert.deepEqual(montarPayloadEvento({ evento: 'Purchase', eventId: 'a', userData: {} }).data[0].custom_data, {
    value: 0,
    currency: 'BRL',
  });
  assert.equal(montarPayloadEvento({ evento: 'Lead', eventId: 'a', userData: {} }).data[0].custom_data, undefined);
});

test('valor digitado no chat', () => {
  assert.equal(lerValor('1.234,56'), 1234.56);
  assert.equal(lerValor('R$ 99,90'), 99.9);
  assert.equal(lerValor('150.5'), 150.5);
  assert.equal(lerValor(42), 42);
  assert.equal(lerValor(''), null);
  assert.throws(() => lerValor('abc'));
});

test('rotas do pixel são protegidas', () => {
  assert.equal(ROTAS_PROTEGIDAS['/pixel-meta/salvar'], NIVEL.ADMIN_CONTA);
  assert.equal(ROTAS_PROTEGIDAS['/pixel-meta/status'], NIVEL.LOGADO);
  assert.equal(ROTAS_PROTEGIDAS['/pixel-meta/enviar-evento'], NIVEL.LOGADO);
});

test('validar pixel: envia evento de teste (POST /events), não lê o pixel — token de CAPI não tem permissão de leitura', async () => {
  const { validarPixel, CODIGO_TESTE_VALIDACAO } = await import('../src/inbound/pixel/metaPixel.js');
  const original = globalThis.fetch;
  const chamadas = [];
  try {
    globalThis.fetch = async (url, init) => {
      chamadas.push({ url, init });
      return new Response(JSON.stringify({ events_received: 1 }), { status: 200 });
    };
    await validarPixel('123456789012345', 'EAAB' + 'x'.repeat(30), 'TEST999');
    assert.equal(chamadas.length, 1);
    assert.match(chamadas[0].url, /\/123456789012345\/events$/);
    assert.equal(chamadas[0].init.method, 'POST');
    assert.equal(JSON.parse(chamadas[0].init.body).test_event_code, 'TEST999');

    await validarPixel('123456789012345', 'EAAB' + 'x'.repeat(30));
    assert.equal(JSON.parse(chamadas[1].init.body).test_event_code, CODIGO_TESTE_VALIDACAO);

    globalThis.fetch = async () =>
      new Response(JSON.stringify({ error: { message: 'Invalid OAuth access token' } }), { status: 400 });
    await assert.rejects(validarPixel('123456789012345', 'EAAB' + 'x'.repeat(30)), /recusou o pixel\/token: Invalid OAuth/);
  } finally {
    globalThis.fetch = original;
  }
});
