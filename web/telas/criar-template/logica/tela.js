import { exporNoWindow } from '@/nucleo/legado.js';

// Nomes globais do script antigo (usados em onclick="..." e por outros scripts da tela).
exporNoWindow({
    get tokenVariavel() { return tokenVariavel; }, set tokenVariavel(v) { tokenVariavel = v; },
    get LANGUAGE_LABELS() { return LANGUAGE_LABELS; }, set LANGUAGE_LABELS(v) { LANGUAGE_LABELS = v; },
    get getCookie() { return getCookie; }, set getCookie(v) { getCookie = v; },
    get setCookie() { return setCookie; }, set setCookie(v) { setCookie = v; },
    get navigateToPage() { return navigateToPage; }, set navigateToPage(v) { navigateToPage = v; },
    get getWebhookBaseUrl() { return getWebhookBaseUrl; }, set getWebhookBaseUrl(v) { getWebhookBaseUrl = v; },
    get showToast() { return showToast; }, set showToast(v) { showToast = v; },
    get aguardarSupabase() { return aguardarSupabase; }, set aguardarSupabase(v) { aguardarSupabase = v; },
    get obterUserIdComStatus() { return obterUserIdComStatus; }, set obterUserIdComStatus(v) { obterUserIdComStatus = v; },
    get logoutAndRedirectAcessoBloqueado() { return logoutAndRedirectAcessoBloqueado; }, set logoutAndRedirectAcessoBloqueado(v) { logoutAndRedirectAcessoBloqueado = v; },
    get checkAuth() { return checkAuth; }, set checkAuth(v) { checkAuth = v; },
    get exibirErroInicial() { return exibirErroInicial; }, set exibirErroInicial(v) { exibirErroInicial = v; },
    get logout() { return logout; }, set logout(v) { logout = v; },
    get carregarVersao() { return carregarVersao; }, set carregarVersao(v) { carregarVersao = v; },
    get verificarMostrarMenuAdmin() { return verificarMostrarMenuAdmin; }, set verificarMostrarMenuAdmin(v) { verificarMostrarMenuAdmin = v; },
    get extrairIndicesVariaveis() { return extrairIndicesVariaveis; }, set extrairIndicesVariaveis(v) { extrairIndicesVariaveis = v; },
    get parseCampoSelectValue() { return parseCampoSelectValue; }, set parseCampoSelectValue(v) { parseCampoSelectValue = v; },
    get buildCampoSelectOptions() { return buildCampoSelectOptions; }, set buildCampoSelectOptions(v) { buildCampoSelectOptions = v; },
    get renderVarExamples() { return renderVarExamples; }, set renderVarExamples(v) { renderVarExamples = v; },
    get carregarCamposPersonalizados() { return carregarCamposPersonalizados; }, set carregarCamposPersonalizados(v) { carregarCamposPersonalizados = v; },
    get coletarVariaveisCampos() { return coletarVariaveisCampos; }, set coletarVariaveisCampos(v) { coletarVariaveisCampos = v; },
    get salvarVariaveisCamposNoTemplate() { return salvarVariaveisCamposNoTemplate; }, set salvarVariaveisCamposNoTemplate(v) { salvarVariaveisCamposNoTemplate = v; },
    get getStoredExample() { return getStoredExample; }, set getStoredExample(v) { getStoredExample = v; },
    get setStoredExample() { return setStoredExample; }, set setStoredExample(v) { setStoredExample = v; },
    get getHeaderMode() { return getHeaderMode; }, set getHeaderMode(v) { getHeaderMode = v; },
    get getCategory() { return getCategory; }, set getCategory(v) { getCategory = v; },
    get getHeaderMediaType() { return getHeaderMediaType; }, set getHeaderMediaType(v) { getHeaderMediaType = v; },
    get atualizarHeaderModeUI() { return atualizarHeaderModeUI; }, set atualizarHeaderModeUI(v) { atualizarHeaderModeUI = v; },
    get atualizarMediaTypeUI() { return atualizarMediaTypeUI; }, set atualizarMediaTypeUI(v) { atualizarMediaTypeUI = v; },
    get limparHeaderMidia() { return limparHeaderMidia; }, set limparHeaderMidia(v) { limparHeaderMidia = v; },
    get uploadHeaderMidia() { return uploadHeaderMidia; }, set uploadHeaderMidia(v) { uploadHeaderMidia = v; },
    get renderMediaPreviewLocal() { return renderMediaPreviewLocal; }, set renderMediaPreviewLocal(v) { renderMediaPreviewLocal = v; },
    get onHeaderMediaFileSelected() { return onHeaderMediaFileSelected; }, set onHeaderMediaFileSelected(v) { onHeaderMediaFileSelected = v; },
    get proximoIndiceVariavel() { return proximoIndiceVariavel; }, set proximoIndiceVariavel(v) { proximoIndiceVariavel = v; },
    get inserirVariavel() { return inserirVariavel; }, set inserirVariavel(v) { inserirVariavel = v; },
    get nameWarnTimeout() { return nameWarnTimeout; }, set nameWarnTimeout(v) { nameWarnTimeout = v; },
    get sanitizarNomeTemplate() { return sanitizarNomeTemplate; }, set sanitizarNomeTemplate(v) { sanitizarNomeTemplate = v; },
    get mostrarAvisoNome() { return mostrarAvisoNome; }, set mostrarAvisoNome(v) { mostrarAvisoNome = v; },
    get processarInputNomeTemplate() { return processarInputNomeTemplate; }, set processarInputNomeTemplate(v) { processarInputNomeTemplate = v; },
    get validarCampoBody() { return validarCampoBody; }, set validarCampoBody(v) { validarCampoBody = v; },
    get validarCampoFooter() { return validarCampoFooter; }, set validarCampoFooter(v) { validarCampoFooter = v; },
    get atualizarContadores() { return atualizarContadores; }, set atualizarContadores(v) { atualizarContadores = v; },
    get getNomeConexaoSelecionada() { return getNomeConexaoSelecionada; }, set getNomeConexaoSelecionada(v) { getNomeConexaoSelecionada = v; },
    get aplicarTextoComExemplos() { return aplicarTextoComExemplos; }, set aplicarTextoComExemplos(v) { aplicarTextoComExemplos = v; },
    get atualizarEditorHeader() { return atualizarEditorHeader; }, set atualizarEditorHeader(v) { atualizarEditorHeader = v; },
    get atualizarPreview() { return atualizarPreview; }, set atualizarPreview(v) { atualizarPreview = v; },
    get getButtonMode() { return getButtonMode; }, set getButtonMode(v) { getButtonMode = v; },
    get contarBotoesDetalhado() { return contarBotoesDetalhado; }, set contarBotoesDetalhado(v) { contarBotoesDetalhado = v; },
    get atualizarModoBotoesUI() { return atualizarModoBotoesUI; }, set atualizarModoBotoesUI(v) { atualizarModoBotoesUI = v; },
    get onButtonModeChange() { return onButtonModeChange; }, set onButtonModeChange(v) { onButtonModeChange = v; },
    get atualizarLimiteBotoes() { return atualizarLimiteBotoes; }, set atualizarLimiteBotoes(v) { atualizarLimiteBotoes = v; },
    get criarBotaoItem() { return criarBotaoItem; }, set criarBotaoItem(v) { criarBotaoItem = v; },
    get removerBotao() { return removerBotao; }, set removerBotao(v) { removerBotao = v; },
    get atualizarBtnCampoSelect() { return atualizarBtnCampoSelect; }, set atualizarBtnCampoSelect(v) { atualizarBtnCampoSelect = v; },
    get onButtonTypeChange() { return onButtonTypeChange; }, set onButtonTypeChange(v) { onButtonTypeChange = v; },
    get getTipoBotaoItem() { return getTipoBotaoItem; }, set getTipoBotaoItem(v) { getTipoBotaoItem = v; },
    get validarNome() { return validarNome; }, set validarNome(v) { validarNome = v; },
    get textoComecaOuTerminaComVariavel() { return textoComecaOuTerminaComVariavel; }, set textoComecaOuTerminaComVariavel(v) { textoComecaOuTerminaComVariavel = v; },
    get coletarExemplos() { return coletarExemplos; }, set coletarExemplos(v) { coletarExemplos = v; },
    get montarComponents() { return montarComponents; }, set montarComponents(v) { montarComponents = v; },
    get initHelpTips() { return initHelpTips; }, set initHelpTips(v) { initHelpTips = v; },
    get validarSequenciaVariaveis() { return validarSequenciaVariaveis; }, set validarSequenciaVariaveis(v) { validarSequenciaVariaveis = v; },
    get validarVariaveis() { return validarVariaveis; }, set validarVariaveis(v) { validarVariaveis = v; },
    get validarFormulario() { return validarFormulario; }, set validarFormulario(v) { validarFormulario = v; },
    get exibirErroForm() { return exibirErroForm; }, set exibirErroForm(v) { exibirErroForm = v; },
    get exibirErrosForm() { return exibirErrosForm; }, set exibirErrosForm(v) { exibirErrosForm = v; },
    get limparErroForm() { return limparErroForm; }, set limparErroForm(v) { limparErroForm = v; },
    get enviarTemplate() { return enviarTemplate; }, set enviarTemplate(v) { enviarTemplate = v; },
    get mostrarSucesso() { return mostrarSucesso; }, set mostrarSucesso(v) { mostrarSucesso = v; },
    get resetarFormulario() { return resetarFormulario; }, set resetarFormulario(v) { resetarFormulario = v; },
    get formatStatusTemplateVisualizacao() { return formatStatusTemplateVisualizacao; }, set formatStatusTemplateVisualizacao(v) { formatStatusTemplateVisualizacao = v; },
    get parseJsonFieldTemplateView() { return parseJsonFieldTemplateView; }, set parseJsonFieldTemplateView(v) { parseJsonFieldTemplateView = v; },
    get extractComponentsListTemplateView() { return extractComponentsListTemplateView; }, set extractComponentsListTemplateView(v) { extractComponentsListTemplateView = v; },
    get unwrapTemplateBlobView() { return unwrapTemplateBlobView; }, set unwrapTemplateBlobView(v) { unwrapTemplateBlobView = v; },
    get normalizarRegistroTemplateView() { return normalizarRegistroTemplateView; }, set normalizarRegistroTemplateView(v) { normalizarRegistroTemplateView = v; },
    get parseTemplateComponentesView() { return parseTemplateComponentesView; }, set parseTemplateComponentesView(v) { parseTemplateComponentesView = v; },
    get parseTemplateVariaveisCamposView() { return parseTemplateVariaveisCamposView; }, set parseTemplateVariaveisCamposView(v) { parseTemplateVariaveisCamposView = v; },
    get mergeVariaveisCamposTemplate() { return mergeVariaveisCamposTemplate; }, set mergeVariaveisCamposTemplate(v) { mergeVariaveisCamposTemplate = v; },
    get getTemplateComponentByTypeView() { return getTemplateComponentByTypeView; }, set getTemplateComponentByTypeView(v) { getTemplateComponentByTypeView = v; },
    get extrairExemplosVariaveisView() { return extrairExemplosVariaveisView; }, set extrairExemplosVariaveisView(v) { extrairExemplosVariaveisView = v; },
    get extractTemplateHeaderMediaView() { return extractTemplateHeaderMediaView; }, set extractTemplateHeaderMediaView(v) { extractTemplateHeaderMediaView = v; },
    get tentarBuscarComponentesTemplateNaMeta() { return tentarBuscarComponentesTemplateNaMeta; }, set tentarBuscarComponentesTemplateNaMeta(v) { tentarBuscarComponentesTemplateNaMeta = v; },
    get renderMediaPreviewFromUrl() { return renderMediaPreviewFromUrl; }, set renderMediaPreviewFromUrl(v) { renderMediaPreviewFromUrl = v; },
    get aplicarVariaveisCamposNosSelects() { return aplicarVariaveisCamposNosSelects; }, set aplicarVariaveisCamposNosSelects(v) { aplicarVariaveisCamposNosSelects = v; },
    get preencherBotoesTemplate() { return preencherBotoesTemplate; }, set preencherBotoesTemplate(v) { preencherBotoesTemplate = v; },
    get preencherFormularioComTemplate() { return preencherFormularioComTemplate; }, set preencherFormularioComTemplate(v) { preencherFormularioComTemplate = v; },
    get aplicarModoVisualizacao() { return aplicarModoVisualizacao; }, set aplicarModoVisualizacao(v) { aplicarModoVisualizacao = v; },
    get habilitarEdicaoVinculos() { return habilitarEdicaoVinculos; }, set habilitarEdicaoVinculos(v) { habilitarEdicaoVinculos = v; },
    get marcarVinculosPendentes() { return marcarVinculosPendentes; }, set marcarVinculosPendentes(v) { marcarVinculosPendentes = v; },
    get salvarVinculosTemplate() { return salvarVinculosTemplate; }, set salvarVinculosTemplate(v) { salvarVinculosTemplate = v; },
    get carregarTemplateVisualizacao() { return carregarTemplateVisualizacao; }, set carregarTemplateVisualizacao(v) { carregarTemplateVisualizacao = v; },
    get cancelarFormulario() { return cancelarFormulario; }, set cancelarFormulario(v) { cancelarFormulario = v; },
    get initMobileTabs() { return initMobileTabs; }, set initMobileTabs(v) { initMobileTabs = v; },
    get carregarConexoesApiOficial() { return carregarConexoesApiOficial; }, set carregarConexoesApiOficial(v) { carregarConexoesApiOficial = v; },
    get initEventos() { return initEventos; }, set initEventos(v) { initEventos = v; },
    get toggleMobileMenu() { return toggleMobileMenu; }, set toggleMobileMenu(v) { toggleMobileMenu = v; },
    get closeMobileMenu() { return closeMobileMenu; }, set closeMobileMenu(v) { closeMobileMenu = v; },
    get initDarkMode() { return initDarkMode; }, set initDarkMode(v) { initDarkMode = v; },
    get applyTheme() { return applyTheme; }, set applyTheme(v) { applyTheme = v; },
});
let statusBloqueado = false;
let conexoesApiOficial = [];
let buttonCounter = 0;
let lastSuccessConexaoId = null;
let headerMediaFormat = 'IMAGE';
let headerMediaPreviewUrl = null;
let headerMediaFileName = '';
let headerMediaUploading = false;
const CAMPOS_PADRAO_CONTATO = [
    { id: 'nome', nome: 'Nome' },
    { id: 'email', nome: 'Email' }
];
let camposPersonalizados = [];
let headerMediaPublicUrl = null;
let variaveisCamposCache = { body: {}, header: {} };
let modoVisualizacao = false;
let templateVisualizacaoId = null;
let templateVisualizacaoRegistro = null;
let _suppressLimparHeaderMidia = false;

