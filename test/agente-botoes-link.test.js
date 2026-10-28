import test from 'node:test';
import assert from 'node:assert/strict';

process.env.SUPABASE_SERVICE_ROLE_KEY ??= 'test';
process.env.SUPABASE_URL ??= 'http://localhost';

const { buildMenuPayload, formatMenuAsTexto } = await import('../src/inbound/agent/botoes.js');
const { montarInteractiveMeta } = await import('../src/inbound/agent/sendMenu.js');

const misto = {
  estilo: 'botoes',
  opcoes: [
    { id: '1', label: 'Comprar' },
    { id: '2', label: 'Ver site', tipo: 'url', url: 'exemplo.com/loja' },
  ],
};

test('UazAPI: resposta e link na mesma mensagem', () => {
  const menu = buildMenuPayload(misto);
  assert.deepEqual(menu.choices, ['Comprar|1', 'Ver site|url:https://exemplo.com/loja']);
});

test('link inválido é descartado; lista ignora links', () => {
  const menu = buildMenuPayload({ opcoes: [{ label: 'A' }, { label: 'B', tipo: 'url', url: 'nada' }] });
  assert.deepEqual(menu.choices, ['A|1']);
  const lista = buildMenuPayload({ ...misto, estilo: 'lista' });
  assert.deepEqual(lista.choices, ['Comprar|1']);
});

test('Meta: um link sozinho vira cta_url', () => {
  const menu = buildMenuPayload({ opcoes: [{ label: 'Ver site', tipo: 'url', url: 'https://exemplo.com' }] });
  const it = montarInteractiveMeta('Confira', menu);
  assert.equal(it.type, 'cta_url');
  assert.deepEqual(it.action.parameters, { display_text: 'Ver site', url: 'https://exemplo.com/' });
});

test('Meta: link + resposta manda respostas e o link no texto', () => {
  const it = montarInteractiveMeta('Confira', buildMenuPayload(misto));
  assert.equal(it.type, 'button');
  assert.equal(it.action.buttons.length, 1);
  assert.equal(it.action.buttons[0].reply.title, 'Comprar');
  assert.equal(it.body.text, 'Confira\n\nVer site: https://exemplo.com/loja');
});

test('Meta: vários links — o primeiro vira botão', () => {
  const menu = buildMenuPayload({
    opcoes: [
      { label: 'A', tipo: 'url', url: 'https://a.com' },
      { label: 'B', tipo: 'url', url: 'https://b.com' },
    ],
  });
  const it = montarInteractiveMeta('Oi', menu);
  assert.equal(it.type, 'cta_url');
  assert.equal(it.action.parameters.url, 'https://a.com/');
  assert.equal(it.body.text, 'Oi\n\nB: https://b.com/');
});

test('Evolution: texto com link', () => {
  assert.equal(
    formatMenuAsTexto('Confira', buildMenuPayload(misto)),
    'Confira\n— Comprar\n— Ver site: https://exemplo.com/loja',
  );
});
