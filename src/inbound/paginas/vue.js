import { createHash } from 'node:crypto';
import { existsSync, readFileSync } from 'node:fs';

/**
 * Telas em Vue (código em web/, build em public/app/ por `npm run build:web`).
 *
 * Uma tela com build em public/app/telas/<slug>/index.html é servida no lugar de
 * public/pages/<slug>.html, com o mesmo tratamento (placeholders, sessão, troca de senha,
 * aviso de atualização). O HTML antigo continua no repositório como plano B:
 *
 *  - TELAS_VUE=0                    todas as telas voltam para o HTML antigo;
 *  - TELAS_VUE_DESLIGADAS=chat,crm  só essas voltam;
 *  - ?legado=1 na URL               abre o HTML antigo só naquela visita (para comparar).
 *
 * Sem o build (ex.: rodando do código-fonte sem `npm run build:web`) tudo segue no HTML antigo.
 *
 * Os arquivos do build (JS/CSS) também têm placeholders: são servidos em
 * BACK_URL/app/<versão>/..., onde a versão muda junto com os valores trocados, com cache imutável.
 */

export const APP_BASE_PLACEHOLDER = '/__HUB_APP_BASE__/';

/** Procura public/app subindo a partir deste arquivo (no bundle distribuído o caminho muda). */
function findAppDir() {
  let dir = new URL('./', import.meta.url);
  for (let i = 0; i < 6; i += 1) {
    if (existsSync(new URL('public/pages/', dir))) return new URL('public/app/', dir);
    dir = new URL('../', dir);
  }
  return new URL('../../../public/app/', import.meta.url);
}

export const APP_DIR = process.env.TELAS_APP_DIR
  ? new URL(`file://${process.env.TELAS_APP_DIR.replace(/\/+$/, '')}/`)
  : findAppDir();

function listaDesligadas() {
  return new Set(
    String(process.env.TELAS_VUE_DESLIGADAS ?? '')
      .split(',')
      .map((s) => s.trim().toLowerCase())
      .filter(Boolean),
  );
}

/** A tela `slug` deve sair em Vue (chave ligada e build presente)? */
export function telaVueLigada(slug) {
  if (process.env.TELAS_VUE?.trim() === '0') return false;
  if (listaDesligadas().has(slug)) return false;
  return existsSync(new URL(`telas/${slug}/index.html`, APP_DIR));
}

const htmls = new Map();

/** index.html do build da tela (lido uma vez). */
export function templateVue(slug) {
  if (!htmls.has(slug)) {
    const url = new URL(`telas/${slug}/index.html`, APP_DIR);
    htmls.set(slug, existsSync(url) ? readFileSync(url, 'utf8') : null);
  }
  return htmls.get(slug);
}

/** Versão dos arquivos do build para um conjunto de valores dos placeholders. */
export function versaoApp(replacements) {
  return createHash('sha256').update(JSON.stringify(replacements)).digest('base64url').slice(0, 12);
}

const TIPOS = {
  js: 'text/javascript; charset=utf-8',
  mjs: 'text/javascript; charset=utf-8',
  css: 'text/css; charset=utf-8',
  svg: 'image/svg+xml',
  png: 'image/png',
  jpg: 'image/jpeg',
  jpeg: 'image/jpeg',
  gif: 'image/gif',
  webp: 'image/webp',
  woff: 'font/woff',
  woff2: 'font/woff2',
  json: 'application/json; charset=utf-8',
};

/** Arquivo do build (só dentro de public/app/assets). null se não existe. */
export function lerArquivoApp(caminho) {
  if (!/^assets\/[\w.-]+$/.test(caminho)) return null;
  const ext = caminho.split('.').pop().toLowerCase();
  const tipo = TIPOS[ext];
  if (!tipo) return null;
  const url = new URL(caminho, APP_DIR);
  if (!existsSync(url)) return null;
  const corpo = readFileSync(url);
  const texto = /^(text|application\/json|image\/svg)/.test(tipo);
  return { corpo, tipo, texto };
}
