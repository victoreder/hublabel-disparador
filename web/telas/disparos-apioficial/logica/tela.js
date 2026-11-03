import { exporNoWindow, documentoCarregando, documentoCarregado } from '@/nucleo/legado.js';
import { getCookie, setCookie } from '@/nucleo/cookies.js';
import { navigateToPage, verificarMostrarMenuAdmin, normalizeMenuOcultarId, applyMenuOcultarClasses, initMenuOcultar, clearMenuOcultarCache } from '@/nucleo/menu.js';

// Nomes globais do script antigo (usados em onclick="..." e por outros scripts da tela).
exporNoWindow({
    get getCookie() { return getCookie; },
    get setCookie() { return setCookie; },
    get obterUserIdComStatus() { return obterUserIdComStatus; }, set obterUserIdComStatus(v) { obterUserIdComStatus = v; },
    get getSecureUserId() { return getSecureUserId; }, set getSecureUserId(v) { getSecureUserId = v; },
    get logoutAndRedirectAcessoBloqueado() { return logoutAndRedirectAcessoBloqueado; }, set logoutAndRedirectAcessoBloqueado(v) { logoutAndRedirectAcessoBloqueado = v; },
    get checkAuth() { return checkAuth; }, set checkAuth(v) { checkAuth = v; },
    get navigateToPage() { return navigateToPage; },
    get selectedConnections() { return selectedConnections; }, set selectedConnections(v) { selectedConnections = v; },
    get selectedTemplateId() { return selectedTemplateId; }, set selectedTemplateId(v) { selectedTemplateId = v; },
    get parseTierParaNumero() { return parseTierParaNumero; }, set parseTierParaNumero(v) { parseTierParaNumero = v; },
    get formatUsd() { return formatUsd; }, set formatUsd(v) { formatUsd = v; },
    get getSelectedConnection() { return getSelectedConnection; }, set getSelectedConnection(v) { getSelectedConnection = v; },
    get isConexaoQualidadeRed() { return isConexaoQualidadeRed; }, set isConexaoQualidadeRed(v) { isConexaoQualidadeRed = v; },
    get mensagemQualidadeRed() { return mensagemQualidadeRed; }, set mensagemQualidadeRed(v) { mensagemQualidadeRed = v; },
    get atualizarAvisoQualidadeConexao() { return atualizarAvisoQualidadeConexao; }, set atualizarAvisoQualidadeConexao(v) { atualizarAvisoQualidadeConexao = v; },
    get parseJsonFieldTemplateDeep() { return parseJsonFieldTemplateDeep; }, set parseJsonFieldTemplateDeep(v) { parseJsonFieldTemplateDeep = v; },
    get parseJsonFieldTemplate() { return parseJsonFieldTemplate; }, set parseJsonFieldTemplate(v) { parseJsonFieldTemplate = v; },
    get isVariaveisCamposVazio() { return isVariaveisCamposVazio; }, set isVariaveisCamposVazio(v) { isVariaveisCamposVazio = v; },
    get extractComponentsListFromParsed() { return extractComponentsListFromParsed; }, set extractComponentsListFromParsed(v) { extractComponentsListFromParsed = v; },
    get extractVariaveisCamposFromParsed() { return extractVariaveisCamposFromParsed; }, set extractVariaveisCamposFromParsed(v) { extractVariaveisCamposFromParsed = v; },
    get unwrapTemplateBlob() { return unwrapTemplateBlob; }, set unwrapTemplateBlob(v) { unwrapTemplateBlob = v; },
    get extractVariaveisCamposMerged() { return extractVariaveisCamposMerged; }, set extractVariaveisCamposMerged(v) { extractVariaveisCamposMerged = v; },
    get normalizeTemplateRecord() { return normalizeTemplateRecord; }, set normalizeTemplateRecord(v) { normalizeTemplateRecord = v; },
    get hydrateTemplateRecord() { return hydrateTemplateRecord; }, set hydrateTemplateRecord(v) { hydrateTemplateRecord = v; },
    get getTemplateComponentsList() { return getTemplateComponentsList; }, set getTemplateComponentsList(v) { getTemplateComponentsList = v; },
    get getTemplateVariaveisCamposMerged() { return getTemplateVariaveisCamposMerged; }, set getTemplateVariaveisCamposMerged(v) { getTemplateVariaveisCamposMerged = v; },
    get parseTemplateComponentes() { return parseTemplateComponentes; }, set parseTemplateComponentes(v) { parseTemplateComponentes = v; },
    get parseTemplateVariaveisCampos() { return parseTemplateVariaveisCampos; }, set parseTemplateVariaveisCampos(v) { parseTemplateVariaveisCampos = v; },
    get getTemplateComponentByType() { return getTemplateComponentByType; }, set getTemplateComponentByType(v) { getTemplateComponentByType = v; },
    get extrairIndicesVariaveisTemplate() { return extrairIndicesVariaveisTemplate; }, set extrairIndicesVariaveisTemplate(v) { extrairIndicesVariaveisTemplate = v; },
    get extrairExemplosVariaveisComponente() { return extrairExemplosVariaveisComponente; }, set extrairExemplosVariaveisComponente(v) { extrairExemplosVariaveisComponente = v; },
    get resolverValorPreviewVariavel() { return resolverValorPreviewVariavel; }, set resolverValorPreviewVariavel(v) { resolverValorPreviewVariavel = v; },
    get aplicarVariaveisPreviewHtml() { return aplicarVariaveisPreviewHtml; }, set aplicarVariaveisPreviewHtml(v) { aplicarVariaveisPreviewHtml = v; },
    get buildTemplatePreviewModel() { return buildTemplatePreviewModel; }, set buildTemplatePreviewModel(v) { buildTemplatePreviewModel = v; },
    get formatTemplatePreviewBodyHtml() { return formatTemplatePreviewBodyHtml; }, set formatTemplatePreviewBodyHtml(v) { formatTemplatePreviewBodyHtml = v; },
    get renderTemplatePreviewButtonsHtml() { return renderTemplatePreviewButtonsHtml; }, set renderTemplatePreviewButtonsHtml(v) { renderTemplatePreviewButtonsHtml = v; },
    get extractTemplateBodyText() { return extractTemplateBodyText; }, set extractTemplateBodyText(v) { extractTemplateBodyText = v; },
    get extractTemplateHeaderMedia() { return extractTemplateHeaderMedia; }, set extractTemplateHeaderMedia(v) { extractTemplateHeaderMedia = v; },
    get extractTemplateButtons() { return extractTemplateButtons; }, set extractTemplateButtons(v) { extractTemplateButtons = v; },
    get loadTemplatesForSelectedConnection() { return loadTemplatesForSelectedConnection; }, set loadTemplatesForSelectedConnection(v) { loadTemplatesForSelectedConnection = v; },
    get renderTemplatesGrid() { return renderTemplatesGrid; }, set renderTemplatesGrid(v) { renderTemplatesGrid = v; },
    get escapeHtmlTemplate() { return escapeHtmlTemplate; }, set escapeHtmlTemplate(v) { escapeHtmlTemplate = v; },
    get selectTemplate() { return selectTemplate; }, set selectTemplate(v) { selectTemplate = v; },
    get renderTemplatePreview() { return renderTemplatePreview; }, set renderTemplatePreview(v) { renderTemplatePreview = v; },
    get updatePhonePreviewFromTemplate() { return updatePhonePreviewFromTemplate; }, set updatePhonePreviewFromTemplate(v) { updatePhonePreviewFromTemplate = v; },
    get getTemplateCostPerContact() { return getTemplateCostPerContact; }, set getTemplateCostPerContact(v) { getTemplateCostPerContact = v; },
    get updateApiOficialSummary() { return updateApiOficialSummary; }, set updateApiOficialSummary(v) { updateApiOficialSummary = v; },
    get toggleDay() { return toggleDay; }, set toggleDay(v) { toggleDay = v; },
    get toggleDayBtn() { return toggleDayBtn; }, set toggleDayBtn(v) { toggleDayBtn = v; },
    get updateSelectedDaysDisplay() { return updateSelectedDaysDisplay; }, set updateSelectedDaysDisplay(v) { updateSelectedDaysDisplay = v; },
    get updateDaysFeedback() { return updateDaysFeedback; }, set updateDaysFeedback(v) { updateDaysFeedback = v; },
    get carregarVersao() { return carregarVersao; }, set carregarVersao(v) { carregarVersao = v; },
    get scheduleInit() { return scheduleInit; }, set scheduleInit(v) { scheduleInit = v; },
    get verificarMostrarMenuAdmin() { return verificarMostrarMenuAdmin; },
    get init() { return init; }, set init(v) { init = v; },
    get loadConnections() { return loadConnections; }, set loadConnections(v) { loadConnections = v; },
    get checkConnectionsStatus() { return checkConnectionsStatus; }, set checkConnectionsStatus(v) { checkConnectionsStatus = v; },
    get renderConnections() { return renderConnections; }, set renderConnections(v) { renderConnections = v; },
    get renderNoConnections() { return renderNoConnections; }, set renderNoConnections(v) { renderNoConnections = v; },
    get renderConnectionError() { return renderConnectionError; }, set renderConnectionError(v) { renderConnectionError = v; },
    get toggleConnection() { return toggleConnection; }, set toggleConnection(v) { toggleConnection = v; },
    get loadSegments() { return loadSegments; }, set loadSegments(v) { loadSegments = v; },
    get renderEtiquetas() { return renderEtiquetas; }, set renderEtiquetas(v) { renderEtiquetas = v; },
    get renderCrmOptions() { return renderCrmOptions; }, set renderCrmOptions(v) { renderCrmOptions = v; },
    get onCrmChange() { return onCrmChange; }, set onCrmChange(v) { onCrmChange = v; },
    get addSelectedCrmStage() { return addSelectedCrmStage; }, set addSelectedCrmStage(v) { addSelectedCrmStage = v; },
    get toggleAddStageButton() { return toggleAddStageButton; }, set toggleAddStageButton(v) { toggleAddStageButton = v; },
    get removeSelectedCrmStage() { return removeSelectedCrmStage; }, set removeSelectedCrmStage(v) { removeSelectedCrmStage = v; },
    get renderSelectedCrmStages() { return renderSelectedCrmStages; }, set renderSelectedCrmStages(v) { renderSelectedCrmStages = v; },
    get renderSegmentError() { return renderSegmentError; }, set renderSegmentError(v) { renderSegmentError = v; },
    get normalizeCustomFieldKey() { return normalizeCustomFieldKey; }, set normalizeCustomFieldKey(v) { normalizeCustomFieldKey = v; },
    get loadCustomFields() { return loadCustomFields; }, set loadCustomFields(v) { loadCustomFields = v; },
    get toggleEtiqueta() { return toggleEtiqueta; }, set toggleEtiqueta(v) { toggleEtiqueta = v; },
    get updateSelectedListsCount() { return updateSelectedListsCount; }, set updateSelectedListsCount(v) { updateSelectedListsCount = v; },
    get formatNumberPtBr() { return formatNumberPtBr; }, set formatNumberPtBr(v) { formatNumberPtBr = v; },
    get countEligibleContactsAll() { return countEligibleContactsAll; }, set countEligibleContactsAll(v) { countEligibleContactsAll = v; },
    get fetchContatoIdsPaginated() { return fetchContatoIdsPaginated; }, set fetchContatoIdsPaginated(v) { fetchContatoIdsPaginated = v; },
    get countEligibleContactsByIds() { return countEligibleContactsByIds; }, set countEligibleContactsByIds(v) { countEligibleContactsByIds = v; },
    get parseEligibleCountFromDisplay() { return parseEligibleCountFromDisplay; }, set parseEligibleCountFromDisplay(v) { parseEligibleCountFromDisplay = v; },
    get getDispatchContactCountForStats() { return getDispatchContactCountForStats; }, set getDispatchContactCountForStats(v) { getDispatchContactCountForStats = v; },
    get updateAudienceSummary() { return updateAudienceSummary; }, set updateAudienceSummary(v) { updateAudienceSummary = v; },
    get getAvailableVariables() { return getAvailableVariables; }, set getAvailableVariables(v) { getAvailableVariables = v; },
    get updateVariablesForAllMessages() { return updateVariablesForAllMessages; }, set updateVariablesForAllMessages(v) { updateVariablesForAllMessages = v; },
    get updateVariablesInContainer() { return updateVariablesInContainer; }, set updateVariablesInContainer(v) { updateVariablesInContainer = v; },
    get insertVariable() { return insertVariable; }, set insertVariable(v) { insertVariable = v; },
    get toggleCustomFieldsDropdown() { return toggleCustomFieldsDropdown; }, set toggleCustomFieldsDropdown(v) { toggleCustomFieldsDropdown = v; },
    get filterCustomFields() { return filterCustomFields; }, set filterCustomFields(v) { filterCustomFields = v; },
    get formatText() { return formatText; }, set formatText(v) { formatText = v; },
    get updateSelectedCount() { return updateSelectedCount; }, set updateSelectedCount(v) { updateSelectedCount = v; },
    get updateConnectionStatus() { return updateConnectionStatus; }, set updateConnectionStatus(v) { updateConnectionStatus = v; },
    get addMessage() { return addMessage; }, set addMessage(v) { addMessage = v; },
    get removeMessage() { return removeMessage; }, set removeMessage(v) { removeMessage = v; },
    get handleMediaUpload() { return handleMediaUpload; }, set handleMediaUpload(v) { handleMediaUpload = v; },
    get removeMedia() { return removeMedia; }, set removeMedia(v) { removeMedia = v; },
    get formatFileSize() { return formatFileSize; }, set formatFileSize(v) { formatFileSize = v; },
    get handleFileUpload() { return handleFileUpload; }, set handleFileUpload(v) { handleFileUpload = v; },
    get removeFileHandler() { return removeFileHandler; }, set removeFileHandler(v) { removeFileHandler = v; },
    get escapeRegExp() { return escapeRegExp; }, set escapeRegExp(v) { escapeRegExp = v; },
    get formatPreviewVariableLabel() { return formatPreviewVariableLabel; }, set formatPreviewVariableLabel(v) { formatPreviewVariableLabel = v; },
    get getPreviewVariableKeys() { return getPreviewVariableKeys; }, set getPreviewVariableKeys(v) { getPreviewVariableKeys = v; },
    get updatePreview() { return updatePreview; }, set updatePreview(v) { updatePreview = v; },
    get createMediaPreview() { return createMediaPreview; }, set createMediaPreview(v) { createMediaPreview = v; },
    get hmToSecDispatch() { return hmToSecDispatch; }, set hmToSecDispatch(v) { hmToSecDispatch = v; },
    get isValidHmDispatch() { return isValidHmDispatch; }, set isValidHmDispatch(v) { isValidHmDispatch = v; },
    get normalizeHmDispatch() { return normalizeHmDispatch; }, set normalizeHmDispatch(v) { normalizeHmDispatch = v; },
    get setupTimeTextInput() { return setupTimeTextInput; }, set setupTimeTextInput(v) { setupTimeTextInput = v; },
    get isoDowFromCalendarDispatch() { return isoDowFromCalendarDispatch; }, set isoDowFromCalendarDispatch(v) { isoDowFromCalendarDispatch = v; },
    get pad2Dispatch() { return pad2Dispatch; }, set pad2Dispatch(v) { pad2Dispatch = v; },
    get utcMsAtSaoPauloWallDispatch() { return utcMsAtSaoPauloWallDispatch; }, set utcMsAtSaoPauloWallDispatch(v) { utcMsAtSaoPauloWallDispatch = v; },
    get spWallFromUtcMsDispatch() { return spWallFromUtcMsDispatch; }, set spWallFromUtcMsDispatch(v) { spWallFromUtcMsDispatch = v; },
    get nextValidTimeDispatch() { return nextValidTimeDispatch; }, set nextValidTimeDispatch(v) { nextValidTimeDispatch = v; },
    get estimateIndividualDispatchFinishDate() { return estimateIndividualDispatchFinishDate; }, set estimateIndividualDispatchFinishDate(v) { estimateIndividualDispatchFinishDate = v; },
    get individualDispatchTotalSecForMessages() { return individualDispatchTotalSecForMessages; }, set individualDispatchTotalSecForMessages(v) { individualDispatchTotalSecForMessages = v; },
    get maxMessagesInScheduleWindow() { return maxMessagesInScheduleWindow; }, set maxMessagesInScheduleWindow(v) { maxMessagesInScheduleWindow = v; },
    get getDispatchDailyCapacityEstimate() { return getDispatchDailyCapacityEstimate; }, set getDispatchDailyCapacityEstimate(v) { getDispatchDailyCapacityEstimate = v; },
    get updateDispatchCapacityStats() { return updateDispatchCapacityStats; }, set updateDispatchCapacityStats(v) { updateDispatchCapacityStats = v; },
    get scheduleEtaRefresh() { return scheduleEtaRefresh; }, set scheduleEtaRefresh(v) { scheduleEtaRefresh = v; },
    get updateStats() { return updateStats; }, set updateStats(v) { updateStats = v; },
    get showToast() { return showToast; }, set showToast(v) { showToast = v; },
    get showSuccess() { return showSuccess; }, set showSuccess(v) { showSuccess = v; },
    get showError() { return showError; }, set showError(v) { showError = v; },
    get validateForm() { return validateForm; }, set validateForm(v) { validateForm = v; },
    get updateValidationWarnings() { return updateValidationWarnings; }, set updateValidationWarnings(v) { updateValidationWarnings = v; },
    get handleSubmit() { return handleSubmit; }, set handleSubmit(v) { handleSubmit = v; },
    get travarIntervaloMensagens() { return travarIntervaloMensagens; }, set travarIntervaloMensagens(v) { travarIntervaloMensagens = v; },
    get goToListas() { return goToListas; }, set goToListas(v) { goToListas = v; },
    get toggleLoteInput() { return toggleLoteInput; }, set toggleLoteInput(v) { toggleLoteInput = v; },
    get toggleAvancadoInput() { return toggleAvancadoInput; }, set toggleAvancadoInput(v) { toggleAvancadoInput = v; },
    get toggleScheduleInput() { return toggleScheduleInput; }, set toggleScheduleInput(v) { toggleScheduleInput = v; },
    get toggleTimeVariables() { return toggleTimeVariables; }, set toggleTimeVariables(v) { toggleTimeVariables = v; },
    get selectActiveConnections() { return selectActiveConnections; }, set selectActiveConnections(v) { selectActiveConnections = v; },
    get toggleAIMessages() { return toggleAIMessages; }, set toggleAIMessages(v) { toggleAIMessages = v; },
    get isAIEnabled() { return isAIEnabled; }, set isAIEnabled(v) { isAIEnabled = v; },
    get generateAIMessages() { return generateAIMessages; }, set generateAIMessages(v) { generateAIMessages = v; },
    get simulateAIGeneration() { return simulateAIGeneration; }, set simulateAIGeneration(v) { simulateAIGeneration = v; },
    get logout() { return logout; }, set logout(v) { logout = v; },
    get updatePhonePreviewPosition() { return updatePhonePreviewPosition; }, set updatePhonePreviewPosition(v) { updatePhonePreviewPosition = v; },
    get toggleMobileMenu() { return toggleMobileMenu; }, set toggleMobileMenu(v) { toggleMobileMenu = v; },
    get openMobileMenu() { return openMobileMenu; }, set openMobileMenu(v) { openMobileMenu = v; },
    get closeMobileMenu() { return closeMobileMenu; }, set closeMobileMenu(v) { closeMobileMenu = v; },
    get initMenuToggleVisibility() { return initMenuToggleVisibility; }, set initMenuToggleVisibility(v) { initMenuToggleVisibility = v; },
    get normalizeMenuOcultarId() { return normalizeMenuOcultarId; },
    get applyMenuOcultarClasses() { return applyMenuOcultarClasses; },
    get initMenuOcultar() { return initMenuOcultar; },
    get clearMenuOcultarCache() { return clearMenuOcultarCache; },
    get initDarkMode() { return initDarkMode; }, set initDarkMode(v) { initDarkMode = v; },
    get applyTheme() { return applyTheme; }, set applyTheme(v) { applyTheme = v; },
});

