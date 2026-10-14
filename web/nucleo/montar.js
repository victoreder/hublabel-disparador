import { createApp } from 'vue';
import './base.css';

/** Monta o componente da tela em #app. */
export function montarTela(componente) {
  const app = createApp(componente);
  app.mount('#app');
  return app;
}
