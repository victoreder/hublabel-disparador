import { exporNoWindow } from '@/nucleo/legado.js';
import { getCookie, setCookie } from '@/nucleo/cookies.js';

// Nomes globais do script antigo (usados em onclick="..." e por outros scripts da tela).
exporNoWindow({
    get selectedConnection() { return selectedConnection; }, set selectedConnection(v) { selectedConnection = v; },
    get toggleDayBtn() { return toggleDayBtn; }, set toggleDayBtn(v) { toggleDayBtn = v; },
    get toggleScheduleInput() { return toggleScheduleInput; }, set toggleScheduleInput(v) { toggleScheduleInput = v; },
    get getCookie() { return getCookie; },
    get obterUserIdComStatus() { return obterUserIdComStatus; }, set obterUserIdComStatus(v) { obterUserIdComStatus = v; },
    get getSecureUserId() { return getSecureUserId; }, set getSecureUserId(v) { getSecureUserId = v; },
    get logoutAndRedirectAcessoBloqueado() { return logoutAndRedirectAcessoBloqueado; }, set logoutAndRedirectAcessoBloqueado(v) { logoutAndRedirectAcessoBloqueado = v; },
    get redirectToHistorico() { return redirectToHistorico; }, set redirectToHistorico(v) { redirectToHistorico = v; },
    get handleToggleClick() { return handleToggleClick; }, set handleToggleClick(v) { handleToggleClick = v; },
    get updateToggleVisual() { return updateToggleVisual; }, set updateToggleVisual(v) { updateToggleVisual = v; },
    get toggleAllGroups() { return toggleAllGroups; }, set toggleAllGroups(v) { toggleAllGroups = v; },
    get loadConnections() { return loadConnections; }, set loadConnections(v) { loadConnections = v; },
    get isConexaoUazapi() { return isConexaoUazapi; }, set isConexaoUazapi(v) { isConexaoUazapi = v; },
    get garantirUrlUazapi() { return garantirUrlUazapi; }, set garantirUrlUazapi(v) { garantirUrlUazapi = v; },
    get conexaoEstaConectada() { return conexaoEstaConectada; }, set conexaoEstaConectada(v) { conexaoEstaConectada = v; },
    get obterStatusConexaoApi() { return obterStatusConexaoApi; }, set obterStatusConexaoApi(v) { obterStatusConexaoApi = v; },
    get checkConnectionsStatus() { return checkConnectionsStatus; }, set checkConnectionsStatus(v) { checkConnectionsStatus = v; },
    get renderConnections() { return renderConnections; }, set renderConnections(v) { renderConnections = v; },
    get renderNoConnections() { return renderNoConnections; }, set renderNoConnections(v) { renderNoConnections = v; },
    get renderConnectionError() { return renderConnectionError; }, set renderConnectionError(v) { renderConnectionError = v; },
    get selectConnection() { return selectConnection; }, set selectConnection(v) { selectConnection = v; },
    get updateSelectedConnectionDisplay() { return updateSelectedConnectionDisplay; }, set updateSelectedConnectionDisplay(v) { updateSelectedConnectionDisplay = v; },
    get checkWhatsAppWarning() { return checkWhatsAppWarning; }, set checkWhatsAppWarning(v) { checkWhatsAppWarning = v; },
    get goToListas() { return goToListas; }, set goToListas(v) { goToListas = v; },
    get normalizeCustomFieldKey() { return normalizeCustomFieldKey; }, set normalizeCustomFieldKey(v) { normalizeCustomFieldKey = v; },
    get loadCustomFields() { return loadCustomFields; }, set loadCustomFields(v) { loadCustomFields = v; },
    get loadLists() { return loadLists; }, set loadLists(v) { loadLists = v; },
    get renderLists() { return renderLists; }, set renderLists(v) { renderLists = v; },
    get renderNoLists() { return renderNoLists; }, set renderNoLists(v) { renderNoLists = v; },
    get renderListError() { return renderListError; }, set renderListError(v) { renderListError = v; },
    get toggleList() { return toggleList; }, set toggleList(v) { toggleList = v; },
    get formatNumberPtBr() { return formatNumberPtBr; }, set formatNumberPtBr(v) { formatNumberPtBr = v; },
    get parseEligibleCountFromDisplay() { return parseEligibleCountFromDisplay; }, set parseEligibleCountFromDisplay(v) { parseEligibleCountFromDisplay = v; },
    get getEligibleGroupsCountFromUI() { return getEligibleGroupsCountFromUI; }, set getEligibleGroupsCountFromUI(v) { getEligibleGroupsCountFromUI = v; },
    get hmToSec() { return hmToSec; }, set hmToSec(v) { hmToSec = v; },
    get isoDowFromCalendar() { return isoDowFromCalendar; }, set isoDowFromCalendar(v) { isoDowFromCalendar = v; },
    get pad2() { return pad2; }, set pad2(v) { pad2 = v; },
    get utcMsAtSaoPauloWall() { return utcMsAtSaoPauloWall; }, set utcMsAtSaoPauloWall(v) { utcMsAtSaoPauloWall = v; },
    get spWallFromUtcMs() { return spWallFromUtcMs; }, set spWallFromUtcMs(v) { spWallFromUtcMs = v; },
    get addCalendarDaysSp() { return addCalendarDaysSp; }, set addCalendarDaysSp(v) { addCalendarDaysSp = v; },
    get nextValidTimeJs() { return nextValidTimeJs; }, set nextValidTimeJs(v) { nextValidTimeJs = v; },
    get estimateGrupoDispatchFinishDate() { return estimateGrupoDispatchFinishDate; }, set estimateGrupoDispatchFinishDate(v) { estimateGrupoDispatchFinishDate = v; },
    get updateAudienceSummaryGroups() { return updateAudienceSummaryGroups; }, set updateAudienceSummaryGroups(v) { updateAudienceSummaryGroups = v; },
    get updateSelectedListsCount() { return updateSelectedListsCount; }, set updateSelectedListsCount(v) { updateSelectedListsCount = v; },
    get navigateToPage() { return navigateToPage; }, set navigateToPage(v) { navigateToPage = v; },
    get addMessage() { return addMessage; }, set addMessage(v) { addMessage = v; },
    get removeMessage() { return removeMessage; }, set removeMessage(v) { removeMessage = v; },
    get handleMediaUpload() { return handleMediaUpload; }, set handleMediaUpload(v) { handleMediaUpload = v; },
    get removeMedia() { return removeMedia; }, set removeMedia(v) { removeMedia = v; },
    get formatFileSize() { return formatFileSize; }, set formatFileSize(v) { formatFileSize = v; },
    get escapeRegExp() { return escapeRegExp; }, set escapeRegExp(v) { escapeRegExp = v; },
    get formatPreviewVariableLabel() { return formatPreviewVariableLabel; }, set formatPreviewVariableLabel(v) { formatPreviewVariableLabel = v; },
    get getPreviewVariableKeys() { return getPreviewVariableKeys; }, set getPreviewVariableKeys(v) { getPreviewVariableKeys = v; },
    get updatePreview() { return updatePreview; }, set updatePreview(v) { updatePreview = v; },
    get createMediaPreview() { return createMediaPreview; }, set createMediaPreview(v) { createMediaPreview = v; },
    get updateStatsDebounced() { return updateStatsDebounced; }, set updateStatsDebounced(v) { updateStatsDebounced = v; },
    get updateStats() { return updateStats; }, set updateStats(v) { updateStats = v; },
    get showToast() { return showToast; }, set showToast(v) { showToast = v; },
    get showSuccess() { return showSuccess; }, set showSuccess(v) { showSuccess = v; },
    get travarIntervaloMensagens() { return travarIntervaloMensagens; }, set travarIntervaloMensagens(v) { travarIntervaloMensagens = v; },
    get showError() { return showError; }, set showError(v) { showError = v; },
    get handleSubmit() { return handleSubmit; }, set handleSubmit(v) { handleSubmit = v; },
    get resetForm() { return resetForm; }, set resetForm(v) { resetForm = v; },
    get testFunction() { return testFunction; }, set testFunction(v) { testFunction = v; },
    get testUpload() { return testUpload; }, set testUpload(v) { testUpload = v; },
    get init() { return init; }, set init(v) { init = v; },
    get initializeAuth() { return initializeAuth; }, set initializeAuth(v) { initializeAuth = v; },
    get carregarVersao() { return carregarVersao; }, set carregarVersao(v) { carregarVersao = v; },
    get verificarMostrarMenuAdmin() { return verificarMostrarMenuAdmin; }, set verificarMostrarMenuAdmin(v) { verificarMostrarMenuAdmin = v; },
    get toggleAIMessages() { return toggleAIMessages; }, set toggleAIMessages(v) { toggleAIMessages = v; },
    get isAIEnabled() { return isAIEnabled; }, set isAIEnabled(v) { isAIEnabled = v; },
    get generateAIMessagesForGroups() { return generateAIMessagesForGroups; }, set generateAIMessagesForGroups(v) { generateAIMessagesForGroups = v; },
    get getAvailableVariables() { return getAvailableVariables; }, set getAvailableVariables(v) { getAvailableVariables = v; },
    get updateVariablesForAllMessages() { return updateVariablesForAllMessages; }, set updateVariablesForAllMessages(v) { updateVariablesForAllMessages = v; },
    get updateVariablesInContainer() { return updateVariablesInContainer; }, set updateVariablesInContainer(v) { updateVariablesInContainer = v; },
    get insertVariable() { return insertVariable; }, set insertVariable(v) { insertVariable = v; },
    get toggleTimeVariables() { return toggleTimeVariables; }, set toggleTimeVariables(v) { toggleTimeVariables = v; },
    get toggleCustomFieldsDropdown() { return toggleCustomFieldsDropdown; }, set toggleCustomFieldsDropdown(v) { toggleCustomFieldsDropdown = v; },
    get filterCustomFields() { return filterCustomFields; }, set filterCustomFields(v) { filterCustomFields = v; },
    get formatText() { return formatText; }, set formatText(v) { formatText = v; },
    get logout() { return logout; }, set logout(v) { logout = v; },
    get updatePhonePreviewPosition() { return updatePhonePreviewPosition; }, set updatePhonePreviewPosition(v) { updatePhonePreviewPosition = v; },
    get toggleMobileMenu() { return toggleMobileMenu; }, set toggleMobileMenu(v) { toggleMobileMenu = v; },
    get initMenuToggleVisibility() { return initMenuToggleVisibility; }, set initMenuToggleVisibility(v) { initMenuToggleVisibility = v; },
    get openMobileMenu() { return openMobileMenu; }, set openMobileMenu(v) { openMobileMenu = v; },
    get closeMobileMenu() { return closeMobileMenu; }, set closeMobileMenu(v) { closeMobileMenu = v; },
    get normalizeMenuOcultarId() { return normalizeMenuOcultarId; }, set normalizeMenuOcultarId(v) { normalizeMenuOcultarId = v; },
    get applyMenuOcultarClasses() { return applyMenuOcultarClasses; }, set applyMenuOcultarClasses(v) { applyMenuOcultarClasses = v; },
    get initMenuOcultar() { return initMenuOcultar; }, set initMenuOcultar(v) { initMenuOcultar = v; },
    get clearMenuOcultarCache() { return clearMenuOcultarCache; }, set clearMenuOcultarCache(v) { clearMenuOcultarCache = v; },
    get initDarkMode() { return initDarkMode; }, set initDarkMode(v) { initDarkMode = v; },
    get applyTheme() { return applyTheme; }, set applyTheme(v) { applyTheme = v; },
    get setCookie() { return setCookie; },
});
// ===== VARIÁVEIS GLOBAIS =====
let messageCounter = 0;
let connections = [];
let selectedConnection = null;
let etiquetas = [];
let lists = [];
let selectedLists = []; // mantém nome por compatibilidade (IDs de etiquetas)
let crms = [];
let crmStagesByBoard = {};
let customFields = [];
let audienceSummaryRequestId = 0;
let selectedDays = [];

function toggleDayBtn(btn) {
    if (!btn) return;
    const dayValue = parseInt(btn.getAttribute('data-day'));
    if (Number.isNaN(dayValue)) return;

    const idx = selectedDays.indexOf(dayValue);
    if (idx > -1) {
        selectedDays.splice(idx, 1);
        btn.classList.remove('selected');
    } else {
        selectedDays.push(dayValue);
        btn.classList.add('selected');
    }
    updateStats();
}

function toggleScheduleInput() {
    const toggle = document.getElementById('scheduleToggle');
    const container = document.getElementById('scheduleInputContainer');
    const btnText = document.getElementById('btnText');
    const scheduleInput = document.getElementById('scheduleDateTime');

    if (!toggle || !container || !btnText || !scheduleInput) return;

    if (toggle.checked) {
        container.style.display = 'block';
        const now = new Date();
        now.setHours(now.getHours() + 1);
        scheduleInput.min = now.toISOString().slice(0, 16);
        now.setHours(now.getHours() + 1);
        scheduleInput.value = now.toISOString().slice(0, 16);
        btnText.textContent = 'Agendar Disparo';
    } else {
        container.style.display = 'none';
        scheduleInput.value = '';
        btnText.textContent = 'Iniciar Disparo';
    }
    updateStats();
}

// ===== ELEMENTOS DOM =====
const form = document.getElementById('dispatchForm');
const messagesContainer = document.getElementById('messagesContainer');
const addMessageBtn = document.getElementById('addMessageBtn');
const dispatchBtn = document.getElementById('dispatchBtn');
const btnText = document.getElementById('btnText');
const stats = document.getElementById('stats');
const chatArea = document.getElementById('chatArea');
const toastContainer = document.getElementById('toastContainer');

// ===== FUNÇÕES DE UTILITÁRIO =====

// Função para obter cookie por nome
// getCookie: declarada de novo mais abaixo (no script antigo já valia a última).
    
// Flag global para indicar que o status está bloqueado (evita toasts)
let statusBloqueado = false;

