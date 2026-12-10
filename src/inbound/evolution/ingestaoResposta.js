/**
 * Resposta HTTP do webhook quando f_ingestao_mensagem devolve { ok: false }.
 *
 * A função SQL captura qualquer erro (EXCEPTION WHEN OTHERS) e devolve ok:false. Responder 200
 * nesses casos fazia a Evolution/UazAPI dar a entrega por concluída e a mensagem nunca entrava no
 * CRM. Só os erros de validação do payload são definitivos; o resto (timeout, deadlock, lock,
 * conexão com o banco...) volta como 503 para o provedor reenviar — a ingestão é idempotente
 * (índice único conversa + messageEvolutionId), então reenvio não duplica.
 */
const ERROS_DEFINITIVOS = [
  'conexaoid é obrigatório',
  'telefone é obrigatório',
  'tipomensagem é obrigatório',
  'conexaoid inválido ou sem conta vinculada',
];

export function erroIngestaoDefinitivo(resultado) {
  const msg = String(resultado?.error ?? '').trim().toLowerCase();
  return ERROS_DEFINITIVOS.some((e) => msg.startsWith(e));
}

export function respostaErroIngestao(resultado) {
  if (erroIngestaoDefinitivo(resultado)) return { status: 200, body: resultado };
  return { status: 503, body: { ...resultado, retry: true } };
}
