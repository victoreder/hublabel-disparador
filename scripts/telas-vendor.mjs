// Geração dos arquivos de public/vendor/ (usada por scripts/build-telas.mjs e pelo teste
// test/telas-vendor.test.js, que falha se algum ficar desatualizado).
//
// - supabase-js: o mesmo pacote (2.95.0) que as telas importavam do jsdelivr, num arquivo só
//   (o +esm do jsdelivr baixava vários módulos em cascata).
// - Chart.js 3.9.1: o mesmo arquivo que as telas baixavam do cdnjs.

import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, join } from 'node:path';
import { build } from 'esbuild';

const require = createRequire(import.meta.url);

function pacote(nome) {
  const dir = dirname(require.resolve(`${nome}/package.json`));
  return { dir, version: JSON.parse(readFileSync(join(dir, 'package.json'), 'utf8')).version };
}

async function bundleSupabase() {
  const { dir, version } = pacote('supabase-js-telas');
  if (version !== '2.95.0') throw new Error(`supabase-js-telas deveria ser 2.95.0 (instalado: ${version})`);
  const result = await build({
    entryPoints: [join(dir, 'dist/index.mjs')],
    bundle: true,
    format: 'esm',
    platform: 'browser',
    target: 'es2020',
    minify: true,
    legalComments: 'none',
    write: false,
    banner: { js: '/* @supabase/supabase-js@2.95.0 (MIT) — gerado por scripts/build-telas.mjs */' },
  });
  return result.outputFiles[0].text;
}

/** Map<caminho relativo à raiz do repo, conteúdo>. */
export async function gerarArquivosVendor() {
  const chart = pacote('chart.js');
  if (chart.version !== '3.9.1') throw new Error(`chart.js deveria ser 3.9.1 (instalado: ${chart.version})`);
  return new Map([
    ['public/vendor/supabase-js-2.95.0.mjs', await bundleSupabase()],
    ['public/vendor/chart-3.9.1.min.js', readFileSync(join(chart.dir, 'dist/chart.min.js'), 'utf8')],
  ]);
}
