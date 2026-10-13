import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { gerarArquivosVendor } from '../scripts/telas-vendor.mjs';

const raiz = new URL('../', import.meta.url);

test('arquivos de public/vendor estão atualizados (npm run build:telas)', async () => {
  for (const [relativo, esperado] of await gerarArquivosVendor()) {
    const atual = readFileSync(new URL(relativo, raiz), 'utf8');
    assert.ok(atual === esperado, `${relativo} desatualizado — rode npm run build:telas`);
  }
});
