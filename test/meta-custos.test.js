import assert from 'node:assert/strict';
import test from 'node:test';

process.env.SUPABASE_SERVICE_ROLE_KEY ??= 'test';
process.env.SUPABASE_URL ??= 'http://localhost';

const {
  PRECOS_PADRAO,
  _resetCotacaoCache,
  agregarPricingAnalytics,
  agregarResumoBanco,
  calcularFranquiaServico,
  calcularValores,
  cotacaoUsdBrl,
  mesCorrente,
  normalizarCategoria,
  normalizarTipoPreco,
  resolverPeriodo,
} = await import('../src/inbound/meta/custos.js');
const { ROTAS_PROTEGIDAS, NIVEL } = await import('../src/inbound/auth/autenticar.js');

test('rotas de custo exigem sessão', () => {
  assert.equal(ROTAS_PROTEGIDAS['/meta-custos'], NIVEL.LOGADO);
  assert.equal(ROTAS_PROTEGIDAS['/meta-custos-disparo'], NIVEL.LOGADO);
});

test('categorias da Meta viram as 4 exibidas', () => {
  assert.equal(normalizarCategoria('MARKETING'), 'marketing');
  assert.equal(normalizarCategoria('marketing_lite'), 'marketing');
  assert.equal(normalizarCategoria('UTILITY'), 'utility');
  assert.equal(normalizarCategoria('AUTHENTICATION_INTERNATIONAL'), 'authentication');
  assert.equal(normalizarCategoria('service'), 'service');
  assert.equal(normalizarCategoria('referral_conversion'), null);
});

test('tipo de preço: regular cobra, free_* não', () => {
  assert.equal(normalizarTipoPreco('REGULAR'), 'cobrada');
  assert.equal(normalizarTipoPreco('free_customer_service'), 'gratis_servico');
  assert.equal(normalizarTipoPreco('FREE_ENTRY_POINT'), 'gratis_anuncio');
  assert.equal(normalizarTipoPreco(null, false), 'gratis_servico');
  assert.equal(normalizarTipoPreco(null, true), 'cobrada');
});

test('resumo do banco: só entregues, separado por cobrada/grátis', () => {
  const acc = agregarResumoBanco([
    { categoria: 'marketing', cobravel: true, tipoPreco: 'regular', entregues: 10 },
    { categoria: 'utility', cobravel: true, tipoPreco: 'regular', entregues: 4 },
    { categoria: 'service', cobravel: false, tipoPreco: 'free_customer_service', entregues: 900 },
    { categoria: 'service', cobravel: true, tipoPreco: 'regular', entregues: 5 },
    { categoria: 'marketing', cobravel: false, tipoPreco: 'free_entry_point', entregues: 2 },
  ]);
  assert.deepEqual(acc.marketing, { mensagens: 12, cobradas: 10, gratisServico: 0, gratisAnuncio: 2, custoConta: 0 });
  assert.equal(acc.utility.cobradas, 4);
  assert.equal(acc.service.mensagens, 905);
  assert.equal(acc.service.cobradas, 5);
});

test('pricing_analytics: filtra o número da conexão e soma custo', () => {
  const resposta = {
    currency: 'USD',
    pricing_analytics: {
      data: [
        {
          data_points: [
            { phone_number: '554899990000', pricing_category: 'MARKETING', pricing_type: 'REGULAR', volume: 100, cost: 6.25 },
            { phone_number: '554899990000', pricing_category: 'SERVICE', pricing_type: 'FREE_CUSTOMER_SERVICE', volume: 50, cost: 0 },
            { phone_number: '551100000000', pricing_category: 'MARKETING', pricing_type: 'REGULAR', volume: 999, cost: 62 },
          ],
        },
      ],
    },
  };
  const { categorias, temCusto } = agregarPricingAnalytics(resposta, '+55 48 9999-0000');
  assert.equal(temCusto, true);
  assert.equal(categorias.marketing.cobradas, 100);
  assert.equal(categorias.marketing.custoConta, 6.25);
  assert.equal(categorias.service.gratisServico, 50);
});

