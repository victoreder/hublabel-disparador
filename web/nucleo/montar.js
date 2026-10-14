import { createSSRApp } from 'vue';
import './base.js';

/**
 * A marcação de toda tela já vem pronta no HTML (pré-renderizada no build, ver web/build.mjs).
 * Tela com estado reativo (ex.: asnn883b28d23dmifbudom) chama esta função para o Vue assumir a
 * marcação que já está na página (hidratação), sem montar tudo de novo.
 */
export function hidratarTela(componente) {
  const app = createSSRApp(componente);
  app.mount('#app');
  return app;
}
