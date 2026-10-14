import assert from 'node:assert/strict';
import { test } from 'node:test';
import { parse } from 'parse5';

process.env.SUPABASE_SERVICE_ROLE_KEY ??= 'test';
process.env.SUPABASE_URL ??= 'http://127.0.0.1:9';

const { otimizarTela } = await import('../src/inbound/paginas/otimizar.js');

const BACK = 'https://exemplo.com/webhook';
const grande = (marca) => `/* ${marca} */\n${'var x = 1;\n'.repeat(400)}`;

function scripts(html) {
  const out = [];
  (function walk(n) {
    if (n.tagName === 'script' || n.tagName === 'link' || n.tagName === 'style') {
      out.push({ tag: n.tagName, attrs: Object.fromEntries(n.attrs.map((a) => [a.name, a.value])) });
    }
    for (const c of n.childNodes ?? []) walk(c);
  })(parse(html));
  return out;
}

test('extrai scripts/estilos grandes na mesma ordem e mantém os pequenos inline', async () => {
  const html = `<!doctype html><html><head>
<script>window.a = 1;</script>
<style>${'.a{color:red}\n'.repeat(300)}</style>
<script type="module">import { createClient } from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.95.0/+esm'; ${grande('mod')}</script>
<script>${grande('classico')}</script>
<script defer>${grande('com-atributo')}</script>
<script id="dados" type="application/json">{"a":1}</script>
<script id="comid">${grande('comid')}</script>
</head><body><p>oi</p></body></html>`;
  const { html: out, assets } = await otimizarTela(html, { backUrl: BACK });
  const tags = scripts(out);
  // ordem: inline pequeno, link css, módulo externo, clássico externo, com defer inline, json, com id inline, prefetch
  assert.equal(tags[0].tag, 'script');
  assert.equal(tags[0].attrs.src, undefined);
  assert.equal(tags[1].tag, 'link');
  assert.match(tags[1].attrs.href, /^https:\/\/exemplo\.com\/webhook\/assets\/[\w-]+\.css$/);
  assert.equal(tags[2].attrs.type, 'module');
  assert.match(tags[2].attrs.src, /\/assets\/[\w-]+\.js$/);
  assert.match(tags[3].attrs.src, /\/assets\/[\w-]+\.js$/);
  assert.deepEqual(Object.keys(tags[3].attrs), ['src']);
  // Script inline com atributo próprio (defer, id...) fica inline: nada muda para ele.
  assert.equal(tags[4].attrs.src, undefined);
  assert.equal(tags[4].attrs.defer, '');
  assert.equal(tags[5].attrs.type, 'application/json');
  assert.equal(tags[6].attrs.id, 'comid');
  assert.equal(tags[6].attrs.src, undefined);
  const modulo = assets.find((a) => tags[2].attrs.src.endsWith(a.nome));
  assert.ok(modulo.corpo.includes('/assets/'), 'import do supabase-js aponta para o módulo local');
  assert.ok(!modulo.corpo.includes('cdn.jsdelivr.net'));
  const wrapper = assets.find((a) => a.nome.endsWith('.mjs'));
  assert.ok(wrapper.corpo.includes(`${BACK}/vendor/supabase-js-2.95.0.mjs`));
  assert.ok(out.includes('speculationrules'), 'script de pré-carregamento no fim do body');
});

test('troca CDNs: Chart.js local, remove Alpine/marked, Tailwind vira CSS no fim do head', async () => {
  const html = `<!doctype html><html><head>
<script src="https://cdn.tailwindcss.com"></script>
<script>
  tailwind.config = { theme: {} }
</script>
<script src="https://cdnjs.cloudflare.com/ajax/libs/Chart.js/3.9.1/chart.min.js" defer></script>
<script defer src="https://cdn.jsdelivr.net/npm/alpinejs@3.x.x/dist/cdn.min.js"></script>
<script src="https://cdn.jsdelivr.net/npm/marked/marked.min.js"></script>
<style>.b{color:blue}</style>
</head><body class="p-4"></body></html>`;
  const { html: out } = await otimizarTela(html, { backUrl: BACK, tailwindCss: '.p-4{padding:1rem}' });
  assert.ok(!out.includes('cdn.tailwindcss.com'));
  assert.ok(!out.includes('tailwind.config'));
  assert.ok(!out.includes('alpinejs'));
  assert.ok(!out.includes('marked'));
  assert.ok(out.includes(`<script src="${BACK}/vendor/chart-3.9.1.min.js" defer></script>`));
  const tags = scripts(out);
  const ultimoDoHead = tags.filter((t) => t.tag !== 'script' || !t.attrs.src).at(-2);
  assert.equal(ultimoDoHead.tag, 'link', 'CSS do Tailwind depois dos <style> da tela, como o CDN fazia');
});

test('sem Tailwind compilado, mantém o CDN e a config', async () => {
  const html = `<html><head><script src="https://cdn.tailwindcss.com"></script><script>tailwind.config = {}</script></head><body></body></html>`;
  const { html: out } = await otimizarTela(html, { backUrl: BACK, tailwindCss: null });
  assert.ok(out.includes('cdn.tailwindcss.com'));
  assert.ok(out.includes('tailwind.config'));
});
