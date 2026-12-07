import { exporNoWindow } from '@/nucleo/legado.js';

// Nomes globais do script antigo (usados em onclick="..." e por outros scripts da tela).
exporNoWindow({
    get navigateToPage() { return navigateToPage; }, set navigateToPage(v) { navigateToPage = v; },
    get abrirModalDisparo() { return abrirModalDisparo; }, set abrirModalDisparo(v) { abrirModalDisparo = v; },
    get fecharModalDisparo() { return fecharModalDisparo; }, set fecharModalDisparo(v) { fecharModalDisparo = v; },
    get modalAlertaDisparo() { return modalAlertaDisparo; }, set modalAlertaDisparo(v) { modalAlertaDisparo = v; },
    get showToast() { return showToast; }, set showToast(v) { showToast = v; },
    get showSuccess() { return showSuccess; }, set showSuccess(v) { showSuccess = v; },
    get showError() { return showError; }, set showError(v) { showError = v; },
    get getCookie() { return getCookie; }, set getCookie(v) { getCookie = v; },
    get setCookie() { return setCookie; }, set setCookie(v) { setCookie = v; },
    get obterUserIdComStatus() { return obterUserIdComStatus; }, set obterUserIdComStatus(v) { obterUserIdComStatus = v; },
    get checkAuth() { return checkAuth; }, set checkAuth(v) { checkAuth = v; },
    get logout() { return logout; }, set logout(v) { logout = v; },
    get applyDarkMode() { return applyDarkMode; }, set applyDarkMode(v) { applyDarkMode = v; },
    get toggleMobileMenu() { return toggleMobileMenu; }, set toggleMobileMenu(v) { toggleMobileMenu = v; },
    get openMobileMenu() { return openMobileMenu; }, set openMobileMenu(v) { openMobileMenu = v; },
    get closeMobileMenu() { return closeMobileMenu; }, set closeMobileMenu(v) { closeMobileMenu = v; },
    get carregarVersao() { return carregarVersao; }, set carregarVersao(v) { carregarVersao = v; },
    get verificarMostrarMenuAdmin() { return verificarMostrarMenuAdmin; }, set verificarMostrarMenuAdmin(v) { verificarMostrarMenuAdmin = v; },
    get usuarioEhSuperAdminPlataforma() { return usuarioEhSuperAdminPlataforma; }, set usuarioEhSuperAdminPlataforma(v) { usuarioEhSuperAdminPlataforma = v; },
    get currentPage() { return currentPage; }, set currentPage(v) { currentPage = v; },
    get formatNumber() { return formatNumber; }, set formatNumber(v) { formatNumber = v; },
    get formatDate() { return formatDate; }, set formatDate(v) { formatDate = v; },
    get getStatusInfo() { return getStatusInfo; }, set getStatusInfo(v) { getStatusInfo = v; },
    get updateKPIs() { return updateKPIs; }, set updateKPIs(v) { updateKPIs = v; },
    get renderTable() { return renderTable; }, set renderTable(v) { renderTable = v; },
    get goToPage() { return goToPage; }, set goToPage(v) { goToPage = v; },
    get getFilteredDisparos() { return getFilteredDisparos; }, set getFilteredDisparos(v) { getFilteredDisparos = v; },
    get getMensagemArrayFromDisparo() { return getMensagemArrayFromDisparo; }, set getMensagemArrayFromDisparo(v) { getMensagemArrayFromDisparo = v; },
    get escEditHtml() { return escEditHtml; }, set escEditHtml(v) { escEditHtml = v; },
    get getEditMediaLink() { return getEditMediaLink; }, set getEditMediaLink(v) { getEditMediaLink = v; },
    get getEditMediaNome() { return getEditMediaNome; }, set getEditMediaNome(v) { getEditMediaNome = v; },
    get renderEditMediaSlot() { return renderEditMediaSlot; }, set renderEditMediaSlot(v) { renderEditMediaSlot = v; },
    get buildEditMensagemItem() { return buildEditMensagemItem; }, set buildEditMensagemItem(v) { buildEditMensagemItem = v; },
    get renderEditMensagensList() { return renderEditMensagensList; }, set renderEditMensagensList(v) { renderEditMensagensList = v; },
    get addMensagemEditDisparo() { return addMensagemEditDisparo; }, set addMensagemEditDisparo(v) { addMensagemEditDisparo = v; },
    get removeEditMedia() { return removeEditMedia; }, set removeEditMedia(v) { removeEditMedia = v; },
    get handleEditMediaUpload() { return handleEditMediaUpload; }, set handleEditMediaUpload(v) { handleEditMediaUpload = v; },
    get collectEditMensagens() { return collectEditMensagens; }, set collectEditMensagens(v) { collectEditMensagens = v; },
    get removeMensagemEditDisparo() { return removeMensagemEditDisparo; }, set removeMensagemEditDisparo(v) { removeMensagemEditDisparo = v; },
    get renderCheckList() { return renderCheckList; }, set renderCheckList(v) { renderCheckList = v; },
    get renderEditConexoes() { return renderEditConexoes; }, set renderEditConexoes(v) { renderEditConexoes = v; },
    get toggleEditConexao() { return toggleEditConexao; }, set toggleEditConexao(v) { toggleEditConexao = v; },
    get selectAllEditConnections() { return selectAllEditConnections; }, set selectAllEditConnections(v) { selectAllEditConnections = v; },
    get refreshEditSegments() { return refreshEditSegments; }, set refreshEditSegments(v) { refreshEditSegments = v; },
    get loadEditCatalogIfNeeded() { return loadEditCatalogIfNeeded; }, set loadEditCatalogIfNeeded(v) { loadEditCatalogIfNeeded = v; },
    get renderEditEtiquetas() { return renderEditEtiquetas; }, set renderEditEtiquetas(v) { renderEditEtiquetas = v; },
    get toggleEditEtiqueta() { return toggleEditEtiqueta; }, set toggleEditEtiqueta(v) { toggleEditEtiqueta = v; },
    get renderEditCrmSelects() { return renderEditCrmSelects; }, set renderEditCrmSelects(v) { renderEditCrmSelects = v; },
    get onEditCrmChange() { return onEditCrmChange; }, set onEditCrmChange(v) { onEditCrmChange = v; },
    get toggleEditAddStageButton() { return toggleEditAddStageButton; }, set toggleEditAddStageButton(v) { toggleEditAddStageButton = v; },
    get renderEditCrmStageChips() { return renderEditCrmStageChips; }, set renderEditCrmStageChips(v) { renderEditCrmStageChips = v; },
    get addSelectedEditCrmStage() { return addSelectedEditCrmStage; }, set addSelectedEditCrmStage(v) { addSelectedEditCrmStage = v; },
    get removeEditCrmStage() { return removeEditCrmStage; }, set removeEditCrmStage(v) { removeEditCrmStage = v; },
    get openEditDisparoModalUI() { return openEditDisparoModalUI; }, set openEditDisparoModalUI(v) { openEditDisparoModalUI = v; },
    get closeEditDisparoModal() { return closeEditDisparoModal; }, set closeEditDisparoModal(v) { closeEditDisparoModal = v; },
    get formatDatetimeLocalForInput() { return formatDatetimeLocalForInput; }, set formatDatetimeLocalForInput(v) { formatDatetimeLocalForInput = v; },
    get formatTimeForInput() { return formatTimeForInput; }, set formatTimeForInput(v) { formatTimeForInput = v; },
    get getValidEditConnectionIdSet() { return getValidEditConnectionIdSet; }, set getValidEditConnectionIdSet(v) { getValidEditConnectionIdSet = v; },
    get sanitizeEditSelectedConexoes() { return sanitizeEditSelectedConexoes; }, set sanitizeEditSelectedConexoes(v) { sanitizeEditSelectedConexoes = v; },
    get getDisparoEtiquetaIds() { return getDisparoEtiquetaIds; }, set getDisparoEtiquetaIds(v) { getDisparoEtiquetaIds = v; },
    get applyDisparoSettingsToEditForm() { return applyDisparoSettingsToEditForm; }, set applyDisparoSettingsToEditForm(v) { applyDisparoSettingsToEditForm = v; },
    get setEditSelectedDays() { return setEditSelectedDays; }, set setEditSelectedDays(v) { setEditSelectedDays = v; },
    get getEditSelectedDays() { return getEditSelectedDays; }, set getEditSelectedDays(v) { getEditSelectedDays = v; },
    get toggleEditDayBtn() { return toggleEditDayBtn; }, set toggleEditDayBtn(v) { toggleEditDayBtn = v; },
    get updateEditMentionToggleUI() { return updateEditMentionToggleUI; }, set updateEditMentionToggleUI(v) { updateEditMentionToggleUI = v; },
    get handleEditMentionToggleClick() { return handleEditMentionToggleClick; }, set handleEditMentionToggleClick(v) { handleEditMentionToggleClick = v; },
    get toggleEditScheduleInput() { return toggleEditScheduleInput; }, set toggleEditScheduleInput(v) { toggleEditScheduleInput = v; },
    get editarDisparo() { return editarDisparo; }, set editarDisparo(v) { editarDisparo = v; },
    get aplicarTravasTemplateEdicao() { return aplicarTravasTemplateEdicao; }, set aplicarTravasTemplateEdicao(v) { aplicarTravasTemplateEdicao = v; },
    get collectCheckedValues() { return collectCheckedValues; }, set collectCheckedValues(v) { collectCheckedValues = v; },
    get saveEditDisparo() { return saveEditDisparo; }, set saveEditDisparo(v) { saveEditDisparo = v; },
    get retomarDisparo() { return retomarDisparo; }, set retomarDisparo(v) { retomarDisparo = v; },
    get pausarDisparo() { return pausarDisparo; }, set pausarDisparo(v) { pausarDisparo = v; },
    get cancelarDisparo() { return cancelarDisparo; }, set cancelarDisparo(v) { cancelarDisparo = v; },
    get excluirDisparo() { return excluirDisparo; }, set excluirDisparo(v) { excluirDisparo = v; },
    get carregarContagemLidasPorDisparo() { return carregarContagemLidasPorDisparo; }, set carregarContagemLidasPorDisparo(v) { carregarContagemLidasPorDisparo = v; },
    get loadDisparos() { return loadDisparos; }, set loadDisparos(v) { loadDisparos = v; },
    get verificarConfigApiOficialDisponivel() { return verificarConfigApiOficialDisponivel; }, set verificarConfigApiOficialDisponivel(v) { verificarConfigApiOficialDisponivel = v; },
    get aplicarVisibilidadeOpcaoApiOficialModal() { return aplicarVisibilidadeOpcaoApiOficialModal; }, set aplicarVisibilidadeOpcaoApiOficialModal(v) { aplicarVisibilidadeOpcaoApiOficialModal = v; },
    get verificarPlanoLiberaEmail() { return verificarPlanoLiberaEmail; }, set verificarPlanoLiberaEmail(v) { verificarPlanoLiberaEmail = v; },
    get aplicarVisibilidadeOpcaoEmailModal() { return aplicarVisibilidadeOpcaoEmailModal; }, set aplicarVisibilidadeOpcaoEmailModal(v) { aplicarVisibilidadeOpcaoEmailModal = v; },
    get abrirModalNovaCampanha() { return abrirModalNovaCampanha; }, set abrirModalNovaCampanha(v) { abrirModalNovaCampanha = v; },
    get init() { return init; }, set init(v) { init = v; },
});
// ===== NAVIGATION =====
function navigateToPage(url) { window.location.href = url; }

