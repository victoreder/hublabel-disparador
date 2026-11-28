import { APP_VERSION, updateServerUrl } from './versao.js';
import { logger } from './logger.js';

/*
 * Aviso de atualização (igual ao n8n): o sistema não se atualiza sozinho, só pergunta ao
 * servidor de atualizações qual é a última versão publicada e mostra o aviso ao super admin.
 * A atualização em si é o setup rodado de novo na VPS (painel admin → aba Atualizações).
 */

const INTERVALO_MS = 6 * 60 * 60 * 1000;
const TIMEOUT_MS = 15_000;
// Abrir a aba Atualizações do painel admin consulta de novo se a última consulta tem mais
// que isso, em vez de esperar a verificação automática (6 h).
const NOVA_TENTATIVA_MS = 60_000;

let estado = { ultima: null, novidades: [], verificadoEm: null, erro: null };
let ultimaTentativa = 0;
let emAndamento = null;
let timer = null;

/** Compara "1.0.57" com "1.0.9" numericamente. Negativo se a < b. */
export function compararVersoes(a, b) {
  const pa = String(a).split('.').map(Number);
  const pb = String(b).split('.').map(Number);
  for (let i = 0; i < Math.max(pa.length, pb.length); i += 1) {
    const d = (pa[i] || 0) - (pb[i] || 0);
    if (d) return d;
  }
  return 0;
}

/** Versão instalada, última publicada e o que mudou entre elas. */
export function statusAtualizacao() {
  const atual = APP_VERSION;
  const ultima = estado.ultima;
  const disponivel = Boolean(ultima && /^\d/.test(atual) && compararVersoes(ultima.versao, atual) > 0);
  return {
    atual,
    ultima: ultima?.versao ?? null,
    disponivel,
    novidades: disponivel ? estado.novidades : [],
    verificadoEm: estado.verificadoEm,
    erro: estado.erro,
  };
}

/** Como statusAtualizacao, mas consulta o servidor de novo se a última consulta tem mais de 1 min. */
export async function statusAtualizacaoRecente() {
  if (updateServerUrl() && Date.now() - ultimaTentativa > NOVA_TENTATIVA_MS) {
    await verificar();
  }
  return statusAtualizacao();
}

function verificar() {
  emAndamento ??= consultar().finally(() => {
    emAndamento = null;
  });
  return emAndamento;
}

async function consultar() {
  const servidor = updateServerUrl();
  if (!servidor) return;
  ultimaTentativa = Date.now();
  try {
    const res = await fetch(`${servidor}/v1/versao?atual=${encodeURIComponent(APP_VERSION)}`, {
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
    if (res.status === 404) throw new Error('servidor de atualizações sem a rota de versões (atualize a stack dele)');
    if (res.status === 503) throw new Error('servidor de atualizações não conseguiu ler as versões (o 002_versoes.sql foi rodado?)');
    if (!res.ok) throw new Error(`servidor de atualizações respondeu HTTP ${res.status}`);
    const body = await res.json();
    estado = {
      ultima: body.ultima ?? null,
      novidades: Array.isArray(body.novidades) ? body.novidades : [],
      verificadoEm: new Date().toISOString(),
      erro: body.ultima ? null : 'nenhuma versão publicada ainda no servidor de atualizações',
    };
    const status = statusAtualizacao();
    if (status.disponivel) logger.info('Nova versão disponível', { atual: status.atual, ultima: status.ultima });
  } catch (error) {
    // Só um aviso: sem resposta, a tela simplesmente não mostra nada.
    estado = { ...estado, erro: error.name === 'TimeoutError' ? 'servidor de atualizações sem resposta' : error.message };
    logger.warn('[atualizacao] não foi possível verificar a última versão', { message: estado.erro });
  }
}

/** Verifica na subida e a cada 6 h. Rodando do código-fonte (sem servidor embutido) não faz nada. */
export function iniciarVerificacaoAtualizacao() {
  if (timer || !updateServerUrl()) return;
  verificar();
  timer = setInterval(verificar, INTERVALO_MS);
  timer.unref();
}