// Enquanto este código roda, document.readyState é 'loading' (como no <script> do HTML antigo).
documentoCarregando();
// Função para ler cookies
// getCookie: web/nucleo/cookies.js

// Função para salvar cookies
// setCookie: web/nucleo/cookies.js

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

// Flag global para indicar que o status está bloqueado (evita toasts)
let statusBloqueado = false;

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
        if (error.message === 'STATUS_BLOQUEADO') return null;
        throw error;
    }
    if (!contaId) {
        window.location.replace('__HUB_BACK_URL__/login');
        return null;
    }
    return contaId;
}

// Navegação simplificada (sem parâmetros de autenticação)
// navigateToPage: web/nucleo/menu.js

// Get instance name from URL parameters - código legado mantido
const urlParams = new URLSearchParams(window.location.search);
const instanceName = urlParams.get('instanceName') || 'Nao informado';
// Código do instanceName removido conforme solicitado

// Form elements
const form = document.getElementById('dispatchForm');
const messagesContainer = document.getElementById('messagesContainer');
const addMessageBtn = document.getElementById('addMessageBtn');
const fileUpload = document.getElementById('fileUpload');
const csvFile = document.getElementById('csvFile');
const fileInfo = document.getElementById('fileInfo');
const fileName = document.getElementById('fileName');
const contactCount = document.getElementById('contactCount');
const removeFile = document.getElementById('removeFile');
const dispatchBtn = document.getElementById('dispatchBtn');
const btnText = document.getElementById('btnText');
const toastContainer = document.getElementById('toastContainer');
const stats = document.getElementById('stats');
const chatArea = document.getElementById('chatArea');

// Global variables
let messages = [];
let contacts = [];
let connections = [];
let selectedConnections = [];
let etiquetas = [];
let selectedEtiquetas = [];
let crms = [];
let crmStagesByBoard = {};
let selectedCrmStages = [];
let customFields = [];
let customFieldsById = {};
let audienceSummaryRequestId = 0;
let selectedDays = [];
let messageCounter = 0;
let templatesApiOficial = [];
let selectedTemplateId = null;
let selectedTemplateData = null;
const META_LOGO_URL = 'https://upload.wikimedia.org/wikipedia/commons/0/05/Meta_Platforms_Inc._logo_%28cropped%29.svg';
const CUSTO_MSG_UTILITY_USD = 0.006;
const CUSTO_MSG_MARKETING_USD = 0.06;

function parseTierParaNumero(tierStr) {
    if (!tierStr) return null;
    var match = String(tierStr).toUpperCase().match(/TIER_(\d+)(K|M)?/);
    if (!match) return null;
    var num = parseInt(match[1], 10);
    var suffix = (match[2] || '').toUpperCase();
    if (suffix === 'K') num *= 1000;
    else if (suffix === 'M') num *= 1000000;
    return num;
}

function formatUsd(value) {
    return '$' + Number(value || 0).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 4 });
}

function getSelectedConnection() {
    if (!selectedConnections.length) return null;
    return connections.find(function (c) { return c.id === selectedConnections[0]; }) || null;
}

function isConexaoQualidadeRed(conn) {
    if (!conn) return false;
    return String(conn.metaQualityRating || '').trim().toUpperCase() === 'RED';
}

function mensagemQualidadeRed() {
    return 'Não é possível disparar por esta conexão por conta da qualidade baixa da conta.';
}

function atualizarAvisoQualidadeConexao() {
    var warnEl = document.getElementById('apiOficialQualityWarning');
    var conn = getSelectedConnection();
    var isRed = isConexaoQualidadeRed(conn);
    if (warnEl) {
        if (isRed) {
            warnEl.style.display = 'block';
            warnEl.textContent = mensagemQualidadeRed();
        } else {
            warnEl.style.display = 'none';
            warnEl.textContent = '';
        }
    }
    return isRed;
}

function parseJsonFieldTemplateDeep(value, fallback) {
    var cur = value;
    for (var depth = 0; depth < 6; depth++) {
        if (cur == null || cur === '') return fallback;
        if (typeof cur === 'object') return cur;
        if (typeof cur !== 'string') return fallback;
        var trimmed = cur.trim();
        if (!trimmed) return fallback;
        try {
            cur = JSON.parse(trimmed);
        } catch (e1) {
            try {
                var fixed = trimmed
                    .replace(/\r\n/g, '\\n')
                    .replace(/\n/g, '\\n')
                    .replace(/\r/g, '\\r')
                    .replace(/\t/g, '\\t');
                cur = JSON.parse(fixed);
            } catch (e2) {
                return fallback;
            }
        }
    }
    return typeof cur === 'object' ? cur : fallback;
}

function parseJsonFieldTemplate(value, fallback) {
    return parseJsonFieldTemplateDeep(value, fallback);
}

function isVariaveisCamposVazio(vc) {
    if (!vc || typeof vc !== 'object' || Array.isArray(vc)) return true;
    var body = vc.body && typeof vc.body === 'object' ? Object.keys(vc.body).length : 0;
    var header = vc.header && typeof vc.header === 'object' ? Object.keys(vc.header).length : 0;
    var buttons = Array.isArray(vc.buttons) ? vc.buttons.length : 0;
    var midia = vc.headerMidia && vc.headerMidia.link;
    return body === 0 && header === 0 && buttons === 0 && !midia;
}

function extractComponentsListFromParsed(parsed) {
    if (!parsed) return [];
    if (Array.isArray(parsed)) return parsed;
    if (typeof parsed !== 'object') return [];

    if (Array.isArray(parsed.componentes)) return parsed.componentes;
    if (typeof parsed.componentes === 'string') {
        return extractComponentsListFromParsed(parseJsonFieldTemplateDeep(parsed.componentes, null));
    }

    if (Array.isArray(parsed.components)) return parsed.components;
    if (typeof parsed.components === 'string') {
        return extractComponentsListFromParsed(parseJsonFieldTemplateDeep(parsed.components, null));
    }

    return [];
}

function extractVariaveisCamposFromParsed(parsed) {
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return {};
    var vc = parsed.variaveisCampos;
    if (vc && typeof vc === 'object' && !Array.isArray(vc)) return vc;
    if (typeof vc === 'string') {
        return parseTemplateVariaveisCampos(vc);
    }
    return {};
}

function unwrapTemplateBlob(raw) {
    var parsed = parseJsonFieldTemplateDeep(raw, null);
    var guard = 0;
    while (parsed && typeof parsed === 'object' && guard < 8) {
        var list = extractComponentsListFromParsed(parsed);
        if (list.length) {
            return {
                componentsList: list,
                variaveisCampos: extractVariaveisCamposFromParsed(parsed)
            };
        }
        if (typeof parsed.componentes === 'string') {
            parsed = parseJsonFieldTemplateDeep(parsed.componentes, null);
            guard++;
            continue;
        }
        if (typeof parsed.components === 'string') {
            parsed = parseJsonFieldTemplateDeep(parsed.components, null);
            guard++;
            continue;
        }
        break;
    }
    return { componentsList: [], variaveisCampos: {} };
}

function extractVariaveisCamposMerged(parsedWrapper, colunaRaw) {
    var nested = {};
    if (parsedWrapper && typeof parsedWrapper === 'object' && !Array.isArray(parsedWrapper)) {
        if (parsedWrapper.variaveisCampos && typeof parsedWrapper.variaveisCampos === 'object') {
            nested = parsedWrapper.variaveisCampos;
        }
    }
    var coluna = parseTemplateVariaveisCampos(colunaRaw);
    return !isVariaveisCamposVazio(coluna) ? coluna : nested;
}

/** Aceita componentes como array, string JSON ou blob { componentes: [...], variaveisCampos: {...} } */
function normalizeTemplateRecord(templateData) {
    var componentsList = [];
    var variaveisCampos = {};
    if (!templateData) {
        return { componentsList: componentsList, variaveisCampos: variaveisCampos };
    }

    var unwrapped = unwrapTemplateBlob(templateData.componentes);
    componentsList = unwrapped.componentsList;
    variaveisCampos = unwrapped.variaveisCampos;

    var parsedVcColuna = parseTemplateVariaveisCampos(templateData.variaveisCampos);
    if (!isVariaveisCamposVazio(parsedVcColuna)) {
        variaveisCampos = parsedVcColuna;
    } else if (isVariaveisCamposVazio(variaveisCampos)) {
        variaveisCampos = parsedVcColuna;
    }

    return { componentsList: componentsList, variaveisCampos: variaveisCampos };
}

function hydrateTemplateRecord(row) {
    if (!row) return null;
    var norm = normalizeTemplateRecord(row);
    return Object.assign({}, row, {
        _componentsList: norm.componentsList,
        _variaveisCamposMerged: norm.variaveisCampos
    });
}

function getTemplateComponentsList(templateData) {
    if (!templateData) return [];
    if (Array.isArray(templateData._componentsList) && templateData._componentsList.length) {
        return templateData._componentsList;
    }
    return normalizeTemplateRecord(templateData).componentsList;
}

function getTemplateVariaveisCamposMerged(templateData) {
    if (!templateData) return {};
    if (templateData._variaveisCamposMerged && !isVariaveisCamposVazio(templateData._variaveisCamposMerged)) {
        return templateData._variaveisCamposMerged;
    }
    return normalizeTemplateRecord(templateData).variaveisCampos;
}

function parseTemplateComponentes(componentes) {
    if (Array.isArray(componentes)) return componentes;
    if (componentes && typeof componentes === 'object' && Array.isArray(componentes._componentsList)) {
        return componentes._componentsList;
    }
    return extractComponentsListFromParsed(parseJsonFieldTemplateDeep(componentes, null));
}

function parseTemplateVariaveisCampos(variaveisCampos) {
    var map = parseJsonFieldTemplate(variaveisCampos, {});
    return map && typeof map === 'object' && !Array.isArray(map) ? map : {};
}

function getTemplateComponentByType(componentsSource, type) {
    var list = parseTemplateComponentes(componentsSource);
    var typeUp = String(type).toUpperCase();
    for (var i = 0; i < list.length; i++) {
        if (String(list[i].type || '').toUpperCase() === typeUp) return list[i];
    }
    return null;
}

function extrairIndicesVariaveisTemplate(texto) {
    var indices = [];
    if (!texto) return indices;
    var re = /\{\{(\d+)\}\}/g;
    var match;
    while ((match = re.exec(texto)) !== null) {
        var n = parseInt(match[1], 10);
        if (indices.indexOf(n) === -1) indices.push(n);
    }
    return indices.sort(function (a, b) { return a - b; });
}

function extrairExemplosVariaveisComponente(comp, tipo) {
    var map = {};
    if (!comp || !comp.example) return map;
    var tipoUp = String(tipo || comp.type || '').toUpperCase();
    if (tipoUp === 'BODY' && Array.isArray(comp.example.body_text) && comp.example.body_text.length) {
        var row = comp.example.body_text[0];
        var indices = extrairIndicesVariaveisTemplate(comp.text || '');
        if (Array.isArray(row)) {
            indices.forEach(function (idx, i) {
                if (row[i] != null && String(row[i]).trim() !== '') {
                    map[String(idx)] = String(row[i]);
                }
            });
        }
    }
    if (tipoUp === 'HEADER' && Array.isArray(comp.example.header_text)) {
        var indicesH = extrairIndicesVariaveisTemplate(comp.text || '');
        comp.example.header_text.forEach(function (val, i) {
            if (indicesH[i] != null && val != null && String(val).trim() !== '') {
                map[String(indicesH[i])] = String(val);
            }
        });
    }
    return map;
}

function resolverValorPreviewVariavel(varIndex, prefix, variaveisCampos, exemplosMap) {
    var key = String(varIndex);
    if (exemplosMap && exemplosMap[key]) return { type: 'text', value: exemplosMap[key] };
    var mapPrefix = variaveisCampos && variaveisCampos[prefix];
    var campoRef = mapPrefix && mapPrefix[key] != null ? mapPrefix[key] : null;
    if (campoRef === 'nome' || campoRef === 'email') {
        return { type: 'campo', value: campoRef === 'nome' ? 'Nome' : 'Email' };
    }
    var campoId = campoRef != null ? campoRef : null;
    if (campoId != null) {
        var campo = customFieldsById[campoId] || customFieldsById[String(campoId)];
        var label = campo && campo.nome ? campo.nome : ('Campo #' + campoId);
        return { type: 'campo', value: label };
    }
    return { type: 'raw', value: '{{' + varIndex + '}}' };
}

function aplicarVariaveisPreviewHtml(texto, prefix, variaveisCampos, exemplosMap) {
    if (!texto) return '';
    return String(texto).replace(/\{\{(\d+)\}\}/g, function (_, num) {
        var resolved = resolverValorPreviewVariavel(parseInt(num, 10), prefix, variaveisCampos, exemplosMap);
        if (resolved.type === 'campo') {
            return '<span class="template-preview-var">' + escapeHtmlTemplate(resolved.value) + '</span>';
        }
        return escapeHtmlTemplate(resolved.value);
    });
}

function buildTemplatePreviewModel(templateData) {
    if (!templateData) return null;
    var componentsList = getTemplateComponentsList(templateData);
    var variaveisCampos = getTemplateVariaveisCamposMerged(templateData);

    var bodyComp = getTemplateComponentByType(componentsList, 'BODY');
    var headerComp = getTemplateComponentByType(componentsList, 'HEADER');
    var footerComp = getTemplateComponentByType(componentsList, 'FOOTER');
    var buttonsComp = getTemplateComponentByType(componentsList, 'BUTTONS');

    var bodyExemplos = bodyComp ? extrairExemplosVariaveisComponente(bodyComp, 'BODY') : {};
    var headerExemplos = headerComp && String(headerComp.format || 'TEXT').toUpperCase() === 'TEXT'
        ? extrairExemplosVariaveisComponente(headerComp, 'HEADER') : {};

    var bodyHtml = bodyComp
        ? aplicarVariaveisPreviewHtml(bodyComp.text || '', 'body', variaveisCampos, bodyExemplos)
        : '';

    var headerHtml = '';
    var headerMedia = null;
    if (headerComp) {
        var fmt = String(headerComp.format || 'TEXT').toUpperCase();
        if (fmt === 'TEXT') {
            headerHtml = aplicarVariaveisPreviewHtml(headerComp.text || '', 'header', variaveisCampos, headerExemplos);
        } else if (['IMAGE', 'VIDEO', 'DOCUMENT'].indexOf(fmt) >= 0) {
            headerMedia = extractTemplateHeaderMedia(componentsList, variaveisCampos);
            if (!headerMedia && headerComp.link) {
                headerMedia = { type: fmt.toLowerCase(), link: headerComp.link };
            }
        }
    }

    var footerText = footerComp ? String(footerComp.text || '').trim() : '';
    var buttons = buttonsComp && Array.isArray(buttonsComp.buttons) ? buttonsComp.buttons : [];

    return {
        bodyHtml: bodyHtml,
        bodyTextRaw: bodyComp ? String(bodyComp.text || '') : '',
        headerHtml: headerHtml,
        headerMedia: headerMedia,
        footerText: footerText,
        buttons: buttons,
        hasComponents: componentsList.length > 0
    };
}

function formatTemplatePreviewBodyHtml(html) {
    return String(html || '').replace(/\n/g, '<br>');
}

function renderTemplatePreviewButtonsHtml(buttons) {
    if (!buttons || !buttons.length) return '';
    return buttons.map(function (btn) {
        var type = String(btn.type || '').toUpperCase();
        var cls = 'template-preview-btn';
        if (type === 'URL') cls += ' is-url';
        if (type === 'PHONE_NUMBER') cls += ' is-phone';
        return '<div class="' + cls + '">' + escapeHtmlTemplate(btn.text || btn.type || 'Botão') + '</div>';
    }).join('');
}

function extractTemplateBodyText(componentes) {
    var comp = getTemplateComponentByType(componentes, 'BODY');
    return comp && comp.text ? comp.text : '';
}

function extractTemplateHeaderMedia(componentes, variaveisCampos) {
    var vc = parseTemplateVariaveisCampos(variaveisCampos);
    var link = vc.headerMidia && vc.headerMidia.link;
    if (link) return vc.headerMidia;
    var list = parseTemplateComponentes(componentes);
    for (var i = 0; i < list.length; i++) {
        var comp = list[i];
        if (String(comp.type || '').toUpperCase() === 'HEADER') {
            var fmt = String(comp.format || '').toUpperCase();
            if (['IMAGE', 'VIDEO', 'DOCUMENT'].indexOf(fmt) >= 0 && comp.link) {
                return { type: fmt.toLowerCase(), link: comp.link };
            }
        }
    }
    return null;
}

function extractTemplateButtons(componentes) {
    var comp = getTemplateComponentByType(componentes, 'BUTTONS');
    return comp && Array.isArray(comp.buttons) ? comp.buttons : [];
}

