import { exporNoWindow, documentoCarregando, documentoCarregado } from '@/nucleo/legado.js';
import { navigateToPage } from '@/nucleo/menu.js';

// Nomes globais do script antigo (usados em onclick="..." e por outros scripts da tela).
exporNoWindow({
    get dadosDisparo() { return dadosDisparo; }, set dadosDisparo(v) { dadosDisparo = v; },
    get chartArrayGlobal() { return chartArrayGlobal; }, set chartArrayGlobal(v) { chartArrayGlobal = v; },
    get isDisparoApiOficial() { return isDisparoApiOficial; }, set isDisparoApiOficial(v) { isDisparoApiOficial = v; },
    get disparoEstaCancelado() { return disparoEstaCancelado; }, set disparoEstaCancelado(v) { disparoEstaCancelado = v; },
    get idsConexoesDoDisparo() { return idsConexoesDoDisparo; }, set idsConexoesDoDisparo(v) { idsConexoesDoDisparo = v; },
    get disparoSemConexoesVinculadas() { return disparoSemConexoesVinculadas; }, set disparoSemConexoesVinculadas(v) { disparoSemConexoesVinculadas = v; },
    get extrairTemplateIdDeMensagem() { return extrairTemplateIdDeMensagem; }, set extrairTemplateIdDeMensagem(v) { extrairTemplateIdDeMensagem = v; },
    get extrairTemplateIdDoDisparo() { return extrairTemplateIdDoDisparo; }, set extrairTemplateIdDoDisparo(v) { extrairTemplateIdDoDisparo = v; },
    get carregarTemplateMeta() { return carregarTemplateMeta; }, set carregarTemplateMeta(v) { carregarTemplateMeta = v; },
    get prepararContextoApiOficial() { return prepararContextoApiOficial; }, set prepararContextoApiOficial(v) { prepararContextoApiOficial = v; },
    get resolverTextoMensagemApiOficial() { return resolverTextoMensagemApiOficial; }, set resolverTextoMensagemApiOficial(v) { resolverTextoMensagemApiOficial = v; },
    get extractTemplateBodyFromComponentes() { return extractTemplateBodyFromComponentes; }, set extractTemplateBodyFromComponentes(v) { extractTemplateBodyFromComponentes = v; },
    get parseTemplateComponentesDetalhes() { return parseTemplateComponentesDetalhes; }, set parseTemplateComponentesDetalhes(v) { parseTemplateComponentesDetalhes = v; },
    get getTemplateComponentByTypeDetalhes() { return getTemplateComponentByTypeDetalhes; }, set getTemplateComponentByTypeDetalhes(v) { getTemplateComponentByTypeDetalhes = v; },
    get parseTemplateVariaveisCamposDetalhes() { return parseTemplateVariaveisCamposDetalhes; }, set parseTemplateVariaveisCamposDetalhes(v) { parseTemplateVariaveisCamposDetalhes = v; },
    get extrairExemplosVariaveisTemplateDetalhes() { return extrairExemplosVariaveisTemplateDetalhes; }, set extrairExemplosVariaveisTemplateDetalhes(v) { extrairExemplosVariaveisTemplateDetalhes = v; },
    get aplicarVariaveisTemplatePreviewDetalhes() { return aplicarVariaveisTemplatePreviewDetalhes; }, set aplicarVariaveisTemplatePreviewDetalhes(v) { aplicarVariaveisTemplatePreviewDetalhes = v; },
    get extractTemplateHeaderMediaDetalhes() { return extractTemplateHeaderMediaDetalhes; }, set extractTemplateHeaderMediaDetalhes(v) { extractTemplateHeaderMediaDetalhes = v; },
    get buildTemplatePreviewModelDetalhes() { return buildTemplatePreviewModelDetalhes; }, set buildTemplatePreviewModelDetalhes(v) { buildTemplatePreviewModelDetalhes = v; },
    get criarPreviewTemplateApiOficial() { return criarPreviewTemplateApiOficial; }, set criarPreviewTemplateApiOficial(v) { criarPreviewTemplateApiOficial = v; },
    get atualizarBadgeApiOficial() { return atualizarBadgeApiOficial; }, set atualizarBadgeApiOficial(v) { atualizarBadgeApiOficial = v; },
    get mapGetMultiKey() { return mapGetMultiKey; }, set mapGetMultiKey(v) { mapGetMultiKey = v; },
    get mapSetMultiKeyRow() { return mapSetMultiKeyRow; }, set mapSetMultiKeyRow(v) { mapSetMultiKeyRow = v; },
    get labelFromConexaoRow() { return labelFromConexaoRow; }, set labelFromConexaoRow(v) { labelFromConexaoRow = v; },
    get preencherCacheNomesConexoes() { return preencherCacheNomesConexoes; }, set preencherCacheNomesConexoes(v) { preencherCacheNomesConexoes = v; },
    get mapSetMultiKeyString() { return mapSetMultiKeyString; }, set mapSetMultiKeyString(v) { mapSetMultiKeyString = v; },
    get preencherCacheConexoesDoDisparo() { return preencherCacheConexoesDoDisparo; }, set preencherCacheConexoesDoDisparo(v) { preencherCacheConexoesDoDisparo = v; },
    get aplicarNomesConexaoCacheNasLinhas() { return aplicarNomesConexaoCacheNasLinhas; }, set aplicarNomesConexaoCacheNasLinhas(v) { aplicarNomesConexaoCacheNasLinhas = v; },
    get textoMensagemNaLinhaHistorico() { return textoMensagemNaLinhaHistorico; }, set textoMensagemNaLinhaHistorico(v) { textoMensagemNaLinhaHistorico = v; },
    get previewMensagemHistoricoCelula() { return previewMensagemHistoricoCelula; }, set previewMensagemHistoricoCelula(v) { previewMensagemHistoricoCelula = v; },
    get textoConexaoUtilizadaNaLinha() { return textoConexaoUtilizadaNaLinha; }, set textoConexaoUtilizadaNaLinha(v) { textoConexaoUtilizadaNaLinha = v; },
    get normalizeDetailStatus() { return normalizeDetailStatus; }, set normalizeDetailStatus(v) { normalizeDetailStatus = v; },
    get mensagemPadraoDoDisparo() { return mensagemPadraoDoDisparo; }, set mensagemPadraoDoDisparo(v) { mensagemPadraoDoDisparo = v; },
    get mapEnrichedDetalhesParaTabelaLinhas() { return mapEnrichedDetalhesParaTabelaLinhas; }, set mapEnrichedDetalhesParaTabelaLinhas(v) { mapEnrichedDetalhesParaTabelaLinhas = v; },
    get mapChartNormParaLinhasTabela() { return mapChartNormParaLinhasTabela; }, set mapChartNormParaLinhasTabela(v) { mapChartNormParaLinhasTabela = v; },
    get aplicarResumoStatusNasLinhas() { return aplicarResumoStatusNasLinhas; }, set aplicarResumoStatusNasLinhas(v) { aplicarResumoStatusNasLinhas = v; },
    get mapContatoRowToDetalheLinha() { return mapContatoRowToDetalheLinha; }, set mapContatoRowToDetalheLinha(v) { mapContatoRowToDetalheLinha = v; },
    get fetchContatosPorEtiquetasDoDisparo() { return fetchContatosPorEtiquetasDoDisparo; }, set fetchContatosPorEtiquetasDoDisparo(v) { fetchContatosPorEtiquetasDoDisparo = v; },
    get extrairEmailDoContatoRow() { return extrairEmailDoContatoRow; }, set extrairEmailDoContatoRow(v) { extrairEmailDoContatoRow = v; },
    get enrichDetalhesRows() { return enrichDetalhesRows; }, set enrichDetalhesRows(v) { enrichDetalhesRows = v; },
    get fetchAllDetalhesRowsForDisparo() { return fetchAllDetalhesRowsForDisparo; }, set fetchAllDetalhesRowsForDisparo(v) { fetchAllDetalhesRowsForDisparo = v; },
    get atualizarCampaignStatusPill() { return atualizarCampaignStatusPill; }, set atualizarCampaignStatusPill(v) { atualizarCampaignStatusPill = v; },
    get setCookie() { return setCookie; }, set setCookie(v) { setCookie = v; },
    get getCookie() { return getCookie; }, set getCookie(v) { getCookie = v; },
    get getIdDisparo() { return getIdDisparo; }, set getIdDisparo(v) { getIdDisparo = v; },
    get statusBloqueado() { return statusBloqueado; }, set statusBloqueado(v) { statusBloqueado = v; },
    get obterUserIdComStatus() { return obterUserIdComStatus; }, set obterUserIdComStatus(v) { obterUserIdComStatus = v; },
    get getSecureUserId() { return getSecureUserId; }, set getSecureUserId(v) { getSecureUserId = v; },
    get logoutAndRedirectAcessoBloqueado() { return logoutAndRedirectAcessoBloqueado; }, set logoutAndRedirectAcessoBloqueado(v) { logoutAndRedirectAcessoBloqueado = v; },
    get carregarVersao() { return carregarVersao; }, set carregarVersao(v) { carregarVersao = v; },
    get checkAuth() { return checkAuth; }, set checkAuth(v) { checkAuth = v; },
    get navigateToPage() { return navigateToPage; },
    get logout() { return logout; }, set logout(v) { logout = v; },
    get fecharActionsMenu() { return fecharActionsMenu; }, set fecharActionsMenu(v) { fecharActionsMenu = v; },
    get toggleActionsMenu() { return toggleActionsMenu; }, set toggleActionsMenu(v) { toggleActionsMenu = v; },
    get atualizarAcoesDinamicas() { return atualizarAcoesDinamicas; }, set atualizarAcoesDinamicas(v) { atualizarAcoesDinamicas = v; },
    get pausarDisparo() { return pausarDisparo; }, set pausarDisparo(v) { pausarDisparo = v; },
    get retomarDisparo() { return retomarDisparo; }, set retomarDisparo(v) { retomarDisparo = v; },
    get excluirDisparo() { return excluirDisparo; }, set excluirDisparo(v) { excluirDisparo = v; },
    get hideLoading() { return hideLoading; }, set hideLoading(v) { hideLoading = v; },
    get showDashboard() { return showDashboard; }, set showDashboard(v) { showDashboard = v; },
    get criarGraficoStatus() { return criarGraficoStatus; }, set criarGraficoStatus(v) { criarGraficoStatus = v; },
    get criarGraficoHorario() { return criarGraficoHorario; }, set criarGraficoHorario(v) { criarGraficoHorario = v; },
    get carregarPaginaTabela() { return carregarPaginaTabela; }, set carregarPaginaTabela(v) { carregarPaginaTabela = v; },
    get aplicarFiltro() { return aplicarFiltro; }, set aplicarFiltro(v) { aplicarFiltro = v; },
    get atualizarInfoFiltro() { return atualizarInfoFiltro; }, set atualizarInfoFiltro(v) { atualizarInfoFiltro = v; },
    get getHistoricoLinhasFiltradosBusca() { return getHistoricoLinhasFiltradosBusca; }, set getHistoricoLinhasFiltradosBusca(v) { getHistoricoLinhasFiltradosBusca = v; },
    get atualizarHistoricoRodapeTexto() { return atualizarHistoricoRodapeTexto; }, set atualizarHistoricoRodapeTexto(v) { atualizarHistoricoRodapeTexto = v; },
    get onBuscaHistoricoEnviosInput() { return onBuscaHistoricoEnviosInput; }, set onBuscaHistoricoEnviosInput(v) { onBuscaHistoricoEnviosInput = v; },
    get irParaPagina() { return irParaPagina; }, set irParaPagina(v) { irParaPagina = v; },
    get paginaAnterior() { return paginaAnterior; }, set paginaAnterior(v) { paginaAnterior = v; },
    get proximaPagina() { return proximaPagina; }, set proximaPagina(v) { proximaPagina = v; },
    get atualizarPaginacao() { return atualizarPaginacao; }, set atualizarPaginacao(v) { atualizarPaginacao = v; },
    get inserirDadosDisparo() { return inserirDadosDisparo; }, set inserirDadosDisparo(v) { inserirDadosDisparo = v; },
    get formatarDiasSemana() { return formatarDiasSemana; }, set formatarDiasSemana(v) { formatarDiasSemana = v; },
    get extrairConexoesUnicas() { return extrairConexoesUnicas; }, set extrairConexoesUnicas(v) { extrairConexoesUnicas = v; },
    get formatarBrlCusto() { return formatarBrlCusto; }, set formatarBrlCusto(v) { formatarBrlCusto = v; },
    get formatarUsdCusto() { return formatarUsdCusto; }, set formatarUsdCusto(v) { formatarUsdCusto = v; },
    get carregarCustoDisparo() { return carregarCustoDisparo; }, set carregarCustoDisparo(v) { carregarCustoDisparo = v; },
    get preencherConfiguracoes() { return preencherConfiguracoes; }, set preencherConfiguracoes(v) { preencherConfiguracoes = v; },
    get sincronizarPrevisaoFinalizacaoIcone() { return sincronizarPrevisaoFinalizacaoIcone; }, set sincronizarPrevisaoFinalizacaoIcone(v) { sincronizarPrevisaoFinalizacaoIcone = v; },
    get calcularPrevisaoFinalizacao() { return calcularPrevisaoFinalizacao; }, set calcularPrevisaoFinalizacao(v) { calcularPrevisaoFinalizacao = v; },
    get normalizarMensagensDisparo() { return normalizarMensagensDisparo; }, set normalizarMensagensDisparo(v) { normalizarMensagensDisparo = v; },
    get escaparAttrUrl() { return escaparAttrUrl; }, set escaparAttrUrl(v) { escaparAttrUrl = v; },
    get escapeHtmlPreview() { return escapeHtmlPreview; }, set escapeHtmlPreview(v) { escapeHtmlPreview = v; },
    get formatPreviewVariableLabelDetalhes() { return formatPreviewVariableLabelDetalhes; }, set formatPreviewVariableLabelDetalhes(v) { formatPreviewVariableLabelDetalhes = v; },
    get aplicarVariaveisTempoNoTextoPreview() { return aplicarVariaveisTempoNoTextoPreview; }, set aplicarVariaveisTempoNoTextoPreview(v) { aplicarVariaveisTempoNoTextoPreview = v; },
    get criarPreviewMensagens() { return criarPreviewMensagens; }, set criarPreviewMensagens(v) { criarPreviewMensagens = v; },
    get determinarTipoMensagem() { return determinarTipoMensagem; }, set determinarTipoMensagem(v) { determinarTipoMensagem = v; },
    get traduzirTipoMensagem() { return traduzirTipoMensagem; }, set traduzirTipoMensagem(v) { traduzirTipoMensagem = v; },
    get renderizarTabelaDetalhes() { return renderizarTabelaDetalhes; }, set renderizarTabelaDetalhes(v) { renderizarTabelaDetalhes = v; },
    get escapeHtml() { return escapeHtml; }, set escapeHtml(v) { escapeHtml = v; },
    get limparJidWhatsApp() { return limparJidWhatsApp; }, set limparJidWhatsApp(v) { limparJidWhatsApp = v; },
    get formatarDataHoraRelativa() { return formatarDataHoraRelativa; }, set formatarDataHoraRelativa(v) { formatarDataHoraRelativa = v; },
    get atualizarTabela() { return atualizarTabela; }, set atualizarTabela(v) { atualizarTabela = v; },
    get formatarDataHora() { return formatarDataHora; }, set formatarDataHora(v) { formatarDataHora = v; },
    get abrirPopupExportar() { return abrirPopupExportar; }, set abrirPopupExportar(v) { abrirPopupExportar = v; },
    get fecharPopupExportar() { return fecharPopupExportar; }, set fecharPopupExportar(v) { fecharPopupExportar = v; },
    get escapeCSV() { return escapeCSV; }, set escapeCSV(v) { escapeCSV = v; },
    get exportarContatosDisparo() { return exportarContatosDisparo; }, set exportarContatosDisparo(v) { exportarContatosDisparo = v; },
    get exportarCSV() { return exportarCSV; }, set exportarCSV(v) { exportarCSV = v; },
    get buscarDetalhesDisparo() { return buscarDetalhesDisparo; }, set buscarDetalhesDisparo(v) { buscarDetalhesDisparo = v; },
    get carregarDetalhes() { return carregarDetalhes; }, set carregarDetalhes(v) { carregarDetalhes = v; },
    get voltarHistorico() { return voltarHistorico; }, set voltarHistorico(v) { voltarHistorico = v; },
    get abrirPopupConexoes() { return abrirPopupConexoes; }, set abrirPopupConexoes(v) { abrirPopupConexoes = v; },
    get fecharPopupConexoes() { return fecharPopupConexoes; }, set fecharPopupConexoes(v) { fecharPopupConexoes = v; },
    get verificarStatusConexao() { return verificarStatusConexao; }, set verificarStatusConexao(v) { verificarStatusConexao = v; },
    get carregarConexoesDisponiveis() { return carregarConexoesDisponiveis; }, set carregarConexoesDisponiveis(v) { carregarConexoesDisponiveis = v; },
    get renderizarConexoes() { return renderizarConexoes; }, set renderizarConexoes(v) { renderizarConexoes = v; },
    get updateConexaoStatus() { return updateConexaoStatus; }, set updateConexaoStatus(v) { updateConexaoStatus = v; },
    get toggleConexaoSelecao() { return toggleConexaoSelecao; }, set toggleConexaoSelecao(v) { toggleConexaoSelecao = v; },
    get atualizarBotaoConfirmar() { return atualizarBotaoConfirmar; }, set atualizarBotaoConfirmar(v) { atualizarBotaoConfirmar = v; },
    get vincularConexoes() { return vincularConexoes; }, set vincularConexoes(v) { vincularConexoes = v; },
    get confirmarAdicionarConexoes() { return confirmarAdicionarConexoes; }, set confirmarAdicionarConexoes(v) { confirmarAdicionarConexoes = v; },
    get inicializarPagina() { return inicializarPagina; }, set inicializarPagina(v) { inicializarPagina = v; },
});

