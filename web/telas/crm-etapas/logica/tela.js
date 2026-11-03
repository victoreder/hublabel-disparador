import { exporNoWindow } from '@/nucleo/legado.js';
import { getCookie, setCookie } from '@/nucleo/cookies.js';

// Nomes globais do script antigo (usados em onclick="..." e por outros scripts da tela).
exporNoWindow({
    get getCookie() { return getCookie; },
    get getQuadroIdFromUrl() { return getQuadroIdFromUrl; }, set getQuadroIdFromUrl(v) { getQuadroIdFromUrl = v; },
    get getCardIdFromUrl() { return getCardIdFromUrl; }, set getCardIdFromUrl(v) { getCardIdFromUrl = v; },
    get obterUserIdComStatus() { return obterUserIdComStatus; }, set obterUserIdComStatus(v) { obterUserIdComStatus = v; },
    get getSecureUserId() { return getSecureUserId; }, set getSecureUserId(v) { getSecureUserId = v; },
    get logoutAndRedirectAcessoBloqueado() { return logoutAndRedirectAcessoBloqueado; }, set logoutAndRedirectAcessoBloqueado(v) { logoutAndRedirectAcessoBloqueado = v; },
    get carregarVersao() { return carregarVersao; }, set carregarVersao(v) { carregarVersao = v; },
    get checkAuth() { return checkAuth; }, set checkAuth(v) { checkAuth = v; },
    get navigateToPage() { return navigateToPage; }, set navigateToPage(v) { navigateToPage = v; },
    get toggleMobileMenu() { return toggleMobileMenu; }, set toggleMobileMenu(v) { toggleMobileMenu = v; },
    get openMobileMenu() { return openMobileMenu; }, set openMobileMenu(v) { openMobileMenu = v; },
    get closeMobileMenu() { return closeMobileMenu; }, set closeMobileMenu(v) { closeMobileMenu = v; },
    get initMobileMenu() { return initMobileMenu; }, set initMobileMenu(v) { initMobileMenu = v; },
    get logout() { return logout; }, set logout(v) { logout = v; },
    get showToast() { return showToast; }, set showToast(v) { showToast = v; },
    get showConfirmDialog() { return showConfirmDialog; }, set showConfirmDialog(v) { showConfirmDialog = v; },
    get cardEditandoId() { return cardEditandoId; }, set cardEditandoId(v) { cardEditandoId = v; },
    get escapeHtmlCrmEtapasCd() { return escapeHtmlCrmEtapasCd; }, set escapeHtmlCrmEtapasCd(v) { escapeHtmlCrmEtapasCd = v; },
    get formatDateCrmEtapasCd() { return formatDateCrmEtapasCd; }, set formatDateCrmEtapasCd(v) { formatDateCrmEtapasCd = v; },
    get getDisplayPhoneCrmEtapasCd() { return getDisplayPhoneCrmEtapasCd; }, set getDisplayPhoneCrmEtapasCd(v) { getDisplayPhoneCrmEtapasCd = v; },
    get crmEtapasCloseEtiquetaPicker() { return crmEtapasCloseEtiquetaPicker; }, set crmEtapasCloseEtiquetaPicker(v) { crmEtapasCloseEtiquetaPicker = v; },
    get fecharCrmEtapasContactDetailModal() { return fecharCrmEtapasContactDetailModal; }, set fecharCrmEtapasContactDetailModal(v) { fecharCrmEtapasContactDetailModal = v; },
    get crmEtapasMountCampoValorInputByTipo() { return crmEtapasMountCampoValorInputByTipo; }, set crmEtapasMountCampoValorInputByTipo(v) { crmEtapasMountCampoValorInputByTipo = v; },
    get crmEtapasOnCampoValorSelectChange() { return crmEtapasOnCampoValorSelectChange; }, set crmEtapasOnCampoValorSelectChange(v) { crmEtapasOnCampoValorSelectChange = v; },
    get crmEtapasCloseCampoValorModal() { return crmEtapasCloseCampoValorModal; }, set crmEtapasCloseCampoValorModal(v) { crmEtapasCloseCampoValorModal = v; },
    get crmEtapasOpenCampoValorModal() { return crmEtapasOpenCampoValorModal; }, set crmEtapasOpenCampoValorModal(v) { crmEtapasOpenCampoValorModal = v; },
    get crmEtapasEditarCampoValorFromBtn() { return crmEtapasEditarCampoValorFromBtn; }, set crmEtapasEditarCampoValorFromBtn(v) { crmEtapasEditarCampoValorFromBtn = v; },
    get crmEtapasEditarCampoValor() { return crmEtapasEditarCampoValor; }, set crmEtapasEditarCampoValor(v) { crmEtapasEditarCampoValor = v; },
    get crmEtapasSaveCampoValorModal() { return crmEtapasSaveCampoValorModal; }, set crmEtapasSaveCampoValorModal(v) { crmEtapasSaveCampoValorModal = v; },
    get crmEtapasRemoverCampoValor() { return crmEtapasRemoverCampoValor; }, set crmEtapasRemoverCampoValor(v) { crmEtapasRemoverCampoValor = v; },
    get crmEtapasFormatValorCampo() { return crmEtapasFormatValorCampo; }, set crmEtapasFormatValorCampo(v) { crmEtapasFormatValorCampo = v; },
    get crmEtapasRefreshCamposPersonalizados() { return crmEtapasRefreshCamposPersonalizados; }, set crmEtapasRefreshCamposPersonalizados(v) { crmEtapasRefreshCamposPersonalizados = v; },
    get crmEtapasRebuildEtiquetaMetaLocal() { return crmEtapasRebuildEtiquetaMetaLocal; }, set crmEtapasRebuildEtiquetaMetaLocal(v) { crmEtapasRebuildEtiquetaMetaLocal = v; },
    get crmEtapasBuildEtiquetaChipsHtml() { return crmEtapasBuildEtiquetaChipsHtml; }, set crmEtapasBuildEtiquetaChipsHtml(v) { crmEtapasBuildEtiquetaChipsHtml = v; },
    get crmEtapasBuildEtiquetaPickerRowsHTML() { return crmEtapasBuildEtiquetaPickerRowsHTML; }, set crmEtapasBuildEtiquetaPickerRowsHTML(v) { crmEtapasBuildEtiquetaPickerRowsHTML = v; },
    get crmEtapasBuildEtiquetasWrapHTML() { return crmEtapasBuildEtiquetasWrapHTML; }, set crmEtapasBuildEtiquetasWrapHTML(v) { crmEtapasBuildEtiquetasWrapHTML = v; },
    get crmEtapasContactDetailSyncEtiquetasDom() { return crmEtapasContactDetailSyncEtiquetasDom; }, set crmEtapasContactDetailSyncEtiquetasDom(v) { crmEtapasContactDetailSyncEtiquetasDom = v; },
    get crmEtapasContactDetailToggleEtiquetaPicker() { return crmEtapasContactDetailToggleEtiquetaPicker; }, set crmEtapasContactDetailToggleEtiquetaPicker(v) { crmEtapasContactDetailToggleEtiquetaPicker = v; },
    get crmEtapasContactDetailPickerSelectEtiqueta() { return crmEtapasContactDetailPickerSelectEtiqueta; }, set crmEtapasContactDetailPickerSelectEtiqueta(v) { crmEtapasContactDetailPickerSelectEtiqueta = v; },
    get crmEtapasContactDetailRemoveEtiquetaChip() { return crmEtapasContactDetailRemoveEtiquetaChip; }, set crmEtapasContactDetailRemoveEtiquetaChip(v) { crmEtapasContactDetailRemoveEtiquetaChip = v; },
    get crmEtapasContactDetailSetEtiqueta() { return crmEtapasContactDetailSetEtiqueta; }, set crmEtapasContactDetailSetEtiqueta(v) { crmEtapasContactDetailSetEtiqueta = v; },
    get crmEtapasFetchCrmCardsForContact() { return crmEtapasFetchCrmCardsForContact; }, set crmEtapasFetchCrmCardsForContact(v) { crmEtapasFetchCrmCardsForContact = v; },
    get crmEtapasFormatConexaoLabelForNota() { return crmEtapasFormatConexaoLabelForNota; }, set crmEtapasFormatConexaoLabelForNota(v) { crmEtapasFormatConexaoLabelForNota = v; },
    get crmEtapasIsApiOficial() { return crmEtapasIsApiOficial; }, set crmEtapasIsApiOficial(v) { crmEtapasIsApiOficial = v; },
    get crmEtapasIsUazapi() { return crmEtapasIsUazapi; }, set crmEtapasIsUazapi(v) { crmEtapasIsUazapi = v; },
    get crmEtapasFlagConectado() { return crmEtapasFlagConectado; }, set crmEtapasFlagConectado(v) { crmEtapasFlagConectado = v; },
    get crmEtapasStatusAberto() { return crmEtapasStatusAberto; }, set crmEtapasStatusAberto(v) { crmEtapasStatusAberto = v; },
    get crmEtapasExtrairStatus() { return crmEtapasExtrairStatus; }, set crmEtapasExtrairStatus(v) { crmEtapasExtrairStatus = v; },
    get crmEtapasIsOpenState() { return crmEtapasIsOpenState; }, set crmEtapasIsOpenState(v) { crmEtapasIsOpenState = v; },
    get crmEtapasConexaoEstaConectada() { return crmEtapasConexaoEstaConectada; }, set crmEtapasConexaoEstaConectada(v) { crmEtapasConexaoEstaConectada = v; },
    get crmEtapasFiltrarConversasConectadas() { return crmEtapasFiltrarConversasConectadas; }, set crmEtapasFiltrarConversasConectadas(v) { crmEtapasFiltrarConversasConectadas = v; },
    get crmEtapasListarConexoesConectadas() { return crmEtapasListarConexoesConectadas; }, set crmEtapasListarConexoesConectadas(v) { crmEtapasListarConexoesConectadas = v; },
    get crmEtapasPrimeiraConexaoConectada() { return crmEtapasPrimeiraConexaoConectada; }, set crmEtapasPrimeiraConexaoConectada(v) { crmEtapasPrimeiraConexaoConectada = v; },
    get crmEtapasPedirEscolhaConexao() { return crmEtapasPedirEscolhaConexao; }, set crmEtapasPedirEscolhaConexao(v) { crmEtapasPedirEscolhaConexao = v; },
    get crmEtapasEscolherConversaPorConexao() { return crmEtapasEscolherConversaPorConexao; }, set crmEtapasEscolherConversaPorConexao(v) { crmEtapasEscolherConversaPorConexao = v; },
    get crmEtapasEscolherConexaoParaNovaConversa() { return crmEtapasEscolherConexaoParaNovaConversa; }, set crmEtapasEscolherConexaoParaNovaConversa(v) { crmEtapasEscolherConexaoParaNovaConversa = v; },
    get closeCrmEtapasConversaConexaoModal() { return closeCrmEtapasConversaConexaoModal; }, set closeCrmEtapasConversaConexaoModal(v) { closeCrmEtapasConversaConexaoModal = v; },
    get confirmCrmEtapasConversaConexaoModal() { return confirmCrmEtapasConversaConexaoModal; }, set confirmCrmEtapasConversaConexaoModal(v) { confirmCrmEtapasConversaConexaoModal = v; },
    get crmEtapasFormatDataBrParaEtiqueta() { return crmEtapasFormatDataBrParaEtiqueta; }, set crmEtapasFormatDataBrParaEtiqueta(v) { crmEtapasFormatDataBrParaEtiqueta = v; },
    get crmEtapasNomeEtiquetaDefaultParaEtapa() { return crmEtapasNomeEtiquetaDefaultParaEtapa; }, set crmEtapasNomeEtiquetaDefaultParaEtapa(v) { crmEtapasNomeEtiquetaDefaultParaEtapa = v; },
    get crmEtapasAbrirModalEtiquetaEtapa() { return crmEtapasAbrirModalEtiquetaEtapa; }, set crmEtapasAbrirModalEtiquetaEtapa(v) { crmEtapasAbrirModalEtiquetaEtapa = v; },
    get crmEtapasFecharModalEtiquetaEtapa() { return crmEtapasFecharModalEtiquetaEtapa; }, set crmEtapasFecharModalEtiquetaEtapa(v) { crmEtapasFecharModalEtiquetaEtapa = v; },
    get crmEtapasSubmitEtiquetaEtapa() { return crmEtapasSubmitEtiquetaEtapa; }, set crmEtapasSubmitEtiquetaEtapa(v) { crmEtapasSubmitEtiquetaEtapa = v; },
    get crmEtapasFetchConversationNotasForContact() { return crmEtapasFetchConversationNotasForContact; }, set crmEtapasFetchConversationNotasForContact(v) { crmEtapasFetchConversationNotasForContact = v; },
    get crmEtapasEscapeHtmlAttr() { return crmEtapasEscapeHtmlAttr; }, set crmEtapasEscapeHtmlAttr(v) { crmEtapasEscapeHtmlAttr = v; },
    get crmEtapasNotaPrecisaExpandir() { return crmEtapasNotaPrecisaExpandir; }, set crmEtapasNotaPrecisaExpandir(v) { crmEtapasNotaPrecisaExpandir = v; },
    get crmEtapasOpenNotaCompletaFromBtn() { return crmEtapasOpenNotaCompletaFromBtn; }, set crmEtapasOpenNotaCompletaFromBtn(v) { crmEtapasOpenNotaCompletaFromBtn = v; },
    get crmEtapasOpenNotaCompleta() { return crmEtapasOpenNotaCompleta; }, set crmEtapasOpenNotaCompleta(v) { crmEtapasOpenNotaCompleta = v; },
    get crmEtapasCloseNotaCompleta() { return crmEtapasCloseNotaCompleta; }, set crmEtapasCloseNotaCompleta(v) { crmEtapasCloseNotaCompleta = v; },
    get crmEtapasBuildContactDetailNotasHtml() { return crmEtapasBuildContactDetailNotasHtml; }, set crmEtapasBuildContactDetailNotasHtml(v) { crmEtapasBuildContactDetailNotasHtml = v; },
    get crmEtapasBuildContactDetailFloatingSkeletonHtml() { return crmEtapasBuildContactDetailFloatingSkeletonHtml; }, set crmEtapasBuildContactDetailFloatingSkeletonHtml(v) { crmEtapasBuildContactDetailFloatingSkeletonHtml = v; },
    get crmEtapasBuildContactDetailCrmHtml() { return crmEtapasBuildContactDetailCrmHtml; }, set crmEtapasBuildContactDetailCrmHtml(v) { crmEtapasBuildContactDetailCrmHtml = v; },
    get openContactDetailCardInCrmEtapas() { return openContactDetailCardInCrmEtapas; }, set openContactDetailCardInCrmEtapas(v) { openContactDetailCardInCrmEtapas = v; },
    get crmEtapasMontarShellDetalheContatoBody() { return crmEtapasMontarShellDetalheContatoBody; }, set crmEtapasMontarShellDetalheContatoBody(v) { crmEtapasMontarShellDetalheContatoBody = v; },
    get crmEtapasContactDetailIrConversar() { return crmEtapasContactDetailIrConversar; }, set crmEtapasContactDetailIrConversar(v) { crmEtapasContactDetailIrConversar = v; },
    get abrirCrmEtapasModalDetalheContato() { return abrirCrmEtapasModalDetalheContato; }, set abrirCrmEtapasModalDetalheContato(v) { abrirCrmEtapasModalDetalheContato = v; },
    get irParaChatComContatoDoCrm() { return irParaChatComContatoDoCrm; }, set irParaChatComContatoDoCrm(v) { irParaChatComContatoDoCrm = v; },
    get crmMiniChatSetIconLoading() { return crmMiniChatSetIconLoading; }, set crmMiniChatSetIconLoading(v) { crmMiniChatSetIconLoading = v; },
    get crmMcWinAindaAberta() { return crmMcWinAindaAberta; }, set crmMcWinAindaAberta(v) { crmMcWinAindaAberta = v; },
    get crmMcShowBootInWin() { return crmMcShowBootInWin; }, set crmMcShowBootInWin(v) { crmMcShowBootInWin = v; },
    get crmMcClearBoot() { return crmMcClearBoot; }, set crmMcClearBoot(v) { crmMcClearBoot = v; },
    get crmMcBlankState() { return crmMcBlankState; }, set crmMcBlankState(v) { crmMcBlankState = v; },
    get crmMcActivate() { return crmMcActivate; }, set crmMcActivate(v) { crmMcActivate = v; },
    get crmMcEl() { return crmMcEl; }, set crmMcEl(v) { crmMcEl = v; },
    get crmMcBindWin() { return crmMcBindWin; }, set crmMcBindWin(v) { crmMcBindWin = v; },
    get crmMcCreateWin() { return crmMcCreateWin; }, set crmMcCreateWin(v) { crmMcCreateWin = v; },
    get crmMiniChatMinimize() { return crmMiniChatMinimize; }, set crmMiniChatMinimize(v) { crmMiniChatMinimize = v; },
    get crmMiniChatExpand() { return crmMiniChatExpand; }, set crmMiniChatExpand(v) { crmMiniChatExpand = v; },
    get crmMiniChatEsc() { return crmMiniChatEsc; }, set crmMiniChatEsc(v) { crmMiniChatEsc = v; },
    get crmMiniChatFmtTime() { return crmMiniChatFmtTime; }, set crmMiniChatFmtTime(v) { crmMiniChatFmtTime = v; },
    get crmMiniChatFmtDay() { return crmMiniChatFmtDay; }, set crmMiniChatFmtDay(v) { crmMiniChatFmtDay = v; },
    get crmMiniChatDayKey() { return crmMiniChatDayKey; }, set crmMiniChatDayKey(v) { crmMiniChatDayKey = v; },
    get crmMiniChatIniciais() { return crmMiniChatIniciais; }, set crmMiniChatIniciais(v) { crmMiniChatIniciais = v; },
    get crmMiniChatFmtText() { return crmMiniChatFmtText; }, set crmMiniChatFmtText(v) { crmMiniChatFmtText = v; },
    get crmMiniChatTipo() { return crmMiniChatTipo; }, set crmMiniChatTipo(v) { crmMiniChatTipo = v; },
    get crmMiniChatFileName() { return crmMiniChatFileName; }, set crmMiniChatFileName(v) { crmMiniChatFileName = v; },
    get crmMiniChatRenderBody() { return crmMiniChatRenderBody; }, set crmMiniChatRenderBody(v) { crmMiniChatRenderBody = v; },
    get crmMiniChatHasMedia() { return crmMiniChatHasMedia; }, set crmMiniChatHasMedia(v) { crmMiniChatHasMedia = v; },
    get crmMiniChatEnviadaOk() { return crmMiniChatEnviadaOk; }, set crmMiniChatEnviadaOk(v) { crmMiniChatEnviadaOk = v; },
    get crmMiniChatMetaHtml() { return crmMiniChatMetaHtml; }, set crmMiniChatMetaHtml(v) { crmMiniChatMetaHtml = v; },
    get crmMiniChatRowHtml() { return crmMiniChatRowHtml; }, set crmMiniChatRowHtml(v) { crmMiniChatRowHtml = v; },
    get crmMiniChatBuildList() { return crmMiniChatBuildList; }, set crmMiniChatBuildList(v) { crmMiniChatBuildList = v; },
    get crmMiniChatFmtAudioTime() { return crmMiniChatFmtAudioTime; }, set crmMiniChatFmtAudioTime(v) { crmMiniChatFmtAudioTime = v; },
    get crmMiniChatOpenImage() { return crmMiniChatOpenImage; }, set crmMiniChatOpenImage(v) { crmMiniChatOpenImage = v; },
    get crmMiniChatOpenVideo() { return crmMiniChatOpenVideo; }, set crmMiniChatOpenVideo(v) { crmMiniChatOpenVideo = v; },
    get crmMiniChatInitAudioDurations() { return crmMiniChatInitAudioDurations; }, set crmMiniChatInitAudioDurations(v) { crmMiniChatInitAudioDurations = v; },
    get crmMiniChatBindMedia() { return crmMiniChatBindMedia; }, set crmMiniChatBindMedia(v) { crmMiniChatBindMedia = v; },
    get crmMiniChatScrollBottom() { return crmMiniChatScrollBottom; }, set crmMiniChatScrollBottom(v) { crmMiniChatScrollBottom = v; },
    get crmMiniChatCloseMenus() { return crmMiniChatCloseMenus; }, set crmMiniChatCloseMenus(v) { crmMiniChatCloseMenus = v; },
    get crmMcFillHeader() { return crmMcFillHeader; }, set crmMcFillHeader(v) { crmMcFillHeader = v; },
    get abrirChatPopupCrm() { return abrirChatPopupCrm; }, set abrirChatPopupCrm(v) { abrirChatPopupCrm = v; },
    get fecharChatPopupCrm() { return fecharChatPopupCrm; }, set fecharChatPopupCrm(v) { fecharChatPopupCrm = v; },
    get crmMiniChatLoad() { return crmMiniChatLoad; }, set crmMiniChatLoad(v) { crmMiniChatLoad = v; },
    get crmMiniChatLoadMore() { return crmMiniChatLoadMore; }, set crmMiniChatLoadMore(v) { crmMiniChatLoadMore = v; },
    get crmMiniChatBindScroll() { return crmMiniChatBindScroll; }, set crmMiniChatBindScroll(v) { crmMiniChatBindScroll = v; },
    get crmMiniChatSubscribe() { return crmMiniChatSubscribe; }, set crmMiniChatSubscribe(v) { crmMiniChatSubscribe = v; },
    get crmMiniChatAppend() { return crmMiniChatAppend; }, set crmMiniChatAppend(v) { crmMiniChatAppend = v; },
    get crmMiniChatAutoGrow() { return crmMiniChatAutoGrow; }, set crmMiniChatAutoGrow(v) { crmMiniChatAutoGrow = v; },
    get crmMiniChatOnKey() { return crmMiniChatOnKey; }, set crmMiniChatOnKey(v) { crmMiniChatOnKey = v; },
    get crmMiniChatToggleMenu() { return crmMiniChatToggleMenu; }, set crmMiniChatToggleMenu(v) { crmMiniChatToggleMenu = v; },
    get crmMiniChatOpenQuick() { return crmMiniChatOpenQuick; }, set crmMiniChatOpenQuick(v) { crmMiniChatOpenQuick = v; },
    get crmMiniChatApplyQuick() { return crmMiniChatApplyQuick; }, set crmMiniChatApplyQuick(v) { crmMiniChatApplyQuick = v; },
    get crmMiniChatApplyWindowBlocked() { return crmMiniChatApplyWindowBlocked; }, set crmMiniChatApplyWindowBlocked(v) { crmMiniChatApplyWindowBlocked = v; },
    get crmMiniChatResolveConexao() { return crmMiniChatResolveConexao; }, set crmMiniChatResolveConexao(v) { crmMiniChatResolveConexao = v; },
    get crmMiniChatCanSend() { return crmMiniChatCanSend; }, set crmMiniChatCanSend(v) { crmMiniChatCanSend = v; },
    get crmMiniChatStartEnvPoll() { return crmMiniChatStartEnvPoll; }, set crmMiniChatStartEnvPoll(v) { crmMiniChatStartEnvPoll = v; },
    get crmMiniChatOpenTpl() { return crmMiniChatOpenTpl; }, set crmMiniChatOpenTpl(v) { crmMiniChatOpenTpl = v; },
    get crmMiniChatSendTemplate() { return crmMiniChatSendTemplate; }, set crmMiniChatSendTemplate(v) { crmMiniChatSendTemplate = v; },
    get crmMiniChatSendText() { return crmMiniChatSendText; }, set crmMiniChatSendText(v) { crmMiniChatSendText = v; },
    get crmMiniChatTouchConversa() { return crmMiniChatTouchConversa; }, set crmMiniChatTouchConversa(v) { crmMiniChatTouchConversa = v; },
    get crmMiniChatBindFiles() { return crmMiniChatBindFiles; }, set crmMiniChatBindFiles(v) { crmMiniChatBindFiles = v; },
    get crmMiniChatPickMedia() { return crmMiniChatPickMedia; }, set crmMiniChatPickMedia(v) { crmMiniChatPickMedia = v; },
    get crmMiniChatOpenPreview() { return crmMiniChatOpenPreview; }, set crmMiniChatOpenPreview(v) { crmMiniChatOpenPreview = v; },
    get crmMiniChatClosePreview() { return crmMiniChatClosePreview; }, set crmMiniChatClosePreview(v) { crmMiniChatClosePreview = v; },
    get crmMiniChatConfirmPreview() { return crmMiniChatConfirmPreview; }, set crmMiniChatConfirmPreview(v) { crmMiniChatConfirmPreview = v; },
    get crmMiniChatSendMedia() { return crmMiniChatSendMedia; }, set crmMiniChatSendMedia(v) { crmMiniChatSendMedia = v; },
    get crmMiniChatToggleRecord() { return crmMiniChatToggleRecord; }, set crmMiniChatToggleRecord(v) { crmMiniChatToggleRecord = v; },
    get crmMiniChatCancelRecord() { return crmMiniChatCancelRecord; }, set crmMiniChatCancelRecord(v) { crmMiniChatCancelRecord = v; },
    get crmMiniChatStopRecord() { return crmMiniChatStopRecord; }, set crmMiniChatStopRecord(v) { crmMiniChatStopRecord = v; },
    get abrirChatOuWhatsappDesdeCrmCard() { return abrirChatOuWhatsappDesdeCrmCard; }, set abrirChatOuWhatsappDesdeCrmCard(v) { abrirChatOuWhatsappDesdeCrmCard = v; },
    get tentarAbrirCardDaUrlAposRender() { return tentarAbrirCardDaUrlAposRender; }, set tentarAbrirCardDaUrlAposRender(v) { tentarAbrirCardDaUrlAposRender = v; },
    get iniciarLeiturasQuadro() { return iniciarLeiturasQuadro; }, set iniciarLeiturasQuadro(v) { iniciarLeiturasQuadro = v; },
    get carregarEtapas() { return carregarEtapas; }, set carregarEtapas(v) { carregarEtapas = v; },
    get applyEtapaNomeVisivel() { return applyEtapaNomeVisivel; }, set applyEtapaNomeVisivel(v) { applyEtapaNomeVisivel = v; },
    get renderizarEtapas() { return renderizarEtapas; }, set renderizarEtapas(v) { renderizarEtapas = v; },
    get atualizarBtnDefinirEtapasTipos() { return atualizarBtnDefinirEtapasTipos; }, set atualizarBtnDefinirEtapasTipos(v) { atualizarBtnDefinirEtapasTipos = v; },
    get popularSelectsDefinirEtapasTipos() { return popularSelectsDefinirEtapasTipos; }, set popularSelectsDefinirEtapasTipos(v) { popularSelectsDefinirEtapasTipos = v; },
    get abrirModalDefinirEtapasTipos() { return abrirModalDefinirEtapasTipos; }, set abrirModalDefinirEtapasTipos(v) { abrirModalDefinirEtapasTipos = v; },
    get fecharModalDefinirEtapasTipos() { return fecharModalDefinirEtapasTipos; }, set fecharModalDefinirEtapasTipos(v) { fecharModalDefinirEtapasTipos = v; },
    get validarSelecoesEtapasTipos() { return validarSelecoesEtapasTipos; }, set validarSelecoesEtapasTipos(v) { validarSelecoesEtapasTipos = v; },
    get salvarDefinirEtapasTipos() { return salvarDefinirEtapasTipos; }, set salvarDefinirEtapasTipos(v) { salvarDefinirEtapasTipos = v; },
    get atualizarPipelineValorTopo() { return atualizarPipelineValorTopo; }, set atualizarPipelineValorTopo(v) { atualizarPipelineValorTopo = v; },
    get criarCardElement() { return criarCardElement; }, set criarCardElement(v) { criarCardElement = v; },
    get excluirCard() { return excluirCard; }, set excluirCard(v) { excluirCard = v; },
    get moverEtapa() { return moverEtapa; }, set moverEtapa(v) { moverEtapa = v; },
    get moverCard() { return moverCard; }, set moverCard(v) { moverCard = v; },
    get criarNovaEtapa() { return criarNovaEtapa; }, set criarNovaEtapa(v) { criarNovaEtapa = v; },
    get salvarNovaEtapa() { return salvarNovaEtapa; }, set salvarNovaEtapa(v) { salvarNovaEtapa = v; },
    get abrirModalCriarCard() { return abrirModalCriarCard; }, set abrirModalCriarCard(v) { abrirModalCriarCard = v; },
    get fecharModalCriarCard() { return fecharModalCriarCard; }, set fecharModalCriarCard(v) { fecharModalCriarCard = v; },
    get formatarTelefone() { return formatarTelefone; }, set formatarTelefone(v) { formatarTelefone = v; },
    get formatarValor() { return formatarValor; }, set formatarValor(v) { formatarValor = v; },
    get valorParaNumero() { return valorParaNumero; }, set valorParaNumero(v) { valorParaNumero = v; },
    get adicionarTarefa() { return adicionarTarefa; }, set adicionarTarefa(v) { adicionarTarefa = v; },
    get salvarCard() { return salvarCard; }, set salvarCard(v) { salvarCard = v; },
    get escapeHtmlAttrDetalhes() { return escapeHtmlAttrDetalhes; }, set escapeHtmlAttrDetalhes(v) { escapeHtmlAttrDetalhes = v; },
    get escapeHtmlTextareaDetalhes() { return escapeHtmlTextareaDetalhes; }, set escapeHtmlTextareaDetalhes(v) { escapeHtmlTextareaDetalhes = v; },
    get escapeHtmlDetalhesDisplay() { return escapeHtmlDetalhesDisplay; }, set escapeHtmlDetalhesDisplay(v) { escapeHtmlDetalhesDisplay = v; },
    get highlightTextoBuscaContato() { return highlightTextoBuscaContato; }, set highlightTextoBuscaContato(v) { highlightTextoBuscaContato = v; },
    get highlightTelefoneBuscaContato() { return highlightTelefoneBuscaContato; }, set highlightTelefoneBuscaContato(v) { highlightTelefoneBuscaContato = v; },
    get obterContaIdModalCrm() { return obterContaIdModalCrm; }, set obterContaIdModalCrm(v) { obterContaIdModalCrm = v; },
    get carregarContatosParaModalCrm() { return carregarContatosParaModalCrm; }, set carregarContatosParaModalCrm(v) { carregarContatosParaModalCrm = v; },
    get garantirContatoNoCachePorId() { return garantirContatoNoCachePorId; }, set garantirContatoNoCachePorId(v) { garantirContatoNoCachePorId = v; },
    get nomePareceTelefoneCard() { return nomePareceTelefoneCard; }, set nomePareceTelefoneCard(v) { nomePareceTelefoneCard = v; },
    get nomeExibicaoCardSeguro() { return nomeExibicaoCardSeguro; }, set nomeExibicaoCardSeguro(v) { nomeExibicaoCardSeguro = v; },
    get enriquecerEtapasComNomeContato() { return enriquecerEtapasComNomeContato; }, set enriquecerEtapasComNomeContato(v) { enriquecerEtapasComNomeContato = v; },
    get persistirTarefasEHistoricoCard() { return persistirTarefasEHistoricoCard; }, set persistirTarefasEHistoricoCard(v) { persistirTarefasEHistoricoCard = v; },
    get criarEventoHistoricoTarefa() { return criarEventoHistoricoTarefa; }, set criarEventoHistoricoTarefa(v) { criarEventoHistoricoTarefa = v; },
    get buscarContatosServidorModalCrm() { return buscarContatosServidorModalCrm; }, set buscarContatosServidorModalCrm(v) { buscarContatosServidorModalCrm = v; },
    get obterFonteContatosParaPicker() { return obterFonteContatosParaPicker; }, set obterFonteContatosParaPicker(v) { obterFonteContatosParaPicker = v; },
    get normalizarIdContatoDetalhes() { return normalizarIdContatoDetalhes; }, set normalizarIdContatoDetalhes(v) { normalizarIdContatoDetalhes = v; },
    get normalizarDigitosDetalhes() { return normalizarDigitosDetalhes; }, set normalizarDigitosDetalhes(v) { normalizarDigitosDetalhes = v; },
    get isBrTelefoneFixoDigitsDetalhes() { return isBrTelefoneFixoDigitsDetalhes; }, set isBrTelefoneFixoDigitsDetalhes(v) { isBrTelefoneFixoDigitsDetalhes = v; },
    get buildTelefoneVariantesDetalhes() { return buildTelefoneVariantesDetalhes; }, set buildTelefoneVariantesDetalhes(v) { buildTelefoneVariantesDetalhes = v; },
    get contatoCombinaFiltroDetalhes() { return contatoCombinaFiltroDetalhes; }, set contatoCombinaFiltroDetalhes(v) { contatoCombinaFiltroDetalhes = v; },
    get normalizeBuscaTextoContatoDetalhes() { return normalizeBuscaTextoContatoDetalhes; }, set normalizeBuscaTextoContatoDetalhes(v) { normalizeBuscaTextoContatoDetalhes = v; },
    get contatoIniciaComBuscaDetalhes() { return contatoIniciaComBuscaDetalhes; }, set contatoIniciaComBuscaDetalhes(v) { contatoIniciaComBuscaDetalhes = v; },
    get ordenarContatosBuscaDetalhes() { return ordenarContatosBuscaDetalhes; }, set ordenarContatosBuscaDetalhes(v) { ordenarContatosBuscaDetalhes = v; },
    get buildRowsContatosDetalhesModal() { return buildRowsContatosDetalhesModal; }, set buildRowsContatosDetalhesModal(v) { buildRowsContatosDetalhesModal = v; },
    get htmlContatoRowDetalhes() { return htmlContatoRowDetalhes; }, set htmlContatoRowDetalhes(v) { htmlContatoRowDetalhes = v; },
    get buildDetalhesContatoResumoHtml() { return buildDetalhesContatoResumoHtml; }, set buildDetalhesContatoResumoHtml(v) { buildDetalhesContatoResumoHtml = v; },
    get detalhesDeveMostrarListaContatos() { return detalhesDeveMostrarListaContatos; }, set detalhesDeveMostrarListaContatos(v) { detalhesDeveMostrarListaContatos = v; },
    get aplicarVisibilidadePickerContatoDetalhes() { return aplicarVisibilidadePickerContatoDetalhes; }, set aplicarVisibilidadePickerContatoDetalhes(v) { aplicarVisibilidadePickerContatoDetalhes = v; },
    get detalhesContatoAbrirTrocar() { return detalhesContatoAbrirTrocar; }, set detalhesContatoAbrirTrocar(v) { detalhesContatoAbrirTrocar = v; },
    get criarDeveMostrarListaContatos() { return criarDeveMostrarListaContatos; }, set criarDeveMostrarListaContatos(v) { criarDeveMostrarListaContatos = v; },
    get aplicarVisibilidadePickerContatoCriar() { return aplicarVisibilidadePickerContatoCriar; }, set aplicarVisibilidadePickerContatoCriar(v) { aplicarVisibilidadePickerContatoCriar = v; },
    get criarContatoAbrirTrocar() { return criarContatoAbrirTrocar; }, set criarContatoAbrirTrocar(v) { criarContatoAbrirTrocar = v; },
    get sincronizarPainelResumoContatoCriar() { return sincronizarPainelResumoContatoCriar; }, set sincronizarPainelResumoContatoCriar(v) { sincronizarPainelResumoContatoCriar = v; },
    get agendarBuscaContatosModalCrm() { return agendarBuscaContatosModalCrm; }, set agendarBuscaContatosModalCrm(v) { agendarBuscaContatosModalCrm = v; },
    get renderCriarListaContatos() { return renderCriarListaContatos; }, set renderCriarListaContatos(v) { renderCriarListaContatos = v; },
    get renderCriarListaContatosAsync() { return renderCriarListaContatosAsync; }, set renderCriarListaContatosAsync(v) { renderCriarListaContatosAsync = v; },
    get selecionarContatoCriarRow() { return selecionarContatoCriarRow; }, set selecionarContatoCriarRow(v) { selecionarContatoCriarRow = v; },
    get editarDeveMostrarListaContatos() { return editarDeveMostrarListaContatos; }, set editarDeveMostrarListaContatos(v) { editarDeveMostrarListaContatos = v; },
    get aplicarVisibilidadePickerContatoEditar() { return aplicarVisibilidadePickerContatoEditar; }, set aplicarVisibilidadePickerContatoEditar(v) { aplicarVisibilidadePickerContatoEditar = v; },
    get editarContatoAbrirTrocar() { return editarContatoAbrirTrocar; }, set editarContatoAbrirTrocar(v) { editarContatoAbrirTrocar = v; },
    get sincronizarPainelResumoContatoEditar() { return sincronizarPainelResumoContatoEditar; }, set sincronizarPainelResumoContatoEditar(v) { sincronizarPainelResumoContatoEditar = v; },
    get aplicarSelecaoInicialContatosEditar() { return aplicarSelecaoInicialContatosEditar; }, set aplicarSelecaoInicialContatosEditar(v) { aplicarSelecaoInicialContatosEditar = v; },
    get renderEditarListaContatos() { return renderEditarListaContatos; }, set renderEditarListaContatos(v) { renderEditarListaContatos = v; },
    get renderEditarListaContatosAsync() { return renderEditarListaContatosAsync; }, set renderEditarListaContatosAsync(v) { renderEditarListaContatosAsync = v; },
    get selecionarContatoEditarRow() { return selecionarContatoEditarRow; }, set selecionarContatoEditarRow(v) { selecionarContatoEditarRow = v; },
    get sincronizarPainelResumoContatoDetalhes() { return sincronizarPainelResumoContatoDetalhes; }, set sincronizarPainelResumoContatoDetalhes(v) { sincronizarPainelResumoContatoDetalhes = v; },
    get renderDetalhesListaContatos() { return renderDetalhesListaContatos; }, set renderDetalhesListaContatos(v) { renderDetalhesListaContatos = v; },
    get renderDetalhesListaContatosAsync() { return renderDetalhesListaContatosAsync; }, set renderDetalhesListaContatosAsync(v) { renderDetalhesListaContatosAsync = v; },
    get selecionarContatoDetalhesRow() { return selecionarContatoDetalhesRow; }, set selecionarContatoDetalhesRow(v) { selecionarContatoDetalhesRow = v; },
    get resolverNomeCardParaSalvarDetalhes() { return resolverNomeCardParaSalvarDetalhes; }, set resolverNomeCardParaSalvarDetalhes(v) { resolverNomeCardParaSalvarDetalhes = v; },
    get resolverNomeContatoCadastroDetalhes() { return resolverNomeContatoCadastroDetalhes; }, set resolverNomeContatoCadastroDetalhes(v) { resolverNomeContatoCadastroDetalhes = v; },
    get aplicarSelecaoInicialContatosDetalhes() { return aplicarSelecaoInicialContatosDetalhes; }, set aplicarSelecaoInicialContatosDetalhes(v) { aplicarSelecaoInicialContatosDetalhes = v; },
    get parseHistoricoCRM() { return parseHistoricoCRM; }, set parseHistoricoCRM(v) { parseHistoricoCRM = v; },
    get formatarDataHistoricoCRM() { return formatarDataHistoricoCRM; }, set formatarDataHistoricoCRM(v) { formatarDataHistoricoCRM = v; },
    get renderHistoricoCRMHtml() { return renderHistoricoCRMHtml; }, set renderHistoricoCRMHtml(v) { renderHistoricoCRMHtml = v; },
    get abrirModalDetalhesCard() { return abrirModalDetalhesCard; }, set abrirModalDetalhesCard(v) { abrirModalDetalhesCard = v; },
    get fecharModalDetalhesCard() { return fecharModalDetalhesCard; }, set fecharModalDetalhesCard(v) { fecharModalDetalhesCard = v; },
    get salvarCardDetalhes() { return salvarCardDetalhes; }, set salvarCardDetalhes(v) { salvarCardDetalhes = v; },
    get abrirModalEditarCard() { return abrirModalEditarCard; }, set abrirModalEditarCard(v) { abrirModalEditarCard = v; },
    get fecharModalEditarCard() { return fecharModalEditarCard; }, set fecharModalEditarCard(v) { fecharModalEditarCard = v; },
    get salvarEdicaoCard() { return salvarEdicaoCard; }, set salvarEdicaoCard(v) { salvarEdicaoCard = v; },
    get toggleTarefaConcluida() { return toggleTarefaConcluida; }, set toggleTarefaConcluida(v) { toggleTarefaConcluida = v; },
    get toggleCamposNovaTarefa() { return toggleCamposNovaTarefa; }, set toggleCamposNovaTarefa(v) { toggleCamposNovaTarefa = v; },
    get cancelarNovaTarefa() { return cancelarNovaTarefa; }, set cancelarNovaTarefa(v) { cancelarNovaTarefa = v; },
    get adicionarTarefaDetalhes() { return adicionarTarefaDetalhes; }, set adicionarTarefaDetalhes(v) { adicionarTarefaDetalhes = v; },
    get removerTarefaDetalhes() { return removerTarefaDetalhes; }, set removerTarefaDetalhes(v) { removerTarefaDetalhes = v; },
    get alterarDataTarefa() { return alterarDataTarefa; }, set alterarDataTarefa(v) { alterarDataTarefa = v; },
    get editarNomeEtapa() { return editarNomeEtapa; }, set editarNomeEtapa(v) { editarNomeEtapa = v; },
    get abrirModalExcluirEtapa() { return abrirModalExcluirEtapa; }, set abrirModalExcluirEtapa(v) { abrirModalExcluirEtapa = v; },
    get fecharModalExcluirEtapa() { return fecharModalExcluirEtapa; }, set fecharModalExcluirEtapa(v) { fecharModalExcluirEtapa = v; },
    get confirmarExcluirEtapa() { return confirmarExcluirEtapa; }, set confirmarExcluirEtapa(v) { confirmarExcluirEtapa = v; },
    get initCarregarEtapas() { return initCarregarEtapas; }, set initCarregarEtapas(v) { initCarregarEtapas = v; },
    get initDarkMode() { return initDarkMode; }, set initDarkMode(v) { initDarkMode = v; },
    get applyTheme() { return applyTheme; }, set applyTheme(v) { applyTheme = v; },
    get setCookie() { return setCookie; },
    get verificarMostrarMenuAdmin() { return verificarMostrarMenuAdmin; }, set verificarMostrarMenuAdmin(v) { verificarMostrarMenuAdmin = v; },
    get normalizeMenuOcultarId() { return normalizeMenuOcultarId; }, set normalizeMenuOcultarId(v) { normalizeMenuOcultarId = v; },
    get applyMenuOcultarClasses() { return applyMenuOcultarClasses; }, set applyMenuOcultarClasses(v) { applyMenuOcultarClasses = v; },
    get initMenuOcultar() { return initMenuOcultar; }, set initMenuOcultar(v) { initMenuOcultar = v; },
    get clearMenuOcultarCache() { return clearMenuOcultarCache; }, set clearMenuOcultarCache(v) { clearMenuOcultarCache = v; },
});
// Funções utilitárias (copiadas de outras paginas)
// getCookie: declarada de novo mais abaixo (no script antigo já valia a última).