async function loadTemplatesForSelectedConnection() {
    var grid = document.getElementById('templatesGrid');
    var loading = document.getElementById('templatesLoading');
    var empty = document.getElementById('templatesEmpty');
    if (!grid) return;

    var previousSelectedId = selectedTemplateId;
    selectedTemplateId = null;
    selectedTemplateData = null;
    document.getElementById('templatePreviewBox').style.display = 'none';

    var conn = getSelectedConnection();
    if (!conn) {
        grid.innerHTML = '';
        if (empty) empty.style.display = 'block';
        return;
    }

    if (loading) loading.style.display = 'block';
    if (empty) empty.style.display = 'none';
    grid.innerHTML = '';

    try {
        var res = await window.supabase
            .from('SAAS_Templates_Meta')
            .select('id, nome, idioma, categoria, status, componentes, variaveisCampos, conexaoId')
            .eq('conexaoId', conn.id)
            .eq('status', 'APPROVED')
            .order('nome', { ascending: true });

        if (res.error) throw res.error;
        templatesApiOficial = (res.data || []).map(hydrateTemplateRecord);
    } catch (err) {
        templatesApiOficial = [];
        showError('Erro ao carregar templates: ' + (err.message || err));
    } finally {
        if (loading) loading.style.display = 'none';
    }

    renderTemplatesGrid();

    if (previousSelectedId) {
        await selectTemplate(previousSelectedId);
    }
}

function renderTemplatesGrid() {
    var grid = document.getElementById('templatesGrid');
    var empty = document.getElementById('templatesEmpty');
    if (!grid) return;

    if (!templatesApiOficial.length) {
        grid.innerHTML = '';
        if (empty) empty.style.display = 'block';
        return;
    }
    if (empty) empty.style.display = 'none';

    grid.innerHTML = templatesApiOficial.map(function (t) {
        var cat = String(t.categoria || '').toUpperCase() === 'UTILITY' ? 'Utilidade' : 'Marketing';
        var selected = selectedTemplateId === t.id ? ' selected' : '';
        return '<div class="template-card' + selected + '" data-template-id="' + t.id + '" onclick="selectTemplate(' + t.id + ')">' +
            '<div class="template-card-name">' + escapeHtmlTemplate(t.nome || ('Template #' + t.id)) + '</div>' +
            '<div class="template-card-meta">' + escapeHtmlTemplate(cat) + ' · ' + escapeHtmlTemplate(t.idioma || 'pt_BR') + '</div>' +
            '</div>';
    }).join('');
}

function escapeHtmlTemplate(str) {
    return String(str || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

async function selectTemplate(templateId) {
    var tid = Number(templateId);
    selectedTemplateId = tid;

    selectedTemplateData = templatesApiOficial.find(function (t) { return Number(t.id) === tid; }) || null;

    if (window.supabase && tid) {
        try {
            var res = await window.supabase
                .from('SAAS_Templates_Meta')
                .select('id, nome, idioma, categoria, status, componentes, variaveisCampos, conexaoId')
                .eq('id', tid)
                .maybeSingle();
            if (res.data) {
                selectedTemplateData = hydrateTemplateRecord(res.data);
                var idx = templatesApiOficial.findIndex(function (t) { return Number(t.id) === tid; });
                if (idx >= 0) templatesApiOficial[idx] = selectedTemplateData;
            }
        } catch (e) {
            console.warn('[template preview] erro ao recarregar template:', e);
        }
    }

    if (selectedTemplateData && !Array.isArray(selectedTemplateData._componentsList)) {
        selectedTemplateData = hydrateTemplateRecord(selectedTemplateData);
    }

    renderTemplatesGrid();
    renderTemplatePreview();
    updatePhonePreviewFromTemplate();
    updateApiOficialSummary();
}

function renderTemplatePreview() {
    var box = document.getElementById('templatePreviewBox');
    var bodyEl = document.getElementById('templatePreviewBody');
    var headerEl = document.getElementById('templatePreviewHeader');
    var footerEl = document.getElementById('templatePreviewFooter');
    var mediaEl = document.getElementById('templatePreviewMedia');
    var buttonsEl = document.getElementById('templatePreviewButtons');
    if (!box || !selectedTemplateData) {
        if (box) box.style.display = 'none';
        return;
    }

    var preview = buildTemplatePreviewModel(selectedTemplateData);
    if (!preview) {
        box.style.display = 'none';
        return;
    }

    box.style.display = 'block';

    var bodyContent = preview.bodyHtml;
    if (!bodyContent && preview.bodyTextRaw) {
        bodyContent = escapeHtmlTemplate(preview.bodyTextRaw);
    }
    if (!bodyContent && !preview.hasComponents) {
        bodyContent = '—';
    }

    mediaEl.innerHTML = '';
    if (preview.headerMedia && preview.headerMedia.link) {
        if (preview.headerMedia.type === 'video') {
            mediaEl.innerHTML = '<video class="template-preview-media" src="' + escapeHtmlTemplate(preview.headerMedia.link) + '" controls></video>';
        } else if (preview.headerMedia.type === 'document') {
            mediaEl.innerHTML = '<div class="template-preview-btn">📄 Documento anexo</div>';
        } else {
            mediaEl.innerHTML = '<img class="template-preview-media" src="' + escapeHtmlTemplate(preview.headerMedia.link) + '" alt="Header">';
        }
    }

    if (headerEl) {
        if (preview.headerHtml) {
            headerEl.style.display = 'block';
            headerEl.innerHTML = preview.headerHtml;
        } else {
            headerEl.style.display = 'none';
            headerEl.innerHTML = '';
        }
    }

    bodyEl.innerHTML = formatTemplatePreviewBodyHtml(bodyContent || '—');

    if (footerEl) {
        if (preview.footerText) {
            footerEl.style.display = 'block';
            footerEl.textContent = preview.footerText;
        } else {
            footerEl.style.display = 'none';
            footerEl.textContent = '';
        }
    }

    buttonsEl.innerHTML = renderTemplatePreviewButtonsHtml(preview.buttons);
}

function updatePhonePreviewFromTemplate() {
    var chatAreaEl = document.getElementById('chatArea');
    if (!chatAreaEl || !selectedTemplateData) return;

    var preview = buildTemplatePreviewModel(selectedTemplateData);
    if (!preview) return;

    var mediaHtml = '';
    if (preview.headerMedia && preview.headerMedia.link) {
        if (preview.headerMedia.type === 'video') {
            mediaHtml = '<div class="media-preview-whatsapp"><video class="image-preview-whatsapp" src="' + escapeHtmlTemplate(preview.headerMedia.link) + '" controls style="max-width:100%;border-radius:8px;"></video></div>';
        } else if (preview.headerMedia.type === 'document') {
            mediaHtml = '<div class="media-preview-whatsapp" style="padding:8px;font-size:0.75rem;">📄 Documento</div>';
        } else {
            mediaHtml = '<div class="media-preview-whatsapp"><img class="image-preview-whatsapp" src="' + escapeHtmlTemplate(preview.headerMedia.link) + '" alt=""></div>';
        }
    }

    var headerHtml = preview.headerHtml
        ? '<div class="message-text" style="font-weight:700;margin-bottom:6px;">' + preview.headerHtml + '</div>'
        : '';
    var footerHtml = preview.footerText
        ? '<div style="margin-top:6px;font-size:0.6875rem;color:#94a3b8;">' + escapeHtmlTemplate(preview.footerText) + '</div>'
        : '';
    var buttonsHtml = preview.buttons.length
        ? '<div style="margin-top:8px;display:flex;flex-direction:column;gap:4px;">' +
            renderTemplatePreviewButtonsHtml(preview.buttons) +
            '</div>'
        : '';

    chatAreaEl.innerHTML = '<div class="message-bubble">' + mediaHtml + headerHtml +
        '<div class="message-text">' + formatTemplatePreviewBodyHtml(preview.bodyHtml || 'Template selecionado') + '</div>' +
        footerHtml +
        '<div class="message-time">' + new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }) + '</div></div>' +
        buttonsHtml;
}

function getTemplateCostPerContact() {
    if (!selectedTemplateData) return CUSTO_MSG_MARKETING_USD;
    return String(selectedTemplateData.categoria || '').toUpperCase() === 'UTILITY'
        ? CUSTO_MSG_UTILITY_USD
        : CUSTO_MSG_MARKETING_USD;
}

function updateApiOficialSummary() {
    var countEl = document.getElementById('apiOficialContactsCount');
    var tierEl = document.getElementById('apiOficialTierLimit');
    var costEl = document.getElementById('apiOficialCostEstimate');
    var warnEl = document.getElementById('apiOficialTierWarning');
    var dispatchBtn = document.getElementById('dispatchBtn');
    if (!countEl) return;

    var contactCount = getDispatchContactCountForStats();
    countEl.textContent = String(contactCount);

    var conn = getSelectedConnection();
    var tierRaw = conn ? (conn.metaMessagingLimit || '') : '';
    var tierNum = parseTierParaNumero(tierRaw);
    tierEl.textContent = tierNum != null
        ? tierNum.toLocaleString('pt-BR') + ' / 24h'
        : (tierRaw ? tierRaw : '—');

    var cost = contactCount * getTemplateCostPerContact();
    costEl.textContent = formatUsd(cost);

    var blockDispatch = false;
    var warnMsg = '';

    if (isConexaoQualidadeRed(conn)) {
        blockDispatch = true;
        warnMsg = mensagemQualidadeRed();
    } else if (!conn || !tierRaw) {
        blockDispatch = true;
        warnMsg = 'Sincronize os dados da conexão API Oficial antes de criar o disparo.';
    } else if (tierNum != null && contactCount > tierNum) {
        blockDispatch = true;
        warnMsg = 'Só pode disparar no máximo ' + tierNum.toLocaleString('pt-BR') +
            ' contatos a cada 24h. Selecione menos contatos para realizar o disparo.';
    }

    if (warnEl) {
        if (warnMsg) {
            warnEl.style.display = 'block';
            warnEl.textContent = warnMsg;
        } else {
            warnEl.style.display = 'none';
            warnEl.textContent = '';
        }
    }
    if (dispatchBtn) {
        dispatchBtn.disabled = blockDispatch;
    }
}

// 🗓️ Função para alternar selecao de dias (GLOBAL)
function toggleDay(dayElement) {
    const dayValue = parseInt(dayElement.getAttribute('data-day'));
    
    console.log('🗓️ Clicou no dia:', dayValue);
    
    if (dayElement.classList.contains('selected')) {
        // Remove da selecao
        dayElement.classList.remove('selected');
        const index = selectedDays.indexOf(dayValue);
        if (index > -1) {
            selectedDays.splice(index, 1);
        }
        console.log('❌ Dia removido:', dayValue, 'Lista atual:', selectedDays);
    } else {
        // Adiciona à selecao
        dayElement.classList.add('selected');
        selectedDays.push(dayValue);
        console.log('✅ Dia adicionado:', dayValue, 'Lista atual:', selectedDays);
    }
    
    updateSelectedDaysDisplay();
    updateValidationWarnings();
    updateStats();
}

// 🗓️ Função para alternar selecao de dias (usada pelos botões HTML)
function toggleDayBtn(btn) {
    try {
        console.log('🔵 toggleDayBtn chamada, elemento:', btn);
        
        if (!btn) {
            console.error('❌ Botao nao fornecido');
            return;
        }
        
        const dayValue = parseInt(btn.getAttribute('data-day'));
        console.log('🔵 dayValue:', dayValue);
        
        if (isNaN(dayValue)) {
            console.error('Erro: data-day inválido no botao');
            return;
        }
        
        // Garante que selectedDays existe
        if (typeof selectedDays === 'undefined') {
            console.log('⚠️ selectedDays nao definido, criando array vazio');
            selectedDays = [];
        }
        
        console.log('🔵 selectedDays antes:', selectedDays);
        console.log('🔵 btn.classList antes:', btn.classList.toString());
        
        if (btn.classList.contains('selected')) {
            // Remove da selecao
            console.log('🔵 Removendo selecao');
            btn.classList.remove('selected');
            
            // Remove estilos inline (evita sobrepor light/dark no CSS)
            btn.style.backgroundColor = '';
            btn.style.borderColor = '';
            btn.style.borderWidth = '';
            btn.style.borderStyle = '';
            btn.style.color = '';
            
            // Remove cor dos textos filhos
            const dayFull = btn.querySelector('.day-full');
            const dayAbbr = btn.querySelector('.day-abbr');
            if (dayFull) dayFull.style.color = '';
            if (dayAbbr) dayAbbr.style.color = '';
            
            const idx = selectedDays.indexOf(dayValue);
            if (idx > -1) {
                selectedDays.splice(idx, 1);
            }
            console.log('✅ Dia removido:', dayValue);
        } else {
            // Adiciona à selecao (aparência só via CSS — light / dark)
            console.log('🔵 Adicionando selecao');
            btn.classList.add('selected');
            console.log('🔵 btn.classList depois de add:', btn.classList.toString());
            if (selectedDays.indexOf(dayValue) === -1) {
                selectedDays.push(dayValue);
            }
            console.log('✅ Dia adicionado:', dayValue);
        }
        
        console.log('🔵 selectedDays depois:', selectedDays);
        console.log('🔵 btn.classList final:', btn.classList.toString());
        console.log('🔵 btn.className final:', btn.className);
        console.log('🔵 btn.style.backgroundColor:', btn.style.backgroundColor);
        
        // Atualiza a exibição e validações
        updateSelectedDaysDisplay();
        updateValidationWarnings();
        updateDaysFeedback();
        updateStats();
    } catch (error) {
        console.error('❌ Erro ao alternar dia:', error);
        console.error('Stack:', error.stack);
    }
}

// 📊 Atualiza exibição dos dias selecionados
function updateSelectedDaysDisplay() {
    const selectedDaysDiv = document.getElementById('daysSelected');
    const daysText = document.querySelector('.selected-days-text');
    
    // Se o elemento nao existir, apenas retorna silenciosamente
    if (!daysText) {
        return;
    }
    
    if (selectedDays.length === 0) {
        daysText.textContent = 'Nenhum dia selecionado';
        return;
    }
    
    const dayNames = {
        0: 'Domingo',
        1: 'Segunda',
        2: 'Terça', 
        3: 'Quarta',
        4: 'Quinta',
        5: 'Sexta',
        6: 'Sábado'
    };
    
    // Ordena os dias (Segunda a Domingo)
    const sortedDays = [...selectedDays].sort((a, b) => {
        const order = [1, 2, 3, 4, 5, 6, 0]; // Segunda a Domingo
        return order.indexOf(a) - order.indexOf(b);
    });
    
    const selectedNames = sortedDays.map(day => dayNames[day]);
    
    if (selectedDays.length === 7) {
        daysText.textContent = 'Todos os dias da semana';
    } else if (selectedDays.length === 5 && !selectedDays.includes(0) && !selectedDays.includes(6)) {
        daysText.textContent = 'Dias úteis (Segunda a Sexta)';
    } else if (selectedDays.length === 2 && selectedDays.includes(0) && selectedDays.includes(6)) {
        daysText.textContent = 'Finais de semana';
    } else {
        daysText.textContent = selectedNames.join(', ');
    }
}

// 📊 Atualiza feedback dos dias selecionados
function updateDaysFeedback() {
    const feedback = document.getElementById('daysFeedback');
    if (!feedback) {
        // Elemento nao existe, apenas atualiza a validação se necessário
        updateValidationWarnings();
        return;
    }
    if (selectedDays.length === 0) {
        feedback.textContent = 'Selecione os dias da semana para envio das mensagens';
        feedback.classList.remove('selected');
        return;
    }
    const dayNames = ['Domingo','Segunda','Terça','Quarta','Quinta','Sexta','Sábado'];
    const sorted = [...selectedDays].sort((a,b)=>a-b);
    const names = sorted.map(d=>dayNames[d]);
    feedback.textContent = names.join(', ');
    feedback.classList.add('selected');
}

async function carregarVersao() {
    // Versão da imagem instalada: o servidor já escreve no HTML (render.js).
}

// Initialize page (aguardar Supabase antes de autenticar)
console.log('🚀 Iniciando inicialização da pagina...');
function scheduleInit() {
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init, { once: true });
    } else {
        init();
    }
}
if (window.supabase) {
    scheduleInit();
} else {
    window.addEventListener('supabase-ready', scheduleInit, { once: true });
}

// verificarMostrarMenuAdmin: web/nucleo/menu.js

async function init() {
    console.log('🚀 Função init() chamada');
    verificarMostrarMenuAdmin();
    try {
        console.log('🔐 Verificando autenticação...');
        const contaId = await checkAuth();
        if (!contaId) return;
        console.log('✅ Status verificado, contaId:', contaId);
        
        // Aguarda o DOM estar totalmente carregado
        console.log('⏳ Aguardando DOM...');
        await new Promise(resolve => {
            if (document.readyState === 'loading') {
                document.addEventListener('DOMContentLoaded', resolve);
            } else {
                resolve();
            }
        });
        console.log('✅ DOM carregado');
        
        // Initialize with one message FIRST (independente do carregamento)
        if (messagesContainer && typeof addMessage === 'function') {
            console.log('📝 Adicionando primeira mensagem...');
            addMessage();
            console.log('✅ Primeira mensagem adicionada');
            console.log('👁️ Atualizando preview...');
            updatePreview();
            console.log('✅ Preview atualizado');
        }
        
        // Load connections in background
        console.log('📡 Chamando loadConnections()...');
        loadConnections().then(() => {
            console.log('✅ loadConnections() finalizada');
            // Atualiza variáveis quando conexoes carregam
            updateVariablesForAllMessages();
        }).catch(error => {
            // Ignorar erro de status bloqueado
            if (error.message === 'STATUS_BLOQUEADO') {
                return;
            }
            console.error('❌ Erro ao carregar conexoes:', error);
        });
        
        // Load segmentação (etiquetas + CRM) in background
        console.log('📋 Chamando loadSegments()...');
        loadSegments().then(() => {
            console.log('✅ loadSegments() finalizada');
            // Atualiza variáveis quando segmentações carregam
            updateVariablesForAllMessages();
        }).catch(error => {
            // Ignorar erro de status bloqueado
            if (error.message === 'STATUS_BLOQUEADO') {
                return;
            }
            console.error('❌ Erro ao carregar segmentação:', error);
        });
        
        console.log('✅ Inicialização completa');
        
        // Inicializa validações
        updateValidationWarnings();
        updateAudienceSummary();
        
        // Posiciona o phone preview
        updatePhonePreviewPosition();
    } catch (error) {
        console.error('❌ Erro na inicialização:', error);
        console.error('❌ Stack trace:', error.stack);
    }
}

