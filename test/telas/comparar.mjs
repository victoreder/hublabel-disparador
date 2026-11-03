// Teste A/B das telas: abre cada tela no Chromium servida do jeito antigo (TELAS_OTIMIZAR=0)
// e do jeito otimizado, com o mesmo Supabase simulado, e compara:
//   - erros de JavaScript (pageerror) e erros no console;
//   - chamadas feitas ao Supabase;
//   - texto visível da tela e URL final;
//   - screenshot (diferença de pixels).
//
// Uso: npm run test:telas [-- chat dashboard ...]   (sem argumentos = todas as telas)
//      npm run test:telas -- --base=HEAD chat         (original = telas do commit HEAD, sem otimizar;
//                                                     otimizado = telas atuais, otimizadas)
//      npm run test:telas -- --vue chat               (original = HTML antigo otimizado, como em produção com
//                                                     TELAS_VUE=0; novo = a tela em Vue, de web/; faz o build antes)
// Saída: test/telas/.saida/ (screenshots, diffs e relatorio.json)

import { execFileSync, fork } from 'node:child_process';
import http from 'node:http';
import { mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import pixelmatch from 'pixelmatch';
import { chromium } from 'playwright';
import { PNG } from 'pngjs';
import { criarRealtimeFalso } from './realtime-falso.mjs';
import { CONTA_ID, criarSupabaseFalso, fakeSession } from './supabase-falso.mjs';

const require = createRequire(import.meta.url);
const aqui = dirname(fileURLToPath(import.meta.url));
const raiz = join(aqui, '../..');
const saida = join(aqui, '.saida');
mkdirSync(saida, { recursive: true });
for (const f of readdirSync(saida)) {
  if (/\.(png|txt|json)$/.test(f)) rmSync(join(saida, f));
}

const AGORA = new Date('2026-10-13T15:00:00.000Z');
const PORTA_SUPA = 4300 + Math.floor(Math.random() * 300);
const SUPABASE_URL = `http://127.0.0.1:${PORTA_SUPA}`;
const STORAGE_KEY = 'sb-127-auth-token';

/** Telas abertas sem sessão (são as de login/cadastro/textos públicos). */
const SEM_SESSAO = new Set(['login', 'cadastrar', 'redefinir-senha', 'termos-de-uso', 'politica-de-privacidade']);

/**
 * --vue: diferenças de propósito entre o HTML antigo e a tela em Vue (o menu lateral virou um
 * componente só e as cópias que tinham saído diferentes ficaram iguais às outras telas).
 * linhasDeTexto: linhas que só a versão em Vue tem; pixels: máximo de pixels diferentes.
 */
const DIFERENCAS_ACEITAS = {
  // O item "Administração" do menu tinha um ícone de cifrão (cópia errada); agora é o das outras telas.
  contatos: { linhasDeTexto: ['admin_panel_settings'], pixels: 400 },
};

/** Parâmetros na URL de telas que precisam deles para abrir. */
const QUERY_TELA = { 'crm-etapas': '?quadroId=1' };
const urlTela = (backUrl, slug) => `${backUrl}/${slug}${QUERY_TELA[slug] ?? ''}`;

const todas = readdirSync(join(raiz, 'public/pages'))
  .filter((f) => f.endsWith('.html') && f !== 'pv.html')
  .map((f) => f.slice(0, -5))
  .sort();
const args = process.argv.slice(2);
const baseRef = args.find((a) => a.startsWith('--base='))?.slice('--base='.length) ?? null;
const modoVue = args.includes('--vue');
// --mobile: tela de celular (390x844, toque) e, havendo menu mobile, abre o menu antes da comparação.
const modoMobile = args.includes('--mobile');
// --explorar: depois de abrir, clica um por um nos botões/abas/itens clicáveis da tela (os que não saem
// dela) e compara, a cada clique, as chamadas ao banco, os erros, o texto e a URL.
const modoExplorar = args.includes('--explorar');
const LIMITE_CLIQUES = Number(process.env.EXPLORAR_LIMITE || 80);
// --menu: clica em cada item do menu lateral (no celular, abre o menu antes) e compara para onde a tela foi.
const modoMenu = args.includes('--menu');
const nomes = args.filter((a) => !a.startsWith('--'));
const telas = nomes.length ? nomes : todas;

/** Telas do commit `ref` numa pasta (para servir como "original"). */
function extrairTelasDoCommit(ref) {
  const destino = join(saida, `base-${ref.replace(/[^\w.-]/g, '_')}`);
  mkdirSync(destino, { recursive: true });
  const arquivos = execFileSync('git', ['ls-tree', '--name-only', `${ref}:public/pages`], { cwd: raiz, encoding: 'utf8' })
    .split('\n')
    .filter((f) => f.endsWith('.html'));
  for (const f of arquivos) {
    writeFileSync(join(destino, f), execFileSync('git', ['show', `${ref}:public/pages/${f}`], { cwd: raiz, maxBuffer: 64 << 20 }));
  }
  return destino;
}
const pastaBase = baseRef ? extrairTelasDoCommit(baseRef) : null;
if (modoVue) execFileSync('npm', ['run', '--silent', 'build:web'], { cwd: raiz, stdio: 'inherit' });

// Supabase do lado do servidor (personalização): erro → personalização padrão.
const supaServidor = http
  .createServer((_req, res) => {
    res.writeHead(404, { 'content-type': 'application/json' });
    res.end(JSON.stringify({ code: '42P01', message: 'tabela ausente (teste)' }));
  })
  .listen(PORTA_SUPA, '127.0.0.1');

function subirServidor(otimizar, porta, pastaTelas = null) {
  return new Promise((resolve, reject) => {
    // --vue: os dois lados otimizados; o "otimizado" é a tela em Vue. Sem --vue as duas variantes usam o HTML antigo.
    const env = {
      ...process.env,
      PORT: String(porta),
      SUPABASE_URL,
      TELAS_OTIMIZAR: otimizar || modoVue ? '1' : '0',
      TELAS_VUE: modoVue && otimizar ? '1' : '0',
      LOG_LEVEL: 'error',
    };
    if (pastaTelas) env.TELAS_PAGES_DIR = pastaTelas;
    // TELAS_SERVIDOR_OTIMIZADO: outro servidor para a variante otimizada (ex.: o bundle de produção).
    const script = otimizar && process.env.TELAS_SERVIDOR_OTIMIZADO ? process.env.TELAS_SERVIDOR_OTIMIZADO : join(aqui, 'servidor.mjs');
    const filho = fork(script, [], {
      env,
      stdio: ['ignore', 'ignore', 'inherit', 'ipc'],
    });
    filho.on('message', (m) => m?.pronto && resolve({ filho, backUrl: m.backUrl }));
    filho.on('exit', (code) => reject(new Error(`servidor saiu (${code})`)));
  });
}

const CDN = {
  'https://cdn.tailwindcss.com/': {
    arquivo: join(dirname(require.resolve('tailwindcss-cdn/package.json')), '3.4.10/tailwindcss.js'),
    tipo: 'text/javascript',
  },
  'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.95.0/+esm': {
    arquivo: join(raiz, 'public/vendor/supabase-js-2.95.0.mjs'),
    tipo: 'text/javascript',
  },
  'https://cdnjs.cloudflare.com/ajax/libs/Chart.js/3.9.1/chart.min.js': {
    arquivo: join(raiz, 'public/vendor/chart-3.9.1.min.js'),
    tipo: 'text/javascript',
  },
  // Alpine e marked eram carregados e não usados: no original vira um script vazio.
  'https://cdn.jsdelivr.net/npm/alpinejs@3.x.x/dist/cdn.min.js': { corpo: '', tipo: 'text/javascript' },
  'https://cdn.jsdelivr.net/npm/marked/marked.min.js': { corpo: '', tipo: 'text/javascript' },
};

const dormir = (ms) => new Promise((r) => setTimeout(r, ms));

/** Só as colunas da tabela (o Realtime não manda os relacionamentos embutidos). */
function colunas(row) {
  return Object.fromEntries(Object.entries(row).filter(([, v]) => v === null || typeof v !== 'object'));
}

/**
 * Interações depois que a tela carregou. Recebem { page, supa, realtime } e rodam igual nas duas
 * variantes; o estado final (texto + screenshot) é comparado.
 */
const CENARIOS = {
  // Bug relatado: clicar numa aba do admin enquanto carrega fazia voltar para o Dashboard no fim.
  adminpannel: {
    mudaComportamento: true,
    async aoAbrir({ page, supa }) {
      supa.opcoes.latenciaMs = 600;
      await page.waitForURL(/\/adminpannel/, { waitUntil: 'domcontentloaded' });
      // Usuário clica em "Clientes" enquanto os dados ainda estão chegando.
      await dormir(300);
      await page.click('#clientes-tab');
    },
    async verificar({ page }) {
      const ativa = await page.evaluate(() => document.querySelector('.nav-tab.active')?.id);
      return { ok: ativa === 'clientes-tab', detalhe: `aba ativa no fim: ${ativa}` };
    },
  },
  // Login com e-mail e senha (o servidor de teste não tem /auth/login: a tela mostra o erro).
  async login({ page, etapa }) {
    etapa('entrar');
    await page.fill('#email', 'teste@exemplo.com');
    await page.fill('#password', 'senha-errada');
    await page.click('#loginBtn');
    // A mensagem de erro some sozinha em 5 s: espera sumir (o texto final não depende do tempo).
    await page.waitForTimeout(6000);
    etapa('esqueci minha senha');
    await page.click('#forgotPasswordBtn');
    await page.fill('#forgotPasswordEmail', 'teste@exemplo.com');
    await page.click('#submitForgotPasswordBtn');
    await page.waitForTimeout(1500);
  },
  // Criar template: variável sem campo do contato não pode ser enviada; o "?" explica cada parte.
  'criar-template': {
    mudaComportamento: true,
    async aoAbrir({ supa }) {
      supa.fixtures['SAAS_Conexões'].push({ id: 2, contaId: CONTA_ID, NomeConexao: 'API Oficial Teste', Telefone: '5511911111111', apiOficial: true, waba_id: 'waba-1' });
    },
    async depois({ page }) {
      await page.waitForSelector('#formPanel:not([style*="none"])', { timeout: 20_000 });
      await page.fill('#templateName', 'teste_campo');
      await page.fill('#bodyText', 'Oi {' + '{1}}, tudo bem?');
      await page.fill('#var-body-1', 'Maria');
      await page.click('#btnSubmit');
    },
    async verificar({ page }) {
      const erro = await page.textContent('#formError');
      const campoInvalido = await page.evaluate(() => document.getElementById('campo-body-1')?.classList.contains('invalid'));
      await page.hover('.form-section-title .help-tip');
      const tip = await page.evaluate(() => document.getElementById('helpTipBubble')?.classList.contains('show'));
      await page.mouse.move(0, 0);
      const ok = /campo do contato/.test(erro || '') && campoInvalido === true && tip === true;
      return { ok, detalhe: `erro="${erro}" campoInvalido=${campoInvalido} tooltip=${tip}` };
    },
  },
  async chat({ page, supa, realtime, etapa }) {
    const fx = supa.fixtures;
    etapa('abrir conversa');
    await page.click('#conversationsScroll .conversation-item[data-conversation-id="104"]');
    await page.waitForSelector('#chatMessages .message', { timeout: 20_000 });
    await esperarQuieto(supa, Date.now());
    etapa('rajada Realtime');
    // 6 mensagens em ~1,2 s, em conversas da 1ª página e de fora dela (125), como num atendimento movimentado.
    const sequencia = [125, 103, 103, 110, 125, 104];
    for (const [k, id] of sequencia.entries()) {
      const conv = fx.SAAS_Conversas_Agentes.find((c) => c.id === id);
      const antes = colunas(conv);
      conv.ultimaMensagem = new Date(AGORA.getTime() + (k + 1) * 1000).toISOString();
      conv.lida = false;
      const msg = {
        id: 20_000 + k,
        conversaId: id,
        contaId: CONTA_ID,
        mensagem: `Mensagem nova ${k + 1}`,
        fromMe: false,
        tipoMensagem: 'conversation',
        created_at: conv.ultimaMensagem,
        apagada: false,
        enviada: true,
      };
      fx.SAAS_Mensagens.unshift(msg);
      realtime.postgres('SAAS_Mensagens', 'INSERT', msg);
      realtime.postgres('SAAS_Conversas_Agentes', 'UPDATE', colunas(conv), antes);
      await dormir(200);
    }
    await esperarQuieto(supa, Date.now());
    etapa('trocar de aba (Aguardando → Aberto)');
    await page.click('.conversations-status-filters .status-filter-btn[data-status="aguardando"]');
    await esperarQuieto(supa, Date.now());
    await page.click('.conversations-status-filters .status-filter-btn[data-status="aberto"]');
    await esperarQuieto(supa, Date.now());
    etapa('buscar conversa');
    await page.fill('#searchInput', 'Contato 1');
    await esperarQuieto(supa, Date.now());
  },
};

async function esperarQuieto(supa, inicio, { quietoMs = 1500, maxMs = 20_000 } = {}) {
  let ultimo = supa.chamadas.length;
  let quieto = Date.now();
  while (Date.now() - quieto < quietoMs && Date.now() - inicio < maxMs) {
    await dormir(250);
    if (supa.chamadas.length !== ultimo) {
      ultimo = supa.chamadas.length;
      quieto = Date.now();
    }
  }
}

/** Chave estável de um elemento clicável (igual nas duas variantes da tela) e se ele navega para fora. */
function scriptClicaveis() {
  const visivel = (el) => {
    const r = el.getBoundingClientRect();
    if (r.width < 2 || r.height < 2) return false;
    const st = getComputedStyle(el);
    return st.visibility !== 'hidden' && st.display !== 'none' && Number(st.opacity) > 0.05;
  };
  const sai = (el) => {
    const oc = el.getAttribute('onclick') || '';
    const href = el.tagName === 'A' ? el.getAttribute('href') || '' : '';
    if (/navigateToPage|location\.(href|replace|assign)|window\.open|logout|sair/i.test(oc)) return true;
    if (href && !href.startsWith('#') && !href.startsWith('javascript:')) return true;
    if (el.closest('.sidebar, .mobile-menu-toggle, .sidebar-overlay')) return true;
    if (el.matches('[type=file], [download]')) return true;
    return /^(sair|logout)$/i.test((el.innerText || '').trim());
  };
  const chave = (el) =>
    [
      el.tagName.toLowerCase(),
      el.id ? `#${el.id}` : '',
      // text-[#25D366] (HTML) = text-hub-cor (Vue): mesma cor, nome de classe diferente.
      [...el.classList].filter((c) => !/^(active|show|open|selected|is-|hover|focus)/.test(c)).map((c) => c.replace(/-\[#[0-9a-f]{6}\]$/i, '-hub-cor')).sort().join('.'),
      (el.innerText || el.value || el.getAttribute('aria-label') || el.title || '').trim().replace(/\s+/g, ' ').slice(0, 40),
      el.getAttribute('data-tab') || el.getAttribute('data-status') || el.getAttribute('data-days') || '',
    ].join('|');
  const lista = [
    ...document.querySelectorAll(
      'button, a, [onclick], [role=button], [role=tab], input[type=checkbox], input[type=radio], .tab, .nav-tab, [data-tab]',
    ),
  ];
  const contagem = new Map();
  const out = [];
  for (const el of lista) {
    if (el.disabled || !visivel(el) || sai(el)) continue;
    const k = chave(el);
    const n = contagem.get(k) || 0;
    contagem.set(k, n + 1);
    out.push(`${k}#${n}`);
  }
  return out;
}

/** Marca (data-explorar) o elemento da chave, se ainda estiver na tela. */
function scriptMarcar(alvo) {
  document.querySelectorAll('[data-explorar]').forEach((e) => e.removeAttribute('data-explorar'));
  const visivel = (el) => {
    const r = el.getBoundingClientRect();
    return r.width >= 2 && r.height >= 2;
  };
  const chave = (el) =>
    [
      el.tagName.toLowerCase(),
      el.id ? `#${el.id}` : '',
      // text-[#25D366] (HTML) = text-hub-cor (Vue): mesma cor, nome de classe diferente.
      [...el.classList].filter((c) => !/^(active|show|open|selected|is-|hover|focus)/.test(c)).map((c) => c.replace(/-\[#[0-9a-f]{6}\]$/i, '-hub-cor')).sort().join('.'),
      (el.innerText || el.value || el.getAttribute('aria-label') || el.title || '').trim().replace(/\s+/g, ' ').slice(0, 40),
      el.getAttribute('data-tab') || el.getAttribute('data-status') || el.getAttribute('data-days') || '',
    ].join('|');
  const contagem = new Map();
  for (const el of document.querySelectorAll(
    'button, a, [onclick], [role=button], [role=tab], input[type=checkbox], input[type=radio], .tab, .nav-tab, [data-tab]',
  )) {
    if (el.disabled || !visivel(el)) continue;
    const k = chave(el);
    const n = contagem.get(k) || 0;
    contagem.set(k, n + 1);
    if (`${k}#${n}` === alvo) {
      el.setAttribute('data-explorar', '1');
      return true;
    }
  }
  return false;
}

/** Itens do menu lateral: navega por cada um a partir da tela aberta do zero. */
async function testarMenu({ page, supa, url }) {
  const itens = await page
    .evaluate(() =>
      [...document.querySelectorAll('.sidebar .menu-item')]
        .filter((el) => !el.classList.contains('theme-toggle-item'))
        .map((el, i) => ({ i, texto: (el.querySelector('.menu-text')?.textContent || '').trim(), visivel: getComputedStyle(el).display !== 'none' })),
    )
    .catch(() => []);
  const passos = [];
  for (const item of itens) {
    const t = Date.now();
    await page.goto(url, { waitUntil: 'load', timeout: 60_000 }).catch(() => {});
    await esperarQuieto(supa, t, { quietoMs: 800 });
    if (modoMobile) {
      await page.locator('#mobileMenuToggle').click({ timeout: 2000 }).catch(() => {});
      await page.waitForTimeout(500);
    }
    const alvo = page.locator('.sidebar .menu-item:not(.theme-toggle-item)').nth(item.i);
    const antes = page.url();
    const r = await (modoMobile ? alvo.tap({ timeout: 2500 }) : alvo.click({ timeout: 2500 })).then(() => 'ok', (e) => `falhou: ${e.message.split('\n')[0].slice(0, 80)}`);
    await page.waitForURL((u) => u.href !== antes, { timeout: 4000 }).catch(() => {});
    await page.waitForTimeout(300);
    passos.push({ chave: item.texto, resultado: r.startsWith('ok') ? 'ok' : 'falhou', url: page.url().replace(/^https?:\/\/[^/]+/, '').replace(/#$/, ''), chamadas: [], erros: [], texto: '' });
  }
  return passos;
}

async function explorar({ page, supa, erros, consoleErros, url }) {
  const passos = [];
  const chaves = (await page.evaluate(scriptClicaveis).catch(() => [])).slice(0, LIMITE_CLIQUES);
  const recarregar = async () => {
    const t = Date.now();
    await page.goto(url, { waitUntil: 'load', timeout: 60_000 }).catch(() => {});
    await esperarQuieto(supa, t, { quietoMs: 1000 });
  };
  for (const chave of chaves) {
    const antes = { chamadas: supa.chamadas.length, erros: erros.length + consoleErros.length };
    let resultado = 'ok';
    if (!page.url().startsWith(url.split('?')[0])) await recarregar();
    let achou = await page.evaluate(scriptMarcar, chave).catch(() => false);
    if (achou) {
      const alvo = page.locator('[data-explorar="1"]').first();
      const pronto = await alvo.click({ trial: true, timeout: 1500 }).then(() => true, () => false);
      if (!pronto) {
        // Algo (modal aberto por um clique anterior) cobre o elemento: tela do zero.
        await recarregar();
        antes.chamadas = supa.chamadas.length;
        achou = await page.evaluate(scriptMarcar, chave).catch(() => false);
      }
    }
    if (!achou) resultado = 'sumiu';
    else {
      resultado = await page
        .locator('[data-explorar="1"]')
        .first()
        .click({ timeout: 2500 })
        .then(() => 'ok', () => 'falhou');
      await page.waitForTimeout(250);
      await esperarQuieto(supa, Date.now(), { quietoMs: 800, maxMs: 10_000 });
    }
    // Sem os toasts: aparecem e somem por tempo, e qual está na tela no momento varia até entre duas
    // aberturas do mesmo HTML.
    const texto = await page
      .evaluate(() => {
        const toasts = [...document.querySelectorAll('[id*="toast" i], [class*="toast" i]')].filter((el) => !el.closest('.sidebar'));
        const antes = toasts.map((el) => el.style.display);
        toasts.forEach((el) => { el.style.display = 'none'; });
        const t = document.body?.innerText ?? '';
        toasts.forEach((el, i) => { el.style.display = antes[i]; });
        return t;
      })
      .catch(() => '');
    passos.push({
      chave,
      resultado,
      url: page.url().replace(/^https?:\/\/[^/]+/, ''),
      chamadas: supa.chamadas.slice(antes.chamadas).map(chamadaStr),
      erros: [...erros, ...consoleErros].slice(antes.erros),
      texto,
    });
    await page.keyboard.press('Escape').catch(() => {});
  }
  return passos;
}

function primeiraLinhaDiferente(x, y) {
  const la = x.split('\n');
  const lb = y.split('\n');
  for (let i = 0; i < Math.max(la.length, lb.length); i++) {
    if (la[i] !== lb[i]) return `linha ${i}: "${(la[i] ?? '').slice(0, 80)}" → "${(lb[i] ?? '').slice(0, 80)}"`;
  }
  return '';
}

function compararPassos(a, b, normalizarTexto = (t) => t) {
  const difs = [];
  const n = Math.max(a?.length ?? 0, b?.length ?? 0);
  for (let i = 0; i < n; i++) {
    const x = a?.[i];
    const y = b?.[i];
    if (!x || !y || x.chave !== y.chave) {
      difs.push({ passo: i, tipo: 'lista de clicáveis diferente', original: x?.chave, novo: y?.chave });
      break;
    }
    const d = [];
    if (x.resultado !== y.resultado) d.push(`clique: ${x.resultado} → ${y.resultado}`);
    if (x.url !== y.url) d.push(`url: ${x.url} → ${y.url}`);
    const ch = diferenca(x.chamadas, y.chamadas);
    if (ch.soA.length || ch.soB.length) d.push(`chamadas: -[${ch.soA.join(' ; ')}] +[${ch.soB.join(' ; ')}]`);
    const er = diferenca(x.erros, y.erros);
    if (er.soB.length) d.push(`erros novos: ${er.soB.join(' ; ')}`);
    if (normalizarTexto(x.texto) !== normalizarTexto(y.texto)) d.push(`texto diferente (${primeiraLinhaDiferente(normalizarTexto(x.texto), normalizarTexto(y.texto))})`);
    if (d.length) difs.push({ passo: i, chave: x.chave, diferencas: d });
  }
  return difs;
}

async function abrir(browser, backUrl, slug) {
  const context = await browser.newContext({
    viewport: modoMobile ? { width: 390, height: 844 } : { width: 1440, height: 900 },
    ...(modoMobile ? { isMobile: true, hasTouch: true, deviceScaleFactor: 1 } : {}),
    locale: 'pt-BR',
    timezoneId: 'America/Sao_Paulo',
    reducedMotion: 'reduce',
    serviceWorkers: 'block',
  });
  const supa = criarSupabaseFalso({ now: AGORA.getTime() });
  const realtime = criarRealtimeFalso();
  const erros = [];
  const consoleErros = [];
  const servidor = { requisicoes: 0, bytes: 0, assets: 0 };

  await context.addInitScript(
    ({ key, session, comSessao, debug }) => {
      try {
        if (comSessao) localStorage.setItem(key, JSON.stringify(session));
      } catch {}
      if (window.location.pathname.endsWith('/adminpannel') && debug) {
        const add = DOMTokenList.prototype.add;
        DOMTokenList.prototype.add = function (...c) {
          try {
            if (c.includes('active') && this === document.getElementById('dashboard-tab')?.classList) {
              console.log('DEBUG dashboard-tab active <- ' + new Error().stack.split('\n').slice(2, 6).join(' | '));
            }
          } catch {}
          return add.apply(this, c);
        };
      }
      let s = 42;
      Math.random = () => {
        s = (s * 1664525 + 1013904223) % 4294967296;
        return s / 4294967296;
      };
    },
    { key: STORAGE_KEY, session: fakeSession(AGORA.getTime()), comSessao: !SEM_SESSAO.has(slug), debug: !!process.env.DEBUG_TELAS },
  );

  await context.route(`${SUPABASE_URL}/**`, supa.handler);
  await context.routeWebSocket(/\/realtime\/v1\/websocket/, realtime.handler);
  await context.route(/^https?:\/\//, async (route) => {
    const url = route.request().url();
    if (url.startsWith(backUrl.replace(/\/webhook$/, '')) || url.startsWith(SUPABASE_URL)) return route.fallback();
    const cdn = CDN[url];
    if (cdn) {
      return route.fulfill({
        status: 200,
        contentType: cdn.tipo,
        headers: { 'access-control-allow-origin': '*' },
        body: cdn.arquivo ? readFileSync(cdn.arquivo) : cdn.corpo,
      });
    }
    if (/fonts\.googleapis\.com|font-awesome/.test(url)) {
      return route.fulfill({ status: 200, contentType: 'text/css', body: '' });
    }
    if (/connect\.facebook\.net/.test(url)) {
      return route.fulfill({ status: 200, contentType: 'text/javascript', body: '' });
    }
    return route.abort();
  });

  const page = await context.newPage();
  await page.clock.setFixedTime(AGORA);
  page.on('pageerror', (e) => erros.push(String(e.message).split('\n')[0]));
  page.on('console', (m) => {
    if (process.env.DEBUG_TELAS) console.log(`  [console:${m.type()}] ${m.text().slice(0, 300)}`);
    if (m.type() === 'error') consoleErros.push(m.text().split('\n')[0].slice(0, 200));
  });
  const pendentes = new Map();
  if (process.env.DEBUG_TELAS) {
    page.on('request', (r) => pendentes.set(r, Date.now()));
    page.on('requestfinished', (r) => pendentes.delete(r));
    page.on('requestfailed', (r) => pendentes.delete(r));
    setTimeout(() => {
      for (const [r, t] of pendentes) console.log(`  [pendente] ${r.method()} ${r.url().slice(0, 160)} desde ${Date.now() - t} ms`);
    }, 15000).unref();
  }
  page.on('requestfailed', (r) => process.env.DEBUG_TELAS && console.log(`  [falhou] ${r.url().slice(0, 150)} ${r.failure()?.errorText}`));
  page.on('response', async (resp) => {
    if (!resp.url().startsWith(backUrl)) return;
    servidor.requisicoes += 1;
    if (resp.url().includes('/assets/') || resp.url().includes('/vendor/')) servidor.assets += 1;
    const len = Number(resp.headers()['content-length'] || 0);
    servidor.bytes += len;
  });

  const def = process.env.SEM_CENARIOS ? null : CENARIOS[slug];
  const cen = typeof def === 'function' ? { depois: def } : def ? { depois: def.depois, ...def } : null;
  const inicio = Date.now();
  const nav = page.goto(urlTela(backUrl, slug), { waitUntil: 'load', timeout: 60_000 }).catch((e) => erros.push(`goto: ${e.message}`));
  if (cen?.aoAbrir) await cen.aoAbrir({ page, supa, realtime }).catch((e) => erros.push(`cenário: ${e.message}`));
  await nav;
  const tLoad = Date.now() - inicio;
  if (process.env.DEBUG_TELAS) console.log(`  [tempo] load ${tLoad} ms`);

  // Espera o Supabase ficar quieto (1,5 s sem chamadas novas, no máximo 20 s).
  await esperarQuieto(supa, inicio);
  if (modoMobile) {
    const botao = page.locator('#mobileMenuToggle');
    if (await botao.isVisible().catch(() => false)) {
      await botao.click().catch((e) => erros.push(`menu mobile: ${e.message.split('\n')[0]}`));
      await page.waitForTimeout(800);
    }
  }
  let cenario = null;
  if (cen?.depois) {
    const antes = supa.chamadas.length;
    const t0 = Date.now();
    const etapas = [];
    const etapa = (nome) => etapas.push({ nome, desde: supa.chamadas.length - antes, t: Date.now() });
    await cen.depois({ page, supa, realtime, etapa });
    await esperarQuieto(supa, Date.now());
    cenario = { chamadas: supa.chamadas.slice(antes), ms: Date.now() - t0, etapas };
  }
  const verificacao = cen?.verificar ? await cen.verificar({ page }).catch((e) => ({ ok: false, detalhe: e.message })) : null;
  const passos = modoExplorar
    ? await explorar({ page, supa, erros, consoleErros, url: urlTela(backUrl, slug) })
    : modoMenu
      ? await testarMenu({ page, supa, url: urlTela(backUrl, slug) })
      : null;
  if (process.env.DEBUG_TELAS) console.log(`  [tempo] quieto ${Date.now() - inicio} ms (${supa.chamadas.length} chamadas)`);
  await page.waitForTimeout(300);

  const texto = await page.evaluate(() => document.body?.innerText ?? '').catch(() => '');
  // Tela do build em Vue: marca no <head> (web/build.mjs) ou app Vue montado.
  const emVue = await page.evaluate(() => !!document.querySelector('meta[name="hub-tela"][content="vue"], [data-v-app]')).catch(() => false);
  const png = await page.screenshot({ animations: 'disabled', caret: 'hide' }).catch(() => null);
  const urlFinal = page.url().replace(backUrl, '');
  const timing = await page
    .evaluate(() => {
      const n = performance.getEntriesByType('navigation')[0];
      return n ? { domContentLoaded: Math.round(n.domContentLoadedEventEnd), load: Math.round(n.loadEventEnd) } : null;
    })
    .catch(() => null);
  await context.close();
  return {
    erros,
    consoleErros,
    chamadas: supa.chamadas,
    texto,
    png,
    urlFinal,
    servidor,
    tLoad,
    timing,
    cenario,
    verificacao,
    mudaComportamento: cen?.mudaComportamento === true,
    emVue,
    passos,
  };
}

function multiset(lista) {
  const m = new Map();
  for (const x of lista) m.set(x, (m.get(x) || 0) + 1);
  return m;
}

function diferenca(a, b) {
  const ma = multiset(a);
  const mb = multiset(b);
  const soA = [];
  const soB = [];
  for (const [k, n] of ma) for (let i = 0; i < n - (mb.get(k) || 0); i++) soA.push(k);
  for (const [k, n] of mb) for (let i = 0; i < n - (ma.get(k) || 0); i++) soB.push(k);
  return { soA, soB };
}

function compararPng(a, b, nome) {
  if (!a || !b) return { razao: 1 };
  const ia = PNG.sync.read(a);
  const ib = PNG.sync.read(b);
  if (ia.width !== ib.width || ia.height !== ib.height) return { razao: 1 };
  const diff = new PNG({ width: ia.width, height: ia.height });
  const n = pixelmatch(ia.data, ib.data, diff.data, ia.width, ia.height, { threshold: 0.1 });
  if (n > 0 || process.env.SALVAR_PNG) {
    writeFileSync(join(saida, `${nome}.original.png`), a);
    writeFileSync(join(saida, `${nome}.otimizado.png`), b);
    writeFileSync(join(saida, `${nome}.diff.png`), PNG.sync.write(diff));
  }
  return { razao: n / (ia.width * ia.height), pixels: n };
}

// As duas variantes rodam em portas diferentes: a porta não conta (ex.: redirect_to=http://127.0.0.1:<porta>/...).
// A ordem dos ids em filtros in.(...) não muda o resultado (o banco devolve o mesmo conjunto) e varia
// com o tempo dos eventos do Realtime: compara em ordem.
const chamadaStr = (c) =>
  `${c.method} ${c.path}${c.query ? `?${c.query}` : ''}`
    .replace(/127\.0\.0\.1(:|%3A)\d+/g, '127.0.0.1$1PORTA')
    .replace(/=in\.\(([^)]*)\)/g, (_, ids) => `=in.(${ids.split(',').sort().join(',')})`);

/**
 * --medir: tempo de abertura de cada tela, 1ª visita (sem cache) e retorno (com cache), com
 * rede simulada (60 ms até o servidor/Supabase/CDN, 20 Mbps) e CPU 4x mais lenta.
 * "dados" = quando chegou a última resposta do Supabase (tela montada com os dados).
 */
const LATENCIA_MS = 60;
async function medir(browser, backUrl, slug) {
  const context = await browser.newContext({ viewport: { width: 1440, height: 900 }, locale: 'pt-BR', serviceWorkers: 'block' });
  const supa = criarSupabaseFalso({ now: AGORA.getTime() });
  supa.opcoes.latenciaMs = LATENCIA_MS;
  const realtime = criarRealtimeFalso();
  await context.addInitScript(
    ({ key, session, comSessao }) => {
      try {
        if (comSessao) localStorage.setItem(key, JSON.stringify(session));
      } catch {}
    },
    { key: STORAGE_KEY, session: fakeSession(AGORA.getTime()), comSessao: !SEM_SESSAO.has(slug) },
  );
  let ultimaResposta = 0;
  let primeiraChamada = 0;
  await context.route(`${SUPABASE_URL}/**`, async (route) => {
    if (!primeiraChamada) primeiraChamada = Date.now();
    if (!route.request().url().includes('/rest/v1/')) await dormir(LATENCIA_MS);
    await supa.handler(route);
    ultimaResposta = Date.now();
  });
  await context.routeWebSocket(/\/realtime\/v1\/websocket/, realtime.handler);
  await context.route(/^https?:\/\//, async (route) => {
    const url = route.request().url();
    if (url.startsWith(backUrl.replace(/\/webhook$/, '')) || url.startsWith(SUPABASE_URL)) return route.fallback();
    await dormir(LATENCIA_MS);
    const cdn = CDN[url];
    if (cdn) {
      return route.fulfill({
        status: 200,
        contentType: cdn.tipo,
        headers: { 'access-control-allow-origin': '*', 'cache-control': 'public, max-age=31536000' },
        body: cdn.arquivo ? readFileSync(cdn.arquivo) : cdn.corpo,
      });
    }
    if (/fonts\.googleapis\.com|font-awesome/.test(url)) return route.fulfill({ status: 200, contentType: 'text/css', body: '' });
    if (/connect\.facebook\.net/.test(url)) return route.fulfill({ status: 200, contentType: 'text/javascript', body: '' });
    return route.abort();
  });
  if (process.env.DEBUG_MEDIR) {
    await context.addInitScript(() => {
      window.__marcas = [];
      const m = (n) => window.__marcas.push(`${n} ${Math.round(performance.now())}`);
      window.addEventListener('supabase-ready', () => m('supabase-ready'));
      document.addEventListener('DOMContentLoaded', () => m('DCL'));
      const f = window.fetch;
      let primeira = true;
      window.fetch = function (...a) {
        if (primeira && /\/(rest|auth)\/v1\//.test(String(a[0]?.url || a[0]))) { primeira = false; m('1º fetch'); }
        return f.apply(this, a);
      };
    });
  }
  const page = await context.newPage();
  const cdp = await context.newCDPSession(page);
  await cdp.send('Network.enable');
  await cdp.send('Network.emulateNetworkConditions', {
    offline: false,
    latency: LATENCIA_MS,
    downloadThroughput: (20 * 1024 * 1024) / 8,
    uploadThroughput: (5 * 1024 * 1024) / 8,
  });
  await cdp.send('Emulation.setCPUThrottlingRate', { rate: 4 });

  const visitar = async () => {
    const inicio = Date.now();
    ultimaResposta = inicio;
    primeiraChamada = 0;
    await page.goto(urlTela(backUrl, slug), { waitUntil: 'load', timeout: 90_000 });
    const nav = await page.evaluate(() => {
      const n = performance.getEntriesByType('navigation')[0];
      return { dcl: Math.round(n.domContentLoadedEventEnd), load: Math.round(n.loadEventEnd) };
    });
    await esperarQuieto(supa, inicio, { maxMs: 40_000 });
    if (process.env.DEBUG_MEDIR) {
      console.log(`    [${slug}] 1ª chamada ao banco em ${primeiraChamada ? primeiraChamada - inicio : '-'} ms`);
      const linhas = await page.evaluate(() => {
        const nav = performance.getEntriesByType('navigation')[0];
        const r = performance
          .getEntriesByType('resource')
          .filter((e) => /\.(m?js|css)(\?|$)|\/rest\/v1\/|\/auth\/v1\//.test(e.name))
          .slice(0, 14)
          .map((e) => `${e.name.replace(/^https?:\/\/[^/]+/, '').slice(0, 60).padEnd(60)} ini ${Math.round(e.startTime)} fim ${Math.round(e.responseEnd)} ${e.transferSize === 0 ? '(cache)' : ''}`);
        return [`marcas: ${(window.__marcas || []).join(' | ')}`, `domInteractive ${Math.round(nav.domInteractive)} DCL ${Math.round(nav.domContentLoadedEventStart)}-${Math.round(nav.domContentLoadedEventEnd)}`, ...r];
      });
      for (const l of linhas) console.log(`      ${l}`);
    }
    return { ...nav, dados: Math.max(nav.load, ultimaResposta - inicio) };
  };
  const vazio = { dcl: NaN, load: NaN, dados: NaN };
  // Tela que redireciona sozinha (ex.: crm-etapas sem quadro → crm) não tem medição.
  const primeira = await visitar().catch(() => vazio);
  // MEDIR_N=5: a volta à tela é medida N vezes e vale a mediana (a medição varia bastante entre visitas).
  const voltas = [];
  for (let i = 0; i < Number(process.env.MEDIR_N || 1); i++) voltas.push(await visitar().catch(() => vazio));
  const mediana = (k) => {
    const v = voltas.map((x) => x[k]).filter(Number.isFinite).sort((a, b) => a - b);
    return v.length ? v[Math.floor(v.length / 2)] : NaN;
  };
  const retorno = { dcl: mediana('dcl'), load: mediana('load'), dados: mediana('dados') };
  await context.close();
  return { primeira, retorno };
}

/**
 * --cascata: quantas idas ao banco em sequência cada tela faz para abrir. Toda chamada ao
 * Supabase (auth, tabelas, rpc) leva 100 ms; a "ida" de uma chamada é em que múltiplo de 100 ms
 * ela saiu, contado da primeira. Mede a tela aberta direto (aba nova) e vindo do dashboard
 * (troca de tela na mesma aba).
 */
const CASCATA_MS = 100;
async function cascata(browser, backUrl, slug) {
  const context = await browser.newContext({ viewport: { width: 1440, height: 900 }, locale: 'pt-BR', serviceWorkers: 'block' });
  const supa = criarSupabaseFalso({ now: AGORA.getTime() });
  const realtime = criarRealtimeFalso();
  await context.addInitScript(
    ({ key, session }) => {
      try {
        if (!localStorage.getItem(key)) localStorage.setItem(key, JSON.stringify(session));
      } catch {}
    },
    { key: STORAGE_KEY, session: fakeSession(AGORA.getTime()) },
  );
  let saidas = [];
  await context.route(`${SUPABASE_URL}/**`, async (route) => {
    const req = route.request();
    if (req.method() !== 'OPTIONS') {
      const u = new URL(req.url());
      saidas.push({ t: Date.now(), nome: `${req.method() === 'GET' ? '' : `${req.method()} `}${decodeURIComponent(u.pathname.replace(/^\/(rest|auth)\/v1\//, ''))}` });
    }
    await dormir(CASCATA_MS);
    await supa.handler(route);
  });
  await context.routeWebSocket(/\/realtime\/v1\/websocket/, realtime.handler);
  await context.route(/^https?:\/\//, async (route) => {
    const url = route.request().url();
    if (url.startsWith(backUrl.replace(/\/webhook$/, '')) || url.startsWith(SUPABASE_URL)) return route.fallback();
    const cdn = CDN[url];
    if (cdn) return route.fulfill({ status: 200, contentType: cdn.tipo, headers: { 'access-control-allow-origin': '*' }, body: cdn.arquivo ? readFileSync(cdn.arquivo) : cdn.corpo });
    if (/fonts\.googleapis\.com|font-awesome/.test(url)) return route.fulfill({ status: 200, contentType: 'text/css', body: '' });
    if (/connect\.facebook\.net/.test(url)) return route.fulfill({ status: 200, contentType: 'text/javascript', body: '' });
    return route.abort();
  });
  const page = await context.newPage();
  const visitar = async (s) => {
    saidas = [];
    const inicio = Date.now();
    await page.goto(urlTela(backUrl, s), { waitUntil: 'load', timeout: 60_000 }).catch(() => {});
    await esperarQuieto(supa, inicio);
    const t0 = saidas[0]?.t ?? inicio;
    const idas = [];
    for (const c of saidas) {
      const n = Math.floor((c.t - t0) / CASCATA_MS);
      (idas[n] ??= []).push(c.nome);
    }
    return { chamadas: saidas.length, idas: idas.map((l) => l ?? []) };
  };
  const direto = await visitar(slug);
  await visitar('dashboard');
  const vindo = await visitar(slug);
  await context.close();
  return { direto, vindo };
}

const [orig, otim] = await Promise.all([
  subirServidor(false, PORTA_SUPA + 1, pastaBase),
  subirServidor(true, PORTA_SUPA + 2),
]);
const browser = await chromium.launch();
const relatorio = [];
let falhas = 0;

if (args.includes('--medir')) {
  const linhas = [];
  const fmt = (v) => `${String(v).padStart(5)} ms`;
  console.log('tela                         visita     | original: DOM pronto / load / dados   | otimizado: DOM pronto / load / dados');
  for (const slug of telas) {
    const a = await medir(browser, orig.backUrl, slug);
    const b = await medir(browser, otim.backUrl, slug);
    for (const v of ['primeira', 'retorno']) {
      console.log(
        `${slug.padEnd(28)} ${v.padEnd(10)} | ${fmt(a[v].dcl)} ${fmt(a[v].load)} ${fmt(a[v].dados)} | ${fmt(b[v].dcl)} ${fmt(b[v].load)} ${fmt(b[v].dados)}`,
      );
    }
    linhas.push({ slug, original: a, otimizado: b });
  }
  writeFileSync(join(saida, 'medicao.json'), JSON.stringify(linhas, null, 2));
  await browser.close();
  orig.filho.kill();
  otim.filho.kill();
  supaServidor.close();
  process.exit(0);
}

if (args.includes('--cascata')) {
  const linhas = [];
  const resumo = (r) => `${String(r.idas.length).padStart(2)} idas, ${String(r.chamadas).padStart(3)} chamadas`;
  console.log('tela                         | original: aberta direto / vindo do dashboard | otimizado: aberta direto / vindo do dashboard');
  for (const slug of telas.filter((s) => !SEM_SESSAO.has(s))) {
    const a = await cascata(browser, orig.backUrl, slug);
    const b = await cascata(browser, otim.backUrl, slug);
    console.log(`${slug.padEnd(28)} | ${resumo(a.direto)} / ${resumo(a.vindo)} | ${resumo(b.direto)} / ${resumo(b.vindo)}`);
    if (args.includes('--detalhe')) {
      for (const [nome, r] of [['original direto', a.direto], ['otimizado direto', b.direto], ['otimizado vindo', b.vindo]]) {
        console.log(`    ${nome}:`);
        r.idas.forEach((l, i) => console.log(`      ida ${i + 1}: ${l.join(', ') || '-'}`));
      }
    }
    linhas.push({ slug, original: a, otimizado: b });
  }
  writeFileSync(join(saida, 'cascata.json'), JSON.stringify(linhas, null, 2));
  await browser.close();
  orig.filho.kill();
  otim.filho.kill();
  supaServidor.close();
  process.exit(0);
}

try {
  for (const slug of telas) {
    const a = await abrir(browser, orig.backUrl, slug);
    const b = await abrir(browser, otim.backUrl, slug);
    const erros = diferenca(a.erros, b.erros);
    const chamadas = diferenca(a.chamadas.map(chamadaStr), b.chamadas.map(chamadaStr));
    const png = compararPng(a.png, b.png, slug);
    const aceitas = modoVue ? DIFERENCAS_ACEITAS[slug] : null;
    const semAceitas = (t) => (aceitas?.linhasDeTexto ? t.split('\n').filter((l) => !aceitas.linhasDeTexto.includes(l.trim())).join('\n') : t);
    const textoIgual = semAceitas(a.texto) === semAceitas(b.texto);
    // Com --base as telas mudaram de propósito (ex.: menos consultas): chamadas só são relatadas.
    // Cenário que corrige um bug muda a tela de propósito: vale a verificação da versão nova.
    let ok = b.mudaComportamento
      ? erros.soB.length === 0 && b.verificacao?.ok === true
      : erros.soB.length === 0 &&
        textoIgual &&
        a.urlFinal === b.urlFinal &&
        (png.razao < 0.001 || (aceitas?.pixels != null && png.pixels <= aceitas.pixels)) &&
        (baseRef != null || chamadas.soB.length === 0) &&
        (b.verificacao == null || b.verificacao.ok === true);
    // --vue: a tela nova tem que ter saído mesmo em Vue (build presente e chave ligada).
    if (modoVue && !b.emVue) ok = false;
    const difsPassos = modoExplorar || modoMenu ? compararPassos(a.passos, b.passos, semAceitas) : [];
    if (difsPassos.length) ok = false;
    if (!ok) falhas += 1;
    const linha = {
      slug,
      ok,
      errosNovos: erros.soB,
      errosQueSumiram: erros.soA,
      chamadasNovas: chamadas.soB,
      chamadasQueSumiram: chamadas.soA,
      textoIgual,
      urlFinal: [a.urlFinal, b.urlFinal],
      pixelsDiferentes: png.pixels ?? null,
      razaoPixels: Number(png.razao.toFixed(5)),
      supabase: [a.chamadas.length, b.chamadas.length],
      servidor: [a.servidor, b.servidor],
      timing: [a.timing, b.timing],
      errosOriginal: a.erros,
    };
    if (!textoIgual) {
      writeFileSync(join(saida, `${slug}.texto.original.txt`), a.texto);
      writeFileSync(join(saida, `${slug}.texto.otimizado.txt`), b.texto);
    }
    relatorio.push(linha);
    console.log(
      `${ok ? 'OK  ' : 'FALHA'} ${slug.padEnd(28)} pixels=${String(png.pixels ?? '-').padStart(6)} texto=${textoIgual ? 'igual' : 'DIFERENTE'} ` +
        `supabase=${a.chamadas.length}->${b.chamadas.length} erros+=${erros.soB.length} erros-=${erros.soA.length} ` +
        `reqServidor=${a.servidor.requisicoes}->${b.servidor.requisicoes}${b.emVue ? ' [vue]' : ''}`,
    );
    if (a.cenario || b.cenario) {
      const resumo = (c) => {
        if (!c) return '-';
        const por = new Map();
        for (const ch of c.chamadas) {
          const k = `${ch.method} ${ch.path.replace('/rest/v1/', '')}`;
          por.set(k, (por.get(k) || 0) + 1);
        }
        return `${c.chamadas.length} chamadas [${[...por].sort((x, y) => y[1] - x[1]).slice(0, 6).map(([k, n]) => `${k}×${n}`).join(', ')}]`;
      };
      const porEtapa = (c) => {
        if (!c?.etapas?.length) return [{ nome: 'cenário', chamadas: c?.chamadas ?? [] }];
        return c.etapas.map((e, i) => ({
          nome: e.nome,
          chamadas: c.chamadas.slice(e.desde, c.etapas[i + 1]?.desde ?? c.chamadas.length),
        }));
      };
      const ea = porEtapa(a.cenario);
      const eb = porEtapa(b.cenario);
      for (let i = 0; i < Math.max(ea.length, eb.length); i++) {
        console.log(`      ${ea[i]?.nome ?? eb[i]?.nome} — original:  ${resumo(ea[i])}`);
        console.log(`      ${eb[i]?.nome ?? ea[i]?.nome} — otimizado: ${resumo(eb[i])}`);
      }
      linha.cenario = [a.cenario?.chamadas.length ?? null, b.cenario?.chamadas.length ?? null];
      linha.etapas = {
        original: ea.map((e) => ({ nome: e.nome, chamadas: e.chamadas.map(chamadaStr) })),
        otimizado: eb.map((e) => ({ nome: e.nome, chamadas: e.chamadas.map(chamadaStr) })),
      };
    }
    if (a.verificacao || b.verificacao) {
      console.log(`      verificação original:  ${a.verificacao?.ok ? 'ok' : 'NÃO'} (${a.verificacao?.detalhe})`);
      console.log(`      verificação otimizado: ${b.verificacao?.ok ? 'ok' : 'NÃO'} (${b.verificacao?.detalhe})`);
    }
    if (modoMenu) {
      console.log(`      menu: ${a.passos?.map((p) => `${p.chave}→${p.url.split('/').pop() || '/'}`).join(', ')}`);
      for (const d of difsPassos.slice(0, 15)) console.log(`      item ${d.passo} ${d.chave ?? ''}: ${(d.diferencas ?? [d.tipo, d.original, d.novo]).join(' | ')}`);
    }
    if (modoExplorar) {
      console.log(`      explorar: ${a.passos?.length ?? 0} cliques (${a.passos?.filter((p) => p.chamadas.length).length ?? 0} com chamadas ao banco), ${difsPassos.length} diferença(s)`);
      for (const d of difsPassos.slice(0, 15)) console.log(`      passo ${d.passo} ${d.chave ?? ''}: ${(d.diferencas ?? [d.tipo, d.original, d.novo]).join(' | ')}`);
      linha.passos = { original: a.passos?.map(({ texto, ...p }) => p), novo: b.passos?.map(({ texto, ...p }) => p), diferencas: difsPassos };
    }
    for (const e of erros.soB) console.log(`      erro novo: ${e}`);
    for (const c of chamadas.soB.slice(0, 10)) console.log(`      chamada nova: ${c}`);
    for (const c of chamadas.soA.slice(0, 10)) console.log(`      chamada que sumiu: ${c}`);
  }
} finally {
  writeFileSync(join(saida, 'relatorio.json'), JSON.stringify(relatorio, null, 2));
  await browser.close();
  orig.filho.kill();
  otim.filho.kill();
  supaServidor.close();
}

console.log(`\n${telas.length - falhas}/${telas.length} telas equivalentes. Detalhes em test/telas/.saida/relatorio.json`);
process.exit(falhas ? 1 : 0);
