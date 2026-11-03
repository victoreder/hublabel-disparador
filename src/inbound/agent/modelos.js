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

/**
 * Modelos que, em /v1/chat/completions, recusam tools junto com raciocínio
 * ("Function tools with reasoning_effort are not supported"). Nesses, o turno
 * com tools vai com reasoning_effort 'none'. Modelos que recusarem do mesmo
 * jeito em produção entram aqui sozinhos (ver marcarSemRaciocinioComTools).
 */
const SEM_RACIOCINIO_COM_TOOLS = new Set(['gpt-6-luna']);

export function exigeRaciocinioNoneComTools(model) {
  return SEM_RACIOCINIO_COM_TOOLS.has(String(model || '').trim().toLowerCase());
}

export function marcarSemRaciocinioComTools(model) {
  const m = String(model || '').trim().toLowerCase();
  if (!m || SEM_RACIOCINIO_COM_TOOLS.has(m)) return false;
  SEM_RACIOCINIO_COM_TOOLS.add(m);
  return true;
}

/** Erro da OpenAI de tools + reasoning_effort no chat/completions. */
export function isErroRaciocinioComTools(message) {
  const msg = String(message || '');
  return /reasoning_effort/i.test(msg) && /tools/i.test(msg) && /not supported/i.test(msg);
}