// 🔗 Função para carregar conexoes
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
    const refreshBtn = document.querySelector('.refresh-connections-btn');
    if (refreshBtn) {
        refreshBtn.disabled = true;
        console.log('🔄 Botao refresh desabilitado');
    } else {
        console.log('⚠️ Botao refresh nao encontrado ainda');
    }
    
    updateConnectionStatus('Carregando conexoes...');
    
    try {
        // Verifica se tem contaId válido
        let contaId;
        try {
            contaId = await obterUserIdComStatus();
        } catch (error) {
            // Se for erro de status bloqueado, apenas retornar (ja foi redirecionado)
            if (error.message === 'STATUS_BLOQUEADO') {
                return;
            }
            throw error; // Re-lançar outros erros
        }

        console.log('🔍 Verificando contaId:', {
            contaId: contaId
        });

        if (!contaId) {
            throw new Error('UserId nao encontrado');
        }

        console.log('📊 Buscando conexoes no Supabase para contaId:', contaId);

        // Reset das conexoes selecionadas
        selectedConnections = [];
        connections = [];

        // Busca conexoes na tabela SAAS_Conexões via Supabase
        const { data: dataConexoes, error: errorConexoes } = await window.supabase
            .from('SAAS_Conexões')
            .select('id, instanceName, NomeConexao, Telefone, FotoPerfil, Apikey, apiOficial, metaMessagingLimit, metaQualityRating')
            .eq('contaId', contaId)
            .eq('apiOficial', true);

        if (errorConexoes) {
            console.error('❌ Erro Supabase ao listar conexoes:', errorConexoes);
            throw new Error(errorConexoes.message || 'Erro ao carregar conexoes');
        }

        if (dataConexoes && Array.isArray(dataConexoes) && dataConexoes.length > 0) {
            connections = dataConexoes
                .filter(conn => conn && conn.apiOficial === true)
                .map(conn => ({
                    id: conn.id,
                    ID: conn.id,
                    instanceName: conn.instanceName,
                    instance_name: conn.instanceName,
                    NomeConexao: conn.NomeConexao,
                    nomeConexao: conn.NomeConexao,
                    Telefone: conn.Telefone,
                    telefone: conn.Telefone,
                    FotoPerfil: conn.FotoPerfil,
                    Apikey: conn.Apikey,
                    apikey: conn.Apikey,
                    apiOficial: true,
                    metaMessagingLimit: conn.metaMessagingLimit,
                    metaQualityRating: conn.metaQualityRating || null,
                    isConnected: true,
                    connectionStatus: 'connected'
                }));
            console.log('✅ Conexoes carregadas do Supabase:', connections.length);
        } else {
            console.log('⚠️ Nenhuma conexao encontrada no Supabase para este usuário');
        }

        console.log(`✅ Conexoes válidas: ${connections.length}`);

        if (connections.length > 0) {
            console.log('✅ Primeira conexao válida processada:', connections[0]);
            renderConnections();
            updateConnectionStatus(`${connections.length} conexão(ões) API Oficial`);
            updateValidationWarnings();
            atualizarAvisoQualidadeConexao();
        } else {
            console.log('⚠️ Nenhuma conexao API Oficial encontrada');
            renderNoConnections();
            updateConnectionStatus('Nenhuma conexão API Oficial encontrada');
        }

    } catch (error) {
        // Ignorar erro de status bloqueado (ja foi redirecionado)
        if (error.message === 'STATUS_BLOQUEADO') {
            return;
        }
        
        console.error('❌ ERRO COMPLETO:', error);
        console.error('❌ Stack trace:', error.stack);
        
        // Verifica se é o erro específico de "No item to return got found"
        if (error.message && error.message.includes('No item to return was found')) {
            console.log('📭 Resposta vazia - usuário nao possui conexoes');
            connections = [];
            renderNoConnections();
            updateConnectionStatus('Nenhuma conexao encontrada');
        } else {
            showError(`Erro ao carregar conexoes: ${error.message}`);
            renderConnectionError();
            updateConnectionStatus('Erro ao carregar conexoes');
        }
    } finally {
        // Reabilita botao de refresh
        const refreshBtn = document.querySelector('.refresh-connections-btn');
        if (refreshBtn) {
            refreshBtn.disabled = false;
            console.log('🔄 Botao refresh reabilitado');
        }
        console.log('📡 === FIM loadConnections() ===');
    }
}

// 🔍 Verifica status de conexao de todas as instâncias com validação robusta
async function checkConnectionsStatus() {
    console.log('🔍 === INÍCIO verificação de status ===');
    
    const baseUrl = '__HUB_EVOLUTION_URL__';
    
    const promises = connections.map(async (connection, index) => {
        // Usar apikey individual de cada conexao
        const apiKey = connection.apikey;
        try {
            // 🔴 VALIDAÇÃO ROBUSTA - Verifica se tem instanceName válido
            const instanceName = connection.instanceName || connection.instance_name;
            const connectionName = connection.NomeConexao || connection.nomeConexao || connection.name || `Conexao ${index + 1}`;
            
            if (!instanceName || typeof instanceName !== 'string' || instanceName.trim() === '') {
                console.log(`⚠️ Conexao ${connectionName} sem instanceName válido:`, instanceName);
                connection.connectionStatus = null;
                connection.isConnected = false;
                return;
            }
            
            console.log(`🔍 Verificando status da conexao ${index + 1}/${connections.length}: ${connectionName} (${instanceName})`);
            
            const response = await fetch(`${baseUrl}/instance/connectionState/${instanceName}`, {
                method: 'GET',
                headers: {
                    'apikey': apiKey
                }
            });
            
            console.log(`📡 Status resposta para ${connectionName}:`, response.status);
            
            if (response.ok) {
                const statusData = await response.json();
                console.log(`✅ Status data para ${connectionName}:`, statusData);
                
                // Atualiza o status da conexao baseado na resposta
                connection.connectionStatus = statusData;
                
                // 🔴 VALIDAÇÃO ROBUSTA - Verifica múltiplos caminhos para o estado
                let actualState = null;
                
                if (statusData && typeof statusData === 'object') {
                    // Tenta diferentes caminhos para encontrar o estado
                    actualState = statusData.instance?.state || 
                                 statusData.state || 
                                 statusData.status || 
                                 statusData.connectionState;
                }
                
                connection.isConnected = actualState === 'open' || actualState === 'connected';
                
                console.log(`📊 Status interpretado para ${connectionName}:`, {
                    fullResponse: statusData,
                    instanceState: statusData?.instance?.state,
                    directState: statusData?.state,
                    actualState: actualState,
                    isConnected: connection.isConnected
                });
                
            } else {
                console.log(`❌ Erro ao verificar ${connectionName}: ${response.status}`);
                connection.connectionStatus = null;
                connection.isConnected = false;
            }
            
        } catch (error) {
            const connectionName = connection?.NomeConexao || connection?.nomeConexao || connection?.name || 'Conexao desconhecida';
            console.error(`❌ Erro na verificação de ${connectionName}:`, error);
            connection.connectionStatus = null;
            connection.isConnected = false;
        }
    });
    
    // Aguarda todas as verificações
    await Promise.all(promises);
    console.log('✅ Verificação de status concluída para todas as conexoes');
    console.log('🔍 === FIM verificação de status ===');
    
    // Atualiza validações após verificar status das conexoes
    updateValidationWarnings();
}

// 🎨 Renderiza as conexoes com validação robusta
function renderConnections() {
    const container = document.getElementById('connectionsContainer');
    
    if (connections.length === 0) {
        renderNoConnections();
        return;
    }

    let html = '<div class="connections-grid">';
    
    connections.forEach(connection => {
        // 🔴 VALIDAÇÃO ROBUSTA - Múltiplos fallbacks para propriedades
        
        // Nome da conexao com fallbacks
        const connectionName = connection.NomeConexao || connection.nomeConexao || connection.name || 'Conexao sem nome';
        
        // Avatar com validação segura e tratamento de erro
        let avatar;
        if (connection.FotoPerfil && typeof connection.FotoPerfil === 'string') {
            // Adiciona tratamento de erro para evitar erros 403/404
            const initial = connectionName && typeof connectionName === 'string' && connectionName.length > 0 
                ? connectionName.charAt(0).toUpperCase() 
                : '?';
            avatar = `<img src="${connection.FotoPerfil}" alt="${connectionName}" onerror="this.style.display='none'; const parent=this.parentElement; if(parent && !parent.querySelector('.avatar-initial')){const fallback=document.createElement('div'); fallback.className='avatar-initial'; fallback.textContent='${initial}'; fallback.style.cssText='width:100%;height:100%;display:flex;align-items:center;justify-content:center;font-weight:bold;font-size:1rem;color:white;'; parent.appendChild(fallback);}" style="width:100%;height:100%;object-fit:cover;border-radius:50%;">`;
        } else if (connectionName && typeof connectionName === 'string' && connectionName.length > 0) {
            avatar = connectionName.charAt(0).toUpperCase();
        } else {
            avatar = '?'; // Fallback final
        }
        
        // Telefone com fallback seguro
        const phoneDisplay = connection.Telefone || connection.telefone || connection.phone || 'Indisponível';
        
        // Instance name com fallback
        const instanceName = connection.instanceName || connection.instance_name || 'unknown';
        
        // ID com validação
        const connectionId = connection.id !== undefined && connection.id !== null ? connection.id : 'unknown';
        
        // Status com validação robusta
        let statusIcon, statusClass;
        
        console.log(`🔍 Determinando status para ${connectionName}:`, {
            isConnected: connection.isConnected,
            hasApikey: !!connection.Apikey,
            connectionStatus: connection.connectionStatus
        });
        
        if (connection.isConnected === true) {
            statusIcon = '✓';
            statusClass = 'connected';
        } else if (connection.isConnected === false) {
            statusIcon = '✗';
            statusClass = 'disconnected';
        } else {
            // Fallback para o método antigo (Apikey)
            const hasApikey = connection.Apikey && typeof connection.Apikey === 'string' && connection.Apikey.length > 0;
            statusIcon = hasApikey ? '✓' : '✗';
            statusClass = hasApikey ? 'connected' : 'disconnected';
            console.log(`🔄 Usando fallback para ${connectionName}: ${statusClass}`);
        }

        // Só renderiza se tiver dados minimos válidos
        if (connectionId !== 'unknown' && connectionName !== 'Conexao sem nome') {
            const isSelected = selectedConnections.indexOf(connectionId) !== -1;
            html += `
                <div class="connection-card connection-card-api-oficial${isSelected ? ' selected' : ''}" onclick="toggleConnection(${connectionId})" data-connection-id="${connectionId}">
                    <div class="connection-header">
                        <div class="connection-avatar">
                            ${avatar}
                        </div>
                        <div class="connection-info">
                            <div class="connection-name">${connectionName}</div>
                            <div class="connection-phone">${phoneDisplay}</div>
                            <div class="connection-api-tag"><img src="${META_LOGO_URL}" alt=""> API Oficial</div>
                            ${isConexaoQualidadeRed(connection) ? '<div class="connection-quality-red-tag">Qualidade baixa</div>' : ''}
                        </div>
                        <div class="connection-status-pill connected">✓</div>
                    </div>
                </div>
            `;
        } else {
            console.log('⚠️ Conexao pulada por dados insuficientes:', {
                id: connectionId,
                name: connectionName,
                connection: connection
            });
        }
    });

    html += '</div>';
    html += `
        <div class="connections-selected" id="connectionsSelected">
            <div class="selected-count" id="selectedCount">0 conexão selecionada</div>
        </div>
    `;

    // Verifica se alguma conexao foi realmente renderizada
    const validConnectionsCount = html.split('connection-card').length - 1;
    
    if (validConnectionsCount === 0) {
        console.log('⚠️ Nenhuma conexao válida para renderizar');
        renderNoConnections();
        return;
    }

    container.innerHTML = html;
    console.log(`✅ ${validConnectionsCount} conexoes renderizadas com sucesso`);
}

// 🚫 Renderiza quando nao há conexoes
function renderNoConnections() {
    const container = document.getElementById('connectionsContainer');
    container.innerHTML = `
        <div class="no-connections">
            <h3>Nenhuma conexão API Oficial encontrada</h3>
            <p>Configure uma conexão WhatsApp Business (API Oficial) em Conexões para usar este disparo.</p>
            <br>
            <button type="button" class="add-message-btn" onclick="navigateToPage('__HUB_BACK_URL__/conexoes')">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"></path>
                    <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"></path>
                </svg>
                Ir para Conexões
            </button>
        </div>
    `;
}

