import { createHash } from 'node:crypto';
import { transform } from 'esbuild';
import { parse } from 'parse5';
import { logger } from '../../logger.js';
import { buildSupabaseTelasModule } from './supabaseTelas.js';

/**
 * Otimização das telas na hora de servir (o HTML em public/pages fica como está):
 *
 *  - <script> e <style> inline grandes viram arquivos separados (/assets/<hash>.js|css),
 *    minificados e com cache imutável: na troca de tela o navegador reaproveita o
 *    código já baixado e compilado, e o HTML que revalida a cada acesso fica pequeno;
 *  - bibliotecas dos CDNs passam a ser servidas daqui, nas mesmas versões
 *    (supabase-js 2.95.0 e Chart.js 3.9.1, em public/vendor); o supabase-js passa por um
 *    módulo que guarda o resultado de auth.getUser() (ver supabaseTelas.js);
 *  - Alpine.js e marked, que eram carregados e nunca usados, saem;
 *  - cdn.tailwindcss.com (compilava o CSS no navegador) vira CSS pronto (ver tailwind.js);
 *  - ao passar o mouse num item do menu, a próxima tela já é pré-carregada.
 *
 * Os blocos são localizados com o parse5, que lê o HTML com o mesmo algoritmo dos
 * navegadores. A ordem de execução não muda: script clássico externo também bloqueia
 * o parser e roda na mesma posição; módulo externo continua adiado como o inline.
 * Qualquer falha ao minificar um bloco mantém o bloco original.
 */

/** Blocos menores que isso continuam inline (não compensa uma requisição a mais). */
const MIN_EXTRAIR = 2048;

const SUPABASE_ESM = 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.95.0/+esm';
const CHART_JS = 'https://cdnjs.cloudflare.com/ajax/libs/Chart.js/3.9.1/chart.min.js';
const REMOVER_SRC = [
  /^https:\/\/cdn\.jsdelivr\.net\/npm\/alpinejs@3\.x\.x\/dist\/cdn\.min\.js$/,
  /^https:\/\/cdn\.jsdelivr\.net\/npm\/marked\/marked\.min\.js$/,
];
const TAILWIND_CDN = 'https://cdn.tailwindcss.com';

const TIPOS_JS = new Set(['', 'text/javascript', 'application/javascript', 'module']);

function hash(texto) {
  return createHash('sha256').update(texto).digest('base64url').slice(0, 20);
}

