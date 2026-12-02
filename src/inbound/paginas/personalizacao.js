import { config } from '../../config.js';
import { logger } from '../../logger.js';
import { HttpError } from '../meta/httpError.js';
import { supabase } from '../../supabase.js';

/**
 * White-label do sistema (nome, cor, telefone de suporte, logo, favicon).
 * Fica numa linha única (id=1) de SAAS_Personalizacao e é aplicada no servidor
 * ao servir cada tela — o HTML já sai personalizado, sem "piscar" no navegador.
 * Vídeos de ajuda continuam em SAAS_VideosAjuda (a tela de ajuda lê de lá).
 */
export const PERSONALIZACAO_TABLE = 'SAAS_Personalizacao';
const CACHE_TTL_MS = 30_000;

export const PERSONALIZACAO_PADRAO = Object.freeze({
  nome: 'Disparamator',
  cor: '25D366',
  telefoneSuporte: '5548984549300',
  logoUrl: null,
  faviconUrl: null,
  cancelamento: Object.freeze({ tipo: null, link: null, telefone: null }),
  login: Object.freeze({
    titulo: 'Bem-vindo de volta! 👋',
    subtitulo: 'Digite suas credenciais para acessar sua conta.',
    painelTitulo: 'Automatize o seu WhatsApp e',
    painelDestaque: 'escale as suas vendas.',
    painelTexto:
      'Transforme mensagens em receitas com a plataforma completa de CRM, Disparos e Agentes IA. Tudo o que precisa para vender mais e melhor.',
  }),
});

/**
 * Textos da tela de login (Admin → Personalização → Página de Login).
 * Campo → coluna de SAAS_Personalizacao, limite de caracteres e chave no body do admin.
 * Coluna vazia (null) = texto padrão; o destaque aceita '' (título sem parte colorida).
 */
const CAMPOS_LOGIN = Object.freeze([
  { campo: 'titulo', coluna: 'loginTitulo', max: 120, body: 'loginTituloNova' },
  { campo: 'subtitulo', coluna: 'loginSubtitulo', max: 300, body: 'loginSubtituloNova' },
  { campo: 'painelTitulo', coluna: 'loginPainelTitulo', max: 120, body: 'loginPainelTituloNova' },
  { campo: 'painelDestaque', coluna: 'loginPainelDestaque', max: 120, body: 'loginPainelDestaqueNova', aceitaVazio: true },
  { campo: 'painelTexto', coluna: 'loginPainelTexto', max: 400, body: 'loginPainelTextoNova' },
]);

/** Mensagem pronta do botão "Cancelar assinatura" quando o admin escolhe WhatsApp. */
export const MENSAGEM_CANCELAMENTO = 'Olá, quero cancelar minha assinatura.';
const TIPOS_CANCELAMENTO = new Set(['link', 'whatsapp']);

let cache = null;
let cacheAt = 0;
let avisoTabelaAusente = false;

