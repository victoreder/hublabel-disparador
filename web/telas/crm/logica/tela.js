import { exporNoWindow } from '@/nucleo/legado.js';
import { navigateToPage, verificarMostrarMenuAdmin, normalizeMenuOcultarId, applyMenuOcultarClasses, initMenuOcultar, clearMenuOcultarCache } from '@/nucleo/menu.js';
import { getCookie, setCookie } from '@/nucleo/cookies.js';

// Nomes globais do script antigo (usados em onclick="..." e por outros scripts da tela).
exporNoWindow({
    get getCriarQuadroModo() { return getCriarQuadroModo; }, set getCriarQuadroModo(v) { getCriarQuadroModo = v; },
    get atualizarCriarQuadroModoUI() { return atualizarCriarQuadroModoUI; }, set atualizarCriarQuadroModoUI(v) { atualizarCriarQuadroModoUI = v; },
    get atualizarPreviewModeloQuadro() { return atualizarPreviewModeloQuadro; }, set atualizarPreviewModeloQuadro(v) { atualizarPreviewModeloQuadro = v; },
    get carregarModelosCrmSelect() { return carregarModelosCrmSelect; }, set carregarModelosCrmSelect(v) { carregarModelosCrmSelect = v; },
    get getCookie() { return getCookie; },
    get obterUserIdComStatus() { return obterUserIdComStatus; }, set obterUserIdComStatus(v) { obterUserIdComStatus = v; },
    get getSecureUserId() { return getSecureUserId; }, set getSecureUserId(v) { getSecureUserId = v; },
    get logoutAndRedirectAcessoBloqueado() { return logoutAndRedirectAcessoBloqueado; }, set logoutAndRedirectAcessoBloqueado(v) { logoutAndRedirectAcessoBloqueado = v; },
    get carregarVersao() { return carregarVersao; }, set carregarVersao(v) { carregarVersao = v; },
    get checkAuth() { return checkAuth; }, set checkAuth(v) { checkAuth = v; },
    get navigateToPage() { return navigateToPage; },
    get logout() { return logout; }, set logout(v) { logout = v; },
    get showToast() { return showToast; }, set showToast(v) { showToast = v; },
    get inicializarSeletorIcones() { return inicializarSeletorIcones; }, set inicializarSeletorIcones(v) { inicializarSeletorIcones = v; },
    get abrirModalCriarQuadro() { return abrirModalCriarQuadro; }, set abrirModalCriarQuadro(v) { abrirModalCriarQuadro = v; },
    get fecharModalCriarQuadro() { return fecharModalCriarQuadro; }, set fecharModalCriarQuadro(v) { fecharModalCriarQuadro = v; },
    get inicializarSeletorIconesEdicao() { return inicializarSeletorIconesEdicao; }, set inicializarSeletorIconesEdicao(v) { inicializarSeletorIconesEdicao = v; },
    get abrirModalEditarQuadro() { return abrirModalEditarQuadro; }, set abrirModalEditarQuadro(v) { abrirModalEditarQuadro = v; },
    get fecharModalEditarQuadro() { return fecharModalEditarQuadro; }, set fecharModalEditarQuadro(v) { fecharModalEditarQuadro = v; },
    get salvarEdicaoQuadro() { return salvarEdicaoQuadro; }, set salvarEdicaoQuadro(v) { salvarEdicaoQuadro = v; },
    get abrirModalExcluirQuadro() { return abrirModalExcluirQuadro; }, set abrirModalExcluirQuadro(v) { abrirModalExcluirQuadro = v; },
    get fecharModalExcluirQuadro() { return fecharModalExcluirQuadro; }, set fecharModalExcluirQuadro(v) { fecharModalExcluirQuadro = v; },
    get confirmarExcluirQuadro() { return confirmarExcluirQuadro; }, set confirmarExcluirQuadro(v) { confirmarExcluirQuadro = v; },
    get carregarQuadros() { return carregarQuadros; }, set carregarQuadros(v) { carregarQuadros = v; },
    get obterLimiteQuadrosPlano() { return obterLimiteQuadrosPlano; }, set obterLimiteQuadrosPlano(v) { obterLimiteQuadrosPlano = v; },
    get formatarData() { return formatarData; }, set formatarData(v) { formatarData = v; },
    get formatarValor() { return formatarValor; }, set formatarValor(v) { formatarValor = v; },
    get normalizarIconeKey() { return normalizarIconeKey; }, set normalizarIconeKey(v) { normalizarIconeKey = v; },
    get aplicarMetricasCrmUI() { return aplicarMetricasCrmUI; }, set aplicarMetricasCrmUI(v) { aplicarMetricasCrmUI = v; },
    get carregarMetricasCrm() { return carregarMetricasCrm; }, set carregarMetricasCrm(v) { carregarMetricasCrm = v; },
    get aplicarFiltrosOrdenacao() { return aplicarFiltrosOrdenacao; }, set aplicarFiltrosOrdenacao(v) { aplicarFiltrosOrdenacao = v; },
    get fecharMenusQuadroCard() { return fecharMenusQuadroCard; }, set fecharMenusQuadroCard(v) { fecharMenusQuadroCard = v; },
    get abrirMenuQuadroCard() { return abrirMenuQuadroCard; }, set abrirMenuQuadroCard(v) { abrirMenuQuadroCard = v; },
    get renderizarQuadros() { return renderizarQuadros; }, set renderizarQuadros(v) { renderizarQuadros = v; },
    get criarQuadro() { return criarQuadro; }, set criarQuadro(v) { criarQuadro = v; },
    get toggleMobileMenu() { return toggleMobileMenu; }, set toggleMobileMenu(v) { toggleMobileMenu = v; },
    get closeMobileMenu() { return closeMobileMenu; }, set closeMobileMenu(v) { closeMobileMenu = v; },
    get initPage() { return initPage; }, set initPage(v) { initPage = v; },
    get initDarkMode() { return initDarkMode; }, set initDarkMode(v) { initDarkMode = v; },
    get applyTheme() { return applyTheme; }, set applyTheme(v) { applyTheme = v; },
    get setCookie() { return setCookie; },
    get verificarMostrarMenuAdmin() { return verificarMostrarMenuAdmin; },
    get normalizeMenuOcultarId() { return normalizeMenuOcultarId; },
    get applyMenuOcultarClasses() { return applyMenuOcultarClasses; },
    get initMenuOcultar() { return initMenuOcultar; },
    get clearMenuOcultarCache() { return clearMenuOcultarCache; },
});
// ===== MAPEAMENTO DE ÍCONES =====
const iconMap = {
    'vendas': {
        name: 'Vendas',
        svg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"></polyline><polyline points="17 6 23 6 23 12"></polyline></svg>'
    },
    'clientes': {
        name: 'Clientes',
        svg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M23 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path></svg>'
    },
    'projetos': {
        name: 'Projetos',
        svg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14,2 14,8 20,8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line><polyline points="10,9 9,9 8,9"></polyline></svg>'
    },
    'tarefas': {
        name: 'Tarefas',
        svg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="9 11 12 14 22 4"></polyline><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"></path></svg>'
    },
    'financeiro': {
        name: 'Financeiro',
        svg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="12" y1="1" x2="12" y2="23"></line><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path></svg>'
    },
    'grafico': {
        name: 'Gráfico',
        svg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="20" x2="18" y2="10"></line><line x1="12" y1="20" x2="12" y2="4"></line><line x1="6" y1="20" x2="6" y2="14"></line></svg>'
    },
    'calendario': {
        name: 'Calendário',
        svg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>'
    },
    'meta': {
        name: 'Meta',
        svg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>'
    },
    'relatorio': {
        name: 'Relatorio',
        svg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14,2 14,8 20,8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line></svg>'
    },
    'negociacao': {
        name: 'Negociação',
        svg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path><line x1="9" y1="9" x2="15" y2="9"></line><line x1="9" y1="13" x2="13" y2="13"></line></svg>'
    }
};

