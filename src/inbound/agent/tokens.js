import { logger } from '../../logger.js';
import { addTokensUsuarioPorAgente } from '../../supabase.js';

/**
 * Multiplicador por modelo, proporcional ao preço da OpenAI (por 1M tokens) com a
 * referência 1x = $0.25 entrada / $2.00 saída (o antigo gpt-5-mini). Quando entrada
 * e saída dão proporções diferentes, vale a maior — o crédito nunca fica abaixo do
 * custo. Ex.: gpt-6.1-terra ($1 / $5) → max(4x, 2.5x) = 4x.
 * Modelos fora da tela seguem aqui: agentes antigos, tarefas internas (ex.:
 * classificador com gpt-4o-mini) e a geração de e-mail/página.
 * Ordem importa: os nomes específicos vêm antes dos genéricos ('gpt-5.4-mini' antes de 'gpt-5.4').
 */
const MULTIPLICADORES = [
  // GPT-6 (atuais)
  ['gpt-6.3-astra', 32], // $8 / $40
  ['gpt-6.2-astra', 32], // $8 / $40
  ['gpt-6-astra', 40], // $10 / $50
  ['gpt-6.2-sol', 8], // $2 / $10
  ['gpt-6.1-sol', 8], // $2 / $10
  ['gpt-6-sol', 8], // $2 / $10
  ['gpt-6.1-terra', 4], // $1 / $5
  ['gpt-6-luna', 0.4], // $0.10 / $0.50
  // GPT-5.x
  ['gpt-5.6-sol', 20], // $5 / $30
  ['gpt-5.6-terra', 8], // $2 / $12
  ['gpt-5.6-luna', 0.8], // $0.20 / $1.20
  ['gpt-5.5-pro', 120], // $30 / $180
  ['gpt-5.5', 20], // $5 / $30
  ['gpt-5.4-pro', 120], // $30 / $180
  ['gpt-5.4-mini', 3], // $0.75 / $4.50
  ['gpt-5.4-nano', 0.8], // $0.20 / $1.25
  ['gpt-5.4', 10], // $2.50 / $15
  ['gpt-5.3-codex', 7], // $1.75 / $14
  ['gpt-5.2-pro', 84], // $21 / $168
  ['gpt-5.2', 7], // $1.75 / $14
  ['gpt-5.1', 5], // $1.25 / $10
  // Saíram da API em 11/12/2026 (ficam para registros antigos)
  ['gpt-5-pro', 60],
  ['gpt-5-mini', 1],
  ['gpt-5-nano', 0.2],
  ['gpt-5', 5],
  // GPT-4.x (saem da API em 14/01/2027; ainda usados em tarefas internas)
  ['gpt-4.1-mini', 0.89],
  ['gpt-4.1-nano', 0.22],
  ['gpt-4.1', 4.44],
  ['gpt-4o-mini', 0.33],
  ['gpt-4o', 5.56],
];

export function modelTokenMultiplier(modelRaw) {
  const model = String(modelRaw || '').toLowerCase();
  const achado = MULTIPLICADORES.find(([nome]) => model.includes(nome));
  return achado ? achado[1] : 1;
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