// Enquanto este código roda, document.readyState é 'loading' (como no <script> do HTML antigo).
documentoCarregando();
// Variáveis globais
let secureUserId = null;
let idDisparo = null;
let charts = {};
let dadosDisparo = null;
let arrayMensagens = [];
let tempoVarsValues = {
    saudacao: '',
    hora: '',
    data: '',
    diadasemana: '',
    mes: '',
    nome: ''
};
let availableVariables = ['nome', 'saudacao', 'hora', 'data', 'diadasemana', 'mes'];

// Variáveis de paginação e filtros (tabela paginada no servidor)
let currentPage = 1;
let itemsPerPage = 10;
let totalDetalhesCount = 0;
let currentPageData = [];
let currentFilter = 'all';
let idDisparoAtual = null;
let userIdAtual = null;
let chartArrayGlobal = [];  // dados para re-renderizar gráficos ao trocar tema

/** Se false, paginação/filtro da tabela usam cache local (sem linhas visíveis em SAAS_Detalhes_Disparos). */
let detalhesTabelaUsaServidor = true;
let detalhesTabelaCacheCompleto = [];

/** Nome amigável da conexao por id (evita linha vazia quando Map falha por tipo de id ou RLS parcial). */
let conexaoNomesPorIdCache = new Map();

const META_LOGO_URL = 'https://upload.wikimedia.org/wikipedia/commons/0/05/Meta_Platforms_Inc._logo_%28cropped%29.svg';
let templateMetaPorId = new Map();
let disparoApiOficialAtivo = false;

function isDisparoApiOficial(disparo) {
    if (!disparo) return false;
    return disparo.apiOficial === true || String(disparo.TipoDisparo || '').toLowerCase() === 'apioficial';
}

function disparoEstaCancelado(disparo) {
    return String(disparo?.StatusDisparo || '').trim().toLowerCase() === 'cancelado';
}

function idsConexoesDoDisparo(disparo) {
    const raw = disparo?.idConexoes;
    if (raw == null || raw === '') return [];
    if (Array.isArray(raw)) {
        return raw.filter((x) => x != null && String(x).trim() !== '');
    }
    if (typeof raw === 'string') {
        const t = raw.trim();
        if (!t || t === '{}' || t === '[]') return [];
        try {
            const parsed = JSON.parse(t);
            if (Array.isArray(parsed)) {
                return parsed.filter((x) => x != null && String(x).trim() !== '');
            }
        } catch (_) { /* postgres array {1,2} */ }
        const inner = t.replace(/^[{[]|[}\]]$/g, '').trim();
        if (!inner) return [];
        return inner.split(',').map((s) => s.trim()).filter(Boolean);
    }
    return [];
}

function disparoSemConexoesVinculadas(disparo) {
    return idsConexoesDoDisparo(disparo).length === 0;
}

function extrairTemplateIdDeMensagem(val) {
    const t = String(val || '').trim();
    if (/^\d+$/.test(t)) return parseInt(t, 10);
    return null;
}

function extrairTemplateIdDoDisparo(disparo, linhas) {
    const msgs = normalizarMensagensDisparo(disparo && disparo.Mensagens);
    for (let i = 0; i < msgs.length; i++) {
        const m = msgs[i];
        const raw = typeof m === 'object' && m
            ? (m.templateId ?? m.template_id ?? m.idTemplate ?? m.text ?? m.Mensagem ?? m.mensagem)
            : m;
        const tid = extrairTemplateIdDeMensagem(raw);
        if (tid) return tid;
    }
    if (disparo) {
        const direct = extrairTemplateIdDeMensagem(
            disparo.templateId ?? disparo.template_id ?? disparo.idTemplate
        );
        if (direct) return direct;
    }
    if (!Array.isArray(linhas)) return null;
    for (let j = 0; j < linhas.length; j++) {
        const row = linhas[j];
        if (!row) continue;
        const tidLinha = extrairTemplateIdDeMensagem(row.Mensagem ?? row.mensagem);
        if (tidLinha) return tidLinha;
        let payload = row.Payload ?? row.payload;
        if (typeof payload === 'string') {
            try { payload = JSON.parse(payload); } catch (e) { payload = null; }
        }
        if (payload && typeof payload === 'object') {
            const tidPayload = extrairTemplateIdDeMensagem(
                payload.templateId ?? payload.template_id ?? payload.idTemplate
            );
            if (tidPayload) return tidPayload;
        }
    }
    return null;
}

async function carregarTemplateMeta(templateId) {
    if (!templateId || !window.supabase) return null;
    if (templateMetaPorId.has(templateId)) return templateMetaPorId.get(templateId);
    try {
        const { data, error } = await window.supabase
            .from('SAAS_Templates_Meta')
            .select('id, nome, categoria, componentes, variaveisCampos, idioma, status')
            .eq('id', templateId)
            .maybeSingle();
        if (!error && data) {
            templateMetaPorId.set(templateId, data);
            return data;
        }
    } catch (e) {
        console.warn('[detalhes] template meta:', e);
    }
    return null;
}

async function prepararContextoApiOficial(disparo, linhas) {
    disparoApiOficialAtivo = isDisparoApiOficial(disparo);
    if (!disparoApiOficialAtivo) return null;
    const tid = extrairTemplateIdDoDisparo(disparo, linhas);
    if (!tid) return null;
    return carregarTemplateMeta(tid);
}

function resolverTextoMensagemApiOficial(mensagemVal) {
    const tid = extrairTemplateIdDeMensagem(mensagemVal);
    if (!tid) return null;
    const tpl = templateMetaPorId.get(tid);
    if (tpl) {
        const body = extractTemplateBodyFromComponentes(tpl.componentes);
        if (body) return body;
        return 'Template: ' + (tpl.nome || ('#' + tid));
    }
    return 'Template #' + tid;
}

function extractTemplateBodyFromComponentes(componentes) {
    if (!componentes) return '';
    let comps = componentes;
    if (typeof comps === 'string') {
        try { comps = JSON.parse(comps); } catch (e) { return ''; }
    }
    if (comps && typeof comps === 'object' && !Array.isArray(comps)) {
        if (Array.isArray(comps.componentes)) comps = comps.componentes;
        else if (typeof comps.componentes === 'string') {
            try { comps = JSON.parse(comps.componentes); } catch (e) { return ''; }
        }
    }
    if (!Array.isArray(comps)) return '';
    const body = comps.find(function (c) { return String(c.type || '').toUpperCase() === 'BODY'; });
    return body && body.text ? String(body.text) : '';
}

function parseTemplateComponentesDetalhes(componentes) {
    if (!componentes) return [];
    if (Array.isArray(componentes)) return componentes;
    if (typeof componentes === 'string') {
        try { return parseTemplateComponentesDetalhes(JSON.parse(componentes)); } catch (e) { return []; }
    }
    if (typeof componentes === 'object') {
        if (Array.isArray(componentes.componentes)) return componentes.componentes;
        if (typeof componentes.componentes === 'string') {
            try { return parseTemplateComponentesDetalhes(JSON.parse(componentes.componentes)); } catch (e) { return []; }
        }
    }
    return [];
}

function getTemplateComponentByTypeDetalhes(componentes, type) {
    const list = parseTemplateComponentesDetalhes(componentes);
    const typeUp = String(type).toUpperCase();
    for (let i = 0; i < list.length; i++) {
        if (String(list[i].type || '').toUpperCase() === typeUp) return list[i];
    }
    return null;
}

function parseTemplateVariaveisCamposDetalhes(variaveisCampos) {
    if (!variaveisCampos) return {};
    if (typeof variaveisCampos === 'object' && !Array.isArray(variaveisCampos)) return variaveisCampos;
    if (typeof variaveisCampos === 'string') {
        try {
            const p = JSON.parse(variaveisCampos);
            return p && typeof p === 'object' && !Array.isArray(p) ? p : {};
        } catch (e) { return {}; }
    }
    return {};
}

function extrairExemplosVariaveisTemplateDetalhes(comp) {
    const map = {};
    if (!comp || !comp.example) return map;
    const tipoUp = String(comp.type || '').toUpperCase();
    if (tipoUp === 'BODY' && Array.isArray(comp.example.body_text) && comp.example.body_text.length) {
        const row = comp.example.body_text[0];
        const re = /\{\{(\d+)\}\}/g;
        let match;
        const indices = [];
        while ((match = re.exec(comp.text || '')) !== null) {
            const n = parseInt(match[1], 10);
            if (indices.indexOf(n) === -1) indices.push(n);
        }
        if (Array.isArray(row)) {
            indices.forEach(function (idx, i) {
                if (row[i] != null && String(row[i]).trim() !== '') map[String(idx)] = String(row[i]);
            });
        }
    }
    if (tipoUp === 'HEADER' && Array.isArray(comp.example.header_text)) {
        const reH = /\{\{(\d+)\}\}/g;
        let matchH;
        const indicesH = [];
        while ((matchH = reH.exec(comp.text || '')) !== null) {
            const n = parseInt(matchH[1], 10);
            if (indicesH.indexOf(n) === -1) indicesH.push(n);
        }
        comp.example.header_text.forEach(function (val, i) {
            if (indicesH[i] != null && val != null && String(val).trim() !== '') {
                map[String(indicesH[i])] = String(val);
            }
        });
    }
    return map;
}

function aplicarVariaveisTemplatePreviewDetalhes(texto, exemplosMap) {
    if (!texto) return '';
    const pill =
        'background: rgba(__HUB_COR_RGB__, 0.15); color: #__HUB_COR__; font-weight: 600; padding: 2px 6px; border-radius: 4px; border: 1px solid rgba(__HUB_COR_RGB__, 0.3); font-size: 0.85em;';
    return String(texto).replace(/\{\{(\d+)\}\}/g, function (_, num) {
        const val = exemplosMap && exemplosMap[String(num)];
        if (val != null && String(val).trim() !== '') {
            return '<span style="' + pill + '">' + escapeHtmlPreview(val) + '</span>';
        }
        return '<span style="' + pill + '">&lt;Variável ' + num + '&gt;</span>';
    });
}

function extractTemplateHeaderMediaDetalhes(componentes, variaveisCampos) {
    const vc = parseTemplateVariaveisCamposDetalhes(variaveisCampos);
    if (vc.headerMidia && vc.headerMidia.link) return vc.headerMidia;
    const headerComp = getTemplateComponentByTypeDetalhes(componentes, 'HEADER');
    if (!headerComp) return null;
    const fmt = String(headerComp.format || '').toUpperCase();
    if (['IMAGE', 'VIDEO', 'DOCUMENT'].indexOf(fmt) >= 0 && headerComp.link) {
        return { type: fmt.toLowerCase(), link: headerComp.link };
    }
    return null;
}

function buildTemplatePreviewModelDetalhes(tpl) {
    if (!tpl) return null;
    const componentsList = parseTemplateComponentesDetalhes(tpl.componentes);
    const variaveisCampos = parseTemplateVariaveisCamposDetalhes(tpl.variaveisCampos);
    const bodyComp = getTemplateComponentByTypeDetalhes(componentsList.length ? componentsList : tpl.componentes, 'BODY');
    const headerComp = getTemplateComponentByTypeDetalhes(componentsList.length ? componentsList : tpl.componentes, 'HEADER');
    const footerComp = getTemplateComponentByTypeDetalhes(componentsList.length ? componentsList : tpl.componentes, 'FOOTER');
    const buttonsComp = getTemplateComponentByTypeDetalhes(componentsList.length ? componentsList : tpl.componentes, 'BUTTONS');
    const bodyExemplos = bodyComp ? extrairExemplosVariaveisTemplateDetalhes(bodyComp) : {};
    const headerExemplos = headerComp && String(headerComp.format || 'TEXT').toUpperCase() === 'TEXT'
        ? extrairExemplosVariaveisTemplateDetalhes(headerComp) : {};
    let headerHtml = '';
    let headerMedia = null;
    if (headerComp) {
        const fmt = String(headerComp.format || 'TEXT').toUpperCase();
        if (fmt === 'TEXT') {
            headerHtml = aplicarVariaveisTemplatePreviewDetalhes(headerComp.text || '', headerExemplos);
        } else if (['IMAGE', 'VIDEO', 'DOCUMENT'].indexOf(fmt) >= 0) {
            headerMedia = extractTemplateHeaderMediaDetalhes(tpl.componentes, variaveisCampos);
        }
    }
    return {
        bodyHtml: bodyComp ? aplicarVariaveisTemplatePreviewDetalhes(bodyComp.text || '', bodyExemplos) : '',
        headerHtml: headerHtml,
        headerMedia: headerMedia,
        footerText: footerComp ? String(footerComp.text || '').trim() : '',
        buttons: buttonsComp && Array.isArray(buttonsComp.buttons) ? buttonsComp.buttons : []
    };
}

function criarPreviewTemplateApiOficial(tpl) {
    const grid = document.getElementById('messagesGrid');
    if (!grid || !tpl) return;
    const preview = buildTemplatePreviewModelDetalhes(tpl);
    const hora = new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
    const bubbleStyle =
        'margin-left:auto;max-width:92%;background:#dcf8c6;border-radius:10px;padding:12px 12px 8px 12px;box-shadow:0 1px 1px rgba(0,0,0,0.1);';
    let inner = '';

    if (preview && preview.headerMedia && preview.headerMedia.link) {
        const link = escaparAttrUrl(preview.headerMedia.link);
        if (preview.headerMedia.type === 'video') {
            inner += '<video src="' + link + '" controls style="max-width:100%;max-height:180px;border-radius:8px;display:block;margin:0 auto 8px;"></video>';
        } else if (preview.headerMedia.type === 'document') {
            inner += '<div style="padding:8px;font-size:12px;font-weight:600;color:#64748b;margin-bottom:8px;">📄 Documento</div>';
        } else {
            inner += '<img src="' + link + '" alt="" style="max-width:100%;max-height:180px;object-fit:contain;border-radius:8px;display:block;margin:0 auto 8px;">';
        }
    }
    if (preview && preview.headerHtml) {
        inner += '<div style="color:#0f172a;font-size:14px;font-weight:700;line-height:1.45;margin-bottom:6px;">' + preview.headerHtml + '</div>';
    }
    const bodyContent = preview && preview.bodyHtml
        ? preview.bodyHtml.replace(/\n/g, '<br>')
        : escapeHtml(extractTemplateBodyFromComponentes(tpl.componentes) || 'Sem texto no corpo do template.');
    inner += '<div style="color:#0f172a;font-size:14px;line-height:1.45;">' + bodyContent + '</div>';
    if (preview && preview.footerText) {
        inner += '<div style="margin-top:6px;font-size:11px;color:#64748b;">' + escapeHtml(preview.footerText) + '</div>';
    }
    inner += '<div style="text-align:right;color:#64748b;font-size:11px;margin-top:6px;">' + hora + '</div>';

    let buttonsHtml = '';
    if (preview && preview.buttons && preview.buttons.length) {
        buttonsHtml = preview.buttons.map(function (btn) {
            const label = escapeHtml(btn.text || btn.type || 'Botão');
            return '<div style="margin-top:6px;padding:8px 10px;border-radius:8px;background:#fff;border:1px solid #e2e8f0;text-align:center;font-size:12px;font-weight:700;color:#0ea5e9;">' + label + '</div>';
        }).join('');
    }

    grid.innerHTML =
        '<div style="' + bubbleStyle + '">' + inner + '</div>' +
        (buttonsHtml ? '<div style="margin-left:auto;max-width:92%;margin-top:8px;">' + buttonsHtml + '</div>' : '');
}