let selectedIcon = null;
window.limiteQuadrosAtingido = false;
let modelosCrmCache = [];

function getCriarQuadroModo() {
    const r = document.querySelector('input[name="criarQuadroModo"]:checked');
    return r ? r.value : 'branco';
}

function atualizarCriarQuadroModoUI() {
    const modo = getCriarQuadroModo();
    const modeloWrap = document.getElementById('criarQuadroModeloWrap');
    const extrasWrap = document.getElementById('criarQuadroCamposExtrasWrap');
    const fromModelo = modo === 'modelo';
    document.querySelectorAll('.cq-modo-card').forEach(card => {
        const input = card.querySelector('input[type="radio"]');
        card.classList.toggle('is-selected', !!(input && input.checked));
    });
    if (modeloWrap) modeloWrap.hidden = !fromModelo;
    if (extrasWrap) extrasWrap.hidden = fromModelo;
    const subtitle = document.getElementById('criarQuadroModalSubtitle');
    if (subtitle) {
        subtitle.textContent = fromModelo
            ? 'Escolha um modelo pronto e dê um nome ao quadro. As etapas serão criadas automaticamente.'
            : 'Defina nome, descrição e visual do seu funil de vendas.';
    }
    const btnLabel = document.querySelector('#btnCriarQuadro .cq-btn-label');
    if (btnLabel) btnLabel.textContent = fromModelo ? 'Criar a partir do modelo' : 'Criar quadro';
    if (fromModelo) atualizarPreviewModeloQuadro();
}

function atualizarPreviewModeloQuadro() {
    const sel = document.getElementById('modeloQuadroSelect');
    const preview = document.getElementById('modeloQuadroPreview');
    if (!sel || !preview) return;
    const id = Number(sel.value);
    const m = modelosCrmCache.find(x => Number(x.id) === id);
    if (!m || !m.etapasNomes || !m.etapasNomes.length) {
        preview.hidden = true;
        preview.textContent = '';
        return;
    }
    const fluxo = m.etapasNomes.slice(0, 8).join(' → ');
    const sufixo = m.etapasNomes.length > 8 ? ' …' : '';
    preview.textContent = m.etapasNomes.length + ' etapas: ' + fluxo + sufixo;
    preview.hidden = false;
}

async function carregarModelosCrmSelect() {
    const sel = document.getElementById('modeloQuadroSelect');
    if (!sel || !window.supabase) return;
    sel.innerHTML = '<option value="">Carregando...</option>';
    try {
        const { data: modelos, error } = await window.supabase
            .from('SAAS_Modelos')
            .select('id, nome')
            .eq('tipo', 'crm')
            .order('nome', { ascending: true });
        if (error) throw error;
        const ids = (modelos || []).map(m => m.id);
        const etapasByModelo = {};
        if (ids.length) {
            const { data: etapas, error: errE } = await window.supabase
                .from('SAAS_Modelos_Etapas')
                .select('modeloId, nome, ordem')
                .in('modeloId', ids)
                .order('ordem', { ascending: true });
            if (!errE && etapas) {
                etapas.forEach(e => {
                    if (!etapasByModelo[e.modeloId]) etapasByModelo[e.modeloId] = [];
                    etapasByModelo[e.modeloId].push(e.nome || 'Etapa');
                });
            }
        }
        modelosCrmCache = (modelos || []).map(m => ({
            id: m.id,
            nome: m.nome,
            etapasNomes: etapasByModelo[m.id] || []
        }));
        if (!modelosCrmCache.length) {
            sel.innerHTML = '<option value="">Nenhum modelo disponível</option>';
            return;
        }
        sel.innerHTML = '<option value="">Selecione um modelo</option>' +
            modelosCrmCache.map(m => {
                const q = (m.etapasNomes || []).length;
                const suffix = q ? ' (' + q + ' etapas)' : '';
                return '<option value="' + m.id + '">' + (m.nome || 'Modelo ' + m.id) + suffix + '</option>';
            }).join('');
        if (getCriarQuadroModo() === 'modelo') atualizarPreviewModeloQuadro();
    } catch (e) {
        console.error('Erro ao carregar modelos CRM:', e);
        sel.innerHTML = '<option value="">Erro ao carregar modelos</option>';
    }
}

// ===== FUNÇÕES DE AUTENTICAÇÃO =====
// getCookie: declarada de novo mais abaixo (no script antigo já valia a última).

// Flag global para indicar que o status está bloqueado (evita toasts)
let statusBloqueado = false;

// Função padrao para obter contaId e verificar status (padrao dashboard/chat)
async function obterUserIdComStatus() {
    let contaId = null;
    if (window.supabase) {
        try {
            const { data: { user }, error: userError } = await window.supabase.auth.getUser();
            if (!userError && user && user.id) {
                const { data: usuarioData, error: usuarioError } = await window.supabase
                    .from('SAAS_Usuarios')
                    .select('contaId, SAAS_Contas(status)')
                    .eq('auth_user_id', user.id)
                    .single();
                if (!usuarioError && usuarioData && usuarioData.contaId) {
                    const status = usuarioData?.SAAS_Contas?.status;
                    if (status === false) {
                        // Redirecionar imediatamente (nao aguardar)
                        logoutAndRedirectAcessoBloqueado();
                        // Lançar erro especial que será ignorado nos catch blocks
                        throw new Error('STATUS_BLOQUEADO');
                    }
                    contaId = usuarioData.contaId;
                    setCookie('userId', contaId, 7);
                }
            }
        } catch (error) {
            // Se for erro de status bloqueado, re-lançar
            if (error.message === 'STATUS_BLOQUEADO') {
                throw error;
            }
            console.error('Erro ao obter usuário do Supabase:', error);
        }
    }
    if (!contaId) {
        const cookieUserId = getCookie('userId');
        if (cookieUserId && /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(cookieUserId)) {
            contaId = cookieUserId;
        }
    }
    return contaId;
}

function getSecureUserId() {
    const contaId = getCookie('userId');
    if (contaId && /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(contaId)) {
        return contaId;
    }
    return null;
}

function logoutAndRedirectAcessoBloqueado() {
    // Marcar flag imediatamente para evitar toasts
    statusBloqueado = true;
    
    // Limpar dados imediatamente
    document.cookie = 'userId=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;';
    document.cookie = 'idLista=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;';
    document.cookie = 'idConexao=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;';
    document.cookie = 'idDisparo=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;';
    if (typeof clearMenuOcultarCache === 'function') clearMenuOcultarCache();
    sessionStorage.clear();
    localStorage.clear();
    
    // Redirecionar imediatamente (nao aguardar signOut)
    window.location.replace('__HUB_BACK_URL__/acesso-bloqueado');
    
    // Fazer signOut em background (nao bloqueia o redirecionamento)
    if (window.supabase) {
        window.supabase.auth.signOut().catch(() => {
            // Ignorar erros no signOut
        });
    }
}

async function carregarVersao() {
    // Versão da imagem instalada: o servidor já escreve no HTML (render.js).
}