const VAR_REGEX = /\{\{(\d+)\}\}/g;

/** Monta placeholder de variável Meta (chaves duplas + índice) sem sequência que o n8n interpreta ao servir. */
function tokenVariavel(n) {
    return '{' + '{' + n + '}' + '}';
}

var LANGUAGE_LABELS = {
    pt_BR: 'Portuguese (BR)',
    en_US: 'English (US)',
    es_ES: 'Spanish',
    es_AR: 'Spanish (AR)'
};

function getCookie(name) {
    const value = '; ' + document.cookie;
    const parts = value.split('; ' + name + '=');
    if (parts.length === 2) return parts.pop().split(';').shift();
    return null;
}
function setCookie(name, value, days) {
    const date = new Date();
    date.setTime(date.getTime() + days * 86400000);
    document.cookie = name + '=' + value + ';expires=' + date.toUTCString() + ';path=/;SameSite=Strict';
}
function navigateToPage(url) { window.location.href = url; }

function getWebhookBaseUrl() {
    const origin = window.location.origin;
    const path = window.location.pathname;
    if (path === '/webhook' || path.startsWith('/webhook/')) {
        return origin + '/webhook';
    }
    return '__HUB_BACK_URL__';
}

function showToast(message, type) {
    if (statusBloqueado) return;
    const container = document.getElementById('toastContainer');
    if (!container) return;
    const toast = document.createElement('div');
    toast.className = 'toast-notification ' + (type === 'error' ? 'error' : 'success');
    toast.textContent = message;
    container.appendChild(toast);
    setTimeout(function () { toast.classList.add('show'); }, 50);
    setTimeout(function () {
        toast.classList.remove('show');
        setTimeout(function () { toast.remove(); }, 300);
    }, 5000);
}

async function aguardarSupabase(maxTentativas) {
    maxTentativas = maxTentativas || 50;
    for (var i = 0; i < maxTentativas; i++) {
        if (window.supabase) return true;
        await new Promise(function (r) { setTimeout(r, 100); });
    }
    return !!window.supabase;
}