// ⚠️ Renderiza erro de conexao
function renderConnectionError() {
    const container = document.getElementById('connectionsContainer');
    container.innerHTML = `
        <div class="no-connections">
            <h3>Erro ao carregar conexões API Oficial</h3>
            <p>Tente recarregar a página ou verifique suas conexões em Conexões.</p>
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

// 🔄 Alterna selecao de conexao
function toggleConnection(connectionId) {
    const card = document.querySelector(`[data-connection-id="${connectionId}"]`);
    
    if (selectedConnections[0] === connectionId) {
        selectedConnections = [];
        if (card) card.classList.remove('selected');
    } else {
        document.querySelectorAll('.connection-card.selected').forEach(function (el) {
            el.classList.remove('selected');
        });
        selectedConnections = [connectionId];
        if (card) card.classList.add('selected');
        selectedTemplateId = null;
        selectedTemplateData = null;
        if (isConexaoQualidadeRed(getSelectedConnection())) {
            showError(mensagemQualidadeRed());
        }
    }
    
    atualizarAvisoQualidadeConexao();
    updateSelectedCount();
    updateStats();
    updateValidationWarnings();
    if (typeof updateApiOficialSummary === 'function') updateApiOficialSummary();
}

// 📋 Função para carregar segmentações (etiquetas + CRM)
async function loadSegments() {
    console.log('📋 === INÍCIO loadSegments() ===');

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
        let contaId;
        try {
            contaId = await obterUserIdComStatus();
        } catch (error) {
            if (error.message === 'STATUS_BLOQUEADO') return;
            throw error;
        }

        if (!contaId) throw new Error('contaId nao encontrado');

        selectedEtiquetas = [];
        selectedCrmStages = [];
        crmStagesByBoard = {};

        const [etiquetasResult, crmsResult] = await Promise.all([
            window.supabase
                .from('SAAS_Etiquetas')
                .select('id, nome, cor')
                .eq('contaId', contaId)
                .order('id', { ascending: false }),
            window.supabase
                .from('SAAS_Quadros')
                .select('id, nome')
                .eq('contaId', contaId)
                .order('nome', { ascending: true })
        ]);

        if (etiquetasResult.error) throw etiquetasResult.error;
        if (crmsResult.error) throw crmsResult.error;

        etiquetas = Array.isArray(etiquetasResult.data) ? etiquetasResult.data : [];
        crms = Array.isArray(crmsResult.data) ? crmsResult.data : [];
        await loadCustomFields(contaId);

        renderEtiquetas();
        renderCrmOptions();
        renderSelectedCrmStages();
        updateSelectedListsCount();
    } catch (error) {
        if (error.message === 'STATUS_BLOQUEADO') return;
        console.error('❌ Erro ao carregar segmentação:', error);
        renderSegmentError();
        showError(`Erro ao carregar segmentação: ${error.message || String(error)}`);
    } finally {
        const refreshBtn = document.querySelector('.refresh-lists-btn-small');
        if (refreshBtn) refreshBtn.disabled = false;
        console.log('📋 === FIM loadSegments() ===');
    }
}

function renderEtiquetas() {
    const container = document.getElementById('listsContainer');
    if (!container) return;

    if (etiquetas.length === 0) {
        container.innerHTML = `
            <div class="no-lists">
                <h3>Nenhuma etiqueta encontrada.</h3>
                <p>Voce ainda pode segmentar por CRM e etapa.</p>
            </div>
            <div class="lists-selected" id="listsSelected">
                <div class="selected-lists-count" id="selectedListsCount">0 segmentações selecionadas</div>
            </div>
        `;
        return;
    }

    let html = '<div class="lists-grid">';
    etiquetas.forEach(etiqueta => {
        html += `
            <div class="list-card" onclick="toggleEtiqueta(${etiqueta.id})" data-list-id="${etiqueta.id}">
                <div class="list-info">
                    <div class="list-icon">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <path d="M20.59 13.41L11 3.83a2 2 0 0 0-1.41-.58H4a2 2 0 0 0-2 2v5.59a2 2 0 0 0 .58 1.41L12.17 22a2 2 0 0 0 2.83 0l5.59-5.59a2 2 0 0 0 0-2.83z"></path>
                            <line x1="7" y1="7" x2="7.01" y2="7"></line>
                        </svg>
                    </div>
                    <div class="list-name">${etiqueta.nome || 'Etiqueta sem nome'}</div>
                </div>
            </div>
        `;
    });
    html += '</div>';
    html += `
        <div class="lists-selected" id="listsSelected">
            <div class="selected-lists-count" id="selectedListsCount">0 segmentações selecionadas</div>
        </div>
    `;
    container.innerHTML = html;
}

function renderCrmOptions() {
    const crmSelect = document.getElementById('crmSelect');
    const stageSelect = document.getElementById('crmStageSelect');
    const addBtn = document.getElementById('addCrmStageBtn');
    if (!crmSelect || !stageSelect) return;

    crmSelect.innerHTML = '<option value="">Selecione um CRM</option>';
    crms.forEach(crm => {
        crmSelect.innerHTML += `<option value="${crm.id}">${crm.nome || `CRM ${crm.id}`}</option>`;
    });

    stageSelect.innerHTML = '<option value="">Selecione uma etapa</option>';
    if (addBtn) addBtn.disabled = true;
}

async function onCrmChange() {
    const crmSelect = document.getElementById('crmSelect');
    const stageSelect = document.getElementById('crmStageSelect');
    const addBtn = document.getElementById('addCrmStageBtn');
    if (!crmSelect || !stageSelect) return;

    const crmId = Number(crmSelect.value);
    stageSelect.innerHTML = '<option value="">Carregando etapas...</option>';

    if (!crmId) {
        stageSelect.innerHTML = '<option value="">Selecione uma etapa</option>';
        if (addBtn) addBtn.disabled = true;
        return;
    }

    if (!crmStagesByBoard[crmId]) {
        const { data, error } = await window.supabase
            .from('SAAS_Etapas_Quadros')
            .select('id, nome, ordem, quadroId')
            .eq('quadroId', crmId)
            .order('ordem', { ascending: true });
        if (error) {
            stageSelect.innerHTML = '<option value="">Erro ao carregar etapas</option>';
            if (addBtn) addBtn.disabled = true;
            showError('Nao foi possível carregar as etapas deste CRM');
            return;
        }
        crmStagesByBoard[crmId] = Array.isArray(data) ? data : [];
    }

    const stages = crmStagesByBoard[crmId];
    stageSelect.innerHTML = '<option value="">Selecione uma etapa</option>';
    stages.forEach(stage => {
        stageSelect.innerHTML += `<option value="${stage.id}">${stage.nome || `Etapa ${stage.id}`}</option>`;
    });
    if (addBtn) addBtn.disabled = false;
}

function addSelectedCrmStage() {
    const crmSelect = document.getElementById('crmSelect');
    const stageSelect = document.getElementById('crmStageSelect');
    if (!crmSelect || !stageSelect) return;

    const crmId = Number(crmSelect.value);
    const stageId = Number(stageSelect.value);
    if (!crmId || !stageId) {
        showError('Selecione um CRM e uma etapa para adicionar');
        return;
    }

    const crm = crms.find(c => c.id === crmId);
    const stages = crmStagesByBoard[crmId] || [];
    const stage = stages.find(s => s.id === stageId);
    if (!crm || !stage) return;

    const exists = selectedCrmStages.some(s => s.crmId === crmId && s.stageId === stageId);
    if (exists) {
        showError('Essa etapa ja foi adicionada');
        return;
    }

    selectedCrmStages.push({
        crmId,
        crmNome: crm.nome || `CRM ${crmId}`,
        stageId,
        stageNome: stage.nome || `Etapa ${stageId}`
    });

    renderSelectedCrmStages();
    updateSelectedListsCount();
    updateStats();
    updateValidationWarnings();
}

function toggleAddStageButton() {
    const stageSelect = document.getElementById('crmStageSelect');
    const addBtn = document.getElementById('addCrmStageBtn');
    if (!stageSelect || !addBtn) return;
    addBtn.disabled = !stageSelect.value;
}

function removeSelectedCrmStage(crmId, stageId) {
    selectedCrmStages = selectedCrmStages.filter(item => !(item.crmId === crmId && item.stageId === stageId));
    renderSelectedCrmStages();
    updateSelectedListsCount();
    updateStats();
    updateValidationWarnings();
}

function renderSelectedCrmStages() {
    const container = document.getElementById('crmSelectedStages');
    if (!container) return;

    if (selectedCrmStages.length === 0) {
        container.innerHTML = '';
        return;
    }

    container.innerHTML = selectedCrmStages.map(item => `
        <div class="crm-stage-chip">
            <span class="chip-icon">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <rect x="3" y="3" width="8" height="8"></rect>
                    <rect x="13" y="3" width="8" height="8"></rect>
                    <rect x="3" y="13" width="8" height="8"></rect>
                    <rect x="13" y="13" width="8" height="8"></rect>
                </svg>
            </span>
            <span>${item.crmNome} > ${item.stageNome}</span>
            <button type="button" onclick="removeSelectedCrmStage(${item.crmId}, ${item.stageId})">x</button>
        </div>
    `).join('');
}

function renderSegmentError() {
    const container = document.getElementById('listsContainer');
    if (!container) return;
    container.innerHTML = `
        <div class="no-lists">
            <h3>Nao foi possível carregar as segmentações.</h3>
            <p>Tente atualizar a pagina ou recarregar a seção.</p>
        </div>
        <div class="lists-selected" id="listsSelected">
            <div class="selected-lists-count" id="selectedListsCount">0 segmentações selecionadas</div>
        </div>
    `;
}

function normalizeCustomFieldKey(name) {
    return String(name || '').trim().toLowerCase().replace(/\s+/g, '_');
}

async function loadCustomFields(contaId) {
    try {
        customFields = [];
        customFieldsById = {};
        if (!window.supabase || !contaId) return;

        const { data, error } = await window.supabase
            .from('SAAS_Campos_Personalizados')
            .select('id, nome')
            .eq('contaId', contaId)
            .order('nome', { ascending: true });

        if (error) throw error;

        const byKey = new Map();
        (data || []).forEach(row => {
            const label = String(row?.nome || '').trim();
            if (row?.id != null) {
                customFieldsById[row.id] = { id: row.id, nome: label };
                customFieldsById[String(row.id)] = customFieldsById[row.id];
            }
            if (!label) return;
            const key = normalizeCustomFieldKey(label);
            if (!key) return;
            if (!byKey.has(key)) byKey.set(key, label);
        });

        customFields = Array.from(byKey.entries())
            .map(([key, label]) => ({ key, label }))
            .sort((a, b) => a.label.localeCompare(b.label, 'pt-BR'));

        if (selectedTemplateData) {
            renderTemplatePreview();
            updatePhonePreviewFromTemplate();
        }

        updateVariablesForAllMessages();
    } catch (error) {
        console.warn('⚠️ Nao foi possível carregar campos personalizados:', error);
        customFields = [];
    }
}

// 🔄 Alterna selecao de etiqueta
function toggleEtiqueta(etiquetaId) {
    const card = document.querySelector(`[data-list-id="${etiquetaId}"]`);
    const index = selectedEtiquetas.indexOf(etiquetaId);

    if (index === -1) {
        selectedEtiquetas.push(etiquetaId);
        if (card) card.classList.add('selected');
    } else {
        selectedEtiquetas.splice(index, 1);
        if (card) card.classList.remove('selected');
    }

    updateSelectedListsCount();
    updateStats();
    updateValidationWarnings();
}

// 📊 Atualiza contador de segmentações selecionadas
function updateSelectedListsCount() {
    const selectedDiv = document.getElementById('listsSelected');
    const countDiv = document.getElementById('selectedListsCount');
    const warningDiv = document.getElementById('multipleListsWarning');

    const totalSelections = selectedEtiquetas.length + selectedCrmStages.length;

    if (selectedDiv && countDiv) {
        if (totalSelections > 0) {
            selectedDiv.classList.add('show');
            countDiv.textContent = `${totalSelections} segmentação${totalSelections !== 1 ? 'ões' : ''} selecionada${totalSelections !== 1 ? 's' : ''}`;
        } else {
            selectedDiv.classList.remove('show');
        }
    }

    // Mostra aviso quando há múltiplas segmentações
    if (warningDiv) {
        if (totalSelections > 1) {
            warningDiv.classList.add('show');
        } else {
            warningDiv.classList.remove('show');
        }
    }
    
    // Atualiza variáveis quando listas são selecionadas/desselecionadas
    updateVariablesForAllMessages();
    updateAudienceSummary();
}

function formatNumberPtBr(value) {
    return Number(value || 0).toLocaleString('pt-BR');
}

/** PostgREST limita ~1000 linhas por request — paginar/contar no servidor */
const AUDIENCE_PAGE_SIZE = 1000;
const AUDIENCE_ID_CHUNK = 500;

async function countEligibleContactsAll(contaId) {
    const { count, error } = await window.supabase
        .from('SAAS_Contatos')
        .select('id', { count: 'exact', head: true })
        .eq('contaId', contaId)
        .eq('tipo', 'contato')
        .not('telefone', 'is', null);
    if (error) throw error;
    return Number(count || 0);
}

async function fetchContatoIdsPaginated(buildQuery) {
    const ids = new Set();
    let from = 0;
    while (true) {
        const { data, error } = await buildQuery()
            .range(from, from + AUDIENCE_PAGE_SIZE - 1);
        if (error) throw error;
        const rows = data || [];
        rows.forEach(row => {
            if (row.contatoId != null) ids.add(row.contatoId);
        });
        if (rows.length < AUDIENCE_PAGE_SIZE) break;
        from += AUDIENCE_PAGE_SIZE;
    }
    return ids;
}

async function countEligibleContactsByIds(contaId, contatoIds) {
    const idsArray = Array.from(contatoIds);
    if (!idsArray.length) return 0;
    let total = 0;
    for (let i = 0; i < idsArray.length; i += AUDIENCE_ID_CHUNK) {
        const chunk = idsArray.slice(i, i + AUDIENCE_ID_CHUNK);
        const { count, error } = await window.supabase
            .from('SAAS_Contatos')
            .select('id', { count: 'exact', head: true })
            .eq('contaId', contaId)
            .eq('tipo', 'contato')
            .not('telefone', 'is', null)
            .in('id', chunk);
        if (error) throw error;
        total += Number(count || 0);
    }
    return total;
}

function parseEligibleCountFromDisplay(text) {
    const raw = String(text || '').trim();
    if (!raw || raw === '...') return 0;
    const digits = raw.replace(/\./g, '').replace(/[^\d]/g, '');
    const n = parseInt(digits, 10);
    return Number.isFinite(n) ? n : 0;
}

/** Contatos do CSV importado, senao contagem do resumo do publico (etiquetas/CRM/todos). */
function getDispatchContactCountForStats() {
    const fromFile = Array.isArray(contacts) ? contacts.length : 0;
    if (fromFile > 0) return fromFile;
    return parseEligibleCountFromDisplay(document.getElementById('eligibleContactsCount')?.textContent);
}

async function updateAudienceSummary() {
    const reqId = ++audienceSummaryRequestId;
    const countEl = document.getElementById('eligibleContactsCount');
    const statusEl = document.getElementById('eligibleContactsStatus');
    const crmEl = document.getElementById('filterCrmStages');
    const etiquetasEl = document.getElementById('filterEtiquetas');
    if (!countEl || !statusEl || !crmEl || !etiquetasEl) return;

    const etiquetasNomes = selectedEtiquetas
        .map(id => etiquetas.find(e => e.id === id)?.nome)
        .filter(Boolean);

    crmEl.textContent = selectedCrmStages.length > 0
        ? `${selectedCrmStages.length} etapa(s): ${selectedCrmStages.map(s => `${s.crmNome} > ${s.stageNome}`).join(', ')}`
        : 'Nenhuma etapa selecionada';
    etiquetasEl.textContent = etiquetasNomes.length > 0 ? etiquetasNomes.join(', ') : 'Nenhuma etiqueta selecionada';

    countEl.textContent = '...';
    statusEl.textContent = 'Calculando publico...';

    try {
        let contaId;
        try {
            contaId = await obterUserIdComStatus();
        } catch (error) {
            if (error.message === 'STATUS_BLOQUEADO') return;
            throw error;
        }
        if (!contaId) throw new Error('contaId nao encontrado');

        const contatoIds = new Set();

        if (selectedEtiquetas.length === 0 && selectedCrmStages.length === 0) {
            const totalAll = await countEligibleContactsAll(contaId);
            if (reqId !== audienceSummaryRequestId) return;
            countEl.textContent = formatNumberPtBr(totalAll);
            statusEl.textContent = totalAll > 0 ? 'Todos os contatos selecionados' : 'Nenhum contato encontrado';
            return;
        }

        if (selectedEtiquetas.length > 0) {
            const etiquetaIds = await fetchContatoIdsPaginated(() =>
                window.supabase
                    .from('SAAS_Contatos_Etiquetas')
                    .select('contatoId')
                    .eq('contaId', contaId)
                    .in('etiquetaId', selectedEtiquetas)
            );
            etiquetaIds.forEach(id => contatoIds.add(id));
        }

        if (selectedCrmStages.length > 0) {
            const stageIds = selectedCrmStages.map(s => s.stageId);
            const crmIds = await fetchContatoIdsPaginated(() =>
                window.supabase
                    .from('SAAS_Cards_Quadros')
                    .select('contatoId')
                    .in('etapaQuadroId', stageIds)
            );
            crmIds.forEach(id => contatoIds.add(id));
        }

        const eligible = await countEligibleContactsByIds(contaId, contatoIds);

        if (reqId !== audienceSummaryRequestId) return;
        countEl.textContent = formatNumberPtBr(eligible);
        statusEl.textContent = eligible > 0 ? 'Publico ideal para envio' : 'Nenhum contato encontrado com os filtros';
    } catch (error) {
        console.error('Erro ao calcular resumo do publico:', error);
        if (reqId !== audienceSummaryRequestId) return;
        countEl.textContent = '0';
        statusEl.textContent = 'Nao foi possivel calcular agora';
    } finally {
        if (reqId === audienceSummaryRequestId) {
            updateStats();
            if (typeof updateApiOficialSummary === 'function') updateApiOficialSummary();
        }
    }
}

// 🔤 Função para obter todas as variáveis únicas das listas selecionadas
function getAvailableVariables() {
    const variables = new Set();
    // Sempre inclui a variável "nome" como padrao
    variables.add('nome');
    // Variáveis padrao solicitadas
    variables.add('saudacao');
    variables.add('hora');
    variables.add('data');
    variables.add('diadasemana');
    variables.add('mes');
    // Converte para array e coloca "nome" sempre primeiro
    const variablesArray = Array.from(variables);
    const nomeIndex = variablesArray.indexOf('nome');
    if (nomeIndex > -1) {
        variablesArray.splice(nomeIndex, 1);
        variablesArray.unshift('nome');
    }
    // Ordena o resto das variáveis alfabeticamente
    const otherVariables = variablesArray.slice(1).sort();
    return ['nome', ...otherVariables];
}

// 🔤 Função para atualizar variáveis em todas as mensagens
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
    
    // Separa variáveis de tempo das outras
    const tempoVars = ['saudacao','hora','data','diadasemana','mes'];
    const timeVariables = variables.filter(v => tempoVars.includes(v));
    const otherVariables = variables.filter(v => !tempoVars.includes(v));
    
    let html = '';
    
    // SVG do relógio com cor herdada
    const clockSVG = `<svg width="16" height="16" viewBox="0 0 16 16" fill="none" style="vertical-align:middle;margin-right:4px;" xmlns="http://www.w3.org/2000/svg"><circle cx="8" cy="8" r="7" stroke="currentColor" stroke-width="2" fill="none"/><path d="M8 4.5V8L10.5 10" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>`;
    // Ícone + para nome e variáveis de lista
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
    
    // Outras variáveis (nao-tempo)
    otherVariables.forEach(variable => {
        const label = formatVarName(variable);
        html += `<button type="button" class="variable-btn" onclick="insertVariable(this, '${variable}')\">${plusSVG}${label}</button>`;
    });

    // Dropdown de campos personalizados (com busca)
    const fieldButtonsHtml = customFields.length > 0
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
                <div class="custom-fields-options">
                    ${fieldButtonsHtml}
                </div>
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
        if (dropdown && dropdown.style.display !== 'none' && dropdown.style.display !== '') {
            dropdown.style.display = 'none';
            toggleBtn.classList.remove('expanded');
        }
    }

    const customContainer = button.closest('.custom-fields-container');
    if (customContainer) {
        const dropdown = customContainer.querySelector('.custom-fields-dropdown-menu');
        if (dropdown) dropdown.classList.remove('show');
    }
    
    // Feedback visual temporário
    button.style.background = 'rgba(__HUB_COR_RGB__, 0.3)';
    setTimeout(() => {
        button.style.background = '';
    }, 200);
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
    const query = searchInput.value.trim().toLowerCase();
    const options = dropdown.querySelectorAll('.custom-field-option');

    let visibleCount = 0;
    options.forEach(option => {
        const fieldName = (option.getAttribute('data-field-name') || '').toLowerCase();
        const fieldLabel = (option.getAttribute('data-field-label') || '').toLowerCase();
        const labelText = option.textContent.toLowerCase();
        const match = !query || fieldName.includes(query) || fieldLabel.includes(query) || labelText.includes(query);
        option.style.display = match ? 'flex' : 'none';
        if (match) visibleCount++;
    });

    let emptyState = dropdown.querySelector('.custom-fields-empty');
    if (visibleCount === 0) {
        if (!emptyState) {
            emptyState = document.createElement('div');
            emptyState.className = 'custom-fields-empty';
            emptyState.textContent = 'Nenhum campo encontrado';
            dropdown.querySelector('.custom-fields-options').appendChild(emptyState);
        }
    } else if (emptyState) {
        emptyState.remove();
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

// 📊 Atualiza contador de selecionadas
function updateSelectedCount() {
    const selectedDiv = document.getElementById('connectionsSelected');
    const countDiv = document.getElementById('selectedCount');
    
    if (selectedConnections.length > 0) {
        selectedDiv.classList.add('show');
        countDiv.textContent = selectedConnections.length === 1
            ? '1 conexão selecionada'
            : `${selectedConnections.length} conexões selecionadas`;
    } else {
        selectedDiv.classList.remove('show');
    }
    updateAudienceSummary();
}

// 🔄 Atualiza status das conexoes
function updateConnectionStatus(status) {
    // Status agora é mostrado apenas nos logs, nao na interface
    console.log('📊 Status das conexoes:', status);
}

// Event listeners - só adiciona se os elementos existirem
if (addMessageBtn) {
    addMessageBtn.addEventListener('click', addMessage);
}
if (csvFile) {
    csvFile.addEventListener('change', handleFileUpload);
}
if (removeFile) {
    removeFile.addEventListener('click', removeFileHandler);
}

console.log('🔍 Verificando formulário:', form);
console.log('🔍 Verificando botao:', dispatchBtn);

// Adiciona event listener diretamente
const dispatchBtnElement = document.getElementById('dispatchBtn');
if (dispatchBtnElement) {
    dispatchBtnElement.addEventListener('click', function() {
        handleSubmit();
    });
    console.log('✅ Event listener adicionado ao botao');
}

// Drag and drop functionality - só adiciona se o elemento existir
if (fileUpload) {
    fileUpload.addEventListener('dragover', (e) => {
        e.preventDefault();
        fileUpload.classList.add('dragover');
    });

    fileUpload.addEventListener('dragleave', () => {
        fileUpload.classList.remove('dragover');
    });

    fileUpload.addEventListener('drop', (e) => {
        e.preventDefault();
        fileUpload.classList.remove('dragover');
        const files = e.dataTransfer.files;
        if (files.length > 0 && files[0].type === 'text/csv' && csvFile) {
            csvFile.files = files;
            handleFileUpload();
        }
    });
}

// Functions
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
                    <span class="no-variables">A variável "nome" está sempre disponível</span>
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
            <textarea name="message" placeholder="Digite sua mensagem aqui... Ex: Olá <nome>, voce tem <idade> anos e trabalha como <cargo>." required oninput="updatePreview()"></textarea>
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
                <div class="file-size-limit">Máx: 16MB</div>
            </div>
            <div class="media-btn">
                <input type="file" accept="video/*" onchange="handleMediaUpload(this, 'video')">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <polygon points="23,7 16,12 23,17 23,7"></polygon>
                    <rect x="1" y="5" width="15" height="14" rx="2" ry="2"></rect>
                </svg>
                Vídeo
                <div class="file-size-limit">Máx: 16MB</div>
            </div>
            <div class="media-btn">
                <input type="file" accept="audio/*" onchange="handleMediaUpload(this, 'audio')">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M9 18V5l12-2v13"></path>
                    <circle cx="6" cy="18" r="3"></circle>
                    <circle cx="18" cy="16" r="3"></circle>
                </svg>
                Áudio
                <div class="file-size-limit">Máx: 16MB</div>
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
                <div class="file-size-limit">Máx: 16MB</div>
            </div>
        </div>
        <div class="media-preview-section"></div>
    `;
    messagesContainer.appendChild(messageDiv);
    
    updateVariablesForAllMessages();
    
    updateStats();
    updatePreview();
    updateValidationWarnings();
}

function removeMessage(button) {
    if (messagesContainer.children.length > 1) {
        button.closest('.message-item').remove();
        updateVariablesForAllMessages();
        updateStats();
        updatePreview();
        updateValidationWarnings();
    } else {
        showError('Deve haver pelo menos uma mensagem.');
    }
}



async function handleMediaUpload(input, type) {
    const file = input.files[0];
    if (!file) return;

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
    }


    // Verificar tamanho do arquivo (16MB = 16 * 1024 * 1024 bytes)
    const maxSize = 16 * 1024 * 1024; // 16MB em bytes
    if (file.size > maxSize) {
        showError(`Arquivo muito grande! O tamanho maximo permitido é 16MB. Arquivo atual: ${formatFileSize(file.size)}`);
        input.value = ''; // Limpa o input
        return;
    }

    const messageItem = input.closest('.message-item');
    const previewSection = messageItem.querySelector('.media-preview-section');
    const mediaBtn = input.closest('.media-btn');

    // Clear previous media
    previewSection.innerHTML = '';
    messageItem.querySelectorAll('.media-btn').forEach(btn => btn.classList.remove('active'));

    // Mark button as active
    mediaBtn.classList.add('active');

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
        
        // Toast de sucesso para upload
        showSuccess(`Arquivo "${file.name}" carregado com sucesso!`);

    } catch (error) {
        console.error('Erro no upload:', error);
        
        // Mostrar erro
        const errorInfo = document.createElement('div');
        errorInfo.className = 'media-selected';
        errorInfo.style.background = 'rgba(244, 67, 54, 0.1)';
        errorInfo.style.border = '1px solid rgba(244, 67, 54, 0.3)';
        errorInfo.innerHTML = `
            <div class="media-info-display">
                <span class="media-icon-display" style="color: #f44336;">❌</span>
                <div>
                    <div class="media-name-display" style="color: #d32f2f;">Erro no upload</div>
                    <div class="media-size-display" style="color: #d32f2f;">${error.message}</div>
                </div>
            </div>
            <button type="button" class="remove-media-btn" onclick="removeMedia(this)">✕</button>
        `;

        previewSection.innerHTML = '';
        previewSection.appendChild(errorInfo);
        
        // Limpar input e remover estado ativo
        input.value = '';
        mediaBtn.classList.remove('active');
        
        showError(`Erro ao fazer upload do arquivo: ${error.message}`);
    }
}

function removeMedia(button) {
    const messageItem = button.closest('.message-item');
    const previewSection = messageItem.querySelector('.media-preview-section');
    previewSection.innerHTML = '';
    messageItem.querySelectorAll('.media-btn').forEach(btn => btn.classList.remove('active'));
    messageItem.querySelectorAll('input[type="file"]').forEach(input => {
        input.value = '';
        input.removeAttribute('data-upload-link'); // Limpar link de upload
    });
    updatePreview();
}

function formatFileSize(bytes) {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
}

function handleFileUpload() {
    const file = csvFile.files[0];
    if (!file) return;

    // Verificar tamanho do arquivo (16MB = 16 * 1024 * 1024 bytes)
    const maxSize = 16 * 1024 * 1024; // 16MB em bytes
    if (file.size > maxSize) {
        showError(`Arquivo muito grande! O tamanho maximo permitido é 16MB. Arquivo atual: ${formatFileSize(file.size)}`);
        csvFile.value = ''; // Limpa o input
        return;
    }

    const reader = new FileReader();
    reader.onload = function(e) {
        try {
            const csv = e.target.result;
            const lines = csv.split('\n').filter(line => line.trim());
            
            // Skip header row
            const phoneNumbers = lines.slice(1).map(line => {
                const phone = line.split(',')[0].trim();
                return phone.replace(/[^\d]/g, ''); // Remove non-digits
            }).filter(phone => phone.length >= 10); // Basic validation

            contacts = phoneNumbers;
            
            fileName.textContent = file.name;
            contactCount.textContent = `${contacts.length} contatos`;
            fileInfo.classList.add('show');
            
            updateStats();
            showSuccess(`Arquivo carregado com sucesso! ${contacts.length} contatos encontrados.`);
        } catch (error) {
            showError('Erro ao processar arquivo CSV. Verifique o formato.');
        }
    };
    reader.readAsText(file);
}

function removeFileHandler() {
    csvFile.value = '';
    contacts = [];
    fileInfo.classList.remove('show');
    updateStats();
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

function updatePreview() {
    try {
        const messageItems = messagesContainer.querySelectorAll('.message-item');
        const chatArea = document.getElementById('chatArea');
        
        if (!chatArea) {
            console.error('❌ Chat area nao encontrada');
            return;
        }
        
        // Clear previous messages
        chatArea.innerHTML = '';

        if (messageItems.length === 0) {
            chatArea.innerHTML = '<div class="no-messages">Digite uma mensagem para ver o preview</div>';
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
                            
                            // Verificar se tem link de upload armazenado
                            const uploadLink = input.getAttribute('data-upload-link');
                            if (uploadLink) {
                                selectedMedia = { file, type: mediaType, uploadLink };
                            } else {
                                selectedMedia = { file, type: mediaType };
                            }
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
                        // Destaca as variáveis (inclui campos personalizados, igual a <nome>)
                        sortedVars.forEach(variable => {
                            const regex = new RegExp(`(<${escapeRegExp(variable)}>)`, 'g');
                            if (tempoVarsValues[variable]) {
                                previewText = previewText.replace(regex, `<span style=\"background: rgba(__HUB_COR_RGB__, 0.15); color: #__HUB_COR__; font-weight: 600; padding: 2px 6px; border-radius: 4px; border: 1px solid rgba(__HUB_COR_RGB__, 0.3); font-size: 0.85em;\">${tempoVarsValues[variable]}</span>`);
                            } else {
                                const label = formatPreviewVariableLabel(variable);
                                previewText = previewText.replace(regex, `<span style=\"background: rgba(__HUB_COR_RGB__, 0.15); color: #__HUB_COR__; font-weight: 600; padding: 2px 6px; border-radius: 4px; border: 1px solid rgba(__HUB_COR_RGB__, 0.3); font-size: 0.85em;\">&lt;${label}&gt;</span>`);
                            }
                        });
                        content += `<div class=\"message-text\">${previewText}</div>`;
                    }
                    
                    content += `<div class=\"message-time\">${hora}</div>`;
                    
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
    } catch (error) {
        console.error('❌ Erro em updatePreview:', error);
    }
}

