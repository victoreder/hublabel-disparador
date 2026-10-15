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

test('modelos retirados rodam no substituto da mesma faixa de créditos', () => {
  assert.equal(resolverModeloAgente('gpt-4.1-nano'), 'gpt-5-nano');
  assert.equal(resolverModeloAgente('gpt-4o-mini'), 'gpt-6-luna');
  assert.equal(resolverModeloAgente('gpt-4.1-mini'), 'gpt-5-mini');
  assert.equal(resolverModeloAgente('gpt-4.1'), 'gpt-5');
  assert.equal(resolverModeloAgente('gpt-4o'), 'gpt-5');
  assert.equal(resolverModeloAgente(''), 'gpt-5-mini');
  assert.equal(resolverModeloAgente(null), 'gpt-5-mini');
  assert.equal(resolverModeloAgente('gpt-6-sol'), 'gpt-6-sol');
});

test('GPT-6 tem multiplicador próprio, antes das regras genéricas', () => {
  assert.match(tokensSource, /includes\('gpt-6-sol'\)\) return 8;/);
  assert.match(tokensSource, /includes\('gpt-6-luna'\)\) return 0\.4;/);
  assert.ok(tokensSource.indexOf("'gpt-6-sol'") < tokensSource.indexOf("includes('gpt-5')"));
});

test('GPT-6 não recebe temperatura', () => {
  assert.match(configSource, /m\.startsWith\('gpt-6'\)/);
});

test('tela mostra só os modelos atuais, com o mesmo consumo do backend', () => {
  for (const id of ['gpt-5-nano', 'gpt-6-luna', 'gpt-5-mini', 'gpt-5', 'gpt-6-sol']) {
    assert.match(telaSource, new RegExp(`<option value="${id}"`));
  }
  assert.doesNotMatch(telaSource, /<option value="gpt-4/);
  assert.match(telaSource, /'gpt-6-sol': \{[^}]*multiplicador: 8\.00/);
  assert.match(telaSource, /'gpt-6-luna': \{[^}]*multiplicador: 0\.40/);
});

test('gpt-6-luna com tools vai com reasoning_effort none', () => {
  assert.equal(exigeRaciocinioNoneComTools('gpt-6-luna'), true);
  assert.equal(exigeRaciocinioNoneComTools(resolverModeloAgente('gpt-4o-mini')), true);
  assert.equal(exigeRaciocinioNoneComTools('gpt-5-mini'), false);
});

test('erro de tools + reasoning_effort é reconhecido e o modelo passa a ir sem raciocínio', () => {
  const msg = "Function tools with reasoning_effort are not supported for gpt-6-luna in /v1/chat/completions. To use function tools, use /v1/responses or set reasoning_effort to 'none'.";
  assert.equal(isErroRaciocinioComTools(msg), true);
  assert.equal(isErroRaciocinioComTools('Rate limit reached'), false);
  assert.equal(marcarSemRaciocinioComTools('modelo-teste-x'), true);
  assert.equal(marcarSemRaciocinioComTools('modelo-teste-x'), false);
  assert.equal(exigeRaciocinioNoneComTools('modelo-teste-x'), true);
});