test('valores: custo da Meta em USD convertido para R$ pela cotação', () => {
  const acc = agregarResumoBanco([]);
  acc.marketing.cobradas = 100;
  acc.marketing.custoConta = 6.25;
  const r = calcularValores(acc, { moedaConta: 'USD', custoMeta: true, cotacao: 5, precos: PRECOS_PADRAO });
  assert.equal(r.fonteValor, 'meta');
  assert.equal(r.categorias.marketing.usd, 6.25);
  assert.equal(r.categorias.marketing.brl, 31.25);
  assert.equal(r.total.brl, 31.25);
});

test('valores: sem custo da Meta estima pela tabela (US$ e R$)', () => {
  const acc = agregarResumoBanco([
    { categoria: 'marketing', cobravel: true, tipoPreco: 'regular', entregues: 1000 },
    { categoria: 'utility', cobravel: true, tipoPreco: 'regular', entregues: 1000 },
    { categoria: 'service', cobravel: false, tipoPreco: 'free_customer_service', entregues: 1000 },
  ]);
  const r = calcularValores(acc, { cotacao: 5, precos: PRECOS_PADRAO });
  assert.equal(r.fonteValor, 'estimativa');
  assert.equal(r.categorias.marketing.usd, 62.5);
  assert.equal(r.categorias.marketing.brl, 321.7);
  assert.equal(r.categorias.utility.brl, 35);
  assert.equal(r.categorias.service.usd, 0);
  assert.equal(r.total.usd, 69.3);
});

test('franquia de serviço: 1.000 por mês', () => {
  const fim = new Date('2026-12-01T03:00:00Z');
  assert.deepEqual(calcularFranquiaServico(640, fim), {
    limite: 1000,
    usadas: 640,
    restantes: 360,
    excedentes: 0,
    renovaEm: '2026-12-01',
  });
  assert.equal(calcularFranquiaServico(1250, fim).excedentes, 250);
  assert.equal(calcularFranquiaServico(1250, fim).restantes, 0);
});

test('período: mês corrente no fuso de São Paulo, fim limitado a agora', () => {
  const agora = new Date('2026-11-03T12:00:00Z');
  const mes = mesCorrente(agora);
  assert.equal(mes.inicio.toISOString(), '2026-11-01T03:00:00.000Z');
  assert.equal(mes.fim.toISOString(), '2026-12-01T03:00:00.000Z');

  const p = resolverPeriodo({}, agora);
  assert.equal(p.inicioYmd, '2026-11-01');
  assert.equal(p.fim.toISOString(), agora.toISOString());

  const out = resolverPeriodo({ inicio: '2026-10-01', fim: '2026-10-31' }, agora);
  assert.equal(out.fim.toISOString(), '2026-11-01T03:00:00.000Z');
  assert.equal(out.fimYmd, '2026-10-31');

  // 1º do mês antes das 3h UTC ainda é o mês anterior em SP
  assert.equal(mesCorrente(new Date('2026-12-01T02:00:00Z')).inicio.toISOString(), '2026-11-01T03:00:00.000Z');

  assert.throws(() => resolverPeriodo({ inicio: '2026-10-10', fim: '2026-10-01' }, agora));
  assert.throws(() => resolverPeriodo({ inicio: '2025-01-01' }, agora));
});

test('cotação: AwesomeAPI, com fallback para a razão da tabela', async () => {
  _resetCotacaoCache();
  const ok = await cotacaoUsdBrl({
    fetchImpl: async () => ({ ok: true, json: async () => ({ USDBRL: { bid: '5.31', create_date: 'x' } }) }),
    env: {},
  });
  assert.equal(ok.valor, 5.31);
  assert.equal(ok.fonte, 'awesomeapi');

  _resetCotacaoCache();
  const falha = await cotacaoUsdBrl({
    fetchImpl: async () => {
      throw new Error('offline');
    },
    env: {},
  });
  assert.equal(falha.fonte, 'tabela_meta');
  assert.ok(falha.valor > 5 && falha.valor < 5.3);

  _resetCotacaoCache();
  const fixa = await cotacaoUsdBrl({ env: { META_COTACAO_USD_BRL: '5,5' } });
  assert.equal(fixa.valor, 5.5);
  _resetCotacaoCache();
});