/** Obtém o quadroId apenas da URL (?quadroId=). */
function getQuadroIdFromUrl() {
    const params = new URLSearchParams(window.location.search);
    const id = params.get('quadroId');
    return (id != null && id !== '') ? id : null;
}

/** Deep link: abrir modal do card (?cardId=), usado pelo chat / detalhes do contato. */
function getCardIdFromUrl() {
    const params = new URLSearchParams(window.location.search);
    const id = params.get('cardId');
    return (id != null && id !== '') ? id : null;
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
                    .select('contaId, SAAS_Contas(status)')
                    .eq('auth_user_id', user.id)
                    .single();
                
                if (!usuarioError && usuarioData && usuarioData.contaId) {
                    // Se status for false, fazer logout e redirecionar para acesso-bloqueado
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
    if (!contaId) {
        return null;
    }
    return contaId;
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
        return false;
    }
    const { data: { session }, error: sessionError } = await window.supabase.auth.getSession();
    if (sessionError || !session || !session.access_token) {
        window.location.replace('__HUB_BACK_URL__/login');
        return false;
    }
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
        window.location.replace('__HUB_BACK_URL__/login');
        return false;
    }
    return contaId;
}

function navigateToPage(url) {
    if (url.startsWith('http://') || url.startsWith('https://')) {
        window.location.href = url;
    } else {
        window.location.href = url;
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

// ===== FUNÇÕES DO MENU MOBILE =====
function toggleMobileMenu() {
    const sidebar = document.querySelector('.sidebar');
    console.log('Toggle mobile menu clicked');
    
    if (sidebar.classList.contains('mobile-open')) {
        closeMobileMenu();
    } else {
        openMobileMenu();
    }
}

function openMobileMenu() {
    const sidebar = document.querySelector('.sidebar');
    const overlay = document.getElementById('sidebarOverlay');
    
    console.log('Opening mobile menu');
    
    sidebar.classList.add('mobile-open');
    overlay.classList.add('active');
    document.body.style.overflow = 'hidden';
    
    // Garantir que o menu seja visível
    sidebar.style.pointerEvents = 'auto';
}

function closeMobileMenu() {
    const sidebar = document.querySelector('.sidebar');
    const overlay = document.getElementById('sidebarOverlay');
    
    console.log('Closing mobile menu');
    
    sidebar.classList.remove('mobile-open');
    overlay.classList.remove('active');
    document.body.style.overflow = '';
    
    // Garantir que o menu seja desabilitado quando fechado
    sidebar.style.pointerEvents = 'none';
}

// ===== INICIALIZAÇÃO DO MENU MOBILE =====
function initMobileMenu() {
    console.log('Inicializando menu mobile');
    
    // Fechar menu ao redimensionar para desktop
    window.addEventListener('resize', function() {
        if (window.innerWidth > 768) {
            closeMobileMenu();
        }
    });
    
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
    
    // Fechar menu ao clicar no overlay
    const overlay = document.getElementById('sidebarOverlay');
    if (overlay) {
        overlay.addEventListener('click', function(e) {
            e.stopPropagation();
            closeMobileMenu();
        });
    }
    
    // Prevenir propagação de eventos no sidebar
    const sidebar = document.querySelector('.sidebar');
    if (sidebar) {
        sidebar.addEventListener('click', function(e) {
            e.stopPropagation();
        });
    }
}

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
    
    // Limpar sessionStorage e localStorage
    sessionStorage.clear();
    localStorage.clear();
    
    // Redirecionar para pagina de login
    window.location.href = '__HUB_BACK_URL__/login';
}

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

function showConfirmDialog(message) {
    return new Promise((resolve) => {
        const overlay = document.createElement('div');
        overlay.style.cssText = 'position:fixed;inset:0;background:rgba(15,23,42,.55);display:flex;align-items:center;justify-content:center;z-index:100000;padding:16px;';
        const box = document.createElement('div');
        box.style.cssText = 'width:100%;max-width:460px;background:#fff;border-radius:16px;padding:20px;box-shadow:0 20px 45px rgba(2,6,23,.3);';
        box.innerHTML = `
            <h3 style="margin:0 0 10px 0;font-size:18px;font-weight:700;color:#0f172a;">Confirmar ação</h3>
            <p style="margin:0 0 18px 0;font-size:14px;line-height:1.6;color:#334155;">${String(message || '').replace(/</g, '&lt;').replace(/\n/g, '<br>')}</p>
            <div style="display:flex;justify-content:flex-end;gap:10px;">
                <button type="button" data-cancel style="border:1px solid #cbd5e1;background:#fff;color:#334155;padding:10px 14px;border-radius:10px;font-weight:600;cursor:pointer;">Cancelar</button>
                <button type="button" data-confirm style="border:0;background:#dc2626;color:#fff;padding:10px 14px;border-radius:10px;font-weight:600;cursor:pointer;">Confirmar</button>
            </div>
        `;
        overlay.appendChild(box);
        document.body.appendChild(overlay);
        const close = (value) => {
            overlay.remove();
            resolve(value);
        };
        overlay.addEventListener('click', (event) => {
            if (event.target === overlay) close(false);
        });
        box.querySelector('[data-cancel]').addEventListener('click', () => close(false));
        box.querySelector('[data-confirm]').addEventListener('click', () => close(true));
    });
}

// Variáveis globais
let etapas = [];
let quadroId = null;
let quadroNomeAtual = '';
let crmEtapasEtiquetaModalEtapaId = null;
let crmDeepLinkCardAttempted = false;
let etapaCriandoId = null;
let cardEditandoId = null;
let etapaAtualCriarCard = null;
const CRM_ETAPA_TIPOS = ['venda', 'perda', 'agendamento'];
const CRM_ETAPA_TIPO_LABELS = { venda: 'Venda', perda: 'Perda', agendamento: 'Agendamento' };
let detalhesContatoModoTrocar = false;
let criarContatoModoTrocar = false;
let editarContatoModoTrocar = false;
let contatosDisponiveis = [];
let searchTimeout = null;
const CRM_ETAPAS_CHAT_PAGE_URL = '__HUB_BACK_URL__/chat';
/** Mesma chave que chat.html (CHAT_PENDING_SELECT_CONVERSA_KEY): abre conversa como clique na lista, sem ?conversa= na URL. */
const CRM_CHAT_PENDING_SELECT_CONVERSA_KEY = 'saas_chat_pending_select_conversa_id';

let crmEtapasContactDetailOpenedId = null;
let crmEtapasContactDetailContato = null;
let crmEtapasDetalheAllEtiquetas = {};
let crmEtapasConversaConexaoModalResolver = null;
let crmEtapasCampoValorRowId = null;

function escapeHtmlCrmEtapasCd(s) {
    return String(s ?? '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');
}

function formatDateCrmEtapasCd(dt) {
    if (!dt) return '-';
    const d = new Date(dt);
    if (isNaN(d.getTime())) return '-';
    return d.toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit', year: 'numeric' });
}

function getDisplayPhoneCrmEtapasCd(c) {
    if (!c) return '';
    if (c.tipo === 'grupo') return (c.variaveis && c.variaveis.whatsappId) ? String(c.variaveis.whatsappId) : '';
    const t = c.telefone || '';
    if (!t) return '';
    return t.replace(/@s\.whatsapp\.net$/i, '');
}

function crmEtapasCloseEtiquetaPicker() {
    const p = document.getElementById('crmEtapasContactDetailEtiquetaPicker');
    const b = document.getElementById('crmEtapasContactDetailEtiquetaAddBtn');
    if (p) { p.hidden = true; p.classList.remove('open'); }
    if (b) b.setAttribute('aria-expanded', 'false');
}

function fecharCrmEtapasContactDetailModal() {
    crmEtapasCloseEtiquetaPicker();
    crmEtapasCloseCampoValorModal();
    crmEtapasCloseNotaCompleta();
    document.getElementById('crmEtapasContactDetailOverlay')?.classList.remove('active');
    crmEtapasContactDetailOpenedId = null;
    crmEtapasContactDetailContato = null;
}

function crmEtapasMountCampoValorInputByTipo(tipo) {
    const wrap = document.getElementById('crmEtapasCampoValorDynamicMount');
    if (!wrap) return;
    const t = String(tipo || 'texto');
    if (t === 'boolean') {
        wrap.innerHTML = '<select id="crmEtapasCampoValorBoolean"><option value="true">Sim</option><option value="false">Nao</option></select>';
        return;
    }
    if (t === 'numero') {
        wrap.innerHTML = '<input type="number" id="crmEtapasCampoValorInputNum" step="any" placeholder="0">';
        return;
    }
    if (t === 'data') {
        wrap.innerHTML = '<input type="date" id="crmEtapasCampoValorInputDate">';
        return;
    }
    wrap.innerHTML = '<input type="text" id="crmEtapasCampoValorInputText" placeholder="Digite o valor">';
}

function crmEtapasOnCampoValorSelectChange() {
    const sel = document.getElementById('crmEtapasCampoValorSelect');
    if (!sel || sel.disabled) return;
    if (!sel.value || sel.value === '') {
        const wrap = document.getElementById('crmEtapasCampoValorDynamicMount');
        if (wrap) wrap.innerHTML = '<input type="text" id="crmEtapasCampoValorInputText" placeholder="Selecione um campo acima" disabled>';
        return;
    }
    const opt = sel.options[sel.selectedIndex];
    const tipo = opt ? (opt.getAttribute('data-tipo') || 'texto') : 'texto';
    crmEtapasMountCampoValorInputByTipo(tipo);
}

function crmEtapasCloseCampoValorModal() {
    crmEtapasCampoValorRowId = null;
    const sel = document.getElementById('crmEtapasCampoValorSelect');
    if (sel) sel.disabled = false;
    document.getElementById('crmEtapasCampoValorOverlay')?.classList.remove('show');
}

async function crmEtapasOpenCampoValorModal() {
    crmEtapasCampoValorRowId = null;
    const modal = document.getElementById('crmEtapasCampoValorOverlay');
    const sel = document.getElementById('crmEtapasCampoValorSelect');
    const titleEl = document.getElementById('crmEtapasCampoValorModalTitle');
    if (!modal || !sel || crmEtapasContactDetailOpenedId == null) return;
    if (titleEl) titleEl.textContent = 'Atribuir campo';
    sel.disabled = false;
    let contaId;
    try { contaId = await obterUserIdComStatus(); } catch (e) { if (e.message === 'STATUS_BLOQUEADO') return; showToast('Sessão inválida.', 'error'); return; }
    if (!contaId) return;
    const { data: campos, error } = await window.supabase
        .from('SAAS_Campos_Personalizados')
        .select('id, nome, tipo')
        .eq('contaId', contaId)
        .order('nome', { ascending: true });
    if (error) { showToast('Nao foi possível carregar os campos.', 'error'); return; }
    const list = campos || [];
    if (!list.length) { showToast('Cadastre campos em Configuracoes primeiro.', 'info'); return; }
    sel.innerHTML = '<option value="" selected>Selecione um campo</option>' + list.map(c =>
        '<option value="' + escapeHtmlCrmEtapasCd(String(c.id)) + '" data-tipo="' + escapeHtmlCrmEtapasCd(String(c.tipo || 'texto')) + '">' + escapeHtmlCrmEtapasCd(c.nome || ('Campo ' + c.id)) + '</option>'
    ).join('');
    crmEtapasOnCampoValorSelectChange();
    modal.classList.add('show');
}

function crmEtapasEditarCampoValorFromBtn(btn) {
    if (!btn) return;
    const vid = Number(btn.getAttribute('data-cp-vid'));
    const idCampo = Number(btn.getAttribute('data-cp-campo'));
    let tipo = 'texto';
    let rawVal = '';
    try { tipo = decodeURIComponent(btn.getAttribute('data-cp-tipo') || 'texto'); } catch (e) {}
    try { rawVal = decodeURIComponent(btn.getAttribute('data-cp-raw') || ''); } catch (e) {}
    crmEtapasEditarCampoValor(vid, idCampo, tipo, rawVal);
}

async function crmEtapasEditarCampoValor(vid, idCampo, tipo, valorRaw) {
    crmEtapasCampoValorRowId = vid;
    const modal = document.getElementById('crmEtapasCampoValorOverlay');
    const sel = document.getElementById('crmEtapasCampoValorSelect');
    const titleEl = document.getElementById('crmEtapasCampoValorModalTitle');
    if (!modal || !sel || crmEtapasContactDetailOpenedId == null) return;
    sel.disabled = true;
    if (titleEl) titleEl.textContent = 'Editar valor';
    let contaId;
    try { contaId = await obterUserIdComStatus(); } catch (e) { if (e.message === 'STATUS_BLOQUEADO') return; showToast('Sessão inválida.', 'error'); return; }
    if (!contaId) return;
    const { data: campos, error } = await window.supabase
        .from('SAAS_Campos_Personalizados')
        .select('id, nome, tipo')
        .eq('contaId', contaId)
        .order('nome', { ascending: true });
    if (error) { showToast('Nao foi possível abrir edicao.', 'error'); sel.disabled = false; crmEtapasCampoValorRowId = null; return; }
    sel.innerHTML = (campos || []).map(c =>
        '<option value="' + escapeHtmlCrmEtapasCd(String(c.id)) + '" data-tipo="' + escapeHtmlCrmEtapasCd(String(c.tipo || 'texto')) + '">' + escapeHtmlCrmEtapasCd(c.nome || ('Campo ' + c.id)) + '</option>'
    ).join('');
    sel.value = String(idCampo);
    crmEtapasMountCampoValorInputByTipo(tipo);
    const t = String(tipo || 'texto');
    const v = valorRaw == null ? '' : String(valorRaw);
    if (t === 'boolean') {
        const b = document.getElementById('crmEtapasCampoValorBoolean');
        if (b) b.value = (v === 'true' || v === '1' || v.toLowerCase() === 'sim') ? 'true' : 'false';
    } else if (t === 'numero') {
        const n = document.getElementById('crmEtapasCampoValorInputNum');
        if (n) n.value = v;
    } else if (t === 'data') {
        const d = document.getElementById('crmEtapasCampoValorInputDate');
        if (d) d.value = v.length >= 10 ? v.slice(0, 10) : v;
    } else {
        const tx = document.getElementById('crmEtapasCampoValorInputText');
        if (tx) tx.value = v;
    }
    modal.classList.add('show');
}

async function crmEtapasSaveCampoValorModal() {
    const sel = document.getElementById('crmEtapasCampoValorSelect');
    if (!sel || crmEtapasContactDetailOpenedId == null) return;
    const idCampo = parseInt(sel.value, 10);
    if (!Number.isFinite(idCampo)) { showToast('Selecione um campo.', 'error'); return; }
    const opt = sel.options[sel.selectedIndex];
    const tipo = opt ? (opt.getAttribute('data-tipo') || 'texto') : 'texto';
    let valorStr = '';
    if (tipo === 'boolean') {
        const b = document.getElementById('crmEtapasCampoValorBoolean');
        valorStr = b ? String(b.value) : 'false';
    } else if (tipo === 'numero') {
        const n = document.getElementById('crmEtapasCampoValorInputNum');
        if (!n || n.value === '') { showToast('Informe um numero.', 'error'); return; }
        valorStr = String(n.value);
    } else if (tipo === 'data') {
        const d = document.getElementById('crmEtapasCampoValorInputDate');
        if (!d || !d.value) { showToast('Informe a data.', 'error'); return; }
        valorStr = d.value;
    } else {
        const t = document.getElementById('crmEtapasCampoValorInputText');
        valorStr = (t && t.value != null) ? String(t.value).trim() : '';
        if (!valorStr) { showToast('Informe o valor.', 'error'); return; }
    }
    let contaId;
    try { contaId = await obterUserIdComStatus(); } catch (e) { if (e.message === 'STATUS_BLOQUEADO') return; showToast('Sessão inválida.', 'error'); return; }
    if (!contaId) return;
    const isEdit = crmEtapasCampoValorRowId != null;
    const btn = document.getElementById('crmEtapasCampoValorSaveBtn');
    if (btn) btn.disabled = true;
    try {
        if (isEdit) {
            const { error } = await window.supabase
                .from('SAAS_Valores_Campos_Personalizados')
                .update({ valor: valorStr })
                .eq('id', crmEtapasCampoValorRowId)
                .eq('contaId', contaId);
            if (error) throw error;
        } else {
            const { error } = await window.supabase
                .from('SAAS_Valores_Campos_Personalizados')
                .upsert({ idCampo, idContato: crmEtapasContactDetailOpenedId, contaId, valor: valorStr }, { onConflict: 'idCampo,idContato' });
            if (error) throw error;
        }
        showToast('Valor salvo.', 'success');
        crmEtapasCloseCampoValorModal();
        await crmEtapasRefreshCamposPersonalizados(crmEtapasContactDetailOpenedId);
    } catch (e) {
        showToast('Nao foi possível salvar.', 'error');
    } finally {
        if (btn) btn.disabled = false;
    }
}

async function crmEtapasRemoverCampoValor(valorId) {
    if (!valorId) return;
    if (!confirm('Remover este valor do campo?')) return;
    let contaId;
    try { contaId = await obterUserIdComStatus(); } catch (e) { if (e.message === 'STATUS_BLOQUEADO') return; showToast('Sessão inválida.', 'error'); return; }
    if (!contaId) return;
    const { error } = await window.supabase.from('SAAS_Valores_Campos_Personalizados').delete().eq('id', valorId).eq('contaId', contaId);
    if (error) { showToast('Nao foi possível remover.', 'error'); return; }
    showToast('Valor removido.', 'success');
    await crmEtapasRefreshCamposPersonalizados(crmEtapasContactDetailOpenedId);
}

function crmEtapasFormatValorCampo(tipo, valor) {
    if (valor == null || String(valor).trim() === '') return '—';
    const t = String(tipo || 'texto');
    if (t === 'boolean') {
        const s = String(valor).toLowerCase();
        if (s === 'true' || s === '1' || s === 'sim') return 'Sim';
        if (s === 'false' || s === '0' || s === 'nao' || s === 'nao') return 'Nao';
    }
    if (t === 'data') {
        const d = String(valor).slice(0, 10);
        if (/^\d{4}-\d{2}-\d{2}$/.test(d)) {
            const [y, mo, da] = d.split('-');
            return da + '/' + mo + '/' + y;
        }
    }
    return String(valor);
}

async function crmEtapasRefreshCamposPersonalizados(contatoId) {
    const mount = document.getElementById('crmEtapasContactDetailCamposMount');
    if (!mount || contatoId == null) return;
    let contaId;
    try { contaId = await obterUserIdComStatus(); } catch (e) { if (e.message === 'STATUS_BLOQUEADO') return; throw e; }
    if (!contaId) { mount.innerHTML = '<p class="contact-detail-etiquetas-empty-hint">Sessão indisponível.</p>'; return; }
    let rows = [];
    const qEmb = await window.supabase
        .from('SAAS_Valores_Campos_Personalizados')
        .select('id, idCampo, valor, SAAS_Campos_Personalizados(nome, tipo)')
        .eq('idContato', contatoId)
        .eq('contaId', contaId);
    if (!qEmb.error && qEmb.data) {
        rows = (qEmb.data || []).map(r => {
            const rel = r.SAAS_Campos_Personalizados;
            const cp = rel && !Array.isArray(rel) ? rel : (Array.isArray(rel) && rel[0] ? rel[0] : null);
            return { id: r.id, idCampo: r.idCampo, valor: r.valor, _nome: cp ? cp.nome : null, _tipo: cp ? cp.tipo : null };
        });
    } else {
        const { data: vals, error: e1 } = await window.supabase.from('SAAS_Valores_Campos_Personalizados')
            .select('id, idCampo, valor').eq('idContato', contatoId).eq('contaId', contaId);
        if (e1) { mount.innerHTML = '<p class="contact-detail-etiquetas-empty-hint">Nao foi possível carregar.</p>'; return; }
        const base = vals || [];
        if (!base.length) { mount.innerHTML = '<p class="contact-detail-etiquetas-empty-hint">Nenhum valor preenchido.</p>'; return; }
        const ids = [...new Set(base.map(r => r.idCampo).filter(Boolean))];
        const { data: campos } = await window.supabase.from('SAAS_Campos_Personalizados').select('id, nome, tipo').eq('contaId', contaId).in('id', ids);
        const cmap = {};
        (campos || []).forEach(cp => { cmap[cp.id] = cp; });
        rows = base.map(r => ({ id: r.id, idCampo: r.idCampo, valor: r.valor, _nome: cmap[r.idCampo]?.nome || null, _tipo: cmap[r.idCampo]?.tipo || null }));
    }
    if (!rows.length) { mount.innerHTML = '<p class="contact-detail-etiquetas-empty-hint">Nenhum valor preenchido.</p>'; return; }
    const sorted = rows.slice().sort((a, b) => (a._nome || '').localeCompare(b._nome || '', 'pt-BR'));
    mount.innerHTML = sorted.map(r => {
        const nome = r._nome || ('Campo #' + r.idCampo);
        const tipo = r._tipo || 'texto';
        const vid = Number(r.id);
        const idCampoNum = Number(r.idCampo);
        const disp = crmEtapasFormatValorCampo(tipo, r.valor);
        const rawVal = r.valor == null ? '' : String(r.valor);
        const encTipo = encodeURIComponent(String(tipo));
        const encRaw = encodeURIComponent(rawVal);
        return '<div class="contact-detail-cp-row">' +
            '<div><p class="contact-detail-cp-row-k">' + escapeHtmlCrmEtapasCd(nome) + '</p><p class="contact-detail-cp-row-v">' + escapeHtmlCrmEtapasCd(disp) + '</p></div>' +
            '<div class="contact-detail-cp-actions">' +
            '<button type="button" class="contact-detail-cp-edit" aria-label="Editar valor" data-cp-vid="' + vid + '" data-cp-campo="' + idCampoNum + '" data-cp-tipo="' + crmEtapasEscapeHtmlAttr(encTipo) + '" data-cp-raw="' + crmEtapasEscapeHtmlAttr(encRaw) + '" onclick="crmEtapasEditarCampoValorFromBtn(this)"><span class="material-symbols-rounded" style="font-size:18px;line-height:1" aria-hidden="true">edit</span></button>' +
            '<button type="button" class="contact-detail-cp-remove" aria-label="Remover valor" onclick="crmEtapasRemoverCampoValor(' + vid + ')">&times;</button>' +
            '</div></div>';
    }).join('');
}

function crmEtapasRebuildEtiquetaMetaLocal(c) {
    const ids = c.etiquetaIds || [];
    const nomes = [];
    const cores = [];
    ids.forEach(eid => {
        const obj = crmEtapasDetalheAllEtiquetas[String(eid)] || crmEtapasDetalheAllEtiquetas[eid];
        const nome = obj && typeof obj === 'object' ? (obj.nome || '-') : (obj || '-');
        const cor = obj && typeof obj === 'object' && obj.cor ? obj.cor : '#6b7280';
        nomes.push(nome);
        cores.push(cor);
    });
    c.etiquetaNomes = nomes;
    c.etiquetaCores = cores;
    c.etiqueta = nomes.length ? nomes.join(', ') : '-';
}

function crmEtapasBuildEtiquetaChipsHtml(c) {
    const ids = c.etiquetaIds || [];
    if (!ids.length) {
        return '<span class="contact-detail-etiquetas-empty-hint">Nenhuma etiqueta vinculada.</span>';
    }
    return ids.map(eid => {
        const obj = crmEtapasDetalheAllEtiquetas[String(eid)] || crmEtapasDetalheAllEtiquetas[eid];
        const nome = obj && typeof obj === 'object' ? (obj.nome || 'Sem nome') : '-';
        const cor = obj && typeof obj === 'object' && obj.cor ? String(obj.cor).trim() : '#6b7280';
        const safeCor = /^#[0-9a-fA-F]{6}$/i.test(cor) ? cor : '#6b7280';
        const isHex = /^#[0-9a-fA-F]{6}$/.test(safeCor);
        const bg = isHex ? safeCor + '28' : 'rgba(107,114,128,0.2)';
        const eidStr = String(eid);
        return '<span class="contact-detail-etiqueta-chip etiqueta-tag" style="background:' + bg + ';color:' + safeCor + ';border-color:' + safeCor + '33">' +
            '<span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;max-width:200px">' + escapeHtmlCrmEtapasCd(nome) + '</span>' +
            '<button type="button" class="contact-detail-etiqueta-chip-remove" aria-label="Remover etiqueta" onclick="event.stopPropagation();crmEtapasContactDetailRemoveEtiquetaChip(\'' + eidStr + '\')">&times;</button>' +
            '</span>';
    }).join('');
}

function crmEtapasBuildEtiquetaPickerRowsHTML(c) {
    const entries = Object.keys(crmEtapasDetalheAllEtiquetas || {}).map(id => {
        const obj = crmEtapasDetalheAllEtiquetas[id];
        if (!obj) return null;
        const nome = typeof obj === 'object' ? (obj.nome || 'Sem nome') : String(obj);
        const cor = typeof obj === 'object' && obj.cor ? obj.cor : '#6b7280';
        return { id: String(id), nome, cor };
    }).filter(Boolean).sort((a, b) => a.nome.localeCompare(b.nome, 'pt-BR'));
    if (entries.length === 0) {
        return '<div class="contact-detail-etiqueta-empty">Nenhuma etiqueta cadastrada na conta.</div>';
    }
    const idsSet = new Set((c.etiquetaIds || []).map(x => String(x)));
    return entries.map(({ id, nome, cor }) => {
        const on = idsSet.has(String(id));
        const safeCor = /^#[0-9a-fA-F]{6}$/i.test(String(cor).trim()) ? String(cor).trim() : '#6b7280';
        return '<button type="button" class="contact-detail-etiqueta-pick-row' + (on ? ' is-on' : '') + '" onclick="crmEtapasContactDetailPickerSelectEtiqueta(\'' + id + '\')">' +
            '<span class="contact-detail-etiqueta-pick-dot" style="background:' + escapeHtmlCrmEtapasCd(safeCor) + '"></span>' +
            '<span class="contact-detail-etiqueta-pick-label">' + escapeHtmlCrmEtapasCd(nome) + '</span>' +
            '<span class="contact-detail-etiqueta-pick-check">' + (on ? '&#10003;' : '') + '</span>' +
            '</button>';
    }).join('');
}

function crmEtapasBuildEtiquetasWrapHTML(c) {
    return '<div class="contact-detail-etiquetas-wrap">' +
        '<div class="contact-detail-etiquetas-bar">' +
        '<div id="crmEtapasContactDetailEtiquetasChips" class="contact-detail-etiquetas-chips">' + crmEtapasBuildEtiquetaChipsHtml(c) + '</div>' +
        '<button type="button" class="contact-detail-etiqueta-add" id="crmEtapasContactDetailEtiquetaAddBtn" aria-label="Adicionar etiquetas" aria-expanded="false" onclick="event.stopPropagation();crmEtapasContactDetailToggleEtiquetaPicker()">+</button>' +
        '</div>' +
        '<div id="crmEtapasContactDetailEtiquetaPicker" class="contact-detail-etiqueta-picker" hidden>' +
        '<p class="contact-detail-etiqueta-picker-head">Todas as etiquetas</p>' +
        '<div id="crmEtapasContactDetailEtiquetaPickerList" class="contact-detail-etiqueta-picker-list"></div>' +
        '<p class="contact-detail-card-hint" style="margin:0;font-size:0.8rem;line-height:1.45">Novas etiquetas: pagina <a href="__HUB_BACK_URL__/contatos" target="_blank" rel="noopener noreferrer">Contatos</a>.</p>' +
        '</div></div>';
}

function crmEtapasContactDetailSyncEtiquetasDom() {
    const c = crmEtapasContactDetailContato;
    if (!c) return;
    const chips = document.getElementById('crmEtapasContactDetailEtiquetasChips');
    if (chips) chips.innerHTML = crmEtapasBuildEtiquetaChipsHtml(c);
    const picker = document.getElementById('crmEtapasContactDetailEtiquetaPicker');
    if (picker && !picker.hidden) {
        const list = document.getElementById('crmEtapasContactDetailEtiquetaPickerList');
        if (list) list.innerHTML = crmEtapasBuildEtiquetaPickerRowsHTML(c);
    }
}

function crmEtapasContactDetailToggleEtiquetaPicker() {
    const p = document.getElementById('crmEtapasContactDetailEtiquetaPicker');
    const b = document.getElementById('crmEtapasContactDetailEtiquetaAddBtn');
    if (!p) return;
    const willOpen = p.hidden;
    p.hidden = !willOpen;
    if (b) b.setAttribute('aria-expanded', willOpen ? 'true' : 'false');
    if (willOpen) {
        const c = crmEtapasContactDetailContato;
        const list = document.getElementById('crmEtapasContactDetailEtiquetaPickerList');
        if (list && c) list.innerHTML = crmEtapasBuildEtiquetaPickerRowsHTML(c);
    }
}

async function crmEtapasContactDetailPickerSelectEtiqueta(etiquetaIdStr) {
    const cid = crmEtapasContactDetailOpenedId;
    const c = crmEtapasContactDetailContato;
    if (cid == null || !c) return;
    const had = (c.etiquetaIds || []).some(x => String(x) === String(etiquetaIdStr));
    const wantAdd = !had;
    try {
        await crmEtapasContactDetailSetEtiqueta(etiquetaIdStr, wantAdd);
        const sid = String(etiquetaIdStr);
        const set = new Set((c.etiquetaIds || []).map(x => String(x)));
        if (wantAdd) set.add(sid); else set.delete(sid);
        c.etiquetaIds = [...set].map(x => parseInt(x, 10)).filter(n => !isNaN(n));
        crmEtapasRebuildEtiquetaMetaLocal(c);
        crmEtapasContactDetailSyncEtiquetasDom();
        try {
            const card = etapas.flatMap(e => e.cards || []).find(x => x && String(x.contatoId) === String(cid));
            if (card) {
                card.etiquetaIds = (c.etiquetaIds || []).slice();
                card.etiquetaNomes = (c.etiquetaNomes || []).slice();
                card.etiquetaCores = (c.etiquetaCores || []).slice();
            }
        } catch (e2) { /* ignore */ }
        showToast(wantAdd ? 'Etiqueta adicionada.' : 'Etiqueta removida.', 'success');
    } catch (err) {
        if (err && err.message !== 'STATUS_BLOQUEADO') {
            showToast((err && err.message) || 'Erro ao atualizar etiquetas.', 'error');
        }
    }
}

async function crmEtapasContactDetailRemoveEtiquetaChip(etiquetaIdStr) {
    const cid = crmEtapasContactDetailOpenedId;
    const c = crmEtapasContactDetailContato;
    if (cid == null || !c) return;
    const had = (c.etiquetaIds || []).some(x => String(x) === String(etiquetaIdStr));
    if (!had) return;
    try {
        await crmEtapasContactDetailSetEtiqueta(etiquetaIdStr, false);
        const set = new Set((c.etiquetaIds || []).map(x => String(x)));
        set.delete(String(etiquetaIdStr));
        c.etiquetaIds = [...set].map(x => parseInt(x, 10)).filter(n => !isNaN(n));
        crmEtapasRebuildEtiquetaMetaLocal(c);
        crmEtapasContactDetailSyncEtiquetasDom();
        try {
            const card = etapas.flatMap(e => e.cards || []).find(x => x && String(x.contatoId) === String(cid));
            if (card) {
                card.etiquetaIds = (c.etiquetaIds || []).slice();
                card.etiquetaNomes = (c.etiquetaNomes || []).slice();
                card.etiquetaCores = (c.etiquetaCores || []).slice();
            }
        } catch (e2) { /* ignore */ }
        showToast('Etiqueta removida.', 'success');
    } catch (err) {
        if (err && err.message !== 'STATUS_BLOQUEADO') {
            showToast((err && err.message) || 'Erro ao remover etiqueta.', 'error');
        }
    }
}

async function crmEtapasContactDetailSetEtiqueta(etiquetaIdStr, add) {
    const cid = crmEtapasContactDetailOpenedId;
    const eid = parseInt(etiquetaIdStr, 10);
    if (cid == null || isNaN(eid)) throw new Error('Dados inválidos.');
    let contaId;
    try {
        contaId = await obterUserIdComStatus();
    } catch (e) {
        if (e.message === 'STATUS_BLOQUEADO') throw e;
        throw e;
    }
    if (!contaId) throw new Error('Sessão expirada.');
    if (add) {
        const { error } = await window.supabase.from('SAAS_Contatos_Etiquetas').insert({
            contatoId: cid, etiquetaId: eid, contaId
        });
        if (error) throw new Error(error.message || 'Erro ao vincular etiqueta.');
    } else {
        const { error } = await window.supabase.from('SAAS_Contatos_Etiquetas').delete()
            .eq('contatoId', cid).eq('etiquetaId', eid).eq('contaId', contaId);
        if (error) throw new Error(error.message || 'Erro ao remover etiqueta.');
    }
}

async function crmEtapasFetchCrmCardsForContact(contatoId) {
    const { data: cards, error } = await window.supabase
        .from('SAAS_Cards_Quadros')
        .select('id, nome, valor, observacoes, quadroId, etapaQuadroId')
        .eq('contatoId', contatoId);
    if (error || !cards || cards.length === 0) return [];
    const qIds = [...new Set(cards.map(card => card.quadroId).filter(Boolean))];
    const eIds = [...new Set(cards.map(card => card.etapaQuadroId).filter(Boolean))];
    const qMap = {};
    const eMap = {};
    if (qIds.length) {
        const { data: qs } = await window.supabase.from('SAAS_Quadros').select('id, nome').in('id', qIds);
        (qs || []).forEach(q => { qMap[q.id] = q.nome || ('Quadro ' + q.id); });
    }
    if (eIds.length) {
        const { data: es } = await window.supabase.from('SAAS_Etapas_Quadros').select('id, nome').in('id', eIds);
        (es || []).forEach(e => { eMap[e.id] = e.nome || ('Etapa ' + e.id); });
    }
    return cards.map(card => ({
        ...card,
        quadroNome: card.quadroId != null ? (qMap[card.quadroId] || '-') : '-',
        etapaNome: card.etapaQuadroId != null ? (eMap[card.etapaQuadroId] || '-') : '-'
    }));
}

function crmEtapasFormatConexaoLabelForNota(cx, idConexao) {
    if (cx) {
        const n = (cx.NomeConexao || cx.instanceName || cx.Telefone || '').trim();
        if (n) return n;
    }
    if (idConexao != null && idConexao !== '') return 'Conexao #' + idConexao;
    return 'Conexao nao identificada';
}

function crmEtapasIsApiOficial(cx) {
    if (!cx) return false;
    const v = cx.apiOficial;
    return v === true || v === 'true' || v === 1 || v === '1';
}

function crmEtapasIsUazapi(cx) {
    if (!cx) return false;
    const p = String(cx.provedorApi || cx.ProvedorApi || '').trim().toLowerCase();
    if (p === 'uazapi') return true;
    return String(cx.instanceName || '').toLowerCase().indexOf('uazapi-') === 0;
}

function crmEtapasFlagConectado(v) {
    return v === true || v === 1 || v === '1' || v === 'true';
}

function crmEtapasStatusAberto(status) {
    const s = String(status || '').toLowerCase();
    return s === 'open' || s === 'connected' || s === 'online' || s === 'authenticated' || s === 'inchat' || s === 'in_chat';
}

/** Status como texto. UazAPI devolve status como objeto ({ connected, loggedIn }) e instance.status como texto. */
function crmEtapasExtrairStatus(payload) {
    if (!payload || typeof payload !== 'object') return '';
    if (crmEtapasFlagConectado(payload.connected) || crmEtapasFlagConectado(payload.loggedIn) || crmEtapasFlagConectado(payload.loggedin)) {
        return 'connected';
    }
    const inst = payload.instance && typeof payload.instance === 'object' ? payload.instance : null;
    if (inst && (crmEtapasFlagConectado(inst.connected) || crmEtapasFlagConectado(inst.loggedIn))) return 'connected';
    let st = payload.status;
    if (st && typeof st === 'object') {
        if (crmEtapasFlagConectado(st.connected) || crmEtapasFlagConectado(st.loggedIn)) return 'connected';
        st = st.state || st.status || '';
    }
    if (!st && inst) st = inst.state || inst.status || '';
    if (st && typeof st === 'object') st = st.state || st.status || '';
    if (!st) st = payload.state || payload.connection || payload.connectionState || '';
    return typeof st === 'string' ? st : '';
}

function crmEtapasIsOpenState(statusData) {
    if (!statusData) return false;
    if (window.HubLabelApi && typeof window.HubLabelApi.isOpenState === 'function') {
        if (window.HubLabelApi.isOpenState(statusData)) return true;
    }
    if (crmEtapasStatusAberto(crmEtapasExtrairStatus(statusData))) return true;
    return !!(statusData.raw && crmEtapasStatusAberto(crmEtapasExtrairStatus(statusData.raw)));
}

async function crmEtapasConexaoEstaConectada(cx) {
    if (!cx) return false;
    if (crmEtapasIsApiOficial(cx)) return true;
    if (window.HubLabelApi && typeof window.HubLabelApi.connectionState === 'function') {
        try {
            const st = await window.HubLabelApi.connectionState({
                ...cx,
                Apikey: cx.Apikey || cx.apikey,
                apikey: cx.Apikey || cx.apikey
            }, cx.instanceName);
            return crmEtapasIsOpenState(st);
        } catch (e) {
            return false;
        }
    }
    const instanceName = String(cx.instanceName || '').trim();
    const apikey = cx.Apikey || cx.apikey || '';
    if (!instanceName || !apikey) return false;
    try {
        if (crmEtapasIsUazapi(cx)) {
            let base = String(cx.urlApi || '').trim().replace(/\/+$/, '');
            if (!base && window.supabase) {
                const { data: urlDb } = await window.supabase.rpc('obter_url_uazapi');
                base = String(urlDb || '').trim().replace(/\/+$/, '');
            }
            if (!base) return false;
            const res = await fetch(base + '/instance/status', {
                method: 'GET',
                headers: { token: apikey, 'Content-Type': 'application/json' }
            });
            const data = await res.json().catch(() => ({}));
            if (!res.ok) return false;
            return crmEtapasIsOpenState(data);
        }
        const resp = await fetch('__HUB_EVOLUTION_URL__/instance/connectionState/' + encodeURIComponent(instanceName), {
            method: 'GET',
            headers: { apikey }
        });
        if (!resp.ok) return false;
        return crmEtapasIsOpenState(await resp.json().catch(() => ({})));
    } catch (e) {
        return false;
    }
}

async function crmEtapasFiltrarConversasConectadas(conversas, contaId) {
    const idsConexao = [...new Set((conversas || []).map(c => c.idConexao).filter(id => id != null))];
    const conexaoMap = {};
    if (idsConexao.length) {
        const { data: cxRows } = await window.supabase
            .from('SAAS_Conexões')
            .select('id, NomeConexao, instanceName, Telefone, apiOficial, Apikey, "provedorApi", "urlApi"')
            .eq('contaId', contaId)
            .in('id', idsConexao);
        (cxRows || []).forEach(cx => { conexaoMap[cx.id] = cx; });
    }
    const out = [];
    for (const conv of (conversas || [])) {
        const cx = conexaoMap[conv.idConexao];
        if (await crmEtapasConexaoEstaConectada(cx)) out.push({ conv, cx });
    }
    return { lista: out, conexaoMap };
}

async function crmEtapasListarConexoesConectadas(contaId) {
    const { data: conexoes, error } = await window.supabase
        .from('SAAS_Conexões')
        .select('id, NomeConexao, instanceName, Telefone, apiOficial, Apikey, "provedorApi", "urlApi"')
        .eq('contaId', contaId)
        .order('id', { ascending: true });
    if (error || !conexoes || !conexoes.length) return [];
    const out = [];
    for (const cx of conexoes) {
        if (await crmEtapasConexaoEstaConectada(cx)) out.push(cx);
    }
    return out;
}

async function crmEtapasPrimeiraConexaoConectada(contaId) {
    const lista = await crmEtapasListarConexoesConectadas(contaId);
    return lista[0] || null;
}

async function crmEtapasPedirEscolhaConexao(opcoes, textos) {
    const selectEl = document.getElementById('crmEtapasConversaConexaoSelect');
    const modalEl = document.getElementById('crmEtapasConversaConexaoModal');
    if (!selectEl || !modalEl || !Array.isArray(opcoes) || !opcoes.length) return null;
    const subEl = document.getElementById('crmEtapasConversaConexaoSub');
    const titEl = document.getElementById('crmEtapasConversaConexaoTitulo');
    if (subEl) subEl.textContent = (textos && textos.sub) || 'CONEXÃO';
    if (titEl) titEl.textContent = (textos && textos.titulo) || 'Com qual conexão deseja conversar?';
    selectEl.innerHTML = '';
    opcoes.forEach((item, idx) => {
        const option = document.createElement('option');
        option.value = String(item.value);
        option.textContent = item.label;
        if (idx === 0) option.selected = true;
        selectEl.appendChild(option);
    });
    modalEl.classList.add('show');
    return new Promise(resolve => {
        crmEtapasConversaConexaoModalResolver = resolve;
    });
}

async function crmEtapasEscolherConversaPorConexao(conversas, contaId) {
    if (!Array.isArray(conversas) || conversas.length === 0) return null;
    const { lista } = await crmEtapasFiltrarConversasConectadas(conversas, contaId);
    if (!lista.length) {
        showToast('Nenhuma conexao conectada para este contato.', 'error');
        return null;
    }
    if (lista.length === 1) return lista[0].conv.id;
    return crmEtapasPedirEscolhaConexao(
        lista.map(item => ({
            value: item.conv.id,
            label: crmEtapasFormatConexaoLabelForNota(item.cx, item.conv.idConexao)
        })),
        { sub: 'MÚLTIPLAS CONEXÕES', titulo: 'Com qual conexão deseja conversar?' }
    );
}

async function crmEtapasEscolherConexaoParaNovaConversa(contaId) {
    const conexoes = await crmEtapasListarConexoesConectadas(contaId);
    if (!conexoes.length) {
        showToast('Nenhuma conexao WhatsApp conectada. Conecte uma para iniciar a conversa.', 'error');
        return null;
    }
    return crmEtapasPedirEscolhaConexao(
        conexoes.map(cx => ({
            value: cx.id,
            label: crmEtapasFormatConexaoLabelForNota(cx, cx.id)
        })),
        { sub: 'CONEXÃO', titulo: 'Com qual conexão deseja iniciar a conversa?' }
    );
}

function closeCrmEtapasConversaConexaoModal(selectedConversationId = null) {
    const modalEl = document.getElementById('crmEtapasConversaConexaoModal');
    if (modalEl) modalEl.classList.remove('show');
    if (crmEtapasConversaConexaoModalResolver) {
        const resolver = crmEtapasConversaConexaoModalResolver;
        crmEtapasConversaConexaoModalResolver = null;
        resolver(selectedConversationId != null ? Number(selectedConversationId) : null);
    }
}
window.closeCrmEtapasConversaConexaoModal = closeCrmEtapasConversaConexaoModal;

function confirmCrmEtapasConversaConexaoModal() {
    const selectEl = document.getElementById('crmEtapasConversaConexaoSelect');
    const selected = selectEl ? Number(selectEl.value) : null;
    if (!selected || !Number.isFinite(selected)) {
        showToast('Selecione uma conexao para continuar.', 'error');
        return;
    }
    closeCrmEtapasConversaConexaoModal(selected);
}
window.confirmCrmEtapasConversaConexaoModal = confirmCrmEtapasConversaConexaoModal;

function crmEtapasFormatDataBrParaEtiqueta(d) {
    const pad = (n) => String(n).padStart(2, '0');
    return `${pad(d.getDate())}/${pad(d.getMonth() + 1)}/${d.getFullYear()}`;
}

function crmEtapasNomeEtiquetaDefaultParaEtapa(quadroNome, etapaNome) {
    const q = (quadroNome || '').trim() || 'CRM';
    const e = (etapaNome || '').trim() || 'Etapa';
    return `${q}-${e}-${crmEtapasFormatDataBrParaEtiqueta(new Date())}`;
}

function crmEtapasAbrirModalEtiquetaEtapa(etapaId) {
    crmEtapasEtiquetaModalEtapaId = etapaId != null ? String(etapaId) : null;
    const et = etapas.find(x => String(x.id) === String(etapaId));
    const nomeEtapa = et ? (et.nome || 'Sem nome') : 'Etapa';
    const input = document.getElementById('crmEtapasEtiquetaEtapaNomeInput');
    const modal = document.getElementById('crmEtapasEtiquetaEtapaModal');
    if (!input || !modal) return;
    input.value = crmEtapasNomeEtiquetaDefaultParaEtapa(quadroNomeAtual, nomeEtapa);
    modal.classList.add('show');
    requestAnimationFrame(() => input.focus());
}

function crmEtapasFecharModalEtiquetaEtapa() {
    const btn = document.getElementById('crmEtapasEtiquetaEtapaBtn');
    if (btn && btn.disabled) return;
    const modal = document.getElementById('crmEtapasEtiquetaEtapaModal');
    if (modal) modal.classList.remove('show');
    crmEtapasEtiquetaModalEtapaId = null;
}

async function crmEtapasSubmitEtiquetaEtapa() {
    const modalEtapaId = crmEtapasEtiquetaModalEtapaId;
    const input = document.getElementById('crmEtapasEtiquetaEtapaNomeInput');
    const btn = document.getElementById('crmEtapasEtiquetaEtapaBtn');
    const btnText = document.getElementById('crmEtapasEtiquetaEtapaBtnText');
    const spinner = document.getElementById('crmEtapasEtiquetaEtapaBtnSpinner');
    const cancelBtn = document.getElementById('crmEtapasEtiquetaEtapaCancelBtn');
    if (!modalEtapaId || !input || !btn) return;
    const nome = (input.value || '').trim();
    if (!nome) {
        showToast('Informe o nome da etiqueta.', 'error');
        return;
    }
    const et = etapas.find(x => String(x.id) === String(modalEtapaId));
    if (!et) {
        showToast('Etapa nao encontrada.', 'error');
        return;
    }
    const cards = Array.isArray(et.cards) ? et.cards : [];
    const contatoIds = [...new Set(
        cards.map(c => (c && c.contatoId != null && c.contatoId !== '' ? Number(c.contatoId) : NaN))
            .filter(n => Number.isFinite(n) && n > 0)
    )];

    let contaId;
    try {
        contaId = await obterUserIdComStatus();
    } catch (e) {
        if (e.message === 'STATUS_BLOQUEADO') return;
        showToast((e && e.message) || 'Erro de sessão.', 'error');
        return;
    }
    if (!contaId) {
        showToast('Sessão expirada.', 'error');
        return;
    }
    if (!window.supabase) {
        showToast('Supabase nao disponível.', 'error');
        return;
    }

    btn.disabled = true;
    if (cancelBtn) cancelBtn.disabled = true;
    if (btnText) btnText.style.visibility = 'hidden';
    if (spinner) spinner.style.display = 'inline-block';

    try {
        const payloadEtiqueta = {
            nome,
            descricao: null,
            cor: '#__HUB_COR__',
            contaId
        };
        const { data: rowEtiqueta, error: errEt } = await window.supabase
            .from('SAAS_Etiquetas')
            .insert(payloadEtiqueta)
            .select('id')
            .single();
        if (errEt) throw new Error(errEt.message || 'Erro ao criar etiqueta.');
        const etiquetaId = rowEtiqueta && rowEtiqueta.id;
        if (!etiquetaId) throw new Error('Etiqueta criada sem id.');

        if (contatoIds.length > 0) {
            const rows = contatoIds.map(contatoId => ({ contatoId, etiquetaId, contaId }));
            const CHUNK_INS = 250;
            for (let j = 0; j < rows.length; j += CHUNK_INS) {
                const batch = rows.slice(j, j + CHUNK_INS);
                const { error: insErr } = await window.supabase.from('SAAS_Contatos_Etiquetas').insert(batch);
                if (insErr) throw new Error(insErr.message || 'Erro ao vincular etiqueta aos contatos.');
            }
        }

        showToast(
            contatoIds.length
                ? `Etiqueta criada e aplicada a ${contatoIds.length} contato(s).`
                : 'Etiqueta criada. Nao há contatos nesta etapa para vincular.',
            'success'
        );
        const modal = document.getElementById('crmEtapasEtiquetaEtapaModal');
        if (modal) modal.classList.remove('show');
        crmEtapasEtiquetaModalEtapaId = null;
        await carregarEtapas();
    } catch (err) {
        if (err && err.message !== 'STATUS_BLOQUEADO') {
            showToast((err && err.message) || 'Erro ao adicionar etiqueta.', 'error');
        }
    } finally {
        btn.disabled = false;
        if (cancelBtn) cancelBtn.disabled = false;
        if (btnText) btnText.style.visibility = '';
        if (spinner) spinner.style.display = 'none';
    }
}

async function crmEtapasFetchConversationNotasForContact(contatoId, contaId) {
    const { data: rows, error } = await window.supabase
        .from('SAAS_Conversas_Agentes')
        .select('id, nota, idConexao, ultimaMensagem')
        .eq('contaId', contaId)
        .eq('contatoId', contatoId)
        .not('nota', 'is', null);
    if (error) throw error;
    const withNota = (rows || []).filter(r => r.nota != null && String(r.nota).trim() !== '');
    const ids = [...new Set(withNota.map(r => r.idConexao).filter(id => id != null))];
    const cxMap = {};
    if (ids.length > 0) {
        const { data: cxs } = await window.supabase
            .from('SAAS_Conexões')
            .select('id, NomeConexao, instanceName, Telefone')
            .eq('contaId', contaId)
            .in('id', ids);
        (cxs || []).forEach(cx => { cxMap[cx.id] = cx; });
    }
    const list = withNota.map(r => ({
        conversaId: r.id,
        nota: String(r.nota).trim(),
        idConexao: r.idConexao,
        ultimaMensagem: r.ultimaMensagem,
        conexaoLabel: crmEtapasFormatConexaoLabelForNota(cxMap[r.idConexao], r.idConexao)
    }));
    list.sort((a, b) => {
        const ta = a.ultimaMensagem ? new Date(a.ultimaMensagem).getTime() : 0;
        const tb = b.ultimaMensagem ? new Date(b.ultimaMensagem).getTime() : 0;
        if (tb !== ta) return tb - ta;
        return (Number(b.conversaId) || 0) - (Number(a.conversaId) || 0);
    });
    return list;
}

function crmEtapasEscapeHtmlAttr(s) {
    return String(s ?? '').replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
}

function crmEtapasNotaPrecisaExpandir(texto) {
    const t = String(texto || '');
    if (!t.trim()) return false;
    if (t.split(/\r?\n/).length > 3) return true;
    return t.length > 200;
}

function crmEtapasOpenNotaCompletaFromBtn(btn) {
    if (!btn) return;
    try {
        const t = decodeURIComponent(btn.getAttribute('data-nota-title') || 'Nota');
        const b = decodeURIComponent(btn.getAttribute('data-nota-enc') || '');
        crmEtapasOpenNotaCompleta(t, b);
    } catch (e) {
        showToast('Nao foi possível abrir a nota.', 'error');
    }
}

function crmEtapasOpenNotaCompleta(titulo, texto) {
    const ov = document.getElementById('crmEtapasNotaCompletaOverlay');
    const tEl = document.getElementById('crmEtapasNotaCompletaTitle');
    const bEl = document.getElementById('crmEtapasNotaCompletaBody');
    if (!ov || !tEl || !bEl) return;
    tEl.textContent = titulo || 'Nota';
    bEl.textContent = texto || '';
    ov.classList.add('active');
}

function crmEtapasCloseNotaCompleta() {
    document.getElementById('crmEtapasNotaCompletaOverlay')?.classList.remove('active');
}

function crmEtapasBuildContactDetailNotasHtml(notasList) {
    if (!notasList || notasList.length === 0) {
        return '<p class="contact-detail-notas-empty">Nenhuma nota registrada nas conversas vinculadas a este contato.</p>';
    }
    return '<div class="contact-detail-notas-scroll">' + notasList.map(n => {
        const precisa = crmEtapasNotaPrecisaExpandir(n.nota);
        const bodyClass = 'contact-detail-note-body' + (precisa ? ' contact-detail-note-body--clamped' : '');
        const enc = crmEtapasEscapeHtmlAttr(encodeURIComponent(n.nota || ''));
        const encTit = crmEtapasEscapeHtmlAttr(encodeURIComponent(n.conexaoLabel || 'Nota'));
        const expandBtn = precisa
            ? '<button type="button" class="contact-detail-note-expand" data-nota-enc="' + enc + '" data-nota-title="' + encTit + '" onclick="crmEtapasOpenNotaCompletaFromBtn(this)">Expandir</button>'
            : '';
        return '<article class="contact-detail-sticky-note">' +
            '<div class="contact-detail-note-conexao"><span class="contact-detail-note-conexao-dot" aria-hidden="true"></span>' +
            '<span>' + escapeHtmlCrmEtapasCd(n.conexaoLabel) + '</span></div>' +
            '<p class="' + bodyClass + '">' + escapeHtmlCrmEtapasCd(n.nota) + '</p>' +
            expandBtn +
            '</article>';
    }).join('') + '</div>';
}

function crmEtapasBuildContactDetailFloatingSkeletonHtml() {
    function row(side, bubbleMod) {
        return '<div class="contact-detail-msk-row ' + side + '">' +
            '<div class="contact-detail-msk-avatar"></div>' +
            '<div class="contact-detail-msk-bubble ' + bubbleMod + '"></div></div>';
    }
    return '<div class="contact-detail-msk" role="status" aria-live="polite" aria-busy="true">' +
        row('is-received', 'contact-detail-msk-bubble--md') +
        row('is-sent', 'contact-detail-msk-bubble--sm') +
        row('is-received', 'contact-detail-msk-bubble--lg') +
        row('is-sent', 'contact-detail-msk-bubble--md') +
        '</div>';
}

function crmEtapasBuildContactDetailCrmHtml(crmItems) {
    if (!crmItems || crmItems.length === 0) {
        return '<p class="contact-detail-crm-empty">Nenhum card de CRM vinculado a este contato.</p>';
    }
    const inner = crmItems.map(card => {
        const valStr = card.valor != null && card.valor !== '' ? 'Valor: ' + card.valor : '';
        const obs = card.observacoes ? escapeHtmlCrmEtapasCd(card.observacoes) : '';
        const qid = card.quadroId;
        const cidCard = card.id;
        const podeAbrirQuadro = qid != null && String(qid).trim() !== '' && cidCard != null && String(cidCard).trim() !== '';
        const btnOlho = podeAbrirQuadro
            ? '<button type="button" class="contact-detail-crm-open-etapas" title="Ver no quadro CRM" aria-label="Abrir este card no CRM Etapas" onclick="openContactDetailCardInCrmEtapas(' + JSON.stringify(String(qid)) + ',' + JSON.stringify(String(cidCard)) + ')"><span class="material-symbols-rounded" aria-hidden="true">visibility</span></button>'
            : '';
        const linhaQuadro = 'Quadro: ' + escapeHtmlCrmEtapasCd(card.quadroNome) + ' · Etapa: ' + escapeHtmlCrmEtapasCd(card.etapaNome);
        const primeiraLinha = btnOlho
            ? '<div class="contact-detail-crm-toprow"><div class="contact-detail-crm-meta contact-detail-crm-meta--grow">' + linhaQuadro + '</div>' + btnOlho + '</div>'
            : '<div class="contact-detail-crm-meta">' + linhaQuadro + '</div>';
        return '<div class="contact-detail-crm-item">' +
            primeiraLinha +
            (valStr ? '<div class="contact-detail-crm-meta" style="margin-top:4px;">' + escapeHtmlCrmEtapasCd(valStr) + '</div>' : '') +
            (obs ? '<div class="contact-detail-crm-meta" style="margin-top:6px;">' + obs + '</div>' : '') +
            '</div>';
    }).join('');
    return '<div class="contact-detail-crm-scroll">' + inner + '</div>';
}

function openContactDetailCardInCrmEtapas(quadroId, cardId) {
    const target = String(cardId || '');
    if (!target) return;
    let found = null;
    for (let i = 0; i < etapas.length; i++) {
        const cards = Array.isArray(etapas[i].cards) ? etapas[i].cards : [];
        const c = cards.find(x => String(x.id) === target);
        if (c) { found = c; break; }
    }
    if (!found) {
        showToast('Card nao encontrado no quadro atual.', 'info');
        return;
    }
    fecharCrmEtapasContactDetailModal();
    requestAnimationFrame(() => {
        abrirModalDetalhesCard(found);
        const safeId = typeof CSS !== 'undefined' && CSS.escape ? CSS.escape(target) : target.replace(/\\/g, '\\\\').replace(/"/g, '\\"');
        const el = document.querySelector('.card-item[data-card-id="' + safeId + '"]');
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'nearest' });
    });
}
window.openContactDetailCardInCrmEtapas = openContactDetailCardInCrmEtapas;
window.crmEtapasOpenCampoValorModal = crmEtapasOpenCampoValorModal;
window.crmEtapasCloseCampoValorModal = crmEtapasCloseCampoValorModal;
window.crmEtapasOnCampoValorSelectChange = crmEtapasOnCampoValorSelectChange;
window.crmEtapasSaveCampoValorModal = crmEtapasSaveCampoValorModal;
window.crmEtapasEditarCampoValorFromBtn = crmEtapasEditarCampoValorFromBtn;
window.crmEtapasRemoverCampoValor = crmEtapasRemoverCampoValor;
window.crmEtapasOpenNotaCompletaFromBtn = crmEtapasOpenNotaCompletaFromBtn;
window.crmEtapasCloseNotaCompleta = crmEtapasCloseNotaCompleta;

