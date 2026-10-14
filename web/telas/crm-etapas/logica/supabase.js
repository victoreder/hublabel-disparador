// Importar Supabase via CDN ESM
import { createClient } from 'virtual:supabase-telas';

// Configuração do Supabase
const SUPABASE_URL = '__HUB_SUPABASE_URL__';
const SUPABASE_ANON_KEY = '__HUB_SUPABASE_ANON_KEY__';

// Criar cliente Supabase e disponibilizar globalmente
window.supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
    auth: {
        persistSession: true,
        autoRefreshToken: true,
        detectSessionInUrl: false
    }
});
window.dispatchEvent(new Event('supabase-ready'));
console.log('✅ Supabase inicializado globalmente');