async function obterUserIdComStatus() {
    if (!window.supabase) return null;
    var contaId = null;
    try {
        const { data: { user }, error: userError } = await window.supabase.auth.getUser();
        if (!userError && user && user.id) {
            const { data: usuarioData, error: usuarioError } = await window.supabase
                .from('SAAS_Usuarios')
                .select('contaId, SAAS_Contas(status)')
                .eq('auth_user_id', user.id)
                .maybeSingle();
            if (!usuarioError && usuarioData && usuarioData.contaId) {
                if (usuarioData.SAAS_Contas && usuarioData.SAAS_Contas.status === false) {
                    statusBloqueado = true;
                    logoutAndRedirectAcessoBloqueado();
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
    if (!contaId) {
        var cookieUserId = getCookie('userId');
        if (cookieUserId && /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(cookieUserId)) {
            contaId = cookieUserId;
        }
    }
    return contaId;
}

function logoutAndRedirectAcessoBloqueado() {
    document.cookie = 'userId=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;';
    sessionStorage.clear();
    if (window.supabase) window.supabase.auth.signOut().catch(function () {});
    window.location.replace(getWebhookBaseUrl() + '/acesso-bloqueado');
}

async function checkAuth() {
    var supabaseOk = await aguardarSupabase();
    if (!supabaseOk) {
        exibirErroInicial('Não foi possível carregar o Supabase. Verifique sua conexão e recarregue a página.');
        return null;
    }
    const { data: { session }, error: sessionError } = await window.supabase.auth.getSession();
    if (sessionError || !session || !session.access_token) {
        window.location.replace(getWebhookBaseUrl() + '/login');
        return null;
    }
    try {
        var contaId = await obterUserIdComStatus();
        if (!contaId) {
            window.location.replace(getWebhookBaseUrl() + '/login');
            return null;
        }
        return contaId;
    } catch (e) {
        if (e.message === 'STATUS_BLOQUEADO') return null;
        throw e;
    }
}

function exibirErroInicial(msg) {
    var loading = document.getElementById('loadingConexoes');
    if (loading) {
        loading.style.display = 'block';
        loading.className = 'alert-box alert-error';
        loading.textContent = msg;
    }
}

async function logout() {
    document.cookie = 'userId=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;';
    sessionStorage.clear();
    if (window.supabase) await window.supabase.auth.signOut();
    window.location.href = getWebhookBaseUrl() + '/login';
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
        if (data?.[0]?.super_admin === true) el.style.display = '';
    } catch (e) {}
}

function extrairIndicesVariaveis(texto) {
    if (!texto) return [];
    const indices = new Set();
    let match;
    const re = /\{\{(\d+)\}\}/g;
    while ((match = re.exec(texto)) !== null) {
        indices.add(parseInt(match[1], 10));
    }
    return Array.from(indices).sort(function (a, b) { return a - b; });
}

function parseCampoSelectValue(value) {
    if (!value) return null;
    if (value === 'nome' || value === 'email') return value;
    var n = parseInt(value, 10);
    return Number.isNaN(n) ? null : n;
}

function buildCampoSelectOptions(selectedId) {
    var selected = selectedId != null ? String(selectedId) : '';
    var padraoOpts = CAMPOS_PADRAO_CONTATO.map(function (c) {
        var sel = selected === c.id ? ' selected' : '';
        return '<option value="' + c.id + '"' + sel + '>' + c.nome + '</option>';
    }).join('');
    var customOpts = camposPersonalizados.map(function (c) {
        var sel = selected === String(c.id) ? ' selected' : '';
        return '<option value="' + c.id + '"' + sel + '>' + (c.nome || ('Campo ' + c.id)) + '</option>';
    }).join('');
    var sep = customOpts ? '<option value="" disabled>—— Campos personalizados ——</option>' : '';
    return '<option value="">Selecione o campo do contato</option>' +
        padraoOpts +
        sep +
        customOpts;
}

function renderVarExamples(containerId, texto, prefix) {
    const container = document.getElementById(containerId);
    const sectionId = prefix === 'body' ? 'bodyVarsSection' : 'headerVarsSection';
    const section = document.getElementById(sectionId);
    if (!container) return;
    const indices = extrairIndicesVariaveis(texto);
    if (!indices.length) {
        container.innerHTML = '';
        if (section) section.style.display = 'none';
        return;
    }
    if (section) section.style.display = 'block';
    container.innerHTML = indices.map(function (n) {
        var val = (getStoredExample(prefix, n) || '').replace(/"/g, '&quot;');
        var campoSel = (variaveisCamposCache[prefix] && variaveisCamposCache[prefix][n]) || '';
        return '<div class="var-example-row">' +
            '<label class="var-example-label" for="var-' + prefix + '-' + n + '">Variável ' + tokenVariavel(n) + '</label>' +
            '<input type="text" id="var-' + prefix + '-' + n + '" class="var-example" data-prefix="' + prefix + '" data-index="' + n + '" placeholder="Valor de exemplo (Meta) *" value="' + val + '">' +
            '<label class="var-campo-label" for="campo-' + prefix + '-' + n + '">Campo do contato *</label>' +
            '<select id="campo-' + prefix + '-' + n + '" class="var-campo-select" data-prefix="' + prefix + '" data-index="' + n + '">' +
            buildCampoSelectOptions(campoSel) +
            '</select></div>';
    }).join('');
}

async function carregarCamposPersonalizados(contaId) {
    try {
        var res = await window.supabase
            .from('SAAS_Campos_Personalizados')
            .select('id, nome, tipo')
            .eq('contaId', contaId)
            .order('nome', { ascending: true });
        if (res.error) throw res.error;
        camposPersonalizados = res.data || [];
    } catch (e) {
        camposPersonalizados = [];
        console.warn('Campos personalizados:', e);
    }
}

function coletarVariaveisCampos() {
    var map = { body: {}, header: {}, buttons: [] };
    document.querySelectorAll('.var-campo-select[data-prefix]').forEach(function (sel) {
        var prefix = sel.dataset.prefix;
        var idx = sel.dataset.index;
        var parsed = parseCampoSelectValue(sel.value);
        if (parsed == null) return;
        if (!map[prefix]) map[prefix] = {};
        map[prefix][idx] = parsed;
    });
    var btnIndex = 0;
    document.querySelectorAll('.button-item').forEach(function (item) {
        var type = getTipoBotaoItem(item);
        if (type === 'URL') {
            var extra = item.querySelector('.btn-extra-input')?.value?.trim() || '';
            var campoSel = item.querySelector('.btn-campo-select');
            if (/\{\{\d+\}\}/.test(extra) && campoSel && campoSel.value) {
                var parsedBtn = parseCampoSelectValue(campoSel.value);
                if (parsedBtn != null) {
                    var btnMap = { index: btnIndex, type: 'url' };
                    if (typeof parsedBtn === 'string') {
                        btnMap.campoPadrao = parsedBtn;
                    } else {
                        btnMap.campoId = parsedBtn;
                    }
                    map.buttons.push(btnMap);
                }
            }
        } else if (type === 'QUICK_REPLY') {
            var payload = item.querySelector('.btn-payload-input')?.value?.trim();
            if (payload) {
                map.buttons.push({ index: btnIndex, type: 'quick_reply', payload: payload });
            }
        }
        btnIndex++;
    });
    if (headerMediaPublicUrl) {
        map.headerMidia = {
            type: (headerMediaFormat || 'IMAGE').toLowerCase(),
            link: headerMediaPublicUrl
        };
    }
    return map;
}

async function salvarVariaveisCamposNoTemplate(templateId, variaveisCampos, componentsList) {
    if (!templateId || !window.supabase) return;
    var blob = {
        componentes: componentsList || [],
        variaveisCampos: variaveisCampos || {}
    };
    await window.supabase
        .from('SAAS_Templates_Meta')
        .update({ componentes: blob })
        .eq('id', templateId);
}

let exampleCache = {};
function getStoredExample(prefix, index) {
    return exampleCache[prefix + '_' + index] || '';
}
function setStoredExample(prefix, index, value) {
    exampleCache[prefix + '_' + index] = value;
}

function getHeaderMode() {
    const checked = document.querySelector('input[name="headerMode"]:checked');
    return checked ? checked.value : 'none';
}

function getCategory() {
    var el = document.getElementById('categorySelect');
    return el ? el.value : 'MARKETING';
}

function getHeaderMediaType() {
    var checked = document.querySelector('input[name="headerMediaType"]:checked');
    return checked ? checked.value : 'IMAGE';
}

function atualizarHeaderModeUI() {
    var mode = getHeaderMode();
    document.getElementById('headerTextBlock').style.display = mode === 'text' ? 'block' : 'none';
    document.getElementById('headerMediaBlock').style.display = mode === 'media' ? 'block' : 'none';
    if (mode !== 'media' && !_suppressLimparHeaderMidia) {
        limparHeaderMidia(true);
    }
    atualizarPreview();
}

function atualizarMediaTypeUI() {
    headerMediaFormat = getHeaderMediaType();
    var label = document.getElementById('mediaUploadLabel');
    var hint = document.getElementById('mediaUploadHint');
    var fileInput = document.getElementById('headerMediaFile');
    if (!label || !hint || !fileInput) return;
    if (headerMediaFormat === 'IMAGE') {
        label.textContent = 'Clique para enviar imagem';
        hint.textContent = 'JPG ou PNG, até 5 MB';
        fileInput.accept = 'image/jpeg,image/png';
    } else if (headerMediaFormat === 'VIDEO') {
        label.textContent = 'Clique para enviar vídeo';
        hint.textContent = 'MP4, até 16 MB';
        fileInput.accept = 'video/mp4';
    } else {
        label.textContent = 'Clique para enviar documento';
        hint.textContent = 'PDF, até 5 MB';
        fileInput.accept = 'application/pdf';
    }
    if (!_suppressLimparHeaderMidia) {
        limparHeaderMidia(false);
    }
}

function limparHeaderMidia(limparPreview) {
    headerMediaPublicUrl = null;
    headerMediaFileName = '';
    if (headerMediaPreviewUrl) {
        URL.revokeObjectURL(headerMediaPreviewUrl);
        headerMediaPreviewUrl = null;
    }
    var fileInput = document.getElementById('headerMediaFile');
    if (fileInput) fileInput.value = '';
    var box = document.getElementById('mediaUploadBox');
    if (box) box.classList.remove('has-file', 'uploading');
    var status = document.getElementById('mediaUploadStatus');
    if (status) { status.textContent = ''; status.className = 'media-status'; }
    if (limparPreview !== false) {
        var prev = document.getElementById('mediaPreviewContainer');
        if (prev) prev.innerHTML = '';
        atualizarPreview();
    }
}

async function uploadHeaderMidia(file) {
    var box = document.getElementById('mediaUploadBox');
    var status = document.getElementById('mediaUploadStatus');
    headerMediaUploading = true;
    if (box) box.classList.add('uploading');
    if (status) { status.textContent = 'Fazendo upload...'; status.className = 'media-status'; }

    var originalFileName = file.name;
    var formData = new FormData();
    formData.append('file', file, originalFileName);
    formData.append('originalFileName', originalFileName);

    try {
        var res = await fetch('__HUB_BACK_URL__/uploadmedia', {
            method: 'POST',
            body: formData
        });
        var responseText = await res.text();
        if (!res.ok) {
            throw new Error('Erro no upload: ' + res.status + ' - ' + responseText);
        }
        var data;
        try {
            data = JSON.parse(responseText);
        } catch (e) {
            throw new Error('Resposta inválida do servidor');
        }
        var link = data.link || data.url || data.publicUrl || null;
        if (!link) throw new Error('Link da mídia não retornado pelo servidor');

        headerMediaPublicUrl = link;
        headerMediaFileName = file.name;
        if (box) box.classList.add('has-file');
        if (status) { status.textContent = '✓ Mídia enviada com sucesso'; status.className = 'media-status ok'; }
        renderMediaPreviewLocal(file);
        atualizarPreview();
    } catch (err) {
        headerMediaPublicUrl = null;
        if (box) box.classList.remove('has-file');
        var prev = document.getElementById('mediaPreviewContainer');
        if (prev) prev.innerHTML = '';
        if (status) { status.textContent = '✗ ' + (err.message || 'Erro no upload'); status.className = 'media-status err'; }
        showToast(err.message || 'Erro ao enviar mídia', 'error');
    } finally {
        headerMediaUploading = false;
        if (box) box.classList.remove('uploading');
    }
}

function renderMediaPreviewLocal(file) {
    var container = document.getElementById('mediaPreviewContainer');
    if (!container) return;
    if (headerMediaPreviewUrl) URL.revokeObjectURL(headerMediaPreviewUrl);
    headerMediaPreviewUrl = URL.createObjectURL(file);
    if (headerMediaFormat === 'IMAGE') {
        container.innerHTML = '<img class="media-preview" src="' + headerMediaPreviewUrl + '" alt="Preview">';
    } else if (headerMediaFormat === 'VIDEO') {
        container.innerHTML = '<video class="media-preview" src="' + headerMediaPreviewUrl + '" controls></video>';
    } else {
        container.innerHTML = '<div class="media-preview-doc">📄 ' + file.name + '</div>';
    }
}

function onHeaderMediaFileSelected(input) {
    var file = input.files && input.files[0];
    if (!file) return;
    var maxBytes = headerMediaFormat === 'VIDEO' ? 16 * 1024 * 1024 : 5 * 1024 * 1024;
    if (file.size > maxBytes) {
        showToast('Arquivo muito grande para o tipo selecionado', 'error');
        input.value = '';
        return;
    }
    renderMediaPreviewLocal(file);
    uploadHeaderMidia(file);
}

function proximoIndiceVariavel(texto) {
    var indices = extrairIndicesVariaveis(texto || '');
    if (!indices.length) return 1;
    return Math.max.apply(null, indices) + 1;
}

function inserirVariavel(fieldId) {
    var el = document.getElementById(fieldId);
    if (!el) return;
    var token = tokenVariavel(proximoIndiceVariavel(el.value));
    var start = el.selectionStart != null ? el.selectionStart : el.value.length;
    var end = el.selectionEnd != null ? el.selectionEnd : el.value.length;
    var val = el.value;
    el.value = val.substring(0, start) + token + val.substring(end);
    var pos = start + token.length;
    if (el.setSelectionRange) el.setSelectionRange(pos, pos);
    el.focus();
    if (fieldId === 'bodyText') {
        renderVarExamples('bodyVarsGrid', el.value, 'body');
        validarCampoBody();
    } else if (fieldId === 'headerText') {
        renderVarExamples('headerVarsGrid', el.value, 'header');
    }
    atualizarContadores();
    atualizarPreview();
}

var nameWarnTimeout = null;

function sanitizarNomeTemplate(raw) {
    var hadInvalid = false;
    var result = '';
    for (var i = 0; i < raw.length; i++) {
        var c = raw[i];
        if (c === ' ') {
            result += '_';
        } else if (c >= 'A' && c <= 'Z') {
            result += c.toLowerCase();
        } else if ((c >= 'a' && c <= 'z') || (c >= '0' && c <= '9') || c === '_') {
            result += c;
        } else {
            hadInvalid = true;
        }
    }
    return { value: result, hadInvalid: hadInvalid };
}

function mostrarAvisoNome(msg) {
    var input = document.getElementById('templateName');
    var fb = document.getElementById('nameFeedback');
    if (!input || !fb) return;
    fb.textContent = msg;
    fb.className = 'field-feedback err';
    fb.dataset.fromInput = '1';
    input.classList.add('invalid');
    clearTimeout(nameWarnTimeout);
    nameWarnTimeout = setTimeout(function () {
        if (fb.dataset.fromInput && validarNome(input.value.trim())) {
            fb.textContent = '';
            fb.className = 'field-feedback';
            fb.removeAttribute('data-from-input');
            input.classList.remove('invalid');
        }
    }, 3000);
}

function processarInputNomeTemplate(input) {
    var parsed = sanitizarNomeTemplate(input.value);
    if (parsed.value !== input.value) {
        input.value = parsed.value;
    }
    if (parsed.hadInvalid) {
        mostrarAvisoNome('Caractere não permitido. Use apenas letras, números e _');
    } else {
        var fb = document.getElementById('nameFeedback');
        if (fb && fb.dataset.fromInput) {
            fb.textContent = '';
            fb.className = 'field-feedback';
            fb.removeAttribute('data-from-input');
            input.classList.remove('invalid');
        }
    }
}

function validarCampoBody() {
    var input = document.getElementById('bodyText');
    var fb = document.getElementById('bodyFeedback');
    if (!input || !fb) return false;
    var val = input.value.trim();
    if (!val) {
        fb.textContent = '';
        fb.className = 'field-feedback';
        input.classList.remove('invalid');
        return false;
    }
    if (textoComecaOuTerminaComVariavel(val)) {
        fb.textContent = '✗ Não pode começar/terminar só com variável';
        fb.className = 'field-feedback err';
        input.classList.add('invalid');
        return false;
    }
    fb.textContent = '✓ Corpo válido';
    fb.className = 'field-feedback ok';
    input.classList.remove('invalid');
    return true;
}

function validarCampoFooter() {
    var input = document.getElementById('footerText');
    var fb = document.getElementById('footerFeedback');
    if (!input || !fb) return true;
    var val = input.value.trim();
    if (!val) {
        fb.textContent = '';
        fb.className = 'field-feedback';
        input.classList.remove('invalid');
        return true;
    }
    if (/\{\{\d+\}\}/.test(val)) {
        fb.textContent = '✗ Rodapé não aceita variáveis';
        fb.className = 'field-feedback err';
        input.classList.add('invalid');
        return false;
    }
    fb.textContent = '✓ Rodapé válido';
    fb.className = 'field-feedback ok';
    input.classList.remove('invalid');
    return true;
}

function atualizarContadores() {
    function setCounter(id, el, max) {
        var counter = document.getElementById(id);
        if (!counter || !el) return;
        var len = el.value.length;
        counter.textContent = len + '/' + max;
        counter.className = 'char-counter' + (len > max * 0.9 ? (len >= max ? ' err' : ' warn') : '');
    }
    setCounter('bodyCharCounter', document.getElementById('bodyText'), 1024);
    setCounter('footerCharCounter', document.getElementById('footerText'), 60);
    setCounter('headerCharCounter', document.getElementById('headerText'), 60);
}

function getNomeConexaoSelecionada() {
    var select = document.getElementById('conexaoSelect');
    if (!select || !select.value) return 'Conexão API Oficial';
    var opt = select.options[select.selectedIndex];
    return opt ? opt.textContent.split(' · ')[0] : 'Conexão API Oficial';
}

function aplicarTextoComExemplos(texto, prefix) {
    if (!texto) return '';
    return texto.replace(/\{\{(\d+)\}\}/g, function (_, n) {
        const input = document.querySelector('.var-example[data-prefix="' + prefix + '"][data-index="' + n + '"]');
        const val = input?.value?.trim();
        return val || tokenVariavel(n);
    });
}

function atualizarEditorHeader() {
    var nameInput = document.getElementById('templateName');
    var langSelect = document.getElementById('templateLanguage');
    var name = nameInput && nameInput.value.trim() ? nameInput.value.trim() : 'nome_do_template';
    var lang = langSelect ? langSelect.value : 'pt_BR';
    var langLabel = LANGUAGE_LABELS[lang] || lang;
    var titleEl = document.getElementById('editorTemplateTitle');
    var langEl = document.getElementById('editorLanguageLabel');
    var chipEl = document.getElementById('languageChip');
    if (titleEl) titleEl.textContent = name;
    if (langEl) langEl.textContent = langLabel;
    if (chipEl) chipEl.textContent = langLabel;
}

function atualizarPreview() {
    atualizarEditorHeader();

    const contactEl = document.getElementById('previewContact');
    const avatarEl = document.getElementById('previewAvatar');
    var nomeConexao = getNomeConexaoSelecionada();
    if (contactEl) contactEl.textContent = nomeConexao;
    if (avatarEl) avatarEl.textContent = (nomeConexao.charAt(0) || 'W').toUpperCase();

    const headerMode = getHeaderMode();
    const headerEl = document.getElementById('previewHeader');
    const headerMediaEl = document.getElementById('previewHeaderMedia');
    const bodyEl = document.getElementById('previewBody');
    const footerEl = document.getElementById('previewFooter');
    const buttonsEl = document.getElementById('previewButtons');
    const timeEl = document.getElementById('previewTime');

    if (headerMediaEl) {
        headerMediaEl.style.display = 'none';
        headerMediaEl.innerHTML = '';
    }
    if (headerMode === 'media' && (headerMediaPreviewUrl || headerMediaPublicUrl)) {
        headerEl.style.display = 'none';
        if (headerMediaEl) {
            headerMediaEl.style.display = 'block';
            var mediaSrc = headerMediaPreviewUrl || headerMediaPublicUrl;
            if (headerMediaFormat === 'IMAGE') {
                headerMediaEl.innerHTML = '<img src="' + mediaSrc + '" alt="Header">';
            } else if (headerMediaFormat === 'VIDEO') {
                headerMediaEl.innerHTML = '<video src="' + mediaSrc + '" controls></video>';
            } else {
                headerMediaEl.innerHTML = '<div class="wa-header-media-doc">📄 ' + (headerMediaFileName || 'Documento') + '</div>';
            }
        }
    } else if (headerMode === 'text') {
        const ht = document.getElementById('headerText').value.trim();
        if (ht) {
            headerEl.style.display = 'block';
            headerEl.textContent = aplicarTextoComExemplos(ht, 'header');
        } else {
            headerEl.style.display = 'none';
        }
    } else {
        headerEl.style.display = 'none';
    }

    const body = document.getElementById('bodyText').value.trim();
    bodyEl.textContent = body ? aplicarTextoComExemplos(body, 'body') : 'Digite a mensagem para ver o preview...';

    var bodyPreviewEl = document.getElementById('editorBodyPreview');
    if (bodyPreviewEl) {
        bodyPreviewEl.textContent = body ? aplicarTextoComExemplos(body, 'body') : '';
    }

    const footer = document.getElementById('footerText').value.trim();
    if (footer) {
        footerEl.style.display = 'block';
        footerEl.textContent = footer;
    } else {
        footerEl.style.display = 'none';
    }

    const now = new Date();
    timeEl.textContent = now.getHours().toString().padStart(2, '0') + ':' + now.getMinutes().toString().padStart(2, '0');

    buttonsEl.innerHTML = '';
    document.querySelectorAll('.button-item').forEach(function (item) {
        const type = getTipoBotaoItem(item);
        const text = item.querySelector('.btn-text-input')?.value?.trim();
        if (!text) return;
        const div = document.createElement('div');
        div.className = 'wa-btn';
        var icon = '↩';
        if (type === 'URL') icon = '🔗';
        else if (type === 'PHONE_NUMBER') icon = '📞';
        div.innerHTML = '<span class="btn-icon">' + icon + '</span>' + text;
        buttonsEl.appendChild(div);
    });
}

function getButtonMode() {
    var checked = document.querySelector('input[name="buttonMode"]:checked');
    return checked ? checked.value : 'none';
}

function contarBotoesDetalhado() {
    var quick = 0, url = 0, phone = 0;
    document.querySelectorAll('.button-item').forEach(function (item) {
        var type = item.dataset.btnType || item.querySelector('.btn-type-select')?.value;
        if (type === 'QUICK_REPLY') quick++;
        else if (type === 'URL') url++;
        else if (type === 'PHONE_NUMBER') phone++;
    });
    return { quick: quick, url: url, phone: phone, total: quick + url + phone };
}

function atualizarModoBotoesUI() {
    var mode = getButtonMode();
    var editor = document.getElementById('buttonsEditor');
    if (editor) editor.style.display = mode === 'none' ? 'none' : 'block';
    atualizarLimiteBotoes();
    atualizarPreview();
}

function onButtonModeChange() {
    document.getElementById('buttonsList').innerHTML = '';
    buttonCounter = 0;
    atualizarModoBotoesUI();
    if (getButtonMode() === 'quick_reply') {
        criarBotaoItem();
    }
}

function atualizarLimiteBotoes() {
    var btnAdd = document.getElementById('btnAddButton');
    if (!btnAdd) return;
    var mode = getButtonMode();
    var c = contarBotoesDetalhado();
    var disabled = false;
    if (mode === 'quick_reply') {
        disabled = c.quick >= 3;
    } else if (mode === 'action') {
        disabled = c.total >= 3 || (c.url >= 2 && c.phone >= 1);
    } else {
        disabled = true;
    }
    btnAdd.disabled = disabled;
    document.querySelectorAll('.button-item .btn-type-select').forEach(function (sel) {
        var item = sel.closest('.button-item');
        if (!item) return;
        var urlOpt = sel.querySelector('option[value="URL"]');
        var phoneOpt = sel.querySelector('option[value="PHONE_NUMBER"]');
        var others = contarBotoesDetalhado();
        var thisType = sel.value;
        if (urlOpt) urlOpt.disabled = others.url >= 2 && thisType !== 'URL';
        if (phoneOpt) phoneOpt.disabled = others.phone >= 1 && thisType !== 'PHONE_NUMBER';
    });
}

function criarBotaoItem() {
    var mode = getButtonMode();
    if (mode === 'none') return;
    buttonCounter++;
    var id = buttonCounter;
    var div = document.createElement('div');
    div.className = 'button-item';
    div.dataset.id = id;
    if (mode === 'quick_reply') {
        div.dataset.btnType = 'QUICK_REPLY';
        div.innerHTML =
            '<div class="button-item-header"><span>Resposta rápida ' + id + '</span><button type="button" class="btn-remove" onclick="removerBotao(' + id + ')">Remover</button></div>' +
            '<div class="form-group"><label class="label-with-tip">Texto do botão<span class="help-tip" tabindex="0" role="button" aria-label="Ajuda" data-tip="O que aparece no botão (até 25 caracteres). Os botões não podem ter textos repetidos.">?</span></label><input type="text" class="btn-text-input" maxlength="25" placeholder="Sim" oninput="atualizarPreview()"></div>' +
            '<div class="form-group"><label class="label-with-tip">Payload (valor enviado ao clicar)<span class="help-tip" tabindex="0" role="button" aria-label="Ajuda" data-tip="Valor interno recebido quando o cliente toca no botão, usado para identificar a resposta em automações (ex.: quero_saber_mais). Opcional.">?</span></label><input type="text" class="btn-payload-input" maxlength="128" placeholder="quero_saber_mais"></div>';
    } else {
        var c = contarBotoesDetalhado();
        var defaultType = c.url < 2 ? 'URL' : 'PHONE_NUMBER';
        div.dataset.btnType = defaultType;
        div.innerHTML =
            '<div class="button-item-header"><span>Botão de ação ' + id + '</span><button type="button" class="btn-remove" onclick="removerBotao(' + id + ')">Remover</button></div>' +
            '<div class="form-row">' +
            '<div class="form-group"><label class="label-with-tip">Tipo<span class="help-tip" tabindex="0" role="button" aria-label="Ajuda" data-tip="URL: abre um link. Telefone: liga para o número informado.">?</span></label>' +
            '<select class="btn-type-select" onchange="onButtonTypeChange(' + id + ');atualizarLimiteBotoes();atualizarPreview();">' +
            '<option value="URL"' + (defaultType === 'URL' ? ' selected' : '') + '>URL</option>' +
            '<option value="PHONE_NUMBER"' + (defaultType === 'PHONE_NUMBER' ? ' selected' : '') + '>Telefone</option>' +
            '</select></div>' +
            '<div class="form-group"><label class="label-with-tip">Texto do botão<span class="help-tip" tabindex="0" role="button" aria-label="Ajuda" data-tip="O que aparece no botão (até 25 caracteres). Os botões não podem ter textos repetidos.">?</span></label><input type="text" class="btn-text-input" maxlength="25" placeholder="Ver site" oninput="atualizarPreview()"></div>' +
            '</div>' +
            '<div class="form-group btn-extra-field"><label class="label-with-tip"><span class="btn-extra-label">' + (defaultType === 'URL' ? 'URL' : 'Telefone (com DDI)') + '</span><span class="help-tip" tabindex="0" role="button" aria-label="Ajuda" data-tip="URL: endereço começando com https://. Para link dinâmico, coloque 1 variável no final (ex.: https://site.com/pedido/&#123;&#123;1&#125;&#125;) e escolha o campo do contato. Telefone: número com DDI, ex.: +5511999999999.">?</span></label>' +
            '<input type="text" class="btn-extra-input" placeholder="' + (defaultType === 'URL' ? 'https://exemplo.com/' + tokenVariavel(1) : '+5511999999999') + '" oninput="atualizarBtnCampoSelect(' + id + ')"></div>' +
            '<div class="form-group btn-campo-wrap" id="btnCampoWrap' + id + '" style="display:none;"><label class="label-with-tip">Campo do contato (parte dinâmica da URL)<span class="help-tip" tabindex="0" role="button" aria-label="Ajuda" data-tip="Campo do contato que substitui a variável da URL em cada disparo. Obrigatório quando a URL tem variável.">?</span></label>' +
            '<select class="btn-campo-select">' + buildCampoSelectOptions('') + '</select></div>';
    }
    document.getElementById('buttonsList').appendChild(div);
    atualizarLimiteBotoes();
}

function removerBotao(id) {
    var item = document.querySelector('.button-item[data-id="' + id + '"]');
    if (item) item.remove();
    atualizarLimiteBotoes();
    atualizarPreview();
}

function atualizarBtnCampoSelect(id) {
    var item = document.querySelector('.button-item[data-id="' + id + '"]');
    if (!item) return;
    var extra = item.querySelector('.btn-extra-input')?.value || '';
    var wrap = document.getElementById('btnCampoWrap' + id);
    if (!wrap) return;
    wrap.style.display = /\{\{\d+\}\}/.test(extra) ? 'block' : 'none';
}

function onButtonTypeChange(id) {
    var item = document.querySelector('.button-item[data-id="' + id + '"]');
    if (!item) return;
    var type = item.querySelector('.btn-type-select').value;
    item.dataset.btnType = type;
    var extra = item.querySelector('.btn-extra-field');
    var label = item.querySelector('.btn-extra-label');
    var input = item.querySelector('.btn-extra-input');
    if (type === 'URL') {
        extra.style.display = 'flex';
        label.textContent = 'URL';
        input.placeholder = 'https://exemplo.com/' + tokenVariavel(1);
    } else {
        extra.style.display = 'flex';
        label.textContent = 'Telefone (com DDI)';
        input.placeholder = '+5511999999999';
    }
}

function getTipoBotaoItem(item) {
    return item.dataset.btnType || item.querySelector('.btn-type-select')?.value;
}

function validarNome(name) {
    return /^[a-z0-9_]+$/.test(name);
}

function textoComecaOuTerminaComVariavel(texto) {
    const t = texto.trim();
    return /^\{\{\d+\}\}/.test(t) || /\{\{\d+\}\}$/.test(t);
}

function coletarExemplos(prefix) {
    const valores = {};
    document.querySelectorAll('.var-example[data-prefix="' + prefix + '"]').forEach(function (input) {
        const idx = parseInt(input.dataset.index, 10);
        valores[idx] = input.value.trim();
        setStoredExample(prefix, idx, input.value.trim());
    });
    return valores;
}

function montarComponents() {
    const components = [];
    const headerMode = getHeaderMode();

    if (headerMode === 'text') {
        const text = document.getElementById('headerText').value.trim();
        if (text) {
            const comp = { type: 'HEADER', format: 'TEXT', text: text };
            const indices = extrairIndicesVariaveis(text);
            if (indices.length) {
                const exemplos = coletarExemplos('header');
                comp.example = { header_text: indices.map(function (n) { return exemplos[n]; }) };
            }
            components.push(comp);
        }
    } else if (headerMode === 'media' && headerMediaPublicUrl) {
        components.push({
            type: 'HEADER',
            format: headerMediaFormat,
            example: {
                header_url: [headerMediaPublicUrl]
            }
        });
    }

    const bodyText = document.getElementById('bodyText').value.trim();
    const bodyComp = { type: 'BODY', text: bodyText };
    const bodyIndices = extrairIndicesVariaveis(bodyText);
    if (bodyIndices.length) {
        const exemplos = coletarExemplos('body');
        bodyComp.example = { body_text: [bodyIndices.map(function (n) { return exemplos[n]; })] };
    }
    components.push(bodyComp);

    const footer = document.getElementById('footerText').value.trim();
    if (footer) {
        components.push({ type: 'FOOTER', text: footer });
    }

    const buttons = [];
    const btnMode = getButtonMode();
    if (btnMode === 'none') {
        return components;
    }
    document.querySelectorAll('.button-item').forEach(function (item) {
        const type = getTipoBotaoItem(item);
        const text = item.querySelector('.btn-text-input').value.trim();
        const extra = item.querySelector('.btn-extra-input')?.value?.trim();
        if (!text) return;
        if (type === 'QUICK_REPLY') {
            buttons.push({ type: 'QUICK_REPLY', text: text });
        } else if (type === 'URL') {
            const btn = { type: 'URL', text: text, url: extra || '' };
            const urlVars = extrairIndicesVariaveis(extra);
            if (urlVars.length) {
                const exemploUrl = extra.replace(/\{\{\d+\}\}/g, 'promo');
                btn.example = [exemploUrl];
            }
            buttons.push(btn);
        } else if (type === 'PHONE_NUMBER') {
            buttons.push({ type: 'PHONE_NUMBER', text: text, phone_number: extra || '' });
        }
    });
    if (buttons.length) {
        components.push({ type: 'BUTTONS', buttons: buttons });
    }

    return components;
}

function initHelpTips() {
    var bubble = document.createElement('div');
    bubble.id = 'helpTipBubble';
    bubble.setAttribute('role', 'tooltip');
    document.body.appendChild(bubble);
    var ativo = null;
    function mostrar(el) {
        ativo = el;
        bubble.textContent = el.dataset.tip || '';
        bubble.classList.add('show');
        var r = el.getBoundingClientRect();
        var b = bubble.getBoundingClientRect();
        var left = Math.min(Math.max(8, r.left + r.width / 2 - b.width / 2), window.innerWidth - b.width - 8);
        var top = r.top - b.height - 8;
        if (top < 8) top = r.bottom + 8;
        bubble.style.left = left + 'px';
        bubble.style.top = top + 'px';
    }
    function esconder() {
        ativo = null;
        bubble.classList.remove('show');
    }
    document.addEventListener('mouseover', function (e) {
        var el = e.target.closest && e.target.closest('.help-tip');
        if (el) mostrar(el);
    });
    document.addEventListener('mouseout', function (e) {
        var el = e.target.closest && e.target.closest('.help-tip');
        if (el && el === ativo && document.activeElement !== el) esconder();
    });
    document.addEventListener('focusin', function (e) {
        if (e.target.classList && e.target.classList.contains('help-tip')) mostrar(e.target);
    });
    document.addEventListener('focusout', function (e) {
        if (e.target === ativo) esconder();
    });
    // Toque no ? (mobile) não deve marcar o radio/abrir o select do label
    document.addEventListener('click', function (e) {
        var el = e.target.closest && e.target.closest('.help-tip');
        if (!el) return;
        e.preventDefault();
        e.stopPropagation();
        if (ativo === el && bubble.classList.contains('show')) esconder();
        else { el.focus(); mostrar(el); }
    }, true);
    window.addEventListener('scroll', function () { if (ativo) mostrar(ativo); }, true);
}

function validarSequenciaVariaveis(texto, label) {
    var indices = extrairIndicesVariaveis(texto);
    for (var i = 0; i < indices.length; i++) {
        if (indices[i] !== i + 1) {
            return label + ': as variáveis devem ser sequenciais a partir de ' + tokenVariavel(1) +
                ' (encontrado ' + indices.map(tokenVariavel).join(', ') + ')';
        }
    }
    return null;
}

function validarVariaveis(texto, prefix, label, erros, marcar) {
    var errSeq = validarSequenciaVariaveis(texto, label);
    if (errSeq) erros.push(errSeq);
    extrairIndicesVariaveis(texto).forEach(function (n) {
        var ex = document.getElementById('var-' + prefix + '-' + n);
        var campo = document.getElementById('campo-' + prefix + '-' + n);
        if (ex && !ex.value.trim()) {
            erros.push(label + ': preencha o valor de exemplo da variável ' + tokenVariavel(n));
            marcar(ex);
        }
        if (campo && !campo.value) {
            erros.push(label + ': escolha o campo do contato da variável ' + tokenVariavel(n));
            marcar(campo);
        }
    });
}

function validarFormulario() {
    const erros = [];
    const invalidos = [];
    function marcar(el) {
        if (!el) return;
        el.classList.add('invalid');
        invalidos.push(el);
    }
    document.querySelectorAll('#formPanel .invalid').forEach(function (el) {
        if (el.id !== 'bodyText' && el.id !== 'footerText') el.classList.remove('invalid');
    });

    const conexaoId = document.getElementById('conexaoSelect').value;
    if (!conexaoId) { erros.push('Selecione uma conexão API Oficial'); marcar(document.getElementById('conexaoSelect')); }

    const nameEl = document.getElementById('templateName');
    const name = nameEl.value.trim();
    if (!name) { erros.push('Informe o nome do template'); marcar(nameEl); }
    else if (!validarNome(name)) { erros.push('Nome inválido: use apenas a-z, 0-9 e _ (sem espaços, acentos ou hífen)'); marcar(nameEl); }

    const category = getCategory();
    if (!['MARKETING', 'UTILITY'].includes(category)) {
        erros.push('Categoria inválida');
    }

    const headerMode = getHeaderMode();
    if (headerMode === 'text') {
        const htEl = document.getElementById('headerText');
        const ht = htEl.value.trim();
        if (!ht) {
            erros.push('Cabeçalho: digite o texto ou escolha "Sem cabeçalho"');
            marcar(htEl);
        } else {
            if (extrairIndicesVariaveis(ht).length > 1) {
                erros.push('Cabeçalho: use no máximo 1 variável');
                marcar(htEl);
            }
            validarVariaveis(ht, 'header', 'Cabeçalho', erros, marcar);
        }
    } else if (headerMode === 'media') {
        if (headerMediaUploading) erros.push('Aguarde o envio da mídia terminar');
        else if (!headerMediaPublicUrl) {
            erros.push('Cabeçalho: envie a mídia (imagem, vídeo ou documento) ou escolha "Sem cabeçalho"');
            marcar(document.getElementById('mediaUploadBox'));
        }
    }

    const bodyEl = document.getElementById('bodyText');
    const bodyText = bodyEl.value.trim();
    if (!bodyText) { erros.push('O corpo da mensagem é obrigatório'); marcar(bodyEl); }
    else {
        if (textoComecaOuTerminaComVariavel(bodyText)) {
            erros.push('O corpo não pode começar ou terminar com variável');
            marcar(bodyEl);
        }
        validarVariaveis(bodyText, 'body', 'Mensagem', erros, marcar);
    }

    const footerEl = document.getElementById('footerText');
    const footer = footerEl.value.trim();
    if (footer && /\{\{\d+\}\}/.test(footer)) {
        erros.push('O rodapé não pode conter variáveis');
        marcar(footerEl);
    }

    var btnMode = getButtonMode();
    var c = contarBotoesDetalhado();
    var totalItens = document.querySelectorAll('.button-item').length;
    if (btnMode === 'quick_reply') {
        if (totalItens < 1) erros.push('Botões: adicione pelo menos 1 resposta rápida ou escolha "Sem botões"');
        if (c.quick > 3) erros.push('Máximo de 3 botões de resposta rápida');
    } else if (btnMode === 'action') {
        if (totalItens < 1) erros.push('Botões: adicione pelo menos 1 botão de ação ou escolha "Sem botões"');
        if (c.url > 2) erros.push('Máximo de 2 botões URL');
        if (c.phone > 1) erros.push('Máximo de 1 botão de telefone');
        if (c.total > 3) erros.push('Máximo de 3 botões de ação no total');
    }

    var textosBotoes = {};
    document.querySelectorAll('.button-item').forEach(function (item, i) {
        const type = getTipoBotaoItem(item);
        const textEl = item.querySelector('.btn-text-input');
        const extraEl = item.querySelector('.btn-extra-input');
        const text = textEl.value.trim();
        const extra = extraEl ? extraEl.value.trim() : '';
        const rotulo = 'Botão ' + (i + 1);
        if (!text) { erros.push(rotulo + ': informe o texto'); marcar(textEl); }
        else {
            var chave = text.toLowerCase();
            if (textosBotoes[chave]) { erros.push(rotulo + ': já existe outro botão com o texto "' + text + '"'); marcar(textEl); }
            textosBotoes[chave] = true;
        }
        if (type === 'URL') {
            if (!extra) { erros.push(rotulo + ': informe a URL'); marcar(extraEl); return; }
            if (!/^https?:\/\/[^\s]+\.[^\s]+/i.test(extra)) {
                erros.push(rotulo + ': a URL deve começar com https:// e ser um endereço válido');
                marcar(extraEl);
            }
            var urlVars = extrairIndicesVariaveis(extra);
            var qtdVars = (extra.match(/\{\{\d+\}\}/g) || []).length;
            if (qtdVars > 1 || (urlVars.length && urlVars[0] !== 1)) {
                erros.push(rotulo + ': a URL aceita só 1 variável, ' + tokenVariavel(1));
                marcar(extraEl);
            } else if (qtdVars === 1 && !/\{\{1\}\}$/.test(extra)) {
                erros.push(rotulo + ': a variável deve ficar no final da URL');
                marcar(extraEl);
            }
            if (qtdVars) {
                var campoSel = item.querySelector('.btn-campo-select');
                if (campoSel && !campoSel.value) {
                    erros.push(rotulo + ': escolha o campo do contato da parte dinâmica da URL');
                    marcar(campoSel);
                }
            }
        } else if (type === 'PHONE_NUMBER') {
            if (!extra) { erros.push(rotulo + ': informe o telefone'); marcar(extraEl); }
            else if (!/^\+\d{8,15}$/.test(extra.replace(/[\s()-]/g, ''))) {
                erros.push(rotulo + ': telefone inválido, use DDI + DDD + número (ex.: +5511999999999)');
                marcar(extraEl);
            }
        }
    });

    if (invalidos.length) {
        var primeiro = invalidos[0];
        var tabForm = document.querySelector('.mobile-tab[data-tab="form"]');
        if (tabForm && tabForm.offsetParent && !tabForm.classList.contains('active')) tabForm.click();
        primeiro.scrollIntoView({ behavior: 'smooth', block: 'center' });
        if (primeiro.focus && primeiro.tagName !== 'DIV') primeiro.focus({ preventScroll: true });
    }

    return erros;
}

function exibirErroForm(msg) {
    const el = document.getElementById('formError');
    el.textContent = msg;
    el.style.display = 'block';
}
function exibirErrosForm(erros) {
    const el = document.getElementById('formError');
    el.innerHTML = '';
    var titulo = document.createElement('strong');
    titulo.textContent = 'Corrija antes de enviar:';
    var ul = document.createElement('ul');
    ul.className = 'form-error-list';
    erros.forEach(function (e) {
        var li = document.createElement('li');
        li.textContent = e;
        ul.appendChild(li);
    });
    el.appendChild(titulo);
    el.appendChild(ul);
    el.style.display = 'block';
}
function limparErroForm() {
    const el = document.getElementById('formError');
    el.style.display = 'none';
    el.textContent = '';
}

async function enviarTemplate() {
    if (modoVisualizacao) return;
    limparErroForm();
    const erros = validarFormulario();
    if (erros.length) {
        exibirErrosForm(erros);
        showToast(erros.length === 1 ? erros[0] : 'Faltam ' + erros.length + ' itens para corrigir no template', 'error');
        return;
    }

    const btn = document.getElementById('btnSubmit');
    const btnText = document.getElementById('btnSubmitText');
    btn.disabled = true;
    btn.classList.add('loading');
    btnText.innerHTML = '<span class="spinner"></span> Enviando...';

    const componentsList = montarComponents();
    const payload = {
        conexaoId: parseInt(document.getElementById('conexaoSelect').value, 10),
        name: document.getElementById('templateName').value.trim(),
        language: document.getElementById('templateLanguage').value || 'pt_BR',
        category: getCategory(),
        components: componentsList
    };
    if (getHeaderMode() === 'media' && headerMediaPublicUrl) {
        payload.headerMidia = {
            type: (headerMediaFormat || 'IMAGE').toLowerCase(),
            format: headerMediaFormat,
            link: headerMediaPublicUrl,
            fileName: headerMediaFileName || ''
        };
    }

    try {
        const url = getWebhookBaseUrl() + '/meta-criar-template';
        const res = await fetch(url, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
        });
        const data = await res.json().catch(function () { return {}; });

        if (!res.ok || data.ok === false) {
            const msg = data.error_user_msg || data.message || data.error || 'Falha ao criar template';
            throw new Error(msg);
        }

        lastSuccessConexaoId = data.conexaoId || payload.conexaoId;
        var templateId = data.templateId || data.id;
        var variaveisCampos = coletarVariaveisCampos();
        if (templateId) {
            await salvarVariaveisCamposNoTemplate(templateId, variaveisCampos, componentsList);
        }
        showToast('Template enviado para análise da Meta', 'success');
        navigateToPage(getWebhookBaseUrl() + '/configuracoes?aba=templates-api-oficial');
    } catch (err) {
        const msg = err.message || 'Erro ao enviar template';
        exibirErroForm(msg);
        showToast(msg, 'error');
    } finally {
        btn.disabled = false;
        btn.classList.remove('loading');
        btnText.textContent = 'Enviar para análise';
    }
}

function mostrarSucesso(data) {
    document.getElementById('formPanel').classList.add('hidden');
    document.getElementById('formPanel').style.display = 'none';
    const panel = document.getElementById('successPanel');
    panel.classList.add('visible');

    const status = (data.status || 'PENDING').toUpperCase();
    const statusEl = document.getElementById('successStatus');
    statusEl.textContent = status === 'PENDING' ? 'Em análise' : status;
    statusEl.className = 'status-badge pending';

    const details = [];
    if (data.nome) details.push('Nome: ' + data.nome);
    if (data.idioma) details.push('Idioma: ' + data.idioma);
    if (data.metaTemplateId) details.push('ID Meta: ' + data.metaTemplateId);
    if (data.templateId) details.push('ID local: ' + data.templateId);
    document.getElementById('successDetails').textContent = details.join(' · ');
}

function resetarFormulario() {
    document.getElementById('templateForm').reset();
    document.getElementById('categorySelect').value = 'MARKETING';
    document.querySelector('input[name="headerMode"][value="none"]').checked = true;
    document.querySelector('input[name="headerMediaType"][value="IMAGE"]').checked = true;
    document.getElementById('headerTextBlock').style.display = 'none';
    document.getElementById('headerMediaBlock').style.display = 'none';
    document.getElementById('headerVarsSection').style.display = 'none';
    document.getElementById('bodyVarsSection').style.display = 'none';
    document.querySelector('input[name="buttonMode"][value="none"]').checked = true;
    document.getElementById('buttonsList').innerHTML = '';
    document.getElementById('buttonsEditor').style.display = 'none';
    document.getElementById('headerVarsGrid').innerHTML = '';
    document.getElementById('bodyVarsGrid').innerHTML = '';
    buttonCounter = 0;
    exampleCache = {};
    limparHeaderMidia(true);
    limparErroForm();
    ['nameFeedback', 'bodyFeedback', 'footerFeedback'].forEach(function (id) {
        var el = document.getElementById(id);
        if (el) { el.textContent = ''; el.className = 'field-feedback'; }
    });
    atualizarMediaTypeUI();
    atualizarModoBotoesUI();
    atualizarContadores();
    atualizarPreview();
    document.getElementById('successPanel').classList.remove('visible');
    document.getElementById('formPanel').classList.remove('hidden', 'show-preview');
    document.getElementById('formPanel').style.display = '';
    document.querySelectorAll('.mobile-tab').forEach(function (t, i) {
        t.classList.toggle('active', i === 0);
    });
}

function formatStatusTemplateVisualizacao(status) {
    var s = (status || 'PENDING').toUpperCase();
    var labels = {
        APPROVED: 'Aprovado',
        PENDING: 'Em análise',
        REJECTED: 'Rejeitado',
        PAUSED: 'Pausado',
        DISABLED: 'Desabilitado',
        IN_APPEAL: 'Em recurso',
        LIMIT_EXCEEDED: 'Limite excedido'
    };
    var classes = { APPROVED: 'approved', PENDING: 'pending', REJECTED: 'rejected' };
    return { label: labels[s] || status || '—', cls: classes[s] || 'other' };
}

function parseJsonFieldTemplateView(value, fallback) {
    var cur = value;
    var guard = 0;
    while (typeof cur === 'string' && guard < 6) {
        try {
            cur = JSON.parse(cur);
        } catch (e) {
            return fallback;
        }
        guard++;
    }
    return cur == null ? fallback : cur;
}

function extractComponentsListTemplateView(parsed) {
    if (!parsed) return [];
    if (Array.isArray(parsed)) return parsed;
    if (typeof parsed !== 'object') return [];
    if (Array.isArray(parsed.componentes)) return parsed.componentes;
    if (typeof parsed.componentes === 'string') {
        return extractComponentsListTemplateView(parseJsonFieldTemplateView(parsed.componentes, null));
    }
    if (Array.isArray(parsed.components)) return parsed.components;
    if (typeof parsed.components === 'string') {
        return extractComponentsListTemplateView(parseJsonFieldTemplateView(parsed.components, null));
    }
    return [];
}

function unwrapTemplateBlobView(raw) {
    var parsed = parseJsonFieldTemplateView(raw, null);
    var guard = 0;
    while (parsed && typeof parsed === 'object' && guard < 8) {
        var list = extractComponentsListTemplateView(parsed);
        if (list.length) {
            var vc = parsed.variaveisCampos;
            if (typeof vc === 'string') {
                vc = parseJsonFieldTemplateView(vc, {});
            }
            return {
                componentsList: list,
                variaveisCampos: vc && typeof vc === 'object' && !Array.isArray(vc) ? vc : {}
            };
        }
        if (typeof parsed.componentes === 'string') {
            parsed = parseJsonFieldTemplateView(parsed.componentes, null);
            guard++;
            continue;
        }
        if (typeof parsed.components === 'string') {
            parsed = parseJsonFieldTemplateView(parsed.components, null);
            guard++;
            continue;
        }
        break;
    }
    return { componentsList: [], variaveisCampos: {} };
}

function normalizarRegistroTemplateView(tpl) {
    if (!tpl) return { componentsList: [], variaveisCampos: {} };
    var unwrapped = unwrapTemplateBlobView(tpl.componentes);
    var vcCol = parseTemplateVariaveisCamposView(tpl.variaveisCampos);
    var variaveisCampos = Object.keys(vcCol).length ? vcCol : unwrapped.variaveisCampos;
    if (Object.keys(vcCol).length && Object.keys(unwrapped.variaveisCampos).length) {
        variaveisCampos = Object.assign({}, unwrapped.variaveisCampos, vcCol);
    }
    return {
        componentsList: unwrapped.componentsList,
        variaveisCampos: variaveisCampos
    };
}

function parseTemplateComponentesView(componentes) {
    return unwrapTemplateBlobView(componentes).componentsList;
}

function parseTemplateVariaveisCamposView(variaveisCampos) {
    if (!variaveisCampos) return {};
    if (typeof variaveisCampos === 'object' && !Array.isArray(variaveisCampos)) return variaveisCampos;
    if (typeof variaveisCampos === 'string') {
        try {
            var p = JSON.parse(variaveisCampos);
            return p && typeof p === 'object' && !Array.isArray(p) ? p : {};
        } catch (e) { return {}; }
    }
    return {};
}

function mergeVariaveisCamposTemplate(tpl) {
    return normalizarRegistroTemplateView(tpl).variaveisCampos;
}

function getTemplateComponentByTypeView(componentsList, type) {
    var typeUp = String(type).toUpperCase();
    for (var i = 0; i < componentsList.length; i++) {
        if (String(componentsList[i].type || '').toUpperCase() === typeUp) return componentsList[i];
    }
    return null;
}

function extrairExemplosVariaveisView(comp) {
    var map = {};
    if (!comp || !comp.example) return map;
    var tipoUp = String(comp.type || '').toUpperCase();
    if (tipoUp === 'BODY' && Array.isArray(comp.example.body_text) && comp.example.body_text.length) {
        var row = comp.example.body_text[0];
        var indices = extrairIndicesVariaveis(comp.text || '');
        if (Array.isArray(row)) {
            indices.forEach(function (idx, i) {
                if (row[i] != null && String(row[i]).trim() !== '') map[String(idx)] = String(row[i]);
            });
        }
    }
    if (tipoUp === 'HEADER' && Array.isArray(comp.example.header_text)) {
        var indicesH = extrairIndicesVariaveis(comp.text || '');
        comp.example.header_text.forEach(function (val, i) {
            if (indicesH[i] != null && val != null && String(val).trim() !== '') {
                map[String(indicesH[i])] = String(val);
            }
        });
    }
    return map;
}

function extractTemplateHeaderMediaView(componentes, variaveisCampos) {
    var vc = parseTemplateVariaveisCamposView(variaveisCampos);
    if (vc.headerMidia && vc.headerMidia.link) return vc.headerMidia;
    var headerComp = getTemplateComponentByTypeView(parseTemplateComponentesView(componentes), 'HEADER');
    if (!headerComp) return null;
    var fmt = String(headerComp.format || '').toUpperCase();
    if (headerComp.example && Array.isArray(headerComp.example.header_url) && headerComp.example.header_url[0]) {
        return { type: fmt.toLowerCase(), link: headerComp.example.header_url[0] };
    }
    if (headerComp.link) return { type: fmt.toLowerCase(), link: headerComp.link };
    return null;
}

async function tentarBuscarComponentesTemplateNaMeta(tpl) {
    if (!tpl || !tpl.conexaoId) return null;
    try {
        var res = await fetch(getWebhookBaseUrl() + '/meta-obter-template', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                conexaoId: tpl.conexaoId,
                templateId: tpl.id,
                nome: tpl.nome,
                idioma: tpl.idioma,
                metaTemplateId: tpl.metaTemplateId || null
            })
        });
        var data = await res.json().catch(function () { return {}; });
        if (!res.ok || data.ok === false) return null;
        if (Array.isArray(data.components)) return data.components;
        if (Array.isArray(data.componentes)) return data.componentes;
        if (data.componentes && Array.isArray(data.componentes.componentes)) return data.componentes.componentes;
        if (data.data && Array.isArray(data.data.components)) return data.data.components;
        return null;
    } catch (e) {
        return null;
    }
}

