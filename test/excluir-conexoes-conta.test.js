import assert from 'node:assert/strict';
import test from 'node:test';

process.env.SUPABASE_SERVICE_ROLE_KEY ??= 'test';
process.env.SUPABASE_URL ??= 'http://localhost';
process.env.EVOLUTION_BASE_URL = 'http://evolution.local';
process.env.EVOLUTION_API_KEY = 'global-key';

const CONEXOES = [
  { id: 1, instanceName: 'loja-ABCDEF', Apikey: 'tok-evo', apiOficial: false, provedorApi: 'evolution', urlApi: null },
  { id: 2, instanceName: 'uazapi-loja', Apikey: 'tok-uaz', apiOficial: false, provedorApi: null, urlApi: null },
  { id: 3, instanceName: 'oficial-1', Apikey: null, apiOficial: true, provedorApi: 'oficial', urlApi: null },
  { id: 4, instanceName: 'sumiu-XYZ', Apikey: 'tok-x', apiOficial: false, provedorApi: 'evolution', urlApi: null },
  { id: 5, instanceName: 'quebrada-QQQ', Apikey: 'tok-q', apiOficial: false, provedorApi: 'evolution', urlApi: null },
];

const chamadas = [];
function json(body, status = 200) {
  return new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json' } });
}

globalThis.fetch = async (input, init = {}) => {
  const url = new URL(typeof input === 'string' ? input : input.url);
  const metodo = init.method || 'GET';
  if (url.hostname === 'localhost') {
    const tabela = decodeURIComponent(url.pathname.split('/').pop());
    if (tabela === 'SAAS_Conexões') {
      assert.equal(url.searchParams.get('contaId'), 'eq.conta-1');
      return json(CONEXOES);
    }
    if (tabela === 'SAAS_Config_Uazapi') return json([{ id: 1, url: 'http://uaz.local/', token: 'adm' }]);
    throw new Error(`tabela inesperada: ${tabela}`);
  }
  const headers = init.headers || {};
  chamadas.push({ metodo, url: url.href, apikey: headers.apikey, token: headers.token });
  if (url.pathname.endsWith('/sumiu-XYZ')) return json({ message: 'not found' }, 404);
  if (url.pathname === '/instance/delete/quebrada-QQQ') return json({ message: 'boom' }, 500);
  return json({ ok: true });
};

const { excluirConexoesConta } = await import('../src/inbound/acoes/excluirConexoesConta.js');

test('exclui na Evolution e na UazAPI as instâncias das conexões da conta', async () => {
  const r = await excluirConexoesConta('conta-1');

  assert.deepEqual(r.excluidas.map((c) => c.id), [1, 2, 4]);
  assert.deepEqual(r.oficiais.map((c) => c.id), [3]);
  assert.deepEqual(r.falhas.map((c) => c.id), [5]);
  assert.match(r.falhas[0].erro, /HTTP 500/);

  const feitas = chamadas.map((c) => `${c.metodo} ${c.url}`);
  assert.ok(feitas.includes('DELETE http://evolution.local/instance/logout/loja-ABCDEF'));
  assert.ok(feitas.includes('DELETE http://evolution.local/instance/delete/loja-ABCDEF'));
  assert.ok(feitas.includes('POST http://uaz.local/instance/disconnect'));
  assert.ok(feitas.includes('DELETE http://uaz.local/instance'));
  assert.ok(!feitas.some((f) => f.includes('oficial-1')));

  const evo = chamadas.find((c) => c.url.endsWith('/instance/delete/loja-ABCDEF'));
  assert.equal(evo.apikey, 'global-key');
  const uaz = chamadas.find((c) => c.url === 'http://uaz.local/instance');
  assert.equal(uaz.token, 'tok-uaz');
});

test('contaId é obrigatório', async () => {
  await assert.rejects(excluirConexoesConta(''), (e) => e.statusCode === 400);
});
