import { logger } from '../../logger.js';
import {
  contarCobrancasAguardando,
  fetchConexaoApiOficialById,
  fetchResumoCobrancas,
  supabase,
} from '../../supabase.js';
import { metaGet } from './graph.js';
import { HttpError } from './httpError.js';

/**
 * Custo das mensagens da API Oficial (cobrança por mensagem entregue da Meta).
 *
 * Fontes:
 * - Meta `pricing_analytics` (por número/período): quantidade entregue e custo aproximado
 *   na moeda da conta Meta — já considera país, faixas de volume, anúncio CTWA etc.
 * - SAAS_Meta_Cobrancas (webhook de status + worker): tempo real e por campanha;
 *   o valor é estimado pela tabela de preços abaixo (a Meta não manda preço no webhook).
 *
 * Regras (out/2026): só mensagem ENTREGUE é cobrada; cada template é cobrado (sem agrupar
 * por 24h); utilidade é cobrada mesmo com janela aberta; serviço tem 1.000 grátis por
 * número por mês e cobra a partir da 1.001ª.
 */

export const CATEGORIAS = ['marketing', 'utility', 'authentication', 'service'];

export const LIMITE_SERVICO_GRATIS = 1000;

/** Tabela de preços da Meta para destinatários +55 (vigente desde 01/10/2026). */
export const PRECOS_PADRAO = Object.freeze({
  vigencia: '2026-10-01',
  mercado: 'BR',
  USD: { marketing: 0.0625, utility: 0.0068, authentication: 0.0068, service: 0.0068 },
  BRL: { marketing: 0.3217, utility: 0.035, authentication: 0.035, service: 0.035 },
});

const FUSO_OFFSET = '-03:00'; // America/Sao_Paulo (sem horário de verão desde 2019)
const COTACAO_CACHE_MS = 6 * 60 * 60_000;
let cotacaoCache = null;

/** Preços: padrão do código, com override opcional em META_PRECOS_JSON ({"USD":{...},"BRL":{...}}). */
export function precosVigentes(env = process.env) {
  const raw = env.META_PRECOS_JSON?.trim();
  if (!raw) return PRECOS_PADRAO;
  try {
    const custom = JSON.parse(raw);
    return {
      ...PRECOS_PADRAO,
      ...custom,
      USD: { ...PRECOS_PADRAO.USD, ...(custom.USD ?? {}) },
      BRL: { ...PRECOS_PADRAO.BRL, ...(custom.BRL ?? {}) },
    };
  } catch {
    logger.warn('[meta-custos] META_PRECOS_JSON inválido — usando tabela padrão');
    return PRECOS_PADRAO;
  }
}

/** Categoria da Meta → uma das 4 exibidas (null = mensagem que não entra na conta). */
export function normalizarCategoria(raw) {
  const c = String(raw ?? '').trim().toLowerCase();
  if (c === 'marketing' || c === 'marketing_lite') return 'marketing';
  if (c === 'utility') return 'utility';
  if (c === 'authentication' || c === 'authentication_international') return 'authentication';
  if (c === 'service') return 'service';
  return null;
}

/** Tipo de preço: 'cobrada' | 'gratis_servico' (1.000 do mês / janela) | 'gratis_anuncio' (CTWA). */
export function normalizarTipoPreco(tipo, cobravel) {
  const t = String(tipo ?? '').trim().toLowerCase();
  if (t === 'free_entry_point' || t === 'referral_conversion') return 'gratis_anuncio';
  if (t.startsWith('free_')) return 'gratis_servico';
  if (t === 'regular') return 'cobrada';
  if (cobravel === true) return 'cobrada';
  if (cobravel === false) return 'gratis_servico';
  return 'cobrada';
}

function arredondar(valor, casas = 4) {
  if (valor == null || !Number.isFinite(valor)) return null;
  const f = 10 ** casas;
  return Math.round(valor * f) / f;
}

/** Cotação USD→BRL (AwesomeAPI, cache de 6h). Sem rede: META_COTACAO_USD_BRL ou a razão das tabelas. */
export async function cotacaoUsdBrl({ fetchImpl = fetch, agora = Date.now(), env = process.env } = {}) {
  if (cotacaoCache && cotacaoCache.expira > agora) return cotacaoCache.valor;

  const fixa = Number.parseFloat(String(env.META_COTACAO_USD_BRL ?? '').replace(',', '.'));
  if (Number.isFinite(fixa) && fixa > 0) {
    const valor = { valor: fixa, fonte: 'configurada', atualizadaEm: null };
    cotacaoCache = { valor, expira: agora + COTACAO_CACHE_MS };
    return valor;
  }

  try {
    const res = await fetchImpl('https://economia.awesomeapi.com.br/json/last/USD-BRL', {
      signal: AbortSignal.timeout(5000),
    });
    const data = await res.json();
    const bid = Number.parseFloat(data?.USDBRL?.bid);
    if (!res.ok || !Number.isFinite(bid) || bid <= 0) throw new Error(`resposta inválida (${res.status})`);
    const valor = {
      valor: bid,
      fonte: 'awesomeapi',
      atualizadaEm: data.USDBRL.create_date ?? new Date(agora).toISOString(),
    };
    cotacaoCache = { valor, expira: agora + COTACAO_CACHE_MS };
    return valor;
  } catch (error) {
    logger.warn('[meta-custos] cotação indisponível — usando razão da tabela Meta', { message: error.message });
    const p = precosVigentes(env);
    const valor = { valor: arredondar(p.BRL.marketing / p.USD.marketing, 4), fonte: 'tabela_meta', atualizadaEm: null };
    // Cache curto para tentar de novo logo.
    cotacaoCache = { valor, expira: agora + 10 * 60_000 };
    return valor;
  }
}

