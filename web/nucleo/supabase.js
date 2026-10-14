import { createClient } from 'virtual:supabase-telas';

export const SUPABASE_URL = '__HUB_SUPABASE_URL__';
export const SUPABASE_ANON_KEY = '__HUB_SUPABASE_ANON_KEY__';

/**
 * Cliente do Supabase das telas (supabase-js 2.95.0 com o cache de sessão de
 * src/inbound/paginas/supabaseTelas.js). Cada tela passa as mesmas opções que usava no HTML.
 */
export function criarSupabase(opcoes) {
  return createClient(SUPABASE_URL, SUPABASE_ANON_KEY, opcoes);
}
