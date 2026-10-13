import { logger } from './logger.js';

/**
 * Sobe um ou mais serviços no mesmo processo e cuida do desligamento:
 * SIGINT/SIGTERM chamam stop() de todos antes de sair; falha ao iniciar encerra com código 1.
 */
export function runServices(label, starters) {
  const running = [];
  let stopping = false;

  const shutdown = async (signal) => {
    if (stopping) return;
    stopping = true;
    logger.info('Encerrando', { signal, servicos: running.map((s) => s.name) });
    await Promise.allSettled(running.map((s) => s.stop()));
    process.exit(0);
  };

  process.on('SIGINT', () => shutdown('SIGINT'));
  process.on('SIGTERM', () => shutdown('SIGTERM'));

  (async () => {
    for (const start of starters) {
      running.push(await start());
    }
    if (starters.length > 1) logger.info('Modo tudo em um iniciado', { servicos: running.map((s) => s.name) });
  })().catch((error) => {
    logger.error(`Falha fatal ao iniciar ${label}`, {
      message: error instanceof Error ? error.message : String(error),
      stack: error instanceof Error ? error.stack : undefined,
    });
    process.exit(1);
  });
}
