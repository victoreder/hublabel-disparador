/**
 * Módulo que as telas otimizadas importam no lugar do supabase-js do CDN (ver otimizar.js).
 * Reexporta a biblioteca (mesma versão, 2.95.0) e muda duas coisas no cliente criado:
 *
 * 1. `auth.getUser()` sem argumento vai ao servidor de Auth a cada chamada, e as telas chamam
 *    de 3 a 8 vezes ao abrir (menu, admin, conta...), além de a cada ação (ex.: responder no
 *    chat). Aqui o resultado fica guardado por 60 s para o mesmo token de sessão: chamadas
 *    simultâneas viram uma só, token novo (renovação/login) busca de novo, e logout ou
 *    alteração do usuário limpa o cache. Erro nunca fica guardado.
 *
 * 2. Contexto da sessão: toda tela, antes do conteúdo, pergunta em cascata quem é o usuário
 *    (Auth e SAAS_Usuarios), a conta (SAAS_Contas, vw_Contas_Com_Plano) e o plano/menu
 *    (SAAS_Planos), e repete isso a cada troca de tela. As leituras dessas tabelas pela chave
 *    (usuário logado, id da conta, id do plano) ficam guardadas por 60 s no sessionStorage da
 *    aba, por usuário: ao navegar, a tela já começa pelo conteúdo. Leituras iguais ao mesmo
 *    tempo viram uma só. Só resposta 200 fica guardada. Contagens ao vivo (total_*, tokens)
 *    e select=* nunca ficam guardados: as telas usam para checar limite do plano.
 *    Qualquer escrita pelo cliente (tabela ou RPC que não seja get_/obter_), logout e troca de
 *    usuário limpam tudo. Consequência: mudança de plano ou bloqueio da conta feita por outro
 *    lugar (painel admin, servidor) leva até 60 s para aparecer.
 *    O painel admin não usa esse cache (mexe nas contas dos clientes).
 */