export function _resetCotacaoCache() {
  cotacaoCache = null;
}

/** 'YYYY-MM-DD' (dia local de São Paulo) → Date do início do dia. */
function inicioDoDia(ymd) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(String(ymd ?? ''))) return null;
  const d = new Date(`${ymd}T00:00:00${FUSO_OFFSET}`);
  return Number.isNaN(d.getTime()) ? null : d;
}

/** Dia local de São Paulo de uma data, como 'YYYY-MM-DD'. */
function ymdLocal(date) {
  const local = new Date(date.getTime() - 3 * 60 * 60_000);
  return local.toISOString().slice(0, 10);
}

/** Mês corrente (fuso de São Paulo): { inicio, fim (início do próximo mês) }. */
export function mesCorrente(agora = new Date()) {
  const [ano, mes] = ymdLocal(agora).split('-').map(Number);
  const inicio = inicioDoDia(`${ano}-${String(mes).padStart(2, '0')}-01`);
  const proxAno = mes === 12 ? ano + 1 : ano;
  const proxMes = mes === 12 ? 1 : mes + 1;
  const fim = inicioDoDia(`${proxAno}-${String(proxMes).padStart(2, '0')}-01`);
  return { inicio, fim };
}

/** Período pedido pela tela (datas inclusivas). Padrão: mês corrente até agora. */
export function resolverPeriodo({ inicio, fim } = {}, agora = new Date()) {
  const mes = mesCorrente(agora);
  const ini = inicioDoDia(inicio) ?? mes.inicio;
  const fimDia = inicioDoDia(fim);
  let fimExclusivo = fimDia ? new Date(fimDia.getTime() + 24 * 60 * 60_000) : mes.fim;
  if (fimExclusivo.getTime() > agora.getTime()) fimExclusivo = new Date(agora.getTime());
  if (fimExclusivo.getTime() <= ini.getTime()) throw new HttpError('Período inválido: fim antes do início.');
  const umAno = 366 * 24 * 60 * 60_000;
  if (agora.getTime() - ini.getTime() > umAno) throw new HttpError('A Meta só guarda o histórico de custos de até 1 ano.');
  return {
    inicio: ini,
    fim: fimExclusivo,
    inicioYmd: ymdLocal(ini),
    fimYmd: ymdLocal(new Date(fimExclusivo.getTime() - 1)),
  };
}

function categoriasVazias() {
  return Object.fromEntries(
    CATEGORIAS.map((c) => [c, { mensagens: 0, cobradas: 0, gratisServico: 0, gratisAnuncio: 0, custoConta: 0 }]),
  );
}

function acumular(acc, categoria, tipo, volume, custo) {
  const cat = normalizarCategoria(categoria);
  if (!cat) return;
  const n = Number(volume) || 0;
  const item = acc[cat];
  item.mensagens += n;
  if (tipo === 'cobrada') item.cobradas += n;
  else if (tipo === 'gratis_anuncio') item.gratisAnuncio += n;
  else item.gratisServico += n;
  if (custo != null && Number.isFinite(Number(custo))) item.custoConta += Number(custo);
}

/** Linhas de f_meta_resumo_cobrancas → por categoria. */
export function agregarResumoBanco(linhas) {
  const acc = categoriasVazias();
  for (const l of linhas ?? []) {
    acumular(acc, l.categoria, normalizarTipoPreco(l.tipoPreco, l.cobravel), l.entregues, null);
  }
  return acc;
}