function renderMediaPreviewFromUrl(media) {
    var container = document.getElementById('mediaPreviewContainer');
    if (!container || !media || !media.link) return;
    headerMediaFileName = media.type === 'document' ? 'Documento' : 'Mídia';
    var type = (media.type || 'image').toLowerCase();
    if (type === 'image') {
        container.innerHTML = '<img class="media-preview" src="' + media.link + '" alt="Preview">';
    } else if (type === 'video') {
        container.innerHTML = '<video class="media-preview" src="' + media.link + '" controls></video>';
    } else {
        container.innerHTML = '<div class="media-preview-doc">📄 Documento</div>';
    }
    var box = document.getElementById('mediaUploadBox');
    if (box) box.classList.add('has-file');
    var status = document.getElementById('mediaUploadStatus');
    if (status) { status.textContent = '✓ Mídia anexada'; status.className = 'media-status ok'; }
}

function aplicarVariaveisCamposNosSelects() {
    document.querySelectorAll('.var-campo-select').forEach(function (sel) {
        var prefix = sel.dataset.prefix;
        var idx = sel.dataset.index;
        var val = variaveisCamposCache[prefix] && variaveisCamposCache[prefix][idx];
        if (val != null) sel.value = String(val);
    });
}

function preencherBotoesTemplate(buttons, buttonsVc) {
    document.getElementById('buttonsList').innerHTML = '';
    buttonCounter = 0;
    if (!buttons || !buttons.length) return;
    var hasQuick = buttons.some(function (b) { return b.type === 'QUICK_REPLY'; });
    if (hasQuick) {
        document.querySelector('input[name="buttonMode"][value="quick_reply"]').checked = true;
    } else {
        document.querySelector('input[name="buttonMode"][value="action"]').checked = true;
    }
    atualizarModoBotoesUI();
    buttons.forEach(function (btn, idx) {
        criarBotaoItem();
        var item = document.querySelector('.button-item[data-id="' + buttonCounter + '"]');
        if (!item) return;
        var textInput = item.querySelector('.btn-text-input');
        if (textInput) textInput.value = btn.text || '';
        var type = btn.type || 'QUICK_REPLY';
        if (type === 'QUICK_REPLY') {
            var payloadInput = item.querySelector('.btn-payload-input');
            var vcEntry = (buttonsVc || []).find(function (b) { return b.index === idx && b.type === 'quick_reply'; });
            if (payloadInput && vcEntry) payloadInput.value = vcEntry.payload || '';
        } else {
            var typeSel = item.querySelector('.btn-type-select');
            if (typeSel) {
                typeSel.value = type;
                onButtonTypeChange(buttonCounter);
            }
            var extraInput = item.querySelector('.btn-extra-input');
            if (extraInput) extraInput.value = btn.url || btn.phone_number || '';
            if (type === 'URL') atualizarBtnCampoSelect(buttonCounter);
            var vcUrl = (buttonsVc || []).find(function (b) { return b.index === idx && b.type === 'url'; });
            if (vcUrl) {
                var campoSel = item.querySelector('.btn-campo-select');
                if (campoSel) campoSel.value = vcUrl.campoPadrao || String(vcUrl.campoId || '');
            }
        }
    });
    atualizarLimiteBotoes();
}