export function buildSupabaseTelasModule(supabaseJsUrl) {
  const url = JSON.stringify(supabaseJsUrl);
  return `import * as base from ${url};
export * from ${url};

const TTL_GET_USER_MS = 60000;
const TTL_CONTEXTO_MS = 60000;
const CHAVE_CONTEXTO = 'hub:contexto:v1';
/** Tabela → colunas pelas quais a leitura pode vir do cache (só filtros eq nessas colunas). */
const CONTEXTO = {
  SAAS_Usuarios: ['auth_user_id'],
  SAAS_Contas: ['id'],
  SAAS_Planos: ['id'],
  vw_Contas_Com_Plano: ['id'],
};
/** RPC só de leitura (não limpa o cache). */
const RPC_LEITURA = /^(get|obter)_/i;
/** Colunas que mudam o tempo todo (contagens do plano, créditos): leitura vai sempre ao banco. */
const SELECT_AO_VIVO = /[*]|total_|tokens/i;
const NAO_FILTRO = new Set(['select', 'order', 'limit', 'offset']);

function copiar(res) {
  try { return typeof structuredClone === 'function' ? structuredClone(res) : res; } catch (e) { return res; }
}

function cacheGetUser(auth) {
  const original = auth.getUser.bind(auth);
  let cache = null;
  auth.getUser = async function (jwt) {
    if (jwt !== undefined) return original(jwt);
    let token = null;
    try {
      const { data } = await auth.getSession();
      token = (data && data.session && data.session.access_token) || null;
    } catch (e) {}
    if (!token) return original();
    const agora = Date.now();
    if (!cache || cache.token !== token || agora - cache.em >= TTL_GET_USER_MS) {
      const promessa = original().then(
        (res) => {
          if (!res || res.error || !res.data || !res.data.user) {
            if (cache && cache.promessa === promessa) cache = null;
          }
          return res;
        },
        (err) => {
          if (cache && cache.promessa === promessa) cache = null;
          throw err;
        },
      );
      cache = { token, em: agora, promessa };
    }
    return copiar(await cache.promessa);
  };
  auth.onAuthStateChange((evento) => {
    if (evento === 'SIGNED_OUT' || evento === 'USER_UPDATED' || evento === 'SIGNED_IN') cache = null;
  });
}

/** Usuário (sub do JWT) do header Authorization; null para a chave anônima ou token ilegível. */
function donoDoToken(headers) {
  const m = /^Bearer\\s+(.+)$/i.exec(headers.get('authorization') || '');
  if (!m) return null;
  try {
    const p = m[1].split('.')[1].replace(/-/g, '+').replace(/_/g, '/');
    const claims = JSON.parse(decodeURIComponent(escape(atob(p + '==='.slice((p.length + 3) % 4)))));
    return claims && claims.role === 'authenticated' && typeof claims.sub === 'string' && claims.sub ? claims.sub : null;
  } catch (e) {
    return null;
  }
}

function criarCacheContexto(supabaseUrl) {
  const prefixoRest = String(supabaseUrl).replace(/\\/+$/, '') + '/rest/v1/';
  const urlUser = String(supabaseUrl).replace(/\\/+$/, '') + '/auth/v1/user';
  const urlAuth = String(supabaseUrl).replace(/\\/+$/, '') + '/auth/v1/';
  const ativo = !/\\/adminpannel\\/?$/.test((typeof location !== 'undefined' && location.pathname) || '');
  const emVoo = new Map();
  let geracao = 0;

  function ler() {
    try {
      const v = JSON.parse(sessionStorage.getItem(CHAVE_CONTEXTO) || 'null');
      return v && typeof v === 'object' && v.itens ? v : null;
    } catch (e) {
      return null;
    }
  }
  function gravar(v) {
    try { sessionStorage.setItem(CHAVE_CONTEXTO, JSON.stringify(v)); } catch (e) {}
  }
  function limpar() {
    geracao += 1;
    emVoo.clear();
    try { sessionStorage.removeItem(CHAVE_CONTEXTO); } catch (e) {}
  }
  function guardado(dono, chave) {
    const v = ler();
    const item = v && v.dono === dono ? v.itens[chave] : null;
    return item && Date.now() - item.em < TTL_CONTEXTO_MS ? item : null;
  }
  function guardar(dono, chave, item) {
    const v = ler();
    const itens = {};
    const agora = Date.now();
    if (v && v.dono === dono) {
      for (const k in v.itens) if (agora - v.itens[k].em < TTL_CONTEXTO_MS) itens[k] = v.itens[k];
    }
    itens[chave] = item;
    gravar({ dono, itens });
  }
  function resposta(item) {
    return new Response(item.status === 204 ? null : item.corpo, { status: item.status, statusText: item.statusText, headers: item.headers });
  }

  /** Chave do cache para esta leitura, ou null se ela não é do contexto da sessão. */
  function chaveLeitura(u, metodo, headers, dono) {
    if (metodo !== 'GET' || !dono) return null;
    if (u === urlUser) return 'user';
    if (!u.startsWith(prefixoRest)) return null;
    const url = new URL(u);
    const tabela = decodeURIComponent(url.pathname.slice(url.pathname.indexOf('/rest/v1/') + 9));
    const colunas = CONTEXTO[tabela];
    if (!colunas || /count=/.test(headers.get('prefer') || '')) return null;
    if (SELECT_AO_VIVO.test(url.searchParams.get('select') || '*')) return null;
    let filtros = 0;
    for (const [k, v] of url.searchParams) {
      if (NAO_FILTRO.has(k)) continue;
      if (!colunas.includes(k) || !/^eq\\./.test(v)) return null;
      if (tabela === 'SAAS_Usuarios' && v !== 'eq.' + dono) return null;
      filtros += 1;
    }
    if (!filtros) return null;
    const params = [...url.searchParams].sort((a, b) => (a[0] < b[0] ? -1 : a[0] > b[0] ? 1 : 0));
    return tabela + '?' + new URLSearchParams(params).toString() + '|' + (headers.get('accept') || '');
  }

  /** Escrita pelo cliente: qualquer tabela, RPC que não seja só leitura, usuário do Auth, logout. */
  function invalida(u, metodo) {
    if (metodo === 'GET' || metodo === 'HEAD' || metodo === 'OPTIONS') return false;
    if (u.startsWith(urlAuth)) return u === urlUser || u.startsWith(urlAuth + 'logout');
    if (!u.startsWith(prefixoRest)) return false;
    const caminho = decodeURIComponent(new URL(u).pathname.split('/rest/v1/')[1] || '');
    if (caminho.startsWith('rpc/')) return !RPC_LEITURA.test(caminho.slice(4));
    return true;
  }

  function envolver(fetchOriginal) {
    return async function (input, init) {
      if (typeof input !== 'string' && !(input instanceof URL)) return fetchOriginal(input, init);
      const u = String(input);
      const metodo = String((init && init.method) || 'GET').toUpperCase();
      if (invalida(u, metodo)) {
        limpar();
        return fetchOriginal(input, init);
      }
      if (!ativo) return fetchOriginal(input, init);
      const headers = new Headers((init && init.headers) || undefined);
      const dono = donoDoToken(headers);
      const chave = chaveLeitura(u, metodo, headers, dono);
      if (!chave) return fetchOriginal(input, init);
      const item = guardado(dono, chave);
      if (item) return resposta(item);
      const idVoo = dono + '|' + chave;
      let voo = emVoo.get(idVoo);
      if (!voo) {
        const ger = geracao;
        voo = fetchOriginal(input, init).then(async (res) => {
          if (res.status !== 200) return { res };
          const novo = {
            em: Date.now(),
            status: res.status,
            statusText: res.statusText,
            headers: [...res.headers],
            corpo: await res.text(),
          };
          if (ger === geracao) guardar(dono, chave, novo);
          return { item: novo };
        });
        emVoo.set(idVoo, voo);
        const sair = () => { if (emVoo.get(idVoo) === voo) emVoo.delete(idVoo); };
        voo.then(sair, sair);
        const r = await voo;
        return r.item ? resposta(r.item) : r.res;
      }
      const r = await voo;
      // Quem pegou carona numa leitura que não deu 200 faz a sua (a resposta só pode ser lida uma vez).
      return r.item ? resposta(r.item) : fetchOriginal(input, init);
    };
  }

  return { envolver, limpar };
}

export function createClient(supabaseUrl, supabaseKey, options) {
  let contexto = null;
  let opcoes = options;
  try {
    contexto = criarCacheContexto(supabaseUrl);
    const global = (options && options.global) || {};
    const fetchOriginal = global.fetch || ((...a) => fetch(...a));
    opcoes = { ...(options || {}), global: { ...global, fetch: contexto.envolver(fetchOriginal) } };
  } catch (e) {
    contexto = null;
    opcoes = options;
  }
  const client = base.createClient(supabaseUrl, supabaseKey, opcoes);
  try { cacheGetUser(client.auth); } catch (e) {}
  try {
    if (contexto) {
      client.auth.onAuthStateChange((evento) => {
        if (evento === 'SIGNED_OUT' || evento === 'USER_UPDATED') contexto.limpar();
      });
    }
  } catch (e) {}
  return client;
}
`;
}
