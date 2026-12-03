import { createHash } from 'node:crypto';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import { promisify } from 'node:util';
import { brotliCompress, constants as zlibConstants, gzip } from 'node:zlib';
import { config } from '../../config.js';
import { APP_VERSION } from '../../versao.js';
import { logger } from '../../logger.js';
import { buildAuthScript, chaveSessaoSupabase, injectAuthScript } from './authScript.js';
import { buildAvisoAtualizacaoScript } from './avisoAtualizacaoScript.js';
import { otimizarTela } from './otimizar.js';
import { PERSONALIZACAO_PADRAO, corParaRgb, getPersonalizacao, linkCancelamento } from './personalizacao.js';
import { compilarTailwind, usaTailwindCdn } from './tailwind.js';
import { buildChaveIaScript, TELAS_COM_CHAVE_IA } from './chaveIaScript.js';
import { buildTrocaSenhaScript, injectTrocaSenhaScript, TELAS_SEM_TROCA_SENHA } from './trocaSenhaScript.js';
import { APP_BASE_PLACEHOLDER, lerArquivoApp, telaVueLigada, templateVue, versaoApp } from './vue.js';

const gzipAsync = promisify(gzip);
const brotliAsync = promisify(brotliCompress);

/**
 * Procura public/pages subindo a partir deste arquivo. Na imagem distribuída o código vira um
 * bundle em src/inbound.js, então a profundidade do caminho relativo muda.
 */
function findPagesDir() {
  let dir = new URL('./', import.meta.url);
  for (let i = 0; i < 6; i += 1) {
    const candidate = new URL('public/pages/', dir);
    if (existsSync(candidate)) return candidate;
    dir = new URL('../', dir);
  }
  return new URL('../../../public/pages/', import.meta.url);
}

const PAGES_DIR_PADRAO = findPagesDir();
// TELAS_PAGES_DIR: só para o teste A/B (test/telas/comparar.mjs --base), servir as telas de outra pasta.
export const PAGES_DIR = process.env.TELAS_PAGES_DIR
  ? pathToFileURL(`${process.env.TELAS_PAGES_DIR.replace(/\/+$/, '')}/`)
  : PAGES_DIR_PADRAO;
export const VENDOR_DIR = new URL('../vendor/', PAGES_DIR_PADRAO);

/** TELAS_OTIMIZAR=0 serve as telas exatamente como estão em public/pages (sem otimizar.js). */
export function otimizacaoLigada() {
  return process.env.TELAS_OTIMIZAR?.trim() !== '0';
}

/** Páginas que não são telas do sistema (servidas por rotas próprias). */
const PAGINAS_ESPECIAIS = new Set(['pv']);

let templates = null;

/** Carrega public/pages/*.html em memória (uma vez). Slug = nome do arquivo. */
export function loadPageTemplates() {
  if (templates) return templates;
  templates = new Map();
  for (const file of readdirSync(PAGES_DIR)) {
    if (!file.endsWith('.html')) continue;
    const slug = file.slice(0, -'.html'.length);
    if (PAGINAS_ESPECIAIS.has(slug)) continue;
    templates.set(slug, readFileSync(new URL(file, PAGES_DIR), 'utf8'));
  }
  return templates;
}

export function readDefaultSalesPage() {
  return readFileSync(new URL('pv.html', PAGES_DIR), 'utf8');
}

function withVersion(url, versao) {
  if (!versao) return url;
  return `${url}${url.includes('?') ? '&' : '?'}v=${versao}`;
}