function atualizarBadgeApiOficial(disparo) {
    const badge = document.getElementById('campaignApiOficialBadge');
    if (!badge) return;
    badge.style.display = isDisparoApiOficial(disparo) ? 'inline-flex' : 'none';
}

/** PostgREST limita ~1000 linhas por request — paginar para métricas corretas */
const DETALHES_PAGE_SIZE = 1000;

function mapGetMultiKey(map, key) {
    if (key == null || key === '') return undefined;
    return map.get(key) ?? map.get(Number(key)) ?? map.get(String(key));
}

function mapSetMultiKeyRow(map, row) {
    if (!row || row.id == null) return;
    const id = row.id;
    map.set(id, row);
    const n = Number(id);
    if (!Number.isNaN(n)) map.set(n, row);
    map.set(String(id), row);
}

function labelFromConexaoRow(row) {
    if (!row) return '';
    const s = row.NomeConexao || row.nomeConexao || row.instanceName || row.InstanceName || row.instancename;
    return s ? String(s).trim() : '';
}

async function preencherCacheNomesConexoes(idsNumericos) {
    if (!window.supabase || !idsNumericos || !idsNumericos.length) return;
    const ids = [...new Set(idsNumericos.filter((n) => n != null && !Number.isNaN(Number(n))).map((n) => Number(n)))];
    if (!ids.length) return;
    const CHUNK = 120;
    for (let i = 0; i < ids.length; i += CHUNK) {
        const chunk = ids.slice(i, i + CHUNK);
        const { data, error } = await window.supabase
            .from('SAAS_Conexões')
            .select('id, NomeConexao, instanceName')
            .in('id', chunk);
        if (error) {
            console.warn('[detalhes] cache nomes conexoes:', error);
            continue;
        }
        for (const row of data || []) {
            const label = labelFromConexaoRow(row);
            if (label) mapSetMultiKeyString(conexaoNomesPorIdCache, row.id, label);
        }
    }
}

function mapSetMultiKeyString(map, key, value) {
    if (key == null || value == null || value === '') return;
    map.set(key, value);
    const n = Number(key);
    if (!Number.isNaN(n)) map.set(n, value);
    map.set(String(key), value);
}

async function preencherCacheConexoesDoDisparo(disparo, linhasDetalheOpcional) {
    conexaoNomesPorIdCache = new Map();
    const ids = [];
    if (disparo && Array.isArray(disparo.idConexoes)) {
        disparo.idConexoes.forEach((x) => ids.push(Number(x)));
    }
    if (Array.isArray(linhasDetalheOpcional)) {
        linhasDetalheOpcional.forEach((r) => {
            const x = r.idConexao ?? r.idconexao;
            if (x != null && x !== '') ids.push(Number(x));
        });
    }
    await preencherCacheNomesConexoes(ids);
}

function aplicarNomesConexaoCacheNasLinhas(rows) {
    if (!Array.isArray(rows)) return;
    for (const r of rows) {
        if (r.NomeConexao || r.InstanceName) continue;
        const id = r.idConexao ?? r.idconexao;
        const lb = id != null ? mapGetMultiKey(conexaoNomesPorIdCache, id) : undefined;
        if (lb) r.NomeConexao = lb;
    }
}

function textoMensagemNaLinhaHistorico(mensagem) {
    if (!mensagem) return '';
    const t = mensagem.Mensagem ?? mensagem.MensagemEnviada ?? mensagem.mensagem ?? '';
    if (disparoApiOficialAtivo) {
        const apiTxt = resolverTextoMensagemApiOficial(t);
        if (apiTxt) return apiTxt;
    }
    return String(t).replace(/\r?\n/g, ' ').replace(/\s+/g, ' ').trim();
}

function previewMensagemHistoricoCelula(mensagem, maxLen) {
    const full = textoMensagemNaLinhaHistorico(mensagem);
    const lim = maxLen == null ? 72 : maxLen;
    if (!full) {
        return `<span class="text-xs font-medium text-slate-400 italic">—</span>`;
    }
    const truncated = full.length > lim ? full.slice(0, lim) + '…' : full;
    const titleAttr = escapeHtml(full);
    const cursor = full.length > lim ? 'cursor-help' : '';
    return `<span class="historico-msg-preview block max-w-[260px] overflow-hidden text-ellipsis whitespace-nowrap text-xs font-medium text-slate-600 dark:text-slate-300 ${cursor}" title="${titleAttr}">${escapeHtml(truncated)}</span>`;
}

function textoConexaoUtilizadaNaLinha(mensagem) {
    const direto = mensagem.NomeConexao || mensagem.InstanceName;
    if (direto) return String(direto);
    const idCx = mensagem.idConexao ?? mensagem.idconexao;
    if (idCx != null && idCx !== '') {
        const lb = mapGetMultiKey(conexaoNomesPorIdCache, idCx);
        if (lb) return lb;
    }
    if (dadosDisparo && Array.isArray(dadosDisparo.idConexoes) && dadosDisparo.idConexoes.length === 1) {
        const one = dadosDisparo.idConexoes[0];
        const lb2 = mapGetMultiKey(conexaoNomesPorIdCache, one);
        if (lb2) return lb2;
    }
    return '';
}

/** Alinha status do banco (inglês/português, processing, etc.) às métricas e gráficos */
function normalizeDetailStatus(raw) {
    const s = String(raw == null ? '' : raw).trim().toLowerCase();
    if (s === 'sent' || s === 'enviado' || s === 'success' || s === 'delivered' || s === 'read' || s === 'played') return 'sent';
    if (s === 'failed' || s === 'error' || s === 'falha' || s === 'erro') return 'failed';
    if (s === 'pending' || s === 'waiting' || s === 'processing' || s === 'pendente' || s === 'aguardando' || s === 'queue' || s === 'queued') return 'pending';
    return 'pending';
}

function mensagemPadraoDoDisparo(disparoData) {
    if (isDisparoApiOficial(disparoData)) {
        const linhas = Array.isArray(chartArrayGlobal) ? chartArrayGlobal : [];
        for (let i = 0; i < linhas.length; i++) {
            const apiTxt = resolverTextoMensagemApiOficial(linhas[i] && linhas[i].Mensagem);
            if (apiTxt) return apiTxt;
        }
    }
    const m = disparoData && disparoData.Mensagens;
    if (Array.isArray(m) && m.length && m[0]) {
        const x = m[0];
        return x.text || x.Mensagem || x.mensagem || '—';
    }
    if (m && typeof m === 'object' && !Array.isArray(m)) {
        return m.text || m.Mensagem || m.mensagem || '—';
    }
    return '—';
}

function mapEnrichedDetalhesParaTabelaLinhas(chartArray, disparoData) {
    const msg = mensagemPadraoDoDisparo(disparoData);
    return (chartArray || []).map((m, idx) => ({
        id: m.id != null ? m.id : `row-${idx}`,
        idContato: m.idContato ?? m.idcontato ?? null,
        idConexao: m.idConexao ?? m.idconexao ?? null,
        Status: normalizeDetailStatus(m.Status),
        dataEnvio: m.dataEnvio ?? m.data_envio ?? null,
        TelefoneContato: m.TelefoneContato ?? null,
        nomeContato: m.nomeContato ?? m.NomeContato ?? null,
        NomeGrupo: m.NomeGrupo ?? m.nomeGrupo ?? null,
        nomeGrupo: m.nomeGrupo ?? m.NomeGrupo ?? null,
        NomeConexao: m.NomeConexao ?? null,
        InstanceName: m.InstanceName ?? null,
        Mensagem: m.Mensagem ?? m.mensagem ?? msg,
        MensagemEnviada: m.Mensagem ?? m.mensagem ?? msg,
        mensagemErro: m.mensagemErro ?? m.mensagem_erro ?? null,
        mensagemLida: m.mensagemLida === true,
        dataMensagemLida: m.dataMensagemLida ?? m.data_mensagem_lida ?? null
    }));
}

function mapChartNormParaLinhasTabela(chartArrayNorm, disparoData) {
    const msg = mensagemPadraoDoDisparo(disparoData);
    const onlyCx =
        disparoData && Array.isArray(disparoData.idConexoes) && disparoData.idConexoes.length === 1
            ? disparoData.idConexoes[0]
            : null;
    const rows = (chartArrayNorm || []).map((m, idx) => ({
        id: `synth-${idx}`,
        idConexao: onlyCx,
        Status: normalizeDetailStatus(m.Status),
        dataEnvio: m.dataEnvio ?? null,
        TelefoneContato: null,
        NomeGrupo: null,
        nomeGrupo: null,
        NomeConexao: m.NomeConexao ?? null,
        InstanceName: m.InstanceName ?? null,
        Mensagem: msg,
        MensagemEnviada: msg,
        mensagemErro: null,
        mensagemLida: false,
        dataMensagemLida: null
    }));
    aplicarNomesConexaoCacheNasLinhas(rows);
    return rows;
}

function aplicarResumoStatusNasLinhas(linhas, enviados, falhas, pendentes) {
    const out = linhas.map((r) => ({ ...r }));
    let i = 0;
    const e = Math.max(0, Number(enviados) || 0);
    const f = Math.max(0, Number(falhas) || 0);
    const p = Math.max(0, Number(pendentes) || 0);
    for (let k = 0; k < e && i < out.length; k++, i++) out[i] = { ...out[i], Status: 'sent' };
    for (let k = 0; k < f && i < out.length; k++, i++) out[i] = { ...out[i], Status: 'failed' };
    for (let k = 0; k < p && i < out.length; k++, i++) out[i] = { ...out[i], Status: 'pending' };
    return out;
}

function mapContatoRowToDetalheLinha(c) {
    const tipo = String(c.tipo || '').toLowerCase();
    const isGrupoRow = tipo === 'grupo';
    return {
        id: c.id,
        idContato: c.id,
        Status: 'pending',
        dataEnvio: null,
        TelefoneContato: c && !isGrupoRow ? (c.telefone ?? null) : null,
        nomeContato: c && !isGrupoRow ? (c.nome ?? null) : null,
        NomeGrupo: c && isGrupoRow ? (c.nome ?? null) : null,
        nomeGrupo: c && isGrupoRow ? (c.nome ?? null) : null,
        NomeConexao: null,
        InstanceName: null,
        Mensagem: null,
        MensagemEnviada: null,
        mensagemErro: null
    };
}

async function fetchContatosPorEtiquetasDoDisparo(disparoData) {
    const ids = disparoData.idEtiquetas || disparoData.idListas;
    if (!Array.isArray(ids) || ids.length === 0) return [];
    const cleanIds = [...new Set(ids.map((x) => parseInt(String(x), 10)).filter((n) => !isNaN(n)))];
    if (!cleanIds.length || !window.supabase) return [];

    const { data: links, error: errLink } = await window.supabase
        .from('SAAS_Contatos_Etiquetas')
        .select('contatoId')
        .in('etiquetaId', cleanIds);

    let contatoIds = [];
    if (!errLink && Array.isArray(links) && links.length) {
        contatoIds = [...new Set(links.map((l) => l.contatoId).filter((id) => id != null))];
    }

    if (contatoIds.length === 0) {
        const { data: legacy, error: errLeg } = await window.supabase
            .from('SAAS_Contatos')
            .select('id, telefone, nome, tipo, variaveis')
            .in('idLista', cleanIds);
        if (errLeg || !Array.isArray(legacy)) return [];
        return legacy.map(mapContatoRowToDetalheLinha);
    }

    const contatos = [];
    const CHUNK = 120;
    for (let i = 0; i < contatoIds.length; i += CHUNK) {
        const chunk = contatoIds.slice(i, i + CHUNK);
        const { data, error } = await window.supabase
            .from('SAAS_Contatos')
            .select('id, telefone, nome, tipo, variaveis')
            .in('id', chunk);
        if (!error && Array.isArray(data)) contatos.push(...data);
    }
    return contatos.map(mapContatoRowToDetalheLinha);
}

function extrairEmailDoContatoRow(c) {
    if (!c) return null;
    const direto = c.email ?? c.Email;
    if (direto != null && String(direto).trim() !== '') return String(direto).trim();
    const v = c.variaveis;
    if (v && typeof v === 'object' && !Array.isArray(v)) {
        const e = v.email ?? v.Email ?? v.e_mail ?? v['e-mail'];
        if (e != null && String(e).trim() !== '') return String(e).trim();
    }
    return null;
}

/**
 * Enriquece linhas de SAAS_Detalhes_Disparos com telefone/nome (contatos) e nome da conexao.
 * A view vw_Detalhes_Completo usa security_invoker + JOINs; RLS em Contatos/Conexoes pode zerar todas as linhas.
 */
async function enrichDetalhesRows(rawRows) {
    if (!rawRows || rawRows.length === 0) return [];
    const getCid = (r) => r.idContato ?? r.idcontato;
    const getXid = (r) => r.idConexao ?? r.idconexao;
    const contatoIds = [...new Set(rawRows.map(getCid).filter((id) => id != null && id !== ''))];
    const conexaoIds = [...new Set(rawRows.map(getXid).filter((id) => id != null && id !== ''))];

    async function mapByIds(table, selectCols, ids) {
        const map = new Map();
        const CHUNK = 120;
        for (let i = 0; i < ids.length; i += CHUNK) {
            const chunk = ids.slice(i, i + CHUNK);
            const { data, error } = await window.supabase.from(table).select(selectCols).in('id', chunk);
            if (error) throw error;
            (data || []).forEach((row) => mapSetMultiKeyRow(map, row));
        }
        return map;
    }

    const [contatosMap, conexoesMap] = await Promise.all([
        contatoIds.length ? mapByIds('SAAS_Contatos', 'id, telefone, nome, tipo, variaveis, email', contatoIds) : Promise.resolve(new Map()),
        conexaoIds.length ? mapByIds('SAAS_Conexões', 'id, NomeConexao, instanceName', conexaoIds) : Promise.resolve(new Map())
    ]);

    return rawRows.map((r) => {
        const idC = getCid(r);
        const idCx = getXid(r);
        const c = idC != null ? mapGetMultiKey(contatosMap, idC) : null;
        const cx = idCx != null ? mapGetMultiKey(conexoesMap, idCx) : null;
        const tipo = c ? String(c.tipo || '').toLowerCase() : '';
        const isGrupoRow = tipo === 'grupo';
        let NomeConexao = cx ? (cx.NomeConexao ?? cx.nomeConexao ?? null) : null;
        let InstanceName = cx ? (cx.instanceName ?? cx.InstanceName ?? cx.instancename ?? null) : null;
        const labelCx = labelFromConexaoRow(cx);
        if (!NomeConexao && !InstanceName && labelCx) NomeConexao = labelCx;
        if (!NomeConexao && !InstanceName && idCx != null) {
            const cached = mapGetMultiKey(conexaoNomesPorIdCache, idCx);
            if (cached) NomeConexao = cached;
        }
        return {
            id: r.id,
            idContato: idC,
            idConexao: idCx,
            Status: r.Status ?? r.status,
            dataEnvio: r.dataEnvio ?? r.data_envio,
            Mensagem: r.Mensagem ?? r.mensagem,
            mensagemErro: r.mensagemErro ?? r.mensagem_erro,
            TelefoneContato: c && !isGrupoRow ? (c.telefone ?? null) : null,
            nomeContato: c && !isGrupoRow ? (c.nome ?? null) : null,
            emailContato: c && !isGrupoRow ? extrairEmailDoContatoRow(c) : null,
            NomeGrupo: c && isGrupoRow ? (c.nome ?? null) : null,
            nomeGrupo: c && isGrupoRow ? (c.nome ?? null) : null,
            NomeConexao,
            InstanceName
        };
    });
}

async function fetchAllDetalhesRowsForDisparo(idDisparoNum) {
    const all = [];
    let from = 0;
    const columns = 'id, idDisparo, idContato, idConexao, Status, dataEnvio, Mensagem, mensagemErro, mensagemLida, dataMensagemLida';
    while (true) {
        const { data, error } = await window.supabase
            .from('SAAS_Detalhes_Disparos')
            .select(columns)
            .eq('idDisparo', idDisparoNum)
            .order('id', { ascending: true })
            .range(from, from + DETALHES_PAGE_SIZE - 1);
        if (error) throw error;
        const batch = Array.isArray(data) ? data : [];
        all.push(...batch);
        if (batch.length < DETALHES_PAGE_SIZE) break;
        from += DETALHES_PAGE_SIZE;
    }
    return enrichDetalhesRows(all);
}