// Função padrao para obter contaId e verificar status (padrao dashboard/chat)
async function obterUserIdComStatus() {
    let contaId = null;
    
    // Primeiro tentar obter do Supabase Auth
    if (window.supabase) {
        try {
            const { data: { user }, error: userError } = await window.supabase.auth.getUser();
            if (!userError && user && user.id) {
                console.log('✅ Usuário obtido do Supabase Auth:', user.email);
                
                // Buscar o contaId e status na tabela SAAS_Usuarios usando auth_user_id
                const { data: usuarioData, error: usuarioError } = await window.supabase
                    .from('SAAS_Usuarios')
                    .select('contaId, SAAS_Contas(status)')
                    .eq('auth_user_id', user.id)
                    .single();
                
                if (!usuarioError && usuarioData && usuarioData.contaId) {
                    const status = usuarioData?.SAAS_Contas?.status;
                    if (status === false) {
                        console.warn('⚠️ Usuário com status inativo. Redirecionando para acesso-bloqueado.');
                        // Redirecionar imediatamente (nao aguardar)
                        logoutAndRedirectAcessoBloqueado();
                        // Lançar erro especial que será ignorado nos catch blocks
                        throw new Error('STATUS_BLOQUEADO');
                    }
                    contaId = usuarioData.contaId;
                    console.log('✅ UserId obtido da tabela SAAS_Usuarios:', contaId);
                    
                    // Salvar nos cookies para compatibilidade
                    setCookie('userId', contaId, 7);
                } else {
                    console.warn('⚠️ Usuário nao encontrado na tabela SAAS_Usuarios');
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
    
    // Fallback: tentar obter dos cookies (compatibilidade)
    if (!contaId) {
        const cookieUserId = getCookie('userId');
        if (cookieUserId && /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(cookieUserId)) {
            contaId = cookieUserId;
            console.log('✅ UserId obtido dos cookies (fallback):', contaId);
        }
    }
    
    return contaId;
}

// Função legada para compatibilidade (mantida para nao quebrar código existente)
function getSecureUserId() {
    const contaId = getCookie('userId');
    if (contaId && /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(contaId)) {
        console.log('✅ UserId (UUID) obtido dos cookies:', contaId);
        return contaId;
    }
    
    console.error('❌ UserId (UUID) nao encontrado ou formato inválido nos cookies!');
    return null;
}

// Logout e redirecionar para pagina de acesso bloqueado (quando status do usuário é false)
function logoutAndRedirectAcessoBloqueado() {
    // Marcar flag imediatamente para evitar toasts
    statusBloqueado = true;
    
    // Limpar dados imediatamente
    document.cookie = 'userId=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;';
    document.cookie = 'idLista=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;';
    document.cookie = 'idConexao=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;';
    document.cookie = 'idDisparo=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;';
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

// Função para redirecionar ao historico
async function redirectToHistorico() {
    console.log('🔄 Redirecionando para historico de disparos...');
    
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
        console.error('❌ Erro: UserId nao encontrado para redirecionamento');
        showError('Erro na autenticação. Faça login novamente.');
        return;
    }
    
    console.log('🚀 Redirecionando para historico...');
    window.location.href = '__HUB_BACK_URL__/disparos';
}

// ===== FUNÇÕES DE TOGGLE =====
function handleToggleClick() {
    const checkbox = document.getElementById('selectAll');
    const toggleSwitch = document.getElementById('toggleSwitch');
    
    // Sempre permite o clique no toggle
    checkbox.checked = !checkbox.checked;
    updateToggleVisual();
    
    // Mostra feedback visual para o usuário
    if (checkbox.checked) {
        showSuccess('Opcao ativada: Todos os usuários do grupo serao marcados (@todos) na mensagem.');
    } else {
        showSuccess('Opcao desativada: Mensagem será enviada normalmente sem marcar usuários.');
    }
}

function updateToggleVisual() {
    const checkbox = document.getElementById('selectAll');
    const toggleSwitch = document.getElementById('toggleSwitch');
    const toggleIcon = document.getElementById('toggleIcon');
    
    if (checkbox.checked) {
        toggleSwitch.classList.add('active');
        toggleIcon.textContent = '✓';
    } else {
        toggleSwitch.classList.remove('active');
        toggleIcon.textContent = '✗';
    }
}

function toggleAllGroups(checkbox) {
    // Esta função nao faz mais nada além de atualizar o visual
    // O toggle agora é apenas para configurar se deve marcar @todos no WhatsApp
    updateToggleVisual();
}

// ===== FUNÇÕES DE CONEXÕES =====
async function loadConnections() {
    console.log('📡 === INÍCIO loadConnections() ===');
    
    // Mostra loading
    const container = document.getElementById('connectionsContainer');
    if (!container) {
        console.error('❌ Container connectionsContainer nao encontrado!');
        return;
    }
    
    console.log('🔄 Definindo HTML de loading...');
    container.innerHTML = `
        <div class="loading-connections-container">
            <div class="loading-skeleton-connection-card">
                <div class="skeleton-status-pill"></div>
                <div class="skeleton-header">
                    <div class="skeleton-avatar"></div>
                    <div class="skeleton-info">
                        <div class="skeleton-line-name"></div>
                        <div class="skeleton-line-phone"></div>
                    </div>
                </div>
            </div>
            <div class="loading-skeleton-connection-card">
                <div class="skeleton-status-pill"></div>
                <div class="skeleton-header">
                    <div class="skeleton-avatar"></div>
                    <div class="skeleton-info">
                        <div class="skeleton-line-name"></div>
                        <div class="skeleton-line-phone"></div>
                    </div>
                </div>
            </div>
            <div class="loading-skeleton-connection-card">
                <div class="skeleton-status-pill"></div>
                <div class="skeleton-header">
                    <div class="skeleton-avatar"></div>
                    <div class="skeleton-info">
                        <div class="skeleton-line-name"></div>
                        <div class="skeleton-line-phone"></div>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    // Desabilita botao de refresh
    const refreshBtn = document.querySelector('.refresh-connections-btn-small');
    if (refreshBtn) {
        refreshBtn.disabled = true;
        console.log('🔄 Botao refresh desabilitado');
    }
    
    try {
        // Verifica se tem contaId válido nos cookies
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
            throw new Error('UserId nao encontrado nos cookies');
        }

        console.log('📊 Buscando conexoes no Supabase para contaId:', contaId);

        // Reset das conexoes selecionadas
        selectedConnection = null;
        connections = [];

        // Busca conexoes na tabela SAAS_Conexões via Supabase
        const { data: dataConexoes, error: errorConexoes } = await window.supabase
            .from('SAAS_Conexões')
            .select('id, instanceName, NomeConexao, Telefone, FotoPerfil, Apikey, "apiOficial", "provedorApi", "urlApi"')
            .eq('contaId', contaId);

        if (errorConexoes) {
            console.error('❌ Erro Supabase ao listar conexoes:', errorConexoes);
            throw new Error(errorConexoes.message || 'Erro ao carregar conexoes');
        }

        if (dataConexoes && Array.isArray(dataConexoes) && dataConexoes.length > 0) {
            connections = dataConexoes
                .filter(conn => conn && (conn.instanceName || conn.NomeConexao || conn.id || conn.Telefone))
                .map(conn => {
                    const apiOficial = conn.apiOficial === true || conn.ApiOficial === true;
                    let provedor = (conn.provedorApi || conn.ProvedorApi || '').toString().trim().toLowerCase() || 'evolution';
                    if (apiOficial) provedor = 'oficial';
                    else if (provedor === 'evolution' && String(conn.instanceName || '').toLowerCase().startsWith('uazapi-')) {
                        provedor = 'uazapi';
                    }
                    return {
                    id: conn.id,
                    ID: conn.id,
                    instanceName: conn.instanceName,
                    NomeConexao: conn.NomeConexao,
                    nomeConexao: conn.NomeConexao,
                    Telefone: conn.Telefone,
                    telefone: conn.Telefone,
                    FotoPerfil: conn.FotoPerfil,
                    Apikey: conn.Apikey,
                    apikey: conn.Apikey,
                    apiOficial,
                    provedorApi: provedor,
                    urlApi: conn.urlApi || conn.UrlApi || null
                    };
                });
            console.log('✅ Conexoes carregadas do Supabase:', connections.length);
        } else {
            console.log('⚠️ Nenhuma conexao encontrada no Supabase para este usuário');
        }

        console.log('✅ Conexoes finais processadas:', connections.length);

        // Log detalhado das conexoes encontradas
        if (connections.length > 0) {
            console.log('📋 Conexoes processadas:');
            connections.forEach((conn, index) => {
                console.log(`  ${index + 1}:`, {
                    id: conn.id || conn.ID,
                    nome: conn.NomeConexao || conn.nomeConexao,
                    instanceName: conn.instanceName,
                    telefone: conn.Telefone || conn.telefone
                });
            });
        } else {
            console.log('⚠️ Nenhuma conexao válida encontrada após filtragem');
        }
        
        // Sempre renderiza algo
        if (connections.length > 0) {
            console.log('✅ Primeira conexao processada:', connections[0]);
            
            // Verifica status de cada conexao
            console.log('🔍 Verificando status das conexoes...');
            await checkConnectionsStatus();
            
            renderConnections();
        } else {
            console.log('⚠️ Nenhuma conexao encontrada - renderizando mensagem');
            renderNoConnections();
        }

    } catch (error) {
        // Ignorar erro de status bloqueado (ja foi redirecionado)
        if (error.message === 'STATUS_BLOQUEADO') {
            return;
        }
        console.error('❌ ERRO COMPLETO:', error);
        console.error('❌ Stack trace:', error.stack);
        showError(`Erro ao carregar conexoes: ${error.message}`);
        renderConnectionError();
    } finally {
        // Reabilita botao de refresh
        const refreshBtn = document.querySelector('.refresh-connections-btn-small');
        if (refreshBtn) {
            refreshBtn.disabled = false;
            console.log('🔄 Botao refresh reabilitado');
        }
        console.log('📡 === FIM loadConnections() ===');
    }
}

function isConexaoUazapi(conexao) {
    if (!conexao) return false;
    if (window.HubLabelApi && typeof window.HubLabelApi.isUazapi === 'function' && window.HubLabelApi.isUazapi(conexao)) {
        return true;
    }
    const p = (conexao.provedorApi || conexao.ProvedorApi || '').toString().toLowerCase();
    if (p === 'uazapi') return true;
    const nome = String(conexao.instanceName || conexao.instance_name || '').toLowerCase();
    return nome.startsWith('uazapi-');
}

async function garantirUrlUazapi(conexao) {
    const cx = { ...(conexao || {}) };
    if (!isConexaoUazapi(cx)) return cx;
    cx.provedorApi = 'uazapi';
    if (!cx.urlApi && window.supabase) {
        try {
            const { data: urlDb } = await window.supabase.rpc('obter_url_uazapi');
            if (urlDb) cx.urlApi = urlDb;
        } catch (e) {
            console.warn('obter_url_uazapi:', e);
        }
    }
    return cx;
}

function conexaoEstaConectada(data) {
    if (!data) return false;
    if (window.HubLabelApi && typeof window.HubLabelApi.isOpenState === 'function') {
        if (window.HubLabelApi.isOpenState(data)) return true;
    }
    if (data.instance && String(data.instance.state || '').toLowerCase() === 'open') return true;
    const raw = data.raw || data;
    if (raw && (raw.connected === true || raw.loggedIn === true || raw.loggedin === true)) return true;
    return false;
}

async function obterStatusConexaoApi(conexao, instanceName) {
    const apikey = conexao?.apikey || conexao?.Apikey || null;
    const name = instanceName || conexao?.instanceName;
    const cxStatus = { ...(conexao || {}), instanceName: name, apikey, Apikey: apikey };
    if (cxStatus.apiOficial === true || cxStatus.ApiOficial === true) {
        return { instance: { state: 'open' }, oficial: true };
    }
    if (isConexaoUazapi(cxStatus) || String(name || '').toLowerCase().startsWith('uazapi-')) {
        if (!window.HubLabelApi) {
            throw new Error('HubLabelApi nao carregada para UazAPI');
        }
        const cx = await garantirUrlUazapi({
            ...cxStatus,
            provedorApi: 'uazapi'
        });
        if (!cx.urlApi) {
            throw new Error('URL da UazAPI ausente. Configure no painel admin.');
        }
        return window.HubLabelApi.connectionState(cx, name);
    }
    const response = await fetch('__HUB_EVOLUTION_URL__/instance/connectionState/' + encodeURIComponent(name), {
        method: 'GET',
        headers: { apikey }
    });
    return response.json().catch(() => ({}));
}

// 🔍 Verifica status de conexao de todas as instâncias
async function checkConnectionsStatus() {
    console.log('🔍 === INÍCIO verificação de status ===');
    
    // Verifica se há conexoes para verificar
    if (!connections || !Array.isArray(connections) || connections.length === 0) {
        console.log('⚠️ Nenhuma conexao para verificar status');
        return;
    }
    
    const promises = connections.map(async (connection, index) => {
        try {
            const instanceName = connection.instanceName || connection.instance_name;

            if (connection.apiOficial === true || connection.ApiOficial === true) {
                connection.connectionStatus = { instance: { state: 'open' }, oficial: true };
                connection.isConnected = true;
                return;
            }

            if (!connection || !instanceName) {
                console.warn(`⚠️ Conexao ${index} inválida:`, connection);
                if (connection) {
                    connection.connectionStatus = null;
                    connection.isConnected = false;
                }
                return;
            }
            
            console.log(`🔍 Verificando status ${index + 1}/${connections.length}: ${instanceName}`);

            const statusData = await obterStatusConexaoApi(connection, instanceName);
            connection.connectionStatus = statusData;
            connection.isConnected = conexaoEstaConectada(statusData);
                
            console.log(`📊 Status interpretado para ${instanceName}:`, {
                fullResponse: statusData,
                isConnected: connection.isConnected
            });
            
        } catch (error) {
            console.error(`❌ Erro na verificação de ${connection?.instanceName || 'conexao inválida'}:`, error);
            if (connection) {
                connection.connectionStatus = null;
                connection.isConnected = false;
            }
        }
    });
    
    // Aguarda todas as verificações
    await Promise.all(promises);
    console.log('✅ Verificação de status concluída para todas as conexoes');
    console.log('🔍 === FIM verificação de status ===');
}

function renderConnections() {
    const container = document.getElementById('connectionsContainer');
    
    if (!connections || connections.length === 0) {
        console.log('⚠️ Nenhuma conexao para renderizar');
        renderNoConnections();
        return;
    }

    let html = '<div class="connections-grid">';
    
    connections.forEach((connection, index) => {
        // Validação robusta da conexao
        if (!connection) {
            console.warn(`⚠️ Conexao ${index} é null/undefined`);
            return;
        }
        
        // Validação e fallback para NomeConexao
        const nomeConexao = connection.NomeConexao || connection.nomeConexao || connection.name || `Conexao ${index + 1}`;
        
        // Validação e fallback para avatar
        let avatar;
        if (connection.FotoPerfil) {
            avatar = `<img src="${connection.FotoPerfil}" alt="${nomeConexao}">`;
        } else if (nomeConexao && typeof nomeConexao === 'string' && nomeConexao.length > 0) {
            avatar = nomeConexao.charAt(0).toUpperCase();
        } else {
            avatar = '?'; // Fallback se nao conseguir extrair inicial
        }
        
        // Determina status baseado na verificação de conexao
        let status, statusIcon, statusClass;
        
        if (connection.isConnected === true) {
            status = 'connected';
            statusIcon = '✓';
            statusClass = 'connected';
        } else if (connection.isConnected === false) {
            status = 'disconnected';
            statusIcon = '✗';
            statusClass = 'disconnected';
        } else {
            // Fallback para o método antigo (Apikey)
            const temApikey = connection.Apikey || connection.apikey;
            status = temApikey ? 'connected' : 'disconnected';
            statusIcon = temApikey ? '✓' : '✗';
            statusClass = temApikey ? 'connected' : 'disconnected';
        }

        // Validação e fallback para telefone
        const telefone = connection.Telefone || connection.telefone || connection.phone;
        const phoneDisplay = telefone || 'Indisponível';
        
        // Validação do ID da conexao
        const connectionId = connection.id || connection.ID || index;

        console.log(`📋 Renderizando conexao ${index}:`, {
            id: connectionId,
            nome: nomeConexao,
            telefone: phoneDisplay,
            status: statusClass,
            temAvatar: !!connection.FotoPerfil
        });

        html += `
            <div class="connection-card" onclick="selectConnection(${connectionId})" data-connection-id="${connectionId}">
                <div class="connection-header">
                    <div class="connection-avatar">
                        ${avatar}
                    </div>
                    <div class="connection-info">
                        <div class="connection-name">${nomeConexao}</div>
                        <div class="connection-phone">${phoneDisplay}</div>
                    </div>
                    <div class="connection-status-pill ${statusClass}">${statusIcon}</div>
                </div>
            </div>
        `;
    });

    html += '</div>';
    html += `
        <div class="connections-selected" id="connectionsSelected">
            <div class="selected-count" id="selectedCount">Nenhuma conexao selecionada</div>
        </div>
    `;

    container.innerHTML = html;
    console.log('✅ Conexoes renderizadas com sucesso');
}

function renderNoConnections() {
    const container = document.getElementById('connectionsContainer');
    container.innerHTML = `
        <div class="no-connections">
            <h3>Voce nao possui conexoes.</h3>
            <p>Clique em conexoes e crie sua primeira conexao</p>
            <br>
                                    <button type="button" class="add-message-btn" onclick="navigateToPage('__HUB_BACK_URL__/conexoes')">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"></path>
                        <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"></path>
                    </svg>
                    Criar Nova Conexao
                </button>
        </div>
    `;
}

function renderConnectionError() {
    const container = document.getElementById('connectionsContainer');
    container.innerHTML = `
        <div class="no-connections">
            <h3>Voce nao possui conexoes.</h3>
            <p>Clique em conexoes e crie sua primeira conexao</p>
            <br>
            <button type="button" class="add-message-btn" onclick="navigateToPage('__HUB_BACK_URL__/conexoes')">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"></path>
                    <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"></path>
                </svg>
                Criar Nova Conexao
            </button>
        </div>
    `;
}

function selectConnection(connectionId) {
    // Validação do connectionId
    if (connectionId === undefined || connectionId === null) {
        console.error('❌ ConnectionId inválido:', connectionId);
        showError('Erro ao selecionar conexao. ID inválido.');
        return;
    }
    
    // Remove selecao anterior
    document.querySelectorAll('.connection-card').forEach(card => {
        card.classList.remove('selected');
    });
    
    // Seleciona nova conexao
    const card = document.querySelector(`[data-connection-id="${connectionId}"]`);
    const connection = connections.find(conn => {
        const connId = conn.id || conn.ID;
        return connId == connectionId; // Usa == para comparar numeros e strings
    });
    
    if (card && connection) {
        card.classList.add('selected');
        selectedConnection = connection;
        
        updateSelectedConnectionDisplay();
        
        updateStats();
        
        const nomeConexao = connection.NomeConexao || connection.nomeConexao || connection.name || 'Conexao';
        showSuccess(`Conexao "${nomeConexao}" selecionada!`);
    } else {
        console.error('❌ Conexao nao encontrada:', { connectionId, card: !!card, connection: !!connection });
        showError('Erro ao selecionar conexao.');
    }
}

function updateSelectedConnectionDisplay() {
    const selectedDiv = document.getElementById('connectionsSelected');
    const countDiv = document.getElementById('selectedCount');
    
    if (selectedConnection) {
        selectedDiv.classList.add('show');
        countDiv.textContent = `Conexao selecionada: ${selectedConnection.NomeConexao}`;
    } else {
        selectedDiv.classList.remove('show');
        countDiv.textContent = 'Nenhuma conexao selecionada';
    }
    
    // Verifica se deve mostrar o aviso do WhatsApp
    checkWhatsAppWarning();
    updateAudienceSummaryGroups();
}

// ===== FUNÇÃO PARA VERIFICAR AVISO DO WHATSAPP =====
function checkWhatsAppWarning() {
    const warningDiv = document.getElementById('whatsappWarning');
    
    if (!warningDiv) {
        console.warn('⚠️ Elemento whatsappWarning nao encontrado');
        return;
    }
    
    // Mostra o aviso se uma conexao e alguma segmentação estiver selecionada
    if (selectedConnection && selectedLists.length > 0) {
        warningDiv.classList.add('show');
        console.log('⚠️ Aviso do WhatsApp mostrado - conexao e lista selecionadas');
    } else {
        warningDiv.classList.remove('show');
        console.log('ℹ️ Aviso do WhatsApp oculto - conexao ou lista nao selecionadas');
    }
}

// ===== FUNÇÕES DE NAVEGAÇÃO AUXILIAR =====
function goToListas() {
    navigateToPage('__HUB_BACK_URL__/listas');
}

function normalizeCustomFieldKey(name) {
    return String(name || '').trim().toLowerCase().replace(/\s+/g, '_');
}

// ===== FUNÇÕES DE SEGMENTAÇÃO =====
async function loadCustomFields(contaId) {
    try {
        customFields = [];
        if (!window.supabase || !contaId) return;

        const { data, error } = await window.supabase
            .from('SAAS_Campos_Personalizados')
            .select('nome')
            .eq('contaId', contaId)
            .order('nome', { ascending: true });

        if (error) throw error;

        const byKey = new Map();
        (data || []).forEach(row => {
            const label = String(row?.nome || '').trim();
            if (!label) return;
            const key = normalizeCustomFieldKey(label);
            if (!key) return;
            if (!byKey.has(key)) byKey.set(key, label);
        });

        customFields = Array.from(byKey.entries())
            .map(([key, label]) => ({ key, label }))
            .sort((a, b) => a.label.localeCompare(b.label, 'pt-BR'));

        updateVariablesForAllMessages();
    } catch (error) {
        console.warn('Nao foi possivel carregar campos personalizados:', error);
        customFields = [];
    }
}

// 📋 Função para carregar etiquetas + CRM
async function loadLists() {
    console.log('📋 === INÍCIO loadLists() ===');
    const container = document.getElementById('listsContainer');
    if (!container) return;

    container.innerHTML = `
        <div class="loading-lists-container">
            <div class="loading-skeleton-list-card"><div class="skeleton-icon"></div><div class="skeleton-line"></div></div>
            <div class="loading-skeleton-list-card"><div class="skeleton-icon"></div><div class="skeleton-line"></div></div>
            <div class="loading-skeleton-list-card"><div class="skeleton-icon"></div><div class="skeleton-line"></div></div>
        </div>
    `;

    const refreshBtn = document.querySelector('.refresh-lists-btn-small');
    if (refreshBtn) refreshBtn.disabled = true;

    try {
        const contaId = getSecureUserId();
        if (!contaId) throw new Error('UserId nao encontrado nos cookies');

        selectedLists = [];
        crmStagesByBoard = {};

        const [etiquetasResult, crmsResult] = await Promise.all([
            window.supabase.from('SAAS_Etiquetas').select('id, nome, cor').eq('contaId', contaId).order('id', { ascending: false }),
            window.supabase.from('SAAS_Quadros').select('id, nome').eq('contaId', contaId).order('nome', { ascending: true })
        ]);
        if (etiquetasResult.error) throw etiquetasResult.error;
        if (crmsResult.error) throw crmsResult.error;

        lists = Array.isArray(etiquetasResult.data) ? etiquetasResult.data : [];
        crms = Array.isArray(crmsResult.data) ? crmsResult.data : [];
        await loadCustomFields(contaId);
        renderLists();
        updateSelectedListsCount();
        updateAudienceSummaryGroups();
        updateVariablesForAllMessages();
        updatePreview();
    } catch (error) {
        if (error.message === 'STATUS_BLOQUEADO') return;
        console.error('❌ Erro ao carregar segmentação:', error);
        renderListError();
        showError(`Erro ao carregar segmentação: ${error.message}`);
    } finally {
        if (refreshBtn) refreshBtn.disabled = false;
        console.log('📋 === FIM loadLists() ===');
    }
}

// 🎨 Renderiza as listas
function renderLists() {
    const container = document.getElementById('listsContainer');
    if (!container) return;

    if (!Array.isArray(lists) || lists.length === 0) {
        renderNoLists();
        return;
    }

    let html = '<div class="lists-grid">';
    
    lists.forEach(list => {
        const listName = list.nome || 'Lista sem nome';
        const listId = list.id;
        
        html += `
            <div class="list-card" onclick="toggleList(${listId})" data-list-id="${listId}">
                <div class="list-info">
                    <div class="list-icon">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
                            <circle cx="9" cy="7" r="4"></circle>
                            <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
                            <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
                        </svg>
                    </div>
                    <div class="list-name">${listName}</div>
                </div>
                </div>
            `;
        });
        
    html += '</div>';
    html += `
        <div class="lists-selected" id="listsSelected">
            <div class="selected-lists-count" id="selectedListsCount">0 listas selecionadas</div>
        </div>
    `;

    container.innerHTML = html;
    console.log(`✅ ${lists.length} listas renderizadas com sucesso`);
}

// 🚫 Renderiza quando nao há listas
function renderNoLists() {
    const container = document.getElementById('listsContainer');
    if (!container) return;
    container.innerHTML = `
        <div class="no-lists">
            <h3>Voce nao possui etiquetas.</h3>
            <p>Clique em etiquetas e crie sua primeira etiqueta.</p>
            <br>
                                    <button type="button" class="add-message-btn" onclick="goToListas()">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
                        <circle cx="9" cy="7" r="4"></circle>
                        <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
                        <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
                    </svg>
                    Criar Nova Etiqueta
                </button>
        </div>
    `;
}

// ⚠️ Renderiza erro de listas
function renderListError() {
    const container = document.getElementById('listsContainer');
    container.innerHTML = `
        <div class="no-lists">
            <h3>Voce nao possui etiquetas.</h3>
            <p>Clique em etiquetas e crie sua primeira etiqueta</p>
            <br>
                            <button type="button" class="add-message-btn" onclick="navigateToPage('__HUB_BACK_URL__/listas')">
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
                                    <circle cx="9" cy="7" r="4"></circle>
                                    <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
                                    <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
                                </svg>
                                Criar Nova Etiqueta
                            </button>
        </div>
    `;
}

// 🔄 Alterna selecao de etiqueta
function toggleList(listId) {
    const card = document.querySelector(`[data-list-id="${listId}"]`);
    if (!card) return;
    const index = selectedLists.indexOf(listId);
    
    if (index === -1) {
        // Adiciona à selecao
        selectedLists.push(listId);
        card.classList.add('selected');
    } else {
        // Remove da selecao
        selectedLists.splice(index, 1);
        card.classList.remove('selected');
    }
    
    updateSelectedListsCount();
    updateStats();
}

function formatNumberPtBr(value) {
    return Number(value || 0).toLocaleString('pt-BR');
}

function parseEligibleCountFromDisplay(text) {
    const raw = String(text || '').trim();
    if (!raw || raw === '...') return 0;
    const digits = raw.replace(/\./g, '').replace(/[^\d]/g, '');
    const n = parseInt(digits, 10);
    return Number.isFinite(n) ? n : 0;
}

function getEligibleGroupsCountFromUI() {
    return parseEligibleCountFromDisplay(document.getElementById('eligibleContactsCount')?.textContent);
}

function hmToSec(hm) {
    const parts = String(hm || '0:0').split(':');
    const h = parseInt(parts[0], 10) || 0;
    const m = parseInt(parts[1], 10) || 0;
    return h * 3600 + m * 60;
}

function isoDowFromCalendar(y, mo, d) {
    const js = new Date(Date.UTC(y, mo - 1, d, 12, 0, 0)).getUTCDay();
    return js === 0 ? 7 : js;
}

function pad2(n) {
    return String(n).padStart(2, '0');
}

/**
 * America/Sao_Paulo é UTC-3 o ano todo (sem horário de verão desde 2019).
 * Evita dezenas de toLocaleString por chamada — crítico para a estimativa de ETA.
 */
function utcMsAtSaoPauloWall(y, mo, d, H, Mi, S) {
    return Date.UTC(y, mo - 1, d, (H || 0) + 3, Mi || 0, S || 0);
}

function spWallFromUtcMs(t) {
    const shifted = new Date(t - 3 * 3600 * 1000);
    const y = shifted.getUTCFullYear();
    const mo = shifted.getUTCMonth() + 1;
    const d = shifted.getUTCDate();
    const H = shifted.getUTCHours();
    const Mi = shifted.getUTCMinutes();
    const S = shifted.getUTCSeconds();
    return { y, mo, d, H, Mi, S, isoDow: isoDowFromCalendar(y, mo, d) };
}

function addCalendarDaysSp(y, mo, d, days) {
    const utc = Date.UTC(y, mo - 1, d + days, 12, 0, 0);
    const dt = new Date(utc);
    return {
        y: dt.getUTCFullYear(),
        mo: dt.getUTCMonth() + 1,
        d: dt.getUTCDate(),
        isoDow: isoDowFromCalendar(dt.getUTCFullYear(), dt.getUTCMonth() + 1, dt.getUTCDate())
    };
}

/**
 * Espelha f_next_valid_time (Postgres): janela start/end e dias ISO1=seg … 7=dom.
 * selectedDays no front usa 0=domingo; aqui converte para o conjunto ISO.
 */
function nextValidTimeJs(fromDate, startHM, endHM, isoDaySet) {
    const [sh, sm] = String(startHM || '08:00').split(':').map(n => parseInt(n, 10) || 0);
    const endSec = hmToSec(endHM);
    const startSec = sh * 3600 + sm * 60;
    if (endSec < startSec || !isoDaySet || isoDaySet.size === 0) {
        return new Date(fromDate.getTime());
    }
    let t = fromDate.getTime();
    for (let guard = 0; guard < 400; guard++) {
        let w = spWallFromUtcMs(t);
        let sec = w.H * 3600 + w.Mi * 60 + w.S;
        if (sec < startSec) {
            t = utcMsAtSaoPauloWall(w.y, w.mo, w.d, sh, sm, 0);
        } else if (sec > endSec) {
            const nx = addCalendarDaysSp(w.y, w.mo, w.d, 1);
            t = utcMsAtSaoPauloWall(nx.y, nx.mo, nx.d, sh, sm, 0);
            continue;
        }
        w = spWallFromUtcMs(t);
        sec = w.H * 3600 + w.Mi * 60 + w.S;
        if (isoDaySet.has(w.isoDow) && sec >= startSec && sec <= endSec) {
            return new Date(t);
        }
        const nx = addCalendarDaysSp(w.y, w.mo, w.d, 1);
        t = utcMsAtSaoPauloWall(nx.y, nx.mo, nx.d, sh, sm, 0);
    }
    return new Date(fromDate.getTime());
}

/**
 * Estimativa de fim do disparo em O(dias), não O(grupos).
 * Antes simulava envio a envio e travava o browser com muitos grupos.
 */
function estimateGrupoDispatchFinishDate() {
    const groupCount = getEligibleGroupsCountFromUI();
    if (groupCount <= 0) return null;

    const messageItems = messagesContainer ? messagesContainer.querySelectorAll('.message-item') : [];
    if (!messageItems.length) return null;

    let hasText = false;
    for (const item of messageItems) {
        const ta = item.querySelector('textarea');
        if (ta && ta.value.trim()) {
            hasText = true;
            break;
        }
    }
    if (!hasText) return null;

    const intervalMin = parseInt(document.getElementById('intervalMin')?.value || '30', 10);
    const intervalMax = parseInt(document.getElementById('intervalMax')?.value || '60', 10);
    const pauseAfter = parseInt(document.getElementById('pauseAfterMessages')?.value || '20', 10);
    const pauseMinutes = parseInt(document.getElementById('pauseMinutes')?.value || '10', 10);
    const startTime = document.getElementById('startTime')?.value || '08:00';
    const endTime = document.getElementById('endTime')?.value || '18:00';
    const scheduleToggle = document.getElementById('scheduleToggle');
    const scheduleDateTime = document.getElementById('scheduleDateTime')?.value;

    const imin = Math.max(5, intervalMin || 5);
    const imax = Math.max(imin, intervalMax || imin);
    const avgGapSec = (imin + imax) / 2;

    const isoDaySet = new Set(
        selectedDays && selectedDays.length
            ? selectedDays.map(d => (d === 0 ? 7 : d))
            : [1, 2, 3, 4, 5, 6, 7]
    );

    const base =
        scheduleToggle?.checked && scheduleDateTime
            ? new Date(scheduleDateTime)
            : new Date(Date.now() + 120000);

    const [sh, sm] = String(startTime || '08:00').split(':').map(n => parseInt(n, 10) || 0);
    const startSec = sh * 3600 + sm * 60;
    const endSec = hmToSec(endTime);
    const windowSec = endSec - startSec;

    let cur = nextValidTimeJs(base, startTime, endTime, isoDaySet);
    if (groupCount <= 1) return cur;

    const pauseCount = pauseAfter > 0 ? Math.floor((groupCount - 1) / pauseAfter) : 0;
    let remainingSec = (groupCount - 1) * avgGapSec + pauseCount * pauseMinutes * 60;
    if (remainingSec <= 0) return cur;

    // Janela inválida: estimativa linear sem caminhar dias
    if (windowSec <= 0) {
        return new Date(cur.getTime() + remainingSec * 1000);
    }

    for (let guard = 0; guard < 4000 && remainingSec > 0; guard++) {
        const w = spWallFromUtcMs(cur.getTime());
        const secNow = w.H * 3600 + w.Mi * 60 + w.S;

        if (isoDaySet.has(w.isoDow) && secNow <= endSec) {
            const effectiveSec = Math.max(secNow, startSec);
            const leftToday = Math.max(0, endSec - effectiveSec);
            if (leftToday > 0) {
                if (remainingSec <= leftToday) {
                    return new Date(utcMsAtSaoPauloWall(w.y, w.mo, w.d, 0, 0, 0) + (effectiveSec + remainingSec) * 1000);
                }
                remainingSec -= leftToday;
            }
        }

        const nx = addCalendarDaysSp(w.y, w.mo, w.d, 1);
        cur = new Date(utcMsAtSaoPauloWall(nx.y, nx.mo, nx.d, sh, sm, 0));
    }

    return cur;
}

async function updateAudienceSummaryGroups() {
    const reqId = ++audienceSummaryRequestId;
    const countEl = document.getElementById('eligibleContactsCount');
    const statusEl = document.getElementById('eligibleContactsStatus');
    const etiquetasEl = document.getElementById('filterEtiquetas');
    if (!countEl || !statusEl || !etiquetasEl) return;

    const etiquetasNomes = selectedLists
        .map(id => lists.find(l => l.id === id)?.nome)
        .filter(Boolean);

    etiquetasEl.textContent = etiquetasNomes.length > 0 ? etiquetasNomes.join(', ') : 'Nenhuma etiqueta selecionada';

    countEl.textContent = '...';
    statusEl.textContent = 'Calculando publico...';

    try {
        const contaId = getSecureUserId();
        if (!contaId) throw new Error('contaId nao encontrado');

        const grupoIds = new Set();

        if (selectedLists.length === 0) {
            const { data: allGroups, error: allGroupsError } = await window.supabase
                .from('SAAS_Contatos')
                .select('id')
                .eq('contaId', contaId)
                .eq('tipo', 'grupo');
            if (allGroupsError) throw allGroupsError;
            if (reqId !== audienceSummaryRequestId) return;
            const totalGroups = (allGroups || []).length;
            countEl.textContent = formatNumberPtBr(totalGroups);
            statusEl.textContent = totalGroups > 0 ? 'Todos os grupos selecionados' : 'Nenhum grupo encontrado';
            return;
        }

        if (selectedLists.length > 0) {
            const { data, error } = await window.supabase
                .from('SAAS_Contatos_Etiquetas')
                .select('contatoId')
                .eq('contaId', contaId)
                .in('etiquetaId', selectedLists);
            if (error) throw error;
            (data || []).forEach(row => { if (row.contatoId) grupoIds.add(row.contatoId); });
        }

        let eligible = 0;
        const idsArray = Array.from(grupoIds);
        if (idsArray.length > 0) {
            const { data: grupos, error: gruposError } = await window.supabase
                .from('SAAS_Contatos')
                .select('id')
                .eq('contaId', contaId)
                .eq('tipo', 'grupo')
                .in('id', idsArray);
            if (gruposError) throw gruposError;
            eligible = (grupos || []).length;
        }

        if (reqId !== audienceSummaryRequestId) return;
        countEl.textContent = formatNumberPtBr(eligible);
        statusEl.textContent = eligible > 0 ? 'Publico ideal para envio' : 'Nenhum grupo encontrado com os filtros';
    } catch (error) {
        console.error('Erro ao calcular resumo do publico (grupos):', error);
        if (reqId !== audienceSummaryRequestId) return;
        countEl.textContent = '0';
        statusEl.textContent = 'Nao foi possivel calcular agora';
    } finally {
        if (reqId === audienceSummaryRequestId) {
            updateStats();
        }
    }
}

// 📊 Atualiza contador de segmentações selecionadas
function updateSelectedListsCount() {
    const selectedDiv = document.getElementById('listsSelected');
    const countDiv = document.getElementById('selectedListsCount');
    const warningDiv = document.getElementById('multipleListsWarning');
    const totalSelected = selectedLists.length;
    
    if (selectedDiv && countDiv) {
        if (totalSelected > 0) {
            selectedDiv.classList.add('show');
            countDiv.textContent = `${totalSelected} segmentação${totalSelected !== 1 ? 'ões' : ''} selecionada${totalSelected !== 1 ? 's' : ''}`;
        } else {
            selectedDiv.classList.remove('show');
        }
    }
    
    // Mostra aviso quando múltiplas listas são selecionadas
    if (warningDiv) {
        if (totalSelected > 1) {
            warningDiv.classList.add('show');
        } else {
            warningDiv.classList.remove('show');
        }
    }
    
    // Verifica se deve mostrar o aviso do WhatsApp
    checkWhatsAppWarning();
    updateAudienceSummaryGroups();
}

// Sistema de Navegação Simples
async function navigateToPage(targetUrl) {
    console.log('🔗 Navegando para:', targetUrl);
    
    // Verifica se existe contaId nos cookies
    let contaId;
    try {
        contaId = await obterUserIdComStatus();
    } catch (error) {
        if (error.message === 'STATUS_BLOQUEADO') {
            return false; // Ja foi redirecionado
        }
        throw error;
    }
    if (!contaId) {
        console.log('❌ Usuário nao autenticado');
        showError('Sessão inválida. Redirecionando para login...');
        setTimeout(() => {
            window.location.href = '__HUB_BACK_URL__/login';
        }, 2000);
        return false;
}
    
    console.log('🚀 Redirecionando...');
    window.location.href = targetUrl;
    return false;
}





// ===== FUNÇÕES DE MENSAGENS =====
function addMessage() {
    messageCounter++;
    const messageDiv = document.createElement('div');
    messageDiv.className = 'message-item';
    messageDiv.innerHTML = `
        <div class="message-header">
            <span class="message-title">Mensagem ${messageCounter}</span>
            <button type="button" class="remove-message" onclick="removeMessage(this)">
                Remover
            </button>
        </div>
        <div class="form-group">
            <label>Texto da mensagem *</label>
            <div class="variables-section">
                <div class="variables-label">Variáveis disponíveis:</div>
                <div class="variables-container" id="variables-${messageCounter}">
                    <span class="no-variables">A variável "nome" e os campos personalizados estao disponíveis</span>
                </div>
            </div>
            <div class="formatting-buttons">
                <button type="button" class="format-btn" onclick="formatText(this, 'bold')" title="Negrito">
                    <strong>B</strong>
                </button>
                <button type="button" class="format-btn" onclick="formatText(this, 'italic')" title="Itálico">
                    <em>I</em>
                </button>
            </div>
            <textarea name="message" placeholder="Digite sua mensagem aqui... Ex: <saudacao>! Enviado para o grupo em <data> às <hora>." required oninput="updatePreview()"></textarea>
        </div>
        <div class="media-upload">
            <div class="media-btn">
                <input type="file" accept=".png,.jpg,.jpeg,image/png,image/jpeg" onchange="handleMediaUpload(this, 'image')">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
                    <circle cx="8.5" cy="8.5" r="1.5"></circle>
                    <polyline points="21,15 16,10 5,21"></polyline>
                </svg>
                Imagem
                <span class="file-size-limit">Máx: 16MB</span>
            </div>
            <div class="media-btn">
                <input type="file" accept="video/*" onchange="handleMediaUpload(this, 'video')">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <polygon points="23,7 16,12 23,17 23,7"></polygon>
                    <rect x="1" y="5" width="15" height="14" rx="2" ry="2"></rect>
                </svg>
                Vídeo
                <span class="file-size-limit">Máx: 16MB</span>
            </div>
            <div class="media-btn">
                <input type="file" accept="audio/*" onchange="handleMediaUpload(this, 'audio')">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M9 18V5l12-2v13"></path>
                    <circle cx="6" cy="18" r="3"></circle>
                    <circle cx="18" cy="16" r="3"></circle>
                </svg>
                Áudio
                <span class="file-size-limit">Máx: 16MB</span>
            </div>
            <div class="media-btn">
                <input type="file" accept=".pdf,.doc,.docx,.txt" onchange="handleMediaUpload(this, 'document')">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                    <polyline points="14,2 14,8 20,8"></polyline>
                    <line x1="16" y1="13" x2="8" y2="13"></line>
                    <line x1="16" y1="17" x2="8" y2="17"></line>
                    <polyline points="10,9 9,9 8,9"></polyline>
                </svg>
                Documento
                <span class="file-size-limit">Máx: 16MB</span>
            </div>
        </div>
        <div class="media-preview-section"></div>
    `;
    messagesContainer.appendChild(messageDiv);
    updateStats();
    updatePreview();
    
    // Atualiza variáveis para a nova mensagem
    updateVariablesForAllMessages();
}

function removeMessage(button) {
    if (messagesContainer.children.length > 1) {
        button.closest('.message-item').remove();
        updateStats();
        updatePreview();
    } else {
        showError('Deve haver pelo menos uma mensagem.');
    }
}



async function handleMediaUpload(input, type) {
    console.log('📎 handleMediaUpload chamada:', { type, input: input });
    
    const file = input.files[0];
    if (!file) {
        console.log('❌ Nenhum arquivo selecionado');
        return;
    }
    
    console.log('✅ Arquivo selecionado:', { name: file.name, size: file.size, type: file.type });

    // Validação de tipo de arquivo para imagens
    if (type === 'image') {
        const allowedTypes = ['image/png', 'image/jpeg', 'image/jpg'];
        const allowedExtensions = ['.png', '.jpg', '.jpeg'];
        const fileExtension = '.' + file.name.split('.').pop().toLowerCase();
        
        if (!allowedTypes.includes(file.type) && !allowedExtensions.includes(fileExtension)) {
            showError(`Tipo de arquivo nao permitido! Apenas PNG, JPG e JPEG são aceitos. Arquivo selecionado: ${file.name}`);
            input.value = ''; // Limpa o input
            return;
        }
        
        console.log('✅ Tipo de imagem válido:', file.type);
    }


    // Validação de tamanho de arquivo (16MB = 16 * 1024 * 1024 bytes)
    const maxSize = 16 * 1024 * 1024; // 16MB em bytes
    if (file.size > maxSize) {
        showError(`Arquivo muito grande! O tamanho maximo permitido é 16MB. Tamanho atual: ${formatFileSize(file.size)}`);
        input.value = ''; // Limpa o input
        return;
    }

    const messageItem = input.closest('.message-item');
    const previewSection = messageItem.querySelector('.media-preview-section');
    const mediaBtn = input.closest('.media-btn');

    console.log('🔍 Elementos encontrados:', {
        messageItem: !!messageItem,
        previewSection: !!previewSection,
        mediaBtn: !!mediaBtn
    });

    if (!messageItem || !previewSection || !mediaBtn) {
        console.error('❌ Elementos necessários nao encontrados');
        showError('Erro ao processar arquivo. Tente novamente.');
        return;
    }

    // Clear previous media
    previewSection.innerHTML = '';
    messageItem.querySelectorAll('.media-btn').forEach(btn => btn.classList.remove('active'));

    // Mark button as active
    mediaBtn.classList.add('active');
    
    console.log('✅ Botao marcado como ativo');

    // Show uploading state
    const uploadingInfo = document.createElement('div');
    uploadingInfo.className = 'media-uploading';
    uploadingInfo.innerHTML = `
        <div class="upload-text">
            <div class="upload-spinner"></div>
            <span>Fazendo upload...</span>
        </div>
    `;
    previewSection.appendChild(uploadingInfo);

    try {
        // Criar FormData para enviar o arquivo
        const formData = new FormData();
        const originalFileName = file.name;
        formData.append('file', file, originalFileName);
        formData.append('originalFileName', originalFileName);

        // Fazer requisição POST para o webhook
        const response = await fetch('__HUB_BACK_URL__/uploadmedia', {
            method: 'POST',
            body: formData
        });

        console.log('📤 Upload Response Status:', response.status);
        console.log('📤 Upload Response Headers:', response.headers);
        
        // Tentar obter a resposta como texto
        const responseText = await response.text();
        console.log('📤 Upload Response Body:', responseText);

        if (!response.ok) {
            throw new Error(`Erro no upload: ${response.status} ${response.statusText} - Resposta: ${responseText}`);
        }

        // Parse da resposta JSON para obter o link
        let uploadData;
        try {
            uploadData = JSON.parse(responseText);
        } catch (e) {
            console.error('❌ Erro ao fazer parse da resposta JSON:', e);
            throw new Error('Resposta inválida do servidor');
        }

        if (!uploadData.link) {
            throw new Error('Link nao retornado pelo servidor');
        }

        console.log('✅ Upload realizado com sucesso!', {
            fileName: file.name,
            fileSize: file.size,
            fileType: file.type,
            responseStatus: response.status,
            responseData: responseText,
            uploadLink: uploadData.link
        });

        // Armazenar o link do upload no input para uso posterior
        input.setAttribute('data-upload-link', uploadData.link);

        // Upload bem-sucedido - mostrar arquivo carregado
        const uploadedInfo = document.createElement('div');
        uploadedInfo.className = 'media-selected';
        
        let icon;
        switch(type) {
            case 'image': 
                icon = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
                    <circle cx="8.5" cy="8.5" r="1.5"></circle>
                    <polyline points="21,15 16,10 5,21"></polyline>
                </svg>`; 
                break;
            case 'video': 
                icon = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <polygon points="23,7 16,12 23,17 23,7"></polygon>
                    <rect x="1" y="5" width="15" height="14" rx="2" ry="2"></rect>
                </svg>`; 
                break;
            case 'audio': 
                icon = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M9 18V5l12-2v13"></path>
                    <circle cx="6" cy="18" r="3"></circle>
                    <circle cx="18" cy="16" r="3"></circle>
                </svg>`; 
                break;
            case 'document': 
                icon = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                    <polyline points="14,2 14,8 20,8"></polyline>
                    <line x1="16" y1="13" x2="8" y2="13"></line>
                    <line x1="16" y1="17" x2="8" y2="17"></line>
                    <polyline points="10,9 9,9 8,9"></polyline>
                </svg>`; 
                break;
        }

        uploadedInfo.innerHTML = `
            <div class="media-info-display">
                <span class="media-icon-display">${icon}</span>
                <div>
                    <div class="media-name-display">${file.name}</div>
                    <div class="media-size-display">${formatFileSize(file.size)}</div>
                </div>
            </div>
            <button type="button" class="remove-media-btn" onclick="removeMedia(this)">✕</button>
        `;

        // Substituir estado de upload pelo arquivo carregado
        previewSection.innerHTML = '';
        previewSection.appendChild(uploadedInfo);
        updatePreview();
        
        console.log('✅ Arquivo processado com sucesso:', file.name);
        showSuccess(`Arquivo "${file.name}" carregado com sucesso!`);

    } catch (error) {
        console.error('Erro no upload:', error);
        
        // Limpar input e remover estado ativo
        input.value = '';
        mediaBtn.classList.remove('active');
        previewSection.innerHTML = '';
        
        showError(`Nao foi possível realizar o upload do arquivo: ${error.message}`);
    }
}

function removeMedia(button) {
    console.log('🗑️ removeMedia chamada');
    
    const messageItem = button.closest('.message-item');
    const previewSection = messageItem.querySelector('.media-preview-section');
    
    if (!messageItem || !previewSection) {
        console.error('❌ Elementos nao encontrados para remoção');
        return;
    }
    
    previewSection.innerHTML = '';
    messageItem.querySelectorAll('.media-btn').forEach(btn => btn.classList.remove('active'));
    messageItem.querySelectorAll('input[type="file"]').forEach(input => {
        input.value = '';
        input.removeAttribute('data-upload-link'); // Limpar link de upload
        console.log('🧹 Input file limpo');
    });
    
    updatePreview();
    console.log('✅ Mídia removida com sucesso');
}

function formatFileSize(bytes) {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
}

function escapeRegExp(str) {
    return String(str).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function formatPreviewVariableLabel(name) {
    if (name === 'diadasemana') return 'Dia da semana';
    return String(name).split('_').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
}

function getPreviewVariableKeys() {
    const base = getAvailableVariables();
    const extra = Array.isArray(customFields)
        ? customFields.map(f => (typeof f === 'string' ? f : f.key)).filter(Boolean)
        : [];
    return [...new Set([...base, ...extra])];
}

// ===== FUNÇÕES DE PREVIEW =====
function updatePreview() {
    try {
        console.log('👁️ updatePreview() iniciada');
        
    const messageItems = messagesContainer.querySelectorAll('.message-item');
        const chatArea = document.getElementById('chatArea');
        
        console.log('📝 Mensagens encontradas para preview:', messageItems.length);
        
        if (!chatArea) {
            console.error('❌ Chat area nao encontrada');
            return;
        }
        
        // Clear previous messages
    chatArea.innerHTML = '';

    if (messageItems.length === 0) {
        chatArea.innerHTML = '<div class="no-messages">Digite uma mensagem para ver o preview</div>';
            console.log('✅ Preview atualizado com mensagem vazia');
        return;
    }

        // Gera valores dinâmicos atuais para variáveis de tempo
        const now = new Date();
        const hora = now.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
        const data = now.toLocaleDateString('pt-BR');
        const diasSemana = ['Domingo', 'Segunda-feira', 'Terça-feira', 'Quarta-feira', 'Quinta-feira', 'Sexta-feira', 'Sábado'];
        const diadasemana = diasSemana[now.getDay()];
        const meses = ['Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho', 'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'];
        const mes = meses[now.getMonth()];
        
        // Calcula saudação baseada na hora
        const currentHour = now.getHours();
        let saudacao;
        if (currentHour >= 5 && currentHour < 12) {
            saudacao = 'Bom dia';
        } else if (currentHour >= 12 && currentHour < 18) {
            saudacao = 'Boa tarde';
        } else {
            saudacao = 'Boa noite';
        }
        
        const tempoVarsValues = {
            'saudacao': saudacao,
            'hora': hora,
            'data': data,
            'diadasemana': diadasemana,
            'mes': mes
        };

    // Show preview of each message variation
    messageItems.forEach((item, index) => {
            try {
        const textarea = item.querySelector('textarea');
                const text = textarea ? textarea.value.trim() : '';
        const mediaInputs = item.querySelectorAll('input[type="file"]');
        
        // Encontra mídia selecionada
        let selectedMedia = null;
        for (let input of mediaInputs) {
            if (input.files.length > 0) {
                const parentBtn = input.closest('.media-btn');
                        if (parentBtn && parentBtn.classList.contains('active')) {
                    const file = input.files[0];
                    let mediaType = null;
                    
                    if (parentBtn.textContent.includes('Imagem')) mediaType = 'image';
                    else if (parentBtn.textContent.includes('Vídeo')) mediaType = 'video';
                    else if (parentBtn.textContent.includes('Áudio')) mediaType = 'audio';
                    else if (parentBtn.textContent.includes('Documento')) mediaType = 'document';
                    
                    selectedMedia = { file, type: mediaType };
                    break;
                }
            }
        }

        if (text || selectedMedia) {
            const messageDiv = document.createElement('div');
            messageDiv.className = 'message-bubble';
            
            let content = '';
            
            // Add media preview
            if (selectedMedia) {
                content += createMediaPreview(selectedMedia);
            }
            
            // Add text content
            if (text) {
                        // Destaca as variáveis e aplica formatação no preview
                        let previewText = text;
                        const sortedVars = getPreviewVariableKeys().sort((a, b) => b.length - a.length);
                        // Aplica formatação (negrito e itálico)
                        previewText = previewText.replace(/\*(.*?)\*/g, '<strong>$1</strong>');
                        previewText = previewText.replace(/_(.*?)_/g, '<em>$1</em>');
                        sortedVars.forEach(variable => {
                            const regex = new RegExp(`(<${escapeRegExp(variable)}>)`, 'g');
                            if (tempoVarsValues[variable]) {
                                previewText = previewText.replace(regex, `<span style="background: rgba(__HUB_COR_RGB__, 0.15); color: #__HUB_COR__; font-weight: 600; padding: 2px 6px; border-radius: 4px; border: 1px solid rgba(__HUB_COR_RGB__, 0.3); font-size: 0.85em;">${tempoVarsValues[variable]}</span>`);
                            } else {
                                const label = formatPreviewVariableLabel(variable);
                                previewText = previewText.replace(regex, `<span style="background: rgba(__HUB_COR_RGB__, 0.15); color: #__HUB_COR__; font-weight: 600; padding: 2px 6px; border-radius: 4px; border: 1px solid rgba(__HUB_COR_RGB__, 0.3); font-size: 0.85em;">&lt;${label}&gt;</span>`);
                            }
                        });
                        content += `<div class="message-text">${previewText}</div>`;
                    }
                    
                    content += `<div class="message-time">${hora}</div>`;
            
            messageDiv.innerHTML = content;
            chatArea.appendChild(messageDiv);
                }
            } catch (error) {
                console.error(`❌ Erro ao processar mensagem ${index + 1}:`, error);
        }
    });

    if (chatArea.children.length === 0) {
        chatArea.innerHTML = '<div class="no-messages">Digite uma mensagem para ver o preview</div>';
        }
        
        console.log('✅ updatePreview() finalizada');
    } catch (error) {
        console.error('❌ Erro em updatePreview:', error);
    }
}

function createMediaPreview(media) {
    const { file, type } = media;
    const fileName = file.name;
    const fileSize = formatFileSize(file.size);
    
    switch (type) {
        case 'image':
            const imageUrl = URL.createObjectURL(file);
            return `
                <div class="media-preview-whatsapp">
                    <img src="${imageUrl}" alt="${fileName}" class="image-preview-whatsapp" onload="URL.revokeObjectURL(this.src)">
                </div>
            `;
            
        case 'video':
            const videoUrl = URL.createObjectURL(file);
            return `
                <div class="media-preview-whatsapp">
                    <video class="video-preview-whatsapp" controls>
                        <source src="${videoUrl}" type="${file.type}">
                    </video>
                    <div class="video-overlay">
                        <div class="play-button">▶</div>
                    </div>
                </div>
            `;
            
        case 'audio':
            const audioUrl = URL.createObjectURL(file);
            return `
                <div class="audio-preview-whatsapp">
                    <div class="audio-icon">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <path d="M9 18V5l12-2v13"></path>
                        <circle cx="6" cy="18" r="3"></circle>
                        <circle cx="18" cy="16" r="3"></circle>
                    </svg>
                </div>
                    <div class="audio-info">
                        <div class="audio-name">${fileName}</div>
                        <div class="audio-duration">${fileSize}</div>
                    </div>
                    <audio controls class="audio-controls">
                        <source src="${audioUrl}" type="${file.type}">
                    </audio>
                </div>
            `;
            
        case 'document':
            return `
                <div class="document-preview-whatsapp">
                    <div class="document-icon">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                        <polyline points="7,10 12,15 17,10"></polyline>
                        <line x1="12" y1="15" x2="12" y2="3"></line>
                    </svg>
                </div>
                    <div class="document-info">
                        <div class="document-name">${fileName}</div>
                        <div class="document-size">${fileSize}</div>
                    </div>
                </div>
            `;
            
        default:
            return '';
    }
}

// ===== FUNÇÕES DE ESTATÍSTICAS =====
let updateStatsDebounceTimer = null;
function updateStatsDebounced() {
    if (updateStatsDebounceTimer) clearTimeout(updateStatsDebounceTimer);
    updateStatsDebounceTimer = setTimeout(updateStats, 150);
}

function updateStats() {
    const messageCount = messagesContainer ? messagesContainer.children.length : 0;
    const groupCount = getEligibleGroupsCountFromUI();

    const statGroupsEl = document.getElementById('statGroupsCount');
    const statETAEl = document.getElementById('statETA');

    if (statGroupsEl) statGroupsEl.textContent = formatNumberPtBr(groupCount);

    if (statETAEl) {
        const finish = estimateGrupoDispatchFinishDate();
        if (finish) {
            statETAEl.textContent = finish.toLocaleString('pt-BR', {
                timeZone: 'America/Sao_Paulo',
                day: '2-digit',
                month: '2-digit',
                year: 'numeric',
                hour: '2-digit',
                minute: '2-digit'
            });
            statETAEl.title =
                'Estimativa com intervalo médio, pausas e janela de envio (America/Sao_Paulo), como no agendamento do disparo.';
        } else {
            statETAEl.textContent = '—';
            statETAEl.title = '';
        }
    }

    if (stats) {
        if (messageCount > 0 || groupCount > 0) {
            stats.style.display = 'grid';
        } else {
            stats.style.display = 'none';
        }
    }
}

// ===== FUNÇÕES DE MENSAGENS DE FEEDBACK =====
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
    setTimeout(() => toast.classList.add('show'), 100);
    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => {
            if (toast.parentNode) toast.parentNode.removeChild(toast);
        }, 300);
    }, 5000);
}

function showSuccess(message) {
    showToast(message, 'success');
}

/** Intervalo entre mensagens: nenhum dos dois campos fica abaixo de 5s, e o máximo nunca abaixo do mínimo. */
function travarIntervaloMensagens(minEl, maxEl) {
    if (!minEl || !maxEl) return;
    const ajustar = () => {
        const min = Math.max(5, parseInt(minEl.value, 10) || 30);
        const max = Math.max(min, parseInt(maxEl.value, 10) || 60);
        if (minEl.value !== String(min)) minEl.value = String(min);
        if (maxEl.value !== String(max)) maxEl.value = String(max);
        minEl.dispatchEvent(new Event('input'));
    };
    minEl.addEventListener('change', ajustar);
    maxEl.addEventListener('change', ajustar);
}

function showError(message) {
    // Nao exibir toast se o status estiver bloqueado (ja foi redirecionado)
    if (statusBloqueado) {
        return;
    }
    showToast(message, 'error');
}



// ===== FUNÇÃO DE SUBMISSÃO =====
async function handleSubmit(e) {
    if(e) e.preventDefault();
    console.log('📤 === INÍCIO handleSubmit() ===');
    
    const dispatchBtn = document.getElementById('dispatchBtn');
    const btnText = document.getElementById('btnText');
    
    // Validações básicas
    if (!selectedConnection) {
        showError('Por favor, selecione uma conexao.');
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
    }
    
    // Sem etiqueta selecionada = todos os grupos
    const campaignName = (document.getElementById('campaignName')?.value || '').trim();
    if (!campaignName) {
        showError('Por favor, informe o nome da campanha.');
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
    }
    
    const messageItems = messagesContainer.querySelectorAll('.message-item');
    if (messageItems.length === 0) {
        showError('Por favor, adicione pelo menos uma mensagem.');
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
    }
    
    const intervalMin = parseInt(document.getElementById('intervalMin')?.value || '30', 10);
    const intervalMax = parseInt(document.getElementById('intervalMax')?.value || '60', 10);
    const pauseAfterMessages = parseInt(document.getElementById('pauseAfterMessages')?.value || '20', 10);
    const pauseMinutes = parseInt(document.getElementById('pauseMinutes')?.value || '10', 10);
    const startTime = document.getElementById('startTime')?.value;
    const endTime = document.getElementById('endTime')?.value;
    const scheduleToggle = document.getElementById('scheduleToggle');
    const scheduleDateTime = document.getElementById('scheduleDateTime')?.value;

    if (selectedDays.length === 0) {
        showError('Por favor, selecione pelo menos um dia da semana.');
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
    }

    if (!startTime || !endTime) {
        showError('Por favor, preencha o horário de envio.');
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
    }

    if (Number.isFinite(intervalMin) && intervalMin < 5) {
        showError('O intervalo mínimo entre mensagens é de 5 segundos.');
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
    }

    if (!Number.isFinite(intervalMin) || !Number.isFinite(intervalMax) || intervalMin <= 0 || intervalMax <= 0 || intervalMin > intervalMax) {
        showError('Intervalo inválido. O minimo deve ser menor ou igual ao maximo.');
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
    }

    if (!Number.isFinite(pauseAfterMessages) || pauseAfterMessages <= 0 || !Number.isFinite(pauseMinutes) || pauseMinutes <= 0) {
        showError('Configuração de pausa automatica inválida.');
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
    }

    if (scheduleToggle?.checked && !scheduleDateTime) {
        showError('Por favor, selecione a data e hora do agendamento.');
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
    }
    
    // Verificar se todas as mensagens têm conteudo
    let hasValidMessage = false;
    for (let item of messageItems) {
        const textarea = item.querySelector('textarea');
        if (textarea.value.trim()) {
            hasValidMessage = true;
            break;
        }
    }
    
    if (!hasValidMessage) {
        showError('Por favor, digite pelo menos uma mensagem.');
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
    }

    const hasUploadingMedia = !!messagesContainer.querySelector('.media-uploading');
    if (hasUploadingMedia) {
        showError('Aguarde finalizar o upload da mídia antes de iniciar o disparo.');
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
    }
    
    dispatchBtn.disabled = true;
    dispatchBtn.classList.add('loading');
    btnText.textContent = scheduleToggle?.checked ? 'Agendando disparo...' : 'Criando disparo...';

    try {
        console.log('📊 Coletando dados do formulário...');
        
        // Coleta informacoes das mensagens com mídias
        const messages = [];
        
        for (let i = 0; i < messageItems.length; i++) {
            const item = messageItems[i];
            const textarea = item.querySelector('textarea');
            const messageText = textarea.value.trim();
            
            if (!messageText) continue; // Pula mensagens vazias
            
            let messageData = {
                text: messageText,
                type: 'text'
            };
            
            // Verifica se tem mídia anexada
            const mediaInputs = item.querySelectorAll('input[type="file"]');
            for (let input of mediaInputs) {
                if (input.files.length > 0) {
                    const parentBtn = input.closest('.media-btn');
                    if (parentBtn.classList.contains('active')) {
                        const file = input.files[0];
                        
                        console.log(`📎 Processando mídia: ${file.name}`);
                        
                        // Verificar se tem link de upload armazenado
                        const uploadLink = input.getAttribute('data-upload-link');
                        
                        if (!uploadLink) {
                            showError(`Arquivo "${file.name}" nao foi carregado corretamente. Por favor, selecione novamente.`);
                            return;
                        }
                        
                        // Determina tipo de mídia
                        let mediaType = 'document';
                        if (parentBtn.textContent.includes('Imagem')) mediaType = 'image';
                        else if (parentBtn.textContent.includes('Vídeo')) mediaType = 'video';
                        else if (parentBtn.textContent.includes('Áudio')) mediaType = 'audio';
                        
                        messageData = {
                            text: messageText,
                            type: 'text',
                            media: {
                                filename: file.name,
                                mimetype: file.type,
                                type: mediaType,
                                link: uploadLink
                            }
                        };
                        
                        console.log(`✅ Mídia processada: ${file.name} (${mediaType}) - Link: ${uploadLink}`);
                        break;
                    }
                }
            }
            
            messages.push(messageData);
        }
        
        // Pega configuração do toggle marcar usuários
        const selectAllCheckbox = document.getElementById('selectAll');
        const marcarTodos = selectAllCheckbox.checked;
        
        const settings = {
            mencionarTodos: marcarTodos,
            intervalMin,
            intervalMax,
            pauseAfterMessages,
            pauseMinutes,
            startTime,
            endTime,
            selectedDays,
            mostrarMensagem: document.getElementById('mostrarMensagemToggle')?.checked ?? true
        };
        if (scheduleToggle?.checked && scheduleDateTime) {
            settings.scheduleData = new Date(scheduleDateTime).toISOString();
        }
        
        // Monta objeto da requisição
        let contaId;
        try {
            contaId = await obterUserIdComStatus();
        } catch (error) {
            if (error.message === 'STATUS_BLOQUEADO') {
                return;
            }
            throw error;
        }
        // Payload para create_disparo_grupo (RPC Supabase): backend espera "mensagens" e "userId" (contaId)
        const payload = {
            userId: contaId,
            nomeCampanha: campaignName,
            connections: [
                {
                    id: selectedConnection.id,
                    instanceName: selectedConnection.instanceName,
                    nomeConexao: selectedConnection.NomeConexao,
                    telefone: selectedConnection.Telefone,
                    apikey: selectedConnection.Apikey || selectedConnection.apikey || null
                }
            ],
            idEtiqueta: selectedLists,
            idLista: selectedLists,
            mensagens: messages,
            settings
        };
        
        console.log('📋 Chamando create_disparo_grupo via Supabase RPC:', { userId: payload.userId, totalEtiquetas: selectedLists.length, totalMensagens: payload.mensagens.length });
        
        if (!window.supabase) {
            showError('Supabase nao disponível. Faça login novamente.');
            return;
        }
        
        const { data: disparoId, error: rpcError } = await window.supabase.rpc('create_disparo_grupo', { p_payload: payload });
        
        if (rpcError) {
            console.error('❌ Erro RPC create_disparo_grupo:', rpcError);
            if (rpcError.message && rpcError.message.includes('limite atingido')) {
                showError('Limite de disparos atingido! ' + (rpcError.details || rpcError.message));
            } else {
                showError('Erro ao agendar disparo: ' + (rpcError.message || rpcError.code));
            }
            return;
        }
        
        console.log('✅ Disparo grupo criado. ID:', disparoId);
        const totalGrupos = getEligibleGroupsCountFromUI();
        showSuccess(`Disparo criado para ${totalGrupos} grupo${totalGrupos !== 1 ? 's' : ''}`);
        
        setTimeout(() => {
            redirectToHistorico();
        }, 2000);
        
        // Opcionalmente, limpa o formulário
        // resetForm();
        
    } catch (error) {
        console.error('❌ ERRO ao agendar disparo:', error);
        showError(`Erro ao agendar disparo: ${error.message}`);
        
    } finally {
        dispatchBtn.disabled = false;
        dispatchBtn.classList.remove('loading');
        const scheduleToggleFinal = document.getElementById('scheduleToggle');
        btnText.textContent = scheduleToggleFinal?.checked ? 'Agendar Disparo' : 'Iniciar Disparo';

        console.log('📤 === FIM handleSubmit() ===');
    }
}


// ===== FUNÇÃO PARA RESETAR FORMULÁRIO (OPCIONAL) =====
function resetForm() {
    console.log('🔄 Resetando formulário...');
    
    // Limpa listas selecionadas
    selectedLists = [];
    updateSelectedListsCount();
    
    // Limpa mensagens (mantém apenas uma)
    messagesContainer.innerHTML = '';
    messageCounter = 0;
    addMessage();
    
    // Limpa campos
    const scheduleToggle = document.getElementById('scheduleToggle');
    const scheduleDateTime = document.getElementById('scheduleDateTime');
    if (scheduleToggle) {
        scheduleToggle.checked = false;
    }
    if (scheduleDateTime) {
        scheduleDateTime.value = '';
    }
    const scheduleContainer = document.getElementById('scheduleInputContainer');
    if (scheduleContainer) {
        scheduleContainer.style.display = 'none';
    }
    selectedDays = [];
    document.querySelectorAll('.day-btn.selected').forEach(btn => btn.classList.remove('selected'));
    document.getElementById('intervalMin').value = '30';
    document.getElementById('intervalMax').value = '60';
    document.getElementById('pauseAfterMessages').value = '20';
    document.getElementById('pauseMinutes').value = '10';
    document.getElementById('startTime').value = '08:00';
    document.getElementById('endTime').value = '18:00';
    document.getElementById('selectAll').checked = false;
    updateToggleVisual();
    
    // Limpa conexao selecionada
    document.querySelectorAll('.connection-card').forEach(card => {
        card.classList.remove('selected');
    });
    selectedConnection = null;
    updateSelectedConnectionDisplay();
    
    updateStats();
    updatePreview();
    
    console.log('✅ Formulário resetado');
}

// ===== FUNCTION TO TEST =====
function testFunction() {
    console.log('🧪 FUNÇÃO DE TESTE CHAMADA!');
    showSuccess('Função de teste funcionando!');
}

// ===== FUNÇÃO PARA TESTAR UPLOAD =====
function testUpload() {
    console.log('🧪 Testando upload de arquivos...');
    
    const mediaBtns = document.querySelectorAll('.media-btn');
    console.log('📎 Botões de mídia encontrados:', mediaBtns.length);
    
    mediaBtns.forEach((btn, index) => {
        const input = btn.querySelector('input[type="file"]');
        console.log(`📎 Botao ${index + 1}:`, {
            temInput: !!input,
            accept: input ? input.accept : 'N/A',
            onclick: btn.onclick ? 'SIM' : 'NÃO'
        });
    });
}

// ===== INICIALIZAÇÃO =====
async function init() {
    console.log('🚀 === INIT FUNCTION ===');
    
    // Inicializar autenticação e limpar URL - verificar status ANTES de qualquer coisa
    try {
        await initializeAuth();
    } catch (error) {
        if (error.message === 'STATUS_BLOQUEADO') {
            return; // Ja foi redirecionado
        }
        throw error;
    }
    
    updateStats();

    // Load connections first
    loadConnections();

    // Load lists in background
    console.log('📋 Chamando loadLists()...');
    loadLists().then(() => {
        console.log('✅ loadLists() finalizada');
    }).catch(error => {
        console.error('❌ Erro ao carregar listas:', error);
    });

    // Add first message
    addMessage();

    // Update initial preview
    updatePreview();
    updateStats();
    updateAudienceSummaryGroups();

    // Habilita o toggle de marcar usuários (sempre habilitado)
    const toggleSwitch = document.getElementById('toggleSwitch');
    if (toggleSwitch) {
        toggleSwitch.addEventListener('click', handleToggleClick);
    }

    // Event listener para fechar dropdowns de variáveis quando clicar fora
    document.addEventListener('click', function(event) {
        if (!event.target.closest('.time-variables-container')) {
            document.querySelectorAll('.time-variables-dropdown').forEach(dropdown => {
                dropdown.style.display = 'none';
                const toggleBtn = dropdown.closest('.time-variables-container')?.querySelector('.time-toggle-btn');
                if (toggleBtn) {
                    toggleBtn.classList.remove('expanded');
                }
            });
        }
        if (!event.target.closest('.custom-fields-container')) {
            document.querySelectorAll('.custom-fields-dropdown-menu.show').forEach(dropdown => {
                dropdown.classList.remove('show');
            });
        }
    });
}

// Função para inicializar autenticação via cookies
async function initializeAuth() {
    console.log('🔐 Verificando autenticação...');

    if (!window.supabase) {
        window.location.replace('__HUB_BACK_URL__/login');
        return;
    }
    const { data: { session }, error: sessionError } = await window.supabase.auth.getSession();
    if (sessionError || !session || !session.access_token) {
        window.location.replace('__HUB_BACK_URL__/login');
        return;
    }

    let contaId;
    try {
        contaId = await obterUserIdComStatus();
    } catch (error) {
        if (error.message === 'STATUS_BLOQUEADO') {
            return; // Ja foi redirecionado
        }
        throw error;
    }
    
    if (!contaId) {
        console.log('❌ Usuário nao autenticado - Redirecionando');
        window.location.replace('__HUB_BACK_URL__/login');
        return;
    }
    
    console.log('✅ Usuário autenticado via cookies');
}

async function carregarVersao() {
    // Versão da imagem instalada: o servidor já escreve no HTML (render.js).
}

async function verificarMostrarMenuAdmin() {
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

// ===== EVENT LISTENERS =====
document.addEventListener('DOMContentLoaded', function() {
    console.log('🚀 === DOM CONTENT LOADED ===');
    verificarMostrarMenuAdmin();
    carregarVersao();
    
    // Lista todos os elementos para debug
    console.log('📋 Elementos encontrados:');
    console.log('- addMessageBtn:', !!document.getElementById('addMessageBtn'));
    console.log('- form:', !!document.getElementById('dispatchForm'));

    console.log('- scheduleToggle:', !!document.getElementById('scheduleToggle'));
    
    // Inicializa a pagina
    init();

    // Adiciona event listeners
    const addMessageBtn = document.getElementById('addMessageBtn');
    const form = document.getElementById('dispatchForm');
    const scheduleDateTime = document.getElementById('scheduleDateTime');
    const scheduleToggle = document.getElementById('scheduleToggle');
    const intervalMin = document.getElementById('intervalMin');
    const intervalMax = document.getElementById('intervalMax');
    const pauseAfterMessages = document.getElementById('pauseAfterMessages');
    const pauseMinutes = document.getElementById('pauseMinutes');
    const startTime = document.getElementById('startTime');
    const endTime = document.getElementById('endTime');
    
    if (addMessageBtn) {
        addMessageBtn.addEventListener('click', addMessage);
        console.log('✅ Event listener adicionado ao botao de mensagem');
    }

    // Form submission now triggered by dispatch button click in Step 3
    const dispatchBtnEl = document.getElementById('dispatchBtn');
    if (dispatchBtnEl) {
        dispatchBtnEl.addEventListener('click', handleSubmit);
        console.log('✅ Event listener adicionado ao botao de disparo');
    }



    if (scheduleToggle) scheduleToggle.addEventListener('change', updateStats);
    if (scheduleDateTime) scheduleDateTime.addEventListener('change', updateStats);
    if (intervalMin) intervalMin.addEventListener('input', updateStatsDebounced);
    if (intervalMax) intervalMax.addEventListener('input', updateStatsDebounced);
    travarIntervaloMensagens(intervalMin, intervalMax);
    if (pauseAfterMessages) pauseAfterMessages.addEventListener('input', updateStatsDebounced);
    if (pauseMinutes) pauseMinutes.addEventListener('input', updateStatsDebounced);
    if (startTime) startTime.addEventListener('change', updateStats);
    if (endTime) endTime.addEventListener('change', updateStats);

    console.log('✅ === TODOS OS EVENT LISTENERS CONFIGURADOS ===');
});





// Função para controlar o toggle de mensagens com IA
async function toggleAIMessages() {
    const toggle = document.getElementById('aiMessagesToggle');
    const aiSettingsContainer = document.getElementById('aiSettingsContainer');
    // Plano com a chave de IA do cliente e nenhuma cadastrada: avisa e leva para Configurações.
    if (toggle.checked && window.hubExigirChaveIa && !(await window.hubExigirChaveIa())) {
        toggle.checked = false;
        aiSettingsContainer.style.display = 'none';
        return;
    }
    const isEnabled = toggle.checked;
    
    console.log(`🤖 IA para mensagens ${isEnabled ? 'ativada' : 'desativada'}`);
    
    if (isEnabled) {
        aiSettingsContainer.style.display = 'block';
        showSuccess('IA ativada! Configure as opcoes abaixo para gerar mensagens personalizadas.');
    } else {
        aiSettingsContainer.style.display = 'none';
    }
}

// Função para verificar se IA está ativa
function isAIEnabled() {
    const toggle = document.getElementById('aiMessagesToggle');
    return toggle ? toggle.checked : false;
}

// Função para gerar mensagens com IA para grupos
async function generateAIMessagesForGroups() {
    // Plano com a chave de IA do cliente e nenhuma cadastrada: avisa e leva para Configurações.
    if (window.hubExigirChaveIa && !(await window.hubExigirChaveIa())) return;
    const variationsCount = document.getElementById('aiVariationsCount').value;
    const instructions = document.getElementById('aiInstructions').value;
    const button = document.querySelector('.generate-ai-btn');
    
    console.log('🤖 Gerando mensagens com IA para grupos...');
    console.log('📊 Configuracoes:', { variationsCount, instructions });
    
    // Validações básicas
    if (!variationsCount || variationsCount < 1 || variationsCount > 10) {
        showError('Quantidade de variações deve ser entre 1 e 10.');
        return;
    }
    
    // Verifica se há mensagens existentes
    const existingMessages = messagesContainer.querySelectorAll('.message-item');
    if (existingMessages.length === 0) {
        showError('Adicione pelo menos uma mensagem antes de gerar variações com IA.');
        return;
    }
    
    // Obtém o contaId dos cookies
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
        showError('Erro: usuário nao identificado. Faça login novamente.');
        return;
    }
    
    // Coleta as mensagens existentes como variações
    const existingVariations = [];
    existingMessages.forEach(messageItem => {
        const textarea = messageItem.querySelector('textarea');
        if (textarea && textarea.value.trim()) {
            existingVariations.push(textarea.value.trim());
        }
    });
    
    // Desabilita o botao e mostra estado de carregamento com animação
    button.disabled = true;
    button.style.position = 'relative';
    button.innerHTML = `
        <svg class="chatgpt-btn-icon loading-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="animation: spin 1s linear infinite;">
            <circle cx="12" cy="12" r="10"/>
            <path d="M16 12a4 4 0 0 0-8 0"/>
        </svg>
        <span>Gerando mensagens...</span>
        <style>
            @keyframes spin {
                from { transform: rotate(0deg); }
                to { transform: rotate(360deg); }
            }
        </style>
    `;
    
    try {
        // Prepara o payload para a API
        const payload = {
            contaId: contaId,
            variacoesMensagens: existingVariations,
            instrucoesAdicionais: instructions || '',
            quantidadeMensagens: parseInt(variationsCount),
            tipo: 'grupos' // Identificador específico para grupos
        };
        
        console.log('📤 Enviando requisição para API de IA:', payload);
        
        // Faz a requisição POST para a API
        const response = await fetch('__HUB_BACK_URL__/gerarmensagem-ia', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(payload)
        });
        
        console.log('📡 Status da resposta:', response.status);
        
        if (!response.ok) {
            const errorText = await response.text();
            console.error('❌ Erro na resposta:', errorText);
            let errorMsg = null;
            try { errorMsg = JSON.parse(errorText).error; } catch (_) { /* texto simples */ }
            throw new Error(errorMsg || `Erro na requisição: ${response.status} - ${errorText}`);
        }
        
        const result = await response.json();
        console.log('✅ Resposta da API:', result);
        
        // Processa a resposta da API
        let generatedMessages = [];
        
        // Verifica se a resposta tem o formato { mensagens: [...] }
        if (result && result.mensagens && Array.isArray(result.mensagens)) {
            generatedMessages = result.mensagens;
        } 
        // Verifica se a resposta é um array direto
        else if (Array.isArray(result)) {
            generatedMessages = result;
        } 
        // Mantém compatibilidade com formato antigo (aninhado)
        else if (result && result.mensagens && result.mensagens.mensagens && Array.isArray(result.mensagens.mensagens)) {
            generatedMessages = result.mensagens.mensagens;
        }
        
        if (generatedMessages.length > 0) {
            
            // Adiciona cada mensagem gerada como um novo bloco
            generatedMessages.forEach(mensagem => {
                addMessage();
                
                // Atualiza o texto da última mensagem adicionada
                const lastMessage = messagesContainer.lastElementChild;
                const textarea = lastMessage.querySelector('textarea');
                if (textarea && mensagem) {
                    textarea.value = mensagem;
                    textarea.dispatchEvent(new Event('input')); // Dispara o evento para atualizar o preview
                }
            });
            
            updateStats();
            updatePreview();
            updateVariablesForAllMessages();
            
            showSuccess(`${generatedMessages.length} mensagens geradas com IA com sucesso para grupos!`);
        } else {
            console.error('❌ Estrutura de resposta inválida:', result);
            throw new Error('Resposta da API nao contém mensagens válidas. Esperado: array de strings ou objeto com mensagens.mensagens');
        }
        
    } catch (error) {
        console.error('❌ Erro ao gerar mensagens com IA:', error);
        showError(`Erro ao gerar mensagens: ${error.message}`);
    } finally {
        // Restaura o botao
        button.disabled = false;
        button.style.position = '';
        button.innerHTML = `
            <svg class="chatgpt-btn-icon" width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                <path d="M22.2819 9.8211a5.9847 5.9847 0 0 0-.5157-4.9108 6.0462 6.0462 0 0 0-6.5098-2.9A6.0651 6.0651 0 0 0 4.9807 4.1818a5.9847 5.9847 0 0 0-3.9977 2.9 6.0462 6.0462 0 0 0 .7427 7.0966 5.98 5.98 0 0 0 .511 4.9107 6.051 6.051 0 0 0 6.5146 2.9001A5.9847 5.9847 0 0 0 13.2599 24a6.0557 6.0557 0 0 0 5.7718-4.2058 5.9894 5.9894 0 0 0 3.9977-2.9001 6.0557 6.0557 0 0 0-.7475-7.0729zm-9.022 12.6081a4.4755 4.4755 0 0 1-2.8764-1.0408l.1419-.0804 4.7783-2.7582a.7948.7948 0 0 0 .3927-.6813v-6.7369l2.02 1.1686a.071.071 0 0 1 .038.052v5.5826a4.504 4.504 0 0 1-4.4945 4.4944zm-9.6607-4.1254a4.4708 4.4708 0 0 1-.5346-3.0137l.142-.0852 4.783-2.7582a.7712.7712 0 0 0 .7806 0l5.8428 3.3685v2.3324a.0804.0804 0 0 1-.0332.0615L9.74 19.9502a4.4992 4.4992 0 0 1-6.1408-1.6464zM2.3408 7.8956a4.485 4.485 0 0 1 2.3655-1.9728V11.6a.7664.7664 0 0 0 .3879.6765l5.8144 3.3543-2.0201 1.1685a.0757.0757 0 0 1-.071 0l-4.8303-2.7865A4.504 4.504 0 0 1 2.3408 7.872zm16.5963 3.8558L13.1038 8.364 15.1192 7.2a.0757.0757 0 0 1 .071 0l4.8303 2.7913a4.4944 4.4944 0 0 1-.6765 8.1042v-5.6772a.79.79 0 0 0-.407-.667zm2.0107-3.0231l-.142-.0852-4.7735-2.7818a.7759.7759 0 0 0-.7854 0L9.409 9.2297V6.8974a.0662.0662 0 0 1 .0284-.0615l4.8303-2.7866a4.4992 4.4992 0 0 1 6.6802 4.66zM8.3065 12.863l-2.02-1.1638a.0804.0804 0 0 1-.038-.0567V6.0742a4.4992 4.4992 0 0 1 7.3757-3.4537l-.142.0805L8.704 5.459a.7948.7948 0 0 0-.3927.6813zm1.0976-2.3654l2.602-1.4998 2.6069 1.4998v2.9994l-2.5974 1.4997-2.6067-1.4997Z"/>
            </svg>
            <span>Gerar mensagens com IA</span>
        `;
    }
    }
    
// Sistema de variáveis avançado ja implementado acima





// Variáveis dos botões (igual disparos-individual); personalizados só no dropdown
function getAvailableVariables() {
    const variables = new Set();
    variables.add('nome');
    variables.add('saudacao');
    variables.add('hora');
    variables.add('data');
    variables.add('diadasemana');
    variables.add('mes');
    const variablesArray = Array.from(variables);
    const nomeIndex = variablesArray.indexOf('nome');
    if (nomeIndex > -1) {
        variablesArray.splice(nomeIndex, 1);
        variablesArray.unshift('nome');
    }
    const otherVariables = variablesArray.slice(1).sort();
    return ['nome', ...otherVariables];
}

function updateVariablesForAllMessages() {
    try {
        console.log('🔤 updateVariablesForAllMessages() iniciada');
        
        const messageItems = messagesContainer.querySelectorAll('.message-item');
        console.log('📝 Mensagens encontradas:', messageItems.length);
        
        if (messageItems.length === 0) {
            console.log('⚠️ Nenhuma mensagem encontrada para atualizar variáveis');
            return;
        }
        
        const availableVariables = getAvailableVariables();
        console.log('🔤 Variáveis disponíveis:', availableVariables);
        
        messageItems.forEach((item, index) => {
            const variablesContainer = item.querySelector('.variables-container');
            if (variablesContainer) {
                updateVariablesInContainer(variablesContainer, availableVariables);
                console.log(`✅ Variáveis atualizadas na mensagem ${index + 1}`);
        } else {
                console.log(`⚠️ Container de variáveis nao encontrado na mensagem ${index + 1}`);
        }
        });
        
        console.log('✅ updateVariablesForAllMessages() finalizada');
    } catch (error) {
        console.error('❌ Erro em updateVariablesForAllMessages:', error);
    }
}

// 🔤 Função para atualizar variáveis em um container específico
function updateVariablesInContainer(container, variables) {
    if (variables.length === 0) {
        container.innerHTML = '<span class="no-variables">A variável "nome" está sempre disponível</span>';
        return;
    }
    
    // Função para formatar nome bonitinho
    function formatVarName(name) {
        if (name === 'diadasemana') return 'Dia da semana';
        return name.split('_').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
    }
    
    const tempoVars = ['saudacao','hora','data','diadasemana','mes'];
    const timeVariables = variables.filter(v => tempoVars.includes(v));
    const otherVariables = variables.filter(v => !tempoVars.includes(v));
    
    let html = '';
        
    // SVG do relógio com cor herdada
    const clockSVG = `<svg width="16" height="16" viewBox="0 0 16 16" fill="none" style="vertical-align:middle;margin-right:4px;" xmlns="http://www.w3.org/2000/svg"><circle cx="8" cy="8" r="7" stroke="currentColor" stroke-width="2" fill="none"/><path d="M8 4.5V8L10.5 10" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>`;
    const plusSVG = `<svg width="16" height="16" viewBox="0 0 16 16" fill="none" style="vertical-align:middle;margin-right:4px;" xmlns="http://www.w3.org/2000/svg"><path d="M8 3v10M3 8h10" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>`;
    // Ícone de seta para expandir
    const arrowSVG = `<svg width="12" height="12" viewBox="0 0 12 12" fill="none" style="vertical-align:middle;margin-left:4px;transition:transform 0.2s;" xmlns="http://www.w3.org/2000/svg"><path d="M3 4.5L6 7.5L9 4.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
    
    // Botao expansível para variáveis de tempo
    if (timeVariables.length > 0) {
        html += `
            <div class="time-variables-container">
                <button type="button" class="variable-btn time-toggle-btn" onclick="toggleTimeVariables(this)">
                    ${clockSVG}Variáveis de tempo${arrowSVG}
                </button>
                <div class="time-variables-dropdown" style="display: none;">
        `;
        
        timeVariables.forEach(variable => {
            const label = formatVarName(variable);
            html += `<button type="button" class="variable-btn time-var-btn" onclick="insertVariable(this, '${variable}')">${clockSVG}${label}</button>`;
        });
        
        html += '</div></div>';
    }

    otherVariables.forEach(variable => {
        const label = formatVarName(variable);
        html += `<button type="button" class="variable-btn" onclick="insertVariable(this, '${variable}')">${plusSVG}${label}</button>`;
    });

    const customList = customFields.length > 0
        ? customFields.map(field => {
            const key = typeof field === 'string' ? field : field.key;
            const label = typeof field === 'string' ? formatVarName(field) : (field.label || formatVarName(key));
            const safeKey = String(key).replace(/'/g, "\\'");
            return `<button type="button" class="variable-btn custom-field-option" data-field-name="${key}" data-field-label="${String(label).replace(/"/g, '&quot;')}" onclick="insertVariable(this, '${safeKey}')">${plusSVG}${label}</button>`;
        }).join('')
        : '<div class="custom-fields-empty">Nenhum campo personalizado encontrado</div>';

    html += `
        <div class="custom-fields-container">
            <button type="button" class="variable-btn custom-fields-toggle" onclick="toggleCustomFieldsDropdown(this)">
                ${plusSVG}Campos personalizados${arrowSVG}
            </button>
            <div class="custom-fields-dropdown-menu">
                <input type="text" class="custom-fields-search" placeholder="Buscar campo..." oninput="filterCustomFields(this)">
                <div class="custom-fields-options">${customList}</div>
            </div>
        </div>
    `;
    
    container.innerHTML = html;
}

// 🔤 Função para inserir variável no textarea
function insertVariable(button, variableName) {
    const messageItem = button.closest('.message-item');
    const textarea = messageItem.querySelector('textarea');
    const variableText = `<${variableName}>`;
    
    // Obtém a posição atual do cursor
    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;
    const text = textarea.value;
    
    // Insere a variável na posição do cursor
    const newText = text.substring(0, start) + variableText + text.substring(end);
    textarea.value = newText;
    
    // Reposiciona o cursor após a variável inserida
    const newCursorPos = start + variableText.length;
    textarea.setSelectionRange(newCursorPos, newCursorPos);
    
    // Foca no textarea e atualiza o preview
    textarea.focus();
    updatePreview();
    
    // Fecha o dropdown de variáveis de tempo se estiver aberto
    const timeContainer = button.closest('.time-variables-container');
    if (timeContainer) {
        const dropdown = timeContainer.querySelector('.time-variables-dropdown');
        const toggleBtn = timeContainer.querySelector('.time-toggle-btn');
        if (dropdown && dropdown.style.display === 'block') {
            dropdown.style.display = 'none';
            toggleBtn.classList.remove('expanded');
    }

    const customContainer = button.closest('.custom-fields-container');
    if (customContainer) {
        const dropdown = customContainer.querySelector('.custom-fields-dropdown-menu');
        if (dropdown) dropdown.classList.remove('show');
    }
    }
    
    // Feedback visual temporário
    button.style.background = 'rgba(__HUB_COR_RGB__, 0.3)';
    setTimeout(() => {
        button.style.background = '';
    }, 200);
}

// 🔄 Função para toggle das variáveis de tempo
function toggleTimeVariables(button) {
    const container = button.closest('.time-variables-container');
    const dropdown = container.querySelector('.time-variables-dropdown');
    const isExpanded = dropdown.style.display === 'block';
    
    // Fecha outros dropdowns abertos
    document.querySelectorAll('.time-variables-dropdown').forEach(dd => {
        if (dd !== dropdown) {
            dd.style.display = 'none';
            dd.closest('.time-variables-container').querySelector('.time-toggle-btn').classList.remove('expanded');
        }
    });
    
    // Toggle do dropdown atual
    if (isExpanded) {
        dropdown.style.display = 'none';
        button.classList.remove('expanded');
    } else {
        dropdown.style.display = 'block';
        button.classList.add('expanded');
    }
}

function toggleCustomFieldsDropdown(button) {
    const container = button.closest('.custom-fields-container');
    if (!container) return;
    const dropdown = container.querySelector('.custom-fields-dropdown-menu');
    if (!dropdown) return;
    const willOpen = !dropdown.classList.contains('show');
    document.querySelectorAll('.custom-fields-dropdown-menu.show').forEach(menu => {
        if (menu !== dropdown) menu.classList.remove('show');
    });
    dropdown.classList.toggle('show', willOpen);
    if (willOpen) {
        const searchInput = dropdown.querySelector('.custom-fields-search');
        if (searchInput) {
            searchInput.value = '';
            filterCustomFields(searchInput);
            searchInput.focus();
        }
    }
}

function filterCustomFields(searchInput) {
    const dropdown = searchInput.closest('.custom-fields-dropdown-menu');
    if (!dropdown) return;
    const q = searchInput.value.trim().toLowerCase();
    const options = dropdown.querySelectorAll('.custom-field-option');
    let visible = 0;
    options.forEach(option => {
        const fieldName = (option.getAttribute('data-field-name') || '').toLowerCase();
        const fieldLabel = (option.getAttribute('data-field-label') || '').toLowerCase();
        const label = option.textContent.toLowerCase();
        const match = !q || fieldName.includes(q) || fieldLabel.includes(q) || label.includes(q);
        option.style.display = match ? 'flex' : 'none';
        if (match) visible++;
    });
    let empty = dropdown.querySelector('.custom-fields-empty');
    if (visible === 0) {
        if (!empty) {
            empty = document.createElement('div');
            empty.className = 'custom-fields-empty';
            empty.textContent = 'Nenhum campo encontrado';
            dropdown.querySelector('.custom-fields-options').appendChild(empty);
        }
    } else if (empty) {
        empty.remove();
    }
}

// 🔤 Função para aplicar formatação (negrito/itálico)
function formatText(button, type) {
    const messageItem = button.closest('.message-item');
    const textarea = messageItem.querySelector('textarea');
    
    // Obtém a selecao atual
    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;
    const selectedText = textarea.value.substring(start, end);
    
    if (selectedText.length === 0) {
        // Se nao há texto selecionado, mostra mensagem
        showError('Selecione o texto que deseja formatar.');
        return;
    }
    
    // Define os delimitadores baseado no tipo
    let prefix, suffix;
    switch(type) {
        case 'bold':
            prefix = '*';
            suffix = '*';
            break;
        case 'italic':
            prefix = '_';
            suffix = '_';
            break;
        default:
            return;
    }
    
    // Aplica a formatação
    const text = textarea.value;
    const newText = text.substring(0, start) + prefix + selectedText + suffix + text.substring(end);
    textarea.value = newText;
    
    // Reposiciona o cursor
    const newCursorPos = end + prefix.length + suffix.length;
    textarea.setSelectionRange(newCursorPos, newCursorPos);
    
    // Foca no textarea e atualiza o preview
    textarea.focus();
    updatePreview();
    
    // Feedback visual temporário
    button.style.background = 'rgba(__HUB_COR_RGB__, 0.3)';
    setTimeout(() => {
        button.style.background = '';
    }, 200);
}

// Função de logout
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
    
    // Limpar todos os cookies
    document.cookie = 'userId=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;';
    document.cookie = 'idConexao=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;';
    document.cookie = 'idDisparo=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;';
    if (typeof clearMenuOcultarCache === 'function') clearMenuOcultarCache();
    
    // Limpar sessionStorage e localStorage
    sessionStorage.clear();
    localStorage.clear();
    
    console.log('🧹 Cookies, sessionStorage e localStorage limpos');
    console.log('🔄 Redirecionando para login...');
    
    // Redirecionar para pagina de login
    window.location.href = '__HUB_BACK_URL__/login';
}

// 📱 Função para posicionar o phone preview dinamicamente
function updatePhonePreviewPosition() {
    const phonePreview = document.querySelector('.phone-preview');
    const formContainer = document.querySelector('.form-container');
    
    if (!phonePreview || !formContainer) return;
    
    // Só aplica o posicionamento se o phone preview estiver com position: fixed
    const computedStyle = window.getComputedStyle(phonePreview);
    if (computedStyle.position !== 'fixed') return;
    
    const formRect = formContainer.getBoundingClientRect();
    const gap = 40; // Gap entre form e phone preview
    
    // Calcula a posição left baseada no right edge do form container + gap
    const leftPosition = formRect.right + gap;
    
    // Calcula a posição top para alinhar com a altura do form container
    const topPosition = formRect.top;
    
    phonePreview.style.left = leftPosition + 'px';
    phonePreview.style.top = topPosition + 'px';
}

// 🎯 Event listeners para posicionamento do phone preview
document.addEventListener('DOMContentLoaded', function() {
    updatePhonePreviewPosition();
    initMenuToggleVisibility();
});

window.addEventListener('resize', function() {
    updatePhonePreviewPosition();
});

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

// Mobile Menu Functions
function toggleMobileMenu() {
    const sidebar = document.querySelector('.sidebar');
    const overlay = document.getElementById('sidebarOverlay');
    
    if (sidebar.classList.contains('mobile-open')) {
        closeMobileMenu();
    } else {
        openMobileMenu();
    }
}

// Controlar visibilidade do botao baseado no título
function initMenuToggleVisibility() {
    const menuToggle = document.getElementById('mobileMenuToggle');
    const titleElement = document.querySelector('h1');
    
    if (!menuToggle || !titleElement) return;
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                menuToggle.classList.add('visible');
            } else {
                menuToggle.classList.remove('visible');
            }
        });
    }, {
        threshold: 0.1, // 10% do elemento visível
        rootMargin: '0px 0px -50px 0px' // Margem para considerar "visível"
    });
    
    observer.observe(titleElement);
}