function preencherFormularioComTemplate(tpl) {
    _suppressLimparHeaderMidia = true;
    try {
        var norm = normalizarRegistroTemplateView(tpl);
        var componentsList = norm.componentsList;
        var vc = norm.variaveisCampos;
        variaveisCamposCache = {
            body: vc.body || {},
            header: vc.header || {}
        };

        document.getElementById('templateName').value = tpl.nome || '';
        document.getElementById('categorySelect').value = (tpl.categoria || 'MARKETING').toUpperCase();
        document.getElementById('templateLanguage').value = tpl.idioma || 'pt_BR';
        if (tpl.conexaoId) document.getElementById('conexaoSelect').value = String(tpl.conexaoId);

        var headerComp = getTemplateComponentByTypeView(componentsList, 'HEADER');
        if (headerComp) {
            var fmt = String(headerComp.format || 'TEXT').toUpperCase();
            if (fmt === 'TEXT') {
                document.querySelector('input[name="headerMode"][value="text"]').checked = true;
            } else if (['IMAGE', 'VIDEO', 'DOCUMENT'].indexOf(fmt) >= 0) {
                document.querySelector('input[name="headerMode"][value="media"]').checked = true;
                headerMediaFormat = fmt;
                var mediaRadio = document.querySelector('input[name="headerMediaType"][value="' + fmt + '"]');
                if (mediaRadio) mediaRadio.checked = true;
            }
        } else {
            document.querySelector('input[name="headerMode"][value="none"]').checked = true;
        }

        atualizarHeaderModeUI();
        atualizarMediaTypeUI();

        if (headerComp) {
            var headerFmt = String(headerComp.format || 'TEXT').toUpperCase();
            if (headerFmt === 'TEXT') {
                document.getElementById('headerText').value = headerComp.text || '';
                var headerEx = extrairExemplosVariaveisView(headerComp);
                Object.keys(headerEx).forEach(function (k) {
                    setStoredExample('header', parseInt(k, 10), headerEx[k]);
                });
            } else if (['IMAGE', 'VIDEO', 'DOCUMENT'].indexOf(headerFmt) >= 0) {
                var media = extractTemplateHeaderMediaView(tpl.componentes, vc);
                if (media && media.link) {
                    headerMediaPublicUrl = media.link;
                    renderMediaPreviewFromUrl(media);
                }
            }
        }

        var bodyComp = getTemplateComponentByTypeView(componentsList, 'BODY');
        if (bodyComp) {
            document.getElementById('bodyText').value = bodyComp.text || '';
            var bodyEx = extrairExemplosVariaveisView(bodyComp);
            Object.keys(bodyEx).forEach(function (k) {
                setStoredExample('body', parseInt(k, 10), bodyEx[k]);
            });
        }

        renderVarExamples('headerVarsGrid', document.getElementById('headerText').value, 'header');
        renderVarExamples('bodyVarsGrid', document.getElementById('bodyText').value, 'body');
        aplicarVariaveisCamposNosSelects();

        var footerComp = getTemplateComponentByTypeView(componentsList, 'FOOTER');
        document.getElementById('footerText').value = footerComp ? (footerComp.text || '') : '';

        var buttonsComp = getTemplateComponentByTypeView(componentsList, 'BUTTONS');
        if (buttonsComp && Array.isArray(buttonsComp.buttons) && buttonsComp.buttons.length) {
            preencherBotoesTemplate(buttonsComp.buttons, vc.buttons || []);
        } else {
            document.querySelector('input[name="buttonMode"][value="none"]').checked = true;
            document.getElementById('buttonsList').innerHTML = '';
            buttonCounter = 0;
            atualizarModoBotoesUI();
        }

        atualizarEditorHeader();
        atualizarContadores();
        atualizarPreview();
    } finally {
        _suppressLimparHeaderMidia = false;
    }
}

