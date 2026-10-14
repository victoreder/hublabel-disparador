// Supabase simulado para abrir as telas no Chromium sem banco real.
// Responde auth, PostgREST (tabelas, views, rpc, contagens) e storage com dados fixos,
// e registra cada chamada para comparar a tela original com a otimizada.

export const SUPABASE_URL = 'https://teste.supabase.co';
export const SUPABASE_REF = 'teste';
export const AUTH_USER_ID = '11111111-1111-4111-8111-111111111111';
export const CONTA_ID = 1;

const PNG_1X1 = Buffer.from(
  'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII=',
  'base64',
);

function base64url(obj) {
  return Buffer.from(JSON.stringify(obj)).toString('base64url');
}

export function fakeJwt(expSeconds) {
  return [
    base64url({ alg: 'HS256', typ: 'JWT' }),
    base64url({
      sub: AUTH_USER_ID,
      role: 'authenticated',
      aud: 'authenticated',
      exp: expSeconds,
      email: 'teste@exemplo.com',
    }),
    'assinatura',
  ].join('.');
}

export const USER = {
  id: AUTH_USER_ID,
  aud: 'authenticated',
  role: 'authenticated',
  email: 'teste@exemplo.com',
  email_confirmed_at: '2026-01-01T00:00:00Z',
  app_metadata: { provider: 'email' },
  user_metadata: { nome: 'Usuário Teste' },
  created_at: '2026-01-01T00:00:00Z',
};

export function fakeSession(nowMs) {
  const exp = Math.floor(nowMs / 1000) + 3600 * 24 * 365;
  return {
    access_token: fakeJwt(exp),
    refresh_token: 'refresh-teste',
    token_type: 'bearer',
    expires_in: 3600 * 24 * 365,
    expires_at: exp,
    user: USER,
  };
}