function openMobileMenu() {
    const sidebar = document.querySelector('.sidebar');
    const overlay = document.getElementById('sidebarOverlay');
    
    sidebar.classList.add('mobile-open');
    overlay.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeMobileMenu() {
    const sidebar = document.querySelector('.sidebar');
    const overlay = document.getElementById('sidebarOverlay');
    
    sidebar.classList.remove('mobile-open');
    overlay.classList.remove('active');
    document.body.style.overflow = '';
}

// Corrigir cliques no mobile - usar touchend para garantir captura
function normalizeMenuOcultarId(id) {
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

function applyMenuOcultarClasses(ids) {
    if (!Array.isArray(ids)) return;
    const normalizedIds = [...new Set(ids.map(normalizeMenuOcultarId).filter(Boolean))];
    normalizedIds.forEach(id => document.body.classList.add('menu-oculta-' + id));
}

async function initMenuOcultar() {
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
function clearMenuOcultarCache() {
    document.cookie = 'menuOcultarCache=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;';
}

document.addEventListener('DOMContentLoaded', function() {
    initDarkMode();
    initMenuOcultar();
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

// Close mobile menu on window resize if screen becomes larger
window.addEventListener('resize', function() {
    if (window.innerWidth > 768) {
        closeMobileMenu();
    }
});