function crmEtapasMontarShellDetalheContatoBody(c, asyncSkel) {
    const isGrupo = c.tipo === 'grupo';
    const phoneFull = isGrupo ? (c.variaveis && c.variaveis.whatsappId ? String(c.variaveis.whatsappId) : '') : (c.telefone || '');
    const phoneShow = getDisplayPhoneCrmEtapasCd(c);
    const heroTipoClass = isGrupo ? 'grupo' : 'contato';
    const fotoPerfilUrl = c.fotoPerfil ? String(c.fotoPerfil).trim() : '';
    const hasFotoPerfil = !!fotoPerfilUrl;
    const heroAvatarClass = 'contact-detail-hero-avatar ' + heroTipoClass + (hasFotoPerfil ? ' has-photo' : '');
    const heroAvatarStyle = hasFotoPerfil ? ' style="background-image:url(\'' + escapeHtmlCrmEtapasCd(fotoPerfilUrl) + '\');"' : '';
    const fallbackOnError = "var p=this.closest('.contact-detail-hero-avatar');if(!p)return;p.style.backgroundImage='none';p.classList.remove('has-photo');var i=p.querySelector('svg');if(i)i.style.display='block';";
    const iconSvgInner = isGrupo
        ? '<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M23 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path>'
        : '<path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle>';
    const lidStr = c.lid != null && c.lid !== '' && c.lid !== false ? String(c.lid) : '';
    return (
        '<div class="contact-detail-hero">' +
        '<div class="' + heroAvatarClass + '"' + heroAvatarStyle + '>' +
        '<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"' + (hasFotoPerfil ? ' style="display:none;"' : '') + '>' + iconSvgInner + '</svg>' +
        (hasFotoPerfil ? '<img src="' + escapeHtmlCrmEtapasCd(fotoPerfilUrl) + '" alt="" style="display:none;" onerror="' + fallbackOnError + '">' : '') +
        '</div>' +
        '<div class="contact-detail-hero-text">' +
        '<span class="tipo-pill ' + heroTipoClass + '">' + escapeHtmlCrmEtapasCd(isGrupo ? 'Grupo' : 'Contato') + '</span>' +
        '</div></div>' +
        '<div class="contact-detail-card">' +
        '<h3 class="contact-detail-card-title">Dados</h3>' +
        '<div class="contact-detail-rows">' +
        '<div class="contact-detail-row"><span class="cdr-k">Telefone / ID</span><span class="cdr-v">' + escapeHtmlCrmEtapasCd(phoneShow || phoneFull || '-') + '</span></div>' +
        '<div class="contact-detail-row"><span class="cdr-k">E-mail</span><span class="cdr-v">' + escapeHtmlCrmEtapasCd(c.email || '-') + '</span></div>' +
        '<div class="contact-detail-row"><span class="cdr-k">Criado em</span><span class="cdr-v">' + escapeHtmlCrmEtapasCd(formatDateCrmEtapasCd(c.created_at)) + '</span></div>' +
        (lidStr ? '<div class="contact-detail-row"><span class="cdr-k">LID</span><span class="cdr-v">' + escapeHtmlCrmEtapasCd(lidStr) + '</span></div>' : '') +
        '</div></div>' +
        '<div class="contact-detail-card">' +
        '<h3 class="contact-detail-card-title">Etiquetas</h3>' +
        '<p class="contact-detail-card-hint">Etiquetas vinculadas ao contato. Toque em + para incluir ou remover.</p>' +
        '<div id="crmEtapasContactDetailEtiquetasInner">' + crmEtapasBuildEtiquetasWrapHTML(c) + '</div></div>' +
        '<div class="contact-detail-card">' +
        '<h3 class="contact-detail-card-title">Campos personalizados</h3>' +
        '<p class="contact-detail-card-hint">Valores definidos para este contato. Use + para atribuir ou alterar.</p>' +
        '<div class="contact-detail-cp-bar">' +
        '<div class="contact-detail-cp-list contact-detail-scroll-max-5-cp" id="crmEtapasContactDetailCamposMount">' + asyncSkel + '</div>' +
        '<button type="button" class="contact-detail-cp-add" title="Atribuir valor" aria-label="Adicionar campo" onclick="crmEtapasOpenCampoValorModal()">+</button>' +
        '</div></div>' +
        '<div class="contact-detail-card">' +
        '<h3 class="contact-detail-card-title">Notas das conversas</h3>' +
        '<p class="contact-detail-card-hint">Notas salvas no chat, por conexao WhatsApp.</p>' +
        '<div id="crmEtapasContactDetailNotasMount">' + asyncSkel + '</div></div>' +
        '<div class="contact-detail-card">' +
        '<h3 class="contact-detail-card-title">CRM</h3>' +
        '<div id="crmEtapasContactDetailCrmMount">' + asyncSkel + '</div></div>'
    );
}

async function crmEtapasContactDetailIrConversar() {
    const c = crmEtapasContactDetailContato;
    if (!c) return;
    if (c.tipo === 'grupo') {
        showToast('Conversar está disponível apenas para contatos individuais.', 'error');
        return;
    }
    const card = etapas.flatMap(e => e.cards || []).find(x => String(x.id) === String(cardEditandoId));
    const fakeCard = card || {
        nome: c.nome,
        nomeContato: c.nome,
        telefone: (c.telefone || '').replace(/\D/g, ''),
        contato: (c.telefone || '').replace(/\D/g, '')
    };
    try {
        const ok = await irParaChatComContatoDoCrm(c.id, fakeCard);
        if (ok) fecharCrmEtapasContactDetailModal();
    } catch (e) {
        console.error(e);
    }
}

async function abrirCrmEtapasModalDetalheContato(contatoId) {
    if (!window.supabase) {
        showToast('Serviço indisponível.', 'error');
        return;
    }
    let contaId;
    try {
        contaId = await obterUserIdComStatus();
    } catch (e) {
        if (e.message === 'STATUS_BLOQUEADO') return;
        throw e;
    }
    if (!contaId) {
        showToast('Sessão expirada.', 'error');
        return;
    }
    const idNum = parseInt(String(contatoId), 10);
    if (!Number.isFinite(idNum)) return;

    const { data: row, error } = await window.supabase
        .from('SAAS_Contatos')
        .select('id, nome, telefone, email, created_at, variaveis, tipo, lid, fotoPerfil')
        .eq('id', idNum)
        .eq('contaId', contaId)
        .maybeSingle();

    if (error || !row) {
        showToast('Contato nao encontrado.', 'error');
        return;
    }

    const [{ data: ceData }, { data: etData }] = await Promise.all([
        window.supabase.from('SAAS_Contatos_Etiquetas').select('etiquetaId').eq('contaId', contaId).eq('contatoId', idNum),
        window.supabase.from('SAAS_Etiquetas').select('id, nome, descricao, cor').eq('contaId', contaId)
    ]);

    crmEtapasDetalheAllEtiquetas = {};
    if (etData && etData.length) {
        etData.forEach(e => {
            crmEtapasDetalheAllEtiquetas[e.id] = { nome: e.nome || 'Sem nome', descricao: e.descricao || '', cor: e.cor || '#6b7280' };
        });
    }

    const etiquetaIds = (ceData || []).map(r => r.etiquetaId).filter(Boolean);
    const c = {
        id: row.id,
        nome: row.nome || '',
        telefone: row.telefone || '',
        email: row.email || '',
        created_at: row.created_at,
        variaveis: row.variaveis || {},
        tipo: row.tipo || 'contato',
        lid: row.lid,
        fotoPerfil: row.fotoPerfil || '',
        etiquetaIds
    };
    crmEtapasRebuildEtiquetaMetaLocal(c);
    crmEtapasContactDetailOpenedId = idNum;
    crmEtapasContactDetailContato = c;

    const isGrupo = c.tipo === 'grupo';
    const phoneShow = getDisplayPhoneCrmEtapasCd(c);
    const titleEl = document.getElementById('crmEtapasContactDetailTitle');
    const subEl = document.getElementById('crmEtapasContactDetailSubtitle');
    const bodyEl = document.getElementById('crmEtapasContactDetailBody');
    const btnConv = document.getElementById('crmEtapasContactDetailConversarBtn');
    if (titleEl) titleEl.textContent = c.nome || 'Detalhes do contato';
    if (subEl) {
        const bits = [];
        if (phoneShow) bits.push(phoneShow);
        bits.push(isGrupo ? 'Grupo WhatsApp' : 'Contato');
        subEl.textContent = bits.join(' · ');
    }
    if (btnConv) {
        btnConv.disabled = isGrupo;
        btnConv.title = isGrupo ? 'Chat disponível apenas para contatos individuais (nao grupos).' : '';
    }

    const asyncSkel = crmEtapasBuildContactDetailFloatingSkeletonHtml();
    if (bodyEl) bodyEl.innerHTML = crmEtapasMontarShellDetalheContatoBody(c, asyncSkel);

    document.getElementById('crmEtapasContactDetailOverlay')?.classList.add('active');

    const openedForId = idNum;
    let crmItems = [];
    let notasList = [];
    try {
        let cConta;
        try {
            cConta = await obterUserIdComStatus();
        } catch (e2) {
            if (e2.message !== 'STATUS_BLOQUEADO') throw e2;
            cConta = null;
        }
        const pCrm = crmEtapasFetchCrmCardsForContact(openedForId);
        const pNotas = cConta ? crmEtapasFetchConversationNotasForContact(openedForId, cConta) : Promise.resolve([]);
        [crmItems, notasList] = await Promise.all([pCrm, pNotas]);
    } catch (e) {
        if (e.message !== 'STATUS_BLOQUEADO') {
            console.warn('Detalhe contato (CRM/notas):', e);
        }
        crmItems = [];
        notasList = [];
    }

    if (crmEtapasContactDetailOpenedId !== openedForId) return;
    const camposEl = document.getElementById('crmEtapasContactDetailCamposMount');
    const crmEl = document.getElementById('crmEtapasContactDetailCrmMount');
    const notasEl = document.getElementById('crmEtapasContactDetailNotasMount');
    if (camposEl) void crmEtapasRefreshCamposPersonalizados(openedForId);
    if (crmEl) crmEl.innerHTML = crmEtapasBuildContactDetailCrmHtml(crmItems);
    if (notasEl) notasEl.innerHTML = crmEtapasBuildContactDetailNotasHtml(notasList);
}

/**
 * Com contato vinculado (contatoId): abre o chat na conversa ou cria uma nova.
 * Retorna true se redirecionou ou exibiu erro definitivo (nao abrir wa.me).
 * Retorna false para permitir fallback wa.me.
 */
