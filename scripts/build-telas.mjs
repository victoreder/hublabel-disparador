// Gera os arquivos estáticos que as telas usam no lugar dos CDNs (public/vendor/).
// Os arquivos gerados ficam no repositório; o teste test/telas-vendor.test.js
// falha se algum ficar desatualizado em relação às telas ou às versões instaladas.
//
// Uso: npm run build:telas

import { mkdirSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { gerarArquivosVendor } from './telas-vendor.mjs';

const raiz = fileURLToPath(new URL('../', import.meta.url));
const arquivos = await gerarArquivosVendor();

for (const [relativo, conteudo] of arquivos) {
  const destino = new URL(relativo, `file://${raiz}`);
  mkdirSync(new URL('./', destino), { recursive: true });
  writeFileSync(destino, conteudo);
  console.log(`ok ${relativo} (${(Buffer.byteLength(conteudo) / 1024).toFixed(0)} KB)`);
}
