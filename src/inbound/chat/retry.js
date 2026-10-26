import { classifyEvolutionError, EvolutionError } from '../../evolution/client.js';
import { logger } from '../../logger.js';
import { classifyUazapiError, UazapiError } from '../../uazapi/client.js';

/** Esperas entre tentativas (ms): 3 tentativas no total. */
export const ESPERAS_RETRY_ENVIO_MS = [1500, 4000];

/**
 * Quedas transitórias do WebSocket da Evolution/UazAPI ("Connection Closed", HTTP 500/503)
 * voltam em segundos com a mesma conexão. 504 fica de fora: o provedor pode ter enviado e
 * só a resposta se perdeu, e repetir duplicaria a mensagem para o cliente.
 */
export function isFalhaTransitoriaEnvio(error) {
  if (error instanceof EvolutionError || error instanceof UazapiError) {
    const kind =
      error instanceof UazapiError ? classifyUazapiError(error) : classifyEvolutionError(error);
    return kind === 'connectionClosed' || kind === 'retryable' || kind === 'offline';
  }
  // fetch() sem resposta (servidor da API fora do ar / conexão recusada).
  return error instanceof TypeError && /fetch failed/i.test(error.message);
}

const esperar = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

export async function comRetryEnvio(enviar, { contexto = {}, esperas = ESPERAS_RETRY_ENVIO_MS } = {}) {
  for (let tentativa = 1; ; tentativa += 1) {
    try {
      return await enviar();
    } catch (error) {
      const espera = esperas[tentativa - 1];
      if (espera === undefined || !isFalhaTransitoriaEnvio(error)) throw error;

      logger.warn('[chat-envio] falha transitoria, tentando de novo', {
        ...contexto,
        tentativa,
        proximaEmMs: espera,
        status: error?.status ?? null,
        message: error instanceof Error ? error.message : String(error),
      });
      await esperar(espera);
    }
  }
}