async function irParaChatComContatoDoCrm(contatoId, card) {
    if (!window.supabase || contatoId == null || Number.isNaN(Number(contatoId))) return false;

    let contaId;
    try {
        contaId = await obterUserIdComStatus();
    } catch (e) {
        if (e.message === 'STATUS_BLOQUEADO') return true;
        throw e;
    }
    if (!contaId) {
        showToast('Sessão expirada. Faça login novamente.', 'error');
        return true;
    }

    const idNum = parseInt(String(contatoId), 10);
    const { data: c, error: cErr } = await window.supabase
        .from('SAAS_Contatos')
        .select('id, nome, telefone, tipo')
        .eq('id', idNum)
        .eq('contaId', contaId)
        .maybeSingle();

    if (cErr || !c) {
        console.warn('CRM card: contato nao encontrado para chat', cErr);
        return false;
    }
    if (c.tipo === 'grupo') {
        showToast('Abrir pelo chat nao está disponível para grupos. Use o WhatsApp.', 'info');
        return false;
    }

    const telefoneRaw = ((c.telefone || '').trim() || String(card.telefone || card.contato || '').trim());
    if (!telefoneRaw) {
        showToast('Contato sem telefone. Edite o cadastro do contato.', 'error');
        return true;
    }

    const id = c.id;
    const digits = telefoneRaw.replace(/\D/g, '');
    const noSuffix = telefoneRaw.replace(/@s\.whatsapp\.net$/i, '').trim();
    const telefoneVariants = [...new Set([telefoneRaw, noSuffix, digits && digits + '@s.whatsapp.net'].filter(Boolean))];

    if (crmMiniChatAbrindoIds.has(id)) return true;
    crmMiniChatAbrindoIds.add(id);

    const nomeChat = (c.nome || '').trim() || (card.nomeContato || card.nome || '').trim() || 'Conversa';
    let bootWin = null;
    crmMiniChatSetIconLoading(true, card && card.id);

    let conversaId = null;
    try {
    const idConexao = await crmEtapasEscolherConexaoParaNovaConversa(contaId);
    if (!idConexao) return true;

    const { data: byCx } = await window.supabase
        .from('SAAS_Conversas_Agentes')
        .select('id')
        .eq('contaId', contaId)
        .eq('contatoId', id)
        .eq('idConexao', idConexao)
        .maybeSingle();
    if (byCx && byCx.id) conversaId = byCx.id;

    if (!conversaId && telefoneVariants.length) {
        const { data: byTel } = await window.supabase
            .from('SAAS_Conversas_Agentes')
            .select('id')
            .eq('contaId', contaId)
            .eq('idConexao', idConexao)
            .in('telefone', telefoneVariants)
            .order('ultimaMensagem', { ascending: false, nullsFirst: false })
            .limit(1);
        if (byTel && byTel[0] && byTel[0].id) conversaId = byTel[0].id;
    }

    if (!conversaId) {
        const telefoneInsert = telefoneRaw.includes('@') ? telefoneRaw : (noSuffix || telefoneRaw);
        const insertPayload = {
            contaId,
            idConexao,
            telefone: telefoneInsert,
            contatoId: id,
            nomeConversa: nomeChat,
            statusAtendimento: 'aberto',
            lida: true,
            pausado: false
        };
        const { data: inserted, error: insErr } = await window.supabase
            .from('SAAS_Conversas_Agentes')
            .insert(insertPayload)
            .select('id')
            .single();
        if (insErr) {
            if (insErr.code === '23505') {
                const { data: again } = await window.supabase
                    .from('SAAS_Conversas_Agentes')
                    .select('id')
                    .eq('contaId', contaId)
                    .eq('contatoId', id)
                    .eq('idConexao', idConexao)
                    .maybeSingle();
                if (again && again.id) conversaId = again.id;
            }
            if (!conversaId) {
                showToast('Nao foi possível criar a conversa: ' + (insErr.message || 'erro'), 'error');
                return true;
            }
        } else if (inserted && inserted.id) {
            conversaId = inserted.id;
        }
    }

    if (!conversaId) {
        showToast('Nao foi possível abrir o chat.', 'error');
        return true;
    }

    const jaAberta = crmMcDock.wins.find(w => Number(w.conversaId) === Number(conversaId));
    if (jaAberta) {
        crmMcActivate(jaAberta);
        crmMiniChatExpand(jaAberta);
        const dock = document.getElementById('crmMiniChatDock');
        if (dock && jaAberta.root) dock.appendChild(jaAberta.root);
        return true;
    }

    crmMcDock.wins.forEach(function (w) {
        if (!w.minimized) crmMiniChatMinimize(w);
    });
    if (crmMcDock.wins.length >= crmMcDock.max) {
        fecharChatPopupCrm(crmMcDock.wins[0]);
    }
    bootWin = crmMcCreateWin();
    if (!bootWin) return true;
    crmMcActivate(bootWin);
    bootWin.contatoId = id;
    crmMcShowBootInWin(bootWin, nomeChat);
    if (!crmMcWinAindaAberta(bootWin)) return true;

    await abrirChatPopupCrm({
        conversaId,
        nome: nomeChat,
        telefone: telefoneRaw,
        contatoId: id,
        win: bootWin
    });
    return true;
    } finally {
        crmMiniChatAbrindoIds.delete(id);
        crmMiniChatSetIconLoading(false);
        if (bootWin && crmMcWinAindaAberta(bootWin) && bootWin.booting) {
            fecharChatPopupCrm(bootWin);
        }
    }
}

const CRM_MINI_CHAT_PAGE = 10;
const CRM_MINI_CHAT_WEBHOOK = '__HUB_BACK_URL__/agente-no-whatsapp';
const crmMcDock = { max: 4, wins: [] };
let crmMiniChat = null;
const crmMiniChatAbrindoIds = new Set();
const CRM_MC_BOOT_HTML = '<div class="crm-mc-boot-body"><div class="crm-mc-boot-spin" aria-hidden="true"></div><span>Carregando conversa...</span></div>';

function crmMiniChatSetIconLoading(on, cardId) {
    const btn = document.getElementById('crmEtapasContactDetailConversarBtn');
    if (btn && !(crmEtapasContactDetailContato && crmEtapasContactDetailContato.tipo === 'grupo')) {
        btn.disabled = !!on;
    }
    document.querySelectorAll('.card-whatsapp-icon.is-loading').forEach(function (el) {
        el.classList.remove('is-loading');
    });
    if (on && cardId != null) {
        let icon = null;
        try {
            icon = document.querySelector('.card-item[data-card-id="' + CSS.escape(String(cardId)) + '"] .card-whatsapp-icon');
        } catch (e) {
            icon = document.querySelector('.card-item[data-card-id="' + String(cardId) + '"] .card-whatsapp-icon');
        }
        if (icon) icon.classList.add('is-loading');
    }
}

function crmMcWinAindaAberta(win) {
    return !!(win && win.root && crmMcDock.wins.indexOf(win) !== -1);
}

function crmMcShowBootInWin(win, nome) {
    if (!win || !win.root) return;
    win.booting = true;
    win.root.classList.add('is-booting');
    if (nome) {
        win.nome = nome;
        crmMcFillHeader(win);
    }
    const msgs = win.root.querySelector('[data-mc="Msgs"]');
    if (msgs) msgs.innerHTML = CRM_MC_BOOT_HTML;
}

function crmMcClearBoot(win) {
    if (!win || !win.root) return;
    win.booting = false;
    win.root.classList.remove('is-booting');
}

function crmMcBlankState(root) {
    return {
        root,
        openedAt: Date.now(),
        minimized: false,
        conversaId: null,
        contaId: null,
        idConexao: null,
        telefone: '',
        nome: '',
        oldestAt: null,
        hasMore: true,
        loadingMore: false,
        sending: false,
        channel: null,
        knownIds: new Set(),
        respostas: null,
        rec: null,
        chunks: [],
        stream: null,
        recTimer: null,
        recStarted: 0,
        pendingFile: null,
        pendingType: null,
        apiOficial: false,
        windowBlocked: false,
        envPoll: null,
        templates: null,
        contatoId: null,
        booting: false
    };
}

function crmMcActivate(win) {
    crmMiniChat = win || null;
}

function crmMcEl(id) {
    const key = String(id || '').replace(/^crmMiniChat/, '');
    if (key === 'Overlay' || key === 'Dock') return document.getElementById('crmMiniChatDock');
    if (!crmMiniChat || !crmMiniChat.root) return null;
    return crmMiniChat.root.querySelector('[data-mc="' + key + '"]');
}

function crmMcBindWin(win) {
    const r = win.root;
    r.addEventListener('pointerdown', function () { crmMcActivate(win); }, true);
    const q = (n) => r.querySelector('[data-mc="' + n + '"]');
    q('MinBtn')?.addEventListener('click', function () { crmMiniChatExpand(win); });
    q('MinClose')?.addEventListener('click', function (e) { e.stopPropagation(); fecharChatPopupCrm(win); });
    q('MinHeaderBtn')?.addEventListener('click', function () { crmMiniChatMinimize(win); });
    q('CloseBtn')?.addEventListener('click', function () { fecharChatPopupCrm(win); });
    q('Msgs')?.addEventListener('click', function () { crmMcActivate(win); crmMiniChatCloseMenus(); });
    q('PickImage')?.addEventListener('click', function () { crmMcActivate(win); crmMiniChatPickMedia('image'); });
    q('PickVideo')?.addEventListener('click', function () { crmMcActivate(win); crmMiniChatPickMedia('video'); });
    q('PickDoc')?.addEventListener('click', function () { crmMcActivate(win); crmMiniChatPickMedia('document'); });
    q('PickAudio')?.addEventListener('click', function () { crmMcActivate(win); crmMiniChatPickMedia('audio'); });
    q('MediaBtn')?.addEventListener('click', function () { crmMcActivate(win); crmMiniChatToggleMenu('media'); });
    q('QuickBtn')?.addEventListener('click', function () { crmMcActivate(win); crmMiniChatToggleMenu('quick'); });
    q('Input')?.addEventListener('keydown', function (e) { crmMcActivate(win); crmMiniChatOnKey(e); });
    q('Input')?.addEventListener('input', function () { crmMcActivate(win); crmMiniChatAutoGrow(this); });
    q('TplOpenBtn')?.addEventListener('click', function () { crmMcActivate(win); void crmMiniChatOpenTpl(); });
    q('RecCancel')?.addEventListener('click', function () { crmMcActivate(win); crmMiniChatCancelRecord(); });
    q('MicBtn')?.addEventListener('click', function () { crmMcActivate(win); void crmMiniChatToggleRecord(); });
    q('SendBtn')?.addEventListener('click', function () { crmMcActivate(win); void crmMiniChatSendText(); });
    q('PreviewClose')?.addEventListener('click', function () { crmMcActivate(win); crmMiniChatClosePreview(); });
    q('PreviewSend')?.addEventListener('click', function () { crmMcActivate(win); void crmMiniChatConfirmPreview(); });
    q('Fs')?.addEventListener('click', function (e) { if (e.target === this) this.classList.remove('show'); });
    q('FsClose')?.addEventListener('click', function () { q('Fs')?.classList.remove('show'); });
}

function crmMcCreateWin() {
    const dock = document.getElementById('crmMiniChatDock');
    const tpl = document.getElementById('crmMiniChatWinTpl');
    if (!dock || !tpl) return null;
    const root = tpl.content.firstElementChild.cloneNode(true);
    const win = crmMcBlankState(root);
    crmMcBindWin(win);
    dock.appendChild(root);
    crmMcDock.wins.push(win);
    return win;
}

function crmMiniChatMinimize(win) {
    win = win || crmMiniChat;
    if (!win || !win.root) return;
    crmMcActivate(win);
    crmMiniChatCloseMenus();
    crmMiniChatCancelRecord(true);
    crmMiniChatClosePreview();
    crmMcEl('crmMiniChatFs')?.classList.remove('show');
    win.minimized = true;
    win.root.classList.add('is-min');
}

function crmMiniChatExpand(win) {
    win = win || crmMiniChat;
    if (!win || !win.root) return;
    crmMcActivate(win);
    win.minimized = false;
    win.root.classList.remove('is-min');
    requestAnimationFrame(crmMiniChatScrollBottom);
}

const CRM_MINI_CHAT_CLOCK = '<svg class="crm-mc-clock" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d="M8 0a8 8 0 1 1 0 16A8 8 0 0 1 8 0zm.5 4.5a.5.5 0 0 0-1 0v3.5a.5.5 0 0 0 .5.5h3a.5.5 0 0 0 0-1H8.5V4.5z"/></svg>';
const CRM_MINI_CHAT_WINDOW_MS = 24 * 60 * 60 * 1000;
const CRM_MINI_CHAT_TPL_WEBHOOK = '__HUB_BACK_URL__/enviar-template';

function crmMiniChatEsc(s) {
    return String(s ?? '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');
}

function crmMiniChatFmtTime(dt) {
    const d = new Date(dt);
    if (isNaN(d.getTime())) return '';
    return d.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
}

function crmMiniChatFmtDay(dt) {
    const d = new Date(dt);
    if (isNaN(d.getTime())) return '';
    const hoje = new Date();
    const ontem = new Date();
    ontem.setDate(hoje.getDate() - 1);
    if (d.toDateString() === hoje.toDateString()) return 'Hoje';
    if (d.toDateString() === ontem.toDateString()) return 'Ontem';
    return d.toLocaleDateString('pt-BR');
}

function crmMiniChatDayKey(dt) {
    const d = new Date(dt);
    if (isNaN(d.getTime())) return '';
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
}

function crmMiniChatIniciais(nome) {
    return String(nome || '?').split(/\s+/).map(w => w[0]).join('').toUpperCase().substring(0, 2) || '?';
}

function crmMiniChatFmtText(text) {
    return crmMiniChatEsc(text).replace(/\n/g, '<br>').replace(/\*([^*]+)\*/g, '<strong>$1</strong>');
}

function crmMiniChatTipo(msg) {
    let t = String(msg && msg.tipoMensagem || '').toLowerCase().replace(/[^a-z]/g, '');
    if (t === 'image') t = 'imagemessage';
    if (t === 'video') t = 'videomessage';
    if (t === 'audio' || t === 'pttaudio' || t === 'ptt') t = 'audiomessage';
    if (t === 'document' || t === 'documentwithcaptionmessage') t = 'documentmessage';
    if (t === 'sticker') t = 'stickermessage';
    const url = msg && msg.arquivoUrl != null ? String(msg.arquivoUrl).trim() : '';
    if ((!t || t === 'conversation') && url) {
        const path = url.split('?')[0].toLowerCase();
        if (/\.(jpe?g|png|gif|webp|bmp)$/.test(path)) t = 'imagemessage';
        else if (/\.(mp4|webm|mov|mkv|3gp)$/.test(path)) t = 'videomessage';
        else if (/\.(mp3|ogg|opus|wav|m4a|aac)$/.test(path)) t = 'audiomessage';
        else t = 'documentmessage';
    }
    return t;
}

function crmMiniChatFileName(url, fallback) {
    let n = '';
    try { n = decodeURIComponent((String(url || '').split('/').pop() || '').split('?')[0]); } catch (e) { n = (String(url || '').split('/').pop() || '').split('?')[0]; }
    const ext = (n.split('.').pop() || '').toLowerCase();
    if (!n || /^[0-9a-f]{8}-[0-9a-f]{4}-/i.test(n)) {
        n = (fallback || 'Documento') + (ext && ext.length <= 8 && n.includes('.') ? '.' + ext : '');
    }
    return n || fallback || 'Documento';
}

function crmMiniChatRenderBody(msg) {
    const tipo = crmMiniChatTipo(msg);
    const url = (msg.arquivoUrl || '').trim();
    const cap = (msg.mensagem || '').trim();
    const safeUrl = crmMiniChatEsc(url);
    const fsBtn = '<button type="button" class="media-fullscreen-btn" aria-label="Abrir em tela cheia" onclick="event.stopPropagation(); crmMiniChatOpenImage(this)"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M8 3H5a2 2 0 0 0-2 2v3m18 0V5a2 2 0 0 0-2-2h-3m0 18h3a2 2 0 0 0 2-2v-3M3 16v3a2 2 0 0 0 2 2h3"/></svg></button>';
    const fsVideo = '<button type="button" class="media-fullscreen-btn" aria-label="Abrir em tela cheia" onclick="event.stopPropagation(); crmMiniChatOpenVideo(this)"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M8 3H5a2 2 0 0 0-2 2v3m18 0V5a2 2 0 0 0-2-2h-3m0 18h3a2 2 0 0 0 2-2v-3M3 16v3a2 2 0 0 0 2 2h3"/></svg></button>';
    let html = '';
    if (url && tipo === 'imagemessage') {
        html = '<div class="message-media message-media-image"><img src="' + safeUrl + '" alt="Imagem" loading="lazy" onerror="this.style.display=\'none\'" onclick="crmMiniChatOpenImage(this)">' + fsBtn + '</div>';
    } else if (url && tipo === 'stickermessage') {
        html = '<div class="message-media message-media-sticker"><img src="' + safeUrl + '" alt="Figurinha" loading="lazy" onerror="this.style.display=\'none\'"></div>';
    } else if (url && tipo === 'videomessage') {
        html = '<div class="message-media message-media-video video-player-widget">' +
            '<video preload="metadata" src="' + safeUrl + '"></video>' +
            '<div class="video-player-overlay"><button type="button" class="video-player-btn" aria-label="Reproduzir">' +
            '<span class="icon-play"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg></span>' +
            '<span class="icon-pause"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/></svg></span>' +
            '</button></div>' +
            '<div class="video-player-progress-wrap"><div class="video-player-progress-fill"></div>' +
            '<input type="range" class="video-player-progress" min="0" max="100" value="0" aria-label="Posição do vídeo"/></div>' +
            fsVideo + '</div>';
    } else if (url && tipo === 'audiomessage') {
        const audioId = 'crm-audio-' + Date.now() + '-' + Math.random().toString(36).slice(2, 8);
        html = '<div class="message-media message-media-audio audio-player-widget" data-audio-id="' + audioId + '">' +
            '<audio preload="metadata" src="' + safeUrl + '"></audio>' +
            '<button type="button" class="audio-player-btn" aria-label="Reproduzir">' +
            '<span class="icon-play"><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg></span>' +
            '<span class="icon-pause"><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/></svg></span>' +
            '</button>' +
            '<div class="audio-player-waveform">' +
            '<span class="bar" style="height:10px"></span><span class="bar" style="height:16px"></span><span class="bar" style="height:8px"></span><span class="bar" style="height:20px"></span><span class="bar" style="height:12px"></span><span class="bar" style="height:18px"></span><span class="bar" style="height:6px"></span><span class="bar" style="height:14px"></span><span class="bar" style="height:10px"></span><span class="bar" style="height:16px"></span>' +
            '</div>' +
            '<div class="audio-player-main"><div class="audio-player-progress-wrap"><div class="audio-player-progress-fill"></div>' +
            '<input type="range" class="audio-player-progress" min="0" max="100" value="0" aria-label="Posição do áudio"/></div>' +
            '<span class="audio-player-time">0:00 / 0:00</span></div></div>';
    } else if (url && tipo === 'documentmessage') {
        const captionName = crmMiniChatFileName(url, 'Documento');
        const ext = (captionName.split('.').pop() || '').toLowerCase();
        const typeMap = { pdf: { label: 'PDF', icon: 'pdf', letter: 'PDF' }, doc: { label: 'Word', icon: 'word', letter: 'W' }, docx: { label: 'Word', icon: 'word', letter: 'W' }, xls: { label: 'Excel', icon: 'excel', letter: 'X' }, xlsx: { label: 'Excel', icon: 'excel', letter: 'X' }, ppt: { label: 'PowerPoint', icon: 'ppt', letter: 'P' }, pptx: { label: 'PowerPoint', icon: 'ppt', letter: 'P' }, jpg: { label: 'Imagem', icon: 'image', letter: '🖼' }, jpeg: { label: 'Imagem', icon: 'image', letter: '🖼' }, png: { label: 'Imagem', icon: 'image', letter: '🖼' }, gif: { label: 'Imagem', icon: 'image', letter: '🖼' }, txt: { label: 'Texto', icon: 'generic', letter: '📄' } };
        const docType = typeMap[ext] || { label: ext ? ext.toUpperCase() : 'Arquivo', icon: 'generic', letter: '📄' };
        const nameSafe = crmMiniChatEsc(captionName.length > 35 ? captionName.substring(0, 35) + '…' : captionName);
        html = '<div class="message-media message-media-document">' +
            '<div class="document-icon-wrap ' + docType.icon + '" title="' + crmMiniChatEsc(docType.label) + '">' + docType.letter + '</div>' +
            '<div class="document-info"><div class="document-type">' + crmMiniChatEsc(docType.label) + '</div>' +
            '<div class="document-name" title="' + crmMiniChatEsc(captionName) + '">' + nameSafe + '</div></div>' +
            '<a href="' + safeUrl + '" download="' + crmMiniChatEsc(captionName) + '" class="document-download" aria-label="Baixar" target="_blank" rel="noopener noreferrer">' +
            '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg></a></div>';
    }
    if (cap && tipo !== 'audiomessage' && html) {
        html += '<div class="crm-mc-cap">' + crmMiniChatFmtText(cap) + '</div>';
    } else if (!html && cap) {
        html += crmMiniChatFmtText(cap);
    } else if (!html) {
        html += '<span style="opacity:.7">Mídia</span>';
    }
    return html;
}

function crmMiniChatHasMedia(msg) {
    const t = crmMiniChatTipo(msg);
    return !!(msg.arquivoUrl && /image|video|audio|document|sticker/.test(t));
}

function crmMiniChatEnviadaOk(msg) {
    return msg && (msg.enviada === true || msg.enviada === 'true' || msg.enviada === 1);
}

function crmMiniChatMetaHtml(msg) {
    const clock = (msg.fromMe && !crmMiniChatEnviadaOk(msg)) ? CRM_MINI_CHAT_CLOCK : '';
    return '<span class="crm-mc-meta">' +
        '<span class="crm-mc-time">' + crmMiniChatFmtTime(msg.created_at) + '</span>' +
        clock + '</span>';
}

function crmMiniChatRowHtml(msg) {
    const sent = !!msg.fromMe;
    const mediaCls = crmMiniChatHasMedia(msg) ? ' has-media' : '';
    return '<div class="crm-mc-row ' + (sent ? 'sent' : 'recv') + '" data-msg-id="' + crmMiniChatEsc(msg.id) + '" data-created="' + crmMiniChatEsc(msg.created_at || '') + '">' +
        '<div class="crm-mc-bubble' + mediaCls + '">' + crmMiniChatRenderBody(msg) +
        crmMiniChatMetaHtml(msg) + '</div></div>';
}

function crmMiniChatBuildList(msgs) {
    let html = '';
    let lastDay = '';
    msgs.forEach(msg => {
        if (msg.apagada) return;
        const day = crmMiniChatDayKey(msg.created_at);
        if (day && day !== lastDay) {
            html += '<div class="crm-mc-day"><span>' + crmMiniChatEsc(crmMiniChatFmtDay(msg.created_at)) + '</span></div>';
            lastDay = day;
        }
        html += crmMiniChatRowHtml(msg);
    });
    return html;
}

function crmMiniChatFmtAudioTime(seconds) {
    if (!Number.isFinite(seconds) || seconds < 0) return '0:00';
    const m = Math.floor(seconds / 60);
    const s = Math.floor(seconds % 60);
    return m + ':' + (s < 10 ? '0' : '') + s;
}

function crmMiniChatOpenImage(el) {
    const wrap = el && el.closest ? (el.closest('.message-media-image') || el.closest('.crm-mc-bubble')) : null;
    const img = (el && el.tagName === 'IMG') ? el : (wrap && wrap.querySelector('img'));
    const fs = crmMcEl('crmMiniChatFs');
    const fsImg = crmMcEl('crmMiniChatFsImg');
    if (!img || !img.src || !fs || !fsImg) return;
    fsImg.src = img.src;
    fs.classList.add('show');
}

function crmMiniChatOpenVideo(btn) {
    const widget = btn && btn.closest ? (btn.closest('.message-media-video') || btn.closest('.video-player-widget')) : null;
    const video = widget && widget.querySelector('video');
    if (!video) return;
    if (typeof video.webkitEnterFullscreen === 'function') video.webkitEnterFullscreen();
    else if (typeof video.requestFullscreen === 'function') video.requestFullscreen();
}

function crmMiniChatInitAudioDurations(root) {
    (root || document).querySelectorAll('.crm-mini-chat .audio-player-widget audio').forEach(function (audio) {
        if (audio.dataset.durationInit) return;
        audio.dataset.durationInit = '1';
        function upd() {
            const w = audio.closest('.audio-player-widget');
            const te = w && w.querySelector('.audio-player-time');
            if (te && Number.isFinite(audio.duration)) te.textContent = '0:00 / ' + crmMiniChatFmtAudioTime(audio.duration);
        }
        audio.addEventListener('loadedmetadata', upd);
        if (audio.readyState >= 1 && Number.isFinite(audio.duration)) upd();
        else if (audio.src) audio.load();
    });
}

function crmMiniChatBindMedia() {
    const box = crmMcEl('crmMiniChatMsgs');
    if (!box || box.dataset.crmMcMedia === '1') {
        crmMiniChatInitAudioDurations(box);
        return;
    }
    box.dataset.crmMcMedia = '1';
    box.addEventListener('click', function (e) {
        const audioBtn = e.target.closest('.audio-player-btn');
        if (audioBtn) {
            const widget = audioBtn.closest('.audio-player-widget');
            const audio = widget && widget.querySelector('audio');
            if (!audio) return;
            e.preventDefault();
            e.stopPropagation();
            if (audio.paused) {
                box.querySelectorAll('.audio-player-widget').forEach(function (w) {
                    if (w !== widget) {
                        const a = w.querySelector('audio');
                        if (a) { a.pause(); a.currentTime = 0; }
                        w.classList.remove('is-playing');
                    }
                });
                audio.play();
                widget.classList.add('is-playing');
                if (!widget._ui) {
                    widget._ui = true;
                    audio.addEventListener('timeupdate', function () {
                        const fill = widget.querySelector('.audio-player-progress-fill');
                        const range = widget.querySelector('.audio-player-progress');
                        const timeEl = widget.querySelector('.audio-player-time');
                        const d = audio.duration;
                        const t = audio.currentTime;
                        const pct = (d > 0 && Number.isFinite(d)) ? (t / d) * 100 : 0;
                        if (fill) fill.style.width = pct + '%';
                        if (range) range.value = pct;
                        if (timeEl) timeEl.textContent = crmMiniChatFmtAudioTime(t) + ' / ' + (Number.isFinite(d) ? crmMiniChatFmtAudioTime(d) : '0:00');
                    });
                    audio.addEventListener('ended', function () {
                        widget.classList.remove('is-playing');
                    });
                }
            } else {
                audio.pause();
                widget.classList.remove('is-playing');
            }
            return;
        }
        if (e.target.closest('.video-player-progress') || e.target.closest('.media-fullscreen-btn')) return;
        const vWidget = e.target.closest('.video-player-widget');
        if (vWidget) {
            const video = vWidget.querySelector('video');
            if (!video) return;
            e.preventDefault();
            e.stopPropagation();
            if (video.paused) {
                box.querySelectorAll('.video-player-widget').forEach(function (w) {
                    if (w !== vWidget) {
                        const v = w.querySelector('video');
                        if (v) v.pause();
                        w.classList.remove('is-playing');
                    }
                });
                video.play();
                vWidget.classList.add('is-playing');
                if (!vWidget._ui) {
                    vWidget._ui = true;
                    video.addEventListener('timeupdate', function () {
                        const fill = vWidget.querySelector('.video-player-progress-fill');
                        const range = vWidget.querySelector('.video-player-progress');
                        const d = video.duration;
                        const t = video.currentTime;
                        const pct = (d > 0 && Number.isFinite(d)) ? (t / d) * 100 : 0;
                        if (fill) fill.style.width = pct + '%';
                        if (range) range.value = pct;
                    });
                    video.addEventListener('ended', function () {
                        vWidget.classList.remove('is-playing');
                    });
                }
            } else {
                video.pause();
                vWidget.classList.remove('is-playing');
            }
        }
    });
    box.addEventListener('input', function (e) {
        const aRange = e.target.closest('.audio-player-progress');
        if (aRange) {
            const widget = aRange.closest('.audio-player-widget');
            const audio = widget && widget.querySelector('audio');
            if (!audio || !Number.isFinite(audio.duration)) return;
            const pct = parseFloat(aRange.value) || 0;
            audio.currentTime = (pct / 100) * audio.duration;
            const fill = widget.querySelector('.audio-player-progress-fill');
            if (fill) fill.style.width = pct + '%';
            return;
        }
        const vRange = e.target.closest('.video-player-progress');
        if (vRange) {
            const widget = vRange.closest('.video-player-widget');
            const video = widget && widget.querySelector('video');
            if (!video || !Number.isFinite(video.duration)) return;
            const pct = parseFloat(vRange.value) || 0;
            video.currentTime = (pct / 100) * video.duration;
            const fill = widget.querySelector('.video-player-progress-fill');
            if (fill) fill.style.width = pct + '%';
        }
    });
    crmMiniChatInitAudioDurations(box);
}

function crmMiniChatScrollBottom() {
    const el = crmMcEl('crmMiniChatMsgs');
    if (el) el.scrollTop = el.scrollHeight;
}

function crmMiniChatCloseMenus() {
    if (!crmMiniChat || !crmMiniChat.root) return;
    crmMcEl('crmMiniChatMediaMenu')?.classList.remove('show');
    crmMcEl('crmMiniChatQuickMenu')?.classList.remove('show');
    crmMcEl('crmMiniChatTplMenu')?.classList.remove('show');
}

function crmMcFillHeader(win) {
    const nome = win.nome || 'Conversa';
    const ini = crmMiniChatIniciais(nome);
    const q = (n) => win.root.querySelector('[data-mc="' + n + '"]');
    if (q('Nome')) q('Nome').textContent = nome;
    if (q('Avatar')) q('Avatar').textContent = ini;
    if (q('MinAvatar')) q('MinAvatar').textContent = ini;
    if (q('Sub')) q('Sub').textContent = win.telefone || 'WhatsApp';
    if (q('MinBtn')) q('MinBtn').title = nome;
}

async function abrirChatPopupCrm({ conversaId, nome, telefone, contatoId, win: reuse }) {
    if (!window.supabase) return;
    const idNum = parseInt(String(conversaId), 10);
    if (!idNum) return;

    const existing = crmMcDock.wins.find(w => Number(w.conversaId) === idNum && w !== reuse);
    if (existing) {
        if (reuse) fecharChatPopupCrm(reuse);
        crmMcActivate(existing);
        crmMiniChatExpand(existing);
        const dock = document.getElementById('crmMiniChatDock');
        if (dock && existing.root) dock.appendChild(existing.root);
        return;
    }

    let win = reuse && crmMcWinAindaAberta(reuse) ? reuse : null;
    if (!win) {
        crmMcDock.wins.forEach(function (w) {
            if (!w.minimized) crmMiniChatMinimize(w);
        });
        if (crmMcDock.wins.length >= crmMcDock.max) {
            fecharChatPopupCrm(crmMcDock.wins[0]);
        }
        win = crmMcCreateWin();
        if (!win) return;
        crmMcShowBootInWin(win, nome || 'Conversa');
    }

    crmMcActivate(win);
    win.conversaId = idNum;
    win.nome = nome || 'Conversa';
    win.telefone = telefone || '';
    win.contatoId = contatoId || null;
    crmMcFillHeader(win);
    crmMiniChatAutoGrow(crmMcEl('crmMiniChatInput'));

    let contaId;
    try {
        contaId = await obterUserIdComStatus();
    } catch (e) {
        if (e.message === 'STATUS_BLOQUEADO') {
            fecharChatPopupCrm(win);
            return;
        }
        showToast('Sessão expirada. Faça login novamente.', 'error');
        fecharChatPopupCrm(win);
        return;
    }
    win.contaId = contaId;
    const { data: conv } = await window.supabase
        .from('SAAS_Conversas_Agentes')
        .select('idConexao, telefone, nomeConversa')
        .eq('id', win.conversaId)
        .maybeSingle();
    if (conv) {
        win.idConexao = conv.idConexao;
        if (conv.telefone) win.telefone = conv.telefone;
        if (conv.nomeConversa && !nome) win.nome = conv.nomeConversa;
        crmMcFillHeader(win);
    }
    crmMcActivate(win);
    await crmMiniChatResolveConexao();
    await crmMiniChatLoad(true);
    crmMcClearBoot(win);
    crmMiniChatBindScroll();
    crmMiniChatSubscribe();
    crmMiniChatBindFiles();
    crmMiniChatStartEnvPoll();
}

function fecharChatPopupCrm(win) {
    win = win || crmMiniChat;
    if (!win) return;
    crmMcActivate(win);
    crmMiniChatCloseMenus();
    crmMiniChatCancelRecord(true);
    crmMiniChatClosePreview();
    crmMcEl('crmMiniChatFs')?.classList.remove('show');
    if (win.envPoll) {
        clearInterval(win.envPoll);
        win.envPoll = null;
    }
    if (win.channel && window.supabase) {
        window.supabase.removeChannel(win.channel);
    }
    win.channel = null;
    if (win.root && win.root.parentNode) win.root.parentNode.removeChild(win.root);
    crmMcDock.wins = crmMcDock.wins.filter(w => w !== win);
    crmMcActivate(crmMcDock.wins[crmMcDock.wins.length - 1] || null);
}

async function crmMiniChatLoad(reset) {
    if (!crmMiniChat || !crmMiniChat.conversaId) return;
    const box = crmMcEl('crmMiniChatMsgs');
    if (!box) return;
    if (reset) {
        box.innerHTML = '<div class="crm-mc-more show">Carregando...</div>';
    }
    const { data, error } = await window.supabase
        .from('SAAS_Mensagens')
        .select('id, mensagem, tipoMensagem, arquivoUrl, fromMe, created_at, apagada, enviada')
        .eq('conversaId', crmMiniChat.conversaId)
        .eq('apagada', false)
        .order('created_at', { ascending: false })
        .limit(CRM_MINI_CHAT_PAGE);
    if (error) {
        box.innerHTML = '<div class="crm-mc-empty">Erro ao carregar mensagens.</div>';
        return;
    }
    const rows = (data || []).filter(m => !m.apagada).reverse();
    rows.forEach(m => crmMiniChat.knownIds.add(String(m.id)));
    crmMiniChat.hasMore = (data || []).length >= CRM_MINI_CHAT_PAGE;
    crmMiniChat.oldestAt = rows.length ? rows[0].created_at : null;
    if (!rows.length) {
        box.innerHTML = '<div class="crm-mc-empty">Nenhuma mensagem ainda. Comece a conversar.</div>';
        return;
    }
    box.innerHTML = '<div class="crm-mc-more" data-mc="More">Carregando...</div>' + crmMiniChatBuildList(rows);
    crmMiniChatBindMedia();
    requestAnimationFrame(crmMiniChatScrollBottom);
    setTimeout(crmMiniChatScrollBottom, 80);
    crmMcEl('crmMiniChatMore')?.classList.remove('show');
}

async function crmMiniChatLoadMore() {
    if (!crmMiniChat || !crmMiniChat.conversaId) return;
    const box = crmMcEl('crmMiniChatMsgs');
    if (!box || !crmMiniChat.hasMore || crmMiniChat.loadingMore || !crmMiniChat.oldestAt) return;
    crmMiniChat.loadingMore = true;
    const more = box.querySelector('.crm-mc-more');
    if (more) more.classList.add('show');
    const prevH = box.scrollHeight;
    const prevTop = box.scrollTop;
    try {
        const { data, error } = await window.supabase
            .from('SAAS_Mensagens')
            .select('id, mensagem, tipoMensagem, arquivoUrl, fromMe, created_at, apagada, enviada')
            .eq('conversaId', crmMiniChat.conversaId)
            .eq('apagada', false)
            .lt('created_at', crmMiniChat.oldestAt)
            .order('created_at', { ascending: false })
            .limit(CRM_MINI_CHAT_PAGE);
        if (error) throw error;
        const raw = data || [];
        crmMiniChat.hasMore = raw.length >= CRM_MINI_CHAT_PAGE;
        if (raw.length) crmMiniChat.oldestAt = raw[raw.length - 1].created_at;
        const rows = raw.filter(m => !m.apagada && !crmMiniChat.knownIds.has(String(m.id))).reverse();
        if (rows.length) {
            rows.forEach(m => crmMiniChat.knownIds.add(String(m.id)));
            const holder = document.createElement('div');
            holder.innerHTML = crmMiniChatBuildList(rows);
            const anchor = box.querySelector('.crm-mc-more')?.nextSibling || box.firstChild;
            while (holder.firstChild) box.insertBefore(holder.firstChild, anchor);
            crmMiniChatBindMedia();
            box.scrollTop = box.scrollHeight - prevH + prevTop;
        }
    } catch (err) {
        console.error('crm mini chat load more', err);
        crmMiniChat.hasMore = false;
    } finally {
        crmMiniChat.loadingMore = false;
        if (more) more.classList.remove('show');
    }
}

function crmMiniChatBindScroll() {
    const win = crmMiniChat;
    const box = crmMcEl('crmMiniChatMsgs');
    if (!win || !box || box.dataset.crmMcScroll === '1') return;
    box.dataset.crmMcScroll = '1';
    let throttle = null;
    box.addEventListener('scroll', function () {
        crmMcActivate(win);
        if (throttle) return;
        throttle = setTimeout(() => { throttle = null; }, 150);
        if (box.scrollTop < 80) crmMiniChatLoadMore();
    });
}

function crmMiniChatSubscribe() {
    const win = crmMiniChat;
    if (!window.supabase || !win || !win.conversaId) return;
    if (win.channel) window.supabase.removeChannel(win.channel);
    win.channel = window.supabase
        .channel('crm-mini-chat-' + win.conversaId)
        .on('postgres_changes', {
            event: 'INSERT',
            schema: 'public',
            table: 'SAAS_Mensagens',
            filter: 'conversaId=eq.' + win.conversaId
        }, (payload) => {
            const prev = crmMiniChat;
            crmMcActivate(win);
            const msg = payload.new;
            if (!msg || msg.apagada || win.knownIds.has(String(msg.id))) {
                crmMcActivate(prev);
                return;
            }
            crmMiniChatAppend(msg, true);
            crmMcActivate(prev);
        })
        .on('postgres_changes', {
            event: 'UPDATE',
            schema: 'public',
            table: 'SAAS_Mensagens',
            filter: 'conversaId=eq.' + win.conversaId
        }, (payload) => {
            const prev = crmMiniChat;
            crmMcActivate(win);
            const msg = payload.new;
            if (!msg) {
                crmMcActivate(prev);
                return;
            }
            const row = win.root.querySelector('[data-mc="Msgs"] [data-msg-id="' + msg.id + '"]');
            if (!row) {
                crmMcActivate(prev);
                return;
            }
            if (msg.apagada) {
                row.remove();
                crmMcActivate(prev);
                return;
            }
            if (crmMiniChatEnviadaOk(msg)) {
                row.querySelector('.crm-mc-clock')?.remove();
            }
            const bubble = row.querySelector('.crm-mc-bubble');
            if (bubble && (msg.arquivoUrl || msg.mensagem != null)) {
                bubble.classList.toggle('has-media', crmMiniChatHasMedia(msg));
                bubble.innerHTML = crmMiniChatRenderBody(msg) + crmMiniChatMetaHtml(msg);
                crmMiniChatBindMedia();
            }
            crmMcActivate(prev);
        })
        .subscribe();
}

function crmMiniChatAppend(msg, stickBottom) {
    const box = crmMcEl('crmMiniChatMsgs');
    if (!box || !msg) return;
    const empty = box.querySelector('.crm-mc-empty');
    if (empty) empty.remove();
    crmMiniChat.knownIds.add(String(msg.id));
    const nearBottom = box.scrollHeight - box.scrollTop - box.clientHeight < 80;
    const last = box.querySelector('.crm-mc-row:last-of-type');
    const lastDay = last ? crmMiniChatDayKey(last.getAttribute('data-created')) : '';
    const day = crmMiniChatDayKey(msg.created_at);
    let html = '';
    if (day && day !== lastDay) {
        html += '<div class="crm-mc-day"><span>' + crmMiniChatEsc(crmMiniChatFmtDay(msg.created_at)) + '</span></div>';
    }
    html += crmMiniChatRowHtml(msg);
    box.insertAdjacentHTML('beforeend', html);
    crmMiniChatBindMedia();
    if (stickBottom || nearBottom) crmMiniChatScrollBottom();
}

