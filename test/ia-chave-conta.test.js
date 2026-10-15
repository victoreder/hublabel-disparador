import assert from 'node:assert/strict';
import test from 'node:test';

process.env.SUPABASE_SERVICE_ROLE_KEY ??= 'test';
process.env.SUPABASE_URL ??= 'http://localhost';
process.env.BACK_URL ??= 'http://localhost:3000';

const CHAVE_ADMIN = 'sk-admin-0000000000000000000000';
const CHAVE_CLIENTE = 'sk-cliente-1111111111111111111111';

// Banco falso: o supabase-js usa o fetch global.
const banco = {
  planos: { 'conta-admin': false, 'conta-cliente': true, 'conta-sem-chave': true },
  chaves: { 'conta-cliente': CHAVE_CLIENTE },
};

function json(body, status = 200) {
  return new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json' } });
}

globalThis.fetch = async (input) => {
  const url = new URL(typeof input === 'string' ? input : input.url);
  const tabela = decodeURIComponent(url.pathname.split('/').pop());
  const id = (url.searchParams.get('id') || url.searchParams.get('contaId') || '').replace(/^eq\./, '');
  if (tabela === 'SAAS_Config_IA') return json([{ apikey: CHAVE_ADMIN, tipoIA: 'openai' }]);
  if (tabela === 'vw_Contas_Com_Plano') return json(id in banco.planos ? [{ iaChaveCliente: banco.planos[id] }] : []);
  if (tabela === 'SAAS_Contas_Config_IA') return json(banco.chaves[id] ? [{ apikey: banco.chaves[id] }] : []);
  throw new Error(`fetch inesperado: ${url}`);
};

const { ChaveIaClienteAusenteError, resolverChaveIa, statusChaveConta } = await import(
  '../src/inbound/ia/chaveConta.js'
);
const { getAgentConfig } = await import('../src/inbound/agent/config.js');

test('plano padrão usa a chave do admin', async () => {
  assert.deepEqual(await resolverChaveIa('conta-admin'), { apiKey: CHAVE_ADMIN, chaveCliente: false });
  assert.deepEqual(await resolverChaveIa(null), { apiKey: CHAVE_ADMIN, chaveCliente: false });
});

test('plano com chave do cliente usa a chave da conta', async () => {
  assert.deepEqual(await resolverChaveIa('conta-cliente'), { apiKey: CHAVE_CLIENTE, chaveCliente: true });
  const cfg = await getAgentConfig('conta-cliente');
  assert.equal(cfg.openaiApiKey, CHAVE_CLIENTE);
  assert.equal(cfg.chaveIaCliente, true);
});

test('chave do cliente sem cadastro não cai na chave do admin', async () => {
  await assert.rejects(resolverChaveIa('conta-sem-chave'), ChaveIaClienteAusenteError);
  await assert.rejects(getAgentConfig('conta-sem-chave'), ChaveIaClienteAusenteError);
});

test('status para a tela nunca devolve a chave inteira', async () => {
  const status = await statusChaveConta('conta-cliente');
  assert.deepEqual(status, { iaChaveCliente: true, configurada: true, final: `...${CHAVE_CLIENTE.slice(-4)}` });
  assert.ok(!JSON.stringify(status).includes(CHAVE_CLIENTE));
  assert.deepEqual(await statusChaveConta('conta-admin'), { iaChaveCliente: false, configurada: false, final: null });
});
