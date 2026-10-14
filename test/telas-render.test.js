import assert from 'node:assert/strict';
import { test } from 'node:test';

process.env.SUPABASE_SERVICE_ROLE_KEY ??= 'test';
// Porta fechada: a leitura da personalização falha na hora e usa o padrão.
process.env.SUPABASE_URL ??= 'http://127.0.0.1:9';
process.env.SUPABASE_ANON_KEY ??= 'anon';
process.env.LOG_LEVEL ??= 'error';

const { getAsset, loadPageTemplates, renderPage } = await import('../src/inbound/paginas/render.js');

const inboundConfig = { backUrl: 'https://exemplo.com/webhook', evolutionBaseUrl: '' };

test('telas montadas ao mesmo tempo: todo asset referenciado continua disponível', async () => {
  const slugs = [...loadPageTemplates().keys()];
  const entries = await Promise.all(slugs.map((slug) => renderPage(slug, inboundConfig)));
  for (const [i, entry] of entries.entries()) {
    assert.ok(entry, `${slugs[i]} não montou`);
    for (const nome of entry.assets) {
      assert.ok(getAsset(nome), `${slugs[i]}: asset ${nome} sumiu`);
      // Referenciado pelo HTML ou por outro asset (ex.: o módulo do supabase-js, importado pelo script da tela).
      const textos = [entry.body, ...entry.assets.map((n) => getAsset(n).body)].map((b) => b.toString('utf8'));
      assert.ok(textos.some((t) => t.includes(`/assets/${nome}`)), `${slugs[i]} não referencia ${nome}`);
    }
    assert.ok(entry.gzip.length > 0 && entry.br.length > 0);
  }
});

test('o HTML otimizado não aponta mais para os CDNs trocados', async () => {
  for (const slug of loadPageTemplates().keys()) {
    const html = (await renderPage(slug, inboundConfig)).body.toString('utf8');
    assert.ok(!html.includes('cdn.jsdelivr.net/npm/@supabase'), `${slug} ainda importa supabase-js do CDN`);
    assert.ok(!html.includes('cdn.tailwindcss.com'), `${slug} ainda usa cdn.tailwindcss.com`);
    assert.ok(!html.includes('alpinejs'), `${slug} ainda carrega Alpine`);
    assert.ok(!/__HUB_[A-Z_]+__/.test(html), `${slug} ficou com placeholder sem trocar`);
  }
});
