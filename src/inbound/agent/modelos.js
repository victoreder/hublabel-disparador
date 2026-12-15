/** Modelo usado quando o agente não tem modelo salvo (mesmo padrão da tela). */
export const MODELO_PADRAO_AGENTE = 'gpt-6-luna';

/**
 * Modelos retirados da tela → substituto que não cobra mais créditos que antes
 * (mesma faixa ou a imediatamente abaixo). Agentes antigos que ainda têm esses
 * modelos salvos passam a rodar (e a ser cobrados) pelo substituto.
 * Saídas da API da OpenAI: gpt-4.1-nano em 23/10/2026; gpt-5, gpt-5-mini,
 * gpt-5-nano e gpt-5-pro em 11/12/2026; gpt-4o, gpt-4o-mini, gpt-4.1 e
 * gpt-4.1-mini em 14/01/2027. O gpt-6-sol segue na API, mas o gpt-6.2-sol
 * tem o mesmo preço e o substitui na tela.
 */
const MODELOS_RETIRADOS = {
  'gpt-4.1-nano': 'gpt-6-luna',
  'gpt-4o-mini': 'gpt-6-luna',
  'gpt-4.1-mini': 'gpt-6-luna',
  'gpt-5-nano': 'gpt-6-luna',
  'gpt-5-mini': 'gpt-6-luna',
  'gpt-4.1': 'gpt-6.1-terra',
  'gpt-4o': 'gpt-6.1-terra',
  'gpt-5': 'gpt-6.1-terra',
  'gpt-6-sol': 'gpt-6.2-sol',
  'gpt-5-pro': 'gpt-6.3-astra',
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
 * com tools vai com reasoning_effort 'none' (o gpt-6.2-sol e o gpt-6.3-astra
 * recusam 'none' e ficam fora). Modelos que recusarem do mesmo
 * jeito em produção entram aqui sozinhos (ver marcarSemRaciocinioComTools).
 */
const SEM_RACIOCINIO_COM_TOOLS = new Set(['gpt-6-luna', 'gpt-6-sol', 'gpt-6.1-terra']);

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