/** Data points do pricing_analytics → por categoria (filtrando o número da conexão). */
export function agregarPricingAnalytics(resposta, telefoneConexao) {
  const acc = categoriasVazias();
  const pontos = (resposta?.pricing_analytics?.data ?? []).flatMap((d) => d?.data_points ?? []);
  const alvo = String(telefoneConexao ?? '').replace(/\D/g, '');
  const telefones = new Set(pontos.map((p) => String(p.phone_number ?? '').replace(/\D/g, '')).filter(Boolean));
  // Só filtra se a resposta veio por telefone e o número da conexão aparece nela.
  const filtrar = alvo && telefones.size > 0 && telefones.has(alvo);

  let temCusto = false;
  for (const p of pontos) {
    if (filtrar && String(p.phone_number ?? '').replace(/\D/g, '') !== alvo) continue;
    if (p.cost != null) temCusto = true;
    acumular(acc, p.pricing_category, normalizarTipoPreco(p.pricing_type), p.volume, p.cost);
  }
  return { categorias: acc, temCusto, pontos: pontos.length };
}

/**
 * Valores em US$ e R$ por categoria.
 * - Com custo da Meta: o valor da moeda da conta é o da Meta; a outra moeda é convertida pela cotação.
 * - Sem custo da Meta: estimativa = mensagens cobradas × tabela de preços (US$ e R$).
 */
export function calcularValores(categorias, { moedaConta = null, custoMeta = false, cotacao, precos = PRECOS_PADRAO }) {
  const moeda = String(moedaConta ?? '').toUpperCase();
  const usarMeta = custoMeta && (moeda === 'USD' || moeda === 'BRL');
  const resultado = {};
  let totalUsd = 0;
  let totalBrl = 0;

  for (const cat of CATEGORIAS) {
    const item = categorias[cat];
    let usd;
    let brl;
    if (usarMeta) {
      const valor = item.custoConta;
      usd = moeda === 'USD' ? valor : valor / cotacao;
      brl = moeda === 'BRL' ? valor : valor * cotacao;
    } else {
      usd = item.cobradas * (precos.USD[cat] ?? 0);
      brl = item.cobradas * (precos.BRL[cat] ?? 0);
    }
    totalUsd += usd;
    totalBrl += brl;
    resultado[cat] = {
      mensagens: item.mensagens,
      cobradas: item.cobradas,
      gratisServico: item.gratisServico,
      gratisAnuncio: item.gratisAnuncio,
      usd: arredondar(usd),
      brl: arredondar(brl),
      precoUsd: precos.USD[cat] ?? null,
      precoBrl: precos.BRL[cat] ?? null,
    };
  }

  return {
    categorias: resultado,
    total: { usd: arredondar(totalUsd), brl: arredondar(totalBrl) },
    fonteValor: usarMeta ? 'meta' : 'estimativa',
  };
}

/** Situação das 1.000 mensagens de serviço grátis do mês. */
export function calcularFranquiaServico(usadasNoMes, fimDoMes, limite = LIMITE_SERVICO_GRATIS) {
  const usadas = Math.max(0, Number(usadasNoMes) || 0);
  return {
    limite,
    usadas,
    restantes: Math.max(0, limite - usadas),
    excedentes: Math.max(0, usadas - limite),
    renovaEm: ymdLocal(fimDoMes),
  };
}

async function consultarPricingAnalytics({ version, conexao, inicio, fim }) {
  const start = Math.floor(inicio.getTime() / 1000);
  const end = Math.floor(fim.getTime() / 1000);
  const campo =
    `pricing_analytics.start(${start}).end(${end}).granularity(DAILY)` +
    '.dimensions(["PHONE","PRICING_CATEGORY","PRICING_TYPE"])';
  const data = await metaGet({
    version,
    path: conexao.waba_id,
    accessToken: conexao.access_token,
    query: { fields: `currency,${campo}` },
    optional: true,
  });
  if (data?.error) return { ok: false, erro: data.error.message || 'Falha na Meta API.' };
  return { ok: true, data };
}

async function telefoneDaConexao({ version, conexao }) {
  const data = await metaGet({
    version,
    path: conexao.phone_number_id,
    accessToken: conexao.access_token,
    query: { fields: 'display_phone_number' },
    optional: true,
  });
  return data?.display_phone_number || conexao.Telefone || null;
}

function verificarDono(registro, usuario, oque) {
  if (!registro) throw new HttpError(`${oque} não encontrado(a).`, 404);
  if (usuario?.superAdmin) return;
  if (!usuario?.contaId || registro.contaId !== usuario.contaId) {
    throw new HttpError(`${oque} não encontrado(a).`, 404);
  }
}

/**
 * POST /meta-custos  { conexaoId, inicio?: 'YYYY-MM-DD', fim?: 'YYYY-MM-DD' }
 * Custo da conexão API Oficial no período (Meta) + franquia de serviço do mês.
 */