function createMediaPreview(media) {
    try {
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
    } catch (error) {
        console.error('❌ Erro em createMediaPreview:', error);
        return '';
    }
}

function hmToSecDispatch(hm) {
    const parts = String(hm || '0:0').split(':');
    const h = parseInt(parts[0], 10) || 0;
    const m = parseInt(parts[1], 10) || 0;
    return h * 3600 + m * 60;
}

function isValidHmDispatch(hm) {
    const m = /^(\d{2}):(\d{2})$/.exec(String(hm || ''));
    if (!m) return false;
    const h = Number(m[1]);
    const mi = Number(m[2]);
    return Number.isFinite(h) && Number.isFinite(mi) && h >= 0 && h <= 23 && mi >= 0 && mi <= 59;
}

function normalizeHmDispatch(hm, fallback = '08:00') {
    const digits = String(hm || '').replace(/\D/g, '').slice(0, 4);
    if (digits.length < 3) return fallback;
    const hRaw = parseInt(digits.slice(0, 2), 10);
    const mRaw = parseInt(digits.slice(2, 4), 10);
    if (!Number.isFinite(hRaw) || !Number.isFinite(mRaw)) return fallback;
    const h = Math.min(23, Math.max(0, hRaw));
    const m = Math.min(59, Math.max(0, mRaw));
    return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
}

function setupTimeTextInput(el, fallback) {
    if (!el) return;
    const current = String(el.value || '').trim();
    el.value = isValidHmDispatch(current) ? current : fallback;

    el.addEventListener('input', () => {
        const digits = el.value.replace(/\D/g, '').slice(0, 4);
        if (digits.length <= 2) {
            el.value = digits;
        } else {
            el.value = `${digits.slice(0, 2)}:${digits.slice(2)}`;
        }
    });

    el.addEventListener('blur', () => {
        el.value = normalizeHmDispatch(el.value, fallback);
    });
}

function isoDowFromCalendarDispatch(y, mo, d) {
    const js = new Date(Date.UTC(y, mo - 1, d, 12, 0, 0)).getUTCDay();
    return js === 0 ? 7 : js;
}

function pad2Dispatch(n) {
    return String(n).padStart(2, '0');
}

function utcMsAtSaoPauloWallDispatch(y, mo, d, H, Mi, S) {
    const target = `${y}-${pad2Dispatch(mo)}-${pad2Dispatch(d)} ${pad2Dispatch(H)}:${pad2Dispatch(Mi)}:${pad2Dispatch(S)}`;
    let lo = Date.UTC(y, mo - 1, d) - 14 * 3600 * 1000;
    let hi = Date.UTC(y, mo - 1, d) + 14 * 3600 * 1000;
    for (let i = 0; i < 56; i++) {
        const mid = Math.floor((lo + hi) / 2);
        const s = new Date(mid).toLocaleString('sv-SE', { timeZone: 'America/Sao_Paulo' });
        if (s < target) lo = mid + 1;
        else hi = mid;
    }
    return hi;
}

function spWallFromUtcMsDispatch(t) {
    const s = new Date(t).toLocaleString('sv-SE', { timeZone: 'America/Sao_Paulo' });
    const [datePart, timePart] = s.split(' ');
    const [y, mo, d] = datePart.split('-').map(Number);
    const tp = (timePart || '0:0:0').split(':');
    const H = parseInt(tp[0], 10) || 0;
    const Mi = parseInt(tp[1], 10) || 0;
    const S = parseInt(tp[2], 10) || 0;
    return { y, mo, d, H, Mi, S, isoDow: isoDowFromCalendarDispatch(y, mo, d) };
}

function nextValidTimeDispatch(fromDate, startHM, endHM, isoDaySet) {
    const [sh, sm] = String(startHM || '08:00').split(':').map(n => parseInt(n, 10) || 0);
    const endSec = hmToSecDispatch(endHM);
    const startSec = sh * 3600 + sm * 60;
    let t = fromDate.getTime();
    for (let guard = 0; guard < 500; guard++) {
        let w = spWallFromUtcMsDispatch(t);
        let sec = w.H * 3600 + w.Mi * 60 + w.S;
        if (sec < startSec) {
            t = utcMsAtSaoPauloWallDispatch(w.y, w.mo, w.d, sh, sm, 0);
        } else if (sec > endSec) {
            const noon = utcMsAtSaoPauloWallDispatch(w.y, w.mo, w.d, 12, 0, 0);
            const nx = spWallFromUtcMsDispatch(noon + 25 * 3600 * 1000);
            t = utcMsAtSaoPauloWallDispatch(nx.y, nx.mo, nx.d, sh, sm, 0);
        }
        w = spWallFromUtcMsDispatch(t);
        sec = w.H * 3600 + w.Mi * 60 + w.S;
        if (isoDaySet.has(w.isoDow) && sec >= startSec && sec <= endSec) {
            return new Date(t);
        }
        const noon = utcMsAtSaoPauloWallDispatch(w.y, w.mo, w.d, 12, 0, 0);
        const nx = spWallFromUtcMsDispatch(noon + 25 * 3600 * 1000);
        t = utcMsAtSaoPauloWallDispatch(nx.y, nx.mo, nx.d, sh, sm, 0);
    }
    return new Date(fromDate.getTime());
}

let _etaAproximada = false;
/**
 * Um envio por contato (create_disparo): intervalo médio, pausas, janela e dias — igual ao SQL.
 */
function estimateIndividualDispatchFinishDate() {
    _etaAproximada = false;
    const contactCount = getDispatchContactCountForStats();
    if (contactCount <= 0) return null;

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
    const pauseAfter = parseInt(document.getElementById('pauseAfterMessages')?.value || '0', 10);
    const pauseMinutes = parseInt(document.getElementById('pauseMinutes')?.value || '0', 10);
    const startTime = document.getElementById('startTime')?.value || '08:00';
    const endTime = document.getElementById('endTime')?.value || '18:00';
    const scheduleToggle = document.getElementById('scheduleToggle');
    const scheduleDateTime = document.getElementById('scheduleDateTime')?.value;

    const imin = Math.max(5, intervalMin);
    const imax = Math.max(imin, intervalMax);
    const avgGapSec = (imin + imax) / 2;

    // Durante digitação, o input pode ficar parcialmente inválido (ex.: "1").
    if (!isValidHmDispatch(startTime) || !isValidHmDispatch(endTime)) return null;

    const startSec = hmToSecDispatch(startTime);
    const endSec = hmToSecDispatch(endTime);

    // Janela inválida (início maior que fim) pode causar custo alto sem resultado útil.
    if (startSec > endSec) return null;

    const isoDaySet = new Set(
        selectedDays && selectedDays.length
            ? selectedDays.map(d => (d === 0 ? 7 : d))
            : [1, 2, 3, 4, 5, 6, 7]
    );

    const base =
        scheduleToggle?.checked && scheduleDateTime
            ? new Date(scheduleDateTime)
            : new Date(Date.now() + 120000);

    const windowSec = endSec - startSec;
    if (windowSec <= 0) return null;

    const alignToNextAllowed = (dt) => {
        const d = new Date(dt.getTime());
        d.setSeconds(0, 0);
        for (let guard = 0; guard < 21; guard++) {
            const dow = d.getDay() === 0 ? 7 : d.getDay();
            const curSec = d.getHours() * 3600 + d.getMinutes() * 60 + d.getSeconds();
            if (isoDaySet.has(dow)) {
                if (curSec < startSec) {
                    d.setHours(Math.floor(startSec / 3600), Math.floor((startSec % 3600) / 60), 0, 0);
                    return d;
                }
                if (curSec <= endSec) return d;
            }
            d.setDate(d.getDate() + 1);
            d.setHours(Math.floor(startSec / 3600), Math.floor((startSec % 3600) / 60), 0, 0);
        }
        _etaAproximada = true;
        return d;
    };

    const addWithinWindow = (startDt, secondsToAdd) => {
        const d = alignToNextAllowed(startDt);
        let remaining = Math.max(0, Math.ceil(secondsToAdd));

        for (let guard = 0; guard < 5000; guard++) {
            if (remaining <= 0) return d;

            const dow = d.getDay() === 0 ? 7 : d.getDay();
            if (!isoDaySet.has(dow)) {
                d.setDate(d.getDate() + 1);
                d.setHours(Math.floor(startSec / 3600), Math.floor((startSec % 3600) / 60), 0, 0);
                continue;
            }

            const curSec = d.getHours() * 3600 + d.getMinutes() * 60 + d.getSeconds();
            if (curSec < startSec) {
                d.setHours(Math.floor(startSec / 3600), Math.floor((startSec % 3600) / 60), 0, 0);
                continue;
            }
            if (curSec >= endSec) {
                d.setDate(d.getDate() + 1);
                d.setHours(Math.floor(startSec / 3600), Math.floor((startSec % 3600) / 60), 0, 0);
                continue;
            }

            const available = endSec - curSec;
            if (remaining <= available) {
                d.setTime(d.getTime() + remaining * 1000);
                return d;
            }

            remaining -= available;
            d.setDate(d.getDate() + 1);
            d.setHours(Math.floor(startSec / 3600), Math.floor((startSec % 3600) / 60), 0, 0);
        }

        _etaAproximada = true;
        d.setTime(d.getTime() + remaining * 1000);
        return d;
    };

    const N = contactCount;
    const gapsCount = Math.max(0, N - 1);
    const pauseCount = pauseAfter > 0 ? Math.floor(gapsCount / pauseAfter) : 0;
    const totalGapSec = gapsCount * avgGapSec;
    const totalPauseSec = Math.max(0, pauseCount * Math.max(0, pauseMinutes) * 60);
    const totalSec = totalGapSec + totalPauseSec;

    const firstSlot = alignToNextAllowed(base);
    return addWithinWindow(firstSlot, totalSec);
}

/** Tempo total (s) para M envios, igual a estimateIndividualDispatchFinishDate (gaps + pausas). */
function individualDispatchTotalSecForMessages(M, avgGapSec, pauseAfter, pauseMinutes) {
    const gapsCount = Math.max(0, M - 1);
    const pauseCount = pauseAfter > 0 ? Math.floor(gapsCount / pauseAfter) : 0;
    const totalGapSec = gapsCount * avgGapSec;
    const totalPauseSec = Math.max(0, pauseCount * Math.max(0, pauseMinutes) * 60);
    return totalGapSec + totalPauseSec;
}

/** Máximo de mensagens cabíveis em uma janela diária (segundos) com mesma lógica de pausa. */
function maxMessagesInScheduleWindow(windowSec, avgGapSec, pauseAfter, pauseMinutes) {
    if (!Number.isFinite(windowSec) || windowSec <= 0) return 0;
    const gap = typeof avgGapSec === 'number' && avgGapSec > 0 ? avgGapSec : 1;
    let lo = 0;
    let hi = Math.min(250000, Math.ceil(windowSec / Math.min(gap, 60)) + 50000);
    let best = 0;
    while (lo <= hi) {
        const mid = Math.floor((lo + hi) / 2);
        const t = individualDispatchTotalSecForMessages(mid, gap, pauseAfter, pauseMinutes);
        if (t <= windowSec) {
            best = mid;
            lo = mid + 1;
        } else {
            hi = mid - 1;
        }
    }
    return best;
}

/**
 * Capacidade estimada por dia habilitado: um total para a campanha (janela + intervalo + pausas);
 * por conexão = total ÷ quantidade de conexões (carga dividida).
 */
