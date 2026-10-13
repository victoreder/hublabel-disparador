import vm from 'node:vm';
import autoprefixer from 'autoprefixer';
import postcss from 'postcss';
import tailwindcss from 'tailwindcss';

/**
 * Tailwind compilado no servidor no lugar do cdn.tailwindcss.com, que compilava o
 * CSS no navegador a cada carregamento e a cada mudança de classe na tela.
 *
 * Compila com a mesma versão do Tailwind (3.4) e a mesma config da tela, já com a
 * personalização aplicada (a config usa a cor do cliente), e o resultado vai no mesmo
 * lugar onde o CDN colocava o <style>: no fim do <head>. O CDN só gera as classes que
 * estão no DOM; aqui entram todas as que aparecem no arquivo (inclusive em strings do
 * JS), o que dá o mesmo visual.
 */

export const TAILWIND_CDN_RE = /<script\s+src="https:\/\/cdn\.tailwindcss\.com"\s*><\/script>\s*/;

export function usaTailwindCdn(html) {
  return TAILWIND_CDN_RE.test(html);
}

/** Objeto de `tailwind.config = {...}` do script inline da tela ({} se não houver). */
export function extrairConfigTailwind(html) {
  for (const [, fonte] of html.matchAll(/<script>([\s\S]*?)<\/script>/g)) {
    if (!/^\s*tailwind\.config\s*=/.test(fonte)) continue;
    const sandbox = { tailwind: {} };
    vm.runInNewContext(fonte, sandbox, { timeout: 1000 });
    return sandbox.tailwind.config ?? {};
  }
  return {};
}

/** CSS que o CDN geraria para esta tela (html já com os placeholders trocados). */
export async function compilarTailwind(html) {
  const config = extrairConfigTailwind(html);
  const result = await postcss([
    tailwindcss({ ...config, content: [{ raw: html, extension: 'html' }] }),
    autoprefixer({ remove: false }),
  ]).process('@tailwind base;@tailwind components;@tailwind utilities;', { from: undefined });
  return result.css;
}
