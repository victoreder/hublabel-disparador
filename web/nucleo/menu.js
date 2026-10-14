/**
 * Funções do menu lateral que eram iguais em várias telas (o conversor, scripts/migrar-tela-vue.mjs,
 * troca a cópia da tela por estas quando o texto é idêntico). Os nomes que elas usam e não
 * declaram aqui (getCookie, setCookie, window.supabase) continuam vindo do window, como no HTML.
 */

/* global getCookie, setCookie */

export function navigateToPage(url) {
    window.location.href = url;
}

export async function verificarMostrarMenuAdmin() {
    const el = document.getElementById('menu-item-admin');
    if (!el || !window.supabase) return;
    try {
        const { data: { user } } = await window.supabase.auth.getUser();
        if (!user) return;
        const { data } = await window.supabase.from('SAAS_Usuarios').select('super_admin').eq('auth_user_id', user.id).limit(1);
        if (data && data.length > 0 && data[0].super_admin === true) {
            el.style.display = '';
        }
    } catch (e) { console.warn('Erro ao verificar super_admin:', e); }
}

// Aplicar ocultação de itens do menu conforme plano da conta (com cache em cookie)
export function normalizeMenuOcultarId(id) {
    const raw = String(id || '').trim().toLowerCase();
    if (!raw) return '';
    const aliasMap = {
        conexoes: 'conexoes',
        configuracoes: 'configuracoes',
        'agentes ia': 'agentes-ia',
        agentes_ia: 'agentes-ia',
        agentesia: 'agentes-ia'
    };
    return aliasMap[raw] || raw;
}

export function applyMenuOcultarClasses(ids) {
    if (!Array.isArray(ids)) return;
    const normalizedIds = [...new Set(ids.map(normalizeMenuOcultarId).filter(Boolean))];
    normalizedIds.forEach(id => document.body.classList.add('menu-oculta-' + id));
}

export async function initMenuOcultar() {
    const CACHE_KEY = 'menuOcultarCache';
    const TTL_MS = 30 * 60 * 1000;
    const cached = typeof getCookie === 'function' ? getCookie(CACHE_KEY) : null;
    if (cached) {
        try {
            const obj = JSON.parse(decodeURIComponent(cached));
            if (obj && Array.isArray(obj.arr) && obj.exp && Date.now() < obj.exp) {
                applyMenuOcultarClasses(obj.arr);
                return;
            }
        } catch (e) { /* cache inválido */ }
    }
    if (!window.supabase) return;
    try {
        const { data: { user } } = await window.supabase.auth.getUser();
        if (!user) return;
        const { data: usuario } = await window.supabase.from('SAAS_Usuarios').select('contaId').eq('auth_user_id', user.id).limit(1).maybeSingle();
        if (!usuario?.contaId) return;
        const { data: conta } = await window.supabase.from('SAAS_Contas').select('plano').eq('id', usuario.contaId).limit(1).maybeSingle();
        if (!conta?.plano) return;
        const { data: plano } = await window.supabase.from('SAAS_Planos').select('menu_ocultar').eq('id', conta.plano).limit(1).maybeSingle();
        const arr = Array.isArray(plano?.menu_ocultar) ? plano.menu_ocultar : [];
        const arrNormalized = [...new Set(arr.map(normalizeMenuOcultarId).filter(Boolean))];
        applyMenuOcultarClasses(arrNormalized);
        if (typeof setCookie === 'function') setCookie(CACHE_KEY, encodeURIComponent(JSON.stringify({arr: arrNormalized, exp: Date.now() + TTL_MS})), 1/48);
    } catch (e) { console.warn('initMenuOcultar:', e); }
}

export function clearMenuOcultarCache() {
    document.cookie = 'menuOcultarCache=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;';
}
