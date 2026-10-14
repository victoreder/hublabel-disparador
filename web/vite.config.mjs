// Build das telas em Vue (npm run build:web). Cada pasta web/telas/<slug>/ com index.html
// vira public/app/telas/<slug>/index.html, servida pelo inbound no lugar de public/pages/<slug>.html
// (ver src/inbound/paginas/vue.js). Os placeholders __HUB_*__ (personalização e URLs da stack)
// ficam no build como estão e são trocados pelo servidor, como nas telas em HTML.

import { existsSync, readdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import vue from '@vitejs/plugin-vue';
import autoprefixer from 'autoprefixer';
import postcss from 'postcss';
import tailwindcss from 'tailwindcss';
import { defineConfig } from 'vite';
import { buildSupabaseTelasModule } from '../src/inbound/paginas/supabaseTelas.js';

const aqui = dirname(fileURLToPath(import.meta.url));
const raiz = join(aqui, '..');

function entradas() {
  const dir = join(aqui, 'telas');
  const out = {};
  for (const slug of readdirSync(dir)) {
    const html = join(dir, slug, 'index.html');
    if (existsSync(html)) out[slug] = html;
  }
  return out;
}

/**
 * `virtual:supabase-telas`: o mesmo módulo que as telas em HTML importam (supabase-js 2.95.0 com o
 * cache de getUser e do contexto da sessão), aqui apontando para o pacote instalado.
 */
function supabaseTelas() {
  const id = 'virtual:supabase-telas';
  return {
    name: 'hub-supabase-telas',
    resolveId: (s) => (s === id ? `\0${id}` : null),
    load: (s) => (s === `\0${id}` ? buildSupabaseTelasModule('supabase-js-telas') : null),
  };
}

/**
 * Tailwind só nos arquivos tailwind.css das telas que usavam o cdn.tailwindcss.com (cada um aponta a
 * config da tela com @config). O resto do CSS das telas passa sem mudança, como no HTML.
 */
function tailwindDasTelas() {
  return {
    postcssPlugin: 'hub-tailwind-das-telas',
    async Once(root, { result }) {
      const arquivo = root.source?.input?.file ?? '';
      if (!/[\\/]tailwind\.css$/.test(arquivo)) return;
      const r = await postcss([tailwindcss(), autoprefixer({ remove: false })]).process(root.toString(), { from: arquivo });
      root.removeAll();
      root.append(r.root.nodes);
      result.messages.push(...r.messages);
    },
  };
}
tailwindDasTelas.postcss = true;

export default defineConfig({
  root: aqui,
  // Trocado pelo servidor por BACK_URL/app/<versão>/ (ver vue.js).
  base: '/__HUB_APP_BASE__/',
  publicDir: false,
  logLevel: 'warn',
  plugins: [
    supabaseTelas(),
    vue({
      template: {
        // src/href das telas são URLs de runtime (placeholders, CDNs): não viram import do build.
        transformAssetUrls: false,
        compilerOptions: {
          // As telas vieram do HTML: espaços entre elementos inline contam no layout.
          whitespace: 'preserve',
        },
      },
    }),
  ],
  resolve: {
    alias: { '@': aqui },
  },
  css: {
    postcss: { plugins: [tailwindDasTelas()] },
  },
  build: {
    outDir: join(raiz, 'public/app'),
    emptyOutDir: true,
    target: 'es2020',
    // esbuild preserva os placeholders (ex.: #__HUB_COR__) que o servidor troca depois.
    cssMinify: 'esbuild',
    // Sem reescrever CSS para navegadores antigos: o CSS sai como estava nas telas.
    cssTarget: 'esnext',
    assetsInlineLimit: 0,
    reportCompressedSize: false,
    rolldownOptions: {
      input: entradas(),
      output: {
        // Bibliotecas em arquivos próprios: mudam pouco, ficam no cache do navegador entre as telas e as versões.
        codeSplitting: {
          groups: [
            { name: 'vue', test: /node_modules[\\/]@?vue/ },
            // Só a biblioteca (não os logica/supabase.js das telas, que criam o cliente de cada uma).
            { name: 'supabase', test: /node_modules[\\/](supabase-js-telas|@supabase)[\\/]|\0virtual:supabase-telas/ },
            { name: 'chart', test: /node_modules[\\/]chart\.js/ },
          ],
        },
      },
    },
  },
});