export async function custosConexao(body, usuario, { version, agora = new Date() } = {}) {
  const conexaoId = Number.parseInt(body?.conexaoId ?? body?.conexao_id, 10);
  if (!Number.isFinite(conexaoId)) throw new HttpError('Campo conexaoId obrigatório.');

  const conexao = await fetchConexaoApiOficialById(conexaoId);
  verificarDono(conexao, usuario, 'Conexão');
  if (!conexao.apiOficial) throw new HttpError('Conexão não é da API Oficial.');

  const periodo = resolverPeriodo(body ?? {}, agora);
  const mes = mesCorrente(agora);
  const periodoEhMesCorrente =
    periodo.inicio.getTime() === mes.inicio.getTime() && periodo.fim.getTime() >= agora.getTime() - 1000;
  const precos = precosVigentes();
  const temMeta = Boolean(conexao.waba_id && conexao.access_token);

  const [cotacao, telefone, meta, metaMes, bancoPeriodo, bancoMes] = await Promise.all([
    cotacaoUsdBrl(),
    temMeta ? telefoneDaConexao({ version, conexao }) : Promise.resolve(conexao.Telefone ?? null),
    temMeta
      ? consultarPricingAnalytics({ version, conexao, inicio: periodo.inicio, fim: periodo.fim })
      : Promise.resolve({ ok: false, erro: 'Conexão sem waba_id/token.' }),
    temMeta && !periodoEhMesCorrente
      ? consultarPricingAnalytics({ version, conexao, inicio: mes.inicio, fim: agora })
      : Promise.resolve(null),
    fetchResumoCobrancas({ conexaoId, inicio: periodo.inicio.toISOString(), fim: periodo.fim.toISOString() }),
    periodoEhMesCorrente
      ? Promise.resolve(null)
      : fetchResumoCobrancas({ conexaoId, inicio: mes.inicio.toISOString(), fim: agora.toISOString() }),
  ]);

  const banco = agregarResumoBanco(bancoPeriodo);
  const bancoDoMes = bancoMes ? agregarResumoBanco(bancoMes) : banco;

  let categorias = banco;
  let fonteQuantidade = 'sistema';
  let moedaConta = null;
  let custoMeta = false;
  if (meta.ok) {
    const agg = agregarPricingAnalytics(meta.data, telefone);
    moedaConta = meta.data?.currency ?? null;
    custoMeta = agg.temCusto;
    categorias = agg.categorias;
    fonteQuantidade = 'meta';
  } else {
    logger.warn('[meta-custos] pricing_analytics indisponível — usando registro do sistema', {
      conexaoId,
      erro: meta.erro,
    });
  }

  // Franquia de serviço do mês: Meta pode atrasar algumas horas; o webhook é em tempo real.
  let servicoMesMeta = 0;
  const metaDoMes = metaMes ?? (periodoEhMesCorrente ? meta : null);
  if (metaDoMes?.ok) {
    servicoMesMeta = agregarPricingAnalytics(metaDoMes.data, telefone).categorias.service.mensagens;
  }
  const servicoMesSistema = bancoDoMes.service.mensagens;

  const valores = calcularValores(categorias, { moedaConta, custoMeta, cotacao: cotacao.valor, precos });

  return {
    ok: true,
    conexaoId,
    periodo: { inicio: periodo.inicioYmd, fim: periodo.fimYmd },
    ...valores,
    fonteQuantidade,
    moedaConta,
    meta: meta.ok ? { ok: true, custoDisponivel: custoMeta } : { ok: false, erro: meta.erro },
    cotacao,
    precos: { vigencia: precos.vigencia, mercado: precos.mercado, USD: precos.USD, BRL: precos.BRL },
    franquiaServico: calcularFranquiaServico(Math.max(servicoMesMeta, servicoMesSistema), mes.fim),
  };
}

/**
 * POST /meta-custos-disparo  { disparoId }
 * Custo estimado de uma campanha: templates entregues × tabela de preços (US$ e R$).
 */
export async function custosDisparo(body, usuario) {
  const disparoId = Number.parseInt(body?.disparoId ?? body?.idDisparo ?? body?.id, 10);
  if (!Number.isFinite(disparoId)) throw new HttpError('Campo disparoId obrigatório.');

  const { data: disparo, error } = await supabase
    .from('SAAS_Disparos')
    .select('id, contaId, TipoDisparo')
    .eq('id', disparoId)
    .maybeSingle();
  if (error) throw new HttpError(`Erro ao buscar disparo: ${error.message}`, 500);
  verificarDono(disparo, usuario, 'Disparo');

  const [linhas, aguardando, cotacao] = await Promise.all([
    fetchResumoCobrancas({ disparoId }),
    contarCobrancasAguardando(disparoId),
    cotacaoUsdBrl(),
  ]);
  const precos = precosVigentes();
  const valores = calcularValores(agregarResumoBanco(linhas), { cotacao: cotacao.valor, precos });

  return {
    ok: true,
    disparoId,
    ...valores,
    aguardandoEntrega: aguardando,
    cotacao,
    precos: { vigencia: precos.vigencia, mercado: precos.mercado, USD: precos.USD, BRL: precos.BRL },
  };
}
