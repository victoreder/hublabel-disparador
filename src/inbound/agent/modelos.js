/** Modelo usado quando o agente não tem modelo salvo (mesmo padrão da tela). */
export const MODELO_PADRAO_AGENTE = 'gpt-5-mini';

/**
 * Modelos retirados da tela → substituto na mesma faixa de créditos.
 * Agentes antigos que ainda têm esses modelos salvos passam a rodar (e a ser
 * cobrados) pelo substituto; o gpt-4.1-nano sai da API da OpenAI em 23/10/2026.
 */
const MODELOS_RETIRADOS = {
  'gpt-4.1-nano': 'gpt-5-nano',
  'gpt-4o-mini': 'gpt-6-luna',
  'gpt-4.1-mini': 'gpt-5-mini',
  'gpt-4.1': 'gpt-5',
  'gpt-4o': 'gpt-5',
};

/** Modelo efetivo do agente: troca modelos retirados e preenche o padrão. */
export function resolverModeloAgente(modeloRaw) {
  const modelo = String(modeloRaw || '').trim().toLowerCase();
  if (!modelo) return MODELO_PADRAO_AGENTE;
  return MODELOS_RETIRADOS[modelo] || modelo;
}
