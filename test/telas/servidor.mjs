// Servidor das telas para o teste A/B (um processo por variante).
// Iniciado por test/telas/comparar.mjs (PORT, SUPABASE_URL e TELAS_OTIMIZAR no env).
// Sobe só as rotas de páginas (as mesmas do inbound), com o prefixo /webhook como em produção.

import express from 'express';

process.env.SUPABASE_SERVICE_ROLE_KEY ??= 'service-role-teste';
process.env.SUPABASE_ANON_KEY ??= 'anon-teste';

const port = Number(process.env.PORT);
const backUrl = `http://127.0.0.1:${port}/webhook`;

const { registerPaginasRoutes } = await import('../../src/inbound/routes/paginas.js');

const app = express();
app.use((req, _res, next) => {
  if (req.url === '/webhook' || req.url.startsWith('/webhook/') || req.url.startsWith('/webhook?')) {
    req.url = req.url.slice('/webhook'.length) || '/';
  }
  next();
});
registerPaginasRoutes(app, { inboundConfig: { backUrl, evolutionBaseUrl: 'http://evolution.teste' } });
app.use((_req, res) => res.status(404).json({ ok: false, error: 'Rota nao encontrada' }));

app.listen(port, '127.0.0.1', () => {
  process.send?.({ pronto: true, backUrl });
});