// ===== MODAL (substitui confirm / alert) =====
let modalDisparoResolve = null;

function abrirModalDisparo(options) {
    return new Promise((resolve) => {
        modalDisparoResolve = resolve;
        const overlay = document.getElementById('modalDisparoOverlay');
        const titleEl = document.getElementById('modalDisparoTitle');
        const msgEl = document.getElementById('modalDisparoMessage');
        const btnCancel = document.getElementById('modalDisparoCancel');
        const btnOk = document.getElementById('modalDisparoOk');
        if (!overlay || !titleEl || !msgEl || !btnOk) {
            resolve(false);
            return;
        }
        const alertOnly = !!options.alertOnly;
        const danger = !!options.danger;
        titleEl.textContent = options.title || (alertOnly ? 'Aviso' : 'Confirmar');
        msgEl.textContent = options.message || '';
        btnOk.textContent = options.confirmText || (alertOnly ? 'OK' : 'Confirmar');
        btnOk.className = 'modal-disparo-btn ' + (danger ? 'modal-disparo-btn-danger' : 'modal-disparo-btn-primary');
        if (btnCancel) {
            btnCancel.style.display = alertOnly ? 'none' : 'inline-flex';
            btnCancel.textContent = options.cancelText || 'Cancelar';
        }
        overlay.dataset.alertOnly = alertOnly ? '1' : '0';
        overlay.style.display = 'flex';
        overlay.setAttribute('aria-hidden', 'false');
        btnOk.focus();
    });
}

function fecharModalDisparo(resultado) {
    const overlay = document.getElementById('modalDisparoOverlay');
    if (overlay) {
        overlay.style.display = 'none';
        overlay.setAttribute('aria-hidden', 'true');
    }
    const r = modalDisparoResolve;
    modalDisparoResolve = null;
    if (r) r(resultado);
}

(function initModalDisparo() {
    const overlay = document.getElementById('modalDisparoOverlay');
    const btnCancel = document.getElementById('modalDisparoCancel');
    const btnOk = document.getElementById('modalDisparoOk');
    if (!overlay || !btnOk) return;
    btnOk.addEventListener('click', function () { fecharModalDisparo(true); });
    if (btnCancel) btnCancel.addEventListener('click', function () { fecharModalDisparo(false); });
    overlay.addEventListener('click', function (e) {
        if (e.target !== overlay) return;
        const only = overlay.dataset.alertOnly === '1';
        fecharModalDisparo(only);
    });
    document.addEventListener('keydown', function modalDisparoEsc(e) {
        if (e.key !== 'Escape') return;
        if (!overlay || overlay.getAttribute('aria-hidden') === 'true') return;
        const only = overlay.dataset.alertOnly === '1';
        fecharModalDisparo(only);
        e.preventDefault();
    });
})();

function modalAlertaDisparo(title, message) {
    return abrirModalDisparo({ title: title || 'Aviso', message: message || '', alertOnly: true, confirmText: 'OK' });
}

function showToast(message, type = 'info') {
    if (typeof statusBloqueado !== 'undefined' && statusBloqueado) return;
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
    setTimeout(function () { toast.classList.add('show'); }, 100);
    setTimeout(function () {
        toast.classList.remove('show');
        setTimeout(function () {
            if (toast.parentNode) toast.parentNode.removeChild(toast);
        }, 300);
    }, 5000);
}

function showSuccess(message) { showToast(message, 'success'); }
function showError(message) { showToast(message, 'error'); }

// ===== COOKIES =====
function getCookie(name) {
    const value = '; ' + document.cookie;
    const parts = value.split('; ' + name + '=');
    if (parts.length === 2) return parts.pop().split(';').shift();
    return null;
}
function setCookie(name, value, days) {
    const d = new Date(); d.setTime(d.getTime() + (days||7)*24*60*60*1000);
    document.cookie = name+'='+value+';expires='+d.toUTCString()+';path=/;SameSite=Strict';
}

// ===== AUTH / CONTA ID =====
let statusBloqueado = false;
async function obterUserIdComStatus() {
    let contaId = null;
    if (window.supabase) {
        try {
            const { data: { user }, error: userError } = await window.supabase.auth.getUser();
            if (!userError && user && user.id) {
                const { data: usuarioData, error: usuarioError } = await window.supabase
                    .from('SAAS_Usuarios')
                    .select('contaId, SAAS_Contas!SAAS_Usuarios_contaId_fkey(status)')
                    .eq('auth_user_id', user.id)
                    .single();
                if (!usuarioError && usuarioData && usuarioData.contaId) {
                    const status = usuarioData?.SAAS_Contas?.status;
                    if (status === false) {
                        statusBloqueado = true;
                        window.location.replace('__HUB_BACK_URL__/acesso-bloqueado');
                        throw new Error('STATUS_BLOQUEADO');
                    }
                    contaId = usuarioData.contaId;
                    setCookie('userId', contaId, 7);
                }
            }
        } catch (error) {
            if (error.message === 'STATUS_BLOQUEADO') throw error;
            console.error('Erro ao obter usuário:', error);
        }
    }
    if (!contaId) {
        const cookieId = getCookie('userId');
        if (cookieId && /^[0-9a-f]{8}-/.test(cookieId)) contaId = cookieId;
    }
    return contaId;
}

const LOGIN_URL = '__HUB_BACK_URL__/login';

async function checkAuth() {
    if (!window.supabase) {
        window.location.replace(LOGIN_URL);
        return null;
    }
    const { data: { session }, error: sessionError } = await window.supabase.auth.getSession();
    if (sessionError || !session || !session.access_token) {
        window.location.replace(LOGIN_URL);
        return null;
    }
    let contaId;
    try {
        contaId = await obterUserIdComStatus();
    } catch (error) {
        if (error.message === 'STATUS_BLOQUEADO') return null;
        throw error;
    }
    if (!contaId) {
        window.location.replace(LOGIN_URL);
        return null;
    }
    return contaId;
}

// ===== LOGOUT =====
async function logout() {
    try { if (window.supabase) await window.supabase.auth.signOut(); } catch(e) {}
    document.cookie = 'userId=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;';
    document.cookie = 'idLista=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;';
    document.cookie = 'idConexao=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;';
    document.cookie = 'idDisparo=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;';
    sessionStorage.clear(); localStorage.clear();
    window.location.href = '__HUB_BACK_URL__/login';
}

// ===== DARK MODE =====
const darkModeToggle = document.getElementById('darkModeToggle');
const themeToggleText = document.getElementById('themeToggleText');
function applyDarkMode(isDark) {
    document.body.classList.remove('dark-mode', 'light-mode');
    document.body.classList.add(isDark ? 'dark-mode' : 'light-mode');
    if (darkModeToggle) darkModeToggle.checked = isDark;
    if (themeToggleText) themeToggleText.textContent = isDark ? 'Modo Claro' : 'Modo Escuro';
}
if (darkModeToggle) {
    darkModeToggle.addEventListener('change', function() {
        var on = this.checked;
        try { localStorage.setItem('darkMode', on ? 'true' : 'false'); } catch (e) {}
        if (typeof setCookie === 'function') setCookie('darkMode', on ? 'true' : 'false', 365);
        applyDarkMode(on);
    });
}
(function syncThemeAfterScripts() {
    var dm = typeof getCookie === 'function' ? getCookie('darkMode') : null;
    if (dm === null || dm === undefined || dm === '') {
        try { dm = localStorage.getItem('darkMode'); } catch (e) {}
    }
    applyDarkMode(dm === 'true');
})();

// ===== MOBILE MENU =====
function toggleMobileMenu() {
    const s = document.querySelector('.sidebar');
    s.classList.contains('mobile-open') ? closeMobileMenu() : openMobileMenu();
}
function openMobileMenu() {
    const s = document.querySelector('.sidebar'), o = document.getElementById('sidebarOverlay');
    s.classList.add('mobile-open'); o.classList.add('active');
    document.body.style.overflow = 'hidden'; s.style.pointerEvents = 'auto';
}
function closeMobileMenu() {
    const s = document.querySelector('.sidebar'), o = document.getElementById('sidebarOverlay');
    if (s) { s.classList.remove('mobile-open'); s.style.pointerEvents = ''; }
    if (o) { o.classList.remove('active'); o.style.display = 'none'; o.style.pointerEvents = 'none'; }
    document.body.style.overflow = '';
}