function escaparXml(texto) {
  return String(texto).replace(/[<>&'"]/g, (c) => `&#${c.charCodeAt(0)};`);
}

/** Sem aspas no resultado: o link entra em atributos HTML e strings JS ('...') das telas. */
function svgDataUri(svg) {
  return `data:image/svg+xml,${encodeURIComponent(svg).replace(/'/g, '%27')}`;
}

export function inicialDoNome(nome) {
  return (String(nome ?? '').match(/[\p{L}\p{N}]/u)?.[0] ?? 'H').toUpperCase();
}

/** Favicon padrão (sem imagem cadastrada): quadrado arredondado na cor do sistema com a inicial do nome. */
export function faviconPadrao({ nome, cor }) {
  return svgDataUri(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="14" fill="#${cor}"/>` +
      `<text x="32" y="44" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-size="34" font-weight="700" fill="#fff">${escaparXml(inicialDoNome(nome))}</text></svg>`,
  );
}

/** Logo padrão (sem imagem cadastrada): o nome do sistema escrito na cor do sistema. */
export function logoPadrao({ nome, cor }) {
  const texto = String(nome ?? '').trim() || 'Hub';
  const largura = Math.max(60, Math.round(texto.length * 24 + 12));
  return svgDataUri(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${largura} 64" width="${largura}" height="64">` +
      `<text x="${largura / 2}" y="44" text-anchor="middle" font-family="'Plus Jakarta Sans','Segoe UI',Arial,Helvetica,sans-serif" font-size="40" font-weight="800" fill="#${cor}">${escaparXml(texto)}</text></svg>`,
  );
}

/** Valores de todos os placeholders das telas (env da stack + personalização). */
export function buildReplacements({ inboundConfig, personalizacao }) {
  const supabaseUrl = config.supabaseUrl;
  const back = new URL(inboundConfig.backUrl);

  const login = { ...PERSONALIZACAO_PADRAO.login, ...personalizacao.login };

  // Sem logo/favicon: imagem gerada (nome / inicial), nunca um link que não existe —
  // um <img> quebrado com onerror trocando o src deixava a tela carregando sem fim.
  return {
    __HUB_LOGO_URL__: personalizacao.logoUrl
      ? withVersion(personalizacao.logoUrl, personalizacao.versao)
      : logoPadrao(personalizacao),
    __HUB_FAVICON_URL__: personalizacao.faviconUrl
      ? withVersion(personalizacao.faviconUrl, personalizacao.versao)
      : faviconPadrao(personalizacao),
    __HUB_INICIAL__: inicialDoNome(personalizacao.nome),
    __HUB_SUPABASE_URL__: supabaseUrl,
    __HUB_SUPABASE_ANON_KEY__: process.env.SUPABASE_ANON_KEY?.trim() || '',
    __HUB_BACK_URL__: inboundConfig.backUrl,
    __HUB_BACK_ORIGIN__: back.origin,
    __HUB_BACK_HOST__: back.host,
    __HUB_EVOLUTION_URL__: inboundConfig.evolutionBaseUrl,
    __HUB_COR_RGB__: corParaRgb(personalizacao.cor),
    __HUB_COR__: personalizacao.cor,
    __HUB_NOME__: personalizacao.nome,
    __HUB_TELEFONE_SUPORTE__: personalizacao.telefoneSuporte,
    // Botão "Cancelar assinatura" (Configurações → Plano e Uso); vazio = botão escondido.
    __HUB_LINK_CANCELAMENTO__: linkCancelamento(personalizacao.cancelamento),
    // Valores atuais do modal "Configurar link de cancelamento" (admin → Integração de pagamento).
    __HUB_CANCELAMENTO_TIPO__: personalizacao.cancelamento?.tipo ?? '',
    __HUB_CANCELAMENTO_LINK__: personalizacao.cancelamento?.link ?? '',
    __HUB_CANCELAMENTO_TELEFONE__: personalizacao.cancelamento?.telefone ?? '',
    // Textos da tela de login (Admin → Personalização → Página de Login). Já sanitizados:
    // sem aspas retas, < > ` \ { } nem quebra de linha — seguros em HTML, value="" e strings JS.
    __HUB_LOGIN_TITULO__: login.titulo,
    __HUB_LOGIN_SUBTITULO__: login.subtitulo,
    __HUB_LOGIN_PAINEL_TITULO__: login.painelTitulo,
    __HUB_LOGIN_PAINEL_DESTAQUE__: login.painelDestaque,
    __HUB_LOGIN_PAINEL_TEXTO__: login.painelTexto,
    // Versão da imagem (menu lateral "Versão atual"); antes vinha da tabela SAAS_Versao.
    __HUB_VERSAO__: /^\d/.test(APP_VERSION) ? `v${APP_VERSION}` : APP_VERSION,
  };
}

export function applyReplacements(template, replacements) {
  let out = template;
  for (const [placeholder, value] of Object.entries(replacements)) {
    out = out.split(placeholder).join(value);
  }
  return out;
}

const rendered = new Map();
const renderizando = new Map();

/** Arquivos gerados pelas telas otimizadas (/assets/<hash>.js|css), por nome. */
const assets = new Map();
/** Assets de telas ainda sendo montadas (a limpeza não pode apagar). */
const assetsEmMontagem = new Map();

async function comprimir(body) {
  const [gz, br] = await Promise.all([
    gzipAsync(body, { level: 9 }),
    brotliAsync(body, {
      params: {
        [zlibConstants.BROTLI_PARAM_QUALITY]: 10,
        [zlibConstants.BROTLI_PARAM_SIZE_HINT]: body.length,
      },
    }),
  ]);
  return { gzip: gz, br };
}

async function criarEntrada(conteudo, tipo) {
  const body = Buffer.isBuffer(conteudo) ? conteudo : Buffer.from(conteudo, 'utf8');
  return {
    body,
    tipo,
    ...(await comprimir(body)),
    etag: `"${createHash('sha1').update(body).digest('base64url')}"`,
  };
}

/** HTML da tela + assets (quando a otimização está ligada e deu certo). */
async function montarTela(slug, template, replacements, inboundConfig, personalizacao) {
  let html = injectAuthScript(
    applyReplacements(template, replacements),
    buildAuthScript(inboundConfig.backUrl),
  );
  if (!TELAS_SEM_TROCA_SENHA.has(slug)) {
    const opcoes = { backUrl: inboundConfig.backUrl, sessionKey: chaveSessaoSupabase(), cor: personalizacao.cor };
    html = injectTrocaSenhaScript(html, buildTrocaSenhaScript(opcoes) + buildAvisoAtualizacaoScript(opcoes));
  }
  if (TELAS_COM_CHAVE_IA.has(slug)) {
    html = injectTrocaSenhaScript(html, buildChaveIaScript({ backUrl: inboundConfig.backUrl, cor: personalizacao.cor }));
  }
  if (!otimizacaoLigada()) return { html, assets: [] };
  try {
    let tailwindCss = null;
    if (usaTailwindCdn(html)) {
      tailwindCss = await compilarTailwind(html).catch((error) => {
        logger.warn('[paginas] Tailwind não compilou; a tela segue com o CDN', { slug, message: error?.message });
        return null;
      });
    }
    return await otimizarTela(html, { backUrl: inboundConfig.backUrl, tailwindCss });
  } catch (error) {
    logger.error('[paginas] falha ao otimizar a tela; servindo a versão original', {
      slug,
      message: error instanceof Error ? error.message : String(error),
    });
    return { html, assets: [] };
  }
}

/** Valores dos placeholders das telas em Vue: os de sempre + o endereço dos arquivos do build. */
function replacementsVue(replacements, inboundConfig) {
  const versao = versaoApp(replacements);
  const todos = { ...replacements, [APP_BASE_PLACEHOLDER]: `${inboundConfig.backUrl.replace(/\/+$/, '')}/app/${versao}/` };
  lembrarVersao(versao, todos);
  return todos;
}

/**
 * HTML final de uma tela, com cache por combinação de valores.
 * Sai a versão em Vue quando ela existe e está ligada (ver vue.js); `legado: true` força o HTML antigo.
 */
export async function renderPage(slug, inboundConfig, { legado = false } = {}) {
  const htmlAntigo = loadPageTemplates().get(slug);
  if (htmlAntigo == null) return null;
  const vue = !legado && telaVueLigada(slug);
  const template = vue ? templateVue(slug) : htmlAntigo;

  const personalizacao = await getPersonalizacao();
  const base = buildReplacements({ inboundConfig, personalizacao });
  const replacements = vue ? replacementsVue(base, inboundConfig) : base;
  const key = JSON.stringify({ replacements, otimizar: otimizacaoLigada(), vue });
  const slot = vue ? `${slug}|vue` : slug;

  const cached = rendered.get(slot);
  if (cached?.key === key) return cached;

  const chave = `${slot}\n${key}`;
  if (!renderizando.has(chave)) {
    renderizando.set(
      chave,
      (async () => {
        const tela = await montarTela(slug, template, replacements, inboundConfig, personalizacao);
        const nomes = tela.assets.map((a) => a.nome);
        assetsEmMontagem.set(chave, nomes);
        try {
          for (const a of tela.assets) {
            if (!assets.has(a.nome)) assets.set(a.nome, await criarEntrada(a.corpo, a.tipo));
          }
          const entry = {
            key,
            vue,
            ...(await criarEntrada(tela.html, 'text/html; charset=utf-8')),
            assets: nomes,
          };
          // Mantém os assets da versão anterior (uma aba pode ter recebido o HTML antigo agora há pouco).
          const anterior = rendered.get(slot);
          entry.assetsAnteriores = anterior && anterior.key !== key ? anterior.assets : (anterior?.assetsAnteriores ?? []);
          rendered.set(slot, entry);
          return entry;
        } finally {
          assetsEmMontagem.delete(chave);
          limparAssets();
        }
      })().finally(() => renderizando.delete(chave)),
    );
  }
  return renderizando.get(chave);
}

/** Últimas versões de valores dos placeholders usadas pelas telas em Vue (versão → valores). */
const versoesApp = new Map();
const MAX_VERSOES_APP = 8;
/** Arquivos do build já com os valores trocados (`versão/caminho` → entrada comprimida). */
const arquivosApp = new Map();

function lembrarVersao(versao, replacements) {
  if (versoesApp.has(versao)) return;
  versoesApp.set(versao, replacements);
  while (versoesApp.size > MAX_VERSOES_APP) {
    const velha = versoesApp.keys().next().value;
    versoesApp.delete(velha);
    for (const k of arquivosApp.keys()) if (k.startsWith(`${velha}/`)) arquivosApp.delete(k);
  }
}

/**
 * Arquivo do build das telas em Vue com os placeholders trocados.
 * Versão desconhecida (ex.: aba aberta antes da personalização mudar e o servidor reiniciar)
 * sai com os valores atuais e sem cache longo.
 */
export async function getAppAsset(versao, caminho, inboundConfig) {
  const conhecidos = versoesApp.get(versao);
  const k = `${versao}/${caminho}`;
  if (conhecidos && arquivosApp.has(k)) return arquivosApp.get(k);
  const arquivo = lerArquivoApp(caminho);
  if (!arquivo) return null;
  let replacements = conhecidos;
  if (!replacements) {
    const base = buildReplacements({ inboundConfig, personalizacao: await getPersonalizacao() });
    replacements = replacementsVue(base, inboundConfig);
  }
  const conteudo = arquivo.texto ? applyReplacements(arquivo.corpo.toString('utf8'), replacements) : arquivo.corpo;
  const entry = { ...(await criarEntrada(conteudo, arquivo.tipo)), imutavel: Boolean(conhecidos) };
  if (conhecidos) arquivosApp.set(k, entry);
  return entry;
}

function limparAssets() {
  const emUso = new Set();
  for (const entry of rendered.values()) {
    for (const nome of entry.assets) emUso.add(nome);
    for (const nome of entry.assetsAnteriores) emUso.add(nome);
  }
  for (const nomes of assetsEmMontagem.values()) for (const nome of nomes) emUso.add(nome);
  for (const nome of assets.keys()) if (!emUso.has(nome)) assets.delete(nome);
}

export function getAsset(nome) {
  return assets.get(nome) ?? null;
}

const vendor = new Map();

/** Arquivo de public/vendor (bibliotecas que vinham de CDN), comprimido uma vez. */
export async function getVendor(nome) {
  if (!/^[a-z0-9][a-z0-9.-]*\.(m?js|css)$/i.test(nome)) return null;
  if (!vendor.has(nome)) {
    const url = new URL(nome, VENDOR_DIR);
    if (!existsSync(url)) return null;
    const tipo = /\.css$/.test(nome) ? 'text/css; charset=utf-8' : 'text/javascript; charset=utf-8';
    vendor.set(nome, criarEntrada(readFileSync(url), tipo));
  }
  return vendor.get(nome);
}

function enviarComprimido(req, res, entry) {
  res.set('Content-Type', entry.tipo);
  res.set('ETag', entry.etag);
  res.set('Vary', 'Accept-Encoding');

  if (req.headers['if-none-match'] === entry.etag) return res.status(304).end();

  const aceita = String(req.headers['accept-encoding'] || '');
  if (entry.br && /\bbr\b/.test(aceita)) {
    res.set('Content-Encoding', 'br');
    return res.status(200).end(entry.br);
  }
  if (/\bgzip\b/.test(aceita)) {
    res.set('Content-Encoding', 'gzip');
    return res.status(200).end(entry.gzip);
  }
  return res.status(200).end(entry.body);
}

export function sendHtml(req, res, entry) {
  // Sempre revalida: personalização muda sem deploy, o ETag evita baixar de novo.
  res.set('Cache-Control', 'no-cache');
  return enviarComprimido(req, res, entry);
}

/** Assets e vendor têm nome versionado (hash/versão): o navegador guarda por 1 ano sem revalidar. */
export function sendImutavel(req, res, entry) {
  res.set('Cache-Control', 'public, max-age=31536000, immutable');
  return enviarComprimido(req, res, entry);
}

export function warnIfAnonKeyMissing() {
  if (!process.env.SUPABASE_ANON_KEY?.trim()) {
    logger.error(
      '[paginas] SUPABASE_ANON_KEY ausente — as telas carregam, mas o login não funciona. Defina a anon key na stack.',
    );
  }
}