function aplicarModoVisualizacao(status) {
    modoVisualizacao = true;
    document.body.classList.add('view-only-mode');

    var banner = document.getElementById('viewOnlyBanner');
    if (banner) banner.style.display = 'block';

    var pageTitle = document.querySelector('.page-header h1');
    var pageDesc = document.querySelector('.page-header p');
    if (pageTitle) pageTitle.textContent = 'Visualizar template WhatsApp';
    if (pageDesc) pageDesc.textContent = 'Visualização somente leitura do template cadastrado.';

    var st = formatStatusTemplateVisualizacao(status);
    var statusEl = document.querySelector('.editor-status');
    if (statusEl) {
        statusEl.textContent = st.label;
        statusEl.className = 'editor-status ' + st.cls;
    }

    var btnSubmit = document.getElementById('btnSubmit');
    if (btnSubmit) btnSubmit.style.display = 'none';

    var cancelBtn = document.querySelector('.form-actions .btn-secondary');
    if (cancelBtn) cancelBtn.textContent = 'Voltar';

    var editTab = document.querySelector('.mobile-tab[data-tab="form"]');
    if (editTab) editTab.textContent = 'Detalhes';

    document.querySelectorAll('#templateForm input, #templateForm textarea, #templateForm select').forEach(function (el) {
        el.disabled = true;
    });
    document.querySelectorAll('.meta-panel input, .meta-panel select').forEach(function (el) {
        el.disabled = true;
    });
    document.querySelectorAll('input[name="headerMode"], input[name="headerMediaType"], input[name="buttonMode"]').forEach(function (el) {
        el.disabled = true;
    });

    var mediaBox = document.getElementById('mediaUploadBox');
    if (mediaBox) {
        mediaBox.style.pointerEvents = 'none';
        mediaBox.removeAttribute('onclick');
    }
}

