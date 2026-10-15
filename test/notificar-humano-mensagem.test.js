import test from 'node:test';
import assert from 'node:assert/strict';

process.env.SUPABASE_SERVICE_ROLE_KEY ??= 'test';
process.env.SUPABASE_URL ??= 'http://localhost';

const { buildMensagemNotificacao, mensagemPrecisaDeIa, preencherMensagemComIa } = await import(
  '../src/inbound/agent/notifyHuman.js'
);

const job = { telefone: '5511999999999@s.whatsapp.net', nomeContato: 'Maria' };

test('substitui variáveis conhecidas em [x], {x} e {{x}}', () => {
  const msg = buildMensagemNotificacao({}, { mensagem: 'Nome: [nome] | Tel: {telefone} | {{ Nome }}' }, job);
  assert.equal(msg, 'Nome: Maria | Tel: 5511999999999 | Maria');
});

test('mantém variáveis desconhecidas para a IA preencher', () => {
  const msg = buildMensagemNotificacao({}, { mensagem: 'Nome: [nome]\nResumo: [resumo da conversa]' }, {});
  assert.equal(msg, 'Nome: [nome]\nResumo: [resumo da conversa]');
});

test('detecta quando a mensagem precisa da IA', () => {
  assert.equal(mensagemPrecisaDeIa('Cliente quer falar com um atendente'), false);
  assert.equal(mensagemPrecisaDeIa('Nome: (nome)'), true);
  assert.equal(mensagemPrecisaDeIa('Preencha com resumo da conversa'), true);
});

test('preenche o modelo com a IA usando a conversa', async (t) => {
  let corpo;
  t.mock.method(globalThis, 'fetch', async (_url, init) => {
    corpo = JSON.parse(init.body);
    return {
      ok: true,
      json: async () => ({
        choices: [{ message: { content: 'Nome: João\nResumo: quer orçamento' } }],
        usage: { total_tokens: 42 },
      }),
    };
  });

  const r = await preencherMensagemComIa('Nome: [nome]\nResumo: preencha com resumo da conversa', {
    job: {},
    agente: { modelo: 'gpt-4o-mini' },
    agentConfig: { openaiApiKey: 'sk-test' },
    history: [{ role: 'user', content: 'Oi, sou o João e quero um orçamento' }],
  });

  assert.equal(r.mensagem, 'Nome: João\nResumo: quer orçamento');
  assert.equal(r.totalTokens, 42);
  assert.match(corpo.messages[1].content, /Cliente: Oi, sou o João/);
});

test('sem marcas de modelo não chama a IA', async (t) => {
  const fetchMock = t.mock.method(globalThis, 'fetch', async () => {
    throw new Error('não deveria chamar');
  });
  const r = await preencherMensagemComIa('Cliente pediu atendente', { agentConfig: { openaiApiKey: 'sk' } });
  assert.equal(r.mensagem, 'Cliente pediu atendente');
  assert.equal(fetchMock.mock.callCount(), 0);
});
