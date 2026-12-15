import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';
import {
  exigeRaciocinioNoneComTools,
  isErroRaciocinioComTools,
  marcarSemRaciocinioComTools,
  resolverModeloAgente,
} from '../src/inbound/agent/modelos.js';

// tokens.js e config.js importam o supabase (exige env); por isso as checagens
// deles são feitas no fonte, como em rag-on-demand.test.js.
const tokensSource = await readFile(new URL('../src/inbound/agent/tokens.js', import.meta.url), 'utf8');
const configSource = await readFile(new URL('../src/inbound/agent/config.js', import.meta.url), 'utf8');
const telaSource = await readFile(new URL('../public/pages/agentes-ia.html', import.meta.url), 'utf8');
const adminSource = await readFile(new URL('../public/pages/adminpannel.html', import.meta.url), 'utf8');

test('modelos retirados rodam num substituto que não cobra mais créditos', () => {
  assert.equal(resolverModeloAgente('gpt-4.1-nano'), 'gpt-6-luna');
  assert.equal(resolverModeloAgente('gpt-4o-mini'), 'gpt-6-luna');
  assert.equal(resolverModeloAgente('gpt-4.1-mini'), 'gpt-6-luna');
  assert.equal(resolverModeloAgente('gpt-5-nano'), 'gpt-6-luna');
  assert.equal(resolverModeloAgente('gpt-5-mini'), 'gpt-6-luna');
  assert.equal(resolverModeloAgente('gpt-4.1'), 'gpt-6.1-terra');
  assert.equal(resolverModeloAgente('gpt-4o'), 'gpt-6.1-terra');
  assert.equal(resolverModeloAgente('gpt-5'), 'gpt-6.1-terra');
  assert.equal(resolverModeloAgente('gpt-6-sol'), 'gpt-6.2-sol');
  assert.equal(resolverModeloAgente('gpt-5-pro'), 'gpt-6.3-astra');
  assert.equal(resolverModeloAgente(''), 'gpt-6-luna');
  assert.equal(resolverModeloAgente(null), 'gpt-6-luna');
  for (const atual of ['gpt-6-luna', 'gpt-6.1-terra', 'gpt-6.2-sol', 'gpt-6.3-astra']) {
    assert.equal(resolverModeloAgente(atual), atual);
  }
});

test('multiplicadores seguem o preço da OpenAI, com os nomes específicos antes dos genéricos', () => {
  assert.match(tokensSource, /\['gpt-6\.3-astra', 32\]/);
  assert.match(tokensSource, /\['gpt-6\.2-sol', 8\]/);
  assert.match(tokensSource, /\['gpt-6\.1-terra', 4\]/);
  assert.match(tokensSource, /\['gpt-6-luna', 0\.4\]/);
  const pos = (nome) => tokensSource.indexOf(`['${nome}',`);
  assert.ok(pos('gpt-5.4-mini') < pos('gpt-5.4'));
  assert.ok(pos('gpt-5.5-pro') < pos('gpt-5.5'));
  assert.ok(pos('gpt-5-mini') < pos('gpt-5'));
  assert.ok(pos('gpt-5.1') < pos('gpt-5'));
  assert.ok(pos('gpt-4.1-mini') < pos('gpt-4.1'));
  assert.ok(pos('gpt-4o-mini') < pos('gpt-4o'));
});

test('GPT-6 não recebe temperatura', () => {
  assert.match(configSource, /m\.startsWith\('gpt-6'\)/);
});

test('telas mostram só os modelos atuais, com o mesmo consumo do backend', () => {
  for (const tela of [telaSource, adminSource]) {
    for (const id of ['gpt-6-luna', 'gpt-6.1-terra', 'gpt-6.2-sol', 'gpt-6.3-astra']) {
      assert.match(tela, new RegExp(`<option value="${id.replace('.', '\\.')}"`));
    }
    assert.doesNotMatch(tela, /<option value="gpt-[45]/);
    assert.doesNotMatch(tela, /<option value="gpt-6-sol"/);
  }
  assert.match(telaSource, /'gpt-6-luna': \{[^}]*multiplicador: 0\.40/);
  assert.match(telaSource, /'gpt-6\.1-terra': \{[^}]*multiplicador: 4\.00/);
  assert.match(telaSource, /'gpt-6\.2-sol': \{[^}]*multiplicador: 8\.00/);
  assert.match(telaSource, /'gpt-6\.3-astra': \{[^}]*multiplicador: 32\.00/);
  // calculadora de mensagens do admin (valor = multiplicador)
  for (const [valor, nome] of [['0.40', 'GPT-6 Luna'], ['4.00', 'GPT-6.1 Terra'], ['8.00', 'GPT-6.2 Sol'], ['32.00', 'GPT-6.3 Astra']]) {
    assert.equal(adminSource.split(`<option value="${valor}"${valor === '0.40' ? ' selected' : ''}>${nome}`).length - 1, 2);
  }
});

test('modelos com tools no chat/completions só com reasoning_effort none', () => {
  assert.equal(exigeRaciocinioNoneComTools('gpt-6-luna'), true);
  assert.equal(exigeRaciocinioNoneComTools('gpt-6.1-terra'), true);
  assert.equal(exigeRaciocinioNoneComTools(resolverModeloAgente('gpt-4o-mini')), true);
  // gpt-6.2-sol e gpt-6.3-astra recusam reasoning_effort 'none'
  assert.equal(exigeRaciocinioNoneComTools('gpt-6.2-sol'), false);
  assert.equal(exigeRaciocinioNoneComTools('gpt-6.3-astra'), false);
});

test('erro de tools + reasoning_effort é reconhecido e o modelo passa a ir sem raciocínio', () => {
  const msg = "Function tools with reasoning_effort are not supported for gpt-6-luna in /v1/chat/completions. To use function tools, use /v1/responses or set reasoning_effort to 'none'.";
  assert.equal(isErroRaciocinioComTools(msg), true);
  assert.equal(isErroRaciocinioComTools('Rate limit reached'), false);
  assert.equal(marcarSemRaciocinioComTools('modelo-teste-x'), true);
  assert.equal(marcarSemRaciocinioComTools('modelo-teste-x'), false);
  assert.equal(exigeRaciocinioNoneComTools('modelo-teste-x'), true);
});