// Sidebar hover expand
(function() {
    var timer = null, last = 0;
    document.addEventListener('mousemove', function(e) {
        if (window.matchMedia('(max-width: 768px)').matches) return;
        var s = document.querySelector('.sidebar');
        if (!s || s.classList.contains('mobile-open')) return;
        var now = Date.now(); if (now - last < 80) return; last = now;
        if (e.clientX < 70) { if (timer) { clearTimeout(timer); timer = null; } s.classList.add('sidebar-expanded'); }
        else if (e.clientX > 250) { if (!timer) timer = setTimeout(function() { s.classList.remove('sidebar-expanded'); timer = null; }, 120); }
        else { if (timer) { clearTimeout(timer); timer = null; } }
    }, { passive: true });
})();

// Mobile toggle visibility
(function() {
    function check() { var t = document.getElementById('mobileMenuToggle'); if(t) t.classList.toggle('visible', window.matchMedia('(max-width: 768px)').matches); }
    check(); window.addEventListener('resize', check);
})();

// ===== VERSÃO =====
async function carregarVersao() {
    // Versão da imagem instalada: o servidor já escreve no HTML (render.js).
}

async function verificarMostrarMenuAdmin() {
    const el = document.getElementById('menu-item-admin');
    if (!el || !window.supabase) return;
    try {
        if (await usuarioEhSuperAdminPlataforma()) {
            el.style.display = '';
        }
    } catch (e) {}
}

async function usuarioEhSuperAdminPlataforma() {
    if (!window.supabase) return false;
    try {
        const { data: { user } } = await window.supabase.auth.getUser();
        if (!user) return false;
        const { data } = await window.supabase.from('SAAS_Usuarios').select('super_admin').eq('auth_user_id', user.id).limit(1);
        return !!(data && data.length > 0 && data[0].super_admin === true);
    } catch (e) {
        return false;
    }
}
window.usuarioEhSuperAdminPlataforma = usuarioEhSuperAdminPlataforma;

// ===== DISPAROS DATA =====
let allDisparos = [];
let currentPage = 1;
const perPage = 10;
let editDisparoAtual = null;
let editSelectedConexoes = new Set();
let editSelectedEtiquetas = new Set();
let editSelectedCrmStages = [];
let editCatalogCache = { conexoes: [], etiquetas: [], stages: [], loadedForContaId: null };

function formatNumber(n) {
    return (n || 0).toLocaleString('pt-BR');
}

function formatDate(dateStr) {
    if (!dateStr) return '';
    const d = new Date(dateStr);
    const now = new Date();
    const diffMs = now - d;
    const diffDays = Math.floor(diffMs / (1000*60*60*24));
    if (diffDays === 0) return 'Hoje, ' + d.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
    if (diffDays === 1) return 'Ontem, ' + d.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
    return d.toLocaleDateString('pt-BR');
}

function getStatusInfo(status) {
    const s = (status || '').toLowerCase();
    if (s === 'em andamento' || s === 'ativo' || s === 'aguardando') return { label: 'Em progresso', class: 'in-progress', color: 'blue', icon: 'fa-solid fa-rocket', rowClass: '' };
    if (s === 'finalizado' || s === 'concluido' || s === 'concluído') return { label: 'Finalizado', class: 'completed', color: 'green', icon: 'fa-solid fa-check-circle', rowClass: '' };
    if (s === 'pausado') return { label: 'Pausado', class: 'paused', color: 'amber', icon: 'fa-regular fa-circle-pause', rowClass: 'row-paused' };
    if (s === 'cancelado' || s === 'erro' || s === 'error' || s === 'failed') return { label: 'Interrompido', class: 'error', color: 'red', icon: 'fa-solid fa-triangle-exclamation', rowClass: 'row-error' };
    return { label: status || 'Desconhecido', class: 'completed', color: 'blue', icon: 'fa-solid fa-paper-plane', rowClass: '' };
}

function updateKPIs(disparos) {
    const total = disparos.length;
    const emAndamento = disparos.filter(d => { const s = (d.StatusDisparo||'').toLowerCase(); return s === 'em andamento' || s === 'ativo' || s === 'aguardando'; }).length;
    const finalizados = disparos.filter(d => { const s = (d.StatusDisparo||'').toLowerCase(); return s === 'finalizado' || s === 'concluido' || s === 'concluído'; }).length;
    const totalMensagens = disparos.reduce((sum, d) => sum + (d.MensagensDisparadas || 0), 0);

    document.getElementById('kpiTotal').textContent = total;
    document.getElementById('kpiEmAndamento').textContent = emAndamento;
    document.getElementById('kpiFinalizados').textContent = finalizados;
    document.getElementById('kpiMensagens').textContent = formatNumber(totalMensagens);
}

function renderTable(disparos) {
    const tbody = document.getElementById('campaignsTableBody');
    if (!disparos || disparos.length === 0) {
        tbody.innerHTML = '<tr><td colspan="5" style="text-align: center; padding: 40px; color: #94a3b8; font-weight: 600;">Nenhum disparo encontrado.</td></tr>';
        document.getElementById('paginationBar').style.display = 'none';
        return;
    }

    const totalPages = Math.ceil(disparos.length / perPage);
    if (currentPage > totalPages) currentPage = totalPages;
    const start = (currentPage - 1) * perPage;
    const pageData = disparos.slice(start, start + perPage);

    let html = '';
    pageData.forEach(d => {
        const si = getStatusInfo(d.StatusDisparo);
        const total = d.TotalDisparos || 0;
        const enviadas = d.MensagensDisparadas || 0;
        const lidas = d.MensagensLidas || 0;
        const pct = total > 0 ? Math.round((enviadas / total) * 100) : 0;
        const pctText = si.class === 'error' ? 'Erro' : pct + '%';
        const tipo = d.TipoDisparo || 'Individual';
        const tipoIsApiOficial = String(tipo).toLowerCase() === 'apioficial';
        const tipoIsEmail = String(tipo).toLowerCase() === 'email' || String(tipo).toLowerCase() === 'e-mail';
        const metaLogoUrl = 'https://upload.wikimedia.org/wikipedia/commons/0/05/Meta_Platforms_Inc._logo_%28cropped%29.svg';
        const isApiOficial = d.apiOficial === true || tipoIsApiOficial;
        const detalhesUrl = tipoIsEmail
            ? ('__HUB_BACK_URL__/detalhes-disparo-email?id=' + d.id)
            : ('__HUB_BACK_URL__/detalhes-disparo?id=' + d.id);

        html += '<tr class="' + si.rowClass + '" style="cursor:pointer;" onclick="navigateToPage(\'' + detalhesUrl + '\')">';
        const nomeDisparo = (d.NomeDisparo && String(d.NomeDisparo).trim())
            ? String(d.NomeDisparo).trim()
            : ('Disparo #' + (d.id || ''));
        html += '<td><div class="campaign-cell">';
        html += '<div class="campaign-icon ' + si.color + '"><i class="' + si.icon + '"></i></div>';
        html += '<div><div class="campaign-name">' + nomeDisparo.replace(/</g, '&lt;') + '</div>';
        html += '<div class="campaign-date"><i class="fa-regular fa-clock" style="margin-right:4px;"></i> ' + formatDate(d.created_at) + '</div>';
        if (si.class === 'error') html += '<div class="campaign-error">Falha no envio</div>';
        html += '</div></div></td>';

        html += '<td><div>';
        if (tipoIsApiOficial) {
            html += '<span class="audience-badge-api-oficial"><img class="meta-logo-img" src="' + metaLogoUrl + '" alt="Meta"> API Oficial</span>';
        } else if (tipoIsEmail) {
            html += '<span class="audience-badge"><i class="fa-solid fa-envelope"></i> E-mail</span>';
        } else {
            const tipoIcon = tipo === 'Grupos' ? 'fa-solid fa-users' : 'fa-solid fa-address-book';
            const tipoLabel = tipo === 'Grupos' ? 'Grupos' : tipo;
            html += '<span class="audience-badge"><i class="' + tipoIcon + '"></i> ' + tipoLabel + '</span>';
        }
        html += '</div></td>';

        html += '<td><div class="progress-row">';
        if (isApiOficial) {
            html += '<span class="progress-text">' + formatNumber(enviadas) + ' / ' + formatNumber(total) + ' enviados · ' + formatNumber(lidas) + ' lidas</span>';
        } else {
            html += '<span class="progress-text">' + formatNumber(enviadas) + ' / ' + formatNumber(total) + ' enviados</span>';
        }
        html += '<span class="progress-percent ' + si.color + '">' + pctText + '</span>';
        html += '</div><div class="progress-bar-bg">';
        html += '<div class="progress-bar-fill ' + si.color + (si.class === 'in-progress' ? ' animated' : '') + '" style="width:' + pct + '%;"></div>';
        html += '</div></td>';

        html += '<td><span class="status-badge ' + si.class + '"><span class="status-dot"></span> ' + si.label + '</span></td>';

        html += '<td><div class="action-buttons">';
        // Pausar - quando Em andamento ou Aguardando
        const sLower = (d.StatusDisparo || '').toLowerCase();
        if (sLower !== 'cancelado' && sLower !== 'finalizado' && sLower !== 'concluido' && sLower !== 'concluído' && !isApiOficial) {
            html += '<button class="action-btn" title="Editar disparo" onclick="editarDisparo(' + d.id + ', event)"><i class="fa-solid fa-pen-to-square"></i></button>';
        }
        if (sLower === 'em andamento' || sLower === 'ativo' || sLower === 'aguardando') {
            html += '<button class="action-btn pause" title="Pausar" onclick="pausarDisparo(' + d.id + ', event)"><i class="fa-solid fa-pause"></i></button>';
            html += '<button class="action-btn cancel" title="Cancelar disparo" onclick="cancelarDisparo(' + d.id + ', event)"><i class="fa-solid fa-ban"></i></button>';
        }
        if (sLower === 'pausado') {
            html += '<button class="action-btn resume" title="Retomar disparo" onclick="retomarDisparo(' + d.id + ', event)"><i class="fa-solid fa-play"></i></button>';
        }
        // Excluir - quando Pausado, Cancelado ou Finalizado
        if (sLower === 'pausado' || sLower === 'cancelado' || sLower === 'finalizado' || sLower === 'concluido' || sLower === 'concluído') {
            html += '<button class="action-btn delete" title="Excluir" onclick="excluirDisparo(' + d.id + ', event)"><i class="fa-solid fa-trash"></i></button>';
        }
        // Ver detalhes - sempre
        html += '<button class="action-btn" title="Ver Detalhes" onclick="event.stopPropagation(); navigateToPage(\'' + detalhesUrl + '\')"><i class="fa-solid fa-chart-simple"></i></button>';
        html += '</div></td>';
        html += '</tr>';
    });
    tbody.innerHTML = html;

    // Pagination
    const pBar = document.getElementById('paginationBar');
    const pInfo = document.getElementById('paginationInfo');
    const pBtns = document.getElementById('paginationButtons');
    pBar.style.display = 'flex';
    const endIdx = Math.min(start + perPage, disparos.length);
    pInfo.textContent = 'Mostrando ' + (start+1) + ' a ' + endIdx + ' de ' + disparos.length + ' disparos';

    let btnsHtml = '<button class="pagination-btn ' + (currentPage <= 1 ? 'disabled' : '') + '" onclick="goToPage(' + (currentPage-1) + ')"><i class="fa-solid fa-chevron-left" style="font-size:10px;"></i></button>';
    for (let i = 1; i <= totalPages; i++) {
        btnsHtml += '<button class="pagination-btn ' + (i === currentPage ? 'active' : '') + '" onclick="goToPage(' + i + ')">' + i + '</button>';
    }
    btnsHtml += '<button class="pagination-btn ' + (currentPage >= totalPages ? 'disabled' : '') + '" onclick="goToPage(' + (currentPage+1) + ')"><i class="fa-solid fa-chevron-right" style="font-size:10px;"></i></button>';
    pBtns.innerHTML = btnsHtml;
}

