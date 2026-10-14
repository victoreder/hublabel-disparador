import assert from 'node:assert/strict';
import { mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';
import { pathToFileURL } from 'node:url';
import { buildSupabaseTelasModule } from '../src/inbound/paginas/supabaseTelas.js';

// Módulo das telas montado sobre um supabase-js falso, que só expõe o fetch configurado no cliente.
const pasta = mkdtempSync(join(tmpdir(), 'supabase-telas-'));
writeFileSync(
  join(pasta, 'base.mjs'),
  `export const marca = 'base';
export function createClient(url, key, opcoes) {
  const ouvintes = [];
  return {
    fetch: opcoes.global.fetch,
    emitir: (evento) => ouvintes.forEach((f) => f(evento, null)),
    auth: {
      getSession: async () => ({ data: { session: null } }),
      getUser: async () => ({ data: { user: null }, error: null }),
      onAuthStateChange: (f) => { ouvintes.push(f); return { data: { subscription: {} } }; },
    },
  };
}`,
);
let versao = 0;
async function carregarModulo() {
  const arquivo = join(pasta, `telas-${++versao}.mjs`);
  writeFileSync(arquivo, buildSupabaseTelasModule(pathToFileURL(join(pasta, 'base.mjs')).href));
  return import(pathToFileURL(arquivo).href);
}

const URL_SB = 'https://teste.supabase.co';
const jwt = (sub, role = 'authenticated') =>
  ['e30', Buffer.from(JSON.stringify({ sub, role })).toString('base64url'), 'x'].join('.');
const EU = '11111111-1111-4111-8111-111111111111';
const OUTRO = '22222222-2222-4222-8222-222222222222';

function ambiente() {
  const dados = new Map();
  globalThis.sessionStorage = {
    getItem: (k) => (dados.has(k) ? dados.get(k) : null),
    setItem: (k, v) => dados.set(k, String(v)),
    removeItem: (k) => dados.delete(k),
  };
  globalThis.location = { pathname: '/webhook/dashboard' };
  const rede = [];
  const respostas = { status: 200 };
  globalThis.fetch = async (url, init) => {
    rede.push({ url: String(url), metodo: (init && init.method) || 'GET' });
    await new Promise((r) => setTimeout(r, 5));
    return new Response(JSON.stringify([{ n: rede.length }]), {
      status: respostas.status,
      headers: { 'content-type': 'application/json', 'content-range': '0-0/1' },
    });
  };
  return { rede, respostas };
}

async function cliente() {
  const mod = await carregarModulo();
  assert.equal(mod.marca, 'base');
  return mod.createClient(URL_SB, 'anon');
}

const get = (c, caminho, sub = EU, extras = {}) =>
  c.fetch(`${URL_SB}${caminho}`, { method: 'GET', headers: { Authorization: `Bearer ${jwt(sub)}`, Accept: 'application/json', ...extras } });
const usuario = `/rest/v1/SAAS_Usuarios?select=contaId&auth_user_id=eq.${EU}`;

test('leituras do contexto saem uma vez e voltam iguais (também simultâneas)', async () => {
  const { rede } = ambiente();
  const c = await cliente();
  const [a, b] = await Promise.all([get(c, usuario), get(c, usuario)]);
  const terceira = await get(c, usuario);
  assert.equal(rede.length, 1);
  for (const r of [a, b, terceira]) {
    assert.equal(r.status, 200);
    assert.equal(r.headers.get('content-range'), '0-0/1');
    assert.deepEqual(await r.json(), [{ n: 1 }]);
  }
  await get(c, '/rest/v1/SAAS_Contas?select=plano&id=eq.abc');
  await get(c, '/rest/v1/SAAS_Contas?id=eq.abc&select=plano');
  await get(c, '/auth/v1/user');
  await get(c, '/auth/v1/user');
  assert.equal(rede.length, 3);
});

test('a tela seguinte (mesma aba) usa o que a anterior guardou', async () => {
  const { rede } = ambiente();
  await get(await cliente(), usuario);
  await get(await cliente(), usuario);
  assert.equal(rede.length, 1);
});

test('o que não é contexto da sessão não fica guardado', async () => {
  const { rede } = ambiente();
  const c = await cliente();
  const casos = [
    '/rest/v1/SAAS_Contatos?select=id&contaId=eq.abc',
    `/rest/v1/SAAS_Usuarios?select=nome&auth_user_id=eq.${OUTRO}`,
    '/rest/v1/SAAS_Usuarios?select=nome&contaId=eq.abc',
    '/rest/v1/SAAS_Usuarios?select=nome&id=eq.abc',
    `/rest/v1/SAAS_Usuarios?select=nome&auth_user_id=eq.${EU}&funcao=eq.admin`,
    '/rest/v1/SAAS_Contas?select=id&plano=eq.1',
    '/rest/v1/SAAS_Planos?select=id',
    // Contagens ao vivo e select=* (limite do plano, créditos).
    '/rest/v1/vw_Contas_Com_Plano?select=total_contatos,plano_qntContatos&id=eq.abc',
    '/rest/v1/vw_Contas_Com_Plano?select=*&id=eq.abc',
    '/rest/v1/vw_Contas_Com_Plano?id=eq.abc',
    '/rest/v1/SAAS_Contas?select=tokens&id=eq.abc',
  ];
  for (const caminho of casos) {
    await get(c, caminho);
    await get(c, caminho);
  }
  await get(c, '/rest/v1/SAAS_Contas?select=id&id=eq.abc', EU, { Prefer: 'count=exact' });
  await get(c, '/rest/v1/SAAS_Contas?select=id&id=eq.abc', EU, { Prefer: 'count=exact' });
  // Sem usuário logado (chave anônima) nada é guardado.
  await c.fetch(`${URL_SB}${usuario}`, { headers: { Authorization: `Bearer ${jwt(undefined, 'anon')}` } });
  await c.fetch(`${URL_SB}${usuario}`, { headers: { Authorization: `Bearer ${jwt(undefined, 'anon')}` } });
  assert.equal(rede.length, casos.length * 2 + 4);
});

test('cada usuário tem o seu cache', async () => {
  const { rede } = ambiente();
  const c = await cliente();
  await get(c, '/rest/v1/SAAS_Contas?select=plano&id=eq.abc', EU);
  await get(c, '/rest/v1/SAAS_Contas?select=plano&id=eq.abc', OUTRO);
  await get(c, '/rest/v1/SAAS_Contas?select=plano&id=eq.abc', EU);
  assert.equal(rede.length, 3);
});

test('resposta com erro não fica guardada', async () => {
  const { rede, respostas } = ambiente();
  const c = await cliente();
  respostas.status = 500;
  const [a, b] = await Promise.all([get(c, usuario), get(c, usuario)]);
  assert.equal(a.status, 500);
  assert.equal(b.status, 500);
  respostas.status = 200;
  // As duas simultâneas foram à rede (quem pegou carona refaz a sua); depois do 200, só uma.
  assert.equal(rede.length, 2);
  assert.equal((await get(c, usuario)).status, 200);
  await get(c, usuario);
  assert.equal(rede.length, 3);
});

test('qualquer escrita pelo cliente, RPC que não é get_/obter_, logout e SIGNED_OUT limpam o cache', async () => {
  const { rede } = ambiente();
  const c = await cliente();
  const escritas = [
    () => c.fetch(`${URL_SB}/rest/v1/SAAS_Usuarios?id=eq.1`, { method: 'PATCH', headers: {} }),
    () => c.fetch(`${URL_SB}/rest/v1/SAAS_Contas`, { method: 'POST', headers: {} }),
    () => c.fetch(`${URL_SB}/rest/v1/rpc/f_atualizar_funcao_usuario`, { method: 'POST', headers: {} }),
    () => c.fetch(`${URL_SB}/rest/v1/rpc/f_salvar_atribuicao_contatos_crm`, { method: 'POST', headers: {} }),
    () => c.fetch(`${URL_SB}/rest/v1/SAAS_Conex%C3%B5es`, { method: 'POST', headers: {} }),
    () => c.fetch(`${URL_SB}/rest/v1/SAAS_Contatos?id=eq.1`, { method: 'DELETE', headers: {} }),
    () => c.fetch(`${URL_SB}/auth/v1/logout?scope=global`, { method: 'POST', headers: {} }),
    () => c.emitir('SIGNED_OUT'),
    () => c.emitir('USER_UPDATED'),
  ];
  await get(c, usuario);
  let esperado = 1;
  for (const escrever of escritas) {
    await escrever();
    if (rede.length > esperado) esperado = rede.length;
    await get(c, usuario);
    esperado += 1;
    assert.equal(rede.length, esperado);
  }
  // RPC de leitura e o SIGNED_IN da abertura da tela não limpam.
  await c.fetch(`${URL_SB}/rest/v1/rpc/get_dashboard`, { method: 'POST', headers: {} });
  await c.fetch(`${URL_SB}/rest/v1/rpc/obter_url_uazapi`, { method: 'POST', headers: {} });
  c.emitir('SIGNED_IN');
  const antes = rede.length;
  await get(c, usuario);
  assert.equal(rede.length, antes);
});

test('expira em 60 s', async (t) => {
  const { rede } = ambiente();
  const c = await cliente();
  await get(c, usuario);
  const agora = Date.now();
  t.mock.method(Date, 'now', () => agora + 59_000);
  await get(c, usuario);
  assert.equal(rede.length, 1);
  Date.now.mock.mockImplementation(() => agora + 61_000);
  await get(c, usuario);
  assert.equal(rede.length, 2);
});

test('o painel admin não usa o cache', async () => {
  const { rede } = ambiente();
  globalThis.location = { pathname: '/webhook/adminpannel' };
  const c = await cliente();
  await get(c, usuario);
  await get(c, usuario);
  assert.equal(rede.length, 2);
});