function getDispatchDailyCapacityEstimate() {
    const startTime = document.getElementById('startTime')?.value || '08:00';
    const endTime = document.getElementById('endTime')?.value || '18:00';
    if (!isValidHmDispatch(startTime) || !isValidHmDispatch(endTime)) return null;

    const startSec = hmToSecDispatch(startTime);
    const endSec = hmToSecDispatch(endTime);
    if (startSec > endSec) return null;

    const windowSec = endSec - startSec;
    if (windowSec <= 0) return null;

    const intervalMin = parseInt(document.getElementById('intervalMin')?.value || '30', 10);
    const intervalMax = parseInt(document.getElementById('intervalMax')?.value || '60', 10);
    const imin = Math.max(5, intervalMin);
    const imax = Math.max(imin, intervalMax);
    const avgGapSec = (imin + imax) / 2;

    const pauseAfter = parseInt(document.getElementById('pauseAfterMessages')?.value || '0', 10);
    const pauseMinutes = parseInt(document.getElementById('pauseMinutes')?.value || '0', 10);

    const usedAllDaysFallback = !selectedDays || selectedDays.length === 0;
    const enabledDaysPerWeek = usedAllDaysFallback ? 7 : selectedDays.length;

    const total = maxMessagesInScheduleWindow(windowSec, avgGapSec, pauseAfter, pauseMinutes);
    const numConn = Array.isArray(selectedConnections) ? selectedConnections.length : 0;
    const perConnection =
        numConn > 0 ? Math.max(0, Math.round(total / numConn)) : null;

    return {
        perConnection,
        total,
        numConn,
        enabledDaysPerWeek,
        usedAllDaysFallback,
        windowSec
    };
}

function updateDispatchCapacityStats() {
    const panel = document.getElementById('dispatchCapacityPanel');
    const perEl = document.getElementById('statDispatchesPerConn');
    const totEl = document.getElementById('statDispatchesTotal');
    if (!panel || !perEl || !totEl) return;

    const est = getDispatchDailyCapacityEstimate();
    if (!est) {
        panel.hidden = true;
        totEl.textContent = '—/dia';
        perEl.textContent = '—/dia por conexão';
        return;
    }

    panel.hidden = false;
    const n = est.numConn;
    totEl.textContent = `${formatNumberPtBr(est.total)}/dia`;
    perEl.textContent =
        n > 0 && est.perConnection != null
            ? `${formatNumberPtBr(est.perConnection)}/dia por conexão`
            : '—/dia por conexão';
}

let _etaRefreshTimer = null;
let _etaRefreshToken = 0;

function scheduleEtaRefresh() {
    const statETAEl = document.getElementById('statETA');
    if (!statETAEl) return;

    const token = ++_etaRefreshToken;
    statETAEl.textContent = 'Calculando...';
    statETAEl.title = '';

    if (_etaRefreshTimer) clearTimeout(_etaRefreshTimer);
    _etaRefreshTimer = setTimeout(() => {
        // Roda fora do evento de input para evitar congelar a digitação.
        requestAnimationFrame(() => {
            if (token !== _etaRefreshToken) return;
            const finish = estimateIndividualDispatchFinishDate();
            if (token !== _etaRefreshToken) return;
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
                    (_etaAproximada
                        ? 'Estimativa aproximada (amostragem) com intervalo médio, pausas e janela de envio (America/Sao_Paulo).'
                        : 'Estimativa com intervalo médio, pausas e janela de envio (America/Sao_Paulo), como no agendamento do disparo.');
            } else {
                statETAEl.textContent = '—';
                statETAEl.title = '';
            }
        });
    }, 140);
}

function updateStats() {
    const messageCount = messagesContainer ? messagesContainer.children.length : 0;
    const contactCount = getDispatchContactCountForStats();

    const statContactsEl = document.getElementById('statContactsCount');
    if (statContactsEl) {
        statContactsEl.textContent = formatNumberPtBr(contactCount);
    }

    if (typeof updateApiOficialSummary === 'function') {
        updateApiOficialSummary();
    } else {
        scheduleEtaRefresh();
        updateDispatchCapacityStats();
    }

    if (stats) {
        if (contactCount > 0 || messageCount > 0) {
            stats.style.display = 'grid';
        } else {
            stats.style.display = 'none';
        }
    }
}

window.selectTemplate = selectTemplate;
window.loadTemplatesForSelectedConnection = loadTemplatesForSelectedConnection;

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

function showError(message) {
    // Nao exibir toast se o status estiver bloqueado (ja foi redirecionado)
    if (statusBloqueado) {
        return;
    }
    showToast(message, 'error');
}


// Função para validar o formulário antes do disparo
function validateForm() {
    try {
        const warnings = [];
        const campaignName = (document.getElementById('campaignName')?.value || '').trim();

        if (!campaignName) {
            warnings.push('Informe o nome da campanha');
        }

        if (selectedConnections.length !== 1) {
            warnings.push('Selecione uma conexão API Oficial');
        }

        const conn = getSelectedConnection();
        if (isConexaoQualidadeRed(conn)) {
            warnings.push(mensagemQualidadeRed());
        } else if (!conn || !conn.metaMessagingLimit) {
            warnings.push('Sincronize os dados da conexão API Oficial antes de criar o disparo');
        }

        if (!selectedTemplateId) {
            warnings.push('Selecione um template aprovado');
        }

        const contactCount = getDispatchContactCountForStats();
        if (contactCount <= 0) {
            warnings.push('Nenhum contato elegível para o disparo');
        }

        const tierNum = conn ? parseTierParaNumero(conn.metaMessagingLimit) : null;
        if (tierNum != null && contactCount > tierNum) {
            warnings.push('Só pode disparar no máximo ' + tierNum.toLocaleString('pt-BR') +
                ' contatos a cada 24h. Selecione menos contatos.');
        }

        const scheduleToggle = document.getElementById('scheduleToggle');
        const scheduleDateTime = document.getElementById('scheduleDateTime')?.value;
        if (scheduleToggle?.checked && !scheduleDateTime) {
            warnings.push('Informe a data e hora do agendamento');
        }

        const avancadoToggle = document.getElementById('avancadoToggle');
        const avancadoAtivo = avancadoToggle?.checked === true;
        const loteToggle = document.getElementById('loteToggle');
        if (!avancadoAtivo && loteToggle?.checked) {
            const loteMensagens = parseInt(document.getElementById('pauseAfterMessages')?.value, 10);
            const loteMinutos = parseInt(document.getElementById('pauseMinutes')?.value, 10);
            if (!Number.isInteger(loteMensagens) || loteMensagens < 1) {
                warnings.push('Informe a quantidade de mensagens por lote');
            }
            if (!Number.isInteger(loteMinutos) || loteMinutos < 1) {
                warnings.push('Informe o intervalo em minutos entre os lotes');
            }
        }
        if (avancadoAtivo) {
            const intervalMin = parseInt(document.getElementById('intervalMin')?.value, 10);
            const intervalMax = parseInt(document.getElementById('intervalMax')?.value, 10);
            const pauseAfter = parseInt(document.getElementById('avancadoPauseAfterMessages')?.value, 10);
            const pauseMinutesAdv = parseInt(document.getElementById('avancadoPauseMinutes')?.value, 10);
            const startTime = document.getElementById('startTime')?.value || '';
            const endTime = document.getElementById('endTime')?.value || '';
            if (!Number.isInteger(intervalMin) || intervalMin < 1) {
                warnings.push('Informe o intervalo mínimo entre mensagens');
            } else if (intervalMin < 5) {
                warnings.push('O intervalo mínimo entre mensagens é de 5 segundos');
            }
            if (!Number.isInteger(intervalMax) || intervalMax < 1) {
                warnings.push('Informe o intervalo máximo entre mensagens');
            }
            if (Number.isInteger(intervalMin) && Number.isInteger(intervalMax) && intervalMax < intervalMin) {
                warnings.push('O intervalo máximo deve ser maior ou igual ao mínimo');
            }
            if (!Number.isInteger(pauseAfter) || pauseAfter < 1) {
                warnings.push('Informe a quantidade de mensagens da pausa automática');
            }
            if (!Number.isInteger(pauseMinutesAdv) || pauseMinutesAdv < 1) {
                warnings.push('Informe os minutos da pausa automática');
            }
            if (!isValidHmDispatch(startTime) || !isValidHmDispatch(endTime)) {
                warnings.push('Informe o horário de envio no formato HH:MM');
            }
            if (selectedDays.length === 0) {
                warnings.push('Selecione pelo menos um dia da semana');
            }
        }

        return warnings;
    } catch (error) {
        console.error('❌ Erro em validateForm:', error);
        return ['Erro na validação do formulário'];
    }
}

// Função para validar e mostrar avisos apenas quando necessário
function updateValidationWarnings() {
    try {
        const warnings = validateForm();
        
        const validationWarnings = document.getElementById('validationWarnings');
        const warningMessages = document.getElementById('warningMessages');
        const dispatchBtn = document.getElementById('dispatchBtn');
        
        // Sempre habilita o botao - os avisos só aparecem quando clicar
        if (dispatchBtn) {
            dispatchBtn.disabled = isConexaoQualidadeRed(getSelectedConnection());
        }
        
        // Esconde avisos por padrao
        if (validationWarnings) {
            validationWarnings.classList.remove('show');
        }
    } catch (error) {
        console.error('❌ Erro em updateValidationWarnings:', error);
    }
}

async function handleSubmit(e) {
    console.log('🚀 handleSubmit() chamado');
    
    // Bloqueia o botao imediatamente para evitar múltiplos cliques
    const dispatchBtn = document.getElementById('dispatchBtn');
    const btnTextEl = document.getElementById('btnText');
    const scheduleToggleEarly = document.getElementById('scheduleToggle');
    dispatchBtn.disabled = true;
    dispatchBtn.classList.add('loading');
    btnTextEl.textContent = scheduleToggleEarly?.checked ? 'Agendando disparo...' : 'Criando disparo...';

    // Validar formulário antes de prosseguir
    const warnings = validateForm();
    if (warnings.length > 0) {
        console.log('❌ Validação falhou:', warnings);
        
        // Mostra avisos de validação usando toast
        warnings.forEach(warning => {
            showToast(warning, 'error');
        });
        
        // Rolar para o topo da pagina para mostrar os toasts
        window.scrollTo({ top: 0, behavior: 'smooth' });
        
        // Reabilita o botao se houver problemas de validação
        dispatchBtn.disabled = false;
        dispatchBtn.classList.remove('loading');
        btnTextEl.textContent = scheduleToggleEarly?.checked ? 'Agendar Disparo' : 'Iniciar Disparo';

        return; // Impede o envio se houver problemas
    }
    
    // Coleta dados da conexão e template
    const conn = getSelectedConnection();
    const campaignName = document.getElementById('campaignName').value.trim();
    const scheduleToggle = document.getElementById('scheduleToggle');
    const scheduleDateTime = document.getElementById('scheduleDateTime').value;
    const avancadoToggle = document.getElementById('avancadoToggle');
    const avancadoAtivo = avancadoToggle?.checked === true;
    const loteToggle = document.getElementById('loteToggle');
    const loteAtivo = !avancadoAtivo && loteToggle?.checked === true;
    const settings = {
        crmFilters: selectedCrmStages,
        crmStageIds: selectedCrmStages.map(item => item.stageId),
        mostrarMensagem: document.getElementById('mostrarMensagemToggle')?.checked ?? true,
        avancado: avancadoAtivo,
        envioEmLotes: loteAtivo,
        pauseAfterMessages: avancadoAtivo
            ? (parseInt(document.getElementById('avancadoPauseAfterMessages')?.value, 10) || 0)
            : (loteAtivo ? (parseInt(document.getElementById('pauseAfterMessages')?.value, 10) || 0) : 0),
        pauseMinutes: avancadoAtivo
            ? (parseInt(document.getElementById('avancadoPauseMinutes')?.value, 10) || 0)
            : (loteAtivo ? (parseInt(document.getElementById('pauseMinutes')?.value, 10) || 0) : 0)
    };
    if (avancadoAtivo) {
        settings.intervalMin = parseInt(document.getElementById('intervalMin')?.value, 10) || 30;
        settings.intervalMax = parseInt(document.getElementById('intervalMax')?.value, 10) || 60;
        settings.startTime = document.getElementById('startTime')?.value || '08:00';
        settings.endTime = document.getElementById('endTime')?.value || '18:00';
        settings.selectedDays = selectedDays;
    }
    if (scheduleToggle.checked && scheduleDateTime) {
        settings.scheduleData = new Date(scheduleDateTime).toISOString();
    }

    let contaId;
    try {
        contaId = await obterUserIdComStatus();
    } catch (error) {
        if (error.message === 'STATUS_BLOQUEADO') {
            dispatchBtn.disabled = false;
            dispatchBtn.classList.remove('loading');
            btnTextEl.textContent = scheduleToggleEarly?.checked ? 'Agendar Disparo' : 'Iniciar Disparo';
            return;
        }
        dispatchBtn.disabled = false;
        dispatchBtn.classList.remove('loading');
        btnTextEl.textContent = scheduleToggleEarly?.checked ? 'Agendar Disparo' : 'Iniciar Disparo';
        throw error;
    }

    const payload = {
        userId: contaId,
        nomeCampanha: campaignName,
        templateId: selectedTemplateId,
        connectionId: conn ? conn.id : selectedConnections[0],
        idEtiqueta: selectedEtiquetas,
        idLista: selectedEtiquetas,
        settings: settings
    };

    console.log('📤 Chamando create_disparo_oficial via Supabase RPC:', payload);

    if (!window.supabase) {
        showError('Supabase nao disponível. Faça login novamente.');
        dispatchBtn.disabled = false;
        dispatchBtn.classList.remove('loading');
        btnTextEl.textContent = scheduleToggleEarly?.checked ? 'Agendar Disparo' : 'Iniciar Disparo';
        return;
    }

    try {
        const { data: disparoId, error: rpcError } = await window.supabase.rpc('create_disparo_oficial', { p_payload: payload });

        if (rpcError) {
            console.error('❌ Erro RPC create_disparo_oficial:', rpcError);
            dispatchBtn.disabled = false;
            dispatchBtn.classList.remove('loading');
            btnTextEl.textContent = scheduleToggleEarly?.checked ? 'Agendar Disparo' : 'Iniciar Disparo';
            if (rpcError.message && rpcError.message.includes('limite atingido')) {
                showError('Limite de disparos atingido! ' + (rpcError.details || rpcError.message));
            } else if (rpcError.message && rpcError.message.includes('tier excedido')) {
                showError(rpcError.message);
            } else {
                showError('Erro ao criar disparo: ' + (rpcError.message || rpcError.code));
            }
            return;
        }

        console.log('✅ Disparo API Oficial criado. ID:', disparoId);
        const totalContacts = getDispatchContactCountForStats();
        showSuccess('Disparo API Oficial criado para ' + totalContacts + ' contato' + (totalContacts !== 1 ? 's' : ''));

        setTimeout(function () {
            window.location.href = '__HUB_BACK_URL__/disparos';
        }, 2000);
    } catch (err) {
        if (err.message === 'STATUS_BLOQUEADO') {
            dispatchBtn.disabled = false;
            dispatchBtn.classList.remove('loading');
            btnTextEl.textContent = scheduleToggleEarly?.checked ? 'Agendar Disparo' : 'Iniciar Disparo';
            return;
        }
        console.error('❌ Erro no disparo:', err);
        dispatchBtn.disabled = false;
        dispatchBtn.classList.remove('loading');
        btnTextEl.textContent = scheduleToggleEarly?.checked ? 'Agendar Disparo' : 'Iniciar Disparo';
        showError('Erro ao criar disparo: ' + (err.message || String(err)));
    }
}




// Update stats when interval changes
const intervalMinEl = document.getElementById('intervalMin');
const intervalMaxEl = document.getElementById('intervalMax');
if (intervalMinEl) intervalMinEl.addEventListener('input', updateStats);
if (intervalMaxEl) intervalMaxEl.addEventListener('input', updateStats);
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
travarIntervaloMensagens(intervalMinEl, intervalMaxEl);
const pauseAfterEl = document.getElementById('pauseAfterMessages');
const pauseMinutesEl = document.getElementById('pauseMinutes');
if (pauseAfterEl) pauseAfterEl.addEventListener('input', updateStats);
if (pauseMinutesEl) pauseMinutesEl.addEventListener('input', updateStats);
const avancadoPauseAfterEl = document.getElementById('avancadoPauseAfterMessages');
const avancadoPauseMinutesEl = document.getElementById('avancadoPauseMinutes');
if (avancadoPauseAfterEl) avancadoPauseAfterEl.addEventListener('input', updateStats);
if (avancadoPauseMinutesEl) avancadoPauseMinutesEl.addEventListener('input', updateStats);
const startTimeEl = document.getElementById('startTime');
const endTimeEl = document.getElementById('endTime');
const scheduleDtEl = document.getElementById('scheduleDateTime');
setupTimeTextInput(startTimeEl, '08:00');
setupTimeTextInput(endTimeEl, '18:00');
let statsUpdateDebounceTimer = null;
const scheduleStatsUpdate = () => {
    if (statsUpdateDebounceTimer) clearTimeout(statsUpdateDebounceTimer);
    statsUpdateDebounceTimer = setTimeout(() => {
        updateStats();
    }, 120);
};
if (startTimeEl) {
    startTimeEl.addEventListener('change', updateStats);
    startTimeEl.addEventListener('input', scheduleStatsUpdate);
}
if (endTimeEl) {
    endTimeEl.addEventListener('change', updateStats);
    endTimeEl.addEventListener('input', scheduleStatsUpdate);
}
if (scheduleDtEl) {
    scheduleDtEl.addEventListener('change', updateStats);
    scheduleDtEl.addEventListener('input', scheduleStatsUpdate);
}

// Initialize preview
updatePreview();

// Função global para ir para Listas autenticado
function goToListas() {
    navigateToPage('__HUB_BACK_URL__/listas');
}

// Função toggleDayBtn e updateDaysFeedback movidas para o topo do script (após selectedDays) para garantir disponibilidade

// Função para controlar o toggle de agendamento
function toggleLoteInput() {
    const toggle = document.getElementById('loteToggle');
    const container = document.getElementById('loteInputContainer');
    if (container) {
        container.style.display = toggle?.checked ? 'block' : 'none';
    }
}
window.toggleLoteInput = toggleLoteInput;

function toggleAvancadoInput() {
    const toggle = document.getElementById('avancadoToggle');
    const container = document.getElementById('avancadoInputContainer');
    const loteSection = document.getElementById('loteSection');
    const loteToggle = document.getElementById('loteToggle');
    const ativo = toggle?.checked === true;
    if (container) {
        container.style.display = ativo ? 'block' : 'none';
    }
    if (loteSection) {
        loteSection.style.display = ativo ? 'none' : '';
    }
    if (ativo && loteToggle) {
        loteToggle.checked = false;
        toggleLoteInput();
    }
    updateStats();
}
window.toggleAvancadoInput = toggleAvancadoInput;