function goToPage(page) {
    const totalPages = Math.ceil(allDisparos.length / perPage);
    if (page < 1 || page > totalPages) return;
    currentPage = page;
    renderTable(getFilteredDisparos());
}

function getFilteredDisparos() {
    let filtered = [...allDisparos];
    const searchInput = document.querySelector('.filter-search input');
    const statusSelect = document.querySelectorAll('.filter-select')[1];
    const tipoSelect = document.querySelectorAll('.filter-select')[0];

    if (searchInput && searchInput.value.trim()) {
        const q = searchInput.value.trim().toLowerCase();
        filtered = filtered.filter(d => {
            const id = String(d.id || '').toLowerCase();
            const tipo = (d.TipoDisparo || '').toLowerCase();
            return id.includes(q) || tipo.includes(q) || ('disparo #' + id).includes(q);
        });
    }

    if (tipoSelect && tipoSelect.value !== 'Todos os tipos') {
        const tipoFilter = tipoSelect.value.toLowerCase();
        filtered = filtered.filter(d => {
            const tipo = String(d.TipoDisparo || 'Individual').toLowerCase();
            const ehApi = d.apiOficial === true || tipo === 'apioficial';
            if (tipoFilter === 'api oficial') return ehApi;
            if (tipoFilter === 'grupos') return tipo === 'grupos';
            if (tipoFilter === 'e-mail' || tipoFilter === 'email') return tipo === 'email' || tipo === 'e-mail';
            if (tipoFilter === 'individual') return tipo === 'individual' && !ehApi;
            return tipo.includes(tipoFilter);
        });
    }

    if (statusSelect && statusSelect.value !== 'Qualquer Status') {
        const sf = statusSelect.value.toLowerCase();
        filtered = filtered.filter(d => {
            const s = (d.StatusDisparo || '').toLowerCase();
            if (sf === 'em andamento') return s === 'em andamento' || s === 'ativo' || s === 'aguardando';
            if (sf === 'finalizado') return s === 'finalizado' || s === 'concluido' || s === 'concluído';
            if (sf === 'pausado') return s === 'pausado';
            return true;
        });
    }

    return filtered;
}

function getMensagemArrayFromDisparo(d) {
    const src = d && d.Mensagens;
    if (Array.isArray(src)) return src;
    if (typeof src === 'string') {
        try { const parsed = JSON.parse(src); return Array.isArray(parsed) ? parsed : []; } catch(_) { return []; }
    }
    return [];
}

const EDIT_MEDIA_TIPOS = {
    image: { label: 'Imagem', icon: 'fa-image', accept: '.png,.jpg,.jpeg,image/png,image/jpeg' },
    video: { label: 'Vídeo', icon: 'fa-video', accept: 'video/*' },
    audio: { label: 'Áudio', icon: 'fa-microphone', accept: 'audio/*' },
    document: { label: 'Documento', icon: 'fa-file-lines', accept: '.pdf,.doc,.docx,.txt' }
};

