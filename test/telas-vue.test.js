import assert from 'node:assert/strict';
import { mkdirSync, mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';

process.env.SUPABASE_SERVICE_ROLE_KEY ??= 'test';
// Porta fechada: a leitura da personalização falha na hora e usa o padrão.
process.env.SUPABASE_URL ??= 'http://127.0.0.1:9';
process.env.SUPABASE_ANON_KEY ??= 'anon';
process.env.LOG_LEVEL ??= 'error';

// Build falso das telas em Vue: só a tela de login.
const app = mkdtempSync(join(tmpdir(), 'telas-vue-'));
mkdirSync(join(app, 'telas/login'), { recursive: true });
mkdirSync(join(app, 'assets'));
writeFileSync(
  join(app, 'telas/login/index.html'),
  '<!DOCTYPE html><html><head><title>Login - __HUB_NOME__</title>' +
    '<script type="module" crossorigin src="/__HUB_APP_BASE__/assets/login-abc.js"></script></head>' +
    '<body><div id="app"></div></body></html>',
);
writeFileSync(join(app, 'assets/login-abc.js'), 'console.log("__HUB_BACK_URL__", "/__HUB_APP_BASE__/assets/x.js");');
process.env.TELAS_APP_DIR = app;
// Os testes ligam e desligam a chave por conta própria.
delete process.env.TELAS_VUE;
delete process.env.TELAS_VUE_DESLIGADAS;

const { getAppAsset, renderPage } = await import('../src/inbound/paginas/render.js');
const { versaoApp } = await import('../src/inbound/paginas/vue.js');

const inboundConfig = { backUrl: 'https://exemplo.com/webhook', evolutionBaseUrl: '' };
const texto = (entry) => entry.body.toString('utf8');

function comEnv(vars, fn) {
  const antes = Object.fromEntries(Object.keys(vars).map((k) => [k, process.env[k]]));
  Object.assign(process.env, vars);
  return Promise.resolve(fn()).finally(() => {
    for (const [k, v] of Object.entries(antes)) {
      if (v === undefined) delete process.env[k];
      else process.env[k] = v;
    }
  });
}

test('tela com build em Vue sai em Vue, com placeholders e endereço dos arquivos trocados', async () => {
  const entry = await renderPage('login', inboundConfig);
  const html = texto(entry);
  assert.equal(entry.vue, true);
  assert.match(html, /<div id="app"><\/div>/);
  assert.ok(!/__HUB_[A-Z_]+__/.test(html), 'placeholder sem trocar');
  const m = html.match(/src="https:\/\/exemplo\.com\/webhook\/app\/([\w-]+)\/assets\/login-abc\.js"/);
  assert.ok(m, 'script do build com o endereço do servidor');
  // Mesmo tratamento das telas em HTML: script da sessão no <head>.
  assert.match(html, /X-Hub-Session/);

  const asset = await getAppAsset(m[1], 'assets/login-abc.js', inboundConfig);
  assert.equal(asset.imutavel, true);
  assert.equal(
    asset.body.toString('utf8'),
    `console.log("https://exemplo.com/webhook", "https://exemplo.com/webhook/app/${m[1]}/assets/x.js");`,
  );
});

test('tela sem build em Vue continua no HTML antigo', async () => {
  const entry = await renderPage('dashboard', inboundConfig);
  assert.equal(entry.vue, false);
  assert.ok(!texto(entry).includes('<div id="app"></div>'));
});

test('plano B: TELAS_VUE=0, TELAS_VUE_DESLIGADAS e ?legado=1 voltam para o HTML antigo', async () => {
  await comEnv({ TELAS_VUE: '0' }, async () => {
    assert.equal((await renderPage('login', inboundConfig)).vue, false);
  });
  await comEnv({ TELAS_VUE_DESLIGADAS: 'chat, login' }, async () => {
    assert.equal((await renderPage('login', inboundConfig)).vue, false);
  });
  assert.equal((await renderPage('login', inboundConfig, { legado: true })).vue, false);
  assert.equal((await renderPage('login', inboundConfig)).vue, true);
});

test('arquivos do build: só dentro de assets/, e versão desconhecida não fica em cache longo', async () => {
  assert.equal(await getAppAsset('x', '../telas/login/index.html', inboundConfig), null);
  assert.equal(await getAppAsset('x', 'assets/../../segredo.js', inboundConfig), null);
  assert.equal(await getAppAsset('x', 'assets/nao-existe.js', inboundConfig), null);
  const velho = await getAppAsset('versao-velha', 'assets/login-abc.js', inboundConfig);
  assert.equal(velho.imutavel, false);
  assert.ok(!velho.body.toString('utf8').includes('__HUB_'));
  assert.equal(typeof versaoApp({ a: 1 }), 'string');
});
