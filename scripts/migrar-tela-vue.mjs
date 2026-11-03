// Ferramenta da migração das telas para Vue: gera web/telas/<slug>/ a partir de public/pages/<slug>.html.
//
// Uso: node scripts/migrar-tela-vue.mjs <slug> [--forcar] [--destino=<pasta>]
//      (--destino: gera em <pasta>/<slug> em vez de web/telas/<slug>; usado pelo teste de sincronia)
//
// O resultado é o ponto de partida da tela em Vue, que depois é revisado à mão e comparado com o
// HTML antigo por `npm run test:telas -- --vue <slug>`:
//
//  - index.html  <head> da tela (meta, título, favicon, fontes) e o script do tema antes da 1ª pintura;
//  - estilo.css  todos os <style> da tela, na ordem;
//  - Tela.vue    a marcação do <body>, com o menu lateral trocado por <AppSidebar>/<MenuMobile>;
//  - logica/*.js cada <script> da tela vira um módulo. Script comum: as funções e variáveis que
//                ele deixava globais continuam acessíveis pelo window (onclick="...", outros scripts),
//                ver web/nucleo/legado.js. Ordem de execução igual à do HTML: scripts comuns na
//                ordem do documento e depois os <script type="module">;
//  - main.js     estilo, montagem do Vue e a lógica na ordem.
//
// O relatório no fim lista o que precisa de revisão manual (bibliotecas externas, nomes globais
// usados de outro jeito, construções que mudam de comportamento num módulo etc.).

import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import * as acorn from 'acorn';
import * as eslintScope from 'eslint-scope';
import { parse } from 'parse5';

const raiz = join(dirname(fileURLToPath(import.meta.url)), '..');
const [slug] = process.argv.slice(2).filter((a) => !a.startsWith('--'));
const forcar = process.argv.includes('--forcar');
if (!slug) {
  console.error('Uso: node scripts/migrar-tela-vue.mjs <slug> [--forcar]');
  process.exit(1);
}

const html = readFileSync(join(raiz, `public/pages/${slug}.html`), 'utf8');
const pastaDestino = process.argv.find((a) => a.startsWith('--destino='))?.slice('--destino='.length);
const destino = pastaDestino ? join(pastaDestino, slug) : join(raiz, `web/telas/${slug}`);
if (existsSync(destino) && !forcar) {
  console.error(`${destino} já existe (use --forcar para gerar de novo; as edições manuais se perdem).`);
  process.exit(1);
}

const avisos = [];
const avisar = (m) => avisos.push(m);

const NUCLEO_COMPARTILHADO = ['cookies.js', 'menu.js'];
const normalizar = (t) => t.replace(/\s+/g, ' ');
const registroCompartilhado = (() => {
  const reg = new Map();
  for (const arq of NUCLEO_COMPARTILHADO) {
    const t = readFileSync(join(raiz, 'web/nucleo', arq), 'utf8');
    const ast = acorn.parse(t, { ecmaVersion: 'latest', sourceType: 'module' });
    for (const n of ast.body) {
      const d = n.declaration;
      if (d?.type === 'FunctionDeclaration') reg.set(d.id.name, { arquivo: arq, texto: normalizar(t.slice(d.start, d.end)) });
    }
  }
  return reg;
})();
/** Texto (normalizado) de cada função declarada no topo de qualquer script da tela. */
const declaracoesDaTela = new Map();
const doc = parse(html, { sourceCodeLocationInfo: true });

const filhos = (n) => (n.tagName === 'template' ? n.content.childNodes : n.childNodes) ?? [];
const attrs = (n) => Object.fromEntries((n.attrs ?? []).map((a) => [a.name, a.value]));
const fonte = (n) => html.slice(n.sourceCodeLocation.startOffset, n.sourceCodeLocation.endOffset);
const conteudo = (n) => {
  const l = n.sourceCodeLocation;
  return l.endTag ? html.slice(l.startTag.endOffset, l.endTag.startOffset) : '';
};
function achar(n, pred) {
  if (pred(n)) return n;
  for (const c of filhos(n)) {
    const r = achar(c, pred);
    if (r) return r;
  }
  return null;
}
const htmlEl = achar(doc, (n) => n.tagName === 'html');
const head = achar(doc, (n) => n.tagName === 'head');
const body = achar(doc, (n) => n.tagName === 'body');

// ---------------------------------------------------------------- <head>, estilos e scripts
const headLinhas = [];
const estilos = [];
const estilosBody = [];
const scripts = [];
let temaAntesDaPintura = null;
let estiloJaVisto = false;