function toggleScheduleInput() {
    const toggle = document.getElementById('scheduleToggle');
    const container = document.getElementById('scheduleInputContainer');
    const btnText = document.getElementById('btnText');
    
    if (toggle.checked) {
        container.style.display = 'block';
        // Define data mínima como agora + 1 hora
        const now = new Date();
        now.setHours(now.getHours() + 1);
        const minDateTime = now.toISOString().slice(0, 16);
        document.getElementById('scheduleDateTime').min = minDateTime;
        // Define valor padrao como agora + 2 horas
        now.setHours(now.getHours() + 1);
        const defaultDateTime = now.toISOString().slice(0, 16);
        document.getElementById('scheduleDateTime').value = defaultDateTime;
        // Altera texto do botao para "Agendar Disparo"
        btnText.textContent = 'Agendar Disparo';
    } else {
        container.style.display = 'none';
        document.getElementById('scheduleDateTime').value = '';
        // Altera texto do botao para "Iniciar Disparo"
        btnText.textContent = 'Iniciar Disparo';
    }
    updateStats();
}

// Função para controlar o toggle das variáveis de tempo
function toggleTimeVariables(button) {
    const container = button.closest('.time-variables-container');
    const dropdown = container.querySelector('.time-variables-dropdown');
    const isExpanded = dropdown.style.display === 'flex';
    
    // Fecha todos os outros dropdowns abertos
    document.querySelectorAll('.time-variables-dropdown').forEach(dd => {
        if (dd !== dropdown) {
            dd.style.display = 'none';
            const toggle = dd.closest('.time-variables-container')?.querySelector('.time-toggle-btn');
            if (toggle) toggle.classList.remove('expanded');
        }
    });
    
    // Toggle do dropdown atual
    if (isExpanded) {
        dropdown.style.display = 'none';
        button.classList.remove('expanded');
    } else {
        dropdown.style.display = 'flex';
        button.classList.add('expanded');
    }
}

// Fecha dropdowns ao clicar fora
document.addEventListener('click', function(event) {
    if (!event.target.closest('.time-variables-container')) {
        document.querySelectorAll('.time-variables-dropdown').forEach(dropdown => {
            dropdown.style.display = 'none';
            const toggle = dropdown.closest('.time-variables-container')?.querySelector('.time-toggle-btn');
            if (toggle) toggle.classList.remove('expanded');
        });
    }
    if (!event.target.closest('.custom-fields-container')) {
        document.querySelectorAll('.custom-fields-dropdown-menu.show').forEach(dropdown => {
            dropdown.classList.remove('show');
        });
    }
});

// Função para selecionar todas as conexoes ativas
function selectActiveConnections() {
    console.log('🔍 Selecionando conexoes ativas...');
    
    // Limpa selecao atual
    selectedConnections = [];
    
    // Remove selecao visual de todas as conexoes
    document.querySelectorAll('.connection-card').forEach(card => {
        card.classList.remove('selected');
    });
    
    // Seleciona apenas conexoes conectadas
    let activeCount = 0;
    connections.forEach(connection => {
        if (connection.isConnected === true) {
            const card = document.querySelector(`[data-connection-id="${connection.id}"]`);
            if (card) {
                card.classList.add('selected');
                selectedConnections.push(connection.id);
                activeCount++;
                console.log(`✅ Conexao ativa selecionada: ${connection.NomeConexao || connection.nomeConexao || connection.name}`);
            }
        }
    });
    
    // Atualiza contadores e estatísticas
    updateSelectedCount();
    updateStats();
    
    if (activeCount > 0) {
        console.log(`✅ ${activeCount} conexoes ativas selecionadas`);
        showSuccess(`${activeCount} conexoes ativas selecionadas automaticamente`);
    } else {
        console.log('⚠️ Nenhuma conexao ativa encontrada');
        showError('Nenhuma conexao ativa encontrada. Verifique o status das suas conexoes.');
    }
}

// Função para controlar o toggle de chamada perdida
// function toggleMissedCall() {
//     updatePreview();
// }

// Função para verificar se chamada perdida está ativa
// function isMissedCallEnabled() {
//     const toggle = document.getElementById('missedCallToggle');
//     return toggle ? toggle.checked : false;
// }

// Função para controlar o toggle de mensagens com IA
function toggleAIMessages() {
    const toggle = document.getElementById('aiMessagesToggle');
    const aiSettingsContainer = document.getElementById('aiSettingsContainer');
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

// Função para gerar mensagens com IA
async function generateAIMessages() {
    // Plano com a chave de IA do cliente e nenhuma cadastrada: avisa e leva para Configurações.
    if (window.hubExigirChaveIa && !(await window.hubExigirChaveIa())) return;
    const variationsCount = document.getElementById('aiVariationsCount').value;
    const instructions = document.getElementById('aiInstructions').value;
    const button = document.querySelector('.generate-ai-btn');
    
    console.log('🤖 Gerando mensagens com IA...');
    console.log('📊 Configuracoes:', { variationsCount, instructions });
    
    // Remove avisos de erro anteriores
    const aiSettingsContainer = document.getElementById('aiSettingsContainer');
    if (aiSettingsContainer) {
        const existingAlert = aiSettingsContainer.querySelector('.ai-error-alert');
        if (existingAlert) {
            existingAlert.remove();
        }
    }
    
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
    
    // Obtém o contaId de forma segura
    let contaId;
    try {
        contaId = await obterUserIdComStatus();
    } catch (error) {
        // Se for erro de status bloqueado, apenas retornar (ja foi redirecionado)
        if (error.message === 'STATUS_BLOQUEADO') {
            return;
        }
        throw error; // Re-lançar outros erros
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
            quantidadeMensagens: parseInt(variationsCount)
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
            
            // Primeiro, encontra o primeiro textarea vazio existente
            const existingMessages = messagesContainer.querySelectorAll('.message-item');
            let firstEmptyTextarea = null;
            
            for (let messageItem of existingMessages) {
                const textarea = messageItem.querySelector('textarea');
                if (textarea && !textarea.value.trim()) {
                    firstEmptyTextarea = textarea;
                    break;
                }
            }
            
            // Se encontrou um textarea vazio, preenche com a primeira mensagem gerada
            if (firstEmptyTextarea && generatedMessages.length > 0) {
                const firstMessage = generatedMessages[0];
                if (firstMessage && firstMessage.trim()) {
                    firstEmptyTextarea.value = firstMessage;
                    firstEmptyTextarea.dispatchEvent(new Event('input'));
                }
                
                // Adiciona as mensagens restantes como novos blocos
                for (let i = 1; i < generatedMessages.length; i++) {
                    const mensagem = generatedMessages[i];
                    if (mensagem && mensagem.trim()) {
                        addMessage();
                        
                        // Atualiza o texto da última mensagem adicionada
                        const lastMessage = messagesContainer.lastElementChild;
                        const textarea = lastMessage.querySelector('textarea');
                        if (textarea) {
                            textarea.value = mensagem;
                            textarea.dispatchEvent(new Event('input'));
                        }
                    }
                }
            } else {
                // Se nao encontrou textarea vazio, adiciona todas as mensagens como novos blocos
                generatedMessages.forEach(mensagem => {
                    if (mensagem && mensagem.trim()) {
                        addMessage();
                        
                        // Atualiza o texto da última mensagem adicionada
                        const lastMessage = messagesContainer.lastElementChild;
                        const textarea = lastMessage.querySelector('textarea');
                        if (textarea) {
                            textarea.value = mensagem;
                            textarea.dispatchEvent(new Event('input'));
                        }
                    }
                });
            }
            
            updateStats();
            updatePreview();
            updateVariablesForAllMessages();
            
            // Remove avisos de erro anteriores se houver
            const aiSettingsContainer = document.getElementById('aiSettingsContainer');
            if (aiSettingsContainer) {
                const existingAlert = aiSettingsContainer.querySelector('.ai-error-alert');
                if (existingAlert) {
                    existingAlert.remove();
                }
            }
            
            showSuccess(`${generatedMessages.length} mensagens geradas com IA com sucesso!`);
        } else {
            console.error('❌ Estrutura de resposta inválida:', result);
            throw new Error('Resposta da API nao contém mensagens válidas. Esperado: array de strings ou objeto com mensagens.mensagens');
        }
        
    } catch (error) {
        console.error('❌ Erro ao gerar mensagens com IA:', error);
        
        // Função para mostrar erro específico da IA
        function showAIError(message, type = 'error') {
            const aiSettingsContainer = document.getElementById('aiSettingsContainer');
            if (aiSettingsContainer) {
                // Remove avisos anteriores
                const existingAlert = aiSettingsContainer.querySelector('.ai-error-alert');
                if (existingAlert) {
                    existingAlert.remove();
                }
                
                // Cria novo aviso
                const alertDiv = document.createElement('div');
                alertDiv.className = `ai-error-alert ${type}`;
                alertDiv.innerHTML = `
                    <div class="ai-error-content">
                        <svg class="ai-error-icon" width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                        </svg>
                        <span>${message}</span>
                    </div>
                `;
                
                // Insere no início do container
                aiSettingsContainer.insertBefore(alertDiv, aiSettingsContainer.firstChild);
                
                // Adiciona estilos CSS dinamicamente
                if (!document.getElementById('ai-error-styles')) {
                    const style = document.createElement('style');
                    style.id = 'ai-error-styles';
                    style.textContent = `
                        .ai-error-alert {
                            padding: 12px 16px;
                            border-radius: 8px;
                            margin-bottom: 15px;
                            font-size: 0.9rem;
                            display: flex;
                            align-items: center;
                            gap: 8px;
                            animation: fadeIn 0.3s ease;
                        }
                        
                        .ai-error-alert.error {
                            background: rgba(255, 59, 48, 0.1);
                            border: 1px solid rgba(255, 59, 48, 0.3);
                            color: #ff3b30;
                        }
                        
                        .ai-error-alert.warning {
                            background: rgba(255, 193, 7, 0.1);
                            border: 1px solid rgba(255, 193, 7, 0.3);
                            color: #ffc107;
                        }
                        
                        .ai-error-content {
                            display: flex;
                            align-items: center;
                            gap: 8px;
                        }
                        
                        .ai-error-icon {
                            flex-shrink: 0;
                        }
                        
                        @keyframes fadeIn {
                            from { opacity: 0; transform: translateY(-10px); }
                            to { opacity: 1; transform: translateY(0); }
                        }
                    `;
                    document.head.appendChild(style);
                }
            }
        }
        
                        // Mensagem de erro unificada para qualquer erro da IA
        const errorMessage = '❌ Erro ao gerar mensagens: APIKEY vazia/inválida ou sem saldo. Caso nao tenha informado sua APIKEY, clique na aba conexoes e coloque sua APIKEY no canto superior direito.';
        const errorType = 'error';
        
        // Log do erro original para debug
        console.error('🔍 Erro original da IA:', error);
        
        // Mostra o erro específico dentro do bloco de IA
        showAIError(errorMessage, errorType);
        
        // Também mostra no console para debug
        console.error('🔍 Detalhes do erro:', {
            message: error.message,
            stack: error.stack,
            type: errorType
        });
        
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

// Função para simular geração de mensagens com IA
function simulateAIGeneration(count, instructions) {
    const baseMessages = [
        'Olá {nome}, como voce está?',
        'Oi {nome}, tudo bem?',
        'Olá {nome}, espero que esteja bem!'
    ];
    
    const aiVariations = [
        'Olá {nome}! 👋 Como voce está hoje?',
        'Oi {nome}! 😊 Tudo bem com voce?',
        'Olá {nome}! 🌟 Espero que esteja tendo um ótimo dia!',
        'Oi {nome}! ✨ Como vai a vida?',
        'Olá {nome}! 🎉 Tudo tranquilo?',
        'Oi {nome}! 💫 Como voce está se sentindo?',
        'Olá {nome}! 🚀 Tudo bem por aí?',
        'Oi {nome}! ⭐ Como vai?'
    ];
    
    // Primeiro, encontra o primeiro textarea vazio existente
    const existingMessages = messagesContainer.querySelectorAll('.message-item');
    let firstEmptyTextarea = null;
    
    for (let messageItem of existingMessages) {
        const textarea = messageItem.querySelector('textarea');
        if (textarea && !textarea.value.trim()) {
            firstEmptyTextarea = textarea;
            break;
        }
    }
    
    // Se encontrou um textarea vazio, preenche com a primeira mensagem gerada
    if (firstEmptyTextarea && count > 0) {
        const firstMessageText = aiVariations[0];
        if (firstMessageText && firstMessageText.trim()) {
            firstEmptyTextarea.value = firstMessageText;
            firstEmptyTextarea.dispatchEvent(new Event('input'));
        }
        
        // Adiciona as mensagens restantes como novos blocos
        for (let i = 1; i < count; i++) {
            const messageText = aiVariations[i % aiVariations.length];
            addMessage();
            
            // Atualiza o texto da última mensagem adicionada
            const lastMessage = messagesContainer.lastElementChild;
            const textarea = lastMessage.querySelector('textarea');
            if (textarea) {
                textarea.value = messageText;
                textarea.dispatchEvent(new Event('input'));
            }
        }
    } else {
        // Se nao encontrou textarea vazio, adiciona todas as mensagens como novos blocos
        for (let i = 0; i < count; i++) {
            const messageText = aiVariations[i % aiVariations.length];
            addMessage();
            
            // Atualiza o texto da última mensagem adicionada
            const lastMessage = messagesContainer.lastElementChild;
            const textarea = lastMessage.querySelector('textarea');
            if (textarea) {
                textarea.value = messageText;
                textarea.dispatchEvent(new Event('input'));
            }
        }
    }
    
    updateStats();
    updatePreview();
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
    document.cookie = 'idLista=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;';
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
    try {
        const phonePreview = document.querySelector('.phone-preview');
        const formContainer = document.querySelector('.form-container');
        
        if (!phonePreview || !formContainer) {
            return;
        }
        
        // Só aplica o posicionamento se o phone preview estiver com position: fixed
        const computedStyle = window.getComputedStyle(phonePreview);
        
        if (computedStyle.position !== 'fixed') {
            return;
        }
        
        const formRect = formContainer.getBoundingClientRect();
        const gap = 40; // Gap entre form e phone preview
        
        // Calcula a posição left baseada no right edge do form container + gap
        const leftPosition = formRect.right + gap;
        
        // Calcula a posição top para alinhar com a altura do form container
        const topPosition = formRect.top;
        
        phonePreview.style.left = leftPosition + 'px';
        phonePreview.style.top = topPosition + 'px';
    } catch (error) {
        console.error('❌ Erro em updatePhonePreviewPosition:', error);
    }
}

// 🎯 Event listeners para posicionamento do phone preview
document.addEventListener('DOMContentLoaded', function() {
    updatePhonePreviewPosition();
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

function openMobileMenu() {
    const sidebar = document.querySelector('.sidebar');
    const overlay = document.getElementById('sidebarOverlay');
    
    sidebar.classList.add('mobile-open');
    overlay.classList.add('active');
    overlay.style.display = 'block';
    document.body.style.overflow = 'hidden';
}

function closeMobileMenu() {
    const sidebar = document.querySelector('.sidebar');
    const overlay = document.getElementById('sidebarOverlay');
    
    sidebar.classList.remove('mobile-open');
    overlay.classList.remove('active');
    setTimeout(() => {
        overlay.style.display = 'none';
    }, 300);
    document.body.style.overflow = '';
}

// Controlar visibilidade do botao baseado no título
function initMenuToggleVisibility() {
    const menuToggle = document.getElementById('mobileMenuToggle');
    const titleElement = document.querySelector('h1');
    
    if (!menuToggle || !titleElement) return;
    
    // No mobile, sempre mostrar o toggle
    if (window.innerWidth <= 768) {
        menuToggle.classList.add('visible');
        return;
    }
    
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

// normalizeMenuOcultarId: web/nucleo/menu.js

// applyMenuOcultarClasses: web/nucleo/menu.js

// initMenuOcultar: web/nucleo/menu.js
// clearMenuOcultarCache: web/nucleo/menu.js

// ===== DARK MODE / LIGHT MODE =====
function initDarkMode() {
    console.log('🌓 initDarkMode() chamada');
    const darkMode = getCookie('darkMode');
    console.log('🍪 Cookie darkMode:', darkMode);
    const isDarkMode = darkMode === 'true';
    console.log('🌓 isDarkMode:', isDarkMode);
    applyTheme(isDarkMode);
    const toggle = document.getElementById('darkModeToggle');
    console.log('🔘 Toggle encontrado:', !!toggle);
    if (toggle) {
        toggle.checked = isDarkMode;
        toggle.addEventListener('change', function() {
            console.log('🔄 Toggle alterado:', this.checked);
            const newMode = this.checked;
            applyTheme(newMode);
            setCookie('darkMode', newMode ? 'true' : 'false', 365);
            console.log('💾 Cookie salvo:', newMode ? 'true' : 'false');
        });
    }
}

function applyTheme(isDarkMode) {
    console.log('🎨 applyTheme() chamada com isDarkMode:', isDarkMode);
    const themeText = document.getElementById('themeToggleText');
    if (isDarkMode) {
        document.body.classList.remove('light-mode');
        document.body.classList.add('dark-mode');
        console.log('🌙 Dark mode aplicado. Classes do body:', document.body.className);
        if (themeText) themeText.textContent = 'Modo Escuro';
    } else {
        document.body.classList.remove('dark-mode');
        document.body.classList.add('light-mode');
        console.log('☀️ Light mode aplicado. Classes do body:', document.body.className);
        if (themeText) themeText.textContent = 'Modo Claro';
    }
}

// Initialize mobile menu visibility on page load
document.addEventListener('DOMContentLoaded', function() {
    initDarkMode();
    initMenuOcultar();
    carregarVersao();
    initMenuToggleVisibility();
    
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

    // Handle window resize
    window.addEventListener('resize', function() {
        if (window.innerWidth > 768) {
            // Desktop: close mobile menu and reset sidebar
            closeMobileMenu();
            const sidebar = document.querySelector('.sidebar');
            if (sidebar) {
                sidebar.classList.remove('mobile-open');
            }
        } else {
            // Mobile: ensure menu toggle is visible
            const mobileMenuToggle = document.getElementById('mobileMenuToggle');
            if (mobileMenuToggle) {
                mobileMenuToggle.classList.add('visible');
            }
        }
    });
});

documentoCarregado();
