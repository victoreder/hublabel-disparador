import { statusAtualizacaoRecente } from '../../atualizacao.js';
import { logger } from '../../logger.js';
import { personalizarPaginaIa } from '../acoes/ia.js';
import { buscarPaginaVendas, criarPaginaVendas, salvarPaginaVendas } from '../paginas/paginaVendas.js';
import { salvarCancelamento, salvarPersonalizacao } from '../paginas/personalizacao.js';
import {
  getAppAsset,
  getAsset,
  getVendor,
  loadPageTemplates,
  renderPage,
  sendHtml,
  sendImutavel,
  warnIfAnonKeyMissing,
} from '../paginas/render.js';
import { protegida } from '../auth/autenticar.js';
import { protecaoIa } from './acoes.js';
import { postJson, responder } from './responder.js';

/**
 * Telas do sistema (antes servidas pelo n8n) + página de vendas + personalização.
 * Cada arquivo public/pages/<slug>.html vira GET /<slug>
 * (URL pública: BACK_URL/<slug>, ex.: https://dominio/webhook/login).
 */
export function registerPaginasRoutes(app, { inboundConfig }) {
  warnIfAnonKeyMissing();
  const slugs = [...loadPageTemplates().keys()];

  for (const slug of slugs) {
    app.get(`/${slug}`, async (req, res, next) => {
      try {
        // ?legado=1: HTML antigo da tela (as telas em Vue mantêm o original como plano B).
        const legado = req.query?.legado === '1';
        const entry = await renderPage(slug, inboundConfig, { legado });
        if (!entry) return next();
        return sendHtml(req, res, entry);
      } catch (error) {
        return next(error);
      }
    });
  }

  // JS/CSS extraídos das telas (nome = hash do conteúdo) e bibliotecas que vinham de CDN.
  app.get('/assets/:nome', (req, res) => {
    const entry = getAsset(req.params.nome);
    if (!entry) return res.status(404).type('text/plain').send('Arquivo não encontrado.');
    return sendImutavel(req, res, entry);
  });

  // Arquivos do build das telas em Vue (web/ → public/app), com os placeholders trocados.
  app.get('/app/:versao/assets/:nome', async (req, res, next) => {
    try {
      const entry = await getAppAsset(req.params.versao, `assets/${req.params.nome}`, inboundConfig);
      if (!entry) return res.status(404).type('text/plain').send('Arquivo não encontrado.');
      // Versão desconhecida sai com os valores atuais, revalidando (sendHtml = no-cache).
      return entry.imutavel ? sendImutavel(req, res, entry) : sendHtml(req, res, entry);
    } catch (error) {
      return next(error);
    }
  });

  app.get('/vendor/:nome', async (req, res, next) => {
    try {
      const entry = await getVendor(req.params.nome);
      if (!entry) return res.status(404).type('text/plain').send('Arquivo não encontrado.');
      return sendImutavel(req, res, entry);
    } catch (error) {
      return next(error);
    }
  });

  // Monta todas as telas em segundo plano ao subir: o primeiro acesso já sai do cache.
  setTimeout(() => {
    (async () => {
      const inicio = Date.now();
      for (const slug of slugs) {
        await renderPage(slug, inboundConfig).catch((error) =>
          logger.warn('[paginas] falha ao pré-montar tela', { slug, message: error?.message }),
        );
      }
      logger.info('[paginas] telas pré-montadas', { total: slugs.length, ms: Date.now() - inicio });
    })();
  }, 1000).unref();

  app.get('/pv', async (_req, res, next) => {
    try {
      const pagina = await buscarPaginaVendas();
      if (!pagina) return res.status(404).type('text/plain').send('Página de vendas ainda não criada.');
      res.set('Cache-Control', 'no-cache');
      return res.type('html').send(pagina.html);
    } catch (error) {
      return next(error);
    }
  });

  // Admin → aba Página de vendas. Sem página criada responde {} (a tela mostra "Criar").
  app.get('/buscar-pv', (req, res) =>
    responder(res, async () => {
      const pagina = await buscarPaginaVendas();
      return pagina ? { id: String(pagina.id), html: pagina.html } : {};
    }),
  );

  // Endereço antigo da tela de atualização: agora é a aba Atualizações do painel admin.
  app.get('/atualizar', (_req, res) => res.redirect(`${inboundConfig.backUrl}/adminpannel#atualizacoes`));

  // Aviso "nova versão disponível" e aba Atualizações do painel admin. Só o super admin (quem cuida da VPS)
  // vê a atualização; os demais recebem só a versão instalada, sem 403 (não conta no jail).
  app.get('/sistema/versao', protegida('/sistema/versao'), (req, res) =>
    responder(res, async () => {
      const status = await statusAtualizacaoRecente();
      if (req.usuario?.superAdmin) return { ok: true, superAdmin: true, ...status };
      return { ok: true, superAdmin: false, atual: status.atual, disponivel: false, novidades: [] };
    }),
  );

  const somenteSuperAdmin = (path) => ({ middlewares: [protegida(path)] });

  postJson(
    app,
    '/criar-pv',
    async () => {
      const pagina = await criarPaginaVendas();
      return { ok: true, id: String(pagina.id) };
    },
    somenteSuperAdmin('/criar-pv'),
  );

  postJson(
    app,
    '/personalizar-pv',
    async (req) => {
      await salvarPaginaVendas(req.body?.html);
      return { ok: true };
    },
    somenteSuperAdmin('/personalizar-pv'),
  );

  postJson(
    app,
    '/personalizar-pagina',
    (req) => personalizarPaginaIa(req.body),
    // Reescrever a página inteira é a chamada mais pesada: uma por vez.
    { middlewares: [protegida('/personalizar-pagina'), ...protecaoIa('personalizar-pagina', 1)] },
  );

  postJson(
    app,
    '/personalizar-saas',
    async (req) => {
      const personalizacao = await salvarPersonalizacao(req.body ?? {});
      logger.info('[personalizacao] atualizada', {
        nome: personalizacao.nome,
        cor: personalizacao.cor,
        por: req.usuario?.authUserId ?? 'api-key',
      });
      return { ok: true, personalizacao };
    },
    somenteSuperAdmin('/personalizar-saas'),
  );

  // Admin → Integração de pagamento → "Configurar link de cancelamento".
  postJson(
    app,
    '/configurar-cancelamento',
    async (req) => {
      const cancelamento = await salvarCancelamento(req.body ?? {});
      logger.info('[personalizacao] link de cancelamento atualizado', {
        tipo: cancelamento.tipo,
        por: req.usuario?.authUserId ?? 'api-key',
      });
      return { ok: true, cancelamento };
    },
    somenteSuperAdmin('/configurar-cancelamento'),
  );

  logger.info('[paginas] telas registradas', { total: slugs.length, slugs });
}
