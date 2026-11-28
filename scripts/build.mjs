// Gera a versão distribuível da imagem: um bundle por entrypoint, ofuscado. Só o resultado
// (dist/) vai para a imagem. Não há verificação de licença.
//
// Uso: [UPDATE_SERVER_URL=https://atualizacoes.exemplo.com] node scripts/build.mjs
// UPDATE_SERVER_URL (ou LICENSE_SERVER_URL, nome antigo) é opcional: só liga o aviso de nova versão.

import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname } from 'node:path';
import { build } from 'esbuild';
import JavaScriptObfuscator from 'javascript-obfuscator';

const serverUrl = (process.env.UPDATE_SERVER_URL || process.env.LICENSE_SERVER_URL || '').trim();

// APP_VERSION vem do CI (ex.: 1.0.57, uma por build); sem ela, a versão do package.json.
const version = process.env.APP_VERSION?.trim() || JSON.parse(readFileSync('package.json', 'utf8')).version;

// Mesmos caminhos do código-fonte, para que as stacks existentes (node src/inbound.js, ...) sigam funcionando.
const entryPoints = ['src/index.js', 'src/inbound.js', 'src/workers/evolution.js', 'src/all.js'];

rmSync('dist', { recursive: true, force: true });

const result = await build({
  entryPoints,
  outdir: 'dist/src',
  outbase: 'src',
  bundle: true,
  platform: 'node',
  format: 'esm',
  target: 'node22',
  packages: 'external',
  legalComments: 'none',
  write: false,
  define: {
    __HUBLABEL_UPDATE_SERVER__: JSON.stringify(serverUrl),
    __HUBLABEL_VERSION__: JSON.stringify(version),
  },
});

for (const file of result.outputFiles) {
  const obfuscated = JavaScriptObfuscator.obfuscate(file.text, {
    target: 'node',
    sourceType: 'module',
    compact: true,
    identifierNamesGenerator: 'hexadecimal',
    renameGlobals: true,
    stringArray: true,
    stringArrayEncoding: ['base64'],
    stringArrayThreshold: 0.75,
    stringArrayRotate: true,
    stringArrayShuffle: true,
    splitStrings: true,
    splitStringsChunkLength: 10,
    controlFlowFlattening: true,
    controlFlowFlatteningThreshold: 0.2,
    deadCodeInjection: false,
    selfDefending: false,
    transformObjectKeys: false,
    unicodeEscapeSequence: false,
  }).getObfuscatedCode();

  mkdirSync(dirname(file.path), { recursive: true });
  writeFileSync(file.path, obfuscated);
  console.log(`ok ${file.path.replace(process.cwd() + '/', '')} (${(obfuscated.length / 1024).toFixed(0)} KB)`);
}