const CDN_TROCADOS = {
  'https://cdnjs.cloudflare.com/ajax/libs/Chart.js/3.9.1/chart.min.js': 'chart',
  'https://cdn.jsdelivr.net/npm/alpinejs@3.x.x/dist/cdn.min.js': 'remover',
  'https://cdn.jsdelivr.net/npm/marked/marked.min.js': 'remover',
  'https://cdn.tailwindcss.com': 'tailwind',
};

function registrarScript(n, local) {
  const a = attrs(n);
  const codigo = conteudo(n);
  if (a.src) {
    const tipo = CDN_TROCADOS[a.src.trim()];
    scripts.push({ externo: true, src: a.src, tipo: tipo ?? 'externo', attrs: a, local });
    if (!tipo) avisar(`script externo mantido no index.html: ${a.src}`);
    return;
  }
  if (local === 'body' && !temaAntesDaPintura && /darkMode/.test(codigo) && /classList\.add\(\s*dark\s*\?/.test(codigo)) {
    temaAntesDaPintura = fonte(n);
    return;
  }
  if (/^\s*tailwind\.config\s*=/.test(codigo)) {
    scripts.push({ tailwindConfig: true, codigo, local });
    return;
  }
  const extras = Object.keys(a).filter((k) => k !== 'type');
  if (extras.length) avisar(`script com atributos ${extras.join(', ')} (linha ${n.sourceCodeLocation.startLine})`);
  const tipo = (a.type ?? '').trim().toLowerCase();
  if (tipo && tipo !== 'module' && tipo !== 'text/javascript') {
    avisar(`script type="${a.type}" (linha ${n.sourceCodeLocation.startLine}) não é código: revisar`);
    return;
  }
  scripts.push({ modulo: tipo === 'module', codigo, linha: n.sourceCodeLocation.startLine, local, fonte: fonte(n) });
}

for (const n of filhos(head)) {
  if (n.nodeName === '#text') continue;
  if (n.tagName === 'style') {
    estilos.push(conteudo(n));
    estiloJaVisto = true;
    continue;
  }
  if (n.tagName === 'script') {
    registrarScript(n, 'head');
    continue;
  }
  if (n.tagName === 'link' && /dropdowns-global\.css/.test(attrs(n).href ?? '')) continue;
  if (n.tagName === 'link' && attrs(n).rel === 'stylesheet' && estiloJaVisto) {
    avisar(`<link rel=stylesheet> depois de <style> no <head> (${attrs(n).href}): no build o CSS da tela vem por último`);
  }
  headLinhas.push(n.nodeName === '#comment' ? `<!--${n.data}-->` : fonte(n));
}

// ---------------------------------------------------------------- <body> → template Vue
const VOID = new Set(['area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link', 'meta', 'source', 'track', 'wbr']);
const escTexto = (t) => t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const escAttr = (t) => t.replace(/&/g, '&amp;').replace(/"/g, '&quot;');

function ehSidebar(n) {
  return n.tagName && /(^|\s)sidebar(\s|$)/.test(attrs(n).class ?? '');
}
function ehMenuMobile(n) {
  return n.tagName === 'button' && /(^|\s)mobile-menu-toggle(\s|$)/.test(attrs(n).class ?? '');
}
function ehOverlay(n) {
  return n.tagName === 'div' && /(^|\s)sidebar-overlay(\s|$)/.test(attrs(n).class ?? '');
}

const temSidebar = Boolean(achar(body, ehSidebar));
let sidebarFonte = null;
let comentarioPendente = null;

function nomeAttr(a) {
  return a.prefix ? `${a.prefix}:${a.name}` : a.name;
}

function attrsVue(n) {
  const partes = [];
  for (const a of n.attrs ?? []) {
    const nome = nomeAttr(a);
    if (/^(v-|@|:|#)/.test(nome) || nome === 'is' || nome === 'key' || nome === 'ref' || nome === 'slot') {
      avisar(`atributo "${nome}" em <${n.tagName}> (linha ${n.sourceCodeLocation?.startLine}) tem significado no Vue: revisar`);
    }
    // value/checked/selected: no HTML são o valor inicial (form.reset(), getAttribute, defaultValue).
    // O Vue grava como propriedade; .attr mantém como atributo, igual ao HTML.
    if ((n.tagName === 'input' && (nome === 'value' || nome === 'checked')) || (n.tagName === 'option' && nome === 'selected')) {
      partes.push(`:${nome}.attr="'${a.value.replace(/\\/g, '\\\\').replace(/'/g, "\\'").replace(/"/g, '&quot;')}'"`);
      continue;
    }
    partes.push(a.value === '' && !['value', 'alt', 'class', 'style', 'href', 'src', 'placeholder', 'content', 'title'].includes(nome) ? nome : `${nome}="${escAttr(a.value)}"`);
  }
  return partes.length ? ` ${partes.join(' ')}` : '';
}

function serializar(n, pre = false) {
  if (n.nodeName === '#text') {
    if (!pre && /\{\{/.test(n.value)) avisar(`texto com "{{" (linha ${n.sourceCodeLocation?.startLine}): v-pre no elemento pai`);
    return escTexto(n.value);
  }
  if (n.nodeName === '#comment') return `<!--${n.data}-->`;
  if (!n.tagName) return '';
  if (n.tagName === 'script') {
    // Script dentro de outro elemento (não direto no <body>): entra na lógica, na ordem do documento.
    registrarScript(n, 'body');
    return '';
  }
  if (n.tagName === 'style') {
    estilosBody.push(conteudo(n));
    return '';
  }
  const temChaves = (x) => filhos(x).some((c) => (c.nodeName === '#text' && /\{\{/.test(c.value)) || (c.tagName && temChaves(c)));
  const vPre = !pre && temChaves(n) && filhos(n).some((c) => c.nodeName === '#text' && /\{\{/.test(c.value));
  const abre = `<${n.tagName}${attrsVue(n)}${vPre ? ' v-pre' : ''}>`;
  if (VOID.has(n.tagName)) return abre;
  return `${abre}${filhos(n).map((c) => serializar(c, pre || vPre)).join('')}</${n.tagName}>`;
}

/** Filhos de um elemento, trocando menu lateral e menu mobile pelos componentes. */
function serializarFilhos(n, nivel) {
  const out = [];
  const lista = filhos(n);
  for (let i = 0; i < lista.length; i += 1) {
    const c = lista[i];
    if (c.tagName === 'script') {
      registrarScript(c, 'body');
      // O comentário logo antes do script falava dele: sai junto.
      while (out.length && /^\s*$/.test(out[out.length - 1])) out.pop();
      if (out.length && /^<!--[\s\S]*-->$/.test(out[out.length - 1])) out.pop();
      continue;
    }
    if (ehMenuMobile(c)) {
      // Comentário "Mobile Menu Toggle" logo antes: o componente já tem.
      while (out.length && /^\s*$/.test(out[out.length - 1])) out.pop();
      if (out.length && /^<!--\s*Mobile Menu Toggle\s*-->$/.test(out[out.length - 1])) out.pop();
      out.push('\n    <MenuMobile />');
      // Pula o overlay que vem depois (com o comentário e espaços).
      let j = i + 1;
      while (j < lista.length && (lista[j].nodeName === '#text' || lista[j].nodeName === '#comment')) j += 1;
      if (j < lista.length && ehOverlay(lista[j])) i = j;
      else avisar('menu mobile sem o overlay logo depois: revisar');
      continue;
    }
    if (ehOverlay(c)) {
      avisar('overlay do menu sem o botão antes: revisar');
    }
    if (ehSidebar(c)) {
      sidebarFonte = fonte(c);
      const a = attrs(c);
      const ativo = achar(c, (x) => x.tagName === 'a' && /(^|\s)active(\s|$)/.test(attrs(x).class ?? ''));
      let idAtivo = ativo ? attrs(ativo)['data-menu-id'] : '';
      if (ativo && !idAtivo) {
        if (/(^|\s)menu-item-admin(\s|$)/.test(attrs(ativo).class ?? '')) idAtivo = 'adminpannel';
        else idAtivo = /Dashboard/.test(fonte(ativo)) ? 'dashboard' : '';
      }
      const sair = achar(c, (x) => x.tagName === 'a' && /(^|\s)logout-item(\s|$)/.test(attrs(x).class ?? ''));
      const sairId = sair && !attrs(sair).onclick ? attrs(sair).id : null;
      const ativoNavega = Boolean(ativo && attrs(ativo).onclick && idAtivo !== 'adminpannel');
      out.push(`<AppSidebar ativo="${idAtivo}"${ativoNavega ? ' ativo-navega' : ''}${a.id ? ` sidebar-id="${a.id}"` : ''}${sairId ? ` logout-id="${sairId}"` : ''} />`);
      continue;
    }
    if (c.tagName) {
      const temAlvo = achar(c, (x) => ehSidebar(x) || ehMenuMobile(x));
      if (temAlvo) {
        out.push(`<${c.tagName}${attrsVue(c)}>${serializarFilhos(c, nivel + 1)}</${c.tagName}>`);
        continue;
      }
    }
    out.push(serializar(c));
  }
  return out.join('');
}

const atributosBody = attrs(body);
let template = serializarFilhos(body, 0)
  .replace(/^\s+/, '')
  .replace(/\s+$/, '')
  // Linhas só com espaços (sobras dos scripts tirados) e linhas em branco repetidas.
  .replace(/\n[ \t]+(?=\n)/g, '\n')
  .replace(/\n{3,}/g, '\n\n');
if (!temSidebar) template = template.replace(/<AppSidebar[^>]*\/>/g, '');

// ---------------------------------------------------------------- scripts → módulos
const ESTRANHOS_NO_MODULO = [
  [/document\.currentScript/, 'document.currentScript (é null num módulo)'],
  [/document\.write\s*\(/, 'document.write'],
  [/arguments\.callee/, 'arguments.callee (proibido em módulo)'],
];

/** Trechos de código em atributos on*="..." e javascript: (estáticos e em strings de HTML). */
function trechosDeHandlers(texto) {
  const out = [];
  const re = /\bon[a-z]+\s*=\s*\\?(["'])([\s\S]*?)(?:\\?\1)/g;
  for (const m of texto.matchAll(re)) out.push(m[2]);
  for (const m of texto.matchAll(/javascript:([^"'`]*)/g)) out.push(m[1]);
  return out;
}
const identificadores = (t) => new Set(t.match(/[A-Za-z_$][\w$]*/g) ?? []);
const usadosEmHandlers = new Set();
for (const t of trechosDeHandlers(html)) for (const id of identificadores(t)) usadosEmHandlers.add(id);

function analisar(s) {
  const ast = acorn.parse(s.codigo, {
    ecmaVersion: 'latest',
    sourceType: s.modulo ? 'module' : 'script',
    ranges: true,
    locations: true,
    allowHashBang: false,
  });
  const scope = eslintScope.analyze(ast, { ecmaVersion: 2022, sourceType: s.modulo ? 'module' : 'script' });
  const global = scope.globalScope;
  const declarados = new Map(); // nome → 'function' | 'var' | 'let' | 'const' | 'class'
  const alvo = s.modulo ? scope.acquire(ast) ?? global : global;
  for (const v of (s.modulo ? alvo : global).variables) {
    const def = v.defs[0];
    if (!def) continue;
    let tipo = 'var';
    if (def.type === 'FunctionName') tipo = 'function';
    else if (def.type === 'ClassName') tipo = 'class';
    else if (def.type === 'Variable') tipo = def.parent.kind;
    else if (def.type === 'ImportBinding') tipo = 'import';
    declarados.set(v.name, tipo);
  }
  const livres = new Set(global.through.map((r) => r.identifier.name));
  const implicitas = new Set((global.implicit?.variables ?? []).map((v) => v.name));
  // Também escrita em nome não declarado dentro de funções (implicit.left = referências não resolvidas de escrita).
  for (const r of global.implicit?.left ?? []) if (r.isWrite()) implicitas.add(r.identifier.name);

  // Função declarada dentro de bloco (no script comum, sobe para a função; no módulo, fica no bloco).
  const blocos = [];
  let thisNoTopo = false;
  (function walk(node, dentroDeFuncao, pai) {
    if (!node || typeof node.type !== 'string') return;
    if (node.type === 'FunctionDeclaration' && pai && pai.type === 'BlockStatement' && !pai.__corpoDeFuncao) {
      blocos.push(`${node.id?.name} (linha ${node.loc.start.line})`);
    }
    if (node.type === 'ThisExpression' && !dentroDeFuncao) thisNoTopo = true;
    const ehFuncao = /Function/.test(node.type) && node.type !== 'ArrowFunctionExpression';
    if (ehFuncao && node.body?.type === 'BlockStatement') node.body.__corpoDeFuncao = true;
    for (const k of Object.keys(node)) {
      if (k === '__corpoDeFuncao') continue;
      const v = node[k];
      if (Array.isArray(v)) v.forEach((x) => walk(x, dentroDeFuncao || ehFuncao, node));
      else if (v && typeof v.type === 'string') walk(v, dentroDeFuncao || ehFuncao, node);
    }
  })(ast, false, null);

  return { ast, declarados, livres, implicitas, blocos, thisNoTopo };
}

// Script comum do <head> antes de um script externo mantido (ex.: window.fbAsyncInit antes do SDK
// do Facebook): continua no index.html, na mesma posição, para rodar antes dele.
const externoMantido = scripts.findIndex((s) => s.externo && s.tipo === 'externo' && s.local === 'head');
for (const [i, sc] of scripts.entries()) {
  if (externoMantido >= 0 && i < externoMantido && !sc.externo && !sc.modulo && !sc.tailwindConfig && sc.local === 'head') {
    sc.noIndex = true;
    avisar(`script do <head> (linha ${sc.linha}) ficou no index.html, antes do script externo`);
  }
}
const codigos = scripts.filter((s) => !s.externo && !s.tailwindConfig && !s.noIndex);
for (const s of codigos) {
  try {
    Object.assign(s, analisar(s));
  } catch (error) {
    avisar(`script da linha ${s.linha} não analisou: ${error.message}`);
    s.falhou = true;
  }
}

for (const s of codigos) {
  if (s.falhou) continue;
  // No mesmo script vale a última declaração de cada nome.
  const ultimas = new Map();
  for (const n of s.ast.body) {
    if (n.type === 'FunctionDeclaration' && n.id) ultimas.set(n.id.name, normalizar(s.codigo.slice(n.start, n.end)));
  }
  for (const [nome, t] of ultimas) {
    if (!declaracoesDaTela.has(nome)) declaracoesDaTela.set(nome, new Set());
    declaracoesDaTela.get(nome).add(t);
  }
}

// Nomes de let/const/class que outros scripts da tela (ou handlers) usam: no script comum eram
// compartilhados pelo escopo global.
const livresPorScript = codigos.map((s) => s.livres ?? new Set());
const nomesDeclaradosPor = new Map();
for (const s of codigos) {
  if (s.modulo || s.falhou) continue;
  for (const [nome, tipo] of s.declarados) {
    if (nomesDeclaradosPor.has(nome)) {
      const outro = nomesDeclaradosPor.get(nome);
      if (outro.tipo !== tipo || tipo !== 'function') avisar(`"${nome}" declarado em mais de um script (${outro.tipo}/${tipo})`);
      else {
        const a = codigoDaDeclaracao(outro.script, nome);
        const b = codigoDaDeclaracao(s, nome);
        if (a !== b) avisar(`função "${nome}" declarada em dois scripts com corpos diferentes: vale a do último`);
      }
    }
    nomesDeclaradosPor.set(nome, { tipo, script: s });
  }
}
function codigoDaDeclaracao(s, nome) {
  const no = s.ast.body.find((n) => n.type === 'FunctionDeclaration' && n.id?.name === nome);
  return no ? s.codigo.slice(no.start, no.end).replace(/\s+/g, ' ') : null;
}

const usoNoWindow = (nome) => new RegExp(`window\\.${nome.replace(/\$/g, '\\$')}\\b|['"]${nome}['"]\\s+in\\s+window`).test(html);

const arquivos = [];
let indice = 0;
const maior = codigos.reduce((m, s) => (!m || s.codigo.length > m.codigo.length ? s : m), null);
const nomesUsados = new Set();
function nomeDoArquivo(s, i) {
  let nome = `script-${i}`;
  if (/createClient\s*\(/.test(s.codigo) && s.codigo.length < 3000) nome = 'supabase';
  else if (/global\.HubLabelApi\s*=|HubLabelApi\s*=/.test(s.codigo) && /\(function \(global\)/.test(s.codigo)) nome = 'hub-label-api';
  else if (/window\.SUPABASE_URL\s*=/.test(s.codigo) && s.codigo.length < 500) nome = 'config-supabase';
  else if (s === maior) nome = 'tela';
  while (nomesUsados.has(nome)) nome = `${nome}-${i}`;
  nomesUsados.add(nome);
  return nome;
}
for (const s of codigos) {
  indice += 1;
  const base = nomeDoArquivo(s, indice);
  if (s.falhou) {
    arquivos.push({ nome: `${base}.js`, texto: `// FALHOU NA CONVERSÃO: revisar\n${s.codigo}`, modulo: s.modulo });
    continue;
  }
  for (const [re, desc] of ESTRANHOS_NO_MODULO) if (re.test(s.codigo)) avisar(`${base}: usa ${desc}`);
  if (s.blocos.length && !s.modulo) avisar(`${base}: função declarada dentro de bloco: ${s.blocos.join(', ')}`);
  if (s.thisNoTopo) avisar(`${base}: "this" fora de função (era window; num módulo é undefined)`);

  let texto = s.codigo;
  if (!s.modulo) texto = removerDeclaracoesRepetidas(s, base);
  const compartilhados = trocarPorCompartilhados(texto, s, base);
  texto = compartilhados.texto;
  if (s.modulo) {
    texto = texto.replace(/(['"])https:\/\/cdn\.jsdelivr\.net\/npm\/@supabase\/supabase-js@2\.95\.0\/\+esm\1/g, "'virtual:supabase-telas'");
    if (/https?:\/\/cdn/.test(texto)) avisar(`${base}: import de CDN que não foi trocado`);
    const imports = compartilhados.imports.length ? `${compartilhados.imports.join('\n')}\n` : '';
    arquivos.push({ nome: `${base}.js`, texto: `${imports}${desindentar(texto).trim()}\n`, modulo: true });
    continue;
  }

  const outrosLivres = new Set();
  livresPorScript.forEach((set, i) => {
    if (codigos[i] !== s) for (const n of set) outrosLivres.add(n);
  });
  const expor = [];
  for (const [nome, tipo] of s.declarados) {
    const usadoFora = usadosEmHandlers.has(nome) || outrosLivres.has(nome);
    if (tipo === 'function' || tipo === 'var') expor.push({ nome, tipo });
    else if (usadoFora) {
      expor.push({ nome, tipo });
      if (usoNoWindow(nome)) avisar(`${base}: ${tipo} "${nome}" usado em onclick/outro script e também como window.${nome}: revisar`);
    }
  }
  const implicitas = [...s.implicitas].filter((n) => !s.declarados.has(n));
  const cabecalho = [];
  const importar = [];
  if (expor.length) importar.push('exporNoWindow');
  if (implicitas.length) importar.push('globaisImplicitas');
  const usaReadyState = /document\.readyState/.test(texto);
  if (usaReadyState) importar.push('documentoCarregando', 'documentoCarregado');
  if (importar.length) cabecalho.push(`import { ${importar.join(', ')} } from '@/nucleo/legado.js';`);
  cabecalho.push(...compartilhados.imports);
  if (cabecalho.length) cabecalho.push('');
  if (implicitas.length) {
    cabecalho.push('// Variáveis que o código usa sem declarar (no script antigo viravam globais).');
    cabecalho.push(`globaisImplicitas(${implicitas.map((n) => `'${n}'`).join(', ')});`, '');
    avisar(`${base}: globais implícitas: ${implicitas.join(', ')}`);
  }
  if (expor.length) {
    cabecalho.push('// Nomes globais do script antigo (usados em onclick="..." e por outros scripts da tela).');
    cabecalho.push('exporNoWindow({');
    for (const { nome, tipo } of expor) {
      // const e funções importadas do núcleo não podem ser reatribuídas: só leitura.
      const set = tipo === 'const' || compartilhados.nomes.has(nome) ? '' : ` set ${nome}(v) { ${nome} = v; },`;
      cabecalho.push(`    get ${nome}() { return ${nome}; },${set}`);
    }
    cabecalho.push('});', '');
  }
  if (usaReadyState) {
    cabecalho.push("// Enquanto este código roda, document.readyState é 'loading' (como no <script> do HTML antigo).");
    cabecalho.push('documentoCarregando();', '');
  }
  const rodape = usaReadyState ? '\n\ndocumentoCarregado();' : '';
  arquivos.push({ nome: `${base}.js`, texto: `${cabecalho.join('\n')}${desindentar(texto).trim()}${rodape}\n`, modulo: false });
}

/**
 * Funções iguais (texto idêntico) às de web/nucleo/{cookies,menu}.js saem da tela e passam a ser
 * importadas. Se a tela tem alguma função do mesmo arquivo com texto diferente, nada daquele
 * arquivo é trocado (as funções de um arquivo chamam umas às outras).
 */


function trocarPorCompartilhados(texto, s, base) {
  const vazio = { texto, imports: [], nomes: new Set() };
  let ast;
  try {
    ast = acorn.parse(texto, { ecmaVersion: 'latest', sourceType: s.modulo ? 'module' : 'script' });
  } catch {
    return vazio;
  }
  const candidatos = ast.body.filter((n) => n.type === 'FunctionDeclaration' && registroCompartilhado.has(n.id?.name));
  if (!candidatos.length) return vazio;
  const bloqueados = new Set();
  for (const [nome, textos] of declaracoesDaTela) {
    const reg = registroCompartilhado.get(nome);
    if (reg && [...textos].some((t) => t !== reg.texto)) bloqueados.add(reg.arquivo);
  }
  const trocar = candidatos.filter((n) => {
    const reg = registroCompartilhado.get(n.id.name);
    return !bloqueados.has(reg.arquivo) && normalizar(texto.slice(n.start, n.end)) === reg.texto;
  });
  if (!trocar.length) return vazio;
  let out = texto;
  for (const n of [...trocar].sort((a, b) => b.start - a.start)) {
    out = `${out.slice(0, n.start)}// ${n.id.name}: web/nucleo/${registroCompartilhado.get(n.id.name).arquivo}${out.slice(n.end)}`;
  }
  const porArquivo = new Map();
  for (const n of trocar) {
    const arq = registroCompartilhado.get(n.id.name).arquivo;
    if (!porArquivo.has(arq)) porArquivo.set(arq, []);
    porArquivo.get(arq).push(n.id.name);
  }
  const imports = [...porArquivo].map(([arq, nomes]) => `import { ${nomes.join(', ')} } from '@/nucleo/${arq}';`);
  return { texto: out, imports, nomes: new Set(trocar.map((n) => n.id.name)) };
}

/**
 * Função declarada duas vezes no mesmo script: no script comum vale a última (para o script todo,
 * por causa do hoisting); num módulo é erro. Fica só a última.
 */
function removerDeclaracoesRepetidas(s, base) {
  const porNome = new Map();
  for (const no of s.ast.body) {
    if (no.type === 'FunctionDeclaration' && no.id) {
      if (!porNome.has(no.id.name)) porNome.set(no.id.name, []);
      porNome.get(no.id.name).push(no);
    }
  }
  const cortes = [];
  for (const [nome, nos] of porNome) {
    if (nos.length < 2) continue;
    const ultima = nos[nos.length - 1];
    const corpo = (n) => s.codigo.slice(n.start, n.end).replace(/\s+/g, ' ');
    const iguais = nos.every((n) => corpo(n) === corpo(ultima));
    avisar(`${base}: função "${nome}" declarada ${nos.length}x no mesmo script${iguais ? ' (iguais)' : ' (DIFERENTES: vale a última)'}`);
    for (const n of nos.slice(0, -1)) {
      cortes.push({ inicio: n.start, fim: n.end, texto: `// ${nome}: declarada de novo mais abaixo (no script antigo já valia a última).` });
    }
  }
  for (const v of s.ast.body) {
    if (v.type !== 'VariableDeclaration' || v.kind !== 'var') continue;
    for (const d of v.declarations) {
      if (d.id.type === 'Identifier' && porNome.has(d.id.name)) avisar(`${base}: "${d.id.name}" é var e function ao mesmo tempo: revisar`);
    }
  }
  let out = s.codigo;
  for (const c of cortes.sort((a, b) => b.inicio - a.inicio)) out = out.slice(0, c.inicio) + c.texto + out.slice(c.fim);
  return out;
}

function desindentar(texto, ignorarPrimeira = false) {
  const linhas = texto.replace(/\r\n/g, '\n').split('\n');
  const medidas = ignorarPrimeira ? linhas.slice(1) : linhas;
  const ind = Math.min(...medidas.filter((l) => l.trim()).map((l) => l.match(/^[ \t]*/)[0].length));
  return Number.isFinite(ind) && ind > 0 ? linhas.map((l) => l.slice(Math.min(ind, l.match(/^[ \t]*/)[0].length))).join('\n') : texto;
}

// ---------------------------------------------------------------- arquivos
rmSync(destino, { recursive: true, force: true });
mkdirSync(join(destino, 'logica'), { recursive: true });

const externos = scripts.filter((s) => s.externo);
const usaChart = externos.some((s) => s.tipo === 'chart');
const usaTailwind = externos.some((s) => s.tipo === 'tailwind');
const configTailwind = scripts.find((s) => s.tailwindConfig);
const externosMantidos = externos.filter((s) => s.tipo === 'externo');

const htmlAttrs = attrs(htmlEl);
const indexHtml = `<!DOCTYPE html>
<html${Object.entries(htmlAttrs).map(([k, v]) => ` ${k}="${escAttr(v)}"`).join('')}>
<head>
    ${headLinhas.join('\n    ')}
${scripts.filter((s) => s.noIndex).map((s) => `    ${s.fonte.trim()}`).join('\n')}
${externosMantidos.filter((s) => s.local === 'head').map((s) => `    ${montarTagScript(s.attrs)}`).join('\n')}
</head>
<body${Object.entries(atributosBody).map(([k, v]) => ` ${k}="${escAttr(v)}"`).join('')}>
${temaAntesDaPintura ? `    ${temaAntesDaPintura}\n` : ''}    <div id="app"></div>
${externosMantidos.filter((s) => s.local === 'body').map((s) => `    ${montarTagScript(s.attrs)}`).join('\n')}
    <script type="module" src="./main.js"></script>
</body>
</html>
`.replace(/\n\s*\n(\s*<\/head>)/, '\n$1');

function montarTagScript(a) {
  return `<script${Object.entries(a).map(([k, v]) => (v === '' ? ` ${k}` : ` ${k}="${escAttr(v)}"`)).join('')}></script>`;
}

const trocarCorArbitraria = (t) => (usaTailwind ? t.replace(/-\[#__HUB_COR__\]/g, '-hub-cor') : t);
writeFileSync(join(destino, 'index.html'), trocarCorArbitraria(indexHtml));
const juntarCss = (lista) => `${lista.map((e) => desindentar(e).trim()).join('\n\n')}\n`;
// Ordem do CSS igual à das telas otimizadas: <style> do <head>, Tailwind (o CDN punha no fim do
// <head>) e <style> do <body>.
const arquivosCss = [];
if (estilos.length) {
  writeFileSync(join(destino, 'estilo.css'), juntarCss(estilos));
  arquivosCss.push('estilo.css');
}
if (usaTailwind) {
  let objeto = '{}';
  if (configTailwind) {
    const ast = acorn.parse(configTailwind.codigo, { ecmaVersion: 'latest' });
    const atrib = ast.body[0]?.expression;
    objeto = configTailwind.codigo.slice(atrib.right.start, atrib.right.end);
  }
  // '#__HUB_COR__' não é cor que o Tailwind entenda (ele só conhece o valor depois de trocado):
  // rgba(..., <alpha-value>) mantém os modificadores de opacidade (ex.: ring-brand-500/10).
  objeto = objeto.replace(/(['"])#__HUB_COR__\1/g, "'rgba(__HUB_COR_RGB__, <alpha-value>)'");
  const corArbitraria = /-\[#__HUB_COR__\]/;
  const usaCorArbitraria = [template, ...arquivos.map((a) => a.texto), JSON.stringify(atributosBody)].some((t) => corArbitraria.test(t));
  writeFileSync(
    join(destino, 'tailwind.config.cjs'),
    [
      '// Config do Tailwind da tela (era o tailwind.config do cdn.tailwindcss.com).',
      `const config = ${desindentar(objeto.replace(/^\{\s*\n/, '{\n'), true).trim()};`,
      ...(usaCorArbitraria
        ? [
            '',
            '// Classes com a cor da personalização (antes text-[#__HUB_COR__], que o Tailwind só entendia com a',
            '// cor já trocada) usam esta cor: text-hub-cor, bg-hub-cor...',
            'config.theme = config.theme || {};',
            'config.theme.extend = config.theme.extend || {};',
            "config.theme.extend.colors = { ...(config.theme.extend.colors || {}), 'hub-cor': 'rgba(__HUB_COR_RGB__, <alpha-value>)' };",
          ]
        : []),
      '',
      'module.exports = {',
      '    content: [`${__dirname}/**/*.{vue,js,html}`],',
      '    ...config,',
      '};',
      '',
    ].join('\n'),
  );
  writeFileSync(join(destino, 'tailwind.css'), '@config "./tailwind.config.cjs";\n@tailwind base;\n@tailwind components;\n@tailwind utilities;\n');
  arquivosCss.push('tailwind.css');
}
if (estilosBody.length) {
  writeFileSync(join(destino, 'estilo-body.css'), juntarCss(estilosBody));
  arquivosCss.push('estilo-body.css');
}

const componentes = [];
if (/<AppSidebar/.test(template)) componentes.push("import AppSidebar from '@/componentes/AppSidebar.vue';");
if (/<MenuMobile/.test(template)) componentes.push("import MenuMobile from '@/componentes/MenuMobile.vue';");
writeFileSync(
  join(destino, 'Tela.vue'),
  `${componentes.length ? `<script setup>\n${componentes.join('\n')}\n</script>\n\n` : ''}<template>\n    ${trocarCorArbitraria(template)}\n</template>\n`,
);
const classicos = arquivos.filter((a) => !a.modulo);
const modulos = arquivos.filter((a) => a.modulo);
for (const a of arquivos) writeFileSync(join(destino, 'logica', a.nome), trocarCorArbitraria(a.texto));
writeFileSync(
  join(destino, 'main.js'),
  [
    '// A ordem dos imports é a ordem de execução: estilo e o código da tela na ordem do HTML antigo',
    '// (scripts comuns e depois os <script type="module">). A marcação (Tela.vue) já vem pronta no',
    '// HTML, pré-renderizada no build (web/build.mjs).',
    ...arquivosCss.map((a) => `import './${a}';`),
    ...(usaChart ? ["import '@/nucleo/chart.js';"] : []),
    "import '@/nucleo/base.js';",
    ...[...classicos, ...modulos].map((a) => `import './logica/${a.nome}';`),
    '',
  ].join('\n'),
);

console.log(`web/telas/${slug}/ gerado: ${arquivos.length} módulo(s) de lógica, ${estilos.length} bloco(s) de CSS.`);
if (sidebarFonte) console.log('menu lateral trocado por <AppSidebar> (revisar diferenças da marcação antiga).');
if (avisos.length) {
  console.log('\nRevisar:');
  for (const a of avisos) console.log(`  - ${a}`);
}