function atualizarCampaignStatusPill(disparo) {
    const pill = document.getElementById('campaignStatusPill');
    const dot = document.getElementById('campaignStatusDot');
    const label = document.getElementById('campaignStatusLabel');
    if (!pill || !label) return;
    const s = String(disparo?.StatusDisparo || '—').trim();
    label.textContent = s || '—';
    pill.className = 'status-pill px-3 py-1 rounded-full text-[10px] font-bold tracking-wide flex items-center gap-1.5 whitespace-nowrap border';
    if (dot) dot.className = 'status-dot w-1.5 h-1.5 rounded-full';
    const low = s.toLowerCase();
    let pillKey = 'andamento';
    if (/finaliz|conclu/i.test(low)) {
        pillKey = 'finalizado';
        pill.classList.add('bg-emerald-50', 'border-emerald-200', 'text-emerald-700');
        if (dot) dot.classList.add('bg-emerald-500');
    } else if (/pausad/i.test(low)) {
        pillKey = 'pausado';
        pill.classList.add('bg-slate-100', 'border-slate-200', 'text-slate-700');
        if (dot) dot.classList.add('bg-slate-500');
    } else if (/cancel/i.test(low)) {
        pillKey = 'cancelado';
        pill.classList.add('bg-red-50', 'border-red-200', 'text-red-700');
        if (dot) dot.classList.add('bg-red-500');
    } else if (/aguard/i.test(low)) {
        pillKey = 'aguardando';
        pill.classList.add('bg-blue-50', 'border-blue-200', 'text-blue-700');
        if (dot) dot.classList.add('bg-blue-500', 'animate-pulse');
    } else {
        pill.classList.add('bg-amber-50', 'border-amber-200', 'text-amber-700');
        if (dot) dot.classList.add('bg-amber-500', 'animate-pulse');
    }
    pill.setAttribute('data-pill', pillKey);
}

// Garantir que a variável global seja acessível
window.arrayMensagens = arrayMensagens;

// Funções para gerenciar cookies
function setCookie(name, value, days = 7) {
    const expires = new Date();
    expires.setTime(expires.getTime() + (days * 24 * 60 * 60 * 1000));
    document.cookie = `${name}=${value};expires=${expires.toUTCString()};path=/;SameSite=Strict`;
}

function getCookie(name) {
    const nameEQ = name + "=";
    const ca = document.cookie.split(';');
    for(let i = 0; i < ca.length; i++) {
        let c = ca[i];
        while (c.charAt(0) === ' ') c = c.substring(1, c.length);
        if (c.indexOf(nameEQ) === 0) return c.substring(nameEQ.length, c.length);
    }
    return null;
}

// Obtém idDisparo da URL (?id=123) - permite bookmark e múltiplas abas
function getIdDisparo() {
    const params = new URLSearchParams(window.location.search);
    return params.get('id') || null;
}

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
                    .select('contaId, SAAS_Contas!SAAS_Usuarios_contaId_fkey(status)')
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
        return contaId;
    }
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

async function carregarVersao() {
    // Versão da imagem instalada: o servidor já escreve no HTML (render.js).
}

async function checkAuth() {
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
        window.location.href = '__HUB_BACK_URL__/login';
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
    document.cookie = 'userId=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;';
    document.cookie = 'idLista=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;';
    document.cookie = 'idConexao=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;';
    document.cookie = 'idDisparo=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;';
    if (typeof clearMenuOcultarCache === 'function') clearMenuOcultarCache();
    
    // Limpar sessionStorage e localStorage
    sessionStorage.clear();
    localStorage.clear();
    
    // Redirecionar para pagina de login
    window.location.href = '__HUB_BACK_URL__/login';
}

// Gerenciar menu de ações
function fecharActionsMenu() {
    const dropdown = document.getElementById('actionsDropdown');
    const trigger = document.querySelector('.actions-trigger');
    if (dropdown) dropdown.classList.remove('show');
    if (trigger) trigger.setAttribute('aria-expanded', 'false');
}

function toggleActionsMenu() {
    const dropdown = document.getElementById('actionsDropdown');
    const trigger = document.querySelector('.actions-trigger');
    if (!dropdown) return;
    const open = dropdown.classList.toggle('show');
    if (trigger) trigger.setAttribute('aria-expanded', open ? 'true' : 'false');
}

// Fechar menu ao clicar fora
document.addEventListener('click', function(event) {
    const actionsMenu = document.querySelector('.actions-menu');
    if (actionsMenu && !actionsMenu.contains(event.target)) {
        fecharActionsMenu();
    }
});

// Atualizar ações dinâmicas baseadas no status
function atualizarAcoesDinamicas(status) {
    const dynamicActions = document.getElementById('dynamicActions');
    dynamicActions.innerHTML = '';

    if (status === 'Aguardando' || status === 'Em andamento') {
        dynamicActions.innerHTML += '<button type="button" class="actions-menu-item actions-menu-item--warning" role="menuitem" onclick="pausarDisparo()"><i class="fa-solid fa-pause actions-menu-item-icon" aria-hidden="true"></i><span>Pausar disparo</span></button>';
    }

    if (status === 'Pausado') {
        dynamicActions.innerHTML += '<button type="button" class="actions-menu-item actions-menu-item--success" role="menuitem" onclick="retomarDisparo()"><i class="fa-solid fa-play actions-menu-item-icon" aria-hidden="true"></i><span>Retomar disparo</span></button>';
        dynamicActions.innerHTML += '<button type="button" class="actions-menu-item actions-menu-item--danger" role="menuitem" onclick="excluirDisparo()"><i class="fa-solid fa-trash actions-menu-item-icon" aria-hidden="true"></i><span>Excluir disparo</span></button>';
    }

    if (status === 'Cancelado' || status === 'Finalizado') {
        dynamicActions.innerHTML += '<button type="button" class="actions-menu-item actions-menu-item--danger" role="menuitem" onclick="excluirDisparo()"><i class="fa-solid fa-trash actions-menu-item-icon" aria-hidden="true"></i><span>Excluir disparo</span></button>';
    }

    // Removido botao "Adicionar Conexoes" do menu de ações - agora está no aviso
}

// Pausar disparo
async function pausarDisparo() {
    let contaId;
    try {
        contaId = await obterUserIdComStatus();
    } catch (error) {
        if (error.message === 'STATUS_BLOQUEADO') {
            return;
        }
        throw error;
    }
    const idDisparo = getIdDisparo();
    
    if (!contaId || !idDisparo) {
        console.error('userId ou idDisparo nao encontrados');
        return;
    }

    try {
        const { error } = await window.supabase.rpc('pause_disparo', {
            p_disparo_id: parseInt(idDisparo, 10),
            p_user_id: contaId
        });

        if (error) {
            throw new Error(error.message || 'Erro ao pausar disparo');
        }
        console.log('Disparo pausado com sucesso');
        carregarDetalhes();
    } catch (error) {
        console.error('Erro na requisição de pausar:', error);
    }

    fecharActionsMenu();
}

// Retomar disparo
async function retomarDisparo() {
    let contaId;
    try {
        contaId = await obterUserIdComStatus();
    } catch (error) {
        if (error.message === 'STATUS_BLOQUEADO') {
            return;
        }
        throw error;
    }
    const idDisparo = getIdDisparo();
    
    if (!contaId || !idDisparo) {
        console.error('userId ou idDisparo nao encontrados');
        return;
    }

    try {
        const { error } = await window.supabase.rpc('resume_disparo', {
            p_disparo_id: parseInt(idDisparo, 10),
            p_user_id: contaId
        });

        if (error) {
            throw new Error(error.message || 'Erro ao retomar disparo');
        }
        console.log('Disparo retomado com sucesso');
        carregarDetalhes();
    } catch (error) {
        console.error('Erro na requisição de retomar:', error);
    }

    fecharActionsMenu();
}

// Excluir disparo
async function excluirDisparo() {
    if (!await showConfirmDialog('Tem certeza que deseja excluir este disparo? Esta ação nao pode ser desfeita.')) {
        return;
    }

    let contaId;
    try {
        contaId = await obterUserIdComStatus();
    } catch (error) {
        if (error.message === 'STATUS_BLOQUEADO') {
            return;
        }
        throw error;
    }
    const idDisparo = getIdDisparo();
    
    if (!contaId || !idDisparo) {
        console.error('userId ou idDisparo nao encontrados');
        return;
    }

    try {
        const { error } = await window.supabase.rpc('delete_disparo', {
            p_disparo_id: parseInt(idDisparo, 10),
            p_user_id: contaId
        });

        if (error) {
            throw new Error(error.message || 'Erro ao excluir disparo');
        }
        console.log('Disparo excluído com sucesso');
        voltarHistorico();
    } catch (error) {
        console.error('Erro na requisição de excluir:', error);
    }

    fecharActionsMenu();
}

function hideLoading() {
    document.getElementById('loadingContainer').style.display = 'none';
}

function showDashboard() {
    document.getElementById('dashboardGrid').style.display = 'grid';
}

// Criar gráfico de status com Chart.js
function criarGraficoStatus(enviados, falhas, pendentes) {
    const canvas = document.getElementById('statusChart');
    if (!canvas || !canvas.getContext) return;
    const ctx = canvas.getContext('2d');
    
    if (charts.statusChart) {
        charts.statusChart.destroy();
    }

    // Detectar se está em light mode
    const isLightMode = document.body.classList.contains('light-mode');
    const legendColor = isLightMode ? '#333' : 'white';
    const tooltipBg = isLightMode ? 'rgba(255, 255, 255, 0.95)' : 'rgba(0, 0, 0, 0.8)';
    const tooltipText = isLightMode ? '#333' : '#ffffff';

    charts.statusChart = new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: ['Enviados', 'Falhas', 'Pendentes'],
            datasets: [{
                data: [enviados, falhas, pendentes],
                backgroundColor: [
                    'rgba(__HUB_COR_RGB__, 0.8)',
                    'rgba(255, 59, 48, 0.8)',
                    'rgba(255, 193, 7, 0.8)'
                ],
                borderColor: [
                    '#__HUB_COR__',
                    '#ff3b30',
                    '#ffc107'
                ],
                borderWidth: 2,
                hoverBorderWidth: 3
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'bottom',
                    labels: {
                        color: legendColor,
                        font: {
                            size: 12,
                            weight: '600'
                        },
                        padding: 20,
                        usePointStyle: true
                    }
                },
                tooltip: {
                    backgroundColor: tooltipBg,
                    titleColor: tooltipText,
                    bodyColor: tooltipText,
                    borderColor: '#__HUB_COR__',
                    borderWidth: 1,
                    cornerRadius: 8
                }
            },
            cutout: '65%'
        }
    });
}

// Criar gráfico de disparos por hora
function criarGraficoHorario(arrayMensagens) {
    const canvasH = document.getElementById('hourlyChart');
    if (!canvasH || !canvasH.getContext) return;
    const ctx = canvasH.getContext('2d');
    
    if (charts.hourlyChart) {
        charts.hourlyChart.destroy();
    }

    const horarios = {};
    arrayMensagens.forEach(msg => {
        if (msg.dataEnvio && normalizeDetailStatus(msg.Status) === 'sent') {
            const hora = new Date(msg.dataEnvio).getHours();
            if (!isNaN(hora)) horarios[hora] = (horarios[hora] || 0) + 1;
        }
    });

    const labels = [];
    const data = [];
    for (let i = 0; i < 24; i++) {
        labels.push(`${i.toString().padStart(2, '0')}:00`);
        data.push(horarios[i] || 0);
    }

    // Detectar se está em light mode
    const isLightMode = document.body.classList.contains('light-mode');
    const gridColor = isLightMode ? 'rgba(0, 0, 0, 0.1)' : 'rgba(255, 255, 255, 0.1)';
    const ticksColor = isLightMode ? '#666' : 'rgba(255, 255, 255, 0.8)';
    const tooltipBg = isLightMode ? 'rgba(255, 255, 255, 0.95)' : 'rgba(0, 0, 0, 0.8)';
    const tooltipText = isLightMode ? '#333' : '#ffffff';
    const pointBorder = isLightMode ? '#ffffff' : '#ffffff';

    charts.hourlyChart = new Chart(ctx, {
        type: 'line',
        data: {
            labels: labels,
            datasets: [{
                label: 'Disparos por Hora',
                data: data,
                borderColor: '#__HUB_COR__',
                backgroundColor: isLightMode ? 'rgba(__HUB_COR_RGB__, 0.15)' : 'rgba(__HUB_COR_RGB__, 0.1)',
                borderWidth: 3,
                fill: true,
                tension: 0.4,
                pointBackgroundColor: '#__HUB_COR__',
                pointBorderColor: pointBorder,
                pointBorderWidth: 2,
                pointRadius: 6,
                pointHoverRadius: 8
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: false
                },
                tooltip: {
                    backgroundColor: tooltipBg,
                    titleColor: tooltipText,
                    bodyColor: tooltipText,
                    borderColor: '#__HUB_COR__',
                    borderWidth: 1,
                    cornerRadius: 8
                }
            },
            scales: {
                x: {
                    grid: {
                        color: gridColor
                    },
                    ticks: {
                        color: ticksColor,
                        font: {
                            size: 11
                        }
                    }
                },
                y: {
                    grid: {
                        color: gridColor
                    },
                    ticks: {
                        color: ticksColor,
                        font: {
                            size: 11
                        }
                    }
                }
            }
        }
    });
}

// Funções de paginação e filtros
async function carregarPaginaTabela(page, filter) {
    if (!detalhesTabelaUsaServidor && detalhesTabelaCacheCompleto.length) {
        let list = [...detalhesTabelaCacheCompleto];
        const f = filter != null ? filter : currentFilter || 'all';
        if (f && f !== 'all') {
            list = list.filter((r) => normalizeDetailStatus(r.Status) === f);
        }
        totalDetalhesCount = list.length;
        const from = (page - 1) * itemsPerPage;
        currentPageData = list.slice(from, from + itemsPerPage);
        currentPage = page;
        currentFilter = f;
        atualizarTabela();
        atualizarInfoFiltro();
        atualizarPaginacao();
        return;
    }
    if (!idDisparoAtual || !userIdAtual || !window.supabase) {
        return;
    }
    const from = (page - 1) * itemsPerPage;
    const to = from + itemsPerPage - 1;

    const pageCols = 'id, idDisparo, idContato, idConexao, Status, dataEnvio, Mensagem, mensagemErro, mensagemLida, dataMensagemLida';
    let query = window.supabase
        .from('SAAS_Detalhes_Disparos')
        .select(pageCols, { count: 'exact' })
        .eq('idDisparo', idDisparoAtual);

    if (filter && filter !== 'all') {
        if (filter === 'sent') {
            query = query.in('Status', ['sent', 'Enviado', 'enviado', 'success', 'delivered', 'read', 'played']);
        } else if (filter === 'failed') {
            query = query.in('Status', ['failed', 'error', 'Falha', 'falha', 'erro', 'Erro']);
        } else if (filter === 'pending') {
            query = query.or('Status.eq.pending,Status.eq.waiting,Status.eq.processing,Status.eq.Pendente,Status.eq.pendente,Status.eq.aguardando,Status.is.null');
        }
    }

    const { data, error, count } = await query.order('id', { ascending: true }).range(from, to);

    if (error) {
        console.error('Erro ao carregar pagina da tabela:', error);
        return;
    }

    let enriched = await enrichDetalhesRows(Array.isArray(data) ? data : []);
    aplicarNomesConexaoCacheNasLinhas(enriched);
    const rows = enriched.map(d => ({
        id: d.id,
        idContato: d.idContato ?? null,
        idConexao: d.idConexao ?? null,
        Status: normalizeDetailStatus(d.Status),
        dataEnvio: d.dataEnvio,
        TelefoneContato: d.TelefoneContato,
        nomeContato: d.nomeContato ?? null,
        NomeGrupo: d.NomeGrupo,
        nomeGrupo: d.nomeGrupo,
        NomeConexao: d.NomeConexao,
        InstanceName: d.InstanceName,
        Mensagem: d.Mensagem,
        MensagemEnviada: d.Mensagem,
        mensagemErro: d.mensagemErro
    }));

    currentPageData = rows;
    totalDetalhesCount = count ?? 0;
    currentPage = page;
    currentFilter = filter || 'all';

    atualizarTabela();
    atualizarInfoFiltro();
    atualizarPaginacao();
}

async function aplicarFiltro() {
    const statusFilter = document.getElementById('statusFilter');
    if (!statusFilter) return;

    const filterValue = statusFilter.value;
    currentFilter = filterValue;
    currentPage = 1;

    await carregarPaginaTabela(1, filterValue);
}

function atualizarInfoFiltro() {
    atualizarHistoricoRodapeTexto();
}

function getHistoricoLinhasFiltradosBusca(baseRows) {
    const rows = Array.isArray(baseRows) ? baseRows : [];
    const q = (document.getElementById('buscaHistoricoEnvios')?.value || '').trim().toLowerCase();
    if (!q) return rows;
    return rows.filter((mensagem) => {
        const tel = String(mensagem.TelefoneContato || '').toLowerCase();
        const nome = String(mensagem.nomeContato || mensagem.NomeContato || '').toLowerCase();
        const grp = String(mensagem.NomeGrupo || mensagem.nomeGrupo || '').toLowerCase();
        const idC = String(mensagem.idContato ?? mensagem.idcontato ?? '').toLowerCase();
        const msg = textoMensagemNaLinhaHistorico(mensagem).toLowerCase();
        return (
            tel.includes(q) ||
            nome.includes(q) ||
            grp.includes(q) ||
            (idC && idC.includes(q)) ||
            msg.includes(q)
        );
    });
}