async function checkAuth() {
    if (!window.supabase) {
        window.location.replace('__HUB_BACK_URL__/login');
        return null;
    }
    const { data: { session }, error: sessionError } = await window.supabase.auth.getSession();
    if (sessionError || !session || !session.access_token) {
        window.location.replace('__HUB_BACK_URL__/login');
        return null;
    }
    let contaId;
    try {
        contaId = await obterUserIdComStatus();
    } catch (error) {
        if (error.message === 'STATUS_BLOQUEADO') {
            return null; // Ja foi redirecionado
        }
        throw error;
    }
    if (!contaId) {
        window.location.replace('__HUB_BACK_URL__/login');
        return null;
    }
    return contaId;
}

// navigateToPage: web/nucleo/menu.js

async function logout() {
    console.log('🚪 Iniciando logout...');
    
    try {
        // Fazer logout do Supabase Auth
        if (window.supabase) {
            const { error } = await window.supabase.auth.signOut();
            if (error) {
                console.error('Erro ao fazer logout do Supabase:', error);
            } else {
                console.log('✅ Logout do Supabase realizado com sucesso');
            }
        }
    } catch (error) {
        console.error('Erro ao fazer logout:', error);
    }
    
    // Limpar cookies
    document.cookie = 'userId=;expires=Thu, 01 Jan 1970 00:00:00 UTC;path=/;';
    
    // Limpar sessionStorage e localStorage
    sessionStorage.clear();
    localStorage.clear();
    
    // Redirecionar para pagina de login
    window.location.href = '__HUB_BACK_URL__/login';
}

// ===== FUNÇÕES DE TOAST =====
function showToast(message, type = 'info') {
    if (typeof statusBloqueado !== 'undefined' && statusBloqueado) {
        return;
    }
    const toastContainer = document.getElementById('toastContainer');
    if (!toastContainer) return;
    const cleanMessage = String(message || '').replace(/^(\u2705|\u274C|\u2139\uFE0F?|\u26A0\uFE0F?)\s*/, '');
    const safeType = type === 'success' || type === 'error' ? type : 'info';
    const toast = document.createElement('div');
    toast.className = 'toast-notification ' + safeType;
    toast.setAttribute('role', safeType === 'error' ? 'alert' : 'status');
    toast.setAttribute('aria-live', safeType === 'error' ? 'assertive' : 'polite');
    const messageSpan = document.createElement('span');
    messageSpan.className = 'toast-message';
    messageSpan.textContent = cleanMessage;
    toast.appendChild(messageSpan);
    toastContainer.appendChild(toast);
    setTimeout(() => {
        toast.classList.add('show');
    }, 100);
    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => {
            if (toast.parentNode) toast.parentNode.removeChild(toast);
        }, 300);
    }, 5000);
}

// ===== FUNÇÕES DO MODAL =====
function inicializarSeletorIcones() {
    const iconSelector = document.getElementById('iconSelector');
    iconSelector.innerHTML = '';
    selectedIcon = null;

    Object.keys(iconMap).forEach(iconKey => {
        const icon = iconMap[iconKey];
        const iconOption = document.createElement('div');
        iconOption.className = 'icon-option';
        iconOption.dataset.iconKey = iconKey;
        iconOption.innerHTML = icon.svg;
        iconOption.addEventListener('click', () => {
            // Remover selecao anterior
            document.querySelectorAll('.icon-option').forEach(opt => {
                opt.classList.remove('selected');
            });
            // Selecionar novo ícone
            iconOption.classList.add('selected');
            selectedIcon = iconKey;
        });
        iconSelector.appendChild(iconOption);
    });
}

function abrirModalCriarQuadro() {
    if (window.limiteQuadrosAtingido) {
        showToast('Nao e possivel criar quadro: limite do plano atingido.', 'info');
        return;
    }
    const modal = document.getElementById('criarQuadroModal');
    const nomeInput = document.getElementById('nomeQuadroInput');
    const descricaoInput = document.getElementById('descricaoQuadroInput');
    const corInput = document.getElementById('corQuadroInput');
    const modoBranco = document.querySelector('input[name="criarQuadroModo"][value="branco"]');
    const modeloSel = document.getElementById('modeloQuadroSelect');
    
    nomeInput.value = '';
    descricaoInput.value = '';
    corInput.value = '#__HUB_COR__';
    selectedIcon = null;
    if (modoBranco) modoBranco.checked = true;
    if (modeloSel) modeloSel.value = '';
    const preview = document.getElementById('modeloQuadroPreview');
    if (preview) preview.hidden = true;
    atualizarCriarQuadroModoUI();
    carregarModelosCrmSelect();
    inicializarSeletorIcones();
    modal.classList.add('show');
    setTimeout(() => nomeInput?.focus(), 100);
}

function fecharModalCriarQuadro() {
    const modal = document.getElementById('criarQuadroModal');
    modal.classList.remove('show');
}

// ===== VARIÁVEIS DE EDIÇÃO =====
let quadroEditandoId = null;
let selectedIconEdit = null;

// ===== FUNÇÕES DE EDIÇÃO =====
function inicializarSeletorIconesEdicao() {
    const iconSelector = document.getElementById('editarIconSelector');
    iconSelector.innerHTML = '';
    selectedIconEdit = null;

    Object.keys(iconMap).forEach(key => {
        const icon = iconMap[key];
        const iconOption = document.createElement('div');
        iconOption.className = 'icon-option';
        iconOption.onclick = () => {
            document.querySelectorAll('#editarIconSelector .icon-option').forEach(opt => opt.classList.remove('selected'));
            iconOption.classList.add('selected');
            selectedIconEdit = key;
        };
        iconOption.innerHTML = icon.svg;
        iconSelector.appendChild(iconOption);
    });
}

function abrirModalEditarQuadro(quadro) {
    quadroEditandoId = quadro.id;
    const modal = document.getElementById('editarQuadroModal');
    const nomeInput = document.getElementById('editarNomeQuadroInput');
    const descricaoInput = document.getElementById('editarDescricaoQuadroInput');
    const corInput = document.getElementById('editarCorQuadroInput');

    // Preenche os campos com os dados do quadro
    nomeInput.value = quadro.nome || '';
    descricaoInput.value = quadro.descricao || quadro.descricao || '';
    corInput.value = quadro.cor || '#__HUB_COR__';

    // Inicializa o seletor de ícones
    inicializarSeletorIconesEdicao();

    // Seleciona o ícone atual
    const iconKey = normalizarIconeKey(quadro.icone);
    selectedIconEdit = iconKey;
    setTimeout(() => {
        const iconOptions = document.querySelectorAll('#editarIconSelector .icon-option');
        iconOptions.forEach((option, index) => {
            const keys = Object.keys(iconMap);
            if (keys[index] === iconKey) {
                option.classList.add('selected');
            }
        });
    }, 100);

    modal.classList.add('show');
}

function fecharModalEditarQuadro() {
    const modal = document.getElementById('editarQuadroModal');
    modal.classList.remove('show');
    quadroEditandoId = null;
    selectedIconEdit = null;
}