function crmMiniChatAutoGrow(el) {
    if (!el) return;
    el.style.height = 'auto';
    el.style.height = Math.min(el.scrollHeight, 110) + 'px';
}

function crmMiniChatOnKey(ev) {
    if (ev.key === 'Enter' && !ev.shiftKey) {
        ev.preventDefault();
        void crmMiniChatSendText();
    }
}

function crmMiniChatToggleMenu(which) {
    const media = crmMcEl('crmMiniChatMediaMenu');
    const quick = crmMcEl('crmMiniChatQuickMenu');
    if (which === 'media') {
        quick.classList.remove('show');
        media.classList.toggle('show');
    } else {
        media.classList.remove('show');
        if (quick.classList.contains('show')) quick.classList.remove('show');
        else void crmMiniChatOpenQuick();
    }
}

async function crmMiniChatOpenQuick() {
    const menu = crmMcEl('crmMiniChatQuickMenu');
    if (!menu) return;
    if (!crmMiniChat.respostas) {
        menu.innerHTML = '<div class="empty">Carregando...</div>';
        menu.classList.add('show');
        const contaId = crmMiniChat.contaId || await obterUserIdComStatus().catch(() => null);
        let data = [];
        const q = await window.supabase
            .from('SAAS_Resposta_Rapidas')
            .select('id, nome, atalho, texto, arquivo, tipoMedia')
            .eq('contaId', contaId);
        if (!q.error) data = q.data || [];
        crmMiniChat.respostas = data;
    }
    const list = crmMiniChat.respostas;
    if (!list.length) {
        menu.innerHTML = '<div class="empty">Nenhuma resposta rápida.</div>';
    } else {
        menu.innerHTML = list.map(r => {
            const label = crmMiniChatEsc((r.atalho || '') + (r.atalho ? ' — ' : '') + (r.nome || 'Sem nome'));
            return '<button type="button" data-qr-id="' + r.id + '">' + label + '</button>';
        }).join('');
        menu.querySelectorAll('button').forEach(btn => {
            btn.onclick = () => {
                const r = list.find(x => String(x.id) === btn.getAttribute('data-qr-id'));
                if (r) void crmMiniChatApplyQuick(r);
            };
        });
    }
    menu.classList.add('show');
}

async function crmMiniChatApplyQuick(r) {
    crmMiniChatCloseMenus();
    let texto = String(r.texto || '');
    texto = texto
        .replace(/\[nome\]/gi, crmMiniChat.nome || '')
        .replace(/\[telefone\]/gi, crmMiniChat.telefone || '');
    const arquivo = (r.arquivo || '').trim();
    let tipo = String(r.tipoMedia || '').trim().toLowerCase();
    if (tipo === 'imagem') tipo = 'image';
    if (tipo === 'documento') tipo = 'document';
    if (arquivo && (tipo === 'image' || tipo === 'video' || tipo === 'document' || tipo === 'audio')) {
        try {
            const res = await fetch(arquivo);
            if (!res.ok) throw new Error('midia');
            const blob = await res.blob();
            const name = (arquivo.split('/').pop() || 'arquivo').split('?')[0];
            const file = new File([blob], name, { type: blob.type || 'application/octet-stream' });
            await crmMiniChatSendMedia(file, tipo, texto);
            return;
        } catch (e) {
            console.warn(e);
        }
    }
    const input = crmMcEl('crmMiniChatInput');
    if (input) {
        input.value = texto;
        crmMiniChatAutoGrow(input);
        input.focus();
    }
}

function crmMiniChatApplyWindowBlocked(blocked) {
    if (!crmMiniChat) return;
    crmMiniChat.windowBlocked = !!blocked;
    const bar = crmMcEl('crmMiniChatTplBar');
    const input = crmMcEl('crmMiniChatInput');
    const mediaBtn = crmMcEl('crmMiniChatMediaBtn');
    const quickBtn = crmMcEl('crmMiniChatQuickBtn');
    const mic = crmMcEl('crmMiniChatMicBtn');
    const send = crmMcEl('crmMiniChatSendBtn');
    if (bar) bar.classList.toggle('show', !!blocked);
    if (input) input.style.display = blocked ? 'none' : '';
    if (mediaBtn) mediaBtn.style.display = blocked ? 'none' : '';
    if (quickBtn) quickBtn.style.display = blocked ? 'none' : '';
    if (mic) mic.style.display = blocked ? 'none' : '';
    if (send) send.style.display = blocked ? 'none' : '';
    crmMiniChatCloseMenus();
    crmMcEl('crmMiniChatTplMenu')?.classList.remove('show');
}

async function crmMiniChatResolveConexao() {
    if (!crmMiniChat.idConexao || !window.supabase) return;
    const { data: cx } = await window.supabase
        .from('SAAS_Conexões')
        .select('id, NomeConexao, instanceName, Telefone, apiOficial, Apikey, "provedorApi", "urlApi"')
        .eq('id', crmMiniChat.idConexao)
        .maybeSingle();
    crmMiniChat.apiOficial = crmEtapasIsApiOficial(cx);
    if (!crmMiniChat.apiOficial) {
        crmMiniChatApplyWindowBlocked(false);
        return;
    }
    const { data: lastIn } = await window.supabase
        .from('SAAS_Mensagens')
        .select('created_at')
        .eq('conversaId', crmMiniChat.conversaId)
        .eq('fromMe', false)
        .eq('apagada', false)
        .order('created_at', { ascending: false })
        .limit(1)
        .maybeSingle();
    const ts = lastIn && lastIn.created_at ? new Date(lastIn.created_at).getTime() : NaN;
    const blocked = !Number.isFinite(ts) || (Date.now() - ts) > CRM_MINI_CHAT_WINDOW_MS;
    crmMiniChatApplyWindowBlocked(blocked);
}

async function crmMiniChatCanSend() {
    if (!crmMiniChat.conversaId || !crmMiniChat.idConexao) {
        showToast('Conversa indisponível.', 'error');
        return false;
    }
    if (crmMiniChat.apiOficial && crmMiniChat.windowBlocked) {
        showToast('Contato fora da janela de 24h. Envie um template aprovado para iniciar a conversa.', 'info');
        return false;
    }
    const { data: cx } = await window.supabase
        .from('SAAS_Conexões')
        .select('id, instanceName, apiOficial, Apikey, "provedorApi", "urlApi"')
        .eq('id', crmMiniChat.idConexao)
        .maybeSingle();
    if (!cx) {
        showToast('Conexao nao encontrada.', 'error');
        return false;
    }
    crmMiniChat.apiOficial = crmEtapasIsApiOficial(cx);
    if (crmMiniChat.apiOficial) return true;
    const ok = await crmEtapasConexaoEstaConectada(cx);
    if (!ok) {
        showToast('Conexao desconectada. Reconecte o WhatsApp para enviar.', 'error');
        return false;
    }
    return true;
}

function crmMiniChatStartEnvPoll() {
    const win = crmMiniChat;
    if (!win) return;
    if (win.envPoll) clearInterval(win.envPoll);
    win.envPoll = setInterval(async () => {
        const box = win.root && win.root.querySelector('[data-mc="Msgs"]');
        if (!box || !win.conversaId || !window.supabase) return;
        const pending = [...box.querySelectorAll('.crm-mc-clock')].map(el => {
            const row = el.closest('[data-msg-id]');
            return row ? row.getAttribute('data-msg-id') : null;
        }).filter(Boolean);
        if (!pending.length) return;
        const { data } = await window.supabase
            .from('SAAS_Mensagens')
            .select('id, enviada')
            .in('id', pending.map(id => Number(id)).filter(n => Number.isFinite(n)));
        (data || []).forEach(m => {
            if (!crmMiniChatEnviadaOk(m)) return;
            const row = box.querySelector('[data-msg-id="' + m.id + '"]');
            row?.querySelector('.crm-mc-clock')?.remove();
        });
    }, 2500);
}

async function crmMiniChatOpenTpl() {
    const menu = crmMcEl('crmMiniChatTplMenu');
    if (!menu) return;
    crmMiniChatCloseMenus();
    if (!crmMiniChat.templates) {
        menu.innerHTML = '<div class="empty">Carregando templates...</div>';
        menu.classList.add('show');
        const { data, error } = await window.supabase
            .from('SAAS_Templates_Meta')
            .select('id, nome, idioma, status, conexaoId')
            .eq('conexaoId', crmMiniChat.idConexao)
            .eq('status', 'APPROVED')
            .order('nome', { ascending: true });
        if (error) {
            menu.innerHTML = '<div class="empty">Erro ao carregar templates.</div>';
            return;
        }
        crmMiniChat.templates = data || [];
    }
    const list = crmMiniChat.templates;
    if (!list.length) {
        menu.innerHTML = '<div class="empty">Nenhum template aprovado nesta conexao.</div>';
    } else {
        menu.innerHTML = list.map(t => (
            '<button type="button" data-tpl-id="' + t.id + '">' + crmMiniChatEsc(t.nome || ('Template #' + t.id)) +
            (t.idioma ? ' · ' + crmMiniChatEsc(t.idioma) : '') + '</button>'
        )).join('');
        menu.querySelectorAll('button').forEach(btn => {
            btn.onclick = () => void crmMiniChatSendTemplate(Number(btn.getAttribute('data-tpl-id')));
        });
    }
    menu.classList.add('show');
}

async function crmMiniChatSendTemplate(templateId) {
    crmMcEl('crmMiniChatTplMenu')?.classList.remove('show');
    const tpl = (crmMiniChat.templates || []).find(t => Number(t.id) === Number(templateId));
    if (!tpl) {
        showToast('Template nao encontrado.', 'error');
        return;
    }
    if (!crmMiniChat.contatoId) {
        showToast('Nao foi possível identificar o contato desta conversa.', 'error');
        return;
    }
    try {
        const now = new Date().toISOString();
        const { data: newMessage, error } = await window.supabase
            .from('SAAS_Mensagens')
            .insert({
                contaId: crmMiniChat.contaId,
                conexaoId: crmMiniChat.idConexao,
                conversaId: crmMiniChat.conversaId,
                mensagem: tpl.nome || 'Template',
                tipoMensagem: 'template',
                fromMe: true,
                enviada: false,
                apagada: false,
                messageEvolutionId: null,
                mensagemRespondida: null,
                arquivoUrl: null,
                created_at: now
            })
            .select()
            .single();
        if (error || !newMessage) throw error || new Error('insert template');
        crmMiniChatAppend(newMessage, true);
        const resp = await fetch(CRM_MINI_CHAT_TPL_WEBHOOK, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                idConexao: crmMiniChat.idConexao,
                idMensagem: newMessage.id,
                idContato: crmMiniChat.contatoId,
                templateId: tpl.id
            })
        });
        if (!resp.ok) {
            let motivo = '';
            try { motivo = (await resp.json()).error || ''; } catch (_) { /* corpo não-JSON */ }
            showToast('Erro ao enviar template' + (motivo ? ': ' + motivo : '. Tente novamente.'), 'error');
            return;
        }
        await crmMiniChatTouchConversa(tpl.nome);
        showToast('Template enviado.', 'success');
        setTimeout(() => void crmMiniChatResolveConexao(), 1500);
    } catch (err) {
        console.error(err);
        showToast('Erro ao enviar template.', 'error');
    }
}

async function crmMiniChatSendText() {
    if (!crmMiniChat || !crmMiniChat.conversaId) return;
    const input = crmMcEl('crmMiniChatInput');
    const text = (input?.value || '').trim();
    if (!text || crmMiniChat.sending) return;
    if (crmMiniChat.rec) {
        await crmMiniChatStopRecord(true);
        return;
    }
    if (!(await crmMiniChatCanSend())) return;
    crmMiniChat.sending = true;
    try {
        const now = new Date().toISOString();
        const { data: newMessage, error } = await window.supabase
            .from('SAAS_Mensagens')
            .insert({
                contaId: crmMiniChat.contaId,
                conexaoId: crmMiniChat.idConexao,
                conversaId: crmMiniChat.conversaId,
                mensagem: text,
                tipoMensagem: 'conversation',
                fromMe: true,
                enviada: false,
                apagada: false,
                messageEvolutionId: null,
                mensagemRespondida: null,
                arquivoUrl: null,
                created_at: now
            })
            .select()
            .single();
        if (error || !newMessage) throw error || new Error('insert');
        input.value = '';
        crmMiniChatAutoGrow(input);
        crmMiniChatAppend(newMessage, true);
        fetch(CRM_MINI_CHAT_WEBHOOK, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                acao: 'enviarMensagem',
                idConexao: crmMiniChat.idConexao,
                idMensagem: newMessage.id,
                telefone: crmMiniChat.telefone || '',
                mensagem: text
            })
        }).catch(err => console.warn('webhook texto', err));
        await crmMiniChatTouchConversa(text);
    } catch (err) {
        console.error(err);
        showToast('Erro ao enviar mensagem.', 'error');
    } finally {
        crmMiniChat.sending = false;
    }
}

async function crmMiniChatTouchConversa(preview) {
    const updateConv = { ultimaMensagem: new Date().toISOString() };
    try {
        const { data: agenteData } = await window.supabase
            .from('SAAS_AgentesIA')
            .select('id, pausarAtendimento')
            .eq('conexaoId', crmMiniChat.idConexao)
            .limit(1)
            .maybeSingle();
        if (!agenteData || agenteData.pausarAtendimento === true) {
            updateConv.pausado = true;
            updateConv.statusAtendimento = 'Aberto';
        } else {
            updateConv.pausado = false;
        }
        await window.supabase
            .from('SAAS_Conversas_Agentes')
            .update(updateConv)
            .eq('id', crmMiniChat.conversaId);
    } catch (e) {
        console.warn('touch conversa', e);
    }
}

function crmMiniChatBindFiles() {
    const win = crmMiniChat;
    if (!win || !win.root) return;
    const map = { FileImage: 'image', FileVideo: 'video', FileDoc: 'document', FileAudio: 'audio' };
    Object.keys(map).forEach(key => {
        const el = win.root.querySelector('[data-mc="' + key + '"]');
        if (!el || el.dataset.crmBound === '1') return;
        el.dataset.crmBound = '1';
        el.addEventListener('change', function () {
            crmMcActivate(win);
            const file = el.files && el.files[0];
            el.value = '';
            if (file) crmMiniChatOpenPreview(file, map[key]);
        });
    });
}

function crmMiniChatPickMedia(tipo) {
    crmMiniChatCloseMenus();
    const keys = { image: 'FileImage', video: 'FileVideo', document: 'FileDoc', audio: 'FileAudio' };
    crmMcEl('crmMiniChat' + (keys[tipo] || ''))?.click();
}

function crmMiniChatOpenPreview(file, tipo) {
    if (!crmMiniChat) return;
    crmMiniChat.pendingFile = file;
    crmMiniChat.pendingType = tipo;
    const wrap = crmMcEl('crmMiniChatPreview');
    const body = crmMcEl('crmMiniChatPreviewBody');
    const cap = crmMcEl('crmMiniChatPreviewCaption');
    if (!wrap || !body) {
        void crmMiniChatSendMedia(file, tipo, '');
        return;
    }
    const url = URL.createObjectURL(file);
    if (tipo === 'image') body.innerHTML = '<img src="' + url + '" alt="Preview">';
    else if (tipo === 'video') body.innerHTML = '<video src="' + url + '" controls></video>';
    else if (tipo === 'audio') body.innerHTML = '<audio src="' + url + '" controls></audio>';
    else body.innerHTML = '<div class="crm-mc-doc" style="color:#fff"><i class="fa-regular fa-file"></i> ' + crmMiniChatEsc(file.name) + '</div>';
    if (cap) cap.value = '';
    wrap.classList.add('show');
}

function crmMiniChatClosePreview() {
    const wrap = crmMcEl('crmMiniChatPreview');
    if (wrap) wrap.classList.remove('show');
    crmMiniChat.pendingFile = null;
    crmMiniChat.pendingType = null;
}

async function crmMiniChatConfirmPreview() {
    const file = crmMiniChat.pendingFile;
    const tipo = crmMiniChat.pendingType;
    const cap = (crmMcEl('crmMiniChatPreviewCaption')?.value || '').trim();
    crmMiniChatClosePreview();
    if (file && tipo) await crmMiniChatSendMedia(file, tipo, cap);
}

async function crmMiniChatSendMedia(file, mediaType, caption) {
    if (!crmMiniChat.conversaId || !file) return;
    if (!(await crmMiniChatCanSend())) return;
    const typeMap = { image: 'imageMessage', video: 'videoMessage', document: 'documentMessage', audio: 'audioMessage' };
    const tipoMsg = mediaType === 'image' ? 'imagemessage' : mediaType === 'video' ? 'videomessage' : mediaType === 'audio' ? 'audiomessage' : 'documentmessage';
    const now = new Date().toISOString();
    const blobUrl = URL.createObjectURL(file);
    try {
        const { data: newMessage, error } = await window.supabase
            .from('SAAS_Mensagens')
            .insert({
                contaId: crmMiniChat.contaId,
                conexaoId: crmMiniChat.idConexao,
                conversaId: crmMiniChat.conversaId,
                mensagem: caption || '',
                tipoMensagem: tipoMsg,
                fromMe: true,
                enviada: false,
                apagada: false,
                messageEvolutionId: null,
                mensagemRespondida: null,
                arquivoUrl: null,
                created_at: now
            })
            .select()
            .single();
        if (error || !newMessage) throw error || new Error('insert midia');
        crmMiniChatAppend({ ...newMessage, arquivoUrl: blobUrl, mensagem: caption || '' }, true);
        const form = new FormData();
        form.append('acao', 'enviarMidia');
        form.append('idConexao', String(crmMiniChat.idConexao || ''));
        form.append('idMensagem', String(newMessage.id));
        form.append('telefone', String(crmMiniChat.telefone || ''));
        form.append('type', typeMap[mediaType] || 'documentMessage');
        form.append('arquivo', file, file.name || 'arquivo');
        if (caption) form.append('caption', caption);
        const resp = await fetch(CRM_MINI_CHAT_WEBHOOK, { method: 'POST', body: form });
        if (!resp.ok) showToast('Erro ao enviar mídia.', 'error');
        await crmMiniChatTouchConversa(caption || mediaType);
    } catch (err) {
        console.error(err);
        showToast('Erro ao enviar mídia.', 'error');
    }
}

async function crmMiniChatToggleRecord() {
    if (crmMiniChat.rec) {
        await crmMiniChatStopRecord(true);
        return;
    }
    if (!(await crmMiniChatCanSend())) return;
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        showToast('Áudio não suportado neste navegador.', 'error');
        return;
    }
    try {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        const mime = MediaRecorder.isTypeSupported('audio/webm;codecs=opus') ? 'audio/webm;codecs=opus' : 'audio/webm';
        const rec = new MediaRecorder(stream, { mimeType: mime });
        crmMiniChat.chunks = [];
        crmMiniChat.stream = stream;
        crmMiniChat.rec = rec;
        rec.ondataavailable = (e) => { if (e.data && e.data.size) crmMiniChat.chunks.push(e.data); };
        rec.start();
        crmMiniChat.recStarted = Date.now();
        crmMcEl('crmMiniChatInput').style.display = 'none';
        crmMcEl('crmMiniChatMediaBtn').style.display = 'none';
        crmMcEl('crmMiniChatQuickBtn').style.display = 'none';
        crmMcEl('crmMiniChatRec').classList.add('show');
        crmMcEl('crmMiniChatMicBtn').innerHTML = '<i class="fa-solid fa-stop"></i>';
        crmMcEl('crmMiniChatSendBtn').innerHTML = '<i class="fa-solid fa-paper-plane"></i>';
        crmMiniChat.recTimer = setInterval(() => {
            const s = Math.floor((Date.now() - crmMiniChat.recStarted) / 1000);
            crmMcEl('crmMiniChatRecTime').textContent = Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0');
        }, 250);
    } catch (err) {
        console.error(err);
        showToast('Permita o microfone para gravar áudio.', 'error');
    }
}

function crmMiniChatCancelRecord(silent) {
    if (!crmMiniChat) return;
    if (crmMiniChat.recTimer) clearInterval(crmMiniChat.recTimer);
    crmMiniChat.recTimer = null;
    if (crmMiniChat.stream) crmMiniChat.stream.getTracks().forEach(t => t.stop());
    crmMiniChat.stream = null;
    if (crmMiniChat.rec && crmMiniChat.rec.state !== 'inactive') {
        try { crmMiniChat.rec.stop(); } catch (e) {}
    }
    crmMiniChat.rec = null;
    crmMiniChat.chunks = [];
    const input = crmMcEl('crmMiniChatInput');
    const recEl = crmMcEl('crmMiniChatRec');
    const mic = crmMcEl('crmMiniChatMicBtn');
    if (input) input.style.display = '';
    const mediaBtn = crmMcEl('crmMiniChatMediaBtn');
    const quickBtn = crmMcEl('crmMiniChatQuickBtn');
    if (mediaBtn) mediaBtn.style.display = '';
    if (quickBtn) quickBtn.style.display = '';
    if (recEl) recEl.classList.remove('show');
    if (mic) mic.innerHTML = '<i class="fa-solid fa-microphone"></i>';
    const time = crmMcEl('crmMiniChatRecTime');
    if (time) time.textContent = '0:00';
    if (!silent) showToast('Gravação cancelada.', 'info');
}

async function crmMiniChatStopRecord(send) {
    const rec = crmMiniChat.rec;
    const stream = crmMiniChat.stream;
    if (!rec) return;
    const chunks = crmMiniChat.chunks;
    await new Promise(resolve => {
        rec.onstop = resolve;
        if (rec.state === 'recording' || rec.state === 'paused') rec.stop();
        else resolve();
    });
    if (stream) stream.getTracks().forEach(t => t.stop());
    crmMiniChat.rec = null;
    crmMiniChat.stream = null;
    if (crmMiniChat.recTimer) clearInterval(crmMiniChat.recTimer);
    crmMiniChat.recTimer = null;
    crmMcEl('crmMiniChatInput').style.display = '';
    crmMcEl('crmMiniChatMediaBtn').style.display = '';
    crmMcEl('crmMiniChatQuickBtn').style.display = '';
    crmMcEl('crmMiniChatRec').classList.remove('show');
    crmMcEl('crmMiniChatMicBtn').innerHTML = '<i class="fa-solid fa-microphone"></i>';
    crmMcEl('crmMiniChatRecTime').textContent = '0:00';
    if (!send || !chunks.length) return;
    const blob = new Blob(chunks, { type: 'audio/webm' });
    const file = new File([blob], 'audio.webm', { type: 'audio/webm' });
    await crmMiniChatSendMedia(file, 'audio', '');
}

document.addEventListener('keydown', function (ev) {
    if (ev.key !== 'Escape' || !crmMiniChat || !crmMiniChat.root) return;
    if (crmMiniChat.rec) {
        crmMiniChatCancelRecord();
        ev.preventDefault();
        return;
    }
    if (crmMcEl('crmMiniChatPreview')?.classList.contains('show')) {
        crmMiniChatClosePreview();
        ev.preventDefault();
        return;
    }
    if (crmMcEl('crmMiniChatFs')?.classList.contains('show')) {
        crmMcEl('crmMiniChatFs').classList.remove('show');
        ev.preventDefault();
        return;
    }
    if (!crmMiniChat.minimized) {
        crmMiniChatMinimize(crmMiniChat);
        ev.preventDefault();
    }
});

async function abrirChatOuWhatsappDesdeCrmCard(cardId) {
    const card = etapas.flatMap(e => e.cards || []).find(c => String(c.id) === String(cardId));
    if (!card) return;

    const telefone = card.telefone || card.contato || '';
    let telefoneWhatsApp = telefone ? telefone.replace(/\D/g, '') : '';
    if (telefoneWhatsApp && !telefoneWhatsApp.startsWith('55')) {
        telefoneWhatsApp = '55' + telefoneWhatsApp;
    }

    const rawCid = card.contatoId != null && card.contatoId !== '' ? card.contatoId : null;
    const contatoIdVinc = rawCid != null ? Number(rawCid) : NaN;

    if (Number.isFinite(contatoIdVinc)) {
        try {
            const foiChat = await irParaChatComContatoDoCrm(contatoIdVinc, card);
            if (foiChat) return;
        } catch (err) {
            console.error('Erro ao abrir chat do card:', err);
        }
    }

    if (telefoneWhatsApp) {
        window.open('https://wa.me/' + telefoneWhatsApp, '_blank');
    } else {
        showToast('Sem numero para abrir o WhatsApp.', 'error');
    }
}

/**
 * Após carregar o kanban, se houver ?cardId= na URL, abre o modal de detalhes desse card (uma vez por carga).
 */
function tentarAbrirCardDaUrlAposRender() {
    if (crmDeepLinkCardAttempted) return;
    const cardIdParam = getCardIdFromUrl();
    if (!cardIdParam) return;
    const target = String(cardIdParam);
    if (!etapas || etapas.length === 0) {
        crmDeepLinkCardAttempted = true;
        showToast('Card nao encontrado neste quadro.', 'info');
        return;
    }
    let found = null;
    for (let i = 0; i < etapas.length; i++) {
        const cards = etapas[i].cards && Array.isArray(etapas[i].cards) ? etapas[i].cards : [];
        const card = cards.find(c => String(c.id) === target);
        if (card) {
            found = card;
            break;
        }
    }
    crmDeepLinkCardAttempted = true;
    if (found) {
        requestAnimationFrame(() => {
            abrirModalDetalhesCard(found);
            const safeId = typeof CSS !== 'undefined' && CSS.escape ? CSS.escape(target) : target.replace(/\\/g, '\\\\').replace(/"/g, '\\"');
            const el = document.querySelector('.card-item[data-card-id="' + safeId + '"]');
            if (el) el.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'nearest' });
        });
    } else {
        showToast('Card nao encontrado neste quadro.', 'info');
    }
}

// Carregar etapas
/** Leituras da abertura, iniciadas junto com a checagem de sessão (ver initCarregarEtapas). */
let crmEtapasPrimeiraCarga = null;

function iniciarLeiturasQuadro(id) {
    const quadro = Promise.resolve(window.supabase
        .from('SAAS_Quadros')
        .select('id, nome')
        .eq('id', id)
        .maybeSingle());
    const etapas = Promise.resolve(window.supabase
        .from('VW_SAAS_Etapas_Quadros')
        .select('*')
        .eq('quadroId', id));
    quadro.catch(() => {});
    etapas.catch(() => {});
    return { quadroId: id, quadro, etapas };
}