function atualizarHistoricoRodapeTexto() {
    const total = totalDetalhesCount;
    const base = Array.isArray(currentPageData) ? currentPageData : [];
    const vis = getHistoricoLinhasFiltradosBusca(base);
    const busca = (document.getElementById('buscaHistoricoEnvios')?.value || '').trim();
    const start = total === 0 ? 0 : (currentPage - 1) * itemsPerPage + 1;
    const end = Math.min(currentPage * itemsPerPage, total);
    const rangeEl = document.getElementById('historicoRangeContatos');
    if (!rangeEl) return;
    if (busca) {
        rangeEl.textContent = vis.length === 0
            ? `Nenhum resultado para "${busca}" nesta pagina · Total na campanha: ${total}`
            : `${vis.length} contato(s) com o filtro nesta pagina · Pagina: ${start}–${end} de ${total}`;
    } else {
        rangeEl.textContent = total === 0 ? 'Nenhum contato' : `Exibindo ${start}–${end} de ${total} contatos`;
    }
}

function onBuscaHistoricoEnviosInput() {
    atualizarTabela();
}

async function irParaPagina(pagina) {
    await carregarPaginaTabela(pagina, currentFilter);
}

async function paginaAnterior() {
    if (currentPage > 1) {
        await irParaPagina(currentPage - 1);
    }
}

async function proximaPagina() {
    const totalPages = Math.ceil(totalDetalhesCount / itemsPerPage) || 1;
    if (currentPage < totalPages) {
        await irParaPagina(currentPage + 1);
    }
}

function atualizarPaginacao() {
    const totalPages = Math.max(1, Math.ceil(totalDetalhesCount / itemsPerPage));
    const paginationInfo = document.getElementById('paginationInfo');
    const pageNumbers = document.getElementById('pageNumbers');
    const prevBtn = document.getElementById('prevPage');
    const nextBtn = document.getElementById('nextPage');
    
    if (!paginationInfo || !pageNumbers || !prevBtn || !nextBtn) {
        return;
    }
    
    paginationInfo.textContent = `Pagina ${currentPage} de ${totalPages}`;
    prevBtn.disabled = currentPage === 1;
    nextBtn.disabled = currentPage === totalPages;
    
    // Gerar numeros das paginas
    pageNumbers.innerHTML = '';
    const maxVisiblePages = 5;
    let startPage = Math.max(1, currentPage - Math.floor(maxVisiblePages / 2));
    let endPage = Math.min(totalPages, startPage + maxVisiblePages - 1);
    
    if (endPage - startPage + 1 < maxVisiblePages) {
        startPage = Math.max(1, endPage - maxVisiblePages + 1);
    }
    
    for (let i = startPage; i <= endPage; i++) {
        const pageBtn = document.createElement('button');
        pageBtn.className = `page-number ${i === currentPage ? 'active' : ''}`;
        pageBtn.textContent = i;
        pageBtn.onclick = () => irParaPagina(i);
        pageNumbers.appendChild(pageBtn);
    }
    atualizarHistoricoRodapeTexto();
}

// Função principal para inserir dados
function inserirDadosDisparo(detalhesDisparo, statsChart, primeiraPagina, totalCount) {
    if (!detalhesDisparo) {
        return;
    }

    const enviados = statsChart?.enviados ?? 0;
    const falhas = statsChart?.falhas ?? 0;
    const pendentes = statsChart?.pendentes ?? 0;
    const lidas = statsChart?.lidas ?? 0;
    const chartArray = statsChart?.chartArray ?? [];
    chartArrayGlobal = chartArray;
    const mensagens = primeiraPagina ?? [];

    // Armazenar dados do disparo globalmente para uso nas ações
    dadosDisparo = detalhesDisparo;

    // Aviso + botão só quando cancelado e sem nenhuma conexão vinculada
    const conexoesAviso = document.getElementById('conexoesAviso');
    if (conexoesAviso) {
        const mostrarAviso = disparoEstaCancelado(detalhesDisparo) && disparoSemConexoesVinculadas(detalhesDisparo);
        conexoesAviso.style.display = mostrarAviso ? 'block' : 'none';
    }

    const disparo = detalhesDisparo;
    const totalDisparos = disparo.TotalDisparos || totalCount || 0;

    // Atualizar estatísticas
    const totalEl = document.getElementById('totalDisparos');
    if (totalEl) totalEl.textContent = totalDisparos;
    const envEl = document.getElementById('enviados');
    if (envEl) envEl.textContent = enviados;
    const falEl = document.getElementById('falhas');
    if (falEl) falEl.textContent = falhas;
    const penEl = document.getElementById('pendentes');
    if (penEl) penEl.textContent = pendentes;
    const mostrarLeitura = isDisparoApiOficial(disparo);
    const cellLidas = document.getElementById('statCellLidas');
    const cellPctLeitura = document.getElementById('statCellPctLeitura');
    const thColunaLida = document.getElementById('thColunaLida');
    if (cellLidas) cellLidas.style.display = mostrarLeitura ? 'flex' : 'none';
    if (cellPctLeitura) cellPctLeitura.style.display = mostrarLeitura ? 'flex' : 'none';
    if (thColunaLida) thColunaLida.style.display = mostrarLeitura ? '' : 'none';

    const lidasEl = document.getElementById('lidas');
    if (lidasEl) lidasEl.textContent = mostrarLeitura ? lidas : '0';

    const taxaEntregaEl = document.getElementById('taxaEntregaPct');
    if (taxaEntregaEl) {
        const tmTaxa = Number(totalDisparos) || 0;
        if (tmTaxa > 0) {
            const pctEntrega = Math.min(100, Math.round((enviados / tmTaxa) * 100));
            taxaEntregaEl.textContent = pctEntrega + '%';
        } else {
            taxaEntregaEl.textContent = '—';
        }
    }

    const taxaLeituraEl = document.getElementById('taxaLeituraPct');
    if (taxaLeituraEl) {
        if (mostrarLeitura && enviados > 0) {
            const pctLeitura = Math.min(100, Math.round((lidas / enviados) * 100));
            taxaLeituraEl.textContent = pctLeitura + '%';
        } else {
            taxaLeituraEl.textContent = '—';
        }
    }

    atualizarCampaignStatusPill(disparo);

    // Atualizar cabeçalho e progresso no formato da referência
    const titleEl = document.getElementById('campaignTitle');
    if (titleEl) {
        titleEl.textContent = disparo.NomeDisparo || disparo.nomeDisparo || ('Disparo #' + (disparo.id != null ? disparo.id : ''));
    }

    const progressoAtual = enviados + falhas;
    const totalMeta = Number(totalDisparos || 0);
    const pctRaw = totalMeta > 0 ? Math.min(100, Math.round((progressoAtual / totalMeta) * 100)) : 0;
    const procEl = document.getElementById('statusGeralProcessados');
    const metaEl = document.getElementById('statusGeralTotalMeta');
    const barEl = document.getElementById('statusGeralBar');
    const pctEl = document.getElementById('statusGeralPct');
    const barWrap = document.getElementById('statusGeralProgressWrap');
    if (procEl) procEl.textContent = progressoAtual.toLocaleString('pt-BR');
    if (metaEl) metaEl.textContent = totalMeta.toLocaleString('pt-BR');
    if (barEl) barEl.style.width = pctRaw + '%';
    if (pctEl) pctEl.textContent = pctRaw + '% concluído';
    if (barWrap) barWrap.setAttribute('aria-valuenow', String(pctRaw));

    atualizarAcoesDinamicas(disparo.StatusDisparo);

    atualizarBadgeApiOficial(disparo);

    preencherConfiguracoes(disparo, chartArray);

    // Gráficos após o layout visível (Chart.js mede o canvas)
    requestAnimationFrame(() => {
        requestAnimationFrame(() => {
            criarGraficoStatus(enviados, falhas, pendentes);
            criarGraficoHorario(chartArray);
        });
    });

    if (isDisparoApiOficial(disparo)) {
        const tid = extrairTemplateIdDoDisparo(disparo, mensagens);
        const tpl = tid != null ? templateMetaPorId.get(tid) : null;
        if (tpl) criarPreviewTemplateApiOficial(tpl);
        else {
            const grid = document.getElementById('messagesGrid');
            if (grid) {
                grid.innerHTML = '<p class="text-sm text-slate-500 dark:text-slate-400">Carregando template da API Oficial...</p>';
                if (tid) {
                    carregarTemplateMeta(tid).then(function (loaded) {
                        if (loaded) criarPreviewTemplateApiOficial(loaded);
                        else if (grid) {
                            grid.innerHTML = '<p class="text-sm text-slate-500 dark:text-slate-400">Template não encontrado em SAAS_Templates_Meta.</p>';
                        }
                    });
                } else {
                    grid.innerHTML = '<p class="text-sm text-slate-500 dark:text-slate-400">Template API Oficial não identificado neste disparo.</p>';
                }
            }
        }
    } else {
        criarPreviewMensagens(disparo.Mensagens);
    }

    // Renderizar tabela paginada (10 por pagina)
    totalDetalhesCount = totalCount ?? 0;
    currentPageData = mensagens;
    currentPage = 1;
    currentFilter = 'all';
    renderizarTabelaDetalhes(mensagens, disparo.Mensagens, totalCount);

    showDashboard();
}

/**
 * Converte índice de dia para abreviatura (sem numeros na saída).
 * 0–6: mesmo que no formulário (0=Dom, 1=Seg, …, 6=Sab).
 * 7: domingo no padrao ISO 8601 (alguns backends gravam assim).
 */
function formatarDiasSemana(diasSelecionados) {
    if (diasSelecionados == null || diasSelecionados === '') return '-';

    const ordemSemana = ['Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sab', 'Dom'];

    function numeroParaAbrev(raw) {
        const v = parseInt(String(raw).trim(), 10);
        if (isNaN(v)) return null;
        if (v === 7) return 'Dom';
        if (v < 0 || v > 6) return null;
        const mapa = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sab'];
        return mapa[v];
    }

    function extrairLista() {
        if (Array.isArray(diasSelecionados)) {
            return diasSelecionados.map((x) => numeroParaAbrev(x)).filter(Boolean);
        }
        if (typeof diasSelecionados === 'number') {
            const a = numeroParaAbrev(diasSelecionados);
            return a ? [a] : [];
        }
        if (typeof diasSelecionados === 'string') {
            const t = diasSelecionados.trim();
            if (!t) return [];
            if (t.startsWith('{') && t.endsWith('}')) {
                const inner = t.slice(1, -1).trim();
                if (!inner) return [];
                return inner.split(',').map((d) => numeroParaAbrev(d.trim())).filter(Boolean);
            }
            return t.split(',').map((d) => numeroParaAbrev(d.trim())).filter(Boolean);
        }
        return [];
    }

    const lista = extrairLista();
    if (lista.length === 0) return '-';

    const unicos = [...new Set(lista)];
    unicos.sort((a, b) => ordemSemana.indexOf(a) - ordemSemana.indexOf(b));
    return unicos.join(', ');
}

function extrairConexoesUnicas(arrayMensagens) {
    if (!arrayMensagens || !Array.isArray(arrayMensagens)) return '-';
    
    // Extrair todos os NomeConexao únicos (ou InstanceName como fallback)
    const conexoesUnicas = new Set();
    
    arrayMensagens.forEach((mensagem) => {
        const nomeConexao = mensagem.NomeConexao || mensagem.InstanceName;
        if (nomeConexao) {
            conexoesUnicas.add(nomeConexao);
        }
    });
    
    const conexoesArray = Array.from(conexoesUnicas);
    return conexoesArray.length > 0 ? conexoesArray.join(', ') : '-';
}

// ===== Custo da campanha (API Oficial): templates entregues × tabela da Meta =====
let custoDisparoUltimaConsulta = 0;
let custoDisparoEmAndamento = false;
function formatarBrlCusto(v) {
    const n = Number(v) || 0;
    const casas = n > 0 && n < 1 ? 4 : 2;
    return n.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL', minimumFractionDigits: casas, maximumFractionDigits: casas });
}
function formatarUsdCusto(v) {
    const n = Number(v) || 0;
    const casas = n > 0 && n < 1 ? 4 : 2;
    return 'US$ ' + n.toLocaleString('en-US', { minimumFractionDigits: casas, maximumFractionDigits: casas });
}
async function carregarCustoDisparo(idDisparo) {
    const card = document.getElementById('custoDisparoCard');
    if (!card || !idDisparo) return;
    card.style.display = 'flex';
    // Atualizações frequentes da tela não precisam reconsultar o custo a cada vez.
    if (custoDisparoEmAndamento || Date.now() - custoDisparoUltimaConsulta < 30000) return;
    custoDisparoEmAndamento = true;
    custoDisparoUltimaConsulta = Date.now();
    try {
        const res = await fetch('__HUB_BACK_URL__/meta-custos-disparo', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ disparoId: idDisparo })
        });
        const data = await res.json().catch(() => ({}));
        if (!res.ok || data.ok === false) throw new Error(data.error || 'Falha ao consultar custo');
        document.getElementById('custoDisparoBrl').textContent = formatarBrlCusto(data.total && data.total.brl);
        document.getElementById('custoDisparoUsd').textContent = formatarUsdCusto(data.total && data.total.usd);
        const nomes = { marketing: 'Marketing', utility: 'Utilidade', authentication: 'Autenticação', service: 'Serviço' };
        const box = document.getElementById('custoDisparoCategorias');
        box.innerHTML = '';
        Object.keys(nomes).forEach((chave) => {
            const c = (data.categorias || {})[chave];
            if (!c || !c.mensagens) return;
            const el = document.createElement('div');
            el.className = 'bg-slate-50 rounded-xl p-2.5 border border-slate-100';
            el.innerHTML =
                '<p class="text-[8px] font-bold text-slate-400 uppercase mb-0.5">' + nomes[chave] + '</p>' +
                '<p class="text-[13px] font-bold text-slate-700 leading-tight tabular-nums">' + formatarBrlCusto(c.brl) + '</p>' +
                '<p class="text-[10px] text-slate-500 tabular-nums">' + formatarUsdCusto(c.usd) + ' · ' + (c.cobradas || 0).toLocaleString('pt-BR') + ' cobrada(s)</p>';
            box.appendChild(el);
        });
        const notas = ['Só templates entregues são cobrados pela Meta.'];
        if (data.aguardandoEntrega) notas.push(data.aguardandoEntrega.toLocaleString('pt-BR') + ' aguardando confirmação de entrega.');
        if (data.cotacao && data.cotacao.valor) notas.push('US$ 1 = ' + formatarBrlCusto(data.cotacao.valor) + '.');
        document.getElementById('custoDisparoNota').textContent = notas.join(' ');
    } catch (e) {
        console.warn('Custo do disparo:', e);
        document.getElementById('custoDisparoNota').textContent = 'Não foi possível calcular o custo agora.';
    } finally {
        custoDisparoEmAndamento = false;
    }
}