async function salvarEdicaoQuadro() {
    let contaId;
    try {
        contaId = await obterUserIdComStatus();
    } catch (error) {
        if (error.message === 'STATUS_BLOQUEADO') {
            return;
        }
        throw error;
    }
    if (!contaId) {
        showToast('Sessão inválida. Faça login novamente.', 'error');
        return;
    }

    const nomeInput = document.getElementById('editarNomeQuadroInput');
    const descricaoInput = document.getElementById('editarDescricaoQuadroInput');
    const corInput = document.getElementById('editarCorQuadroInput');
    const btnSalvar = document.getElementById('btnSalvarQuadro');

    const nome = nomeInput.value.trim();
    const descricao = descricaoInput.value.trim();
    const cor = corInput.value;
    const icone = selectedIconEdit;

    if (!nome) {
        showToast('Preencha o nome do quadro', 'error');
        return;
    }

    if (!icone) {
        showToast('Selecione um ícone', 'error');
        return;
    }

    btnSalvar.disabled = true;
    btnSalvar.innerHTML = `
        <div class="loading-spinner-small"></div>
        Salvando...
    `;

    try {
        if (!window.supabase) {
            throw new Error('Supabase nao disponível');
        }

        const { error } = await window.supabase
            .from('SAAS_Quadros')
            .update({
                nome,
                descricao,
                cor,
                icone: iconMap[icone].name
            })
            .eq('id', quadroEditandoId)
            .eq('contaId', contaId);

        if (error) {
            throw new Error(error.message || 'Erro ao editar quadro');
        }

        fecharModalEditarQuadro();
        showToast('Quadro editado com sucesso!', 'success');
        carregarQuadros();
    } catch (error) {
        console.error('Erro ao editar quadro:', error);
        showToast('Erro ao editar quadro. Tente novamente.', 'error');
    } finally {
        btnSalvar.disabled = false;
        btnSalvar.innerHTML = `
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"></path>
                <polyline points="17,21 17,13 7,13 7,21"></polyline>
                <polyline points="7,3 7,8 15,8"></polyline>
            </svg>
            Salvar
        `;
    }
}

// ===== FUNÇÕES DE EXCLUSÃO =====
let quadroExcluindoId = null;

function abrirModalExcluirQuadro(quadroOrId, nomeQuadro) {
    if (quadroOrId && typeof quadroOrId === 'object') {
        quadroExcluindoId = quadroOrId.id;
        nomeQuadro = quadroOrId.nome;
    } else {
        quadroExcluindoId = quadroOrId;
    }
    const nomeEl = document.getElementById('excluirQuadroNome');
    if (nomeEl) nomeEl.textContent = (nomeQuadro || '').trim() || 'este quadro';
    document.getElementById('modalExcluirQuadro').classList.add('show');
}

function fecharModalExcluirQuadro() {
    document.getElementById('modalExcluirQuadro').classList.remove('show');
    quadroExcluindoId = null;
}

async function confirmarExcluirQuadro() {
    let contaId;
    try {
        contaId = await obterUserIdComStatus();
    } catch (error) {
        if (error.message === 'STATUS_BLOQUEADO') {
            return;
        }
        throw error;
    }
    if (!contaId || !quadroExcluindoId) {
        showToast('Sessão inválida. Faça login novamente.', 'error');
        return;
    }

    const btnConfirmar = document.getElementById('btnConfirmarExcluirQuadro');
    const textoOriginal = btnConfirmar ? btnConfirmar.innerHTML : '';
    
    if (btnConfirmar) {
        btnConfirmar.disabled = true;
        btnConfirmar.innerHTML = '<i class="fa-solid fa-spinner fa-spin" aria-hidden="true"></i><span class="cq-btn-label">Excluindo...</span>';
    }

    try {
        if (!window.supabase) {
            throw new Error('Supabase nao disponível');
        }

        const { error } = await window.supabase
            .from('SAAS_Quadros')
            .delete()
            .eq('id', quadroExcluindoId)
            .eq('contaId', contaId);

        if (error) {
            throw new Error(error.message || 'Erro ao excluir quadro');
        }

        // Remover quadro localmente sem recarregar
        const quadrosGrid = document.getElementById('quadrosGrid');
        const cardToRemove = quadrosGrid.querySelector(`[data-quadro-id="${quadroExcluindoId}"]`);
        if (cardToRemove) {
            cardToRemove.remove();
        } else {
            // Fallback: procurar por todos os cards e verificar o onclick
            const cards = quadrosGrid.querySelectorAll('.quadro-card');
            cards.forEach(card => {
                if (card.dataset.quadroId === String(quadroExcluindoId)) {
                    card.remove();
                }
            });
        }

        // Verificar se ainda há quadros
        if (quadrosGrid.children.length === 0) {
            // Mesmo quando nao há contaId, mostrar o grid com o card de criar
            const emptyState = document.getElementById('emptyState');
            if (emptyState) {
                emptyState.style.display = 'none';
            }
            if (quadrosGrid) {
                quadrosGrid.style.display = 'grid';
                // Adicionar card de criar
                const criarCard = document.createElement('div');
                criarCard.className = 'quadro-card quadro-card-criar';
                criarCard.onclick = () => abrirModalCriarQuadro();
                criarCard.innerHTML = `
                    <div class="quadro-card-criar-icon">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <path d="M12 5v14M5 12h14"></path>
                        </svg>
                    </div>
                    <div class="quadro-card-criar-title">Criar Novo Quadro</div>
                    <div class="quadro-card-criar-desc">
                        Configure um novo quadro<br>
                        do CRM do zero
                    </div>
                `;
                quadrosGrid.appendChild(criarCard);
            }
        }

        showToast('Quadro excluído com sucesso!', 'success');
        fecharModalExcluirQuadro();
    } catch (error) {
        console.error('Erro ao excluir quadro:', error);
        showToast('Erro ao excluir quadro. Tente novamente.', 'error');
    } finally {
        // Restaurar botao
        btnConfirmar.disabled = false;
        btnConfirmar.innerHTML = textoOriginal;
    }
}

// ===== FUNÇÕES DE CARREGAMENTO =====
async function carregarQuadros() {
    let contaId;
    try {
        contaId = await obterUserIdComStatus();
    } catch (error) {
        if (error.message === 'STATUS_BLOQUEADO') {
            return;
        }
        throw error;
    }
    if (!contaId) {
        showToast('Sessão inválida. Faça login novamente.', 'error');
        return;
    }

    const loadingContainer = document.getElementById('loadingContainer');
    const quadrosGrid = document.getElementById('quadrosGrid');
    const emptyState = document.getElementById('emptyState');

    // Skeleton ja está visível no HTML desde o carregamento da pagina
    quadrosGrid.style.display = 'none';
    emptyState.style.display = 'none';

    try {
        if (!window.supabase) {
            throw new Error('Supabase nao disponível');
        }

        // Quadros, limite do plano e métricas saem juntos (antes, um depois do outro).
        const metricasPromise = Promise.resolve(window.supabase.rpc('get_crm_resumo_metricas', { p_user_id: contaId }));
        metricasPromise.catch(() => {});
        const limitePromise = obterLimiteQuadrosPlano(contaId);
        limitePromise.catch(() => {});
        const { data: quadrosData, error: quadrosError } = await window.supabase
            .from('vw_SAAS_Quadros_CRM')
            .select('id, created_at, nome, descricao, cor, contaId, icone, total_cards, valor_total, qtd_oportunidades, qtd_vendas_30d, qtd_agendamentos, faturamento_30d')
            .eq('contaId', contaId)
            .order('created_at', { ascending: false });

        loadingContainer.classList.remove('skeleton-loading');
        loadingContainer.style.display = 'none';

        if (quadrosError) {
            console.error('Erro ao carregar quadros:', quadrosError);
            throw new Error('Erro ao carregar quadros');
        }

        let quadrosArray = Array.isArray(quadrosData) ? quadrosData : [];

        // Limite de quadros (view + fallback; total = lista carregada)
        let limiteAtingido = false;
        const totalQuadrosLista = quadrosArray.length;
        const limiteRaw = await limitePromise;
        if (limiteRaw != null && String(limiteRaw).trim() !== '') {
            const limite = Number(limiteRaw);
            if (!Number.isNaN(limite) && limite >= 0) {
                limiteAtingido = totalQuadrosLista >= limite;
            }
        }
        window.limiteQuadrosAtingido = limiteAtingido;

        // Guardar quadros em memória para filtros/ordenação
        window.crudQuadrosListaBase = Array.isArray(quadrosArray) ? quadrosArray.slice() : [];
        carregarMetricasCrm(contaId, metricasPromise);
        aplicarFiltrosOrdenacao(limiteAtingido);

        quadrosGrid.style.display = 'grid';
        emptyState.style.display = 'none';
        loadingContainer.classList.remove('skeleton-loading');
        loadingContainer.style.display = 'none';
    } catch (error) {
        console.error('Erro ao carregar quadros:', error);
        loadingContainer.classList.remove('skeleton-loading');
        loadingContainer.style.display = 'none';
        // Mesmo em caso de erro, mostrar o grid com o card de criar
        const quadrosGrid = document.getElementById('quadrosGrid');
        const emptyState = document.getElementById('emptyState');
        if (quadrosGrid) {
            quadrosGrid.innerHTML = '';
            quadrosGrid.style.display = 'grid';
            window.crudQuadrosListaBase = [];
            renderizarQuadros([], false);
        }
        if (emptyState) {
            emptyState.style.display = 'none';
        }
    }
}