/** Linhas fixas por tabela; o resto responde lista vazia. */
export function fixturesPadrao() {
  const base = Date.parse('2026-10-13T14:00:00.000Z');
  const iso = (minAtras) => new Date(base - minAtras * 60_000).toISOString();
  const contatos = [];
  const conversas = [];
  const mensagens = [];
  const status = (i) => (i < 30 ? 'aberto' : i < 36 ? 'aguardando' : 'fechado');
  for (let i = 0; i < 42; i++) {
    const id = 100 + i;
    const nome = `Contato ${String(i + 1).padStart(2, '0')}`;
    const telefone = `55119${String(80000000 + i)}`;
    contatos.push({ id: 500 + i, contaId: CONTA_ID, nome, telefone, tipo: 'contato', created_at: iso(10_000 + i), fotoPerfil: null, validado: true });
    conversas.push({
      id,
      contaId: CONTA_ID,
      contatoId: 500 + i,
      telefone,
      statusAtendimento: status(i),
      lida: i % 3 !== 0,
      ultimaMensagem: iso(i * 7),
      created_at: iso(5_000 + i),
      idAgente: null,
      atendente: null,
      setorId: null,
      idConexao: 1,
      pausado: false,
      contato: { nome, fotoPerfil: null, telefone, validado: true, contaId: CONTA_ID },
      'SAAS_Conexões': { idAgente: null, NomeConexao: 'Conexão Teste', Telefone: '5511900000000', apiOficial: false, SAAS_AgentesIA: null },
      SAAS_AgentesIA: null,
      setor: null,
      atendente_usuario: null,
    });
    for (let m = 0; m < 3; m++) {
      mensagens.push({
        id: 10_000 + i * 10 + m,
        conversaId: id,
        contaId: CONTA_ID,
        mensagem: `Mensagem ${m + 1} da conversa ${id}`,
        fromMe: m % 2 === 1,
        tipoMensagem: 'conversation',
        created_at: iso(i * 7 + (2 - m)),
        apagada: false,
        enviada: true,
      });
    }
  }
  mensagens.sort((x, y) => Date.parse(y.created_at) - Date.parse(x.created_at));
  const etapas = ['Novo', 'Em negociação', 'Venda'].map((nome, k) => ({
    id: 11 + k,
    quadroId: 1,
    nome,
    ordem: k + 1,
    cor: ['#64748b', '#f59e0b', '#22c55e'][k],
    tipoEtapa: k === 2 ? 'venda' : null,
    contaId: CONTA_ID,
    cards: contatos.slice(k * 3, k * 3 + 3).map((c, j) => ({
      id: 900 + k * 3 + j,
      nome: c.nome,
      contatoId: c.id,
      quadroId: 1,
      etapaQuadroId: 11 + k,
      valor: 100 * (j + 1),
      ordemCard: j,
      created_at: iso(20_000 + j),
    })),
  }));
  return {
    SAAS_Usuarios: [
      {
        id: 1,
        auth_user_id: AUTH_USER_ID,
        contaId: CONTA_ID,
        nome: 'Usuário Teste',
        Email: 'teste@exemplo.com',
        funcao: 'admin',
        super_admin: true,
        telefone: '5511999999999',
        SAAS_Contas: { status: true, plano: 1 },
      },
    ],
    SAAS_Contas: [
      {
        id: CONTA_ID,
        status: true,
        plano: 1,
        email: 'teste@exemplo.com',
        created_at: '2026-01-01T00:00:00Z',
        SAAS_Planos: { nome: 'Plano Teste', preco: 100 },
      },
    ],
    SAAS_Planos: [{ id: 1, nome: 'Plano Teste', preco: 100, menu_ocultar: [] }],
    'SAAS_Conexões': [{ id: 1, contaId: CONTA_ID, NomeConexao: 'Conexão Teste', Telefone: '5511900000000', apiOficial: false }],
    SAAS_Contatos: contatos,
    SAAS_Etiquetas: [
      { id: 1, contaId: CONTA_ID, nome: 'Cliente', cor: '#22c55e', created_at: iso(30_000) },
      { id: 2, contaId: CONTA_ID, nome: 'Lead quente', cor: '#ef4444', created_at: iso(29_000) },
      { id: 3, contaId: CONTA_ID, nome: 'Sem resposta', cor: '#6b7280', created_at: iso(28_000) },
    ],
    SAAS_Contatos_Etiquetas: contatos
      .filter((_, i) => i % 2 === 0)
      .flatMap((c, i) => [
        { contaId: CONTA_ID, contatoId: c.id, etiquetaId: 1 },
        ...(i % 3 === 0 ? [{ contaId: CONTA_ID, contatoId: c.id, etiquetaId: 2 }] : []),
      ]),
    SAAS_Conversas_Agentes: conversas,
    SAAS_Mensagens: mensagens,
    // Um quadro do CRM com etapas e cards (crm-etapas abre com ?quadroId=1).
    SAAS_Quadros: [{ id: 1, contaId: CONTA_ID, nome: 'Funil Teste', descricao: 'Quadro de teste', cor: '#3b82f6', icone: 'grafico', created_at: iso(40_000) }],
    SAAS_Etapas_Quadros: etapas.map(({ cards, ...e }) => e),
    VW_SAAS_Etapas_Quadros: etapas,
  };
}

function valorIgual(v, alvo) {
  return v !== undefined && v !== null && String(v) === alvo;
}