function preencherConfiguracoes(disparo, mensagens) {
    // Verificar se é disparo de grupos e ocultar configuracoes
    const configContainer = document.getElementById('configContainer');
    const configSection = configContainer.closest('.config-section-inline');
    
    if (disparo.TipoDisparo === 'Grupos' || isDisparoApiOficial(disparo)) {
        console.log('Disparo de grupos ou API Oficial — ocultando configuracoes');
        configSection.style.display = 'none';
        if (isDisparoApiOficial(disparo)) carregarCustoDisparo(disparo.id || getIdDisparo());
        return;
    } else {
        console.log('Disparo individual detectado - mostrando configuracoes');
        configSection.style.display = 'block';
    }
    
    const horario = `${disparo.StartTime || '-'} às ${disparo.EndTime || '-'}`;
    document.getElementById('horarioDisparo').textContent = horario;
    
    // Formatar dias da semana
    console.log('Disparo.DiasSelecionados:', disparo.DiasSelecionados);
    const dias = formatarDiasSemana(disparo.DiasSelecionados);
    console.log('Dias formatados:', dias);
    document.getElementById('diasDisparo').textContent = dias;
    
    const intervalo = `${disparo.intervaloMin || '-'} a ${disparo.intervaloMax || '-'} seg`;
    document.getElementById('intervaloDisparo').textContent = intervalo;
    
    const pausa = `${disparo.PausaAposMensagens || '-'} msg, ${disparo.PausaMinutos || '-'} min`;
    document.getElementById('pausaDisparo').textContent = pausa;
    
    // Extrair conexoes únicas das linhas de detalhe; se vazio, usar idConexoes do disparo
    const conexoes = extrairConexoesUnicas(mensagens);
    const conexoesEl = document.getElementById('conexoesDisparo');
    conexoesEl.textContent = conexoes;
    if (conexoes === '-' && disparo.idConexoes && Array.isArray(disparo.idConexoes) && disparo.idConexoes.length > 0 && window.supabase) {
        window.supabase
            .from('SAAS_Conexões')
            .select('NomeConexao, instanceName')
            .in('id', disparo.idConexoes)
            .then(({ data, error }) => {
                if (error || !data || !data.length) return;
                const names = [...new Set(data.map((x) => x.NomeConexao || x.instanceName).filter(Boolean))];
                if (names.length && document.getElementById('conexoesDisparo')) {
                    document.getElementById('conexoesDisparo').textContent = names.join(', ');
                }
            });
    }
    
    // Atualizar previsão de finalização
    const previsao = calcularPrevisaoFinalizacao(mensagens, disparo);
    const previsaoElement = document.getElementById('previsaoFinalizacao');
    if (previsaoElement) previsaoElement.textContent = previsao;

    if (previsaoElement) {
        if (previsao === 'A definir') {
            previsaoElement.classList.add('definir');
            previsaoElement.classList.remove('cancelado');
        } else if (previsao === '-' && disparo.StatusDisparo === 'Cancelado') {
            previsaoElement.classList.add('cancelado');
            previsaoElement.classList.remove('definir');
        } else {
            previsaoElement.classList.remove('definir', 'cancelado');
        }
    }
    sincronizarPrevisaoFinalizacaoIcone(previsao, disparo);
}

function sincronizarPrevisaoFinalizacaoIcone(previsao, disparo) {
    const wrap = document.getElementById('previsaoFinalizacaoIconWrap');
    const icon = document.getElementById('previsaoFinalizacaoIcon');
    if (!wrap || !icon) return;
    const states = ['is-finalizado', 'is-pendente', 'is-cancelado', 'is-vazio', 'is-data', 'is-alerta'];
    wrap.classList.remove(...states);
    const iconSize = 'fa-solid text-[1.15rem] sm:text-xl';
    const statusStr = disparo && disparo.StatusDisparo != null ? String(disparo.StatusDisparo) : '';
    const cancelado = /cancel/i.test(statusStr);

    if (previsao === 'Finalizado') {
        wrap.classList.add('is-finalizado');
        icon.className = iconSize + ' fa-circle-check';
    } else if (previsao === 'A definir') {
        wrap.classList.add('is-pendente');
        icon.className = iconSize + ' fa-pause-circle';
    } else if (previsao === '-' && cancelado) {
        wrap.classList.add('is-cancelado');
        icon.className = iconSize + ' fa-ban';
    } else if (previsao === '-') {
        wrap.classList.add('is-vazio');
        icon.className = iconSize + ' fa-calendar-xmark';
    } else if (previsao === 'Data inválida') {
        wrap.classList.add('is-alerta');
        icon.className = iconSize + ' fa-triangle-exclamation';
    } else {
        wrap.classList.add('is-data');
        icon.className = iconSize + ' fa-calendar-check';
    }
}

function calcularPrevisaoFinalizacao(arrayMensagens, disparo) {
    if (disparo && disparo.StatusDisparo) {
        const sd = String(disparo.StatusDisparo);
        if (/finaliz|conclu/i.test(sd)) return 'Finalizado';
        if (/pausad/i.test(sd)) return 'A definir';
        if (/cancel/i.test(sd)) return '-';
    }
    if (!arrayMensagens || arrayMensagens.length === 0) return '-';
    const withDate = arrayMensagens.filter(m => {
        if (!m || !m.dataEnvio) return false;
        const t = new Date(m.dataEnvio).getTime();
        return !isNaN(t);
    });
    if (withDate.length === 0) return '-';
    const ultimoDisparo = withDate.reduce((latest, current) =>
        new Date(current.dataEnvio) > new Date(latest.dataEnvio) ? current : latest
    );
    return formatarDataHora(ultimoDisparo.dataEnvio);
}

function normalizarMensagensDisparo(raw) {
    if (raw == null) return [];
    if (typeof raw === 'string') {
        const t = raw.trim();
        if (!t) return [];
        try {
            const p = JSON.parse(t);
            if (Array.isArray(p)) return p;
            if (p && typeof p === 'object') return [p];
            return [];
        } catch (e) {
            return [];
        }
    }
    if (Array.isArray(raw)) return raw;
    if (typeof raw === 'object') return [raw];
    return [];
}

function escaparAttrUrl(u) {
    return String(u).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
}

function escapeHtmlPreview(s) {
    return String(s)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');
}

function formatPreviewVariableLabelDetalhes(name) {
    const n = String(name || '').trim();
    if (n === 'diadasemana') return 'Dia da semana';
    return n.split('_').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
}

/** Mesmo visual do preview em disparos-individual: pill verde; tempo com valor real; nome e demais como &lt;Label&gt; */
function aplicarVariaveisTempoNoTextoPreview(texto, tempoVarsValues) {
    if (!texto) return '';
    const pill =
        'background: rgba(__HUB_COR_RGB__, 0.15); color: #__HUB_COR__; font-weight: 600; padding: 2px 6px; border-radius: 4px; border: 1px solid rgba(__HUB_COR_RGB__, 0.3); font-size: 0.85em;';
    let t = texto.replace(/\*(.*?)\*/g, '<strong>$1</strong>');
    t = t.replace(/_(.*?)_/g, '<em>$1</em>');
    t = t.replace(/<([^>]+)>/g, (match, rawVar) => {
        const norm = String(rawVar).trim().toLowerCase().replace(/\s+/g, '_');
        if (!norm) return match;
        if (tempoVarsValues[norm] != null && tempoVarsValues[norm] !== '') {
            return '<span style="' + pill + '">' + escapeHtmlPreview(tempoVarsValues[norm]) + '</span>';
        }
        if (norm === 'nome') {
            return '<span style="' + pill + '">&lt;Nome&gt;</span>';
        }
        const label = formatPreviewVariableLabelDetalhes(norm);
        return '<span style="' + pill + '">&lt;' + escapeHtmlPreview(label) + '&gt;</span>';
    });
    return t;
}