/** Limite de quadros do plano (view + fallback em SAAS_Contas/SAAS_Planos). */
async function obterLimiteQuadrosPlano(contaId) {
    const { data: usuarioPlano, error: planoError } = await window.supabase
        .from('vw_Contas_Com_Plano')
        .select('plano_qntQuadros, total_quadros')
        .eq('id', contaId)
        .maybeSingle();

    let limiteRaw = usuarioPlano && (
        usuarioPlano.plano_qntQuadros ??
        usuarioPlano.planoQntQuadros
    );
    if (limiteRaw == null && !planoError) {
        const { data: contaRow } = await window.supabase
            .from('SAAS_Contas')
            .select('plano, status')
            .eq('id', contaId)
            .maybeSingle();
        if (contaRow && contaRow.status === true && contaRow.plano != null) {
            const { data: planoRow } = await window.supabase
                .from('SAAS_Planos')
                .select('"qntQuadros"')
                .eq('id', contaRow.plano)
                .maybeSingle();
            limiteRaw = planoRow && (planoRow.qntQuadros ?? planoRow['qntQuadros']);
        }
    }
    return limiteRaw;
}

function formatarData(dataString) {
    if (!dataString) return 'Data nao disponível';
    try {
        const data = new Date(dataString);
        const dia = String(data.getDate()).padStart(2, '0');
        const mes = String(data.getMonth() + 1).padStart(2, '0');
        const ano = data.getFullYear();
        return `Criado em ${dia}/${mes}/${ano}`;
    } catch (e) {
        return 'Data inválida';
    }
}

function formatarValor(valor) {
    if (!valor || valor === 0) return 'R$ 0,00';
    const valorNum = typeof valor === 'string' ? parseFloat(valor.replace(/[^\d,.-]/g, '').replace(',', '.')) : valor;
    return new Intl.NumberFormat('pt-BR', {
        style: 'currency',
        currency: 'BRL'
    }).format(valorNum);
}

// Função para normalizar o nome do ícone
function normalizarIconeKey(iconeNome) {
    if (!iconeNome || typeof iconeNome !== 'string') {
        return 'grafico';
    }
    // Converte para minúsculas e remove acentos
    const normalized = iconeNome.toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .trim();
    return normalized;
}

function aplicarMetricasCrmUI(metricas) {
    const m = metricas || {};
    const spanFat = document.getElementById('metricFaturamento30d');
    const spanOpp = document.getElementById('metricOportunidades');
    const spanVendas = document.getElementById('metricVendas');
    const spanAgend = document.getElementById('metricAgendamentos');
    if (!spanFat || !spanOpp || !spanVendas || !spanAgend) return;

    const fat = Number(m.faturamento30d ?? m.faturamento_30d ?? 0) || 0;
    const opp = Number(m.quantidadeOportunidades ?? m.quantidade_oportunidades ?? 0) || 0;
    const vendas = Number(m.quantidadeVendas ?? m.quantidade_vendas ?? 0) || 0;
    const agend = Number(m.quantidadeAgendamentos ?? m.quantidade_agendamentos ?? 0) || 0;

    spanFat.textContent = formatarValor(fat);
    spanOpp.textContent = opp.toLocaleString('pt-BR');
    spanVendas.textContent = vendas.toLocaleString('pt-BR');
    spanAgend.textContent = agend.toLocaleString('pt-BR');
}

/** `pendente`: a mesma chamada já iniciada (carregarQuadros dispara junto com a lista). */
async function carregarMetricasCrm(contaId, pendente) {
    if (!contaId || !window.supabase) {
        aplicarMetricasCrmUI(null);
        return;
    }
    try {
        const { data, error } = await (pendente || window.supabase.rpc('get_crm_resumo_metricas', {
            p_user_id: contaId
        }));
        if (error) {
            console.warn('Erro ao carregar métricas CRM:', error);
            aplicarMetricasCrmUI(null);
            return;
        }
        window.crmMetricasResumo = data || {};
        aplicarMetricasCrmUI(window.crmMetricasResumo);
    } catch (e) {
        console.warn('Erro ao carregar métricas CRM:', e);
        aplicarMetricasCrmUI(null);
    }
}

function aplicarFiltrosOrdenacao(limiteAtingido) {
    if (typeof limiteAtingido !== 'boolean') {
        limiteAtingido = !!window.limiteQuadrosAtingido;
    }
    const searchInput = document.getElementById('crmSearchInput');
    const orderSelect = document.getElementById('crmOrderSelect');
    const termoBusca = (searchInput && searchInput.value || '').toLowerCase().trim();
    const ordenacao = orderSelect && orderSelect.value ? orderSelect.value : 'recentes';

    let base = Array.isArray(window.crudQuadrosListaBase) ? window.crudQuadrosListaBase.slice() : [];

    if (termoBusca) {
        base = base.filter(q => {
            const nome = (q.nome || '').toString().toLowerCase();
            const desc = (q.descricao || q.descricao || '').toString().toLowerCase();
            return nome.includes(termoBusca) || desc.includes(termoBusca);
        });
    }

    base.sort((a, b) => {
        if (ordenacao === 'valor') {
            const va = Number(a.faturamento_30d ?? a.faturamento30d ?? a.valor_total ?? a.valorTotal ?? 0) || 0;
            const vb = Number(b.faturamento_30d ?? b.faturamento30d ?? b.valor_total ?? b.valorTotal ?? 0) || 0;
            return vb - va;
        }
        if (ordenacao === 'nome') {
            const na = (a.nome || '').toString().toLowerCase();
            const nb = (b.nome || '').toString().toLowerCase();
            return na.localeCompare(nb, 'pt-BR');
        }
        // recentes (padrao): created_at desc
        const da = a.created_at ? new Date(a.created_at) : new Date(0);
        const db = b.created_at ? new Date(b.created_at) : new Date(0);
        return db - da;
    });

    renderizarQuadros(base, limiteAtingido);
}

function fecharMenusQuadroCard(exceptCard) {
    document.querySelectorAll('.quadro-card-menu.is-open').forEach(menu => {
        const card = menu.closest('.quadro-card');
        if (exceptCard && card === exceptCard) return;
        menu.classList.remove('is-open');
        if (card) card.classList.remove('quadro-card-menu-open');
    });
}