function ilike(v, padrao) {
  if (v === undefined || v === null) return false;
  const corpo = padrao
    .split('%')
    .map((parte) => parte.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'))
    .join('.*');
  return new RegExp(`^${corpo}$`, 'i').test(String(v));
}

/** Filtros do PostgREST mais usados pelas telas (os outros são ignorados). */
function filtrar(rows, params) {
  let out = rows;
  for (const [key, raw] of params) {
    if (['select', 'order', 'limit', 'offset', 'on_conflict', 'columns', 'or', 'and'].includes(key)) continue;
    let m;
    if ((m = /^eq\.(.*)$/.exec(raw))) out = out.filter((r) => r[key] === undefined || valorIgual(r[key], m[1]));
    else if ((m = /^neq\.(.*)$/.exec(raw))) out = out.filter((r) => !valorIgual(r[key], m[1]));
    else if ((m = /^ilike\.(.*)$/.exec(raw))) out = out.filter((r) => r[key] === undefined || ilike(r[key], m[1]));
    else if ((m = /^not\.ilike\.(.*)$/.exec(raw))) out = out.filter((r) => !ilike(r[key], m[1]));
    else if (raw === 'is.null') out = out.filter((r) => r[key] == null);
    else if (raw === 'not.is.null') out = out.filter((r) => r[key] != null);
    else if ((m = /^in\.\((.*)\)$/.exec(raw))) {
      const vals = new Set(m[1].split(',').map((x) => x.replace(/^"|"$/g, '')));
      out = out.filter((r) => r[key] === undefined || vals.has(String(r[key])));
    } else if ((m = /^(gt|gte|lt|lte)\.(.*)$/.exec(raw))) {
      const [, op, alvo] = m;
      const num = (v) => (Number.isNaN(Number(v)) ? Date.parse(v) : Number(v));
      out = out.filter((r) => {
        if (r[key] === undefined) return true;
        const a = num(r[key]);
        const b = num(alvo);
        return op === 'gt' ? a > b : op === 'gte' ? a >= b : op === 'lt' ? a < b : a <= b;
      });
    }
  }
  const ordem = params.find(([k]) => k === 'order')?.[1];
  if (ordem) {
    const chaves = ordem.split(',').map((parte) => {
      const [col, dir = 'asc'] = parte.split('.');
      return { col, desc: dir === 'desc' };
    });
    const valor = (v) => (v == null ? null : typeof v === 'number' ? v : Number.isNaN(Date.parse(v)) ? String(v) : Date.parse(v));
    out = [...out].sort((x, y) => {
      for (const { col, desc } of chaves) {
        const a = valor(x[col]);
        const b = valor(y[col]);
        if (a === b) continue;
        if (a == null) return 1;
        if (b == null) return -1;
        return (a < b ? -1 : 1) * (desc ? -1 : 1);
      }
      return 0;
    });
  }
  const offset = Number(params.find(([k]) => k === 'offset')?.[1] ?? 0);
  const limit = params.find(([k]) => k === 'limit')?.[1];
  return limit != null ? out.slice(offset, offset + Number(limit)) : out.slice(offset);
}

// ---- Funções do setup (mesma lógica do SQL em setup-hublabel/sql/criar-tabelas.sql) ----

const ts = (v) => (v == null ? -Infinity : Date.parse(v));

function ultimaMensagem(fx, conversaId) {
  return (fx.SAAS_Mensagens || [])
    .filter((m) => m.conversaId === conversaId && !m.apagada)
    .sort((a, b) => ts(b.created_at) - ts(a.created_at) || b.id - a.id)[0];
}

function rpcLatestMessages(fx, ids) {
  return [...new Set(ids)].flatMap((id) => {
    const m = ultimaMensagem(fx, id);
    return m ? [{ conversaId: id, mensagem: m.mensagem, tipoMensagem: m.tipoMensagem, created_at: m.created_at, fromMe: m.fromMe }] : [];
  });
}

function rpcChatLista(fx, p) {
  const ilike = (v, alvo) => v != null && String(v).toLowerCase() === alvo;
  const st = (c) => String(c.statusAtendimento ?? '').toLowerCase();
  const busca = String(p.p_search ?? '').trim();
  const termo = busca.toLowerCase();
  const digitos = busca.replace(/\D/g, '');
  const contem = (v, t) => t !== '' && String(v ?? '').toLowerCase().includes(t);
  const contatos = new Map((fx.SAAS_Contatos || []).map((c) => [c.id, c]));
  const vazio = (a) => !a || a.length === 0;
  const base = (fx.SAAS_Conversas_Agentes || []).filter((c) => {
    if (String(c.contaId) !== String(p.p_conta_id)) return false;
    if (!vazio(p.p_conexao_ids) && !p.p_conexao_ids.includes(c.idConexao)) return false;
    if (!vazio(p.p_setor_ids) && !p.p_setor_ids.includes(c.setorId)) return false;
    if (!vazio(p.p_contato_ids) && !p.p_contato_ids.includes(c.contatoId)) return false;
    if (busca) {
      const ct = contatos.get(c.contatoId);
      const ok =
        contem(c.telefone, termo) ||
        (digitos && contem(c.telefone, digitos)) ||
        (ct && (contem(ct.nome, termo) || contem(ct.telefone, termo) || (digitos && contem(ct.telefone, digitos))));
      if (!ok) return false;
    }
    return true;
  });
  const naAba = {
    aberto: (c) => st(c) === 'aberto',
    aguardando: (c) => st(c) === 'aguardando' && c.idAgente == null,
    fechado: (c) => st(c) === 'fechado',
    'agente-ia': (c) => c.idAgente != null && st(c) !== 'aberto',
  };
  const status = String(p.p_status ?? 'aberto').toLowerCase();
  const filtro = naAba[status] ?? ((c) => ilike(c.statusAtendimento, status));
  const limite = Math.max(1, Math.min(p.p_limit ?? 20, 200));
  const offset = Math.max(0, p.p_offset ?? 0);
  const todas = base
    .filter(filtro)
    .filter((c) => !p.p_somente_nao_lidas || c.lida === false)
    .sort((a, b) => ts(b.ultimaMensagem) - ts(a.ultimaMensagem) || b.id - a.id);
  const pagina = todas.slice(offset, offset + limite + 1);
  const etiquetas = new Map((fx.SAAS_Etiquetas || []).map((e) => [e.id, e]));
  const conversations = pagina.slice(0, limite).map((c) => {
    const m = ultimaMensagem(fx, c.id);
    const ct = contatos.get(c.contatoId);
    return {
      ...Object.fromEntries(Object.entries(c).filter(([, v]) => v === null || typeof v !== 'object')),
      atendente_usuario: c.atendente_usuario ?? null,
      setor: c.setor ?? null,
      contato: ct ? { nome: ct.nome, fotoPerfil: ct.fotoPerfil ?? null } : null,
      SAAS_AgentesIA: c.SAAS_AgentesIA ?? null,
      'SAAS_Conexões': c['SAAS_Conexões'] ?? null,
      ultimaMensagemTexto: m?.mensagem ?? null,
      ultimaMensagemTipo: m?.tipoMensagem ?? null,
      ultimaMensagemData: m?.created_at ?? null,
      ultimaMensagemFromMe: m?.fromMe ?? null,
      etiquetasPreview: (fx.SAAS_Contatos_Etiquetas || [])
        .filter((ce) => ce.contatoId === c.contatoId && etiquetas.has(ce.etiquetaId))
        .map((ce) => {
          const e = etiquetas.get(ce.etiquetaId);
          return { nome: e.nome || 'Sem nome', cor: /^#[0-9a-f]{6}$/i.test(String(e.cor || '').trim()) ? String(e.cor).trim() : '#6b7280' };
        }),
      crmPreview: [],
    };
  });
  const conta = (f) => base.filter(f).length;
  return {
    counts: { aberto: conta(naAba.aberto), aguardando: conta(naAba.aguardando), fechado: conta(naAba.fechado), agente_ia: conta(naAba['agente-ia']) },
    conversations,
    has_more: pagina.length > limite,
    next_offset: offset + Math.min(limite, pagina.length),
  };
}

export function criarSupabaseFalso({ fixtures = fixturesPadrao(), now = Date.now() } = {}) {
  const chamadas = [];
  /** Atraso artificial nas respostas do banco (para testar telas ainda carregando). */
  // rpcsDoSetup: responde as funções do criar-tabelas.sql usadas pelo chat (get_chat_lista,
  // get_chat_latest_messages), como numa instalação com o SQL atualizado.
  const opcoes = { latenciaMs: 0, rpcsDoSetup: process.env.TELAS_RPCS_SETUP === '1' };

  async function handler(route) {
    const req = route.request();
    const url = new URL(req.url());
    const method = req.method();
    const path = url.pathname;
    const params = [...url.searchParams.entries()];
    chamadas.push({
      method,
      path,
      query: [...params].sort(([a], [b]) => a.localeCompare(b)).map(([k, v]) => `${k}=${v}`).join('&'),
    });

    const json = (status, body, headers = {}) =>
      route.fulfill({
        status,
        contentType: 'application/json',
        headers: { 'access-control-allow-origin': '*', 'access-control-expose-headers': 'content-range', ...headers },
        body: body === undefined ? '' : JSON.stringify(body),
      });

    if (method === 'OPTIONS') {
      return route.fulfill({
        status: 200,
        headers: {
          'access-control-allow-origin': '*',
          'access-control-allow-headers': '*',
          'access-control-allow-methods': '*',
          'access-control-expose-headers': 'content-range',
        },
      });
    }

    if (path.startsWith('/auth/v1/user')) return json(200, USER);
    if (path.startsWith('/auth/v1/token')) return json(200, fakeSession(now));
    if (path.startsWith('/auth/v1/logout')) return json(204);
    if (path.startsWith('/auth/v1/')) return json(200, {});

    if (path.startsWith('/storage/')) {
      if (method === 'GET' && /\.(png|jpe?g|gif|webp)$/i.test(path)) {
        return route.fulfill({ status: 200, contentType: 'image/png', body: PNG_1X1 });
      }
      return json(200, []);
    }

    if (path.startsWith('/functions/')) return json(200, {});

    // Funções (RPC) não existem neste banco falso: o mesmo erro de uma instalação sem a função.
    if (opcoes.rpcsDoSetup && path === '/rest/v1/rpc/get_chat_latest_messages') {
      const { p_conversa_ids: ids = [] } = JSON.parse(req.postData() || '{}');
      return json(200, rpcLatestMessages(fixtures, ids));
    }
    if (opcoes.rpcsDoSetup && path === '/rest/v1/rpc/get_chat_lista') {
      return json(200, rpcChatLista(fixtures, JSON.parse(req.postData() || '{}')));
    }
    if (path.startsWith('/rest/v1/rpc/')) {
      return json(404, { code: 'PGRST202', message: 'Could not find the function (teste)' });
    }

    if (opcoes.latenciaMs > 0 && path.startsWith('/rest/v1/')) {
      await new Promise((r) => setTimeout(r, opcoes.latenciaMs));
    }

    if (path.startsWith('/rest/v1/')) {
      const tabela = decodeURIComponent(path.slice('/rest/v1/'.length));
      const accept = req.headers()['accept'] || '';
      const prefer = req.headers()['prefer'] || '';
      if (method === 'HEAD' || /count=/.test(prefer)) {
        const rows = filtrar(fixtures[tabela] || [], params.filter(([k]) => k !== 'limit' && k !== 'offset'));
        const total = rows.length;
        const range = total ? `0-${total - 1}/${total}` : `*/0`;
        if (method === 'HEAD') return json(200, undefined, { 'content-range': range });
        return json(200, rows, { 'content-range': range });
      }
      if (method !== 'GET') {
        return json(201, []);
      }
      const rows = filtrar(fixtures[tabela] || [], params);
      if (accept.includes('vnd.pgrst.object')) {
        if (rows.length === 1) return json(200, rows[0]);
        return json(406, { code: 'PGRST116', message: 'JSON object requested, multiple (or no) rows returned' });
      }
      return json(200, rows);
    }

    return json(404, {});
  }

  return { handler, chamadas, fixtures, opcoes };
}