function criarPreviewMensagens(mensagens) {
    const grid = document.getElementById('messagesGrid');
    if (!grid) return;
    const list = normalizarMensagensDisparo(mensagens);
    if (list.length === 0) {
        grid.innerHTML = '<p class="text-sm text-slate-500 dark:text-slate-400">Nenhuma mensagem cadastrada neste disparo.</p>';
        return;
    }

    const now = new Date();
    const hora = now.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
    const data = now.toLocaleDateString('pt-BR');
    const diasSemana = ['Domingo', 'Segunda-feira', 'Terça-feira', 'Quarta-feira', 'Quinta-feira', 'Sexta-feira', 'Sábado'];
    const diadasemana = diasSemana[now.getDay()];
    const meses = ['Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho', 'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'];
    const mes = meses[now.getMonth()];
    const currentHour = now.getHours();
    let saudacao;
    if (currentHour >= 5 && currentHour < 12) saudacao = 'Bom dia';
    else if (currentHour >= 12 && currentHour < 18) saudacao = 'Boa tarde';
    else saudacao = 'Boa noite';

    const tempoVarsValues = {
        saudacao: saudacao,
        hora: hora,
        data: data,
        diadasemana: diadasemana,
        mes: mes
    };

    let bubbles = '';
    let firstBubble = true;
    const mt = () => {
        const v = firstBubble ? '0' : '10px';
        firstBubble = false;
        return v;
    };

    for (let i = 0; i < list.length; i++) {
        const msg = list[i] || {};
        const textoBruto = (msg.text || msg.Mensagem || msg.mensagem || '').trim();
        const media = msg.media && typeof msg.media === 'object' ? msg.media : null;
        const hasText = !!textoBruto;
        const hasMedia = !!(media && (media.link || media.filename || media.type));

        if (hasText) {
            const textoHtml = aplicarVariaveisTempoNoTextoPreview(textoBruto, tempoVarsValues);
            bubbles +=
                '<div style="margin-left:auto;max-width:92%;background:#dcf8c6;border-radius:10px;padding:12px 12px 8px 12px;box-shadow:0 1px 1px rgba(0,0,0,0.1);margin-top:' +
                mt() +
                ';">' +
                '<div style="color:#0f172a;font-size:14px;line-height:1.45;">' +
                textoHtml +
                '</div>' +
                '<div style="text-align:right;color:#64748b;font-size:11px;margin-top:6px;">' +
                hora +
                '</div></div>';
        }
        if (hasMedia) {
            const fname = escapeHtml(media.filename || 'Anexo');
            const link = media.link ? String(media.link).trim() : '';
            const mType = String(media.type || '').toLowerCase();
            let inner;
            if (link && (mType === 'image' || /\.(jpe?g|png|gif|webp)(\?|#|$)/i.test(link))) {
                inner =
                    '<img src="' +
                    escaparAttrUrl(link) +
                    '" alt="" style="max-width:100%;max-height:220px;object-fit:contain;border-radius:8px;display:block;margin:0 auto;">';
            } else if (link && mType === 'video') {
                inner =
                    '<video src="' +
                    escaparAttrUrl(link) +
                    '" controls style="max-width:100%;max-height:220px;border-radius:8px;display:block;margin:0 auto;"></video>';
            } else if (link && mType === 'audio') {
                inner = '<audio src="' + escaparAttrUrl(link) + '" controls style="width:100%;margin-top:8px;"></audio>';
            } else if (link) {
                inner =
                    '<a href="' +
                    escaparAttrUrl(link) +
                    '" target="_blank" rel="noopener noreferrer" style="color:#0f172a;font-size:13px;font-weight:700;word-break:break-all;">' +
                    (fname || 'Abrir anexo') +
                    '</a>';
            } else {
                inner =
                    '<div style="min-height:64px;border:1px solid #cbd5e1;border-radius:8px;background:#e2e8f0;display:flex;align-items:center;justify-content:center;color:#64748b;font-size:12px;font-weight:600;padding:8px;">' +
                    fname +
                    '</div>';
            }
            bubbles +=
                '<div style="margin-left:auto;max-width:92%;background:#dcf8c6;border-radius:10px;padding:8px;box-shadow:0 1px 1px rgba(0,0,0,0.1);margin-top:' +
                mt() +
                ';">' +
                inner +
                '<div style="text-align:right;color:#64748b;font-size:11px;margin-top:6px;">' +
                hora +
                '</div></div>';
        }
    }

    if (!bubbles) {
        grid.innerHTML = '<p class="text-sm text-slate-500 dark:text-slate-400">Nenhum texto ou mídia neste disparo.</p>';
        return;
    }
    grid.innerHTML = bubbles;
}

function determinarTipoMensagem(mensagem) {
    if (mensagem.media && mensagem.media.filename) {
        return mensagem.media.type || 'document';
    }
    return 'text';
}

function traduzirTipoMensagem(tipo) {
    const traducoes = {
        'text': 'texto',
        'image': 'imagem',
        'video': 'video',
        'audio': 'audio',
        'document': 'documento'
    };
    return traducoes[tipo] || 'texto';
}

function renderizarTabelaDetalhes(mensagens, mensagensDisparo, totalCount) {
    if (!mensagens || !Array.isArray(mensagens)) {
        mensagens = [];
    }
    totalDetalhesCount = totalCount ?? mensagens.length;
    currentPageData = mensagens;
    currentPage = 1;
    currentFilter = 'all';

    const statusFilter = document.getElementById('statusFilter');
    if (statusFilter) {
        statusFilter.value = 'all';
    }

    atualizarTabela();
    atualizarInfoFiltro();
    atualizarPaginacao();

    const prevBtn = document.getElementById('prevPage');
    const nextBtn = document.getElementById('nextPage');

    if (statusFilter) {
        statusFilter.removeEventListener('change', aplicarFiltro);
        statusFilter.addEventListener('change', aplicarFiltro);
    }
    if (prevBtn) {
        prevBtn.removeEventListener('click', paginaAnterior);
        prevBtn.addEventListener('click', paginaAnterior);
    }
    if (nextBtn) {
        nextBtn.removeEventListener('click', proximaPagina);
        nextBtn.addEventListener('click', proximaPagina);
    }

    const buscaHistorico = document.getElementById('buscaHistoricoEnvios');
    if (buscaHistorico) {
        buscaHistorico.removeEventListener('input', onBuscaHistoricoEnviosInput);
        buscaHistorico.addEventListener('input', onBuscaHistoricoEnviosInput);
    }
}

function escapeHtml(s) {
    if (s == null || s === '') return '';
    return String(s)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');
}

/** Remove sufixos JID do WhatsApp; exibe o identificador como veio (sem formatação). */
function limparJidWhatsApp(s) {
    if (s == null || s === '') return '';
    let t = String(s).trim();
    t = t.replace(/@s\.whatsapp\.net$/i, '');
    t = t.replace(/@c\.us$/i, '');
    t = t.replace(/@g\.us$/i, '');
    return t;
}

function formatarDataHoraRelativa(dataString) {
    if (!dataString) return '';
    const data = new Date(dataString);
    if (isNaN(data.getTime())) return 'Data inválida';
    const now = new Date();
    const sameDay = data.getDate() === now.getDate() && data.getMonth() === now.getMonth() && data.getFullYear() === now.getFullYear();
    const hora = data.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
    if (sameDay) return `Hoje, ${hora}`;
    const y = new Date(now);
    y.setDate(y.getDate() - 1);
    if (data.getDate() === y.getDate() && data.getMonth() === y.getMonth() && data.getFullYear() === y.getFullYear()) {
        return `Ontem, ${hora}`;
    }
    return `${data.toLocaleDateString('pt-BR', { day: '2-digit', month: 'short' })}, ${hora}`;
}

function atualizarTabela() {
    const tableBody = document.getElementById('disparosTableBody');
    if (!tableBody) {
        return;
    }
    tableBody.innerHTML = '';

    const pageData = Array.isArray(currentPageData) ? currentPageData : [];
    const linhasVisiveis = getHistoricoLinhasFiltradosBusca(pageData);
    const mostrarLeitura = isDisparoApiOficial(dadosDisparo);
    const colSpanVazio = mostrarLeitura ? 6 : 5;

    if (pageData.length === 0) {
        const row = document.createElement('tr');
        const isLightMode = document.body.classList.contains('light-mode');
        const textColor = isLightMode ? '#666' : 'rgba(255,255,255,0.6)';
        row.innerHTML = `<td colspan="${colSpanVazio}" style="text-align: center; color: ${textColor}; padding: 40px;">Nenhum contato encontrado</td>`;
        tableBody.appendChild(row);
        atualizarHistoricoRodapeTexto();
        return;
    }

    if (linhasVisiveis.length === 0) {
        const row = document.createElement('tr');
        row.innerHTML = `<td colspan="${colSpanVazio}" class="px-6 py-10 text-center text-sm font-medium text-slate-500">Nenhum resultado para a busca nesta pagina.</td>`;
        tableBody.appendChild(row);
        atualizarHistoricoRodapeTexto();
        return;
    }

    const isGrupo = dadosDisparo && dadosDisparo.TipoDisparo === 'Grupos';

    linhasVisiveis.forEach((mensagem) => {
        const row = document.createElement('tr');
        const norm = normalizeDetailStatus(mensagem.Status);

        if (norm === 'failed') {
            row.className = 'historico-row-falha hover:bg-slate-50/80 transition-colors group cursor-default';
        } else {
            row.className = 'hover:bg-slate-50/80 transition-colors group cursor-default';
        }

        let tituloLinha1;
        let subLinhaHtml = '';
        let tituloContatoClass = 'font-bold text-slate-900 text-sm';
        if (isGrupo) {
            tituloLinha1 = mensagem.NomeGrupo || mensagem.nomeGrupo || 'Grupo sem nome';
            subLinhaHtml = '<p class="text-[11px] font-mono text-slate-500 mt-0.5">Grupo</p>';
        } else {
            const telRaw = mensagem.TelefoneContato || '';
            const telDisplay = limparJidWhatsApp(telRaw);
            const nomeC = (mensagem.nomeContato || mensagem.NomeContato || '').trim();
            tituloLinha1 = nomeC || telDisplay || '—';
            if (nomeC && telDisplay) {
                subLinhaHtml = `<p class="text-[11px] font-mono text-slate-500 mt-0.5">${escapeHtml(telDisplay)}</p>`;
            } else if (!nomeC && telDisplay) {
                tituloContatoClass = 'font-bold text-slate-900 text-sm font-mono text-[13px] tracking-tight';
            }
        }

        let statusHtml;
        const erroTitleAttr = mensagem.mensagemErro ? ` title="${escapeHtml(mensagem.mensagemErro)}"` : '';
        const erroCursorClass = mensagem.mensagemErro ? ' cursor-help' : '';
        if (norm === 'sent') {
            statusHtml = `<span class="inline-flex items-center gap-1.5 w-fit bg-emerald-50 text-emerald-700 border border-emerald-200 px-2.5 py-1 rounded-md text-[10px] font-bold tracking-wide"><i class="fa-solid fa-check-double text-emerald-500"></i>Enviado</span>`;
        } else if (norm === 'failed') {
            statusHtml = `<span class="inline-flex items-center gap-1.5 w-fit bg-red-50 text-red-700 border border-red-200 px-2.5 py-1 rounded-md text-[10px] font-bold tracking-wide${erroCursorClass}"${erroTitleAttr}><i class="fa-solid fa-triangle-exclamation text-red-500"></i>Falha</span>`;
        } else {
            statusHtml = `<span class="inline-flex items-center gap-1.5 w-fit bg-amber-50 text-amber-700 border border-amber-200 px-2.5 py-1 rounded-md text-[10px] font-bold tracking-wide"><i class="fa-regular fa-clock text-amber-500"></i>Pendente</span>`;
        }
        if (mensagem.mensagemErro) {
            statusHtml += ` <span class="inline-flex align-middle" title="${escapeHtml(mensagem.mensagemErro)}"><i class="fa-solid fa-circle-info text-red-400 text-xs cursor-help"></i></span>`;
        }

        let lidaCellHtml = '';
        if (mostrarLeitura) {
            const foiLida = mensagem.mensagemLida === true;
            let lidaHtml;
            if (foiLida) {
                const dataLidaTitle = mensagem.dataMensagemLida
                    ? ` title="Lida em ${escapeHtml(formatarDataHoraRelativa(mensagem.dataMensagemLida))}"`
                    : '';
                lidaHtml = `<span class="inline-flex items-center gap-1.5 w-fit bg-violet-50 text-violet-700 border border-violet-200 px-2.5 py-1 rounded-md text-[10px] font-bold tracking-wide"${dataLidaTitle}><i class="fa-solid fa-eye text-violet-500"></i>Lida</span>`;
            } else {
                lidaHtml = `<span class="inline-flex items-center gap-1.5 w-fit bg-slate-50 text-slate-500 border border-slate-200 px-2.5 py-1 rounded-md text-[10px] font-bold tracking-wide"><i class="fa-regular fa-eye-slash text-slate-400"></i>Não lida</span>`;
            }
            lidaCellHtml = `<td class="px-6 py-4 align-middle">${lidaHtml}</td>`;
        }

        let dataCell;
        if (norm === 'pending' && !mensagem.dataEnvio) {
            dataCell = `<span class="text-xs font-medium text-slate-400 italic">A aguardar fila</span>`;
        } else if (mensagem.dataEnvio) {
            dataCell = `<span class="text-xs font-bold text-slate-700">${escapeHtml(formatarDataHoraRelativa(mensagem.dataEnvio))}</span>`;
        } else {
            dataCell = `<span class="text-xs font-bold text-slate-700">—</span>`;
        }

        const conexaoTxt = textoConexaoUtilizadaNaLinha(mensagem);
        let conexaoHtml;
        if (conexaoTxt) {
            conexaoHtml = `<span class="disparos-conexao-badge text-xs font-medium text-slate-500 bg-slate-100 px-2 py-1 rounded border border-slate-200">${escapeHtml(conexaoTxt)}</span>`;
        } else if (norm === 'pending') {
            conexaoHtml = `<span class="text-xs font-medium text-slate-400 italic">—</span>`;
        } else {
            conexaoHtml = `<span class="text-xs font-medium text-slate-400 italic">—</span>`;
        }

        const msgCell = previewMensagemHistoricoCelula(mensagem);

        row.innerHTML = `
            <td class="px-6 py-4 align-top">
                <p class="${tituloContatoClass}">${escapeHtml(tituloLinha1)}</p>
                ${subLinhaHtml}
            </td>
            <td class="px-6 py-4 align-middle">${msgCell}</td>
            <td class="px-6 py-4 align-middle">${statusHtml}</td>
            ${lidaCellHtml}
            <td class="px-6 py-4 align-middle">${dataCell}</td>
            <td class="px-6 py-4 align-middle">${conexaoHtml}</td>
        `;

        tableBody.appendChild(row);
    });

    atualizarHistoricoRodapeTexto();
}

function formatarDataHora(dataString) {
    try {
        const data = new Date(dataString);
        if (isNaN(data.getTime())) return 'Data inválida';
        
        const dataFormatada = data.toLocaleDateString('pt-BR', {
            day: '2-digit',
            month: '2-digit',
            year: 'numeric'
        });
        
        const horaFormatada = data.toLocaleTimeString('pt-BR', {
            hour: '2-digit',
            minute: '2-digit'
        });
        
        return `${dataFormatada} ${horaFormatada}`;
    } catch (error) {
        console.warn('Erro ao formatar data:', dataString, error);
        return 'Data inválida';
    }
}

function abrirPopupExportar() {
    const popup = document.getElementById('popupExportar');
    if (popup) {
        popup.style.display = 'flex';
    }
}

function fecharPopupExportar() {
    const popup = document.getElementById('popupExportar');
    if (popup) {
        popup.style.display = 'none';
    }
}

function escapeCSV(val) {
    if (val == null || val === '') return '';
    const str = String(val);
    if (str.indexOf(';') >= 0 || str.indexOf('"') >= 0 || str.indexOf('\n') >= 0 || str.indexOf('\r') >= 0) {
        return '"' + str.replace(/"/g, '""') + '"';
    }
    return str;
}

async function exportarContatosDisparo(tipo) {
    const disparoIdExport =
        idDisparoAtual != null
            ? idDisparoAtual
            : idDisparo != null && !isNaN(parseInt(String(idDisparo), 10))
              ? parseInt(String(idDisparo), 10)
              : null;
    if (!disparoIdExport || !userIdAtual || !window.supabase) {
        if (typeof showError === 'function') showError('Nao foi possível exportar. Recarregue a pagina.');
        return;
    }

    const rows = [];
    let from = 0;
    try {
        while (true) {
            let query = window.supabase
                .from('SAAS_Detalhes_Disparos')
                .select('id, idContato, idConexao, Status, dataEnvio, Mensagem, mensagemErro')
                .eq('idDisparo', disparoIdExport);

            if (tipo === 'pending') {
                query = query.or('Status.eq.pending,Status.eq.waiting,Status.eq.processing,Status.is.null');
            } else if (tipo === 'failed') {
                query = query.in('Status', ['failed', 'error']);
            }

            const { data, error } = await query.order('id', { ascending: true }).range(from, from + DETALHES_PAGE_SIZE - 1);

            if (error) {
                console.error('Erro ao exportar:', error);
                if (typeof showError === 'function') showError('Erro ao buscar dados para exportação.');
                return;
            }

            const batch = Array.isArray(data) ? data : [];
            rows.push(...batch);
            if (batch.length < DETALHES_PAGE_SIZE) break;
            from += DETALHES_PAGE_SIZE;
        }
    } catch (e) {
        console.error('Erro ao exportar:', e);
        if (typeof showError === 'function') showError('Erro ao buscar dados para exportação.');
        return;
    }
    const enrichedExport = await enrichDetalhesRows(rows);
    aplicarNomesConexaoCacheNasLinhas(enrichedExport);
    const mapped = enrichedExport.map(d => ({
        nome: (d.nomeContato || d.NomeGrupo || '').trim(),
        email: (d.emailContato || '').trim(),
        telefone: limparJidWhatsApp(d.TelefoneContato || ''),
        Status: normalizeDetailStatus(d.Status),
        dataEnvio: d.dataEnvio,
        Mensagem: d.Mensagem,
        mensagemErro: d.mensagemErro
    }));

    const header = 'Nome;E-mail;Telefone;Status;Data/Hora;Mensagem;Erro';
    const lines = mapped.map(r => {
        const status = r.Status || '';
        const dataHora = r.dataEnvio ? formatarDataHora(r.dataEnvio) : '';
        const msg = (r.Mensagem || '').replace(/\r?\n/g, ' ');
        const erro = (r.mensagemErro || '').replace(/\r?\n/g, ' ');
        return [
            escapeCSV(r.nome),
            escapeCSV(r.email),
            escapeCSV(r.telefone),
            escapeCSV(status),
            escapeCSV(dataHora),
            escapeCSV(msg),
            escapeCSV(erro)
        ].join(';');
    });
    const csvContent = '\uFEFF' + header + '\n' + lines.join('\n');

    const sufixo = tipo === 'all' ? 'todos' : tipo === 'pending' ? 'pendentes' : 'falhas';
    const nomeArquivo = `disparo-${disparoIdExport}-${sufixo}.csv`;
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = nomeArquivo;
    a.click();
    URL.revokeObjectURL(url);

    if (typeof showSuccess === 'function') showSuccess(`Exportados ${mapped.length} contato(s).`);
}

/** Alias usado pelos botões do popup de exportação */
async function exportarCSV(tipo) {
    await exportarContatosDisparo(tipo);
    fecharPopupExportar();
}

// Buscar detalhes
async function buscarDetalhesDisparo() {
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
        hideLoading();
        console.error('Sessão inválida. Faça login novamente.');
        return;
    }

    idDisparo = getIdDisparo();
    if (!idDisparo) {
        hideLoading();
        console.error('ID do disparo nao encontrado.');
        return;
    }

    try {
        const idDisparoNum = parseInt(idDisparo, 10);
        if (isNaN(idDisparoNum)) {
            throw new Error('ID do disparo inválido');
        }

        idDisparoAtual = idDisparoNum;
        userIdAtual = contaId;
        detalhesTabelaUsaServidor = true;
        detalhesTabelaCacheCompleto = [];

        console.log('[buscarDetalhesDisparo] idDisparoNum:', idDisparoNum, 'userId:', contaId);

        // 1) Busca configuracoes do disparo em SAAS_Disparos
        const { data: disparoData, error: errorDisparo } = await window.supabase
            .from('SAAS_Disparos')
            .select('*')
            .eq('id', idDisparoNum)
            .eq('contaId', contaId)
            .single();

        if (errorDisparo || !disparoData) {
            throw new Error(errorDisparo?.message || 'Disparo nao encontrado');
        }

        // Debug: dados do disparo (SAAS_Disparos)
        console.log('[SAAS_Disparos] disparoData:', disparoData);
        console.log('[SAAS_Disparos] disparoData keys:', disparoData ? Object.keys(disparoData) : []);

        await preencherCacheConexoesDoDisparo(disparoData, null);

        // 2) Linhas em SAAS_Detalhes_Disparos (tabela base — RLS por disparo) + enrich no cliente
        let chartArray;
        try {
            chartArray = await fetchAllDetalhesRowsForDisparo(idDisparoNum);
        } catch (errorChart) {
            throw new Error(errorChart.message || 'Erro ao carregar dados dos gráficos');
        }

        chartArray = Array.isArray(chartArray) ? chartArray : [];
        const idsCxDasLinhas = [...new Set(chartArray.map((m) => m.idConexao).filter((x) => x != null && x !== ''))];
        const idsCxFaltam = idsCxDasLinhas.filter((id) => !mapGetMultiKey(conexaoNomesPorIdCache, id));
        if (idsCxFaltam.length) await preencherCacheNomesConexoes(idsCxFaltam.map((x) => Number(x)));
        aplicarNomesConexaoCacheNasLinhas(chartArray);
        const getDataEnvio = (m) => m.dataEnvio ?? m.data_envio;
        let enviados = chartArray.filter(m => normalizeDetailStatus(m.Status) === 'sent').length;
        let falhas = chartArray.filter(m => normalizeDetailStatus(m.Status) === 'failed').length;
        let pendentes = chartArray.filter(m => normalizeDetailStatus(m.Status) === 'pending').length;
        let lidas = chartArray.filter(m => m.mensagemLida === true).length;
        const totalDetalhes = chartArray.length;

        // Fallback: nenhuma linha na base visível mas há meta no cabeçalho (MensagensDisparadas / TotalDisparos)
        const totPlano = Number(disparoData.TotalDisparos) || 0;
        const mdCab = Number(disparoData.MensagensDisparadas) || 0;
        const stDisp = String(disparoData.StatusDisparo || '');
        let usouFallbackCabecalho = false;
        if (chartArray.length === 0 && totPlano > 0) {
            usouFallbackCabecalho = true;
            if (/finaliz|conclu/i.test(stDisp)) {
                if (mdCab > 0) {
                    enviados = Math.min(mdCab, totPlano);
                    const rest = Math.max(0, totPlano - enviados);
                    falhas = 0;
                    pendentes = rest;
                } else {
                    enviados = totPlano;
                    falhas = 0;
                    pendentes = 0;
                }
            } else {
                enviados = mdCab;
                pendentes = Math.max(0, totPlano - mdCab - falhas);
            }
        }

        let chartArrayNorm = chartArray.map(m => ({
            Status: normalizeDetailStatus(m.Status),
            dataEnvio: getDataEnvio(m),
            NomeConexao: m.NomeConexao ?? null,
            InstanceName: m.InstanceName ?? null
        }));

        if (usouFallbackCabecalho && chartArrayNorm.length === 0 && (enviados > 0 || falhas > 0 || pendentes > 0)) {
            const ts = disparoData.created_at || null;
            chartArrayNorm = [
                ...Array.from({ length: enviados }, () => ({ Status: 'sent', dataEnvio: ts, NomeConexao: null, InstanceName: null })),
                ...Array.from({ length: falhas }, () => ({ Status: 'failed', dataEnvio: ts, NomeConexao: null, InstanceName: null })),
                ...Array.from({ length: pendentes }, () => ({ Status: 'pending', dataEnvio: null, NomeConexao: null, InstanceName: null }))
            ];
        }

        // 3) Primeira pagina da tabela (mesma tabela base + enrich)
        const pageCols = 'id, idDisparo, idContato, idConexao, Status, dataEnvio, Mensagem, mensagemErro, mensagemLida, dataMensagemLida';
        const { data: pageDataRaw, error: errorPage, count } = await window.supabase
            .from('SAAS_Detalhes_Disparos')
            .select(pageCols, { count: 'exact' })
            .eq('idDisparo', idDisparoNum)
            .order('id', { ascending: true })
            .range(0, itemsPerPage - 1);

        if (errorPage) {
            throw new Error(errorPage.message || 'Erro ao carregar tabela');
        }

        let primeiraPagina = await enrichDetalhesRows(Array.isArray(pageDataRaw) ? pageDataRaw : []);
        aplicarNomesConexaoCacheNasLinhas(primeiraPagina);
        primeiraPagina = primeiraPagina.map(d => ({
            ...d,
            Status: normalizeDetailStatus(d.Status),
            MensagemEnviada: d.Mensagem,
            mensagemErro: d.mensagemErro
        }));

        let primeiraPaginaFinal = primeiraPagina;
        let countTabela = count != null ? count : totalDetalhes;

        if (!primeiraPaginaFinal.length) {
            if (chartArray.length > 0) {
                detalhesTabelaUsaServidor = false;
                detalhesTabelaCacheCompleto = mapEnrichedDetalhesParaTabelaLinhas(chartArray, disparoData);
            } else if (chartArrayNorm.length > 0) {
                detalhesTabelaUsaServidor = false;
                detalhesTabelaCacheCompleto = mapChartNormParaLinhasTabela(chartArrayNorm, disparoData);
            } else if (totPlano > 0) {
                try {
                    const contatosLinhas = await fetchContatosPorEtiquetasDoDisparo(disparoData);
                    if (contatosLinhas.length > 0) {
                        const ordenado = [...contatosLinhas].sort((a, b) => (Number(a.id) || 0) - (Number(b.id) || 0));
                        const comStatus = aplicarResumoStatusNasLinhas(ordenado, enviados, falhas, pendentes);
                        const msgPad = mensagemPadraoDoDisparo(disparoData);
                        detalhesTabelaUsaServidor = false;
                        detalhesTabelaCacheCompleto = comStatus.map((r) => ({
                            ...r,
                            Mensagem: r.Mensagem || msgPad,
                            MensagemEnviada: r.MensagemEnviada || msgPad
                        }));
                    }
                } catch (e) {
                    console.warn('[detalhes] fallback etiquetas:', e);
                }
            }
            if (!detalhesTabelaUsaServidor && detalhesTabelaCacheCompleto.length) {
                primeiraPaginaFinal = detalhesTabelaCacheCompleto.slice(0, itemsPerPage);
                countTabela = detalhesTabelaCacheCompleto.length;
            }
        }

        const linhasParaTemplate = primeiraPaginaFinal.length
            ? primeiraPaginaFinal
            : (chartArray.length ? chartArray : chartArrayNorm);
        await prepararContextoApiOficial(disparoData, linhasParaTemplate);

        inserirDadosDisparo(disparoData, { enviados, falhas, pendentes, lidas, chartArray: chartArrayNorm }, primeiraPaginaFinal, countTabela);
        hideLoading();

    } catch (error) {
        console.error('Erro na requisição:', error);
        hideLoading();
        showError('Erro ao carregar detalhes: ' + (error.message || error));
    }
}

async function carregarDetalhes() {
    fecharActionsMenu();
    await buscarDetalhesDisparo();
}

function voltarHistorico() {
    window.location.href = '__HUB_BACK_URL__/disparos';
}

// Funções do Popup de Conexoes
let conexoesSelecionadas = [];
let conexoesAtivas = [];

function abrirPopupConexoes() {
            console.log('Abrindo popup de conexoes...');
const popup = document.getElementById('popupConexoes');
console.log('Elemento popup encontrado:', popup);
    
    if (popup) {
        // Forçar display diretamente no style
        popup.style.display = 'flex';
        popup.style.position = 'fixed';
        popup.style.top = '0';
        popup.style.left = '0';
        popup.style.width = '100vw';
        popup.style.height = '100vh';
        popup.style.background = 'rgba(0,0,0,0.8)';
        popup.style.zIndex = '2147483647';
        popup.style.alignItems = 'center';
        popup.style.justifyContent = 'center';
        
        console.log('Popup exibido com sucesso');
        carregarConexoesDisponiveis();
    } else {
        console.error('Elemento popupConexoes nao encontrado');
    }
}

function fecharPopupConexoes() {
    const popup = document.getElementById('popupConexoes');
    if (popup) {
        popup.style.display = 'none';
        console.log('Popup fechado com sucesso');
    }
    conexoesSelecionadas = [];
    conexoesAtivas = [];
    atualizarBotaoConfirmar();
}

async function verificarStatusConexao(conexao) {
    if (conexao.apiOficial === true) return true;
    const instanceName = conexao.instanceName || conexao.instance_name;
    const apikey = conexao.apikey || conexao.Apikey;
    if (!instanceName || !apikey) return false;
    try {
        const cx = Object.assign({}, conexao, { instanceName: instanceName, apikey: apikey, Apikey: apikey });
        if (window.HubLabelApi) {
            const statusData = await window.HubLabelApi.connectionState(cx, instanceName);
            return window.HubLabelApi.isOpenState(statusData);
        }
        const statusResp = await fetch('__HUB_EVOLUTION_URL__/instance/connectionState/' + encodeURIComponent(instanceName), {
            method: 'GET',
            headers: { apikey: apikey }
        });
        if (!statusResp.ok) return false;
        const statusData = await statusResp.json();
        const state = String((statusData && statusData.instance && statusData.instance.state) || statusData.state || statusData.status || statusData.connectionState || '').toLowerCase();
        return state === 'open' || state === 'connected';
    } catch (_) {
        return false;
    }
}

async function carregarConexoesDisponiveis() {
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
        console.error('Usuário nao autenticado');
        return;
    }

    const loadingDiv = document.getElementById('conexoesLoading');
    const gridDiv = document.getElementById('conexoesGrid');
    const progressDiv = document.getElementById('verificationProgress');

    try {
        if (loadingDiv) loadingDiv.style.display = 'block';
        if (gridDiv) gridDiv.style.display = 'none';
        if (progressDiv) {
            progressDiv.style.display = 'block';
            progressDiv.textContent = 'Carregando conexões disponíveis...';
        }

        const { data: dataConexoes, error: errorConexoes } = await window.supabase
            .from('SAAS_Conexões')
            .select('id, instanceName, NomeConexao, Telefone, FotoPerfil, Apikey, apiOficial, "provedorApi", "urlApi"')
            .eq('contaId', contaId);

        if (errorConexoes) {
            throw new Error(errorConexoes.message || 'Erro ao carregar conexoes');
        }

        const rawConnections = Array.isArray(dataConexoes) ? dataConexoes : [];
        const soApiOficial = isDisparoApiOficial(dadosDisparo);

        const candidatas = rawConnections
            .filter((conn) => {
                const nomeConexao = conn.NomeConexao || conn.nomeConexao || conn.name;
                if (!nomeConexao) return false;
                const ehOficial = conn.apiOficial === true;
                if (soApiOficial) return ehOficial;
                return !ehOficial && (conn.instanceName || conn.instance_name);
            })
            .map((conn) => ({
                ...conn,
                apikey: conn.Apikey || conn.apikey
            }));

        if (progressDiv) progressDiv.textContent = 'Verificando conexões conectadas...';

        const verificadas = await Promise.all(candidatas.map(async (conn) => {
            const isConnected = await verificarStatusConexao(conn);
            return { ...conn, isConnected, isVerifying: false };
        }));

        conexoesAtivas = verificadas.filter((conn) => conn.isConnected === true);

        if (progressDiv) {
            progressDiv.textContent = conexoesAtivas.length
                ? `${conexoesAtivas.length} conexão(ões) conectada(s)`
                : 'Nenhuma conexão com status conectado';
        }

        if (conexoesAtivas.length === 0) {
            const isLightMode = document.body.classList.contains('light-mode');
            const textColor = isLightMode ? '#666' : 'rgba(255,255,255,0.7)';
            if (gridDiv) {
                gridDiv.innerHTML = `<p style="text-align: center; color: ${textColor}; padding: 20px;">Nenhuma conexão conectada. Conecte um WhatsApp primeiro.</p>`;
            }
        } else {
            renderizarConexoes(conexoesAtivas);
        }

    } catch (error) {
        console.error('Erro ao carregar conexoes:', error);
        if (progressDiv) progressDiv.textContent = 'Erro ao carregar conexoes';
        const isLightMode = document.body.classList.contains('light-mode');
        const textColor = isLightMode ? '#666' : 'rgba(255,255,255,0.7)';
        if (gridDiv) {
            gridDiv.innerHTML = `
            <div style="text-align: center; color: #ff3b30; padding: 20px;">
                <p>Erro ao carregar conexoes</p>
                <p style="font-size: 0.9rem; margin-top: 10px; color: ${textColor};">${error.message}</p>
                <button onclick="carregarConexoesDisponiveis()" style="margin-top: 15px; padding: 8px 16px; background: #__HUB_COR__; border: none; border-radius: 6px; color: white; cursor: pointer;">Tentar Novamente</button>
            </div>
        `;
        }
    } finally {
        if (loadingDiv) loadingDiv.style.display = 'none';
        if (gridDiv) gridDiv.style.display = 'block';
    }
}

function renderizarConexoes(conexoes) {
    const grid = document.getElementById('conexoesGrid');
    if (!grid) return;
    grid.innerHTML = '';

    const isLightMode = document.body.classList.contains('light-mode');
    const bgColor = isLightMode ? 'rgba(0, 0, 0, 0.03)' : 'rgba(255, 255, 255, 0.05)';
    const borderColor = isLightMode ? 'rgba(0, 0, 0, 0.1)' : 'rgba(255, 255, 255, 0.1)';
    const textColor = isLightMode ? '#333' : '#fff';
    const borderCheckColor = isLightMode ? 'rgba(0, 0, 0, 0.3)' : 'rgba(255, 255, 255, 0.3)';

    conexoes.forEach((conexao) => {
        const item = document.createElement('div');
        item.style.cssText = `display: flex; align-items: center; gap: 12px; padding: 16px; background: ${bgColor}; border: 1px solid ${borderColor}; border-radius: 12px; cursor: pointer; transition: all 0.3s ease; margin-bottom: 8px;`;
        item.onclick = () => toggleConexaoSelecao(conexao.id, item);

        const nomeConexao = conexao.NomeConexao || conexao.nomeConexao || conexao.name || 'Conexao sem nome';

        item.innerHTML = `
            <div style="width: 20px; height: 20px; border: 2px solid ${borderCheckColor}; border-radius: 4px; display: flex; align-items: center; justify-content: center; transition: all 0.3s ease;"></div>
            <div style="flex: 1;">
                <div style="color: ${textColor}; font-weight: 600; margin-bottom: 4px;">${nomeConexao}</div>
                <div style="font-size: 0.85rem; display: flex; align-items: center; gap: 6px;">
                    <div style="width: 8px; height: 8px; border-radius: 50%; background: #__HUB_COR__;"></div>
                    <span style="color: #__HUB_COR__;">Conectado</span>
                </div>
            </div>
        `;

        grid.appendChild(item);
    });
}

function updateConexaoStatus(index, conexao, isConnected) {
    const grid = document.getElementById('conexoesGrid');
    const items = grid.children;
    
    if (items[index]) {
        const item = items[index];
        const statusIndicator = item.querySelector('div[style*="border-radius: 50%"]');
        const statusText = item.querySelector('span');
        const isLightMode = document.body.classList.contains('light-mode');
        
        if (statusIndicator && statusText) {
            if (isConnected) {
                // Conexao conectada - normal
                statusIndicator.style.background = '#__HUB_COR__';
                statusIndicator.style.animation = 'none';
                statusText.textContent = 'Conectado';
                statusText.style.color = '#__HUB_COR__';
                item.style.cursor = 'pointer';
                item.style.opacity = '1';
                if (isLightMode) {
                    item.style.background = 'rgba(0, 0, 0, 0.03)';
                    item.style.borderColor = 'rgba(0, 0, 0, 0.1)';
                }
                console.log(`Conexao ${index} marcada como CONECTADA`);
            } else {
                // Conexao desconectada - opaca e nao clicável
                statusIndicator.style.background = '#ff3b30';
                statusIndicator.style.animation = 'none';
                statusText.textContent = 'Desconectado';
                statusText.style.color = '#ff3b30';
                item.style.cursor = 'not-allowed';
                item.style.opacity = '0.5';
                if (isLightMode) {
                    item.style.background = 'rgba(0, 0, 0, 0.02)';
                    item.style.borderColor = 'rgba(0, 0, 0, 0.05)';
                } else {
                    item.style.background = 'rgba(255, 255, 255, 0.02)';
                }
                console.log(`Conexao ${index} marcada como DESCONECTADA`);
            }
        }
    }
}

function toggleConexaoSelecao(idConexao, element) {
    console.log('Tentando selecionar conexao:', idConexao);
    console.log('Conexoes ativas:', conexoesAtivas);
    
    // Encontrar a conexao correspondente
    const conexao = conexoesAtivas.find(conn => {
        const connId = String(conn.id);
        const targetId = String(idConexao);
        const match = connId === targetId;
        
        console.log('Comparando:', {
            connId: connId,
            targetId: targetId,
            match: match
        });
        return match;
    });
    console.log('🎯 Conexao encontrada:', conexao);
    
    // Verificar se a conexao foi encontrada
    if (!conexao) {
        console.log('Conexao nao encontrada no array conexoesAtivas');
        return;
    }
    
    // Verificar se a conexao está desconectada ou ainda verificando
    if (conexao.isConnected === false || conexao.isVerifying) {
        console.log('Conexao nao pode ser selecionada:', {
            isConnected: conexao.isConnected,
            isVerifying: conexao.isVerifying
        });
        return; // Nao permite selecao
    }
    
    console.log('Conexao pode ser selecionada:', conexao);
    console.log('Estado atual no array conexoesAtivas:', {
        isConnected: conexao.isConnected,
        isVerifying: conexao.isVerifying
    });
    
    const index = conexoesSelecionadas.indexOf(idConexao);
    const isLightMode = document.body.classList.contains('light-mode');
    const bgNormal = isLightMode ? 'rgba(0, 0, 0, 0.03)' : 'rgba(255, 255, 255, 0.05)';
    const borderNormal = isLightMode ? 'rgba(0, 0, 0, 0.1)' : 'rgba(255, 255, 255, 0.1)';
    
    if (index > -1) {
        // Remover da selecao
        conexoesSelecionadas.splice(index, 1);
        element.style.background = bgNormal;
        element.style.borderColor = borderNormal;
        element.querySelector('div').style.background = 'transparent';
        element.querySelector('div').innerHTML = '';
    } else {
        // Adicionar à selecao
        conexoesSelecionadas.push(idConexao);
        element.style.background = 'rgba(__HUB_COR_RGB__, 0.15)';
        element.style.borderColor = '#__HUB_COR__';
        element.querySelector('div').style.background = '#__HUB_COR__';
        element.querySelector('div').innerHTML = '✓';
        element.querySelector('div').style.color = 'white';
        element.querySelector('div').style.fontWeight = 'bold';
    }

    atualizarBotaoConfirmar();
}

function atualizarBotaoConfirmar() {
    const btnConfirmar = document.getElementById('btnConfirmarConexoes');
    if (btnConfirmar) btnConfirmar.disabled = conexoesSelecionadas.length === 0;
}

async function vincularConexoes() {
    return confirmarAdicionarConexoes();
}

async function confirmarAdicionarConexoes() {
    if (conexoesSelecionadas.length === 0) {
        showError('Selecione pelo menos uma conexao');
        return;
    }

    let contaId;
    try {
        contaId = await obterUserIdComStatus();
    } catch (error) {
        if (error.message === 'STATUS_BLOQUEADO') {
            return;
        }
        throw error;
    }
    const idDisparo = getIdDisparo();
    
    console.log('Valores obtidos:', {
        contaId: contaId,
        idDisparo: idDisparo,
        conexoesSelecionadas: conexoesSelecionadas
    });
    
    if (!contaId || !idDisparo) {
        console.error('userId ou idDisparo nao encontrados');
        showError('Erro: Dados do disparo nao encontrados. Recarregue a pagina.');
        return;
    }
    
    // Converter idDisparo para numero
    const idDisparoNum = parseInt(idDisparo);
    if (isNaN(idDisparoNum)) {
        console.error('idDisparo nao é um numero válido:', idDisparo);
        showError('Erro: ID do disparo inválido. Recarregue a pagina.');
        return;
    }

    const btnConfirmar = document.getElementById('btnConfirmarConexoes');
    if (btnConfirmar) {
        btnConfirmar.disabled = true;
        btnConfirmar.innerHTML = 'Adicionando...';
    }

    try {
        console.log('🚀 Enviando requisição para adicionar conexoes:', {
            contaId: contaId,
            idDisparo: idDisparoNum,
            idConexoes: conexoesSelecionadas
        });

        const { error } = await window.supabase.rpc('add_connections_disparo', {
            p_disparo_id: idDisparoNum,
            p_conn_ids: conexoesSelecionadas,
            p_user_id: contaId
        });

        if (error) {
            throw new Error(error.message || 'Erro ao vincular conexoes');
        }

        console.log('Conexoes adicionadas com sucesso');
        fecharPopupConexoes();
        
        // Recarregar detalhes do disparo
        await buscarDetalhesDisparo();
        
        // Mostrar mensagem de sucesso
        showSuccess('Conexoes adicionadas com sucesso! O disparo será retomado automaticamente.');
    } catch (error) {
        console.error('Erro ao adicionar conexoes:', error);
        showError('Erro ao adicionar conexoes: ' + error.message);
    } finally {
        if (btnConfirmar) {
            btnConfirmar.disabled = conexoesSelecionadas.length === 0;
            btnConfirmar.innerHTML = '<i class="fa-solid fa-check mr-2"></i> Vincular Conexões Selecionadas';
        }
    }
}

// Adicionar event listeners
document.addEventListener('DOMContentLoaded', function() {
    console.log('Configurando event listeners...');
    
    // Event listener para o botao "Adicionar Conexoes"
    const btnAdicionarConexoes = document.getElementById('btnAdicionarConexoes');
    if (btnAdicionarConexoes) {
        btnAdicionarConexoes.addEventListener('click', function(e) {
            console.log('Botao Adicionar Conexoes clicado!');
            e.preventDefault();
            abrirPopupConexoes();
        });
        console.log('Event listener do botao adicionado com sucesso');
    } else {
        console.error('Botao btnAdicionarConexoes nao encontrado');
    }

    // Event listener para fechar popup ao clicar fora
    const popupOverlay = document.getElementById('popupConexoes');
    if (popupOverlay) {
        popupOverlay.addEventListener('click', function(e) {
            if (e.target === popupOverlay) {
                console.log('Clicou fora do popup, fechando...');
                fecharPopupConexoes();
            }
        });
        console.log('Event listener do popup adicionado com sucesso');
    } else {
        console.error('Elemento popupConexoes nao encontrado');
    }

    // Event listener para fechar com ESC
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            const popup = document.getElementById('popupConexoes');
            if (popup && popup.style.display === 'flex') {
                fecharPopupConexoes();
            }
        }
    });
});

// Inicialização
async function inicializarPagina() {
    carregarVersao();
    const contaId = await checkAuth();
    if (contaId) {
        await buscarDetalhesDisparo();
    }
}







if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', inicializarPagina);
} else {
    inicializarPagina();
}

documentoCarregado();