function abrirMenuQuadroCard(card, header, quadro, menuBtn) {
    const menuAberto = card.querySelector('.quadro-card-menu.is-open');
    if (menuAberto) {
        fecharMenusQuadroCard();
        return;
    }
    fecharMenusQuadroCard();
    const menu = document.createElement('div');
    menu.className = 'quadro-card-menu is-open';
    menu.setAttribute('role', 'menu');
    menu.innerHTML =
        '<button type="button" class="quadro-card-menu-item" role="menuitem">' +
        '<i class="fa-solid fa-pen" aria-hidden="true"></i><span>Editar quadro</span></button>' +
        '<div class="quadro-card-menu-divider" role="separator"></div>' +
        '<button type="button" class="quadro-card-menu-item quadro-card-menu-item--danger" role="menuitem">' +
        '<i class="fa-solid fa-trash-can" aria-hidden="true"></i><span>Excluir quadro</span></button>';
    const btnEditar = menu.querySelector('.quadro-card-menu-item:not(.quadro-card-menu-item--danger)');
    const btnExcluir = menu.querySelector('.quadro-card-menu-item--danger');
    btnEditar.addEventListener('click', (ev) => {
        ev.stopPropagation();
        fecharMenusQuadroCard();
        abrirModalEditarQuadro(quadro);
    });
    btnExcluir.addEventListener('click', (ev) => {
        ev.stopPropagation();
        fecharMenusQuadroCard();
        abrirModalExcluirQuadro(quadro);
    });
    header.appendChild(menu);
    card.classList.add('quadro-card-menu-open');
    setTimeout(() => {
        const fecharMenu = (ev) => {
            if (!menu.contains(ev.target) && ev.target !== menuBtn && !menuBtn.contains(ev.target)) {
                fecharMenusQuadroCard();
                document.removeEventListener('click', fecharMenu);
            }
        };
        document.addEventListener('click', fecharMenu);
    }, 0);
}

function renderizarQuadros(quadros, limiteAtingido) {
    const quadrosGrid = document.getElementById('quadrosGrid');
    if (!quadrosGrid) {
        return;
    }
    
    // Limpa o grid
    quadrosGrid.innerHTML = '';

    if (!Array.isArray(quadros)) {
        // Normalizar para array vazio - o card de criar será adicionado no final
        quadros = [];
    }

    // Sempre garantir que o grid está visível
    quadrosGrid.style.display = 'grid';

    let cardsCriados = 0;
    // Só renderiza quadros se houver algum
    if (quadros.length > 0) {
        quadros.forEach((quadro, index) => {
        try {
            // Validação do objeto quadro
            if (!quadro || typeof quadro !== 'object') {
                return;
            }
            
            const card = document.createElement('div');
            card.className = 'quadro-card';
            card.style.cursor = 'pointer';
            card.dataset.quadroId = quadro.id;
            card.onclick = () => {
                navigateToPage('__HUB_BACK_URL__/crm-etapas?quadroId=' + encodeURIComponent(quadro.id));
            };
            
            // Ícone do quadro - normaliza o nome do ícone
            const iconContainer = document.createElement('div');
            iconContainer.className = 'quadro-card-icon';
            
            const iconKey = normalizarIconeKey(quadro.icone);
            
            const icon = iconMap[iconKey] || iconMap['grafico'];
            if (!icon || !icon.svg) {
                iconContainer.innerHTML = iconMap['grafico'].svg;
            } else {
                iconContainer.innerHTML = icon.svg;
            }
            
            // Aplicar cor do quadro ao ícone
            const cor = quadro.cor || '#__HUB_COR__';
            iconContainer.style.color = cor;

            // Header do card
            const header = document.createElement('div');
            header.className = 'quadro-card-header';

            const headerMain = document.createElement('div');
            headerMain.className = 'quadro-card-header-main';

            const content = document.createElement('div');
            content.className = 'quadro-card-content';

            const nome = document.createElement('div');
            nome.className = 'quadro-card-nome';
            nome.textContent = quadro.nome || 'Sem nome';

            const descricao = document.createElement('div');
            descricao.className = 'quadro-card-descricao';
            descricao.textContent = quadro.descricao || quadro.descricao || 'Sem descricao';

            // Adicionar nome e descricao ao content
            content.appendChild(nome);
            content.appendChild(descricao);

            // Menu button (três pontos) - substitui os botões de editar/excluir
            const menuBtn = document.createElement('button');
            menuBtn.type = 'button';
            menuBtn.className = 'quadro-card-menu-btn';
            menuBtn.setAttribute('aria-label', 'Opções do quadro ' + (quadro.nome || ''));
            menuBtn.setAttribute('aria-haspopup', 'menu');
            menuBtn.innerHTML = '<i class="fa-solid fa-ellipsis-vertical" aria-hidden="true"></i>';
            menuBtn.onclick = (e) => {
                e.stopPropagation();
                abrirMenuQuadroCard(card, header, quadro, menuBtn);
            };

            headerMain.appendChild(iconContainer);
            headerMain.appendChild(content);

            header.appendChild(headerMain);
            header.appendChild(menuBtn);

            const qtdOpp = Number(quadro.qtd_oportunidades ?? quadro.qtdOportunidades ?? 0) || 0;
            const qtdVendas = Number(quadro.qtd_vendas_30d ?? quadro.qtdVendas30d ?? 0) || 0;
            const qtdAgend = Number(quadro.qtd_agendamentos ?? quadro.qtdAgendamentos ?? 0) || 0;
            const fat30 = Number(quadro.faturamento_30d ?? quadro.faturamento30d ?? 0) || 0;

            const valorLabelPill = document.createElement('div');
            valorLabelPill.className = 'quadro-card-valor-label-pill';
            valorLabelPill.innerHTML = `
                <span class="quadro-card-valor-label-pill-dot"></span>
                FATURAMENTO · 30 DIAS
            `;

            const valorDiv = document.createElement('div');
            valorDiv.className = 'quadro-card-valor';
            valorDiv.textContent = formatarValor(fat30);

            const metricsDiv = document.createElement('div');
            metricsDiv.className = 'quadro-card-metrics';
            metricsDiv.innerHTML = `
                <div class="quadro-card-metric-row oportunidades">
                    <i class="fa-solid fa-briefcase" aria-hidden="true"></i>
                    <span class="quadro-card-metric-text">Oportunidades - <span class="quadro-card-metric-num">${qtdOpp.toLocaleString('pt-BR')}</span></span>
                </div>
                <div class="quadro-card-metric-row vendas">
                    <i class="fa-solid fa-circle-check" aria-hidden="true"></i>
                    <span class="quadro-card-metric-text">Vendas - <span class="quadro-card-metric-num">${qtdVendas.toLocaleString('pt-BR')}</span></span>
                </div>
                <div class="quadro-card-metric-row agendamentos">
                    <i class="fa-solid fa-calendar-check" aria-hidden="true"></i>
                    <span class="quadro-card-metric-text">Agendamentos - <span class="quadro-card-metric-num">${qtdAgend.toLocaleString('pt-BR')}</span></span>
                </div>
            `;

            // Footer
            const footer = document.createElement('div');
            footer.className = 'quadro-card-footer';
            
            // Data de atualização
            const dataFormatada = formatarData(quadro.created_at);
            const infoData = document.createElement('div');
            infoData.className = 'quadro-card-footer-info';
            infoData.innerHTML = `
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <circle cx="12" cy="12" r="10"></circle>
                    <polyline points="12 6 12 12 16 14"></polyline>
                </svg>
                <span>${dataFormatada}</span>
            `;
            
            // Botao Abrir Quadro
            const footerBtn = document.createElement('button');
            footerBtn.type = 'button';
            footerBtn.className = 'quadro-card-footer-btn';
            footerBtn.innerHTML = `
                Abrir Quadro
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M5 12h14"></path>
                    <path d="M13 5l7 7-7 7"></path>
                </svg>
            `;
            footerBtn.onclick = (e) => {
                e.stopPropagation();
                navigateToPage('__HUB_BACK_URL__/crm-etapas?quadroId=' + encodeURIComponent(quadro.id));
            };

            footer.appendChild(infoData);
            footer.appendChild(footerBtn);

            card.appendChild(header);
            card.appendChild(valorLabelPill);
            card.appendChild(valorDiv);
            card.appendChild(metricsDiv);
            card.appendChild(footer);

            quadrosGrid.appendChild(card);
            cardsCriados++;
        } catch (error) {
            console.error('Erro ao processar quadro:', error);
        }
        });
    }

    // Garantir que o grid está visível
    quadrosGrid.style.display = 'grid';
    
    // Adicionar card de criar novo quadro como primeiro (sempre aparece, mesmo sem quadros)
    const criarCard = document.createElement('div');
    criarCard.className = 'quadro-card quadro-card-criar' + (limiteAtingido ? ' limite-atingido' : '');
    criarCard.setAttribute('role', 'button');
    criarCard.setAttribute('tabindex', limiteAtingido ? '-1' : '0');
    criarCard.title = limiteAtingido ? 'Limite de quadros do plano atingido' : '';
    criarCard.setAttribute('aria-disabled', limiteAtingido ? 'true' : 'false');
    if (!limiteAtingido) {
        criarCard.onclick = () => abrirModalCriarQuadro();
    }
    const criarTitulo = limiteAtingido ? 'Limite atingido' : 'Criar Novo Quadro';
    const criarDesc = limiteAtingido
        ? 'Voce atingiu o maximo de quadros<br>permitido pelo seu plano'
        : 'Configure um novo quadro<br>do CRM do zero';
    criarCard.innerHTML = `
        <div class="quadro-card-criar-icon">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M12 5v14M5 12h14"></path>
            </svg>
        </div>
        <div class="quadro-card-criar-title">${criarTitulo}</div>
        <div class="quadro-card-criar-desc">${criarDesc}</div>
    `;
    quadrosGrid.insertBefore(criarCard, quadrosGrid.firstChild);
    
    // Garantir que o emptyState está escondido
    const emptyState = document.getElementById('emptyState');
    if (emptyState) {
        emptyState.style.display = 'none';
    }
}

