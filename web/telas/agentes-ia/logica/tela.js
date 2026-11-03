import { exporNoWindow } from '@/nucleo/legado.js';
import { getCookie, setCookie } from '@/nucleo/cookies.js';
import { verificarMostrarMenuAdmin, navigateToPage, normalizeMenuOcultarId, applyMenuOcultarClasses, initMenuOcultar, clearMenuOcultarCache } from '@/nucleo/menu.js';

// Nomes globais do script antigo (usados em onclick="..." e por outros scripts da tela).
exporNoWindow({
    get getCookie() { return getCookie; },
    get setCookie() { return setCookie; },
    get obterUserIdComStatus() { return obterUserIdComStatus; }, set obterUserIdComStatus(v) { obterUserIdComStatus = v; },
    get getSecureUserId() { return getSecureUserId; }, set getSecureUserId(v) { getSecureUserId = v; },
    get logoutAndRedirectAcessoBloqueado() { return logoutAndRedirectAcessoBloqueado; }, set logoutAndRedirectAcessoBloqueado(v) { logoutAndRedirectAcessoBloqueado = v; },
    get carregarVersao() { return carregarVersao; }, set carregarVersao(v) { carregarVersao = v; },
    get checkAuth() { return checkAuth; }, set checkAuth(v) { checkAuth = v; },
    get verificarMostrarMenuAdmin() { return verificarMostrarMenuAdmin; },
    get setAgenteModalLoading() { return setAgenteModalLoading; }, set setAgenteModalLoading(v) { setAgenteModalLoading = v; },
    get mesclarAgenteNaLista() { return mesclarAgenteNaLista; }, set mesclarAgenteNaLista(v) { mesclarAgenteNaLista = v; },
    get buscarAgenteCompleto() { return buscarAgenteCompleto; }, set buscarAgenteCompleto(v) { buscarAgenteCompleto = v; },
    get carregarAgentes() { return carregarAgentes; }, set carregarAgentes(v) { carregarAgentes = v; },
    get carregarCreditos() { return carregarCreditos; }, set carregarCreditos(v) { carregarCreditos = v; },
    get calcularDataProximoMes() { return calcularDataProximoMes; }, set calcularDataProximoMes(v) { calcularDataProximoMes = v; },
    get atualizarExibicaoCreditos() { return atualizarExibicaoCreditos; }, set atualizarExibicaoCreditos(v) { atualizarExibicaoCreditos = v; },
    get navigateToPage() { return navigateToPage; },
    get logout() { return logout; }, set logout(v) { logout = v; },
    get showToast() { return showToast; }, set showToast(v) { showToast = v; },
    get parseAgenteJsonField() { return parseAgenteJsonField; }, set parseAgenteJsonField(v) { parseAgenteJsonField = v; },
    get normalizarDadosAgenteParaEdicao() { return normalizarDadosAgenteParaEdicao; }, set normalizarDadosAgenteParaEdicao(v) { normalizarDadosAgenteParaEdicao = v; },
    get parseAgenteModeloJsonField() { return parseAgenteModeloJsonField; }, set parseAgenteModeloJsonField(v) { parseAgenteModeloJsonField = v; },
    get mapModeloAgenteParaFormulario() { return mapModeloAgenteParaFormulario; }, set mapModeloAgenteParaFormulario(v) { mapModeloAgenteParaFormulario = v; },
    get carregarModelosAgenteSelect() { return carregarModelosAgenteSelect; }, set carregarModelosAgenteSelect(v) { carregarModelosAgenteSelect = v; },
    get aplicarModeloAgenteSelecionado() { return aplicarModeloAgenteSelecionado; }, set aplicarModeloAgenteSelecionado(v) { aplicarModeloAgenteSelecionado = v; },
    get abrirModalCriarAgente() { return abrirModalCriarAgente; }, set abrirModalCriarAgente(v) { abrirModalCriarAgente = v; },
    get toggleIntervaloAgruparMensagens() { return toggleIntervaloAgruparMensagens; }, set toggleIntervaloAgruparMensagens(v) { toggleIntervaloAgruparMensagens = v; },
    get toggleOpcoesAgente() { return toggleOpcoesAgente; }, set toggleOpcoesAgente(v) { toggleOpcoesAgente = v; },
    get fecharModalCriarAgente() { return fecharModalCriarAgente; }, set fecharModalCriarAgente(v) { fecharModalCriarAgente = v; },
    get followupNovoId() { return followupNovoId; }, set followupNovoId(v) { followupNovoId = v; },
    get followupPassoPadrao() { return followupPassoPadrao; }, set followupPassoPadrao(v) { followupPassoPadrao = v; },
    get followupEtapaPadrao() { return followupEtapaPadrao; }, set followupEtapaPadrao(v) { followupEtapaPadrao = v; },
    get followupItemPadrao() { return followupItemPadrao; }, set followupItemPadrao(v) { followupItemPadrao = v; },
    get followupEstadoPadrao() { return followupEstadoPadrao; }, set followupEstadoPadrao(v) { followupEstadoPadrao = v; },
    get followupSlugFromNome() { return followupSlugFromNome; }, set followupSlugFromNome(v) { followupSlugFromNome = v; },
    get followupMensagemDoPasso() { return followupMensagemDoPasso; }, set followupMensagemDoPasso(v) { followupMensagemDoPasso = v; },
    get followupSplitAtraso() { return followupSplitAtraso; }, set followupSplitAtraso(v) { followupSplitAtraso = v; },
    get followupJoinAtraso() { return followupJoinAtraso; }, set followupJoinAtraso(v) { followupJoinAtraso = v; },
    get followupLabelAtraso() { return followupLabelAtraso; }, set followupLabelAtraso(v) { followupLabelAtraso = v; },
    get normalizarFollowupPasso() { return normalizarFollowupPasso; }, set normalizarFollowupPasso(v) { normalizarFollowupPasso = v; },
    get normalizarFollowupEtapa() { return normalizarFollowupEtapa; }, set normalizarFollowupEtapa(v) { normalizarFollowupEtapa = v; },
    get normalizarFollowup() { return normalizarFollowup; }, set normalizarFollowup(v) { normalizarFollowup = v; },
    get followupSyncViews() { return followupSyncViews; }, set followupSyncViews(v) { followupSyncViews = v; },
    get followupAbrirAvancado() { return followupAbrirAvancado; }, set followupAbrirAvancado(v) { followupAbrirAvancado = v; },
    get followupFecharAvancado() { return followupFecharAvancado; }, set followupFecharAvancado(v) { followupFecharAvancado = v; },
    get resetFollowupAgente() { return resetFollowupAgente; }, set resetFollowupAgente(v) { resetFollowupAgente = v; },
    get carregarFollowupDoAgente() { return carregarFollowupDoAgente; }, set carregarFollowupDoAgente(v) { carregarFollowupDoAgente = v; },
    get followupUploadItensMidia() { return followupUploadItensMidia; }, set followupUploadItensMidia(v) { followupUploadItensMidia = v; },
    get followupSerializarPasso() { return followupSerializarPasso; }, set followupSerializarPasso(v) { followupSerializarPasso = v; },
    get montarPayloadFollowupAgente() { return montarPayloadFollowupAgente; }, set montarPayloadFollowupAgente(v) { montarPayloadFollowupAgente = v; },
    get syncFollowupToggles() { return syncFollowupToggles; }, set syncFollowupToggles(v) { syncFollowupToggles = v; },
    get followupToggleAtivo() { return followupToggleAtivo; }, set followupToggleAtivo(v) { followupToggleAtivo = v; },
    get followupListaPassos() { return followupListaPassos; }, set followupListaPassos(v) { followupListaPassos = v; },
    get followupGetPasso() { return followupGetPasso; }, set followupGetPasso(v) { followupGetPasso = v; },
    get followupRerenderPassos() { return followupRerenderPassos; }, set followupRerenderPassos(v) { followupRerenderPassos = v; },
    get followupPassoMetaId() { return followupPassoMetaId; }, set followupPassoMetaId(v) { followupPassoMetaId = v; },
    get followupSetAtraso() { return followupSetAtraso; }, set followupSetAtraso(v) { followupSetAtraso = v; },
    get followupSetAtrasoFromRow() { return followupSetAtrasoFromRow; }, set followupSetAtrasoFromRow(v) { followupSetAtrasoFromRow = v; },
    get followupPresetAtraso() { return followupPresetAtraso; }, set followupPresetAtraso(v) { followupPresetAtraso = v; },
    get followupSetModo() { return followupSetModo; }, set followupSetModo(v) { followupSetModo = v; },
    get followupSetInstrucaoIa() { return followupSetInstrucaoIa; }, set followupSetInstrucaoIa(v) { followupSetInstrucaoIa = v; },
    get followupAddPasso() { return followupAddPasso; }, set followupAddPasso(v) { followupAddPasso = v; },
    get followupRemovePasso() { return followupRemovePasso; }, set followupRemovePasso(v) { followupRemovePasso = v; },
    get followupMoverPasso() { return followupMoverPasso; }, set followupMoverPasso(v) { followupMoverPasso = v; },
    get followupAddItem() { return followupAddItem; }, set followupAddItem(v) { followupAddItem = v; },
    get followupRemoveItem() { return followupRemoveItem; }, set followupRemoveItem(v) { followupRemoveItem = v; },
    get followupSetItemCampo() { return followupSetItemCampo; }, set followupSetItemCampo(v) { followupSetItemCampo = v; },
    get followupOnMidia() { return followupOnMidia; }, set followupOnMidia(v) { followupOnMidia = v; },
    get followupAddEtapa() { return followupAddEtapa; }, set followupAddEtapa(v) { followupAddEtapa = v; },
    get followupRemoveEtapa() { return followupRemoveEtapa; }, set followupRemoveEtapa(v) { followupRemoveEtapa = v; },
    get followupMoverEtapa() { return followupMoverEtapa; }, set followupMoverEtapa(v) { followupMoverEtapa = v; },
    get followupSetEtapaCampo() { return followupSetEtapaCampo; }, set followupSetEtapaCampo(v) { followupSetEtapaCampo = v; },
    get followupSetEtapaAcaoFinal() { return followupSetEtapaAcaoFinal; }, set followupSetEtapaAcaoFinal(v) { followupSetEtapaAcaoFinal = v; },
    get followupAtualizarPassosEtapas() { return followupAtualizarPassosEtapas; }, set followupAtualizarPassosEtapas(v) { followupAtualizarPassosEtapas = v; },
    get followupFecharPasso() { return followupFecharPasso; }, set followupFecharPasso(v) { followupFecharPasso = v; },
    get followupAbrirPasso() { return followupAbrirPasso; }, set followupAbrirPasso(v) { followupAbrirPasso = v; },
    get followupPassoBlur() { return followupPassoBlur; }, set followupPassoBlur(v) { followupPassoBlur = v; },
    get followupPassoFora() { return followupPassoFora; }, set followupPassoFora(v) { followupPassoFora = v; },
    get followupEiArg() { return followupEiArg; }, set followupEiArg(v) { followupEiArg = v; },
    get htmlFollowupItem() { return htmlFollowupItem; }, set htmlFollowupItem(v) { htmlFollowupItem = v; },
    get htmlFollowupPassoCard() { return htmlFollowupPassoCard; }, set htmlFollowupPassoCard(v) { htmlFollowupPassoCard = v; },
    get renderFollowupPassos() { return renderFollowupPassos; }, set renderFollowupPassos(v) { renderFollowupPassos = v; },
    get renderFollowupEtapas() { return renderFollowupEtapas; }, set renderFollowupEtapas(v) { renderFollowupEtapas = v; },
    get switchAgentTab() { return switchAgentTab; }, set switchAgentTab(v) { switchAgentTab = v; },
    get switchEditTab() { return switchEditTab; }, set switchEditTab(v) { switchEditTab = v; },
    get normalizarTipoAcaoCrm() { return normalizarTipoAcaoCrm; }, set normalizarTipoAcaoCrm(v) { normalizarTipoAcaoCrm = v; },
    get montarHtmlPreencherCrmModal() { return montarHtmlPreencherCrmModal; }, set montarHtmlPreencherCrmModal(v) { montarHtmlPreencherCrmModal = v; },
    get montarHtmlModalAcaoCrm() { return montarHtmlModalAcaoCrm; }, set montarHtmlModalAcaoCrm(v) { montarHtmlModalAcaoCrm = v; },
    get selecionarModoAcaoCrm() { return selecionarModoAcaoCrm; }, set selecionarModoAcaoCrm(v) { selecionarModoAcaoCrm = v; },
    get atualizarModalAcaoCrm() { return atualizarModalAcaoCrm; }, set atualizarModalAcaoCrm(v) { atualizarModalAcaoCrm = v; },
    get coletarDadosPreencherCrmModal() { return coletarDadosPreencherCrmModal; }, set coletarDadosPreencherCrmModal(v) { coletarDadosPreencherCrmModal = v; },
    get coletarDadosAcaoCrm() { return coletarDadosAcaoCrm; }, set coletarDadosAcaoCrm(v) { coletarDadosAcaoCrm = v; },
    get montarLabelAcaoCrm() { return montarLabelAcaoCrm; }, set montarLabelAcaoCrm(v) { montarLabelAcaoCrm = v; },
    get abrirModalAcaoCrm() { return abrirModalAcaoCrm; }, set abrirModalAcaoCrm(v) { abrirModalAcaoCrm = v; },
    get salvarCaretInstrucoesEditor() { return salvarCaretInstrucoesEditor; }, set salvarCaretInstrucoesEditor(v) { salvarCaretInstrucoesEditor = v; },
    get prepararCaretInsercaoInstrucoes() { return prepararCaretInsercaoInstrucoes; }, set prepararCaretInsercaoInstrucoes(v) { prepararCaretInsercaoInstrucoes = v; },
    get initPromptAcoes() { return initPromptAcoes; }, set initPromptAcoes(v) { initPromptAcoes = v; },
    get definirCaretNoDrop() { return definirCaretNoDrop; }, set definirCaretNoDrop(v) { definirCaretNoDrop = v; },
    get processarDropNoEditor() { return processarDropNoEditor; }, set processarDropNoEditor(v) { processarDropNoEditor = v; },
    get carregarDadosPromptAcao() { return carregarDadosPromptAcao; }, set carregarDadosPromptAcao(v) { carregarDadosPromptAcao = v; },
    get abrirModalPromptAcao() { return abrirModalPromptAcao; }, set abrirModalPromptAcao(v) { abrirModalPromptAcao = v; },
    get normalizarTipoAcaoPrompt() { return normalizarTipoAcaoPrompt; }, set normalizarTipoAcaoPrompt(v) { normalizarTipoAcaoPrompt = v; },
    get obterLimitesAcaoBotoes() { return obterLimitesAcaoBotoes; }, set obterLimitesAcaoBotoes(v) { obterLimitesAcaoBotoes = v; },
    get parseOpcoesAcaoBotoes() { return parseOpcoesAcaoBotoes; }, set parseOpcoesAcaoBotoes(v) { parseOpcoesAcaoBotoes = v; },
    get obterEstiloModalAcaoBotoes() { return obterEstiloModalAcaoBotoes; }, set obterEstiloModalAcaoBotoes(v) { obterEstiloModalAcaoBotoes = v; },
    get selecionarEstiloModalAcaoBotoes() { return selecionarEstiloModalAcaoBotoes; }, set selecionarEstiloModalAcaoBotoes(v) { selecionarEstiloModalAcaoBotoes = v; },
    get renumerarModalAcaoBotoesRows() { return renumerarModalAcaoBotoesRows; }, set renumerarModalAcaoBotoesRows(v) { renumerarModalAcaoBotoesRows = v; },
    get syncModalAcaoBotoesAddBtn() { return syncModalAcaoBotoesAddBtn; }, set syncModalAcaoBotoesAddBtn(v) { syncModalAcaoBotoesAddBtn = v; },
    get atualizarHintLinkModalAcaoBotoes() { return atualizarHintLinkModalAcaoBotoes; }, set atualizarHintLinkModalAcaoBotoes(v) { atualizarHintLinkModalAcaoBotoes = v; },
    get alternarTipoModalAcaoBotao() { return alternarTipoModalAcaoBotao; }, set alternarTipoModalAcaoBotao(v) { alternarTipoModalAcaoBotao = v; },
    get atualizarModalAcaoBotoes() { return atualizarModalAcaoBotoes; }, set atualizarModalAcaoBotoes(v) { atualizarModalAcaoBotoes = v; },
    get addModalAcaoBotaoRow() { return addModalAcaoBotaoRow; }, set addModalAcaoBotaoRow(v) { addModalAcaoBotaoRow = v; },
    get resetModalAcaoBotoesRows() { return resetModalAcaoBotoesRows; }, set resetModalAcaoBotoesRows(v) { resetModalAcaoBotoesRows = v; },
    get normalizarUrlBotaoAcao() { return normalizarUrlBotaoAcao; }, set normalizarUrlBotaoAcao(v) { normalizarUrlBotaoAcao = v; },
    get coletarDadosAcaoBotoes() { return coletarDadosAcaoBotoes; }, set coletarDadosAcaoBotoes(v) { coletarDadosAcaoBotoes = v; },
    get aplicarModalNotifyHumanoUi() { return aplicarModalNotifyHumanoUi; }, set aplicarModalNotifyHumanoUi(v) { aplicarModalNotifyHumanoUi = v; },
    get atualizarModalNotifyEmail() { return atualizarModalNotifyEmail; }, set atualizarModalNotifyEmail(v) { atualizarModalNotifyEmail = v; },
    get atualizarModalTransferirAtendente() { return atualizarModalTransferirAtendente; }, set atualizarModalTransferirAtendente(v) { atualizarModalTransferirAtendente = v; },
    get atualizarModalTransferirSetor() { return atualizarModalTransferirSetor; }, set atualizarModalTransferirSetor(v) { atualizarModalTransferirSetor = v; },
    get atualizarEtapasModalCrm() { return atualizarEtapasModalCrm; }, set atualizarEtapasModalCrm(v) { atualizarEtapasModalCrm = v; },
    get fecharModalPromptAcao() { return fecharModalPromptAcao; }, set fecharModalPromptAcao(v) { fecharModalPromptAcao = v; },
    get atualizarBotaoConfirmarPromptAcao() { return atualizarBotaoConfirmarPromptAcao; }, set atualizarBotaoConfirmarPromptAcao(v) { atualizarBotaoConfirmarPromptAcao = v; },
    get abrirEdicaoChipAcao() { return abrirEdicaoChipAcao; }, set abrirEdicaoChipAcao(v) { abrirEdicaoChipAcao = v; },
    get aplicarOuInserirAcaoChip() { return aplicarOuInserirAcaoChip; }, set aplicarOuInserirAcaoChip(v) { aplicarOuInserirAcaoChip = v; },
    get confirmarPromptAcao() { return confirmarPromptAcao; }, set confirmarPromptAcao(v) { confirmarPromptAcao = v; },
    get montarLabelAcaoChip() { return montarLabelAcaoChip; }, set montarLabelAcaoChip(v) { montarLabelAcaoChip = v; },
    get syncPromptPlaceholder() { return syncPromptPlaceholder; }, set syncPromptPlaceholder(v) { syncPromptPlaceholder = v; },
    get inserirAcaoChipNoEditor() { return inserirAcaoChipNoEditor; }, set inserirAcaoChipNoEditor(v) { inserirAcaoChipNoEditor = v; },
    get removerAcaoChip() { return removerAcaoChip; }, set removerAcaoChip(v) { removerAcaoChip = v; },
    get syncHttpTagsToPalette() { return syncHttpTagsToPalette; }, set syncHttpTagsToPalette(v) { syncHttpTagsToPalette = v; },
    get normalizarMidiasProduto() { return normalizarMidiasProduto; }, set normalizarMidiasProduto(v) { normalizarMidiasProduto = v; },
    get renderProdutoMidiasPreview() { return renderProdutoMidiasPreview; }, set renderProdutoMidiasPreview(v) { renderProdutoMidiasPreview = v; },
    get limparFormProduto() { return limparFormProduto; }, set limparFormProduto(v) { limparFormProduto = v; },
    get abrirModalProdutoAgente() { return abrirModalProdutoAgente; }, set abrirModalProdutoAgente(v) { abrirModalProdutoAgente = v; },
    get fecharModalProdutoAgente() { return fecharModalProdutoAgente; }, set fecharModalProdutoAgente(v) { fecharModalProdutoAgente = v; },
    get previewProdutoMidias() { return previewProdutoMidias; }, set previewProdutoMidias(v) { previewProdutoMidias = v; },
    get removerMidiaProduto() { return removerMidiaProduto; }, set removerMidiaProduto(v) { removerMidiaProduto = v; },
    get garantirLinksEmMidiasProduto() { return garantirLinksEmMidiasProduto; }, set garantirLinksEmMidiasProduto(v) { garantirLinksEmMidiasProduto = v; },
    get garantirLinksProdutosAntesDeSalvar() { return garantirLinksProdutosAntesDeSalvar; }, set garantirLinksProdutosAntesDeSalvar(v) { garantirLinksProdutosAntesDeSalvar = v; },
    get salvarProdutoAgente() { return salvarProdutoAgente; }, set salvarProdutoAgente(v) { salvarProdutoAgente = v; },
    get salvarProdutoAgenteAsync() { return salvarProdutoAgenteAsync; }, set salvarProdutoAgenteAsync(v) { salvarProdutoAgenteAsync = v; },
    get adicionarProdutoAgente() { return adicionarProdutoAgente; }, set adicionarProdutoAgente(v) { adicionarProdutoAgente = v; },
    get removerProdutoAgente() { return removerProdutoAgente; }, set removerProdutoAgente(v) { removerProdutoAgente = v; },
    get removerProdutoAgenteAsync() { return removerProdutoAgenteAsync; }, set removerProdutoAgenteAsync(v) { removerProdutoAgenteAsync = v; },
    get renderAgenteProdutosList() { return renderAgenteProdutosList; }, set renderAgenteProdutosList(v) { renderAgenteProdutosList = v; },
    get normalizarTipoAtivacao() { return normalizarTipoAtivacao; }, set normalizarTipoAtivacao(v) { normalizarTipoAtivacao = v; },
    get resetAgenteAtivacaoRegras() { return resetAgenteAtivacaoRegras; }, set resetAgenteAtivacaoRegras(v) { resetAgenteAtivacaoRegras = v; },
    get carregarRegrasAtivacaoAgente() { return carregarRegrasAtivacaoAgente; }, set carregarRegrasAtivacaoAgente(v) { carregarRegrasAtivacaoAgente = v; },
    get normalizarRegraAtivacaoFromDb() { return normalizarRegraAtivacaoFromDb; }, set normalizarRegraAtivacaoFromDb(v) { normalizarRegraAtivacaoFromDb = v; },
    get resumoConexoesAtivacao() { return resumoConexoesAtivacao; }, set resumoConexoesAtivacao(v) { resumoConexoesAtivacao = v; },
    get resumoRegraAtivacao() { return resumoRegraAtivacao; }, set resumoRegraAtivacao(v) { resumoRegraAtivacao = v; },
    get renderAgenteAtivacaoRegrasList() { return renderAgenteAtivacaoRegrasList; }, set renderAgenteAtivacaoRegrasList(v) { renderAgenteAtivacaoRegrasList = v; },
    get removerRegraAtivacao() { return removerRegraAtivacao; }, set removerRegraAtivacao(v) { removerRegraAtivacao = v; },
    get ensureCacheConexoesAtivacao() { return ensureCacheConexoesAtivacao; }, set ensureCacheConexoesAtivacao(v) { ensureCacheConexoesAtivacao = v; },
    get wrapAtivacaoSecao() { return wrapAtivacaoSecao; }, set wrapAtivacaoSecao(v) { wrapAtivacaoSecao = v; },
    get atualizarCabecalhoModalRegraAtivacao() { return atualizarCabecalhoModalRegraAtivacao; }, set atualizarCabecalhoModalRegraAtivacao(v) { atualizarCabecalhoModalRegraAtivacao = v; },
    get htmlConexoesModoRegra() { return htmlConexoesModoRegra; }, set htmlConexoesModoRegra(v) { htmlConexoesModoRegra = v; },
    get htmlOpcoesRegraAtivacao() { return htmlOpcoesRegraAtivacao; }, set htmlOpcoesRegraAtivacao(v) { htmlOpcoesRegraAtivacao = v; },
    get toggleAtivacaoConexoesGrid() { return toggleAtivacaoConexoesGrid; }, set toggleAtivacaoConexoesGrid(v) { toggleAtivacaoConexoesGrid = v; },
    get preencherGridConexoesAtivacao() { return preencherGridConexoesAtivacao; }, set preencherGridConexoesAtivacao(v) { preencherGridConexoesAtivacao = v; },
    get htmlDiasSemana() { return htmlDiasSemana; }, set htmlDiasSemana(v) { htmlDiasSemana = v; },
    get abrirModalRegraAtivacao() { return abrirModalRegraAtivacao; }, set abrirModalRegraAtivacao(v) { abrirModalRegraAtivacao = v; },
    get atualizarAtivacaoCrmEtapas() { return atualizarAtivacaoCrmEtapas; }, set atualizarAtivacaoCrmEtapas(v) { atualizarAtivacaoCrmEtapas = v; },
    get toggleAtivacaoCrmPresenca() { return toggleAtivacaoCrmPresenca; }, set toggleAtivacaoCrmPresenca(v) { toggleAtivacaoCrmPresenca = v; },
    get coletarConexoesIdsModal() { return coletarConexoesIdsModal; }, set coletarConexoesIdsModal(v) { coletarConexoesIdsModal = v; },
    get coletarDiasSemanaModal() { return coletarDiasSemanaModal; }, set coletarDiasSemanaModal(v) { coletarDiasSemanaModal = v; },
    get salvarModalRegraAtivacao() { return salvarModalRegraAtivacao; }, set salvarModalRegraAtivacao(v) { salvarModalRegraAtivacao = v; },
    get fecharModalRegraAtivacao() { return fecharModalRegraAtivacao; }, set fecharModalRegraAtivacao(v) { fecharModalRegraAtivacao = v; },
    get salvarRegrasAtivacaoAgente() { return salvarRegrasAtivacaoAgente; }, set salvarRegrasAtivacaoAgente(v) { salvarRegrasAtivacaoAgente = v; },
    get resolverIdAgenteLista() { return resolverIdAgenteLista; }, set resolverIdAgenteLista(v) { resolverIdAgenteLista = v; },
    get agenteEstaAtivoParaSelect() { return agenteEstaAtivoParaSelect; }, set agenteEstaAtivoParaSelect(v) { agenteEstaAtivoParaSelect = v; },
    get obterListaAgentesParaSelect() { return obterListaAgentesParaSelect; }, set obterListaAgentesParaSelect(v) { obterListaAgentesParaSelect = v; },
    get obterAgenteRoteamentoPorId() { return obterAgenteRoteamentoPorId; }, set obterAgenteRoteamentoPorId(v) { obterAgenteRoteamentoPorId = v; },
    get htmlPreviewAgenteRoteamento() { return htmlPreviewAgenteRoteamento; }, set htmlPreviewAgenteRoteamento(v) { htmlPreviewAgenteRoteamento = v; },
    get buildOpcoesSelectAgentes() { return buildOpcoesSelectAgentes; }, set buildOpcoesSelectAgentes(v) { buildOpcoesSelectAgentes = v; },
    get atualizarPreviewRoteamentoGlobal() { return atualizarPreviewRoteamentoGlobal; }, set atualizarPreviewRoteamentoGlobal(v) { atualizarPreviewRoteamentoGlobal = v; },
    get atualizarPreviewRoteamentoConexao() { return atualizarPreviewRoteamentoConexao; }, set atualizarPreviewRoteamentoConexao(v) { atualizarPreviewRoteamentoConexao = v; },
    get renderRoteamentoConexoesCards() { return renderRoteamentoConexoesCards; }, set renderRoteamentoConexoesCards(v) { renderRoteamentoConexoesCards = v; },
    get abrirModalRoteamentoPadroes() { return abrirModalRoteamentoPadroes; }, set abrirModalRoteamentoPadroes(v) { abrirModalRoteamentoPadroes = v; },
    get fecharModalRoteamentoPadroes() { return fecharModalRoteamentoPadroes; }, set fecharModalRoteamentoPadroes(v) { fecharModalRoteamentoPadroes = v; },
    get salvarModalRoteamentoPadroes() { return salvarModalRoteamentoPadroes; }, set salvarModalRoteamentoPadroes(v) { salvarModalRoteamentoPadroes = v; },
    get toggleAbrirAtendimentoExpand() { return toggleAbrirAtendimentoExpand; }, set toggleAbrirAtendimentoExpand(v) { toggleAbrirAtendimentoExpand = v; },
    get toggleNotifyConfig() { return toggleNotifyConfig; }, set toggleNotifyConfig(v) { toggleNotifyConfig = v; },
    get carregarStatusSmtpNotificacao() { return carregarStatusSmtpNotificacao; }, set carregarStatusSmtpNotificacao(v) { carregarStatusSmtpNotificacao = v; },
    get smtpNotificacaoEstaDisponivel() { return smtpNotificacaoEstaDisponivel; }, set smtpNotificacaoEstaDisponivel(v) { smtpNotificacaoEstaDisponivel = v; },
    get aplicarDisponibilidadeEmailNotify() { return aplicarDisponibilidadeEmailNotify; }, set aplicarDisponibilidadeEmailNotify(v) { aplicarDisponibilidadeEmailNotify = v; },
    get getNotifyItemHtml() { return getNotifyItemHtml; }, set getNotifyItemHtml(v) { getNotifyItemHtml = v; },
    get initNotifyItens() { return initNotifyItens; }, set initNotifyItens(v) { initNotifyItens = v; },
    get addNotifyItem() { return addNotifyItem; }, set addNotifyItem(v) { addNotifyItem = v; },
    get normalizeItemEmails() { return normalizeItemEmails; }, set normalizeItemEmails(v) { normalizeItemEmails = v; },
    get initEmailList() { return initEmailList; }, set initEmailList(v) { initEmailList = v; },
    get addEmailRowFromBtn() { return addEmailRowFromBtn; }, set addEmailRowFromBtn(v) { addEmailRowFromBtn = v; },
    get addEmailRow() { return addEmailRow; }, set addEmailRow(v) { addEmailRow = v; },
    get removeEmailRow() { return removeEmailRow; }, set removeEmailRow(v) { removeEmailRow = v; },
    get updateEmailDeleteButtons() { return updateEmailDeleteButtons; }, set updateEmailDeleteButtons(v) { updateEmailDeleteButtons = v; },
    get coletarEmailsFromItem() { return coletarEmailsFromItem; }, set coletarEmailsFromItem(v) { coletarEmailsFromItem = v; },
    get isEmailValido() { return isEmailValido; }, set isEmailValido(v) { isEmailValido = v; },
    get normalizeItemWhatsapps() { return normalizeItemWhatsapps; }, set normalizeItemWhatsapps(v) { normalizeItemWhatsapps = v; },
    get initWhatsappList() { return initWhatsappList; }, set initWhatsappList(v) { initWhatsappList = v; },
    get addWhatsappRowFromBtn() { return addWhatsappRowFromBtn; }, set addWhatsappRowFromBtn(v) { addWhatsappRowFromBtn = v; },
    get addWhatsappRow() { return addWhatsappRow; }, set addWhatsappRow(v) { addWhatsappRow = v; },
    get removeWhatsappRow() { return removeWhatsappRow; }, set removeWhatsappRow(v) { removeWhatsappRow = v; },
    get updateWhatsappDeleteButtons() { return updateWhatsappDeleteButtons; }, set updateWhatsappDeleteButtons(v) { updateWhatsappDeleteButtons = v; },
    get coletarWhatsappsFromItem() { return coletarWhatsappsFromItem; }, set coletarWhatsappsFromItem(v) { coletarWhatsappsFromItem = v; },
    get removeNotifyItem() { return removeNotifyItem; }, set removeNotifyItem(v) { removeNotifyItem = v; },
    get reindexNotifyItems() { return reindexNotifyItems; }, set reindexNotifyItems(v) { reindexNotifyItems = v; },
    get toggleNotifyItemExpand() { return toggleNotifyItemExpand; }, set toggleNotifyItemExpand(v) { toggleNotifyItemExpand = v; },
    get atualizarUiRequisicaoHttp() { return atualizarUiRequisicaoHttp; }, set atualizarUiRequisicaoHttp(v) { atualizarUiRequisicaoHttp = v; },
    get getHttpItemHtml() { return getHttpItemHtml; }, set getHttpItemHtml(v) { getHttpItemHtml = v; },
    get addHttpItem() { return addHttpItem; }, set addHttpItem(v) { addHttpItem = v; },
    get removeHttpItem() { return removeHttpItem; }, set removeHttpItem(v) { removeHttpItem = v; },
    get toggleHttpItemExpand() { return toggleHttpItemExpand; }, set toggleHttpItemExpand(v) { toggleHttpItemExpand = v; },
    get truncarLabelExibicao() { return truncarLabelExibicao; }, set truncarLabelExibicao(v) { truncarLabelExibicao = v; },
    get escapeAttrValor() { return escapeAttrValor; }, set escapeAttrValor(v) { escapeAttrValor = v; },
    get obterResumoHttpRequisicao() { return obterResumoHttpRequisicao; }, set obterResumoHttpRequisicao(v) { obterResumoHttpRequisicao = v; },
    get montarDadosAcaoHttp() { return montarDadosAcaoHttp; }, set montarDadosAcaoHttp(v) { montarDadosAcaoHttp = v; },
    get atualizarChipsHttpNasInstrucoes() { return atualizarChipsHttpNasInstrucoes; }, set atualizarChipsHttpNasInstrucoes(v) { atualizarChipsHttpNasInstrucoes = v; },
    get updateHttpItemTitle() { return updateHttpItemTitle; }, set updateHttpItemTitle(v) { updateHttpItemTitle = v; },
    get reindexHttpItems() { return reindexHttpItems; }, set reindexHttpItems(v) { reindexHttpItems = v; },
    get toggleHttpCurlArea() { return toggleHttpCurlArea; }, set toggleHttpCurlArea(v) { toggleHttpCurlArea = v; },
    get parseCurlCommand() { return parseCurlCommand; }, set parseCurlCommand(v) { parseCurlCommand = v; },
    get aplicarCurlHttpFromGlobal() { return aplicarCurlHttpFromGlobal; }, set aplicarCurlHttpFromGlobal(v) { aplicarCurlHttpFromGlobal = v; },
    get toggleHttpSection() { return toggleHttpSection; }, set toggleHttpSection(v) { toggleHttpSection = v; },
    get addHttpParamRow() { return addHttpParamRow; }, set addHttpParamRow(v) { addHttpParamRow = v; },
    get removeHttpParamRow() { return removeHttpParamRow; }, set removeHttpParamRow(v) { removeHttpParamRow = v; },
    get formatVariaveisColetarTabela() { return formatVariaveisColetarTabela; }, set formatVariaveisColetarTabela(v) { formatVariaveisColetarTabela = v; },
    get construirCurlHttp() { return construirCurlHttp; }, set construirCurlHttp(v) { construirCurlHttp = v; },
    get construirInstrucaoHttp() { return construirInstrucaoHttp; }, set construirInstrucaoHttp(v) { construirInstrucaoHttp = v; },
    get coletarRequisicaoHttp() { return coletarRequisicaoHttp; }, set coletarRequisicaoHttp(v) { coletarRequisicaoHttp = v; },
    get obterLinhasHttp() { return obterLinhasHttp; }, set obterLinhasHttp(v) { obterLinhasHttp = v; },
    get validarLinhasNomeValor() { return validarLinhasNomeValor; }, set validarLinhasNomeValor(v) { validarLinhasNomeValor = v; },
    get validarFerramentasAtivas() { return validarFerramentasAtivas; }, set validarFerramentasAtivas(v) { validarFerramentasAtivas = v; },
    get traduzirErroJson() { return traduzirErroJson; }, set traduzirErroJson(v) { traduzirErroJson = v; },
    get validateHttpBodyJson() { return validateHttpBodyJson; }, set validateHttpBodyJson(v) { validateHttpBodyJson = v; },
    get parseVariablesHttp() { return parseVariablesHttp; }, set parseVariablesHttp(v) { parseVariablesHttp = v; },
    get substituirVariaveis() { return substituirVariaveis; }, set substituirVariaveis(v) { substituirVariaveis = v; },
    get enviarTesteHttp() { return enviarTesteHttp; }, set enviarTesteHttp(v) { enviarTesteHttp = v; },
    get toggleInput() { return toggleInput; }, set toggleInput(v) { toggleInput = v; },
    get parseVariables() { return parseVariables; }, set parseVariables(v) { parseVariables = v; },
    get normalizarCorHex() { return normalizarCorHex; }, set normalizarCorHex(v) { normalizarCorHex = v; },
    get atualizarCorAgente() { return atualizarCorAgente; }, set atualizarCorAgente(v) { atualizarCorAgente = v; },
    get hexToRgb() { return hexToRgb; }, set hexToRgb(v) { hexToRgb = v; },
    get removerPerguntaResposta() { return removerPerguntaResposta; }, set removerPerguntaResposta(v) { removerPerguntaResposta = v; },
    get excluirDocumento() { return excluirDocumento; }, set excluirDocumento(v) { excluirDocumento = v; },
    get renderConhecimentosLista() { return renderConhecimentosLista; }, set renderConhecimentosLista(v) { renderConhecimentosLista = v; },
    get isConexaoApiOficialAgente() { return isConexaoApiOficialAgente; }, set isConexaoApiOficialAgente(v) { isConexaoApiOficialAgente = v; },
    get conexaoValidaParaAgente() { return conexaoValidaParaAgente; }, set conexaoValidaParaAgente(v) { conexaoValidaParaAgente = v; },
    get formatConexaoLabelAgente() { return formatConexaoLabelAgente; }, set formatConexaoLabelAgente(v) { formatConexaoLabelAgente = v; },
    get carregarConexoes() { return carregarConexoes; }, set carregarConexoes(v) { carregarConexoes = v; },
    get crmEtapaTipoLabel() { return crmEtapaTipoLabel; }, set crmEtapaTipoLabel(v) { crmEtapaTipoLabel = v; },
    get normalizarTipoEtapaCrm() { return normalizarTipoEtapaCrm; }, set normalizarTipoEtapaCrm(v) { normalizarTipoEtapaCrm = v; },
    get escapeHtmlCrmAgente() { return escapeHtmlCrmAgente; }, set escapeHtmlCrmAgente(v) { escapeHtmlCrmAgente = v; },
    get normalizarCrmDataSalvo() { return normalizarCrmDataSalvo; }, set normalizarCrmDataSalvo(v) { normalizarCrmDataSalvo = v; },
    get obterConfigEtapaSalva() { return obterConfigEtapaSalva; }, set obterConfigEtapaSalva(v) { obterConfigEtapaSalva = v; },
    get carregarQuadrosCRM() { return carregarQuadrosCRM; }, set carregarQuadrosCRM(v) { carregarQuadrosCRM = v; },
    get mostrarCrmPlaceholderEtapaInicial() { return mostrarCrmPlaceholderEtapaInicial; }, set mostrarCrmPlaceholderEtapaInicial(v) { mostrarCrmPlaceholderEtapaInicial = v; },
    get onCrmQuadroChange() { return onCrmQuadroChange; }, set onCrmQuadroChange(v) { onCrmQuadroChange = v; },
    get onCrmEtapaInicialChange() { return onCrmEtapaInicialChange; }, set onCrmEtapaInicialChange(v) { onCrmEtapaInicialChange = v; },
    get carregarEtapasCRM() { return carregarEtapasCRM; }, set carregarEtapasCRM(v) { carregarEtapasCRM = v; },
    get extrairDadosEntradaSalvos() { return extrairDadosEntradaSalvos; }, set extrairDadosEntradaSalvos(v) { extrairDadosEntradaSalvos = v; },
    get toggleCrmFlowNode() { return toggleCrmFlowNode; }, set toggleCrmFlowNode(v) { toggleCrmFlowNode = v; },
    get toggleCrmEntradaCampo() { return toggleCrmEntradaCampo; }, set toggleCrmEntradaCampo(v) { toggleCrmEntradaCampo = v; },
    get criarCrmFlowNodeHead() { return criarCrmFlowNodeHead; }, set criarCrmFlowNodeHead(v) { criarCrmFlowNodeHead = v; },
    get renderCrmFlowNodeEntrada() { return renderCrmFlowNodeEntrada; }, set renderCrmFlowNodeEntrada(v) { renderCrmFlowNodeEntrada = v; },
    get renderCrmFlowNodeMovimento() { return renderCrmFlowNodeMovimento; }, set renderCrmFlowNodeMovimento(v) { renderCrmFlowNodeMovimento = v; },
    get renderCrmEtapasConfig() { return renderCrmEtapasConfig; }, set renderCrmEtapasConfig(v) { renderCrmEtapasConfig = v; },
    get toggleCrmAoEntrar() { return toggleCrmAoEntrar; }, set toggleCrmAoEntrar(v) { toggleCrmAoEntrar = v; },
    get adicionarCrmTarefaFixa() { return adicionarCrmTarefaFixa; }, set adicionarCrmTarefaFixa(v) { adicionarCrmTarefaFixa = v; },
    get adicionarCrmCampo() { return adicionarCrmCampo; }, set adicionarCrmCampo(v) { adicionarCrmCampo = v; },
    get adicionarCrmTarefa() { return adicionarCrmTarefa; }, set adicionarCrmTarefa(v) { adicionarCrmTarefa = v; },
    get toggleCrmTarefaTipo() { return toggleCrmTarefaTipo; }, set toggleCrmTarefaTipo(v) { toggleCrmTarefaTipo = v; },
    get parseLinhasCrm() { return parseLinhasCrm; }, set parseLinhasCrm(v) { parseLinhasCrm = v; },
    get coletarCrmEntrada() { return coletarCrmEntrada; }, set coletarCrmEntrada(v) { coletarCrmEntrada = v; },
    get coletarCrmAoEntrar() { return coletarCrmAoEntrar; }, set coletarCrmAoEntrar(v) { coletarCrmAoEntrar = v; },
    get construirInstrucoesCRM() { return construirInstrucoesCRM; }, set construirInstrucoesCRM(v) { construirInstrucoesCRM = v; },
    get coletarCRM() { return coletarCRM; }, set coletarCRM(v) { coletarCRM = v; },
    get aplicarCrmConfigSalvo() { return aplicarCrmConfigSalvo; }, set aplicarCrmConfigSalvo(v) { aplicarCrmConfigSalvo = v; },
    get preencherCRMFromAgente() { return preencherCRMFromAgente; }, set preencherCRMFromAgente(v) { preencherCRMFromAgente = v; },
    get formatarValorAgente() { return formatarValorAgente; }, set formatarValorAgente(v) { formatarValorAgente = v; },
    get formatarValor() { return formatarValor; }, set formatarValor(v) { formatarValor = v; },
    get valorParaNumero() { return valorParaNumero; }, set valorParaNumero(v) { valorParaNumero = v; },
    get handleFileSelect() { return handleFileSelect; }, set handleFileSelect(v) { handleFileSelect = v; },
    get renderUploadedFiles() { return renderUploadedFiles; }, set renderUploadedFiles(v) { renderUploadedFiles = v; },
    get getFileIcon() { return getFileIcon; }, set getFileIcon(v) { getFileIcon = v; },
    get formatFileSize() { return formatFileSize; }, set formatFileSize(v) { formatFileSize = v; },
    get removerArquivo() { return removerArquivo; }, set removerArquivo(v) { removerArquivo = v; },
    get enviarArquivosConhecimento() { return enviarArquivosConhecimento; }, set enviarArquivosConhecimento(v) { enviarArquivosConhecimento = v; },
    get gerarIdUnicoProduto() { return gerarIdUnicoProduto; }, set gerarIdUnicoProduto(v) { gerarIdUnicoProduto = v; },
    get montarPayloadProdutosAgente() { return montarPayloadProdutosAgente; }, set montarPayloadProdutosAgente(v) { montarPayloadProdutosAgente = v; },
    get persistirProdutosNoAgente() { return persistirProdutosNoAgente; }, set persistirProdutosNoAgente(v) { persistirProdutosNoAgente = v; },
    get garantirIdUnicoProdutos() { return garantirIdUnicoProdutos; }, set garantirIdUnicoProdutos(v) { garantirIdUnicoProdutos = v; },
    get normalizarPrecoProdutoRag() { return normalizarPrecoProdutoRag; }, set normalizarPrecoProdutoRag(v) { normalizarPrecoProdutoRag = v; },
    get montarPayloadProdutoRag() { return montarPayloadProdutoRag; }, set montarPayloadProdutoRag(v) { montarPayloadProdutoRag = v; },
    get excluirProdutosConhecimento() { return excluirProdutosConhecimento; }, set excluirProdutosConhecimento(v) { excluirProdutosConhecimento = v; },
    get enviarProdutosConhecimento() { return enviarProdutosConhecimento; }, set enviarProdutosConhecimento(v) { enviarProdutosConhecimento = v; },
    get setBotoesSalvarAgenteEstado() { return setBotoesSalvarAgenteEstado; }, set setBotoesSalvarAgenteEstado(v) { setBotoesSalvarAgenteEstado = v; },
    get criarAgente() { return criarAgente; }, set criarAgente(v) { criarAgente = v; },
    get toggleMobileMenu() { return toggleMobileMenu; }, set toggleMobileMenu(v) { toggleMobileMenu = v; },
    get closeMobileMenu() { return closeMobileMenu; }, set closeMobileMenu(v) { closeMobileMenu = v; },
    get renderizarAgentes() { return renderizarAgentes; }, set renderizarAgentes(v) { renderizarAgentes = v; },
    get toggleAgenteAtivo() { return toggleAgenteAtivo; }, set toggleAgenteAtivo(v) { toggleAgenteAtivo = v; },
    get abrirAnalyticsAgente() { return abrirAnalyticsAgente; }, set abrirAnalyticsAgente(v) { abrirAnalyticsAgente = v; },
    get abrirModalAgenteCarregando() { return abrirModalAgenteCarregando; }, set abrirModalAgenteCarregando(v) { abrirModalAgenteCarregando = v; },
    get editarAgente() { return editarAgente; }, set editarAgente(v) { editarAgente = v; },
    get abrirModalExcluirConhecimento() { return abrirModalExcluirConhecimento; }, set abrirModalExcluirConhecimento(v) { abrirModalExcluirConhecimento = v; },
    get fecharModalExcluirConhecimento() { return fecharModalExcluirConhecimento; }, set fecharModalExcluirConhecimento(v) { fecharModalExcluirConhecimento = v; },
    get confirmarExcluirConhecimento() { return confirmarExcluirConhecimento; }, set confirmarExcluirConhecimento(v) { confirmarExcluirConhecimento = v; },
    get abrirModalExcluirAgente() { return abrirModalExcluirAgente; }, set abrirModalExcluirAgente(v) { abrirModalExcluirAgente = v; },
    get fecharModalExcluirAgente() { return fecharModalExcluirAgente; }, set fecharModalExcluirAgente(v) { fecharModalExcluirAgente = v; },
    get confirmarExcluirAgente() { return confirmarExcluirAgente; }, set confirmarExcluirAgente(v) { confirmarExcluirAgente = v; },
    get abrirLinkAgente() { return abrirLinkAgente; }, set abrirLinkAgente(v) { abrirLinkAgente = v; },
    get criarTagArquivo() { return criarTagArquivo; }, set criarTagArquivo(v) { criarTagArquivo = v; },
    get criarReferenciaArquivoMarkdown() { return criarReferenciaArquivoMarkdown; }, set criarReferenciaArquivoMarkdown(v) { criarReferenciaArquivoMarkdown = v; },
    get inserirTextoNoCursorTextarea() { return inserirTextoNoCursorTextarea; }, set inserirTextoNoCursorTextarea(v) { inserirTextoNoCursorTextarea = v; },
    get isInstrucoesEditorRich() { return isInstrucoesEditorRich; }, set isInstrucoesEditorRich(v) { isInstrucoesEditorRich = v; },
    get obterTextoInstrucoesEditor() { return obterTextoInstrucoesEditor; }, set obterTextoInstrucoesEditor(v) { obterTextoInstrucoesEditor = v; },
    get limparInstrucoesEditor() { return limparInstrucoesEditor; }, set limparInstrucoesEditor(v) { limparInstrucoesEditor = v; },
    get definirConteudoInstrucoesEditor() { return definirConteudoInstrucoesEditor; }, set definirConteudoInstrucoesEditor(v) { definirConteudoInstrucoesEditor = v; },
    get inserirHtmlNoCursorContenteditable() { return inserirHtmlNoCursorContenteditable; }, set inserirHtmlNoCursorContenteditable(v) { inserirHtmlNoCursorContenteditable = v; },
    get registrarArquivosNasInstrucoes() { return registrarArquivosNasInstrucoes; }, set registrarArquivosNasInstrucoes(v) { registrarArquivosNasInstrucoes = v; },
    get decodificarJsonAcao() { return decodificarJsonAcao; }, set decodificarJsonAcao(v) { decodificarJsonAcao = v; },
    get pareceHtmlInstrucoes() { return pareceHtmlInstrucoes; }, set pareceHtmlInstrucoes(v) { pareceHtmlInstrucoes = v; },
    get substituirBlocosAcaoNoTexto() { return substituirBlocosAcaoNoTexto; }, set substituirBlocosAcaoNoTexto(v) { substituirBlocosAcaoNoTexto = v; },
    get protegerBlocosAcaoMarkdown() { return protegerBlocosAcaoMarkdown; }, set protegerBlocosAcaoMarkdown(v) { protegerBlocosAcaoMarkdown = v; },
    get restaurarBlocosAcaoMarkdown() { return restaurarBlocosAcaoMarkdown; }, set restaurarBlocosAcaoMarkdown(v) { restaurarBlocosAcaoMarkdown = v; },
    get parseAcaoChipJson() { return parseAcaoChipJson; }, set parseAcaoChipJson(v) { parseAcaoChipJson = v; },
    get converterChipsAcaoHtmlParaMarkdown() { return converterChipsAcaoHtmlParaMarkdown; }, set converterChipsAcaoHtmlParaMarkdown(v) { converterChipsAcaoHtmlParaMarkdown = v; },
    get normalizarInstrucoesParaTexto() { return normalizarInstrucoesParaTexto; }, set normalizarInstrucoesParaTexto(v) { normalizarInstrucoesParaTexto = v; },
    get processarLinksArquivosEmHTML() { return processarLinksArquivosEmHTML; }, set processarLinksArquivosEmHTML(v) { processarLinksArquivosEmHTML = v; },
    get markdownParaHTMLComTags() { return markdownParaHTMLComTags; }, set markdownParaHTMLComTags(v) { markdownParaHTMLComTags = v; },
    get htmlParaMarkdown() { return htmlParaMarkdown; }, set htmlParaMarkdown(v) { htmlParaMarkdown = v; },
    get executarComandoFormatacao() { return executarComandoFormatacao; }, set executarComandoFormatacao(v) { executarComandoFormatacao = v; },
    get executarComandoFormatacaoFullscreen() { return executarComandoFormatacaoFullscreen; }, set executarComandoFormatacaoFullscreen(v) { executarComandoFormatacaoFullscreen = v; },
    get showPromptDialog() { return showPromptDialog; }, set showPromptDialog(v) { showPromptDialog = v; },
    get abrirFullscreenInstrucoes() { return abrirFullscreenInstrucoes; }, set abrirFullscreenInstrucoes(v) { abrirFullscreenInstrucoes = v; },
    get fecharFullscreenInstrucoes() { return fecharFullscreenInstrucoes; }, set fecharFullscreenInstrucoes(v) { fecharFullscreenInstrucoes = v; },
    get detectarTipoArquivoInstrucoes() { return detectarTipoArquivoInstrucoes; }, set detectarTipoArquivoInstrucoes(v) { detectarTipoArquivoInstrucoes = v; },
    get prepararArquivoInstrucoesUpload() { return prepararArquivoInstrucoesUpload; }, set prepararArquivoInstrucoesUpload(v) { prepararArquivoInstrucoesUpload = v; },
    get uploadArquivoParaWebhookMedia() { return uploadArquivoParaWebhookMedia; }, set uploadArquivoParaWebhookMedia(v) { uploadArquivoParaWebhookMedia = v; },
    get executarUploadArquivoInstrucoes() { return executarUploadArquivoInstrucoes; }, set executarUploadArquivoInstrucoes(v) { executarUploadArquivoInstrucoes = v; },
    get handleInstrucoesFileSelect() { return handleInstrucoesFileSelect; }, set handleInstrucoesFileSelect(v) { handleInstrucoesFileSelect = v; },
    get truncateMidiaNome() { return truncateMidiaNome; }, set truncateMidiaNome(v) { truncateMidiaNome = v; },
    get renderInstrucoesArquivosList() { return renderInstrucoesArquivosList; }, set renderInstrucoesArquivosList(v) { renderInstrucoesArquivosList = v; },
    get removerInstrucoesArquivo() { return removerInstrucoesArquivo; }, set removerInstrucoesArquivo(v) { removerInstrucoesArquivo = v; },
    get inserirArquivoNoTexto() { return inserirArquivoNoTexto; }, set inserirArquivoNoTexto(v) { inserirArquivoNoTexto = v; },
    get handleDragStart() { return handleDragStart; }, set handleDragStart(v) { handleDragStart = v; },
    get handleDragEnd() { return handleDragEnd; }, set handleDragEnd(v) { handleDragEnd = v; },
    get handleDragOver() { return handleDragOver; }, set handleDragOver(v) { handleDragOver = v; },
    get handleDragLeave() { return handleDragLeave; }, set handleDragLeave(v) { handleDragLeave = v; },
    get handleDrop() { return handleDrop; }, set handleDrop(v) { handleDrop = v; },
    get escapeHtml() { return escapeHtml; }, set escapeHtml(v) { escapeHtml = v; },
    get abrirModalCriarInstrucoes() { return abrirModalCriarInstrucoes; }, set abrirModalCriarInstrucoes(v) { abrirModalCriarInstrucoes = v; },
    get fecharModalCriarInstrucoes() { return fecharModalCriarInstrucoes; }, set fecharModalCriarInstrucoes(v) { fecharModalCriarInstrucoes = v; },
    get renderizarEtapa() { return renderizarEtapa; }, set renderizarEtapa(v) { renderizarEtapa = v; },
    get avancarEtapaInstrucoes() { return avancarEtapaInstrucoes; }, set avancarEtapaInstrucoes(v) { avancarEtapaInstrucoes = v; },
    get pularEtapaInstrucoes() { return pularEtapaInstrucoes; }, set pularEtapaInstrucoes(v) { pularEtapaInstrucoes = v; },
    get voltarEtapaInstrucoes() { return voltarEtapaInstrucoes; }, set voltarEtapaInstrucoes(v) { voltarEtapaInstrucoes = v; },
    get enviarInstrucoes() { return enviarInstrucoes; }, set enviarInstrucoes(v) { enviarInstrucoes = v; },
    get atualizarIndicadorScroll() { return atualizarIndicadorScroll; }, set atualizarIndicadorScroll(v) { atualizarIndicadorScroll = v; },
    get initDarkMode() { return initDarkMode; }, set initDarkMode(v) { initDarkMode = v; },
    get applyTheme() { return applyTheme; }, set applyTheme(v) { applyTheme = v; },
    get getCookieDarkMode() { return getCookieDarkMode; }, set getCookieDarkMode(v) { getCookieDarkMode = v; },
    get setCookieDarkMode() { return setCookieDarkMode; }, set setCookieDarkMode(v) { setCookieDarkMode = v; },
    get normalizeMenuOcultarId() { return normalizeMenuOcultarId; },
    get applyMenuOcultarClasses() { return applyMenuOcultarClasses; },
    get initMenuOcultar() { return initMenuOcultar; },
    get clearMenuOcultarCache() { return clearMenuOcultarCache; },
});
// ===== VARIÁVEIS GLOBAIS =====
let uploadedFiles = [];
let agenteProdutos = [];
let produtosIdUnicosOriginais = [];
let salvandoProdutoAgente = false;
let agenteAparecerDigitandoPersist = true;
let promptAcaoPendente = null;
let promptAcaoChipEditando = null;
let promptAcaoDropRange = null;
let promptAcaoEditorCaret = null;
let cacheEtiquetasPrompt = [];
let cacheCamposPrompt = [];
let cacheAtendentesPrompt = [];
let cacheSetoresPrompt = [];
let cacheAgentesPrompt = [];
let agenteAtivacaoRegras = [];
let ativacaoRegraEditIndex = null;
let agenteFollowup = null;
let followupViewAvancado = false;
let followupPassoAberto = null;
let cacheConexoesAtivacao = [];
let connections = [];
let perguntasRespostas = [];
let agenteEditandoId = null; // ID do agente sendo editado
let conexaoAntigaId = null; // ID da conexao antiga quando editando

// ===== FUNÇÕES DE AUTENTICAÇÃO =====
// getCookie: web/nucleo/cookies.js

// setCookie: web/nucleo/cookies.js

// Função padrao para obter contaId e verificar status (padrao dashboard/chat)
// Flag global para indicar que o status está bloqueado (evita toasts)
let statusBloqueado = false;
let contaIdCache = null;
let contaIdPromise = null;

async function obterUserIdComStatus() {
    // Reutiliza o resultado em memória para evitar múltiplas consultas iguais no carregamento
    if (contaIdCache) return contaIdCache;
    // Deduplica chamadas concorrentes
    if (contaIdPromise) return contaIdPromise;

    contaIdPromise = (async () => {
    let contaId = null;
    
    // Primeiro tentar obter do Supabase Auth
    if (window.supabase) {
        try {
            const { data: { user }, error: userError } = await window.supabase.auth.getUser();
            if (!userError && user && user.id) {
                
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
        }
    }
    
        if (contaId) {
            contaIdCache = contaId;
        }

        return contaId;
    })();

    try {
        return await contaIdPromise;
    } finally {
        contaIdPromise = null;
    }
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
    carregarVersao();
    verificarMostrarMenuAdmin();
    void carregarStatusSmtpNotificacao();
    await carregarAgentes();
    return contaId;
}

// verificarMostrarMenuAdmin: web/nucleo/menu.js

// ===== FUNÇÕES DE CARREGAMENTO DE AGENTES =====
// Variável global para armazenar estado de limite atingido
window.limiteAtingido = false;

const AGENTE_LISTA_SELECT = 'id, created_at, nome, modelo, ativo, cor, "contaId", "conexaoId"';

function setAgenteModalLoading(on) {
    const el = document.getElementById('agenteModalLoading');
    const modal = document.getElementById('criarAgenteModal');
    if (modal) modal.classList.toggle('is-loading-agente', !!on);
    if (!el) return;
    if (on) {
        el.hidden = false;
        el.classList.add('is-visible');
    } else {
        el.classList.remove('is-visible');
        el.hidden = true;
    }
}

function mesclarAgenteNaLista(agenteCompleto) {
    if (!agenteCompleto) return;
    const id = agenteCompleto.id != null ? agenteCompleto.id : agenteCompleto.idAgente;
    if (!Array.isArray(window.agentesData)) window.agentesData = [];
    const idx = window.agentesData.findIndex(function (a) {
        return a && (a.id == id || a.idAgente == id);
    });
    if (idx >= 0) window.agentesData[idx] = Object.assign({}, window.agentesData[idx], agenteCompleto);
    else window.agentesData.push(agenteCompleto);
}

async function buscarAgenteCompleto(agenteId) {
    const { data, error } = await window.supabase
        .from('SAAS_AgentesIA')
        .select('*')
        .eq('id', agenteId)
        .maybeSingle();
    if (error) throw error;
    return data || null;
}

async function carregarAgentes() {
    const loadingContainer = document.getElementById('loadingContainer');
    const agentesGrid = document.getElementById('agentesGrid');
    const emptyState = document.getElementById('emptyState');
    window.limiteAgentesAtingido = false;

    // Mostrar loading e ocultar outros elementos
    loadingContainer.style.display = 'flex';
    agentesGrid.style.display = 'none';
    emptyState.style.display = 'none';

    try {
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
            if (loadingContainer) loadingContainer.style.setProperty('display', 'none', 'important');
            return;
        }

        const [agentesRes, planoRes] = await Promise.all([
            window.supabase
                .from('SAAS_AgentesIA')
                .select(AGENTE_LISTA_SELECT)
                .eq('contaId', contaId),
            window.supabase
                .from('vw_Contas_Com_Plano')
                .select('"planoQntAgentes", total_agentes')
                .eq('id', contaId)
                .maybeSingle()
        ]);

        if (loadingContainer) loadingContainer.style.setProperty('display', 'none', 'important');

        if (agentesRes.error) {
            window.agentesData = [];
            renderizarAgentes([]);
            return;
        }

        const agentes = Array.isArray(agentesRes.data) ? agentesRes.data : [];
        window.agentesData = agentes;

        let limiteAgentesAtingido = false;
        const totalAgentesLista = agentes.length;
        const planoDataView = planoRes && planoRes.data;
        let limiteRaw = planoDataView && (
            planoDataView.planoQntAgentes ??
            planoDataView.plano_qnt_agentes ??
            planoDataView['planoQntAgentes']
        );
        if (limiteRaw == null) {
            const { data: contaRow } = await window.supabase
                .from('SAAS_Contas')
                .select('plano, status')
                .eq('id', contaId)
                .maybeSingle();
            if (contaRow && contaRow.status === true && contaRow.plano != null) {
                const { data: planoRow } = await window.supabase
                    .from('SAAS_Planos')
                    .select('"qntAgentesIa"')
                    .eq('id', contaRow.plano)
                    .maybeSingle();
                limiteRaw = planoRow && (
                    planoRow.qntAgentesIa ??
                    planoRow.qnt_agentes_ia ??
                    planoRow['qntAgentesIa']
                );
            }
        }
        if (limiteRaw != null && String(limiteRaw).trim() !== '') {
            const limite = Number(limiteRaw);
            if (!Number.isNaN(limite) && limite >= 0) {
                limiteAgentesAtingido = totalAgentesLista >= limite;
            }
        }
        window.limiteAgentesAtingido = limiteAgentesAtingido;

        renderizarAgentes(agentes);
        if (connections.length === 0) void carregarConexoes();
        void carregarCreditos();
    } catch (error) {
        window.agentesData = [];
        renderizarAgentes([]);
    } finally {
        if (loadingContainer) loadingContainer.style.setProperty('display', 'none', 'important');
    }
}

async function carregarCreditos() {
    try {
        const contaId = await obterUserIdComStatus();
        if (!contaId) {
            return;
        }

        // '*': inclui iaChaveCliente (plano em que a conta usa a própria chave de IA).
        const { data: planoRow } = await window.supabase
            .from('vw_Contas_Com_Plano')
            .select('*')
            .eq('id', contaId)
            .maybeSingle();

        const creditosLiberados = planoRow && planoRow.planoQntCreditos != null ? Number(planoRow.planoQntCreditos) : 0;
        const creditosUsados = planoRow && planoRow.total_creditos != null ? Number(planoRow.total_creditos) : 0;
        const chaveCliente = !!(planoRow && planoRow.iaChaveCliente === true);
        const data = {
            creditosUsados,
            creditosLiberados,
            chaveCliente,
            LimiteAtingido: !chaveCliente && creditosLiberados > 0 && creditosUsados >= creditosLiberados
        };
        atualizarExibicaoCreditos(data);
    } catch (error) {
        console.warn('Erro ao carregar créditos:', error);
    }
}

function calcularDataProximoMes() {
    const hoje = new Date();
    const proximoMes = new Date(hoje.getFullYear(), hoje.getMonth() + 1, 1);
    const dia = String(proximoMes.getDate()).padStart(2, '0');
    const mes = String(proximoMes.getMonth() + 1).padStart(2, '0');
    const ano = proximoMes.getFullYear();
    return `${dia}/${mes}/${ano}`;
}

function atualizarExibicaoCreditos(data) {
    const creditosCard = document.getElementById('creditosCard');
    const creditosUsados = document.getElementById('creditosUsados');
    const creditosTotal = document.getElementById('creditosTotal');
    const limiteAtingidoAlerta = document.getElementById('limiteAtingidoAlerta');
    const dataProximoMes = document.getElementById('dataProximoMes');

    if (!creditosCard || !creditosUsados || !creditosTotal) {
        return;
    }

    // Extrair valores da resposta
    const creditosUsadosValor = data.creditosUsados || 0;
    const creditosTotalValor = data.creditosLiberados || 0;
    const limiteAtingido = data.LimiteAtingido === true || data.LimiteAtingido === 'true' || false;

    // Armazenar estado globalmente para usar na renderização dos cards
    window.limiteAtingido = limiteAtingido;

    // Atualizar valores (chave do cliente: sem limite de créditos)
    const divisor = creditosTotal.closest('.creditos-divisor');
    const rotulo = creditosCard.querySelector('.creditos-pill-label');
    if (data.chaveCliente) {
        creditosUsados.textContent = 'Ilimitado';
        if (divisor) divisor.style.display = 'none';
        if (rotulo) rotulo.textContent = 'IA · SUA CHAVE';
    } else {
        creditosUsados.textContent = creditosUsadosValor;
        creditosTotal.textContent = creditosTotalValor;
    }

    // Mostrar/esconder alerta de limite atingido
    if (limiteAtingidoAlerta) {
        if (limiteAtingido) {
            // Atualizar data do próximo mês
            if (dataProximoMes) {
                dataProximoMes.textContent = calcularDataProximoMes();
            }
            limiteAtingidoAlerta.style.display = 'block';
        } else {
            limiteAtingidoAlerta.style.display = 'none';
        }
    }

    // Mostrar a barra
    creditosCard.style.display = 'block';

    // Re-renderizar agentes para atualizar as tags
    if (window.agentesData && Array.isArray(window.agentesData)) {
        renderizarAgentes(window.agentesData);
    }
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
function parseAgenteJsonField(value) {
    if (value == null || value === '') return value;
    if (typeof value === 'object') return value;
    if (typeof value === 'string') {
        try { return JSON.parse(value); } catch { return value; }
    }
    return value;
}

/** Normaliza colunas do Supabase (SAAS_AgentesIA) para os campos do formulário de edição. */
function normalizarDadosAgenteParaEdicao(raw) {
    if (!raw) return null;
    const a = { ...raw };

    a.modelo = a.modelo ?? a.Modelo ?? '';

    const qnt = a.quantidadeMensagensHistorico ?? a.qntMsgHistorico ?? a.qnt_msg_historico ?? a.quantidade_mensagens_historico;
    a.quantidadeMensagensHistorico = qnt != null && qnt !== '' ? Number(qnt) : 20;

    const intervalo = a.intervaloAgruparMensagens ?? a.intervaloEntreMensagens ?? a.intervalo_entre_mensagens ?? a.intervalo_agrupar_mensagens;
    a.intervaloAgruparMensagens = intervalo != null && intervalo !== '' ? Number(intervalo) : 10;

    if (a.agruparMensagens === undefined && a.agrupar_mensagens !== undefined) {
        a.agruparMensagens = a.agrupar_mensagens;
    }

    if (a.criatividade != null && a.criatividade !== '') {
        a.criatividade = parseFloat(a.criatividade);
        if (!Number.isFinite(a.criatividade)) a.criatividade = 0.7;
    }

    a.conhecimento = parseAgenteJsonField(a.conhecimento);
    a.CRM = parseAgenteJsonField(a.CRM) ?? parseAgenteJsonField(a.crm);
    a.crm = a.CRM;
    a.abrirAtendimento = parseAgenteJsonField(a.abrirAtendimento) ?? parseAgenteJsonField(a.abrir_atendimento);
    a.notificarHumano = parseAgenteJsonField(a.notificarHumano) ?? parseAgenteJsonField(a.notificar_humano);
    a.requisicaoHTTP = parseAgenteJsonField(a.requisicaoHTTP) ?? parseAgenteJsonField(a.requisicao_http);
    a.produtos = parseAgenteJsonField(a.produtos);
    a.instrucoes = a.instrucoes ?? a.Instrucoes ?? '';

    return a;
}

function parseAgenteModeloJsonField(val) {
    if (val == null) return null;
    if (typeof val === 'object') return val;
    try { return JSON.parse(val); } catch (e) { return null; }
}

function mapModeloAgenteParaFormulario(cfg) {
    if (!cfg) return null;
    return {
        _fromModelo: true,
        instrucoes: cfg.instrucoes,
        modelo: cfg.modelo,
        criatividade: cfg.criatividade,
        ouvirAudio: cfg.ouvirAudio,
        analisarImagens: cfg.analisarImagens,
        aparecerDigitando: cfg.aparecerDigitando,
        pausarAtendimento: cfg.pausarAtendimento,
        quantidadeMensagensHistorico: cfg.qntMsgHistorico,
        agruparMensagens: cfg.agruparMensagens,
        intervaloAgruparMensagens: cfg.intervaloEntreMensagens,
        abrirAtendimento: null,
        notificarHumano: null,
        requisicaoHTTP: parseAgenteModeloJsonField(cfg.requisicaoHTTP),
        CRM: parseAgenteModeloJsonField(cfg.CRM),
        ativacaoRegras: (function () {
            const raw = parseAgenteModeloJsonField(cfg.ativacaoRegras);
            if (!Array.isArray(raw)) return [];
            return raw.map(function (r) {
                return {
                    tipo: normalizarTipoAtivacao(r.tipo),
                    prioridade: r.prioridade != null ? r.prioridade : 0,
                    conexoesModo: r.conexoesModo || 'todas',
                    conexoesIds: Array.isArray(r.conexoesIds) ? r.conexoesIds : [],
                    condicao: r.condicao && typeof r.condicao === 'object' ? r.condicao : {},
                    apenasPrimeiraMensagem: false,
                    exclusivo: !!r.exclusivo,
                    ativo: r.ativo !== false
                };
            });
        })()
    };
}

async function carregarModelosAgenteSelect() {
    const sel = document.getElementById('agenteModeloSelect');
    if (!sel || !window.supabase) return;
    try {
        const { data: modelos, error } = await window.supabase
            .from('SAAS_Modelos')
            .select('id, nome')
            .eq('tipo', 'agente_ia')
            .order('nome', { ascending: true });
        if (error && !/does not exist|relation|42P01/i.test(String(error.message || ''))) throw error;
        const opts = (modelos || []).map(m => {
            const nome = String(m.nome || 'Modelo').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
            return '<option value="' + m.id + '">' + nome + '</option>';
        }).join('');
        const atual = sel.value;
        sel.innerHTML = '<option value="">Criar em branco</option>' + opts;
        if (atual) sel.value = atual;
    } catch (e) {
        console.warn('Modelos de agente:', e);
    }
}

async function aplicarModeloAgenteSelecionado() {
    const sel = document.getElementById('agenteModeloSelect');
    const modeloId = sel?.value;
    if (!modeloId || !window.supabase) return;
    try {
        const { data: cfg, error } = await window.supabase
            .from('SAAS_Modelos_AgentesIA')
            .select('*')
            .eq('modeloId', modeloId)
            .single();
        if (error || !cfg) {
            showToast('Não foi possível carregar o modelo.', 'error');
            return;
        }
        const patch = mapModeloAgenteParaFormulario(cfg);
        if (patch) {
            if (window.hubExigirChaveIa && !(await window.hubExigirChaveIa())) return;
            abrirModalCriarAgente(patch);
            switchAgentTab('instrucao');
        }
        showToast('Modelo aplicado. Revise as abas e finalize a criação.', 'success');
    } catch (e) {
        console.error(e);
        showToast('Erro ao aplicar modelo.', 'error');
    }
}

async function abrirModalCriarAgente(agenteData = null) {
    setAgenteModalLoading(false);
    const preencherDoModelo = agenteData && agenteData._fromModelo;
    if (!agenteData && !preencherDoModelo && window.limiteAgentesAtingido) {
        showToast('Nao e possivel criar agente: limite do plano atingido.', 'info');
        return;
    }
    if (!agenteData || preencherDoModelo) {
        // Plano com a chave de IA do cliente e nenhuma cadastrada: avisa e leva para Configurações.
        if (window.hubExigirChaveIa && !(await window.hubExigirChaveIa())) return;
    }
    if (agenteData && !preencherDoModelo) {
        agenteData = normalizarDadosAgenteParaEdicao(agenteData);
    }
    const modal = document.getElementById('criarAgenteModal');
    const nomeInput = document.getElementById('nomeAgenteInput');
    const corInput = document.getElementById('corAgenteInput');
    const instrucoesEditor = document.getElementById('instrucoesAgenteInput');
    const criatividadeSlider = document.getElementById('criatividadeSlider');
    const modeloIASelect = document.getElementById('modeloIASelect');
    const modeloExplanation = document.getElementById('modeloExplanation');
    const btnCriar = document.getElementById('btnCriarAgente');
    
    // Se está editando ou aplicando modelo, preencher campos
    if (agenteData) {
        if (!preencherDoModelo) {
            agenteEditandoId = agenteData.id || agenteData.idAgente;
            window.agenteEmEdicaoFerramentas = {
                abrirAtendimento: agenteData.abrirAtendimento || agenteData.abrir_atendimento,
                notificarHumano: agenteData.notificarHumano || agenteData.notificar_humano,
                requisicaoHTTP: agenteData.requisicaoHTTP || agenteData.requisicao_http
            };
            nomeInput.value = agenteData.nome || '';
            corInput.value = agenteData.cor || '#__HUB_COR__';
            atualizarCorAgente(agenteData.cor || '#__HUB_COR__');
        }
        
        // Preencher instruções (texto puro; converte HTML legado se necessário)
        definirConteudoInstrucoesEditor(instrucoesEditor, agenteData.instrucoes || '');
        
        // Preencher modelo de IA
        if (agenteData.modelo) {
            // Modelos retirados da lista abrem já no substituto (mesmo mapa de src/inbound/agent/modelos.js)
            const modelosRetirados = { 'gpt-4.1-nano': 'gpt-5-nano', 'gpt-4o-mini': 'gpt-6-luna', 'gpt-4.1-mini': 'gpt-5-mini', 'gpt-4.1': 'gpt-5', 'gpt-4o': 'gpt-5' };
            modeloIASelect.value = modelosRetirados[agenteData.modelo] || agenteData.modelo;
            // Disparar evento change para atualizar explicação
            modeloIASelect.dispatchEvent(new Event('change'));
        } else {
            modeloIASelect.value = '';
            modeloExplanation.classList.remove('show');
            modeloExplanation.textContent = '';
        }
        
        // Preencher criatividade
        const criatividade = agenteData.criatividade !== undefined ? agenteData.criatividade : 0.7;
        criatividadeSlider.value = criatividade;
        document.getElementById('criatividadeValue').textContent = criatividade;
        
        conexaoAntigaId = null;
        
        // Preencher switches - verificar múltiplos nomes possíveis dos campos
        const ouvirAudioSwitch = document.getElementById('ouvirAudioSwitch');
        const analisarImagensSwitch = document.getElementById('analisarImagensSwitch');
        
        // Mapear valores booleanos dos switches (pode vir como true/false, 1/0, ou string)
        const getBooleanValue = (value, defaultValue) => {
            if (value === undefined || value === null) return defaultValue;
            if (typeof value === 'boolean') return value;
            if (typeof value === 'number') return value !== 0;
            if (typeof value === 'string') return value.toLowerCase() === 'true' || value === '1';
            return defaultValue;
        };
        
        if (ouvirAudioSwitch) {
            const ouvirAudio = agenteData.ouvirAudio !== undefined ? agenteData.ouvirAudio : 
                              (agenteData.ouvir_audio !== undefined ? agenteData.ouvir_audio : undefined);
            ouvirAudioSwitch.checked = getBooleanValue(ouvirAudio, true);
            console.log('ouvirAudio carregado:', ouvirAudioSwitch.checked);
        }
        
        if (analisarImagensSwitch) {
            const analisarImagens = agenteData.analisarImagens !== undefined ? agenteData.analisarImagens : 
                                   (agenteData.analisar_imagens !== undefined ? agenteData.analisar_imagens : undefined);
            analisarImagensSwitch.checked = getBooleanValue(analisarImagens, true);
            console.log('analisarImagens carregado:', analisarImagensSwitch.checked);
        }

        agenteAparecerDigitandoPersist = getBooleanValue(
            agenteData.aparecerDigitando !== undefined ? agenteData.aparecerDigitando :
            (agenteData.aparecer_digitando !== undefined ? agenteData.aparecer_digitando : undefined),
            true
        );
        
        const pausarAgenteAtendimentoSwitch = document.getElementById('pausarAgenteAtendimentoSwitch');
        if (pausarAgenteAtendimentoSwitch) {
            const pausarAtendimento = agenteData.pausarAtendimento !== undefined ? agenteData.pausarAtendimento : 
                                     (agenteData.pausar_atendimento !== undefined ? agenteData.pausar_atendimento : 
                                     (agenteData.pausarAgenteAtendimento !== undefined ? agenteData.pausarAgenteAtendimento : undefined));
            pausarAgenteAtendimentoSwitch.checked = getBooleanValue(pausarAtendimento, false);
            console.log('pausarAtendimento carregado:', pausarAgenteAtendimentoSwitch.checked);
        }
        
        // Carregar quantidade de mensagens de historico (DB: qntMsgHistorico)
        const quantidadeMensagensHistoricoInput = document.getElementById('quantidadeMensagensHistoricoInput');
        if (quantidadeMensagensHistoricoInput) {
            quantidadeMensagensHistoricoInput.value = agenteData.quantidadeMensagensHistorico ?? 20;
        }
        
        // Carregar agrupar mensagens + intervalo (DB: agruparMensagens, intervaloEntreMensagens)
        const agruparMensagensSwitch = document.getElementById('agruparMensagensSwitch');
        if (agruparMensagensSwitch) {
            agruparMensagensSwitch.checked = getBooleanValue(agenteData.agruparMensagens, false);
        }
        const intervaloAgruparMensagensInput = document.getElementById('intervaloAgruparMensagensInput');
        if (intervaloAgruparMensagensInput) {
            intervaloAgruparMensagensInput.value = agenteData.intervaloAgruparMensagens ?? 10;
        }
        toggleIntervaloAgruparMensagens();
        
        // Carregar conhecimentos se existirem
        uploadedFiles = [];
        perguntasRespostas = [];
        
        if (agenteData.conhecimento && Array.isArray(agenteData.conhecimento)) {
            agenteData.conhecimento.forEach(item => {
                if (item.tipo === 'arquivo') {
                    uploadedFiles.push({
                        name: item.nome,
                        size: item.tamanho || 0,
                        type: item.tipoArquivo || 'application/pdf',
                        idUnico: item.idUnico || null,
                        idDocumento: item.idDocumento || item.id || item.idConhecimento || item.idUnico || null, // ID do documento no servidor
                        jaExiste: true // Flag para indicar que ja existe no servidor
                    });
                }
            });
        }
        
        renderUploadedFiles();

        agenteProdutos = [];
        const produtosRaw = agenteData.produtos;
        if (produtosRaw && Array.isArray(produtosRaw)) {
            agenteProdutos = produtosRaw.map(function (p, i) {
                return {
                    id: p.id || ('p_' + Date.now() + '_' + i),
                    idUnico: p.idUnico || null,
                    nome: p.nome || '',
                    descricao: p.descricao || '',
                    valor: p.valor != null ? String(p.valor) : '',
                    foto: p.foto || null,
                    midias: normalizarMidiasProduto(p),
                    ragSincronizado: true
                };
            });
        }
        produtosIdUnicosOriginais = agenteProdutos.map(function (p) { return p.idUnico; }).filter(Boolean);
        if (preencherDoModelo && Array.isArray(agenteData.ativacaoRegras)) {
            agenteAtivacaoRegras = agenteData.ativacaoRegras.map(function (r) {
                return normalizarRegraAtivacaoFromDb(Object.assign({}, r, { id: null }));
            });
            renderAgenteAtivacaoRegrasList();
        } else {
            carregarRegrasAtivacaoAgente(agenteEditandoId);
        }
        carregarFollowupDoAgente(agenteData);
        
        // Carregar dados do CRM
        if (agenteData.CRM || agenteData.crm) {
            window.crmConfigSalvaPendente = agenteData.CRM || agenteData.crm;
        }

        // abrirAtendimento e notificarHumano legados: ações agora ficam nas etiquetas do prompt

        const reqHttpData = agenteData.requisicaoHTTP || agenteData.requisicao_http;
        const itensHttp = reqHttpData && reqHttpData.itens && Array.isArray(reqHttpData.itens) && reqHttpData.itens.length
            ? reqHttpData.itens
            : (reqHttpData && (reqHttpData.curl || reqHttpData.quandoAtivar != null || reqHttpData.instrucao) ? [{
                quandoAtivar: reqHttpData.quandoAtivar,
                curl: reqHttpData.curl,
                instrucao: reqHttpData.instrucao,
                variaveis: reqHttpData.variaveis
            }] : []);
        if (itensHttp.length) {
            const list = document.getElementById('requisicao-http-itens-list');
            if (list) list.innerHTML = '';
            for (let i = 0; i < itensHttp.length; i++) addHttpItem();
            itensHttp.forEach((item, idx) => {
                if (item.curl) {
                    window._httpCurlTargetIndex = idx;
                    const ta = document.getElementById('http-curl-input-global');
                    if (ta) ta.value = item.curl;
                    aplicarCurlHttpFromGlobal();
                }
                const variaveisSalvas = item.variaveis;
                setTimeout(() => {
                    parseVariablesHttp(idx);
                    updateHttpItemTitle(idx);
                    if (variaveisSalvas && Array.isArray(variaveisSalvas) && variaveisSalvas.length > 0) {
                        variaveisSalvas.forEach(function(v) {
                            var inp = document.querySelector('#http-variables-list-' + idx + ' input.notify-var-desc-input[data-var="' + v.nome + '"]');
                            if (inp && v.descricao) inp.value = v.descricao;
                        });
                    }
                }, 100 + idx * 30);
            });
            atualizarUiRequisicaoHttp();
        }

        if (!preencherDoModelo && btnCriar) {
            btnCriar.innerHTML = `
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <polyline points="20 6 9 17 4 12"></polyline>
            </svg>
            Salvar Agente
        `;
        }
    } else {
        // Modo criar - limpar campos
        agenteEditandoId = null;
        conexaoAntigaId = null;
        window.agenteEmEdicaoFerramentas = null;
        
        nomeInput.value = '';
        corInput.value = '#__HUB_COR__';
        atualizarCorAgente('#__HUB_COR__');
        limparInstrucoesEditor(instrucoesEditor);
        criatividadeSlider.value = '0.7';
        document.getElementById('criatividadeValue').textContent = '0.7';
        modeloIASelect.value = '';
        modeloExplanation.classList.remove('show');
        modeloExplanation.textContent = '';
        const modeloFerramentasAviso = document.getElementById('modeloFerramentasAviso');
        if (modeloFerramentasAviso) modeloFerramentasAviso.classList.add('hidden');
        uploadedFiles = [];
        perguntasRespostas = [];
        agenteProdutos = [];
        resetAgenteAtivacaoRegras();
        resetFollowupAgente();
        agenteAparecerDigitandoPersist = true;
        renderUploadedFiles();
        
        
        // Resetar switches para valores padrao
        document.getElementById('ouvirAudioSwitch').checked = true;
        document.getElementById('analisarImagensSwitch').checked = true;
        const pausarAgenteAtendimentoSwitch = document.getElementById('pausarAgenteAtendimentoSwitch');
        if (pausarAgenteAtendimentoSwitch) {
            pausarAgenteAtendimentoSwitch.checked = false;
        }
        const quantidadeMensagensHistoricoInput = document.getElementById('quantidadeMensagensHistoricoInput');
        if (quantidadeMensagensHistoricoInput) {
            quantidadeMensagensHistoricoInput.value = 20;
        }
        const agruparMensagensSwitch = document.getElementById('agruparMensagensSwitch');
        if (agruparMensagensSwitch) {
            agruparMensagensSwitch.checked = false;
            toggleIntervaloAgruparMensagens();
        }
        const intervaloAgruparMensagensInput = document.getElementById('intervaloAgruparMensagensInput');
        if (intervaloAgruparMensagensInput) {
            intervaloAgruparMensagensInput.value = 10;
        }
        
        // Limpar campos CRM
        const crmQuadroSelect = document.getElementById('crmQuadroSelect');
        const crmEtapaInicialSelect = document.getElementById('crmEtapaInicialSelect');
        const crmEtapasConfigContainer = document.getElementById('crmEtapasConfigContainer');
        if (crmQuadroSelect) crmQuadroSelect.value = '';
        if (crmEtapaInicialSelect) {
            crmEtapaInicialSelect.value = '';
            crmEtapaInicialSelect.disabled = true;
            crmEtapaInicialSelect.innerHTML = '<option value="">Selecione o quadro primeiro</option>';
        }
        if (crmEtapasConfigContainer) {
            crmEtapasConfigContainer.innerHTML =
                '<div class="crm-config-placeholder" id="crmConfigPlaceholder">' +
                '<i class="fa-solid fa-route" aria-hidden="true"></i>' +
                '<p>Selecione o <strong>quadro</strong> e a <strong>etapa inicial</strong> para configurar o funil.</p>' +
                '</div>';
        }
        const crmHintMov = document.getElementById('crmHintMovimentacao');
        if (crmHintMov) crmHintMov.style.display = 'none';
        window.crmEtapasListaCache = [];
        window.crmConfigSalvaPendente = null;

        // Resetar ferramentas (abrirAtendimento, notificarHumano, requisicaoHTTP)
        const ferramentaAbrirSw = document.getElementById('ferramentaAbrirAtendimentoSwitch');
        if (ferramentaAbrirSw) ferramentaAbrirSw.checked = false;
        const abrirQuandoInp = document.getElementById('abrirAtendimentoQuandoAtivar');
        if (abrirQuandoInp) abrirQuandoInp.value = '';
        const abrirExemplosInp = document.getElementById('abrirAtendimentoExemplos');
        if (abrirExemplosInp) abrirExemplosInp.value = '';
        toggleAbrirAtendimentoExpand(false);
        const toggleNotifySw = document.getElementById('toggle-notify-main');
        if (toggleNotifySw) toggleNotifySw.checked = false;
        const notifyItensList = document.getElementById('notify-itens-list');
        if (notifyItensList) notifyItensList.innerHTML = '';
        toggleNotifyConfig();
        const requisicaoHttpItensList = document.getElementById('requisicao-http-itens-list');
        if (requisicaoHttpItensList) requisicaoHttpItensList.innerHTML = '';
        const httpCurlArea = document.getElementById('http-curl-area-global');
        if (httpCurlArea) httpCurlArea.classList.add('hidden');
        const httpCurlInput = document.getElementById('http-curl-input-global');
        if (httpCurlInput) httpCurlInput.value = '';
        parseVariablesHttp();
        atualizarUiRequisicaoHttp();

        // Mudar texto do botao para "Criar Agente"
        if (btnCriar) btnCriar.innerHTML = `
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <polyline points="20 6 9 17 4 12"></polyline>
            </svg>
            Criar Agente
        `;
    }
    
    const modalContent = document.getElementById('criarAgenteModalContent');
    if (agenteData && !preencherDoModelo) {
        // Modo Edicao: sidebar igual criar, sem numeros, clique livre
        if (modalContent) modalContent.classList.add('edit-mode');
        const editTitle = document.getElementById('editHeaderTitle');
        if (editTitle) editTitle.textContent = 'Editar Agente: ' + (agenteData.nome || 'Agente');
        const sidebarTitle = document.getElementById('wizardSidebarTitle');
        const sidebarSubtitle = document.getElementById('wizardSidebarSubtitle');
        if (sidebarTitle) sidebarTitle.textContent = 'Editar Agente';
        if (sidebarSubtitle) sidebarSubtitle.textContent = 'Identidade e configurações na lateral';
        switchAgentTab('instrucao');
    } else if (preencherDoModelo) {
        if (modalContent) modalContent.classList.remove('edit-mode');
        const sidebarTitle = document.getElementById('wizardSidebarTitle');
        const sidebarSubtitle = document.getElementById('wizardSidebarSubtitle');
        if (sidebarTitle) sidebarTitle.textContent = 'Criar Agente';
        if (sidebarSubtitle) sidebarSubtitle.textContent = 'Revise as abas e finalize a criação';
        switchAgentTab('instrucao');
    } else {
        // Modo Criação: wizard em etapas
        if (modalContent) modalContent.classList.remove('edit-mode');
        const sidebarTitle = document.getElementById('wizardSidebarTitle');
        const sidebarSubtitle = document.getElementById('wizardSidebarSubtitle');
        if (sidebarTitle) sidebarTitle.textContent = 'Criar Agente';
        if (sidebarSubtitle) sidebarSubtitle.textContent = 'Identidade e configurações do assistente';
        switchAgentTab('instrucao');
        carregarModelosAgenteSelect();
    }
    
    carregarConexoes();
    
    // Carregar quadros CRM
    carregarQuadrosCRM().then(function() {
        if (agenteData && (agenteData.CRM || agenteData.crm)) {
            preencherCRMFromAgente(agenteData);
        }
    }).catch(function(error) {
        console.error('Erro ao carregar quadros:', error);
    });
    
    // Inicializar lista de arquivos multimídia das instruções
    instrucoesArquivosMultimidia = [];
    if (instrucoesEditor && obterTextoInstrucoesEditor(instrucoesEditor)) {
        registrarArquivosNasInstrucoes(obterTextoInstrucoesEditor(instrucoesEditor));
    }
    renderInstrucoesArquivosList();
    initPromptAcoes();
    renderAgenteProdutosList();
    atualizarUiRequisicaoHttp();
    
    const modeloWrap = document.getElementById('agenteModeloWrap');
    if (modeloWrap) modeloWrap.style.display = agenteEditandoId ? 'none' : 'block';

    const mainContent = document.querySelector('.main-content');
    const topbarTitle = document.getElementById('wizardPageTopbarTitle');
    if (topbarTitle) {
        if (agenteData && !preencherDoModelo) {
            topbarTitle.textContent = 'Editar: ' + (agenteData.nome || 'Agente');
        } else {
            topbarTitle.textContent = 'Criar Agente';
        }
    }

    if (!preencherDoModelo || !modal.classList.contains('show')) {
        modal.classList.add('show');
        if (mainContent) mainContent.classList.add('wizard-aberto');
    }
    if (!agenteData && nomeInput) {
        setTimeout(function () { nomeInput.focus(); }, 200);
    }
    
}

// (Avisos de crédito removidos de ouvir áudio e analisar imagens)

function toggleIntervaloAgruparMensagens() {
    const switchElement = document.getElementById('agruparMensagensSwitch');
    const containerElement = document.getElementById('intervaloAgruparMensagensContainer');
    if (switchElement && containerElement) {
        if (switchElement.checked) {
            containerElement.style.display = 'block';
        } else {
            containerElement.style.display = 'none';
        }
    }
}

function toggleOpcoesAgente() {
    const wrapper = document.querySelector('.opcoes-agente-wrapper');
    const section = document.querySelector('.opcoes-agente-section');
    
    if (wrapper && section) {
        const isOpen = wrapper.classList.contains('open');
        
        if (isOpen) {
            wrapper.classList.remove('open');
            section.classList.remove('open');
        } else {
            wrapper.classList.add('open');
            section.classList.add('open');
        }
    }
}

function fecharModalCriarAgente() {
    const modal = document.getElementById('criarAgenteModal');
    const modalContent = document.getElementById('criarAgenteModalContent');
    const mainContent = document.querySelector('.main-content');
    if (modal) modal.classList.remove('show');
    if (mainContent) mainContent.classList.remove('wizard-aberto');
    if (modalContent) modalContent.classList.remove('edit-mode');
    agentTabAtivo = 'instrucao';
    window.agenteEmEdicaoFerramentas = null;
    // Limpar ID de edicao ao fechar
    agenteEditandoId = null;
    conexaoAntigaId = null;
    agenteProdutos = [];
    produtosIdUnicosOriginais = [];
    resetAgenteAtivacaoRegras();
    resetFollowupAgente();
    agenteAparecerDigitandoPersist = true;
    produtoMidiasTemp = [];
    setAgenteModalLoading(false);
    // Limpar arquivos multimídia das instruções
    instrucoesArquivosMultimidia = [];
    renderInstrucoesArquivosList();
}

// ===== FOLLOW-UP (cadência de silêncio) =====
const FOLLOWUP_ATRASOS_PADRAO = [15];
const FOLLOWUP_TIPOS_ITEM = [
    { tipo: 'texto', label: 'Texto', icon: 'fa-comment' },
    { tipo: 'midia', label: 'Mídia', icon: 'fa-image' }
];

function followupNovoId(prefixo) {
    return (prefixo || 'fu') + '_' + Date.now().toString(36) + '_' + Math.random().toString(36).slice(2, 7);
}

function followupPassoPadrao(atrasoMinutos) {
    return {
        id: followupNovoId('passo'),
        atrasoMinutos: atrasoMinutos || 15,
        modo: 'fixa',
        mensagem: '',
        instrucaoIa: '',
        itens: []
    };
}

function followupEtapaPadrao() {
    return {
        id: followupNovoId('etapa'),
        slug: '',
        nome: '',
        criterio: '',
        perguntaPendente: '',
        acaoFinal: 'nenhuma',
        passos: [followupPassoPadrao(30)]
    };
}

function followupItemPadrao(tipo) {
    if (tipo === 'midia') return { tipo: 'midia', url: '', nome: '', mime: '' };
    return { tipo: 'texto', texto: '' };
}

function followupEstadoPadrao() {
    return {
        ativo: false,
        respeitarHorario: true,
        pararSeHumano: true,
        passos: FOLLOWUP_ATRASOS_PADRAO.map(function (m) { return followupPassoPadrao(m); }),
        etapas: []
    };
}

function followupSlugFromNome(nome, usados) {
    let slug = String(nome || '')
        .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
        .toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/^_|_$/g, '');
    if (!slug) slug = 'etapa';
    let out = slug;
    let n = 2;
    while (usados[out]) {
        out = slug + '_' + n;
        n++;
    }
    usados[out] = true;
    return out;
}

function followupMensagemDoPasso(passo) {
    if (!passo) return '';
    if (passo.modo === 'ia') return String(passo.instrucaoIa || passo.mensagem || '').trim();
    if (passo.mensagem && !((passo.itens || []).some(function (it) { return it && it.tipo === 'texto' && it.texto; }))) {
        return String(passo.mensagem).trim();
    }
    const textos = (passo.itens || []).filter(function (it) {
        return it && it.tipo === 'texto' && it.texto;
    }).map(function (it) { return String(it.texto).trim(); });
    if (textos.length) return textos.join('\n');
    if ((passo.itens || []).some(function (it) { return it && it.tipo === 'midia'; })) return 'Mídia';
    return String(passo.mensagem || '').trim();
}

function followupSplitAtraso(min) {
    const n = Math.max(1, parseInt(min, 10) || 1);
    if (n >= 1440 && n % 1440 === 0) return { valor: n / 1440, unidade: 'dias' };
    return { valor: n, unidade: 'minutos' };
}

function followupJoinAtraso(valor, unidade) {
    const n = Math.max(1, parseInt(valor, 10) || 1);
    if (unidade === 'dias') return n * 1440;
    if (unidade === 'horas') return n * 60;
    return n;
}

function followupLabelAtraso(min) {
    const s = followupSplitAtraso(min);
    if (s.unidade === 'dias') return s.valor + (s.valor === 1 ? ' dia' : ' dias');
    if (s.unidade === 'horas') return s.valor + (s.valor === 1 ? ' hora' : ' horas');
    return s.valor + (s.valor === 1 ? ' min' : ' min');
}

function normalizarFollowupPasso(p) {
    const passo = followupPassoPadrao(p && p.atrasoMinutos || 15);
    if (!p || typeof p !== 'object') return passo;
    passo.id = p.id || passo.id;
    passo.modo = p.modo === 'ia' ? 'ia' : 'fixa';
    passo.mensagem = p.mensagem || '';
    passo.instrucaoIa = p.instrucaoIa || (passo.modo === 'ia' ? passo.mensagem : '');
    passo.itens = Array.isArray(p.itens) ? p.itens.filter(function (it) {
        return it && (it.tipo === 'texto' || it.tipo === 'midia');
    }).map(function (it) {
        const item = followupItemPadrao(it.tipo);
        return Object.assign(item, it, { tipo: item.tipo });
    }) : [];
    if (!passo.itens.length && passo.modo === 'fixa' && passo.mensagem) {
        const item = followupItemPadrao('texto');
        item.texto = passo.mensagem;
        passo.itens = [item];
    }
    return passo;
}

function normalizarFollowupEtapa(raw) {
    const etapa = followupEtapaPadrao();
    if (!raw || typeof raw !== 'object') return etapa;
    etapa.id = raw.id || etapa.id;
    etapa.slug = raw.slug || '';
    etapa.nome = raw.nome || '';
    etapa.criterio = raw.criterio || '';
    etapa.perguntaPendente = raw.perguntaPendente || '';
    etapa.acaoFinal = raw.acaoFinal === 'transferir_humano' ? 'transferir_humano' : 'nenhuma';
    const passos = Array.isArray(raw.passos) ? raw.passos : [];
    etapa.passos = passos.length ? passos.map(normalizarFollowupPasso) : [followupPassoPadrao(30)];
    return etapa;
}

function normalizarFollowup(raw) {
    const base = followupEstadoPadrao();
    if (!raw || typeof raw !== 'object') return base;
    base.ativo = raw.ativo === true;
    base.respeitarHorario = raw.respeitarHorario !== false;
    base.pararSeHumano = raw.pararSeHumano !== false;
    const passos = Array.isArray(raw.passos) ? raw.passos : [];
    if (passos.length) base.passos = passos.map(normalizarFollowupPasso);
    const etapas = Array.isArray(raw.etapas) ? raw.etapas : [];
    base.etapas = etapas.map(normalizarFollowupEtapa);
    return base;
}

function followupSyncViews() {
    const simples = document.getElementById('followupViewSimples');
    const avancado = document.getElementById('followupViewAvancado');
    if (simples) simples.hidden = !!followupViewAvancado;
    if (avancado) {
        avancado.hidden = !followupViewAvancado;
        avancado.classList.toggle('is-on', !!followupViewAvancado);
    }
    const badge = document.getElementById('followupEtapasBadge');
    const aviso = document.getElementById('followupAvisoAvancado');
    const n = (agenteFollowup && agenteFollowup.etapas || []).length;
    if (badge) {
        badge.textContent = n ? ('· ' + n) : '';
        badge.hidden = !n;
    }
    if (aviso) aviso.hidden = !!followupViewAvancado || !n;
}

function followupAbrirAvancado() {
    followupViewAvancado = true;
    if (!followupPassoAberto && agenteFollowup && agenteFollowup.etapas && agenteFollowup.etapas[0] && agenteFollowup.etapas[0].passos && agenteFollowup.etapas[0].passos.length) {
        followupPassoAberto = { ei: 0, pi: 0 };
    }
    followupSyncViews();
    renderFollowupEtapas();
}

function followupFecharAvancado() {
    followupViewAvancado = false;
    followupPassoAberto = null;
    followupSyncViews();
    renderFollowupPassos();
}

function resetFollowupAgente() {
    agenteFollowup = followupEstadoPadrao();
    followupViewAvancado = false;
    followupPassoAberto = null;
    syncFollowupToggles();
    followupSyncViews();
    renderFollowupPassos();
}

function carregarFollowupDoAgente(agenteData) {
    const raw = agenteData && (agenteData.followup || agenteData.followUp || agenteData.cadenciaFollowup);
    agenteFollowup = normalizarFollowup(raw);
    followupViewAvancado = false;
    followupPassoAberto = null;
    syncFollowupToggles();
    followupSyncViews();
    renderFollowupPassos();
}

async function followupUploadItensMidia(passosNorm, passosOrig) {
    for (let pi = 0; pi < passosNorm.length; pi++) {
        const passoOrig = passosOrig && passosOrig[pi];
        const itens = passosNorm[pi].itens || [];
        for (let ii = 0; ii < itens.length; ii++) {
            const item = itens[ii];
            if (!item || item.tipo !== 'midia') continue;
            const file = passoOrig && passoOrig.itens && passoOrig.itens[ii] && passoOrig.itens[ii]._arquivo;
            if (file) {
                const uploaded = await uploadArquivoParaWebhookMedia(file);
                item.url = uploaded.url;
                item.nome = uploaded.name || item.nome;
                item.mime = uploaded.type || item.mime;
                passoOrig.itens[ii].url = item.url;
                delete item._arquivo;
            }
            if (!item.url || String(item.url).indexOf('blob:') === 0) {
                throw new Error('Envie de novo o arquivo de mídia do follow-up e salve o agente.');
            }
        }
    }
}

function followupSerializarPasso(passo) {
    const out = {
        atrasoMinutos: Math.max(1, parseInt(passo.atrasoMinutos, 10) || 1),
        modo: passo.modo === 'ia' ? 'ia' : 'fixa',
        mensagem: followupMensagemDoPasso(passo)
    };
    if (passo.id) out.id = passo.id;
    if (passo.instrucaoIa) out.instrucaoIa = passo.instrucaoIa;
    if (passo.itens && passo.itens.length) {
        out.itens = passo.itens.map(function (it) {
            const clean = { tipo: it.tipo };
            if (it.tipo === 'texto') clean.texto = it.texto || '';
            else {
                clean.url = it.url || '';
                clean.nome = it.nome || '';
                clean.mime = it.mime || '';
            }
            return clean;
        });
    }
    return out;
}

async function montarPayloadFollowupAgente() {
    const base = normalizarFollowup(agenteFollowup);
    await followupUploadItensMidia(base.passos, agenteFollowup.passos);
    for (let ei = 0; ei < base.etapas.length; ei++) {
        const orig = agenteFollowup.etapas[ei];
        await followupUploadItensMidia(base.etapas[ei].passos, orig && orig.passos);
    }
    const usados = {};
    base.passos = base.passos.map(followupSerializarPasso);
    base.etapas = base.etapas.map(function (et) {
        let slug = et.slug || '';
        if (!slug || usados[slug]) slug = followupSlugFromNome(et.nome, usados);
        else usados[slug] = true;
        return {
            slug: slug,
            nome: et.nome || '',
            criterio: String(et.criterio || '').trim(),
            perguntaPendente: et.perguntaPendente || '',
            acaoFinal: et.acaoFinal === 'transferir_humano' ? 'transferir_humano' : 'nenhuma',
            passos: (et.passos || []).map(followupSerializarPasso)
        };
    });
    return base;
}

function syncFollowupToggles() {
    if (!agenteFollowup) agenteFollowup = followupEstadoPadrao();
    const ativo = document.getElementById('followupAtivoSwitch');
    const root = document.getElementById('followupTabRoot');
    if (ativo) ativo.checked = !!agenteFollowup.ativo;
    if (root) root.classList.toggle('is-off', !agenteFollowup.ativo);
}

function followupToggleAtivo(el) {
    if (!agenteFollowup) agenteFollowup = followupEstadoPadrao();
    agenteFollowup.ativo = !!el.checked;
    const root = document.getElementById('followupTabRoot');
    if (root) root.classList.toggle('is-off', !agenteFollowup.ativo);
}

function followupListaPassos(ei) {
    if (!agenteFollowup) return null;
    if (ei == null || ei === '') return agenteFollowup.passos;
    return agenteFollowup.etapas && agenteFollowup.etapas[ei] && agenteFollowup.etapas[ei].passos;
}

function followupGetPasso(pi, ei) {
    const lista = followupListaPassos(ei);
    return lista && lista[pi];
}

function followupRerenderPassos(ei) {
    if (ei == null || ei === '') renderFollowupPassos();
    else renderFollowupEtapas();
}

function followupPassoMetaId(pi, ei) {
    return ei == null || ei === '' ? ('followupPassoMeta' + pi) : ('followupPassoMeta_e' + ei + '_' + pi);
}

function followupSetAtraso(pi, valor, unidade, ei) {
    const passo = followupGetPasso(pi, ei);
    if (!passo) return;
    passo.atrasoMinutos = followupJoinAtraso(valor, unidade);
    const meta = document.getElementById(followupPassoMetaId(pi, ei));
    if (meta) meta.textContent = followupLabelAtraso(passo.atrasoMinutos) + ' de silêncio · ' + (passo.modo === 'ia' ? 'IA' : 'Fixa');
}

function followupSetAtrasoFromRow(pi, el, ei) {
    const row = el && el.closest('.wz-followup-atraso');
    if (!row) return;
    const input = row.querySelector('input');
    const select = row.querySelector('select');
    if (input) {
        const digits = String(input.value || '').replace(/\D/g, '');
        if (input.value !== digits) input.value = digits;
    }
    followupSetAtraso(pi, input && input.value, select && select.value, ei);
}

function followupPresetAtraso(pi, minutos, ei) {
    const passo = followupGetPasso(pi, ei);
    if (!passo) return;
    passo.atrasoMinutos = minutos;
    followupRerenderPassos(ei);
}

function followupSetModo(pi, modo, ei) {
    const passo = followupGetPasso(pi, ei);
    if (!passo) return;
    passo.modo = modo === 'ia' ? 'ia' : 'fixa';
    followupRerenderPassos(ei);
}

function followupSetInstrucaoIa(pi, valor, ei) {
    const passo = followupGetPasso(pi, ei);
    if (!passo) return;
    passo.instrucaoIa = valor;
    passo.mensagem = valor;
}

function followupAddPasso(ei) {
    if (!agenteFollowup) agenteFollowup = followupEstadoPadrao();
    const lista = followupListaPassos(ei);
    if (!lista) return;
    lista.push(followupPassoPadrao(ei == null || ei === '' ? 15 : 30));
    if (ei != null && ei !== '') followupPassoAberto = { ei: ei, pi: lista.length - 1 };
    followupRerenderPassos(ei);
}

function followupRemovePasso(pi, ei) {
    const lista = followupListaPassos(ei);
    if (!lista) return;
    if ((ei == null || ei === '') && lista.length <= 1) return;
    lista.splice(pi, 1);
    if (followupPassoAberto && followupPassoAberto.ei === ei) {
        if (followupPassoAberto.pi === pi) followupPassoAberto = lista.length ? { ei: ei, pi: Math.min(pi, lista.length - 1) } : null;
        else if (followupPassoAberto.pi > pi) followupPassoAberto.pi--;
    }
    followupRerenderPassos(ei);
}

function followupMoverPasso(pi, dir, ei) {
    const arr = followupListaPassos(ei);
    if (!arr) return;
    const nj = pi + dir;
    if (nj < 0 || nj >= arr.length) return;
    const tmp = arr[pi];
    arr[pi] = arr[nj];
    arr[nj] = tmp;
    if (followupPassoAberto && followupPassoAberto.ei === ei && followupPassoAberto.pi === pi) {
        followupPassoAberto.pi = nj;
    } else if (followupPassoAberto && followupPassoAberto.ei === ei && followupPassoAberto.pi === nj) {
        followupPassoAberto.pi = pi;
    }
    followupRerenderPassos(ei);
}

function followupAddItem(pi, tipo, ei) {
    const passo = followupGetPasso(pi, ei);
    if (!passo) return;
    passo.itens.push(followupItemPadrao(tipo));
    followupRerenderPassos(ei);
}

function followupRemoveItem(pi, ii, ei) {
    const passo = followupGetPasso(pi, ei);
    if (!passo) return;
    passo.itens.splice(ii, 1);
    followupRerenderPassos(ei);
}

function followupSetItemCampo(pi, ii, campo, valor, ei) {
    const item = followupGetPasso(pi, ei) && followupGetPasso(pi, ei).itens[ii];
    if (!item) return;
    item[campo] = valor;
}

async function followupOnMidia(pi, ii, input, ei) {
    const item = followupGetPasso(pi, ei) && followupGetPasso(pi, ei).itens[ii];
    const file = input.files && input.files[0];
    if (!item || !file) return;
    item.nome = file.name;
    item.mime = file.type;
    item._arquivo = file;
    item.url = '';
    item._uploading = true;
    followupRerenderPassos(ei);
    try {
        const uploaded = await uploadArquivoParaWebhookMedia(file);
        if (followupGetPasso(pi, ei) && followupGetPasso(pi, ei).itens[ii] === item) {
            item.url = uploaded.url;
            item.nome = uploaded.name || item.nome;
            item.mime = uploaded.type || item.mime;
            item._uploading = false;
            delete item._arquivo;
        }
    } catch (err) {
        console.error('Follow-up: falha no upload da mídia', err);
        if (followupGetPasso(pi, ei) && followupGetPasso(pi, ei).itens[ii] === item) {
            item.url = '';
            item._uploading = false;
        }
        showToast(err.message || 'Falha ao enviar o arquivo do follow-up.', 'error');
    }
    followupRerenderPassos(ei);
}

function followupAddEtapa() {
    if (!agenteFollowup) agenteFollowup = followupEstadoPadrao();
    if (!agenteFollowup.etapas) agenteFollowup.etapas = [];
    agenteFollowup.etapas.push(followupEtapaPadrao());
    followupPassoAberto = { ei: agenteFollowup.etapas.length - 1, pi: 0 };
    renderFollowupEtapas();
    followupSyncViews();
}

function followupRemoveEtapa(ei) {
    if (!agenteFollowup || !agenteFollowup.etapas) return;
    agenteFollowup.etapas.splice(ei, 1);
    if (followupPassoAberto && followupPassoAberto.ei === ei) followupPassoAberto = null;
    else if (followupPassoAberto && followupPassoAberto.ei > ei) followupPassoAberto.ei--;
    renderFollowupEtapas();
    followupSyncViews();
}

function followupMoverEtapa(ei, dir) {
    const arr = agenteFollowup && agenteFollowup.etapas;
    if (!arr) return;
    const nj = ei + dir;
    if (nj < 0 || nj >= arr.length) return;
    const tmp = arr[ei];
    arr[ei] = arr[nj];
    arr[nj] = tmp;
    if (followupPassoAberto) {
        if (followupPassoAberto.ei === ei) followupPassoAberto.ei = nj;
        else if (followupPassoAberto.ei === nj) followupPassoAberto.ei = ei;
    }
    renderFollowupEtapas();
}

function followupSetEtapaCampo(ei, campo, valor) {
    const et = agenteFollowup && agenteFollowup.etapas && agenteFollowup.etapas[ei];
    if (!et) return;
    et[campo] = valor;
    if (campo === 'criterio') {
        const warn = document.getElementById('followupEtapaCriterioWarn' + ei);
        if (warn) warn.hidden = !!String(valor || '').trim();
    }
}

function followupSetEtapaAcaoFinal(ei, acao) {
    const et = agenteFollowup && agenteFollowup.etapas && agenteFollowup.etapas[ei];
    if (!et) return;
    et.acaoFinal = acao === 'transferir_humano' ? 'transferir_humano' : 'nenhuma';
    renderFollowupEtapas();
}

function followupAtualizarPassosEtapas() {
    if (!agenteFollowup || !agenteFollowup.etapas) return;
    agenteFollowup.etapas.forEach(function (_, ei) {
        const wrap = document.getElementById('followupEtapaPassos' + ei);
        if (!wrap) return;
        const etapa = agenteFollowup.etapas[ei];
        const aberto = followupPassoAberto && followupPassoAberto.ei === ei ? followupPassoAberto.pi : -1;
        const html = (etapa.passos || []).map(function (passo, pi) {
            return htmlFollowupPassoCard(passo, pi, ei, etapa.passos.length, { compacto: pi !== aberto });
        }).join('');
        wrap.innerHTML = html || '<div class="wz-followup-empty">Nenhum follow-up nesta etapa.</div>';
    });
}

function followupFecharPasso(pi, ei) {
    if (!followupPassoAberto) return;
    if (followupPassoAberto.ei !== ei || followupPassoAberto.pi !== pi) return;
    followupPassoAberto = null;
    followupAtualizarPassosEtapas();
}

function followupAbrirPasso(pi, ei) {
    if (followupPassoAberto && followupPassoAberto.ei === ei && followupPassoAberto.pi === pi) {
        followupPassoAberto = null;
    } else {
        followupPassoAberto = { ei: ei, pi: pi };
    }
    followupAtualizarPassosEtapas();
}

function followupPassoBlur(ev, pi, ei) {
    const card = ev.currentTarget;
    if (ev.relatedTarget && card.contains(ev.relatedTarget)) return;
    if (!document.body.contains(card)) return;
    followupFecharPasso(pi, ei);
}

function followupPassoFora(ev) {
    if (!followupViewAvancado || !followupPassoAberto) return;
    if (ev.target.closest('.wz-followup-passo:not(.is-resumo)')) return;
    if (ev.target.closest('.wz-followup-passo.is-resumo')) return;
    if (ev.target.closest('.wz-followup-btn-add')) return;
    followupPassoAberto = null;
    followupAtualizarPassosEtapas();
}
document.addEventListener('pointerdown', followupPassoFora, true);

function followupEiArg(ei) {
    return (ei == null || ei === '') ? '' : (',' + ei);
}

function htmlFollowupItem(pi, ii, item, ei) {
    const tipoMeta = FOLLOWUP_TIPOS_ITEM.find(function (t) { return t.tipo === item.tipo; }) || FOLLOWUP_TIPOS_ITEM[0];
    const eArg = followupEiArg(ei);
    let body = '';
    if (item.tipo === 'midia') {
        const fileId = 'followupFile_' + (ei == null || ei === '' ? '' : 'e' + ei + '_') + pi + '_' + ii;
        body = '<label class="wz-followup-file" for="' + fileId + '">' +
            '<input type="file" id="' + fileId + '" accept="image/*,audio/*,video/*,.pdf" onchange="followupOnMidia(' + pi + ',' + ii + ',this' + eArg + ')">' +
            '<span class="wz-followup-file-btn"><i class="fa-solid fa-paperclip"></i> ' + (item.nome ? 'Trocar arquivo' : 'Escolher arquivo') + '</span>' +
            '<span class="wz-followup-file-name">' + (item._uploading ? 'Enviando arquivo…' : (item.nome ? escapeHtml(item.nome) : 'Nenhum arquivo escolhido')) + '</span>' +
            '</label>';
    } else {
        body = '<textarea class="notify-textarea" rows="2" placeholder="Texto do follow-up" oninput="followupSetItemCampo(' + pi + ',' + ii + ',\'texto\',this.value' + eArg + ')">' + escapeHtml(item.texto || '') + '</textarea>';
    }
    return '<div class="wz-followup-item">' +
        '<div class="wz-followup-item-head"><i class="fa-solid ' + tipoMeta.icon + '"></i><span>' + tipoMeta.label + '</span>' +
        '<button type="button" class="wz-followup-icon-btn" onclick="followupRemoveItem(' + pi + ',' + ii + eArg + ')"><i class="fa-solid fa-trash"></i></button></div>' +
        body + '</div>';
}

function htmlFollowupPassoCard(passo, pi, ei, total, opts) {
    const eArg = followupEiArg(ei);
    const compacto = !!(opts && opts.compacto);
    const split = followupSplitAtraso(passo.atrasoMinutos);
    const meta = followupLabelAtraso(passo.atrasoMinutos) + ' de silêncio · ' + (passo.modo === 'ia' ? 'IA' : 'Fixa');
    const preview = followupMensagemDoPasso(passo) || (passo.modo === 'ia' ? 'Sem orientação' : 'Sem mensagem');
    const actions = '<div class="wz-followup-passo-actions">' +
        '<button type="button" class="wz-followup-icon-btn" ' + (pi === 0 ? 'disabled' : '') + ' onclick="event.stopPropagation();followupMoverPasso(' + pi + ',-1' + eArg + ')"><i class="fa-solid fa-arrow-up"></i></button>' +
        '<button type="button" class="wz-followup-icon-btn" ' + (pi === total - 1 ? 'disabled' : '') + ' onclick="event.stopPropagation();followupMoverPasso(' + pi + ',1' + eArg + ')"><i class="fa-solid fa-arrow-down"></i></button>' +
        '<button type="button" class="wz-followup-icon-btn" ' + ((ei == null || ei === '') && total <= 1 ? 'disabled' : '') + ' onclick="event.stopPropagation();followupRemovePasso(' + pi + eArg + ')"><i class="fa-solid fa-trash"></i></button>' +
        '</div>';
    if (compacto) {
        return '<div class="wz-followup-passo is-resumo" onclick="followupAbrirPasso(' + pi + eArg + ')">' +
            '<div class="wz-followup-passo-head">' +
            '<span class="wz-followup-passo-n">' + (pi + 1) + '</span>' +
            '<div class="wz-followup-passo-head-main"><div class="wz-followup-passo-title">' + escapeHtml(meta) + '</div>' +
            '<div class="wz-followup-passo-preview">' + escapeHtml(preview) + '</div></div>' +
            actions + '</div></div>';
    }
    const itensHtml = passo.modo === 'ia'
        ? '<div class="wz-field" style="margin:0;"><label class="wz-field-label">Instrução para a IA</label>' +
            '<textarea class="notify-textarea" rows="2" placeholder="Como gerar o texto usando o histórico da conversa" oninput="followupSetInstrucaoIa(' + pi + ',this.value' + eArg + ')">' + escapeHtml(passo.instrucaoIa || '') + '</textarea></div>'
        : '<div class="wz-followup-itens">' + (passo.itens || []).map(function (it, ii) { return htmlFollowupItem(pi, ii, it, ei); }).join('') + '</div>' +
            '<div class="wz-followup-add-tipos">' + FOLLOWUP_TIPOS_ITEM.map(function (t) {
                return '<button type="button" class="wz-followup-add-tipo" onclick="followupAddItem(' + pi + ',\'' + t.tipo + '\'' + eArg + ')"><i class="fa-solid ' + t.icon + '"></i> ' + t.label + '</button>';
            }).join('') + '</div>';
    const fecharHead = (ei == null || ei === '') ? '' : ' style="cursor:pointer" onclick="followupFecharPasso(' + pi + eArg + ')"';
    return '<div class="wz-followup-passo" tabindex="-1" onfocusout="followupPassoBlur(event,' + pi + eArg + ')">' +
        '<div class="wz-followup-passo-head"' + fecharHead + '>' +
        '<span class="wz-followup-passo-n">' + (pi + 1) + '</span>' +
        '<div class="wz-followup-passo-head-main"><div class="wz-followup-passo-title">Passo ' + (pi + 1) + '</div>' +
        '<div class="wz-followup-passo-meta" id="' + followupPassoMetaId(pi, ei) + '">' + meta + '</div></div>' +
        actions + '</div>' +
        '<div class="wz-followup-passo-body">' +
        '<div class="wz-followup-row">' +
        '<div class="wz-field" style="margin:0;"><label class="wz-field-label">Atraso de silêncio</label>' +
        '<div class="wz-followup-atraso">' +
        '<input type="text" class="wz-input" inputmode="numeric" pattern="[0-9]*" maxlength="5" value="' + split.valor + '" oninput="followupSetAtrasoFromRow(' + pi + ',this' + eArg + ')">' +
        '<div class="wz-select-wrap"><select class="wz-select" onchange="followupSetAtrasoFromRow(' + pi + ',this' + eArg + ')">' +
        '<option value="minutos"' + (split.unidade === 'minutos' ? ' selected' : '') + '>Minutos</option>' +
        '<option value="horas"' + (split.unidade === 'horas' ? ' selected' : '') + '>Horas</option>' +
        '<option value="dias"' + (split.unidade === 'dias' ? ' selected' : '') + '>Dias</option>' +
        '</select><i class="fa-solid fa-chevron-down wz-field-chevron"></i></div></div></div>' +
        '<div class="wz-field" style="margin:0;"><label class="wz-field-label">Modo</label>' +
        '<div class="wz-followup-modos">' +
        '<button type="button" class="wz-followup-modo' + (passo.modo !== 'ia' ? ' is-on' : '') + '" onclick="followupSetModo(' + pi + ',\'fixa\'' + eArg + ')">Fixa</button>' +
        '<button type="button" class="wz-followup-modo' + (passo.modo === 'ia' ? ' is-on' : '') + '" onclick="followupSetModo(' + pi + ',\'ia\'' + eArg + ')">IA</button>' +
        '</div></div></div>' +
        itensHtml +
        '</div></div>';
}

function renderFollowupPassos() {
    if (!agenteFollowup) agenteFollowup = followupEstadoPadrao();
    const list = document.getElementById('followupPassosList');
    const badge = document.getElementById('followupPassosCount');
    if (badge) badge.textContent = String(agenteFollowup.passos.length);
    if (!list) return;
    list.innerHTML = agenteFollowup.passos.map(function (passo, pi) {
        return htmlFollowupPassoCard(passo, pi, null, agenteFollowup.passos.length, { compacto: false });
    }).join('');
    followupSyncViews();
}

function renderFollowupEtapas() {
    if (!agenteFollowup) agenteFollowup = followupEstadoPadrao();
    if (!agenteFollowup.etapas) agenteFollowup.etapas = [];
    const list = document.getElementById('followupEtapasList');
    const badge = document.getElementById('followupEtapasCount');
    if (badge) badge.textContent = String(agenteFollowup.etapas.length);
    if (!list) return;
    if (!agenteFollowup.etapas.length) {
        list.innerHTML = '<div class="wz-followup-empty">Nenhuma etapa. Crie a primeira na ordem do funil.</div>';
        followupSyncViews();
        return;
    }
    list.innerHTML = agenteFollowup.etapas.map(function (etapa, ei) {
        const temCriterio = !!String(etapa.criterio || '').trim();
        const aberto = followupPassoAberto && followupPassoAberto.ei === ei ? followupPassoAberto.pi : -1;
        const passosHtml = (etapa.passos || []).map(function (passo, pi) {
            return htmlFollowupPassoCard(passo, pi, ei, etapa.passos.length, { compacto: pi !== aberto });
        }).join('');
        return '<div class="wz-followup-etapa">' +
            '<div class="wz-followup-etapa-head">' +
            '<span class="wz-followup-passo-n">' + (ei + 1) + '</span>' +
            '<div class="wz-followup-passo-head-main"><div class="wz-followup-passo-title">' + escapeHtml(etapa.nome || ('Etapa ' + (ei + 1))) + '</div>' +
            '<div class="wz-followup-passo-meta">' + (etapa.passos || []).length + ' follow-up' + ((etapa.passos || []).length === 1 ? '' : 's') +
            (etapa.acaoFinal === 'transferir_humano' ? ' · transferir humano' : '') + '</div></div>' +
            '<div class="wz-followup-passo-actions">' +
            '<button type="button" class="wz-followup-icon-btn" ' + (ei === 0 ? 'disabled' : '') + ' onclick="followupMoverEtapa(' + ei + ',-1)"><i class="fa-solid fa-arrow-up"></i></button>' +
            '<button type="button" class="wz-followup-icon-btn" ' + (ei === agenteFollowup.etapas.length - 1 ? 'disabled' : '') + ' onclick="followupMoverEtapa(' + ei + ',1)"><i class="fa-solid fa-arrow-down"></i></button>' +
            '<button type="button" class="wz-followup-icon-btn" onclick="followupRemoveEtapa(' + ei + ')"><i class="fa-solid fa-trash"></i></button>' +
            '</div></div>' +
            '<div class="wz-followup-etapa-body">' +
            '<div class="wz-followup-etapa-fields">' +
            '<div class="wz-field" style="margin:0;"><label class="wz-field-label">Nome</label>' +
            '<input type="text" class="wz-input" placeholder="Ex.: Aguardando nome" value="' + escapeHtml(etapa.nome || '') + '" oninput="followupSetEtapaCampo(' + ei + ',\'nome\',this.value)"></div>' +
            '<div class="wz-field" style="margin:0;"><label class="wz-field-label">Critério <span class="wz-req">*</span></label>' +
            '<textarea class="notify-textarea" rows="2" placeholder="cumprida quando o cliente já informou o nome" oninput="followupSetEtapaCampo(' + ei + ',\'criterio\',this.value)">' + escapeHtml(etapa.criterio || '') + '</textarea>' +
            '<span class="wz-followup-warn" id="followupEtapaCriterioWarn' + ei + '"' + (temCriterio ? ' hidden' : '') + '>Sem critério esta etapa é ignorada</span></div>' +
            '<div class="wz-field" style="margin:0;"><label class="wz-field-label">Pergunta pendente <span class="wz-optional">(opcional)</span></label>' +
            '<input type="text" class="wz-input" placeholder="Qual é o seu nome?" value="' + escapeHtml(etapa.perguntaPendente || '') + '" oninput="followupSetEtapaCampo(' + ei + ',\'perguntaPendente\',this.value)"></div>' +
            '<div class="wz-field" style="margin:0;"><label class="wz-field-label">Finalização da etapa</label>' +
            '<div class="wz-followup-modos">' +
            '<button type="button" class="wz-followup-modo' + (etapa.acaoFinal !== 'transferir_humano' ? ' is-on' : '') + '" onclick="followupSetEtapaAcaoFinal(' + ei + ',\'nenhuma\')">Nenhuma</button>' +
            '<button type="button" class="wz-followup-modo' + (etapa.acaoFinal === 'transferir_humano' ? ' is-on' : '') + '" onclick="followupSetEtapaAcaoFinal(' + ei + ',\'transferir_humano\')">Transferir humano</button>' +
            '</div></div></div>' +
            '<div class="wz-followup-passos" id="followupEtapaPassos' + ei + '">' + (passosHtml || '<div class="wz-followup-empty">Nenhum follow-up nesta etapa.</div>') + '</div>' +
            '<button type="button" class="wz-followup-btn-add" onclick="followupAddPasso(' + ei + ')"><i class="fa-solid fa-plus"></i> Adicionar follow-up</button>' +
            '</div></div>';
    }).join('');
    followupSyncViews();
}

// ===== NAVEGAÇÃO POR ABAS =====
let agentTabAtivo = 'instrucao';

const AGENT_TAB_STEPS = {
    instrucao: '2',
    conhecimento: '3',
    produtos: 'produtos',
    ferramentas: '5',
    followup: 'followup',
    ativacao: 'ativacao'
};

function switchAgentTab(tabId) {
    agentTabAtivo = tabId;
    document.querySelectorAll('.edit-tab-btn').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.agentTab === tabId);
    });
    document.querySelectorAll('.wizard-step').forEach(step => {
        const match = step.dataset.agentTab === tabId ||
            (tabId === 'instrucao' && step.dataset.step === '2') ||
            (tabId === 'conhecimento' && step.dataset.step === '3') ||
            (tabId === 'produtos' && step.dataset.step === 'produtos') ||
            (tabId === 'followup' && step.dataset.step === 'followup') ||
            (tabId === 'ativacao' && step.dataset.step === 'ativacao') ||
            (tabId === 'ferramentas' && step.dataset.step === '5');
        step.classList.toggle('active', !!match);
    });
    const panels = document.getElementById('wizardTabPanels');
    const body = document.getElementById('wizardBody');
    if (panels) panels.scrollTop = 0;
    if (body) body.scrollTop = 0;
    const activeStep = panels && panels.querySelector('.wizard-step.active');
    if (activeStep) {
        activeStep.scrollTop = 0;
        requestAnimationFrame(() => { activeStep.scrollTop = 0; });
    }
    if (tabId === 'ferramentas') {
        syncHttpTagsToPalette();
    }
    if (tabId === 'produtos') {
        renderAgenteProdutosList();
    }
    if (tabId === 'followup') {
        if (followupViewAvancado) renderFollowupEtapas();
        else renderFollowupPassos();
    }
    if (tabId === 'ativacao') {
        renderAgenteAtivacaoRegrasList();
    }
}

function switchEditTab(tabNum) {
    const map = { 1: 'instrucao', 2: 'instrucao', 3: 'conhecimento', 5: 'ferramentas' };
    switchAgentTab(map[tabNum] || 'instrucao');
}

// ===== ETIQUETAS DE AÇÃO NO PROMPT =====
const PROMPT_ACAO_LABELS = {
    'enviar-midia': 'Enviar mídia',
    'enviar-botoes': 'Enviar botões',
    'enviar_botoes': 'Enviar botões',
    'adicionar-etiqueta': 'Adicionar etiqueta',
    'remover-etiqueta': 'Remover etiqueta',
    'campo-personalizado': 'Campo personalizado',
    'transferir-atendente': 'Transferir atendente',
    'notificar-humano': 'Notificar humano',
    'transferir-setor': 'Transferir setor',
    'transferir-agente-ia': 'Transferir agente IA',
    'crm': 'CRM',
    'crm-mover': 'CRM',
    'crm-preencher': 'CRM',
    'crm-movimentacao': 'CRM',
    'ferramenta-http': 'Ferramenta HTTP'
};

const ACAO_BOTOES_LIMITES = {
    botoes: { max: 3, labelMax: 20 },
    lista: { max: 10, labelMax: 24 }
};

const CRM_ACAO_MODOS = {
    criar: { label: 'Criar card', icon: 'fa-plus-circle', hint: 'Novo card no quadro' },
    mover: { label: 'Mover card', icon: 'fa-arrow-right-arrow-left', hint: 'Muda de etapa' },
    preencher: { label: 'Preencher', icon: 'fa-pen-to-square', hint: 'Atualiza o card' }
};

function normalizarTipoAcaoCrm(tipo, dados) {
    const d = Object.assign({}, dados || {});
    if (tipo === 'crm') return { tipo: 'crm', dados: d };
    if (tipo === 'crm-mover' || tipo === 'crm-movimentacao') {
        d.modo = d.modo || 'mover';
        return { tipo: 'crm', dados: d };
    }
    if (tipo === 'crm-preencher') {
        d.modo = d.modo || 'preencher';
        return { tipo: 'crm', dados: d };
    }
    return null;
}

function montarHtmlPreencherCrmModal(d) {
    let html = '<div class="crm-acao-preencher-panel"><p class="crm-acao-preencher-panel-title">O que preencher com IA</p>';
    html += '<label class="wz-check-row"><input type="checkbox" id="modalAcaoCrmObs"' + (d.observacoes ? ' checked' : '') + ' onchange="atualizarModalAcaoCrm()"> Observações</label>';
    html += '<div id="modalAcaoCrmObsWrap" style="display:none;margin-bottom:10px;"><div class="wz-field"><label class="wz-field-label" for="modalAcaoCrmObsInstrucao">Instrução para observações</label>';
    html += '<textarea id="modalAcaoCrmObsInstrucao" class="notify-textarea" rows="2" placeholder="Ex.: Resuma os principais pontos da conversa">' + escapeHtml(d.instrucaoObservacoes || '') + '</textarea></div></div>';
    html += '<label class="wz-check-row"><input type="checkbox" id="modalAcaoCrmValor"' + (d.valor ? ' checked' : '') + ' onchange="atualizarModalAcaoCrm()"> Valor</label>';
    html += '<div id="modalAcaoCrmValorWrap" style="display:none;margin-bottom:10px;"><div class="wz-field"><label class="wz-field-label" for="modalAcaoCrmValorInstrucao">Instrução para valor</label>';
    html += '<textarea id="modalAcaoCrmValorInstrucao" class="notify-textarea" rows="2" placeholder="Ex.: Use o valor do plano escolhido">' + escapeHtml(d.instrucaoValor || '') + '</textarea></div></div>';
    html += '<label class="wz-check-row"><input type="checkbox" id="modalAcaoCrmTarefa"' + (d.tarefa ? ' checked' : '') + ' onchange="atualizarModalAcaoCrm()"> Tarefa</label>';
    html += '<div id="modalAcaoCrmTarefaWrap" style="display:none;"><div class="wz-field"><label class="wz-field-label" for="modalAcaoCrmTarefaInstrucao">Instrução da tarefa</label>';
    html += '<textarea id="modalAcaoCrmTarefaInstrucao" class="notify-textarea" rows="2" placeholder="Ex.: Ligar para confirmar o pedido">' + escapeHtml(d.instrucaoTarefa || '') + '</textarea></div>';
    html += '<div class="wz-field"><label class="wz-field-label" for="modalAcaoCrmTarefaDataInstrucao">Instrução da data</label>';
    html += '<input type="text" id="modalAcaoCrmTarefaDataInstrucao" class="wz-input" placeholder="Ex.: Amanhã às 10h" value="' + escapeHtml(d.instrucaoTarefaData || '') + '"></div></div></div>';
    return html;
}

function montarHtmlModalAcaoCrm(d) {
    const modo = d.modo || 'criar';
    let html = '<div class="crm-acao-modo-grid" role="radiogroup" aria-label="Tipo de ação CRM">';
    Object.keys(CRM_ACAO_MODOS).forEach(function (key) {
        const m = CRM_ACAO_MODOS[key];
        html += '<button type="button" class="crm-acao-modo-card' + (modo === key ? ' is-selected' : '') + '" data-crm-modo="' + key + '" onclick="selecionarModoAcaoCrm(\'' + key + '\')">';
        html += '<i class="fa-solid ' + m.icon + '" aria-hidden="true"></i><strong>' + m.label + '</strong><span>' + m.hint + '</span></button>';
    });
    html += '</div><input type="hidden" id="modalAcaoCrmModo" value="' + escapeHtml(modo) + '">';
    html += '<div class="crm-acao-campos-wrap">';
    const quadroOpts = (window.quadrosCRMCache || []).map(function (q) {
        return '<option value="' + q.id + '"' + (d.quadroId == q.id ? ' selected' : '') + '>' + escapeHtml(q.nome || q.Nome || 'Quadro') + '</option>';
    }).join('');
    html += '<div class="wz-field"><label class="wz-field-label" for="modalAcaoQuadro">Quadro CRM</label><div class="wz-select-wrap">';
    html += '<select id="modalAcaoQuadro" class="wz-select" onchange="atualizarEtapasModalCrm(); atualizarModalAcaoCrm();">';
    html += '<option value="">Selecione...</option>' + quadroOpts + '</select>';
    html += '<i class="fa-solid fa-chevron-down wz-field-chevron" aria-hidden="true"></i></div></div>';
    html += '<div id="modalAcaoCrmEtapaWrap" class="wz-field"><label class="wz-field-label" id="modalAcaoCrmEtapaLabel" for="modalAcaoEtapa">Etapa</label><div class="wz-select-wrap">';
    html += '<select id="modalAcaoEtapa" class="wz-select"><option value="">Selecione o quadro primeiro</option></select>';
    html += '<i class="fa-solid fa-chevron-down wz-field-chevron" aria-hidden="true"></i></div></div>';
    html += '<div id="modalAcaoCrmPreencherWrap">' + montarHtmlPreencherCrmModal(d) + '</div>';
    html += '</div>';
    return html;
}

function selecionarModoAcaoCrm(modo) {
    const input = document.getElementById('modalAcaoCrmModo');
    if (input) input.value = modo;
    document.querySelectorAll('.crm-acao-modo-card').forEach(function (btn) {
        btn.classList.toggle('is-selected', btn.getAttribute('data-crm-modo') === modo);
    });
    atualizarModalAcaoCrm();
}
window.selecionarModoAcaoCrm = selecionarModoAcaoCrm;

function atualizarModalAcaoCrm() {
    const modo = document.getElementById('modalAcaoCrmModo')?.value || 'criar';
    const etapaWrap = document.getElementById('modalAcaoCrmEtapaWrap');
    const etapaLabel = document.getElementById('modalAcaoCrmEtapaLabel');
    const preencherWrap = document.getElementById('modalAcaoCrmPreencherWrap');
    if (etapaWrap) etapaWrap.style.display = modo === 'preencher' ? 'none' : '';
    if (etapaLabel) etapaLabel.textContent = modo === 'mover' ? 'Etapa destino' : 'Etapa inicial';
    if (preencherWrap) preencherWrap.style.display = (modo === 'criar' || modo === 'preencher') ? '' : 'none';
    const obs = document.getElementById('modalAcaoCrmObs')?.checked;
    const valor = document.getElementById('modalAcaoCrmValor')?.checked;
    const tarefa = document.getElementById('modalAcaoCrmTarefa')?.checked;
    const obsWrap = document.getElementById('modalAcaoCrmObsWrap');
    const valorWrap = document.getElementById('modalAcaoCrmValorWrap');
    const tarefaWrap = document.getElementById('modalAcaoCrmTarefaWrap');
    if (obsWrap) obsWrap.style.display = obs ? '' : 'none';
    if (valorWrap) valorWrap.style.display = valor ? '' : 'none';
    if (tarefaWrap) tarefaWrap.style.display = tarefa ? '' : 'none';
}
window.atualizarModalAcaoCrm = atualizarModalAcaoCrm;

function coletarDadosPreencherCrmModal(dados) {
    dados.observacoes = document.getElementById('modalAcaoCrmObs')?.checked || false;
    dados.valor = document.getElementById('modalAcaoCrmValor')?.checked || false;
    dados.tarefa = document.getElementById('modalAcaoCrmTarefa')?.checked || false;
    if (dados.observacoes) {
        dados.instrucaoObservacoes = document.getElementById('modalAcaoCrmObsInstrucao')?.value?.trim() || '';
        if (!dados.instrucaoObservacoes) {
            showToast('Informe a instrução para observações.', 'error');
            return false;
        }
    } else {
        delete dados.instrucaoObservacoes;
    }
    if (dados.valor) {
        dados.instrucaoValor = document.getElementById('modalAcaoCrmValorInstrucao')?.value?.trim() || '';
        if (!dados.instrucaoValor) {
            showToast('Informe a instrução para o valor.', 'error');
            return false;
        }
    } else {
        delete dados.instrucaoValor;
    }
    if (dados.tarefa) {
        dados.instrucaoTarefa = document.getElementById('modalAcaoCrmTarefaInstrucao')?.value?.trim() || '';
        dados.instrucaoTarefaData = document.getElementById('modalAcaoCrmTarefaDataInstrucao')?.value?.trim() || '';
        if (!dados.instrucaoTarefa) {
            showToast('Informe a instrução da tarefa.', 'error');
            return false;
        }
        if (!dados.instrucaoTarefaData) {
            showToast('Informe a instrução da data da tarefa.', 'error');
            return false;
        }
    } else {
        delete dados.instrucaoTarefa;
        delete dados.instrucaoTarefaData;
    }
    return true;
}

function coletarDadosAcaoCrm() {
    const modo = document.getElementById('modalAcaoCrmModo')?.value || 'criar';
    const dados = { modo: modo };
    dados.quadroId = document.getElementById('modalAcaoQuadro')?.value || '';
    const quadroSel = document.getElementById('modalAcaoQuadro');
    dados.quadroNome = quadroSel?.selectedOptions?.[0]?.textContent?.trim() || '';
    if (!dados.quadroId) {
        showToast('Selecione o quadro CRM.', 'error');
        return null;
    }
    if (modo === 'mover' || modo === 'criar') {
        dados.etapaId = document.getElementById('modalAcaoEtapa')?.value || '';
        const etapaSel = document.getElementById('modalAcaoEtapa');
        dados.etapaNome = etapaSel?.selectedOptions?.[0]?.textContent?.trim() || '';
        if (!dados.etapaId) {
            showToast(modo === 'mover' ? 'Selecione a etapa destino.' : 'Selecione a etapa inicial.', 'error');
            return null;
        }
    }
    if (modo === 'criar' || modo === 'preencher') {
        if (!coletarDadosPreencherCrmModal(dados)) return null;
        if (modo === 'preencher' && !dados.observacoes && !dados.valor && !dados.tarefa) {
            showToast('Selecione ao menos um campo para preencher.', 'error');
            return null;
        }
    }
    return dados;
}

function montarLabelAcaoCrm(dados) {
    const modo = dados.modo || 'criar';
    const modoLabels = { criar: 'Criar', mover: 'Mover', preencher: 'Preencher' };
    const quadro = dados.quadroNome || '';
    let label = 'CRM: ' + (modoLabels[modo] || modo);
    if (quadro) label += ' · ' + quadro;
    if ((modo === 'mover' || modo === 'criar') && dados.etapaNome) {
        label += modo === 'mover' ? ' → ' + dados.etapaNome : ' · ' + dados.etapaNome;
    }
    if (modo === 'criar' || modo === 'preencher') {
        const partes = [];
        if (dados.observacoes) partes.push('obs');
        if (dados.valor) partes.push('valor');
        if (dados.tarefa) partes.push('tarefa');
        if (partes.length) label += ' · ' + partes.join(', ');
    }
    return label;
}

async function abrirModalAcaoCrm(dadosPreset) {
    atualizarBotaoConfirmarPromptAcao(!!promptAcaoChipEditando);
    promptAcaoPendente = { tipo: 'crm', dados: dadosPreset || {} };
    await carregarDadosPromptAcao();
    const titulo = document.getElementById('modalPromptAcaoTitulo');
    const body = document.getElementById('modalPromptAcaoBody');
    const content = document.querySelector('#modalPromptAcao .modal-prompt-acao-content');
    if (titulo) titulo.textContent = promptAcaoChipEditando ? 'Editar: Ação CRM' : 'Ação CRM';
    if (content) content.classList.add('modal-prompt-acao--crm');
    if (!body) return;
    const d = dadosPreset || {};
    if (!d.modo) d.modo = 'criar';
    body.innerHTML = montarHtmlModalAcaoCrm(d);
    atualizarModalAcaoCrm();
    if (d.quadroId) setTimeout(function () { atualizarEtapasModalCrm(d.etapaId); }, 50);
    document.getElementById('modalPromptAcao')?.classList.add('show');
}

function salvarCaretInstrucoesEditor() {
    const editor = document.getElementById('instrucoesAgenteInput');
    if (!editor) return;
    const sel = window.getSelection();
    if (!sel || sel.rangeCount === 0) return;
    const range = sel.getRangeAt(0);
    if (!editor.contains(range.commonAncestorContainer)) return;
    try {
        promptAcaoEditorCaret = range.cloneRange();
    } catch (e) { /* ignore */ }
}

function prepararCaretInsercaoInstrucoes() {
    if (promptAcaoDropRange) return;
    if (promptAcaoEditorCaret) {
        try {
            promptAcaoDropRange = promptAcaoEditorCaret.cloneRange();
        } catch (e) { /* ignore */ }
    }
}

function initPromptAcoes() {
    const dropZone = document.getElementById('instrucoesEditorDropZone');
    const editor = document.getElementById('instrucoesAgenteInput');
    if (!editor) return;

    if (!window._promptAcoesCaretBound) {
        window._promptAcoesCaretBound = true;
        document.addEventListener('selectionchange', salvarCaretInstrucoesEditor);
    }
    if (!editor.dataset.caretBound) {
        editor.dataset.caretBound = '1';
        editor.addEventListener('keyup', salvarCaretInstrucoesEditor);
        editor.addEventListener('mouseup', salvarCaretInstrucoesEditor);
        editor.addEventListener('focus', salvarCaretInstrucoesEditor);
    }

    function bindTag(tag) {
        if (!tag || tag.dataset.bound === '1') return;
        tag.dataset.bound = '1';
        let dragMoved = false;
        tag.addEventListener('mousedown', function () {
            dragMoved = false;
            salvarCaretInstrucoesEditor();
            prepararCaretInsercaoInstrucoes();
        });
        tag.addEventListener('dragstart', function (e) {
            dragMoved = true;
            tag.classList.add('is-dragging');
            const tipo = tag.dataset.acaoTipo;
            e.dataTransfer.setData('text/plain', 'prompt-acao:' + tipo);
            if (tipo === 'ferramenta-http' && tag.dataset.httpIndex != null) {
                e.dataTransfer.setData('text/plain', 'prompt-acao:http:' + tag.dataset.httpIndex);
            }
            e.dataTransfer.effectAllowed = 'copy';
        });
        tag.addEventListener('dragend', function () {
            tag.classList.remove('is-dragging');
            setTimeout(function () { dragMoved = false; }, 50);
        });
        tag.addEventListener('click', function () {
            if (dragMoved) return;
            prepararCaretInsercaoInstrucoes();
            const tipo = tag.dataset.acaoTipo;
            if (tipo === 'ferramenta-http') {
                const idx = tag.dataset.httpIndex;
                const dados = montarDadosAcaoHttp(idx);
                inserirAcaoChipNoEditor({ tipo: tipo, label: obterResumoHttpRequisicao(idx), dados: dados });
                return;
            }
            editor.focus();
            abrirModalPromptAcao(tipo);
        });
    }

    document.querySelectorAll('.ab-acoes-card .prompt-acao-tag').forEach(bindTag);

    if (!editor.dataset.placeholderBound) {
        editor.dataset.placeholderBound = '1';
        editor.addEventListener('input', syncPromptPlaceholder);
        editor.addEventListener('keyup', syncPromptPlaceholder);
    }
    if (!editor.dataset.chipEditBound) {
        editor.dataset.chipEditBound = '1';
        editor.addEventListener('click', function (e) {
            if (e.target.closest('.prompt-acao-chip-remove')) return;
            const chip = e.target.closest('.prompt-acao-chip');
            if (!chip || !editor.contains(chip)) return;
            e.preventDefault();
            e.stopPropagation();
            abrirEdicaoChipAcao(chip);
        });
    }
    syncPromptPlaceholder();

    if (!dropZone || dropZone.dataset.dropBound === '1') return;
    dropZone.dataset.dropBound = '1';

    function onDragOver(e) {
        const types = Array.from(e.dataTransfer.types || []);
        const isAcao = types.includes('text/plain');
        if (!isAcao) return;
        e.preventDefault();
        e.dataTransfer.dropEffect = 'copy';
        dropZone.classList.add('drag-over');
        editor.classList.add('drag-over');
        definirCaretNoDrop(e, editor);
    }

    function onDragLeave(e) {
        if (!dropZone.contains(e.relatedTarget)) {
            dropZone.classList.remove('drag-over');
            editor.classList.remove('drag-over');
        }
    }

    function onDrop(e) {
        e.preventDefault();
        e.stopPropagation();
        dropZone.classList.remove('drag-over');
        editor.classList.remove('drag-over');
        processarDropNoEditor(e, editor);
    }

    dropZone.addEventListener('dragover', onDragOver);
    dropZone.addEventListener('dragleave', onDragLeave);
    dropZone.addEventListener('drop', onDrop);
    editor.addEventListener('dragover', onDragOver);
    editor.addEventListener('dragleave', onDragLeave);
    editor.addEventListener('drop', onDrop);
}

function definirCaretNoDrop(e, editor) {
    if (!editor) return;
    let range = null;
    if (document.caretRangeFromPoint) {
        range = document.caretRangeFromPoint(e.clientX, e.clientY);
    } else if (document.caretPositionFromPoint) {
        const pos = document.caretPositionFromPoint(e.clientX, e.clientY);
        if (pos) {
            range = document.createRange();
            range.setStart(pos.offsetNode, pos.offset);
            range.collapse(true);
        }
    }
    if (range && !editor.contains(range.startContainer)) {
        range = null;
    }
    if (!range) {
        const alvo = document.elementFromPoint(e.clientX, e.clientY);
        if (alvo && (editor === alvo || editor.contains(alvo))) {
            range = document.createRange();
            if (alvo === editor) {
                range.selectNodeContents(editor);
                range.collapse(false);
            } else {
                range.setStartBefore(alvo);
                range.collapse(true);
            }
        }
    }
    if (!range) return;
    try {
        promptAcaoDropRange = range.cloneRange();
        promptAcaoEditorCaret = range.cloneRange();
        const sel = window.getSelection();
        if (sel) {
            sel.removeAllRanges();
            sel.addRange(range);
        }
    } catch (err) { /* ignore */ }
}

function processarDropNoEditor(e, editor) {
    definirCaretNoDrop(e, editor);
    const plain = e.dataTransfer.getData('text/plain');
    if (!plain) return;

    if (plain.indexOf('prompt-acao:') === 0) {
        const payload = plain.slice('prompt-acao:'.length);
        if (payload.indexOf('http:') === 0) {
            const idx = payload.slice(5);
            const dados = montarDadosAcaoHttp(idx);
            inserirAcaoChipNoEditor({ tipo: 'ferramenta-http', label: obterResumoHttpRequisicao(idx), dados: dados });
            return;
        }
        abrirModalPromptAcao(payload);
        return;
    }

    const arquivo = instrucoesArquivosMultimidia.find(a => a.id === plain);
    if (arquivo) {
        if (arquivo.uploading) {
            showToast('Aguarde o upload do arquivo ser concluído.', 'info');
            return;
        }
        if (arquivo.uploadError) {
            showToast('Erro no upload do arquivo. Tente novamente.', 'error');
            return;
        }
        if (!arquivo.url) {
            showToast('Arquivo ainda nao foi enviado. Aguarde o upload.', 'info');
            return;
        }
        editor.focus();
        inserirArquivoNoTexto(plain);
    }
}

async function carregarDadosPromptAcao() {
    const contaId = await obterUserIdComStatus().catch(() => null);
    if (!contaId || !window.supabase) return;
    try {
        const [etq, campos, users, setores, agentes] = await Promise.all([
            window.supabase.from('SAAS_Etiquetas').select('id, nome, cor').eq('contaId', contaId).order('nome'),
            window.supabase.from('SAAS_Campos_Personalizados').select('id, nome, tipo').eq('contaId', contaId).order('nome'),
            window.supabase.from('SAAS_Usuarios').select('id, nome').eq('contaId', contaId).order('nome'),
            window.supabase.from('SAAS_Setores').select('id, nome, cor').eq('contaId', contaId).order('nome'),
            window.supabase.from('SAAS_AgentesIA').select('id, nome, ativo').eq('contaId', contaId).order('nome')
        ]);
        cacheEtiquetasPrompt = etq.data || [];
        cacheCamposPrompt = campos.data || [];
        cacheAtendentesPrompt = users.data || [];
        cacheSetoresPrompt = setores.data || [];
        cacheAgentesPrompt = (agentes.data || []).filter(function (a) {
            if (!resolverIdAgenteLista(a) || !agenteEstaAtivoParaSelect(a)) return false;
            if (agenteEditandoId && String(resolverIdAgenteLista(a)) === String(agenteEditandoId)) return false;
            return true;
        });
    } catch (err) {
        console.warn('Dados para etiquetas de ação:', err);
    }
}

async function abrirModalPromptAcao(tipo, dadosPreset, opcoes) {
    if (!(opcoes && opcoes.editando)) {
        promptAcaoChipEditando = null;
    }
    atualizarBotaoConfirmarPromptAcao(!!promptAcaoChipEditando);

    tipo = normalizarTipoAcaoPrompt(tipo);
    const normCrm = normalizarTipoAcaoCrm(tipo, dadosPreset);
    if (normCrm) return abrirModalAcaoCrm(normCrm.dados);

    if (tipo === 'notificar-humano') {
        await carregarStatusSmtpNotificacao();
    }

    const contentEl = document.querySelector('#modalPromptAcao .modal-prompt-acao-content');
    if (contentEl) {
        contentEl.classList.remove('modal-prompt-acao--crm', 'modal-prompt-acao--botoes');
        if (tipo === 'enviar-botoes') contentEl.classList.add('modal-prompt-acao--botoes');
    }
    promptAcaoPendente = { tipo: tipo, dados: dadosPreset || {} };
    await carregarDadosPromptAcao();
    const titulo = document.getElementById('modalPromptAcaoTitulo');
    const body = document.getElementById('modalPromptAcaoBody');
    if (titulo) {
        const base = PROMPT_ACAO_LABELS[tipo] || 'Configurar ação';
        titulo.textContent = promptAcaoChipEditando ? ('Editar: ' + base) : base;
    }
    if (!body) return;

    function modalSelect(id, label, optionsHtml, attrs) {
        return '<div class="wz-field">' +
            '<label class="wz-field-label" for="' + id + '">' + label + '</label>' +
            '<div class="wz-select-wrap">' +
            '<select id="' + id + '" class="wz-select"' + (attrs || '') + '>' + optionsHtml + '</select>' +
            '<i class="fa-solid fa-chevron-down wz-field-chevron" aria-hidden="true"></i>' +
            '</div></div>';
    }
    function modalInput(id, label, placeholder, value) {
        return '<div class="wz-field">' +
            '<label class="wz-field-label" for="' + id + '">' + label + '</label>' +
            '<input type="text" id="' + id + '" class="wz-input" placeholder="' + escapeHtml(placeholder || '') + '" value="' + escapeHtml(value || '') + '">' +
            '</div>';
    }

    let html = '';
    const d = dadosPreset || {};

    if (tipo === 'enviar-midia') {
        if (d.url) {
            html += '<p class="wz-field-hint" style="margin-bottom:10px;">Mídia atual: <a href="' +
                escapeAttrValor(d.url) + '" target="_blank" rel="noopener">' +
                escapeHtml(d.nome || 'arquivo') + '</a></p>';
        }
        html += '<div class="wz-field"><label class="wz-field-label" for="modalAcaoMidia">' +
            (d.url ? 'Trocar arquivo (opcional)' : 'Arquivo de mídia') + '</label>' +
            '<input type="file" id="modalAcaoMidia" accept="image/*,audio/*,.pdf" class="wz-input" style="height:auto;padding:10px 14px;"></div>';
    } else if (tipo === 'enviar-botoes') {
        const estiloPre = (String(d.estilo || 'botoes').toLowerCase() === 'lista') ? 'lista' : 'botoes';
        html =
            '<input type="hidden" id="modalAcaoBotoesEstilo" value="' + estiloPre + '">' +
            '<div class="wz-field" style="margin-bottom:4px;"><label class="wz-field-label">Tipo</label></div>' +
            '<div class="modal-acao-botoes-estilo" role="group" aria-label="Tipo de menu">' +
            '<button type="button" class="modal-acao-botoes-estilo-card' + (estiloPre === 'botoes' ? ' is-selected' : '') + '" data-estilo="botoes" onclick="selecionarEstiloModalAcaoBotoes(\'botoes\')">' +
            '<i class="fa-solid fa-table-cells-large"></i><strong>Botões</strong><span>Até 3 opções na mensagem</span></button>' +
            '<button type="button" class="modal-acao-botoes-estilo-card' + (estiloPre === 'lista' ? ' is-selected' : '') + '" data-estilo="lista" onclick="selecionarEstiloModalAcaoBotoes(\'lista\')">' +
            '<i class="fa-solid fa-list-ul"></i><strong>Menu</strong><span>Lista com até 10 opções</span></button>' +
            '</div>' +
            '<div class="modal-acao-botoes-panel">' +
            '<div class="modal-acao-botoes-panel-head">' +
            '<label class="wz-field-label">Opções</label>' +
            '<span class="modal-acao-botoes-count" id="modalAcaoBotoesCount"></span>' +
            '</div>' +
            '<div id="modalAcaoBotoesRows"></div>' +
            '<button type="button" class="modal-acao-botoes-add" id="modalAcaoBotoesAddBtn" onclick="addModalAcaoBotaoRow()">' +
            '<i class="fa-solid fa-plus"></i> Adicionar botão</button>' +
            '<p class="wz-field-hint modal-acao-botoes-link-hint" id="modalAcaoBotoesLinkHint" style="display:none;"></p>' +
            '</div>' +
            '<div id="modalAcaoBotoesListButtonWrap" class="wz-field" style="display:none;">' +
            '<label class="wz-field-label" for="modalAcaoBotoesListButton">Texto do botão do menu</label>' +
            '<input type="text" id="modalAcaoBotoesListButton" class="wz-input" maxlength="20" placeholder="Ver opções" value="' +
            escapeHtml(d.listButton || 'Ver opções') + '"></div>' +
            '<div class="wz-field"><label class="wz-field-label" for="modalAcaoBotoesFooter">Rodapé <span style="opacity:.55;font-weight:500">(opcional)</span></label>' +
            '<input type="text" id="modalAcaoBotoesFooter" class="wz-input" maxlength="60" placeholder="Ex.: HubLabel" value="' +
            escapeHtml(d.footerText || '') + '"></div>' +
            '<p class="wz-field-hint">A IA só copia o marcador; as opções ficam só nesta configuração.</p>';
    } else if (tipo === 'adicionar-etiqueta' || tipo === 'remover-etiqueta') {
        const opts = cacheEtiquetasPrompt.map(e => '<option value="' + e.id + '"' + (d.etiquetaId == e.id ? ' selected' : '') + '>' + escapeHtml(e.nome) + '</option>').join('');
        html = modalSelect('modalAcaoEtiqueta', 'Etiqueta', '<option value="">Selecione...</option>' + opts);
    } else if (tipo === 'campo-personalizado') {
        const opts = cacheCamposPrompt.map(c => '<option value="' + c.id + '"' + (d.campoId == c.id ? ' selected' : '') + '>' + escapeHtml(c.nome) + '</option>').join('');
        html = modalSelect('modalAcaoCampo', 'Campo', '<option value="">Selecione...</option>' + opts);
        html += modalInput('modalAcaoCampoValor', 'Valor', 'Valor a preencher', d.valor || '');
    } else if (tipo === 'transferir-atendente') {
        const modoPre = d.atendenteModo || (d.atendenteId ? 'especifico' : 'aleatorio');
        html = modalSelect('modalAcaoAtendenteModo', 'Modo de atribuição',
            '<option value="aleatorio"' + (modoPre === 'aleatorio' ? ' selected' : '') + '>Atendente aleatório</option>' +
            '<option value="especifico"' + (modoPre === 'especifico' ? ' selected' : '') + '>Atendente específico</option>',
            ' onchange="atualizarModalTransferirAtendente()"');
        const optsAt = cacheAtendentesPrompt.map(u => '<option value="' + u.id + '"' + (d.atendenteId == u.id ? ' selected' : '') + '>' + escapeHtml(u.nome || 'Atendente') + '</option>').join('');
        html += '<div id="modalAcaoAtendenteWrap" style="display:none;">' +
            modalSelect('modalAcaoAtendente', 'Atendente', '<option value="">Selecione...</option>' + optsAt) +
            '</div>';
    } else if (tipo === 'notificar-humano') {
        const whatsappPre = (d.whatsapp || '').trim() || normalizeItemWhatsapps(d)[0] || '';
        const emailPre = (d.email || '').trim() || normalizeItemEmails(d)[0] || '';
        const emailAtivoPre = d.emailAtivo === true || d.emailAtivo === 'true' || (d.emailAtivo !== false && !!emailPre);
        html = '<div class="wz-field"><label class="wz-field-label" for="modalAcaoNotifyMsg">Mensagem de notificação</label>' +
            '<textarea id="modalAcaoNotifyMsg" class="notify-textarea" rows="3" placeholder="Ex.: Cliente precisa de ajuda humana">' + escapeHtml(d.mensagem || '') + '</textarea></div>' +
            modalInput('modalAcaoNotifyWhatsapp', 'WhatsApp para envio', 'Ex.: 5511999999999', whatsappPre) +
            '<p class="wz-field-hint" style="margin-top:-6px;margin-bottom:14px;">Número com DDI e DDD, apenas dígitos.</p>' +
            '<div id="modalAcaoNotifyEmailWrap" class="wz-field" style="display:none;">' +
            '<label class="wz-check-row" for="modalAcaoNotifyEmailAtivo">' +
            '<input type="checkbox" id="modalAcaoNotifyEmailAtivo"' + (emailAtivoPre ? ' checked' : '') + ' onchange="atualizarModalNotifyEmail()">' +
            '<span>Enviar também por e-mail</span></label>' +
            '<p id="modalAcaoNotifyRemetenteHint" class="wz-field-hint hidden" style="margin-bottom:8px;"></p>' +
            '<div id="modalAcaoNotifyEmailFieldWrap"' + (emailAtivoPre ? '' : ' class="hidden"') + '>' +
            modalInput('modalAcaoNotifyEmail', 'E-mail para notificação', 'exemplo@empresa.com', emailPre) +
            '</div></div>' +
            '<p id="modalAcaoNotifySmtpHint" class="wz-field-hint hidden" style="margin-top:4px;">E-mail indisponível: configure o SMTP nas configurações da conta.</p>';
    } else if (tipo === 'transferir-setor') {
        const opts = cacheSetoresPrompt.map(s => '<option value="' + s.id + '"' + (d.setorId == s.id ? ' selected' : '') + '>' + escapeHtml(s.nome || 'Setor') + '</option>').join('');
        html = modalSelect('modalAcaoSetor', 'Setor', '<option value="">Selecione...</option>' + opts, ' onchange="atualizarModalTransferirSetor()"');
        const modoSetorPre = d.atendenteModo || 'nenhum';
        html += modalSelect('modalAcaoSetorAtendenteModo', 'Atendente após transferência',
            '<option value="nenhum"' + (modoSetorPre === 'nenhum' ? ' selected' : '') + '>Não atribuir atendente</option>' +
            '<option value="aleatorio"' + (modoSetorPre === 'aleatorio' ? ' selected' : '') + '>Atribuir atendente aleatório</option>' +
            '<option value="especifico"' + (modoSetorPre === 'especifico' ? ' selected' : '') + '>Atribuir atendente específico</option>',
            ' onchange="atualizarModalTransferirSetor()"');
        html += '<div id="modalAcaoSetorAtendenteWrap" style="display:none;">' +
            '<div class="wz-field"><label class="wz-field-label" for="modalAcaoSetorAtendente">Atendente do setor</label>' +
            '<div class="wz-select-wrap"><select id="modalAcaoSetorAtendente" class="wz-select"><option value="">Selecione o setor primeiro</option></select>' +
            '<i class="fa-solid fa-chevron-down wz-field-chevron" aria-hidden="true"></i></div></div></div>';
    } else if (tipo === 'transferir-agente-ia') {
        const optsAg = cacheAgentesPrompt.map(function (a) {
            const id = resolverIdAgenteLista(a);
            return '<option value="' + id + '"' + (d.agenteId == id ? ' selected' : '') + '>' + escapeHtml(a.nome || a.Nome || 'Agente') + '</option>';
        }).join('');
        html = modalSelect('modalAcaoAgenteIA', 'Agente de IA destino', '<option value="">Selecione...</option>' + optsAg);
        if (!cacheAgentesPrompt.length) {
            html += '<p class="wz-field-hint" style="margin-top:8px;">Nenhum outro agente disponível nesta conta.</p>';
        }
    } else if (tipo === 'ferramenta-http') {
        const resumo = obterResumoHttpRequisicao(d.httpIndex);
        html = '<p class="wz-field-hint">Requisição: <strong title="' + escapeAttrValor(resumo) + '">' + escapeHtml(truncarLabelExibicao(resumo)) + '</strong></p>';
    }

    body.innerHTML = html;
    if (tipo === 'enviar-botoes') {
        setTimeout(function () { resetModalAcaoBotoesRows(d); }, 0);
    }
    if (tipo === 'transferir-atendente') {
        setTimeout(function () { atualizarModalTransferirAtendente(d.atendenteId); }, 50);
    }
    if (tipo === 'transferir-setor') {
        setTimeout(function () { atualizarModalTransferirSetor(d.atendenteId); }, 50);
    }
    if (tipo === 'notificar-humano') {
        aplicarModalNotifyHumanoUi(d);
    }
    document.getElementById('modalPromptAcao')?.classList.add('show');
}

function normalizarTipoAcaoPrompt(tipo) {
    return String(tipo || '').trim().toLowerCase().replace(/_/g, '-');
}

function obterLimitesAcaoBotoes(estilo) {
    return ACAO_BOTOES_LIMITES[estilo === 'lista' ? 'lista' : 'botoes'];
}

function parseOpcoesAcaoBotoes(raw) {
    if (!raw) return [];
    let arr = raw;
    if (typeof raw === 'string') {
        try { arr = JSON.parse(raw); } catch (_) {
            return String(raw).split(/\n|,/).map(function (s, i) {
                const label = String(s || '').trim();
                return label ? { id: String(i + 1), label: label } : null;
            }).filter(Boolean);
        }
    }
    if (!Array.isArray(arr)) return [];
    return arr.map(function (item, i) {
        if (item == null) return null;
        if (typeof item === 'string') {
            const label = item.trim();
            return label ? { id: String(i + 1), label: label } : null;
        }
        const label = String(item.label || item.titulo || item.title || item.texto || '').trim();
        const id = String(item.id || item.valor || item.value || (i + 1)).trim();
        if (!label) return null;
        const op = { id: id || String(i + 1), label: label };
        if (String(item.tipo || '').toLowerCase() === 'url' && item.url) {
            op.tipo = 'url';
            op.url = String(item.url);
        }
        return op;
    }).filter(Boolean);
}

function obterEstiloModalAcaoBotoes() {
    return document.getElementById('modalAcaoBotoesEstilo')?.value === 'lista' ? 'lista' : 'botoes';
}

function selecionarEstiloModalAcaoBotoes(estilo) {
    const valor = estilo === 'lista' ? 'lista' : 'botoes';
    const input = document.getElementById('modalAcaoBotoesEstilo');
    if (input) input.value = valor;
    document.querySelectorAll('.modal-acao-botoes-estilo-card').forEach(function (card) {
        card.classList.toggle('is-selected', card.getAttribute('data-estilo') === valor);
    });
    atualizarModalAcaoBotoes();
}
window.selecionarEstiloModalAcaoBotoes = selecionarEstiloModalAcaoBotoes;

function renumerarModalAcaoBotoesRows() {
    const wrap = document.getElementById('modalAcaoBotoesRows');
    if (!wrap) return;
    wrap.querySelectorAll('.modal-acao-botoes-row').forEach(function (row, i) {
        const num = row.querySelector('.modal-acao-botoes-num');
        if (num) num.textContent = String(i + 1);
        if (!row.dataset.opcaoId) row.dataset.opcaoId = String(i + 1);
    });
}

function syncModalAcaoBotoesAddBtn() {
    const estilo = obterEstiloModalAcaoBotoes();
    const limites = obterLimitesAcaoBotoes(estilo);
    const wrap = document.getElementById('modalAcaoBotoesRows');
    const addBtn = document.getElementById('modalAcaoBotoesAddBtn');
    const countEl = document.getElementById('modalAcaoBotoesCount');
    if (!wrap) return;
    const qtd = wrap.querySelectorAll('.modal-acao-botoes-row').length;
    if (addBtn) {
        addBtn.style.display = qtd >= limites.max ? 'none' : '';
        addBtn.innerHTML = '<i class="fa-solid fa-plus"></i> ' + (estilo === 'lista' ? 'Adicionar opção' : 'Adicionar botão');
    }
    if (countEl) countEl.textContent = qtd + ' / ' + limites.max;
    renumerarModalAcaoBotoesRows();
    atualizarHintLinkModalAcaoBotoes();
}

// Regras de botão com link por API (ver src/inbound/agent/sendMenu.js).
function atualizarHintLinkModalAcaoBotoes() {
    const hint = document.getElementById('modalAcaoBotoesLinkHint');
    const wrap = document.getElementById('modalAcaoBotoesRows');
    if (!hint || !wrap) return;
    const rows = Array.from(wrap.querySelectorAll('.modal-acao-botoes-row'));
    const links = rows.filter(function (r) { return r.dataset.tipo === 'url'; }).length;
    if (obterEstiloModalAcaoBotoes() === 'lista' || !links) {
        hint.style.display = 'none';
        return;
    }
    const respostas = rows.length - links;
    let msg;
    if (respostas > 0) {
        msg = 'Link + resposta juntos: na UazAPI o botão aparece só no celular (não no WhatsApp Web). ' +
            'Na API oficial não dá para misturar: vão os botões de resposta e o link segue no texto da mensagem.';
    } else if (links > 1) {
        msg = 'Na API oficial só cabe 1 botão de link: o primeiro vira botão e os outros seguem no texto. Na UazAPI vão todos como botão.';
    } else {
        msg = 'Botão de link funciona na UazAPI e na API oficial.';
    }
    hint.textContent = msg + ' Na Evolution os botões vão como texto.';
    hint.style.display = '';
}

function alternarTipoModalAcaoBotao(btn) {
    const row = btn && btn.closest('.modal-acao-botoes-row');
    if (!row) return;
    const url = row.dataset.tipo !== 'url';
    row.dataset.tipo = url ? 'url' : 'resposta';
    btn.innerHTML = '<i class="fa-solid ' + (url ? 'fa-link' : 'fa-reply') + '"></i>';
    btn.title = url ? 'Botão de link (clique para virar resposta)' : 'Botão de resposta (clique para virar link)';
    if (url) setTimeout(function () { row.querySelector('.modal-acao-botao-url')?.focus(); }, 0);
    atualizarHintLinkModalAcaoBotoes();
}
window.alternarTipoModalAcaoBotao = alternarTipoModalAcaoBotao;

function atualizarModalAcaoBotoes() {
    const estilo = obterEstiloModalAcaoBotoes();
    const limites = obterLimitesAcaoBotoes(estilo);
    const listWrap = document.getElementById('modalAcaoBotoesListButtonWrap');
    if (listWrap) listWrap.style.display = estilo === 'lista' ? '' : 'none';
    const wrap = document.getElementById('modalAcaoBotoesRows');
    const panel = wrap && wrap.closest('.modal-acao-botoes-panel');
    if (panel) panel.classList.toggle('is-lista', estilo === 'lista');
    if (wrap) {
        const rows = Array.from(wrap.querySelectorAll('.modal-acao-botoes-row'));
        while (rows.length > limites.max) {
            const last = rows.pop();
            if (last) last.remove();
        }
        wrap.querySelectorAll('.modal-acao-botao-label').forEach(function (input) {
            input.maxLength = limites.labelMax;
            if (input.value && input.value.length > limites.labelMax) {
                input.value = input.value.slice(0, limites.labelMax);
            }
            input.placeholder = estilo === 'lista' ? 'Ex.: Plano Pro' : 'Ex.: Comprar';
        });
    }
    syncModalAcaoBotoesAddBtn();
}
window.atualizarModalAcaoBotoes = atualizarModalAcaoBotoes;

function addModalAcaoBotaoRow(id, label, url) {
    const estilo = obterEstiloModalAcaoBotoes();
    const limites = obterLimitesAcaoBotoes(estilo);
    const wrap = document.getElementById('modalAcaoBotoesRows');
    if (!wrap) return;
    if (wrap.querySelectorAll('.modal-acao-botoes-row').length >= limites.max) {
        showToast('Máximo de ' + limites.max + ' ' + (estilo === 'lista' ? 'opções' : 'botões') + '.', 'error');
        return;
    }
    const idx = wrap.querySelectorAll('.modal-acao-botoes-row').length + 1;
    const row = document.createElement('div');
    row.className = 'modal-acao-botoes-row';
    row.dataset.opcaoId = String(id || idx);
    row.dataset.tipo = url ? 'url' : 'resposta';
    row.innerHTML =
        '<span class="modal-acao-botoes-num">' + idx + '</span>' +
        '<button type="button" class="modal-acao-botoes-tipo" aria-label="Alternar resposta / link" title="' +
        (url ? 'Botão de link (clique para virar resposta)' : 'Botão de resposta (clique para virar link)') +
        '" onclick="alternarTipoModalAcaoBotao(this)"><i class="fa-solid ' + (url ? 'fa-link' : 'fa-reply') + '"></i></button>' +
        '<input type="text" class="modal-acao-botao-label" maxlength="' + limites.labelMax + '" placeholder="' +
        (estilo === 'lista' ? 'Ex.: Plano Pro' : 'Ex.: Comprar') + '" value="' + escapeHtml(label || '') + '">' +
        '<button type="button" class="modal-acao-botoes-remove" title="Remover" aria-label="Remover" onclick="this.closest(\'.modal-acao-botoes-row\').remove(); syncModalAcaoBotoesAddBtn();">' +
        '<i class="fa-solid fa-xmark"></i></button>' +
        '<input type="url" class="modal-acao-botao-url" inputmode="url" placeholder="https://seusite.com.br" value="' + escapeAttrValor(url || '') + '">';
    wrap.appendChild(row);
    syncModalAcaoBotoesAddBtn();
    const input = row.querySelector('.modal-acao-botao-label');
    if (input && !label) setTimeout(function () { input.focus(); }, 0);
}
window.addModalAcaoBotaoRow = addModalAcaoBotaoRow;
window.syncModalAcaoBotoesAddBtn = syncModalAcaoBotoesAddBtn;

function resetModalAcaoBotoesRows(dados) {
    const d = dados || {};
    const estilo = (String(d.estilo || 'botoes').toLowerCase() === 'lista') ? 'lista' : 'botoes';
    selecionarEstiloModalAcaoBotoes(estilo);
    const wrap = document.getElementById('modalAcaoBotoesRows');
    if (wrap) wrap.innerHTML = '';
    const opcoes = parseOpcoesAcaoBotoes(d.opcoes);
    const limites = obterLimitesAcaoBotoes(estilo);
    if (opcoes.length) {
        opcoes.slice(0, limites.max).forEach(function (op) {
            addModalAcaoBotaoRow(op.id, op.label, op.tipo === 'url' ? op.url : '');
        });
    } else {
        addModalAcaoBotaoRow('1', '');
        addModalAcaoBotaoRow('2', '');
    }
    const listBtn = document.getElementById('modalAcaoBotoesListButton');
    if (listBtn && !listBtn.value) listBtn.value = 'Ver opções';
    atualizarModalAcaoBotoes();
}

function normalizarUrlBotaoAcao(raw) {
    let url = String(raw || '').trim();
    if (!url) return '';
    if (!/^https?:\/\//i.test(url)) url = 'https://' + url;
    try {
        const u = new URL(url);
        if (!/^https?:$/.test(u.protocol) || u.hostname.indexOf('.') < 0) return '';
        return u.href;
    } catch (_) {
        return '';
    }
}

function coletarDadosAcaoBotoes() {
    const estilo = obterEstiloModalAcaoBotoes();
    const limites = obterLimitesAcaoBotoes(estilo);
    const wrap = document.getElementById('modalAcaoBotoesRows');
    if (!wrap) return null;
    const opcoes = [];
    const rows = wrap.querySelectorAll('.modal-acao-botoes-row');
    for (let i = 0; i < rows.length; i++) {
        const row = rows[i];
        const label = (row.querySelector('.modal-acao-botao-label')?.value || '').trim();
        if (!label) continue;
        if (label.length > limites.labelMax) {
            showToast('Texto com no máximo ' + limites.labelMax + ' caracteres.', 'error');
            return null;
        }
        const id = String(row.dataset.opcaoId || (i + 1)).trim() || String(i + 1);
        if (estilo !== 'lista' && row.dataset.tipo === 'url') {
            const url = normalizarUrlBotaoAcao(row.querySelector('.modal-acao-botao-url')?.value);
            if (!url) {
                showToast('Informe um link válido (https://...) no botão "' + label + '".', 'error');
                row.querySelector('.modal-acao-botao-url')?.focus();
                return null;
            }
            opcoes.push({ id: id, label: label, tipo: 'url', url: url });
            continue;
        }
        opcoes.push({ id: id, label: label });
    }
    if (!opcoes.length) {
        showToast('Adicione ao menos um ' + (estilo === 'lista' ? 'item' : 'botão') + '.', 'error');
        return null;
    }
    if (opcoes.length > limites.max) {
        showToast('Máximo de ' + limites.max + ' ' + (estilo === 'lista' ? 'opções' : 'botões') + '.', 'error');
        return null;
    }
    const dados = { estilo: estilo, opcoes: opcoes };
    const footerText = (document.getElementById('modalAcaoBotoesFooter')?.value || '').trim();
    if (footerText) {
        if (footerText.length > 60) {
            showToast('Rodapé com no máximo 60 caracteres.', 'error');
            return null;
        }
        dados.footerText = footerText;
    } else {
        dados.footerText = '';
    }
    if (estilo === 'lista') {
        let listButton = (document.getElementById('modalAcaoBotoesListButton')?.value || '').trim() || 'Ver opções';
        if (listButton.length > 20) {
            showToast('Texto do botão do menu com no máximo 20 caracteres.', 'error');
            return null;
        }
        dados.listButton = listButton;
    } else {
        dados.listButton = 'Ver opções';
    }
    return dados;
}

function aplicarModalNotifyHumanoUi(dadosPreset) {
    const d = dadosPreset || {};
    const smtpOk = smtpNotificacaoEstaDisponivel();
    const remetente = window.smtpNotificacaoStatus && window.smtpNotificacaoStatus.smtpEmail;
    const emailWrap = document.getElementById('modalAcaoNotifyEmailWrap');
    const smtpHint = document.getElementById('modalAcaoNotifySmtpHint');
    const remetenteHint = document.getElementById('modalAcaoNotifyRemetenteHint');
    const emailChk = document.getElementById('modalAcaoNotifyEmailAtivo');
    if (smtpOk && emailWrap) {
        emailWrap.style.display = '';
        if (smtpHint) smtpHint.classList.add('hidden');
        if (remetenteHint) {
            if (remetente) {
                remetenteHint.textContent = 'Remetente configurado: ' + remetente;
                remetenteHint.classList.remove('hidden');
            } else {
                remetenteHint.classList.add('hidden');
            }
        }
    } else {
        if (emailWrap) emailWrap.style.display = 'none';
        if (emailChk) emailChk.checked = false;
        if (smtpHint) smtpHint.classList.remove('hidden');
        if (remetenteHint) remetenteHint.classList.add('hidden');
    }
    atualizarModalNotifyEmail();
}

function atualizarModalNotifyEmail() {
    const chk = document.getElementById('modalAcaoNotifyEmailAtivo');
    const fieldWrap = document.getElementById('modalAcaoNotifyEmailFieldWrap');
    if (!fieldWrap) return;
    const ativo = !!(chk && chk.checked && smtpNotificacaoEstaDisponivel());
    fieldWrap.classList.toggle('hidden', !ativo);
    if (!ativo) {
        const inp = document.getElementById('modalAcaoNotifyEmail');
        if (inp) inp.value = '';
    }
}
window.atualizarModalNotifyEmail = atualizarModalNotifyEmail;

function atualizarModalTransferirAtendente(atendentePre) {
    const modo = document.getElementById('modalAcaoAtendenteModo')?.value;
    const wrap = document.getElementById('modalAcaoAtendenteWrap');
    if (!wrap) return;
    if (modo === 'especifico') {
        wrap.style.display = '';
        const sel = document.getElementById('modalAcaoAtendente');
        if (sel && atendentePre) sel.value = String(atendentePre);
    } else {
        wrap.style.display = 'none';
    }
}
window.atualizarModalTransferirAtendente = atualizarModalTransferirAtendente;

async function atualizarModalTransferirSetor(atendentePre) {
    const modo = document.getElementById('modalAcaoSetorAtendenteModo')?.value;
    const wrap = document.getElementById('modalAcaoSetorAtendenteWrap');
    const setorId = document.getElementById('modalAcaoSetor')?.value;
    if (!wrap) return;
    if (modo !== 'especifico') {
        wrap.style.display = 'none';
        return;
    }
    wrap.style.display = '';
    const sel = document.getElementById('modalAcaoSetorAtendente');
    if (!sel) return;
    if (!setorId) {
        sel.innerHTML = '<option value="">Selecione o setor primeiro</option>';
        return;
    }
    sel.innerHTML = '<option value="">Carregando...</option>';
    try {
        const contaId = await obterUserIdComStatus().catch(function () { return null; });
        if (!contaId || !window.supabase) throw new Error('sem conta');
        const { data, error } = await window.supabase
            .from('SAAS_Setores_Usuarios')
            .select('usuarioId, usuario:SAAS_Usuarios!usuarioId(id, nome)')
            .eq('setorId', setorId)
            .eq('contaId', contaId);
        if (error) throw error;
        const members = (data || []).map(function (r) { return r.usuario; }).filter(Boolean);
        if (!members.length) {
            sel.innerHTML = '<option value="">Nenhum membro neste setor</option>';
            return;
        }
        sel.innerHTML = '<option value="">Selecione...</option>' + members.map(function (u) {
            return '<option value="' + u.id + '"' + (atendentePre != null && String(atendentePre) === String(u.id) ? ' selected' : '') + '>' + escapeHtml(u.nome || 'Membro') + '</option>';
        }).join('');
    } catch (e) {
        sel.innerHTML = '<option value="">Erro ao carregar membros</option>';
    }
}
window.atualizarModalTransferirSetor = atualizarModalTransferirSetor;

async function atualizarEtapasModalCrm(etapaPre) {
    const quadroId = document.getElementById('modalAcaoQuadro')?.value;
    const etapaSel = document.getElementById('modalAcaoEtapa');
    if (!etapaSel) return;
    etapaSel.innerHTML = '<option value="">Carregando...</option>';
    if (!quadroId || !window.supabase) {
        etapaSel.innerHTML = '<option value="">Selecione o quadro primeiro</option>';
        return;
    }
    try {
        const { data: etapasData } = await window.supabase
            .from('VW_SAAS_Etapas_Quadros')
            .select('"etapaId", "nomeEtapa"')
            .eq('quadroId', quadroId)
            .order('ordemEtapa', { ascending: true });
        etapaSel.innerHTML = '<option value="">Selecione...</option>';
        (etapasData || []).forEach(function (et) {
            const id = et.etapaId || et.id;
            const nome = et.nomeEtapa || et.nome || 'Etapa';
            const opt = document.createElement('option');
            opt.value = id;
            opt.textContent = nome;
            if (etapaPre && String(etapaPre) === String(id)) opt.selected = true;
            etapaSel.appendChild(opt);
        });
    } catch (e) {
        etapaSel.innerHTML = '<option value="">Erro ao carregar etapas</option>';
    }
}
window.atualizarEtapasModalCrm = atualizarEtapasModalCrm;

function fecharModalPromptAcao(limparCaret) {
    document.getElementById('modalPromptAcao')?.classList.remove('show');
    document.querySelector('#modalPromptAcao .modal-prompt-acao-content')?.classList.remove('modal-prompt-acao--crm', 'modal-prompt-acao--botoes');
    promptAcaoPendente = null;
    promptAcaoChipEditando = null;
    atualizarBotaoConfirmarPromptAcao(false);
    if (limparCaret !== false) promptAcaoDropRange = null;
}

function atualizarBotaoConfirmarPromptAcao(editando) {
    const btn = document.getElementById('btnConfirmarPromptAcao');
    if (!btn) return;
    btn.innerHTML = editando
        ? '<i class="fa-solid fa-check"></i> Salvar alteração'
        : '<i class="fa-solid fa-plus"></i> Inserir no prompt';
}

function abrirEdicaoChipAcao(chip) {
    if (!chip) return;
    const raw = chip.getAttribute('data-acao');
    if (!raw) return;
    const parsed = parseAcaoChipJson(raw);
    if (!parsed || !parsed.tipo) {
        showToast('Não foi possível ler esta ação.', 'error');
        return;
    }
    promptAcaoChipEditando = chip;
    abrirModalPromptAcao(parsed.tipo, parsed.dados || {}, { editando: true });
}

function aplicarOuInserirAcaoChip(config) {
    const tipoNorm = normalizarTipoAcaoPrompt(config.tipo);
    config = Object.assign({}, config, { tipo: tipoNorm });
    if (promptAcaoChipEditando && promptAcaoChipEditando.isConnected) {
        const payload = JSON.stringify({ tipo: config.tipo, dados: config.dados });
        const chipClass = config.tipo === 'ferramenta-http' ? 'prompt-acao-chip prompt-acao-chip--http' : 'prompt-acao-chip';
        const labelCompleto = config.label || '';
        const labelVisivel = config.tipo === 'ferramenta-http' ? truncarLabelExibicao(labelCompleto) : labelCompleto;
        promptAcaoChipEditando.className = chipClass;
        promptAcaoChipEditando.setAttribute('contenteditable', 'false');
        promptAcaoChipEditando.setAttribute('data-acao', payload);
        if (config.tipo === 'ferramenta-http' && labelCompleto) {
            promptAcaoChipEditando.setAttribute('title', labelCompleto);
        } else {
            promptAcaoChipEditando.removeAttribute('title');
        }
        promptAcaoChipEditando.innerHTML = escapeHtml(labelVisivel) +
            '<button type="button" class="prompt-acao-chip-remove" onclick="removerAcaoChip(this)">&times;</button>';
        syncPromptPlaceholder();
        return;
    }
    inserirAcaoChipNoEditor(config);
}

async function confirmarPromptAcao() {
    if (!promptAcaoPendente) return;
    const tipo = normalizarTipoAcaoPrompt(promptAcaoPendente.tipo);
    promptAcaoPendente.tipo = tipo;
    const dados = {};

    if (tipo === 'enviar-midia') {
        const fileInput = document.getElementById('modalAcaoMidia');
        const file = fileInput && fileInput.files && fileInput.files[0];
        const dadosAtuais = (promptAcaoPendente && promptAcaoPendente.dados) || {};

        // Edição sem trocar arquivo: mantém URL atual
        if (!file && promptAcaoChipEditando && dadosAtuais.url) {
            aplicarOuInserirAcaoChip({
                tipo: tipo,
                label: 'Mídia: ' + (dadosAtuais.nome || 'arquivo'),
                dados: {
                    arquivoId: dadosAtuais.arquivoId,
                    url: dadosAtuais.url,
                    nome: dadosAtuais.nome || 'arquivo',
                    tipoArquivo: dadosAtuais.tipoArquivo || 'file'
                }
            });
            fecharModalPromptAcao(false);
            return;
        }

        if (!file) { showToast('Selecione um arquivo de mídia.', 'error'); return; }

        const btn = document.getElementById('btnConfirmarPromptAcao');
        const btnCancel = document.querySelector('#modalPromptAcao .btn-modal-cancel');
        const btnHtmlOriginal = btn ? btn.innerHTML : '';
        if (btn) {
            btn.disabled = true;
            btn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Enviando mídia...';
        }
        if (btnCancel) btnCancel.disabled = true;

        try {
            const uploaded = await uploadArquivoParaWebhookMedia(file);
            const tipoArquivo = detectarTipoArquivoInstrucoes(file);
            const fileData = {
                id: Date.now() + '_' + Math.random().toString(36).substr(2, 9),
                name: uploaded.name || file.name,
                type: tipoArquivo,
                size: file.size,
                uploadDate: new Date(),
                uploading: false,
                url: uploaded.url
            };
            instrucoesArquivosMultimidia.push(fileData);
            renderInstrucoesArquivosList();

            aplicarOuInserirAcaoChip({
                tipo: tipo,
                label: 'Mídia: ' + fileData.name,
                dados: {
                    arquivoId: fileData.id,
                    url: fileData.url,
                    nome: fileData.name,
                    tipoArquivo: fileData.type
                }
            });
            fecharModalPromptAcao(false);
        } catch (err) {
            console.error('Erro no upload da mídia da ação:', err);
            showToast(err.message || 'Erro ao enviar mídia. Tente novamente.', 'error');
        } finally {
            if (btn) {
                btn.disabled = false;
                btn.innerHTML = btnHtmlOriginal || (promptAcaoChipEditando
                    ? '<i class="fa-solid fa-check"></i> Salvar alteração'
                    : '<i class="fa-solid fa-plus"></i> Inserir no prompt');
            }
            if (btnCancel) btnCancel.disabled = false;
        }
        return;
    }

    if (tipo === 'adicionar-etiqueta' || tipo === 'remover-etiqueta') {
        const id = document.getElementById('modalAcaoEtiqueta')?.value;
        if (!id) { showToast('Selecione uma etiqueta.', 'error'); return; }
        const et = cacheEtiquetasPrompt.find(e => String(e.id) === String(id));
        dados.etiquetaId = id;
        dados.etiquetaNome = et ? et.nome : id;
    } else if (tipo === 'campo-personalizado') {
        dados.campoId = document.getElementById('modalAcaoCampo')?.value;
        dados.valor = document.getElementById('modalAcaoCampoValor')?.value || '';
        const c = cacheCamposPrompt.find(x => String(x.id) === String(dados.campoId));
        dados.campoNome = c ? c.nome : '';
    } else if (tipo === 'transferir-atendente') {
        dados.atendenteModo = document.getElementById('modalAcaoAtendenteModo')?.value || 'aleatorio';
        if (dados.atendenteModo === 'especifico') {
            dados.atendenteId = document.getElementById('modalAcaoAtendente')?.value || '';
            if (!dados.atendenteId) { showToast('Selecione um atendente.', 'error'); return; }
            const u = cacheAtendentesPrompt.find(function (x) { return String(x.id) === String(dados.atendenteId); });
            dados.atendenteNome = u ? u.nome : '';
        } else {
            dados.atendenteId = '';
            dados.atendenteNome = '';
        }
    } else if (tipo === 'notificar-humano') {
        dados.mensagem = (document.getElementById('modalAcaoNotifyMsg')?.value || '').trim();
        dados.whatsapp = (document.getElementById('modalAcaoNotifyWhatsapp')?.value || '').trim();
        dados.whatsapps = dados.whatsapp ? [dados.whatsapp] : [];
        dados.whatsappAtivo = !!dados.whatsapp;
        const emailChk = document.getElementById('modalAcaoNotifyEmailAtivo');
        dados.emailAtivo = !!(emailChk && emailChk.checked && smtpNotificacaoEstaDisponivel());
        dados.email = dados.emailAtivo ? (document.getElementById('modalAcaoNotifyEmail')?.value || '').trim() : '';
        dados.emails = dados.email ? [dados.email] : [];
        if (!dados.mensagem) {
            showToast('Informe a mensagem de notificação.', 'error');
            return;
        }
        if (!dados.whatsapp) {
            showToast('Informe o número de WhatsApp para notificação.', 'error');
            return;
        }
        if (dados.emailAtivo) {
            if (!dados.email) {
                showToast('Informe o e-mail para notificação.', 'error');
                return;
            }
            if (!isEmailValido(dados.email)) {
                showToast('Informe um e-mail válido.', 'error');
                return;
            }
        }
    } else if (tipo === 'transferir-setor') {
        dados.setorId = document.getElementById('modalAcaoSetor')?.value || '';
        if (!dados.setorId) {
            showToast('Selecione um setor.', 'error');
            return;
        }
        const s = cacheSetoresPrompt.find(function (x) { return String(x.id) === String(dados.setorId); });
        dados.setorNome = s ? s.nome : '';
        dados.setor = dados.setorNome;
        dados.atendenteModo = document.getElementById('modalAcaoSetorAtendenteModo')?.value || 'nenhum';
        if (dados.atendenteModo === 'especifico') {
            dados.atendenteId = document.getElementById('modalAcaoSetorAtendente')?.value || '';
            if (!dados.atendenteId) { showToast('Selecione um atendente do setor.', 'error'); return; }
            const selAt = document.getElementById('modalAcaoSetorAtendente');
            dados.atendenteNome = selAt?.selectedOptions?.[0]?.textContent?.trim() || '';
        } else {
            dados.atendenteId = '';
            dados.atendenteNome = '';
        }
    } else if (tipo === 'transferir-agente-ia') {
        dados.agenteId = document.getElementById('modalAcaoAgenteIA')?.value || '';
        if (!dados.agenteId) {
            showToast('Selecione um agente de IA.', 'error');
            return;
        }
        const ag = cacheAgentesPrompt.find(function (x) { return String(resolverIdAgenteLista(x)) === String(dados.agenteId); });
        dados.agenteNome = ag ? ag.nome : '';
    } else if (tipo === 'crm') {
        const dadosCrm = coletarDadosAcaoCrm();
        if (!dadosCrm) return;
        Object.assign(dados, dadosCrm);
    } else if (tipo === 'enviar-botoes') {
        const dadosBotoes = coletarDadosAcaoBotoes();
        if (!dadosBotoes) return;
        Object.assign(dados, dadosBotoes);
    } else if (tipo === 'ferramenta-http') {
        Object.assign(dados, montarDadosAcaoHttp(promptAcaoPendente.dados.httpIndex));
    }

    const label = montarLabelAcaoChip(tipo, dados);
    aplicarOuInserirAcaoChip({ tipo: tipo, label: label, dados: dados });
    fecharModalPromptAcao(false);
}

function montarLabelAcaoChip(tipo, dados) {
    tipo = normalizarTipoAcaoPrompt(tipo);
    if (tipo === 'crm' || tipo === 'crm-mover' || tipo === 'crm-preencher' || tipo === 'crm-movimentacao') {
        const d = Object.assign({}, dados || {});
        if (!d.modo) {
            if (tipo === 'crm-mover' || tipo === 'crm-movimentacao') d.modo = 'mover';
            else if (tipo === 'crm-preencher') d.modo = 'preencher';
            else d.modo = 'criar';
        }
        return montarLabelAcaoCrm(d);
    }
    const base = PROMPT_ACAO_LABELS[tipo] || tipo;
    if (tipo === 'enviar-botoes') {
        const estilo = (String((dados && dados.estilo) || 'botoes').toLowerCase() === 'lista') ? 'lista' : 'botoes';
        const opcoes = parseOpcoesAcaoBotoes(dados && dados.opcoes);
        const qtd = opcoes.length;
        return base + ': ' + (estilo === 'lista' ? 'lista' : 'botões') + (qtd ? ' · ' + qtd + ' opc.' : '');
    }
    if (tipo === 'transferir-setor') {
        const setor = dados.setorNome || dados.setor || '';
        const modo = dados.atendenteModo || 'nenhum';
        const sufixos = { nenhum: 'sem atendente', aleatorio: 'aleatório', especifico: dados.atendenteNome || 'específico' };
        const sufixo = sufixos[modo] || modo;
        return setor ? base + ': ' + setor + ' · ' + sufixo : base;
    }
    if (tipo === 'transferir-atendente') {
        const modo = dados.atendenteModo || (dados.atendenteId ? 'especifico' : 'aleatorio');
        if (modo === 'especifico' && (dados.atendenteNome || dados.atendenteId)) {
            return base + ': ' + (dados.atendenteNome || 'específico');
        }
        return base + ': aleatório';
    }
    if (tipo === 'transferir-agente-ia') {
        return dados.agenteNome ? base + ': ' + dados.agenteNome : base;
    }
    if (tipo === 'notificar-humano') {
        const partes = [];
        if (dados.whatsapp) partes.push(dados.whatsapp);
        if (dados.emailAtivo && dados.email) partes.push(dados.email);
        return partes.length ? base + ': ' + partes.join(' · ') : (dados.mensagem ? base + ': ' + truncarLabelExibicao(dados.mensagem, 24) : base);
    }
    if (tipo === 'ferramenta-http') {
        const idx = dados.httpIndex != null ? parseInt(dados.httpIndex, 10) : NaN;
        if (!isNaN(idx)) {
            const method = (document.getElementById('select-http-method-' + idx)?.value || dados.method || 'GET').trim();
            const url = (document.getElementById('input-http-url-' + idx)?.value || dados.url || '').trim();
            if (url) return method + ' - ' + url;
            if (dados.method) return dados.method + ' - (sem URL)';
        }
        if (dados.method && dados.url) return dados.method + ' - ' + dados.url;
        return obterResumoHttpRequisicao(idx);
    }
    if (dados.etiquetaNome) return base + ': ' + dados.etiquetaNome;
    if (dados.campoNome) return base + ': ' + dados.campoNome;
    if (dados.atendenteNome) return base + ': ' + dados.atendenteNome;
    if (dados.setorNome) return base + ': ' + dados.setorNome;
    if (dados.setor) return base + ': ' + dados.setor;
    if (dados.nome) return base + ': ' + dados.nome;
    return base;
}

function syncPromptPlaceholder() {
    const editor = document.getElementById('instrucoesAgenteInput');
    const ph = document.getElementById('abPromptPlaceholder');
    if (!editor || !ph) return;
    const hasContent = obterTextoInstrucoesEditor(editor).trim().length > 0 || !!editor.querySelector('.prompt-acao-chip');
    ph.classList.toggle('hidden', hasContent);
}

function inserirAcaoChipNoEditor(config) {
    const editor = document.getElementById('instrucoesAgenteInput');
    if (!editor) return;
    const tipoNorm = normalizarTipoAcaoPrompt(config.tipo);
    const payload = JSON.stringify({ tipo: tipoNorm, dados: config.dados });
    const chipClass = tipoNorm === 'ferramenta-http' ? 'prompt-acao-chip prompt-acao-chip--http' : 'prompt-acao-chip';
    const labelCompleto = config.label || '';
    const labelVisivel = tipoNorm === 'ferramenta-http' ? truncarLabelExibicao(labelCompleto) : labelCompleto;
    const titleHttp = tipoNorm === 'ferramenta-http' && labelCompleto ? ' title="' + escapeAttrValor(labelCompleto) + '"' : '';
    const html = '<span class="' + chipClass + '" contenteditable="false"' + titleHttp + ' data-acao="' + escapeAttrValor(payload) + '">' +
        escapeHtml(labelVisivel) +
        '<button type="button" class="prompt-acao-chip-remove" onclick="removerAcaoChip(this)">&times;</button></span>&nbsp;';
    inserirHtmlNoCursorContenteditable(editor, html);
    promptAcaoDropRange = null;
    syncPromptPlaceholder();
}

function removerAcaoChip(btn) {
    const chip = btn && btn.closest('.prompt-acao-chip');
    if (chip) chip.remove();
    syncPromptPlaceholder();
}

function syncHttpTagsToPalette() {
    const wrap = document.getElementById('promptAcoesHttpPalette');
    if (!wrap) return;
    wrap.innerHTML = '';
    document.querySelectorAll('#requisicao-http-itens-list .http-item').forEach(function (item, idx) {
        const resumo = obterResumoHttpRequisicao(idx);
        const tag = document.createElement('span');
        tag.className = 'prompt-acao-tag prompt-acao-tag--crm prompt-acao-tag--http';
        tag.draggable = true;
        tag.dataset.acaoTipo = 'ferramenta-http';
        tag.dataset.httpIndex = String(idx);
        tag.innerHTML = '<i class="fa-solid fa-plug"></i> ' + escapeHtml(truncarLabelExibicao(resumo));
        tag.title = resumo;
        tag.addEventListener('dblclick', function () {
            abrirModalPromptAcao('ferramenta-http', montarDadosAcaoHttp(idx));
        });
        wrap.appendChild(tag);
    });
    initPromptAcoes();
}

// ===== PRODUTOS =====
let produtoMidiasTemp = [];
let produtoEditandoId = null;

function normalizarMidiasProduto(produto) {
    const lista = Array.isArray(produto && produto.midias) ? produto.midias : [];
    const normalizadas = lista.map(function (midia, indice) {
        const url = typeof midia === 'string' ? midia : (midia && (midia.url || midia.src));
        if (!url) return null;
        const mime = typeof midia === 'object' && (midia.mime || midia.mimeType) ? (midia.mime || midia.mimeType) : '';
        const tipoInformado = typeof midia === 'object' && midia.tipo ? midia.tipo : '';
        const tipo = tipoInformado === 'video' || String(mime).startsWith('video/') ? 'video' : 'imagem';
        return {
            id: (typeof midia === 'object' && midia.id) || ('midia_' + Date.now() + '_' + indice),
            tipo: tipo,
            mime: mime,
            nome: (typeof midia === 'object' && midia.nome) || '',
            descricao: (typeof midia === 'object' && midia.descricao) || '',
            tamanho: (typeof midia === 'object' && midia.tamanho) || null,
            ordem: (typeof midia === 'object' && midia.ordem) || (indice + 1),
            url: url
        };
    }).filter(Boolean);
    if (!normalizadas.length && produto && produto.foto) {
        normalizadas.push({
            id: 'midia_legada_' + Date.now(),
            tipo: 'imagem',
            mime: '',
            nome: '',
            descricao: '',
            tamanho: null,
            ordem: 1,
            url: produto.foto
        });
    }
    return normalizadas;
}

function renderProdutoMidiasPreview() {
    const prev = document.getElementById('produtoMidiasPreview');
    if (!prev) return;
    if (!produtoMidiasTemp.length) {
        prev.innerHTML = '<div class="wz-produto-midias-empty"><i class="fa-solid fa-photo-film"></i><br>Nenhuma mídia adicionada</div>';
        return;
    }
    prev.innerHTML = produtoMidiasTemp.map(function (midia) {
        const src = escapeHtml(midia.url || midia.previewUrl || '');
        const conteudo = midia.tipo === 'video'
            ? '<video src="' + src + '" controls preload="metadata"></video>'
            : '<img src="' + src + '" alt="">';
        let status = '';
        if (midia._uploading) status = '<span class="wz-produto-midia-status">Enviando…</span>';
        if (midia.uploadError) status = '<span class="wz-produto-midia-status wz-produto-midia-status--erro">Falha no envio</span>';
        return '<div class="wz-produto-midia-item">' + conteudo + status +
            '<button type="button" class="wz-produto-midia-remove" onclick="removerMidiaProduto(\'' + midia.id + '\')" aria-label="Remover mídia">' +
            '<i class="fa-solid fa-xmark"></i></button></div>';
    }).join('');
}

function limparFormProduto() {
    produtoMidiasTemp.forEach(function (midia) {
        if (midia.previewUrl && String(midia.previewUrl).startsWith('blob:')) URL.revokeObjectURL(midia.previewUrl);
    });
    produtoMidiasTemp = [];
    produtoEditandoId = null;
    const nome = document.getElementById('produtoNomeInput');
    const valor = document.getElementById('produtoValorInput');
    const descricao = document.getElementById('produtoDescricaoInput');
    const file = document.getElementById('produtoFotoInput');
    if (nome) nome.value = '';
    if (valor) valor.value = '';
    if (descricao) descricao.value = '';
    if (file) file.value = '';
    renderProdutoMidiasPreview();
}

function abrirModalProdutoAgente(id) {
    const modal = document.getElementById('modalProdutoAgente');
    if (modal && modal.parentElement !== document.body) {
        document.body.appendChild(modal);
    }
    limparFormProduto();
    const titulo = document.getElementById('modalProdutoAgenteTitulo');
    if (id) {
        const produto = agenteProdutos.find(function (p) { return p.id === id; });
        if (!produto) return;
        produtoEditandoId = id;
        if (titulo) titulo.textContent = 'Editar produto';
        document.getElementById('produtoNomeInput').value = produto.nome || '';
        document.getElementById('produtoValorInput').value = produto.valor || '';
        document.getElementById('produtoDescricaoInput').value = produto.descricao || '';
        produtoMidiasTemp = normalizarMidiasProduto(produto).map(function (midia) { return Object.assign({}, midia); });
        renderProdutoMidiasPreview();
    } else if (titulo) {
        titulo.textContent = 'Novo produto';
    }
    modal?.classList.add('show');
    setTimeout(function () { document.getElementById('produtoNomeInput')?.focus(); }, 100);
}

function fecharModalProdutoAgente() {
    document.getElementById('modalProdutoAgente')?.classList.remove('show');
    limparFormProduto();
}

async function previewProdutoMidias(e) {
    const arquivos = Array.from(e.target.files || []);
    e.target.value = '';
    const vagasDisponiveis = Math.max(0, 20 - produtoMidiasTemp.length);
    if (!vagasDisponiveis) {
        showToast('Cada produto pode ter no máximo 20 mídias.', 'info');
        return;
    }
    if (arquivos.length > vagasDisponiveis) {
        showToast('Foram selecionadas mais de 20 mídias. Apenas as primeiras serão adicionadas.', 'info');
    }
    const aceitos = arquivos.slice(0, vagasDisponiveis).filter(function (file) {
        const valido = file.type.startsWith('image/') || file.type.startsWith('video/');
        if (!valido) showToast(file.name + ' não é uma imagem ou vídeo válido.', 'error');
        return valido;
    });
    const entradas = aceitos.map(function (file, indice) {
        return {
            id: 'midia_' + Date.now() + '_' + indice + '_' + Math.random().toString(36).slice(2, 7),
            tipo: file.type.startsWith('video/') ? 'video' : 'imagem',
            mime: file.type,
            nome: file.name,
            descricao: '',
            tamanho: file.size,
            ordem: produtoMidiasTemp.length + indice + 1,
            url: null,
            previewUrl: URL.createObjectURL(file),
            _uploading: true,
            uploadError: null,
            _arquivo: file
        };
    });
    produtoMidiasTemp = produtoMidiasTemp.concat(entradas);
    renderProdutoMidiasPreview();

    await Promise.allSettled(entradas.map(async function (midia) {
        try {
            const uploaded = await uploadArquivoParaWebhookMedia(midia._arquivo);
            if (produtoMidiasTemp.indexOf(midia) === -1) return;
            midia.url = uploaded.url;
            midia.nome = uploaded.name || midia.nome;
            midia.mime = uploaded.type || midia.mime;
            midia._uploading = false;
            midia.uploadError = null;
            delete midia._arquivo;
        } catch (error) {
            console.error('Produto: falha no upload da mídia', error);
            if (produtoMidiasTemp.indexOf(midia) === -1) return;
            midia._uploading = false;
            midia.uploadError = error.message || 'Falha no upload';
            showToast('Erro ao enviar ' + midia.nome + ': ' + midia.uploadError, 'error');
        } finally {
            renderProdutoMidiasPreview();
        }
    }));
}

function removerMidiaProduto(id) {
    const midia = produtoMidiasTemp.find(function (item) { return item.id === id; });
    if (midia && midia.previewUrl && String(midia.previewUrl).startsWith('blob:')) URL.revokeObjectURL(midia.previewUrl);
    produtoMidiasTemp = produtoMidiasTemp.filter(function (item) { return item.id !== id; });
    produtoMidiasTemp.forEach(function (item, indice) { item.ordem = indice + 1; });
    renderProdutoMidiasPreview();
}

async function garantirLinksEmMidiasProduto(midias) {
    for (let i = 0; i < midias.length; i++) {
        const midia = midias[i];
        const urlAtual = String(midia.url || '').trim();
        if (urlAtual.startsWith('data:')) {
            const resposta = await fetch(urlAtual);
            const blob = await resposta.blob();
            const extensao = (blob.type.split('/')[1] || (midia.tipo === 'video' ? 'mp4' : 'jpg')).split('+')[0];
            const nome = midia.nome || ('produto-midia-' + (i + 1) + '.' + extensao);
            const arquivo = new File([blob], nome, { type: blob.type || midia.mime || 'application/octet-stream' });
            const uploaded = await uploadArquivoParaWebhookMedia(arquivo);
            midia.url = uploaded.url;
            midia.nome = uploaded.name || nome;
            midia.mime = uploaded.type || blob.type || midia.mime || '';
        }
        if (!String(midia.url || '').startsWith('https://')) {
            throw new Error('A mídia ' + (i + 1) + ' precisa ter um link HTTPS final antes de salvar o produto.');
        }
    }
    return midias;
}

async function garantirLinksProdutosAntesDeSalvar() {
    for (let i = 0; i < agenteProdutos.length; i++) {
        const produto = agenteProdutos[i];
        const midias = normalizarMidiasProduto(produto);
        if (midias.length > 20) throw new Error('O produto "' + produto.nome + '" possui mais de 20 mídias.');
        await garantirLinksEmMidiasProduto(midias);
        produto.midias = midias;
        const primeiraImagem = midias.find(function (midia) { return midia.tipo === 'imagem'; });
        produto.foto = primeiraImagem ? primeiraImagem.url : null;
    }
}

function salvarProdutoAgente() {
    void salvarProdutoAgenteAsync();
}

async function salvarProdutoAgenteAsync() {
    if (salvandoProdutoAgente) return;
    salvandoProdutoAgente = true;

    const nome = document.getElementById('produtoNomeInput')?.value?.trim();
    const valor = document.getElementById('produtoValorInput')?.value?.trim();
    const descricao = document.getElementById('produtoDescricaoInput')?.value?.trim();
    if (!nome) {
        salvandoProdutoAgente = false;
        showToast('Informe o nome do produto.', 'error');
        return;
    }
    if (produtoMidiasTemp.some(function (midia) { return midia._uploading; })) {
        salvandoProdutoAgente = false;
        showToast('Aguarde o envio das mídias terminar.', 'info');
        return;
    }
    if (produtoMidiasTemp.some(function (midia) { return midia.uploadError || !midia.url; })) {
        salvandoProdutoAgente = false;
        showToast('Remova as mídias com falha antes de salvar o produto.', 'error');
        return;
    }
    const isEdit = !!produtoEditandoId;
    const midias = produtoMidiasTemp.map(function (midia) {
        return {
            id: midia.id,
            tipo: midia.tipo,
            mime: midia.mime || '',
            nome: midia.nome || '',
            descricao: midia.descricao || '',
            tamanho: midia.tamanho || null,
            ordem: midia.ordem || null,
            url: midia.url
        };
    });
    try {
        await garantirLinksEmMidiasProduto(midias);
    } catch (error) {
        salvandoProdutoAgente = false;
        console.error('Erro ao converter mídia antiga do produto em link:', error);
        showToast('Não foi possível enviar uma das mídias do produto.', 'error');
        return;
    }
    const primeiraImagem = midias.find(function (midia) { return midia.tipo === 'imagem'; });
    const dados = {
        nome: nome,
        valor: valor || '',
        descricao: descricao || '',
        midias: midias,
        foto: primeiraImagem ? primeiraImagem.url : null
    };
    let produtoSalvo;
    if (produtoEditandoId) {
        const idx = agenteProdutos.findIndex(p => p.id === produtoEditandoId);
        if (idx >= 0) {
            agenteProdutos[idx] = Object.assign({}, agenteProdutos[idx], dados, { ragSincronizado: false });
            produtoSalvo = agenteProdutos[idx];
        }
    } else {
        produtoSalvo = Object.assign({
            id: 'p_' + Date.now(),
            idUnico: gerarIdUnicoProduto(),
            ragSincronizado: false
        }, dados);
        agenteProdutos.push(produtoSalvo);
    }
    if (!produtoSalvo) {
        salvandoProdutoAgente = false;
        return;
    }
    if (!produtoSalvo.idUnico) produtoSalvo.idUnico = gerarIdUnicoProduto();

    fecharModalProdutoAgente();
    renderAgenteProdutosList();

    if (agenteEditandoId) {
        try {
            const contaId = await obterUserIdComStatus();
            await persistirProdutosNoAgente(contaId);
            await enviarProdutosConhecimento([produtoSalvo], agenteEditandoId, contaId, { forcar: true });
            showToast(isEdit ? 'Produto atualizado.' : 'Produto adicionado.', 'success');
        } catch (err) {
            console.error('Erro ao salvar produto no RAG:', err);
            showToast(isEdit ? 'Produto salvo, mas houve erro ao sincronizar.' : 'Produto adicionado, mas houve erro ao sincronizar.', 'error');
        } finally {
            salvandoProdutoAgente = false;
        }
        return;
    }

    salvandoProdutoAgente = false;
    showToast(isEdit ? 'Produto atualizado.' : 'Produto adicionado.', 'success');
}

function adicionarProdutoAgente() {
    abrirModalProdutoAgente();
}

function removerProdutoAgente(id) {
    void removerProdutoAgenteAsync(id);
}

async function removerProdutoAgenteAsync(id) {
    const produto = agenteProdutos.find(function (p) { return p.id === id; });
    agenteProdutos = agenteProdutos.filter(p => p.id !== id);
    renderAgenteProdutosList();

    if (!agenteEditandoId) return;

    try {
        const contaId = await obterUserIdComStatus();
        if (produto && produto.idUnico) {
            await excluirProdutosConhecimento([produto.idUnico], agenteEditandoId, contaId);
        }
        await persistirProdutosNoAgente(contaId);
        showToast('Produto removido.', 'success');
    } catch (err) {
        console.error('Erro ao remover produto do RAG:', err);
        showToast('Produto removido da lista, mas houve erro ao excluir.', 'warning');
    }
}

function renderAgenteProdutosList() {
    const list = document.getElementById('agenteProdutosList');
    if (!list) return;
    if (!agenteProdutos.length) {
        list.innerHTML = '<div class="wz-produto-empty">' +
            '<i class="fa-solid fa-box-open"></i>' +
            '<p>Nenhum produto cadastrado ainda</p>' +
            '<button type="button" class="wz-btn-criar-produto" onclick="abrirModalProdutoAgente()">' +
            '<i class="fa-solid fa-plus"></i> Criar primeiro produto</button></div>';
        return;
    }
    list.innerHTML = agenteProdutos.map(function (p) {
        const midias = normalizarMidiasProduto(p);
        const capa = midias[0];
        const img = capa
            ? (capa.tipo === 'video'
                ? '<video src="' + escapeHtml(capa.url) + '" muted preload="metadata"></video>'
                : '<img src="' + escapeHtml(capa.url) + '" alt="">')
            : '<i class="fa-solid fa-image wz-produto-tile-img-placeholder"></i>';
        const contadorMidias = midias.length > 1 ? '<span class="wz-produto-midia-count">' + midias.length + ' mídias</span>' : '';
        const valor = p.valor ? 'R$ ' + escapeHtml(p.valor) : 'Sem preço';
        const desc = p.descricao ? '<div class="wz-produto-tile-desc">' + escapeHtml(p.descricao) + '</div>' : '';
        return '<article class="wz-produto-tile">' +
            '<div class="wz-produto-tile-img">' + img + contadorMidias + '</div>' +
            '<div class="wz-produto-tile-body">' +
            '<div class="wz-produto-tile-nome">' + escapeHtml(p.nome) + '</div>' +
            '<div class="wz-produto-tile-valor">' + valor + '</div>' + desc +
            '</div>' +
            '<div class="wz-produto-tile-actions">' +
            '<button type="button" class="wz-produto-tile-btn" onclick="abrirModalProdutoAgente(\'' + p.id + '\')"><i class="fa-solid fa-pen"></i> Editar</button>' +
            '<button type="button" class="wz-produto-tile-btn wz-produto-tile-btn--danger" onclick="removerProdutoAgente(\'' + p.id + '\')"><i class="fa-solid fa-trash"></i></button>' +
            '</div></article>';
    }).join('');
}

window.abrirModalProdutoAgente = abrirModalProdutoAgente;
window.fecharModalProdutoAgente = fecharModalProdutoAgente;
window.salvarProdutoAgente = salvarProdutoAgente;
window.previewProdutoMidias = previewProdutoMidias;
window.removerMidiaProduto = removerMidiaProduto;
window.removerProdutoAgente = removerProdutoAgente;

// ===== ATIVAÇÃO / ROTEAMENTO =====
const ATIVACAO_TIPO_LABELS = {
    palavra_chave: 'Palavra-chave',
    etiqueta: 'Etiqueta',
    crm: 'CRM',
    setor: 'Setor',
    horario: 'Horário'
};
const ATIVACAO_TIPO_ICON = {
    palavra_chave: 'fa-key', etiqueta: 'fa-tag', crm: 'fa-columns',
    setor: 'fa-sitemap', horario: 'fa-clock'
};
const ATIVACAO_TIPO_HINTS = {
    palavra_chave: 'Ativa quando a mensagem contiver os termos definidos.',
    etiqueta: 'Ativa para contatos que têm ou não têm a etiqueta selecionada.',
    crm: 'Ativa se o contato está ou não está no quadro/etapa escolhidos.',
    setor: 'Ativa quando a conversa estiver no setor escolhido.',
    horario: 'Ativa apenas nos dias e horários configurados.'
};
const DIAS_SEMANA_OPTS = [
    { v: 1, l: 'Seg' }, { v: 2, l: 'Ter' }, { v: 3, l: 'Qua' }, { v: 4, l: 'Qui' },
    { v: 5, l: 'Sex' }, { v: 6, l: 'Sáb' }, { v: 7, l: 'Dom' }
];

function normalizarTipoAtivacao(tipo) {
    if (tipo === 'horario_comercial' || tipo === 'horario_intervalo') return 'horario';
    return tipo;
}

function resetAgenteAtivacaoRegras() {
    agenteAtivacaoRegras = [];
    ativacaoRegraEditIndex = null;
    renderAgenteAtivacaoRegrasList();
}

async function carregarRegrasAtivacaoAgente(idAgente) {
    resetAgenteAtivacaoRegras();
    if (!idAgente || !window.supabase) return;
    try {
        const { data, error } = await window.supabase
            .from('SAAS_AgentesIA_Ativacao')
            .select('*')
            .eq('idAgente', idAgente)
            .order('prioridade', { ascending: false });
        if (error) throw error;
        agenteAtivacaoRegras = (data || []).map(normalizarRegraAtivacaoFromDb);
        renderAgenteAtivacaoRegrasList();
    } catch (e) {
        console.warn('Regras de ativação:', e);
    }
}

function normalizarRegraAtivacaoFromDb(r) {
    return {
        id: r.id,
        tipo: normalizarTipoAtivacao(r.tipo),
        prioridade: r.prioridade != null ? r.prioridade : 0,
        conexoesModo: r.conexoesModo || 'todas',
        conexoesIds: Array.isArray(r.conexoesIds) ? r.conexoesIds : [],
        condicao: r.condicao && typeof r.condicao === 'object' ? r.condicao : {},
        apenasPrimeiraMensagem: false,
        exclusivo: !!r.exclusivo,
        ativo: r.ativo !== false
    };
}

function resumoConexoesAtivacao(regra) {
    const n = (regra.conexoesIds || []).length;
    if (regra.conexoesModo === 'incluir') {
        return n === 1 ? 'Conexão específica (1)' : 'Conexões específicas (' + n + ')';
    }
    if (regra.conexoesModo === 'excluir') {
        return n === 1 ? 'Exceto 1 conexão' : 'Exceto ' + n + ' conexões';
    }
    return 'Todas as conexões';
}

function resumoRegraAtivacao(regra) {
    const c = regra.condicao || {};
    const partes = [];
    if (regra.tipo === 'palavra_chave') {
        partes.push((c.palavras || []).join(', ') || '—');
    } else if (regra.tipo === 'etiqueta') {
        const prefixoEtq = (c.modo === 'nao_tem' || c.modo === 'sem_etiqueta') ? 'Não tem etiqueta: ' : 'Etiqueta: ';
        partes.push(prefixoEtq + (c.etiquetaNome || c.etiquetaId || '—'));
    } else if (regra.tipo === 'crm') {
        const quadroDet = c.quadroId
            ? (c.quadroNome || ('Quadro ' + c.quadroId))
            : (c.quadroNome || 'Qualquer quadro');
        if (c.modo === 'sem_card') {
            partes.push('Não está no CRM: ' + quadroDet);
        } else {
            const etapaDet = (c.etapaId && c.etapaId !== 'todas' && c.etapaId !== 'qualquer')
                ? (c.etapaNome || ('Etapa ' + c.etapaId))
                : (c.etapaNome || 'Qualquer etapa');
            partes.push('Quadro: ' + quadroDet);
            partes.push('Etapa: ' + etapaDet);
        }
    } else if (regra.tipo === 'setor') {
        partes.push('Setor: ' + (c.setorNome || c.setorId || '—'));
    } else if (normalizarTipoAtivacao(regra.tipo) === 'horario') {
        let horario = (c.horaInicio || '?') + ' – ' + (c.horaFim || '?');
        if (c.diasSemana && c.diasSemana.length) {
            horario += ' · dias ' + c.diasSemana.join(',');
        }
        partes.push(horario);
    } else {
        partes.push('—');
    }
    partes.push(resumoConexoesAtivacao(regra));
    const prio = regra.prioridade != null ? regra.prioridade : 0;
    partes.push('Prioridade: ' + prio);
    return partes.join(' · ');
}

function renderAgenteAtivacaoRegrasList() {
    const list = document.getElementById('agenteAtivacaoRegrasList');
    const badge = document.getElementById('ativacaoRegrasCountBadge');
    if (badge) badge.textContent = String(agenteAtivacaoRegras.length);
    if (!list) return;
    if (!agenteAtivacaoRegras.length) {
        list.innerHTML = '<div class="wz-ativacao-empty">' +
            '<i class="fa-solid fa-bolt"></i>' +
            '<p>Nenhuma regra configurada</p>' +
            '<small>Escolha um tipo acima ou defina em <strong>Agentes Padrões</strong>.</small></div>';
        return;
    }
    list.innerHTML = agenteAtivacaoRegras.map(function (regra, idx) {
        const icon = ATIVACAO_TIPO_ICON[regra.tipo] || 'fa-bolt';
        const titulo = ATIVACAO_TIPO_LABELS[regra.tipo] || regra.tipo;
        return '<div class="wz-ativacao-card">' +
            '<div class="wz-ativacao-card-icon"><i class="fa-solid ' + icon + '"></i></div>' +
            '<div class="wz-ativacao-card-body">' +
            '<div class="wz-ativacao-card-title">' + escapeHtml(titulo) + (regra.ativo === false ? ' <span style="opacity:.5">(inativa)</span>' : '') + '</div>' +
            '<div class="wz-ativacao-card-meta">' + escapeHtml(resumoRegraAtivacao(regra)) + '</div></div>' +
            '<div class="wz-ativacao-card-actions">' +
            '<button type="button" class="wz-produto-tile-btn" onclick="abrirModalRegraAtivacao(null,' + idx + ')"><i class="fa-solid fa-pen"></i></button>' +
            '<button type="button" class="wz-produto-tile-btn wz-produto-tile-btn--danger" onclick="removerRegraAtivacao(' + idx + ')"><i class="fa-solid fa-trash"></i></button>' +
            '</div></div>';
    }).join('');
}

function removerRegraAtivacao(idx) {
    agenteAtivacaoRegras.splice(idx, 1);
    renderAgenteAtivacaoRegrasList();
}

async function ensureCacheConexoesAtivacao() {
    if (cacheConexoesAtivacao.length) return cacheConexoesAtivacao;
    const contaId = await obterUserIdComStatus().catch(function () { return null; });
    if (!contaId || !window.supabase) return [];
    const { data } = await window.supabase
        .from('SAAS_Conexões')
        .select('id, NomeConexao, Telefone, idAgente')
        .eq('contaId', contaId)
        .order('NomeConexao');
    cacheConexoesAtivacao = data || [];
    return cacheConexoesAtivacao;
}

function wrapAtivacaoSecao(titulo, iconeClasse, conteudo) {
    return '<section class="ativacao-regra-section">' +
        '<div class="ativacao-regra-section-label"><i class="' + iconeClasse + '"></i> ' + escapeHtml(titulo) + '</div>' +
        '<div class="ativacao-regra-section-body">' + conteudo + '</div></section>';
}

function atualizarCabecalhoModalRegraAtivacao(tipo, isEdit) {
    const iconEl = document.getElementById('modalRegraAtivacaoIcon');
    const tituloEl = document.getElementById('modalRegraAtivacaoTitulo');
    const subEl = document.getElementById('modalRegraAtivacaoSubtitulo');
    const label = ATIVACAO_TIPO_LABELS[tipo] || tipo;
    const icon = ATIVACAO_TIPO_ICON[tipo] || 'fa-bolt';
    if (iconEl) iconEl.innerHTML = '<i class="fa-solid ' + icon + '"></i>';
    if (tituloEl) tituloEl.textContent = (isEdit ? 'Editar' : 'Nova') + ' regra · ' + label;
    if (subEl) subEl.textContent = ATIVACAO_TIPO_HINTS[tipo] || 'Configure quando este agente entra na conversa.';
}

function htmlConexoesModoRegra(regra) {
    const modo = (regra && regra.conexoesModo) || 'todas';
    return '<div class="wz-field" style="margin-bottom:0">' +
        '<label class="wz-field-label">Aplicar em</label>' +
        '<div class="wz-select-wrap"><select id="ativacaoConexoesModo" class="wz-select" onchange="toggleAtivacaoConexoesGrid()">' +
        '<option value="todas"' + (modo === 'todas' ? ' selected' : '') + '>Todas as conexões</option>' +
        '<option value="incluir"' + (modo === 'incluir' ? ' selected' : '') + '>Somente selecionadas</option>' +
        '<option value="excluir"' + (modo === 'excluir' ? ' selected' : '') + '>Todas exceto selecionadas</option>' +
        '</select><i class="fa-solid fa-chevron-down wz-field-chevron"></i></div>' +
        '<div id="ativacaoConexoesGrid" class="ativacao-regra-conexoes-grid" style="display:none;"></div></div>';
}

function htmlOpcoesRegraAtivacao(regra) {
    const pri = regra ? regra.prioridade : 0;
    return '<div class="wz-field" style="margin-bottom:0">' +
        '<label class="wz-field-label" for="ativacaoPrioridade">Prioridade</label>' +
        '<input type="number" id="ativacaoPrioridade" class="wz-input" value="' + pri + '" min="0" step="1">' +
        '<p class="ativacao-regra-prioridade-hint">Maior número = avaliada antes entre regras do mesmo tipo.</p></div>' +
        '<div class="ativacao-regra-opcoes-grid">' +
        '<label class="ativacao-regra-toggle-row">' +
        '<input type="checkbox" id="ativacaoAtivo"' + ((!regra || regra.ativo !== false) ? ' checked' : '') + '>' +
        '<span><strong>Regra ativa</strong><small>Desmarque para pausar sem excluir</small></span></label></div>';
}

function toggleAtivacaoConexoesGrid() {
    const modo = document.getElementById('ativacaoConexoesModo')?.value;
    const grid = document.getElementById('ativacaoConexoesGrid');
    if (!grid) return;
    grid.style.display = (modo === 'incluir' || modo === 'excluir') ? '' : 'none';
}

async function preencherGridConexoesAtivacao(idsSelecionados) {
    const grid = document.getElementById('ativacaoConexoesGrid');
    if (!grid) return;
    const conexoes = await ensureCacheConexoesAtivacao();
    const ids = idsSelecionados || [];
    grid.innerHTML = conexoes.map(function (cx) {
        const nome = cx.NomeConexao || cx.nomeConexao || 'WhatsApp';
        const tel = cx.Telefone || cx.telefone || '';
        const chk = ids.indexOf(cx.id) >= 0 || ids.indexOf(String(cx.id)) >= 0 ? ' checked' : '';
        const sub = tel ? '<small style="display:block;font-size:0.6875rem;opacity:0.55;margin-top:1px">' + escapeHtml(tel) + '</small>' : '';
        return '<label class="ativacao-conexao-item">' +
            '<input type="checkbox" class="ativacao-conexao-cb" value="' + cx.id + '"' + chk + '>' +
            '<span class="ativacao-conexao-item-icon"><i class="fa-brands fa-whatsapp"></i></span>' +
            '<span class="ativacao-conexao-item-text">' + escapeHtml(nome) + sub + '</span></label>';
    }).join('') || '<span class="wz-field-hint">Nenhuma conexão cadastrada</span>';
    toggleAtivacaoConexoesGrid();
}

function htmlDiasSemana(checked) {
    const sel = checked || [1, 2, 3, 4, 5];
    return '<div class="ativacao-regra-dias-row">' + DIAS_SEMANA_OPTS.map(function (d) {
        return '<label class="ativacao-dia-pill">' +
            '<input type="checkbox" class="ativacao-dia-cb" value="' + d.v + '"' +
            (sel.indexOf(d.v) >= 0 ? ' checked' : '') + '>' +
            '<span>' + d.l + '</span></label>';
    }).join('') + '</div>';
}

async function abrirModalRegraAtivacao(tipoPreset, editIndex) {
    ativacaoRegraEditIndex = editIndex != null ? editIndex : null;
    const regra = ativacaoRegraEditIndex != null ? agenteAtivacaoRegras[ativacaoRegraEditIndex] : null;
    const tipo = normalizarTipoAtivacao(tipoPreset || (regra && regra.tipo) || 'palavra_chave');
    const body = document.getElementById('modalRegraAtivacaoBody');
    atualizarCabecalhoModalRegraAtivacao(tipo, ativacaoRegraEditIndex != null);
    if (!body) return;

    const contaId = await obterUserIdComStatus().catch(function () { return null; });
    const c = (regra && regra.condicao) || {};
    let condicaoHtml = '';

    if (tipo === 'palavra_chave') {
        condicaoHtml = '<div class="wz-field"><label class="wz-field-label">Palavras-chave</label>' +
            '<textarea id="ativacaoPalavras" class="notify-textarea" rows="4" placeholder="suporte&#10;orçamento&#10;preço">' +
            escapeHtml((c.palavras || []).join('\n')) + '</textarea>' +
            '<p class="wz-field-hint" style="margin-top:8px">Uma palavra por linha. Não diferencia maiúsculas/minúsculas.</p></div>' +
            '<div class="wz-field"><label class="wz-field-label">Correspondência</label><div class="wz-select-wrap">' +
            '<select id="ativacaoPalavraModo" class="wz-select">' +
            '<option value="qualquer"' + ((c.modo || 'qualquer') === 'qualquer' ? ' selected' : '') + '>Qualquer palavra da lista</option>' +
            '<option value="todas"' + (c.modo === 'todas' ? ' selected' : '') + '>Todas as palavras da lista</option>' +
            '</select><i class="fa-solid fa-chevron-down wz-field-chevron"></i></div></div>';
    } else if (tipo === 'etiqueta') {
        const { data: etq } = await window.supabase.from('SAAS_Etiquetas').select('id, nome').eq('contaId', contaId).order('nome');
        const modoEtq = (c.modo === 'nao_tem' || c.modo === 'sem_etiqueta') ? 'nao_tem' : 'tem';
        condicaoHtml = '<div class="wz-field"><label class="wz-field-label">Condição</label><div class="wz-select-wrap"><select id="ativacaoEtiquetaModo" class="wz-select">' +
            '<option value="tem"' + (modoEtq === 'tem' ? ' selected' : '') + '>Tem a etiqueta</option>' +
            '<option value="nao_tem"' + (modoEtq === 'nao_tem' ? ' selected' : '') + '>Não tem a etiqueta</option>' +
            '</select><i class="fa-solid fa-chevron-down wz-field-chevron"></i></div></div>' +
            '<div class="wz-field"><label class="wz-field-label">Etiqueta do contato</label><div class="wz-select-wrap"><select id="ativacaoEtiqueta" class="wz-select">' +
            '<option value="">Selecione uma etiqueta...</option>' + (etq || []).map(function (e) {
                return '<option value="' + e.id + '"' + (String(c.etiquetaId) === String(e.id) ? ' selected' : '') + '>' + escapeHtml(e.nome) + '</option>';
            }).join('') + '</select><i class="fa-solid fa-chevron-down wz-field-chevron"></i></div></div>';
    } else if (tipo === 'setor') {
        const { data: setores } = await window.supabase.from('SAAS_Setores').select('id, nome').eq('contaId', contaId).order('nome');
        condicaoHtml = '<div class="wz-field"><label class="wz-field-label">Setor da conversa</label><div class="wz-select-wrap"><select id="ativacaoSetor" class="wz-select">' +
            '<option value="">Selecione um setor...</option>' + (setores || []).map(function (s) {
                return '<option value="' + s.id + '"' + (String(c.setorId) === String(s.id) ? ' selected' : '') + '>' + escapeHtml(s.nome) + '</option>';
            }).join('') + '</select><i class="fa-solid fa-chevron-down wz-field-chevron"></i></div></div>';
    } else if (tipo === 'crm') {
        await carregarQuadrosCRM();
        const quadros = window.quadrosCRMCache || [];
        const quadroVal = c.quadroId != null && c.quadroId !== '' ? String(c.quadroId) : 'qualquer';
        const presencaCrm = c.modo === 'sem_card' ? 'nao_tem' : 'tem';
        condicaoHtml =
            '<div class="wz-field"><label class="wz-field-label">Condição</label><div class="wz-select-wrap"><select id="ativacaoCrmPresenca" class="wz-select" onchange="toggleAtivacaoCrmPresenca()">' +
            '<option value="tem"' + (presencaCrm === 'tem' ? ' selected' : '') + '>Está no CRM</option>' +
            '<option value="nao_tem"' + (presencaCrm === 'nao_tem' ? ' selected' : '') + '>Não está no CRM</option>' +
            '</select><i class="fa-solid fa-chevron-down wz-field-chevron"></i></div></div>' +
            '<div class="wz-field"><label class="wz-field-label">Quadro</label><div class="wz-select-wrap"><select id="ativacaoCrmQuadro" class="wz-select" onchange="atualizarAtivacaoCrmEtapas()">' +
            '<option value="qualquer"' + (quadroVal === 'qualquer' ? ' selected' : '') + '>Qualquer quadro</option>' +
            quadros.map(function (q) {
                return '<option value="' + q.id + '"' + (quadroVal === String(q.id) ? ' selected' : '') + '>' + escapeHtml(q.nome || q.Nome) + '</option>';
            }).join('') + '</select><i class="fa-solid fa-chevron-down wz-field-chevron"></i></div>' +
            '<p class="wz-field-hint" id="ativacaoCrmQuadroHint" style="margin-top:8px">O agente ativa se o contato tiver card no quadro escolhido.</p></div>' +
            '<div class="wz-field" id="ativacaoCrmEtapaWrap"><label class="wz-field-label">Etapa</label><div class="wz-select-wrap"><select id="ativacaoCrmEtapa" class="wz-select"><option value="qualquer">Qualquer etapa</option></select><i class="fa-solid fa-chevron-down wz-field-chevron"></i></div>' +
            '<p class="wz-field-hint" style="margin-top:8px">Com quadro específico, pode filtrar uma etapa do funil.</p></div>';
    } else if (tipo === 'horario') {
        condicaoHtml = '<div class="ativacao-regra-horario-grid">' +
            '<div class="wz-field"><label class="wz-field-label">Início</label><input type="time" id="ativacaoHoraInicio" class="wz-input" value="' + escapeHtml(c.horaInicio || '08:00') + '"></div>' +
            '<div class="wz-field"><label class="wz-field-label">Fim</label><input type="time" id="ativacaoHoraFim" class="wz-input" value="' + escapeHtml(c.horaFim || '18:00') + '"></div></div>' +
            '<div class="wz-field"><label class="wz-field-label">Dias da semana</label>' + htmlDiasSemana(c.diasSemana || [1, 2, 3, 4, 5]) + '</div>' +
            '<div class="wz-field"><label class="wz-field-label">Fuso horário</label><input type="text" id="ativacaoFuso" class="wz-input" value="' + escapeHtml(c.fuso || 'America/Sao_Paulo') + '" placeholder="America/Sao_Paulo"></div>' +
            '<p class="wz-field-hint">Faixas que cruzam a meia-noite funcionam (ex.: 22:00 → 06:00).</p>';
    }

    body.innerHTML =
        wrapAtivacaoSecao('Condição', 'fa-solid ' + (ATIVACAO_TIPO_ICON[tipo] || 'fa-bolt'), condicaoHtml) +
        wrapAtivacaoSecao('Conexões', 'fa-brands fa-whatsapp', htmlConexoesModoRegra(regra)) +
        wrapAtivacaoSecao('Comportamento', 'fa-solid fa-sliders', htmlOpcoesRegraAtivacao(regra));

    body.dataset.ativacaoTipo = tipo;
    await preencherGridConexoesAtivacao(regra ? regra.conexoesIds : []);
    if (tipo === 'crm') {
        let etapaPre = 'qualquer';
        if (c.modo === 'na_etapa' && c.etapaId && c.etapaId !== 'todas') etapaPre = String(c.etapaId);
        else if (c.modo === 'tem_card' || c.modo === 'sem_card' || !c.etapaId || c.etapaId === 'todas') etapaPre = 'qualquer';
        setTimeout(function () { atualizarAtivacaoCrmEtapas(etapaPre); toggleAtivacaoCrmPresenca(); }, 50);
    }
    document.getElementById('modalRegraAtivacao')?.classList.add('show');
}

async function atualizarAtivacaoCrmEtapas(etapaPre) {
    const quadroId = document.getElementById('ativacaoCrmQuadro')?.value;
    const etapaSel = document.getElementById('ativacaoCrmEtapa');
    if (!etapaSel) return;

    const etapaValPrev = etapaPre != null ? String(etapaPre) : (etapaSel.value || 'qualquer');
    if (!quadroId || quadroId === 'qualquer') {
        etapaSel.disabled = true;
        etapaSel.innerHTML = '<option value="qualquer" selected>Qualquer etapa</option>';
        return;
    }

    etapaSel.disabled = false;
    etapaSel.innerHTML = '<option value="qualquer">Carregando...</option>';
    if (!window.supabase) {
        etapaSel.innerHTML = '<option value="qualquer" selected>Qualquer etapa</option>';
        return;
    }
    const { data } = await window.supabase.from('VW_SAAS_Etapas_Quadros').select('"etapaId", "nomeEtapa"').eq('quadroId', quadroId).order('ordemEtapa');
    const etapaVal = etapaValPrev === 'todas' ? 'qualquer' : etapaValPrev;
    etapaSel.innerHTML =
        '<option value="qualquer"' + (etapaVal === 'qualquer' || !etapaVal ? ' selected' : '') + '>Qualquer etapa</option>' +
        (data || []).map(function (et) {
            const id = String(et.etapaId || et.id);
            return '<option value="' + id + '"' + (etapaVal === id ? ' selected' : '') + '>' + escapeHtml(et.nomeEtapa || 'Etapa') + '</option>';
        }).join('');
}
function toggleAtivacaoCrmPresenca() {
    const presenca = document.getElementById('ativacaoCrmPresenca')?.value || 'tem';
    const etapaWrap = document.getElementById('ativacaoCrmEtapaWrap');
    const quadroHint = document.getElementById('ativacaoCrmQuadroHint');
    if (etapaWrap) etapaWrap.style.display = presenca === 'nao_tem' ? 'none' : '';
    if (quadroHint) {
        quadroHint.textContent = presenca === 'nao_tem'
            ? 'O agente ativa se o contato NÃO tiver card no quadro escolhido.'
            : 'O agente ativa se o contato tiver card no quadro escolhido.';
    }
}
window.toggleAtivacaoCrmPresenca = toggleAtivacaoCrmPresenca;
window.atualizarAtivacaoCrmEtapas = atualizarAtivacaoCrmEtapas;
window.toggleAtivacaoConexoesGrid = toggleAtivacaoConexoesGrid;

function coletarConexoesIdsModal() {
    return Array.from(document.querySelectorAll('.ativacao-conexao-cb:checked')).map(function (cb) { return parseInt(cb.value, 10); }).filter(Boolean);
}

function coletarDiasSemanaModal() {
    return Array.from(document.querySelectorAll('.ativacao-dia-cb:checked')).map(function (cb) { return parseInt(cb.value, 10); }).filter(Boolean);
}

function salvarModalRegraAtivacao() {
    const body = document.getElementById('modalRegraAtivacaoBody');
    const tipo = body?.dataset.ativacaoTipo;
    if (!tipo) return;
    const conexoesModo = document.getElementById('ativacaoConexoesModo')?.value || 'todas';
    const conexoesIds = coletarConexoesIdsModal();
    if ((conexoesModo === 'incluir' || conexoesModo === 'excluir') && !conexoesIds.length) {
        showToast('Selecione ao menos uma conexão.', 'error'); return;
    }
    const condicao = {};
    if (tipo === 'palavra_chave') {
        const raw = document.getElementById('ativacaoPalavras')?.value || '';
        condicao.palavras = raw.split(/[\n,]+/).map(function (s) { return s.trim(); }).filter(Boolean);
        if (!condicao.palavras.length) { showToast('Informe ao menos uma palavra.', 'error'); return; }
        condicao.modo = document.getElementById('ativacaoPalavraModo')?.value || 'qualquer';
    } else if (tipo === 'etiqueta') {
        const sel = document.getElementById('ativacaoEtiqueta');
        condicao.etiquetaId = sel?.value;
        condicao.etiquetaNome = sel?.selectedOptions?.[0]?.textContent?.trim() || '';
        condicao.modo = document.getElementById('ativacaoEtiquetaModo')?.value || 'tem';
        if (!condicao.etiquetaId) { showToast('Selecione uma etiqueta.', 'error'); return; }
    } else if (tipo === 'setor') {
        const sel = document.getElementById('ativacaoSetor');
        condicao.setorId = sel?.value;
        condicao.setorNome = sel?.selectedOptions?.[0]?.textContent?.trim() || '';
        if (!condicao.setorId) { showToast('Selecione um setor.', 'error'); return; }
    } else if (tipo === 'crm') {
        const qSel = document.getElementById('ativacaoCrmQuadro');
        const quadroVal = qSel?.value || 'qualquer';
        const eSel = document.getElementById('ativacaoCrmEtapa');
        const etapaVal = eSel?.value || 'qualquer';
        const presencaCrm = document.getElementById('ativacaoCrmPresenca')?.value || 'tem';
        if (presencaCrm === 'nao_tem') {
            condicao.modo = 'sem_card';
            if (quadroVal === 'qualquer') {
                condicao.quadroId = null;
                condicao.quadroNome = 'Qualquer quadro';
            } else {
                condicao.quadroId = quadroVal;
                condicao.quadroNome = qSel?.selectedOptions?.[0]?.textContent?.trim() || '';
            }
            condicao.etapaId = null;
            condicao.etapaNome = 'Qualquer etapa';
        } else if (quadroVal === 'qualquer') {
            condicao.modo = 'tem_card';
            condicao.quadroId = null;
            condicao.quadroNome = 'Qualquer quadro';
            condicao.etapaId = null;
            condicao.etapaNome = 'Qualquer etapa';
        } else if (!etapaVal || etapaVal === 'qualquer' || etapaVal === 'todas') {
            condicao.modo = 'tem_card';
            condicao.quadroId = quadroVal;
            condicao.quadroNome = qSel?.selectedOptions?.[0]?.textContent?.trim() || '';
            condicao.etapaId = null;
            condicao.etapaNome = 'Qualquer etapa';
        } else {
            condicao.modo = 'na_etapa';
            condicao.quadroId = quadroVal;
            condicao.quadroNome = qSel?.selectedOptions?.[0]?.textContent?.trim() || '';
            condicao.etapaId = etapaVal;
            condicao.etapaNome = eSel?.selectedOptions?.[0]?.textContent?.trim() || '';
        }
    } else if (tipo === 'horario') {
        condicao.horaInicio = document.getElementById('ativacaoHoraInicio')?.value || '08:00';
        condicao.horaFim = document.getElementById('ativacaoHoraFim')?.value || '18:00';
        condicao.fuso = document.getElementById('ativacaoFuso')?.value?.trim() || 'America/Sao_Paulo';
        condicao.diasSemana = coletarDiasSemanaModal();
        if (!condicao.diasSemana.length) { showToast('Selecione ao menos um dia.', 'error'); return; }
    }
    const nova = {
        id: ativacaoRegraEditIndex != null && agenteAtivacaoRegras[ativacaoRegraEditIndex] ? agenteAtivacaoRegras[ativacaoRegraEditIndex].id : null,
        tipo: tipo,
        prioridade: parseInt(document.getElementById('ativacaoPrioridade')?.value, 10) || 0,
        conexoesModo: conexoesModo,
        conexoesIds: conexoesIds,
        condicao: condicao,
        apenasPrimeiraMensagem: false,
        exclusivo: false,
        ativo: document.getElementById('ativacaoAtivo')?.checked !== false
    };
    if (ativacaoRegraEditIndex != null) agenteAtivacaoRegras[ativacaoRegraEditIndex] = nova;
    else agenteAtivacaoRegras.push(nova);
    fecharModalRegraAtivacao();
    renderAgenteAtivacaoRegrasList();
    showToast('Regra salva. Clique em Concluído para persistir.', 'success');
}

function fecharModalRegraAtivacao() {
    document.getElementById('modalRegraAtivacao')?.classList.remove('show');
    ativacaoRegraEditIndex = null;
}

async function salvarRegrasAtivacaoAgente(idAgente, contaId) {
    if (!idAgente || !contaId || !window.supabase) return;
    await window.supabase.from('SAAS_AgentesIA_Ativacao').delete().eq('idAgente', idAgente).eq('contaId', contaId);
    if (!agenteAtivacaoRegras.length) return;
    const rows = agenteAtivacaoRegras.map(function (r) {
        return {
            contaId: contaId,
            idAgente: idAgente,
            tipo: r.tipo,
            prioridade: r.prioridade || 0,
            conexoesModo: r.conexoesModo || 'todas',
            conexoesIds: r.conexoesIds || [],
            condicao: r.condicao || {},
            apenasPrimeiraMensagem: false,
            exclusivo: !!r.exclusivo,
            ativo: r.ativo !== false
        };
    });
    const { error } = await window.supabase.from('SAAS_AgentesIA_Ativacao').insert(rows);
    if (error) throw error;
}

function resolverIdAgenteLista(a) {
    if (!a) return '';
    const id = a.id != null && a.id !== '' ? a.id : a.idAgente;
    return id != null && id !== '' ? String(id) : '';
}

function agenteEstaAtivoParaSelect(a) {
    if (!a) return false;
    if (a.ativo === false || a.ativo === 'false' || a.ativo === 0 || a.ativo === '0') return false;
    return true;
}

async function obterListaAgentesParaSelect(forceRefresh) {
    if (!forceRefresh && window.agentesData && window.agentesData.length) return window.agentesData;
    const contaId = await obterUserIdComStatus().catch(function () { return null; });
    if (!contaId || !window.supabase) return window.agentesData || [];
    const { data, error } = await window.supabase
        .from('SAAS_AgentesIA')
        .select('id, nome, cor, ativo')
        .eq('contaId', contaId)
        .order('nome');
    if (error) {
        console.warn('Erro ao carregar agentes para select:', error);
        return window.agentesData || [];
    }
    const lista = Array.isArray(data) ? data : [];
    // Nao sobrescrever window.agentesData: o select parcial remove instrucoes e demais campos
    // usados por editarAgente() apos abrir o modal de agentes padroes.
    return lista.length ? lista : (window.agentesData || []);
}

function obterAgenteRoteamentoPorId(agenteId) {
    if (!agenteId) return null;
    const agentes = window.agentesData || [];
    return agentes.find(function (a) {
        return String(resolverIdAgenteLista(a)) === String(agenteId);
    }) || null;
}

function htmlPreviewAgenteRoteamento(agente, emptyText) {
    if (!agente) {
        return '<span class="roteamento-preview-empty">' + escapeHtml(emptyText || 'Nenhum agente selecionado') + '</span>';
    }
    const cor = agente.cor || '#__HUB_COR__';
    return '<span class="roteamento-preview-pill">' +
        '<span class="roteamento-preview-dot" style="background:' + escapeHtml(cor) + '"></span>' +
        escapeHtml(agente.nome || 'Agente') + '</span>';
}

function buildOpcoesSelectAgentes(agentes, selectedId) {
    let html = '<option value="">Nenhum — IA não entra automaticamente</option>';
    const lista = (agentes || []).filter(function (a) { return resolverIdAgenteLista(a); });
    const ativos = lista.filter(agenteEstaAtivoParaSelect);
    const usar = ativos.length ? ativos : lista;
    usar.forEach(function (a) {
        const id = resolverIdAgenteLista(a);
        const nome = a.nome || a.Nome || 'Agente';
        const inativo = !agenteEstaAtivoParaSelect(a);
        html += '<option value="' + id + '"' + (selectedId != null && String(selectedId) === String(id) ? ' selected' : '') + '>' +
            escapeHtml(nome + (inativo ? ' (inativo)' : '')) + '</option>';
    });
    return html;
}

function atualizarPreviewRoteamentoGlobal() {
    const sel = document.getElementById('roteamentoAgenteGlobal');
    const preview = document.getElementById('roteamentoGlobalPreview');
    if (!sel || !preview) return;
    preview.innerHTML = htmlPreviewAgenteRoteamento(
        obterAgenteRoteamentoPorId(sel.value),
        'Nenhum fallback global — use regras ou padrão por conexão'
    );
}

function atualizarPreviewRoteamentoConexao(sel) {
    if (!sel) return;
    const card = sel.closest('.roteamento-conexao-card');
    const preview = card && card.querySelector('.roteamento-conexao-preview');
    if (preview) {
        preview.innerHTML = htmlPreviewAgenteRoteamento(
            obterAgenteRoteamentoPorId(sel.value),
            'Sem agente nesta conexão'
        );
    }
}

function renderRoteamentoConexoesCards(conexoes, agentes) {
    const wrap = document.getElementById('roteamentoConexoesWrap');
    if (!wrap) return;
    if (!conexoes || !conexoes.length) {
        wrap.innerHTML = '<div class="roteamento-empty-conexoes">' +
            '<i class="fa-brands fa-whatsapp"></i>' +
            '<p>Nenhuma conexão WhatsApp cadastrada.</p></div>';
        return;
    }
    wrap.innerHTML = conexoes.map(function (cx) {
        const nome = escapeHtml(cx.NomeConexao || cx.nomeConexao || 'WhatsApp');
        const tel = cx.Telefone || cx.telefone || '';
        const telHtml = tel ? '<div class="roteamento-conexao-tel">' + escapeHtml(tel) + '</div>' : '';
        const opts = buildOpcoesSelectAgentes(agentes, cx.idAgente);
        const agPrev = obterAgenteRoteamentoPorId(cx.idAgente);
        return '<article class="roteamento-conexao-card">' +
            '<div class="roteamento-conexao-icon"><i class="fa-brands fa-whatsapp"></i></div>' +
            '<div class="roteamento-conexao-info">' +
            '<div class="roteamento-conexao-nome">' + nome + '</div>' + telHtml +
            '</div>' +
            '<span class="roteamento-conexao-arrow"><i class="fa-solid fa-arrow-right"></i></span>' +
            '<div class="roteamento-conexao-pick">' +
            '<div class="wz-select-wrap">' +
            '<select class="wz-select roteamento-conexao-agente" data-conexao-id="' + cx.id + '" onchange="atualizarPreviewRoteamentoConexao(this)">' +
            opts + '</select>' +
            '<i class="fa-solid fa-chevron-down wz-field-chevron"></i></div>' +
            '<div class="roteamento-conexao-preview roteamento-agente-preview-wrap">' +
            htmlPreviewAgenteRoteamento(agPrev, 'Sem agente nesta conexão') +
            '</div></div></article>';
    }).join('');
}

async function abrirModalRoteamentoPadroes() {
    cacheConexoesAtivacao = [];
    const contaId = await obterUserIdComStatus().catch(function () { return null; });
    if (!contaId) return;
    const agentes = await obterListaAgentesParaSelect(true);
    const selGlobal = document.getElementById('roteamentoAgenteGlobal');
    let globalId = null;
    if (selGlobal) {
        const { data: conta } = await window.supabase.from('SAAS_Contas').select('idAgentePadrao').eq('id', contaId).maybeSingle();
        globalId = conta && conta.idAgentePadrao ? conta.idAgentePadrao : null;
        selGlobal.innerHTML = buildOpcoesSelectAgentes(agentes, globalId);
    }
    const conexoes = await ensureCacheConexoesAtivacao();
    renderRoteamentoConexoesCards(conexoes, agentes);
    atualizarPreviewRoteamentoGlobal();
    document.getElementById('modalRoteamentoPadroes')?.classList.add('show');
}

function fecharModalRoteamentoPadroes() {
    document.getElementById('modalRoteamentoPadroes')?.classList.remove('show');
}

async function salvarModalRoteamentoPadroes() {
    const contaId = await obterUserIdComStatus().catch(function () { return null; });
    if (!contaId) return;
    const globalIdRaw = document.getElementById('roteamentoAgenteGlobal')?.value || '';
    const globalId = globalIdRaw ? Number(globalIdRaw) : null;
    const { data: rpcGlobal, error: errConta } = await window.supabase.rpc('f_salvar_agente_padrao_global', {
        p_conta_id: contaId,
        p_id_agente: globalId
    });
    if (errConta) {
        showToast(errConta.message || 'Erro ao salvar padrão global', 'error');
        return;
    }
    if (!rpcGlobal || rpcGlobal.ok !== true) {
        const msgRpc = (rpcGlobal && rpcGlobal.erro) ? String(rpcGlobal.erro) : 'Erro ao salvar padrão global';
        showToast(msgRpc, 'error');
        return;
    }
    const selects = document.querySelectorAll('.roteamento-conexao-agente');
    for (let i = 0; i < selects.length; i++) {
        const sel = selects[i];
        const cxId = sel.dataset.conexaoId;
        const agIdRaw = sel.value || '';
        const agId = agIdRaw ? Number(agIdRaw) : null;
        const { error: errCx } = await window.supabase
            .from('SAAS_Conexões')
            .update({ idAgente: agId })
            .eq('id', cxId)
            .eq('contaId', contaId);
        if (errCx) {
            showToast(errCx.message || 'Erro ao salvar padrão da conexão', 'error');
            return;
        }
    }
    fecharModalRoteamentoPadroes();
    showToast('Agentes padrões salvos.', 'success');
}

window.abrirModalRegraAtivacao = abrirModalRegraAtivacao;
window.fecharModalRegraAtivacao = fecharModalRegraAtivacao;
window.salvarModalRegraAtivacao = salvarModalRegraAtivacao;
window.removerRegraAtivacao = removerRegraAtivacao;
window.abrirModalRoteamentoPadroes = abrirModalRoteamentoPadroes;
window.fecharModalRoteamentoPadroes = fecharModalRoteamentoPadroes;
window.salvarModalRoteamentoPadroes = salvarModalRoteamentoPadroes;
window.atualizarPreviewRoteamentoGlobal = atualizarPreviewRoteamentoGlobal;
window.atualizarPreviewRoteamentoConexao = atualizarPreviewRoteamentoConexao;

function toggleAbrirAtendimentoExpand(ativa) {
    const expand = document.getElementById('abrirAtendimentoExpand');
    const chk = document.getElementById('ferramentaAbrirAtendimentoSwitch');
    const card = chk && chk.closest('.notify-card');
    if (expand) expand.classList.toggle('hidden', !ativa);
    if (card) card.classList.toggle('notify-card--ativo', !!ativa);
}

function toggleNotifyConfig() {
    const chk = document.getElementById('toggle-notify-main');
    const config = document.getElementById('notify-config');
    const card = chk && chk.closest('.notify-card');
    if (chk && config) config.classList.toggle('hidden', !chk.checked);
    if (card) card.classList.toggle('notify-card--ativo', !!chk && chk.checked);
    if (chk && chk.checked) {
        initNotifyItens();
        aplicarDisponibilidadeEmailNotify();
    }
}

window.smtpNotificacaoStatus = { configurado: false, smtpEmail: null };

async function carregarStatusSmtpNotificacao() {
    window.smtpNotificacaoStatus = { configurado: false, smtpEmail: null };
    if (!window.supabase) return;
    try {
        const { data, error } = await window.supabase.rpc('obter_status_smtp');
        if (!error && data) {
            const row = Array.isArray(data) ? data[0] : data;
            window.smtpNotificacaoStatus = {
                configurado: !!(row && (row.smtp_configurado === true || row.smtp_configurado === 't')),
                smtpEmail: row && row.smtp_email ? String(row.smtp_email).trim() : null
            };
        }
    } catch (e) {
        console.warn('Status SMTP indisponível:', e);
    }
    aplicarDisponibilidadeEmailNotify();
}

function smtpNotificacaoEstaDisponivel() {
    return !!(window.smtpNotificacaoStatus && window.smtpNotificacaoStatus.configurado);
}

function aplicarDisponibilidadeEmailNotify() {
    const ok = smtpNotificacaoEstaDisponivel();
    const remetente = window.smtpNotificacaoStatus && window.smtpNotificacaoStatus.smtpEmail;
    document.querySelectorAll('#notify-itens-list .notify-item').forEach(function(el) {
        const idx = parseInt(el.getAttribute('data-index'), 10);
        const chk = document.getElementById('check-email-' + idx);
        const card = document.getElementById('email-canal-card-' + idx);
        const hintSmtp = document.getElementById('email-smtp-hint-' + idx);
        const hintRemetente = document.getElementById('email-remetente-hint-' + idx);
        const hintNormal = el.querySelector('.notify-email-hint-normal');
        const addBtn = document.getElementById('btn-add-email-' + idx);
        if (!chk) return;
        if (!ok) {
            chk.checked = false;
            chk.disabled = true;
            if (card) card.classList.add('notify-canal-card--smtp-off');
            if (hintSmtp) hintSmtp.classList.remove('hidden');
            if (hintRemetente) hintRemetente.classList.add('hidden');
            if (hintNormal) hintNormal.classList.add('hidden');
            if (addBtn) addBtn.disabled = true;
            toggleInput('email', idx);
            return;
        }
        chk.disabled = false;
        if (card) card.classList.remove('notify-canal-card--smtp-off');
        if (hintSmtp) hintSmtp.classList.add('hidden');
        if (hintRemetente) {
            if (remetente) {
                hintRemetente.textContent = 'Remetente configurado: ' + remetente;
                hintRemetente.classList.remove('hidden');
            } else {
                hintRemetente.classList.add('hidden');
            }
        }
        if (hintNormal) hintNormal.classList.remove('hidden');
        toggleInput('email', idx);
    });
}

function getNotifyItemHtml(idx) {
    return `
        <div class="notify-item-header" onclick="toggleNotifyItemExpand(${idx})">
            <span class="item-title">Notificação ${idx + 1}</span>
            <div style="display:flex;align-items:center;">
                ${idx > 0 ? `<button type="button" class="item-remove" onclick="event.stopPropagation();removeNotifyItem(${idx})">Remover</button>` : ''}
                <svg class="item-chevron" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="6 9 12 15 18 9"></polyline></svg>
            </div>
        </div>
        <div class="notify-item-body" id="notify-item-body-${idx}">
            <div class="notify-field">
                <label class="notify-field-label">Quando Ativar (Gatilho)</label>
                <div class="notify-input-wrap">
                    <span class="notify-input-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="16" height="16"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon></svg></span>
                    <input type="text" id="input-quando-ativar-${idx}" class="notify-input" placeholder="Ex: Quando o cliente pedir atendimento, falar com humano">
                </div>
                <p class="notify-field-hint">Descreva quando deseja que a ferramenta seja ativa. Seja extremamente específico.</p>
            </div>
            <div class="notify-field">
                <label class="notify-field-label">Exemplos <span class="notify-label-tag notify-label-tag--success">Quando ativar</span></label>
                <div class="notify-textarea-wrap">
                    <textarea id="input-notify-exemplos-ativar-${idx}" class="notify-textarea" placeholder="Ex:&#10;Quero falar com um humano&#10;Preciso de atendente" rows="3"></textarea>
                </div>
                <p class="notify-field-hint">Uma frase por linha. Serao incluídos na instrução logo abaixo do gatilho.</p>
            </div>
            <div class="notify-field">
                <label class="notify-field-label">Exemplos <span class="notify-label-tag notify-label-tag--danger">Quando nao ativar</span></label>
                <div class="notify-textarea-wrap">
                    <textarea id="input-notify-exemplos-nao-ativar-${idx}" class="notify-textarea" placeholder="Ex:&#10;Estou só explorando opcoes&#10;Ainda nao preciso de ajuda humana" rows="3"></textarea>
                </div>
                <p class="notify-field-hint">Uma frase por linha. Use para evitar falso positivo de acionamento.</p>
            </div>
            <div class="notify-canais-grid">
                <div class="notify-canal-card">
                    <div class="notify-canal-header">
                        <span class="notify-canal-name"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="16" height="16"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path></svg> WhatsApp</span>
                        <label class="notify-canal-toggle">
                            <input type="checkbox" id="check-whatsapp-${idx}" onchange="toggleInput('whatsapp', ${idx})" class="sr-only">
                            <span class="notify-canal-slider"></span>
                        </label>
                    </div>
                    <div id="whatsapp-list-${idx}" class="notify-whatsapp-list"></div>
                    <button type="button" id="btn-add-whatsapp-${idx}" class="http-param-add" disabled onclick="addWhatsappRowFromBtn(this)">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 5v14M5 12h14"></path></svg>
                        Adicionar número
                    </button>
                    <p class="notify-field-hint" style="margin-top: 8px;">A notificação será enviada para todos os números listados.</p>
                </div>
                <div class="notify-canal-card" id="email-canal-card-${idx}">
                    <div class="notify-canal-header">
                        <span class="notify-canal-name notify-canal-email"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="16" height="16"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg> Email</span>
                        <label class="notify-canal-toggle">
                            <input type="checkbox" id="check-email-${idx}" onchange="toggleInput('email', ${idx})" class="sr-only">
                            <span class="notify-canal-slider notify-canal-slider-email"></span>
                        </label>
                    </div>
                    <p id="email-smtp-hint-${idx}" class="notify-field-hint notify-email-smtp-hint hidden">E-mail indisponível: o administrador precisa configurar o SMTP no painel.</p>
                    <p id="email-remetente-hint-${idx}" class="notify-field-hint hidden" style="margin-bottom: 8px;"></p>
                    <div id="email-list-${idx}" class="notify-email-list"></div>
                    <button type="button" id="btn-add-email-${idx}" class="http-param-add" disabled onclick="addEmailRowFromBtn(this)">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 5v14M5 12h14"></path></svg>
                        Adicionar e-mail
                    </button>
                    <p class="notify-field-hint notify-email-hint-normal" style="margin-top: 8px;">A notificação será enviada para todos os e-mails listados.</p>
                </div>
            </div>
            <div class="notify-mensagem-box">
                <div class="notify-field">
                    <label class="notify-field-label">Modelo de Mensagem</label>
                    <div class="notify-textarea-wrap">
                        <textarea id="message-template-${idx}" oninput="parseVariables(${idx})" class="notify-textarea" placeholder="Lead precisando de ajuda. *Nome*: [nome] *telefone*: [telefone]" rows="4"></textarea>
                        <span class="notify-var-badge">Use [colchetes] para variáveis</span>
                    </div>
                </div>
                <div id="variables-area-${idx}" class="notify-var-area hidden">
                    <h5 class="notify-var-area-title"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="12" height="12"><path d="M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z"></path></svg> Variáveis Detectadas para Coleta</h5>
                    <p class="notify-field-hint" style="margin-top: 4px; margin-bottom: 10px;">Coloque no campo a explicação do que significa a variável. Exemplo: [nome] → nome do lead</p>
                    <div id="variables-list-${idx}" class="notify-var-list"></div>
                </div>
            </div>
        </div>
    `;
}

function initNotifyItens() {
    const list = document.getElementById('notify-itens-list');
    if (!list || list.querySelectorAll('.notify-item').length > 0) return;
    const wrap = document.createElement('div');
    wrap.className = 'notify-item expanded';
    wrap.setAttribute('data-index', '0');
    wrap.innerHTML = getNotifyItemHtml(0);
    list.appendChild(wrap);
    initWhatsappList(0, ['']);
    initEmailList(0, ['']);
    aplicarDisponibilidadeEmailNotify();
}

function addNotifyItem() {
    const list = document.getElementById('notify-itens-list');
    if (!list) return;
    const items = list.querySelectorAll('.notify-item');
    const idx = items.length;
    const wrap = document.createElement('div');
    wrap.className = 'notify-item expanded';
    wrap.setAttribute('data-index', String(idx));
    wrap.innerHTML = getNotifyItemHtml(idx);
    list.appendChild(wrap);
    initWhatsappList(idx, ['']);
    initEmailList(idx, ['']);
    aplicarDisponibilidadeEmailNotify();
    reindexNotifyItems();
}

function normalizeItemEmails(item) {
    if (!item) return [];
    if (Array.isArray(item.emails)) return item.emails.map(function(s) { return String(s).trim(); }).filter(Boolean);
    if (Array.isArray(item.email)) return item.email.map(function(s) { return String(s).trim(); }).filter(Boolean);
    if (typeof item.email === 'string' && item.email.trim()) {
        return item.email.split(/[\n,;]+/).map(function(s) { return s.trim(); }).filter(Boolean);
    }
    return [];
}

function initEmailList(notifyIdx, addresses) {
    const list = document.getElementById('email-list-' + notifyIdx);
    if (!list) return;
    list.innerHTML = '';
    const addrs = Array.isArray(addresses) && addresses.length ? addresses : [''];
    addrs.forEach(function(addr) { addEmailRow(notifyIdx, addr); });
}

function addEmailRowFromBtn(btn) {
    const item = btn && btn.closest('.notify-item');
    const notifyIdx = item ? parseInt(item.getAttribute('data-index'), 10) : 0;
    addEmailRow(notifyIdx);
}

function addEmailRow(notifyIdx, value) {
    if (typeof notifyIdx !== 'number' && notifyIdx !== 0) notifyIdx = 0;
    const list = document.getElementById('email-list-' + notifyIdx);
    if (!list) return;
    const chk = document.getElementById('check-email-' + notifyIdx);
    const isDisabled = !(chk && chk.checked);
    const row = document.createElement('div');
    row.className = 'notify-email-row';
    const inp = document.createElement('input');
    inp.type = 'email';
    inp.className = 'notify-canal-input notify-canal-input-email notify-email-input';
    inp.placeholder = 'seu@email.com';
    inp.disabled = isDisabled;
    if (value) inp.value = value;
    const delBtn = document.createElement('button');
    delBtn.type = 'button';
    delBtn.className = 'http-param-delete notify-email-delete';
    delBtn.title = 'Remover';
    delBtn.innerHTML = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path><line x1="10" y1="11" x2="10" y2="17"></line><line x1="14" y1="11" x2="14" y2="17"></line></svg>';
    delBtn.onclick = function() { removeEmailRow(delBtn); };
    row.appendChild(inp);
    row.appendChild(delBtn);
    list.appendChild(row);
    updateEmailDeleteButtons(notifyIdx);
}

function removeEmailRow(btn) {
    const item = btn && btn.closest('.notify-item');
    if (!item) return;
    const notifyIdx = parseInt(item.getAttribute('data-index'), 10);
    const list = document.getElementById('email-list-' + notifyIdx);
    const row = btn && btn.closest('.notify-email-row');
    if (!row || !list || list.querySelectorAll('.notify-email-row').length <= 1) return;
    row.remove();
    updateEmailDeleteButtons(notifyIdx);
}

function updateEmailDeleteButtons(notifyIdx) {
    const list = document.getElementById('email-list-' + notifyIdx);
    if (!list) return;
    const rows = list.querySelectorAll('.notify-email-row');
    rows.forEach(function(row) {
        const del = row.querySelector('.notify-email-delete');
        if (del) del.style.visibility = rows.length > 1 ? 'visible' : 'hidden';
    });
}

function coletarEmailsFromItem(idx) {
    const list = document.getElementById('email-list-' + idx);
    if (!list) return [];
    return Array.from(list.querySelectorAll('.notify-email-input'))
        .map(function(inp) { return (inp.value || '').trim(); })
        .filter(Boolean);
}

function isEmailValido(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function normalizeItemWhatsapps(item) {
    if (!item) return [];
    if (Array.isArray(item.whatsapps)) return item.whatsapps.map(function(s) { return String(s).trim(); }).filter(Boolean);
    if (Array.isArray(item.whatsapp)) return item.whatsapp.map(function(s) { return String(s).trim(); }).filter(Boolean);
    if (typeof item.whatsapp === 'string' && item.whatsapp.trim()) {
        return item.whatsapp.split(/[\n,;]+/).map(function(s) { return s.trim(); }).filter(Boolean);
    }
    return [];
}

function initWhatsappList(notifyIdx, numbers) {
    const list = document.getElementById('whatsapp-list-' + notifyIdx);
    if (!list) return;
    list.innerHTML = '';
    const nums = Array.isArray(numbers) && numbers.length ? numbers : [''];
    nums.forEach(function(num) { addWhatsappRow(notifyIdx, num); });
}

function addWhatsappRowFromBtn(btn) {
    const item = btn && btn.closest('.notify-item');
    const notifyIdx = item ? parseInt(item.getAttribute('data-index'), 10) : 0;
    addWhatsappRow(notifyIdx);
}

function addWhatsappRow(notifyIdx, value) {
    if (typeof notifyIdx !== 'number' && notifyIdx !== 0) notifyIdx = 0;
    const list = document.getElementById('whatsapp-list-' + notifyIdx);
    if (!list) return;
    const chk = document.getElementById('check-whatsapp-' + notifyIdx);
    const isDisabled = !(chk && chk.checked);
    const row = document.createElement('div');
    row.className = 'notify-whatsapp-row';
    const inp = document.createElement('input');
    inp.type = 'text';
    inp.className = 'notify-canal-input notify-whatsapp-input';
    inp.placeholder = 'Ex: 5548991034326';
    inp.disabled = isDisabled;
    if (value) inp.value = value;
    const delBtn = document.createElement('button');
    delBtn.type = 'button';
    delBtn.className = 'http-param-delete notify-whatsapp-delete';
    delBtn.title = 'Remover';
    delBtn.innerHTML = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path><line x1="10" y1="11" x2="10" y2="17"></line><line x1="14" y1="11" x2="14" y2="17"></line></svg>';
    delBtn.onclick = function() { removeWhatsappRow(delBtn); };
    row.appendChild(inp);
    row.appendChild(delBtn);
    list.appendChild(row);
    updateWhatsappDeleteButtons(notifyIdx);
}

function removeWhatsappRow(btn) {
    const item = btn && btn.closest('.notify-item');
    if (!item) return;
    const notifyIdx = parseInt(item.getAttribute('data-index'), 10);
    const list = document.getElementById('whatsapp-list-' + notifyIdx);
    const row = btn && btn.closest('.notify-whatsapp-row');
    if (!row || !list || list.querySelectorAll('.notify-whatsapp-row').length <= 1) return;
    row.remove();
    updateWhatsappDeleteButtons(notifyIdx);
}

function updateWhatsappDeleteButtons(notifyIdx) {
    const list = document.getElementById('whatsapp-list-' + notifyIdx);
    if (!list) return;
    const rows = list.querySelectorAll('.notify-whatsapp-row');
    rows.forEach(function(row) {
        const del = row.querySelector('.notify-whatsapp-delete');
        if (del) del.style.visibility = rows.length > 1 ? 'visible' : 'hidden';
    });
}

function coletarWhatsappsFromItem(idx) {
    const list = document.getElementById('whatsapp-list-' + idx);
    if (!list) return [];
    return Array.from(list.querySelectorAll('.notify-whatsapp-input'))
        .map(function(inp) { return (inp.value || '').trim(); })
        .filter(Boolean);
}

function removeNotifyItem(idx) {
    const list = document.getElementById('notify-itens-list');
    const item = list && list.querySelector('.notify-item[data-index="' + idx + '"]');
    if (!item || idx === 0) return;
    item.remove();
    reindexNotifyItems();
}

function reindexNotifyItems() {
    const list = document.getElementById('notify-itens-list');
    if (!list) return;
    list.querySelectorAll('.notify-item').forEach((el, i) => {
        el.setAttribute('data-index', String(i));
        const header = el.querySelector('.notify-item-header');
        const title = header && header.querySelector('.item-title');
        if (title) title.textContent = 'Notificação ' + (i + 1);
        const removeBtn = el.querySelector('.item-remove');
        if (removeBtn) {
            removeBtn.onclick = function(ev) { ev.stopPropagation(); removeNotifyItem(i); };
            removeBtn.style.display = i > 0 ? '' : 'none';
        }
        el.querySelectorAll('[id]').forEach(n => {
            if (n.id && /-\d+$/.test(n.id)) n.id = n.id.replace(/-\d+$/, '-' + i);
        });
        const checkWa = el.querySelector('[id^="check-whatsapp-"]');
        if (checkWa) checkWa.onchange = function() { toggleInput('whatsapp', i); };
        const checkEmail = el.querySelector('[id^="check-email-"]');
        if (checkEmail) checkEmail.onchange = function() { toggleInput('email', i); };
        const msg = el.querySelector('[id^="message-template-"]');
        if (msg) msg.oninput = function() { parseVariables(i); };
        if (header) header.onclick = function() { toggleNotifyItemExpand(i); };
    });
}

function toggleNotifyItemExpand(idx) {
    const list = document.getElementById('notify-itens-list');
    const item = list && list.querySelector('.notify-item[data-index="' + idx + '"]');
    if (!item) return;
    const body = item.querySelector('.notify-item-body');
    if (body) body.classList.toggle('hidden');
    item.classList.toggle('expanded', !body || !body.classList.contains('hidden'));
}

function atualizarUiRequisicaoHttp() {
    const list = document.getElementById('requisicao-http-itens-list');
    const btnAdd = document.getElementById('btn-add-http');
    const count = list ? list.querySelectorAll('.http-item').length : 0;
    if (btnAdd) {
        btnAdd.innerHTML = count === 0
            ? '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 5v14M5 12h14"></path></svg> Criar requisição HTTP'
            : '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 5v14M5 12h14"></path></svg> Adicionar outra requisição';
    }
    syncHttpTagsToPalette();
}

function getHttpItemHtml(idx) {
    return `
        <div class="http-item-header" onclick="toggleHttpItemExpand(${idx})">
            <span class="item-title">Requisição ${idx + 1}</span>
            <div style="display:flex;align-items:center;">
                <button type="button" class="item-remove" onclick="event.stopPropagation();removeHttpItem(${idx})">Remover</button>
                <svg class="item-chevron" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="6 9 12 15 18 9"></polyline></svg>
            </div>
        </div>
        <div class="http-item-body" id="http-item-body-${idx}">
            <div class="notify-field">
                <div class="http-curl-row">
                    <label class="notify-field-label">Importar via cURL</label>
                    <button type="button" class="http-curl-toggle" onclick="toggleHttpCurlArea(${idx})">Importar via cURL</button>
                </div>
            </div>
            <div class="notify-field">
                <label class="notify-field-label">Método HTTP</label>
                <select id="select-http-method-${idx}" class="notify-input" onchange="updateHttpItemTitle(${idx})">
                    <option value="GET">GET</option>
                    <option value="POST">POST</option>
                    <option value="PUT">PUT</option>
                    <option value="PATCH">PATCH</option>
                    <option value="DELETE">DELETE</option>
                </select>
            </div>
            <div class="notify-field">
                <label class="notify-field-label">URL</label>
                <div class="notify-input-wrap">
                    <span class="notify-input-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="16" height="16"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"></path><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"></path></svg></span>
                    <input type="text" id="input-http-url-${idx}" class="notify-input" placeholder="https://api.exemplo.com/endpoint" oninput="parseVariablesHttp(${idx}); updateHttpItemTitle(${idx})">
                </div>
                <p class="notify-field-hint">Use [variável] na URL para valores dinâmicos.</p>
            </div>
            <div class="notify-field">
                <div class="http-section-toggle">
                    <label class="notify-field-label">Enviar parâmetro query</label>
                    <label class="switch">
                        <input type="checkbox" id="toggle-http-query-${idx}" onchange="toggleHttpSection('query', ${idx})">
                        <span class="slider-switch"></span>
                    </label>
                </div>
                <div id="http-query-container-${idx}" class="http-params-box hidden">
                    <div id="http-query-list-${idx}"></div>
                    <hr class="http-params-sep">
                    <button type="button" class="http-param-add" onclick="addHttpParamRow('query', ${idx})"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 5v14M5 12h14"></path></svg> Adicionar parâmetro</button>
                </div>
            </div>
            <div class="notify-field">
                <div class="http-section-toggle">
                    <label class="notify-field-label">Enviar Cabeçalho</label>
                    <label class="switch">
                        <input type="checkbox" id="toggle-http-headers-${idx}" onchange="toggleHttpSection('headers', ${idx})">
                        <span class="slider-switch"></span>
                    </label>
                </div>
                <div id="http-headers-container-${idx}" class="http-params-box hidden">
                    <div id="http-headers-list-${idx}"></div>
                    <hr class="http-params-sep">
                    <button type="button" class="http-param-add" onclick="addHttpParamRow('headers', ${idx})"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 5v14M5 12h14"></path></svg> Adicionar parâmetro</button>
                </div>
            </div>
            <div class="notify-field">
                <div class="http-section-toggle">
                    <label class="notify-field-label">Enviar Body</label>
                    <label class="switch">
                        <input type="checkbox" id="toggle-http-body-${idx}" onchange="toggleHttpSection('body', ${idx})">
                        <span class="slider-switch"></span>
                    </label>
                </div>
                <div id="http-body-container-${idx}" class="http-body-box hidden">
                    <div class="notify-textarea-wrap http-body-textarea-wrap">
                        <textarea id="textarea-http-body-${idx}" class="notify-textarea" oninput="validateHttpBodyJson(${idx}); parseVariablesHttp(${idx});" placeholder='{"nome": "[nome]"}' rows="6"></textarea>
                        <span class="notify-var-badge">Use [colchetes] para variáveis.</span>
                    </div>
                    <p id="http-body-json-error-${idx}" class="http-body-json-error hidden"></p>
                </div>
            </div>
            <div id="http-variables-area-${idx}" class="notify-var-area hidden">
                <h5 class="notify-var-area-title"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="12" height="12"><path d="M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z"></path></svg> Variáveis Detectadas (URL e Body)</h5>
                <div id="http-variables-list-${idx}" class="notify-var-list"></div>
            </div>
            <div class="notify-field http-test-section">
                <h5 class="notify-var-area-title">Testar requisição</h5>
                <p class="notify-field-hint">Preencha os valores das variáveis (se houver) e clique em Enviar teste.</p>
                <div id="http-test-vars-${idx}" class="notify-var-list http-test-vars"></div>
                <div class="http-test-actions">
                    <button type="button" class="http-curl-apply" onclick="enviarTesteHttp(${idx})">Enviar teste</button>
                </div>
                <div id="http-test-response-${idx}" class="http-test-response hidden">
                    <div class="http-test-response-header"><span class="http-test-status" id="http-test-status-${idx}"></span></div>
                    <pre id="http-test-body-${idx}" class="http-test-body"></pre>
                    <p id="http-test-error-${idx}" class="http-body-json-error hidden"></p>
                </div>
            </div>
        </div>
    `;
}

function addHttpItem() {
    const list = document.getElementById('requisicao-http-itens-list');
    if (!list) return;
    const idx = list.querySelectorAll('.http-item').length;
    const wrap = document.createElement('div');
    wrap.className = 'http-item expanded';
    wrap.setAttribute('data-index', String(idx));
    wrap.innerHTML = getHttpItemHtml(idx);
    list.appendChild(wrap);
    reindexHttpItems();
    atualizarUiRequisicaoHttp();
}

function removeHttpItem(idx) {
    const list = document.getElementById('requisicao-http-itens-list');
    const item = list && list.querySelector('.http-item[data-index="' + idx + '"]');
    if (!item) return;
    item.remove();
    reindexHttpItems();
    atualizarUiRequisicaoHttp();
}

function toggleHttpItemExpand(idx) {
    const list = document.getElementById('requisicao-http-itens-list');
    const item = list && list.querySelector('.http-item[data-index="' + idx + '"]');
    if (!item) return;
    const body = item.querySelector('.http-item-body');
    if (!body) return;
    const isCollapsed = body.classList.contains('hidden');
    if (isCollapsed) {
        body.classList.remove('hidden');
        item.classList.add('expanded');
    } else {
        body.classList.add('hidden');
        item.classList.remove('expanded');
    }
}

function truncarLabelExibicao(texto, limite) {
    const t = String(texto || '');
    const max = limite == null ? 20 : limite;
    if (t.length <= max) return t;
    return t.slice(0, max) + '…';
}

function escapeAttrValor(text) {
    return String(text || '').replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
}

function obterResumoHttpRequisicao(idx) {
    const i = typeof idx === 'number' ? idx : parseInt(idx, 10);
    if (isNaN(i)) return 'HTTP';
    const method = (document.getElementById('select-http-method-' + i)?.value || 'GET').trim();
    const url = (document.getElementById('input-http-url-' + i)?.value || '').trim();
    if (!url) return method + ' - (sem URL)';
    return method + ' - ' + url;
}

function montarDadosAcaoHttp(idx) {
    const i = typeof idx === 'number' ? idx : parseInt(idx, 10);
    const method = (document.getElementById('select-http-method-' + i)?.value || 'GET').trim();
    const url = (document.getElementById('input-http-url-' + i)?.value || '').trim();
    return { httpIndex: String(i), method: method, url: url };
}

function atualizarChipsHttpNasInstrucoes() {
    const editor = document.getElementById('instrucoesAgenteInput');
    if (!editor) return;
    editor.querySelectorAll('.prompt-acao-chip').forEach(function (chip) {
        const raw = chip.getAttribute('data-acao');
        if (!raw) return;
        try {
            const parsed = parseAcaoChipJson(raw);
            if (!parsed) return;
            if (parsed.tipo !== 'ferramenta-http') return;
            const idx = parsed.dados?.httpIndex != null ? parseInt(parsed.dados.httpIndex, 10) : NaN;
            if (!isNaN(idx)) Object.assign(parsed.dados, montarDadosAcaoHttp(idx));
            const labelCompleto = montarLabelAcaoChip('ferramenta-http', parsed.dados || {});
            chip.setAttribute('data-acao', JSON.stringify(parsed));
            chip.title = labelCompleto;
            const btn = chip.querySelector('.prompt-acao-chip-remove');
            chip.textContent = '';
            chip.appendChild(document.createTextNode(truncarLabelExibicao(labelCompleto)));
            if (btn) chip.appendChild(btn);
        } catch (e) { /* ignore */ }
    });
}

function updateHttpItemTitle(idx) {
    const list = document.getElementById('requisicao-http-itens-list');
    const item = list && list.querySelector('.http-item[data-index="' + idx + '"]');
    if (!item) return;
    const titleEl = item.querySelector('.http-item-header .item-title');
    const resumo = obterResumoHttpRequisicao(idx);
    if (titleEl) {
        titleEl.textContent = truncarLabelExibicao(resumo);
        titleEl.title = resumo;
    }
    syncHttpTagsToPalette();
    atualizarChipsHttpNasInstrucoes();
}

function reindexHttpItems() {
    const list = document.getElementById('requisicao-http-itens-list');
    if (!list) return;
    list.querySelectorAll('.http-item').forEach((el, i) => {
        el.setAttribute('data-index', String(i));
        const header = el.querySelector('.http-item-header');
        const title = header && header.querySelector('.item-title');
        if (title) { title.textContent = 'Requisição ' + (i + 1); updateHttpItemTitle(i); }
        const removeBtn = el.querySelector('.item-remove');
        if (removeBtn) {
            removeBtn.onclick = function(ev) { ev.stopPropagation(); removeHttpItem(i); };
            removeBtn.style.display = '';
        }
        el.querySelectorAll('[id]').forEach(n => {
            if (n.id && /-\d+$/.test(n.id)) n.id = n.id.replace(/-\d+$/, '-' + i);
        });
        el.querySelectorAll('[onclick]').forEach(btn => {
            const on = btn.getAttribute('onclick');
            if (!on) return;
            let atualizado = on;
            if (/,\s*\d+\)/.test(atualizado)) {
                atualizado = atualizado.replace(/,\s*\d+\)/, ', ' + i + ')');
            }
            if (/\(\d+\)/.test(atualizado)) {
                atualizado = atualizado.replace(/\(\d+\)/, '(' + i + ')');
            }
            if (atualizado !== on) btn.setAttribute('onclick', atualizado);
        });
        if (header) header.onclick = function() { toggleHttpItemExpand(i); };
    });
}

function toggleHttpCurlArea(idx) {
    const area = document.getElementById('http-curl-area-global');
    if (!area) return;
    window._httpCurlTargetIndex = typeof idx === 'number' ? idx : null;
    area.classList.toggle('hidden', idx == null);
    area.setAttribute('aria-hidden', idx == null ? 'true' : 'false');
    const ta = document.getElementById('http-curl-input-global');
    if (ta && idx != null) {
        ta.value = '';
        setTimeout(function() {
            ta.focus();
            ta.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }, 0);
    }
}

function parseCurlCommand(str) {
    const result = { method: 'GET', url: '', headers: [], query: [], body: '' };
    if (!str || typeof str !== 'string') return result;
    let s = str.replace(/\\\s*\n\s*/g, ' ').replace(/\n/g, ' ').trim();

    const methodMatch = s.match(/-X\s+(\w+)|--request\s+(\w+)/i);
    if (methodMatch) result.method = (methodMatch[1] || methodMatch[2]).toUpperCase();

    const urlMatch = s.match(/https?:\/\/[^\s'"]+/);
    if (urlMatch) {
        const fullUrl = urlMatch[0];
        const q = fullUrl.indexOf('?');
        if (q !== -1) {
            result.url = fullUrl.slice(0, q);
            const params = new URLSearchParams(fullUrl.slice(q));
            params.forEach((val, key) => { result.query.push({ name: key, value: val }); });
        } else {
            result.url = fullUrl;
        }
    }

    const headerRegex = /-H\s+["']([^"']+)["']|--header\s+["']([^"']+)["']/gi;
    let headerMatch;
    while ((headerMatch = headerRegex.exec(s)) !== null) {
        const h = (headerMatch[1] || headerMatch[2] || '').trim();
        const colon = h.indexOf(':');
        if (colon !== -1) result.headers.push({ name: h.slice(0, colon).trim(), value: h.slice(colon + 1).trim() });
    }

    const dataMatch = s.match(/-d\s+["']([\s\S]*?)["']\s*(?=-|$)|--data\s+["']([\s\S]*?)["']\s*(?=-|$)|--data-raw\s+["']([\s\S]*?)["']\s*(?=-|$)/i);
    if (dataMatch) {
        result.body = (dataMatch[1] || dataMatch[2] || dataMatch[3] || '').trim();
        if (result.body && result.method === 'GET') result.method = 'POST';
    }

    return result;
}

function aplicarCurlHttpFromGlobal() {
    const idx = window._httpCurlTargetIndex;
    if (typeof idx !== 'number' && idx !== 0) return;
    const ta = document.getElementById('http-curl-input-global');
    if (!ta) return;
    if (!ta.value || !ta.value.trim()) {
        showToast('Cole um comando cURL antes de salvar.', 'error');
        return;
    }
    const parsed = parseCurlCommand(ta.value);
    const methodSelect = document.getElementById('select-http-method-' + idx);
    const urlInput = document.getElementById('input-http-url-' + idx);
    if (methodSelect) methodSelect.value = parsed.method;
    if (urlInput) urlInput.value = parsed.url;

    if (parsed.query.length > 0) {
        document.getElementById('toggle-http-query-' + idx).checked = true;
        toggleHttpSection('query', idx);
        const list = document.getElementById('http-query-list-' + idx);
        if (list) { list.innerHTML = ''; parsed.query.forEach(() => addHttpParamRow('query', idx)); list.querySelectorAll('input[data-param="name"]').forEach((inp, i) => { inp.value = parsed.query[i].name; }); list.querySelectorAll('input[data-param="value"]').forEach((inp, i) => { inp.value = parsed.query[i].value; }); }
    }
    if (parsed.headers.length > 0) {
        document.getElementById('toggle-http-headers-' + idx).checked = true;
        toggleHttpSection('headers', idx);
        const list = document.getElementById('http-headers-list-' + idx);
        if (list) { list.innerHTML = ''; parsed.headers.forEach(() => addHttpParamRow('headers', idx)); list.querySelectorAll('input[data-param="name"]').forEach((inp, i) => { inp.value = parsed.headers[i].name; }); list.querySelectorAll('input[data-param="value"]').forEach((inp, i) => { inp.value = parsed.headers[i].value; }); }
    }
    if (parsed.body) {
        document.getElementById('toggle-http-body-' + idx).checked = true;
        toggleHttpSection('body', idx);
        const bodyTa = document.getElementById('textarea-http-body-' + idx);
        if (bodyTa) bodyTa.value = parsed.body;
        validateHttpBodyJson(idx);
    }
    parseVariablesHttp(idx);
    updateHttpItemTitle(idx);
    toggleHttpCurlArea(null);
}

function toggleHttpSection(section, idx) {
    if (typeof idx !== 'number' && idx !== 0) idx = 0;
    const ids = { query: 'http-query-container-' + idx, headers: 'http-headers-container-' + idx, body: 'http-body-container-' + idx };
    const id = ids[section];
    const chkId = (section === 'query' ? 'toggle-http-query' : section === 'headers' ? 'toggle-http-headers' : 'toggle-http-body') + '-' + idx;
    const chk = document.getElementById(chkId);
    const container = document.getElementById(id);
    if (chk && container) {
        container.classList.toggle('hidden', !chk.checked);
        if (chk.checked && (section === 'query' || section === 'headers')) {
            const listId = (section === 'query' ? 'http-query-list' : 'http-headers-list') + '-' + idx;
            const list = document.getElementById(listId);
            if (list && list.querySelectorAll('.http-param-row').length === 0) addHttpParamRow(section, idx);
        }
    }
}

function addHttpParamRow(section, idx) {
    if (typeof idx !== 'number' && idx !== 0) idx = 0;
    const listId = (section === 'query' ? 'http-query-list' : 'http-headers-list') + '-' + idx;
    const list = document.getElementById(listId);
    if (!list) return;
    const row = document.createElement('div');
    row.className = 'http-param-row';
    row.innerHTML = `
        <div class="http-param-cell">
            <label>Chave</label>
            <input type="text" placeholder="Ex: apikey" data-param="name" autocomplete="off" oninput="parseVariablesHttp(${idx})">
        </div>
        <div class="http-param-cell">
            <label>Valor</label>
            <input type="text" placeholder="Ex: valor ou [variavel]" data-param="value" autocomplete="off" oninput="parseVariablesHttp(${idx})">
        </div>
        <button type="button" class="http-param-delete" onclick="removeHttpParamRow(this, '${section}', ${idx})" title="Remover">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path><line x1="10" y1="11" x2="10" y2="17"></line><line x1="14" y1="11" x2="14" y2="17"></line></svg>
        </button>
    `;
    list.appendChild(row);
}

function removeHttpParamRow(btn, section, idx) {
    if (typeof idx !== 'number' && idx !== 0) idx = 0;
    const row = btn && btn.closest('.http-param-row');
    if (row) row.remove();
    parseVariablesHttp(idx);
}

function formatVariaveisColetarTabela(itens) {
    if (!itens || !itens.length) {
        return '(Nenhuma variável para coletar nesta integração.)';
    }
    const esc = function(s) {
        return String(s || '-').replace(/\|/g, '\\|').replace(/\r?\n/g, ' ').trim();
    };
    const linhas = [
        '| Variável | Origem | Normalização obrigatória |',
        '|----------|--------|--------------------------|'
    ];
    itens.forEach(function(v) {
        linhas.push('| ' + esc('[' + v.nome + ']') + ' | Usuário | ' + esc(v.descricao) + ' |');
    });
    return linhas.join('\n');
}

function construirCurlHttp(idx) {
    if (typeof idx !== 'number' && idx !== 0) idx = 0;
    const method = (document.getElementById('select-http-method-' + idx) && document.getElementById('select-http-method-' + idx).value) || 'GET';
    let url = (document.getElementById('input-http-url-' + idx) && document.getElementById('input-http-url-' + idx).value || '').trim();
    const headers = [];
    if (document.getElementById('toggle-http-headers-' + idx) && document.getElementById('toggle-http-headers-' + idx).checked) {
        const list = document.getElementById('http-headers-list-' + idx);
        if (list) list.querySelectorAll('.http-param-row').forEach(row => {
            const n = row.querySelector('input[data-param="name"]');
            const v = row.querySelector('input[data-param="value"]');
            if (n && v && n.value.trim()) headers.push({ name: n.value.trim(), value: v.value });
        });
    }
    const queryParams = [];
    if (document.getElementById('toggle-http-query-' + idx) && document.getElementById('toggle-http-query-' + idx).checked) {
        const list = document.getElementById('http-query-list-' + idx);
        if (list) list.querySelectorAll('.http-param-row').forEach(row => {
            const n = row.querySelector('input[data-param="name"]');
            const v = row.querySelector('input[data-param="value"]');
            if (n && v && n.value.trim()) queryParams.push({ name: n.value.trim(), value: v.value });
        });
    }
    if (queryParams.length > 0) url += (url.indexOf('?') !== -1 ? '&' : '?') + queryParams.map(p => encodeURIComponent(p.name) + '=' + encodeURIComponent(p.value)).join('&');
    let body = null;
    if (document.getElementById('toggle-http-body-' + idx) && document.getElementById('toggle-http-body-' + idx).checked) {
        const ta = document.getElementById('textarea-http-body-' + idx);
        if (ta && ta.value.trim()) body = ta.value.trim();
    }
    let curl = 'curl -X ' + method + ' "' + url.replace(/"/g, '\\"') + '"';
    headers.forEach(h => { curl += ' -H "' + h.name + ': ' + (h.value || '').replace(/"/g, '\\"') + '"'; });
    if (body && !['GET', 'HEAD'].includes(method)) curl += ' -d \'' + body.replace(/'/g, "'\\''") + '\'';
    return curl;
}

function construirInstrucaoHttp(idx) {
    if (typeof idx !== 'number' && idx !== 0) idx = 0;
    const method = (document.getElementById('select-http-method-' + idx) && document.getElementById('select-http-method-' + idx).value) || 'GET';
    const url = (document.getElementById('input-http-url-' + idx) && document.getElementById('input-http-url-' + idx).value || '').trim();
    const titulo = url ? (url.replace(/^https?:\/\//, '').split('/')[0] || 'Integração HTTP') : 'Integração HTTP';
    const vars = [];
    const listVars = document.getElementById('http-variables-list-' + idx);
    if (listVars) listVars.querySelectorAll('.notify-var-row').forEach(row => {
        const tag = row.querySelector('.notify-var-tag');
        const descInp = row.querySelector('.notify-var-desc-input');
        if (tag && descInp) {
            const nome = (tag.textContent || '').replace(/^\[|\]$/g, '');
            if (nome) vars.push({ nome, descricao: (descInp.value || '').trim() || 'Coletar do usuário.' });
        }
    });
    const queryAtivo = document.getElementById('toggle-http-query-' + idx) && document.getElementById('toggle-http-query-' + idx).checked;
    const headersAtivo = document.getElementById('toggle-http-headers-' + idx) && document.getElementById('toggle-http-headers-' + idx).checked;
    const bodyAtivo = document.getElementById('toggle-http-body-' + idx) && document.getElementById('toggle-http-body-' + idx).checked;
    const queryPairs = [];
    if (queryAtivo) {
        const qlist = document.getElementById('http-query-list-' + idx);
        if (qlist) qlist.querySelectorAll('.http-param-row').forEach(row => {
            const n = row.querySelector('input[data-param="name"]');
            const v = row.querySelector('input[data-param="value"]');
            const nome = (n && n.value || '').trim();
            const valor = (v && v.value || '').trim();
            if (nome) queryPairs.push({ name: nome, value: valor });
        });
    }
    const headerPairs = [];
    if (headersAtivo) {
        const hlist = document.getElementById('http-headers-list-' + idx);
        if (hlist) hlist.querySelectorAll('.http-param-row').forEach(row => {
            const n = row.querySelector('input[data-param="name"]');
            const v = row.querySelector('input[data-param="value"]');
            const nome = (n && n.value || '').trim();
            const valor = (v && v.value || '').trim();
            if (nome) headerPairs.push({ name: nome, value: valor });
        });
    }
    const bodyTa = document.getElementById('textarea-http-body-' + idx);
    const bodyStr = bodyAtivo && bodyTa && bodyTa.value.trim() ? bodyTa.value.trim() : '';
    const payloadTool = {
        url: url,
        method: method
    };
    if (queryPairs.length > 0) {
        payloadTool.queryParams = {};
        queryPairs.forEach(function(p) { payloadTool.queryParams[p.name] = p.value; });
    }
    if (headerPairs.length > 0) {
        payloadTool.headers = {};
        headerPairs.forEach(function(h) { payloadTool.headers[h.name] = h.value; });
    }
    if (bodyStr) {
        try {
            payloadTool.body = JSON.parse(bodyStr);
        } catch (e) {
            payloadTool.body = bodyStr;
        }
    }
    const payloadToolStr = JSON.stringify(payloadTool, null, 2);

    return (
        'FERRAMENTA: ' + titulo + '\n' +
        'VARIÁVEIS A COLETAR:\n\n' +
        formatVariaveisColetarTabela(vars) + '\n\n' +
        payloadToolStr + '\n\n' +
        'NÃO altere a estrutura.\n' +
        'NÃO omita headers.\n' +
        'NÃO omita body.\n' +
        'NÃO coloque dentro de query.\n'
    );
}

function coletarRequisicaoHttp() {
    const list = document.getElementById('requisicao-http-itens-list');
    const items = list ? list.querySelectorAll('.http-item') : [];
    if (!items.length) return null;
    const itens = [];
    items.forEach((el, idx) => {
        const variaveis = [];
        const listVars = document.getElementById('http-variables-list-' + idx);
        if (listVars) listVars.querySelectorAll('.notify-var-row').forEach(row => {
            const tag = row.querySelector('.notify-var-tag');
            const descInp = row.querySelector('.notify-var-desc-input');
            if (tag && descInp) {
                const nome = (tag.textContent || '').replace(/^\[|\]$/g, '').trim();
                if (nome) variaveis.push({ nome, descricao: (descInp.value || '').trim() || '' });
            }
        });
        itens.push({
            curl: construirCurlHttp(idx),
            instrucao: construirInstrucaoHttp(idx),
            variaveis: variaveis.length > 0 ? variaveis : null
        });
    });
    return { ativo: true, itens };
}

function obterLinhasHttp(section, idx) {
    const listId = (section === 'query' ? 'http-query-list-' : 'http-headers-list-') + idx;
    const list = document.getElementById(listId);
    if (!list) return [];
    return Array.from(list.querySelectorAll('.http-param-row'));
}

function validarLinhasNomeValor(rows) {
    if (!rows || rows.length === 0) return false;
    for (const row of rows) {
        const nameInp = row.querySelector('input[data-param="name"]');
        const valueInp = row.querySelector('input[data-param="value"]');
        const nome = (nameInp && nameInp.value || '').trim();
        const valor = (valueInp && valueInp.value || '').trim();
        if (!nome || !valor) return false;
    }
    return true;
}

function validarFerramentasAtivas() {
    const items = document.querySelectorAll('#requisicao-http-itens-list .http-item');
    if (items.length) {
        for (let idx = 0; idx < items.length; idx++) {
            const method = (document.getElementById('select-http-method-' + idx) && document.getElementById('select-http-method-' + idx).value || '').trim();
            if (!method) {
                showToast(`Selecione o método HTTP na Requisição ${idx + 1}.`, 'error');
                return false;
            }
            const url = (document.getElementById('input-http-url-' + idx) && document.getElementById('input-http-url-' + idx).value || '').trim();
            if (!url) {
                showToast(`Preencha a URL na Requisição ${idx + 1}.`, 'error');
                return false;
            }
            const queryAtivo = !!(document.getElementById('toggle-http-query-' + idx) && document.getElementById('toggle-http-query-' + idx).checked);
            if (queryAtivo) {
                const queryRows = obterLinhasHttp('query', idx);
                if (!queryRows.length) {
                    showToast(`Adicione pelo menos um parâmetro de Query na Requisição ${idx + 1}.`, 'error');
                    return false;
                }
                if (!validarLinhasNomeValor(queryRows)) {
                    showToast(`Preencha todos os parâmetros de Query (nome e valor) na Requisição ${idx + 1}.`, 'error');
                    return false;
                }
            }
            const headersAtivo = !!(document.getElementById('toggle-http-headers-' + idx) && document.getElementById('toggle-http-headers-' + idx).checked);
            if (headersAtivo) {
                const headersRows = obterLinhasHttp('headers', idx);
                if (!headersRows.length) {
                    showToast(`Adicione pelo menos um Cabeçalho na Requisição ${idx + 1}.`, 'error');
                    return false;
                }
                if (!validarLinhasNomeValor(headersRows)) {
                    showToast(`Preencha todos os Cabeçalhos (nome e valor) na Requisição ${idx + 1}.`, 'error');
                    return false;
                }
            }
            const bodyAtivo = !!(document.getElementById('toggle-http-body-' + idx) && document.getElementById('toggle-http-body-' + idx).checked);
            if (bodyAtivo) {
                const body = (document.getElementById('textarea-http-body-' + idx) && document.getElementById('textarea-http-body-' + idx).value || '').trim();
                if (!body) {
                    showToast(`Preencha o Body na Requisição ${idx + 1}.`, 'error');
                    return false;
                }
                const bodyErr = document.getElementById('http-body-json-error-' + idx);
                if (bodyErr && !bodyErr.classList.contains('hidden')) {
                    showToast(`Corrija o JSON do Body na Requisição ${idx + 1}.`, 'error');
                    return false;
                }
            }
            const httpVarsRows = document.querySelectorAll('#http-variables-list-' + idx + ' .notify-var-row');
            for (const row of httpVarsRows) {
                const descInp = row.querySelector('.notify-var-desc-input');
                const desc = (descInp && descInp.value || '').trim();
                if (!desc) {
                    showToast(`Preencha todas as descrições de variáveis na Requisição ${idx + 1}.`, 'error');
                    return false;
                }
            }
        }
    }

    return true;
}

function traduzirErroJson(msg) {
    if (!msg || typeof msg !== 'string') return 'Verifique a sintaxe do JSON.';
    let m = msg
        .replace(/Expected double-quoted property name in JSON at position (\d+)(\s*\(line (\d+) column (\d+)\))?/gi, (_, pos, __, lin, col) => col ? `Esperado nome de propriedade entre aspas duplas na posição ${pos} (linha ${lin}, coluna ${col})` : `Esperado nome de propriedade entre aspas duplas na posição ${pos}`)
        .replace(/Unexpected token .* in JSON at position (\d+)(\s*\(line (\d+) column (\d+)\))?/gi, (_, pos, __, lin, col) => col ? `Token inesperado na posição ${pos} (linha ${lin}, coluna ${col})` : `Token inesperado na posição ${pos}`)
        .replace(/Unexpected end of JSON input/gi, 'Fim inesperado do JSON')
        .replace(/Unexpected number in JSON at position (\d+)/gi, 'Numero inesperado na posição $1')
        .replace(/Unexpected string in JSON at position (\d+)/gi, 'Texto inesperado na posição $1')
        .replace(/Unexpected character in JSON at position (\d+)/gi, 'Caractere inesperado na posição $1')
        .replace(/\(line (\d+) column (\d+)\)/gi, '(linha $1, coluna $2)');
    return m;
}

function validateHttpBodyJson(idx) {
    if (typeof idx !== 'number' && idx !== 0) idx = 0;
    const ta = document.getElementById('textarea-http-body-' + idx);
    const errEl = document.getElementById('http-body-json-error-' + idx);
    if (!ta || !errEl) return;
    const texto = (ta.value || '').trim();
    if (texto === '') {
        errEl.classList.add('hidden');
        errEl.textContent = '';
        ta.classList.remove('json-invalid');
        return;
    }
    try {
        const paraValidar = texto.replace(/\[[^\]]*\]/g, '__VAR__');
        JSON.parse(paraValidar);
        errEl.classList.add('hidden');
        errEl.textContent = '';
        ta.classList.remove('json-invalid');
    } catch (e) {
        errEl.classList.remove('hidden');
        errEl.textContent = 'JSON inválido. ' + traduzirErroJson(e.message);
        ta.classList.add('json-invalid');
    }
}

function parseVariablesHttp(idx) {
    if (typeof idx !== 'number' && idx !== 0) idx = 0;
    const urlInput = document.getElementById('input-http-url-' + idx);
    const bodyTa = document.getElementById('textarea-http-body-' + idx);
    const area = document.getElementById('http-variables-area-' + idx);
    const list = document.getElementById('http-variables-list-' + idx);
    const testVarsEl = document.getElementById('http-test-vars-' + idx);
    if (!list || !area) return;
    let texto = (urlInput && urlInput.value) || '';
    const qlist = document.getElementById('http-query-list-' + idx);
    const hlist = document.getElementById('http-headers-list-' + idx);
    if (qlist) qlist.querySelectorAll('input[data-param="value"]').forEach(inp => { texto += ' ' + (inp.value || ''); });
    if (hlist) hlist.querySelectorAll('input[data-param="value"]').forEach(inp => { texto += ' ' + (inp.value || ''); });
    texto += ' ' + ((bodyTa && bodyTa.value) || '');
    const vars = texto.match(/\[([^\]]+)\]/g);
    const unicas = vars ? [...new Set(vars.map(v => v.replace(/^\[|\]$/g, '')))].filter(Boolean) : [];
    list.innerHTML = '';
    if (testVarsEl) testVarsEl.innerHTML = '';
    if (unicas.length === 0) {
        area.classList.add('hidden');
        return;
    }
    area.classList.remove('hidden');
    unicas.forEach(nome => {
        const row = document.createElement('div');
        row.className = 'notify-var-row';
        row.innerHTML = `
            <span class="notify-var-tag">[${nome}]</span>
            <input type="text" class="notify-var-desc-input" data-var="${nome}" placeholder="Descricao para o agente coletar esta informacao">
        `;
        list.appendChild(row);
        if (testVarsEl) {
            const testRow = document.createElement('div');
            testRow.className = 'notify-var-row';
            testRow.innerHTML = `
                <span class="notify-var-tag">[${nome}]</span>
                <input type="text" class="notify-var-desc-input" data-var-test="${nome}" placeholder="Valor para teste">
            `;
            testVarsEl.appendChild(testRow);
        }
    });
}

function substituirVariaveis(texto, valores) {
    if (!texto) return texto;
    return String(texto).replace(/\[([^\]]+)\]/g, (_, nome) => (valores[nome] != null && valores[nome] !== '' ? String(valores[nome]) : '[' + nome + ']'));
}

async function enviarTesteHttp(idx) {
    if (typeof idx !== 'number' && idx !== 0) idx = 0;
    const statusEl = document.getElementById('http-test-status-' + idx);
    const bodyEl = document.getElementById('http-test-body-' + idx);
    const errorEl = document.getElementById('http-test-error-' + idx);
    const responseEl = document.getElementById('http-test-response-' + idx);
    const testVarsEl = document.getElementById('http-test-vars-' + idx);
    const btn = responseEl && responseEl.querySelector('button.http-curl-apply');
    if (!responseEl || !statusEl || !bodyEl) return;

    const valores = {};
    if (testVarsEl) testVarsEl.querySelectorAll('input[data-var-test]').forEach(inp => {
        const nome = inp.getAttribute('data-var-test');
        if (nome) valores[nome] = inp.value || '';
    });

    const method = (document.getElementById('select-http-method-' + idx) && document.getElementById('select-http-method-' + idx).value) || 'GET';
    let url = (document.getElementById('input-http-url-' + idx) && document.getElementById('input-http-url-' + idx).value) || '';
    url = substituirVariaveis(url, valores);

    const headers = {};
    if (document.getElementById('toggle-http-headers-' + idx) && document.getElementById('toggle-http-headers-' + idx).checked) {
        const list = document.getElementById('http-headers-list-' + idx);
        if (list) list.querySelectorAll('.http-param-row').forEach(row => {
            const nameInp = row.querySelector('input[data-param="name"]');
            const valueInp = row.querySelector('input[data-param="value"]');
            if (nameInp && valueInp && nameInp.value.trim()) headers[nameInp.value.trim()] = substituirVariaveis(valueInp.value, valores);
        });
    }

    let body = null;
    let bodyStr = '';
    if (document.getElementById('toggle-http-body-' + idx) && document.getElementById('toggle-http-body-' + idx).checked) {
        const ta = document.getElementById('textarea-http-body-' + idx);
        if (ta && ta.value.trim()) {
            bodyStr = substituirVariaveis(ta.value.trim(), valores);
            body = bodyStr;
            if (!headers['Content-Type'] && /^\s*[\{\[]/.test(bodyStr)) headers['Content-Type'] = 'application/json';
        }
    }

    const queryParams = [];
    if (document.getElementById('toggle-http-query-' + idx) && document.getElementById('toggle-http-query-' + idx).checked) {
        const list = document.getElementById('http-query-list-' + idx);
        if (list) list.querySelectorAll('.http-param-row').forEach(row => {
            const nameInp = row.querySelector('input[data-param="name"]');
            const valueInp = row.querySelector('input[data-param="value"]');
            if (nameInp && valueInp && nameInp.value.trim()) queryParams.push({ name: nameInp.value.trim(), value: substituirVariaveis(valueInp.value, valores) });
        });
    }
    if (queryParams.length > 0) {
        const sep = url.indexOf('?') !== -1 ? '&' : '?';
        url += sep + queryParams.map(p => encodeURIComponent(p.name) + '=' + encodeURIComponent(p.value)).join('&');
    }

    responseEl.classList.remove('hidden');
    errorEl.classList.add('hidden');
    statusEl.textContent = 'Enviando...';
    statusEl.className = 'http-test-status';
    bodyEl.textContent = '';
    if (btn) btn.disabled = true;

    try {
        const opts = { method, headers };
        if (body && !['GET', 'HEAD'].includes(method)) opts.body = body;
        const res = await fetch(url, opts);
        statusEl.textContent = res.status + ' ' + (res.statusText || '');
        statusEl.className = 'http-test-status ' + (res.ok ? 'ok' : 'err');
        const text = await res.text();
        try {
            bodyEl.textContent = JSON.stringify(JSON.parse(text), null, 2);
        } catch (_) {
            bodyEl.textContent = text || '(vazio)';
        }
    } catch (err) {
        statusEl.textContent = 'Erro na requisição';
        statusEl.className = 'http-test-status err';
        bodyEl.textContent = '';
        errorEl.classList.remove('hidden');
        errorEl.textContent = err.message || 'Verifique a URL (CORS pode bloquear requisições para outros domínios).';
    }
    if (btn) btn.disabled = false;
}

function toggleInput(canal, idx) {
    if (typeof idx !== 'number' && idx !== 0) idx = 0;
    const chkId = canal === 'whatsapp' ? 'check-whatsapp-' + idx : 'check-email-' + idx;
    const chk = document.getElementById(chkId);
    if (canal === 'whatsapp') {
        const list = document.getElementById('whatsapp-list-' + idx);
        if (list) list.querySelectorAll('.notify-whatsapp-input').forEach(function(inp) { inp.disabled = !(chk && chk.checked); });
        const addBtn = document.getElementById('btn-add-whatsapp-' + idx);
        if (addBtn) addBtn.disabled = !(chk && chk.checked);
        if (chk && chk.checked) {
            const waList = document.getElementById('whatsapp-list-' + idx);
            if (waList && waList.querySelectorAll('.notify-whatsapp-row').length === 0) initWhatsappList(idx, ['']);
        }
        return;
    }
    if (canal === 'email') {
        if (chk && chk.checked && !smtpNotificacaoEstaDisponivel()) {
            chk.checked = false;
            showToast('Notificação por e-mail requer SMTP configurado no sistema.', 'error');
            aplicarDisponibilidadeEmailNotify();
            return;
        }
        const list = document.getElementById('email-list-' + idx);
        if (list) list.querySelectorAll('.notify-email-input').forEach(function(inp) { inp.disabled = !(chk && chk.checked); });
        const addBtn = document.getElementById('btn-add-email-' + idx);
        if (addBtn) addBtn.disabled = !(chk && chk.checked);
        if (chk && chk.checked) {
            const emList = document.getElementById('email-list-' + idx);
            if (emList && emList.querySelectorAll('.notify-email-row').length === 0) initEmailList(idx, ['']);
        }
        return;
    }
}

function parseVariables(idx) {
    if (typeof idx !== 'number' && idx !== 0) idx = 0;
    const ta = document.getElementById('message-template-' + idx);
    const area = document.getElementById('variables-area-' + idx);
    const list = document.getElementById('variables-list-' + idx);
    if (!ta || !area || !list) return;
    const texto = ta.value || '';
    const vars = texto.match(/\[([^\]]+)\]/g);
    const unicas = vars ? [...new Set(vars.map(v => v.replace(/^\[|\]$/g, '')))].filter(Boolean) : [];
    list.innerHTML = '';
    if (unicas.length === 0) {
        area.classList.add('hidden');
        return;
    }
    area.classList.remove('hidden');
    unicas.forEach(nome => {
        const row = document.createElement('div');
        row.className = 'notify-var-row';
        row.innerHTML = `
            <span class="notify-var-tag">[${nome}]</span>
            <input type="text" class="notify-var-desc-input" data-var="${nome}" placeholder="Descricao para o agente coletar esta informacao">
        `;
        list.appendChild(row);
    });
}

// ===== FUNÇÕES DE COR DO AGENTE =====
function normalizarCorHex(cor) {
    if (!cor) return '#__HUB_COR__';
    let h = String(cor).trim();
    if (!h.startsWith('#')) h = '#' + h;
    if (/^#[0-9A-Fa-f]{6}$/.test(h)) return h.toLowerCase();
    return '#__HUB_COR__';
}

function atualizarCorAgente(cor, opts) {
    const hex = normalizarCorHex(cor);
    const avatar = document.getElementById('agenteAvatar');
    const colorInput = document.getElementById('corAgenteInput');
    const swatchPreview = document.getElementById('corAgenteSwatchPreview');
    if (avatar) {
        avatar.style.background = hex;
        const rgb = hexToRgb(hex);
        if (rgb) {
            avatar.style.boxShadow = `0 12px 32px rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, 0.25)`;
        }
    }
    if (colorInput && !(opts && opts.skipInput)) colorInput.value = hex;
    if (swatchPreview) swatchPreview.style.background = hex;
    document.querySelectorAll('.wz-color-preset').forEach(function(btn) {
        const preset = (btn.dataset.color || '').toLowerCase();
        btn.classList.toggle('is-active', preset === hex);
    });
}

function hexToRgb(hex) {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    return result ? {
        r: parseInt(result[1], 16),
        g: parseInt(result[2], 16),
        b: parseInt(result[3], 16)
    } : null;
}

// ===== FUNÇÕES DE PERGUNTAS E RESPOSTAS =====
async function removerPerguntaResposta(id) {
    // Função mantida para compatibilidade, mas nao faz mais nada
    // pois a funcionalidade de perguntas e respostas foi removida
    console.log('Função removerPerguntaResposta chamada, mas funcionalidade foi removida');
}

// ===== FUNÇÃO PARA EXCLUIR DOCUMENTO DO SERVIDOR =====
async function excluirDocumento(index, idDocumento) {
    const fileData = uploadedFiles[index];
    if (!fileData) {
        console.error('Documento nao encontrado no índice:', index);
        return;
    }

    // Obter idUnico do arquivo (pode estar em idUnico ou idDocumento)
    const idUnico = fileData.idUnico || idDocumento;
    if (!idUnico) {
        console.error('idUnico nao fornecido para exclusão');
        showToast('Erro: ID do documento nao encontrado', 'error');
        return;
        }

        const idAgente = agenteEditandoId;
        if (!idAgente) {
            // Se nao está editando, apenas remover da visualização sem excluir do servidor
            console.log('Agente nao está sendo editado, removendo apenas da visualização');
            uploadedFiles.splice(index, 1);
            renderUploadedFiles();
            showToast('Documento removido da lista. Para excluir do servidor, edite o agente.', 'info');
            return;
        }

    // Abrir modal de confirmação
    abrirModalExcluirConhecimento('arquivo', index, idUnico, fileData.name);
}

function renderConhecimentosLista() {
    // Função mantida para compatibilidade, mas nao faz mais nada
    // pois a seção "Conhecimentos Adicionados" foi removida
}

// ===== FUNÇÕES DE CARREGAMENTO DE CONEXÕES =====
function isConexaoApiOficialAgente(conn) {
    if (!conn) return false;
    const flag = conn.apiOficial ?? conn.ApiOficial;
    return flag === true || flag === 'true';
}

function conexaoValidaParaAgente(conn) {
    const nome = String(conn.NomeConexao || conn.nomeConexao || conn.name || '').trim();
    if (!nome) return false;
    if (isConexaoApiOficialAgente(conn)) return true;
    return !!(conn.instanceName || conn.instance_name);
}

function formatConexaoLabelAgente(conn) {
    const nome = String(conn.NomeConexao || conn.nomeConexao || conn.name || 'Sem nome').trim();
    const tel = String(conn.Telefone || '').trim();
    let label = nome;
    if (isConexaoApiOficialAgente(conn)) label += ' (API Oficial)';
    if (tel) label += ' — ' + tel;
    return label;
}

async function carregarConexoes() {
    try {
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
            throw new Error('ID do usuário nao encontrado');
        }

        const { data: rawConnectionsData, error: conexoesError } = await window.supabase
            .from('SAAS_Conexões')
            .select('id, "instanceName", "NomeConexao", "Apikey", "Telefone", "apiOficial"')
            .eq('contaId', contaId)
            .order('created_at', { ascending: false });

        if (conexoesError) {
            throw new Error(conexoesError.message || 'Erro ao carregar conexoes');
        }

        const rawConnections = Array.isArray(rawConnectionsData) ? rawConnectionsData : [];

        connections = rawConnections
            .filter(conexaoValidaParaAgente)
            .map(conn => ({
                ...conn,
                apikey: conn.Apikey || conn.apikey
            }));
    } catch (error) {
        console.error('Erro ao carregar conexoes:', error);
        
        // Verificar se é um erro de rede
        const isNetworkError = error instanceof TypeError && 
            (error.message.includes('Failed to fetch') || 
             error.message.includes('NetworkError') ||
             error.message.includes('ERR_NETWORK'));
        
        if (isNetworkError) {
            console.warn('Erro de rede ao carregar conexoes (pode ser temporário):', error);
        } else {
            showToast('Erro ao carregar conexoes', 'error');
        }
    }
    
    // Retornar Promise resolvida para permitir encadeamento
    return Promise.resolve();
}

// ===== FUNÇÕES DE CRM =====
window.crmEtapasListaCache = [];
window.crmConfigSalvaPendente = null;
const CRM_ETAPA_TIPOS = ['venda', 'perda', 'agendamento'];

function crmEtapaTipoLabel(tipo) {
    const labels = { venda: 'Venda', perda: 'Perda', agendamento: 'Agendamento' };
    return labels[tipo] || tipo;
}

function normalizarTipoEtapaCrm(tipoEtapa) {
    const tipoRaw = tipoEtapa != null ? String(tipoEtapa).trim() : '';
    return CRM_ETAPA_TIPOS.includes(tipoRaw) ? tipoRaw : null;
}

function escapeHtmlCrmAgente(str) {
    return String(str || '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');
}

function normalizarCrmDataSalvo(crmData) {
    if (!crmData || typeof crmData !== 'object') return null;
    if (Array.isArray(crmData.etapas)) {
        return {
            idCRM: crmData.idCRM || crmData.quadroId || null,
            idEtapaInicial: crmData.idEtapaInicial || crmData.idEtapa || crmData.etapaId || null,
            etapas: crmData.etapas
        };
    }
    const idEtapaInicial = crmData.idEtapaInicial || crmData.idEtapa || crmData.etapaId || null;
    const tarefasLegado = (crmData.tarefasPadrao || []).map(function(t) {
        return { tipo: 'fixa', descricao: t.descricao || '', data: t.data || null, concluida: false };
    });
    const aoEntrarLegado = {
        ativo: !!(crmData.observacaoPadrao || crmData.valorPadrao != null || tarefasLegado.length),
        descricao: crmData.observacaoPadrao || null,
        valor: crmData.valorPadrao != null ? crmData.valorPadrao : null,
        incluirResumoConversa: false,
        campos: [],
        tarefas: tarefasLegado
    };
    return {
        idCRM: crmData.idCRM || crmData.quadroId || null,
        idEtapaInicial: idEtapaInicial,
        etapas: idEtapaInicial ? [{ idEtapa: idEtapaInicial, gatilho: null, exemplosAtivar: null, exemplosNaoAtivar: null, aoEntrar: aoEntrarLegado }] : []
    };
}

function obterConfigEtapaSalva(crmConfig, idEtapa) {
    if (!crmConfig || !Array.isArray(crmConfig.etapas)) return null;
    return crmConfig.etapas.find(function(e) { return String(e.idEtapa) === String(idEtapa); }) || null;
}

async function carregarQuadrosCRM() {
    const quadroSelect = document.getElementById('crmQuadroSelect');
    if (!quadroSelect) return Promise.resolve();

    quadroSelect.innerHTML = '<option value="">Carregando quadros...</option>';

    try {
        let contaId;
        try {
            contaId = await obterUserIdComStatus();
        } catch (error) {
            if (error.message === 'STATUS_BLOQUEADO') return;
            throw error;
        }
        if (!contaId) throw new Error('ID do usuário nao encontrado');

        const { data: quadrosArray, error: quadrosError } = await window.supabase
            .from('SAAS_Quadros')
            .select('id, nome, descricao, cor, icone')
            .eq('contaId', contaId)
            .order('created_at', { ascending: false });

        if (quadrosError) {
            quadroSelect.innerHTML = '<option value="">Erro ao carregar quadros</option>';
            return Promise.resolve();
        }

        const data = Array.isArray(quadrosArray) ? quadrosArray : [];
        window.quadrosCRMCache = data;
        quadroSelect.innerHTML = '<option value="">Selecione um quadro</option>';
        data.forEach(function(quadro) {
            const option = document.createElement('option');
            option.value = quadro.id || quadro.idQuadro;
            option.textContent = quadro.nome || 'Sem nome';
            quadroSelect.appendChild(option);
        });
        if (data.length === 0) {
            quadroSelect.innerHTML = '<option value="">Nenhum quadro disponível</option>';
        }
        return Promise.resolve();
    } catch (error) {
        console.error('Erro ao carregar quadros CRM:', error);
        quadroSelect.innerHTML = '<option value="">Erro ao carregar quadros</option>';
        return Promise.resolve();
    }
}

function mostrarCrmPlaceholderEtapaInicial() {
    const configContainer = document.getElementById('crmEtapasConfigContainer');
    const hint = document.getElementById('crmHintMovimentacao');
    if (hint) hint.style.display = 'none';
    if (!configContainer) return;
    configContainer.innerHTML =
        '<div class="crm-config-placeholder" id="crmConfigPlaceholder">' +
        '<i class="fa-solid fa-route" aria-hidden="true"></i>' +
        '<p>Selecione a <strong>etapa inicial</strong> para configurar o card de entrada e as regras de movimentação.</p>' +
        '</div>';
}

async function onCrmQuadroChange() {
    const pending = window.crmConfigSalvaPendente;
    window.crmConfigSalvaPendente = null;
    await carregarEtapasCRM();
    mostrarCrmPlaceholderEtapaInicial();
    if (pending) {
        const normalizado = normalizarCrmDataSalvo(pending);
        const etapaInicialSelect = document.getElementById('crmEtapaInicialSelect');
        if (etapaInicialSelect && normalizado && normalizado.idEtapaInicial) {
            const existe = Array.from(etapaInicialSelect.options).some(function(o) {
                return String(o.value) === String(normalizado.idEtapaInicial);
            });
            if (existe) {
                etapaInicialSelect.value = String(normalizado.idEtapaInicial);
                renderCrmEtapasConfig(window.crmEtapasListaCache || [], normalizado);
            }
        }
    }
}

function onCrmEtapaInicialChange() {
    const etapaInicialId = document.getElementById('crmEtapaInicialSelect') &&
        document.getElementById('crmEtapaInicialSelect').value;
    if (!etapaInicialId) {
        mostrarCrmPlaceholderEtapaInicial();
        return;
    }
    const configAtual = coletarCRM();
    const crmConfig = (configAtual && configAtual.etapas && configAtual.etapas.length)
        ? configAtual
        : null;
    renderCrmEtapasConfig(window.crmEtapasListaCache || [], crmConfig);
}

async function carregarEtapasCRM() {
    const quadroSelect = document.getElementById('crmQuadroSelect');
    const etapaInicialSelect = document.getElementById('crmEtapaInicialSelect');

    if (!quadroSelect || !etapaInicialSelect) return;

    const quadroId = quadroSelect.value;

    if (!quadroId) {
        etapaInicialSelect.innerHTML = '<option value="">Selecione o quadro primeiro</option>';
        etapaInicialSelect.disabled = true;
        window.crmEtapasListaCache = [];
        return;
    }

    etapaInicialSelect.innerHTML = '<option value="">Carregando etapas...</option>';
    etapaInicialSelect.disabled = false;

    try {
        const { data: etapasData, error: etapasError } = await window.supabase
            .from('VW_SAAS_Etapas_Quadros')
            .select('"etapaId", "nomeEtapa", "ordemEtapa", "tipoEtapa"')
            .eq('quadroId', quadroId)
            .order('ordemEtapa', { ascending: true });

        if (etapasError) {
            etapaInicialSelect.innerHTML = '<option value="">Erro ao carregar etapas</option>';
            return;
        }

        const rawEtapas = Array.isArray(etapasData) ? etapasData : [];
        const etapasArray = rawEtapas.map(function(item, index) {
            return {
                id: item.etapaId || item.id,
                nome: item.nomeEtapa || item.nome || 'Sem nome',
                ordem: item.ordemEtapa != null ? item.ordemEtapa : (item.ordem || (index + 1)),
                tipoEtapa: normalizarTipoEtapaCrm(item.tipoEtapa)
            };
        }).sort(function(a, b) { return (a.ordem || 0) - (b.ordem || 0); });

        window.crmEtapasListaCache = etapasArray;

        etapaInicialSelect.innerHTML = '<option value="">Selecione a etapa inicial</option>';
        etapasArray.forEach(function(etapa) {
            const option = document.createElement('option');
            option.value = etapa.id;
            option.textContent = etapa.nome;
            etapaInicialSelect.appendChild(option);
        });
        if (etapasArray.length === 0) {
            etapaInicialSelect.innerHTML = '<option value="">Nenhuma etapa disponível</option>';
        } else {
            etapaInicialSelect.value = '';
        }
    } catch (error) {
        console.error('Erro ao carregar etapas CRM:', error);
        etapaInicialSelect.innerHTML = '<option value="">Erro ao carregar etapas</option>';
    }
}

function extrairDadosEntradaSalvos(aoEntrar) {
    if (!aoEntrar) {
        return { enviarObservacao: false, enviarValor: false, enviarTarefas: false, descricao: '', valorFormatado: '', tarefas: [] };
    }
    let descricao = aoEntrar.descricao || '';
    let valor = aoEntrar.valor;
    const tarefas = (aoEntrar.tarefas || []).filter(function(t) { return t.tipo !== 'ia'; });
    if (!descricao && !valor && aoEntrar.campos) {
        (aoEntrar.campos || []).forEach(function(c) {
            if (c.valorFixo && (c.tipo === 'texto' || !c.mapearValor)) descricao = c.valorFixo;
            if (c.tipo === 'valor' || c.mapearValor) valor = c.valorFixo != null ? c.valorFixo : valor;
        });
    }
    const valorFmt = valor != null ? formatarValor(String(Math.round(parseFloat(valor) * 100))) : '';
    return {
        enviarObservacao: !!(descricao && String(descricao).trim()),
        enviarValor: valor != null,
        enviarTarefas: tarefas.length > 0,
        descricao: descricao || '',
        valorFormatado: valorFmt,
        tarefas: tarefas
    };
}

function toggleCrmFlowNode(node) {
    if (!node) return;
    const flow = node.closest('.crm-flow');
    const willExpand = !node.classList.contains('expanded');
    if (flow) {
        flow.querySelectorAll('.crm-flow-node').forEach(function(n) { n.classList.remove('expanded'); });
    }
    if (willExpand) node.classList.add('expanded');
}

function toggleCrmEntradaCampo(chk) {
    if (!chk) return;
    const node = chk.closest('.crm-flow-node');
    const campo = chk.getAttribute('data-campo');
    if (!node || !campo) return;
    const box = node.querySelector('.crm-entrada-campo-' + campo);
    if (box) box.style.display = chk.checked ? '' : 'none';
}

function criarCrmFlowNodeHead(etapa, num, isEntrada, expanded) {
    const tipoEtapa = normalizarTipoEtapaCrm(etapa.tipoEtapa);
    const tipoTagHtml = tipoEtapa
        ? '<span class="crm-flow-tipo-tag crm-flow-tipo-tag--' + tipoEtapa + '">' +
            escapeHtmlCrmAgente(crmEtapaTipoLabel(tipoEtapa)) + '</span>'
        : '';
    return '<button type="button" class="crm-flow-node-head" onclick="toggleCrmFlowNode(this.closest(\'.crm-flow-node\'))">' +
        '<span class="crm-flow-node-num">' + num + '</span>' +
        '<span class="crm-flow-node-badge' + (isEntrada ? '' : ' hidden') + '">Início</span>' +
        tipoTagHtml +
        '<span class="crm-flow-node-name">' + escapeHtmlCrmAgente(etapa.nome) + '</span>' +
        '<i class="fa-solid fa-chevron-down crm-flow-node-chevron" aria-hidden="true"></i>' +
    '</button>';
}

function renderCrmFlowNodeEntrada(etapa, salva, flowEl, num, expanded) {
    const aoEntrar = (salva && salva.aoEntrar) || {};
    const dados = extrairDadosEntradaSalvos(aoEntrar);
    const step = document.createElement('div');
    step.className = 'crm-flow-step';
    if (num > 1) step.innerHTML = '<div class="crm-flow-connector" aria-hidden="true"></div>';
    const node = document.createElement('div');
    node.className = 'crm-flow-node crm-flow-node--entrada' + (expanded ? ' expanded' : '');
    node.dataset.etapaId = String(etapa.id);
    node.dataset.etapaOrdem = String(etapa.ordem || num);
    node.dataset.tipoEtapa = 'entrada';
    node.innerHTML =
        criarCrmFlowNodeHead(etapa, num, true, expanded) +
        '<div class="crm-flow-node-body">' +
            '<p class="crm-flow-hint">Card criado aqui no 1º contato. Ative o que deseja enviar:</p>' +
            '<div class="crm-flow-chips">' +
                '<label class="crm-flow-chip">' +
                    '<input type="checkbox" class="crm-entrada-toggle-obs" data-campo="obs" ' +
                        (dados.enviarObservacao ? 'checked' : '') + ' onchange="toggleCrmEntradaCampo(this)"> Observação' +
                '</label>' +
                '<label class="crm-flow-chip">' +
                    '<input type="checkbox" class="crm-entrada-toggle-valor" data-campo="valor" ' +
                        (dados.enviarValor ? 'checked' : '') + ' onchange="toggleCrmEntradaCampo(this)"> Valor' +
                '</label>' +
                '<label class="crm-flow-chip">' +
                    '<input type="checkbox" class="crm-entrada-toggle-tarefas" data-campo="tarefas" ' +
                        (dados.enviarTarefas ? 'checked' : '') + ' onchange="toggleCrmEntradaCampo(this)"> Tarefas' +
                '</label>' +
            '</div>' +
            '<div class="crm-entrada-campo crm-entrada-campo-obs" style="' + (dados.enviarObservacao ? '' : 'display:none;') + '">' +
                '<label class="crm-mini-label">Observação</label>' +
                '<textarea class="crm-mini-textarea crm-entrada-descricao" rows="2" placeholder="Ex: Lead do anúncio">' +
                    escapeHtmlCrmAgente(dados.descricao) + '</textarea>' +
            '</div>' +
            '<div class="crm-entrada-campo crm-entrada-campo-valor" style="' + (dados.enviarValor ? '' : 'display:none;') + '">' +
                '<label class="crm-mini-label">Valor</label>' +
                '<input type="text" class="crm-mini-input crm-entrada-valor" placeholder="R$ 0,00" value="' +
                    escapeHtmlCrmAgente(dados.valorFormatado) + '" oninput="formatarValorAgente(this)">' +
            '</div>' +
            '<div class="crm-entrada-campo crm-entrada-campo-tarefas" style="' + (dados.enviarTarefas ? '' : 'display:none;') + '">' +
                '<label class="crm-mini-label">Tarefas fixas</label>' +
                '<div class="crm-tarefas-fixas-list"></div>' +
                '<button type="button" class="crm-btn-add-sm" onclick="adicionarCrmTarefaFixa(this)">' +
                    '<i class="fa-solid fa-plus"></i> Tarefa' +
                '</button>' +
            '</div>' +
        '</div>';
    step.appendChild(node);
    flowEl.appendChild(step);
    const tarefasList = node.querySelector('.crm-tarefas-fixas-list');
    (dados.tarefas || []).forEach(function(t) {
        adicionarCrmTarefaFixa(null, t, tarefasList);
    });
}

function renderCrmFlowNodeMovimento(etapa, salva, flowEl, num, expanded) {
    const aoEntrar = (salva && salva.aoEntrar) || { ativo: false, incluirResumoConversa: false, campos: [], tarefas: [] };
    const step = document.createElement('div');
    step.className = 'crm-flow-step';
    if (num > 1) step.innerHTML = '<div class="crm-flow-connector" aria-hidden="true"></div>';
    const node = document.createElement('div');
    node.className = 'crm-flow-node' + (expanded ? ' expanded' : '');
    node.dataset.etapaId = String(etapa.id);
    node.dataset.etapaOrdem = String(etapa.ordem || num);
    node.dataset.tipoEtapa = 'movimento';
    node.innerHTML =
        criarCrmFlowNodeHead(etapa, num, false, expanded) +
        '<div class="crm-flow-node-body">' +
            '<label class="crm-mini-label">Gatilho</label>' +
            '<textarea class="crm-mini-textarea crm-gatilho-input" rows="2" placeholder="Quando mover para esta etapa">' +
                escapeHtmlCrmAgente((salva && salva.gatilho) || '') + '</textarea>' +
            '<div class="crm-mini-grid" style="margin-top:8px;">' +
                '<div>' +
                    '<label class="crm-mini-label">Ativa</label>' +
                    '<textarea class="crm-mini-textarea crm-exemplos-ativar" rows="2" placeholder="Um por linha">' +
                        escapeHtmlCrmAgente(((salva && salva.exemplosAtivar) || []).join('\n')) + '</textarea>' +
                '</div>' +
                '<div>' +
                    '<label class="crm-mini-label">Não ativa</label>' +
                    '<textarea class="crm-mini-textarea crm-exemplos-nao-ativar" rows="2" placeholder="Um por linha">' +
                        escapeHtmlCrmAgente(((salva && salva.exemplosNaoAtivar) || []).join('\n')) + '</textarea>' +
                '</div>' +
            '</div>' +
            '<div class="crm-flow-chips" style="margin-top:10px;">' +
                '<label class="crm-flow-chip">' +
                    '<input type="checkbox" class="crm-ao-entrar-toggle" ' + (aoEntrar.ativo ? 'checked' : '') +
                        ' onchange="toggleCrmAoEntrar(this)"> Registrar informações' +
                '</label>' +
            '</div>' +
            '<div class="crm-ao-entrar-box" style="' + (aoEntrar.ativo ? '' : 'display:none;') + '">' +
                '<div class="crm-flow-chips">' +
                    '<label class="crm-flow-chip">' +
                        '<input type="checkbox" class="crm-resumo-toggle" ' + (aoEntrar.incluirResumoConversa ? 'checked' : '') + '> Resumo' +
                    '</label>' +
                '</div>' +
                '<label class="crm-mini-label" style="margin-top:6px;">Campos (IA preenche)</label>' +
                '<div class="crm-campos-list"></div>' +
                '<button type="button" class="crm-btn-add-sm" onclick="adicionarCrmCampo(this)"><i class="fa-solid fa-plus"></i> Campo</button>' +
                '<label class="crm-mini-label" style="margin-top:8px;">Tarefas</label>' +
                '<div class="crm-tarefas-list"></div>' +
                '<button type="button" class="crm-btn-add-sm" onclick="adicionarCrmTarefa(this, null, null, true)">' +
                    '<i class="fa-solid fa-plus"></i> Tarefa' +
                '</button>' +
            '</div>' +
        '</div>';
    step.appendChild(node);
    flowEl.appendChild(step);
    const camposList = node.querySelector('.crm-campos-list');
    const tarefasList = node.querySelector('.crm-tarefas-list');
    (aoEntrar.campos || []).forEach(function(c) {
        adicionarCrmCampo(null, c, camposList);
    });
    (aoEntrar.tarefas || []).forEach(function(t) {
        adicionarCrmTarefa(null, t, tarefasList, true);
    });
}

function renderCrmEtapasConfig(etapasArray, crmConfig) {
    const configContainer = document.getElementById('crmEtapasConfigContainer');
    const hint = document.getElementById('crmHintMovimentacao');
    const etapaInicialId = document.getElementById('crmEtapaInicialSelect') &&
        document.getElementById('crmEtapaInicialSelect').value;

    if (!configContainer) return;

    if (!etapaInicialId) {
        mostrarCrmPlaceholderEtapaInicial();
        return;
    }

    if (!etapasArray || !etapasArray.length) {
        configContainer.innerHTML = '<p class="crm-hint-box">Nenhuma etapa neste quadro.</p>';
        if (hint) hint.style.display = 'none';
        return;
    }

    configContainer.innerHTML = '';
    if (hint) hint.style.display = '';

    const flow = document.createElement('div');
    flow.className = 'crm-flow';
    configContainer.appendChild(flow);

    const ordenadas = etapasArray.slice().sort(function(a, b) { return (a.ordem || 0) - (b.ordem || 0); });
    let num = 0;
    let expandedSet = false;

    ordenadas.forEach(function(etapa) {
        num++;
        const isEntrada = String(etapa.id) === String(etapaInicialId);
        const salva = obterConfigEtapaSalva(crmConfig, etapa.id);
        const expand = !expandedSet && isEntrada;
        if (expand) expandedSet = true;

        if (isEntrada) {
            renderCrmFlowNodeEntrada(etapa, salva, flow, num, expand);
        } else {
            renderCrmFlowNodeMovimento(etapa, salva, flow, num, false);
        }
    });

    if (!expandedSet && ordenadas.length) {
        const firstNode = flow.querySelector('.crm-flow-node');
        if (firstNode) firstNode.classList.add('expanded');
    }
}

function toggleCrmAoEntrar(chk) {
    const box = chk && chk.closest('.crm-flow-node') && chk.closest('.crm-flow-node').querySelector('.crm-ao-entrar-box');
    if (box) box.style.display = chk.checked ? '' : 'none';
}

function adicionarCrmTarefaFixa(btnOrList, dados, tarefasListOverride) {
    let tarefasList = tarefasListOverride;
    if (!tarefasList && btnOrList) {
        const wrap = btnOrList.closest ? btnOrList.closest('.crm-entrada-campo-tarefas') : null;
        tarefasList = wrap && wrap.querySelector('.crm-tarefas-fixas-list');
    }
    if (!tarefasList) return;
    const d = dados || {};
    const row = document.createElement('div');
    row.className = 'crm-tarefa-fixa-row';
    row.innerHTML =
        '<input type="text" class="crm-mini-input crm-tarefa-descricao" placeholder="Descrição" value="' +
            escapeHtmlCrmAgente(d.descricao || '') + '">' +
        '<input type="date" class="crm-mini-input crm-tarefa-data" value="' + escapeHtmlCrmAgente(d.data || '') + '">' +
        '<button type="button" class="crm-btn-remove" onclick="this.parentElement.remove()" title="Remover">' +
            '<i class="fa-solid fa-xmark"></i></button>';
    tarefasList.appendChild(row);
}

function adicionarCrmCampo(btnOrList, dados, camposListOverride) {
    let camposList = camposListOverride;
    if (!camposList && btnOrList) {
        const wrap = btnOrList.closest ? btnOrList.closest('.crm-ao-entrar-box') : null;
        camposList = wrap && wrap.querySelector('.crm-campos-list');
    }
    if (!camposList) return;
    const d = dados || {};
    const row = document.createElement('div');
    row.className = 'crm-campo-row';
    row.innerHTML =
        '<input type="text" class="crm-mini-input crm-campo-rotulo" placeholder="Ex: Objeção" value="' + escapeHtmlCrmAgente(d.rotulo || '') + '">' +
        '<select class="crm-mini-input crm-campo-tipo" style="max-width:100px;flex:0 0 auto;">' +
            '<option value="texto"' + (d.tipo === 'texto' || !d.tipo ? ' selected' : '') + '>Texto</option>' +
            '<option value="valor"' + (d.tipo === 'valor' || d.mapearValor ? ' selected' : '') + '>Valor</option>' +
        '</select>' +
        '<button type="button" class="crm-btn-remove" onclick="this.parentElement.remove()" title="Remover"><i class="fa-solid fa-xmark"></i></button>';
    camposList.appendChild(row);
}

function adicionarCrmTarefa(btnOrList, dados, tarefasListOverride, allowIa) {
    let tarefasList = tarefasListOverride;
    if (!tarefasList && btnOrList) {
        const wrap = btnOrList.closest ? btnOrList.closest('.crm-ao-entrar-box') : null;
        tarefasList = wrap && wrap.querySelector('.crm-tarefas-list');
    }
    if (!tarefasList) return;
    const d = dados || {};
    const tipo = allowIa && d.tipo === 'ia' ? 'ia' : 'fixa';
    const row = document.createElement('div');
    row.className = 'crm-tarefa-row' + (tipo === 'ia' ? ' tipo-ia' : '');
    const tipoSelectHtml = allowIa
        ? '<select class="crm-mini-input crm-tarefa-tipo" style="max-width:72px;flex:0 0 auto;" onchange="toggleCrmTarefaTipo(this)">' +
            '<option value="fixa"' + (tipo === 'fixa' ? ' selected' : '') + '>Fixa</option>' +
            '<option value="ia"' + (tipo === 'ia' ? ' selected' : '') + '>IA</option>' +
          '</select>'
        : '';
    const iaFieldsHtml = allowIa
        ? '<div class="crm-tarefa-ia-fields">' +
            '<textarea class="crm-mini-textarea crm-tarefa-quando" rows="2" placeholder="Quando criar">' + escapeHtmlCrmAgente(d.quandoCriar || '') + '</textarea>' +
            '<textarea class="crm-mini-textarea crm-tarefa-instrucao" rows="2" placeholder="Instrução IA">' + escapeHtmlCrmAgente(d.instrucao || '') + '</textarea>' +
          '</div>'
        : '';
    row.innerHTML =
        tipoSelectHtml +
        '<input type="text" class="crm-mini-input crm-tarefa-descricao" placeholder="Descrição" value="' + escapeHtmlCrmAgente(d.descricao || '') + '">' +
        '<input type="date" class="crm-mini-input crm-tarefa-data" style="max-width:130px;flex:0 0 auto;" value="' + escapeHtmlCrmAgente(d.data || '') + '">' +
        '<button type="button" class="crm-btn-remove" onclick="this.parentElement.remove()" title="Remover"><i class="fa-solid fa-xmark"></i></button>' +
        iaFieldsHtml;
    tarefasList.appendChild(row);
}

function toggleCrmTarefaTipo(sel) {
    const row = sel && sel.closest('.crm-tarefa-row');
    if (!row) return;
    row.classList.toggle('tipo-ia', sel.value === 'ia');
}

function parseLinhasCrm(texto) {
    if (!texto || !String(texto).trim()) return null;
    const linhas = String(texto).split(/\r?\n/).map(function(s) { return s.trim(); }).filter(Boolean);
    return linhas.length ? linhas : null;
}

function coletarCrmEntrada(el) {
    const enviarObs = !!(el.querySelector('.crm-entrada-toggle-obs') && el.querySelector('.crm-entrada-toggle-obs').checked);
    const enviarValor = !!(el.querySelector('.crm-entrada-toggle-valor') && el.querySelector('.crm-entrada-toggle-valor').checked);
    const enviarTarefas = !!(el.querySelector('.crm-entrada-toggle-tarefas') && el.querySelector('.crm-entrada-toggle-tarefas').checked);
    const descricao = enviarObs
        ? (el.querySelector('.crm-entrada-descricao') && el.querySelector('.crm-entrada-descricao').value || '').trim()
        : '';
    const valorFmt = enviarValor
        ? (el.querySelector('.crm-entrada-valor') && el.querySelector('.crm-entrada-valor').value || '').trim()
        : '';
    const valor = valorFmt ? valorParaNumero(valorFmt) : null;
    const tarefas = [];
    if (enviarTarefas) {
        el.querySelectorAll('.crm-tarefa-fixa-row').forEach(function(row) {
            const d = (row.querySelector('.crm-tarefa-descricao') && row.querySelector('.crm-tarefa-descricao').value || '').trim();
            const data = (row.querySelector('.crm-tarefa-data') && row.querySelector('.crm-tarefa-data').value) || null;
            if (d) tarefas.push({ tipo: 'fixa', descricao: d, data: data || null, concluida: false });
        });
    }
    const ativo = enviarObs || enviarValor || enviarTarefas;
    return {
        ativo: ativo,
        descricao: descricao || null,
        valor: valor,
        incluirResumoConversa: false,
        campos: [],
        tarefas: tarefas
    };
}

function coletarCrmAoEntrar(el) {
    const box = el.querySelector('.crm-ao-entrar-box');
    const ativo = !!(el.querySelector('.crm-ao-entrar-toggle') && el.querySelector('.crm-ao-entrar-toggle').checked);
    if (!ativo) return { ativo: false, incluirResumoConversa: false, campos: [], tarefas: [] };
    const campos = [];
    el.querySelectorAll('.crm-campo-row').forEach(function(row) {
        const rotulo = (row.querySelector('.crm-campo-rotulo') && row.querySelector('.crm-campo-rotulo').value || '').trim();
        const tipo = (row.querySelector('.crm-campo-tipo') && row.querySelector('.crm-campo-tipo').value) || 'texto';
        if (rotulo) {
            const c = { rotulo: rotulo, tipo: tipo };
            if (tipo === 'valor') c.mapearValor = true;
            campos.push(c);
        }
    });
    const tarefas = [];
    el.querySelectorAll('.crm-tarefa-row').forEach(function(row) {
        const tipo = (row.querySelector('.crm-tarefa-tipo') && row.querySelector('.crm-tarefa-tipo').value) || 'fixa';
        const descricao = (row.querySelector('.crm-tarefa-descricao') && row.querySelector('.crm-tarefa-descricao').value || '').trim();
        const data = (row.querySelector('.crm-tarefa-data') && row.querySelector('.crm-tarefa-data').value) || null;
        if (tipo === 'ia') {
            const quandoCriar = (row.querySelector('.crm-tarefa-quando') && row.querySelector('.crm-tarefa-quando').value || '').trim();
            const instrucao = (row.querySelector('.crm-tarefa-instrucao') && row.querySelector('.crm-tarefa-instrucao').value || '').trim();
            if (quandoCriar || instrucao) {
                tarefas.push({ tipo: 'ia', quandoCriar: quandoCriar || null, instrucao: instrucao || null, data: data || null });
            }
        } else if (descricao) {
            tarefas.push({ tipo: 'fixa', descricao: descricao, data: data || null, concluida: false });
        }
    });
    return {
        ativo: true,
        incluirResumoConversa: !!(el.querySelector('.crm-resumo-toggle') && el.querySelector('.crm-resumo-toggle').checked),
        campos: campos,
        tarefas: tarefas
    };
}

function construirInstrucoesCRM(crm) {
    if (!crm || !crm.idCRM) return '';
    const etapasMap = {};
    (window.crmEtapasListaCache || []).forEach(function(e) { etapasMap[String(e.id)] = e; });
    const linhas = [
        'FERRAMENTA: MOVER_CARD_CRM',
        'QUADRO_ID: ' + crm.idCRM,
        'ETAPA_INICIAL_ID: ' + (crm.idEtapaInicial || ''),
        '',
        'REGRAS GERAIS:',
        '- Avalie o gatilho de TODAS as etapas (exceto a etapa atual) a cada mensagem relevante do lead',
        '- Se várias etapas tiverem gatilho atendido, mova para a etapa de MAIOR ordem (mais avançada no funil)',
        '- Só mova para etapas à frente da atual (ordem maior)',
        '- Na dúvida, NÃO mova',
        '- Uma movimentação por avaliação',
        '- Registre historicoCRM (movimentacao + informacoes) e append em observacoes',
        '',
        'ETAPAS:'
    ];
    (crm.etapas || []).forEach(function(et) {
        const info = etapasMap[String(et.idEtapa)] || {};
        const isEntrada = String(et.idEtapa) === String(crm.idEtapaInicial);
        linhas.push('');
        linhas.push('--- Etapa: ' + (info.nome || et.idEtapa) + ' (id: ' + et.idEtapa + ', ordem: ' + (info.ordem || '?') + ')' + (isEntrada ? ' [ENTRADA]' : '') + ' ---');
        if (!isEntrada && et.gatilho) {
            linhas.push('GATILHO: ' + et.gatilho);
            if (et.exemplosAtivar && et.exemplosAtivar.length) {
                linhas.push('EXEMPLOS ATIVAR:');
                et.exemplosAtivar.forEach(function(ex) { linhas.push('- ' + ex); });
            }
            if (et.exemplosNaoAtivar && et.exemplosNaoAtivar.length) {
                linhas.push('EXEMPLOS NAO ATIVAR:');
                et.exemplosNaoAtivar.forEach(function(ex) { linhas.push('- ' + ex); });
            }
        }
        if (isEntrada && et.aoEntrar && et.aoEntrar.ativo) {
            linhas.push('AO CRIAR CARD (entrada):');
            if (et.aoEntrar.descricao) linhas.push('- Descricao/observacao: ' + et.aoEntrar.descricao);
            if (et.aoEntrar.valor != null) linhas.push('- Valor inicial: ' + et.aoEntrar.valor);
            if (et.aoEntrar.tarefas && et.aoEntrar.tarefas.length) {
                et.aoEntrar.tarefas.forEach(function(t) {
                    linhas.push('- Tarefa fixa: ' + (t.descricao || '-'));
                });
            }
        } else if (!isEntrada && et.aoEntrar && et.aoEntrar.ativo) {
            linhas.push('AO ENTRAR: registrar informacoes');
            if (et.aoEntrar.incluirResumoConversa) linhas.push('- Incluir resumo objetivo da conversa (3-5 linhas)');
            if (et.aoEntrar.campos && et.aoEntrar.campos.length) {
                linhas.push('CAMPOS:');
                et.aoEntrar.campos.forEach(function(c) {
                    linhas.push('- ' + c.rotulo + ' (' + c.tipo + (c.mapearValor ? ', atualizar campo valor do card' : '') + ')');
                });
            }
            if (et.aoEntrar.tarefas && et.aoEntrar.tarefas.length) {
                linhas.push('TAREFAS:');
                et.aoEntrar.tarefas.forEach(function(t) {
                    if (t.tipo === 'ia') {
                        linhas.push('- [IA] Quando: ' + (t.quandoCriar || '-') + ' | Instrucao: ' + (t.instrucao || '-'));
                    } else {
                        linhas.push('- [Fixa] ' + (t.descricao || '-'));
                    }
                });
            }
        }
    });
    return linhas.join('\n');
}

function coletarCRM() {
    const quadroId = document.getElementById('crmQuadroSelect') && document.getElementById('crmQuadroSelect').value;
    const etapaInicialId = document.getElementById('crmEtapaInicialSelect') && document.getElementById('crmEtapaInicialSelect').value;
    if (!quadroId) return null;

    const etapas = [];
    document.querySelectorAll('.crm-flow-node').forEach(function(el) {
        const idEtapa = el.dataset.etapaId;
        const isEntrada = el.dataset.tipoEtapa === 'entrada';
        if (isEntrada) {
            etapas.push({
                idEtapa: parseInt(idEtapa, 10) || idEtapa,
                gatilho: null,
                exemplosAtivar: null,
                exemplosNaoAtivar: null,
                aoEntrar: coletarCrmEntrada(el)
            });
            return;
        }
        const gatilho = (el.querySelector('.crm-gatilho-input') && el.querySelector('.crm-gatilho-input').value || '').trim() || null;
        const exemplosAtivar = parseLinhasCrm(el.querySelector('.crm-exemplos-ativar') && el.querySelector('.crm-exemplos-ativar').value);
        const exemplosNaoAtivar = parseLinhasCrm(el.querySelector('.crm-exemplos-nao-ativar') && el.querySelector('.crm-exemplos-nao-ativar').value);
        etapas.push({
            idEtapa: parseInt(idEtapa, 10) || idEtapa,
            gatilho: gatilho,
            exemplosAtivar: exemplosAtivar,
            exemplosNaoAtivar: exemplosNaoAtivar,
            aoEntrar: coletarCrmAoEntrar(el)
        });
    });

    const crm = {
        idCRM: quadroId,
        idEtapaInicial: etapaInicialId || null,
        idEtapa: etapaInicialId || null,
        etapas: etapas
    };
    crm.instrucoes = construirInstrucoesCRM(crm);
    return crm;
}

function aplicarCrmConfigSalvo(crmConfig) {
    const normalizado = normalizarCrmDataSalvo(crmConfig);
    if (!normalizado) return;
    const etapaInicialSelect = document.getElementById('crmEtapaInicialSelect');
    if (etapaInicialSelect && normalizado.idEtapaInicial) {
        const existe = Array.from(etapaInicialSelect.options).some(function(o) { return String(o.value) === String(normalizado.idEtapaInicial); });
        if (existe) etapaInicialSelect.value = String(normalizado.idEtapaInicial);
    }
    renderCrmEtapasConfig(window.crmEtapasListaCache || [], normalizado);
}

function preencherCRMFromAgente(agenteData) {
    const crmData = agenteData && (agenteData.CRM || agenteData.crm);
    if (!crmData) return;
    window.crmConfigSalvaPendente = crmData;
    const crmQuadroSelect = document.getElementById('crmQuadroSelect');
    const crmQuadroId = crmData.idCRM || crmData.quadroId;
    if (crmQuadroSelect && crmQuadroId) {
        const quadroExiste = Array.from(crmQuadroSelect.options).some(function(o) { return String(o.value) === String(crmQuadroId); });
        if (quadroExiste) {
            crmQuadroSelect.value = String(crmQuadroId);
            onCrmQuadroChange();
        }
    }
}

// Formatar valor monetário
function formatarValorAgente(input) {
    const valor = input.value;
    const valorFormatado = formatarValor(valor);
    input.value = valorFormatado;
}

// Função para formatar valor (mesma da pagina crm-etapas)
function formatarValor(value) {
    // Remove tudo que nao é dígito
    const apenasNumeros = value.replace(/\D/g, '');
    
    if (apenasNumeros === '') return '';
    
    // Converte para numero e divide por 100 para ter centavos
    const valor = parseFloat(apenasNumeros) / 100;
    
    // Formata com vírgula para decimais e adiciona separador de milhares
    const valorFormatado = valor.toFixed(2).replace('.', ',');
    const partes = valorFormatado.split(',');
    partes[0] = partes[0].replace(/\B(?=(\d{3})+(?!\d))/g, '.');
    
    return 'R$ ' + partes.join(',');
}

// Converter valor formatado para numero
function valorParaNumero(valorFormatado) {
    if (!valorFormatado) return null;
    // Remove R$, espaços, pontos (separadores de milhares) e substitui vírgula por ponto
    const valor = valorFormatado.replace('R$', '').replace(/\s/g, '').replace(/\./g, '').replace(',', '.');
    return parseFloat(valor) || null;
}

// ===== MAPEAMENTO DE MODELOS =====
const modelosIA = {
    'gpt-5-nano': {
        nome: 'GPT-5 nano',
        descricao: 'Modelo mais leve e econômico do GPT-5',
        consumo: '0.20x',
        multiplicador: 0.20,
        minCreditos: 1
    },
    'gpt-5-mini': {
        nome: 'GPT-5 mini',
        descricao: 'Versao mais rápida e mais barata do GPT-5, para tarefas com escopo delimitado',
        consumo: '1.00x',
        multiplicador: 1.00,
        minCreditos: 1
    },
    'gpt-5': {
        nome: 'GPT-5',
        descricao: 'O melhor modelo para tarefas agênticas e de programação — em qualquer setor',
        consumo: '5.00x',
        multiplicador: 5.00,
        minCreditos: 5
    },
    'gpt-6-luna': {
        nome: 'GPT-6 Luna',
        descricao: 'Modelo econômico da nova geração GPT-6, para atendimento do dia a dia',
        consumo: '0.40x',
        multiplicador: 0.40,
        minCreditos: 1
    },
    'gpt-6-sol': {
        nome: 'GPT-6 Sol',
        descricao: 'Modelo mais inteligente da nova geração GPT-6, para atendimentos complexos',
        consumo: '8.00x',
        multiplicador: 8.00,
        minCreditos: 8
    }
};

// ===== FUNÇÕES DE CRIATIVIDADE =====
document.getElementById('criatividadeSlider').addEventListener('input', function(e) {
    const value = parseFloat(e.target.value).toFixed(1);
    document.getElementById('criatividadeValue').textContent = value;
});

// ===== FUNÇÕES DE MODELO DE IA =====
document.getElementById('modeloIASelect').addEventListener('change', function(e) {
    const modeloId = e.target.value;
    const modeloExplanation = document.getElementById('modeloExplanation');
    const modeloFerramentasAviso = document.getElementById('modeloFerramentasAviso');
    
    if (modeloId && modelosIA[modeloId]) {
        const modelo = modelosIA[modeloId];
        modeloExplanation.innerHTML = `
            <div style="display: inline-block; margin-right: 10px;">${modelo.descricao}</div>
            <div class="consumo-tag" style="display: inline-block; margin-left: 0;">Consumo: ${modelo.consumo}</div>
        `;
        modeloExplanation.classList.add('show');
    } else {
        modeloExplanation.classList.remove('show');
        modeloExplanation.innerHTML = '';
    }
    if (modeloFerramentasAviso) {
        const naoAtivaFerramentas = (modeloId === 'gpt-5-nano');
        modeloFerramentasAviso.classList.toggle('hidden', !naoAtivaFerramentas);
    }
});

// ===== FUNÇÕES DE UPLOAD DE ARQUIVOS =====
function handleFileSelect(event) {
    const files = Array.from(event.target.files);
    files.forEach(file => {
        // Validar tipo de arquivo
        const validTypes = ['application/pdf', 'text/plain', 'text/csv'];
        const validExtensions = ['.pdf', '.txt', '.csv'];
        const fileExtension = '.' + file.name.split('.').pop().toLowerCase();
        
        if (!validExtensions.includes(fileExtension)) {
            showToast(`Arquivo ${file.name} nao é um formato válido (PDF, TXT ou CSV)`, 'error');
            return;
        }
        
        // Validar tamanho (10MB)
        if (file.size > 10 * 1024 * 1024) {
            showToast(`Arquivo ${file.name} excede o tamanho maximo de 10MB`, 'error');
            return;
        }
        
        // Gerar ID único para o documento
        const idUnico = 'doc_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
        
        // Adicionar arquivo à lista com ID único
        uploadedFiles.push({
            file: file,
            name: file.name,
            size: file.size,
            type: file.type,
            idUnico: idUnico
        });
    });
    
    renderUploadedFiles();
    event.target.value = ''; // Limpar input para permitir selecionar o mesmo arquivo novamente
}

function renderUploadedFiles() {
    const uploadedFilesList = document.getElementById('uploadedFilesList');
    
    if (uploadedFiles.length === 0) {
        if (uploadedFilesList) uploadedFilesList.classList.remove('show');
        return;
    }
    
    if (uploadedFilesList) {
        uploadedFilesList.classList.add('show');
        uploadedFilesList.innerHTML = '';
        
        uploadedFiles.forEach((fileData, index) => {
            const fileItem = document.createElement('div');
            fileItem.className = 'uploaded-file-item';
            
            const fileIcon = getFileIcon(fileData.type);
            const fileSize = formatFileSize(fileData.size);
            const badgeExiste = fileData.jaExiste ? '<span style="margin-left: 8px; padding: 2px 8px; background: rgba(__HUB_COR_RGB__, 0.2); color: #__HUB_COR__; border-radius: 4px; font-size: 0.75rem;">Ja existe</span>' : '';
            let botaoRemover = '';
            if (fileData.jaExiste && fileData.idDocumento) {
                // Documento existe no servidor - botao de excluir do servidor
                const idUnicoOuDoc = String(fileData.idUnico || fileData.idDocumento || '').replace(/'/g, "\\'");
                botaoRemover = `<button class="file-remove-btn" onclick="excluirDocumento(${index}, '${idUnicoOuDoc}')" style="padding: 8px; min-width: auto; width: 32px; height: 32px; display: flex; align-items: center; justify-content: center; flex-shrink: 0;" title="Excluir do servidor">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <polyline points="3,6 5,6 21,6"></polyline>
                        <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                        <line x1="10" y1="11" x2="10" y2="17"></line>
                        <line x1="14" y1="11" x2="14" y2="17"></line>
                    </svg>
                </button>`;
            } else if (!fileData.jaExiste) {
                // Documento novo - botao de remover local
                botaoRemover = `<button class="file-remove-btn" onclick="removerArquivo(${index})">Remover</button>`;
            }
            
            fileItem.innerHTML = `
                <div class="uploaded-file-info">
                    <svg class="file-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        ${fileIcon}
                    </svg>
                    <span class="file-name">${fileData.name}</span>
                    <span class="file-size">${fileSize}</span>
                    ${badgeExiste}
                </div>
                ${botaoRemover}
            `;
            
            uploadedFilesList.appendChild(fileItem);
        });
    }
    
    renderConhecimentosLista();
}

function getFileIcon(fileType) {
    if (fileType === 'application/pdf') {
        return '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14,2 14,8 20,8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line>';
    } else {
        return '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14,2 14,8 20,8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line>';
    }
}

// formatFileSize: declarada de novo mais abaixo (no script antigo já valia a última).

function removerArquivo(index) {
    uploadedFiles.splice(index, 1);
    renderUploadedFiles();
}

// ===== FUNÇÃO PARA ENVIAR ARQUIVOS DE CONHECIMENTO =====
async function enviarArquivosConhecimento(files, idAgente, contaId) {
    if (!files || files.length === 0) {
        console.log('Nenhum arquivo para enviar');
        return;
    }

    if (!idAgente || !contaId) {
        console.error('idAgente ou contaId nao fornecidos');
        throw new Error('idAgente ou contaId nao fornecidos');
    }

    const resultados = [];
    const erros = [];

    for (let i = 0; i < files.length; i++) {
        const fileData = files[i];
        const file = fileData.file || fileData;
        
        // Pular arquivos que ja existem no servidor
        if (fileData.jaExiste) {
            console.log(`Arquivo ${i + 1} (${fileData.name}) ja existe no servidor, pulando upload...`);
            continue;
        }
        
        if (!file) {
            console.warn(`Arquivo ${i + 1} nao encontrado, pulando...`);
            continue;
        }

        try {
            // Criar FormData com o arquivo
            const formData = new FormData();
            formData.append('data', file);
            formData.append('userId', contaId);
            formData.append('idAgente', idAgente);
            
            // Adicionar idUnico se existir
            if (fileData.idUnico) {
                formData.append('idUnico', fileData.idUnico);
            }

            console.log(`Enviando arquivo ${i + 1}/${files.length}: ${file.name}`, {
                fileName: file.name,
                fileSize: file.size,
                fileType: file.type,
                idAgente: idAgente,
                contaId: contaId
            });

            const response = await fetch('__HUB_BACK_URL__/agente-no-whatsapp', {
                method: 'POST',
                body: formData
            });

            if (!response.ok) {
                const errorText = await response.text();
                throw new Error(`Erro ao enviar arquivo ${file.name}: ${response.status} - ${errorText}`);
            }

            const responseData = await response.json();
            console.log(`✅ Arquivo ${file.name} enviado com sucesso:`, responseData);
            resultados.push({ arquivo: file.name, sucesso: true });

        } catch (error) {
            console.error(`❌ Erro ao enviar arquivo ${file.name}:`, error);
            erros.push({ arquivo: file.name, erro: error.message });
        }
    }

    // Log dos resultados
    if (resultados.length > 0) {
        console.log(`✅ ${resultados.length} arquivo(s) enviado(s) com sucesso`);
    }

    if (erros.length > 0) {
        console.error(`❌ ${erros.length} arquivo(s) falharam:`, erros);
        // Se houver erros, lançar exceção para ser tratada no catch
        throw new Error(`Falha ao enviar ${erros.length} arquivo(s)`);
    }

    return resultados;
}

function gerarIdUnicoProduto() {
    return 'prod_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
}

function montarPayloadProdutosAgente() {
    return agenteProdutos.map(function (p) {
        const midias = normalizarMidiasProduto(p).map(function (midia, indice) {
            const url = String(midia.url || '').trim();
            if (!url.startsWith('https://')) {
                throw new Error('Base64 ou URL temporária detectada no produto "' + (p.nome || '') + '".');
            }
            return {
                id: midia.id,
                tipo: midia.tipo,
                mime: midia.mime || '',
                nome: midia.nome || '',
                descricao: midia.descricao || '',
                tamanho: midia.tamanho || null,
                ordem: midia.ordem || (indice + 1),
                url: url
            };
        });
        const primeiraImagem = midias.find(function (midia) { return midia.tipo === 'imagem'; });
        return {
            id: p.id,
            idUnico: p.idUnico || null,
            nome: p.nome,
            descricao: p.descricao,
            valor: p.valor,
            foto: primeiraImagem ? primeiraImagem.url : null,
            midias: midias
        };
    });
}

async function persistirProdutosNoAgente(contaId) {
    if (!agenteEditandoId || !window.supabase) return;
    await garantirLinksProdutosAntesDeSalvar();
    const { error } = await window.supabase
        .from('SAAS_AgentesIA')
        .update({ produtos: montarPayloadProdutosAgente() })
        .eq('id', agenteEditandoId);
    if (error) throw new Error(error.message || 'Erro ao salvar produtos no agente');
}

function garantirIdUnicoProdutos() {
    agenteProdutos.forEach(function (p) {
        if (!p.idUnico) p.idUnico = gerarIdUnicoProduto();
    });
}

function normalizarPrecoProdutoRag(valor) {
    if (valor === null || valor === undefined || valor === '') return null;
    if (typeof valor === 'number') return Number.isFinite(valor) ? valor : null;
    let texto = String(valor).replace(/R\$/gi, '').replace(/\s/g, '');
    if (texto.includes(',')) texto = texto.replace(/\./g, '').replace(',', '.');
    const preco = Number(texto);
    return Number.isFinite(preco) ? preco : null;
}

function montarPayloadProdutoRag(produto, idAgente, contaId) {
    const idAgenteNumerico = Number(idAgente);
    if (!Number.isFinite(idAgenteNumerico)) throw new Error('ID numérico do agente inválido');

    const dadosProduto = {
        nome: produto.nome || '',
        descricao: produto.descricao || ''
    };
    const preco = normalizarPrecoProdutoRag(produto.valor);
    if (preco !== null) dadosProduto.preco = preco;

    const midias = normalizarMidiasProduto(produto).map(function (midia, indice) {
        const url = String(midia.url || '').trim();
        if (!url.startsWith('https://')) {
            throw new Error('A mídia ' + (indice + 1) + ' do produto precisa ter um link HTTPS final.');
        }
        const item = {
            id: midia.id || ('midia_' + (indice + 1)),
            tipo: midia.tipo === 'video' ? 'video' : 'imagem',
            url: url,
            ordem: midia.ordem || (indice + 1)
        };
        if (midia.mime) item.mimeType = midia.mime;
        if (midia.descricao) item.descricao = midia.descricao;
        if (midia.tamanho) item.tamanho = midia.tamanho;
        return item;
    });
    if (midias.length > 20) throw new Error('O produto possui mais de 20 mídias.');

    return {
        acao: 'inserirDocumento',
        userId: contaId,
        idAgente: idAgenteNumerico,
        idUnico: produto.idUnico,
        produto: dadosProduto,
        midias: midias
    };
}

async function excluirProdutosConhecimento(idsUnicos, idAgente, contaId) {
    if (!idsUnicos || !idsUnicos.length) return [];
    if (!contaId) throw new Error('ID da conta não fornecido para excluir o produto do RAG');
    const idAgenteNumerico = Number(idAgente);
    if (!Number.isFinite(idAgenteNumerico)) throw new Error('ID numérico do agente inválido para excluir o produto do RAG');

    const resultados = [];
    for (let i = 0; i < idsUnicos.length; i++) {
        const idUnico = idsUnicos[i];
        if (!idUnico) continue;
        const payload = {
            acao: 'excluirDocumento',
            userId: contaId,
            idAgente: idAgenteNumerico,
            idUnico: idUnico
        };
        const response = await fetch('__HUB_BACK_URL__/agente-no-whatsapp', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
        });
        const responseText = await response.text();
        if (!response.ok) {
            throw new Error('Erro ao excluir produto ' + idUnico + ' do RAG: ' + response.status + (responseText ? ' - ' + responseText.slice(0, 300) : ''));
        }
        let resposta = null;
        try { resposta = responseText ? JSON.parse(responseText) : null; } catch (_) { /* resposta sem JSON */ }
        resultados.push({ idUnico: idUnico, sucesso: true, resposta: resposta });
    }
    return resultados;
}

async function enviarProdutosConhecimento(produtos, idAgente, contaId, opcoes) {
    opcoes = opcoes || {};
    const idsRemovidos = opcoes.idsUnicosRemovidos || [];
    const forcar = !!opcoes.forcar;

    if (!idAgente || !contaId) {
        throw new Error('idAgente ou contaId nao fornecidos');
    }

    if (idsRemovidos.length) {
        await excluirProdutosConhecimento(idsRemovidos, idAgente, contaId);
    }

    if (!produtos || !produtos.length) return [];

    const resultados = [];
    const erros = [];

    for (let i = 0; i < produtos.length; i++) {
        const produto = produtos[i];
        if (!produto || !produto.nome) continue;
        if (!forcar && produto.ragSincronizado) continue;
        if (!produto.idUnico) produto.idUnico = gerarIdUnicoProduto();

        try {
            const payloadRag = montarPayloadProdutoRag(produto, idAgente, contaId);

            const response = await fetch('__HUB_BACK_URL__/agente-no-whatsapp', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payloadRag)
            });

            if (!response.ok) {
                const errorText = await response.text();
                throw new Error('Erro ao indexar produto ' + produto.nome + ': ' + response.status + ' - ' + errorText);
            }

            produto.ragSincronizado = true;
            const refLista = agenteProdutos.find(function (p) {
                return (p.idUnico && produto.idUnico && p.idUnico === produto.idUnico) ||
                    (p.id && produto.id && p.id === produto.id);
            });
            if (refLista) refLista.ragSincronizado = true;

            let resposta = null;
            try { resposta = await response.json(); } catch (_) { /* resposta sem JSON */ }
            resultados.push({ produto: produto.nome, sucesso: true, resposta: resposta });
        } catch (error) {
            console.error('Erro ao indexar produto no RAG:', produto.nome, error);
            erros.push({ produto: produto.nome, erro: error.message });
        }
    }

    if (erros.length) {
        throw new Error('Falha ao indexar ' + erros.length + ' produto(s) no RAG');
    }

    return resultados;
}

const fileUploadArea = document.getElementById('fileUploadArea');
if (fileUploadArea) {
    fileUploadArea.addEventListener('dragover', function(e) {
        e.preventDefault();
        e.stopPropagation();
        if (e.dataTransfer) e.dataTransfer.dropEffect = 'none';
    });
    fileUploadArea.addEventListener('drop', function(e) {
        e.preventDefault();
        e.stopPropagation();
    });
}

// ===== FUNÇÕES DE CRIAÇÃO =====
let agenteSalvandoEmAndamento = false;

function setBotoesSalvarAgenteEstado(loading, isEditing) {
    const btnConcluido = document.getElementById('btnWizardConcluido');
    const btnCriar = document.getElementById('btnCriarAgente');
    const btnEditSave = document.querySelector('.btn-edit-save');
    const labelLoading = isEditing ? 'Salvando...' : 'Criando...';
    const htmlLoading = '<div class="loading-spinner-small" aria-hidden="true"></div> ' + labelLoading;

    if (btnConcluido) {
        btnConcluido.disabled = !!loading;
        btnConcluido.innerHTML = loading
            ? htmlLoading
            : '<i class="fa-solid fa-check" aria-hidden="true"></i> Concluído';
    }
    if (btnCriar) {
        btnCriar.disabled = !!loading;
        btnCriar.innerHTML = loading
            ? htmlLoading
            : ('<i class="fa-solid fa-check" aria-hidden="true"></i> ' + (isEditing ? 'Salvar Agente' : 'Criar agente'));
    }
    if (btnEditSave) {
        btnEditSave.disabled = !!loading;
        btnEditSave.innerHTML = loading
            ? htmlLoading
            : '<i class="fa-solid fa-check"></i> Salvar Alterações';
    }
}

async function criarAgente() {
    if (agenteSalvandoEmAndamento) return;

    const nomeInput = document.getElementById('nomeAgenteInput');
    const corInput = document.getElementById('corAgenteInput');
    const instrucoesEditor = document.getElementById('instrucoesAgenteInput');
    const modeloIASelect = document.getElementById('modeloIASelect');
    const criatividadeSlider = document.getElementById('criatividadeSlider');
    const ouvirAudioSwitch = document.getElementById('ouvirAudioSwitch');
    const analisarImagensSwitch = document.getElementById('analisarImagensSwitch');
    const pausarAgenteAtendimentoSwitch = document.getElementById('pausarAgenteAtendimentoSwitch');
    const quantidadeMensagensHistoricoInput = document.getElementById('quantidadeMensagensHistoricoInput');
    const agruparMensagensSwitch = document.getElementById('agruparMensagensSwitch');
    const intervaloAgruparMensagensInput = document.getElementById('intervaloAgruparMensagensInput');

    const nome = nomeInput.value.trim();
    const cor = corInput ? corInput.value : '#__HUB_COR__';
    const instrucoesTextoBruto = obterTextoInstrucoesEditor(instrucoesEditor).trim();
    const modelo = modeloIASelect.value;
    const criatividade = parseFloat(criatividadeSlider.value);
    const ouvirAudio = ouvirAudioSwitch.checked;
    const analisarImagens = analisarImagensSwitch.checked;
    const aparecerDigitando = agenteAparecerDigitandoPersist;
    const pausarAtendimento = pausarAgenteAtendimentoSwitch ? pausarAgenteAtendimentoSwitch.checked : false;
    const quantidadeMensagensHistorico = quantidadeMensagensHistoricoInput ? parseInt(quantidadeMensagensHistoricoInput.value) || 20 : 20;
    const agruparMensagens = agruparMensagensSwitch ? agruparMensagensSwitch.checked : false;
    const intervaloAgruparMensagens = intervaloAgruparMensagensInput ? parseInt(intervaloAgruparMensagensInput.value) || 10 : 10;

    if (!nome) {
        showToast('Por favor, preencha o nome do agente.', 'error');
        return;
    }
    if (nome.length < 3) {
        showToast('O nome do agente deve ter no minimo 3 caracteres.', 'error');
        return;
    }
    if (!instrucoesTextoBruto) {
        showToast('Por favor, preencha as instruções do agente.', 'error');
        return;
    }
    if (instrucoesTextoBruto.length < 50) {
        showToast('As instruções do agente devem ter no minimo 50 caracteres.', 'error');
        return;
    }
    if (!modelo) {
        showToast('Por favor, selecione um modelo de IA.', 'error');
        return;
    }
    if (!validarFerramentasAtivas()) {
        return;
    }
    const midiaFollowupListas = (agenteFollowup && agenteFollowup.passos || []).concat(
        ((agenteFollowup && agenteFollowup.etapas) || []).reduce(function (acc, et) {
            return acc.concat(et.passos || []);
        }, [])
    );
    const midiaFollowupPendente = midiaFollowupListas.some(function (p) {
        return (p.itens || []).some(function (it) {
            return it && it.tipo === 'midia' && (it._uploading || (it.url && String(it.url).indexOf('blob:') === 0));
        });
    });
    if (midiaFollowupPendente) {
        showToast('Aguarde o upload da mídia do follow-up (ou escolha o arquivo de novo).', 'info');
        return;
    }

    const isEditing = agenteEditandoId !== null;
    if (!isEditing && window.limiteAgentesAtingido) {
        showToast('Nao e possivel criar agente: limite do plano atingido.', 'info');
        return;
    }

    const instrucoes = instrucoesTextoBruto;
    agenteSalvandoEmAndamento = true;
    setBotoesSalvarAgenteEstado(true, isEditing);

    try {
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

        const crmConfig = coletarCRM();
        const requisicaoHTTP = coletarRequisicaoHttp();

        await garantirLinksProdutosAntesDeSalvar();
        garantirIdUnicoProdutos();
        const produtosPayload = montarPayloadProdutosAgente();
        const arquivosParaEnviar = uploadedFiles.slice();
        const produtosParaRag = agenteProdutos.slice();
        const idsUnicosOriginaisSnap = produtosIdUnicosOriginais.slice();

        const agenteData = {
            contaId,
            nome,
            cor: cor || '#__HUB_COR__',
            conexaoId: null,
            instrucoes,
            modelo,
            criatividade,
            ouvirAudio: ouvirAudio || false,
            analisarImagens: analisarImagens || false,
            aparecerDigitando: aparecerDigitando || false,
            pausarAtendimento: pausarAtendimento || false,
            quantidadeMensagensHistorico: quantidadeMensagensHistorico,
            agruparMensagens: agruparMensagens || false,
            intervaloAgruparMensagens: intervaloAgruparMensagens || 10,
            conhecimento: arquivosParaEnviar.filter(f => f.name).map(f => ({
                    tipo: 'arquivo',
                    nome: f.name,
                    tamanho: f.size || 0,
                    idUnico: f.idUnico || null
                })),
            produtos: produtosPayload,
            CRM: crmConfig,
            abrirAtendimento: null,
            notificarHumano: null,
            requisicaoHTTP: requisicaoHTTP || null,
            followup: await montarPayloadFollowupAgente()
        };

        if (isEditing) {
            agenteData.idAgente = agenteEditandoId;
            const agentes = window.agentesData || [];
            const agenteEditando = agentes.find(a => (a.id == agenteEditandoId || a.idAgente == agenteEditandoId));
            const isActive = agenteEditando && agenteEditando.ativo !== undefined ? agenteEditando.ativo : true;
            agenteData.ativo = isActive === true || isActive === 'true' || isActive === 1;
        }

        const payload = {
            contaId,
            nome,
            cor: cor || '#__HUB_COR__',
            conexaoId: null,
            instrucoes,
            modelo,
            criatividade,
            ouvirAudio: ouvirAudio || false,
            analisarImagens: analisarImagens || false,
            aparecerDigitando: aparecerDigitando || false,
            pausarAtendimento: pausarAtendimento || false,
            qntMsgHistorico: quantidadeMensagensHistorico,
            agruparMensagens: agruparMensagens || false,
            intervaloEntreMensagens: intervaloAgruparMensagens || 10,
            conhecimento: agenteData.conhecimento,
            produtos: agenteData.produtos,
            CRM: agenteData.CRM,
            abrirAtendimento: agenteData.abrirAtendimento,
            notificarHumano: agenteData.notificarHumano,
            requisicaoHTTP: agenteData.requisicaoHTTP,
            followup: agenteData.followup
        };

        let idAgente;

        if (isEditing) {
            const { data: updateData, error: updateError } = await window.supabase
                .from('SAAS_AgentesIA')
                .update({
                    nome: payload.nome,
                    cor: payload.cor,
                    conexaoId: payload.conexaoId,
                    instrucoes: payload.instrucoes,
                    modelo: payload.modelo,
                    criatividade: payload.criatividade,
                    ouvirAudio: payload.ouvirAudio,
                    analisarImagens: payload.analisarImagens,
                    aparecerDigitando: payload.aparecerDigitando,
                    pausarAtendimento: payload.pausarAtendimento,
                    qntMsgHistorico: payload.qntMsgHistorico,
                    agruparMensagens: payload.agruparMensagens,
                    intervaloEntreMensagens: payload.intervaloEntreMensagens,
                    conhecimento: payload.conhecimento,
                    produtos: payload.produtos,
                    CRM: payload.CRM,
                    abrirAtendimento: payload.abrirAtendimento,
                    notificarHumano: payload.notificarHumano,
                    requisicaoHTTP: payload.requisicaoHTTP,
                    followup: payload.followup,
                    ativo: agenteData.ativo !== undefined ? agenteData.ativo : true
                })
                .eq('id', agenteEditandoId)
                .select('id')
                .maybeSingle();

            if (updateError) throw new Error(updateError.message || 'Erro ao editar agente');
            idAgente = updateData?.id ?? agenteEditandoId;
        } else {
            const { data: insertData, error: insertError } = await window.supabase
                .from('SAAS_AgentesIA')
                .insert({
                    contaId: contaId,
                    nome: payload.nome,
                    cor: payload.cor,
                    conexaoId: payload.conexaoId,
                    instrucoes: payload.instrucoes,
                    modelo: payload.modelo,
                    criatividade: payload.criatividade,
                    ouvirAudio: payload.ouvirAudio,
                    analisarImagens: payload.analisarImagens,
                    aparecerDigitando: payload.aparecerDigitando,
                    pausarAtendimento: payload.pausarAtendimento,
                    qntMsgHistorico: payload.qntMsgHistorico,
                    agruparMensagens: payload.agruparMensagens,
                    intervaloEntreMensagens: payload.intervaloEntreMensagens,
                    conhecimento: payload.conhecimento,
                    produtos: payload.produtos,
                    CRM: payload.CRM,
                    abrirAtendimento: payload.abrirAtendimento,
                    notificarHumano: payload.notificarHumano,
                    requisicaoHTTP: payload.requisicaoHTTP,
                    followup: payload.followup,
                    ativo: true
                })
                .select('id')
                .single();

            if (insertError) {
                if (insertError.code === 'PGRST116' || (insertError.message && insertError.message.toLowerCase().includes('limit'))) {
                    fecharModalCriarAgente();
                    setTimeout(() => showToast('Nao e possivel criar agente: limite do plano atingido.', 'info'), 100);
                    return;
                }
                throw new Error(insertError.message || 'Erro ao criar agente');
            }
            idAgente = insertData?.id;
        }

        try {
            await salvarRegrasAtivacaoAgente(idAgente, contaId);
        } catch (ativErr) {
            console.error('Erro ao salvar regras de ativação:', ativErr);
            showToast('Agente salvo, mas houve erro ao salvar regras de ativação.', 'error');
        }

        // Fecha na hora após persistir o agente; RAG/arquivos seguem em background.
        fecharModalCriarAgente();
        showToast(`Agente ${isEditing ? 'editado' : 'criado'} com sucesso!`, 'success');
        carregarAgentes();

        if (idAgente) {
            const idsUnicosAtuais = produtosPayload.map(function (p) { return p.idUnico; }).filter(Boolean);
            const idsUnicosRemovidos = isEditing
                ? idsUnicosOriginaisSnap.filter(function (id) { return id && idsUnicosAtuais.indexOf(id) === -1; })
                : [];
            const temProdutosPendentesRag = produtosParaRag.some(function (p) {
                return p && p.nome && !p.ragSincronizado;
            });
            const temArquivos = arquivosParaEnviar.length > 0;
            const temRag = temProdutosPendentesRag || idsUnicosRemovidos.length > 0;

            if (temArquivos || temRag) {
                (async function sincronizarPosSalvar() {
                    if (temArquivos) {
                        try {
                            await enviarArquivosConhecimento(arquivosParaEnviar, idAgente, contaId);
                        } catch (uploadError) {
                            console.error('Erro ao enviar arquivos de conhecimento:', uploadError);
                            showToast('Agente salvo, mas houve erro ao enviar alguns arquivos.', 'error');
                        }
                    }
                    if (temRag) {
                        try {
                            await enviarProdutosConhecimento(produtosParaRag, idAgente, contaId, { idsUnicosRemovidos: idsUnicosRemovidos });
                        } catch (prodRagError) {
                            console.error('Erro ao indexar produtos no RAG:', prodRagError);
                            showToast('Agente salvo, mas houve erro ao indexar alguns produtos no RAG.', 'error');
                        }
                    }
                })();
            }
        }
    } catch (error) {
        console.error(`Erro ao ${isEditing ? 'editar' : 'criar'} agente:`, error);
        showToast(`Erro ao ${isEditing ? 'editar' : 'criar'} agente. Tente novamente.`, 'error');
    } finally {
        agenteSalvandoEmAndamento = false;
        setBotoesSalvarAgenteEstado(false, isEditing);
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

// ===== FUNÇÕES DE RENDERIZAÇÃO DE AGENTES =====
function renderizarAgentes(agentes) {
    const agentesGrid = document.getElementById('agentesGrid');
    const emptyState = document.getElementById('emptyState');
    
    // Sempre mostrar o grid (mesmo sem agentes, terá o card de criar)
    agentesGrid.style.display = 'grid';
    emptyState.style.display = 'none';
    agentesGrid.innerHTML = '';
    
    // Renderizar agentes se existirem
    if (agentes && agentes.length > 0) {
        // Ordenar agentes por created_at (mais antigo primeiro)
        const agentesOrdenados = [...agentes].sort((a, b) => {
            const createdA = a.created_at || a.createdAt || a.created || a.id || 0;
            const createdB = b.created_at || b.createdAt || b.created || b.id || 0;
            
            // Se ambos são strings de data, converter para Date
            if (typeof createdA === 'string' && typeof createdB === 'string') {
                return new Date(createdA) - new Date(createdB);
            }
            
            // Se são numeros (IDs), ordenar do menor para o maior
            if (typeof createdA === 'number' && typeof createdB === 'number') {
                return createdA - createdB;
            }
            
            // Fallback: comparar como strings
            return String(createdA).localeCompare(String(createdB));
        });
        
        agentesOrdenados.forEach(agente => {
            const card = document.createElement('div');
            card.className = 'agente-card';
            card.dataset.agenteId = agente.id;
        
        // Ajustar campos conforme resposta da API
        let modeloNome = agente.modelo || 'Modelo desconhecido';
        if (typeof modelosIA !== 'undefined' && modelosIA[agente.modelo]) {
            modeloNome = modelosIA[agente.modelo].nome || modeloNome;
        }
        const isActive = agente.ativo !== undefined ? agente.ativo : true;
        
        const subtitulo = modeloNome;
        
        // Obter cor do agente ou usar cor padrao
        const corAgente = agente.cor || '#__HUB_COR__';
        
        // Converter cor hex para RGB para calcular sombra
        const hexToRgb = (hex) => {
            const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
            return result ? {
                r: parseInt(result[1], 16),
                g: parseInt(result[2], 16),
                b: parseInt(result[3], 16)
            } : null;
        };
        
        const rgb = hexToRgb(corAgente);
        const boxShadow = rgb ? `0 4px 12px rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, 0.3)` : '0 4px 12px rgba(__HUB_COR_RGB__, 0.3)';
        
        // Doc: conhecimento (arquivos+qa), instrucoesArquivos ou qntDocumentos
        let qntDoc = null;
        if (agente.conhecimento && Array.isArray(agente.conhecimento)) {
            qntDoc = agente.conhecimento.length;
        } else if (agente.instrucoesArquivos && Array.isArray(agente.instrucoesArquivos)) {
            qntDoc = agente.instrucoesArquivos.length;
        } else if (agente.qntDocumentos != null || agente.qnt_documentos != null) {
            qntDoc = agente.qntDocumentos ?? agente.qnt_documentos;
        }
        // Ferramentas: se abrirAtendimento, notificarHumano ou requisicaoHTTP tiver algum controle, conta 1 cada
        let qntFerramentas = 0;
        if (agente.ferramentas && Array.isArray(agente.ferramentas)) {
            qntFerramentas = agente.ferramentas.filter(f => f && f.ativo !== false).length;
        } else {
            const temControle = (x) => x && (x.ativo === true || x.ativo === 'true' || (x.itens && Array.isArray(x.itens) && x.itens.length > 0) || x.quandoAtivar != null || x.modeloMensagem || x.curl);
            const abr = agente.abrirAtendimento || agente.abrir_atendimento;
            const notif = agente.notificarHumano || agente.notificar_humano;
            const req = agente.requisicaoHTTP || agente.requisicao_http;
            if (temControle(abr)) qntFerramentas += 1;
            if (temControle(notif)) qntFerramentas += 1;
            if (temControle(req)) qntFerramentas += 1;
            if (qntFerramentas === 0) qntFerramentas = agente.qntFerramentas ?? agente.qnt_ferramentas ?? 0;
        }
        const dtCriado = agente.created_at || agente.createdAt || agente.created;
        let textoAtualizado = '—';
        if (dtCriado) {
            const d = new Date(dtCriado);
            if (!isNaN(d.getTime())) {
                const dia = String(d.getDate()).padStart(2, '0');
                const mes = String(d.getMonth() + 1).padStart(2, '0');
                const ano = d.getFullYear();
                textoAtualizado = `Criado em ${dia}/${mes}/${ano}`;
            }
        }
        
        card.innerHTML = `
            <div class="agente-card-header-section">
                <div class="agente-card-top">
                    <div class="agente-card-avatar-wrapper">
                        <div class="agente-card-icon" style="background: ${corAgente}; box-shadow: ${boxShadow};">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
                                <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
                                <path d="M12 15v.01"></path>
                                <circle cx="9" cy="18" r="1"></circle>
                                <circle cx="15" cy="18" r="1"></circle>
                                <path d="M8 11V7a4 4 0 0 1 8 0"></path>
                            </svg>
                        </div>
                        <div class="agente-card-info">
                            <div class="agente-card-nome" title="${escapeAttrValor(agente.nome || 'Sem nome')}">${escapeHtml(agente.nome || 'Sem nome')}</div>
                            <div class="agente-card-subtitle">${subtitulo}</div>
                        </div>
                    </div>
                    <div class="agente-card-switch-top">
                        <label class="switch">
                            <input type="checkbox" ${isActive ? 'checked' : ''} onchange="toggleAgenteAtivo('${agente.id}', this.checked)">
                            <span class="slider-switch"></span>
                        </label>
                    </div>
                </div>
                <div class="agente-card-tags">
                    <div class="agente-tag agente-tag-modelo">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="12" height="12">
                            <rect x="4" y="4" width="16" height="16" rx="2"></rect>
                            <path d="M9 9h6v6H9z"></path>
                        </svg>
                        ${modeloNome}
                    </div>
                    ${isActive ? `
                        <div class="agente-tag agente-tag-status">
                            <span class="agente-tag-dot-pulse">
                                <span class="agente-tag-dot-ping"></span>
                                <span class="agente-tag-dot"></span>
                            </span>
                            Online
                        </div>
                    ` : `
                        <div class="agente-tag agente-tag-status offline">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="12" height="12">
                                <circle cx="12" cy="12" r="10"></circle>
                                <line x1="15" y1="9" x2="9" y2="15"></line>
                                <line x1="9" y1="9" x2="15" y2="15"></line>
                            </svg>
                            Pausado
                        </div>
                    `}
                    ${(window.limiteAtingido === true) ? `
                        <div class="agente-tag agente-tag-sem-creditos">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="12" height="12">
                                <circle cx="12" cy="12" r="10"></circle>
                                <line x1="12" y1="8" x2="12" y2="12"></line>
                                <line x1="12" y1="16" x2="12.01" y2="16"></line>
                            </svg>
                            Pausado por falta de créditos
                        </div>
                    ` : ''}
                </div>
                <!-- Recursos: doc, ferramentas -->
                <div class="agente-card-resources">
                    <span class="agente-resource-item"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="14" height="14"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 9 9 8 9"/></svg> ${qntDoc == null ? '—' : qntDoc} doc</span>
                    <span class="agente-resource-item"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="14" height="14"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg> ${qntFerramentas} ferramentas</span>
                </div>
            </div>
            <div class="agente-card-footer">
                <span class="agente-card-footer-updated">${textoAtualizado}</span>
                <div class="agente-footer-actions">
                    <button class="agente-footer-icon" onclick="editarAgente('${agente.id}')" title="Configuracoes">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" width="16" height="16">
                            <circle cx="12" cy="12" r="3"></circle>
                            <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"></path>
                        </svg>
                    </button>
                    <button class="agente-footer-icon" data-agente-excluir-id="${agente.id || agente.idAgente}" data-agente-excluir-nome="${String(agente.nome || 'Sem nome').replace(/"/g, '&quot;')}" title="Excluir agente" style="color: #ef4444;">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" width="16" height="16">
                            <polyline points="3 6 5 6 21 6"></polyline>
                            <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                            <line x1="10" y1="11" x2="10" y2="17"></line>
                            <line x1="14" y1="11" x2="14" y2="17"></line>
                        </svg>
                    </button>
                </div>
            </div>
        `;
            
            agentesGrid.appendChild(card);
            
            // Adicionar event listener para o botao de excluir
            const btnExcluir = card.querySelector('[data-agente-excluir-id]');
            if (btnExcluir) {
                btnExcluir.addEventListener('click', function(e) {
                    e.stopPropagation();
                    const agenteId = this.getAttribute('data-agente-excluir-id');
                    const agenteNome = this.getAttribute('data-agente-excluir-nome') || 'este agente';
                    abrirModalExcluirAgente(agenteId, agenteNome);
                });
            }
        });
    }
    
    // Adicionar card de criar novo agente no final (sempre aparece)
    const criarCard = document.createElement('div');
    criarCard.className = 'agente-card agente-card-criar';
    criarCard.setAttribute('role', 'button');
    criarCard.setAttribute('tabindex', window.limiteAgentesAtingido ? '-1' : '0');
    criarCard.setAttribute('aria-disabled', window.limiteAgentesAtingido ? 'true' : 'false');
    if (window.limiteAgentesAtingido) {
        criarCard.classList.add('limite-atingido');
        criarCard.title = 'Limite de agentes do plano atingido';
    } else {
        criarCard.onclick = () => abrirModalCriarAgente();
    }
    const criarTitulo = window.limiteAgentesAtingido ? 'Limite atingido' : 'Novo agente';
    const criarDesc = window.limiteAgentesAtingido
        ? 'Voce atingiu o maximo de agentes<br>permitido pelo seu plano'
        : 'Configure um novo agente<br>de inteligência artificial';
    criarCard.innerHTML = `
        <div class="agente-card-criar-icon">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M12 5v14M5 12h14"></path>
            </svg>
        </div>
        <div class="agente-card-criar-title">${criarTitulo}</div>
        <div class="agente-card-criar-desc">${criarDesc}</div>
    `;
    agentesGrid.appendChild(criarCard);
}

// ===== FUNÇÕES DE TOGGLE DE AGENTE ATIVO =====
async function toggleAgenteAtivo(agenteId, ativo) {
    try {
        // Buscar o agente para obter o conexaoId
        let conexaoId = null;
        const agentesData = window.agentesData || [];
        const agente = agentesData.find(a => a.id == agenteId || a.idAgente == agenteId);
        
        if (agente) {
            conexaoId = agente.conexaoId || agente.conexao_id || agente.ConexaoId || null;
        }
        
        const { error: updateAtivoError } = await window.supabase
            .from('SAAS_AgentesIA')
            .update({ ativo: Boolean(ativo) })
            .eq('id', agenteId);

        if (updateAtivoError) {
            throw new Error(updateAtivoError.message || 'Erro ao alterar status do agente');
        }

        showToast(`Agente ${ativo ? 'ativado' : 'desativado'} com sucesso!`, 'success');
        
        // Atualizar o status do agente localmente sem recarregar todos os agentes
        const agenteIndex = agentesData.findIndex(a => a.id == agenteId || a.idAgente == agenteId);
        if (agenteIndex !== -1) {
            agentesData[agenteIndex].ativo = ativo;
            window.agentesData = agentesData;
            // Atualizar apenas o card do agente específico
            const card = document.querySelector(`[data-agente-id="${agenteId}"]`);
            if (card) {
                const switchInput = card.querySelector('.switch input');
                if (switchInput) {
                    switchInput.checked = ativo;
                }
                // Atualizar tag de status
                const statusTag = card.querySelector('.agente-tag-status');
                if (statusTag) {
                    if (ativo) {
                        statusTag.innerHTML = `
                            <span class="agente-tag-dot-pulse">
                                <span class="agente-tag-dot-ping"></span>
                                <span class="agente-tag-dot"></span>
                            </span>
                            Online
                        `;
                        statusTag.classList.remove('offline');
                    } else {
                        statusTag.innerHTML = `
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="12" height="12">
                                <circle cx="12" cy="12" r="10"></circle>
                                <line x1="15" y1="9" x2="9" y2="15"></line>
                                <line x1="9" y1="9" x2="15" y2="15"></line>
                            </svg>
                            Pausado
                        `;
                        statusTag.classList.add('offline');
                    }
                }
            }
        }
    } catch (error) {
        console.error('Erro ao alterar status do agente:', error);
        showToast('Erro ao alterar status do agente. Tente novamente.', 'error');
        // Reverter o switch em caso de erro
        const card = document.querySelector(`[data-agente-id="${agenteId}"]`);
        if (card) {
            const switchInput = card.querySelector('.switch input');
            if (switchInput) {
                switchInput.checked = !ativo;
            }
        }
    }
}

// ===== FUNÇÕES DO FOOTER DO CARD =====
function abrirAnalyticsAgente(agenteId) {
    // TODO: Implementar analytics do agente
    showToast('Funcionalidade de Analytics em desenvolvimento', 'info');
    console.log('Abrir analytics do agente:', agenteId);
}

let editarAgenteSeq = 0;

function abrirModalAgenteCarregando(nomeStub) {
    const modal = document.getElementById('criarAgenteModal');
    const mainContent = document.querySelector('.main-content');
    const topbarTitle = document.getElementById('wizardPageTopbarTitle');
    const loadTitle = document.getElementById('agenteModalLoadingTitle');
    const nome = (nomeStub && String(nomeStub).trim()) ? String(nomeStub).trim() : 'Agente';
    if (topbarTitle) topbarTitle.textContent = 'Editar: ' + nome;
    if (loadTitle) loadTitle.textContent = nome;
    if (modal) modal.classList.add('show');
    if (mainContent) mainContent.classList.add('wizard-aberto');
    setAgenteModalLoading(true);
}

async function editarAgente(agenteId) {
    const agentes = window.agentesData || [];
    const agenteDaLista = agentes.find(a => a.id == agenteId || a.idAgente == agenteId);
    if (!agenteDaLista) {
        console.error('Agente nao encontrado. ID buscado:', agenteId);
        showToast('Agente nao encontrado', 'error');
        return;
    }
    const seq = ++editarAgenteSeq;
    abrirModalAgenteCarregando(agenteDaLista.nome);
    try {
        const completo = await buscarAgenteCompleto(agenteId);
        if (seq !== editarAgenteSeq) return;
        if (!completo) {
            showToast('Agente nao encontrado', 'error');
            fecharModalCriarAgente();
            return;
        }
        mesclarAgenteNaLista(completo);
        abrirModalCriarAgente(normalizarDadosAgenteParaEdicao(completo));
    } catch (err) {
        if (seq !== editarAgenteSeq) return;
        console.error('Erro ao carregar agente:', err);
        showToast('Nao foi possivel carregar o agente', 'error');
        fecharModalCriarAgente();
    } finally {
        if (seq === editarAgenteSeq) setAgenteModalLoading(false);
    }
}

// ===== FUNÇÕES DE EXCLUSÃO DE AGENTE =====
let agenteExcluindoId = null;
let conhecimentoExcluindo = null; // { tipo: 'arquivo' | 'qa', index: number, idUnico: string, nome: string }

function abrirModalExcluirConhecimento(tipo, index, idUnico, nome) {
    conhecimentoExcluindo = { tipo: tipo, index: index, idUnico: idUnico, nome: nome || 'este conhecimento' };
    var elNome = document.getElementById('nomeExcluirConhecimento');
    if (elNome) elNome.textContent = nome || 'este conhecimento';
    var modal = document.getElementById('modalExcluirConhecimento');
    if (modal) modal.classList.add('show');
}

function fecharModalExcluirConhecimento() {
    var modal = document.getElementById('modalExcluirConhecimento');
    if (modal) modal.classList.remove('show');
    conhecimentoExcluindo = null;
}

async function confirmarExcluirConhecimento() {
    if (!conhecimentoExcluindo) {
        showToast('Erro: Nenhum conhecimento selecionado', 'error');
        return;
    }
    var btnConfirmar = document.getElementById('btnConfirmarExcluirConhecimento');
    var textoOriginal = btnConfirmar ? btnConfirmar.innerHTML : '';
    if (btnConfirmar) {
        btnConfirmar.disabled = true;
        btnConfirmar.innerHTML = '<div class="loading-spinner-small"></div> Excluindo...';
    }
    try {
        if (conhecimentoExcluindo.tipo === 'arquivo' && typeof conhecimentoExcluindo.index === 'number') {
            if (conhecimentoExcluindo.idUnico) {
                try {
                    var rpc = await window.supabase.rpc('f_excluir_conhecimento_por_idunico', { p_idunico: conhecimentoExcluindo.idUnico });
                    if (rpc.error) {
                        console.warn('Erro ao excluir conhecimento no Supabase:', rpc.error);
                        showToast(rpc.error.message || 'Nao foi possível excluir no servidor. Removido apenas da lista.', 'warning');
                    }
                } catch (e) {
                    console.warn('Chamada Supabase para excluir conhecimento:', e);
                    showToast('Erro ao excluir no servidor. Removido apenas da lista.', 'warning');
                }
            }
            uploadedFiles.splice(conhecimentoExcluindo.index, 1);
            renderUploadedFiles();
            showToast('Conhecimento removido com sucesso.', 'success');
        }
        fecharModalExcluirConhecimento();
    } catch (error) {
        console.error('Erro ao excluir conhecimento:', error);
        showToast('Erro ao excluir. Tente novamente.', 'error');
    } finally {
        if (btnConfirmar) {
            btnConfirmar.disabled = false;
            btnConfirmar.innerHTML = textoOriginal;
        }
    }
}

function abrirModalExcluirAgente(agenteId, nomeAgente) {
    agenteExcluindoId = agenteId;
    const modal = document.getElementById('modalExcluirAgente');
    const nomeAgenteElement = document.getElementById('nomeAgenteExcluir');
    
    if (nomeAgenteElement) {
        nomeAgenteElement.textContent = nomeAgente || 'este agente';
    }
    
    if (modal) {
        modal.classList.add('show');
    }
}

function fecharModalExcluirAgente() {
    const modal = document.getElementById('modalExcluirAgente');
    if (modal) {
        modal.classList.remove('show');
    }
    agenteExcluindoId = null;
}

async function confirmarExcluirAgente() {
    if (!agenteExcluindoId) {
        showToast('Erro: Agente nao identificado', 'error');
        return;
    }

    const btnConfirmar = document.getElementById('btnConfirmarExcluirAgente');
    const textoOriginal = btnConfirmar.innerHTML;
    
    // Desabilitar botao e mostrar loading
    btnConfirmar.disabled = true;
    btnConfirmar.innerHTML = `
        <div class="loading-spinner-small"></div>
        Excluindo...
    `;

    try {
        const { error: deleteAgenteError } = await window.supabase
            .from('SAAS_AgentesIA')
            .delete()
            .eq('id', agenteExcluindoId);

        if (deleteAgenteError) {
            throw new Error(deleteAgenteError.message || 'Erro ao excluir agente');
        }

        console.log('Agente excluído com sucesso (Supabase)');

        // Fechar modal
        fecharModalExcluirAgente();

        // Remover agente da lista local
        if (window.agentesData && Array.isArray(window.agentesData)) {
            window.agentesData = window.agentesData.filter(a => 
                String(a.id) !== String(agenteExcluindoId) && 
                String(a.idAgente) !== String(agenteExcluindoId)
            );
        }

        // Recarregar lista de agentes
        carregarAgentes();

        showToast('Agente excluído com sucesso!', 'success');
    } catch (error) {
        console.error('Erro ao excluir agente:', error);
        showToast('Erro ao excluir agente. Tente novamente.', 'error');
    } finally {
        // Restaurar botao
        btnConfirmar.disabled = false;
        btnConfirmar.innerHTML = textoOriginal;
    }
}

function abrirLinkAgente(agenteId) {
    // TODO: Implementar link externo do agente
    showToast('Funcionalidade de link externo em desenvolvimento', 'info');
    console.log('Abrir link do agente:', agenteId);
}

// ===== FUNÇÕES DE CHAT =====
let agenteAtualId = null;
let agenteAtual = null;


// Fechar modal ao clicar fora
document.getElementById('criarAgenteModal').addEventListener('click', function(e) {
    if (e.target === this) {
        fecharModalCriarAgente();
    }
});

// ===== FUNÇÕES DE CONVERSÃO MARKDOWN PARA HTML COM TAGS =====
// Função auxiliar para criar tag de arquivo de forma consistente
function criarTagArquivo(arquivo) {
    // Ícone baseado no tipo (em uma única linha para evitar problemas de renderização)
    let iconSvg = '';
    switch(arquivo.type) {
        case 'image':
            iconSvg = `<svg class="arquivo-tag-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect><circle cx="8.5" cy="8.5" r="1.5"></circle><polyline points="21 15 16 10 5 21"></polyline></svg>`;
            break;
        case 'audio':
            iconSvg = `<svg class="arquivo-tag-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon><path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07"></path></svg>`;
            break;
        case 'video':
            iconSvg = `<svg class="arquivo-tag-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="23 7 16 12 23 17 23 7"></polygon><rect x="1" y="5" width="15" height="14" rx="2" ry="2"></rect></svg>`;
            break;
        case 'pdf':
            iconSvg = `<svg class="arquivo-tag-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline></svg>`;
            break;
        default:
            iconSvg = `<svg class="arquivo-tag-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline></svg>`;
    }
    
    // Criar atributos da tag
    let atributos = `class="arquivo-tag" data-arquivo-id="${arquivo.id}" contenteditable="false"`;
    if (arquivo.url) {
        atributos += ` data-url="${escapeHtml(arquivo.url)}"`;
    }
    
    // Garantir que o nome completo seja inserido como texto único (sem quebras)
    // Usar textContent em vez de innerHTML para o nome para evitar problemas de renderização
    const nomeEscapado = escapeHtml(arquivo.name || 'arquivo');
    
    // Log para debug
    console.log('Criando tag de arquivo:', {
        id: arquivo.id,
        name: arquivo.name,
        nameLength: arquivo.name ? arquivo.name.length : 0,
        nomeEscapado: nomeEscapado,
        nomeEscapadoLength: nomeEscapado.length
    });
    
    return `<span ${atributos}>${iconSvg}<span class="arquivo-tag-text">${nomeEscapado}</span></span>`;
}

function criarReferenciaArquivoMarkdown(arquivo) {
    return `[${arquivo.name || 'arquivo'} (${arquivo.type || 'file'})](${arquivo.url})`;
}

function inserirTextoNoCursorTextarea(textarea, texto) {
    if (!textarea) return;
    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;
    const antes = textarea.value.substring(0, start);
    const depois = textarea.value.substring(end);
    textarea.value = antes + texto + depois;
    const novaPos = start + texto.length;
    textarea.selectionStart = novaPos;
    textarea.selectionEnd = novaPos;
    textarea.focus();
}

function isInstrucoesEditorRich(editor) {
    return !!(editor && editor.getAttribute && editor.getAttribute('contenteditable') === 'true');
}

function obterTextoInstrucoesEditor(editor) {
    if (!editor) return '';
    if (isInstrucoesEditorRich(editor)) {
        return htmlParaMarkdown(editor.innerHTML || '');
    }
    return editor.value || '';
}

function limparInstrucoesEditor(editor) {
    if (!editor) return;
    if (isInstrucoesEditorRich(editor)) {
        editor.innerHTML = '';
    } else {
        editor.value = '';
    }
}

function definirConteudoInstrucoesEditor(editor, conteudo) {
    if (!editor) return;
    const texto = normalizarInstrucoesParaTexto(conteudo || '');
    registrarArquivosNasInstrucoes(texto);
    if (isInstrucoesEditorRich(editor)) {
        editor.innerHTML = markdownParaHTMLComTags(texto);
    } else {
        editor.value = texto;
    }
    syncPromptPlaceholder();
}

function inserirHtmlNoCursorContenteditable(editor, html) {
    if (!editor) return;
    editor.focus();
    const sel = window.getSelection();
    let range = null;
    if (promptAcaoDropRange) {
        try { range = promptAcaoDropRange.cloneRange(); } catch (e) { range = null; }
    }
    if (!range && promptAcaoEditorCaret) {
        try { range = promptAcaoEditorCaret.cloneRange(); } catch (e) { range = null; }
    }
    if (!range && sel && sel.rangeCount > 0) {
        const atual = sel.getRangeAt(0);
        if (editor.contains(atual.commonAncestorContainer)) {
            range = atual.cloneRange();
        }
    }
    if (!range) {
        range = document.createRange();
        range.selectNodeContents(editor);
        range.collapse(false);
    }
    range.deleteContents();
    const temp = document.createElement('div');
    temp.innerHTML = html;
    const frag = document.createDocumentFragment();
    let lastNode = null;
    while (temp.firstChild) {
        lastNode = temp.firstChild;
        frag.appendChild(lastNode);
    }
    range.insertNode(frag);
    if (lastNode) {
        range = document.createRange();
        range.setStartAfter(lastNode);
        range.collapse(true);
        const space = document.createTextNode(' ');
        range.insertNode(space);
        range.setStartAfter(space);
        range.collapse(true);
    }
    if (sel) {
        sel.removeAllRanges();
        sel.addRange(range);
    }
    try {
        promptAcaoEditorCaret = range.cloneRange();
    } catch (e) { /* ignore */ }
}

function registrarArquivosNasInstrucoes(texto) {
    if (!texto) return;
    const arquivoRegex = /\[((?:(?!\s+\([^)]+\)\]\().)+?)\s+\(([^)]+)\)\]\(([^)]+)\)/g;
    let match;
    let contador = 0;
    const regexTemp = new RegExp(arquivoRegex.source, arquivoRegex.flags);
    while ((match = regexTemp.exec(texto)) !== null) {
        const nomeCompleto = match[1].trim();
        const tipo = match[2].trim();
        const url = match[3].trim();
        if (instrucoesArquivosMultimidia.find(a => a.url === url)) continue;
        instrucoesArquivosMultimidia.push({
            id: 'arquivo_' + Date.now() + '_' + contador + '_' + Math.random().toString(36).substr(2, 9),
            name: nomeCompleto,
            type: tipo,
            url: url,
            size: 0,
            uploadDate: new Date()
        });
        contador++;
    }
}

function decodificarJsonAcao(raw) {
    return String(raw || '')
        .replace(/&quot;/g, '"')
        .replace(/&#39;/g, "'")
        .replace(/&apos;/g, "'")
        .replace(/&amp;/g, '&')
        .replace(/&lt;/g, '<')
        .replace(/&gt;/g, '>');
}

function pareceHtmlInstrucoes(texto) {
    const t = String(texto || '');
    return t.includes('prompt-acao-chip') || /<[a-z][\s\S]*?>/i.test(t);
}

function substituirBlocosAcaoNoTexto(texto, replacer) {
    const str = String(texto || '');
    let result = '';
    let i = 0;
    const prefixo = '[[acao:';
    while (i < str.length) {
        const start = str.indexOf(prefixo, i);
        if (start === -1) {
            result += str.slice(i);
            break;
        }
        result += str.slice(i, start);
        const contentStart = start + prefixo.length;
        let end = -1;
        let inString = false;
        let escape = false;
        for (let k = contentStart; k < str.length - 1; k++) {
            const ch = str[k];
            if (escape) {
                escape = false;
                continue;
            }
            if (inString && ch === '\\') {
                escape = true;
                continue;
            }
            if (ch === '"') {
                inString = !inString;
                continue;
            }
            if (!inString && str[k] === ']' && str[k + 1] === ']') {
                end = k;
                break;
            }
        }
        if (end === -1) {
            result += str.slice(start);
            break;
        }
        const json = str.slice(contentStart, end);
        const blocoCompleto = str.slice(start, end + 2);
        result += replacer(json, blocoCompleto);
        i = end + 2;
    }
    return result;
}

function protegerBlocosAcaoMarkdown(texto) {
    const map = {};
    let contador = 0;
    const protegido = substituirBlocosAcaoNoTexto(texto, function (_json, blocoCompleto) {
        const chave = '__ACAO_MD_GUARD_' + contador + '__';
        map[chave] = blocoCompleto;
        contador++;
        return chave;
    });
    return { texto: protegido, map: map };
}

function restaurarBlocosAcaoMarkdown(texto, map) {
    let result = String(texto || '');
    Object.keys(map || {}).forEach(function (chave) {
        result = result.split(chave).join(map[chave]);
    });
    return result;
}

function parseAcaoChipJson(json) {
    const bruto = decodificarJsonAcao(json);
    try {
        return JSON.parse(bruto);
    } catch (e1) {
        try {
            return JSON.parse(json);
        } catch (e2) {
            return null;
        }
    }
}

function converterChipsAcaoHtmlParaMarkdown(texto) {
    let t = String(texto || '');
    if (t.includes('&lt;span') || (t.includes('&quot;') && t.includes('prompt-acao-chip'))) {
        const el = document.createElement('textarea');
        el.innerHTML = t;
        t = el.value;
    }
    const chipRe = /<span\b[^>]*\bclass="[^"]*\bprompt-acao-chip\b[^"]*"[^>]*\bdata-acao=(['"])((?:\\.|(?!\1).)*)\1[^>]*>[\s\S]*?<\/span>/gi;
    return t.replace(chipRe, function (_, _q, data) {
        return '[[acao:' + decodificarJsonAcao(data) + ']]';
    });
}

function normalizarInstrucoesParaTexto(instrucoes) {
    if (!instrucoes) return '';
    let texto = String(instrucoes);
    let acaoGuard = {};
    if (texto.includes('[[acao:')) {
        const guard = protegerBlocosAcaoMarkdown(texto);
        texto = guard.texto;
        acaoGuard = guard.map;
    }
    if (texto.includes('prompt-acao-chip')) {
        texto = converterChipsAcaoHtmlParaMarkdown(texto);
    }
    if (pareceHtmlInstrucoes(texto)) {
        texto = htmlParaMarkdown(texto).trim();
    }
    texto = restaurarBlocosAcaoMarkdown(texto, acaoGuard);
    return texto;
}

// Função para processar links de arquivos em HTML ja convertido
function processarLinksArquivosEmHTML(html) {
    if (!html) return '';
    
    // Processar links de arquivos no formato [nome (tipo)](url)
    // Regex melhorada: usa lookahead negativo para capturar tudo ate encontrar espaço seguido de (tipo)](url)
    // Isso permite parênteses e outros caracteres no nome do arquivo, incluindo extensões
    const arquivoRegex = /\[((?:(?!\s+\([^)]+\)\]\().)+?)\s+\(([^)]+)\)\]\(([^)]+)\)/g;
    
    let contador = 0;
    let resultado = html;
    let match;
    
    // Processar todos os matches
    while ((match = arquivoRegex.exec(html)) !== null) {
        const matchCompleto = match[0];
        const nomeCompleto = match[1].trim();
        const tipo = match[2].trim();
        const url = match[3].trim();
        
        // Criar ID único para o arquivo com contador para evitar duplicatas
        const arquivoId = 'arquivo_' + Date.now() + '_' + contador + '_' + Math.random().toString(36).substr(2, 9);
        contador++;
        
        // Verificar se o arquivo ja existe no array pela URL
        let arquivoExistente = instrucoesArquivosMultimidia.find(a => a.url === url);
        
        if (!arquivoExistente) {
            // Adicionar ao array de arquivos
            arquivoExistente = {
                id: arquivoId,
                name: nomeCompleto, // Nome completo incluindo extensão
                type: tipo,
                url: url,
                size: 0, // Tamanho desconhecido
                uploadDate: new Date()
            };
            instrucoesArquivosMultimidia.push(arquivoExistente);
            console.log('Arquivo adicionado ao array:', arquivoExistente);
        } else {
            console.log('Arquivo ja existe no array:', arquivoExistente);
        }
        
        // Substituir o match completo pela tag
        resultado = resultado.replace(matchCompleto, criarTagArquivo(arquivoExistente));
    }
    
    return resultado;
}

function markdownParaHTMLComTags(markdown) {
    if (!markdown) return '';
    
    const acaoChipsHtml = [];
    markdown = substituirBlocosAcaoNoTexto(markdown, function (json, blocoCompleto) {
        const parsed = parseAcaoChipJson(json);
        if (!parsed || !parsed.tipo) return blocoCompleto;
        try {
            const tipoNorm = normalizarTipoAcaoPrompt(parsed.tipo);
            const payload = JSON.stringify({ tipo: tipoNorm, dados: parsed.dados || {} });
            const labelCompleto = montarLabelAcaoChip(tipoNorm, parsed.dados || {});
            const labelVisivel = tipoNorm === 'ferramenta-http' ? truncarLabelExibicao(labelCompleto) : labelCompleto;
            const titleHttp = tipoNorm === 'ferramenta-http' ? ' title="' + escapeAttrValor(labelCompleto) + '"' : '';
            const chipClass = tipoNorm === 'ferramenta-http' ? 'prompt-acao-chip prompt-acao-chip--http' : 'prompt-acao-chip';
            const chipHtml = '<span class="' + chipClass + '" contenteditable="false"' + titleHttp + ' data-acao="' + escapeAttrValor(payload) + '">' +
                escapeHtml(labelVisivel) + '<button type="button" class="prompt-acao-chip-remove" onclick="removerAcaoChip(this)">&times;</button></span>';
            const placeholder = '__ACAO_PLACEHOLDER_' + acaoChipsHtml.length + '__';
            acaoChipsHtml.push(chipHtml);
            return placeholder;
        } catch (e) {
            return blocoCompleto;
        }
    });
    
    // Primeiro, processar links de arquivos ANTES de converter outros markdowns
    // para evitar que a conversao de markdown interfira nos links de arquivos
    // Regex melhorada: [nome (tipo)](url)
    // Usa lookahead negativo para capturar tudo ate encontrar espaço seguido de (tipo)](url)
    // Isso permite parênteses e outros caracteres no nome do arquivo
    const arquivoRegex = /\[((?:(?!\s+\([^)]+\)\]\().)+?)\s+\(([^)]+)\)\]\(([^)]+)\)/g;
    let contador = 0;
    const arquivosEncontrados = [];
    
    // Primeiro, coletar todos os arquivos encontrados usando exec para garantir todos os matches
    let match;
    const regexTemp = new RegExp(arquivoRegex.source, arquivoRegex.flags);
    while ((match = regexTemp.exec(markdown)) !== null) {
        const nomeCompleto = match[1].trim();
        const tipo = match[2].trim();
        const url = match[3].trim();
        
        console.log('Match encontrado:', {
            completo: match[0],
            nome: nomeCompleto,
            nomeLength: nomeCompleto.length,
            tipo: tipo,
            url: url,
            grupos: {
                grupo1: match[1],
                grupo2: match[2],
                grupo3: match[3]
            }
        });
        
        // Verificar se o nome está completo (deve terminar com extensão se for imagem)
        if (nomeCompleto && !nomeCompleto.match(/\.(jpeg|jpg|png|gif|webp|svg|pdf|mp4|avi|mov|mp3|wav)$/i)) {
            console.warn('⚠️ Nome do arquivo pode estar incompleto (sem extensão):', nomeCompleto);
        }
        
        arquivosEncontrados.push({
            match: match[0],
            nome: nomeCompleto, // Nome completo incluindo extensão e possíveis parênteses
            tipo: tipo,
            url: url
        });
    }
    
    console.log('Arquivos encontrados no markdown:', arquivosEncontrados.length, arquivosEncontrados);
    
    // Substituir cada arquivo encontrado por um placeholder temporário
    let htmlComPlaceholders = markdown;
    arquivosEncontrados.forEach((arquivo, index) => {
        const placeholder = `__ARQUIVO_PLACEHOLDER_${index}__`;
        // Usar replace apenas uma vez para cada match único
        htmlComPlaceholders = htmlComPlaceholders.replace(arquivo.match, placeholder);
    });
    
    // Nao converter formatação Markdown, apenas preservar quebras de linha
    // Proteger placeholders de ação e arquivo antes de escapar HTML
    const placeholderMap = {};
    const acaoPlaceholderMap = {};
    acaoChipsHtml.forEach(function (_, index) {
        const placeholder = '__ACAO_PLACEHOLDER_' + index + '__';
        const safePlaceholder = '__SAFE_ACAO_PLACEHOLDER_' + index + '__';
        acaoPlaceholderMap[safePlaceholder] = placeholder;
        htmlComPlaceholders = htmlComPlaceholders.replace(new RegExp(placeholder.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'g'), safePlaceholder);
    });
    arquivosEncontrados.forEach((arquivo, index) => {
        const placeholder = `__ARQUIVO_PLACEHOLDER_${index}__`;
        const safePlaceholder = `__SAFE_PLACEHOLDER_${index}__`;
        placeholderMap[safePlaceholder] = placeholder;
        htmlComPlaceholders = htmlComPlaceholders.replace(new RegExp(placeholder.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'g'), safePlaceholder);
    });
    
    // Escapar HTML para segurança e converter quebras de linha em <br>
    let html = escapeHtml(htmlComPlaceholders)
        .replace(/\n/g, '<br>');
    
    // Restaurar os placeholders originais após o escape
    Object.keys(acaoPlaceholderMap).forEach(function (safePlaceholder) {
        html = html.replace(safePlaceholder, acaoPlaceholderMap[safePlaceholder]);
    });
    Object.keys(placeholderMap).forEach(safePlaceholder => {
        html = html.replace(safePlaceholder, placeholderMap[safePlaceholder]);
    });
    
    acaoChipsHtml.forEach(function (chipHtml, index) {
        html = html.replace('__ACAO_PLACEHOLDER_' + index + '__', chipHtml);
    });
    
    // Agora substituir os placeholders pelas tags de arquivo
    arquivosEncontrados.forEach((arquivo, index) => {
        const placeholder = `__ARQUIVO_PLACEHOLDER_${index}__`;
        
        // Criar ID único para o arquivo
        const arquivoId = 'arquivo_' + Date.now() + '_' + contador + '_' + Math.random().toString(36).substr(2, 9);
        contador++;
        
        // Verificar se o arquivo ja existe no array pela URL
        let arquivoExistente = instrucoesArquivosMultimidia.find(a => a.url === arquivo.url);
        
        if (!arquivoExistente) {
            // Adicionar ao array de arquivos
            arquivoExistente = {
                id: arquivoId,
                name: arquivo.nome, // Nome completo incluindo extensão
                type: arquivo.tipo,
                url: arquivo.url,
                size: 0, // Tamanho desconhecido
                uploadDate: new Date()
            };
            instrucoesArquivosMultimidia.push(arquivoExistente);
            console.log('✅ Arquivo adicionado ao array:', {
                id: arquivoExistente.id,
                name: arquivoExistente.name,
                nameLength: arquivoExistente.name.length,
                type: arquivoExistente.type,
                url: arquivoExistente.url
            });
        } else {
            console.log('ℹ️ Arquivo ja existe no array:', {
                id: arquivoExistente.id,
                name: arquivoExistente.name,
                nameLength: arquivoExistente.name.length
            });
        }
        
        // Substituir placeholder pela tag
        html = html.replace(placeholder, criarTagArquivo(arquivoExistente));
    });
    
    return html;
}

// ===== FUNÇÕES DE CONVERSÃO HTML PARA MARKDOWN =====
function htmlParaMarkdown(html) {
    if (!html) return '';
    
    // Criar um elemento temporário para processar o HTML
    const tempDiv = document.createElement('div');
    tempDiv.innerHTML = html;
    
    // Processar cada elemento recursivamente
    const processarElemento = (elemento) => {
        if (elemento.nodeType === Node.TEXT_NODE) {
            return elemento.textContent || '';
        }
        
        if (elemento.nodeType !== Node.ELEMENT_NODE) {
            return '';
        }
        
        const tag = elemento.tagName.toLowerCase();
        
        // Processar filhos primeiro
        const conteudoFilhos = Array.from(elemento.childNodes)
            .map(processarElemento)
            .join('');
        
        switch(tag) {
            case 'h1':
                return `# ${conteudoFilhos.trim()}\n\n`;
            case 'h2':
                return `## ${conteudoFilhos.trim()}\n\n`;
            case 'h3':
                return `### ${conteudoFilhos.trim()}\n\n`;
            case 'strong':
            case 'b':
                return `**${conteudoFilhos.trim()}**`;
            case 'em':
            case 'i':
                return `*${conteudoFilhos.trim()}*`;
            case 'code':
                // Se está dentro de um pre, nao adicionar backticks extras
                if (elemento.parentElement && elemento.parentElement.tagName.toLowerCase() === 'pre') {
                    return conteudoFilhos;
                }
                return `\`${conteudoFilhos.trim()}\``;
            case 'pre':
                return `\`\`\`\n${conteudoFilhos.trim()}\n\`\`\`\n\n`;
            case 'a':
                // Manter apenas texto, sem link (evita duplicação de link)
                return conteudoFilhos.trim();
            case 'ul':
                const items = Array.from(elemento.children)
                    .filter(el => el.tagName.toLowerCase() === 'li')
                    .map(li => {
                        const liTexto = Array.from(li.childNodes)
                            .map(processarElemento)
                            .join('')
                            .trim();
                        return `- ${liTexto}`;
                    })
                    .join('\n');
                return items ? `${items}\n\n` : '';
            case 'ol':
                const olItems = Array.from(elemento.children)
                    .filter(el => el.tagName.toLowerCase() === 'li')
                    .map((li, index) => {
                        const liTexto = Array.from(li.childNodes)
                            .map(processarElemento)
                            .join('')
                            .trim();
                        return `${index + 1}. ${liTexto}`;
                    })
                    .join('\n');
                return olItems ? `${olItems}\n\n` : '';
            case 'li':
                return conteudoFilhos.trim();
            case 'p':
                const pTexto = conteudoFilhos.trim();
                return pTexto ? `${pTexto}\n\n` : '\n';
            case 'br':
                return '\n';
            case 'blockquote':
                return `> ${conteudoFilhos.trim()}\n\n`;
            case 'div':
                // Enter no contenteditable cria <div>s; preservar quebra entre blocos
                if (!conteudoFilhos || !conteudoFilhos.trim()) {
                    return '\n';
                }
                return conteudoFilhos.endsWith('\n') ? conteudoFilhos : conteudoFilhos + '\n';
            case 'span':
                if (elemento.classList && elemento.classList.contains('prompt-acao-chip')) {
                    const acaoData = elemento.getAttribute('data-acao');
                    if (acaoData) return '[[acao:' + decodificarJsonAcao(acaoData) + ']]';
                }
                // Verificar se é uma tag de arquivo
                if (elemento.classList && elemento.classList.contains('arquivo-tag')) {
                    const arquivoId = elemento.getAttribute('data-arquivo-id');
                    const url = elemento.getAttribute('data-url');
                    
                    // Primeiro, tentar buscar o arquivo no array para obter o nome completo
                    let nomeArquivo = null;
                    let tipoArquivo = 'file';
                    
                    if (arquivoId) {
                        const arquivo = instrucoesArquivosMultimidia.find(a => a.id === arquivoId);
                        if (arquivo) {
                            nomeArquivo = arquivo.name; // Nome completo do array (incluindo extensão)
                            tipoArquivo = arquivo.type || 'file';
                            console.log('Arquivo encontrado no array para conversao:', { id: arquivoId, name: nomeArquivo });
                        } else {
                            console.log('Arquivo NÃO encontrado no array:', arquivoId, 'Array:', instrucoesArquivosMultimidia);
                        }
                    }
                    
                    // Se nao encontrou no array, usar textContent como fallback (remove SVG, mantém só texto)
                    if (!nomeArquivo) {
                        // Tentar pegar do span interno primeiro (se existir)
                        const textSpan = elemento.querySelector('.arquivo-tag-text');
                        if (textSpan) {
                            nomeArquivo = textSpan.textContent.trim() || textSpan.innerText.trim();
                            console.log('Nome extraído do span interno:', nomeArquivo);
                        } else {
                            // Extrair texto de todos os nós de texto, ignorando SVG
                            const textNodes = [];
                            const walker = document.createTreeWalker(
                                elemento,
                                NodeFilter.SHOW_TEXT,
                                null,
                                false
                            );
                            let node;
                            while (node = walker.nextNode()) {
                                if (node.parentElement && !node.parentElement.classList.contains('arquivo-tag-icon')) {
                                    textNodes.push(node.textContent);
                                }
                            }
                            nomeArquivo = textNodes.join('').trim() || elemento.textContent.trim() || elemento.innerText.trim() || 'arquivo';
                            console.log('Nome extraído do textContent:', nomeArquivo);
                        }
                    }
                    
                    // Se tem URL, sempre retornar no formato Markdown completo
                    if (url) {
                        // Se ainda nao tem tipo, tentar inferir pela extensão
                        if (tipoArquivo === 'file' && nomeArquivo) {
                            const extensao = nomeArquivo.split('.').pop()?.toLowerCase() || '';
                            if (['jpg', 'jpeg', 'png', 'gif', 'webp', 'svg'].includes(extensao)) {
                                tipoArquivo = 'image';
                            } else if (['mp4', 'avi', 'mov', 'webm', 'mkv'].includes(extensao)) {
                                tipoArquivo = 'video';
                            } else if (['mp3', 'wav', 'ogg', 'm4a'].includes(extensao)) {
                                tipoArquivo = 'audio';
                            } else if (extensao === 'pdf') {
                                tipoArquivo = 'pdf';
                            }
                        }
                        
                        // Sempre retornar no formato Markdown completo: [nome (tipo)](url)
                        return `[${nomeArquivo} (${tipoArquivo})](${url})`;
                    } else {
                        // Se nao tem URL, tentar buscar no array
                        if (arquivoId) {
                            const arquivo = instrucoesArquivosMultimidia.find(a => a.id === arquivoId);
                            if (arquivo && arquivo.url) {
                                return `[${arquivo.name || nomeArquivo} (${arquivo.type || tipoArquivo})](${arquivo.url})`;
                            }
                        }
                        // Se nao tem URL nem arquivo no array, retornar apenas o nome
                        return nomeArquivo;
                    }
                }
                return conteudoFilhos;
            default:
                return conteudoFilhos;
        }
    };
    
    // Processar todos os elementos
    let markdown = Array.from(tempDiv.childNodes)
        .map(processarElemento)
        .join('');
    
    // Limpar múltiplas quebras de linha (maximo 2 consecutivas)
    markdown = markdown.replace(/\n{3,}/g, '\n\n');
    
    // Remover espaços em branco no início e fim
    return markdown.trim();
}

// ===== FUNÇÕES DE FORMATAÇÃO DE TEXTO RICO =====
async function executarComandoFormatacao(comando, valorPadrao = false, valorArg = null) {
    const editor = document.getElementById('instrucoesAgenteInput');
    editor.focus();
    
    try {
        if (comando === 'createLink') {
            const url = await showPromptDialog('Digite a URL do link:', 'https://');
            if (url) {
                document.execCommand(comando, false, url);
            }
        } else if (comando === 'formatBlock' && valorArg) {
            document.execCommand(comando, false, valorArg);
        } else {
            document.execCommand(comando, false, valorPadrao);
        }
    } catch (e) {
        console.error('Erro ao executar comando:', e);
    }
}

async function executarComandoFormatacaoFullscreen(comando, valorPadrao = false, valorArg = null) {
    const editor = document.getElementById('fullscreenInstrucoesTextarea');
    editor.focus();
    
    try {
        if (comando === 'createLink') {
            const url = await showPromptDialog('Digite a URL do link:', 'https://');
            if (url) {
                document.execCommand(comando, false, url);
            }
        } else if (comando === 'formatBlock' && valorArg) {
            document.execCommand(comando, false, valorArg);
        } else {
            document.execCommand(comando, false, valorPadrao);
        }
    } catch (e) {
        console.error('Erro ao executar comando:', e);
    }
}

function showPromptDialog(message, valorInicial = '') {
    return new Promise((resolve) => {
        const overlay = document.createElement('div');
        overlay.style.cssText = 'position:fixed;inset:0;background:rgba(15,23,42,.55);display:flex;align-items:center;justify-content:center;z-index:100000;padding:16px;';
        const box = document.createElement('div');
        box.style.cssText = 'width:100%;max-width:520px;background:#fff;border-radius:16px;padding:20px;box-shadow:0 20px 45px rgba(2,6,23,.3);';
        box.innerHTML = `
            <h3 style="margin:0 0 10px 0;font-size:18px;font-weight:700;color:#0f172a;">Inserir link</h3>
            <p style="margin:0 0 12px 0;font-size:14px;line-height:1.6;color:#334155;">${String(message || '').replace(/</g, '&lt;')}</p>
            <input type="url" data-input style="width:100%;border:1px solid #cbd5e1;border-radius:10px;padding:10px 12px;font-size:14px;color:#0f172a;" placeholder="https://exemplo.com">
            <div style="display:flex;justify-content:flex-end;gap:10px;margin-top:14px;">
                <button type="button" data-cancel style="border:1px solid #cbd5e1;background:#fff;color:#334155;padding:10px 14px;border-radius:10px;font-weight:600;cursor:pointer;">Cancelar</button>
                <button type="button" data-confirm style="border:0;background:#2563eb;color:#fff;padding:10px 14px;border-radius:10px;font-weight:600;cursor:pointer;">Aplicar</button>
            </div>
        `;
        overlay.appendChild(box);
        document.body.appendChild(overlay);
        const input = box.querySelector('[data-input]');
        input.value = valorInicial || '';
        setTimeout(() => input.focus(), 0);
        const close = (value) => {
            overlay.remove();
            resolve(value);
        };
        overlay.addEventListener('click', (event) => {
            if (event.target === overlay) close(null);
        });
        box.querySelector('[data-cancel]').addEventListener('click', () => close(null));
        box.querySelector('[data-confirm]').addEventListener('click', () => {
            const value = input.value.trim();
            close(value || null);
        });
    });
}

function abrirFullscreenInstrucoes() {
    const modal = document.getElementById('fullscreenInstrucoesModal');
    const editor = document.getElementById('instrucoesAgenteInput');
    const fullscreenEditor = document.getElementById('fullscreenInstrucoesTextarea');
    
    definirConteudoInstrucoesEditor(fullscreenEditor, obterTextoInstrucoesEditor(editor));
    
    // Abrir modal
    modal.classList.add('show');
    
    // Focar no editor
    setTimeout(() => {
        fullscreenEditor.focus();
    }, 100);
}

function fecharFullscreenInstrucoes() {
    const modal = document.getElementById('fullscreenInstrucoesModal');
    const editor = document.getElementById('instrucoesAgenteInput');
    const fullscreenEditor = document.getElementById('fullscreenInstrucoesTextarea');
    
    definirConteudoInstrucoesEditor(editor, obterTextoInstrucoesEditor(fullscreenEditor));
    
    // Fechar modal
    modal.classList.remove('show');
}

// Fechar modal ao pressionar ESC
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        const modal = document.getElementById('fullscreenInstrucoesModal');
        if (modal && modal.classList.contains('show')) {
            fecharFullscreenInstrucoes();
        }
    }
});

// ===== ARQUIVOS MULTIMÍDIA PARA INSTRUÇÕES =====
let instrucoesArquivosMultimidia = [];

function detectarTipoArquivoInstrucoes(file, tipo) {
    if (tipo) return tipo;
    if (file.type.startsWith('image/')) return 'image';
    if (file.type.startsWith('audio/')) return 'audio';
    if (file.type.startsWith('video/')) return 'video';
    if (file.type === 'application/pdf' || file.name.toLowerCase().endsWith('.pdf')) return 'pdf';
    return 'file';
}

function prepararArquivoInstrucoesUpload(file, tipo) {
    const fileData = {
        id: Date.now() + '_' + Math.random().toString(36).substr(2, 9),
        file: file,
        name: file.name,
        type: detectarTipoArquivoInstrucoes(file, tipo),
        size: file.size,
        uploadDate: new Date(),
        uploading: true,
        url: null
    };
    instrucoesArquivosMultimidia.push(fileData);
    renderInstrucoesArquivosList();
    return fileData;
}

async function uploadArquivoParaWebhookMedia(file) {
    if (!file || !(file.size > 0)) {
        throw new Error('Arquivo inválido ou vazio para upload');
    }
    const originalFileName = (file.name && String(file.name).trim()) || 'arquivo.bin';
    const mime = (file.type && String(file.type).trim()) || 'application/octet-stream';

    // Clona o binary para garantir multipart com filename + type corretos (n8n)
    const buffer = await file.arrayBuffer();
    const uploadFile = new File([buffer], originalFileName, { type: mime, lastModified: Date.now() });

    const formData = new FormData();
    formData.append('file', uploadFile, originalFileName);
    formData.append('originalFileName', originalFileName);

    const response = await fetch('__HUB_BACK_URL__/uploadmedia', {
        method: 'POST',
        body: formData
    });
    const responseText = await response.text();
    if (!response.ok) {
        throw new Error('Erro no upload: ' + response.status + (responseText ? ' - ' + responseText.slice(0, 200) : ''));
    }
    let uploadData;
    try {
        uploadData = JSON.parse(responseText);
    } catch (e) {
        throw new Error('Resposta inválida do servidor de upload');
    }
    const url = uploadData.link || uploadData.url || uploadData.mediaUrl || uploadData.publicUrl || null;
    if (!url) {
        throw new Error('Link da mídia não retornado pelo servidor');
    }
    return { url: url, raw: uploadData, name: originalFileName, type: mime };
}

async function executarUploadArquivoInstrucoes(fileData, file) {
    try {
        const uploaded = await uploadArquivoParaWebhookMedia(file || fileData.file);
        fileData.url = uploaded.url;
        fileData.uploading = false;
        fileData.uploadError = null;
        return uploaded;
    } catch (error) {
        console.error('Erro ao fazer upload do arquivo:', error);
        fileData.uploading = false;
        fileData.uploadError = error.message;
        throw error;
    } finally {
        renderInstrucoesArquivosList();
    }
}

// Função para lidar com selecao de arquivos para instruções
async function handleInstrucoesFileSelect(event, tipo = null) {
    const files = Array.from(event.target.files);
    if (files.length === 0) return;

    for (let i = 0; i < files.length; i++) {
        const file = files[i];
        const fileData = prepararArquivoInstrucoesUpload(file, tipo);
        try {
            await executarUploadArquivoInstrucoes(fileData, file);
        } catch (error) {
            showToast('Erro ao fazer upload de ' + file.name + ': ' + error.message, 'error');
        }
    }

    event.target.value = '';
}

// Função para renderizar lista de arquivos multimídia
function truncateMidiaNome(nome, maxLen) {
    const s = String(nome || '').trim();
    const lim = maxLen || 20;
    if (s.length <= lim) return s;
    return s.slice(0, lim - 1) + '…';
}

function renderInstrucoesArquivosList() {
    const container = document.getElementById('instrucoesArquivosList');
    if (!container) return;

    if (instrucoesArquivosMultimidia.length === 0) {
        container.innerHTML = '';
        return;
    }

    container.innerHTML = instrucoesArquivosMultimidia.map((arquivo, index) => {
        const tipoClasse = arquivo.type;
        let iconSvg = '';
        let tamanho = formatFileSize(arquivo.size);

        switch(tipoClasse) {
            case 'image':
                iconSvg = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
                    <circle cx="8.5" cy="8.5" r="1.5"></circle>
                    <polyline points="21 15 16 10 5 21"></polyline>
                </svg>`;
                break;
            case 'audio':
                iconSvg = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon>
                    <path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07"></path>
                </svg>`;
                break;
            case 'video':
                iconSvg = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <polygon points="23 7 16 12 23 17 23 7"></polygon>
                    <rect x="1" y="5" width="15" height="14" rx="2" ry="2"></rect>
                </svg>`;
                break;
            case 'pdf':
                iconSvg = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                    <polyline points="14 2 14 8 20 8"></polyline>
                    <line x1="16" y1="13" x2="8" y2="13"></line>
                    <line x1="16" y1="17" x2="8" y2="17"></line>
                    <polyline points="10 9 9 9 8 9"></polyline>
                </svg>`;
                break;
            case 'file':
            default:
                iconSvg = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M13 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"></path>
                    <polyline points="13 2 13 9 20 9"></polyline>
                </svg>`;
                break;
        }

        // Verificar estado do upload
        let statusHtml = '';
        let draggableState = 'true';
        let removeButtonDisabled = '';
        
        if (arquivo.uploading) {
            statusHtml = `
                <div class="arquivo-multimidia-dica" style="color: #3b82f6;">
                    <div class="loading-spinner-small" style="width: 12px; height: 12px; margin-right: 4px; display: inline-block; vertical-align: middle; animation: spin 1s linear infinite; border: 2px solid rgba(59, 130, 246, 0.3); border-top: 2px solid #3b82f6; border-radius: 50%;"></div>
                    Fazendo upload...
                </div>
            `;
            draggableState = 'false';
            removeButtonDisabled = 'disabled style="opacity: 0.3; cursor: not-allowed;"';
        } else if (arquivo.uploadError) {
            statusHtml = `
                <div class="arquivo-multimidia-dica" style="color: #ef4444;">
                    ❌ Erro no upload
                </div>
            `;
        } else if (arquivo.url) {
            statusHtml = `
                <div class="arquivo-multimidia-dica" style="color: #__HUB_COR__;">
                    ✅ Upload concluído • ${tamanho}
                </div>
            `;
        } else {
            statusHtml = `
                <div class="arquivo-multimidia-dica">Clique p/ inserir • ${tamanho}</div>
            `;
        }

        const nomeExibicao = truncateMidiaNome(arquivo.name, 20);
        const nomeCompleto = escapeHtml(arquivo.name);

        return `
            <div class="arquivo-multimidia-item ab-midia-card" draggable="${draggableState}" data-id="${arquivo.id}" data-index="${index}" ${arquivo.url ? `data-url="${escapeHtml(arquivo.url)}"` : ''}>
                <div class="arquivo-multimidia-icon ${tipoClasse}">
                    ${iconSvg}
                </div>
                <div class="arquivo-multimidia-info">
                    <div class="arquivo-multimidia-nome" title="${nomeCompleto}">${escapeHtml(nomeExibicao)}</div>
                    ${statusHtml}
                </div>
                <button type="button" class="arquivo-multimidia-remove" onclick="removerInstrucoesArquivo(${index})" title="Remover" ${removeButtonDisabled}>
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <line x1="18" y1="6" x2="6" y2="18"></line>
                        <line x1="6" y1="6" x2="18" y2="18"></line>
                    </svg>
                </button>
            </div>
        `;
    }).join('');

    // Adicionar event listeners para drag and drop
    container.querySelectorAll('.arquivo-multimidia-item').forEach(item => {
        item.addEventListener('dragstart', handleDragStart);
        item.addEventListener('dragend', handleDragEnd);
        item.addEventListener('click', function() {
            inserirArquivoNoTexto(this.dataset.id);
        });
    });

    initPromptAcoes();
}

// Função para remover arquivo das instruções
function removerInstrucoesArquivo(index) {
    instrucoesArquivosMultimidia.splice(index, 1);
    renderInstrucoesArquivosList();
}

// Função para inserir referência ao arquivo no texto
function inserirArquivoNoTexto(arquivoId) {
    const arquivo = instrucoesArquivosMultimidia.find(a => a.id === arquivoId);
    if (!arquivo) return;

    // Verificar se o arquivo ainda está fazendo upload
    if (arquivo.uploading) {
        showToast('Aguarde o upload do arquivo ser concluído.', 'info');
        return;
    }

    // Verificar se houve erro no upload
    if (arquivo.uploadError) {
        showToast(`Erro no upload do arquivo: ${arquivo.uploadError}`, 'error');
        return;
    }

    // Verificar se o arquivo tem URL
    if (!arquivo.url) {
        showToast('Arquivo ainda nao foi enviado. Aguarde o upload.', 'info');
        return;
    }

    const editor = document.getElementById('instrucoesAgenteInput');
    if (!editor) return;

    const referencia = criarReferenciaArquivoMarkdown(arquivo) + ' ';
    if (isInstrucoesEditorRich(editor)) {
        inserirHtmlNoCursorContenteditable(editor, criarTagArquivo(arquivo));
    } else {
        inserirTextoNoCursorTextarea(editor, referencia);
    }
}

// Funções de drag and drop
function handleDragStart(e) {
    e.dataTransfer.effectAllowed = 'move';
    e.dataTransfer.setData('text/plain', e.target.dataset.id);
    e.target.classList.add('dragging');
}

function handleDragEnd(e) {
    e.target.classList.remove('dragging');
    const editor = document.getElementById('instrucoesAgenteInput');
    if (editor) editor.classList.remove('drag-over');
}

function handleDragOver(e) {
    e.preventDefault();
    const plain = e.dataTransfer.types && Array.from(e.dataTransfer.types).includes('text/plain');
    e.dataTransfer.dropEffect = plain ? 'copy' : 'move';
    const editor = document.getElementById('instrucoesAgenteInput');
    const dropZone = document.getElementById('instrucoesEditorDropZone');
    if (editor) editor.classList.add('drag-over');
    if (dropZone) dropZone.classList.add('drag-over');
}

function handleDragLeave(e) {
    const editor = document.getElementById('instrucoesAgenteInput');
    const dropZone = document.getElementById('instrucoesEditorDropZone');
    if (editor && !editor.contains(e.relatedTarget)) editor.classList.remove('drag-over');
    if (dropZone && !dropZone.contains(e.relatedTarget)) dropZone.classList.remove('drag-over');
}

function handleDrop(e) {
    processarDropNoEditor(e, document.getElementById('instrucoesAgenteInput'));
}

// Função auxiliar para formatar tamanho de arquivo
function formatFileSize(bytes) {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return Math.round(bytes / Math.pow(k, i) * 100) / 100 + ' ' + sizes[i];
}

// Função auxiliar para escapar HTML
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// ===== MODAL DE CRIAR INSTRUÇÕES COM AJUDA =====
let etapaAtualInstrucoes = 0;
let respostasInstrucoes = {};

const perguntasInstrucoes = [
    {
        tipo: 'texto',
        conteudo: 'Vamos te ajudar a criar instruções para que esse agente de IA vire seu melhor funcionário. Para isso precisamos que voce responda cada pergunta com detalhes, como se estivesse explicando para uma criança.'
    },
    {
        tipo: 'pergunta',
        pergunta: 'Qual é o nicho/segmento de atuação do agente de IA?',
        campo: 'nicho'
    },
    {
        tipo: 'pergunta',
        pergunta: 'Qual o nome da empresa e do agente (se houver)?',
        campo: 'nomeEmpresaAgente'
    },
    {
        tipo: 'pergunta',
        pergunta: 'Qual o principal objetivo do atendimento? (ex: triagem, vendas, suporte, etc.)',
        campo: 'objetivo'
    },
    {
        tipo: 'pergunta',
        pergunta: 'Quais produtos/serviços serao oferecidos?',
        campo: 'produtos'
    },
    {
        tipo: 'pergunta',
        pergunta: 'Qual o tom de voz desejado? (ex: informal, técnico, acolhedor...)',
        campo: 'tomVoz'
    },
    {
        tipo: 'pergunta',
        pergunta: 'Quais as 3 perguntas mais frequentes dos clientes?',
        campo: 'perguntasFrequentes'
    },
    {
        tipo: 'pergunta',
        pergunta: 'Quais as 3 objeções mais comuns?',
        campo: 'objecoes'
    },
    {
        tipo: 'pergunta',
        pergunta: 'Qual informacao o agente precisa coletar para qualificar?',
        campo: 'infoQualificar',
        opcional: true
    },
    {
        tipo: 'pergunta',
        pergunta: 'Existe alguma restrição sobre o que o agente pode ou nao pode fazer?',
        campo: 'restricoes',
        opcional: true
    },
    {
        tipo: 'pergunta',
        pergunta: 'Existe horário de atendimento humano?',
        campo: 'horarioAtendimento'
    },
    {
        tipo: 'pergunta',
        pergunta: 'Como identificar um lead "quente" vs "frio"?',
        campo: 'leadQuenteFrio'
    },
    {
        tipo: 'pergunta',
        pergunta: 'Informacoes adicionais.',
        campo: 'infoAdicional'
    }
];

const frasesCarregamento = [
    'Enviando perguntas',
    'Analisando Informacoes',
    'Extraindo detalhes',
    'Reformulando respostas',
    'Criando instrução',
    'Reanalisando',
    'Quase pronto...'
];

function abrirModalCriarInstrucoes() {
    etapaAtualInstrucoes = 0;
    respostasInstrucoes = {};
    const modal = document.getElementById('criarInstrucoesModal');
    const loadingDiv = document.getElementById('loadingInstrucoes');
    const conteudoDiv = document.getElementById('etapaConteudo');
    
    loadingDiv.classList.remove('show');
    conteudoDiv.style.display = 'block';
    
    modal.classList.add('show');
    renderizarEtapa();
}

function fecharModalCriarInstrucoes() {
    const modal = document.getElementById('criarInstrucoesModal');
    modal.classList.remove('show');
    etapaAtualInstrucoes = 0;
    respostasInstrucoes = {};
}

function renderizarEtapa() {
    const indicadorDiv = document.getElementById('etapaIndicador');
    const conteudoDiv = document.getElementById('etapaConteudo');
    
    // Renderizar indicador de etapas
    indicadorDiv.innerHTML = perguntasInstrucoes.map((_, index) => {
        const isAtiva = index === etapaAtualInstrucoes;
        return `<div class="etapa-dot ${isAtiva ? 'ativa' : ''}"></div>`;
    }).join('');
    
    // Renderizar conteudo da etapa
    const etapa = perguntasInstrucoes[etapaAtualInstrucoes];
    
    if (etapa.tipo === 'texto') {
        const botaoVoltar = etapaAtualInstrucoes > 0 
            ? `<button class="btn-etapa btn-etapa-voltar" onclick="voltarEtapaInstrucoes()">Voltar</button>`
            : '';
        conteudoDiv.innerHTML = `
            <div class="etapa-texto">${etapa.conteudo}</div>
            <div class="etapa-botoes">
                ${botaoVoltar}
                <button class="btn-etapa btn-etapa-continuar" onclick="avancarEtapaInstrucoes()">Continuar</button>
            </div>
        `;
    } else if (etapa.tipo === 'pergunta') {
        const valorAtual = respostasInstrucoes[etapa.campo] || '';
        const botaoVoltar = etapaAtualInstrucoes > 0 
            ? `<button class="btn-etapa btn-etapa-voltar" onclick="voltarEtapaInstrucoes()">Voltar</button>`
            : '';
        const botoes = etapa.opcional 
            ? `<div class="etapa-botoes">
                ${botaoVoltar}
                <div style="display: flex; gap: 12px; flex: 1;">
                    <button class="btn-etapa btn-etapa-pular" onclick="pularEtapaInstrucoes()">Pular</button>
                    <button class="btn-etapa btn-etapa-continuar" id="btnContinuarEtapa" onclick="avancarEtapaInstrucoes()" disabled>Continuar</button>
                </div>
            </div>`
            : `<div class="etapa-botoes">
                ${botaoVoltar}
                <button class="btn-etapa btn-etapa-continuar" id="btnContinuarEtapa" onclick="avancarEtapaInstrucoes()" disabled>Continuar</button>
            </div>`;
        
        conteudoDiv.innerHTML = `
            <div class="etapa-pergunta">
                <label>${etapa.pergunta.replace(/\n/g, '<br>')}</label>
                <textarea id="respostaEtapa" rows="8">${valorAtual}</textarea>
                <small style="color: rgba(255,255,255,0.5); font-size: 0.75rem; margin-top: 4px; display: block;">
                    Minimo de 20 caracteres
                </small>
            </div>
            ${botoes}
        `;
        
        // Adicionar validação em tempo real
        const textarea = document.getElementById('respostaEtapa');
        const btnContinuar = document.getElementById('btnContinuarEtapa');
        if (textarea && btnContinuar) {
            textarea.addEventListener('input', function() {
                const texto = this.value.trim();
                // Para perguntas opcionais, sempre permitir continuar
                if (etapa.opcional) {
                    btnContinuar.disabled = false;
                } else {
                    // Para perguntas obrigatórias, só habilitar com 20+ caracteres
                    btnContinuar.disabled = texto.length < 20;
                }
            });
            
            // Verificar estado inicial
            if (etapa.opcional || valorAtual.trim().length >= 20) {
                btnContinuar.disabled = false;
            }
        }
    }
}

function avancarEtapaInstrucoes() {
    const etapa = perguntasInstrucoes[etapaAtualInstrucoes];
    
    // Salvar resposta se for pergunta
    if (etapa.tipo === 'pergunta') {
        const respostaInput = document.getElementById('respostaEtapa');
        if (respostaInput) {
            const resposta = respostaInput.value.trim();
            
            // Validar minimo de 20 caracteres (exceto se for opcional)
            if (!etapa.opcional && resposta.length < 20) {
                showToast('Por favor, escreva pelo menos 20 caracteres para continuar.', 'info');
                return;
            }
            
            respostasInstrucoes[etapa.campo] = resposta;
        }
    }
    
    // Verificar se é a última etapa
    if (etapaAtualInstrucoes === perguntasInstrucoes.length - 1) {
        enviarInstrucoes();
        return;
    }
    
    etapaAtualInstrucoes++;
    renderizarEtapa();
}

function pularEtapaInstrucoes() {
    const etapa = perguntasInstrucoes[etapaAtualInstrucoes];
    if (etapa.opcional) {
        respostasInstrucoes[etapa.campo] = '';
        avancarEtapaInstrucoes();
    }
}

function voltarEtapaInstrucoes() {
    if (etapaAtualInstrucoes > 0) {
        // Salvar resposta atual antes de voltar
        const etapa = perguntasInstrucoes[etapaAtualInstrucoes];
        if (etapa.tipo === 'pergunta') {
            const respostaInput = document.getElementById('respostaEtapa');
            if (respostaInput) {
                respostasInstrucoes[etapa.campo] = respostaInput.value.trim();
            }
        }
        
        etapaAtualInstrucoes--;
        renderizarEtapa();
    }
}

function enviarInstrucoes() {
    const conteudoDiv = document.getElementById('etapaConteudo');
    const loadingDiv = document.getElementById('loadingInstrucoes');
    const loadingFrases = document.getElementById('loadingFrases');
    
    conteudoDiv.style.display = 'none';
    loadingDiv.classList.add('show');
    
    // Criar elementos para todas as frases
    loadingFrases.innerHTML = '';
    frasesCarregamento.forEach((frase, index) => {
        const div = document.createElement('div');
        div.className = 'loading-frase';
        div.textContent = frase;
        div.id = `frase-${index}`;
        loadingFrases.appendChild(div);
    });
    
    // Iniciar animação de frases como um rolo
    let indiceFrase = 0;
    
    function mostrarProximaFrase() {
        if (indiceFrase >= frasesCarregamento.length) {
            return;
        }
        
        // Remover classes de todas as frases
        loadingFrases.querySelectorAll('.loading-frase').forEach(f => {
            f.classList.remove('ativa', 'saindo');
        });
        
        const fraseAtual = document.getElementById(`frase-${indiceFrase}`);
        if (fraseAtual) {
            // Adicionar frase anterior na posição saindo
            if (indiceFrase > 0) {
                const fraseAnterior = document.getElementById(`frase-${indiceFrase - 1}`);
                if (fraseAnterior) {
                    fraseAnterior.classList.add('saindo');
                }
            }
            
            // Mostrar frase atual
            fraseAtual.classList.add('ativa');
            indiceFrase++;
            
            // Continuar com próxima frase
            if (indiceFrase < frasesCarregamento.length) {
                setTimeout(mostrarProximaFrase, 1800);
            }
        }
    }
    
    // Iniciar animação - mostrar primeira frase imediatamente
    setTimeout(mostrarProximaFrase, 100);
    
    // Preparar dados para envio
    const idAgente = agenteEditandoId || null;
    const userIdCookie = getCookie('userId');
    
    // Formatar respostas como string única com pergunta e resposta juntas
    let respostasFormatadas = '';
    perguntasInstrucoes.forEach((etapa, index) => {
        if (etapa.tipo === 'pergunta') {
            const resposta = respostasInstrucoes[etapa.campo] || '';
            if (resposta.trim() !== '') {
                respostasFormatadas += `${etapa.pergunta}\n${resposta}\n\n`;
            }
        }
    });
    
    // Remover os ultimos \n\n
    respostasFormatadas = respostasFormatadas.trim();
    
    const dados = {
        contaId: userIdCookie,
        idAgente: idAgente,
        respostas: respostasFormatadas
    };
    
    // Enviar requisição
    fetch('__HUB_BACK_URL__/criar-instrucao', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(dados)
    })
    .then(async response => {
        const data = await response.json().catch(() => ({}));
        if (!response.ok || data.ok === false) throw new Error(data.error || 'Erro ao criar instruções.');
        return data;
    })
    .then(data => {
        // Preencher o campo de instruções com a resposta
        const editor = document.getElementById('instrucoesAgenteInput');
        if (editor && data.instrucao) {
            definirConteudoInstrucoesEditor(editor, data.instrucao);
            renderInstrucoesArquivosList();
        }
        
        // Mostrar mensagem de sucesso
        showToast('Instruções criadas com sucesso!', 'success');
        
        // Fechar modal após 1 segundo
        setTimeout(() => {
            fecharModalCriarInstrucoes();
            loadingDiv.classList.remove('show');
            conteudoDiv.style.display = 'block';
        }, 1000);
    })
    .catch(error => {
        console.error('Erro ao criar instruções:', error);
        showToast(error.message || 'Erro ao criar instruções. Tente novamente.', 'error');
        loadingDiv.classList.remove('show');
        conteudoDiv.style.display = 'block';
    });
}

// ===== INDICADOR DE SCROLL DO MODAL =====
function atualizarIndicadorScroll() {
    const modalContent = document.getElementById('criarAgenteModalContent');
    const scrollIndicator = document.getElementById('modalScrollIndicator');
    
    if (!modalContent || !scrollIndicator) return;

    const scrollTop = modalContent.scrollTop;
    const scrollHeight = modalContent.scrollHeight;
    const clientHeight = modalContent.clientHeight;
    const scrollPercentage = scrollTop / (scrollHeight - clientHeight);

    // Mostrar indicador se houver scroll disponível e nao estiver no final
    if (scrollHeight > clientHeight && scrollPercentage < 0.95) {
        scrollIndicator.classList.add('show');
    } else {
        scrollIndicator.classList.remove('show');
    }
}


// ===== DARK MODE / LIGHT MODE =====
function initDarkMode() {
    // Carregar preferência do cookie
    const darkMode = getCookieDarkMode('darkMode');
    const isDarkMode = darkMode === 'true'; // Padrao: light mode
    
    // Aplicar modo
    applyTheme(isDarkMode);
    
    // Configurar switch
    const toggle = document.getElementById('darkModeToggle');
    if (toggle) {
        toggle.checked = isDarkMode;
        toggle.addEventListener('change', function() {
            const newMode = this.checked;
            applyTheme(newMode);
            setCookieDarkMode('darkMode', newMode ? 'true' : 'false', 365);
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

function getCookieDarkMode(name) {
    const value = `; ${document.cookie}`;
    const parts = value.split(`; ${name}=`);
    if (parts.length === 2) return parts.pop().split(';').shift();
    return null;
}

function setCookieDarkMode(name, value, days) {
    const date = new Date();
    date.setTime(date.getTime() + (days * 24 * 60 * 60 * 1000));
    const expires = `expires=${date.toUTCString()}`;
    document.cookie = `${name}=${value};${expires};path=/`;
}

// normalizeMenuOcultarId: web/nucleo/menu.js

// applyMenuOcultarClasses: web/nucleo/menu.js

// initMenuOcultar: web/nucleo/menu.js
// clearMenuOcultarCache: web/nucleo/menu.js

// Inicializar dark mode e corrigir menu mobile
document.addEventListener('DOMContentLoaded', async function() {
    if (!(await checkAuth())) return;
    initDarkMode();
    initMenuOcultar();
    document.getElementById('agenteModeloSelect')?.addEventListener('change', aplicarModeloAgenteSelecionado);
    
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