function escaparAttr(v) {
  return String(v).replace(/&/g, '&amp;').replace(/"/g, '&quot;');
}

function attrsDe(node) {
  return Object.fromEntries(node.attrs.map((a) => [a.name, a.value]));
}

function montarTag(nome, attrs) {
  const partes = Object.entries(attrs).map(([k, v]) => (v === '' ? k : `${k}="${escaparAttr(v)}"`));
  return `<${nome}${partes.length ? ` ${partes.join(' ')}` : ''}>`;
}

/** Percorre o documento (sem entrar em <template>, cujo conteúdo não executa). */
function coletar(doc, nomes) {
  const out = [];
  (function walk(n) {
    if (nomes.has(n.tagName)) out.push(n);
    for (const c of n.childNodes ?? []) walk(c);
  })(doc);
  return out;
}

async function minificarJs(codigo, modulo) {
  try {
    const { code } = await transform(codigo, {
      loader: 'js',
      format: modulo ? 'esm' : undefined,
      minifyWhitespace: true,
      minifySyntax: true,
      charset: 'utf8',
      target: 'esnext',
      legalComments: 'none',
    });
    return code;
  } catch (error) {
    logger.warn('[paginas] não foi possível minificar um script; vai sem minificar', {
      message: error instanceof Error ? error.message.slice(0, 300) : String(error),
    });
    return codigo;
  }
}

async function minificarCss(codigo) {
  try {
    const { code } = await transform(codigo, { loader: 'css', minify: true, charset: 'utf8', legalComments: 'none' });
    return code;
  } catch (error) {
    logger.warn('[paginas] não foi possível minificar um CSS; vai sem minificar', {
      message: error instanceof Error ? error.message.slice(0, 300) : String(error),
    });
    return codigo;
  }
}

/**
 * Script inline (pequeno, vai antes de fechar o <body>): ao passar o mouse/tocar num
 * item que navega para outra tela, pede essa tela antes do clique.
 */
export function buildPrefetchScript(backUrl) {
  const base = JSON.stringify(backUrl).replace(/</g, '\\u003c');
  return `<script>(function(){
var B=${base},feitos={},spec=window.HTMLScriptElement&&HTMLScriptElement.supports&&HTMLScriptElement.supports('speculationrules');
function alvo(el){for(var i=0;el&&el.nodeType===1&&i<5;i++,el=el.parentNode){var h=el.getAttribute('href');if(h&&h.charAt(0)!=='#'&&h.indexOf('javascript:')!==0)return h;var c=el.getAttribute('onclick');if(c){var m=/(?:navigateToPage|location\\.href\\s*=)\\s*\\(?\\s*['"]([^'"]+)['"]/.exec(c);if(m)return m[1];}}return null;}
function pre(u){try{var url=new URL(u,location.href);}catch(e){return;}if(url.origin!==location.origin||url.pathname===location.pathname||url.href.indexOf(B)!==0)return;url.hash='';var k=url.href;if(feitos[k])return;feitos[k]=1;
if(spec){var s=document.createElement('script');s.type='speculationrules';s.textContent=JSON.stringify({prefetch:[{source:'list',urls:[k]}]});document.head.appendChild(s);}else{var l=document.createElement('link');l.rel='prefetch';l.href=k;document.head.appendChild(l);}}
function ev(e){var u=alvo(e.target);if(u)pre(u);}
document.addEventListener('pointerover',ev,{passive:true});document.addEventListener('touchstart',ev,{passive:true});document.addEventListener('focusin',ev);
})();</script>`;
}

/**
 * @param {string} html  tela já com placeholders trocados e o script de sessão injetado
 * @param {{ backUrl: string, tailwindCss?: string|null }} opcoes
 * @returns {Promise<{ html: string, assets: Array<{ nome: string, tipo: string, corpo: string }> }>}
 */
export async function otimizarTela(html, { backUrl, tailwindCss = null }) {
  const doc = parse(html, { sourceCodeLocationInfo: true });
  const edits = [];
  const assets = [];
  const base = backUrl.replace(/\/+$/, '');

  const asset = (corpo, ext, tipo) => {
    const nome = `${hash(corpo)}.${ext}`;
    assets.push({ nome, tipo, corpo });
    return `${base}/assets/${nome}`;
  };

  const tarefas = [];

  // Módulo do supabase-js usado pelas telas (lib local + cache do getUser), criado na primeira tela que importar.
  let supabaseTelasUrl = null;
  const urlSupabaseTelas = () => {
    if (!supabaseTelasUrl) {
      supabaseTelasUrl = asset(
        buildSupabaseTelasModule(`${base}/vendor/supabase-js-2.95.0.mjs`),
        'mjs',
        'text/javascript; charset=utf-8',
      );
    }
    return supabaseTelasUrl;
  };

  for (const node of coletar(doc, new Set(['script', 'style']))) {
    const loc = node.sourceCodeLocation;
    if (!loc?.startTag) continue;
    const attrs = attrsDe(node);
    const inicio = loc.startOffset;
    const fim = loc.endOffset;
    const conteudo = loc.endTag ? html.slice(loc.startTag.endOffset, loc.endTag.startOffset) : '';

    if (node.tagName === 'script' && attrs.src) {
      const src = attrs.src.trim();
      if (src === CHART_JS) {
        edits.push({ inicio, fim, texto: `${montarTag('script', { ...attrs, src: `${base}/vendor/chart-3.9.1.min.js` })}</script>` });
      } else if (REMOVER_SRC.some((re) => re.test(src))) {
        edits.push({ inicio, fim, texto: '' });
      } else if (src === TAILWIND_CDN && tailwindCss != null) {
        edits.push({ inicio, fim, texto: '' });
      }
      continue;
    }

    if (node.tagName === 'script') {
      const tipo = (attrs.type ?? '').trim().toLowerCase();
      if (!TIPOS_JS.has(tipo)) continue;
      if (tailwindCss != null && /^\s*tailwind\.config\s*=/.test(conteudo)) {
        edits.push({ inicio, fim, texto: '' });
        continue;
      }
      const modulo = tipo === 'module';
      const codigo = modulo && conteudo.includes(SUPABASE_ESM) ? conteudo.split(SUPABASE_ESM).join(urlSupabaseTelas()) : conteudo;
      // Scripts com id/atributos próprios podem ser lidos pelo próprio código: ficam inline.
      const extras = Object.keys(attrs).filter((k) => k !== 'type');
      if (codigo.length < MIN_EXTRAIR || extras.length > 0) {
        if (codigo !== conteudo) {
          edits.push({ inicio: loc.startTag.endOffset, fim: loc.endTag.startOffset, texto: codigo });
        }
        continue;
      }
      tarefas.push(
        minificarJs(codigo, modulo).then((min) => {
          const url = asset(min, 'js', 'text/javascript; charset=utf-8');
          const tag = modulo ? montarTag('script', { type: 'module', src: url }) : montarTag('script', { src: url });
          edits.push({ inicio, fim, texto: `${tag}</script>` });
        }),
      );
      continue;
    }

    // <style>
    const extras = Object.keys(attrs).filter((k) => k !== 'media' && !(k === 'type' && attrs.type === 'text/css'));
    if (conteudo.length < MIN_EXTRAIR || extras.length > 0) continue;
    tarefas.push(
      minificarCss(conteudo).then((min) => {
        const url = asset(min, 'css', 'text/css; charset=utf-8');
        const linkAttrs = { rel: 'stylesheet', href: url };
        if (attrs.media) linkAttrs.media = attrs.media;
        edits.push({ inicio, fim, texto: montarTag('link', linkAttrs) });
      }),
    );
  }

  await Promise.all(tarefas);

  const head = coletar(doc, new Set(['head']))[0];
  const body = coletar(doc, new Set(['body']))[0];

  if (tailwindCss != null) {
    // O CDN colocava o <style> no fim do <head>: mesma posição, mesma cascata.
    const css = await minificarCss(tailwindCss);
    const tag = montarTag('link', { rel: 'stylesheet', href: asset(css, 'css', 'text/css; charset=utf-8') });
    const pos = head?.sourceCodeLocation?.endTag?.startOffset;
    if (pos == null) throw new Error('tela sem </head> para o CSS do Tailwind');
    edits.push({ inicio: pos, fim: pos, texto: tag });
  }

  const fimBody = body?.sourceCodeLocation?.endTag?.startOffset;
  if (fimBody != null) edits.push({ inicio: fimBody, fim: fimBody, texto: buildPrefetchScript(base) });

  edits.sort((a, b) => b.inicio - a.inicio || b.fim - a.fim);
  let out = html;
  let limite = Infinity;
  for (const e of edits) {
    if (e.fim > limite) throw new Error('edições sobrepostas ao otimizar a tela');
    out = out.slice(0, e.inicio) + e.texto + out.slice(e.fim);
    limite = e.inicio;
  }

  // Assets repetidos (ex.: o mesmo CSS em duas posições) saem uma vez só.
  const unicos = [...new Map(assets.map((a) => [a.nome, a])).values()];
  return { html: out, assets: unicos };
}
