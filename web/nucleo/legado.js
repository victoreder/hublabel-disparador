/**
 * Ponte para o código que veio dos <script> do HTML antigo.
 *
 * Num <script> comum, as funções e variáveis do nível de cima são globais: os atributos
 * onclick="..." (inclusive os montados em strings de HTML) e os outros scripts da tela usam
 * esses nomes diretamente. Num módulo elas não são. `exporNoWindow` coloca no window um
 * acesso a cada nome (leitura e escrita vão para a variável do módulo), com o mesmo efeito
 * do script antigo: `window.nome = outraFuncao` troca a função usada pelo resto do código.
 */
export function exporNoWindow(acessos) {
  for (const [nome, descritor] of Object.entries(Object.getOwnPropertyDescriptors(acessos))) {
    try {
      Object.defineProperty(window, nome, {
        get: descritor.get,
        set: descritor.set,
        configurable: true,
        enumerable: true,
      });
    } catch (error) {
      console.warn(`[telas] não foi possível expor ${nome} no window`, error);
    }
  }
}

/**
 * Variáveis que o script antigo criava sem declarar (`x = 1` sem let/var): num script comum
 * viram propriedades do window; num módulo a atribuição daria erro. Cria a propriedade antes.
 */
export function globaisImplicitas(...nomes) {
  for (const nome of nomes) {
    if (!(nome in window)) window[nome] = undefined;
  }
}

/**
 * O <script> comum rodava no meio da leitura do HTML: `document.readyState` era 'loading' e o
 * código esperava o DOMContentLoaded. O módulo roda com o documento já lido; entre
 * `documentoCarregando()` e `documentoCarregado()` a tela vê 'loading', como antes.
 */
export function documentoCarregando() {
  try {
    Object.defineProperty(document, 'readyState', { configurable: true, get: () => 'loading' });
  } catch (error) {
    console.warn('[telas] readyState', error);
  }
}

export function documentoCarregado() {
  delete document.readyState;
}