// ===== FUNÇÕES DE CRIAÇÃO =====
async function criarQuadro() {
    let contaId;
    try {
        contaId = await obterUserIdComStatus();
    } catch (error) {
        if (error.message === 'STATUS_BLOQUEADO') {
            return;
        }
        throw error;
    }
    if (!contaId) {
        showToast('Sessão inválida. Faça login novamente.', 'error');
        return;
    }

    const nomeInput = document.getElementById('nomeQuadroInput');
    const descricaoInput = document.getElementById('descricaoQuadroInput');
    const corInput = document.getElementById('corQuadroInput');
    const btnCriar = document.getElementById('btnCriarQuadro');

    const modo = getCriarQuadroModo();
    const modeloIdRaw = document.getElementById('modeloQuadroSelect')?.value || '';
    const modeloId = modeloIdRaw ? Number(modeloIdRaw) : null;
    const fromModelo = modo === 'modelo';

    const nome = nomeInput.value.trim();
    const descricao = fromModelo ? '' : descricaoInput.value.trim();
    const cor = fromModelo ? '#__HUB_COR__' : corInput.value;

    if (!nome) {
        showToast('Por favor, preencha o nome do quadro.', 'error');
        return;
    }

    if (fromModelo) {
        if (!Number.isFinite(modeloId)) {
            showToast('Selecione um modelo.', 'error');
            return;
        }
    } else if (!selectedIcon) {
        showToast('Por favor, selecione um ícone para o quadro.', 'error');
        return;
    }

    if (window.limiteQuadrosAtingido) {
        showToast('Nao e possivel criar quadro: limite do plano atingido.', 'info');
        return;
    }

    // Desabilitar botao e mostrar loading
    btnCriar.disabled = true;
    btnCriar.innerHTML = `
        <svg style="animation: spin 1s linear infinite;" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <circle cx="12" cy="12" r="10"/>
            <path d="M16 12a4 4 0 0 0-8 0"/>
        </svg>
        Criando...
    `;

    try {
        if (!window.supabase) {
            throw new Error('Supabase nao disponível');
        }

        // Verificar limite na view vw_Contas_Com_Plano
        const { data: usuarioPlano, error: planoError } = await window.supabase
            .from('vw_Contas_Com_Plano')
            .select('plano_qntQuadros, total_quadros')
            .eq('id', contaId)
            .maybeSingle();

        if (!planoError && usuarioPlano) {
            const rawLimite = usuarioPlano.plano_qntQuadros ?? usuarioPlano.planoQntQuadros;
            if (rawLimite != null && String(rawLimite).trim() !== '') {
                const limite = Number(rawLimite);
                const total = Number(usuarioPlano.total_quadros) || 0;
                if (!Number.isNaN(limite) && limite >= 0 && total >= limite) {
                    fecharModalCriarQuadro();
                    showToast('Nao e possivel criar quadro: limite do plano atingido.', 'info');
                    return;
                }
            }
        }

        const iconeNome = fromModelo
            ? (iconMap.vendas ? iconMap.vendas.name : 'Vendas')
            : iconMap[selectedIcon].name;

        const { data: quadroInserted, error } = await window.supabase
            .from('SAAS_Quadros')
            .insert({
                contaId: contaId,
                nome,
                descricao: descricao || null,
                cor,
                icone: iconeNome
            })
            .select('id')
            .single();

        if (error) {
            throw new Error(error.message || 'Erro ao criar quadro');
        }

        const quadroId = quadroInserted?.id;
        if (fromModelo && quadroId) {
            const { data: etapasModelo, error: errEtapasM } = await window.supabase
                .from('SAAS_Modelos_Etapas')
                .select('nome, ordem, tipoEtapa')
                .eq('modeloId', modeloId)
                .order('ordem', { ascending: true });
            if (errEtapasM) throw new Error(errEtapasM.message || 'Erro ao carregar etapas do modelo');
            if (!etapasModelo || !etapasModelo.length) {
                throw new Error('O modelo selecionado não possui etapas.');
            }
            const etapasRows = etapasModelo.map(e => ({
                quadroId: Number(quadroId),
                contaId: contaId,
                nome: e.nome,
                ordem: e.ordem,
                tipoEtapa: e.tipoEtapa || null
            }));
            const { error: errEtapasIns } = await window.supabase
                .from('SAAS_Etapas_Quadros')
                .insert(etapasRows);
            if (errEtapasIns) throw new Error(errEtapasIns.message || 'Erro ao criar etapas do quadro');
        }

        fecharModalCriarQuadro();
        showToast(fromModelo ? 'Quadro criado a partir do modelo!' : 'Quadro criado com sucesso!', 'success');
        carregarQuadros();
    } catch (error) {
        console.error('Erro ao criar quadro:', error);
        const msg = String(error?.message || '').toLowerCase();
        if (msg.includes('limite') || msg.includes('plano')) {
            showToast('Nao e possivel criar quadro: limite do plano atingido.', 'info');
        } else {
            showToast('Erro ao criar quadro. Tente novamente.', 'error');
        }
    } finally {
        btnCriar.disabled = false;
        btnCriar.innerHTML = `
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"></path>
                <polyline points="17,21 17,13 7,13 7,21"></polyline>
                <polyline points="7,3 7,8 15,8"></polyline>
            </svg>
            Criar
        `;
    }
}

