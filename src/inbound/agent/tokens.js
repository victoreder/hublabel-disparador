import { logger } from '../../logger.js';
import { addTokensUsuarioPorAgente } from '../../supabase.js';

/**
 * Multiplicador por modelo, proporcional ao preço da OpenAI com o gpt-5-mini
 * ($0.25 entrada / $2.00 saída por 1M tokens) valendo 1x. Quando entrada e
 * saída dão proporções diferentes, vale a maior — o crédito nunca fica abaixo
 * do custo. Ex.: gpt-6-sol ($2 / $10) → max(8x, 5x) = 8x.
 * Os gpt-4.x saíram da tela, mas seguem aqui: rodam nas tarefas internas (ex.: classificador).
 * Ordem importa: os nomes específicos vêm antes dos genéricos ('gpt-5-mini' antes de 'gpt-5').
 */
export function modelTokenMultiplier(modelRaw) {
  const model = String(modelRaw || '').toLowerCase();

  if (model.includes('gpt-6-sol')) return 8;
  if (model.includes('gpt-6-luna')) return 0.4;
  if (model.includes('gpt-5-pro')) return 60;
  if (model.includes('gpt-5-mini')) return 1;
  if (model.includes('gpt-5-nano')) return 0.2;
  if (model.includes('gpt-5')) return 5;
  if (model.includes('gpt-4.1-mini')) return 0.89;
  if (model.includes('gpt-4.1-nano')) return 0.22;
  if (model.includes('gpt-4.1')) return 4.44;
  if (model.includes('gpt-4o-mini')) return 0.33;
  if (model.includes('gpt-4o')) return 5.56;
  return 1;
}

/** Converte total de tokens OpenAI em créditos (1 casa decimal, mín. 0.1 se houve uso). */
export function computeTokenCredits(totalTokens, modelRaw) {
  const tokens = Number(totalTokens) || 0;
  if (tokens <= 0) return 0;

  let credits = (tokens / 1000) * modelTokenMultiplier(modelRaw);
  credits = Math.round(credits * 10) / 10;
  if (credits < 0.1) credits = 0.1;
  return credits;
}

export async function saveAgentTokenUsage(agenteId, totalTokens, modelRaw) {
  if (!agenteId) return null;

  const credits = computeTokenCredits(totalTokens, modelRaw);
  if (credits <= 0) return null;

  try {
    const resultado = await addTokensUsuarioPorAgente({
      id_agente: agenteId,
      qnt_tokens: credits,
    });

    if (resultado?.ok === false) {
      logger.warn('f_add_tokens_usuario_por_agente retornou erro', {
        agenteId,
        error: resultado.error,
      });
    } else {
      logger.info('Tokens IA registrados', {
        agenteId,
        totalTokens,
        credits,
        model: modelRaw,
      });
    }

    return resultado;
  } catch (error) {
    logger.warn('Falha ao registrar tokens IA', { agenteId, message: error.message });
    return null;
  }
}
