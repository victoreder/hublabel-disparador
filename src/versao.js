/*
 * Versão da imagem e servidor de atualizações, gravados no build (scripts/build.mjs, via
 * esbuild --define). Rodando direto do código-fonte (npm start / testes) a versão é 'dev' e
 * não há servidor, então o aviso de atualização fica desligado.
 *
 * O sistema não tem mais bloqueio de licença: sobe sem LICENCA_EMAIL e sem consultar servidor.
 */

/* global __HUBLABEL_UPDATE_SERVER__, __HUBLABEL_VERSION__ */
const EMBEDDED_SERVER = typeof __HUBLABEL_UPDATE_SERVER__ === 'string' ? __HUBLABEL_UPDATE_SERVER__ : '';

/** Versão desta imagem (gravada no build; 'dev' rodando do código-fonte). */
export const APP_VERSION = typeof __HUBLABEL_VERSION__ === 'string' ? __HUBLABEL_VERSION__ : 'dev';

/** URL do servidor que publica as versões (aviso de atualização); '' se não configurado. */
export function updateServerUrl() {
  return EMBEDDED_SERVER.replace(/\/+$/, '');
}