// Sidebar: expandir só quando o mouse está na faixa de 70px (evita abrir "perto" do menu)
(function() {
    var sidebarCollapseTimer = null;
    var SIDEBAR_EDGE = 70;
    var SIDEBAR_EXPANDED_WIDTH = 250;
    var COLLAPSE_DELAY_MS = 120;
    document.addEventListener('mousemove', function(e) {
        if (window.matchMedia('(max-width: 768px)').matches) return;
        var sidebar = document.querySelector('.sidebar');
        if (!sidebar || sidebar.classList.contains('mobile-open')) return;
        var x = e.clientX;
        if (x < SIDEBAR_EDGE) {
            if (sidebarCollapseTimer) { clearTimeout(sidebarCollapseTimer); sidebarCollapseTimer = null; }
            sidebar.classList.add('sidebar-expanded');
        } else if (x > SIDEBAR_EXPANDED_WIDTH) {
            if (sidebarCollapseTimer) return;
            sidebarCollapseTimer = setTimeout(function() {
                sidebar.classList.remove('sidebar-expanded');
                sidebarCollapseTimer = null;
            }, COLLAPSE_DELAY_MS);
        } else {
            if (sidebarCollapseTimer) { clearTimeout(sidebarCollapseTimer); sidebarCollapseTimer = null; }
        }
    });
})();

// ===== FUNÇÕES MOBILE =====
function toggleMobileMenu() {
    const sidebar = document.getElementById('sidebar');
    const overlay = document.getElementById('sidebarOverlay');
    
    sidebar.classList.toggle('mobile-open');
    overlay.classList.toggle('active');
}

function closeMobileMenu() {
    const sidebar = document.getElementById('sidebar');
    const overlay = document.getElementById('sidebarOverlay');
    
    sidebar.classList.remove('mobile-open');
    overlay.classList.remove('active');
}

// Fechar modal ao clicar fora
document.getElementById('criarQuadroModal').addEventListener('click', function(e) {
    if (e.target === this) {
        fecharModalCriarQuadro();
    }
});

document.querySelectorAll('input[name="criarQuadroModo"]').forEach(radio => {
    radio.addEventListener('change', atualizarCriarQuadroModoUI);
});
document.getElementById('modeloQuadroSelect')?.addEventListener('change', atualizarPreviewModeloQuadro);

// Fechar modais ao clicar fora
document.getElementById('modalExcluirQuadro').addEventListener('click', (e) => {
    if (e.target.id === 'modalExcluirQuadro') {
        fecharModalExcluirQuadro();
    }
});

// Verificar autenticação e carregar quadros ao iniciar
function initPage() {
    carregarVersao();
    (async () => {
        const uid = await checkAuth();
        if (uid) await carregarQuadros();
    })();
}
if (window.supabase) {
    initPage();
} else {
    window.addEventListener('supabase-ready', initPage, { once: true });
}

// ===== DARK MODE / LIGHT MODE =====
function initDarkMode() {
    const darkMode = getCookie('darkMode');
    const isDarkMode = darkMode === 'true';
    applyTheme(isDarkMode);
    const toggle = document.getElementById('darkModeToggle');
    if (toggle) {
        toggle.checked = isDarkMode;
        toggle.addEventListener('change', function() {
            const newMode = this.checked;
            applyTheme(newMode);
            setCookie('darkMode', newMode ? 'true' : 'false', 365);
        });
    }
}

function applyTheme(isDarkMode) {
    const themeText = document.getElementById('themeToggleText');
    if (isDarkMode) {
        document.body.classList.remove('light-mode');
        document.body.classList.add('dark-mode');
        if (themeText) themeText.textContent = 'Modo Escuro';
    } else {
        document.body.classList.remove('dark-mode');
        document.body.classList.add('light-mode');
        if (themeText) themeText.textContent = 'Modo Claro';
    }
}

// getCookie: web/nucleo/cookies.js

// setCookie: web/nucleo/cookies.js

// verificarMostrarMenuAdmin: web/nucleo/menu.js

// normalizeMenuOcultarId: web/nucleo/menu.js

// applyMenuOcultarClasses: web/nucleo/menu.js

// initMenuOcultar: web/nucleo/menu.js
// clearMenuOcultarCache: web/nucleo/menu.js

document.addEventListener('DOMContentLoaded', function() {
    initDarkMode();
    verificarMostrarMenuAdmin();
    initMenuOcultar();
    
    // Corrigir cliques no mobile - usar touchend para garantir captura
    const menuItems = document.querySelectorAll('.menu-item');
    menuItems.forEach(item => {
        const originalOnclick = item.getAttribute('onclick');
        
        if (originalOnclick) {
            // Adicionar listener para touchend (mobile) - mais confiável que click
            item.addEventListener('touchend', function(e) {
                if (window.innerWidth <= 768) {
                    e.preventDefault();
                    e.stopPropagation();
                    
                    // Fechar menu e overlay
                    const sidebar = document.querySelector('.sidebar');
                    const overlay = document.getElementById('sidebarOverlay');
                    if (sidebar) {
                        sidebar.classList.remove('mobile-open');
                        sidebar.style.pointerEvents = '';
                    }
                    if (overlay) {
                        overlay.classList.remove('active');
                        overlay.style.display = 'none';
                        overlay.style.pointerEvents = 'none';
                    }
                    document.body.style.overflow = '';
                    
                    // Navegar
                    if (originalOnclick.includes('navigateToPage')) {
                        const urlMatch = originalOnclick.match(/navigateToPage\('([^']+)'\)/);
                        if (urlMatch && urlMatch[1]) {
                            window.location.href = urlMatch[1];
                        }
                    } else if (originalOnclick.includes('window.open')) {
                        const openMatch = originalOnclick.match(/window\.open\('([^']+)'/);
                        if (openMatch && openMatch[1]) {
                            window.open(openMatch[1], '_blank');
                        }
                    } else if (originalOnclick.includes('logout')) {
                        if (typeof logout === 'function') {
                            logout();
                        }
                    }
                }
            }, { passive: false });
            
            // Também adicionar listener para click como fallback
            item.addEventListener('click', function(e) {
                if (window.innerWidth <= 768) {
                    e.preventDefault();
                    e.stopPropagation();
                    
                    // Fechar menu e overlay
                    const sidebar = document.querySelector('.sidebar');
                    const overlay = document.getElementById('sidebarOverlay');
                    if (sidebar) {
                        sidebar.classList.remove('mobile-open');
                        sidebar.style.pointerEvents = '';
                    }
                    if (overlay) {
                        overlay.classList.remove('active');
                        overlay.style.display = 'none';
                        overlay.style.pointerEvents = 'none';
                    }
                    document.body.style.overflow = '';
                    
                    // Navegar
                    if (originalOnclick.includes('navigateToPage')) {
                        const urlMatch = originalOnclick.match(/navigateToPage\('([^']+)'\)/);
                        if (urlMatch && urlMatch[1]) {
                            window.location.href = urlMatch[1];
                        }
                    } else if (originalOnclick.includes('window.open')) {
                        const openMatch = originalOnclick.match(/window\.open\('([^']+)'/);
                        if (openMatch && openMatch[1]) {
                            window.open(openMatch[1], '_blank');
                        }
                    } else if (originalOnclick.includes('logout')) {
                        if (typeof logout === 'function') {
                            logout();
                        }
                    }
                }
            }, { capture: true });
        }
    });
});
