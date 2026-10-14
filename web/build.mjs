// Build das telas em Vue (npm run build:web):
//
// 1. build do navegador (web/vite.config.mjs) → public/app;
// 2. build de servidor (SSR) de cada web/telas/<slug>/Tela.vue;
// 3. a marcação de cada tela é renderizada uma vez aqui e vai pronta no index.html (dentro do #app).
//
// Assim o navegador lê a tela como lia o HTML antigo (rápido, sem montar milhares de elementos em
// JavaScript antes do código da tela começar). Tela com estado reativo hidrata com hidratarTela()
// (web/nucleo/montar.js); as que vieram do HTML não carregam o Vue no navegador.

import { existsSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { build } from 'vite';
import config from './vite.config.mjs';

const aqui = dirname(fileURLToPath(import.meta.url));
const raiz = join(aqui, '..');
const saida = join(raiz, 'public/app');
const ssrDir = join(raiz, 'node_modules/.cache/telas-ssr');

const telas = readdirSync(join(aqui, 'telas')).filter((s) => existsSync(join(aqui, 'telas', s, 'Tela.vue')));

await build({ ...config, configFile: false });

rmSync(ssrDir, { recursive: true, force: true });
mkdirSync(ssrDir, { recursive: true });
await build({
  ...config,
  configFile: false,
  build: {
    ssr: true,
    outDir: ssrDir,
    emptyOutDir: true,
    minify: false,
    rolldownOptions: {
      input: Object.fromEntries(telas.map((s) => [s, join(aqui, 'telas', s, 'Tela.vue')])),
      output: { format: 'esm', entryFileNames: '[name].mjs' },
    },
  },
});

const { createSSRApp } = await import('vue');
const { renderToString } = await import('vue/server-renderer');

for (const slug of telas) {
  const arquivo = join(saida, 'telas', slug, 'index.html');
  if (!existsSync(arquivo)) throw new Error(`build sem ${arquivo}`);
  const { default: Tela } = await import(pathToFileURL(join(ssrDir, `${slug}.mjs`)).href);
  const marcacao = await renderToString(createSSRApp(Tela));
  const html = readFileSync(arquivo, 'utf8');
  if (!html.includes('<div id="app"></div>')) throw new Error(`${slug}: index.html sem <div id="app"></div>`);
  writeFileSync(
    arquivo,
    html
      .replace('<div id="app"></div>', () => `<div id="app">${marcacao}</div>`)
      // Marca a tela como vinda do build em Vue (o teste A/B confere).
      .replace(/<head>/i, '<head>\n    <meta name="hub-tela" content="vue">'),
  );
}
rmSync(ssrDir, { recursive: true, force: true });
console.log(`telas em Vue: ${telas.length} pré-renderizadas em public/app/telas`);
