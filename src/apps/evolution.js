import { getEvolutionConfig } from '../config.js';
import { createDisparadorEvolution } from '../evolution/disparador.js';
import { ensureLicense } from '../license.js';
import { logger } from '../logger.js';
import { validateSupabaseConnection } from '../supabase.js';

/** Disparos pela Evolution e pela UazAPI (individual + grupos). Retorna { stop } para o desligamento. */
export async function startEvolution() {
  const config = getEvolutionConfig();
  await ensureLicense('evolution');
  await validateSupabaseConnection();

  const disparador = createDisparadorEvolution(config);

  if (!config.evolutionBaseUrl) {
    logger.warn('EVOLUTION_BASE_URL/EVOLUTION_API_KEY não definidas — disparos só pela UazAPI');
  }
  logger.info('Worker Evolution iniciado', {
    intervalMs: config.intervalMs,
    baseUrl: config.evolutionBaseUrl || null,
  });

  const loop = async () => {
    try {
      await disparador.runTick(new Date());
    } catch (err) {
      logger.error('Erro no tick Evolution', {
        message: err instanceof Error ? err.message : String(err),
      });
    }
  };

  await loop();
  const timer = setInterval(loop, config.intervalMs);

  return {
    name: 'evolution',
    stop: async () => clearInterval(timer),
  };
}