export function normalizarCorHex(value) {
  const hex = String(value ?? '').trim().replace(/^#/, '');
  return /^[0-9a-f]{6}$/i.test(hex) ? hex.toUpperCase() : null;
}

export function corParaRgb(hex) {
  const clean = normalizarCorHex(hex);
  if (!clean) return null;
  const n = Number.parseInt(clean, 16);
  return `${(n >> 16) & 255}, ${(n >> 8) & 255}, ${n & 255}`;
}

/**
 * O nome entra em HTML, atributos e strings JS das telas: aspas viram as
 * tipográficas e caracteres que quebram código são removidos.
 */
export function sanitizarNome(value) {
  const nome = String(value ?? '')
    .replace(/'/g, '’')
    .replace(/"/g, '”')
    .replace(/[^\p{L}\p{N}\s.,\-_&!()+:|’”]/gu, '')
    .replace(/\s+/g, ' ')
    .trim();
  return nome.slice(0, 80) || null;
}

/**
 * Texto livre da tela de login: entra em HTML, atributos value="" e strings JS
 * (telas em Vue). Aspas viram tipográficas; caracteres que abrem tag, template
 * ou escape são removidos; quebras de linha viram espaço. Emojis são mantidos.
 */
export function sanitizarTexto(value, max = 300) {
  const texto = String(value ?? '')
    .replace(/'/g, '’')
    .replace(/"/g, '”')
    .replace(/[<>`\\{}]/g, '')
    .replace(/[\u0000-\u001F\u007F\u2028\u2029]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  return texto.slice(0, max).trim() || null;
}

/** Textos efetivos do login: o que o admin salvou ou o padrão. */
export function normalizarLogin(row) {
  const login = {};
  for (const { campo, coluna, max, aceitaVazio } of CAMPOS_LOGIN) {
    const bruto = row?.[coluna];
    if (aceitaVazio && typeof bruto === 'string' && bruto.trim() === '') {
      login[campo] = '';
      continue;
    }
    login[campo] = sanitizarTexto(bruto, max) ?? PERSONALIZACAO_PADRAO.login[campo];
  }
  return login;
}

/**
 * Patch das colunas de login a partir do body do admin. Só mexe nos campos que
 * vieram no body; vazio volta ao padrão (null), exceto o destaque, que fica ''.
 */
export function patchLogin(body = {}) {
  const patch = {};
  for (const { coluna, max, body: chave, aceitaVazio } of CAMPOS_LOGIN) {
    if (!(chave in body)) continue;
    const texto = sanitizarTexto(body[chave], max);
    patch[coluna] = texto ?? (aceitaVazio ? '' : null);
  }
  return patch;
}

export function sanitizarTelefone(value) {
  const digits = String(value ?? '').replace(/\D/g, '');
  return digits.length >= 8 ? digits.slice(0, 20) : null;
}

export function sanitizarUrl(value) {
  const url = String(value ?? '').trim().split('#')[0];
  if (!/^https?:\/\/[^\s"'<>`\\]+$/i.test(url)) return null;
  return url;
}

export function normalizarCancelamento(row) {
  const tipo = String(row?.cancelamentoTipo ?? '').trim().toLowerCase();
  return {
    tipo: TIPOS_CANCELAMENTO.has(tipo) ? tipo : null,
    link: sanitizarUrl(row?.cancelamentoLink),
    telefone: sanitizarTelefone(row?.cancelamentoTelefone),
  };
}

/**
 * Link do botão "Cancelar assinatura" (Configurações → Plano e Uso).
 * Vazio quando o admin não configurou: a tela esconde o botão.
 */
export function linkCancelamento(cancelamento) {
  if (!cancelamento?.tipo) return '';
  if (cancelamento.tipo === 'whatsapp') {
    if (!cancelamento.telefone) return '';
    return `https://wa.me/${cancelamento.telefone}?text=${encodeURIComponent(MENSAGEM_CANCELAMENTO)}`;
  }
  return cancelamento.link ?? '';
}

function rowToPersonalizacao(row) {
  return {
    nome: sanitizarNome(row?.nome) ?? PERSONALIZACAO_PADRAO.nome,
    cor: normalizarCorHex(row?.cor) ?? PERSONALIZACAO_PADRAO.cor,
    telefoneSuporte: sanitizarTelefone(row?.telefoneSuporte) ?? PERSONALIZACAO_PADRAO.telefoneSuporte,
    logoUrl: sanitizarUrl(row?.logoUrl),
    faviconUrl: sanitizarUrl(row?.faviconUrl),
    versao: row?.updated_at ? new Date(row.updated_at).getTime() : 0,
    cancelamento: normalizarCancelamento(row),
    login: normalizarLogin(row),
  };
}

const COLUNAS = 'nome, cor, "telefoneSuporte", "logoUrl", "faviconUrl", updated_at';
const COLUNAS_CANCELAMENTO = '"cancelamentoTipo", "cancelamentoLink", "cancelamentoTelefone"';
const COLUNAS_LOGIN = CAMPOS_LOGIN.map(({ coluna }) => `"${coluna}"`).join(', ');

/**
 * Colunas adicionadas depois da tabela original. Se a instalação ainda não rodou
 * o SQL novo, a leitura/gravação repete sem elas (a personalização não pode quebrar por isso).
 * existe: null = ainda não sabe; false = o SQL do setup ainda não criou as colunas.
 */
const COLUNAS_OPCIONAIS = [
  { nome: 'cancelamento', colunas: COLUNAS_CANCELAMENTO, erro: /cancelamento/i, existe: null },
  { nome: 'login', colunas: COLUNAS_LOGIN, erro: /login/i, existe: null },
];

async function comColunas(executar) {
  for (;;) {
    const grupos = COLUNAS_OPCIONAIS.filter((g) => g.existe !== false);
    const resultado = await executar([COLUNAS, ...grupos.map((g) => g.colunas)].join(', '));
    if (!resultado.error) {
      for (const g of grupos) g.existe = true;
      return resultado;
    }
    const ausente = grupos.find((g) => g.erro.test(resultado.error.message ?? ''));
    if (!ausente) return resultado;
    ausente.existe = false;
    logger.warn(`[personalizacao] colunas de ${ausente.nome} ausentes — rode o SQL do setup`, {
      message: resultado.error.message,
    });
  }
}

export function invalidarPersonalizacao() {
  cache = null;
  cacheAt = 0;
  legados.clear();
}

/**
 * Instalações antigas guardavam logo/favicon direto no Storage
 * (arquivos/LOGO PRINCIPAL.png e arquivos/FAVICON.png) sem gravar o link na
 * tabela. Só usa esse link se o arquivo existir de verdade — senão a tela
 * mostra o padrão (nome do sistema / inicial) em vez de uma imagem quebrada.
 */
const LEGADO_TTL_MS = 5 * 60_000;
const legados = new Map();

async function arquivoLegado(nomeArquivo) {
  const url = `${config.supabaseUrl}/storage/v1/object/public/arquivos/${encodeURIComponent(nomeArquivo)}`;
  const salvo = legados.get(url);
  if (salvo && Date.now() - salvo.at < LEGADO_TTL_MS) return salvo.url;
  let existe = false;
  try {
    const res = await fetch(url, { method: 'HEAD', signal: AbortSignal.timeout(3_000) });
    existe = res.ok;
  } catch {
    existe = salvo?.url != null; // erro de rede: mantém o que já sabia
  }
  legados.set(url, { url: existe ? url : null, at: Date.now() });
  return existe ? url : null;
}

async function completarComLegado(personalizacao) {
  if (personalizacao.logoUrl && personalizacao.faviconUrl) return personalizacao;
  const [logoUrl, faviconUrl] = await Promise.all([
    personalizacao.logoUrl ?? arquivoLegado('LOGO PRINCIPAL.png'),
    personalizacao.faviconUrl ?? arquivoLegado('FAVICON.png'),
  ]);
  return { ...personalizacao, logoUrl, faviconUrl };
}

export async function getPersonalizacao() {
  if (cache && Date.now() - cacheAt < CACHE_TTL_MS) return cache;

  const { data, error } = await comColunas((colunas) =>
    supabase.from(PERSONALIZACAO_TABLE).select(colunas).eq('id', 1).maybeSingle(),
  );

  if (error) {
    if (!avisoTabelaAusente) {
      avisoTabelaAusente = true;
      logger.warn('[personalizacao] falha ao ler SAAS_Personalizacao — usando padrão', {
        message: error.message,
      });
    }
    // Mantém o último valor bom (ou o padrão) até o próximo ciclo, para não
    // "despersonalizar" num erro transitório nem consultar o banco a cada tela.
    cache = cache ?? rowToPersonalizacao(null);
    cacheAt = Date.now();
    return cache;
  }

  avisoTabelaAusente = false;
  cache = await completarComLegado(rowToPersonalizacao(data));
  cacheAt = Date.now();
  return cache;
}

/**
 * Body enviado pela aba Personalização do admin (mesmo contrato do antigo
 * webhook n8n): corNova, nomeNova, logoNova, faviconeNova, telefoneSuporteNova.
 * Só grava os campos válidos que vieram preenchidos. Os textos do login
 * (loginTituloNova etc.) são gravados sempre que vierem — vazio volta ao padrão.
 */
export async function salvarPersonalizacao(body = {}) {
  const patch = {};
  const cor = normalizarCorHex(body.corNova ?? body.cor);
  const nome = sanitizarNome(body.nomeNova ?? body.nome);
  const telefone = sanitizarTelefone(body.telefoneSuporteNova ?? body.telefoneSuporte);
  const logo = sanitizarUrl(body.logoNova ?? body.logoUrl);
  const favicon = sanitizarUrl(body.faviconeNova ?? body.faviconUrl);

  if (cor) patch.cor = cor;
  if (nome) patch.nome = nome;
  if (telefone) patch.telefoneSuporte = telefone;
  if (logo) patch.logoUrl = logo;
  if (favicon) patch.faviconUrl = favicon;

  const login = patchLogin(body);
  const grupoLogin = COLUNAS_OPCIONAIS.find((g) => g.nome === 'login');
  if (Object.keys(login).length) {
    if (grupoLogin.existe === false) {
      throw new HttpError('O banco ainda não tem as colunas dos textos do login. Rode o SQL do setup e tente de novo.', 409);
    }
    Object.assign(patch, login);
  }

  const { data, error } = await comColunas((colunas) =>
    supabase
      .from(PERSONALIZACAO_TABLE)
      .upsert({ id: 1, ...patch, updated_at: new Date().toISOString() }, { onConflict: 'id' })
      .select(colunas)
      .single(),
  );

  if (error) {
    if (Object.keys(login).length && /login/i.test(error.message ?? '')) {
      grupoLogin.existe = false;
      throw new HttpError('O banco ainda não tem as colunas dos textos do login. Rode o SQL do setup e tente de novo.', 409);
    }
    throw new Error(`Erro ao salvar personalização: ${error.message}`);
  }

  invalidarPersonalizacao();
  return rowToPersonalizacao(data);
}

/**
 * Admin → Integração de pagamento → "Configurar link de cancelamento".
 * Body: { tipo: 'link' | 'whatsapp' | '' , link, telefone }. Tipo vazio desliga o botão.
 */
export function validarCancelamento(body = {}) {
  const tipoBruto = String(body.tipo ?? '').trim().toLowerCase();
  if (!tipoBruto) return { cancelamentoTipo: null, cancelamentoLink: null, cancelamentoTelefone: null };
  if (!TIPOS_CANCELAMENTO.has(tipoBruto)) throw new HttpError('Tipo de cancelamento inválido.', 400);

  if (tipoBruto === 'link') {
    const link = sanitizarUrl(body.link);
    if (!link) throw new HttpError('Informe um link válido (começando com http:// ou https://).', 400);
    return { cancelamentoTipo: 'link', cancelamentoLink: link, cancelamentoTelefone: null };
  }
  const telefone = sanitizarTelefone(body.telefone);
  if (!telefone) throw new HttpError('Informe um telefone de WhatsApp válido (com DDI e DDD).', 400);
  return { cancelamentoTipo: 'whatsapp', cancelamentoLink: null, cancelamentoTelefone: telefone };
}

export async function salvarCancelamento(body = {}) {
  const patch = validarCancelamento(body);
  const { data, error } = await supabase
    .from(PERSONALIZACAO_TABLE)
    .upsert({ id: 1, ...patch, updated_at: new Date().toISOString() }, { onConflict: 'id' })
    .select(COLUNAS_CANCELAMENTO)
    .single();

  if (error) {
    if (/cancelamento/i.test(error.message ?? '')) {
      throw new HttpError('O banco ainda não tem as colunas de cancelamento. Rode o SQL do setup e tente de novo.', 409);
    }
    throw new Error(`Erro ao salvar link de cancelamento: ${error.message}`);
  }

  COLUNAS_OPCIONAIS.find((g) => g.nome === 'cancelamento').existe = true;
  invalidarPersonalizacao();
  return normalizarCancelamento(data);
}
