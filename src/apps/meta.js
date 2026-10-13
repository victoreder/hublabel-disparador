import express from 'express';
import { config } from '../config.js';
import { createEmailWorker } from '../email/worker.js';
import { ensureLicense } from '../license.js';
import { logger } from '../logger.js';
import { getSupabaseKeyInfo, validateSupabaseConnection } from '../supabase.js';
import { createWorker } from '../worker.js';

/** Disparos pela API Oficial (Meta) + e-mails. Retorna { stop } para o desligamento. */
export async function startMeta() {
  const worker = createWorker();
  const emailWorker = createEmailWorker();
  const startedAt = new Date().toISOString();

  const app = express();

  app.get('/health', (_req, res) => {
    res.status(200).json({
      ok: true,
      service: 'hublabel-disparador-meta',
      startedAt,
      worker: worker.getStats(),
      email: emailWorker.getStats(),
    });
  });

  app.get('/', (_req, res) => {
    res.redirect('/health');
  });

  await ensureLicense('meta');
  await validateSupabaseConnection();
  logger.info('Supabase conectado', getSupabaseKeyInfo());

  await worker.start();
  await emailWorker.start();

  app.listen(config.port, () => {
    logger.info('HTTP server ouvindo', { port: config.port, health: `/health` });
  });

  return {
    name: 'meta',
    stop: () => Promise.all([worker.stop(), emailWorker.stop()]),
  };
}