/**
 * O conteúdo do template já aprovado não muda, mas os vínculos das variáveis com os
 * campos do contato (e a mídia do cabeçalho usada no envio) são do sistema e podem ser editados.
 */
function habilitarEdicaoVinculos() {
    var componentsList = normalizarRegistroTemplateView(templateVisualizacaoRegistro).componentsList;
    if (!componentsList.length) return;
    document.body.classList.add('vinculos-editaveis');
    document.querySelectorAll('.var-campo-select, .btn-campo-select, #headerMediaFile').forEach(function (el) {
        el.disabled = false;
    });
    var mediaBox = document.getElementById('mediaUploadBox');
    if (mediaBox) {
        mediaBox.onclick = function () { document.getElementById('headerMediaFile').click(); };
    }
    var banner = document.getElementById('viewOnlyBanner');
    if (banner) {
        banner.textContent = 'Modo visualização — o conteúdo do template não pode ser editado, mas você pode vincular as variáveis aos campos do contato e trocar a mídia do cabeçalho.';
    }
    var btn = document.getElementById('btnSalvarVinculos');
    if (btn) btn.style.display = '';
    document.querySelectorAll('.var-campo-select, .btn-campo-select').forEach(function (sel) {
        sel.addEventListener('change', marcarVinculosPendentes);
    });
    var pendentes = marcarVinculosPendentes();
    if (pendentes.length) {
        showToast('Vincule as variáveis destacadas aos campos do contato e clique em "Salvar vínculos".', 'error');
        pendentes[0].scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
}

/** Destaca os selects de variável sem campo; devolve a lista deles. */
function marcarVinculosPendentes() {
    var pendentes = [];
    document.querySelectorAll('.var-campo-select').forEach(function (sel) {
        var falta = !sel.value;
        sel.classList.toggle('pendente', falta);
        if (falta) pendentes.push(sel);
    });
    document.querySelectorAll('.button-item').forEach(function (item) {
        var sel = item.querySelector('.btn-campo-select');
        if (!sel) return;
        var extra = item.querySelector('.btn-extra-input')?.value || '';
        var falta = getTipoBotaoItem(item) === 'URL' && /\{\{\d+\}\}/.test(extra) && !sel.value;
        sel.classList.toggle('pendente', falta);
        if (falta) pendentes.push(sel);
    });
    return pendentes;
}

async function salvarVinculosTemplate() {
    var tpl = templateVisualizacaoRegistro;
    var btn = document.getElementById('btnSalvarVinculos');
    if (!tpl || !window.supabase || headerMediaUploading) return;
    var norm = normalizarRegistroTemplateView(tpl);
    var variaveisCampos = coletarVariaveisCampos();
    if (!variaveisCampos.headerMidia && norm.variaveisCampos.headerMidia) {
        variaveisCampos.headerMidia = norm.variaveisCampos.headerMidia;
    }
    if (btn) { btn.disabled = true; btn.textContent = 'Salvando...'; }
    try {
        // Grava nos dois lugares que o envio lê (blob em componentes e coluna variaveisCampos).
        var res = await window.supabase
            .from('SAAS_Templates_Meta')
            .update({
                componentes: { componentes: norm.componentsList, variaveisCampos: variaveisCampos },
                variaveisCampos: variaveisCampos
            })
            .eq('id', tpl.id);
        if (res.error) throw res.error;
        templateVisualizacaoRegistro = Object.assign({}, tpl, {
            componentes: { componentes: norm.componentsList, variaveisCampos: variaveisCampos },
            variaveisCampos: variaveisCampos
        });
        var pendentes = marcarVinculosPendentes();
        showToast(pendentes.length
            ? 'Vínculos salvos, mas ainda há variáveis sem campo.'
            : 'Vínculos salvos. O template já pode ser enviado.', pendentes.length ? 'error' : 'success');
    } catch (err) {
        showToast('Erro ao salvar vínculos: ' + (err.message || 'tente novamente'), 'error');
    } finally {
        if (btn) { btn.disabled = false; btn.textContent = 'Salvar vínculos'; }
    }
}

async function carregarTemplateVisualizacao(templateId, contaId) {
    if (!window.supabase) throw new Error('Supabase indisponível');
    var tid = parseInt(templateId, 10);
    if (!Number.isFinite(tid)) throw new Error('ID do template inválido');

    var res = await window.supabase
        .from('SAAS_Templates_Meta')
        .select('id, nome, idioma, categoria, status, componentes, variaveisCampos, conexaoId, metaTemplateId')
        .eq('id', tid)
        .maybeSingle();

    if (res.error) throw res.error;
    if (!res.data) throw new Error('Template não encontrado');

    var tplData = res.data;
    var norm = normalizarRegistroTemplateView(tplData);
    if (!norm.componentsList.length) {
        var remoto = await tentarBuscarComponentesTemplateNaMeta(tplData);
        if (remoto && remoto.length) {
            tplData = Object.assign({}, tplData, {
                componentes: {
                    componentes: remoto,
                    variaveisCampos: norm.variaveisCampos
                }
            });
        }
    }

    if (res.data.conexaoId) {
        var conexaoOk = conexoesApiOficial.some(function (c) { return String(c.id) === String(res.data.conexaoId); });
        if (!conexaoOk) {
            var check = await window.supabase
                .from('SAAS_Conexões')
                .select('id, NomeConexao, Telefone, apiOficial')
                .eq('id', res.data.conexaoId)
                .eq('contaId', contaId)
                .maybeSingle();
            if (check.data) {
                conexoesApiOficial.push(check.data);
                var select = document.getElementById('conexaoSelect');
                if (select && !select.querySelector('option[value="' + check.data.id + '"]')) {
                    var nome = check.data.NomeConexao || 'Conexão ' + check.data.id;
                    var tel = check.data.Telefone ? ' · ' + check.data.Telefone : '';
                    var opt = document.createElement('option');
                    opt.value = check.data.id;
                    opt.textContent = nome + tel;
                    select.appendChild(opt);
                }
            }
        }
    }

    templateVisualizacaoRegistro = tplData;
    preencherFormularioComTemplate(tplData);
    aplicarModoVisualizacao(tplData.status);
    habilitarEdicaoVinculos();

    if (!normalizarRegistroTemplateView(tplData).componentsList.length) {
        showToast('Conteúdo do template não encontrado no banco. Exibindo apenas metadados.', 'error');
    }

    var loading = document.getElementById('loadingConexoes');
    var empty = document.getElementById('emptyConexoes');
    var formPanel = document.getElementById('formPanel');
    if (loading) loading.style.display = 'none';
    if (empty) empty.style.display = 'none';
    if (formPanel) formPanel.style.display = '';
}

function cancelarFormulario() {
    navigateToPage(getWebhookBaseUrl() + '/configuracoes');
}

function initMobileTabs() {
    var panel = document.getElementById('formPanel');
    var tabs = document.querySelectorAll('.mobile-tab');
    tabs.forEach(function (tab) {
        tab.addEventListener('click', function () {
            tabs.forEach(function (t) { t.classList.remove('active'); });
            tab.classList.add('active');
            if (tab.dataset.tab === 'preview') {
                panel.classList.add('show-preview');
                atualizarPreview();
            } else {
                panel.classList.remove('show-preview');
            }
        });
    });
}

async function carregarConexoesApiOficial(contaId) {
    const loading = document.getElementById('loadingConexoes');
    const empty = document.getElementById('emptyConexoes');
    const formPanel = document.getElementById('formPanel');
    const select = document.getElementById('conexaoSelect');

    try {
        const { data, error } = await window.supabase
            .from('SAAS_Conexões')
            .select('id, NomeConexao, Telefone, apiOficial, waba_id')
            .eq('contaId', contaId)
            .eq('apiOficial', true)
            .order('created_at', { ascending: false });

        if (error) throw error;

        conexoesApiOficial = (data || []).filter(function (c) {
            return c.apiOficial === true || c.apiOficial === 'true';
        });

        loading.style.display = 'none';

        if (!conexoesApiOficial.length) {
            empty.style.display = 'block';
            return;
        }

        select.innerHTML = conexoesApiOficial.map(function (c) {
            const nome = c.NomeConexao || c.nome || 'Conexão ' + c.id;
            const tel = c.Telefone ? ' · ' + c.Telefone : '';
            return '<option value="' + c.id + '">' + nome + tel + '</option>';
        }).join('');

        const params = new URLSearchParams(window.location.search);
        const pre = params.get('conexaoId');
        if (pre && conexoesApiOficial.some(function (c) { return String(c.id) === pre; })) {
            select.value = pre;
        }

        formPanel.style.display = '';
        atualizarMediaTypeUI();
        atualizarContadores();
    } catch (err) {
        loading.style.display = 'none';
        loading.className = 'alert-box alert-error';
        loading.textContent = 'Erro ao carregar conexões: ' + (err.message || 'tente novamente');
    }
}

function initEventos() {
    initMobileTabs();

    document.getElementById('templateName').addEventListener('input', function (e) {
        processarInputNomeTemplate(e.target);
        atualizarEditorHeader();
    });

    document.getElementById('templateLanguage').addEventListener('change', function () {
        atualizarEditorHeader();
        atualizarPreview();
    });

    document.querySelectorAll('input[name="headerMode"]').forEach(function (radio) {
        radio.addEventListener('change', atualizarHeaderModeUI);
    });

    document.querySelectorAll('input[name="headerMediaType"]').forEach(function (radio) {
        radio.addEventListener('change', atualizarMediaTypeUI);
    });

    document.getElementById('headerMediaFile').addEventListener('change', function () {
        onHeaderMediaFileSelected(this);
    });

    document.getElementById('headerText').addEventListener('input', function () {
        renderVarExamples('headerVarsGrid', this.value, 'header');
        atualizarContadores();
        atualizarPreview();
    });

    document.getElementById('bodyText').addEventListener('input', function () {
        renderVarExamples('bodyVarsGrid', this.value, 'body');
        validarCampoBody();
        atualizarContadores();
        atualizarPreview();
    });

    document.getElementById('footerText').addEventListener('input', function () {
        validarCampoFooter();
        atualizarContadores();
        atualizarPreview();
    });

    document.addEventListener('input', function (e) {
        if (e.target.classList.contains('var-example')) {
            setStoredExample(e.target.dataset.prefix, parseInt(e.target.dataset.index, 10), e.target.value.trim());
            e.target.classList.remove('invalid');
            atualizarPreview();
        }
        if (e.target.classList.contains('invalid') && e.target.value.trim()) e.target.classList.remove('invalid');
    });

    document.addEventListener('change', function (e) {
        if (e.target.classList.contains('var-campo-select')) {
            var pfx = e.target.dataset.prefix;
            if (!variaveisCamposCache[pfx]) variaveisCamposCache[pfx] = {};
            variaveisCamposCache[pfx][e.target.dataset.index] = e.target.value;
        }
        if (e.target.tagName === 'SELECT' && e.target.value) e.target.classList.remove('invalid');
    });

    initHelpTips();

    document.querySelectorAll('input[name="buttonMode"]').forEach(function (radio) {
        radio.addEventListener('change', onButtonModeChange);
    });

    document.getElementById('btnAddButton').addEventListener('click', function () {
        criarBotaoItem();
        atualizarPreview();
    });

    document.getElementById('templateForm').addEventListener('submit', function (e) {
        e.preventDefault();
        enviarTemplate();
    });

    document.getElementById('btnVerTemplates').addEventListener('click', function () {
        const cid = lastSuccessConexaoId || document.getElementById('conexaoSelect').value;
        navigateToPage(getWebhookBaseUrl() + '/listar-templates?conexaoId=' + cid);
    });

    document.getElementById('btnNovoTemplate').addEventListener('click', resetarFormulario);

    document.getElementById('conexaoSelect').addEventListener('change', function () {
        if (getHeaderMode() === 'media' && headerMediaPublicUrl) {
            limparHeaderMidia(true);
        }
        atualizarPreview();
    });
}

function toggleMobileMenu() {
    const sidebar = document.querySelector('.sidebar');
    const overlay = document.getElementById('sidebarOverlay');
    if (sidebar.classList.contains('mobile-open')) closeMobileMenu();
    else {
        sidebar.classList.add('mobile-open');
        overlay.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
}
function closeMobileMenu() {
    document.querySelector('.sidebar')?.classList.remove('mobile-open');
    document.getElementById('sidebarOverlay')?.classList.remove('active');
    document.body.style.overflow = '';
}

function initDarkMode() {
    const isDark = getCookie('darkMode') === 'true';
    applyTheme(isDark);
    const toggle = document.getElementById('darkModeToggle');
    if (toggle) {
        toggle.checked = isDark;
        toggle.addEventListener('change', function () {
            applyTheme(this.checked);
            setCookie('darkMode', this.checked ? 'true' : 'false', 365);
        });
    }
}
function applyTheme(isDark) {
    const themeText = document.getElementById('themeToggleText');
    if (isDark) {
        document.body.classList.remove('light-mode');
        document.body.classList.add('dark-mode');
        if (themeText) themeText.textContent = 'Modo Escuro';
    } else {
        document.body.classList.remove('dark-mode');
        document.body.classList.add('light-mode');
        if (themeText) themeText.textContent = 'Modo Claro';
    }
}

document.addEventListener('DOMContentLoaded', async function () {
    try {
        initDarkMode();
        initEventos();
        carregarVersao();
        verificarMostrarMenuAdmin();

        const contaId = await checkAuth();
        if (!contaId) return;

        const params = new URLSearchParams(window.location.search);
        templateVisualizacaoId = params.get('templateId');

        await carregarConexoesApiOficial(contaId);
        await carregarCamposPersonalizados(contaId);

        if (templateVisualizacaoId) {
            await carregarTemplateVisualizacao(templateVisualizacaoId, contaId);
        } else {
            atualizarEditorHeader();
            atualizarMediaTypeUI();
            atualizarContadores();
            atualizarPreview();
        }
    } catch (err) {
        console.error('Erro ao inicializar página:', err);
        exibirErroInicial('Erro ao carregar a página: ' + (err.message || 'tente recarregar'));
    }
});