function escEditHtml(v) {
    return String(v == null ? '' : v).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

function getEditMediaLink(media) {
    if (!media || typeof media !== 'object') return '';
    const link = media.link || media.url || '';
    return /^https?:\/\//i.test(String(link)) ? String(link) : '';
}

function getEditMediaNome(media) {
    if (!media) return '';
    if (media.filename || media.fileName) return media.filename || media.fileName;
    const link = getEditMediaLink(media);
    if (link) {
        try { return decodeURIComponent(new URL(link).pathname.split('/').pop() || '') || 'arquivo'; } catch (_) {}
    }
    return 'arquivo';
}

function renderEditMediaSlot(item) {
    const slot = item && item.querySelector('[data-med-media-slot]');
    if (!slot) return;
    const media = item._medMedia || null;
    const btns = Object.keys(EDIT_MEDIA_TIPOS).map(tipo => {
        const t = EDIT_MEDIA_TIPOS[tipo];
        const ativo = media && media.type === tipo ? ' active' : '';
        return '<label class="med-media-btn' + ativo + '"><i class="fa-solid ' + t.icon + '"></i> ' + t.label +
            '<input type="file" accept="' + t.accept + '" onchange="handleEditMediaUpload(this, \'' + tipo + '\')"></label>';
    }).join('');
    let preview = '';
    if (item._medUploading) {
        preview = '<div class="med-media-card"><span class="med-media-uploading"><i class="fa-solid fa-spinner fa-spin"></i> Fazendo upload...</span></div>';
    } else if (media) {
        const tipo = EDIT_MEDIA_TIPOS[media.type] ? media.type : 'document';
        const link = getEditMediaLink(media);
        const nome = escEditHtml(getEditMediaNome(media));
        let visual = '';
        if (link && tipo === 'image') visual = '<img class="med-media-img" src="' + escEditHtml(link) + '" alt="' + nome + '" loading="lazy">';
        else if (link && tipo === 'video') visual = '<video class="med-media-video" src="' + escEditHtml(link) + '" controls preload="metadata"></video>';
        else if (link && tipo === 'audio') visual = '<audio class="med-media-audio" src="' + escEditHtml(link) + '" controls preload="none"></audio>';
        preview = '<div class="med-media-card">' + visual +
            '<div class="med-media-info"><i class="fa-solid ' + EDIT_MEDIA_TIPOS[tipo].icon + ' med-media-icon"></i>' +
            '<div class="med-media-text"><span class="med-media-name">' + nome + '</span><span class="med-media-type">' + EDIT_MEDIA_TIPOS[tipo].label + '</span></div>' +
            (link ? '<a class="med-btn-link" href="' + escEditHtml(link) + '" target="_blank" rel="noopener"><i class="fa-solid fa-arrow-up-right-from-square"></i> Abrir</a>' : '') +
            '<button type="button" class="med-btn-link" onclick="removeEditMedia(this)"><i class="fa-solid fa-xmark"></i> Remover anexo</button>' +
            '</div></div>';
    }
    slot.innerHTML = preview + '<div class="med-media-label">' + (media ? 'Trocar anexo' : 'Anexar mídia (opcional)') + '</div><div class="med-media-btns">' + btns + '</div>';
}

function buildEditMensagemItem(idx, text, media) {
    const div = document.createElement('div');
    div.className = 'med-msg-item';
    div._medMedia = media && typeof media === 'object' ? media : null;
    div.innerHTML = '<div class="med-msg-head"><span class="med-msg-title">Mensagem ' + (idx + 1) + '</span>' +
        (idx > 0 ? '<button type="button" class="med-btn-link" onclick="removeMensagemEditDisparo(this)"><i class="fa-solid fa-trash"></i> Remover</button>' : '') + '</div>' +
        '<textarea class="med-textarea" data-med-msg-text placeholder="Digite a mensagem"></textarea>' +
        '<div class="med-media" data-med-media-slot></div>';
    div.querySelector('textarea').value = String(text || '');
    renderEditMediaSlot(div);
    return div;
}

function renderEditMensagensList(msgs) {
    const list = document.getElementById('editDisparoMensagensList');
    if (!list) return;
    const arr = Array.isArray(msgs) && msgs.length ? msgs : [''];
    list.innerHTML = '';
    arr.forEach((m, idx) => {
        const isObj = m && typeof m === 'object';
        list.appendChild(buildEditMensagemItem(idx, isObj ? (m.text || '') : String(m || ''), isObj ? m.media : null));
    });
}

function addMensagemEditDisparo() {
    const list = document.getElementById('editDisparoMensagensList');
    if (!list) return;
    list.appendChild(buildEditMensagemItem(list.querySelectorAll('.med-msg-item').length, '', null));
}
window.addMensagemEditDisparo = addMensagemEditDisparo;

function removeEditMedia(btn) {
    const item = btn && btn.closest('.med-msg-item');
    if (!item) return;
    item._medMedia = null;
    renderEditMediaSlot(item);
}
window.removeEditMedia = removeEditMedia;

async function handleEditMediaUpload(input, tipo) {
    const item = input && input.closest('.med-msg-item');
    const file = input && input.files && input.files[0];
    if (!item || !file) return;
    const maxSize = 16 * 1024 * 1024;
    if (file.size > maxSize) {
        input.value = '';
        await modalAlertaDisparo('Arquivo muito grande', 'O tamanho máximo permitido é 16MB.');
        return;
    }
    item._medUploading = true;
    renderEditMediaSlot(item);
    try {
        const formData = new FormData();
        formData.append('file', file, file.name);
        formData.append('originalFileName', file.name);
        const response = await fetch('__HUB_BACK_URL__/uploadmedia', { method: 'POST', body: formData });
        const responseText = await response.text();
        if (!response.ok) throw new Error('Erro no upload: ' + response.status);
        let uploadData;
        try { uploadData = JSON.parse(responseText); } catch (_) { throw new Error('Resposta inválida do servidor'); }
        if (!uploadData || !uploadData.link) throw new Error('Upload sem link');
        item._medMedia = { filename: file.name, mimetype: file.type, type: tipo, link: uploadData.link };
    } catch (e) {
        console.error('Erro no upload da mídia:', e);
        await modalAlertaDisparo('Erro', 'Não foi possível enviar o arquivo "' + file.name + '". Tente novamente.');
    } finally {
        item._medUploading = false;
        renderEditMediaSlot(item);
    }
}
window.handleEditMediaUpload = handleEditMediaUpload;

function collectEditMensagens() {
    return Array.from(document.querySelectorAll('#editDisparoMensagensList .med-msg-item')).map(item => {
        const text = (item.querySelector('[data-med-msg-text]')?.value || '').trim();
        const msg = {};
        if (text) msg.text = text;
        if (item._medMedia) msg.media = item._medMedia;
        return msg;
    }).filter(m => m.text || m.media);
}

function removeMensagemEditDisparo(btn) {
    const list = document.getElementById('editDisparoMensagensList');
    const rows = list ? list.querySelectorAll('.med-msg-item') : [];
    if (!btn || rows.length <= 1) return;
    btn.closest('.med-msg-item')?.remove();
    list.querySelectorAll('.med-msg-item').forEach((row, idx) => {
        const ttl = row.querySelector('.med-msg-title');
        if (ttl) ttl.textContent = 'Mensagem ' + (idx + 1);
    });
}
window.removeMensagemEditDisparo = removeMensagemEditDisparo;

function renderCheckList(containerId, items, selectedSet) {
    const el = document.getElementById(containerId);
    if (!el) return;
    const arr = Array.isArray(items) ? items : [];
    if (!arr.length) { el.innerHTML = '<span style="color:#94a3b8;font-size:.8rem">Nenhum item.</span>'; return; }
    el.innerHTML = arr.map(it => {
        const id = String(it.id);
        const checked = selectedSet.has(id) ? ' checked' : '';
        const label = String(it.label || ('#' + id)).replace(/</g,'&lt;');
        return '<label class="med-check-item"><input type="checkbox" value="' + id + '"' + checked + '> ' + label + '</label>';
    }).join('');
}

function renderEditConexoes() {
    const el = document.getElementById('editDisparoConexoes');
    if (!el) return;
    const arr = Array.isArray(editCatalogCache.conexoes) ? editCatalogCache.conexoes : [];
    if (!arr.length) {
        el.innerHTML = '<span style="color:#94a3b8;font-size:.8rem">Nenhuma conexão conectada. Conecte um WhatsApp primeiro.</span>';
        return;
    }
    el.innerHTML = arr.map(c => {
        const id = String(c.id);
        const label = String(c.label || ('Conexao ' + id));
        const initial = (label.trim().charAt(0) || '?').toUpperCase();
        const selected = editSelectedConexoes.has(id);
        const statusIcon = selected ? '✓' : '✗';
        const statusClass = selected ? 'connected' : 'disconnected';
        const cls = selected ? ' selected' : '';
        return '<div class="connection-card' + cls + '" onclick="toggleEditConexao(' + id + ')" data-connection-id="' + id + '">' +
            '<div class="connection-header">' +
            '<div class="connection-avatar">' + initial + '</div>' +
            '<div class="connection-info"><div class="connection-name">' + label.replace(/</g,'&lt;') + '</div><div class="connection-phone">' + id + '</div></div>' +
            '<div class="connection-status-pill ' + statusClass + '">' + statusIcon + '</div>' +
            '</div>' +
            '</div>';
    }).join('');
}

function toggleEditConexao(id) {
    const key = String(id);
    if (editSelectedConexoes.has(key)) editSelectedConexoes.delete(key);
    else editSelectedConexoes.add(key);
    renderEditConexoes();
}
window.toggleEditConexao = toggleEditConexao;

function selectAllEditConnections() {
    editSelectedConexoes = new Set((editCatalogCache.conexoes || []).map(c => String(c.id)));
    renderEditConexoes();
}
window.selectAllEditConnections = selectAllEditConnections;

async function refreshEditSegments() {
    if (!editDisparoAtual) return;
    let contaId;
    try { contaId = await obterUserIdComStatus(); } catch (_) { return; }
    if (!contaId) return;
    editCatalogCache.loadedForContaId = null;
    await loadEditCatalogIfNeeded(contaId);
    renderEditConexoes();
    renderEditEtiquetas();
    renderEditCrmSelects();
    renderEditCrmStageChips();
}
window.refreshEditSegments = refreshEditSegments;

async function loadEditCatalogIfNeeded(contaId) {
    if (editCatalogCache.loadedForContaId === contaId) return;
    const [{ data: cx }, { data: et }, { data: stages }, { data: quadros }] = await Promise.all([
        window.supabase.from('SAAS_Conexões').select('id, NomeConexao, instanceName, Apikey, apiOficial, "provedorApi", "urlApi"').eq('contaId', contaId).order('id'),
        window.supabase.from('SAAS_Etiquetas').select('id, nome').eq('contaId', contaId).order('nome'),
        window.supabase.from('SAAS_Etapas_Quadros').select('id, nome, quadroId').eq('contaId', contaId).order('nome'),
        window.supabase.from('SAAS_Quadros').select('id, nome').eq('contaId', contaId)
    ]);
    const qMap = {};
    (quadros || []).forEach(q => { qMap[String(q.id)] = q.nome || ('Quadro ' + q.id); });
    // Só conexões não oficiais (UazAPI/Evolution) com status conectado, mesma verificação de conexoes.html
    const candidatas = (cx || []).filter(c => c && c.apiOficial !== true && c.instanceName && c.Apikey);
    const conectadas = (await Promise.all(candidatas.map(async c => {
        try {
            const statusData = await window.HubLabelApi.connectionState(c, c.instanceName);
            return window.HubLabelApi.isOpenState(statusData) ? c : null;
        } catch (_) {
            return null;
        }
    }))).filter(Boolean);
    editCatalogCache = {
        loadedForContaId: contaId,
        conexoes: conectadas.map(c => ({ id: c.id, label: c.NomeConexao || c.instanceName || ('Conexao ' + c.id) })),
        etiquetas: (et || []).map(e => ({ id: e.id, label: e.nome || ('Etiqueta ' + e.id) })),
        stages: (stages || []).map(s => ({ id: s.id, quadroId: s.quadroId, nome: s.nome || ('Etapa ' + s.id), label: (qMap[String(s.quadroId)] ? qMap[String(s.quadroId)] + ' · ' : '') + (s.nome || ('Etapa ' + s.id)) })),
        quadros: (quadros || []).map(q => ({ id: q.id, nome: q.nome || ('CRM ' + q.id) }))
    };
}

function renderEditEtiquetas() {
    const el = document.getElementById('editDisparoEtiquetas');
    if (!el) return;
    const etiquetas = editCatalogCache.etiquetas || [];
    if (!etiquetas.length) {
        el.innerHTML = '<span style="color:#94a3b8;font-size:.8rem">Nenhuma etiqueta disponível.</span>';
        return;
    }
    el.innerHTML = etiquetas.map(e => {
        const id = String(e.id);
        const selected = editSelectedEtiquetas.has(id) ? ' selected' : '';
        const label = String(e.label || ('Etiqueta ' + id)).replace(/</g, '&lt;');
        return '<div class="list-card' + selected + '" data-list-id="' + id + '" onclick="toggleEditEtiqueta(' + id + ')">' +
            '<div class="list-info">' +
            '<span class="list-icon"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20.59 13.41L11 3.83a2 2 0 0 0-1.41-.58H4a2 2 0 0 0-2 2v5.59a2 2 0 0 0 .58 1.41L12.17 22a2 2 0 0 0 2.83 0l5.59-5.59a2 2 0 0 0 0-2.83z"></path><line x1="7" y1="7" x2="7.01" y2="7"></line></svg></span>' +
            '<span class="list-name">' + label + '</span>' +
            '</div>' +
            '</div>';
    }).join('');
}

function toggleEditEtiqueta(id) {
    const k = String(id);
    if (editSelectedEtiquetas.has(k)) editSelectedEtiquetas.delete(k);
    else editSelectedEtiquetas.add(k);
    renderEditEtiquetas();
}
window.toggleEditEtiqueta = toggleEditEtiqueta;

function renderEditCrmSelects() {
    const crmSel = document.getElementById('editCrmSelect');
    const stageSel = document.getElementById('editCrmStageSelect');
    if (!crmSel || !stageSel) return;
    crmSel.innerHTML = '<option value="">Selecione um CRM</option>' +
        (editCatalogCache.quadros || []).map(q => '<option value="' + q.id + '">' + String(q.nome).replace(/</g, '&lt;') + '</option>').join('');
    stageSel.innerHTML = '<option value="">Selecione uma etapa</option>';
    toggleEditAddStageButton();
}

function onEditCrmChange() {
    const crmId = Number(document.getElementById('editCrmSelect')?.value || 0);
    const stageSel = document.getElementById('editCrmStageSelect');
    if (!stageSel) return;
    const stages = (editCatalogCache.stages || []).filter(s => Number(s.quadroId) === crmId);
    stageSel.innerHTML = '<option value="">Selecione uma etapa</option>' +
        stages.map(s => '<option value="' + s.id + '">' + String(s.nome).replace(/</g, '&lt;') + '</option>').join('');
    toggleEditAddStageButton();
}
window.onEditCrmChange = onEditCrmChange;

function toggleEditAddStageButton() {
    const crmId = document.getElementById('editCrmSelect')?.value;
    const stageId = document.getElementById('editCrmStageSelect')?.value;
    const btn = document.getElementById('editAddCrmStageBtn');
    if (btn) btn.disabled = !(crmId && stageId);
}
window.toggleEditAddStageButton = toggleEditAddStageButton;

function renderEditCrmStageChips() {
    const el = document.getElementById('editDisparoCrmStages');
    if (!el) return;
    if (!editSelectedCrmStages.length) {
        el.innerHTML = '<span style="color:#94a3b8;font-size:.8rem">Nenhuma etapa selecionada.</span>';
        return;
    }
    el.innerHTML = editSelectedCrmStages.map((s, idx) =>
        '<span class="crm-stage-chip">' + String(s.crmNome + ' > ' + s.stageNome).replace(/</g, '&lt;') +
        ' <button type="button" onclick="removeEditCrmStage(' + idx + ')">&times;</button></span>'
    ).join('');
}

function addSelectedEditCrmStage() {
    const crmSel = document.getElementById('editCrmSelect');
    const stageSel = document.getElementById('editCrmStageSelect');
    const crmId = Number(crmSel?.value || 0);
    const stageId = Number(stageSel?.value || 0);
    if (!crmId || !stageId) return;
    const crm = (editCatalogCache.quadros || []).find(q => Number(q.id) === crmId);
    const stage = (editCatalogCache.stages || []).find(s => Number(s.id) === stageId);
    if (!crm || !stage) return;
    if (editSelectedCrmStages.some(x => Number(x.crmId) === crmId && Number(x.stageId) === stageId)) return;
    editSelectedCrmStages.push({ crmId, crmNome: crm.nome, stageId, stageNome: stage.nome });
    renderEditCrmStageChips();
}
window.addSelectedEditCrmStage = addSelectedEditCrmStage;

function removeEditCrmStage(idx) {
    editSelectedCrmStages.splice(idx, 1);
    renderEditCrmStageChips();
}
window.removeEditCrmStage = removeEditCrmStage;

function openEditDisparoModalUI() {
    document.getElementById('modalEditDisparoOverlay')?.classList.add('show');
}
function closeEditDisparoModal() {
    editDisparoAtual = null;
    editSelectedConexoes = new Set();
    editSelectedEtiquetas = new Set();
    editSelectedCrmStages = [];
    document.getElementById('modalEditDisparoOverlay')?.classList.remove('show');
}
window.closeEditDisparoModal = closeEditDisparoModal;

function formatDatetimeLocalForInput(dt) {
    if (!dt) return '';
    const d = new Date(dt);
    if (isNaN(d.getTime())) return '';
    const pad = n => String(n).padStart(2, '0');
    return d.getFullYear() + '-' + pad(d.getMonth()+1) + '-' + pad(d.getDate()) + 'T' + pad(d.getHours()) + ':' + pad(d.getMinutes());
}

function formatTimeForInput(val) {
    if (val == null || val === '') return '';
    const m = String(val).match(/(\d{1,2}):(\d{2})/);
    return m ? `${m[1].padStart(2, '0')}:${m[2]}` : '';
}

function getValidEditConnectionIdSet() {
    return new Set((editCatalogCache.conexoes || []).map(c => String(c.id)));
}

function sanitizeEditSelectedConexoes() {
    const valid = getValidEditConnectionIdSet();
    editSelectedConexoes = new Set([...editSelectedConexoes].filter(id => valid.has(String(id))));
}

function getDisparoEtiquetaIds(d) {
    const raw = d.idEtiquetas ?? d.idListas ?? [];
    return Array.isArray(raw) ? raw : [];
}

function applyDisparoSettingsToEditForm(d) {
    const elMin = document.getElementById('editIntervalMin');
    const elMax = document.getElementById('editIntervalMax');
    const elPauseAfter = document.getElementById('editPauseAfter');
    const elPauseMin = document.getElementById('editPauseMinutes');
    const elStart = document.getElementById('editStartTime');
    const elEnd = document.getElementById('editEndTime');
    // Disparos antigos podem ter intervalo abaixo de 5s: a edição já abre com o piso de 5s.
    const intervaloMin = Math.max(5, parseInt(d.intervaloMin, 10) || 30);
    const intervaloMax = Math.max(intervaloMin, parseInt(d.intervaloMax, 10) || 60);
    if (elMin) elMin.value = String(intervaloMin);
    if (elMax) elMax.value = String(intervaloMax);
    if (elMin && elMax) {
        elMin.onchange = elMax.onchange = () => {
            const min = Math.max(5, parseInt(elMin.value, 10) || 30);
            elMin.value = String(min);
            elMax.value = String(Math.max(min, parseInt(elMax.value, 10) || 60));
        };
    }
    if (elPauseAfter) elPauseAfter.value = d.PausaAposMensagens != null && d.PausaAposMensagens !== '' ? String(d.PausaAposMensagens) : '20';
    if (elPauseMin) elPauseMin.value = d.PausaMinutos != null && d.PausaMinutos !== '' ? String(d.PausaMinutos) : '10';
    if (elStart) elStart.value = formatTimeForInput(d.StartTime) || '08:00';
    if (elEnd) elEnd.value = formatTimeForInput(d.EndTime) || '18:00';
    const dias = Array.isArray(d.DiasSelecionados) && d.DiasSelecionados.length
        ? d.DiasSelecionados.map(x => Number(x) === 7 ? 0 : Number(x)).filter(Number.isFinite)
        : [1, 2, 3, 4, 5, 6, 0];
    setEditSelectedDays(dias);
    const scheduleToggle = document.getElementById('editScheduleToggle');
    const scheduleDataEl = document.getElementById('editScheduleData');
    if (scheduleDataEl) scheduleDataEl.value = formatDatetimeLocalForInput(d.DataAgendamento);
    if (scheduleToggle) scheduleToggle.checked = !!d.DataAgendamento;
    toggleEditScheduleInput();
}

function setEditSelectedDays(days) {
    const selected = new Set((days || []).map(String));
    document.querySelectorAll('#editSelectedDays .day-btn').forEach(btn => {
        const v = btn.getAttribute('data-day') || '';
        btn.classList.toggle('selected', selected.has(v));
    });
}

function getEditSelectedDays() {
    return Array.from(document.querySelectorAll('#editSelectedDays .day-btn.selected'))
        .map(btn => Number(btn.getAttribute('data-day')))
        .filter(Number.isFinite);
}

function toggleEditDayBtn(btn) {
    if (!btn) return;
    btn.classList.toggle('selected');
}

function updateEditMentionToggleUI() {
    const chk = document.getElementById('editMentionAll');
    const sw = document.getElementById('editMentionToggleSwitch');
    const ic = document.getElementById('editMentionToggleIcon');
    if (!chk || !sw || !ic) return;
    if (chk.checked) {
        sw.classList.add('active');
        ic.textContent = '✓';
    } else {
        sw.classList.remove('active');
        ic.textContent = '✗';
    }
}

function handleEditMentionToggleClick() {
    const chk = document.getElementById('editMentionAll');
    if (!chk) return;
    chk.checked = !chk.checked;
    updateEditMentionToggleUI();
}
window.handleEditMentionToggleClick = handleEditMentionToggleClick;

function toggleEditScheduleInput() {
    const toggle = document.getElementById('editScheduleToggle');
    const box = document.getElementById('editScheduleInputContainer');
    if (!toggle || !box) return;
    box.style.display = toggle.checked ? 'block' : 'none';
}
window.toggleEditScheduleInput = toggleEditScheduleInput;

async function editarDisparo(id, event) {
    if (event) event.stopPropagation();
    const d = allDisparos.find(x => Number(x.id) === Number(id));
    if (!d) { await modalAlertaDisparo('Erro', 'Disparo nao encontrado.'); return; }
    const sLower = String(d.StatusDisparo || '').toLowerCase();
    if (sLower === 'cancelado' || sLower === 'finalizado' || sLower === 'concluido' || sLower === 'concluído') {
        await modalAlertaDisparo('Edicao indisponível', 'Este disparo nao pode mais ser editado.');
        return;
    }
    const isGrupo = String(d.TipoDisparo || '').toLowerCase() === 'grupos';
    let contaId;
    try { contaId = await obterUserIdComStatus(); } catch (err) { if (err.message === 'STATUS_BLOQUEADO') return; throw err; }
    if (!contaId) return;
    editCatalogCache.loadedForContaId = null;
    await loadEditCatalogIfNeeded(contaId);
    editDisparoAtual = d;
    document.getElementById('editDisparoNome').value = d.NomeDisparo || '';
    applyDisparoSettingsToEditForm(d);

    const validConnIds = getValidEditConnectionIdSet();
    editSelectedConexoes = new Set((d.idConexoes || []).map(x => String(x)).filter(id => validConnIds.has(id)));
    editSelectedEtiquetas = new Set(getDisparoEtiquetaIds(d).map(x => String(x)));
    editSelectedCrmStages = [];
    renderEditConexoes();
    renderEditEtiquetas();
    renderEditCrmSelects();
    renderEditCrmStageChips();
    renderEditMensagensList(getMensagemArrayFromDisparo(d));
    const mentionRow = document.getElementById('editGroupMentionRow');
    const mentionChk = document.getElementById('editMentionAll');
    if (mentionRow) mentionRow.style.display = isGrupo ? 'flex' : 'none';
    if (mentionChk) mentionChk.checked = false;
    if (isGrupo) {
        try {
            const { data } = await window.supabase
                .from('SAAS_Detalhes_Disparos')
                .select('FakeCall')
                .eq('idDisparo', d.id)
                .order('id', { ascending: false })
                .limit(1)
                .maybeSingle();
            if (mentionChk) mentionChk.checked = !!(data && data.FakeCall);
        } catch (_) {}
    }
    updateEditMentionToggleUI();
    await aplicarTravasTemplateEdicao(d, contaId, isGrupo);
    openEditDisparoModalUI();
}
window.editarDisparo = editarDisparo;

/**
 * Disparo criado com template de disparo (ou conta com "bloquear disparos personalizados"): as mensagens
 * não mudam na edição; se o template define as regras, intervalo/pausa/horário/dias também não.
 * O edit_disparo do banco aplica a mesma regra; aqui só mostra travado.
 */
async function aplicarTravasTemplateEdicao(d, contaId, isGrupo) {
    const lista = document.getElementById('editDisparoMensagensList');
    const avisoMsgs = document.getElementById('editMsgsTravadasAviso');
    const avisoRegras = document.getElementById('editRegrasTravadasAviso');
    const camposRegras = ['editIntervalMin', 'editIntervalMax', 'editPauseAfter', 'editPauseMinutes', 'editStartTime', 'editEndTime'];
    const dias = document.getElementById('editSelectedDays');
    const travar = (msgs, regras, textoMsgs) => {
        if (lista) {
            lista.classList.toggle('med-travado', msgs);
            lista.querySelectorAll('textarea').forEach(t => { t.readOnly = msgs; });
        }
        if (avisoMsgs) {
            avisoMsgs.hidden = !msgs;
            const span = avisoMsgs.querySelector('span');
            if (span) span.textContent = textoMsgs || '';
        }
        if (avisoRegras) avisoRegras.hidden = !regras;
        camposRegras.forEach(id => { const el = document.getElementById(id); if (el) el.disabled = regras; });
        if (dias) dias.classList.toggle('med-regras-travadas', regras);
    };
    travar(false, false);
    if (isGrupo || !window.supabase) return;
    let tplId = null, regras = null, bloqueado = false;
    try {
        const { data } = await window.supabase.from('SAAS_Disparos').select('idTemplateDisparo').eq('id', d.id).maybeSingle();
        tplId = data && data.idTemplateDisparo != null ? data.idTemplateDisparo : null;
    } catch (_) {}
    try {
        const { data } = await window.supabase.from('SAAS_Contas').select('bloquearDisparosPersonalizados').eq('id', contaId).maybeSingle();
        bloqueado = !!(data && data.bloquearDisparosPersonalizados);
    } catch (_) {}
    if (tplId != null) {
        try {
            const { data } = await window.supabase.from('SAAS_Templates_Disparo').select('regras').eq('id', tplId).maybeSingle();
            regras = data && data.regras && typeof data.regras === 'object' && !Array.isArray(data.regras) ? data.regras : null;
        } catch (_) {}
    }
    const texto = tplId != null
        ? 'Mensagens do template de disparo: não podem ser editadas.'
        : 'Esta conta bloqueia disparos personalizados: as mensagens não podem ser editadas.';
    travar(tplId != null || bloqueado, !!regras, texto);
}

function collectCheckedValues(containerId) {
    const root = document.getElementById(containerId);
    if (!root) return [];
    return Array.from(root.querySelectorAll('input[type="checkbox"]:checked')).map(i => Number(i.value)).filter(Number.isFinite);
}

async function saveEditDisparo() {
    if (!editDisparoAtual) return;
    const nome = (document.getElementById('editDisparoNome').value || '').trim();
    if (document.querySelector('#editDisparoMensagensList .med-media-uploading')) {
        await modalAlertaDisparo('Aguarde', 'Espere o upload do anexo terminar antes de salvar.');
        return;
    }
    const mensagens = collectEditMensagens();
    sanitizeEditSelectedConexoes();
    const validConnNumIds = new Set((editCatalogCache.conexoes || []).map(c => Number(c.id)).filter(Number.isFinite));
    const selectedConnections = Array.from(editSelectedConexoes)
        .map(Number)
        .filter(id => Number.isFinite(id) && validConnNumIds.has(id))
        .map(id => ({ id }));
    const selectedEtiquetas = Array.from(editSelectedEtiquetas).map(Number).filter(Number.isFinite);
    const selectedStages = editSelectedCrmStages.map(item => ({ stageId: Number(item.stageId), crmId: Number(item.crmId), crmNome: item.crmNome, stageNome: item.stageNome }))
        .filter(item => Number.isFinite(item.stageId));
    const selectedDays = getEditSelectedDays();
    if (!mensagens.length) { await modalAlertaDisparo('Validação', 'Adicione pelo menos uma mensagem.'); return; }
    if (!selectedConnections.length) { await modalAlertaDisparo('Validação', 'Selecione pelo menos uma conexao.'); return; }
    if (!selectedDays.length) { await modalAlertaDisparo('Validação', 'Selecione ao menos um dia da semana.'); return; }
    const editIntervalMin = parseInt(document.getElementById('editIntervalMin').value || '30', 10);
    const editIntervalMax = parseInt(document.getElementById('editIntervalMax').value || '60', 10);
    if (!Number.isFinite(editIntervalMin) || editIntervalMin < 5) { await modalAlertaDisparo('Validação', 'O intervalo mínimo entre mensagens é de 5 segundos.'); return; }
    if (!Number.isFinite(editIntervalMax) || editIntervalMax < editIntervalMin) { await modalAlertaDisparo('Validação', 'O intervalo máximo deve ser maior ou igual ao mínimo.'); return; }
    let contaId;
    try { contaId = await obterUserIdComStatus(); } catch (err) { if (err.message === 'STATUS_BLOQUEADO') return; throw err; }
    if (!contaId) return;
    const settings = {
        scheduleData: (document.getElementById('editScheduleToggle')?.checked && (document.getElementById('editScheduleData').value || ''))
            ? new Date(document.getElementById('editScheduleData').value).toISOString()
            : null,
        intervalMin: editIntervalMin,
        intervalMax: editIntervalMax,
        pauseAfterMessages: parseInt(document.getElementById('editPauseAfter').value || '20', 10),
        pauseMinutes: parseInt(document.getElementById('editPauseMinutes').value || '10', 10),
        startTime: document.getElementById('editStartTime').value || '08:00',
        endTime: document.getElementById('editEndTime').value || '18:00',
        selectedDays,
        crmFilters: selectedStages
    };
    if (String(editDisparoAtual.TipoDisparo || '').toLowerCase() === 'grupos') {
        settings.mencionarTodos = !!document.getElementById('editMentionAll')?.checked;
    }
    const payload = {
        idDisparo: editDisparoAtual.id,
        userId: contaId,
        nomeCampanha: nome || ('Disparo #' + editDisparoAtual.id),
        nomeDisparo: nome || ('Disparo #' + editDisparoAtual.id),
        connections: selectedConnections,
        idEtiqueta: selectedEtiquetas,
        idLista: selectedEtiquetas,
        mensagens,
        settings
    };
    const btn = document.getElementById('btnSalvarEditDisparo');
    if (btn) btn.disabled = true;
    try {
        const rpcName = String(editDisparoAtual.TipoDisparo || '').toLowerCase() === 'grupos'
            ? 'edit_disparo_grupo'
            : 'edit_disparo';
        const { error } = await window.supabase.rpc(rpcName, { p_payload: payload });
        if (error) throw error;
        showSuccess('Disparo atualizado com sucesso.');
        closeEditDisparoModal();
        await loadDisparos();
    } catch (e) {
        console.error('Erro ao editar disparo:', e);
        await modalAlertaDisparo('Erro', 'Erro ao editar disparo: ' + (e.message || 'desconhecido'));
    } finally {
        if (btn) btn.disabled = false;
    }
}
window.saveEditDisparo = saveEditDisparo;

async function retomarDisparo(id, event) {
    event.stopPropagation();
    const ok = await abrirModalDisparo({
        title: 'Retomar disparo',
        message: 'Deseja retomar este disparo?',
        confirmText: 'Retomar'
    });
    if (!ok) return;
    let contaId;
    try {
        contaId = await obterUserIdComStatus();
    } catch (err) {
        if (err.message === 'STATUS_BLOQUEADO') return;
        console.error('Erro ao obter conta:', err);
        await modalAlertaDisparo('Sessão', 'Nao foi possível validar a sessão.');
        return;
    }
    if (!contaId) {
        await modalAlertaDisparo('Sessão inválida', 'Faça login novamente.');
        return;
    }
    try {
        const { error } = await window.supabase.rpc('resume_disparo', {
            p_disparo_id: parseInt(id, 10),
            p_user_id: contaId
        });
        if (error) throw error;
        showSuccess('Disparo retomado com sucesso.');
        await loadDisparos();
    } catch (e) {
        console.error('Erro ao retomar:', e);
        await modalAlertaDisparo('Erro', 'Erro ao retomar disparo: ' + (e.message || 'desconhecido'));
    }
}

async function pausarDisparo(id, event) {
    event.stopPropagation();
    const ok = await abrirModalDisparo({
        title: 'Pausar disparo',
        message: 'Deseja pausar este disparo?',
        confirmText: 'Pausar'
    });
    if (!ok) return;
    try {
        const { error } = await window.supabase
            .from('SAAS_Disparos')
            .update({ StatusDisparo: 'Pausado' })
            .eq('id', id);
        if (error) throw error;
        showSuccess('Disparo pausado com sucesso.');
        await loadDisparos();
    } catch (e) {
        console.error('Erro ao pausar:', e);
        await modalAlertaDisparo('Erro', 'Erro ao pausar disparo: ' + (e.message || 'desconhecido'));
    }
}

async function cancelarDisparo(id, event) {
    event.stopPropagation();
    const ok = await abrirModalDisparo({
        title: 'Cancelar disparo',
        message: 'O envio será interrompido e o status ficará como cancelado. Deseja continuar?',
        confirmText: 'Confirmar cancelamento'
    });
    if (!ok) return;
    try {
        const { error } = await window.supabase
            .from('SAAS_Disparos')
            .update({ StatusDisparo: 'Cancelado' })
            .eq('id', id);
        if (error) throw error;
        await loadDisparos();
    } catch (e) {
        console.error('Erro ao cancelar:', e);
        await modalAlertaDisparo('Erro', 'Erro ao cancelar disparo: ' + (e.message || 'desconhecido'));
    }
}

async function excluirDisparo(id, event) {
    event.stopPropagation();
    const ok = await abrirModalDisparo({
        title: 'Excluir disparo',
        message: 'Tem certeza que deseja excluir este disparo? Esta ação nao pode ser desfeita.',
        confirmText: 'Excluir',
        danger: true
    });
    if (!ok) return;
    try {
        const { error } = await window.supabase
            .from('SAAS_Disparos')
            .delete()
            .eq('id', id);
        if (error) throw error;
        showSuccess('Disparo excluido com sucesso.');
        await loadDisparos();
    } catch (e) {
        console.error('Erro ao excluir:', e);
        await modalAlertaDisparo('Erro', 'Erro ao excluir disparo: ' + (e.message || 'desconhecido'));
    }
}

async function carregarContagemLidasPorDisparo(disparos) {
    const mapa = {};
    if (!disparos || !disparos.length || !window.supabase) return mapa;
    const ids = disparos
        .filter(d => d && (d.apiOficial === true || String(d.TipoDisparo || '').toLowerCase() === 'apioficial'))
        .map(d => d.id)
        .filter(id => id != null);
    if (!ids.length) return mapa;
    ids.forEach(id => { mapa[id] = 0; });
    const ID_CHUNK = 100;
    const PAGE = 1000;
    for (let i = 0; i < ids.length; i += ID_CHUNK) {
        const chunk = ids.slice(i, i + ID_CHUNK);
        let from = 0;
        while (true) {
            const { data, error } = await window.supabase
                .from('SAAS_Detalhes_Disparos')
                .select('idDisparo')
                .in('idDisparo', chunk)
                .eq('mensagemLida', true)
                .range(from, from + PAGE - 1);
            if (error) {
                console.warn('Erro ao carregar mensagens lidas:', error);
                break;
            }
            const batch = Array.isArray(data) ? data : [];
            batch.forEach(row => {
                const id = row.idDisparo;
                if (id != null) mapa[id] = (mapa[id] || 0) + 1;
            });
            if (batch.length < PAGE) break;
            from += PAGE;
        }
    }
    return mapa;
}

async function loadDisparos() {
    try {
        const contaId = await obterUserIdComStatus();
        if (!contaId) {
            window.location.replace(LOGIN_URL);
            return;
        }

        const { data, error } = await window.supabase
            .from('SAAS_Disparos')
            .select('id, created_at, TipoDisparo, TotalDisparos, MensagensDisparadas, StatusDisparo, contaId, NomeDisparo, Mensagens, idEtiquetas, idConexoes, intervaloMin, intervaloMax, PausaAposMensagens, PausaMinutos, StartTime, EndTime, DataAgendamento, DiasSelecionados, apiOficial')
            .eq('contaId', contaId)
            .order('created_at', { ascending: false });

        if (error) throw error;

        const lista = data || [];
        const lidasPorDisparo = await carregarContagemLidasPorDisparo(lista);
        allDisparos = lista.map(d => ({
            ...d,
            MensagensLidas: lidasPorDisparo[d.id] || 0
        }));
        updateKPIs(allDisparos);
        currentPage = 1;
        renderTable(getFilteredDisparos());
    } catch (error) {
        if (error.message === 'STATUS_BLOQUEADO') return;
        console.error('Erro ao carregar disparos:', error);
        document.getElementById('campaignsTableBody').innerHTML = '<tr><td colspan="5" style="text-align:center;padding:40px;color:#ef4444;font-weight:600;">Erro ao carregar disparos: ' + (error.message || 'desconhecido') + '</td></tr>';
    }
}

// Filter event listeners
document.addEventListener('DOMContentLoaded', function() {
    const searchInput = document.querySelector('.filter-search input');
    if (searchInput) searchInput.addEventListener('input', function() { currentPage = 1; renderTable(getFilteredDisparos()); });

    document.querySelectorAll('.filter-select').forEach(function(sel) {
        sel.addEventListener('change', function() { currentPage = 1; renderTable(getFilteredDisparos()); });
    });

    // Atualizar button
    const refreshButton = document.querySelector('.btn-atualizar');
    if (refreshButton) {
        refreshButton.addEventListener('click', function() { loadDisparos(); });
    }

    document.querySelectorAll('#editSelectedDays .day-btn').forEach(btn => {
        btn.addEventListener('click', function() { toggleEditDayBtn(btn); });
    });
});

// ===== INIT =====
let _configApiOficialDisponivel = false;
let _configApiOficialVerificada = false;

async function verificarConfigApiOficialDisponivel() {
    if (!window.supabase) return false;
    try {
        const ehSuperAdmin = await usuarioEhSuperAdminPlataforma();
        const { data, error } = await window.supabase.rpc('get_config_api_oficial_sdk');
        if (!error && data && data.app_id && data.config_id) {
            return data.visivel === true || ehSuperAdmin;
        }
        if (ehSuperAdmin) {
            const { data: row, error: rowError } = await window.supabase
                .from('SAAS_Config_ApiOficial')
                .select('app_id, config_id')
                .eq('id', 1)
                .maybeSingle();
            return !rowError && !!(row && row.app_id && row.config_id);
        }
        return false;
    } catch (e) {
        console.warn('Config API Oficial:', e);
        return false;
    }
}

async function aplicarVisibilidadeOpcaoApiOficialModal() {
    const el = document.getElementById('modalNovaCampanhaOpcaoApiOficial');
    if (!el) return;
    if (!_configApiOficialVerificada) {
        _configApiOficialDisponivel = await verificarConfigApiOficialDisponivel();
        _configApiOficialVerificada = true;
    }
    el.style.display = _configApiOficialDisponivel ? '' : 'none';
}

let _planoLiberaEmailVerificado = false;
let _planoLiberaEmail = false;

async function verificarPlanoLiberaEmail() {
    try {
        if (!window.supabase) return false;
        const contaId = await obterUserIdComStatus();
        if (!contaId) return false;
        const { data, error } = await window.supabase
            .from('vw_Contas_Com_Plano')
            .select('liberarEmail')
            .eq('id', contaId)
            .maybeSingle();
        if (!error && data && data.liberarEmail === true) return true;
        if (!error && data) return data.liberarEmail === true;
        const { data: conta } = await window.supabase
            .from('SAAS_Contas')
            .select('plano')
            .eq('id', contaId)
            .maybeSingle();
        if (!conta?.plano) return false;
        const { data: plano } = await window.supabase
            .from('SAAS_Planos')
            .select('liberarEmail')
            .eq('id', conta.plano)
            .maybeSingle();
        return plano?.liberarEmail === true;
    } catch (e) {
        console.warn('Plano e-mail:', e);
        return false;
    }
}

async function aplicarVisibilidadeOpcaoEmailModal() {
    const el = document.getElementById('modalNovaCampanhaOpcaoEmail');
    const filtro = document.getElementById('filtroTipoEmail');
    if (!_planoLiberaEmailVerificado) {
        _planoLiberaEmail = await verificarPlanoLiberaEmail();
        _planoLiberaEmailVerificado = true;
    }
    if (el) el.style.display = _planoLiberaEmail ? '' : 'none';
    if (filtro) filtro.hidden = !_planoLiberaEmail;
}

async function abrirModalNovaCampanha() {
    await aplicarVisibilidadeOpcaoApiOficialModal();
    await aplicarVisibilidadeOpcaoEmailModal();
    const modal = document.getElementById('modalNovaCampanha');
    if (modal) modal.style.display = 'flex';
}

async function init() {
    // Wait for supabase to be ready
    let attempts = 0;
    while (!window.supabase && attempts < 20) { await new Promise(r => setTimeout(r, 100)); attempts++; }

    if (!(await checkAuth())) return;

    verificarMostrarMenuAdmin();
    carregarVersao();
    // A lista sai junto com as checagens de plano/API Oficial (antes, esperava as duas).
    loadDisparos();
    await Promise.all([aplicarVisibilidadeOpcaoApiOficialModal(), aplicarVisibilidadeOpcaoEmailModal()]);

    // Realtime updates
    if (window.supabase) {
        window.supabase
            .channel('disparos-realtime')
            .on('postgres_changes', { event: '*', schema: 'public', table: 'SAAS_Disparos' }, () => { loadDisparos(); })
            .subscribe();
    }
}

init();