/** `contaIdPronto`: conta já conferida pelo checkAuth da abertura (evita repetir a cascata). */
async function carregarEtapas(contaIdPronto) {
    crmDeepLinkCardAttempted = false;
    quadroNomeAtual = '';
    const primeiraCarga = crmEtapasPrimeiraCarga;
    crmEtapasPrimeiraCarga = null;
    let contaId;
    try {
        contaId = contaIdPronto || await obterUserIdComStatus();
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

    quadroId = getQuadroIdFromUrl();
    if (!quadroId) {
        showToast('Quadro nao informado na URL. Redirecionando...', 'error');
        setTimeout(() => navigateToPage('__HUB_BACK_URL__/crm'), 1500);
        return;
    }

    const loadingContainer = document.getElementById('loadingContainer');
    const kanbanBoard = document.getElementById('kanbanBoard');
    const emptyState = document.getElementById('emptyState');

    loadingContainer.classList.add('skeleton-loading');
    loadingContainer.style.display = 'flex';
    kanbanBoard.style.display = 'none';
    emptyState.style.display = 'none';

    try {
        if (!window.supabase) {
            throw new Error('Supabase nao disponível');
        }

        // Quadro e etapas saem juntos (antes, as etapas esperavam a checagem do quadro).
        const leituras = primeiraCarga && String(primeiraCarga.quadroId) === String(quadroId)
            ? primeiraCarga
            : iniciarLeiturasQuadro(quadroId);

        // Verificar se o quadro existe e pertence ao usuário (RLS); se nao, redirecionar para CRM
        const { data: quadroData, error: quadroError } = await leituras.quadro;

        if (quadroError || !quadroData) {
            console.warn('Quadro nao encontrado ou sem permissão:', quadroId);
            loadingContainer.classList.remove('skeleton-loading');
            loadingContainer.style.display = 'none';
            showToast('Quadro nao encontrado ou voce nao tem acesso. Redirecionando...', 'error');
            setTimeout(() => navigateToPage('__HUB_BACK_URL__/crm'), 1500);
            return;
        }

        const quadroNome = quadroData.nome || 'Etapas do Quadro';
        quadroNomeAtual = quadroNome;
        const quadroNomeElement = document.getElementById('quadroNome');
        if (quadroNomeElement) quadroNomeElement.textContent = quadroNome;

        // Manter URL com quadroId
        const params = new URLSearchParams(window.location.search);
        if (params.get('quadroId') !== String(quadroId)) {
            const url = new URL(window.location.href);
            url.searchParams.set('quadroId', quadroId);
            window.history.replaceState({}, '', url.toString());
        }

        // Puxar etapas e cards da view VW_SAAS_Etapas_Quadros
        const { data: rows, error: etapasError } = await leituras.etapas;

        loadingContainer.classList.remove('skeleton-loading');
        loadingContainer.style.display = 'none';

        if (etapasError) {
            console.error('Erro ao carregar etapas:', etapasError);
            etapas = [];
            renderizarEtapas();
            return;
        }

        const rawEtapas = Array.isArray(rows) ? rows : [];
        const etapasArray = rawEtapas.map((item, index) => {
            let cardsOrdenados = (item.cards || []).slice();
            if (!Array.isArray(cardsOrdenados)) cardsOrdenados = [];
            cardsOrdenados.sort((a, b) => {
                const ordemA = a.ordemCard != null ? a.ordemCard : (a.ordem != null ? a.ordem : 9999);
                const ordemB = b.ordemCard != null ? b.ordemCard : (b.ordem != null ? b.ordem : 9999);
                return ordemA - ordemB;
            });
            const tipoRaw = item.tipoEtapa != null ? String(item.tipoEtapa).trim() : '';
            const tipoEtapa = CRM_ETAPA_TIPOS.includes(tipoRaw) ? tipoRaw : null;
            return {
                id: item.etapaId,
                nome: item.nomeEtapa || item.nome || 'Sem nome',
                ordem: item.ordemEtapa != null ? item.ordemEtapa : (item.ordem != null ? item.ordem : (index + 1)),
                tipoEtapa: tipoEtapa,
                cards: cardsOrdenados
            };
        });

        etapas = etapasArray.sort((a, b) => (a.ordem || 0) - (b.ordem || 0));
        console.log('Etapas carregadas (Supabase VW_SAAS_Etapas_Quadros):', etapas.length);
        await enriquecerEtapasComNomeContato();
        renderizarEtapas();
        tentarAbrirCardDaUrlAposRender();
    } catch (error) {
        console.error('Erro ao carregar etapas:', error);
        loadingContainer.classList.remove('skeleton-loading');
        loadingContainer.style.display = 'none';
        etapas = [];
        renderizarEtapas();
    }
}

/** Maximo de caracteres visíveis no título da coluna; nome completo em `title` (hover). */
const ETAPA_NOME_MAX_CHARS = 28;

function applyEtapaNomeVisivel(el, nomeCompleto) {
    if (!el || el.nodeType !== 1) return;
    const full = String(nomeCompleto != null ? nomeCompleto : '').trim() || 'Sem nome';
    el.dataset.nomeCompleto = full;
    if (full.length > ETAPA_NOME_MAX_CHARS) {
        el.textContent = full.slice(0, ETAPA_NOME_MAX_CHARS) + '\u2026';
        el.setAttribute('title', full);
    } else {
        el.textContent = full;
        el.removeAttribute('title');
    }
}

// Renderizar etapas
function renderizarEtapas() {
    const kanbanBoard = document.getElementById('kanbanBoard');
    const emptyState = document.getElementById('emptyState');

    kanbanBoard.innerHTML = '';

    if (etapas.length === 0) {
        kanbanBoard.style.display = 'none';
        emptyState.style.display = 'block';
        return;
    }

    kanbanBoard.style.display = 'flex';
    emptyState.style.display = 'none';

    etapas.forEach((etapa, index) => {
        const etapaColumn = document.createElement('div');
        const tipoCol = etapa.tipoEtapa && CRM_ETAPA_TIPOS.includes(etapa.tipoEtapa) ? ' etapa-tipo-' + etapa.tipoEtapa : '';
        etapaColumn.className = 'etapa-column' + tipoCol;
        etapaColumn.draggable = true;
        etapaColumn.dataset.etapaId = etapa.id;
        etapaColumn.dataset.ordem = etapa.ordem || index + 1;

        etapaColumn.addEventListener('dragstart', (e) => {
            e.dataTransfer.effectAllowed = 'move';
            e.dataTransfer.setData('text/plain', etapa.id);
            etapaColumn.classList.add('dragging');
        });

        etapaColumn.addEventListener('dragend', () => {
            etapaColumn.classList.remove('dragging');
        });

        etapaColumn.addEventListener('dragover', (e) => {
            e.preventDefault();
            e.dataTransfer.dropEffect = 'move';
            etapaColumn.classList.add('drag-over');
        });

        etapaColumn.addEventListener('dragleave', () => {
            etapaColumn.classList.remove('drag-over');
        });

        etapaColumn.addEventListener('drop', (e) => {
            e.preventDefault();
            etapaColumn.classList.remove('drag-over');
            const draggedEtapaId = e.dataTransfer.getData('text/plain');
            if (draggedEtapaId && draggedEtapaId !== etapa.id) {
                moverEtapa(draggedEtapaId, etapa.ordem || index + 1);
            }
        });

        const etapaHeader = document.createElement('div');
        etapaHeader.className = 'etapa-header';

        const etapaNome = document.createElement('div');
        etapaNome.className = 'etapa-nome';
        const nomeEtapa = etapa.nome || 'Sem nome';
        applyEtapaNomeVisivel(etapaNome, nomeEtapa);
        etapaNome.contentEditable = false;
        etapaNome.dataset.etapaId = etapa.id;

        const etapaCount = document.createElement('div');
        etapaCount.className = 'etapa-count';
        
        // Calcular contagem e soma dos valores
        const cards = (etapa.cards && Array.isArray(etapa.cards)) ? etapa.cards : [];
        const quantidade = cards.length;
        
        // Calcular soma dos valores (valores estao em numero, nao em centavos)
        const somaValores = cards.reduce((total, card) => {
            const valor = card.valor || 0;
            return total + (typeof valor === 'number' ? valor : parseFloat(valor) || 0);
        }, 0);
        
        // Formatar valor para exibição (multiplicar por 100 para centavos, depois formatar)
        const valorFormatado = somaValores > 0 ? formatarValor(String(Math.round(somaValores * 100))) : '';
        
        // Exibir apenas numero e valor, de forma compacta
        etapaCount.textContent = quantidade;

        // Container para ações (editar e excluir)
        const etapaActions = document.createElement('div');
        etapaActions.className = 'etapa-actions';

        // Botao editar
        const btnEditar = document.createElement('button');
        btnEditar.className = 'etapa-action-btn edit';
        btnEditar.innerHTML = `
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path>
                <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path>
            </svg>
        `;
        btnEditar.onclick = (e) => {
            e.stopPropagation();
            editarNomeEtapa(etapa.id, etapaNome);
        };

        const btnEtiqueta = document.createElement('button');
        btnEtiqueta.type = 'button';
        btnEtiqueta.className = 'etapa-action-btn tag';
        btnEtiqueta.setAttribute('title', 'adicionar etiqueta');
        btnEtiqueta.setAttribute('aria-label', 'adicionar etiqueta');
        btnEtiqueta.innerHTML = `
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"></path>
                <line x1="7" y1="7" x2="7.01" y2="7"></line>
            </svg>`;
        btnEtiqueta.onclick = (e) => {
            e.stopPropagation();
            crmEtapasAbrirModalEtiquetaEtapa(etapa.id);
        };

        // Botao excluir
        const btnExcluir = document.createElement('button');
        btnExcluir.className = 'etapa-action-btn delete';
        btnExcluir.innerHTML = `
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <line x1="18" y1="6" x2="6" y2="18"></line>
                <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
        `;
        btnExcluir.onclick = (e) => {
            e.stopPropagation();
            abrirModalExcluirEtapa(etapa.id);
        };

        etapaActions.appendChild(btnEditar);
        etapaActions.appendChild(btnEtiqueta);
        etapaActions.appendChild(btnExcluir);

        const etapaLeft = document.createElement('div');
        etapaLeft.className = 'etapa-header-left';

        const etapaNomeLine = document.createElement('div');
        etapaNomeLine.className = 'etapa-nome-line';
        etapaNomeLine.appendChild(etapaNome);
        etapaNomeLine.appendChild(etapaCount);
        
        const etapaValorLine = document.createElement('p');
        etapaValorLine.className = 'etapa-valor-line';
        etapaValorLine.style.cssText = 'font-size:0.625rem;font-weight:700;text-transform:uppercase;margin-top:2px;letter-spacing:0.02em;';
        etapaValorLine.textContent = somaValores > 0 ? valorFormatado : 'R$ 0,00';

        etapaLeft.appendChild(etapaNomeLine);
        etapaLeft.appendChild(etapaValorLine);

        const etapaRightContainer = document.createElement('div');
        etapaRightContainer.className = 'etapa-header-right';

        etapaRightContainer.appendChild(etapaActions);

        etapaHeader.appendChild(etapaLeft);
        etapaHeader.appendChild(etapaRightContainer);

        const etapaCards = document.createElement('div');
        etapaCards.className = 'etapa-cards';
        etapaCards.dataset.etapaId = etapa.id;

        etapaCards.addEventListener('dragover', (e) => {
            e.preventDefault();
            e.dataTransfer.dropEffect = 'move';
            etapaCards.classList.add('drag-over');
        });

        etapaCards.addEventListener('dragleave', () => {
            etapaCards.classList.remove('drag-over');
        });

        etapaCards.addEventListener('drop', (e) => {
            e.preventDefault();
            e.stopPropagation(); // Prevenir propagação para outros elementos
            etapaCards.classList.remove('drag-over');
            const cardId = e.dataTransfer.getData('text/plain');
            const sourceEtapaId = e.dataTransfer.getData('etapaId');
            
            if (!cardId || !sourceEtapaId) {
                console.log('Drop ignorado - dados inválidos');
                return;
            }
            
            // Calcular a ordem baseada na posição onde o card foi solto
            const cardElements = Array.from(etapaCards.querySelectorAll('.card-item:not(.dragging)'));
            const dropY = e.clientY;
            let novaOrdem = etapa.cards ? etapa.cards.length + 1 : 1;
            
            // Encontrar a posição correta baseada na posição Y do drop
            for (let i = 0; i < cardElements.length; i++) {
                const cardRect = cardElements[i].getBoundingClientRect();
                const cardCenterY = cardRect.top + cardRect.height / 2;
                
                if (dropY < cardCenterY) {
                    novaOrdem = i + 1;
                    break;
                }
            }
            
            // Se nao encontrou posição, coloca no final
            if (novaOrdem > (etapa.cards ? etapa.cards.length : 0)) {
                novaOrdem = (etapa.cards ? etapa.cards.length : 0) + 1;
            }
            
            console.log('Drop event capturado:', {
                cardId,
                sourceEtapaId,
                etapaDestinoId: etapa.id,
                novaOrdem,
                saoDiferentes: String(sourceEtapaId) !== String(etapa.id)
            });
            
            moverCard(cardId, sourceEtapaId, etapa.id, novaOrdem);
        });

        const cards_list = (etapa.cards && Array.isArray(etapa.cards)) ? etapa.cards : [];
        if (cards_list.length > 0) {
            cards_list.forEach(card => {
                const cardElement = criarCardElement(card, etapa.id);
                etapaCards.appendChild(cardElement);
            });
        } else {
            // Empty state - "Nenhum card nesta etapa"
            const emptyDiv = document.createElement('div');
            emptyDiv.className = 'etapa-empty-state';
            emptyDiv.innerHTML = `
                <i class="fa-solid fa-box-open"></i>
                <span>Nenhum card nesta etapa</span>
            `;
            etapaCards.appendChild(emptyDiv);
        }

        const btnAdicionarCard = document.createElement('button');
        btnAdicionarCard.className = 'btn-adicionar-card';
        btnAdicionarCard.innerHTML = `<i class="fa-solid fa-plus" style="font-size:11px"></i> Adicionar Card`;
        // Garantir que o ID da etapa seja passado corretamente
        const etapaIdParaModal = etapa.id;
        btnAdicionarCard.onclick = (e) => {
            e.stopPropagation();
            console.log('🔘 Botao Adicionar Card clicado para etapa:', etapaIdParaModal, 'Nome:', etapa.nome);
            abrirModalCriarCard(etapaIdParaModal);
        };

        etapaColumn.appendChild(etapaHeader);
        etapaColumn.appendChild(etapaCards);
        etapaColumn.appendChild(btnAdicionarCard);

        kanbanBoard.appendChild(etapaColumn);
    });

    atualizarPipelineValorTopo();
    atualizarBtnDefinirEtapasTipos();
}

function atualizarBtnDefinirEtapasTipos() {
    const btn = document.getElementById('btnDefinirEtapasTipos');
    if (btn) btn.disabled = etapas.length === 0;
}

function popularSelectsDefinirEtapasTipos() {
    const ids = ['selectEtapaVenda', 'selectEtapaPerda', 'selectEtapaAgendamento'];
    const tipos = ['venda', 'perda', 'agendamento'];
    ids.forEach((selId, idx) => {
        const sel = document.getElementById(selId);
        if (!sel) return;
        const tipo = tipos[idx];
        const etapaAtual = etapas.find(e => e.tipoEtapa === tipo);
        sel.innerHTML = '<option value="">Nenhuma</option>';
        etapas.forEach(e => {
            const opt = document.createElement('option');
            opt.value = e.id;
            opt.textContent = e.nome || ('Etapa ' + e.id);
            sel.appendChild(opt);
        });
        sel.value = etapaAtual ? String(etapaAtual.id) : '';
    });
}

function abrirModalDefinirEtapasTipos() {
    if (etapas.length === 0) {
        showToast('Crie pelo menos uma etapa antes de definir os tipos.', 'error');
        return;
    }
    popularSelectsDefinirEtapasTipos();
    document.getElementById('modalDefinirEtapasTipos')?.classList.add('show');
}

function fecharModalDefinirEtapasTipos() {
    document.getElementById('modalDefinirEtapasTipos')?.classList.remove('show');
}

function validarSelecoesEtapasTipos(vendaId, perdaId, agendId) {
    const ids = [vendaId, perdaId, agendId].filter(Boolean);
    const set = new Set(ids.map(String));
    if (set.size !== ids.length) {
        showToast('A mesma etapa não pode ser venda, perda e agendamento ao mesmo tempo.', 'error');
        return false;
    }
    return true;
}

async function salvarDefinirEtapasTipos() {
    const vendaId = document.getElementById('selectEtapaVenda')?.value || '';
    const perdaId = document.getElementById('selectEtapaPerda')?.value || '';
    const agendId = document.getElementById('selectEtapaAgendamento')?.value || '';
    if (!validarSelecoesEtapasTipos(vendaId, perdaId, agendId)) return;

    const btnSalvar = document.getElementById('btnSalvarEtapasTipos');
    if (btnSalvar) btnSalvar.disabled = true;

    const snapshot = etapas.map(e => ({ id: e.id, tipoEtapa: e.tipoEtapa || null }));

    etapas.forEach(e => {
        let t = null;
        if (vendaId && String(e.id) === String(vendaId)) t = 'venda';
        else if (perdaId && String(e.id) === String(perdaId)) t = 'perda';
        else if (agendId && String(e.id) === String(agendId)) t = 'agendamento';
        e.tipoEtapa = t;
    });
    renderizarEtapas();
    fecharModalDefinirEtapasTipos();

    let contaId;
    try {
        contaId = await obterUserIdComStatus();
    } catch (error) {
        if (error.message === 'STATUS_BLOQUEADO') return;
        throw error;
    }
    if (!contaId) {
        if (btnSalvar) btnSalvar.disabled = false;
        return;
    }

    try {
        if (!window.supabase) throw new Error('Supabase nao disponível');
        const updates = [];
        for (const e of etapas) {
            const prev = snapshot.find(s => String(s.id) === String(e.id));
            const novo = e.tipoEtapa || null;
            const antigo = prev ? prev.tipoEtapa : null;
            if (novo !== antigo) {
                updates.push(
                    window.supabase.from('SAAS_Etapas_Quadros')
                        .update({ tipoEtapa: novo })
                        .eq('id', e.id)
                );
            }
        }
        const results = await Promise.all(updates);
        const err = results.find(r => r.error);
        if (err) throw new Error(err.error.message || 'Erro ao salvar');
        showToast('Etapas do quadro atualizadas.', 'success');
    } catch (error) {
        console.error('Erro ao salvar tipos das etapas:', error);
        snapshot.forEach(s => {
            const e = etapas.find(x => String(x.id) === String(s.id));
            if (e) e.tipoEtapa = s.tipoEtapa;
        });
        renderizarEtapas();
        const msg = (error.message || '').includes('unique') || (error.message || '').includes('uq_etapas')
            ? 'Conflito: já existe outra etapa com esse tipo neste quadro.'
            : 'Erro ao salvar. Tente novamente.';
        showToast(msg, 'error');
    } finally {
        if (btnSalvar) btnSalvar.disabled = false;
    }
}

function atualizarPipelineValorTopo() {
    const etapaVenda = etapas.find(e => e.tipoEtapa === 'venda');
    let totalVendas = 0;
    if (etapaVenda) {
        const cards = (etapaVenda.cards && Array.isArray(etapaVenda.cards)) ? etapaVenda.cards : [];
        cards.forEach(card => {
            const v = card.valor || 0;
            totalVendas += (typeof v === 'number' ? v : parseFloat(v) || 0);
        });
    }
    const pipelineEl = document.getElementById('pipelineValorTopo');
    const labelEl = document.getElementById('pipelineValorLabel');
    if (labelEl) labelEl.textContent = etapaVenda ? 'Valor em vendas' : 'Valor em vendas';
    if (pipelineEl) {
        pipelineEl.textContent = etapaVenda && totalVendas > 0
            ? formatarValor(String(Math.round(totalVendas * 100)))
            : 'R$ 0,00';
    }
}

// Criar elemento de card
function criarCardElement(card, etapaId) {
    const cardElement = document.createElement('div');
    cardElement.className = 'card-item';
    cardElement.draggable = true;
    cardElement.dataset.cardId = card.id;
    cardElement.dataset.etapaId = etapaId;

    cardElement.addEventListener('dragstart', (e) => {
        e.stopPropagation(); // Prevenir propagação
        e.dataTransfer.effectAllowed = 'move';
        e.dataTransfer.setData('text/plain', String(card.id));
        e.dataTransfer.setData('etapaId', String(etapaId));
        cardElement.classList.add('dragging');
        
        console.log('Dragstart - Card sendo arrastado:', {
            cardId: card.id,
            etapaId: etapaId,
            cardObservacoes: card.observacoes
        });
    });

    cardElement.addEventListener('dragend', () => {
        cardElement.classList.remove('dragging');
    });

    cardElement.addEventListener('click', () => {
        abrirModalDetalhesCard(card);
    });

    // Processar dados do card
    // Título: nome do contato ou telefone
    const contatoNome = card.nomeContato || card.nome || '';
    const telefone = card.telefone || card.contato || '';
    const telefoneFormatado = telefone ? formatarTelefone(telefone.replace(/\D/g, '')) : '';
    const tituloCard = (typeof nomeExibicaoCardSeguro === 'function' ? nomeExibicaoCardSeguro(card) : '') || contatoNome || telefoneFormatado || 'Card #' + card.id;
    
    // Formatar valor com R$ e vírgula
    const valor = card.valor ? `R$ ${parseFloat(card.valor).toFixed(2).replace('.', ',')}` : '';
    const observacoes = card.observacoes || card.observacao || '';
    const tarefas = Array.isArray(card.tarefas) ? card.tarefas : [];
    const tarefasPendentes = tarefas.filter(t => !t.concluida).length;

    // Preparar telefone para WhatsApp (apenas numeros)
    let telefoneWhatsApp = telefone ? telefone.replace(/\D/g, '') : '';
    // Se o telefone ja começa com 55 (DDI), usar direto, senao adicionar 55
    if (telefoneWhatsApp && !telefoneWhatsApp.startsWith('55')) {
        telefoneWhatsApp = '55' + telefoneWhatsApp;
    }

    // Gerar iniciais do avatar
    const iniciais = tituloCard.split(' ').map(w => w[0]).join('').toUpperCase().substring(0, 2);

    // Data formatada
    const dataCard = card.created_at ? (() => {
        const d = new Date(card.created_at);
        const agora = new Date();
        const diffMs = agora - d;
        const diffH = Math.floor(diffMs / 3600000);
        const diffD = Math.floor(diffMs / 86400000);
        if (diffH < 1) return 'Agora';
        if (diffH < 24) return 'Há ' + diffH + (diffH === 1 ? ' hora' : ' horas');
        if (diffD === 1) return 'Ontem';
        if (diffD < 7) return 'Há ' + diffD + ' dias';
        return d.toLocaleDateString('pt-BR');
    })() : 'Hoje';

    let html = '';
    
    // Ícones hover (hidden by default)
    html += `
        <div class="card-delete-icon" onclick="event.stopPropagation(); excluirCard(${card.id}, ${etapaId});" title="Excluir card">
            <i class="fa-regular fa-trash-can" style="font-size:12px"></i>
        </div>
    `;
    
    const temVinculoContato = card.contatoId != null && card.contatoId !== '' && !Number.isNaN(Number(card.contatoId));
    if (telefoneWhatsApp || temVinculoContato) {
        const waTitle = temVinculoContato ? 'Conversar' : 'Abrir WhatsApp Web';
        html += `
            <div class="card-whatsapp-icon" onclick="event.stopPropagation(); void abrirChatOuWhatsappDesdeCrmCard(${card.id});" title="${waTitle}">
                <i class="fa-brands fa-whatsapp" style="font-size:14px"></i>
            </div>
        `;
    }

    // Avatar + Nome
    html += `<div class="card-contato">
        <div style="width:32px;height:32px;border-radius:999px;background:#f1f5f9;display:flex;align-items:center;justify-content:center;font-size:0.65rem;font-weight:700;color:#64748b;flex-shrink:0;border:1px solid #e2e8f0">${iniciais}</div>
        ${tituloCard}
    </div>`;
    
    if (valor) {
        html += `<div class="card-valor">${valor}</div>`;
    }
    if (observacoes) {
        html += `<div class="card-observacoes">${observacoes}</div>`;
    }

    // Footer: tarefas + data
    html += `<div class="card-tarefas">`;
    if (tarefasPendentes > 0) {
        html += `<div class="card-tarefas-badge">
            <i class="fa-regular fa-calendar-check" style="font-size:10px"></i>
            ${tarefasPendentes} tarefa${tarefasPendentes > 1 ? 's' : ''}
        </div>`;
    } else {
        html += `<span></span>`;
    }
    html += `<span class="card-data">${dataCard}</span>`;
    html += `</div>`;

    cardElement.innerHTML = html;
    return cardElement;
}

// Excluir card
async function excluirCard(cardId, etapaId) {
    let contaId;
    try {
        contaId = await obterUserIdComStatus();
    } catch (error) {
        if (error.message === 'STATUS_BLOQUEADO') {
            return;
        }
        throw error;
    }
    if (!contaId || !quadroId) {
        showToast('Erro ao excluir card. Tente novamente.', 'error');
        return;
    }

    // Confirmar exclusão
    if (!await showConfirmDialog('Tem certeza que deseja excluir este card?')) {
        return;
    }

    try {
        if (!window.supabase) throw new Error('Supabase nao disponível');
        const { error } = await window.supabase
            .from('SAAS_Cards_Quadros')
            .delete()
            .eq('id', cardId);

        if (error) throw new Error(error.message || 'Erro ao excluir card');

        // Remover card localmente sem recarregar
        const etapa = etapas.find(e => String(e.id) === String(etapaId));
        if (etapa && etapa.cards) {
            const cardIndex = etapa.cards.findIndex(c => String(c.id) === String(cardId));
            if (cardIndex !== -1) {
                etapa.cards.splice(cardIndex, 1);
                renderizarEtapas();
            }
        }

        showToast('Card excluído com sucesso!', 'success');
    } catch (error) {
        console.error('Erro ao excluir card:', error);
        showToast('Erro ao excluir card. Tente novamente.', 'error');
    }
}

// Mover etapa
async function moverEtapa(etapaId, novaOrdem) {
    let contaId;
    try {
        contaId = await obterUserIdComStatus();
    } catch (error) {
        if (error.message === 'STATUS_BLOQUEADO') {
            return;
        }
        throw error;
    }
    if (!contaId) return;

    const etapa = etapas.find(e => e.id == etapaId);
    if (!etapa) return;

    const etapaIndex = etapas.findIndex(e => e.id == etapaId);
    etapas.splice(etapaIndex, 1);

    const novaPosicao = Math.min(Math.max(1, novaOrdem), etapas.length + 1);
    etapas.splice(novaPosicao - 1, 0, etapa);

    etapas.forEach((e, index) => {
        e.ordem = index + 1;
    });

    renderizarEtapas();

    try {
        if (!window.supabase) throw new Error('Supabase nao disponível');
        const { error } = await window.supabase
            .from('SAAS_Etapas_Quadros')
            .update({ ordem: novaPosicao })
            .eq('id', etapaId);
        if (error) throw new Error(error.message);
        console.log('Ordem da etapa atualizada');
    } catch (error) {
        console.error('Erro ao atualizar ordem da etapa:', error);
        showToast('Erro ao atualizar ordem da etapa', 'error');
    }
}

// Mover card
async function moverCard(cardId, etapaOrigemId, etapaDestinoId, ordem) {
    // Converter para string para comparação consistente
    const cardIdStr = String(cardId);
    const etapaOrigemIdStr = String(etapaOrigemId);
    const etapaDestinoIdStr = String(etapaDestinoId);
    const ordemNum = parseInt(ordem) || 1;

    let contaId;
    try {
        contaId = await obterUserIdComStatus();
    } catch (error) {
        if (error.message === 'STATUS_BLOQUEADO') {
            return;
        }
        throw error;
    }
    if (!contaId) return;

    const etapaOrigem = etapas.find(e => String(e.id) === etapaOrigemIdStr);
    const etapaDestino = etapas.find(e => String(e.id) === etapaDestinoIdStr);

    if (!etapaOrigem || !etapaDestino) {
        console.error('Etapa origem ou destino nao encontrada', { etapaOrigem, etapaDestino, etapas });
        return;
    }

    // Encontrar o índice do card específico pelo ID
    const cardIndex = etapaOrigem.cards.findIndex(c => String(c.id) === cardIdStr);
    if (cardIndex === -1) {
        console.error('Card nao encontrado na etapa origem', { 
            cardId: cardIdStr, 
            etapaOrigemId: etapaOrigemIdStr,
            cardsNaEtapa: etapaOrigem.cards.map(c => ({ id: c.id, idStr: String(c.id) }))
        });
        return;
    }

    // Pegar o card específico pelo índice (garantir que é o card correto)
    const card = etapaOrigem.cards[cardIndex];
    
    const mesmaEtapa = etapaOrigemIdStr === etapaDestinoIdStr;
    
    console.log('Movendo card:', {
        cardId: cardIdStr,
        cardIndex: cardIndex,
        card: { id: card.id, observacoes: card.observacoes },
        etapaOrigem: etapaOrigemIdStr,
        etapaDestino: etapaDestinoIdStr,
        ordem: ordemNum,
        mesmaEtapa: mesmaEtapa,
        cardsAntesOrigem: etapaOrigem.cards.length,
        cardsAntesDestino: etapaDestino.cards ? etapaDestino.cards.length : 0
    });

    // Remover apenas o card específico da etapa origem usando splice
    etapaOrigem.cards.splice(cardIndex, 1);
    
    // Adicionar o card na etapa destino na posição correta
    if (!etapaDestino.cards) {
        etapaDestino.cards = [];
    }
    
    // Se for a mesma etapa, ajustar a ordem considerando que o card foi removido
    let posicaoInsercao = ordemNum - 1;
    if (mesmaEtapa && cardIndex < posicaoInsercao) {
        posicaoInsercao = posicaoInsercao - 1; // Ajustar porque o card foi removido antes
    }
    
    // Garantir que a posição seja válida
    posicaoInsercao = Math.max(0, Math.min(posicaoInsercao, etapaDestino.cards.length));
    
    etapaDestino.cards.splice(posicaoInsercao, 0, card);

    console.log('Card movido com sucesso:', {
        cardsDepoisOrigem: etapaOrigem.cards.length,
        cardsDepoisDestino: etapaDestino.cards.length,
        posicaoInsercao: posicaoInsercao
    });

    renderizarEtapas();

    try {
        if (!window.supabase) throw new Error('Supabase nao disponível');
        const { error } = await window.supabase
            .from('SAAS_Cards_Quadros')
            .update({ etapaQuadroId: etapaDestinoId, ordem: ordemNum })
            .eq('id', cardIdStr);
        if (error) throw new Error(error.message);
        console.log('Card movido com sucesso via Supabase');
    } catch (error) {
        console.error('Erro ao mover card:', error);
        showToast('Erro ao mover card', 'error');
    }
}

// Criar nova etapa
function criarNovaEtapa() {
    const etapaColumn = document.createElement('div');
    etapaColumn.className = 'etapa-column';
    etapaColumn.style.border = '2px dashed #__HUB_COR__';
    etapaColumn.dataset.tempId = 'temp-' + Date.now();

    const etapaHeader = document.createElement('div');
    etapaHeader.className = 'etapa-header';

    const etapaNome = document.createElement('input');
    etapaNome.className = 'etapa-nome editing';
    etapaNome.placeholder = 'Digite o nome da etapa';
    etapaNome.autofocus = true;

    etapaNome.addEventListener('blur', () => {
        if (etapaNome.value.trim() && !etapaColumn.classList.contains('creating')) {
            salvarNovaEtapa(etapaNome.value.trim(), etapaColumn);
        } else if (!etapaColumn.classList.contains('creating')) {
            etapaColumn.remove();
        }
    });

    etapaNome.addEventListener('keypress', (e) => {
        if (e.key === 'Enter' && !etapaColumn.classList.contains('creating')) {
            etapaNome.blur();
        }
    });

    etapaHeader.appendChild(etapaNome);

    const etapaCards = document.createElement('div');
    etapaCards.className = 'etapa-cards';

    etapaColumn.appendChild(etapaHeader);
    etapaColumn.appendChild(etapaCards);

    const kanbanBoard = document.getElementById('kanbanBoard');
    kanbanBoard.style.display = 'flex';
    kanbanBoard.appendChild(etapaColumn);
    etapaNome.focus();
}

// Salvar nova etapa
async function salvarNovaEtapa(nome, etapaColumnElement) {
    let contaId;
    try {
        contaId = await obterUserIdComStatus();
    } catch (error) {
        if (error.message === 'STATUS_BLOQUEADO') {
            return;
        }
        throw error;
    }
    if (!contaId) return;

    // Adicionar estado de loading
    etapaColumnElement.classList.add('creating');
    const etapaHeader = etapaColumnElement.querySelector('.etapa-header');
    
    // Criar elemento de loading
    const loadingDiv = document.createElement('div');
    loadingDiv.className = 'etapa-loading';
    loadingDiv.innerHTML = `
        <div class="etapa-loading-spinner"></div>
        <span>Criando etapa...</span>
    `;
    etapaHeader.innerHTML = '';
    etapaHeader.appendChild(loadingDiv);

    // Calcular ordem para ficar em último
    const maxOrdem = etapas.length > 0 ? Math.max(...etapas.map(e => e.ordem || 0)) : 0;
    const novaOrdem = maxOrdem + 1;

    try {
        if (!window.supabase) throw new Error('Supabase nao disponível');
        const { data: inserted, error } = await window.supabase
            .from('SAAS_Etapas_Quadros')
            .insert({ quadroId: Number(quadroId), nome, ordem: novaOrdem, contaId: contaId })
            .select('id, nome, ordem')
            .single();

        if (error) throw new Error(error.message || 'Erro ao criar etapa');

        const novaEtapa = {
            id: inserted.id,
            nome: inserted.nome || nome,
            ordem: inserted.ordem ?? novaOrdem,
            tipoEtapa: null,
            cards: []
        };

        etapas.push(novaEtapa);
        
        // Ordenar etapas por ordem
        etapas.sort((a, b) => (a.ordem || 0) - (b.ordem || 0));

        // Renderizar novamente sem recarregar dados
        renderizarEtapas();

        showToast('Etapa criada com sucesso!', 'success');
    } catch (error) {
        console.error('Erro ao criar etapa:', error);
        showToast('Erro ao criar etapa. Tente novamente.', 'error');
        
        // Remover a etapa temporária em caso de erro
        etapaColumnElement.remove();
    }
}

// Abrir modal criar card
async function abrirModalCriarCard(etapaId) {
    // Garantir que etapaId seja convertido para string para comparação consistente
    etapaAtualCriarCard = String(etapaId);
    console.log('📝 Modal criar card aberto para etapa:', etapaAtualCriarCard);
    criarContatoModoTrocar = false;
    const hidId = document.getElementById('criarContatoId');
    const hidTel = document.getElementById('criarContatoTelefone');
    const buscaC = document.getElementById('criarContatosBusca');
    if (hidId) hidId.value = '';
    if (hidTel) hidTel.value = '';
    if (buscaC) buscaC.value = '';
    document.getElementById('cardValorInput').value = '';
    document.getElementById('cardObservacoesInput').value = '';
    document.getElementById('tarefasContainer').innerHTML = '';
    
    // Popular select de etapas
    const selectEtapa = document.getElementById('cardEtapaSelect');
    if (selectEtapa) {
        selectEtapa.innerHTML = '';
        etapas.forEach(et => {
            const opt = document.createElement('option');
            opt.value = et.id;
            opt.textContent = et.nome || 'Sem nome';
            if (String(et.id) === etapaAtualCriarCard) opt.selected = true;
            selectEtapa.appendChild(opt);
        });
        selectEtapa.onchange = function() {
            etapaAtualCriarCard = this.value;
        };
    }
    
    document.getElementById('modalCriarCard').classList.add('show');

    const listaEl = document.getElementById('criarContatosLista');
    if (listaEl) listaEl.innerHTML = '<div class="contatos-lista-loading">Carregando contatos…</div>';
    sincronizarPainelResumoContatoCriar();
    aplicarVisibilidadePickerContatoCriar();

    try {
        await carregarContatosParaModalCrm();
    } catch (e) {
        if (e.message === 'STATUS_BLOQUEADO') {
            fecharModalCriarCard();
            return;
        }
        console.warn('Nao foi possível carregar contatos para criar card:', e);
    }
    renderCriarListaContatos();
    if (buscaC) {
        buscaC.oninput = function() { agendarBuscaContatosModalCrm(renderCriarListaContatosAsync, 'criarContatosLista'); };
    }
}

// Fechar modal criar card
function fecharModalCriarCard() {
    document.getElementById('modalCriarCard').classList.remove('show');
    etapaAtualCriarCard = null;
    criarContatoModoTrocar = false;
}

// Formatação automatica de telefone removida - permitir digitação livre

// Formatar valor automaticamente
document.getElementById('cardValorInput').addEventListener('input', (e) => {
    const valorFormatado = formatarValor(e.target.value);
    e.target.value = valorFormatado;
});

// Formatar telefone para exibição: 55 (DD) NNNNN-NNNN ou (DD) NNNNN-NNNN
function formatarTelefone(value) {
    const digits = String(value || '').replace(/\D/g, '');
    if (!digits) return '';

    let prefix = '';
    let local = digits;

    // DDI 55 separado do DDD — celular (13) ou fixo (12) com código do país
    if (local.startsWith('55') && local.length >= 12) {
        prefix = '55 ';
        local = local.slice(2);
    }

    if (local.length === 11) {
        return prefix + `(${local.slice(0, 2)}) ${local.slice(2, 7)}-${local.slice(7)}`;
    }
    if (local.length === 10) {
        return prefix + `(${local.slice(0, 2)}) ${local.slice(2, 6)}-${local.slice(6)}`;
    }

    // Número incompleto ou formato atípico
    if (local.length <= 2) {
        return prefix + (local ? `(${local}` : prefix.trim());
    }
    if (local.length <= 6) {
        return prefix + `(${local.slice(0, 2)}) ${local.slice(2)}`;
    }
    if (local.length <= 10) {
        return prefix + `(${local.slice(0, 2)}) ${local.slice(2, 6)}-${local.slice(6)}`;
    }
    return prefix + `(${local.slice(0, 2)}) ${local.slice(2, 7)}-${local.slice(7, 11)}`;
}

// Formatar valor em R$ com vírgulas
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

// Adicionar tarefa
function adicionarTarefa() {
    const container = document.getElementById('tarefasContainer');
    const tarefaDiv = document.createElement('div');
    tarefaDiv.className = 'tarefa-item';
    tarefaDiv.innerHTML = `
        <input type="text" placeholder="Descricao" class="tarefa-descricao">
        <input type="date" class="tarefa-data">
        <button type="button" class="btn-remove-tarefa" onclick="this.parentElement.remove()">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <line x1="18" y1="6" x2="6" y2="18"></line>
                <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
        </button>
    `;
    container.appendChild(tarefaDiv);
}

// Salvar card
async function salvarCard() {
    let contaId;
    try {
        contaId = await obterUserIdComStatus();
    } catch (error) {
        if (error.message === 'STATUS_BLOQUEADO') {
            return;
        }
        throw error;
    }
    
    // Validar etapaId
    if (!etapaAtualCriarCard) {
        showToast('Etapa nao selecionada. Por favor, selecione uma etapa.', 'error');
        console.error('❌ etapaAtualCriarCard está vazio ou null');
        return;
    }

    console.log('💾 Salvando card para etapa:', etapaAtualCriarCard);
    console.log('📋 Etapas disponíveis:', etapas.map(e => ({ id: e.id, nome: e.nome })));

    const idRawCriar = (document.getElementById('criarContatoId') || {}).value || '';
    const telHiddenCriar = document.getElementById('criarContatoTelefone');
    const telefoneDigitsCriar = ((telHiddenCriar && telHiddenCriar.value) ? telHiddenCriar.value : '').replace(/\D/g, '');
    const contatoIdParsedCriar = idRawCriar ? parseInt(idRawCriar, 10) : NaN;
    const contatoIdCriar = Number.isFinite(contatoIdParsedCriar) ? contatoIdParsedCriar : null;

    if (!telefoneDigitsCriar || !contatoIdCriar) {
        showToast('Selecione um contato da lista antes de salvar.', 'error');
        return;
    }

    await garantirContatoNoCachePorId(contatoIdCriar);
    const nomeParaDbCriar = resolverNomeCardParaSalvarDetalhes(idRawCriar, telefoneDigitsCriar);
    const nomeContatoCadastroCriar = resolverNomeContatoCadastroDetalhes(idRawCriar);
    const valorFormatado = document.getElementById('cardValorInput').value;
    const observacoes = document.getElementById('cardObservacoesInput').value.trim();
    
    // Converter valor formatado para numero
    const valor = valorParaNumero(valorFormatado);

    const tarefas = [];
    document.querySelectorAll('#tarefasContainer .tarefa-item').forEach(item => {
        const descricao = item.querySelector('.tarefa-descricao').value.trim();
        const data = item.querySelector('.tarefa-data').value;
        if (descricao) {
            tarefas.push({ descricao, data, concluida: false });
        }
    });

    // Encontrar a etapa atual - garantir comparação de strings
    const etapaAtual = etapas.find(e => String(e.id) === String(etapaAtualCriarCard));
    if (!etapaAtual) {
        console.error('❌ Etapa nao encontrada. etapaAtualCriarCard:', etapaAtualCriarCard);
        console.error('❌ Etapas disponíveis:', etapas.map(e => String(e.id)));
        showToast('Etapa nao encontrada', 'error');
        return;
    }

    console.log('✅ Etapa encontrada:', { id: etapaAtual.id, nome: etapaAtual.nome });

    // Calcular ordem para ficar em último na etapa
    const cardsNaEtapa = etapaAtual.cards || [];
    const maxOrdemCard = cardsNaEtapa.length > 0 
        ? Math.max(...cardsNaEtapa.map(c => (c.ordemCard !== null && c.ordemCard !== undefined ? c.ordemCard : (c.ordem !== null && c.ordem !== undefined ? c.ordem : 0))))
        : 0;
    const novaOrdemCard = maxOrdemCard + 1;

    // Fechar modal imediatamente
    fecharModalCriarCard();

    // Criar card localmente enquanto a requisição é feita
    const cardTemporarioId = 'temp-' + Date.now();
    const novoCardTemporario = {
        id: cardTemporarioId,
        nome: nomeParaDbCriar || telefoneDigitsCriar || 'Novo Card',
        nomeContato: nomeContatoCadastroCriar,
        telefone: telefoneDigitsCriar,
        contato: telefoneDigitsCriar,
        contatoId: contatoIdCriar,
        valor: valor,
        observacoes: observacoes,
        tarefas: tarefas,
        ordemCard: novaOrdemCard,
        ordem: novaOrdemCard,
        etapaQuadroId: etapaAtual.id, // Vincular à etapa correta
        created_at: new Date().toISOString(),
        isTemporary: true
    };
    
    console.log('✅ Card temporário criado para etapa:', etapaAtual.id, 'Nome:', etapaAtual.nome);

    // Adicionar o card temporário na etapa
    if (!etapaAtual.cards) {
        etapaAtual.cards = [];
    }
    etapaAtual.cards.push(novoCardTemporario);

    // Ordenar cards por ordem
    etapaAtual.cards.sort((a, b) => {
        const ordemA = a.ordemCard !== null && a.ordemCard !== undefined ? a.ordemCard : (a.ordem !== null && a.ordem !== undefined ? a.ordem : 9999);
        const ordemB = b.ordemCard !== null && b.ordemCard !== undefined ? b.ordemCard : (b.ordem !== null && b.ordem !== undefined ? b.ordem : 9999);
        return ordemA - ordemB;
    });

    // Renderizar imediatamente
    renderizarEtapas();

    // Usar o ID da etapa encontrada (nao o etapaAtualCriarCard que pode ser string)
    const etapaIdParaEnvio = etapaAtual.id;
    console.log('📤 Enviando card com etapaId:', etapaIdParaEnvio, '(tipo:', typeof etapaIdParaEnvio, ')');

    try {
        if (!window.supabase) throw new Error('Supabase nao disponível');
        const { data: inserted, error } = await window.supabase
            .from('SAAS_Cards_Quadros')
            .insert({
                quadroId: Number(quadroId),
                etapaQuadroId: Number(etapaIdParaEnvio),
                nome: nomeParaDbCriar || null,
                contato: telefoneDigitsCriar,
                contatoId: contatoIdCriar,
                valor: valor,
                observacoes: observacoes || null,
                tarefas: tarefas && tarefas.length ? tarefas : [],
                ordem: novaOrdemCard
            })
            .select('id, nome, contato, valor, observacoes, tarefas, ordem, created_at, contatoId')
            .single();

        if (error) {
            throw new Error(error.message || 'Erro ao criar card');
        }

        // Remover card temporário
        const cardTempIndex = etapaAtual.cards.findIndex(c => c.id === cardTemporarioId);
        if (cardTempIndex !== -1) {
            etapaAtual.cards.splice(cardTempIndex, 1);
        }

        const insContatoId = inserted.contatoId != null ? inserted.contatoId : contatoIdCriar;
        const novoCard = {
            id: inserted.id,
            nome: inserted.nome || nomeParaDbCriar || telefoneDigitsCriar || 'Card',
            nomeContato: nomeContatoCadastroCriar,
            telefone: inserted.contato || telefoneDigitsCriar,
            contato: inserted.contato || telefoneDigitsCriar,
            contatoId: insContatoId,
            valor: inserted.valor != null ? inserted.valor : valor,
            observacoes: inserted.observacoes != null ? inserted.observacoes : observacoes,
            tarefas: inserted.tarefas || tarefas,
            ordemCard: inserted.ordem ?? novaOrdemCard,
            ordem: inserted.ordem ?? novaOrdemCard,
            etapaQuadroId: etapaAtual.id,
            created_at: inserted.created_at || new Date().toISOString()
        };
        
        console.log('✅ Card criado e adicionado à etapa:', etapaAtual.id, 'Nome:', etapaAtual.nome);

        etapaAtual.cards.push(novoCard);

        // Ordenar cards por ordem
        etapaAtual.cards.sort((a, b) => {
            const ordemA = a.ordemCard !== null && a.ordemCard !== undefined ? a.ordemCard : (a.ordem !== null && a.ordem !== undefined ? a.ordem : 9999);
            const ordemB = b.ordemCard !== null && b.ordemCard !== undefined ? b.ordemCard : (b.ordem !== null && b.ordem !== undefined ? b.ordem : 9999);
            return ordemA - ordemB;
        });

        // Renderizar novamente sem recarregar dados
        renderizarEtapas();

        showToast('Card criado com sucesso!', 'success');
    } catch (error) {
        console.error('Erro ao criar card:', error);
        
        // Remover card temporário em caso de erro
        const cardTempIndex = etapaAtual.cards.findIndex(c => c.id === cardTemporarioId);
        if (cardTempIndex !== -1) {
            etapaAtual.cards.splice(cardTempIndex, 1);
            renderizarEtapas();
        }
        
        showToast('Erro ao criar card. Tente novamente.', 'error');
    }
}

function escapeHtmlAttrDetalhes(s) {
    return String(s ?? '')
        .replace(/&/g, '&amp;')
        .replace(/"/g, '&quot;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;');
}

function escapeHtmlTextareaDetalhes(s) {
    return String(s ?? '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;');
}

function escapeHtmlDetalhesDisplay(s) {
    return String(s ?? '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;');
}

function highlightTextoBuscaContato(texto, termo) {
    const t = String(texto ?? '');
    const q = String(termo ?? '').trim();
    if (!q) return escapeHtmlDetalhesDisplay(t);

    const qLower = q.toLowerCase();
    const tLower = t.toLowerCase();
    if (!tLower.includes(qLower)) return escapeHtmlDetalhesDisplay(t);

    let result = '';
    let i = 0;
    while (i < t.length) {
        const idx = tLower.indexOf(qLower, i);
        if (idx === -1) {
            result += escapeHtmlDetalhesDisplay(t.slice(i));
            break;
        }
        result += escapeHtmlDetalhesDisplay(t.slice(i, idx));
        result += '<span class="contato-search-highlight">' +
            escapeHtmlDetalhesDisplay(t.slice(idx, idx + q.length)) +
            '</span>';
        i = idx + q.length;
    }
    return result;
}

function highlightTelefoneBuscaContato(displayTel, termo) {
    const t = String(displayTel ?? '');
    const q = String(termo ?? '').trim();
    if (!q) return escapeHtmlDetalhesDisplay(t);

    const textHighlighted = highlightTextoBuscaContato(t, q);
    if (textHighlighted.includes('contato-search-highlight')) return textHighlighted;

    const qDig = q.replace(/\D/g, '');
    if (!qDig) return escapeHtmlDetalhesDisplay(t);

    const tDig = t.replace(/\D/g, '');
    const matchStart = tDig.indexOf(qDig);
    if (matchStart === -1) return escapeHtmlDetalhesDisplay(t);

    const matchEnd = matchStart + qDig.length;
    let digCount = 0;
    let result = '';
    let inMatch = false;

    for (let i = 0; i < t.length; i++) {
        const ch = t[i];
        if (/\d/.test(ch)) {
            const isMatch = digCount >= matchStart && digCount < matchEnd;
            if (isMatch && !inMatch) {
                result += '<span class="contato-search-highlight">';
                inMatch = true;
            } else if (!isMatch && inMatch) {
                result += '</span>';
                inMatch = false;
            }
            result += escapeHtmlDetalhesDisplay(ch);
            digCount++;
        } else {
            result += escapeHtmlDetalhesDisplay(ch);
        }
    }
    if (inMatch) result += '</span>';
    return result;
}

async function obterContaIdModalCrm() {
    if (!window.supabase) return null;
    try {
        return await obterUserIdComStatus();
    } catch (e) {
        if (e.message === 'STATUS_BLOQUEADO') throw e;
        return null;
    }
}

async function carregarContatosParaModalCrm() {
    if (!window.supabase) return;
    const contaId = await obterContaIdModalCrm();
    if (!contaId) return;
    const { data, error } = await window.supabase
        .from('SAAS_Contatos')
        .select('id, nome, telefone, email')
        .eq('contaId', contaId)
        .or('tipo.eq.contato,tipo.is.null')
        .order('nome', { ascending: true })
        .limit(4000);
    if (!error && Array.isArray(data)) {
        contatosDisponiveis = data;
    }
}

/** Garante que o contato do card exista em contatosDisponiveis (lista limitada a 4000). */
async function garantirContatoNoCachePorId(contatoId) {
    const idStr = normalizarIdContatoDetalhes(contatoId);
    if (!idStr || !window.supabase) return null;
    const existente = (contatosDisponiveis || []).find(x => normalizarIdContatoDetalhes(x.id) === idStr);
    if (existente) return existente;
    const idNum = parseInt(idStr, 10);
    if (!Number.isFinite(idNum)) return null;
    const { data, error } = await window.supabase
        .from('SAAS_Contatos')
        .select('id, nome, telefone, email')
        .eq('id', idNum)
        .maybeSingle();
    if (error || !data) return null;
    contatosDisponiveis = Array.isArray(contatosDisponiveis) ? contatosDisponiveis.slice() : [];
    contatosDisponiveis.push(data);
    return data;
}

function nomePareceTelefoneCard(nome) {
    const s = String(nome || '').trim();
    if (!s) return true;
    const dig = s.replace(/\D/g, '');
    if (dig.length < 10 || dig.length > 15) return false;
    const compact = s.replace(/[\s().\-+/]/g, '');
    return compact.length > 0 && (dig.length / compact.length) >= 0.7;
}

function nomeExibicaoCardSeguro(card) {
    if (!card) return '';
    const nc = card.nomeContato != null ? String(card.nomeContato).trim() : '';
    if (nc && !nomePareceTelefoneCard(nc)) return nc;
    const n = card.nome != null ? String(card.nome).trim() : '';
    if (n && !nomePareceTelefoneCard(n)) return n;
    return nc || n || '';
}

async function enriquecerEtapasComNomeContato() {
    if (!window.supabase || !Array.isArray(etapas) || !etapas.length) return;
    const ids = [...new Set(
        etapas.flatMap(e => (e.cards || [])
            .map(c => (c && c.contatoId != null && c.contatoId !== '' ? Number(c.contatoId) : NaN))
            .filter(n => Number.isFinite(n) && n > 0)
        )
    )];
    if (!ids.length) return;
    const map = new Map();
    const chunkSize = 200;
    for (let i = 0; i < ids.length; i += chunkSize) {
        const chunk = ids.slice(i, i + chunkSize);
        const { data, error } = await window.supabase
            .from('SAAS_Contatos')
            .select('id, nome')
            .in('id', chunk);
        if (error) {
            console.warn('enriquecerEtapasComNomeContato:', error);
            continue;
        }
        (data || []).forEach(c => {
            const nome = c && c.nome != null ? String(c.nome).trim() : '';
            if (nome) map.set(String(c.id), nome);
        });
    }
    if (!map.size) return;
    etapas.forEach(e => {
        (e.cards || []).forEach(card => {
            if (!card || card.contatoId == null) return;
            const nomeCadastro = map.get(String(card.contatoId));
            if (!nomeCadastro) return;
            card.nomeContato = nomeCadastro;
            if (nomePareceTelefoneCard(card.nome)) {
                card.nome = nomeCadastro;
            }
        });
    });
}

async function persistirTarefasEHistoricoCard(card, eventoHistorico) {
    if (!card || card.id == null || !window.supabase) return false;
    const tarefas = Array.isArray(card.tarefas) ? card.tarefas : [];
    let historico = parseHistoricoCRM(card);
    if (eventoHistorico) {
        historico = historico.concat([eventoHistorico]);
        card.historicoCRM = historico;
    }
    const payload = { tarefas: tarefas };
    if (eventoHistorico) payload.historicoCRM = historico;
    const { error } = await window.supabase
        .from('SAAS_Cards_Quadros')
        .update(payload)
        .eq('id', card.id);
    if (error) {
        console.error('persistirTarefasEHistoricoCard:', error);
        return false;
    }
    return true;
}

function criarEventoHistoricoTarefa(titulo, motivo) {
    return {
        tipo: 'tarefa',
        titulo: titulo || 'Tarefa',
        motivo: motivo || null,
        data: new Date().toISOString(),
        origem: 'usuario'
    };
}

async function buscarContatosServidorModalCrm(termo) {
    const s = String(termo || '').replace(/[%]/g, '').trim();
    if (!s || !window.supabase) return [];
    const contaId = await obterContaIdModalCrm();
    if (!contaId) return [];
    const sDig = s.replace(/\D/g, '');
    let orFilter = 'nome.ilike.%' + s + '%,email.ilike.%' + s + '%,telefone.ilike.%' + s + '%';
    if (sDig && sDig !== s) {
        orFilter += ',telefone.ilike.%' + sDig + '%';
    }
    const { data, error } = await window.supabase
        .from('SAAS_Contatos')
        .select('id, nome, telefone, email')
        .eq('contaId', contaId)
        .or('tipo.eq.contato,tipo.is.null')
        .or(orFilter)
        .order('nome', { ascending: true })
        .limit(100);
    if (error || !Array.isArray(data)) return [];
    return data;
}

async function obterFonteContatosParaPicker(filtro) {
    const termo = (filtro || '').trim();
    if (!termo) {
        return { contatos: contatosDisponiveis || [], filtroJaAplicado: false };
    }
    const servidor = await buscarContatosServidorModalCrm(termo);
    return { contatos: servidor, filtroJaAplicado: true };
}

function normalizarIdContatoDetalhes(v) {
    return String(v == null ? '' : v).trim();
}

function normalizarDigitosDetalhes(v) {
    return String(v == null ? '' : v).replace(/@s\.whatsapp\.net$/i, '').replace(/\D/g, '');
}

function isBrTelefoneFixoDigitsDetalhes(digits) {
    const d = String(digits || '').replace(/\D/g, '');
    if (!d) return false;
    if (d.startsWith('55') && d.length === 12) {
        const localFirst = d.charAt(4);
        return localFirst >= '2' && localFirst <= '5';
    }
    if (d.length === 10) {
        const localFirst = d.charAt(2);
        return localFirst >= '2' && localFirst <= '5';
    }
    return false;
}

function buildTelefoneVariantesDetalhes(telefone) {
    const base = normalizarDigitosDetalhes(telefone);
    if (!base) return [];
    const variantes = new Set([base]);
    if (base.startsWith('55')) {
        if (base.length === 12 && !isBrTelefoneFixoDigitsDetalhes(base)) {
            variantes.add(base.slice(0, 4) + '9' + base.slice(4));
        } else if (base.length === 13 && base[4] === '9') {
            const semNove = base.slice(0, 4) + base.slice(5);
            if (!isBrTelefoneFixoDigitsDetalhes(semNove)) variantes.add(semNove);
        }
    }
    return Array.from(variantes);
}

function contatoCombinaFiltroDetalhes(r, termo, termoDig) {
    if ((r.nome || '').toLowerCase().includes(termo)) return true;
    if (termoDig) {
        const searchVars = buildTelefoneVariantesDetalhes(termoDig);
        const contactVars = buildTelefoneVariantesDetalhes(r.digits);
        return searchVars.some(sv => contactVars.some(cv => cv.includes(sv) || sv.includes(cv)));
    }
    return (r.telefone || '').toLowerCase().includes(termo);
}

function normalizeBuscaTextoContatoDetalhes(s) {
    return String(s ?? '').toLowerCase().normalize('NFD').replace(/\p{M}/gu, '');
}

function contatoIniciaComBuscaDetalhes(r, termo, termoDig) {
    const q = normalizeBuscaTextoContatoDetalhes(termo);
    if (q) {
        const nomeNorm = normalizeBuscaTextoContatoDetalhes(r.nome);
        if (nomeNorm.startsWith(q)) return true;
        const emailNorm = normalizeBuscaTextoContatoDetalhes(r.email);
        if (emailNorm.startsWith(q)) return true;
    }
    if (termoDig && r.digits) {
        const digitos = String(r.digits);
        if (digitos.startsWith(termoDig)) return true;
    }
    return false;
}

function ordenarContatosBuscaDetalhes(rows, filtro) {
    const termo = (filtro || '').trim();
    const termoLower = termo.toLowerCase();
    const termoDig = termo.replace(/\D/g, '');
    if (!termo && !termoDig) {
        return rows.slice().sort((a, b) =>
            (a.nome || '').localeCompare(b.nome || '', 'pt-BR', { sensitivity: 'base' })
        );
    }
    return rows.slice().sort((a, b) => {
        const aStarts = contatoIniciaComBuscaDetalhes(a, termoLower, termoDig) ? 0 : 1;
        const bStarts = contatoIniciaComBuscaDetalhes(b, termoLower, termoDig) ? 0 : 1;
        if (aStarts !== bStarts) return aStarts - bStarts;
        return (a.nome || '').localeCompare(b.nome || '', 'pt-BR', { sensitivity: 'base' });
    });
}

function buildRowsContatosDetalhesModal(card, filtro, fonteContatos, filtroJaAplicado) {
    const termo = (filtro || '').trim().toLowerCase();
    const termoDig = (filtro || '').replace(/\D/g, '');
    const cardDigits = normalizarDigitosDetalhes(card.telefone || card.contato || '');
    const cid = card.contatoId != null && card.contatoId !== '' ? normalizarIdContatoDetalhes(card.contatoId) : '';
    const baseContatos = Array.isArray(fonteContatos) ? fonteContatos : (contatosDisponiveis || []);

    const norm = baseContatos.map(c => ({
        id: normalizarIdContatoDetalhes(c.id),
        nome: c.nome || 'Sem nome',
        telefone: c.telefone || '',
        email: (c.email != null && String(c.email).trim()) ? String(c.email).trim() : '',
        digits: normalizarDigitosDetalhes(c.telefone),
        isSynth: false
    }));

    const rowByCid = cid ? norm.find(r => r.id === cid) : null;
    const rowByPhone = !rowByCid && cardDigits ? norm.find(r => r.digits === cardDigits) : null;
    let synth = null;
    if (!rowByCid && !rowByPhone && cardDigits) {
        synth = {
            id: '',
            nome: 'Numero do card (sem cadastro na base)',
            telefone: card.telefone || card.contato || '',
            email: '',
            digits: cardDigits,
            isSynth: true
        };
    }

    let filtered = norm;
    if (!filtroJaAplicado && (termo || termoDig)) {
        filtered = norm.filter(r => contatoCombinaFiltroDetalhes(r, termo, termoDig));
    }
    if (termo || termoDig) {
        filtered = ordenarContatosBuscaDetalhes(filtered, filtro);
    }

    const display = [];
    if (synth) {
        if (!termo && !termoDig) {
            display.push(synth);
        } else if (contatoCombinaFiltroDetalhes(synth, termo, termoDig)) {
            display.push(synth);
        }
    }
    display.push(...filtered);
    return display;
}

function htmlContatoRowDetalhes(r, hidId, hidTel, filtro) {
    const hidIdN = normalizarIdContatoDetalhes(hidId);
    const hidTelN = normalizarDigitosDetalhes(hidTel);
    const rid = normalizarIdContatoDetalhes(r.id);
    const rdig = normalizarDigitosDetalhes(r.digits);
    const selected = r.isSynth
        ? (!hidIdN && hidTelN === rdig && rdig !== '')
        : (hidIdN !== '' && hidIdN === rid);
    const selClass = selected ? ' selected' : '';
    const legClass = r.isSynth ? ' contato-item--legacy' : '';
    const termo = (filtro || '').trim();
    const nomeHtml = termo ? highlightTextoBuscaContato(r.nome, termo) : escapeHtmlDetalhesDisplay(r.nome);
    const telLabel = r.digits ? formatarTelefone(r.digits) : '—';
    const telHtml = termo ? highlightTelefoneBuscaContato(telLabel, termo) : escapeHtmlDetalhesDisplay(telLabel);
    const ariSel = selected ? 'true' : 'false';
    return `<button type="button" class="contato-item-row${selClass}${legClass}" role="option" aria-selected="${ariSel}" data-contato-id="${escapeHtmlAttrDetalhes(r.id)}" data-telefone-digits="${escapeHtmlAttrDetalhes(r.digits)}" data-nome="${escapeHtmlAttrDetalhes(r.nome)}" data-email="${escapeHtmlAttrDetalhes(r.email || '')}" data-synth="${r.isSynth ? '1' : ''}"><span class="contato-item-row-text"><span class="contato-item-nome">${nomeHtml}</span><span class="contato-item-tel">${telHtml}</span></span><span class="contato-item-check" aria-hidden="true"><i class="fa-solid fa-check"></i></span></button>`;
}

function buildDetalhesContatoResumoHtml(nome, telefoneExibicao, emailExibicao) {
    return (
        '<dl class="detalhes-contato-resumo-dl">' +
        '<div><dt>Nome</dt><dd>' + escapeHtmlDetalhesDisplay(nome || '—') + '</dd></div>' +
        '<div><dt>Telefone</dt><dd>' + escapeHtmlDetalhesDisplay(telefoneExibicao || '—') + '</dd></div>' +
        '<div><dt>E-mail</dt><dd>' + escapeHtmlDetalhesDisplay(emailExibicao || '—') + '</dd></div>' +
        '</dl>'
    );
}

/** Busca/lista só aparece após clicar no lápis (evita flash ~1s ate carregar contatos). */
function detalhesDeveMostrarListaContatos() {
    return detalhesContatoModoTrocar === true;
}

function aplicarVisibilidadePickerContatoDetalhes() {
    const wrap = document.getElementById('detalhesContatosPickerBlock');
    const btn = document.getElementById('detalhesContatoTrocarBtn');
    const verBtn = document.getElementById('detalhesContatoVerDetalheBtn');
    if (!wrap) return;
    const show = detalhesDeveMostrarListaContatos();
    wrap.style.display = show ? '' : 'none';
    if (btn) btn.style.display = show ? 'none' : '';
    if (verBtn) {
        const idRaw = (document.getElementById('detalhesContatoId') || {}).value || '';
        const hasCadastroId = normalizarIdContatoDetalhes(idRaw) !== '';
        verBtn.style.display = show || !hasCadastroId ? 'none' : '';
    }
}

function detalhesContatoAbrirTrocar() {
    detalhesContatoModoTrocar = true;
    aplicarVisibilidadePickerContatoDetalhes();
    renderDetalhesListaContatos();
    const busca = document.getElementById('detalhesContatosBusca');
    if (busca) {
        busca.focus();
        try { busca.select(); } catch (err) { /* ignore */ }
    }
}

function criarDeveMostrarListaContatos() {
    if (criarContatoModoTrocar) return true;
    const idRaw = (document.getElementById('criarContatoId') || {}).value || '';
    const tel = normalizarDigitosDetalhes((document.getElementById('criarContatoTelefone') || {}).value || '');
    return !(normalizarIdContatoDetalhes(idRaw) || tel);
}

function aplicarVisibilidadePickerContatoCriar() {
    const wrap = document.getElementById('criarContatosPickerBlock');
    const btn = document.getElementById('criarContatoTrocarBtn');
    if (!wrap) return;
    const show = criarDeveMostrarListaContatos();
    wrap.style.display = show ? '' : 'none';
    if (btn) btn.style.display = show ? 'none' : '';
}

function criarContatoAbrirTrocar() {
    criarContatoModoTrocar = true;
    aplicarVisibilidadePickerContatoCriar();
    renderCriarListaContatos();
    const busca = document.getElementById('criarContatosBusca');
    if (busca) {
        busca.focus();
        try { busca.select(); } catch (err) { /* ignore */ }
    }
}

function sincronizarPainelResumoContatoCriar() {
    const inner = document.getElementById('criarContatoResumoInner');
    const wrap = document.getElementById('criarContatoResumo');
    if (!inner || !wrap) return;

    const idRaw = (document.getElementById('criarContatoId') || {}).value || '';
    const telDigits = normalizarDigitosDetalhes((document.getElementById('criarContatoTelefone') || {}).value || '');

    wrap.classList.remove('detalhes-contato-resumo--legacy');

    const idN = normalizarIdContatoDetalhes(idRaw);
    if (idN) {
        const c = (contatosDisponiveis || []).find(x => normalizarIdContatoDetalhes(x.id) === idN);
        const nome = (c && c.nome != null && String(c.nome).trim()) ? String(c.nome).trim() : '—';
        const rawTel = (c && c.telefone != null) ? String(c.telefone) : '';
        const digits = rawTel ? normalizarDigitosDetalhes(rawTel) : telDigits;
        const telFmt = digits ? formatarTelefone(digits) : (rawTel ? rawTel : '—');
        const em = (c && c.email != null && String(c.email).trim()) ? String(c.email).trim() : '—';
        inner.innerHTML = buildDetalhesContatoResumoHtml(nome, telFmt, em);
        wrap.classList.remove('detalhes-contato-resumo--empty');
        return;
    }

    if (telDigits) {
        inner.innerHTML = buildDetalhesContatoResumoHtml(
            'Numero sem cadastro na base',
            formatarTelefone(telDigits),
            '—'
        );
        wrap.classList.add('detalhes-contato-resumo--legacy');
        wrap.classList.remove('detalhes-contato-resumo--empty');
        return;
    }

    inner.innerHTML = '<p class="detalhes-contato-resumo-placeholder">Selecione um contato na lista para ver nome, telefone e e-mail.</p>';
    wrap.classList.add('detalhes-contato-resumo--empty');
}

function agendarBuscaContatosModalCrm(renderFn, listaId) {
    if (searchTimeout) clearTimeout(searchTimeout);
    searchTimeout = setTimeout(async () => {
        try {
            await renderFn();
        } catch (e) {
            if (e.message === 'STATUS_BLOQUEADO') return;
            console.warn('Erro ao buscar contatos no modal CRM:', e);
        }
    }, 300);
    const listaEl = listaId ? document.getElementById(listaId) : null;
    const buscaEl = listaId === 'detalhesContatosLista'
        ? document.getElementById('detalhesContatosBusca')
        : listaId === 'criarContatosLista'
            ? document.getElementById('criarContatosBusca')
            : listaId === 'editarContatosLista'
                ? document.getElementById('editarContatosBusca')
                : null;
    if (listaEl && buscaEl && buscaEl.value.trim()) {
        listaEl.innerHTML = '<div class="contatos-lista-loading">Buscando contatos…</div>';
    }
}

function renderCriarListaContatos() {
    return renderCriarListaContatosAsync();
}

async function renderCriarListaContatosAsync() {
    const listaEl = document.getElementById('criarContatosLista');
    if (!listaEl) return;
    const cardVazio = { telefone: '', contato: '', contatoId: null };
    const filtro = (document.getElementById('criarContatosBusca') || {}).value || '';
    const idVal = (document.getElementById('criarContatoId') || {}).value || '';
    const telVal = (document.getElementById('criarContatoTelefone') || {}).value || '';
    const { contatos, filtroJaAplicado } = await obterFonteContatosParaPicker(filtro);
    const display = buildRowsContatosDetalhesModal(cardVazio, filtro, contatos, filtroJaAplicado);
    if (display.length === 0) {
        listaEl.innerHTML = '<div class="contatos-lista-empty">Nenhum contato encontrado. Tente outro termo ou cadastre contatos na área Contatos.</div>';
        sincronizarPainelResumoContatoCriar();
        aplicarVisibilidadePickerContatoCriar();
        return;
    }
    listaEl.innerHTML = display.map(r => htmlContatoRowDetalhes(r, idVal, telVal, filtro)).join('');
    sincronizarPainelResumoContatoCriar();
    aplicarVisibilidadePickerContatoCriar();
}

function selecionarContatoCriarRow(el) {
    if (!el || !el.classList || !el.classList.contains('contato-item-row')) return;
    const lista = document.getElementById('criarContatosLista');
    if (!lista || !lista.contains(el)) return;

    document.querySelectorAll('#criarContatosLista .contato-item-row').forEach(x => {
        x.classList.remove('selected');
        x.setAttribute('aria-selected', 'false');
    });
    el.classList.add('selected');
    el.setAttribute('aria-selected', 'true');

    const idRaw = el.getAttribute('data-contato-id');
    const telRaw = el.getAttribute('data-telefone-digits');
    const idInp = document.getElementById('criarContatoId');
    const telInp = document.getElementById('criarContatoTelefone');
    if (idInp) idInp.value = idRaw != null ? idRaw : '';
    if (telInp) telInp.value = telRaw != null ? normalizarDigitosDetalhes(telRaw) : '';

    criarContatoModoTrocar = false;
    sincronizarPainelResumoContatoCriar();
    aplicarVisibilidadePickerContatoCriar();
}

function editarDeveMostrarListaContatos() {
    if (editarContatoModoTrocar) return true;
    const idRaw = (document.getElementById('editarContatoId') || {}).value || '';
    const tel = normalizarDigitosDetalhes((document.getElementById('editarContatoTelefone') || {}).value || '');
    return !(normalizarIdContatoDetalhes(idRaw) || tel);
}

function aplicarVisibilidadePickerContatoEditar() {
    const wrap = document.getElementById('editarContatosPickerBlock');
    const btn = document.getElementById('editarContatoTrocarBtn');
    if (!wrap) return;
    const show = editarDeveMostrarListaContatos();
    wrap.style.display = show ? '' : 'none';
    if (btn) btn.style.display = show ? 'none' : '';
}

function editarContatoAbrirTrocar() {
    editarContatoModoTrocar = true;
    aplicarVisibilidadePickerContatoEditar();
    renderEditarListaContatos();
    const busca = document.getElementById('editarContatosBusca');
    if (busca) {
        busca.focus();
        try { busca.select(); } catch (err) { /* ignore */ }
    }
}

function sincronizarPainelResumoContatoEditar() {
    const inner = document.getElementById('editarContatoResumoInner');
    const wrap = document.getElementById('editarContatoResumo');
    if (!inner || !wrap) return;

    const idRaw = (document.getElementById('editarContatoId') || {}).value || '';
    const telDigits = normalizarDigitosDetalhes((document.getElementById('editarContatoTelefone') || {}).value || '');

    wrap.classList.remove('detalhes-contato-resumo--legacy');

    const idN = normalizarIdContatoDetalhes(idRaw);
    if (idN) {
        const c = (contatosDisponiveis || []).find(x => normalizarIdContatoDetalhes(x.id) === idN);
        const nome = (c && c.nome != null && String(c.nome).trim()) ? String(c.nome).trim() : '—';
        const rawTel = (c && c.telefone != null) ? String(c.telefone) : '';
        const digits = rawTel ? normalizarDigitosDetalhes(rawTel) : telDigits;
        const telFmt = digits ? formatarTelefone(digits) : (rawTel ? rawTel : '—');
        const em = (c && c.email != null && String(c.email).trim()) ? String(c.email).trim() : '—';
        inner.innerHTML = buildDetalhesContatoResumoHtml(nome, telFmt, em);
        wrap.classList.remove('detalhes-contato-resumo--empty');
        return;
    }

    if (telDigits) {
        inner.innerHTML = buildDetalhesContatoResumoHtml(
            'Numero do card (sem cadastro na base)',
            formatarTelefone(telDigits),
            '—'
        );
        wrap.classList.add('detalhes-contato-resumo--legacy');
        wrap.classList.remove('detalhes-contato-resumo--empty');
        return;
    }

    inner.innerHTML = '<p class="detalhes-contato-resumo-placeholder">Selecione um contato na lista para ver nome, telefone e e-mail.</p>';
    wrap.classList.add('detalhes-contato-resumo--empty');
}

function aplicarSelecaoInicialContatosEditar(card) {
    const cid = card.contatoId != null && card.contatoId !== '' ? normalizarIdContatoDetalhes(card.contatoId) : '';
    const cardDigits = normalizarDigitosDetalhes(card.telefone || card.contato || '');
    const norm = (contatosDisponiveis || []).map(c => ({
        id: normalizarIdContatoDetalhes(c.id),
        digits: normalizarDigitosDetalhes(c.telefone)
    }));
    const hidId = document.getElementById('editarContatoId');
    const hidTel = document.getElementById('editarContatoTelefone');
    if (!hidId || !hidTel) return;

    if (cid) {
        const row = norm.find(r => r.id === cid);
        if (row) {
            hidId.value = cid;
            hidTel.value = row.digits;
            return;
        }
        hidId.value = cid;
        hidTel.value = cardDigits;
        return;
    }
    if (cardDigits) {
        const row = norm.find(r => r.digits === cardDigits);
        if (row) {
            hidId.value = row.id;
            hidTel.value = row.digits;
            return;
        }
        hidId.value = '';
        hidTel.value = cardDigits;
        return;
    }
    hidId.value = '';
    hidTel.value = '';
}

function renderEditarListaContatos() {
    return renderEditarListaContatosAsync();
}

async function renderEditarListaContatosAsync() {
    const card = etapas.flatMap(e => e.cards || []).find(c => String(c.id) === String(cardEditandoId));
    const listaEl = document.getElementById('editarContatosLista');
    if (!card || !listaEl) return;

    const filtro = (document.getElementById('editarContatosBusca') || {}).value || '';
    const idVal = (document.getElementById('editarContatoId') || {}).value || '';
    const telVal = (document.getElementById('editarContatoTelefone') || {}).value || '';

    const { contatos, filtroJaAplicado } = await obterFonteContatosParaPicker(filtro);
    const display = buildRowsContatosDetalhesModal(card, filtro, contatos, filtroJaAplicado);
    if (display.length === 0) {
        listaEl.innerHTML = '<div class="contatos-lista-empty">Nenhum contato encontrado. Tente outro termo ou cadastre contatos na área Contatos.</div>';
        sincronizarPainelResumoContatoEditar();
        aplicarVisibilidadePickerContatoEditar();
        return;
    }
    listaEl.innerHTML = display.map(r => htmlContatoRowDetalhes(r, idVal, telVal, filtro)).join('');
    sincronizarPainelResumoContatoEditar();
    aplicarVisibilidadePickerContatoEditar();
}

function selecionarContatoEditarRow(el) {
    if (!el || !el.classList || !el.classList.contains('contato-item-row')) return;
    const lista = document.getElementById('editarContatosLista');
    if (!lista || !lista.contains(el)) return;

    document.querySelectorAll('#editarContatosLista .contato-item-row').forEach(x => {
        x.classList.remove('selected');
        x.setAttribute('aria-selected', 'false');
    });
    el.classList.add('selected');
    el.setAttribute('aria-selected', 'true');

    const idRaw = el.getAttribute('data-contato-id');
    const telRaw = el.getAttribute('data-telefone-digits');
    const idInp = document.getElementById('editarContatoId');
    const telInp = document.getElementById('editarContatoTelefone');
    if (idInp) idInp.value = idRaw != null ? idRaw : '';
    if (telInp) telInp.value = telRaw != null ? normalizarDigitosDetalhes(telRaw) : '';

    editarContatoModoTrocar = false;
    sincronizarPainelResumoContatoEditar();
    aplicarVisibilidadePickerContatoEditar();
}

function sincronizarPainelResumoContatoDetalhes() {
    const inner = document.getElementById('detalhesContatoResumoInner');
    const wrap = document.getElementById('detalhesContatoResumo');
    if (!inner || !wrap) return;

    const idRaw = (document.getElementById('detalhesContatoId') || {}).value || '';
    const telDigits = normalizarDigitosDetalhes((document.getElementById('detalhesContatoTelefone') || {}).value || '');
    const cardAtual = etapas.flatMap(e => e.cards || []).find(c => String(c.id) === String(cardEditandoId));

    wrap.classList.remove('detalhes-contato-resumo--legacy');

    const idN = normalizarIdContatoDetalhes(idRaw);
    if (idN) {
        const c = (contatosDisponiveis || []).find(x => normalizarIdContatoDetalhes(x.id) === idN);
        let nome = (c && c.nome != null && String(c.nome).trim()) ? String(c.nome).trim() : '';
        if (!nome && cardAtual) {
            nome = nomeExibicaoCardSeguro(cardAtual);
        }
        if (!nome) nome = '—';
        const rawTel = (c && c.telefone != null) ? String(c.telefone) : '';
        const digits = rawTel ? normalizarDigitosDetalhes(rawTel) : telDigits;
        const telFmt = digits ? formatarTelefone(digits) : (rawTel ? rawTel : '—');
        const em = (c && c.email != null && String(c.email).trim()) ? String(c.email).trim() : '—';
        inner.innerHTML = buildDetalhesContatoResumoHtml(nome, telFmt, em);
        wrap.classList.remove('detalhes-contato-resumo--empty');
        return;
    }

    if (telDigits) {
        const nomeFallback = cardAtual ? nomeExibicaoCardSeguro(cardAtual) : '';
        inner.innerHTML = buildDetalhesContatoResumoHtml(
            nomeFallback || 'Numero do card (sem cadastro na base)',
            formatarTelefone(telDigits),
            '—'
        );
        wrap.classList.add('detalhes-contato-resumo--legacy');
        wrap.classList.remove('detalhes-contato-resumo--empty');
        return;
    }

    inner.innerHTML = '<p class="detalhes-contato-resumo-placeholder">Toque no lápis para buscar ou trocar o contato. Os dados aparecem aqui após a selecao.</p>';
    wrap.classList.add('detalhes-contato-resumo--empty');
}

function renderDetalhesListaContatos() {
    return renderDetalhesListaContatosAsync();
}

async function renderDetalhesListaContatosAsync() {
    const card = etapas.flatMap(e => e.cards || []).find(c => String(c.id) === String(cardEditandoId));
    const listaEl = document.getElementById('detalhesContatosLista');
    if (!card || !listaEl) return;

    const filtro = (document.getElementById('detalhesContatosBusca') || {}).value || '';
    const idVal = (document.getElementById('detalhesContatoId') || {}).value || '';
    const telVal = (document.getElementById('detalhesContatoTelefone') || {}).value || '';

    const { contatos, filtroJaAplicado } = await obterFonteContatosParaPicker(filtro);
    const display = buildRowsContatosDetalhesModal(card, filtro, contatos, filtroJaAplicado);
    if (display.length === 0) {
        listaEl.innerHTML = '<div class="contatos-lista-empty">Nenhum contato encontrado. Tente outro termo ou cadastre contatos na área Contatos.</div>';
        sincronizarPainelResumoContatoDetalhes();
        aplicarVisibilidadePickerContatoDetalhes();
        return;
    }
    listaEl.innerHTML = display.map(r => htmlContatoRowDetalhes(r, idVal, telVal, filtro)).join('');
    sincronizarPainelResumoContatoDetalhes();
    aplicarVisibilidadePickerContatoDetalhes();
}

function selecionarContatoDetalhesRow(el) {
    if (!el || !el.classList || !el.classList.contains('contato-item-row')) return;
    const lista = document.getElementById('detalhesContatosLista');
    if (!lista || !lista.contains(el)) return;

    document.querySelectorAll('#detalhesContatosLista .contato-item-row').forEach(x => {
        x.classList.remove('selected');
        x.setAttribute('aria-selected', 'false');
    });
    el.classList.add('selected');
    el.setAttribute('aria-selected', 'true');

    const idRaw = el.getAttribute('data-contato-id');
    const telRaw = el.getAttribute('data-telefone-digits');
    const idInp = document.getElementById('detalhesContatoId');
    const telInp = document.getElementById('detalhesContatoTelefone');
    if (idInp) idInp.value = idRaw != null ? idRaw : '';
    if (telInp) telInp.value = telRaw != null ? normalizarDigitosDetalhes(telRaw) : '';

    const nome = (el.getAttribute('data-nome') || '').trim();
    const telDigits = normalizarDigitosDetalhes(telRaw);
    const titulo = document.getElementById('cardDetalhesTitulo');
    if (titulo) {
        if (nome) titulo.textContent = nome;
        else if (telDigits) titulo.textContent = formatarTelefone(telDigits);
    }

    detalhesContatoModoTrocar = false;
    sincronizarPainelResumoContatoDetalhes();
    aplicarVisibilidadePickerContatoDetalhes();
}

/** Nome gravado no card: prioriza cadastro; nunca troca nome real por telefone. */
function resolverNomeCardParaSalvarDetalhes(idRaw, telefoneDigits, cardFallback) {
    const idStr = (idRaw || '').trim();
    if (idStr) {
        const c = (contatosDisponiveis || []).find(x => String(x.id) === idStr);
        const n = c && c.nome != null ? String(c.nome).trim() : '';
        if (n) return n;
    }
    const prev = cardFallback ? nomeExibicaoCardSeguro(cardFallback) : '';
    if (prev && !nomePareceTelefoneCard(prev)) return prev;
    if (cardFallback && cardFallback.nome != null) {
        const nCard = String(cardFallback.nome).trim();
        if (nCard && !nomePareceTelefoneCard(nCard)) return nCard;
    }
    // Só usa telefone se realmente nao houver nome de contato/cadastro
    if (!idStr && telefoneDigits) return formatarTelefone(telefoneDigits);
    return prev || null;
}

/** Nome do contato (cadastro) só quando vinculado; usado em card.nomeContato local. */
function resolverNomeContatoCadastroDetalhes(idRaw, cardFallback) {
    const idStr = (idRaw || '').trim();
    if (idStr) {
        const c = (contatosDisponiveis || []).find(x => String(x.id) === idStr);
        const n = c && c.nome != null ? String(c.nome).trim() : '';
        if (n) return n;
    }
    if (cardFallback) {
        const prev = nomeExibicaoCardSeguro(cardFallback);
        if (prev && !nomePareceTelefoneCard(prev)) return prev;
    }
    return null;
}

function aplicarSelecaoInicialContatosDetalhes(card) {
    const cid = card.contatoId != null && card.contatoId !== '' ? normalizarIdContatoDetalhes(card.contatoId) : '';
    const cardDigits = normalizarDigitosDetalhes(card.telefone || card.contato || '');
    const norm = (contatosDisponiveis || []).map(c => ({
        id: normalizarIdContatoDetalhes(c.id),
        digits: normalizarDigitosDetalhes(c.telefone)
    }));
    const hidId = document.getElementById('detalhesContatoId');
    const hidTel = document.getElementById('detalhesContatoTelefone');
    if (!hidId || !hidTel) return;

    if (cid) {
        const row = norm.find(r => r.id === cid);
        if (row) {
            hidId.value = cid;
            hidTel.value = row.digits;
            return;
        }
        hidId.value = cid;
        hidTel.value = cardDigits;
        return;
    }
    if (cardDigits) {
        const row = norm.find(r => r.digits === cardDigits);
        if (row) {
            hidId.value = row.id;
            hidTel.value = row.digits;
            return;
        }
        hidId.value = '';
        hidTel.value = cardDigits;
        return;
    }
    hidId.value = '';
    hidTel.value = '';
}

function parseHistoricoCRM(card) {
    const raw = card && (card.historicoCRM || card.historico_crm);
    if (!raw) return [];
    if (Array.isArray(raw)) return raw;
    if (typeof raw === 'string') {
        try { return JSON.parse(raw); } catch (_) { return []; }
    }
    return [];
}

function formatarDataHistoricoCRM(iso) {
    if (!iso) return '';
    try {
        const d = new Date(iso);
        if (isNaN(d.getTime())) return String(iso);
        return d.toLocaleString('pt-BR', { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' });
    } catch (_) {
        return String(iso);
    }
}

function renderHistoricoCRMHtml(card) {
    const eventos = parseHistoricoCRM(card);
    if (!eventos.length) {
        return '<div class="crm-historico-section">' +
            '<div class="modal-section-title" style="color:#6366f1;"><i class="fa-solid fa-clock-rotate-left"></i> HISTÓRICO</div>' +
            '<p class="crm-historico-vazio">Nenhuma movimentação ou registro automático ainda.</p></div>';
    }
    const ordenados = eventos.slice().sort(function(a, b) {
        const da = new Date(a.data || 0).getTime();
        const db = new Date(b.data || 0).getTime();
        return db - da;
    });
    let html = '<div class="crm-historico-section">' +
        '<div class="modal-section-title" style="color:#6366f1;"><i class="fa-solid fa-clock-rotate-left"></i> HISTÓRICO</div>' +
        '<div class="crm-historico-timeline">';
    ordenados.forEach(function(ev) {
        const tipo = ev.tipo || 'informacoes';
        const classeTipo = tipo.indexOf('moviment') >= 0 ? 'tipo-movimentacao' : 'tipo-informacoes';
        let titulo = '';
        if (tipo === 'movimentacao' || tipo === 'movimentacao_com_informacao') {
            const orig = ev.etapaOrigemNome || ev.etapaOrigemId || '?';
            const dest = ev.etapaDestinoNome || ev.etapaNome || ev.etapaDestinoId || '?';
            titulo = 'Movimentação: ' + orig + ' → ' + dest;
        } else if (tipo === 'tarefa') {
            titulo = ev.titulo || 'Tarefa';
        } else if (tipo === 'informacoes') {
            titulo = 'Informações: ' + (ev.etapaNome || ev.etapaId || 'Etapa');
        } else {
            titulo = ev.titulo || tipo;
        }
        html += '<div class="crm-historico-item ' + classeTipo + '">';
        html += '<div class="crm-historico-meta">' + escapeHtmlDetalhesDisplay(formatarDataHistoricoCRM(ev.data)) +
            (ev.origem ? ' · ' + escapeHtmlDetalhesDisplay(ev.origem === 'ia' ? 'Agente IA' : ev.origem) : '') + '</div>';
        html += '<div class="crm-historico-titulo">' + escapeHtmlDetalhesDisplay(titulo) + '</div>';
        if (ev.motivo) {
            html += '<div class="crm-historico-detalhe">' + escapeHtmlDetalhesDisplay(ev.motivo) + '</div>';
        }
        if (ev.campos && ev.campos.length) {
            ev.campos.forEach(function(c) {
                html += '<div class="crm-historico-campo"><strong>' + escapeHtmlDetalhesDisplay(c.rotulo || c.nome || 'Campo') + ':</strong> ' +
                    escapeHtmlDetalhesDisplay(c.valor != null ? String(c.valor) : '-') + '</div>';
            });
        }
        if (ev.resumoConversa) {
            html += '<div class="crm-historico-detalhe" style="margin-top:6px;"><strong>Resumo:</strong> ' +
                escapeHtmlDetalhesDisplay(ev.resumoConversa) + '</div>';
        }
        html += '</div>';
    });
    html += '</div></div>';
    return html;
}

// Abrir modal detalhes card
async function abrirModalDetalhesCard(card) {
    cardEditandoId = card.id;
    const content = document.getElementById('cardDetalhesContent');
    const tituloEl = document.getElementById('cardDetalhesTitulo');

    const contatoNome = card.nomeContato || card.nome || '';
    const contatoTelRaw = card.telefone || card.contato || '';
    const tituloDisplay = nomeExibicaoCardSeguro(card) || contatoNome || (contatoTelRaw ? formatarTelefone(String(contatoTelRaw).replace(/\D/g, '')) : '') || ('Card #' + card.id);
    if (tituloEl) tituloEl.textContent = tituloDisplay;

    const observacoes = card.observacoes || card.observacao || 'Nenhuma observação';
    const tarefas = Array.isArray(card.tarefas) ? card.tarefas : [];
    const disparos = Array.isArray(card.disparos) ? card.disparos : [];
    const valorFormatado = card.valor ? formatarValor(String(Math.round(parseFloat(card.valor) * 100))) : '';

    detalhesContatoModoTrocar = false;

    let html = `
        <div class="modal-section-title green"><i class="fa-solid fa-user"></i> Contato</div>
        <div class="form-group-modal">
            <label>Contato</label>
            <p class="detalhes-contato-hint">O resumo do contato aparece abaixo. Use o lápis para abrir a busca e escolher ou trocar (lista com rolagem).</p>
            <div id="detalhesContatosPickerBlock" style="display: none;">
                <div class="input-wrapper">
                    <i class="fa-solid fa-magnifying-glass input-icon"></i>
                    <input type="text" id="detalhesContatosBusca" class="has-icon" placeholder="Buscar por nome ou telefone..." autocomplete="off" />
                </div>
                <input type="hidden" id="detalhesContatoId" value="" />
                <input type="hidden" id="detalhesContatoTelefone" value="" />
                <div id="detalhesContatosLista" class="contatos-lista-scroll" role="listbox" aria-label="Lista de contatos" tabindex="-1"></div>
            </div>
            <div id="detalhesContatoResumo" class="detalhes-contato-resumo detalhes-contato-resumo--empty">
                <div class="detalhes-contato-resumo-header">
                    <p class="detalhes-contato-resumo-titulo"><i class="fa-solid fa-id-card"></i> Dados do contato selecionado</p>
                    <div class="detalhes-contato-acoes-btns">
                        <button type="button" id="detalhesContatoVerDetalheBtn" class="detalhes-contato-edit-btn" title="Ver ficha completa do contato" aria-label="Ver detalhes do contato" style="display: none;">
                            <i class="fa-solid fa-eye"></i>
                        </button>
                        <button type="button" id="detalhesContatoTrocarBtn" class="detalhes-contato-edit-btn" title="Buscar ou trocar contato" aria-label="Buscar ou trocar contato">
                            <i class="fa-solid fa-pencil"></i>
                        </button>
                    </div>
                </div>
                <div id="detalhesContatoResumoInner" class="detalhes-contato-resumo-inner">
                    <p class="detalhes-contato-resumo-placeholder">Toque no lápis para buscar ou trocar o contato. Os dados aparecem aqui após a selecao.</p>
                </div>
            </div>
        </div>
        <hr class="modal-section-divider" />
        <div class="modal-section-title blue"><i class="fa-solid fa-briefcase"></i> Negócio</div>
        <div class="form-group-modal">
            <label>Valor</label>
            <input type="text" id="detalhesCardValorInput" value="${escapeHtmlAttrDetalhes(valorFormatado)}" placeholder="R$ 0,00" style="font-weight:600;color:#__HUB_COR__;" />
        </div>
        <div class="form-group-modal">
            <label>Observações</label>
            <textarea id="detalhesCardObservacoesInput" placeholder="Detalhes sobre este negócio...">${escapeHtmlTextareaDetalhes(observacoes !== 'Nenhuma observação' ? observacoes : '')}</textarea>
        </div>
    `;

    html += renderHistoricoCRMHtml(card);

    html += `<div class="form-group-modal"><label>Tarefas</label>`;

    if (tarefas.length > 0) {
        tarefas.forEach((tarefa, index) => {
            const tarefaId = tarefa.id || `tarefa-${index}`;
            const descSeg = escapeHtmlDetalhesDisplay(tarefa.descricao || '');
            html += `
                <div class="detalhes-tarefa-row">
                    <label style="position: relative; display: flex; align-items: center; cursor: pointer; flex: 1;">
                        <div style="position: relative; width: 22px; height: 22px; flex-shrink: 0;">
                            <input type="checkbox" ${tarefa.concluida ? 'checked' : ''}
                                   onchange="toggleTarefaConcluida('${cardEditandoId}', '${tarefaId}', this.checked)"
                                   style="appearance: none; width: 22px; height: 22px; border: 2px solid ${tarefa.concluida ? '#__HUB_COR__' : '#94a3b8'}; border-radius: 50%; background: ${tarefa.concluida ? '#__HUB_COR__' : 'transparent'}; cursor: pointer; position: absolute; top: 0; left: 0; transition: all 0.2s; z-index: 1;">
                            ${tarefa.concluida ? '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="3" style="position: absolute; top: 4px; left: 4px; pointer-events: none; z-index: 2;"><polyline points="20 6 9 17 4 12"></polyline></svg>' : ''}
                        </div>
                        <span class="tarefa-descricao-text" style="margin-left: 10px; text-decoration: ${tarefa.concluida ? 'line-through' : 'none'}; opacity: ${tarefa.concluida ? '0.65' : '1'}; flex: 1;">${descSeg}</span>
                    </label>
                    <div style="display: flex; align-items: center; gap: 8px; flex: 1;">
                        <input type="date" id="tarefa-date-${tarefaId}" value="${tarefa.data || ''}"
                               onchange="alterarDataTarefa('${cardEditandoId}', '${tarefaId}', this.value)"
                               style="flex: 1; font-size: 0.85rem; outline: none; cursor: pointer;">
                        <button type="button" onclick="removerTarefaDetalhes('${cardEditandoId}', '${tarefaId}')"
                                style="background: transparent; border: none; cursor: pointer; padding: 4px; display: flex; align-items: center; color: #ef4444; transition: color 0.2s; flex-shrink: 0;"
                                onmouseover="this.style.color='#f87171'"
                                onmouseout="this.style.color='#ef4444'"
                                title="Remover tarefa">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                <line x1="18" y1="6" x2="6" y2="18"></line>
                                <line x1="6" y1="6" x2="18" y2="18"></line>
                            </svg>
                        </button>
                    </div>
                </div>
            `;
        });
    }

    html += `
        <div style="margin-top: 10px;">
            <button type="button" onclick="toggleCamposNovaTarefa()"
                    id="btnToggleNovaTarefa"
                    style="width: 100%; background: rgba(__HUB_COR_RGB__, 0.08); border: 1px solid rgba(__HUB_COR_RGB__, 0.35); border-radius: 10px; padding: 10px; color: #__HUB_COR__; font-size: 0.9rem; font-weight: 600; cursor: pointer; transition: all 0.2s; display: flex; align-items: center; justify-content: center; gap: 8px;">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M12 5v14M5 12h14"></path>
                </svg>
                Adicionar tarefa
            </button>
            <div id="camposNovaTarefa" style="display: none; padding: 12px; background: #f1f5f9; border: 1px solid #e2e8f0; border-radius: 12px; margin-top: 10px;">
                <div style="display: flex; align-items: center; gap: 10px; margin-bottom: 10px;">
                    <input type="text" id="novaTarefaDescricao" placeholder="Descricao da tarefa"
                           style="flex: 1; font-size: 0.9rem; outline: none;">
                    <input type="date" id="novaTarefaData"
                           style="font-size: 0.9rem; outline: none; cursor: pointer;">
                </div>
                <div style="display: flex; gap: 10px;">
                    <button type="button" id="btnSalvarTarefa" onclick="adicionarTarefaDetalhes('${cardEditandoId}')"
                            style="flex: 1; background: rgba(__HUB_COR_RGB__, 0.15); border: 1px solid rgba(__HUB_COR_RGB__, 0.45); border-radius: 8px; padding: 8px; color: #__HUB_COR__; font-size: 0.9rem; font-weight: 600; cursor: pointer; transition: all 0.2s; display: flex; align-items: center; justify-content: center; gap: 6px;">
                        <span id="btnSalvarTarefaText">Salvar</span>
                        <div id="btnSalvarTarefaLoader" style="display: none; width: 14px; height: 14px; border: 2px solid rgba(__HUB_COR_RGB__, 0.3); border-top-color: #__HUB_COR__; border-radius: 50%; animation: spin 0.8s linear infinite;"></div>
                    </button>
                    <button type="button" onclick="cancelarNovaTarefa()"
                            style="flex: 1; background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 8px; color: #64748b; font-size: 0.9rem; cursor: pointer; transition: all 0.2s;">
                        Cancelar
                    </button>
                </div>
            </div>
        </div>
    `;

    html += `</div>`;

    if (card.created_at) {
        const data = new Date(card.created_at);
        const dia = String(data.getDate()).padStart(2, '0');
        const mes = String(data.getMonth() + 1).padStart(2, '0');
        const ano = data.getFullYear();
        html += `
            <div class="form-group-modal">
                <label>Data de criação</label>
                <div class="detalhes-info-box">${dia}/${mes}/${ano}</div>
            </div>
        `;
    }

    if (disparos.length > 0) {
        html += `<div class="form-group-modal"><label>Disparos realizados</label>`;
        disparos.forEach(disparo => {
            const dNome = escapeHtmlDetalhesDisplay(disparo.nome || 'Disparo');
            const dData = escapeHtmlDetalhesDisplay(disparo.data || '');
            html += `
                <div class="detalhes-disparo-card">
                    <div class="detalhes-disparo-titulo">${dNome}</div>
                    <div style="color: #64748b; font-size: 0.85rem; margin-top: 4px;">${dData}</div>
                </div>
            `;
        });
        html += `</div>`;
    }

    content.innerHTML = html;

    aplicarSelecaoInicialContatosDetalhes(card);
    sincronizarPainelResumoContatoDetalhes();
    aplicarVisibilidadePickerContatoDetalhes();

    const listaEl = document.getElementById('detalhesContatosLista');
    if (listaEl) listaEl.innerHTML = '<div class="contatos-lista-loading">Carregando contatos…</div>';

    document.getElementById('modalDetalhesCard').classList.add('show');

    try {
        await carregarContatosParaModalCrm();
        if (card.contatoId != null && card.contatoId !== '') {
            await garantirContatoNoCachePorId(card.contatoId);
        }
    } catch (e) {
        if (e.message === 'STATUS_BLOQUEADO') {
            fecharModalDetalhesCard();
            return;
        }
        console.warn('Nao foi possível carregar contatos para o modal:', e);
    }

    aplicarSelecaoInicialContatosDetalhes(card);
    const nomeSeguroPosLoad = nomeExibicaoCardSeguro(card);
    if (tituloEl && nomeSeguroPosLoad && !nomePareceTelefoneCard(nomeSeguroPosLoad)) {
        tituloEl.textContent = nomeSeguroPosLoad;
        if (!card.nomeContato) card.nomeContato = nomeSeguroPosLoad;
    }
    // Repara nome corrompido (telefone no lugar do nome) sem alterar contatoId
    if (
        window.supabase &&
        card.id != null &&
        nomeSeguroPosLoad &&
        !nomePareceTelefoneCard(nomeSeguroPosLoad) &&
        nomePareceTelefoneCard(card.nome)
    ) {
        card.nome = nomeSeguroPosLoad;
        void window.supabase
            .from('SAAS_Cards_Quadros')
            .update({ nome: nomeSeguroPosLoad })
            .eq('id', card.id)
            .then(({ error: healErr }) => {
                if (healErr) console.warn('Reparar nome do card:', healErr);
                else renderizarEtapas();
            });
    }
    renderDetalhesListaContatos();
    sincronizarPainelResumoContatoDetalhes();

    const busca = document.getElementById('detalhesContatosBusca');
    if (busca) {
        busca.oninput = function() { agendarBuscaContatosModalCrm(renderDetalhesListaContatosAsync, 'detalhesContatosLista'); };
    }

    aplicarVisibilidadePickerContatoDetalhes();

    const valorInput = document.getElementById('detalhesCardValorInput');
    if (valorInput) {
        valorInput.addEventListener('input', function(e) {
            e.target.value = formatarValor(e.target.value);
        });
    }
}

// Fechar modal detalhes card
function fecharModalDetalhesCard() {
    document.getElementById('modalDetalhesCard').classList.remove('show');
    detalhesContatoModoTrocar = false;
    fecharCrmEtapasContactDetailModal();
}

// Salvar alterações do card diretamente do modal de detalhes
async function salvarCardDetalhes() {
    let contaId;
    try {
        contaId = await obterUserIdComStatus();
    } catch (error) {
        if (error.message === 'STATUS_BLOQUEADO') {
            return;
        }
        throw error;
    }
    if (!contaId || !cardEditandoId) return;

    const idRaw = (document.getElementById('detalhesContatoId') || {}).value || '';
    const telHidden = document.getElementById('detalhesContatoTelefone');
    const telefoneDigits = ((telHidden && telHidden.value) ? telHidden.value : '').replace(/\D/g, '');
    const valorFormatado = (document.getElementById('detalhesCardValorInput') || {}).value;
    const observacoes = (document.getElementById('detalhesCardObservacoesInput') || {}).value.trim();

    if (!telefoneDigits) {
        showToast('Selecione um contato ou o numero do card na lista antes de salvar.', 'error');
        return;
    }

    const contatoIdParsed = idRaw ? parseInt(idRaw, 10) : NaN;
    const contatoIdUpdate = Number.isFinite(contatoIdParsed) ? contatoIdParsed : null;

    // Buscar o card atual (antes de resolver nome a partir da lista / vínculo)
    const card = etapas.flatMap(e => e.cards || []).find(c => c.id == cardEditandoId);
    if (!card) return;

    if (contatoIdUpdate) {
        await garantirContatoNoCachePorId(contatoIdUpdate);
    }

    const nomeParaDb = resolverNomeCardParaSalvarDetalhes(idRaw, telefoneDigits, card);
    const nomeContatoCadastro = resolverNomeContatoCadastroDetalhes(idRaw, card);

    // Converter valor formatado para numero
    const valor = valorParaNumero(valorFormatado);

    // Atualizar card localmente com os novos valores antes de salvar
    card.telefone = telefoneDigits;
    card.contato = telefoneDigits;
    card.contatoId = contatoIdUpdate;
    card.nomeContato = nomeContatoCadastro;
    card.valor = valor;
    card.observacoes = observacoes;
    card.nome = nomeParaDb || (!nomePareceTelefoneCard(card.nome) ? card.nome : null) || null;

    // Pegar as tarefas atualizadas do card
    const tarefas = Array.isArray(card.tarefas) ? card.tarefas : [];

    // Fechar o modal imediatamente
    fecharModalDetalhesCard();

    try {
        if (!window.supabase) throw new Error('Supabase nao disponível');
        const { error } = await window.supabase
            .from('SAAS_Cards_Quadros')
            .update({
                nome: nomeParaDb || null,
                contato: telefoneDigits,
                contatoId: contatoIdUpdate,
                valor: valor,
                observacoes: observacoes || null,
                tarefas: tarefas
            })
            .eq('id', cardEditandoId);

        if (error) {
            throw new Error(error.message || 'Erro ao editar card');
        }

        if (card) {
            card.telefone = telefoneDigits;
            card.contato = telefoneDigits;
            card.contatoId = contatoIdUpdate;
            card.nomeContato = nomeContatoCadastro;
            card.valor = valor;
            card.observacoes = observacoes;
            card.tarefas = tarefas;
            card.nome = nomeParaDb || card.nome;
            renderizarEtapas();
        }
        showToast('Card editado com sucesso!', 'success');
    } catch (error) {
        console.error('Erro ao editar card:', error);
        showToast('Erro ao editar card. Tente novamente.', 'error');
    }
}

// Abrir modal editar card
async function abrirModalEditarCard() {
    const card = etapas.flatMap(e => e.cards || []).find(c => c.id == cardEditandoId);
    if (!card) return;

    editarContatoModoTrocar = false;
    const buscaEd = document.getElementById('editarContatosBusca');
    const hidIdEd = document.getElementById('editarContatoId');
    const hidTelEd = document.getElementById('editarContatoTelefone');
    if (buscaEd) buscaEd.value = '';
    if (hidIdEd) hidIdEd.value = '';
    if (hidTelEd) hidTelEd.value = '';

    const valorFormatado = card.valor ? formatarValor(String(Math.round(card.valor * 100))) : '';
    document.getElementById('editarCardValorInput').value = valorFormatado;
    document.getElementById('editarCardObservacoesInput').value = card.observacoes || card.observacao || '';

    document.getElementById('modalDetalhesCard').classList.remove('show');
    document.getElementById('modalEditarCard').classList.add('show');

    const listaElEd = document.getElementById('editarContatosLista');
    if (listaElEd) listaElEd.innerHTML = '<div class="contatos-lista-loading">Carregando contatos…</div>';

    try {
        await carregarContatosParaModalCrm();
    } catch (e) {
        if (e.message === 'STATUS_BLOQUEADO') {
            fecharModalEditarCard();
            return;
        }
        console.warn('Nao foi possível carregar contatos para editar card:', e);
    }

    aplicarSelecaoInicialContatosEditar(card);
    renderEditarListaContatos();
    if (buscaEd) {
        buscaEd.oninput = function() { agendarBuscaContatosModalCrm(renderEditarListaContatosAsync, 'editarContatosLista'); };
    }
    aplicarVisibilidadePickerContatoEditar();
}

// Formatação automatica de telefone removida - permitir digitação livre

// Formatar valor no campo de edicao
document.getElementById('editarCardValorInput').addEventListener('input', (e) => {
    const valorFormatado = formatarValor(e.target.value);
    e.target.value = valorFormatado;
});

// Fechar modal editar card
function fecharModalEditarCard() {
    document.getElementById('modalEditarCard').classList.remove('show');
    editarContatoModoTrocar = false;
    cardEditandoId = null;
}

// Salvar edicao card
async function salvarEdicaoCard() {
    let contaId;
    try {
        contaId = await obterUserIdComStatus();
    } catch (error) {
        if (error.message === 'STATUS_BLOQUEADO') {
            return;
        }
        throw error;
    }
    if (!contaId || !cardEditandoId) return;

    const idRawEd = (document.getElementById('editarContatoId') || {}).value || '';
    const telHiddenEd = document.getElementById('editarContatoTelefone');
    const telefoneDigitsEd = ((telHiddenEd && telHiddenEd.value) ? telHiddenEd.value : '').replace(/\D/g, '');
    const valorFormatado = document.getElementById('editarCardValorInput').value;
    const observacoes = document.getElementById('editarCardObservacoesInput').value.trim();

    if (!telefoneDigitsEd) {
        showToast('Selecione um contato ou o numero do card na lista antes de salvar.', 'error');
        return;
    }

    const contatoIdParsedEd = idRawEd ? parseInt(idRawEd, 10) : NaN;
    const contatoIdUpdateEd = Number.isFinite(contatoIdParsedEd) ? contatoIdParsedEd : null;

    if (contatoIdUpdateEd) {
        await garantirContatoNoCachePorId(contatoIdUpdateEd);
    }

    // Buscar o card atual para pegar as tarefas / fallback de nome
    const card = etapas.flatMap(e => e.cards || []).find(c => c.id == cardEditandoId);
    const nomeParaDbEd = resolverNomeCardParaSalvarDetalhes(idRawEd, telefoneDigitsEd, card);
    const nomeContatoCadastroEd = resolverNomeContatoCadastroDetalhes(idRawEd, card);

    // Converter valor formatado para numero
    const valor = valorParaNumero(valorFormatado);

    const tarefas = card && Array.isArray(card.tarefas) ? card.tarefas : [];

    try {
        if (!window.supabase) throw new Error('Supabase nao disponível');
        const { error } = await window.supabase
            .from('SAAS_Cards_Quadros')
            .update({
                nome: nomeParaDbEd || null,
                contato: telefoneDigitsEd,
                contatoId: contatoIdUpdateEd,
                valor: valor,
                observacoes: observacoes || null,
                tarefas: tarefas
            })
            .eq('id', cardEditandoId);

        if (error) {
            throw new Error(error.message || 'Erro ao editar card');
        }

        if (card) {
            card.telefone = telefoneDigitsEd;
            card.contato = telefoneDigitsEd;
            card.contatoId = contatoIdUpdateEd;
            card.nomeContato = nomeContatoCadastroEd;
            card.valor = valor;
            card.observacoes = observacoes;
            card.tarefas = tarefas;
            card.nome = nomeParaDbEd || card.nome;
            renderizarEtapas();
        }
        showToast('Card editado com sucesso!', 'success');
        fecharModalEditarCard();
    } catch (error) {
        console.error('Erro ao editar card:', error);
        showToast('Erro ao editar card. Tente novamente.', 'error');
    }
}

// Variável para etapa sendo excluída
let etapaExcluindoId = null;

// Toggle tarefa concluída
async function toggleTarefaConcluida(cardId, tarefaId, concluida) {
    const card = etapas.flatMap(e => e.cards || []).find(c => String(c.id) === String(cardId));
    if (!card || !Array.isArray(card.tarefas)) return;

    const tarefaIndex = card.tarefas.findIndex((t, idx) => {
        const id = t.id || `tarefa-${idx}`;
        return String(id) === String(tarefaId);
    });
    if (tarefaIndex === -1) return;

    const desc = card.tarefas[tarefaIndex].descricao || '';
    card.tarefas[tarefaIndex].concluida = concluida;
    const ok = await persistirTarefasEHistoricoCard(
        card,
        criarEventoHistoricoTarefa(
            concluida ? 'Tarefa concluída' : 'Tarefa reaberta',
            desc || null
        )
    );
    if (!ok) {
        card.tarefas[tarefaIndex].concluida = !concluida;
        showToast('Nao foi possível salvar a tarefa.', 'error');
    }
    abrirModalDetalhesCard(card);
    renderizarEtapas();
}

// Toggle campos de nova tarefa
function toggleCamposNovaTarefa() {
    const campos = document.getElementById('camposNovaTarefa');
    if (campos) {
        const isVisible = campos.style.display !== 'none';
        campos.style.display = isVisible ? 'none' : 'block';
        if (!isVisible) {
            // Focar no campo de descricao quando abrir
            setTimeout(() => {
                const descInput = document.getElementById('novaTarefaDescricao');
                if (descInput) descInput.focus();
            }, 100);
        }
    }
}

// Cancelar adição de nova tarefa
function cancelarNovaTarefa() {
    const campos = document.getElementById('camposNovaTarefa');
    const descInput = document.getElementById('novaTarefaDescricao');
    const dataInput = document.getElementById('novaTarefaData');
    
    if (campos) campos.style.display = 'none';
    if (descInput) descInput.value = '';
    if (dataInput) dataInput.value = '';
}

// Adicionar tarefa no modal de detalhes
async function adicionarTarefaDetalhes(cardId) {
    const descricao = document.getElementById('novaTarefaDescricao').value.trim();
    const data = document.getElementById('novaTarefaData').value;

    if (!descricao) {
        showToast('Por favor, informe a descricao da tarefa', 'error');
        return;
    }

    // Obter elementos do botao
    const btnSalvar = document.getElementById('btnSalvarTarefa');
    const btnText = document.getElementById('btnSalvarTarefaText');
    const btnLoader = document.getElementById('btnSalvarTarefaLoader');

    // Mostrar animação e bloquear botao
    if (btnSalvar) {
        btnSalvar.disabled = true;
        btnSalvar.style.opacity = '0.6';
        btnSalvar.style.cursor = 'not-allowed';
    }
    if (btnText) btnText.style.display = 'none';
    if (btnLoader) btnLoader.style.display = 'block';

    const restoreBtn = () => {
        if (btnSalvar) {
            btnSalvar.disabled = false;
            btnSalvar.style.opacity = '1';
            btnSalvar.style.cursor = 'pointer';
        }
        if (btnText) btnText.style.display = 'inline';
        if (btnLoader) btnLoader.style.display = 'none';
    };

    // Encontrar o card
    const card = etapas.flatMap(e => e.cards || []).find(c => String(c.id) === String(cardId));
    if (!card) {
        restoreBtn();
        return;
    }

    // Criar nova tarefa
    const novaTarefa = {
        id: 'tarefa-' + Date.now(),
        descricao: descricao,
        data: data || null,
        concluida: false
    };

    if (!Array.isArray(card.tarefas)) {
        card.tarefas = [];
    }
    card.tarefas.push(novaTarefa);

    const ok = await persistirTarefasEHistoricoCard(
        card,
        criarEventoHistoricoTarefa('Tarefa adicionada', descricao)
    );
    if (!ok) {
        card.tarefas.pop();
        restoreBtn();
        showToast('Nao foi possível salvar a tarefa.', 'error');
        return;
    }

    document.getElementById('novaTarefaDescricao').value = '';
    document.getElementById('novaTarefaData').value = '';
    const camposNovaTarefa = document.getElementById('camposNovaTarefa');
    if (camposNovaTarefa) camposNovaTarefa.style.display = 'none';

    abrirModalDetalhesCard(card);
    renderizarEtapas();
    showToast('Tarefa adicionada com sucesso!', 'success');
    restoreBtn();
}

// Remover tarefa do modal de detalhes
async function removerTarefaDetalhes(cardId, tarefaId) {
    const card = etapas.flatMap(e => e.cards || []).find(c => String(c.id) === String(cardId));
    if (!card || !Array.isArray(card.tarefas)) return;

    const tarefaIndex = card.tarefas.findIndex((t, idx) => {
        const id = t.id || `tarefa-${idx}`;
        return String(id) === String(tarefaId);
    });
    if (tarefaIndex === -1) return;

    const removida = card.tarefas[tarefaIndex];
    card.tarefas.splice(tarefaIndex, 1);

    const ok = await persistirTarefasEHistoricoCard(
        card,
        criarEventoHistoricoTarefa('Tarefa removida', (removida && removida.descricao) || null)
    );
    if (!ok) {
        card.tarefas.splice(tarefaIndex, 0, removida);
        showToast('Nao foi possível remover a tarefa.', 'error');
        return;
    }

    abrirModalDetalhesCard(card);
    renderizarEtapas();
    showToast('Tarefa removida com sucesso!', 'success');
}

// Alterar data da tarefa
async function alterarDataTarefa(cardId, tarefaId, novaData) {
    const card = etapas.flatMap(e => e.cards || []).find(c => String(c.id) === String(cardId));
    if (!card || !Array.isArray(card.tarefas)) return;

    const tarefaIndex = card.tarefas.findIndex((t, idx) => {
        const id = t.id || `tarefa-${idx}`;
        return String(id) === String(tarefaId);
    });
    if (tarefaIndex === -1) return;

    const dataAnterior = card.tarefas[tarefaIndex].data;
    card.tarefas[tarefaIndex].data = novaData;
    const desc = card.tarefas[tarefaIndex].descricao || '';
    const ok = await persistirTarefasEHistoricoCard(
        card,
        criarEventoHistoricoTarefa(
            'Data da tarefa alterada',
            (desc ? desc + ' · ' : '') + (novaData || 'sem data')
        )
    );
    if (!ok) {
        card.tarefas[tarefaIndex].data = dataAnterior;
        showToast('Nao foi possível salvar a data da tarefa.', 'error');
    }
    abrirModalDetalhesCard(card);
    renderizarEtapas();
}

// Editar nome da etapa
function editarNomeEtapa(etapaId, etapaNomeElement) {
    const nomeCompletoOriginal = (etapaNomeElement.dataset && etapaNomeElement.dataset.nomeCompleto)
        ? etapaNomeElement.dataset.nomeCompleto
        : etapaNomeElement.textContent.trim();

    let ignorarProximoBlur = false;

    etapaNomeElement.textContent = nomeCompletoOriginal;

    // Tornar editável
    etapaNomeElement.contentEditable = true;
    etapaNomeElement.classList.add('editing');
    etapaNomeElement.removeAttribute('title');
    etapaNomeElement.focus();
    
    // Selecionar todo o texto
    const range = document.createRange();
    range.selectNodeContents(etapaNomeElement);
    const selection = window.getSelection();
    selection.removeAllRanges();
    selection.addRange(range);

    // Salvar ao perder foco ou pressionar Enter
    const salvarEdicao = async () => {
        if (ignorarProximoBlur) {
            ignorarProximoBlur = false;
            return;
        }

        const novoNome = etapaNomeElement.textContent.trim();

        if (!novoNome || novoNome === nomeCompletoOriginal) {
            applyEtapaNomeVisivel(etapaNomeElement, nomeCompletoOriginal);
            etapaNomeElement.contentEditable = false;
            etapaNomeElement.classList.remove('editing');
            return;
        }

        // Desabilitar edicao durante salvamento
        etapaNomeElement.contentEditable = false;
        etapaNomeElement.classList.remove('editing');
        applyEtapaNomeVisivel(etapaNomeElement, novoNome);

        // Atualizar localmente
        const etapa = etapas.find(e => String(e.id) === String(etapaId));
        if (etapa) {
            etapa.nome = novoNome;
        }

        // Enviar requisição
        let contaId;
        try {
            contaId = await obterUserIdComStatus();
        } catch (error) {
            if (error.message === 'STATUS_BLOQUEADO') {
                return;
            }
            throw error;
        }
        if (!contaId) return;

        try {
            if (!window.supabase) throw new Error('Supabase nao disponível');
            const { error } = await window.supabase
                .from('SAAS_Etapas_Quadros')
                .update({ nome: novoNome })
                .eq('id', etapaId);

            if (error) throw new Error(error.message || 'Erro ao editar etapa');

            showToast('Etapa editada com sucesso!', 'success');
        } catch (error) {
            console.error('Erro ao editar etapa:', error);
            showToast('Erro ao editar etapa. Tente novamente.', 'error');
            
            // Reverter mudança local
            if (etapa) {
                etapa.nome = nomeCompletoOriginal;
                applyEtapaNomeVisivel(etapaNomeElement, nomeCompletoOriginal);
            }
        }
    };

    etapaNomeElement.addEventListener('blur', salvarEdicao, { once: true });
    etapaNomeElement.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
            e.preventDefault();
            etapaNomeElement.blur();
        } else if (e.key === 'Escape') {
            ignorarProximoBlur = true;
            applyEtapaNomeVisivel(etapaNomeElement, nomeCompletoOriginal);
            etapaNomeElement.contentEditable = false;
            etapaNomeElement.classList.remove('editing');
        }
    }, { once: true });
}

// Abrir modal excluir etapa
function abrirModalExcluirEtapa(etapaId) {
    etapaExcluindoId = etapaId;
    document.getElementById('modalExcluirEtapa').classList.add('show');
}

// Fechar modal excluir etapa
function fecharModalExcluirEtapa() {
    document.getElementById('modalExcluirEtapa').classList.remove('show');
    etapaExcluindoId = null;
}

// Confirmar exclusão de etapa
async function confirmarExcluirEtapa() {
    let contaId;
    try {
        contaId = await obterUserIdComStatus();
    } catch (error) {
        if (error.message === 'STATUS_BLOQUEADO') {
            return;
        }
        throw error;
    }
    if (!contaId || !etapaExcluindoId) return;

    try {
        if (!window.supabase) throw new Error('Supabase nao disponível');
        const { error } = await window.supabase
            .from('SAAS_Etapas_Quadros')
            .delete()
            .eq('id', etapaExcluindoId);

        if (error) throw new Error(error.message || 'Erro ao excluir etapa');

        // Remover etapa localmente sem recarregar
        const etapaIndex = etapas.findIndex(e => String(e.id) === String(etapaExcluindoId));
        if (etapaIndex !== -1) {
            etapas.splice(etapaIndex, 1);
            renderizarEtapas();
        }

        showToast('Etapa excluída com sucesso!', 'success');
        fecharModalExcluirEtapa();
    } catch (error) {
        console.error('Erro ao excluir etapa:', error);
        showToast('Erro ao excluir etapa. Tente novamente.', 'error');
    }
}

// Fechar modais ao clicar fora
document.getElementById('modalCriarCard').addEventListener('click', (e) => {
    if (e.target.id === 'modalCriarCard') {
        fecharModalCriarCard();
    }
});

document.getElementById('modalDetalhesCard').addEventListener('click', (e) => {
    if (e.target.id === 'modalDetalhesCard') {
        fecharModalDetalhesCard();
    }
});

/* Clique na lista de contatos do modal de detalhes (delegação — mais confiável que onclick inline) */
document.getElementById('modalDetalhesCard').addEventListener('click', function(e) {
    if (e.target.closest('#detalhesContatoVerDetalheBtn')) {
        e.preventDefault();
        const idRaw = (document.getElementById('detalhesContatoId') || {}).value || '';
        const idNum = parseInt(String(idRaw).trim(), 10);
        if (!Number.isFinite(idNum)) {
            showToast('É necessário um contato cadastrado na base para ver a ficha completa.', 'info');
            return;
        }
        void abrirCrmEtapasModalDetalheContato(idNum);
        return;
    }
    if (e.target.closest('#detalhesContatoTrocarBtn')) {
        e.preventDefault();
        detalhesContatoAbrirTrocar();
        return;
    }
    const row = e.target.closest('.contato-item-row');
    if (!row) return;
    const lista = document.getElementById('detalhesContatosLista');
    if (!lista || !lista.contains(row)) return;
    e.preventDefault();
    selecionarContatoDetalhesRow(row);
});

document.getElementById('modalCriarCard').addEventListener('click', function(e) {
    if (e.target.closest('#criarContatoTrocarBtn')) {
        e.preventDefault();
        criarContatoAbrirTrocar();
        return;
    }
    const row = e.target.closest('.contato-item-row');
    if (!row) return;
    const lista = document.getElementById('criarContatosLista');
    if (!lista || !lista.contains(row)) return;
    e.preventDefault();
    selecionarContatoCriarRow(row);
});

document.getElementById('modalEditarCard').addEventListener('click', function(e) {
    if (e.target.id === 'modalEditarCard') {
        fecharModalEditarCard();
        return;
    }
    if (e.target.closest('#editarContatoTrocarBtn')) {
        e.preventDefault();
        editarContatoAbrirTrocar();
        return;
    }
    const rowEd = e.target.closest('.contato-item-row');
    if (!rowEd) return;
    const listaEd = document.getElementById('editarContatosLista');
    if (!listaEd || !listaEd.contains(rowEd)) return;
    e.preventDefault();
    selecionarContatoEditarRow(rowEd);
});

document.getElementById('modalExcluirEtapa').addEventListener('click', (e) => {
    if (e.target.id === 'modalExcluirEtapa') {
        fecharModalExcluirEtapa();
    }
});

document.getElementById('modalDefinirEtapasTipos')?.addEventListener('click', (e) => {
    if (e.target.id === 'modalDefinirEtapasTipos') {
        fecharModalDefinirEtapasTipos();
    }
});

// Inicializar (aguardar Supabase antes de autenticar e carregar etapas)
function initCarregarEtapas() {
    (async () => {
        const quadroUrl = getQuadroIdFromUrl();
        if (quadroUrl) crmEtapasPrimeiraCarga = iniciarLeiturasQuadro(quadroUrl);
        const contaId = await checkAuth();
        if (!contaId) {
            crmEtapasPrimeiraCarga = null;
            return;
        }
        carregarVersao();
        carregarEtapas(contaId);
    })();
}
if (window.supabase) {
    initCarregarEtapas();
} else {
    window.addEventListener('supabase-ready', initCarregarEtapas, { once: true });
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

// Initialize dark mode and mobile menu on page load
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
    initMobileMenu();
    initDarkMode();
    initMenuOcultar();
    verificarMostrarMenuAdmin();

    document.querySelector('#crmEtapasContactDetailOverlay .ce-cd-modal-box')?.addEventListener('click', function(e) {
        if (!e.target.closest('.contact-detail-etiquetas-wrap')) crmEtapasCloseEtiquetaPicker();
    });

    // Filtro de busca de leads por nome ou telefone
    const buscarInput = document.getElementById('buscarLeadInput');
    if (buscarInput) {
        buscarInput.addEventListener('input', function() {
            const termo = this.value.toLowerCase().trim();
            const cards = document.querySelectorAll('.card-item');
            cards.forEach(card => {
                if (!termo) {
                    card.style.display = '';
                    return;
                }
                const texto = card.textContent.toLowerCase();
                card.style.display = texto.includes(termo) ? '' : 'none';
            });
        });
    }
});
