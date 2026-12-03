import { exporNoWindow } from '@/nucleo/legado.js';

// Nomes globais do script antigo (usados em onclick="..." e por outros scripts da tela).
exporNoWindow({
    get normBulkContactId() { return normBulkContactId; }, set normBulkContactId(v) { normBulkContactId = v; },
    get findContactById() { return findContactById; }, set findContactById(v) { findContactById = v; },
    get removeContactFromLocalLists() { return removeContactFromLocalLists; }, set removeContactFromLocalLists(v) { removeContactFromLocalLists = v; },
    get upsertContactInLocalLists() { return upsertContactInLocalLists; }, set upsertContactInLocalLists(v) { upsertContactInLocalLists = v; },
    get fetchContactRowById() { return fetchContactRowById; }, set fetchContactRowById(v) { fetchContactRowById = v; },
    get refreshUiAfterContactVerifyMerge() { return refreshUiAfterContactVerifyMerge; }, set refreshUiAfterContactVerifyMerge(v) { refreshUiAfterContactVerifyMerge = v; },
    get persistValidatedContactPhone() { return persistValidatedContactPhone; }, set persistValidatedContactPhone(v) { persistValidatedContactPhone = v; },
    get ensureContactValidatedForChat() { return ensureContactValidatedForChat; }, set ensureContactValidatedForChat(v) { ensureContactValidatedForChat = v; },
    get isBooleanLikeValue() { return isBooleanLikeValue; }, set isBooleanLikeValue(v) { isBooleanLikeValue = v; },
    get isNumberLikeValue() { return isNumberLikeValue; }, set isNumberLikeValue(v) { isNumberLikeValue = v; },
    get isDateLikeValue() { return isDateLikeValue; }, set isDateLikeValue(v) { isDateLikeValue = v; },
    get isSampleCompatibleWithFieldType() { return isSampleCompatibleWithFieldType; }, set isSampleCompatibleWithFieldType(v) { isSampleCompatibleWithFieldType = v; },
    get normalizeCsvCustomFieldValue() { return normalizeCsvCustomFieldValue; }, set normalizeCsvCustomFieldValue(v) { normalizeCsvCustomFieldValue = v; },
    get updateCsvImportStats() { return updateCsvImportStats; }, set updateCsvImportStats(v) { updateCsvImportStats = v; },
    get getCookie() { return getCookie; }, set getCookie(v) { getCookie = v; },
    get setCookie() { return setCookie; }, set setCookie(v) { setCookie = v; },
    get obterUserIdComStatus() { return obterUserIdComStatus; }, set obterUserIdComStatus(v) { obterUserIdComStatus = v; },
    get fetchContatosPlanoQuota() { return fetchContatosPlanoQuota; }, set fetchContatosPlanoQuota(v) { fetchContatosPlanoQuota = v; },
    get applyContatosPlanoCap() { return applyContatosPlanoCap; }, set applyContatosPlanoCap(v) { applyContatosPlanoCap = v; },
    get mensagemContatosLimitePlano() { return mensagemContatosLimitePlano; }, set mensagemContatosLimitePlano(v) { mensagemContatosLimitePlano = v; },
    get checkAuth() { return checkAuth; }, set checkAuth(v) { checkAuth = v; },
    get logoutAndRedirectAcessoBloqueado() { return logoutAndRedirectAcessoBloqueado; }, set logoutAndRedirectAcessoBloqueado(v) { logoutAndRedirectAcessoBloqueado = v; },
    get navigateToPage() { return navigateToPage; }, set navigateToPage(v) { navigateToPage = v; },
    get openContactDetailCardInCrmEtapas() { return openContactDetailCardInCrmEtapas; }, set openContactDetailCardInCrmEtapas(v) { openContactDetailCardInCrmEtapas = v; },
    get bindContactDetailCrmOpenButtons() { return bindContactDetailCrmOpenButtons; }, set bindContactDetailCrmOpenButtons(v) { bindContactDetailCrmOpenButtons = v; },
    get openAddContactModal() { return openAddContactModal; }, set openAddContactModal(v) { openAddContactModal = v; },
    get setAddContactModalPhoneMode() { return setAddContactModalPhoneMode; }, set setAddContactModalPhoneMode(v) { setAddContactModalPhoneMode = v; },
    get formatPhoneNationalDisplay() { return formatPhoneNationalDisplay; }, set formatPhoneNationalDisplay(v) { formatPhoneNationalDisplay = v; },
    get buildContactTelefoneFromForm() { return buildContactTelefoneFromForm; }, set buildContactTelefoneFromForm(v) { buildContactTelefoneFromForm = v; },
    get parsePhoneParts() { return parsePhoneParts; }, set parsePhoneParts(v) { parsePhoneParts = v; },
    get isBrTelefoneFixoDigits() { return isBrTelefoneFixoDigits; }, set isBrTelefoneFixoDigits(v) { isBrTelefoneFixoDigits = v; },
    get normalizeBrTelefoneParaSalvar() { return normalizeBrTelefoneParaSalvar; }, set normalizeBrTelefoneParaSalvar(v) { normalizeBrTelefoneParaSalvar = v; },
    get buildTelefoneVariantes() { return buildTelefoneVariantes; }, set buildTelefoneVariantes(v) { buildTelefoneVariantes = v; },
    get normalizeTelefoneForCompare() { return normalizeTelefoneForCompare; }, set normalizeTelefoneForCompare(v) { normalizeTelefoneForCompare = v; },
    get getTelefoneDbLookupValues() { return getTelefoneDbLookupValues; }, set getTelefoneDbLookupValues(v) { getTelefoneDbLookupValues = v; },
    get fetchExistingContactPhones() { return fetchExistingContactPhones; }, set fetchExistingContactPhones(v) { fetchExistingContactPhones = v; },
    get phonesAreEquivalent() { return phonesAreEquivalent; }, set phonesAreEquivalent(v) { phonesAreEquivalent = v; },
    get findExistingContactByPhone() { return findExistingContactByPhone; }, set findExistingContactByPhone(v) { findExistingContactByPhone = v; },
    get resolveContatoMergePair() { return resolveContatoMergePair; }, set resolveContatoMergePair(v) { resolveContatoMergePair = v; },
    get mergeContatosDuplicados() { return mergeContatosDuplicados; }, set mergeContatosDuplicados(v) { mergeContatosDuplicados = v; },
    get openExistingContactFromDuplicate() { return openExistingContactFromDuplicate; }, set openExistingContactFromDuplicate(v) { openExistingContactFromDuplicate = v; },
    get openEditContactFromDetail() { return openEditContactFromDetail; }, set openEditContactFromDetail(v) { openEditContactFromDetail = v; },
    get openEditContactModal() { return openEditContactModal; }, set openEditContactModal(v) { openEditContactModal = v; },
    get closeAddContactModal() { return closeAddContactModal; }, set closeAddContactModal(v) { closeAddContactModal = v; },
    get populateEtiquetasDropdown() { return populateEtiquetasDropdown; }, set populateEtiquetasDropdown(v) { populateEtiquetasDropdown = v; },
    get renderEtiquetasSelectedTags() { return renderEtiquetasSelectedTags; }, set renderEtiquetasSelectedTags(v) { renderEtiquetasSelectedTags = v; },
    get toggleEtiquetaSelection() { return toggleEtiquetaSelection; }, set toggleEtiquetaSelection(v) { toggleEtiquetaSelection = v; },
    get openEtiquetasDropdown() { return openEtiquetasDropdown; }, set openEtiquetasDropdown(v) { openEtiquetasDropdown = v; },
    get closeEtiquetasDropdown() { return closeEtiquetasDropdown; }, set closeEtiquetasDropdown(v) { closeEtiquetasDropdown = v; },
    get formatPhoneFullInput() { return formatPhoneFullInput; }, set formatPhoneFullInput(v) { formatPhoneFullInput = v; },
    get saveContact() { return saveContact; }, set saveContact(v) { saveContact = v; },
    get showToast() { return showToast; }, set showToast(v) { showToast = v; },
    get loadEtiquetas() { return loadEtiquetas; }, set loadEtiquetas(v) { loadEtiquetas = v; },
    get openCreateEtiquetaModal() { return openCreateEtiquetaModal; }, set openCreateEtiquetaModal(v) { openCreateEtiquetaModal = v; },
    get openEditEtiquetaModal() { return openEditEtiquetaModal; }, set openEditEtiquetaModal(v) { openEditEtiquetaModal = v; },
    get closeEtiquetaModal() { return closeEtiquetaModal; }, set closeEtiquetaModal(v) { closeEtiquetaModal = v; },
    get saveEtiqueta() { return saveEtiqueta; }, set saveEtiqueta(v) { saveEtiqueta = v; },
    get formatDateInput() { return formatDateInput; }, set formatDateInput(v) { formatDateInput = v; },
    get parseDateStr() { return parseDateStr; }, set parseDateStr(v) { parseDateStr = v; },
    get hasActiveContactFilters() { return hasActiveContactFilters; }, set hasActiveContactFilters(v) { hasActiveContactFilters = v; },
    get renderEtiquetasLateral() { return renderEtiquetasLateral; }, set renderEtiquetasLateral(v) { renderEtiquetasLateral = v; },
    get getContactsTableSkeletonHtml() { return getContactsTableSkeletonHtml; }, set getContactsTableSkeletonHtml(v) { getContactsTableSkeletonHtml = v; },
    get showEtiquetaFilterLoading() { return showEtiquetaFilterLoading; }, set showEtiquetaFilterLoading(v) { showEtiquetaFilterLoading = v; },
    get hideEtiquetaFilterLoading() { return hideEtiquetaFilterLoading; }, set hideEtiquetaFilterLoading(v) { hideEtiquetaFilterLoading = v; },
    get toggleEtiquetaFilter() { return toggleEtiquetaFilter; }, set toggleEtiquetaFilter(v) { toggleEtiquetaFilter = v; },
    get filterByEtiqueta() { return filterByEtiqueta; }, set filterByEtiqueta(v) { filterByEtiqueta = v; },
    get toggleTipoFilter() { return toggleTipoFilter; }, set toggleTipoFilter(v) { toggleTipoFilter = v; },
    get contactMatchesCrmFilter() { return contactMatchesCrmFilter; }, set contactMatchesCrmFilter(v) { contactMatchesCrmFilter = v; },
    get refreshContactCrmQuadroMap() { return refreshContactCrmQuadroMap; }, set refreshContactCrmQuadroMap(v) { refreshContactCrmQuadroMap = v; },
    get onCrmQuadroFilterChange() { return onCrmQuadroFilterChange; }, set onCrmQuadroFilterChange(v) { onCrmQuadroFilterChange = v; },
    get syncCrmEtapaFilterForSelection() { return syncCrmEtapaFilterForSelection; }, set syncCrmEtapaFilterForSelection(v) { syncCrmEtapaFilterForSelection = v; },
    get populateCrmFilterSelect() { return populateCrmFilterSelect; }, set populateCrmFilterSelect(v) { populateCrmFilterSelect = v; },
    get syncTipoFilterTagsUI() { return syncTipoFilterTagsUI; }, set syncTipoFilterTagsUI(v) { syncTipoFilterTagsUI = v; },
    get fetchContatosPageByConta() { return fetchContatosPageByConta; }, set fetchContatosPageByConta(v) { fetchContatosPageByConta = v; },
    get enrichContactsFromRows() { return enrichContactsFromRows; }, set enrichContactsFromRows(v) { enrichContactsFromRows = v; },
    get ensureContactsLoadedUntilPage() { return ensureContactsLoadedUntilPage; }, set ensureContactsLoadedUntilPage(v) { ensureContactsLoadedUntilPage = v; },
    get refreshGlobalCounts() { return refreshGlobalCounts; }, set refreshGlobalCounts(v) { refreshGlobalCounts = v; },
    get emLotes() { return emLotes; }, set emLotes(v) { emLotes = v; },
    get contarContatosPorEtiqueta() { return contarContatosPorEtiqueta; }, set contarContatosPorEtiqueta(v) { contarContatosPorEtiqueta = v; },
    get goToContactsPage() { return goToContactsPage; }, set goToContactsPage(v) { goToContactsPage = v; },
    get getCurrentContactsFilterState() { return getCurrentContactsFilterState; }, set getCurrentContactsFilterState(v) { getCurrentContactsFilterState = v; },
    get applyContatosFilterToSupabaseQuery() { return applyContatosFilterToSupabaseQuery; }, set applyContatosFilterToSupabaseQuery(v) { applyContatosFilterToSupabaseQuery = v; },
    get sortContactBaseRowsDesc() { return sortContactBaseRowsDesc; }, set sortContactBaseRowsDesc(v) { sortContactBaseRowsDesc = v; },
    get fetchContatoIdsForEtiquetaFilter() { return fetchContatoIdsForEtiquetaFilter; }, set fetchContatoIdsForEtiquetaFilter(v) { fetchContatoIdsForEtiquetaFilter = v; },
    get fetchContatoIdsForCrmFilter() { return fetchContatoIdsForCrmFilter; }, set fetchContatoIdsForCrmFilter(v) { fetchContatoIdsForCrmFilter = v; },
    get fetchAllBaseContactRowsForFilter() { return fetchAllBaseContactRowsForFilter; }, set fetchAllBaseContactRowsForFilter(v) { fetchAllBaseContactRowsForFilter = v; },
    get getFilteredOrderedContactIds() { return getFilteredOrderedContactIds; }, set getFilteredOrderedContactIds(v) { getFilteredOrderedContactIds = v; },
    get loadFilteredContactsPage() { return loadFilteredContactsPage; }, set loadFilteredContactsPage(v) { loadFilteredContactsPage = v; },
    get loadContacts() { return loadContacts; }, set loadContacts(v) { loadContacts = v; },
    get applyFilters() { return applyFilters; }, set applyFilters(v) { applyFilters = v; },
    get formatDate() { return formatDate; }, set formatDate(v) { formatDate = v; },
    get getDisplayPhone() { return getDisplayPhone; }, set getDisplayPhone(v) { getDisplayPhone = v; },
    get buildContactTableAvatarHtml() { return buildContactTableAvatarHtml; }, set buildContactTableAvatarHtml(v) { buildContactTableAvatarHtml = v; },
    get buildContactDetailHeroAvatarHtml() { return buildContactDetailHeroAvatarHtml; }, set buildContactDetailHeroAvatarHtml(v) { buildContactDetailHeroAvatarHtml = v; },
    get onContactRowClick() { return onContactRowClick; }, set onContactRowClick(v) { onContactRowClick = v; },
    get closeContactDetailEtiquetaPicker() { return closeContactDetailEtiquetaPicker; }, set closeContactDetailEtiquetaPicker(v) { closeContactDetailEtiquetaPicker = v; },
    get closeContactDetailModal() { return closeContactDetailModal; }, set closeContactDetailModal(v) { closeContactDetailModal = v; },
    get closeChatConnectionModal() { return closeChatConnectionModal; }, set closeChatConnectionModal(v) { closeChatConnectionModal = v; },
    get formatConexaoLabelForChat() { return formatConexaoLabelForChat; }, set formatConexaoLabelForChat(v) { formatConexaoLabelForChat = v; },
    get fetchAvailableConnections() { return fetchAvailableConnections; }, set fetchAvailableConnections(v) { fetchAvailableConnections = v; },
    get openChatConnectionModal() { return openChatConnectionModal; }, set openChatConnectionModal(v) { openChatConnectionModal = v; },
    get resolveOrCreateConversationForConnection() { return resolveOrCreateConversationForConnection; }, set resolveOrCreateConversationForConnection(v) { resolveOrCreateConversationForConnection = v; },
    get confirmChatConnection() { return confirmChatConnection; }, set confirmChatConnection(v) { confirmChatConnection = v; },
    get rebuildEtiquetaMetaForContact() { return rebuildEtiquetaMetaForContact; }, set rebuildEtiquetaMetaForContact(v) { rebuildEtiquetaMetaForContact = v; },
    get applyEtiquetaToContactMemory() { return applyEtiquetaToContactMemory; }, set applyEtiquetaToContactMemory(v) { applyEtiquetaToContactMemory = v; },
    get contactDetailSetEtiqueta() { return contactDetailSetEtiqueta; }, set contactDetailSetEtiqueta(v) { contactDetailSetEtiqueta = v; },
    get buildContactDetailEtiquetaChipsHtml() { return buildContactDetailEtiquetaChipsHtml; }, set buildContactDetailEtiquetaChipsHtml(v) { buildContactDetailEtiquetaChipsHtml = v; },
    get buildContactDetailEtiquetaPickerRowsHTML() { return buildContactDetailEtiquetaPickerRowsHTML; }, set buildContactDetailEtiquetaPickerRowsHTML(v) { buildContactDetailEtiquetaPickerRowsHTML = v; },
    get buildContactDetailEtiquetasWrapHTML() { return buildContactDetailEtiquetasWrapHTML; }, set buildContactDetailEtiquetasWrapHTML(v) { buildContactDetailEtiquetasWrapHTML = v; },
    get contactDetailSyncEtiquetasDom() { return contactDetailSyncEtiquetasDom; }, set contactDetailSyncEtiquetasDom(v) { contactDetailSyncEtiquetasDom = v; },
    get contactDetailToggleEtiquetaPicker() { return contactDetailToggleEtiquetaPicker; }, set contactDetailToggleEtiquetaPicker(v) { contactDetailToggleEtiquetaPicker = v; },
    get contactDetailPickerSelectEtiqueta() { return contactDetailPickerSelectEtiqueta; }, set contactDetailPickerSelectEtiqueta(v) { contactDetailPickerSelectEtiqueta = v; },
    get contactDetailRemoveEtiquetaChip() { return contactDetailRemoveEtiquetaChip; }, set contactDetailRemoveEtiquetaChip(v) { contactDetailRemoveEtiquetaChip = v; },
    get openCreateEtiquetaModalFromContactDetail() { return openCreateEtiquetaModalFromContactDetail; }, set openCreateEtiquetaModalFromContactDetail(v) { openCreateEtiquetaModalFromContactDetail = v; },
    get fetchCrmCardsForContact() { return fetchCrmCardsForContact; }, set fetchCrmCardsForContact(v) { fetchCrmCardsForContact = v; },
    get formatConexaoLabelForNota() { return formatConexaoLabelForNota; }, set formatConexaoLabelForNota(v) { formatConexaoLabelForNota = v; },
    get fetchConversationNotasForContact() { return fetchConversationNotasForContact; }, set fetchConversationNotasForContact(v) { fetchConversationNotasForContact = v; },
    get escapeHtmlAttr() { return escapeHtmlAttr; }, set escapeHtmlAttr(v) { escapeHtmlAttr = v; },
    get notaContatoPrecisaExpandir() { return notaContatoPrecisaExpandir; }, set notaContatoPrecisaExpandir(v) { notaContatoPrecisaExpandir = v; },
    get openContactDetailNotaCompletaFromBtn() { return openContactDetailNotaCompletaFromBtn; }, set openContactDetailNotaCompletaFromBtn(v) { openContactDetailNotaCompletaFromBtn = v; },
    get openContactDetailNotaCompleta() { return openContactDetailNotaCompleta; }, set openContactDetailNotaCompleta(v) { openContactDetailNotaCompleta = v; },
    get closeContactDetailNotaCompleta() { return closeContactDetailNotaCompleta; }, set closeContactDetailNotaCompleta(v) { closeContactDetailNotaCompleta = v; },
    get buildContactDetailNotasHtml() { return buildContactDetailNotasHtml; }, set buildContactDetailNotasHtml(v) { buildContactDetailNotasHtml = v; },
    get buildContactDetailFloatingSkeletonHtml() { return buildContactDetailFloatingSkeletonHtml; }, set buildContactDetailFloatingSkeletonHtml(v) { buildContactDetailFloatingSkeletonHtml = v; },
    get buildContactDetailCampoSkeletonHtml() { return buildContactDetailCampoSkeletonHtml; }, set buildContactDetailCampoSkeletonHtml(v) { buildContactDetailCampoSkeletonHtml = v; },
    get contactDetailCrmTipoIconHtml() { return contactDetailCrmTipoIconHtml; }, set contactDetailCrmTipoIconHtml(v) { contactDetailCrmTipoIconHtml = v; },
    get buildContactDetailCrmHtml() { return buildContactDetailCrmHtml; }, set buildContactDetailCrmHtml(v) { buildContactDetailCrmHtml = v; },
    get buildContactDetailPhoneValueHtml() { return buildContactDetailPhoneValueHtml; }, set buildContactDetailPhoneValueHtml(v) { buildContactDetailPhoneValueHtml = v; },
    get openContactDetailModal() { return openContactDetailModal; }, set openContactDetailModal(v) { openContactDetailModal = v; },
    get formatValorCampoExibicao() { return formatValorCampoExibicao; }, set formatValorCampoExibicao(v) { formatValorCampoExibicao = v; },
    get refreshContactDetailCamposPersonalizados() { return refreshContactDetailCamposPersonalizados; }, set refreshContactDetailCamposPersonalizados(v) { refreshContactDetailCamposPersonalizados = v; },
    get removerValorCampoPersonalizado() { return removerValorCampoPersonalizado; }, set removerValorCampoPersonalizado(v) { removerValorCampoPersonalizado = v; },
    get mountModalCampoValorInputByTipo() { return mountModalCampoValorInputByTipo; }, set mountModalCampoValorInputByTipo(v) { mountModalCampoValorInputByTipo = v; },
    get onModalCampoValorSelectChange() { return onModalCampoValorSelectChange; }, set onModalCampoValorSelectChange(v) { onModalCampoValorSelectChange = v; },
    get openModalCampoPersonalizadoValor() { return openModalCampoPersonalizadoValor; }, set openModalCampoPersonalizadoValor(v) { openModalCampoPersonalizadoValor = v; },
    get closeModalCampoPersonalizadoValor() { return closeModalCampoPersonalizadoValor; }, set closeModalCampoPersonalizadoValor(v) { closeModalCampoPersonalizadoValor = v; },
    get openBulkModalCampoAdd() { return openBulkModalCampoAdd; }, set openBulkModalCampoAdd(v) { openBulkModalCampoAdd = v; },
    get editarModalCampoPersonalizadoValorFromBtn() { return editarModalCampoPersonalizadoValorFromBtn; }, set editarModalCampoPersonalizadoValorFromBtn(v) { editarModalCampoPersonalizadoValorFromBtn = v; },
    get editarModalCampoPersonalizadoValor() { return editarModalCampoPersonalizadoValor; }, set editarModalCampoPersonalizadoValor(v) { editarModalCampoPersonalizadoValor = v; },
    get salvarModalCampoPersonalizadoValor() { return salvarModalCampoPersonalizadoValor; }, set salvarModalCampoPersonalizadoValor(v) { salvarModalCampoPersonalizadoValor = v; },
    get goToChatWithContact() { return goToChatWithContact; }, set goToChatWithContact(v) { goToChatWithContact = v; },
    get pruneBulkSelectionToFiltered() { return pruneBulkSelectionToFiltered; }, set pruneBulkSelectionToFiltered(v) { pruneBulkSelectionToFiltered = v; },
    get getBulkSelectedIdsResolved() { return getBulkSelectedIdsResolved; }, set getBulkSelectedIdsResolved(v) { getBulkSelectedIdsResolved = v; },
    get getVisibleContactsPage() { return getVisibleContactsPage; }, set getVisibleContactsPage(v) { getVisibleContactsPage = v; },
    get syncContactsRowCheckboxesFromBulk() { return syncContactsRowCheckboxesFromBulk; }, set syncContactsRowCheckboxesFromBulk(v) { syncContactsRowCheckboxesFromBulk = v; },
    get updateContactsBulkBarUI() { return updateContactsBulkBarUI; }, set updateContactsBulkBarUI(v) { updateContactsBulkBarUI = v; },
    get contactsSelectAllFiltered() { return contactsSelectAllFiltered; }, set contactsSelectAllFiltered(v) { contactsSelectAllFiltered = v; },
    get onContactsSelectAllPageChange() { return onContactsSelectAllPageChange; }, set onContactsSelectAllPageChange(v) { onContactsSelectAllPageChange = v; },
    get onBulkRowCheckboxChange() { return onBulkRowCheckboxChange; }, set onBulkRowCheckboxChange(v) { onBulkRowCheckboxChange = v; },
    get contactsBulkClearSelection() { return contactsBulkClearSelection; }, set contactsBulkClearSelection(v) { contactsBulkClearSelection = v; },
    get toggleContactsBulkMenu() { return toggleContactsBulkMenu; }, set toggleContactsBulkMenu(v) { toggleContactsBulkMenu = v; },
    get closeContactsBulkMenu() { return closeContactsBulkMenu; }, set closeContactsBulkMenu(v) { closeContactsBulkMenu = v; },
    get contactsBulkMenuAction() { return contactsBulkMenuAction; }, set contactsBulkMenuAction(v) { contactsBulkMenuAction = v; },
    get buildEtiquetasSelectOptionsHtml() { return buildEtiquetasSelectOptionsHtml; }, set buildEtiquetasSelectOptionsHtml(v) { buildEtiquetasSelectOptionsHtml = v; },
    get openBulkAddEtiquetaModal() { return openBulkAddEtiquetaModal; }, set openBulkAddEtiquetaModal(v) { openBulkAddEtiquetaModal = v; },
    get closeBulkAddEtiquetaModal() { return closeBulkAddEtiquetaModal; }, set closeBulkAddEtiquetaModal(v) { closeBulkAddEtiquetaModal = v; },
    get executeBulkAddEtiqueta() { return executeBulkAddEtiqueta; }, set executeBulkAddEtiqueta(v) { executeBulkAddEtiqueta = v; },
    get openBulkRemoveEtiquetaModal() { return openBulkRemoveEtiquetaModal; }, set openBulkRemoveEtiquetaModal(v) { openBulkRemoveEtiquetaModal = v; },
    get closeBulkRemoveEtiquetaModal() { return closeBulkRemoveEtiquetaModal; }, set closeBulkRemoveEtiquetaModal(v) { closeBulkRemoveEtiquetaModal = v; },
    get executeBulkRemoveEtiqueta() { return executeBulkRemoveEtiqueta; }, set executeBulkRemoveEtiqueta(v) { executeBulkRemoveEtiqueta = v; },
    get openBulkClearCampoModal() { return openBulkClearCampoModal; }, set openBulkClearCampoModal(v) { openBulkClearCampoModal = v; },
    get closeBulkClearCampoModal() { return closeBulkClearCampoModal; }, set closeBulkClearCampoModal(v) { closeBulkClearCampoModal = v; },
    get executeBulkClearCampo() { return executeBulkClearCampo; }, set executeBulkClearCampo(v) { executeBulkClearCampo = v; },
    get openBulkDeleteManyModal() { return openBulkDeleteManyModal; }, set openBulkDeleteManyModal(v) { openBulkDeleteManyModal = v; },
    get closeBulkDeleteManyModal() { return closeBulkDeleteManyModal; }, set closeBulkDeleteManyModal(v) { closeBulkDeleteManyModal = v; },
    get executeBulkDeleteContacts() { return executeBulkDeleteContacts; }, set executeBulkDeleteContacts(v) { executeBulkDeleteContacts = v; },
    get deleteContactsByIds() { return deleteContactsByIds; }, set deleteContactsByIds(v) { deleteContactsByIds = v; },
    get openBulkRemoveCrmModal() { return openBulkRemoveCrmModal; }, set openBulkRemoveCrmModal(v) { openBulkRemoveCrmModal = v; },
    get closeBulkRemoveCrmModal() { return closeBulkRemoveCrmModal; }, set closeBulkRemoveCrmModal(v) { closeBulkRemoveCrmModal = v; },
    get onBulkRemoveCrmQuadroChange() { return onBulkRemoveCrmQuadroChange; }, set onBulkRemoveCrmQuadroChange(v) { onBulkRemoveCrmQuadroChange = v; },
    get executeBulkRemoveFromCrm() { return executeBulkRemoveFromCrm; }, set executeBulkRemoveFromCrm(v) { executeBulkRemoveFromCrm = v; },
    get openBulkLinkCrmModal() { return openBulkLinkCrmModal; }, set openBulkLinkCrmModal(v) { openBulkLinkCrmModal = v; },
    get closeBulkLinkCrmModal() { return closeBulkLinkCrmModal; }, set closeBulkLinkCrmModal(v) { closeBulkLinkCrmModal = v; },
    get onBulkLinkCrmQuadroChange() { return onBulkLinkCrmQuadroChange; }, set onBulkLinkCrmQuadroChange(v) { onBulkLinkCrmQuadroChange = v; },
    get executeBulkLinkCrm() { return executeBulkLinkCrm; }, set executeBulkLinkCrm(v) { executeBulkLinkCrm = v; },
    get renderTable() { return renderTable; }, set renderTable(v) { renderTable = v; },
    get escapeHtml() { return escapeHtml; }, set escapeHtml(v) { escapeHtml = v; },
    get toggleRowMenu() { return toggleRowMenu; }, set toggleRowMenu(v) { toggleRowMenu = v; },
    get closeRowMenu() { return closeRowMenu; }, set closeRowMenu(v) { closeRowMenu = v; },
    get handleEdit() { return handleEdit; }, set handleEdit(v) { handleEdit = v; },
    get normalizePhoneForWhatsappVerify() { return normalizePhoneForWhatsappVerify; }, set normalizePhoneForWhatsappVerify(v) { normalizePhoneForWhatsappVerify = v; },
    get isConexaoApiOficialContato() { return isConexaoApiOficialContato; }, set isConexaoApiOficialContato(v) { isConexaoApiOficialContato = v; },
    get getConnectedConexaoForVerify() { return getConnectedConexaoForVerify; }, set getConnectedConexaoForVerify(v) { getConnectedConexaoForVerify = v; },
    get verifyWhatsappNumberForContato() { return verifyWhatsappNumberForContato; }, set verifyWhatsappNumberForContato(v) { verifyWhatsappNumberForContato = v; },
    get handleVerifyContact() { return handleVerifyContact; }, set handleVerifyContact(v) { handleVerifyContact = v; },
    get openDeleteContactModal() { return openDeleteContactModal; }, set openDeleteContactModal(v) { openDeleteContactModal = v; },
    get closeDeleteContactModal() { return closeDeleteContactModal; }, set closeDeleteContactModal(v) { closeDeleteContactModal = v; },
    get handleDelete() { return handleDelete; }, set handleDelete(v) { handleDelete = v; },
    get setContactsExportMessage() { return setContactsExportMessage; }, set setContactsExportMessage(v) { setContactsExportMessage = v; },
    get csvEscapeCell() { return csvEscapeCell; }, set csvEscapeCell(v) { csvEscapeCell = v; },
    get downloadContactsCsvFile() { return downloadContactsCsvFile; }, set downloadContactsCsvFile(v) { downloadContactsCsvFile = v; },
    get formatContactCreatedAtForCsv() { return formatContactCreatedAtForCsv; }, set formatContactCreatedAtForCsv(v) { formatContactCreatedAtForCsv = v; },
    get getContactTelefoneForExport() { return getContactTelefoneForExport; }, set getContactTelefoneForExport(v) { getContactTelefoneForExport = v; },
    get executeBulkExportContacts() { return executeBulkExportContacts; }, set executeBulkExportContacts(v) { executeBulkExportContacts = v; },
    get executeDeleteContact() { return executeDeleteContact; }, set executeDeleteContact(v) { executeDeleteContact = v; },
    get renderPagination() { return renderPagination; }, set renderPagination(v) { renderPagination = v; },
    get updateKPIs() { return updateKPIs; }, set updateKPIs(v) { updateKPIs = v; },
    get handleCsvImport() { return handleCsvImport; }, set handleCsvImport(v) { handleCsvImport = v; },
    get parseCsvText() { return parseCsvText; }, set parseCsvText(v) { parseCsvText = v; },
    get detectCsvSeparator() { return detectCsvSeparator; }, set detectCsvSeparator(v) { detectCsvSeparator = v; },
    get parseCsvLine() { return parseCsvLine; }, set parseCsvLine(v) { parseCsvLine = v; },
    get loadCsvImportCustomFields() { return loadCsvImportCustomFields; }, set loadCsvImportCustomFields(v) { loadCsvImportCustomFields = v; },
    get openCsvImportModal() { return openCsvImportModal; }, set openCsvImportModal(v) { openCsvImportModal = v; },
    get closeCsvImportModal() { return closeCsvImportModal; }, set closeCsvImportModal(v) { closeCsvImportModal = v; },
    get onCsvMappingChange() { return onCsvMappingChange; }, set onCsvMappingChange(v) { onCsvMappingChange = v; },
    get updateCsvImportConfirmState() { return updateCsvImportConfirmState; }, set updateCsvImportConfirmState(v) { updateCsvImportConfirmState = v; },
    get renderCsvImportSelectedEtiquetas() { return renderCsvImportSelectedEtiquetas; }, set renderCsvImportSelectedEtiquetas(v) { renderCsvImportSelectedEtiquetas = v; },
    get renderCsvImportEtiquetaResults() { return renderCsvImportEtiquetaResults; }, set renderCsvImportEtiquetaResults(v) { renderCsvImportEtiquetaResults = v; },
    get ensureCsvImportEtiquetasLoaded() { return ensureCsvImportEtiquetasLoaded; }, set ensureCsvImportEtiquetasLoaded(v) { ensureCsvImportEtiquetasLoaded = v; },
    get createCsvImportEtiquetaFromInput() { return createCsvImportEtiquetaFromInput; }, set createCsvImportEtiquetaFromInput(v) { createCsvImportEtiquetaFromInput = v; },
    get goCsvImportToStep2() { return goCsvImportToStep2; }, set goCsvImportToStep2(v) { goCsvImportToStep2 = v; },
    get goCsvImportToStep1() { return goCsvImportToStep1; }, set goCsvImportToStep1(v) { goCsvImportToStep1 = v; },
    get resetCsvImportCancelState() { return resetCsvImportCancelState; }, set resetCsvImportCancelState(v) { resetCsvImportCancelState = v; },
    get requestCsvImportCancel() { return requestCsvImportCancel; }, set requestCsvImportCancel(v) { requestCsvImportCancel = v; },
    get throwIfCsvImportCancelled() { return throwIfCsvImportCancelled; }, set throwIfCsvImportCancelled(v) { throwIfCsvImportCancelled = v; },
    get isCsvImportCancelledError() { return isCsvImportCancelledError; }, set isCsvImportCancelledError(v) { isCsvImportCancelledError = v; },
    get setCsvImportProgressButtonsState() { return setCsvImportProgressButtonsState; }, set setCsvImportProgressButtonsState(v) { setCsvImportProgressButtonsState = v; },
    get openCsvImportProgressModal() { return openCsvImportProgressModal; }, set openCsvImportProgressModal(v) { openCsvImportProgressModal = v; },
    get updateCsvImportProgress() { return updateCsvImportProgress; }, set updateCsvImportProgress(v) { updateCsvImportProgress = v; },
    get setCsvImportProgressMessage() { return setCsvImportProgressMessage; }, set setCsvImportProgressMessage(v) { setCsvImportProgressMessage = v; },
    get closeCsvImportProgressModal() { return closeCsvImportProgressModal; }, set closeCsvImportProgressModal(v) { closeCsvImportProgressModal = v; },
    get importCsvContactsWithEtiquetas() { return importCsvContactsWithEtiquetas; }, set importCsvContactsWithEtiquetas(v) { importCsvContactsWithEtiquetas = v; },
    get showCsvImportMessage() { return showCsvImportMessage; }, set showCsvImportMessage(v) { showCsvImportMessage = v; },
    get showSyncGroupsMessage() { return showSyncGroupsMessage; }, set showSyncGroupsMessage(v) { showSyncGroupsMessage = v; },
    get resetSyncGroupsData() { return resetSyncGroupsData; }, set resetSyncGroupsData(v) { resetSyncGroupsData = v; },
    get chamarAgenteNoWhatsapp() { return chamarAgenteNoWhatsapp; }, set chamarAgenteNoWhatsapp(v) { chamarAgenteNoWhatsapp = v; },
    get closeSyncGroupsModal() { return closeSyncGroupsModal; }, set closeSyncGroupsModal(v) { closeSyncGroupsModal = v; },
    get openSyncGroupsModal() { return openSyncGroupsModal; }, set openSyncGroupsModal(v) { openSyncGroupsModal = v; },
    get normalizeSyncPhone() { return normalizeSyncPhone; }, set normalizeSyncPhone(v) { normalizeSyncPhone = v; },
    get compareSyncPhones() { return compareSyncPhones; }, set compareSyncPhones(v) { compareSyncPhones = v; },
    get getInstancePhoneFromConnection() { return getInstancePhoneFromConnection; }, set getInstancePhoneFromConnection(v) { getInstancePhoneFromConnection = v; },
    get loadSyncGroupsConnections() { return loadSyncGroupsConnections; }, set loadSyncGroupsConnections(v) { loadSyncGroupsConnections = v; },
    get setSyncGroupsFetchLoading() { return setSyncGroupsFetchLoading; }, set setSyncGroupsFetchLoading(v) { setSyncGroupsFetchLoading = v; },
    get setSyncGroupsSaveLoading() { return setSyncGroupsSaveLoading; }, set setSyncGroupsSaveLoading(v) { setSyncGroupsSaveLoading = v; },
    get startSyncGroupsProgress() { return startSyncGroupsProgress; }, set startSyncGroupsProgress(v) { startSyncGroupsProgress = v; },
    get stopSyncGroupsProgress() { return stopSyncGroupsProgress; }, set stopSyncGroupsProgress(v) { stopSyncGroupsProgress = v; },
    get updateSyncGroupsCountAndSave() { return updateSyncGroupsCountAndSave; }, set updateSyncGroupsCountAndSave(v) { updateSyncGroupsCountAndSave = v; },
    get renderSyncGroupsList() { return renderSyncGroupsList; }, set renderSyncGroupsList(v) { renderSyncGroupsList = v; },
    get filterSyncGroupsBySearch() { return filterSyncGroupsBySearch; }, set filterSyncGroupsBySearch(v) { filterSyncGroupsBySearch = v; },
    get fetchExistingGroupIds() { return fetchExistingGroupIds; }, set fetchExistingGroupIds(v) { fetchExistingGroupIds = v; },
    get fetchWhatsappGroupsForSync() { return fetchWhatsappGroupsForSync; }, set fetchWhatsappGroupsForSync(v) { fetchWhatsappGroupsForSync = v; },
    get saveSyncedGroupsAsContacts() { return saveSyncedGroupsAsContacts; }, set saveSyncedGroupsAsContacts(v) { saveSyncedGroupsAsContacts = v; },
    get logout() { return logout; }, set logout(v) { logout = v; },
    get initDarkMode() { return initDarkMode; }, set initDarkMode(v) { initDarkMode = v; },
    get carregarVersao() { return carregarVersao; }, set carregarVersao(v) { carregarVersao = v; },
    get checkAdmin() { return checkAdmin; }, set checkAdmin(v) { checkAdmin = v; },
    get toggleMobileMenu() { return toggleMobileMenu; }, set toggleMobileMenu(v) { toggleMobileMenu = v; },
    get closeMobileMenu() { return closeMobileMenu; }, set closeMobileMenu(v) { closeMobileMenu = v; },
    get initMenuOcultar() { return initMenuOcultar; }, set initMenuOcultar(v) { initMenuOcultar = v; },
    get clearMenuOcultarCache() { return clearMenuOcultarCache; }, set clearMenuOcultarCache(v) { clearMenuOcultarCache = v; },
    get setPullWhatsAppMessage() { return setPullWhatsAppMessage; }, set setPullWhatsAppMessage(v) { setPullWhatsAppMessage = v; },
    get setPullButtonLoading() { return setPullButtonLoading; }, set setPullButtonLoading(v) { setPullButtonLoading = v; },
    get openPullWhatsAppModal() { return openPullWhatsAppModal; }, set openPullWhatsAppModal(v) { openPullWhatsAppModal = v; },
    get renderPullWhatsAppEtiquetaResults() { return renderPullWhatsAppEtiquetaResults; }, set renderPullWhatsAppEtiquetaResults(v) { renderPullWhatsAppEtiquetaResults = v; },
    get togglePullWhatsAppEtiqueta() { return togglePullWhatsAppEtiqueta; }, set togglePullWhatsAppEtiqueta(v) { togglePullWhatsAppEtiqueta = v; },
    get openPullWhatsAppEtiquetasModal() { return openPullWhatsAppEtiquetasModal; }, set openPullWhatsAppEtiquetasModal(v) { openPullWhatsAppEtiquetasModal = v; },
    get closePullWhatsAppEtiquetasModal() { return closePullWhatsAppEtiquetasModal; }, set closePullWhatsAppEtiquetasModal(v) { closePullWhatsAppEtiquetasModal = v; },
    get createPullWhatsAppEtiquetaFromInput() { return createPullWhatsAppEtiquetaFromInput; }, set createPullWhatsAppEtiquetaFromInput(v) { createPullWhatsAppEtiquetaFromInput = v; },
    get updatePullWhatsAppProgress() { return updatePullWhatsAppProgress; }, set updatePullWhatsAppProgress(v) { updatePullWhatsAppProgress = v; },
    get closePullWhatsAppProgressModal() { return closePullWhatsAppProgressModal; }, set closePullWhatsAppProgressModal(v) { closePullWhatsAppProgressModal = v; },
    get closePullWhatsAppModal() { return closePullWhatsAppModal; }, set closePullWhatsAppModal(v) { closePullWhatsAppModal = v; },
    get loadPullWhatsappConnections() { return loadPullWhatsappConnections; }, set loadPullWhatsappConnections(v) { loadPullWhatsappConnections = v; },
    get verificarPullConnectionComTimeout() { return verificarPullConnectionComTimeout; }, set verificarPullConnectionComTimeout(v) { verificarPullConnectionComTimeout = v; },
    get renderPullConnectionsDropdown() { return renderPullConnectionsDropdown; }, set renderPullConnectionsDropdown(v) { renderPullConnectionsDropdown = v; },
    get onPullConnectionSelect() { return onPullConnectionSelect; }, set onPullConnectionSelect(v) { onPullConnectionSelect = v; },
    get renderWhatsAppContactsList() { return renderWhatsAppContactsList; }, set renderWhatsAppContactsList(v) { renderWhatsAppContactsList = v; },
    get toggleWhatsAppContact() { return toggleWhatsAppContact; }, set toggleWhatsAppContact(v) { toggleWhatsAppContact = v; },
    get selectAllWhatsAppContacts() { return selectAllWhatsAppContacts; }, set selectAllWhatsAppContacts(v) { selectAllWhatsAppContacts = v; },
    get updateWhatsAppContactsCount() { return updateWhatsAppContactsCount; }, set updateWhatsAppContactsCount(v) { updateWhatsAppContactsCount = v; },
    get filterWhatsAppContacts() { return filterWhatsAppContacts; }, set filterWhatsAppContacts(v) { filterWhatsAppContacts = v; },
    get formatWhatsAppPhone() { return formatWhatsAppPhone; }, set formatWhatsAppPhone(v) { formatWhatsAppPhone = v; },
    get handlePullWhatsAppSubmit() { return handlePullWhatsAppSubmit; }, set handlePullWhatsAppSubmit(v) { handlePullWhatsAppSubmit = v; },
    get saveSelectedWhatsAppContacts() { return saveSelectedWhatsAppContacts; }, set saveSelectedWhatsAppContacts(v) { saveSelectedWhatsAppContacts = v; },
});
const CHAT_PAGE_URL = '__HUB_BACK_URL__/chat';

let allContacts = [];
let allEtiquetas = {};
let filteredContacts = [];
/** contatoId (number) -> lista de { q: quadroId, e: etapaQuadroId } por card em SAAS_Cards_Quadros */
let contactCrmCardsByContact = new Map();
let currentPage = 1;
const contactsPerPage = 20;
let totalContactsCount = 0;
let totalContatosOnlyCount = 0;
let totalGroupsOnlyCount = 0;
let totalNew7dCount = 0;
let totalPrevious7dCount = 0;
let contactsPageLoading = false;
let currentContaIdForContacts = null;
let contactsLastLoadedPage = 0;
let contactsFullyLoaded = false;
let etiquetaTotalCounts = {};
let filteredTotalCount = 0;
let filteredServerMode = false;
let filteredContatosOnlyCount = 0;
let filteredGroupsOnlyCount = 0;
let etiquetaEditId = null;
let editContactId = null;
let deleteContactPendingId = null;
let contactDetailId = null;
let modalCampoValorRowId = null;
const bulkSelectedContactIds = new Set();

/** IDs de contato no Set sempre como number (evita falha has() com string vs number do Supabase). */
function normBulkContactId(id) {
    if (id == null || id === '') return null;
    const n = typeof id === 'bigint' ? Number(id) : Number(id);
    if (!Number.isFinite(n) || n <= 0) return null;
    return n;
}

/** Contato na lista carregada ou no resultado filtrado (busca/filtros no servidor). */
function findContactById(id) {
    const key = normBulkContactId(id);
    if (key == null) return null;
    let c = allContacts.find(x => normBulkContactId(x.id) === key);
    if (c) return c;
    return filteredContacts.find(x => normBulkContactId(x.id) === key) || null;
}

function removeContactFromLocalLists(id) {
    const key = normBulkContactId(id);
    if (key == null) return;
    allContacts = allContacts.filter(function (x) { return normBulkContactId(x.id) !== key; });
    filteredContacts = filteredContacts.filter(function (x) { return normBulkContactId(x.id) !== key; });
}

function upsertContactInLocalLists(contact) {
    if (!contact) return;
    const key = normBulkContactId(contact.id);
    if (key == null) return;
    let foundAll = false;
    allContacts = allContacts.map(function (x) {
        if (normBulkContactId(x.id) === key) { foundAll = true; return contact; }
        return x;
    });
    if (!foundAll) allContacts.unshift(contact);
    let foundFiltered = false;
    filteredContacts = filteredContacts.map(function (x) {
        if (normBulkContactId(x.id) === key) { foundFiltered = true; return contact; }
        return x;
    });
}

async function fetchContactRowById(contaId, contactId) {
    if (!contaId || !window.supabase || contactId == null) return null;
    const { data, error } = await window.supabase
        .from('SAAS_Contatos')
        .select('id, nome, telefone, email, created_at, variaveis, tipo, lid, fotoPerfil, validado')
        .eq('contaId', contaId)
        .eq('id', contactId)
        .maybeSingle();
    if (error || !data) return null;
    const { mapped } = await enrichContactsFromRows(contaId, [data]);
    return mapped[0] || null;
}

async function refreshUiAfterContactVerifyMerge(contaId, keepId, removeId, detailShouldFollow) {
    removeContactFromLocalLists(removeId);
    const kept = await fetchContactRowById(contaId, keepId);
    if (kept) upsertContactInLocalLists(kept);
    await loadContacts();
    renderTable();
    if (detailShouldFollow) {
        await openContactDetailModal(keepId);
    }
}

async function persistValidatedContactPhone(contaId, contatoId, verifiedJid, options) {
    const opts = options || {};
    const refreshDetail = opts.refreshDetail === true;
    let finalId = Number(contatoId);

    async function mergeWithDuplicate(dupId) {
        const pair = await resolveContatoMergePair(contaId, dupId, finalId);
        finalId = await mergeContatosDuplicados(contaId, pair.keepId, pair.removeId, { telefone: verifiedJid, validado: true });
        if (opts.skipUiRefresh) {
            removeContactFromLocalLists(pair.removeId);
            const kept = await fetchContactRowById(contaId, finalId);
            if (kept) upsertContactInLocalLists(kept);
        } else {
            await refreshUiAfterContactVerifyMerge(contaId, finalId, pair.removeId, refreshDetail);
        }
        return { keepId: finalId, merged: true, removeId: pair.removeId };
    }

    const duplicado = await findExistingContactByPhone(contaId, verifiedJid, finalId);
    if (duplicado?.id && Number(duplicado.id) !== finalId) {
        return mergeWithDuplicate(duplicado.id);
    }

    const { error } = await window.supabase
        .from('SAAS_Contatos')
        .update({ telefone: verifiedJid, validado: true })
        .eq('id', finalId)
        .eq('contaId', contaId);
    if (error) {
        const errMsg = String(error.message || '');
        if (error.code === '23505' || errMsg.includes('Contato duplicado')) {
            const dup = await findExistingContactByPhone(contaId, verifiedJid, finalId);
            if (dup?.id) return mergeWithDuplicate(dup.id);
        }
        throw error;
    }

    const local = findContactById(finalId);
    if (local) {
        local.telefone = verifiedJid;
        local.validado = true;
        upsertContactInLocalLists(local);
    } else {
        const kept = await fetchContactRowById(contaId, finalId);
        if (kept) upsertContactInLocalLists(kept);
    }
    return { keepId: finalId, merged: false };
}

async function ensureContactValidatedForChat(contaId, contatoId) {
    let c = findContactById(contatoId);
    if (!c) c = await fetchContactRowById(contaId, contatoId);
    if (!c || c.tipo === 'grupo') {
        return { ok: false, message: 'Conversar está disponível apenas para contatos individuais.' };
    }
    const telefoneRaw = (c.telefone || '').trim();
    if (!telefoneRaw) {
        return { ok: false, message: 'Contato sem telefone. Edite o contato antes de abrir o chat.' };
    }
    if (c.validado === true) {
        return {
            ok: true,
            contatoId: Number(c.id),
            telefoneRaw,
            nomeConversa: (c.nome || '').trim() || null
        };
    }

    showToast('Verificando número no WhatsApp...', 'info');
    const verification = await verifyWhatsappNumberForContato(telefoneRaw);
    if (!verification.ok) {
        if (verification.reason === 'not_whatsapp' || verification.reason === 'invalid_phone' || verification.reason === 'bad_response') {
            return { ok: false, message: 'Não é possível iniciar a conversa pois o contato não é válido.' };
        }
        return {
            ok: false,
            message: verification.message,
            toastType: (verification.reason === 'no_connection' || verification.reason === 'api_oficial_only') ? 'info' : 'error'
        };
    }

    try {
        const detailWasOpen = contactDetailId != null;
        const result = await persistValidatedContactPhone(contaId, contatoId, verification.jid, {
            refreshDetail: detailWasOpen,
            skipUiRefresh: true
        });
        if (detailWasOpen) {
            await openContactDetailModal(result.keepId);
        }
        const kept = await fetchContactRowById(contaId, result.keepId);
        return {
            ok: true,
            contatoId: result.keepId,
            telefoneRaw: (kept && kept.telefone) ? kept.telefone : verification.jid,
            nomeConversa: kept ? ((kept.nome || '').trim() || null) : ((c.nome || '').trim() || null),
            merged: result.merged === true
        };
    } catch (e) {
        return { ok: false, message: 'Não foi possível validar o contato: ' + ((e && e.message) || 'erro') };
    }
}

let bulkCampoTargetIds = null;
let bulkDeleteLockedIds = [];
let bulkRemoveCrmLockedIds = [];
let bulkLinkCrmLockedIds = [];
let pendingChatContext = null;
let syncGroupsConnections = [];
let syncGroupsSelectedConnection = null;
let syncGroupsAll = [];
let syncGroupsFiltered = [];
let syncGroupsProgressTimer = null;
let pullWhatsappConnections = [];
let pullConnectionsCheckRun = 0;
let pullConnectionsAbortControllers = [];
let pullWhatsAppSelectedEtiquetaIds = [];
let whatsappContacts = [];
let allWhatsAppContacts = [];
let csvImportRawRows = [];
let csvImportHeaders = [];
let csvImportMapping = {};
let csvImportCustomFields = [];
let csvImportSelectedEtiquetaIds = [];

function isBooleanLikeValue(value) {
    const v = String(value || '').trim().toLowerCase();
    if (!v) return true;
    return ['true', 'false', '1', '0', 'sim', 'não', 'não', 'yes', 'no', 'y', 'n'].includes(v);
}

function isNumberLikeValue(value) {
    const v = String(value || '').trim();
    if (!v) return true;
    const normalized = v.replace(/\s+/g, '').replace(/\./g, '').replace(',', '.');
    if (!/^[-+]?\d+(\.\d+)?$/.test(normalized)) return false;
    return Number.isFinite(Number(normalized));
}

function isDateLikeValue(value) {
    const v = String(value || '').trim();
    if (!v) return true;
    const iso = /^(\d{4})-(\d{2})-(\d{2})$/;
    const br = /^(\d{2})\/(\d{2})\/(\d{4})$/;
    let y; let m; let d;
    if (iso.test(v)) {
        const parts = v.match(iso);
        y = Number(parts[1]); m = Number(parts[2]); d = Number(parts[3]);
    } else if (br.test(v)) {
        const parts = v.match(br);
        d = Number(parts[1]); m = Number(parts[2]); y = Number(parts[3]);
    } else {
        return false;
    }
    const dt = new Date(y, m - 1, d);
    return dt.getFullYear() === y && dt.getMonth() === (m - 1) && dt.getDate() === d;
}

function isSampleCompatibleWithFieldType(sampleValue, fieldType) {
    const type = String(fieldType || 'texto').toLowerCase();
    if (!String(sampleValue || '').trim()) return true;
    if (type === 'texto') return true;
    if (type === 'número' || type === 'numero') return isNumberLikeValue(sampleValue);
    if (type === 'data') return isDateLikeValue(sampleValue);
    if (type === 'boolean') return isBooleanLikeValue(sampleValue);
    return true;
}

// Converte o valor da planilha para o formato que a tela do contato grava em
// SAAS_Valores_Campos_Personalizados (boolean: true/false; número: 1234.56; data: AAAA-MM-DD).
// Retorna null quando o valor não serve para o tipo do campo.
function normalizeCsvCustomFieldValue(value, fieldType) {
    const v = String(value == null ? '' : value).trim();
    if (!v) return null;
    const type = String(fieldType || 'texto').toLowerCase();
    if (type === 'boolean') {
        const b = v.toLowerCase();
        if (['true', '1', 'sim', 'yes', 'y', 's'].includes(b)) return 'true';
        if (['false', '0', 'não', 'nao', 'no', 'n'].includes(b)) return 'false';
        return null;
    }
    if (type === 'número' || type === 'numero') {
        let n = v.replace(/\s+/g, '');
        if (n.includes(',')) n = n.replace(/\./g, '').replace(',', '.');
        else if (/^[-+]?\d{1,3}(\.\d{3})+$/.test(n)) n = n.replace(/\./g, '');
        if (!/^[-+]?\d+(\.\d+)?$/.test(n) || !Number.isFinite(Number(n))) return null;
        return String(Number(n));
    }
    if (type === 'data') {
        if (!isDateLikeValue(v)) return null;
        const br = v.match(/^(\d{2})\/(\d{2})\/(\d{4})$/);
        return br ? (br[3] + '-' + br[2] + '-' + br[1]) : v;
    }
    return v;
}

function updateCsvImportStats() {
    const totalCols = csvImportHeaders.length;
    const mappedCount = Object.keys(csvImportMapping).length;
    const hasPhone = Object.values(csvImportMapping).some(m => m.type === 'telefone');
    const colsEl = document.getElementById('csvImportStatsColumns');
    const mappedEl = document.getElementById('csvImportStatsMapped');
    const phoneEl = document.getElementById('csvImportStatsPhone');
    if (colsEl) colsEl.textContent = totalCols + ' colunas no CSV';
    if (mappedEl) mappedEl.textContent = mappedCount + ' colunas mapeadas';
    if (phoneEl) {
        phoneEl.textContent = hasPhone ? 'Telefone mapeado' : 'Telefone não mapeado';
        phoneEl.className = 'csv-import-stat-chip ' + (hasPhone ? 'ok' : 'warn');
    }
}

function getCookie(name) {
    const value = `; ${document.cookie}`;
    const parts = value.split(`; ${name}=`);
    if (parts.length === 2) return parts.pop().split(';').shift();
    return null;
}

function setCookie(name, value, days) {
    const d = new Date();
    d.setTime(d.getTime() + (days * 24 * 60 * 60 * 1000));
    document.cookie = `${name}=${value};expires=${d.toUTCString()};path=/`;
}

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
                    if (usuarioData?.SAAS_Contas?.status === false) {
                        logoutAndRedirectAcessoBloqueado();
                        throw new Error('STATUS_BLOQUEADO');
                    }
                    contaId = usuarioData.contaId;
                    setCookie('userId', contaId, 7);
                }
            }
        } catch (e) {
            if (e.message === 'STATUS_BLOQUEADO') throw e;
            console.error('Erro obterUserIdComStatus:', e);
        }
    }
    if (!contaId) {
        const c = getCookie('userId');
        if (c && /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(c)) contaId = c;
    }
    return contaId;
}

const PLANO_CONTATOS_ILIMITADO = 999999999999;

/** Cota de contatos do plano (vw_Contas_Com_Plano). */
async function fetchContatosPlanoQuota(contaId) {
    const empty = { total: 0, limit: null, available: null, hasLimit: false };
    if (!contaId) return empty;
    const { data: planoData, error } = await window.supabase
        .from('vw_Contas_Com_Plano')
        .select('total_contatos, plano_qntContatos')
        .eq('id', contaId)
        .maybeSingle();
    if (error || !planoData) return empty;
    const total = Number(planoData.total_contatos) || 0;
    const limitRaw = planoData.plano_qntContatos;
    if (limitRaw == null) return { total, limit: null, available: null, hasLimit: false };
    const limit = Number(limitRaw);
    if (!Number.isFinite(limit) || limit >= PLANO_CONTATOS_ILIMITADO) {
        return { total, limit, available: null, hasLimit: false };
    }
    return { total, limit, available: Math.max(0, limit - total), hasLimit: true };
}

/** Quantos novos contatos podem ser criados sem ultrapassar o plano. */
function applyContatosPlanoCap(quota, countToAdd) {
    const n = Math.max(0, Number(countToAdd) || 0);
    if (!n) return { allowed: 0, skippedByLimit: 0 };
    if (!quota || !quota.hasLimit) return { allowed: n, skippedByLimit: 0 };
    const allowed = Math.min(n, quota.available);
    return { allowed, skippedByLimit: n - allowed };
}

function mensagemContatosLimitePlano(skippedCount) {
    const n = Number(skippedCount) || 0;
    if (n > 0) {
        return n + ' contato(s) não foram importados por conta do limite de contatos do seu plano. Verifique em Configurações.';
    }
    return 'Limite de contatos atingido. Verifique seu plano em Configurações.';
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
    } catch (e) {
        if (e.message === 'STATUS_BLOQUEADO') return null;
        throw e;
    }
    if (!contaId) {
        window.location.replace('__HUB_BACK_URL__/login');
        return null;
    }
    return contaId;
}

function logoutAndRedirectAcessoBloqueado() {
    document.cookie = 'userId=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;';
    if (typeof clearMenuOcultarCache === 'function') clearMenuOcultarCache();
    sessionStorage.clear(); localStorage.clear();
    window.location.replace('__HUB_BACK_URL__/acesso-bloqueado');
    if (window.supabase) window.supabase.auth.signOut().catch(() => {});
}

function navigateToPage(url) { window.location.href = url; }

/** Abre crm-etapas no quadro do card e dispara o deep link ?cardId= (modal do card). */
function openContactDetailCardInCrmEtapas(quadroId, cardId) {
    if (quadroId == null || cardId == null) return;
    const q = Number(quadroId);
    const c = Number(cardId);
    if (!Number.isFinite(q) || !Number.isFinite(c)) {
        showToast('Não foi possível abrir o card no CRM.', 'error');
        return;
    }
    const url = '__HUB_BACK_URL__/crm-etapas?quadroId=' + encodeURIComponent(String(q)) + '&cardId=' + encodeURIComponent(String(c));
    window.location.assign(url);
}
window.openContactDetailCardInCrmEtapas = openContactDetailCardInCrmEtapas;

function bindContactDetailCrmOpenButtons(root) {
    if (!root) return;
    root.querySelectorAll('.contact-detail-crm-open-etapas').forEach(function (btn) {
        if (btn.dataset.crmOpenBound === '1') return;
        btn.dataset.crmOpenBound = '1';
        btn.addEventListener('click', function (e) {
            e.preventDefault();
            e.stopPropagation();
            openContactDetailCardInCrmEtapas(btn.getAttribute('data-quadro-id'), btn.getAttribute('data-card-id'));
        });
    });
}

function openAddContactModal() {
    editContactId = null;
    selectedEtiquetaIds = [];
    document.getElementById('addContactModalTitle').textContent = 'Adicionar contato';
    document.getElementById('addContactNome').value = '';
    document.getElementById('addContactDDI').value = '55';
    document.getElementById('addContactPhone').value = '';
    document.getElementById('addContactEmail').value = '';
    setAddContactModalPhoneMode('national');
    populateEtiquetasDropdown();
    document.getElementById('addContactModal').classList.add('active');
}

function setAddContactModalPhoneMode(mode) {
    const ddiEl = document.getElementById('addContactDDI');
    const phoneEl = document.getElementById('addContactPhone');
    if (!ddiEl || !phoneEl) return;
    const isWhatsappId = mode === 'whatsapp_id';
    phoneEl.dataset.phoneMode = isWhatsappId ? 'whatsapp_id' : 'national';
    ddiEl.disabled = isWhatsappId;
    ddiEl.style.visibility = isWhatsappId ? 'hidden' : '';
    ddiEl.style.position = isWhatsappId ? 'absolute' : '';
    ddiEl.style.width = isWhatsappId ? '0' : '';
    ddiEl.style.padding = isWhatsappId ? '0' : '';
    ddiEl.style.border = isWhatsappId ? '0' : '';
    phoneEl.disabled = false;
    phoneEl.readOnly = false;
    phoneEl.placeholder = isWhatsappId ? 'ID do grupo WhatsApp' : '48 9999-9999 ou 48 99999-9999';
    if (isWhatsappId) phoneEl.removeAttribute('inputmode');
    else phoneEl.setAttribute('inputmode', 'numeric');
}

function formatPhoneNationalDisplay(digits) {
    let ph = String(digits || '').replace(/\D/g, '');
    if (ph.length > 2) ph = ph.slice(0, 2) + ' ' + ph.slice(2);
    if (ph.length > 8) ph = ph.slice(0, 8) + '-' + ph.slice(8, 12);
    return ph;
}

function buildContactTelefoneFromForm() {
    const phoneEl = document.getElementById('addContactPhone');
    const ddi = (document.getElementById('addContactDDI')?.value || '55').replace(/\D/g, '') || '55';
    if (phoneEl?.dataset.phoneMode === 'whatsapp_id') {
        const raw = (phoneEl.value || '').trim();
        if (!raw) return { ok: false, message: 'Informe o ID do grupo WhatsApp.' };
        return { ok: true, telefone: raw, isWhatsappId: true };
    }
    const phoneRaw = (phoneEl?.value || '').replace(/\D/g, '');
    if (!phoneRaw) return { ok: false, message: 'Informe o telefone.' };
    if (ddi === '55') {
        if (phoneRaw.length < 10 || phoneRaw.length > 11) {
            return { ok: false, message: 'Use DDD + número com 8 ou 9 dígitos (ex: 48 9999-9999).' };
        }
        const phoneNum = phoneRaw.slice(2);
        if (phoneNum.length < 8 || phoneNum.length > 9) {
            return { ok: false, message: 'Número inválido após o DDD.' };
        }
    } else if (phoneRaw.length < 8) {
        return { ok: false, message: 'Telefone inválido.' };
    }
    return { ok: true, telefone: ddi + phoneRaw, isWhatsappId: false };
}

function parsePhoneParts(tel) {
    if (!tel || typeof tel !== 'string') return { ddi: '55', ddd: '', phone: '' };
    const dig = tel.replace(/\D/g, '');
    const ddis = ['598','595','351','52','56','57','54','49','39','44','34','33','1','55'];
    let ddi = '55', rest = dig;
    for (const d of ddis) {
        if (dig.startsWith(d)) { ddi = d; rest = dig.slice(d.length); break; }
    }
    if (ddi === '55' && rest.length >= 11) return { ddi: '55', ddd: rest.slice(0,2), phone: rest.slice(2) };
    if (rest.length >= 9) return { ddi, ddd: rest.slice(0,2), phone: rest.slice(2) };
    return { ddi, ddd: '', phone: rest };
}

function isBrTelefoneFixoDigits(digits) {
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

function normalizeBrTelefoneParaSalvar(digits) {
    let phone = String(digits || '').replace(/\D/g, '');
    if (!phone || phone.length < 10) return null;
    if (phone.length === 10) phone = '55' + phone;
    if (phone.length === 12 && phone.startsWith('55') && !isBrTelefoneFixoDigits(phone)) {
        phone = phone.slice(0, 4) + '9' + phone.slice(4);
    }
    if (!phone.startsWith('55') || phone.length < 12) return null;
    return phone;
}

function buildTelefoneVariantes(telefone) {
    const base = (telefone || '').replace(/\D/g, '');
    if (!base) return [];
    const variantes = new Set([base]);
    if (base.startsWith('55')) {
        if (base.length === 12 && !isBrTelefoneFixoDigits(base)) {
            variantes.add(base.slice(0, 4) + '9' + base.slice(4));
        } else if (base.length === 13 && base[4] === '9') {
            const semNove = base.slice(0, 4) + base.slice(5);
            if (!isBrTelefoneFixoDigits(semNove)) variantes.add(semNove);
        }
    }
    return Array.from(variantes);
}

function normalizeTelefoneForCompare(telefone) {
    const raw = String(telefone || '').replace(/@s\.whatsapp\.net$/i, '').trim();
    return raw.replace(/\D/g, '');
}

function getTelefoneDbLookupValues(telefone) {
    const digits = normalizeTelefoneForCompare(telefone);
    const keys = new Set();
    const raw = String(telefone || '').trim();
    if (raw) keys.add(raw);
    if (!digits) return Array.from(keys);
    buildTelefoneVariantes(digits).forEach(function (v) {
        keys.add(v);
        keys.add(v + '@s.whatsapp.net');
    });
    return Array.from(keys);
}

async function fetchExistingContactPhones(contaId) {
    const { count, error: countError } = await window.supabase
        .from('SAAS_Contatos').select('id', { count: 'exact', head: true })
        .eq('contaId', contaId).eq('tipo', 'contato');
    if (countError) throw countError;
    const variants = new Set();
    const rawPhones = new Set();
    const PAGE_SIZE = 1000;
    const totalPages = Math.ceil(Number(count || 0) / PAGE_SIZE);
    for (let firstPage = 0; firstPage < totalPages; firstPage += 4) {
        const pages = Array.from({ length: Math.min(4, totalPages - firstPage) }, (_, index) => firstPage + index);
        const results = await Promise.all(pages.map(page => window.supabase
            .from('SAAS_Contatos').select('id, telefone')
            .eq('contaId', contaId).eq('tipo', 'contato')
            .order('id', { ascending: true })
            .range(page * PAGE_SIZE, (page + 1) * PAGE_SIZE - 1)));
        results.forEach(({ data, error }) => {
            if (error) throw error;
            (data || []).forEach(row => {
                const raw = String(row.telefone || '').trim();
                if (!raw) return;
                rawPhones.add(raw);
                buildTelefoneVariantes(normalizeTelefoneForCompare(raw)).forEach(value => variants.add(value));
            });
        });
    }
    return { variants, rawPhones };
}

function phonesAreEquivalent(telefoneA, telefoneB) {
    const setA = new Set(buildTelefoneVariantes(normalizeTelefoneForCompare(telefoneA)));
    if (!setA.size) return false;
    return buildTelefoneVariantes(normalizeTelefoneForCompare(telefoneB)).some(function (v) { return setA.has(v); });
}

async function findExistingContactByPhone(contaId, telefone, ignoreContactId = null) {
    const lookupValues = getTelefoneDbLookupValues(telefone);
    if (!contaId || !lookupValues.length) return null;

    let directQuery = window.supabase
        .from('SAAS_Contatos')
        .select('id, telefone, created_at')
        .eq('contaId', contaId)
        .eq('tipo', 'contato')
        .in('telefone', lookupValues)
        .order('created_at', { ascending: true })
        .order('id', { ascending: true })
        .limit(20);
    if (ignoreContactId != null) directQuery = directQuery.neq('id', ignoreContactId);
    const { data: directRows, error: directErr } = await directQuery;
    if (!directErr && directRows && directRows.length) {
        const targetVariantes = new Set(buildTelefoneVariantes(normalizeTelefoneForCompare(telefone)));
        for (const row of directRows) {
            const existingVariantes = buildTelefoneVariantes(normalizeTelefoneForCompare(row.telefone));
            if (existingVariantes.some(function (v) { return targetVariantes.has(v); })) {
                return { id: row.id, telefone: row.telefone, created_at: row.created_at };
            }
        }
        return { id: directRows[0].id, telefone: directRows[0].telefone, created_at: directRows[0].created_at };
    }

    let query = window.supabase
        .from('SAAS_Contatos')
        .select('id, telefone, created_at')
        .eq('contaId', contaId)
        .eq('tipo', 'contato')
        .order('id', { ascending: false })
        .limit(5000);
    if (ignoreContactId != null) query = query.neq('id', ignoreContactId);
    const { data, error } = await query;
    if (error) {
        console.warn('Falha ao verificar telefone duplicado:', error);
        return null;
    }
    const targetVariantes = new Set(buildTelefoneVariantes(normalizeTelefoneForCompare(telefone)));
    for (const row of (data || [])) {
        const existingVariantes = buildTelefoneVariantes(normalizeTelefoneForCompare(row.telefone));
        if (existingVariantes.some(function (v) { return targetVariantes.has(v); })) {
            return { id: row.id, telefone: row.telefone, created_at: row.created_at };
        }
    }
    return null;
}

async function resolveContatoMergePair(contaId, idA, idB) {
    const ids = [Number(idA), Number(idB)].filter(function (n) { return Number.isFinite(n) && n > 0; });
    if (ids.length < 2) return { keepId: idA, removeId: idB };
    const { data, error } = await window.supabase
        .from('SAAS_Contatos')
        .select('id, created_at')
        .eq('contaId', contaId)
        .in('id', ids);
    if (error || !data || data.length < 2) return { keepId: idA, removeId: idB };
    const rows = data.slice().sort(function (a, b) {
        const ta = a.created_at ? new Date(a.created_at).getTime() : 0;
        const tb = b.created_at ? new Date(b.created_at).getTime() : 0;
        if (ta !== tb) return ta - tb;
        return Number(a.id) - Number(b.id);
    });
    return { keepId: rows[0].id, removeId: rows[rows.length - 1].id };
}

async function mergeContatosDuplicados(contaId, keepId, removeId, patchKeep) {
    if (!contaId || !window.supabase || !keepId || !removeId || Number(keepId) === Number(removeId)) return keepId;
    const { data: rows, error: loadErr } = await window.supabase
        .from('SAAS_Contatos')
        .select('id, nome, telefone, email, fotoPerfil, variaveis, validado, created_at')
        .eq('contaId', contaId)
        .in('id', [keepId, removeId]);
    if (loadErr) throw loadErr;
    const keepRow = (rows || []).find(function (r) { return Number(r.id) === Number(keepId); });
    const removeRow = (rows || []).find(function (r) { return Number(r.id) === Number(removeId); });
    if (!keepRow || !removeRow) throw new Error('Contatos para mesclar não encontrados.');

    const keepVars = (keepRow.variaveis && typeof keepRow.variaveis === 'object') ? keepRow.variaveis : {};
    const removeVars = (removeRow.variaveis && typeof removeRow.variaveis === 'object') ? removeRow.variaveis : {};
    const patch = patchKeep || {};
    const mergedTelefone = patch.telefone || keepRow.telefone || removeRow.telefone;
    const updatePayloadBase = {
        nome: (keepRow.nome || '').trim() || removeRow.nome || null,
        email: (keepRow.email || '').trim() || removeRow.email || null,
        fotoPerfil: (keepRow.fotoPerfil || '').trim() || removeRow.fotoPerfil || null,
        validado: patch.validado === true || keepRow.validado === true || removeRow.validado === true,
        variaveis: Object.assign({}, removeVars, keepVars)
    };
    const { error: updBaseErr } = await window.supabase
        .from('SAAS_Contatos')
        .update(updatePayloadBase)
        .eq('id', keepId)
        .eq('contaId', contaId);
    if (updBaseErr) throw updBaseErr;

    const [{ data: etKeep }, { data: etRemove }] = await Promise.all([
        window.supabase.from('SAAS_Contatos_Etiquetas').select('etiquetaId').eq('contatoId', keepId).eq('contaId', contaId),
        window.supabase.from('SAAS_Contatos_Etiquetas').select('etiquetaId').eq('contatoId', removeId).eq('contaId', contaId)
    ]);
    const keepEtSet = new Set((etKeep || []).map(function (r) { return Number(r.etiquetaId); }));
    const etInsert = (etRemove || [])
        .map(function (r) { return Number(r.etiquetaId); })
        .filter(function (eid) { return Number.isFinite(eid) && !keepEtSet.has(eid); })
        .map(function (eid) { return { contatoId: keepId, etiquetaId: eid, contaId }; });
    if (etInsert.length) {
        const { error: etInsErr } = await window.supabase.from('SAAS_Contatos_Etiquetas').insert(etInsert);
        if (etInsErr && etInsErr.code !== '23505') throw etInsErr;
    }

    const [{ data: valsKeep }, { data: valsRemove }] = await Promise.all([
        window.supabase.from('SAAS_Valores_Campos_Personalizados').select('id, idCampo, valor').eq('idContato', keepId).eq('contaId', contaId),
        window.supabase.from('SAAS_Valores_Campos_Personalizados').select('id, idCampo, valor').eq('idContato', removeId).eq('contaId', contaId)
    ]);
    const keepCampoMap = new Map((valsKeep || []).map(function (v) { return [Number(v.idCampo), v]; }));
    for (const vr of (valsRemove || [])) {
        const campoId = Number(vr.idCampo);
        const vk = keepCampoMap.get(campoId);
        const vrVal = vr.valor == null ? '' : String(vr.valor).trim();
        const vkVal = vk && vk.valor != null ? String(vk.valor).trim() : '';
        if (!vk) {
            const { error: mvErr } = await window.supabase
                .from('SAAS_Valores_Campos_Personalizados')
                .update({ idContato: keepId })
                .eq('id', vr.id)
                .eq('contaId', contaId);
            if (mvErr) throw mvErr;
        } else if (!vkVal && vrVal) {
            const { error: fillErr } = await window.supabase
                .from('SAAS_Valores_Campos_Personalizados')
                .update({ valor: vr.valor })
                .eq('id', vk.id)
                .eq('contaId', contaId);
            if (fillErr) throw fillErr;
            await window.supabase.from('SAAS_Valores_Campos_Personalizados').delete().eq('id', vr.id).eq('contaId', contaId);
        } else {
            await window.supabase.from('SAAS_Valores_Campos_Personalizados').delete().eq('id', vr.id).eq('contaId', contaId);
        }
    }

    const [{ data: convKeep }, { data: convRemove }] = await Promise.all([
        window.supabase.from('SAAS_Conversas_Agentes').select('id, idConexao').eq('contatoId', keepId).eq('contaId', contaId),
        window.supabase.from('SAAS_Conversas_Agentes').select('id, idConexao').eq('contatoId', removeId).eq('contaId', contaId)
    ]);
    const keepConexoes = new Set((convKeep || []).map(function (c) { return Number(c.idConexao); }));
    for (const conv of (convRemove || [])) {
        const cx = Number(conv.idConexao);
        if (keepConexoes.has(cx)) {
            await window.supabase.from('SAAS_Conversas_Agentes').delete().eq('id', conv.id);
        } else {
            await window.supabase.from('SAAS_Conversas_Agentes').update({ contatoId: keepId, telefone: mergedTelefone }).eq('id', conv.id);
            keepConexoes.add(cx);
        }
    }

    const [{ data: cardsKeep }, { data: cardsRemove }] = await Promise.all([
        window.supabase.from('SAAS_Cards_Quadros').select('id, quadroId').eq('contatoId', keepId),
        window.supabase.from('SAAS_Cards_Quadros').select('id, quadroId').eq('contatoId', removeId)
    ]);
    const keepQuadros = new Set((cardsKeep || []).map(function (c) { return Number(c.quadroId); }));
    for (const card of (cardsRemove || [])) {
        const qid = Number(card.quadroId);
        if (keepQuadros.has(qid)) {
            await window.supabase.from('SAAS_Cards_Quadros').delete().eq('id', card.id);
        } else {
            await window.supabase.from('SAAS_Cards_Quadros').update({ contatoId: keepId }).eq('id', card.id);
            keepQuadros.add(qid);
        }
    }

    await window.supabase.from('SAAS_Contatos_Etiquetas').delete().eq('contatoId', removeId).eq('contaId', contaId);
    await window.supabase.from('SAAS_Valores_Campos_Personalizados').delete().eq('idContato', removeId).eq('contaId', contaId);
    const { error: delErr } = await window.supabase.from('SAAS_Contatos').delete().eq('id', removeId).eq('contaId', contaId);
    if (delErr) throw delErr;

    if (mergedTelefone) {
        const { error: telErr } = await window.supabase
            .from('SAAS_Contatos')
            .update({ telefone: mergedTelefone })
            .eq('id', keepId)
            .eq('contaId', contaId);
        if (telErr) throw telErr;
    }
    return keepId;
}

async function openExistingContactFromDuplicate(contatoId) {
    closeAddContactModal();
    await loadContacts();
    await openContactDetailModal(contatoId);
    showToast('Já existe esse contato para esta conta.', 'info');
}

function openEditContactFromDetail() {
    if (contactDetailId == null) return;
    openEditContactModal(contactDetailId);
}

function openEditContactModal(id) {
    closeRowMenu();
    const c = findContactById(id);
    if (!c) return;
    editContactId = id;
    document.getElementById('addContactModalTitle').textContent = 'Editar contato';
    document.getElementById('addContactNome').value = c.nome || '';
    const isGrupo = c.tipo === 'grupo';
    if (isGrupo) {
        setAddContactModalPhoneMode('whatsapp_id');
        document.getElementById('addContactPhone').value = c.variaveis?.whatsappId || '';
    } else {
        setAddContactModalPhoneMode('national');
        const parts = parsePhoneParts(c.telefone || '');
        document.getElementById('addContactDDI').value = parts.ddi;
        document.getElementById('addContactPhone').value = formatPhoneNationalDisplay((parts.ddd + parts.phone).replace(/\D/g, ''));
    }
    document.getElementById('addContactEmail').value = c.email || '';
    selectedEtiquetaIds = (c.etiquetaIds || []).map(eid => String(eid));
    populateEtiquetasDropdown();
    document.getElementById('addContactModal').classList.add('active');
}

function closeAddContactModal() {
    document.getElementById('addContactModal').classList.remove('active');
    editContactId = null;
}

document.getElementById('addContactModal')?.addEventListener('click', function(e) {
    if (e.target === this) closeAddContactModal();
});
document.addEventListener('keydown', function(e) {
    if (e.key !== 'Escape') return;
    if (document.getElementById('chatConnectionModal')?.classList.contains('active')) closeChatConnectionModal();
    else if (document.getElementById('addContactModal')?.classList.contains('active')) closeAddContactModal();
    else if (document.getElementById('contactDetailModal')?.classList.contains('active')) closeContactDetailModal();
    else if (document.getElementById('deleteContactModal')?.classList.contains('active')) closeDeleteContactModal();
    else if (document.getElementById('etiquetaModal')?.classList.contains('active')) closeEtiquetaModal();
});

let selectedEtiquetaIds = [];

function populateEtiquetasDropdown() {
    const dropdown = document.getElementById('etiquetasMultiselectDropdown');
    const tagsContainer = document.getElementById('etiquetasMultiselectTags');
    const placeholder = document.getElementById('etiquetasMultiselectPlaceholder');
    const entries = Object.entries(allEtiquetas);
    dropdown.innerHTML = entries.map(([id, obj]) => {
        const nome = typeof obj === 'object' ? obj.nome : obj;
        const cor = typeof obj === 'object' && obj.cor ? obj.cor : '#6b7280';
        const isHex = /^#[0-9a-fA-F]{6}$/.test(cor);
        const bg = isHex ? cor + '25' : 'rgba(107,114,128,0.2)';
        const selected = selectedEtiquetaIds.includes(String(id));
        return `<span class="etiquetas-multiselect-option ${selected ? 'selected' : ''}" data-id="${id}" style="background:${bg};color:${cor};border-color:${cor}" onclick="toggleEtiquetaSelection('${id}')">${escapeHtml(nome)}</span>`;
    }).join('');
    renderEtiquetasSelectedTags();
}

function renderEtiquetasSelectedTags() {
    const tagsContainer = document.getElementById('etiquetasMultiselectTags');
    const placeholder = document.getElementById('etiquetasMultiselectPlaceholder');
    placeholder.style.display = selectedEtiquetaIds.length ? 'none' : 'inline';
    tagsContainer.innerHTML = selectedEtiquetaIds.map(id => {
        const obj = allEtiquetas[id];
        const nome = obj && (typeof obj === 'object' ? obj.nome : obj) || '?';
        const cor = obj && typeof obj === 'object' && obj.cor ? obj.cor : '#6b7280';
        const isHex = /^#[0-9a-fA-F]{6}$/.test(cor);
        const bg = isHex ? cor + '25' : 'rgba(107,114,128,0.2)';
        return `<span class="etiqueta-tag" style="background:${bg};color:${cor}">${escapeHtml(nome)}</span>`;
    }).join('');
}

function toggleEtiquetaSelection(id) {
    const idx = selectedEtiquetaIds.indexOf(String(id));
    if (idx >= 0) selectedEtiquetaIds.splice(idx, 1);
    else selectedEtiquetaIds.push(String(id));
    populateEtiquetasDropdown();
}

function openEtiquetasDropdown() {
    document.getElementById('etiquetasMultiselectTrigger').classList.add('open');
    document.getElementById('etiquetasMultiselectDropdown').classList.add('open');
}
function closeEtiquetasDropdown() {
    document.getElementById('etiquetasMultiselectTrigger').classList.remove('open');
    document.getElementById('etiquetasMultiselectDropdown').classList.remove('open');
}
document.getElementById('etiquetasMultiselectTrigger')?.addEventListener('click', function(e) {
    e.stopPropagation();
    const dd = document.getElementById('etiquetasMultiselectDropdown');
    if (dd.classList.contains('open')) closeEtiquetasDropdown();
    else openEtiquetasDropdown();
});
document.addEventListener('click', function() { closeEtiquetasDropdown(); });
document.getElementById('etiquetasMultiselect')?.addEventListener('click', function(e) { e.stopPropagation(); });

function formatPhoneFullInput(el) {
    if (el?.dataset?.phoneMode === 'whatsapp_id') return;
    let v = el.value.replace(/\D/g, '').slice(0, 11);
    el.value = formatPhoneNationalDisplay(v);
}

document.getElementById('addContactPhone')?.addEventListener('input', function() {
    formatPhoneFullInput(this);
});

async function saveContact() {
    const nome = (document.getElementById('addContactNome').value || '').trim();
    const email = (document.getElementById('addContactEmail').value || '').trim();
    const etiquetaIds = selectedEtiquetaIds.slice();
    const built = buildContactTelefoneFromForm();
    if (!built.ok) {
        showToast(built.message, 'error');
        return;
    }
    const telefone = built.telefone;

    let contaId;
    try { contaId = await obterUserIdComStatus(); } catch (e) { if (e.message === 'STATUS_BLOQUEADO') return; throw e; }
    if (!contaId) { showToast('Sessao expirada. Faca login novamente.', 'error'); return; }

    if (editContactId) {
        const orig = findContactById(editContactId);
        if (!built.isWhatsappId) {
            const contatoExistente = await findExistingContactByPhone(contaId, telefone, editContactId);
            if (contatoExistente?.id) {
                await openExistingContactFromDuplicate(contatoExistente.id);
                return;
            }
        }
        let payload;
        if (orig?.tipo === 'grupo') {
            const variaveis = orig?.variaveis && typeof orig.variaveis === 'object' ? { ...orig.variaveis } : {};
            variaveis.whatsappId = telefone;
            payload = { nome: nome || null, email: email || null, variaveis };
        } else {
            payload = { nome: nome || null, telefone, email: email || null };
        }
        const { error } = await window.supabase.from('SAAS_Contatos').update(payload).eq('id', editContactId).eq('contaId', contaId);
        if (error) {
            if (error.code === '23505') {
                const dup = await findExistingContactByPhone(contaId, telefone, editContactId);
                if (dup?.id) { await openExistingContactFromDuplicate(dup.id); return; }
                showToast('Já existe outro contato com este telefone.', 'error');
            } else showToast('Erro ao atualizar: ' + (error.message || 'Erro desconhecido'), 'error');
            return;
        }
        await window.supabase.from('SAAS_Contatos_Etiquetas').delete().eq('contatoId', editContactId).eq('contaId', contaId);
        if (etiquetaIds.length > 0) {
            const rows = etiquetaIds.map(eid => ({ contatoId: editContactId, etiquetaId: parseInt(eid, 10), contaId }));
            await window.supabase.from('SAAS_Contatos_Etiquetas').insert(rows);
        }
        showToast('Contato atualizado com sucesso!', 'success');
    } else {
        const contatoExistente = await findExistingContactByPhone(contaId, telefone);
        if (contatoExistente?.id) {
            await openExistingContactFromDuplicate(contatoExistente.id);
            return;
        }

        let telefoneSalvar = telefone;
        let contatoValidado = false;
        let avisoVerificacao = '';
        if (!built.isWhatsappId) {
            const saveBtn = document.getElementById('addContactSaveBtn');
            const prevLabel = saveBtn ? saveBtn.textContent : 'Salvar';
            if (saveBtn) { saveBtn.disabled = true; saveBtn.textContent = 'Validando...'; }
            try {
                showToast('Verificando número no WhatsApp...', 'info');
                const verification = await verifyWhatsappNumberForContato(telefone, { forCreate: true });
                if (verification.ok) {
                    telefoneSalvar = verification.jid;
                    contatoValidado = verification.skipped ? false : true;
                    if (verification.skipped) {
                        avisoVerificacao = 'Contato criado sem validação (somente conexão API Oficial).';
                    }
                    const dupJid = await findExistingContactByPhone(contaId, telefoneSalvar);
                    if (dupJid?.id) {
                        await openExistingContactFromDuplicate(dupJid.id);
                        return;
                    }
                } else if (verification.reason === 'no_connection') {
                    avisoVerificacao = verification.message;
                } else {
                    showToast(verification.message, 'error');
                    return;
                }
            } finally {
                if (saveBtn) { saveBtn.disabled = false; saveBtn.textContent = prevLabel; }
            }
        }

        const quota = await fetchContatosPlanoQuota(contaId);
        const cap = applyContatosPlanoCap(quota, 1);
        if (cap.allowed < 1) {
            showToast(mensagemContatosLimitePlano(0), 'info');
            return;
        }
        const payload = {
            nome: nome || null,
            telefone: telefoneSalvar,
            tipo: 'contato',
            email: email || null,
            contaId,
            variaveis: {},
            lid: null,
            validado: contatoValidado
        };
        const { data: inserted, error } = await window.supabase.from('SAAS_Contatos').insert(payload).select('id').single();
        if (error) {
            if (error.code === '23505') {
                const dup = await findExistingContactByPhone(contaId, telefoneSalvar);
                if (dup?.id) { await openExistingContactFromDuplicate(dup.id); return; }
                showToast('Já existe um contato com este telefone.', 'error');
            } else showToast('Erro ao salvar: ' + (error.message || 'Erro desconhecido'), 'error');
            return;
        }
        if (etiquetaIds.length > 0 && inserted?.id) {
            const rows = etiquetaIds.map(eid => ({ contatoId: inserted.id, etiquetaId: parseInt(eid, 10), contaId }));
            await window.supabase.from('SAAS_Contatos_Etiquetas').insert(rows);
        }
        showToast('Contato adicionado com sucesso!', 'success');
        if (avisoVerificacao) showToast(avisoVerificacao, 'info');
    }
    const detailIdToRefresh = (document.getElementById('contactDetailModal')?.classList.contains('active') && contactDetailId != null)
        ? contactDetailId
        : null;
    closeAddContactModal();
    await loadContacts();
    if (detailIdToRefresh != null) await openContactDetailModal(detailIdToRefresh);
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
    setTimeout(() => toast.classList.add('show'), 100);
    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => toast.remove(), 300);
    }, 5000);
}

async function loadEtiquetas(contaId) {
    const { data, error } = await window.supabase
        .from('SAAS_Etiquetas')
        .select('id, nome, descricao, cor, created_at')
        .eq('contaId', contaId)
        .order('created_at', { ascending: false });
    allEtiquetas = {};
    if (error) {
        console.error('loadEtiquetas:', error);
        showToast('Erro ao carregar etiquetas: ' + (error.message || 'erro'), 'error');
        renderEtiquetasLateral();
        return;
    }
    if (data && data.length) {
        data.forEach(e => {
            allEtiquetas[e.id] = {
                nome: e.nome || 'Sem nome',
                descrição: e.descricao || '',
                cor: e.cor || '#6b7280',
                created_at: e.created_at || null
            };
        });
    }
    renderEtiquetasLateral();
}

function openCreateEtiquetaModal() {
    etiquetaEditId = null;
    document.getElementById('etiquetaModalTitle').textContent = 'Criar etiqueta';
    const saveBtn = document.getElementById('etiquetaModalSaveBtn');
    if (saveBtn) { saveBtn.disabled = false; saveBtn.textContent = 'Salvar'; }
    document.getElementById('etiquetaNome').value = '';
    document.getElementById('etiquetaDescricao').value = '';
    document.getElementById('etiquetaCor').value = '#__HUB_COR__';
    document.getElementById('etiquetaCorPicker').value = '#__HUB_COR__';
    document.getElementById('etiquetaModal').classList.add('active');
}

function openEditEtiquetaModal(id) {
    etiquetaEditId = id;
    const obj = allEtiquetas[id];
    if (!obj) return;
    document.getElementById('etiquetaModalTitle').textContent = 'Editar etiqueta';
    const saveBtn = document.getElementById('etiquetaModalSaveBtn');
    if (saveBtn) { saveBtn.disabled = false; saveBtn.textContent = 'Salvar'; }
    document.getElementById('etiquetaNome').value = obj.nome || '';
    document.getElementById('etiquetaDescricao').value = obj.descrição || '';
    const cor = obj.cor || '#__HUB_COR__';
    document.getElementById('etiquetaCor').value = /^#[0-9a-fA-F]{6}$/.test(cor) ? cor : '#__HUB_COR__';
    document.getElementById('etiquetaCorPicker').value = /^#[0-9a-fA-F]{6}$/.test(cor) ? cor : '#__HUB_COR__';
    document.getElementById('etiquetaModal').classList.add('active');
}

function closeEtiquetaModal() {
    document.getElementById('etiquetaModal').classList.remove('active');
    etiquetaEditId = null;
    const saveBtn = document.getElementById('etiquetaModalSaveBtn');
    if (saveBtn) { saveBtn.disabled = false; saveBtn.textContent = 'Salvar'; }
}

document.getElementById('etiquetaModal')?.addEventListener('click', function(e) { if (e.target === this) closeEtiquetaModal(); });
document.getElementById('deleteContactModal')?.addEventListener('click', function(e) { if (e.target === this) closeDeleteContactModal(); });
document.getElementById('contactDetailModal')?.addEventListener('click', function(e) { if (e.target === this) closeContactDetailModal(); });
document.getElementById('chatConnectionModal')?.addEventListener('click', function(e) { if (e.target === this) closeChatConnectionModal(); });
document.querySelector('#contactDetailModal .contact-detail-modal-box')?.addEventListener('click', function(e) {
    if (!e.target.closest('.contact-detail-etiquetas-wrap')) closeContactDetailEtiquetaPicker();
    const btn = e.target && e.target.closest ? e.target.closest('.contact-detail-crm-open-etapas') : null;
    if (!btn) return;
    e.preventDefault();
    e.stopPropagation();
    openContactDetailCardInCrmEtapas(btn.getAttribute('data-quadro-id'), btn.getAttribute('data-card-id'));
});
document.getElementById('etiquetaCorPicker')?.addEventListener('input', function() { document.getElementById('etiquetaCor').value = this.value; });
document.getElementById('etiquetaCor')?.addEventListener('input', function() {
    const v = this.value.trim();
    if (/^#[0-9a-fA-F]{6}$/.test(v)) document.getElementById('etiquetaCorPicker').value = v;
});
async function saveEtiqueta() {
    const btn = document.getElementById('etiquetaModalSaveBtn');
    if (btn?.disabled) return;

    const nome = (document.getElementById('etiquetaNome').value || '').trim();
    if (!nome) { showToast('Informe o nome da etiqueta.', 'error'); return; }
    const descrição = (document.getElementById('etiquetaDescricao').value || '').trim();
    let cor = (document.getElementById('etiquetaCor').value || '').trim();
    if (!/^#[0-9a-fA-F]{6}$/.test(cor)) cor = '#__HUB_COR__';

    const btnLabel = btn?.textContent || 'Salvar';
    if (btn) { btn.disabled = true; btn.textContent = 'Salvando...'; }

    let salvou = false;
    try {
        let contaId;
        try { contaId = await obterUserIdComStatus(); } catch (e) { if (e.message === 'STATUS_BLOQUEADO') return; throw e; }
        if (!contaId) { showToast('Sessao expirada. Faca login novamente.', 'error'); return; }

        const payload = { nome, descricao: descrição || null, cor, contaId };
        const detailOpen = document.getElementById('contactDetailModal')?.classList.contains('active');
        const reopenDetailId = detailOpen ? contactDetailId : null;

        if (etiquetaEditId) {
            const { error } = await window.supabase.from('SAAS_Etiquetas').update(payload).eq('id', etiquetaEditId).eq('contaId', contaId);
            if (error) throw error;
            showToast('Etiqueta atualizada!', 'success');
        } else {
            const { error } = await window.supabase.from('SAAS_Etiquetas').insert(payload);
            if (error) throw error;
            showToast('Etiqueta criada!', 'success');
        }
        salvou = true;
        closeEtiquetaModal();
        await loadEtiquetas(contaId);
        await loadContacts();
        if (reopenDetailId != null) await openContactDetailModal(reopenDetailId);
    } catch (error) {
        if (error && error.message !== 'STATUS_BLOQUEADO') {
            showToast('Erro ao ' + (etiquetaEditId ? 'atualizar' : 'criar') + ': ' + (error.message || 'Erro desconhecido'), 'error');
        }
    } finally {
        if (!salvou && btn) { btn.disabled = false; btn.textContent = btnLabel; }
    }
}

function formatDateInput(el) {
    let v = el.value.replace(/\D/g, '');
    if (v.length >= 2) v = v.slice(0, 2) + '/' + v.slice(2);
    if (v.length >= 5) v = v.slice(0, 5) + '/' + v.slice(5, 9);
    el.value = v;
    const digitsOnly = el.value.replace(/\D/g, '');
    if (digitsOnly.length === 0 || el.value.length === 10) applyFilters();
}

function parseDateStr(str) {
    if (!str || str.length < 10) return null;
    const m = str.match(/^(\d{2})\/(\d{2})\/(\d{4})$/);
    if (!m) return null;
    const d = new Date(parseInt(m[3],10), parseInt(m[2],10)-1, parseInt(m[1],10));
    return isNaN(d.getTime()) ? null : d;
}

let selectedEtiquetasFilter = [];
let selectedTiposFilter = ['contato', 'grupo'];

function hasActiveContactFilters() {
    const search = (document.getElementById('searchFilter')?.value || '').trim();
    const dateFromVal = (document.getElementById('dateFrom')?.value || '').trim();
    const dateToVal = (document.getElementById('dateTo')?.value || '').trim();
    const etiquetaVal = (document.getElementById('etiquetaFilter')?.value || '').trim();
    const crmRaw = (document.getElementById('crmQuadroFilter')?.value || '').trim();
    const crmQid = crmRaw === '' ? NaN : parseInt(crmRaw, 10);
    const df = parseDateStr(dateFromVal);
    const dt = parseDateStr(dateToVal);
    const tipoAtivo = selectedTiposFilter.length !== 2;
    return !!(search || df || dt || selectedEtiquetasFilter.length > 0 || etiquetaVal || tipoAtivo || Number.isFinite(crmQid));
}

function renderEtiquetasLateral() {
    const el = document.getElementById('etiquetasLateralList');
    if (Object.keys(allEtiquetas).length === 0) {
        if (el) el.innerHTML = '<div class="etiquetas-empty-msg">Você ainda não tem etiquetas.</div>';
        return;
    }
    const entries = Object.entries(allEtiquetas).sort((a, b) => {
        const ta = a[1]?.created_at ? new Date(a[1].created_at).getTime() : 0;
        const tb = b[1]?.created_at ? new Date(b[1].created_at).getTime() : 0;
        if (tb !== ta) return tb - ta;
        return Number(b[0]) - Number(a[0]);
    });
    let html = '';
    entries.forEach(([id, obj]) => {
        const nome = typeof obj === 'object' ? obj.nome : obj;
        const cor = (typeof obj === 'object' && obj.cor) ? obj.cor : '';
        const qty = etiquetaTotalCounts[String(id)] || 0;
        const isChecked = selectedEtiquetasFilter.includes(String(id));
        const dotHtml = cor ? '<span class="etiqueta-lateral-dot" style="background:' + cor + ';"></span>' : '';
        html += '<label class="etiqueta-lateral-item' + (isChecked ? ' active' : '') + '">';
        html += '<input type="checkbox" class="etiqueta-lateral-checkbox" ' + (isChecked ? 'checked' : '') + ' onchange="void toggleEtiquetaFilter(\'' + id + '\')">';
        html += dotHtml;
        html += '<span class="etiqueta-lateral-name" data-tooltip="' + escapeHtmlAttr(nome) + '">' + escapeHtml(nome) + '</span>';
        html += '<span class="etiqueta-lateral-count">' + qty + '</span>';
        html += '</label>';
    });
    if (el) el.innerHTML = html;
}

function getContactsTableSkeletonHtml(rowCount) {
    const n = Math.max(3, Number(rowCount) || 5);
    return Array(n).fill(0).map(() =>
        '<tr class="skeleton-row"><td><div class="skeleton-line" style="width:18px;height:18px;border-radius:4px;"></div></td>' +
        '<td><div class="skeleton-line skeleton-line-name"></div><div class="skeleton-line skeleton-line-phone" style="margin-top:6px;"></div></td>' +
        '<td><div class="skeleton-line skeleton-line-date" style="width:60px;"></div></td>' +
        '<td><div class="skeleton-line skeleton-line-phone"></div></td>' +
        '<td><div class="skeleton-line skeleton-line-date"></div></td><td></td></tr>'
    ).join('');
}

function showEtiquetaFilterLoading() {
    const tbody = document.getElementById('contactsTableBody');
    const totalEl = document.getElementById('totalCount');
    if (totalEl) totalEl.textContent = 'Filtrando contatos...';
    if (tbody) tbody.innerHTML = getContactsTableSkeletonHtml(8);
    const list = document.getElementById('etiquetasLateralList');
    if (list) list.classList.add('etiquetas-lateral-loading');
    const card = document.getElementById('etiquetasFilterCard');
    if (card && !card.querySelector('.etiquetas-filter-spinner-wrap')) {
        const wrap = document.createElement('div');
        wrap.className = 'etiquetas-filter-spinner-wrap';
        wrap.setAttribute('aria-live', 'polite');
        wrap.innerHTML = '<div class="contacts-filter-spinner" aria-hidden="true"></div><span>Filtrando contatos...</span>';
        card.appendChild(wrap);
    }
}

function hideEtiquetaFilterLoading() {
    const list = document.getElementById('etiquetasLateralList');
    if (list) list.classList.remove('etiquetas-lateral-loading');
    document.querySelector('#etiquetasFilterCard .etiquetas-filter-spinner-wrap')?.remove();
}

async function toggleEtiquetaFilter(etiquetaId) {
    const idx = selectedEtiquetasFilter.indexOf(String(etiquetaId));
    if (idx >= 0) {
        selectedEtiquetasFilter.splice(idx, 1);
    } else {
        selectedEtiquetasFilter.push(String(etiquetaId));
    }
    renderEtiquetasLateral();
    showEtiquetaFilterLoading();
    try {
        await applyFilters();
    } finally {
        hideEtiquetaFilterLoading();
    }
}

function filterByEtiqueta(etiquetaId) {
    toggleEtiquetaFilter(etiquetaId);
}

function toggleTipoFilter(tipo) {
    const t = String(tipo || '').toLowerCase();
    if (t !== 'contato' && t !== 'grupo') return;
    const idx = selectedTiposFilter.indexOf(t);
    if (idx >= 0) {
        if (selectedTiposFilter.length === 1) {
            return;
        }
        selectedTiposFilter.splice(idx, 1);
    } else {
        selectedTiposFilter.push(t);
    }

    syncTipoFilterTagsUI();
    applyFilters();
}

function contactMatchesCrmFilter(c, crmQid, crmEid) {
    const cid = normBulkContactId(c.id);
    if (!Number.isFinite(crmQid)) return true;
    const rows = cid != null ? (contactCrmCardsByContact.get(cid) || []) : [];
    if (!Number.isFinite(crmEid)) return rows.some(r => r.q === crmQid);
    return rows.some(r => r.q === crmQid && r.e === crmEid);
}

async function refreshContactCrmQuadroMap(contaId, contatoIds) {
    contactCrmCardsByContact = new Map();
    if (!window.supabase || !contaId || !contatoIds.length) return;
    const { data: quadros, error: qe } = await window.supabase.from('SAAS_Quadros').select('id').eq('contaId', contaId);
    if (qe || !quadros || !quadros.length) return;
    const qids = quadros.map(q => q.id).filter(id => id != null);
    if (!qids.length) return;
    const CHUNK = 400;
    for (let i = 0; i < contatoIds.length; i += CHUNK) {
        const slice = contatoIds.slice(i, i + CHUNK);
        const { data: cards, error } = await window.supabase.from('SAAS_Cards_Quadros').select('contatoId, quadroId, etapaQuadroId').in('quadroId', qids).in('contatoId', slice);
        if (error) { console.warn(error); continue; }
        (cards || []).forEach(row => {
            const cid = normBulkContactId(row.contatoId);
            const qid = Number(row.quadroId);
            const eid = row.etapaQuadroId != null ? Number(row.etapaQuadroId) : NaN;
            if (cid == null || !Number.isFinite(qid)) return;
            if (!contactCrmCardsByContact.has(cid)) contactCrmCardsByContact.set(cid, []);
            contactCrmCardsByContact.get(cid).push({ q: qid, e: Number.isFinite(eid) ? eid : NaN });
        });
    }
}

function onCrmQuadroFilterChange() {
    void syncCrmEtapaFilterForSelection();
    applyFilters();
}

async function syncCrmEtapaFilterForSelection(restoreEtapaVal) {
    const wrap = document.getElementById('crmEtapaFilterWrap');
    const qSel = document.getElementById('crmQuadroFilter');
    const eSel = document.getElementById('crmEtapaFilter');
    if (!wrap || !qSel || !eSel) return;
    const qVal = (qSel.value || '').trim();
    const qid = qVal === '' ? null : parseInt(qVal, 10);
    if (qid == null || !Number.isFinite(qid)) {
        wrap.style.display = 'none';
        eSel.innerHTML = '<option value="">Todas as etapas</option>';
        eSel.value = '';
        return;
    }
    wrap.style.display = 'block';
    let contaId;
    try { contaId = await obterUserIdComStatus(); } catch (e) { return; }
    if (!contaId || !window.supabase) return;
    const { data: etapas, error } = await window.supabase.from('SAAS_Etapas_Quadros').select('id, nome, ordem').eq('quadroId', qid).order('ordem', { ascending: true });
    let html = '<option value="">Todas as etapas</option>';
    if (!error && etapas && etapas.length) {
        html += etapas.map(e => '<option value="' + escapeHtml(String(e.id)) + '">' + escapeHtml(e.nome || ('Etapa ' + e.id)) + '</option>').join('');
    }
    eSel.innerHTML = html;
    const rev = restoreEtapaVal != null ? String(restoreEtapaVal).trim() : '';
    if (rev && [...eSel.options].some(o => o.value === rev)) eSel.value = rev;
    else eSel.value = '';
}

function populateCrmFilterSelect(quadros, restoreValue) {
    const sel = document.getElementById('crmQuadroFilter');
    if (!sel) return;
    let html = '<option value="">Todos os quadros</option>';
    (quadros || []).forEach(q => {
        html += '<option value="' + escapeHtml(String(q.id)) + '">' + escapeHtml(q.nome || ('Quadro ' + q.id)) + '</option>';
    });
    sel.innerHTML = html;
    const rv = (restoreValue || '').trim();
    if (rv && [...sel.options].some(o => o.value === rv)) sel.value = rv;
}

function syncTipoFilterTagsUI() {
    const contatoTag = document.getElementById('tipoContatoFilterTag');
    const grupoTag = document.getElementById('tipoGrupoFilterTag');
    if (contatoTag) contatoTag.classList.toggle('active', selectedTiposFilter.includes('contato'));
    if (grupoTag) grupoTag.classList.toggle('active', selectedTiposFilter.includes('grupo'));
}

async function fetchContatosPageByConta(contaId, page) {
    const from = Math.max(0, (page - 1) * contactsPerPage);
    const to = from + contactsPerPage - 1;
    return await window.supabase
        .from('SAAS_Contatos')
        .select('id, nome, telefone, email, created_at, variaveis, tipo, lid, fotoPerfil, validado')
        .eq('contaId', contaId)
        .order('created_at', { ascending: false, nullsFirst: false })
        .order('id', { ascending: false })
        .range(from, to);
}

async function enrichContactsFromRows(contaId, contatosData) {
    const contatoIds = (contatosData || []).map(c => c.id);
    let mapaEtiquetasPorContato = {};
    if (contatoIds.length > 0) {
        const { data: ceData } = await window.supabase
            .from('SAAS_Contatos_Etiquetas')
            .select('contatoId, etiquetaId')
            .eq('contaId', contaId)
            .in('contatoId', contatoIds);
        const etiquetaIds = [...new Set((ceData || []).map(ce => ce.etiquetaId))];
        const infoEtiquetas = {};
        if (etiquetaIds.length > 0) {
            const { data: etData } = await window.supabase.from('SAAS_Etiquetas').select('id, nome, cor').in('id', etiquetaIds);
            (etData || []).forEach(e => { infoEtiquetas[e.id] = { nome: e.nome || 'Sem nome', cor: e.cor || '#6b7280' }; });
        }
        (ceData || []).forEach(ce => {
            const cid = normBulkContactId(ce.contatoId);
            if (cid == null) return;
            if (!mapaEtiquetasPorContato[cid]) mapaEtiquetasPorContato[cid] = { ids: [], nomes: [], cores: [] };
            mapaEtiquetasPorContato[cid].ids.push(ce.etiquetaId);
            const info = infoEtiquetas[ce.etiquetaId] || { nome: '-', cor: '#6b7280' };
            mapaEtiquetasPorContato[cid].nomes.push(info.nome);
            mapaEtiquetasPorContato[cid].cores.push(info.cor);
        });
    }
    const mapped = (contatosData || []).map(c => {
        const cid = normBulkContactId(c.id);
        const meta = (cid != null && mapaEtiquetasPorContato[cid]) ? mapaEtiquetasPorContato[cid] : { ids: [], nomes: [], cores: [] };
        return {
            id: c.id,
            nome: c.nome || '',
            telefone: c.telefone || '',
            email: c.email || '',
            created_at: c.created_at,
            variaveis: c.variaveis || {},
            tipo: c.tipo || 'contato',
            lid: c.lid,
            fotoPerfil: c.fotoPerfil || '',
            validado: c.validado === true,
            etiquetaIds: meta.ids,
            etiqueta: meta.nomes.length ? meta.nomes.join(', ') : '-',
            etiquetaNomes: meta.nomes,
            etiquetaCores: meta.cores || []
        };
    });
    return { mapped, contatoIds };
}

async function ensureContactsLoadedUntilPage(targetPage) {
    if (!currentContaIdForContacts || !window.supabase) return;
    if (targetPage <= contactsLastLoadedPage) return;
    for (let page = contactsLastLoadedPage + 1; page <= targetPage; page++) {
        const { data: pageRows, error: pageErr } = await fetchContatosPageByConta(currentContaIdForContacts, page);
        if (pageErr) throw pageErr;
        if (!pageRows || pageRows.length === 0) break;
        const { mapped, contatoIds } = await enrichContactsFromRows(currentContaIdForContacts, pageRows);
        allContacts.push(...mapped);
        allContacts.sort((a, b) => {
            const ta = a.created_at ? new Date(a.created_at).getTime() : 0;
            const tb = b.created_at ? new Date(b.created_at).getTime() : 0;
            if (tb !== ta) return tb - ta;
            return (Number(b.id) || 0) - (Number(a.id) || 0);
        });
        await refreshContactCrmQuadroMap(currentContaIdForContacts, allContacts.map(c => c.id));
        contactsLastLoadedPage = page;
        if (pageRows.length < contactsPerPage) {
            contactsFullyLoaded = true;
            break;
        }
        if (allContacts.length >= totalContactsCount) {
            contactsFullyLoaded = true;
            break;
        }
    }
}

/** `etiquetasProntas`: loadEtiquetas em andamento; a contagem por etiqueta espera por ela. */
async function refreshGlobalCounts(contaId, etiquetasProntas) {
    if (!contaId || !window.supabase) return;
    totalContactsCount = 0;
    totalContatosOnlyCount = 0;
    totalGroupsOnlyCount = 0;
    totalNew7dCount = 0;
    totalPrevious7dCount = 0;
    etiquetaTotalCounts = {};
    const now = Date.now();
    const weekStart = new Date(now - 7 * 24 * 60 * 60 * 1000).toISOString();
    const previousWeekStart = new Date(now - 14 * 24 * 60 * 60 * 1000).toISOString();
    const [{ count: totalCount, error: totalErr }, { count: onlyContatosCount, error: onlyErr }, { count: onlyGroupsCount, error: onlyGroupsErr }, { count: new7dCount, error: new7dErr }, { count: previous7dCount, error: previous7dErr }] = await Promise.all([
        window.supabase.from('SAAS_Contatos').select('id', { count: 'exact', head: true }).eq('contaId', contaId),
        window.supabase.from('SAAS_Contatos').select('id', { count: 'exact', head: true }).eq('contaId', contaId).eq('tipo', 'contato'),
        window.supabase.from('SAAS_Contatos').select('id', { count: 'exact', head: true }).eq('contaId', contaId).eq('tipo', 'grupo'),
        window.supabase.from('SAAS_Contatos').select('id', { count: 'exact', head: true }).eq('contaId', contaId).eq('tipo', 'contato').gte('created_at', weekStart),
        window.supabase.from('SAAS_Contatos').select('id', { count: 'exact', head: true }).eq('contaId', contaId).eq('tipo', 'contato').gte('created_at', previousWeekStart).lt('created_at', weekStart)
    ]);
    if (!totalErr) totalContactsCount = Number(totalCount || 0);
    if (!onlyErr) totalContatosOnlyCount = Number(onlyContatosCount || 0);
    if (!onlyGroupsErr) totalGroupsOnlyCount = Number(onlyGroupsCount || 0);
    if (!new7dErr) totalNew7dCount = Number(new7dCount || 0);
    if (!previous7dErr) totalPrevious7dCount = Number(previous7dCount || 0);
    if (etiquetasProntas) await etiquetasProntas;
    etiquetaTotalCounts = await contarContatosPorEtiqueta(contaId);
}

/** Roda `fn` sobre a lista com no máximo `limite` requisições ao mesmo tempo. */
async function emLotes(lista, limite, fn) {
    const out = new Array(lista.length);
    let i = 0;
    async function trabalhador() {
        while (i < lista.length) {
            const k = i++;
            out[k] = await fn(lista[k], k);
        }
    }
    await Promise.all(Array.from({ length: Math.min(limite, lista.length) }, trabalhador));
    return out;
}

/**
 * Quantos contatos cada etiqueta tem (números da lateral). Antes lia TODOS os vínculos
 * contato↔etiqueta de 1000 em 1000, um pedido depois do outro, antes de mostrar a lista.
 * Agora: com poucos vínculos, as páginas saem juntas; com muitos, conta direto no banco
 * por etiqueta (uma contagem por etiqueta, várias ao mesmo tempo).
 */
async function contarContatosPorEtiqueta(contaId) {
    const counts = {};
    const etiquetaIds = Object.keys(allEtiquetas);
    if (!etiquetaIds.length) return counts;
    const { count, error } = await window.supabase
        .from('SAAS_Contatos_Etiquetas')
        .select('etiquetaId', { count: 'exact', head: true })
        .eq('contaId', contaId);
    if (error) return counts;
    const CHUNK = 1000;
    const paginas = Math.ceil(Number(count || 0) / CHUNK);
    if (paginas === 0) return counts;
    if (paginas <= etiquetaIds.length) {
        const resultados = await emLotes(Array.from({ length: paginas }, (_, k) => k), 6, k => window.supabase
            .from('SAAS_Contatos_Etiquetas')
            .select('etiquetaId')
            .eq('contaId', contaId)
            .order('etiquetaId', { ascending: true })
            .order('contatoId', { ascending: true })
            .range(k * CHUNK, (k + 1) * CHUNK - 1));
        for (const { data, error: e } of resultados) {
            if (e) break;
            (Array.isArray(data) ? data : []).forEach(r => {
                const id = String(r.etiquetaId || '');
                if (!id) return;
                counts[id] = (counts[id] || 0) + 1;
            });
        }
        return counts;
    }
    const porEtiqueta = await emLotes(etiquetaIds, 8, id => window.supabase
        .from('SAAS_Contatos_Etiquetas')
        .select('etiquetaId', { count: 'exact', head: true })
        .eq('contaId', contaId)
        .eq('etiquetaId', id));
    porEtiqueta.forEach((r, k) => {
        if (!r.error && Number(r.count) > 0) counts[String(etiquetaIds[k])] = Number(r.count);
    });
    return counts;
}

async function goToContactsPage(page) {
    const p = Math.max(1, Number(page) || 1);
    if (contactsPageLoading || p === currentPage) return;
    const previousPage = currentPage;
    contactsPageLoading = true;
    const tbody = document.getElementById('contactsTableBody');
    const totalEl = document.getElementById('totalCount');
    if (tbody) {
        tbody.setAttribute('aria-busy', 'true');
        tbody.innerHTML = getContactsTableSkeletonHtml(5);
    }
    if (totalEl) totalEl.textContent = `Carregando página ${p}...`;
    document.querySelectorAll('#contactsPagination button').forEach(button => { button.disabled = true; });
    try {
        currentPage = p;
        if (hasActiveContactFilters()) {
            await loadFilteredContactsPage();
        } else {
            await ensureContactsLoadedUntilPage(p);
            filteredContacts = allContacts.slice();
            filteredServerMode = false;
            filteredTotalCount = filteredContacts.length;
        }
    } catch (error) {
        currentPage = previousPage;
        showToast('Erro ao carregar a página: ' + (error?.message || 'tente novamente'), 'error');
    } finally {
        contactsPageLoading = false;
        if (tbody) tbody.removeAttribute('aria-busy');
        renderTable();
        if (currentPage === p) window.scrollTo({ top: 0, behavior: 'smooth' });
    }
}

function getCurrentContactsFilterState() {
    const searchRaw = (document.getElementById('searchFilter')?.value || '').trim();
    const dateFromVal = (document.getElementById('dateFrom')?.value || '').trim();
    const dateToVal = (document.getElementById('dateTo')?.value || '').trim();
    const etiquetaVal = (document.getElementById('etiquetaFilter')?.value || '').trim();
    const crmRaw = (document.getElementById('crmQuadroFilter')?.value || '').trim();
    const crmQid = crmRaw === '' ? null : parseInt(crmRaw, 10);
    const crmERaw = (document.getElementById('crmEtapaFilter')?.value || '').trim();
    const crmEidFilter = crmERaw === '' ? null : parseInt(crmERaw, 10);
    return {
        searchRaw,
        dateFrom: parseDateStr(dateFromVal),
        dateTo: parseDateStr(dateToVal),
        etiquetaVal,
        crmQid,
        crmEidFilter,
        selectedEtiquetas: selectedEtiquetasFilter.slice(),
        selectedTipos: selectedTiposFilter.slice()
    };
}

function applyContatosFilterToSupabaseQuery(qry, f) {
    if (f.selectedTipos.length === 1) {
        qry = qry.eq('tipo', f.selectedTipos[0]);
    }
    if (f.searchRaw) {
        const s = String(f.searchRaw).replace(/[%]/g, '').trim();
        if (s) qry = qry.or('nome.ilike.%' + s + '%,email.ilike.%' + s + '%,telefone.ilike.%' + s + '%');
    }
    if (f.dateFrom) {
        const fromIso = new Date(f.dateFrom.getFullYear(), f.dateFrom.getMonth(), f.dateFrom.getDate(), 0, 0, 0, 0).toISOString();
        qry = qry.gte('created_at', fromIso);
    }
    if (f.dateTo) {
        const toIso = new Date(f.dateTo.getFullYear(), f.dateTo.getMonth(), f.dateTo.getDate(), 23, 59, 59, 999).toISOString();
        qry = qry.lte('created_at', toIso);
    }
    return qry;
}

function sortContactBaseRowsDesc(rows) {
    return (rows || []).slice().sort((a, b) => {
        const ta = a.created_at ? new Date(a.created_at).getTime() : 0;
        const tb = b.created_at ? new Date(b.created_at).getTime() : 0;
        if (tb !== ta) return tb - ta;
        return (Number(b.id) || 0) - (Number(a.id) || 0);
    });
}

async function fetchContatoIdsForEtiquetaFilter(contaId, etiquetaIds) {
    const ids = new Set();
    const PAGE = 1000;
    let from = 0;
    while (true) {
        const { data, error } = await window.supabase
            .from('SAAS_Contatos_Etiquetas')
            .select('contatoId')
            .eq('contaId', contaId)
            .in('etiquetaId', etiquetaIds)
            .range(from, from + PAGE - 1);
        if (error) throw error;
        (data || []).forEach(r => {
            const k = normBulkContactId(r.contatoId);
            if (k != null) ids.add(k);
        });
        if (!data || data.length < PAGE) break;
        from += PAGE;
    }
    return ids;
}

async function fetchContatoIdsForCrmFilter(crmQid, crmEidFilter) {
    const ids = new Set();
    const PAGE = 1000;
    let from = 0;
    while (true) {
        let crmQry = window.supabase
            .from('SAAS_Cards_Quadros')
            .select('contatoId')
            .eq('quadroId', Number(crmQid));
        if (Number.isFinite(crmEidFilter)) crmQry = crmQry.eq('etapaQuadroId', Number(crmEidFilter));
        const { data, error } = await crmQry.range(from, from + PAGE - 1);
        if (error) throw error;
        (data || []).forEach(r => {
            const k = normBulkContactId(r.contatoId);
            if (k != null) ids.add(k);
        });
        if (!data || data.length < PAGE) break;
        from += PAGE;
    }
    return ids;
}

async function fetchAllBaseContactRowsForFilter(contaId, f, restrictToIds) {
    const PAGE = 1000;
    if (restrictToIds && restrictToIds.size > 0) {
        const idList = Array.from(restrictToIds);
        const CHUNK = 200;
        const blocos = [];
        for (let i = 0; i < idList.length; i += CHUNK) blocos.push(idList.slice(i, i + CHUNK));
        // Blocos de ids em paralelo (antes, um depois do outro).
        const resultados = await emLotes(blocos, 6, chunk => {
            let qry = window.supabase
                .from('SAAS_Contatos')
                .select('id, created_at, tipo')
                .eq('contaId', contaId)
                .in('id', chunk);
            return applyContatosFilterToSupabaseQuery(qry, f);
        });
        const allRows = [];
        for (const { data, error } of resultados) {
            if (error) throw error;
            if (data && data.length) allRows.push(...data);
        }
        return sortContactBaseRowsDesc(allRows);
    }
    const pagina = (from) => {
        let qry = window.supabase
            .from('SAAS_Contatos')
            .select('id, created_at, tipo')
            .eq('contaId', contaId)
            .order('created_at', { ascending: false, nullsFirst: false })
            .order('id', { ascending: false })
            .range(from, from + PAGE - 1);
        return applyContatosFilterToSupabaseQuery(qry, f);
    };
    // Conta antes e busca as páginas em paralelo (antes: uma página de 1000 por vez).
    let contagem = window.supabase
        .from('SAAS_Contatos')
        .select('id', { count: 'exact', head: true })
        .eq('contaId', contaId);
    contagem = applyContatosFilterToSupabaseQuery(contagem, f);
    const { count, error: countError } = await contagem;
    const allRows = [];
    if (!countError && count != null) {
        const paginas = Math.ceil(Number(count) / PAGE);
        const resultados = await emLotes(Array.from({ length: paginas }, (_, k) => k), 6, k => pagina(k * PAGE));
        for (const { data, error } of resultados) {
            if (error) throw error;
            allRows.push(...(data || []));
        }
        // Se entrou contato entre a contagem e as páginas, completa do jeito antigo.
        if (allRows.length < paginas * PAGE) return allRows;
    }
    let from = allRows.length;
    while (true) {
        const { data, error } = await pagina(from);
        if (error) throw error;
        const rows = data || [];
        allRows.push(...rows);
        if (rows.length < PAGE) break;
        from += PAGE;
    }
    return allRows;
}

async function getFilteredOrderedContactIds(contaId, f) {
    const empty = { orderedIds: [], contatosCount: 0, gruposCount: 0 };
    if (!contaId || !window.supabase) return empty;

    try {
        const etiquetaFilterIds = f.selectedEtiquetas.length
            ? f.selectedEtiquetas.map(x => Number(x)).filter(Number.isFinite)
            : (f.etiquetaVal ? [Number(f.etiquetaVal)].filter(Number.isFinite) : []);

        let restrictIds = null;
        if (etiquetaFilterIds.length) {
            const etSet = await fetchContatoIdsForEtiquetaFilter(contaId, etiquetaFilterIds);
            if (!etSet.size) return empty;
            restrictIds = etSet;
        }

        if (Number.isFinite(f.crmQid)) {
            const crmSet = await fetchContatoIdsForCrmFilter(f.crmQid, f.crmEidFilter);
            if (!crmSet.size) return empty;
            if (restrictIds) {
                restrictIds = new Set([...restrictIds].filter(id => crmSet.has(id)));
            } else {
                restrictIds = crmSet;
            }
            if (!restrictIds.size) return empty;
        }

        const baseRows = await fetchAllBaseContactRowsForFilter(contaId, f, restrictIds);
        const tipoById = new Map();
        baseRows.forEach(r => {
            const idNum = normBulkContactId(r.id);
            if (idNum == null) return;
            tipoById.set(idNum, String(r.tipo || 'contato').toLowerCase());
        });
        const orderedIds = baseRows.map(r => normBulkContactId(r.id)).filter(k => k != null);
        let contatosCount = 0;
        let gruposCount = 0;
        orderedIds.forEach(id => {
            const t = tipoById.get(id);
            if (t === 'grupo') gruposCount += 1;
            else contatosCount += 1;
        });
        return { orderedIds, contatosCount, gruposCount };
    } catch (err) {
        console.warn('getFilteredOrderedContactIds:', err);
        return empty;
    }
}

async function loadFilteredContactsPage() {
    const contaId = currentContaIdForContacts;
    if (!contaId || !window.supabase) {
        filteredContacts = [];
        filteredServerMode = true;
        filteredTotalCount = 0;
        filteredContatosOnlyCount = 0;
        filteredGroupsOnlyCount = 0;
        return;
    }
    const f = getCurrentContactsFilterState();
    const filteredInfo = await getFilteredOrderedContactIds(contaId, f);
    const orderedIds = filteredInfo.orderedIds || [];
    filteredTotalCount = orderedIds.length;
    filteredContatosOnlyCount = Number(filteredInfo.contatosCount || 0);
    filteredGroupsOnlyCount = Number(filteredInfo.gruposCount || 0);
    filteredServerMode = true;
    const start = Math.max(0, (currentPage - 1) * contactsPerPage);
    const pageIds = orderedIds.slice(start, start + contactsPerPage);
    if (!pageIds.length) {
        filteredContacts = [];
        return;
    }
    const { data: contatosData, error } = await window.supabase
        .from('SAAS_Contatos')
        .select('id, nome, telefone, email, created_at, variaveis, tipo, lid, fotoPerfil, validado')
        .eq('contaId', contaId)
        .in('id', pageIds);
    if (error || !contatosData) {
        filteredContacts = [];
        return;
    }
    const { mapped, contatoIds } = await enrichContactsFromRows(contaId, contatosData);
    const byId = new Map(mapped.map(c => [normBulkContactId(c.id), c]));
    filteredContacts = pageIds.map(id => byId.get(id)).filter(Boolean);
    await refreshContactCrmQuadroMap(contaId, contatoIds);
}

async function loadContacts() {
    let contaId;
    try { contaId = await obterUserIdComStatus(); } catch (e) { if (e.message === 'STATUS_BLOQUEADO') return; throw e; }
    if (!contaId) { window.location.href = '__HUB_BACK_URL__/login'; return; }

    const etiquetasProntas = loadEtiquetas(contaId);

    const tbody = document.getElementById('contactsTableBody');
    bulkSelectedContactIds.clear();
    updateContactsBulkBarUI();
    tbody.innerHTML = getContactsTableSkeletonHtml(5);
    currentContaIdForContacts = contaId;
    contactsLastLoadedPage = 0;
    contactsFullyLoaded = false;
    // Etiquetas, contagens e a 1ª página de contatos saem juntas; as etiquetas e o CRM
    // dos contatos da página saem assim que ela chega (antes, cada passo esperava o anterior).
    const pagina = fetchContatosPageByConta(contaId, 1);
    const detalhesPagina = pagina.then(({ data, error: e }) => e ? null : Promise.all([
        enrichContactsFromRows(contaId, data || []),
        window.supabase.from('SAAS_Quadros').select('id, nome').eq('contaId', contaId).order('nome', { ascending: true }),
        refreshContactCrmQuadroMap(contaId, (data || []).map(c => c.id))
    ]));
    detalhesPagina.catch(() => {});
    const [, , { data: contatosData, error }] = await Promise.all([
        etiquetasProntas,
        refreshGlobalCounts(contaId, etiquetasProntas),
        pagina
    ]);

    if (error) {
        tbody.innerHTML = '<tr><td colspan="6" style="text-align:center;padding:30px;color:#ff4444;">Erro ao carregar: ' + error.message + '</td></tr>';
        allContacts = [];
        contactCrmCardsByContact = new Map();
        populateCrmFilterSelect([], '');
        void syncCrmEtapaFilterForSelection('');
    } else {
        const [{ mapped }, { data: quadrosCrm }] = await detalhesPagina;
        allContacts = mapped;
        contactsLastLoadedPage = 1;
        contactsFullyLoaded = allContacts.length >= totalContactsCount;
        const prevCrm = (document.getElementById('crmQuadroFilter')?.value || '').trim();
        const prevEtapa = (document.getElementById('crmEtapaFilter')?.value || '').trim();
        populateCrmFilterSelect(quadrosCrm || [], prevCrm);
        await syncCrmEtapaFilterForSelection(prevEtapa);
    }
    await applyFilters();
}

async function applyFilters() {
    const activeFilters = hasActiveContactFilters();
    if (activeFilters) {
        currentPage = 1;
        await loadFilteredContactsPage();
        pruneBulkSelectionToFiltered();
        renderTable();
        renderEtiquetasLateral();
        updateKPIs();
        return;
    }
    const searchRaw = (document.getElementById('searchFilter')?.value || '').trim();
    const search = searchRaw.toLowerCase();
    const dateFromVal = (document.getElementById('dateFrom')?.value || '').trim();
    const dateToVal = (document.getElementById('dateTo')?.value || '').trim();
    const etiquetaVal = (document.getElementById('etiquetaFilter')?.value || '').trim();
    const crmRaw = (document.getElementById('crmQuadroFilter')?.value || '').trim();
    const crmQid = crmRaw === '' ? null : parseInt(crmRaw, 10);
    const crmERaw = (document.getElementById('crmEtapaFilter')?.value || '').trim();
    const crmEidFilter = crmERaw === '' ? null : parseInt(crmERaw, 10);

    const dateFrom = parseDateStr(dateFromVal);
    const dateTo = parseDateStr(dateToVal);
    const searchDigits = search.replace(/\D/g, '');

    filteredContacts = allContacts.filter(c => {
        const telefoneOuWhatsapp = c.tipo === 'grupo' ? (c.variaveis?.whatsappId || '') : (c.telefone || '');
        const nomeLc = (c.nome || '').toLowerCase();
        const emailLc = (c.email || '').toLowerCase();
        const phoneDigits = telefoneOuWhatsapp.replace(/\D/g, '');
        const matchNome = search && nomeLc.includes(search);
        const matchEmail = search && emailLc.includes(search);
        const matchPhone = searchDigits.length > 0 && phoneDigits.includes(searchDigits);
        const matchSearch = !search || matchNome || matchEmail || matchPhone;
        const currentTipo = String(c.tipo || 'contato').toLowerCase();
        const matchTipo = selectedTiposFilter.includes(currentTipo);
        if (Number.isFinite(crmQid)) {
            const eid = Number.isFinite(crmEidFilter) ? crmEidFilter : null;
            if (!contactMatchesCrmFilter(c, crmQid, eid)) return false;
        }
        let matchEtiqueta = true;
        if (selectedEtiquetasFilter.length > 0) {
            matchEtiqueta = c.etiquetaIds && c.etiquetaIds.some(eid => selectedEtiquetasFilter.includes(String(eid)));
        } else if (etiquetaVal) {
            matchEtiqueta = c.etiquetaIds && c.etiquetaIds.some(eid => String(eid) === String(etiquetaVal));
        }
        if (!matchSearch || !matchEtiqueta || !matchTipo) return false;
        if (!dateFrom && !dateTo) return true;
        const d = c.created_at ? new Date(c.created_at) : null;
        if (!d || isNaN(d.getTime())) return false;
        const dDate = new Date(d.getFullYear(), d.getMonth(), d.getDate());
        if (dateFrom) {
            const fromDate = new Date(dateFrom.getFullYear(), dateFrom.getMonth(), dateFrom.getDate());
            if (dDate < fromDate) return false;
        }
        if (dateTo) {
            const toDate = new Date(dateTo.getFullYear(), dateTo.getMonth(), dateTo.getDate());
            if (dDate > toDate) return false;
        }
        return true;
    });
    pruneBulkSelectionToFiltered();
    currentPage = 1;
    filteredServerMode = false;
    filteredTotalCount = filteredContacts.length;
    renderTable();
    renderEtiquetasLateral();
    updateKPIs();
}

function formatDate(s) {
    if (!s) return '-';
    const d = new Date(s);
    return d.toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit', year: 'numeric' });
}

function getDisplayPhone(c) {
    if (c.tipo === 'grupo') return c.variaveis?.whatsappId || '';
    const t = c.telefone || '';
    if (!t) return '';
    return t.replace(/@s\.whatsapp\.net$/i, '');
}

function buildContactTableAvatarHtml(c) {
    const isGrupo = c.tipo === 'grupo';
    const tipoClass = isGrupo ? 'grupo' : 'contato';
    const iconSvg = isGrupo
        ? '<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M23 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path>'
        : '<path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle>';
    const fp = (c.fotoPerfil || '').trim();
    if (fp) {
        return '<div class="contact-avatar has-photo ' + tipoClass + '"><img src="' + escapeHtml(fp) + '" alt="" loading="lazy" decoding="async" onerror="this.onerror=null;this.style.display=\'none\';var p=this.parentElement;if(p){p.classList.remove(\'has-photo\');var f=p.querySelector(\'.avatar-fallback\');if(f)f.style.display=\'flex\';}"><div class="avatar-fallback"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">' + iconSvg + '</svg></div></div>';
    }
    return '<div class="contact-avatar ' + tipoClass + '"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">' + iconSvg + '</svg></div>';
}

function buildContactDetailHeroAvatarHtml(c) {
    const isGrupo = c.tipo === 'grupo';
    const heroTipoClass = isGrupo ? 'grupo' : 'contato';
    const iconSvgInner = isGrupo
        ? '<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M23 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path>'
        : '<path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle>';
    const fp = (c.fotoPerfil || '').trim();
    if (fp) {
        return '<div class="contact-detail-hero-avatar has-photo ' + heroTipoClass + '"><img src="' + escapeHtml(fp) + '" alt="" class="contact-detail-hero-photo" onerror="this.onerror=null;this.style.display=\'none\';var p=this.parentElement;if(p){p.classList.remove(\'has-photo\');var f=p.querySelector(\'.avatar-fallback\');if(f)f.style.display=\'flex\';}"><div class="avatar-fallback"><svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">' + iconSvgInner + '</svg></div></div>';
    }
    return '<div class="contact-detail-hero-avatar ' + heroTipoClass + '"><svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">' + iconSvgInner + '</svg></div>';
}

function onContactRowClick(ev, id) {
    if (ev.target.closest && ev.target.closest('.contact-row-menu')) return;
    if (ev.target.closest && (ev.target.closest('.contacts-td-checkbox') || ev.target.closest('.contacts-row-checkbox'))) return;
    openContactDetailModal(id);
}

function closeContactDetailEtiquetaPicker() {
    const p = document.getElementById('contactDetailEtiquetaPicker');
    const b = document.getElementById('contactDetailEtiquetaAddBtn');
    if (p) { p.hidden = true; p.classList.remove('open'); }
    if (b) b.setAttribute('aria-expanded', 'false');
}

function closeContactDetailModal() {
    closeContactDetailEtiquetaPicker();
    closeContactDetailNotaCompleta();
    document.getElementById('contactDetailModal')?.classList.remove('active');
    contactDetailId = null;
}

function closeChatConnectionModal() {
    document.getElementById('chatConnectionModal')?.classList.remove('active');
    pendingChatContext = null;
}

function formatConexaoLabelForChat(cx) {
    if (!cx) return 'Conexão sem identificacao';
    const nome = (cx.NomeConexao || cx.instanceName || '').trim();
    const tel = (cx.Telefone || '').trim();
    if (nome && tel) return nome + ' (' + tel + ')';
    if (nome) return nome;
    if (tel) return tel;
    return 'Conexão #' + String(cx.id || '-');
}

async function fetchAvailableConnections(contaId) {
    const { data, error } = await window.supabase
        .from('SAAS_Conexões')
        .select('id, NomeConexao, instanceName, Telefone')
        .eq('contaId', contaId)
        .order('NomeConexao', { ascending: true, nullsFirst: false })
        .order('id', { ascending: true });
    if (error) throw error;
    return data || [];
}

function openChatConnectionModal(contactCtx, conexões) {
    const sel = document.getElementById('chatConnectionSelect');
    if (!sel) return;
    sel.innerHTML = (conexões || []).map(cx =>
        `<option value="${escapeHtml(String(cx.id))}">${escapeHtml(formatConexaoLabelForChat(cx))}</option>`
    ).join('');
    pendingChatContext = contactCtx;
    document.getElementById('chatConnectionModal')?.classList.add('active');
}

const MSG_CONVERSA_ATRIBUIDA_OUTRO_MEMBRO = 'Não foi possivel iniciar uma conversa com essa contato pois já existe uma conversa atribuida a outro membro. Peça para o administrador da sua conta transferir o atendimento.';

async function resolveOrCreateConversationForConnection(ctx, idConexao) {
    const digits = ctx.telefoneRaw.replace(/\D/g, '');
    const noSuffix = ctx.telefoneRaw.replace(/@s\.whatsapp\.net$/i, '').trim();
    const telefoneVariants = [...new Set([ctx.telefoneRaw, noSuffix, digits && digits + '@s.whatsapp.net'].filter(Boolean))];

    let conversaId = null;
    const { data: byContato } = await window.supabase
        .from('SAAS_Conversas_Agentes')
        .select('id, ultimaMensagem')
        .eq('contaId', ctx.contaId)
        .eq('contatoId', ctx.contatoId)
        .eq('idConexao', idConexao)
        .order('ultimaMensagem', { ascending: false, nullsFirst: false })
        .limit(1);
    if (byContato && byContato[0]?.id) conversaId = byContato[0].id;

    if (!conversaId && telefoneVariants.length) {
        const { data: byTel } = await window.supabase
            .from('SAAS_Conversas_Agentes')
            .select('id, ultimaMensagem')
            .eq('contaId', ctx.contaId)
            .eq('idConexao', idConexao)
            .in('telefone', telefoneVariants)
            .order('ultimaMensagem', { ascending: false, nullsFirst: false })
            .limit(1);
        if (byTel && byTel[0]?.id) conversaId = byTel[0].id;
    }

    if (!conversaId) {
        const telefoneInsert = ctx.telefoneRaw.includes('@') ? ctx.telefoneRaw : (noSuffix || ctx.telefoneRaw);
        const insertPayload = {
            contaId: ctx.contaId,
            idConexao,
            telefone: telefoneInsert,
            contatoId: ctx.contatoId,
            nomeConversa: ctx.nomeConversa,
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
                    .eq('contaId', ctx.contaId)
                    .eq('contatoId', ctx.contatoId)
                    .eq('idConexao', idConexao)
                    .maybeSingle();
                if (again?.id) conversaId = again.id;
            }
            if (!conversaId) {
                if (insErr.code === '23505') throw new Error(MSG_CONVERSA_ATRIBUIDA_OUTRO_MEMBRO);
                throw new Error(insErr.message || 'erro');
            }
        } else if (inserted?.id) {
            conversaId = inserted.id;
        }
    }
    return conversaId;
}

async function confirmChatConnection() {
    const ctx = pendingChatContext;
    if (!ctx) return;
    const sel = document.getElementById('chatConnectionSelect');
    const idConexao = Number(sel?.value || 0);
    if (!idConexao) {
        showToast('Selecione uma conexão para continuar.', 'error');
        return;
    }

    const btn = document.getElementById('chatConnectionConfirmBtn');
    if (btn) { btn.disabled = true; btn.textContent = 'Abrindo...'; }
    try {
        const conversaId = await resolveOrCreateConversationForConnection(ctx, idConexao);
        if (!conversaId) {
            showToast('Não foi possivel abrir o chat.', 'error');
            return;
        }
        closeChatConnectionModal();
        window.location.href = CHAT_PAGE_URL + '?conversa=' + encodeURIComponent(String(conversaId));
    } catch (e) {
        const msg = e?.message || 'erro';
        showToast(msg === MSG_CONVERSA_ATRIBUIDA_OUTRO_MEMBRO ? msg : 'Não foi possivel abrir a conversa: ' + msg, 'error');
    } finally {
        if (btn) { btn.disabled = false; btn.textContent = 'Conversar'; }
    }
}

function rebuildEtiquetaMetaForContact(c) {
    const ids = c.etiquetaIds || [];
    const nomes = [];
    const cores = [];
    ids.forEach(eid => {
        const obj = allEtiquetas[String(eid)] || allEtiquetas[eid];
        const nome = obj && typeof obj === 'object' ? (obj.nome || '-') : (obj || '-');
        const cor = obj && typeof obj === 'object' && obj.cor ? obj.cor : '#6b7280';
        nomes.push(nome);
        cores.push(cor);
    });
    c.etiquetaNomes = nomes;
    c.etiquetaCores = cores;
    c.etiqueta = nomes.length ? nomes.join(', ') : '-';
}

function applyEtiquetaToContactMemory(cid, eid, add) {
    const c = findContactById(cid);
    if (!c) return;
    const sid = String(eid);
    const set = new Set((c.etiquetaIds || []).map(x => String(x)));
    if (add) set.add(sid); else set.delete(sid);
    c.etiquetaIds = [...set].map(x => parseInt(x, 10)).filter(n => !isNaN(n));
    rebuildEtiquetaMetaForContact(c);
}

async function contactDetailSetEtiqueta(etiquetaIdStr, add) {
    const cid = contactDetailId;
    const eid = parseInt(etiquetaIdStr, 10);
    if (cid == null || isNaN(eid)) throw new Error('Dados invalidos.');
    let contaId;
    try { contaId = await obterUserIdComStatus(); } catch (e) {
        if (e.message === 'STATUS_BLOQUEADO') throw new Error('Conta bloqueada.');
        throw e;
    }
    if (!contaId) throw new Error('Sessao expirada.');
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

function buildContactDetailEtiquetaChipsHtml(c) {
    const ids = c.etiquetaIds || [];
    if (!ids.length) {
        return '<span class="contact-detail-etiquetas-empty-hint">Nenhuma etiqueta vinculada.</span>';
    }
    return ids.map(eid => {
        const obj = allEtiquetas[String(eid)] || allEtiquetas[eid];
        const nome = obj && typeof obj === 'object' ? (obj.nome || 'Sem nome') : '-';
        const cor = obj && typeof obj === 'object' && obj.cor ? String(obj.cor).trim() : '#6b7280';
        const safeCor = /^#[0-9a-fA-F]{6}$/i.test(cor) ? cor : '#6b7280';
        const isHex = /^#[0-9a-fA-F]{6}$/.test(safeCor);
        const bg = isHex ? safeCor + '28' : 'rgba(107,114,128,0.2)';
        const eidStr = String(eid);
        return '<span class="contact-detail-etiqueta-chip etiqueta-tag" style="background:' + bg + ';color:' + safeCor + ';border-color:' + safeCor + '33">' +
            '<span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;max-width:200px">' + escapeHtml(nome) + '</span>' +
            '<button type="button" class="contact-detail-etiqueta-chip-remove" aria-label="Remover etiqueta" onclick="event.stopPropagation();contactDetailRemoveEtiquetaChip(\'' + eidStr + '\')">&times;</button>' +
            '</span>';
    }).join('');
}

function buildContactDetailEtiquetaPickerRowsHTML(c) {
    const entries = Object.keys(allEtiquetas || {}).map(id => {
        const obj = allEtiquetas[id];
        if (!obj) return null;
        const nome = typeof obj === 'object' ? (obj.nome || 'Sem nome') : String(obj);
        const cor = typeof obj === 'object' && obj.cor ? obj.cor : '#6b7280';
        return { id: String(id), nome, cor };
    }).filter(Boolean).sort((a, b) => a.nome.localeCompare(b.nome, 'pt-BR'));
    if (entries.length === 0) {
        return '<div class="contact-detail-etiqueta-empty">Nenhuma etiqueta na conta. Crie uma nova abaixo ou na barra lateral.</div>';
    }
    const idsSet = new Set((c.etiquetaIds || []).map(x => String(x)));
    return entries.map(({ id, nome, cor }) => {
        const on = idsSet.has(String(id));
        const safeCor = /^#[0-9a-fA-F]{6}$/i.test(String(cor).trim()) ? String(cor).trim() : '#6b7280';
        return '<button type="button" class="contact-detail-etiqueta-pick-row' + (on ? ' is-on' : '') + '" onclick="contactDetailPickerSelectEtiqueta(\'' + id + '\')">' +
            '<span class="contact-detail-etiqueta-pick-dot" style="background:' + escapeHtml(safeCor) + '"></span>' +
            '<span class="contact-detail-etiqueta-pick-label">' + escapeHtml(nome) + '</span>' +
            '<span class="contact-detail-etiqueta-pick-check">' + (on ? '&#10003;' : '') + '</span>' +
            '</button>';
    }).join('');
}

function buildContactDetailEtiquetasWrapHTML(c) {
    return '<div class="contact-detail-etiquetas-wrap">' +
        '<div class="contact-detail-etiquetas-bar">' +
        '<div id="contactDetailEtiquetasChips" class="contact-detail-etiquetas-chips">' + buildContactDetailEtiquetaChipsHtml(c) + '</div>' +
        '<button type="button" class="contact-detail-etiqueta-add" id="contactDetailEtiquetaAddBtn" aria-label="Adicionar etiquetas" aria-expanded="false" onclick="event.stopPropagation();contactDetailToggleEtiquetaPicker()">+</button>' +
        '</div>' +
        '<div id="contactDetailEtiquetaPicker" class="contact-detail-etiqueta-picker" hidden>' +
        '<p class="contact-detail-etiqueta-picker-head">Todas as etiquetas</p>' +
        '<div id="contactDetailEtiquetaPickerList" class="contact-detail-etiqueta-picker-list"></div>' +
        '<button type="button" class="contact-detail-link-new" onclick="openCreateEtiquetaModalFromContactDetail()"><span aria-hidden="true">+</span> Criar nova etiqueta</button>' +
        '</div></div>';
}

function contactDetailSyncEtiquetasDom() {
    const cid = contactDetailId;
    if (cid == null) return;
    const c = findContactById(cid);
    if (!c) return;
    const chips = document.getElementById('contactDetailEtiquetasChips');
    if (chips) chips.innerHTML = buildContactDetailEtiquetaChipsHtml(c);
    const picker = document.getElementById('contactDetailEtiquetaPicker');
    if (picker && !picker.hidden) {
        const list = document.getElementById('contactDetailEtiquetaPickerList');
        if (list) list.innerHTML = buildContactDetailEtiquetaPickerRowsHTML(c);
    }
}

function contactDetailToggleEtiquetaPicker() {
    const p = document.getElementById('contactDetailEtiquetaPicker');
    const b = document.getElementById('contactDetailEtiquetaAddBtn');
    if (!p) return;
    const willOpen = p.hidden;
    p.hidden = !willOpen;
    if (b) b.setAttribute('aria-expanded', willOpen ? 'true' : 'false');
    if (willOpen) {
        const cid = contactDetailId;
        const c = cid != null ? findContactById(cid) : null;
        const list = document.getElementById('contactDetailEtiquetaPickerList');
        if (list && c) list.innerHTML = buildContactDetailEtiquetaPickerRowsHTML(c);
    }
}

async function contactDetailPickerSelectEtiqueta(etiquetaIdStr) {
    const cid = contactDetailId;
    if (cid == null) return;
    const c = findContactById(cid);
    if (!c) return;
    const had = (c.etiquetaIds || []).some(x => String(x) === String(etiquetaIdStr));
    const wantAdd = !had;
    try {
        await contactDetailSetEtiqueta(etiquetaIdStr, wantAdd);
        applyEtiquetaToContactMemory(cid, parseInt(etiquetaIdStr, 10), wantAdd);
        applyFilters();
        contactDetailSyncEtiquetasDom();
        showToast(wantAdd ? 'Etiqueta adicionada.' : 'Etiqueta removida.', 'success');
    } catch (err) {
        showToast((err && err.message) || 'Erro ao atualizar etiquetas.', 'error');
    }
}

async function contactDetailRemoveEtiquetaChip(etiquetaIdStr) {
    const cid = contactDetailId;
    if (cid == null) return;
    const c = findContactById(cid);
    if (!c) return;
    const had = (c.etiquetaIds || []).some(x => String(x) === String(etiquetaIdStr));
    if (!had) return;
    try {
        await contactDetailSetEtiqueta(etiquetaIdStr, false);
        applyEtiquetaToContactMemory(cid, parseInt(etiquetaIdStr, 10), false);
        applyFilters();
        contactDetailSyncEtiquetasDom();
        showToast('Etiqueta removida.', 'success');
    } catch (err) {
        showToast((err && err.message) || 'Erro ao remover etiqueta.', 'error');
    }
}

function openCreateEtiquetaModalFromContactDetail() {
    closeContactDetailEtiquetaPicker();
    openCreateEtiquetaModal();
}

async function fetchCrmCardsForContact(contatoId) {
    const { data: cards, error } = await window.supabase
        .from('SAAS_Cards_Quadros')
        .select('id, nome, valor, observacoes, quadroId, etapaQuadroId')
        .eq('contatoId', contatoId);
    if (error || !cards || cards.length === 0) return [];
    const qIds = [...new Set(cards.map(c => c.quadroId).filter(Boolean))];
    const eIds = [...new Set(cards.map(c => c.etapaQuadroId).filter(Boolean))];
    const qMap = {};
    const eMap = {};
    if (qIds.length) {
        const { data: qs } = await window.supabase.from('SAAS_Quadros').select('id, nome').in('id', qIds);
        (qs || []).forEach(q => { qMap[q.id] = q.nome || ('Quadro ' + q.id); });
    }
    const eTipoMap = {};
    if (eIds.length) {
        const { data: es } = await window.supabase.from('SAAS_Etapas_Quadros').select('id, nome, tipoEtapa').in('id', eIds);
        (es || []).forEach(e => {
            eMap[e.id] = e.nome || ('Etapa ' + e.id);
            eTipoMap[e.id] = e.tipoEtapa || null;
        });
    }
    return cards.map(c => ({
        ...c,
        quadroNome: c.quadroId != null ? (qMap[c.quadroId] || '-') : '-',
        etapaNome: c.etapaQuadroId != null ? (eMap[c.etapaQuadroId] || '-') : '-',
        etapaTipo: c.etapaQuadroId != null ? (eTipoMap[c.etapaQuadroId] || null) : null
    }));
}

function formatConexaoLabelForNota(cx, idConexao) {
    if (cx) {
        const n = (cx.NomeConexao || cx.instanceName || cx.Telefone || '').trim();
        if (n) return n;
    }
    if (idConexao != null && idConexao !== '') return 'Conexão #' + idConexao;
    return 'Conexão não identificada';
}

async function fetchConversationNotasForContact(contatoId, contaId) {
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
        conexaoLabel: formatConexaoLabelForNota(cxMap[r.idConexao], r.idConexao)
    }));
    list.sort((a, b) => {
        const ta = a.ultimaMensagem ? new Date(a.ultimaMensagem).getTime() : 0;
        const tb = b.ultimaMensagem ? new Date(b.ultimaMensagem).getTime() : 0;
        if (tb !== ta) return tb - ta;
        return (Number(b.conversaId) || 0) - (Number(a.conversaId) || 0);
    });
    return list;
}

function escapeHtmlAttr(s) {
    return String(s ?? '')
        .replace(/&/g, '&amp;')
        .replace(/"/g, '&quot;')
        .replace(/</g, '&lt;');
}

function notaContatoPrecisaExpandir(texto) {
    const t = String(texto || '');
    if (!t.trim()) return false;
    if (t.split(/\r?\n/).length > 3) return true;
    return t.length > 200;
}

function openContactDetailNotaCompletaFromBtn(btn) {
    if (!btn) return;
    const enc = btn.getAttribute('data-nota-enc');
    const encTitle = btn.getAttribute('data-nota-title');
    try {
        const text = decodeURIComponent(enc || '');
        const title = encTitle ? decodeURIComponent(encTitle) : 'Nota';
        openContactDetailNotaCompleta(title, text);
    } catch (e) {
        showToast('Não foi possivel abrir a nota.', 'error');
    }
}

function openContactDetailNotaCompleta(titulo, texto) {
    const ov = document.getElementById('modalNotaCompletaContatoOverlay');
    const tEl = document.getElementById('modalNotaCompletaContatoTitulo');
    const bEl = document.getElementById('modalNotaCompletaContatoBody');
    if (!ov || !tEl || !bEl) return;
    tEl.textContent = titulo || 'Nota';
    bEl.textContent = texto || '';
    ov.classList.add('active');
}

function closeContactDetailNotaCompleta() {
    document.getElementById('modalNotaCompletaContatoOverlay')?.classList.remove('active');
}

function buildContactDetailNotasHtml(notasList) {
    if (!notasList || notasList.length === 0) {
        return '<p class="contact-detail-notas-empty">Nenhuma nota registrada nas conversas vinculadas a este contato.</p>';
    }
    return '<div class="contact-detail-notas-scroll">' + notasList.map(n => {
        const precisa = notaContatoPrecisaExpandir(n.nota);
        const bodyClass = 'contact-detail-note-body' + (precisa ? ' contact-detail-note-body--clamped' : '');
        const enc = escapeHtmlAttr(encodeURIComponent(n.nota || ''));
        const encTit = escapeHtmlAttr(encodeURIComponent(n.conexaoLabel || 'Nota'));
        const expandBtn = precisa
            ? '<button type="button" class="contact-detail-note-expand" data-nota-enc="' + enc + '" data-nota-title="' + encTit + '" onclick="openContactDetailNotaCompletaFromBtn(this)">Expandir</button>'
            : '';
        return '<article class="contact-detail-sticky-note">' +
            '<div class="contact-detail-note-conexão"><span class="contact-detail-note-conexão-dot" aria-hidden="true"></span>' +
            '<span>' + escapeHtml(n.conexaoLabel) + '</span></div>' +
            '<p class="' + bodyClass + '">' + escapeHtml(n.nota) + '</p>' +
            expandBtn +
            '</article>';
    }).join('') + '</div>';
}

function buildContactDetailFloatingSkeletonHtml() {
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

function buildContactDetailCampoSkeletonHtml() {
    return '<div class="contact-detail-cp-row" role="status" aria-live="polite" aria-busy="true">' +
        '<div style="min-width:0;flex:1;display:flex;flex-direction:column;gap:8px">' +
        '<div class="contact-detail-msk-bubble contact-detail-msk-bubble--sm" style="width:110px;height:12px;border-radius:8px"></div>' +
        '<div class="contact-detail-msk-bubble contact-detail-msk-bubble--md" style="width:min(220px,80%);height:18px;border-radius:8px"></div>' +
        '</div>' +
        '<div class="contact-detail-msk-avatar" style="width:30px;height:30px;border-radius:8px"></div>' +
        '</div>';
}

function contactDetailCrmTipoIconHtml(tipo) {
    const t = String(tipo || '').trim();
    if (t === 'venda') {
        return '<span class="contact-detail-crm-tipo-icon venda" title="Etapa de venda" aria-label="Etapa de venda"><span class="material-symbols-rounded" aria-hidden="true">payments</span></span>';
    }
    if (t === 'perda') {
        return '<span class="contact-detail-crm-tipo-icon perda" title="Etapa de perda" aria-label="Etapa de perda"><span class="material-symbols-rounded" aria-hidden="true">close</span></span>';
    }
    if (t === 'agendamento') {
        return '<span class="contact-detail-crm-tipo-icon agendamento" title="Etapa de agendamento" aria-label="Etapa de agendamento"><span class="material-symbols-rounded" aria-hidden="true">event</span></span>';
    }
    return '';
}

function buildContactDetailCrmHtml(crmItems) {
    if (!crmItems || crmItems.length === 0) {
        return '<p class="contact-detail-crm-empty">Nenhum card de CRM vinculado a este contato.</p>';
    }
    const inner = crmItems.map(card => {
        const valStr = card.valor != null && card.valor !== '' ? 'Valor: ' + card.valor : '';
        const obs = card.observacoes ? escapeHtml(card.observacoes) : '';
        const qid = Number(card.quadroId);
        const cidCard = Number(card.id);
        const podeAbrirQuadro = Number.isFinite(qid) && Number.isFinite(cidCard);
        const btnOlho = podeAbrirQuadro
            ? '<button type="button" class="contact-detail-crm-open-etapas" title="Ver no quadro CRM" aria-label="Abrir este card no CRM Etapas" data-quadro-id="' + qid + '" data-card-id="' + cidCard + '"><span class="material-symbols-rounded" aria-hidden="true">visibility</span></button>'
            : '';
        const tipoIcon = contactDetailCrmTipoIconHtml(card.etapaTipo);
        const linhaQuadro = 'Quadro: ' + escapeHtml(card.quadroNome) + ' · Etapa: ' + escapeHtml(card.etapaNome) + tipoIcon;
        const primeiraLinha = btnOlho
            ? '<div class="contact-detail-crm-toprow">' +
                '<div class="contact-detail-crm-meta contact-detail-crm-meta--grow">' + linhaQuadro + '</div>' +
                btnOlho +
                '</div>'
            : '<div class="contact-detail-crm-meta">' + linhaQuadro + '</div>';
        return '<div class="contact-detail-crm-item">' +
            primeiraLinha +
            (valStr ? '<div class="contact-detail-crm-meta" style="margin-top:4px;">' + escapeHtml(valStr) + '</div>' : '') +
            (obs ? '<div class="contact-detail-crm-meta" style="margin-top:6px;">' + obs + '</div>' : '') +
            '</div>';
    }).join('');
    return '<div class="contact-detail-crm-scroll">' + inner + '</div>';
}

function buildContactDetailPhoneValueHtml(c, phoneShow, isGrupo) {
    const phone = phoneShow || '-';
    if (isGrupo || phone === '-') return escapeHtml(phone);
    const checkSvg = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>';
    if (c.validado === true) {
        return '<span class="contact-detail-phone-inline">' +
            '<span>' + escapeHtml(phone) + '</span>' +
            '<span class="contact-phone-validated-badge" title="Número validado no WhatsApp">' + checkSvg + '</span>' +
            '</span>';
    }
    return '<span class="contact-detail-phone-inline">' +
        '<span>' + escapeHtml(phone) + '</span>' +
        '<button type="button" class="contact-detail-verify-btn" data-verify-contact-id="' + escapeHtml(String(c.id)) + '" onclick="handleVerifyContact(' + c.id + ')" title="Validar número no WhatsApp">Validar</button>' +
        '</span>';
}

async function openContactDetailModal(id) {
    closeRowMenu();
    let c = findContactById(id);
    if (!c) {
        let contaId;
        try { contaId = await obterUserIdComStatus(); } catch (e) { if (e.message === 'STATUS_BLOQUEADO') return; }
        if (contaId) {
            c = await fetchContactRowById(contaId, id);
            if (c) upsertContactInLocalLists(c);
        }
    }
    if (!c) return;
    contactDetailId = id;
    const isGrupo = c.tipo === 'grupo';
    const phoneFull = isGrupo ? (c.variaveis?.whatsappId || '') : (c.telefone || '');
    const phoneShow = isGrupo ? phoneFull : getDisplayPhone(c);
    const titleEl = document.getElementById('contactDetailModalTitle');
    const subEl = document.getElementById('contactDetailModalSubtitle');
    const bodyEl = document.getElementById('contactDetailModalBody');
    const btnConv = document.getElementById('contactDetailConversarBtn');
    if (titleEl) titleEl.textContent = c.nome || 'Detalhes do contato';
    if (subEl) {
        const bits = [];
        if (phoneShow) bits.push(phoneShow);
        bits.push(isGrupo ? 'Grupo WhatsApp' : 'Contato');
        subEl.textContent = bits.join(' · ');
    }
    if (btnConv) {
        btnConv.disabled = isGrupo;
        btnConv.title = isGrupo ? 'Chat disponivel apenas para contatos individuais (não grupos).' : '';
    }

    const heroTipoClass = isGrupo ? 'grupo' : 'contato';
    const lidStr = c.lid != null && c.lid !== '' && c.lid !== false ? String(c.lid) : '';
    const asyncSkel = buildContactDetailFloatingSkeletonHtml();
    const asyncSkelCampos = buildContactDetailCampoSkeletonHtml();

    if (bodyEl) {
        bodyEl.innerHTML =
            '<div class="contact-detail-hero">' +
            buildContactDetailHeroAvatarHtml(c) +
            '<div class="contact-detail-hero-text">' +
            '<span class="tipo-pill ' + heroTipoClass + '">' + escapeHtml(isGrupo ? 'Grupo' : 'Contato') + '</span>' +
            '</div></div>' +
            '<div class="contact-detail-card">' +
            '<h3 class="contact-detail-card-title">Dados</h3>' +
            '<div class="contact-detail-rows">' +
            '<div class="contact-detail-row"><span class="cdr-k">Telefone / ID</span><span class="cdr-v">' + buildContactDetailPhoneValueHtml(c, phoneShow, isGrupo) + '</span></div>' +
            '<div class="contact-detail-row"><span class="cdr-k">E-mail</span><span class="cdr-v">' + escapeHtml(c.email || '-') + '</span></div>' +
            '<div class="contact-detail-row"><span class="cdr-k">Criado em</span><span class="cdr-v">' + escapeHtml(formatDate(c.created_at)) + '</span></div>' +
            (lidStr ? '<div class="contact-detail-row"><span class="cdr-k">LID</span><span class="cdr-v">' + escapeHtml(lidStr) + '</span></div>' : '') +
            '</div></div>' +
            '<div class="contact-detail-card">' +
            '<h3 class="contact-detail-card-title">Etiquetas</h3>' +
            '<p class="contact-detail-card-hint">Etiquetas vinculadas ao contato. Toque em + para incluir ou remover.</p>' +
            buildContactDetailEtiquetasWrapHTML(c) +
            '</div>' +
            '<div class="contact-detail-card">' +
            '<h3 class="contact-detail-card-title">Campos personalizados</h3>' +
            '<p class="contact-detail-card-hint">Valores definidos para este contato. Use + para atribuir ou alterar.</p>' +
            '<div class="contact-detail-cp-bar">' +
            '<div class="contact-detail-cp-list contact-detail-scroll-max-10-cp" id="contactDetailCamposPersonalizadosMount">' + asyncSkelCampos + '</div>' +
            '<button type="button" class="contact-detail-cp-add" title="Atribuir valor" aria-label="Adicionar campo" onclick="openModalCampoPersonalizadoValor()">+</button>' +
            '</div></div>' +
            '<div class="contact-detail-card">' +
            '<h3 class="contact-detail-card-title">Notas das conversas</h3>' +
            '<p class="contact-detail-card-hint">Notas salvas no chat, por conexão WhatsApp.</p>' +
            '<div id="contactDetailNotasMount">' + asyncSkel + '</div></div>' +
            '<div class="contact-detail-card">' +
            '<h3 class="contact-detail-card-title">CRM</h3>' +
            '<div id="contactDetailCrmMount">' + asyncSkel + '</div></div>';
    }
    document.getElementById('contactDetailModal')?.classList.add('active');

    const openedForId = id;
    let crmItems = [];
    let notasList = [];
    try {
        let contaId = null;
        try {
            contaId = await obterUserIdComStatus();
        } catch (e) {
            if (e.message !== 'STATUS_BLOQUEADO') throw e;
        }
        const pCrm = fetchCrmCardsForContact(openedForId);
        const pNotas = contaId ? fetchConversationNotasForContact(openedForId, contaId) : Promise.resolve([]);
        [crmItems, notasList] = await Promise.all([pCrm, pNotas]);
    } catch (e) {
        if (e.message !== 'STATUS_BLOQUEADO') {
            console.warn('Detalhe contato (CRM/notas):', e);
        }
        crmItems = [];
        notasList = [];
    }

    if (contactDetailId !== openedForId) return;
    const crmEl = document.getElementById('contactDetailCrmMount');
    const notasEl = document.getElementById('contactDetailNotasMount');
    if (crmEl) {
        crmEl.innerHTML = buildContactDetailCrmHtml(crmItems);
        bindContactDetailCrmOpenButtons(crmEl);
    }
    if (notasEl) notasEl.innerHTML = buildContactDetailNotasHtml(notasList);
    void refreshContactDetailCamposPersonalizados(openedForId);
}

function formatValorCampoExibicao(tipo, valor) {
    if (valor == null || String(valor).trim() === '') return '—';
    const t = String(tipo || 'texto');
    if (t === 'boolean') {
        const s = String(valor).toLowerCase();
        if (s === 'true' || s === '1' || s === 'sim') return 'Sim';
        if (s === 'false' || s === '0' || s === 'não' || s === 'não') return 'Não';
        return String(valor);
    }
    if (t === 'data') {
        const d = String(valor).slice(0, 10);
        if (/^\d{4}-\d{2}-\d{2}$/.test(d)) {
            const [y, mo, da] = d.split('-');
            return da + '/' + mo + '/' + y;
        }
        return String(valor);
    }
    return String(valor);
}

async function refreshContactDetailCamposPersonalizados(contatoId) {
    const mount = document.getElementById('contactDetailCamposPersonalizadosMount');
    if (!mount || contatoId == null) return;
    try {
        let contaId = null;
        try { contaId = await obterUserIdComStatus(); } catch (e) { if (e.message !== 'STATUS_BLOQUEADO') throw e; }
        if (!contaId || !window.supabase) {
            mount.innerHTML = '<p class="contact-detail-etiquetas-empty-hint">Sessao indisponivel.</p>';
            return;
        }
        let rows = [];
        const qEmb = await window.supabase
            .from('SAAS_Valores_Campos_Personalizados')
            .select('id, idCampo, valor, created_at, SAAS_Campos_Personalizados(nome, tipo)')
            .eq('idContato', contatoId)
            .eq('contaId', contaId)
            .order('created_at', { ascending: false });
        if (!qEmb.error && qEmb.data) {
            rows = (qEmb.data || []).map(row => {
                const rel = row.SAAS_Campos_Personalizados;
                const cp = rel && !Array.isArray(rel) ? rel : (Array.isArray(rel) && rel[0] ? rel[0] : null);
                return {
                    id: row.id,
                    idCampo: row.idCampo,
                    valor: row.valor,
                    created_at: row.created_at || null,
                    _nome: cp ? cp.nome : null,
                    _tipo: cp ? cp.tipo : null
                };
            });
        } else {
            const { data: vals, error: e1 } = await window.supabase
                .from('SAAS_Valores_Campos_Personalizados')
                .select('id, idCampo, valor, created_at')
                .eq('idContato', contatoId)
                .eq('contaId', contaId)
                .order('created_at', { ascending: false });
            if (e1) throw e1;
            const base = vals || [];
            if (base.length === 0) {
                mount.innerHTML = '<p class="contact-detail-etiquetas-empty-hint">Nenhum valor preenchido.</p>';
                return;
            }
            const ids = [...new Set(base.map(r => r.idCampo).filter(Boolean))];
            const { data: campos, error: e2 } = await window.supabase
                .from('SAAS_Campos_Personalizados')
                .select('id, nome, tipo')
                .eq('contaId', contaId)
                .in('id', ids);
            if (e2) throw e2;
            const cmap = {};
            (campos || []).forEach(cp => { cmap[cp.id] = cp; });
            rows = base.map(r => ({
                id: r.id,
                idCampo: r.idCampo,
                valor: r.valor,
                created_at: r.created_at || null,
                _nome: cmap[r.idCampo] ? cmap[r.idCampo].nome : null,
                _tipo: cmap[r.idCampo] ? cmap[r.idCampo].tipo : null
            }));
        }
        if (rows.length === 0) {
            mount.innerHTML = '<p class="contact-detail-etiquetas-empty-hint">Nenhum valor preenchido.</p>';
            return;
        }
        const sorted = rows.slice().sort((a, b) => {
            const ta = a.created_at ? new Date(a.created_at).getTime() : 0;
            const tb = b.created_at ? new Date(b.created_at).getTime() : 0;
            if (tb !== ta) return tb - ta;
            return Number(b.id) - Number(a.id);
        });
        mount.innerHTML = sorted.map(r => {
            const nome = r._nome != null ? r._nome : ('Campo #' + r.idCampo);
            const tipo = r._tipo != null ? r._tipo : 'texto';
            const vid = Number(r.id);
            const idCampoNum = Number(r.idCampo);
            const disp = formatValorCampoExibicao(tipo, r.valor);
            const rawVal = r.valor == null ? '' : String(r.valor);
            const encTipo = encodeURIComponent(String(tipo));
            const encRaw = encodeURIComponent(rawVal);
            return '<div class="contact-detail-cp-row">' +
                '<div><p class="contact-detail-cp-row-k">' + escapeHtml(nome) + '</p>' +
                '<p class="contact-detail-cp-row-v">' + escapeHtml(disp) + '</p></div>' +
                '<div class="contact-detail-cp-actions">' +
                '<button type="button" class="contact-detail-cp-edit" aria-label="Editar valor" data-cp-vid="' + vid + '" data-cp-campo="' + idCampoNum + '" data-cp-tipo="' + escapeHtml(encTipo) + '" data-cp-raw="' + escapeHtml(encRaw) + '" onclick="editarModalCampoPersonalizadoValorFromBtn(this)"><span class="material-symbols-rounded" style="font-size:18px;line-height:1" aria-hidden="true">edit</span></button>' +
                '<button type="button" class="contact-detail-cp-remove" aria-label="Remover valor" onclick="removerValorCampoPersonalizado(' + vid + ')">&times;</button>' +
                '</div></div>';
        }).join('');
    } catch (err) {
        if (err && err.message !== 'STATUS_BLOQUEADO') console.warn('Campos personalizados:', err);
        mount.innerHTML = '<p class="contact-detail-etiquetas-empty-hint">Não foi possivel carregar.</p>';
    }
}

async function removerValorCampoPersonalizado(valorId) {
    if (!valorId || !window.supabase) return;
    let contaId;
    try { contaId = await obterUserIdComStatus(); } catch (e) { if (e.message === 'STATUS_BLOQUEADO') return; showToast('Sessao invalida.', 'error'); return; }
    if (!contaId) return;
    try {
        const { error } = await window.supabase.from('SAAS_Valores_Campos_Personalizados').delete().eq('id', valorId).eq('contaId', contaId);
        if (error) throw error;
        showToast('Valor removido.', 'success');
        if (contactDetailId != null) await refreshContactDetailCamposPersonalizados(contactDetailId);
    } catch (e) {
        showToast('Não foi possivel remover.', 'error');
    }
}

function mountModalCampoValorInputByTipo(tipo) {
    const wrap = document.getElementById('modalCampoValorDynamicMount');
    const lbl = document.getElementById('modalCampoValorValueLabel');
    if (!wrap) return;
    const t = String(tipo || 'texto');
    if (lbl) lbl.textContent = t === 'boolean' ? 'Valor' : 'Valor';
    if (t === 'boolean') {
        wrap.innerHTML = '<select id="modalCampoValorBoolean" class="form-select"><option value="true">Sim</option><option value="false">Não</option></select>';
        return;
    }
    if (t === 'número') {
        wrap.innerHTML = '<input type="number" id="modalCampoValorInputNum" class="form-input" step="any" placeholder="0">';
        return;
    }
    if (t === 'data') {
        wrap.innerHTML = '<input type="date" id="modalCampoValorInputDate" class="form-input">';
        return;
    }
    wrap.innerHTML = '<input type="text" id="modalCampoValorInputText" class="form-input" placeholder="Digite o valor">';
}

function onModalCampoValorSelectChange() {
    const sel = document.getElementById('modalCampoValorSelect');
    if (!sel) return;
    if (!sel.value || sel.value === '') {
        const wrap = document.getElementById('modalCampoValorDynamicMount');
        const lbl = document.getElementById('modalCampoValorValueLabel');
        if (lbl) lbl.textContent = 'Valor';
        if (wrap) {
            wrap.innerHTML = '<input type="text" id="modalCampoValorInputText" class="form-input" placeholder="Selecione um campo acima" disabled>';
        }
        return;
    }
    const opt = sel.options[sel.selectedIndex];
    const tipo = opt ? (opt.getAttribute('data-tipo') || 'texto') : 'texto';
    mountModalCampoValorInputByTipo(tipo);
}

async function openModalCampoPersonalizadoValor() {
    modalCampoValorRowId = null;
    bulkCampoTargetIds = null;
    const titulo = document.getElementById('modalCampoPersonalizadoTitulo');
    if (titulo) titulo.textContent = 'Atribuir campo';
    const modal = document.getElementById('modalCampoPersonalizadoValor');
    const sel = document.getElementById('modalCampoValorSelect');
    if (!modal || !sel || contactDetailId == null) return;
    sel.disabled = false;
    let contaId;
    try { contaId = await obterUserIdComStatus(); } catch (e) { if (e.message === 'STATUS_BLOQUEADO') return; showToast('Sessao invalida.', 'error'); return; }
    if (!contaId || !window.supabase) { showToast('Sessao invalida.', 'error'); return; }
    try {
        const { data: campos, error } = await window.supabase
            .from('SAAS_Campos_Personalizados')
            .select('id, nome, tipo')
            .eq('contaId', contaId)
            .order('nome', { ascending: true });
        if (error) throw error;
        const list = campos || [];
        if (list.length === 0) {
            showToast('Cadastre campos em Configurações primeiro.', 'info');
            return;
        }
        sel.innerHTML = '<option value="" selected>Selecione um campo</option>' + list.map(c =>
            '<option value="' + escapeHtml(String(c.id)) + '" data-tipo="' + escapeHtml(String(c.tipo || 'texto')) + '">' + escapeHtml(c.nome || ('Campo ' + c.id)) + '</option>'
        ).join('');
        onModalCampoValorSelectChange();
        modal.classList.add('active');
    } catch (e) {
        showToast('Não foi possivel carregar os campos.', 'error');
    }
}

function closeModalCampoPersonalizadoValor() {
    modalCampoValorRowId = null;
    bulkCampoTargetIds = null;
    const sel = document.getElementById('modalCampoValorSelect');
    if (sel) sel.disabled = false;
    const titulo = document.getElementById('modalCampoPersonalizadoTitulo');
    if (titulo) titulo.textContent = 'Atribuir campo';
    document.getElementById('modalCampoPersonalizadoValor')?.classList.remove('active');
}

async function openBulkModalCampoAdd(contatoIds) {
    if (!contatoIds || !contatoIds.length) return;
    bulkCampoTargetIds = contatoIds.map(Number).filter(n => Number.isFinite(n) && n > 0);
    if (!bulkCampoTargetIds.length) return;
    modalCampoValorRowId = null;
    const titulo = document.getElementById('modalCampoPersonalizadoTitulo');
    if (titulo) titulo.textContent = 'Adicionar campo (em massa)';
    const modal = document.getElementById('modalCampoPersonalizadoValor');
    const sel = document.getElementById('modalCampoValorSelect');
    if (!modal || !sel) return;
    sel.disabled = false;
    let contaId;
    try { contaId = await obterUserIdComStatus(); } catch (e) { if (e.message === 'STATUS_BLOQUEADO') return; showToast('Sessao invalida.', 'error'); return; }
    if (!contaId || !window.supabase) { showToast('Sessao invalida.', 'error'); return; }
    try {
        const { data: campos, error } = await window.supabase
            .from('SAAS_Campos_Personalizados')
            .select('id, nome, tipo')
            .eq('contaId', contaId)
            .order('nome', { ascending: true });
        if (error) throw error;
        const list = campos || [];
        if (list.length === 0) {
            bulkCampoTargetIds = null;
            if (titulo) titulo.textContent = 'Atribuir campo';
            showToast('Cadastre campos em Configurações primeiro.', 'info');
            return;
        }
        sel.innerHTML = '<option value="" selected>Selecione um campo</option>' + list.map(c =>
            '<option value="' + escapeHtml(String(c.id)) + '" data-tipo="' + escapeHtml(String(c.tipo || 'texto')) + '">' + escapeHtml(c.nome || ('Campo ' + c.id)) + '</option>'
        ).join('');
        onModalCampoValorSelectChange();
        modal.classList.add('active');
    } catch (e) {
        bulkCampoTargetIds = null;
        if (titulo) titulo.textContent = 'Atribuir campo';
        showToast('Não foi possivel carregar os campos.', 'error');
    }
}

function editarModalCampoPersonalizadoValorFromBtn(btn) {
    if (!btn) return;
    const vid = Number(btn.getAttribute('data-cp-vid'));
    const idCampo = Number(btn.getAttribute('data-cp-campo'));
    let tipo = 'texto';
    let rawVal = '';
    try { tipo = decodeURIComponent(btn.getAttribute('data-cp-tipo') || 'texto'); } catch (e) { tipo = 'texto'; }
    try { rawVal = decodeURIComponent(btn.getAttribute('data-cp-raw') || ''); } catch (e) { rawVal = ''; }
    if (!Number.isFinite(vid) || !Number.isFinite(idCampo)) return;
    editarModalCampoPersonalizadoValor(vid, idCampo, tipo, rawVal);
}

function editarModalCampoPersonalizadoValor(vid, idCampo, tipo, valorRaw) {
    modalCampoValorRowId = vid;
    bulkCampoTargetIds = null;
    const tituloEd = document.getElementById('modalCampoPersonalizadoTitulo');
    if (tituloEd) tituloEd.textContent = 'Atribuir campo';
    const sel = document.getElementById('modalCampoValorSelect');
    const modal = document.getElementById('modalCampoPersonalizadoValor');
    if (!sel || !modal || contactDetailId == null) return;
    sel.disabled = true;
    void (async () => {
        let contaId;
        try { contaId = await obterUserIdComStatus(); } catch (e) { if (e.message === 'STATUS_BLOQUEADO') return; showToast('Sessao invalida.', 'error'); return; }
        if (!contaId || !window.supabase) return;
        try {
            const { data: campos, error } = await window.supabase
                .from('SAAS_Campos_Personalizados')
                .select('id, nome, tipo')
                .eq('contaId', contaId)
                .order('nome', { ascending: true });
            if (error) throw error;
            const list = campos || [];
            sel.innerHTML = list.map(c =>
                '<option value="' + escapeHtml(String(c.id)) + '" data-tipo="' + escapeHtml(String(c.tipo || 'texto')) + '">' + escapeHtml(c.nome || ('Campo ' + c.id)) + '</option>'
            ).join('');
            sel.value = String(idCampo);
            if (sel.value !== String(idCampo)) {
                showToast('Campo não encontrado.', 'error');
                sel.disabled = false;
                modalCampoValorRowId = null;
                return;
            }
            onModalCampoValorSelectChange();
            const t = String(tipo || 'texto');
            const v = valorRaw == null ? '' : String(valorRaw);
            if (t === 'boolean') {
                const b = document.getElementById('modalCampoValorBoolean');
                if (b) b.value = (v === 'true' || v === '1' || v.toLowerCase() === 'sim') ? 'true' : 'false';
            } else if (t === 'número') {
                const n = document.getElementById('modalCampoValorInputNum');
                if (n) n.value = v;
            } else if (t === 'data') {
                const d = document.getElementById('modalCampoValorInputDate');
                if (d) d.value = v.length >= 10 ? v.slice(0, 10) : v;
            } else {
                const tx = document.getElementById('modalCampoValorInputText');
                if (tx) tx.value = v;
            }
            modal.classList.add('active');
        } catch (e) {
            showToast('Não foi possivel abrir edição.', 'error');
            sel.disabled = false;
            modalCampoValorRowId = null;
        }
    })();
}

async function salvarModalCampoPersonalizadoValor() {
    const sel = document.getElementById('modalCampoValorSelect');
    if (!sel || !window.supabase) return;
    const bulkIds = Array.isArray(bulkCampoTargetIds) && bulkCampoTargetIds.length ? bulkCampoTargetIds.slice() : null;
    if (!bulkIds && contactDetailId == null) return;
    const idCampo = parseInt(sel.value, 10);
    if (!Number.isFinite(idCampo)) { showToast('Selecione um campo.', 'error'); return; }
    const isEdit = modalCampoValorRowId != null;
    if (bulkIds && isEdit) {
        showToast('Edição em massa não suportada.', 'error');
        return;
    }
    const opt = sel.options[sel.selectedIndex];
    const tipo = opt ? (opt.getAttribute('data-tipo') || 'texto') : 'texto';
    let valorStr = '';
    if (tipo === 'boolean') {
        const b = document.getElementById('modalCampoValorBoolean');
        valorStr = b ? String(b.value) : 'false';
    } else if (tipo === 'número') {
        const n = document.getElementById('modalCampoValorInputNum');
        if (!n || n.value === '' || n.value == null) { showToast('Informe um número.', 'error'); return; }
        valorStr = String(n.value);
    } else if (tipo === 'data') {
        const d = document.getElementById('modalCampoValorInputDate');
        if (!d || !d.value) { showToast('Informe a data.', 'error'); return; }
        valorStr = d.value;
    } else {
        const t = document.getElementById('modalCampoValorInputText');
        valorStr = (t && t.value != null) ? String(t.value).trim() : '';
        if (valorStr === '') { showToast('Informe o valor.', 'error'); return; }
    }
    let contaId;
    try { contaId = await obterUserIdComStatus(); } catch (e) { if (e.message === 'STATUS_BLOQUEADO') return; showToast('Sessao invalida.', 'error'); return; }
    if (!contaId) return;
    const btn = document.getElementById('modalCampoValorSalvarBtn');
    if (btn) btn.disabled = true;
    try {
        if (bulkIds && bulkIds.length) {
            const rows = bulkIds.map(idContato => ({ idCampo, idContato, contaId, valor: valorStr }));
            const CHUNK = 80;
            for (let i = 0; i < rows.length; i += CHUNK) {
                const batch = rows.slice(i, i + CHUNK);
                const { error } = await window.supabase.from('SAAS_Valores_Campos_Personalizados').upsert(batch, { onConflict: 'idCampo,idContato' });
                if (error) throw error;
            }
            showToast('Campo aplicado a ' + bulkIds.length + ' contato(s).', 'success');
            closeModalCampoPersonalizadoValor();
            contactsBulkClearSelection();
            await loadContacts();
        } else if (isEdit) {
            const { error } = await window.supabase
                .from('SAAS_Valores_Campos_Personalizados')
                .update({ valor: valorStr })
                .eq('id', modalCampoValorRowId)
                .eq('contaId', contaId);
            if (error) throw error;
            showToast('Valor salvo.', 'success');
            closeModalCampoPersonalizadoValor();
            await refreshContactDetailCamposPersonalizados(contactDetailId);
        } else {
            const { error } = await window.supabase.from('SAAS_Valores_Campos_Personalizados').upsert(
                { idCampo, idContato: contactDetailId, contaId, valor: valorStr },
                { onConflict: 'idCampo,idContato' }
            );
            if (error) throw error;
            showToast('Valor salvo.', 'success');
            closeModalCampoPersonalizadoValor();
            await refreshContactDetailCamposPersonalizados(contactDetailId);
        }
    } catch (e) {
        console.warn(e);
        showToast('Não foi possivel salvar.', 'error');
    } finally {
        if (btn) btn.disabled = false;
    }
}

async function goToChatWithContact() {
    const id = contactDetailId;
    if (id == null) return;

    let contaId;
    try { contaId = await obterUserIdComStatus(); } catch (e) { if (e.message === 'STATUS_BLOQUEADO') return; throw e; }
    if (!contaId) { showToast('Sessao expirada. Faca login novamente.', 'error'); return; }

    const btn = document.getElementById('contactDetailConversarBtn');
    if (btn) { btn.disabled = true; btn.textContent = 'Validando...'; }
    try {
        const validated = await ensureContactValidatedForChat(contaId, id);
        if (!validated.ok) {
            showToast(validated.message, validated.toastType || 'error');
            return;
        }

        if (btn) btn.textContent = 'Abrindo...';
        const ctx = {
            contaId,
            contatoId: validated.contatoId,
            telefoneRaw: validated.telefoneRaw,
            nomeConversa: validated.nomeConversa
        };
        const conexões = await fetchAvailableConnections(contaId);
        if (!conexões.length) {
            showToast('Cadastre pelo menos uma conexão WhatsApp para iniciar conversas.', 'error');
            return;
        }
        if (conexões.length === 1) {
            const conversaId = await resolveOrCreateConversationForConnection(ctx, Number(conexões[0].id));
            if (!conversaId) {
                showToast('Não foi possivel abrir o chat.', 'error');
                return;
            }
            window.location.href = CHAT_PAGE_URL + '?conversa=' + encodeURIComponent(String(conversaId));
            return;
        }
        openChatConnectionModal(ctx, conexões);
    } catch (e) {
        const msg = e?.message || 'erro';
        showToast(msg === MSG_CONVERSA_ATRIBUIDA_OUTRO_MEMBRO ? msg : 'Erro ao abrir conversa: ' + msg, 'error');
    } finally {
        if (btn) { btn.disabled = false; btn.textContent = 'Conversar'; }
    }
}

function pruneBulkSelectionToFiltered() {
    if (!hasActiveContactFilters()) return;
    if (filteredServerMode) return;
    const allowed = new Set(filteredContacts.map(c => normBulkContactId(c.id)).filter(k => k != null));
    [...bulkSelectedContactIds].forEach(id => {
        if (!allowed.has(id)) bulkSelectedContactIds.delete(id);
    });
}

function getBulkSelectedIdsResolved() {
    if (!hasActiveContactFilters()) {
        return [...bulkSelectedContactIds].map(Number).filter(id => Number.isFinite(id) && id > 0);
    }
    if (filteredServerMode) {
        return [...bulkSelectedContactIds].map(Number).filter(id => Number.isFinite(id) && id > 0);
    }
    const allowed = new Set(filteredContacts.map(c => normBulkContactId(c.id)).filter(k => k != null));
    return [...bulkSelectedContactIds].map(Number).filter(id => Number.isFinite(id) && id > 0 && allowed.has(id));
}

function getVisibleContactsPage() {
    if (hasActiveContactFilters() && filteredServerMode) return filteredContacts;
    const start = (currentPage - 1) * contactsPerPage;
    return filteredContacts.slice(start, start + contactsPerPage);
}

/** Alinha os checkboxes das linhas com `bulkSelectedContactIds` (ex.: após “selecionar desta página” sem re-render). */
function syncContactsRowCheckboxesFromBulk() {
    const tbody = document.getElementById('contactsTableBody');
    if (!tbody) return;
    tbody.querySelectorAll('input.contacts-row-checkbox').forEach(inp => {
        const k = normBulkContactId(inp.getAttribute('data-bulk-cid'));
        inp.checked = k != null && bulkSelectedContactIds.has(k);
    });
}

function updateContactsBulkBarUI() {
    const bar = document.getElementById('contactsBulkBar');
    const countEl = document.getElementById('contactsBulkCount');
    const n = bulkSelectedContactIds.size;
    if (bar) bar.classList.toggle('is-visible', n > 0);
    if (countEl) countEl.textContent = n === 1 ? '1 contato selecionado' : (n + ' contatos selecionados');
    const pageContacts = getVisibleContactsPage();
    const pageIds = pageContacts.map(c => normBulkContactId(c.id)).filter(k => k != null);
    const selAll = document.getElementById('contactsSelectAllPage');
    if (selAll && pageIds.length) {
        const nSel = pageIds.filter(id => bulkSelectedContactIds.has(id)).length;
        selAll.checked = nSel === pageIds.length;
        selAll.indeterminate = nSel > 0 && nSel < pageIds.length;
    } else if (selAll) {
        selAll.checked = false;
        selAll.indeterminate = false;
    }
    const nf = hasActiveContactFilters() ? (filteredServerMode ? filteredTotalCount : filteredContacts.length) : totalContactsCount;
    const linkAll = document.getElementById('contactsBulkSelectAllFilteredBtn');
    if (linkAll) {
        const allFilteredSelected = nf > 0 && n >= nf;
        linkAll.hidden = allFilteredSelected;
        linkAll.disabled = nf === 0;
    }
    syncContactsRowCheckboxesFromBulk();
}

async function contactsSelectAllFiltered(ev) {
    if (ev) ev.stopPropagation();
    closeContactsBulkMenu();
    const nf = hasActiveContactFilters() ? (filteredServerMode ? filteredTotalCount : filteredContacts.length) : totalContactsCount;
    if (!nf) return;
    bulkSelectedContactIds.clear();
    if (hasActiveContactFilters() && currentContaIdForContacts && window.supabase) {
        const f = getCurrentContactsFilterState();
        const filteredInfo = await getFilteredOrderedContactIds(currentContaIdForContacts, f);
        const orderedIds = Array.isArray(filteredInfo?.orderedIds) ? filteredInfo.orderedIds : [];
        orderedIds.forEach(id => {
            const k = normBulkContactId(id);
            if (k != null) bulkSelectedContactIds.add(k);
        });
    } else if (currentContaIdForContacts && window.supabase) {
        // Sem filtros: selecionar todos os contatos da conta, mesmo os ainda não carregados na UI.
        const CHUNK = 1000;
        let from = 0;
        while (true) {
            const { data, error } = await window.supabase
                .from('SAAS_Contatos')
                .select('id')
                .eq('contaId', currentContaIdForContacts)
                .order('id', { ascending: true })
                .range(from, from + CHUNK - 1);
            if (error) {
                showToast('Não foi possivel selecionar todos os contatos.', 'error');
                break;
            }
            const rows = Array.isArray(data) ? data : [];
            rows.forEach(r => {
                const k = normBulkContactId(r.id);
                if (k != null) bulkSelectedContactIds.add(k);
            });
            if (rows.length < CHUNK) break;
            from += CHUNK;
        }
    }
    renderTable();
}

function onContactsSelectAllPageChange(ev) {
    ev.stopPropagation();
    const checked = ev.target.checked;
    const pageContacts = getVisibleContactsPage();
    if (!checked) {
        pageContacts.forEach(c => {
            const id = normBulkContactId(c.id);
            if (id != null) bulkSelectedContactIds.delete(id);
        });
    } else {
        pageContacts.forEach(c => {
            const id = normBulkContactId(c.id);
            if (id == null) return;
            bulkSelectedContactIds.add(id);
        });
    }
    updateContactsBulkBarUI();
    closeContactsBulkMenu();
}

function onBulkRowCheckboxChange(ev, id) {
    ev.stopPropagation();
    const nid = normBulkContactId(id);
    if (nid == null) return;
    if (ev.target.checked) bulkSelectedContactIds.add(nid);
    else bulkSelectedContactIds.delete(nid);
    updateContactsBulkBarUI();
}

function contactsBulkClearSelection() {
    bulkSelectedContactIds.clear();
    closeContactsBulkMenu();
    updateContactsBulkBarUI();
    renderTable();
}

function toggleContactsBulkMenu(ev) {
    ev.stopPropagation();
    document.getElementById('contactsBulkMenu')?.classList.toggle('is-open');
}

function closeContactsBulkMenu() {
    document.getElementById('contactsBulkMenu')?.classList.remove('is-open');
}

function contactsBulkMenuAction(kind) {
    closeContactsBulkMenu();
    const ids = getBulkSelectedIdsResolved();
    if (!ids.length) {
        showToast('Selecione ao menos um contato.', 'error');
        return;
    }
    if (kind === 'addEtiqueta') openBulkAddEtiquetaModal(ids);
    else if (kind === 'removeEtiqueta') openBulkRemoveEtiquetaModal(ids);
    else if (kind === 'clearCampo') void openBulkClearCampoModal(ids);
    else if (kind === 'addCampo') void openBulkModalCampoAdd(ids);
    else if (kind === 'deleteContacts') openBulkDeleteManyModal(ids);
    else if (kind === 'removeCrm') void openBulkRemoveCrmModal(ids);
    else if (kind === 'linkCrm') void openBulkLinkCrmModal(ids);
    else if (kind === 'export') void executeBulkExportContacts();
}

function buildEtiquetasSelectOptionsHtml() {
    const entries = Object.entries(allEtiquetas || {});
    if (!entries.length) return '';
    return entries.map(([id, obj]) => {
        const nome = typeof obj === 'object' ? (obj.nome || ('Etiqueta ' + id)) : String(obj);
        return '<option value="' + escapeHtml(String(id)) + '">' + escapeHtml(nome) + '</option>';
    }).join('');
}

function openBulkAddEtiquetaModal(ids) {
    const htmlOpts = buildEtiquetasSelectOptionsHtml();
    if (!htmlOpts) {
        showToast('Não ha etiquetas cadastradas.', 'info');
        return;
    }
    const sub = document.getElementById('bulkAddEtiquetaSubtitle');
    if (sub) sub.textContent = 'Aplicar aos ' + ids.length + ' contato(s) selecionado(s).';
    const sel = document.getElementById('bulkAddEtiquetaSelect');
    if (sel) sel.innerHTML = htmlOpts;
    document.getElementById('bulkAddEtiquetaModal')?.classList.add('active');
}

function closeBulkAddEtiquetaModal() {
    document.getElementById('bulkAddEtiquetaModal')?.classList.remove('active');
}

async function executeBulkAddEtiqueta() {
    const sel = document.getElementById('bulkAddEtiquetaSelect');
    const btn = document.getElementById('bulkAddEtiquetaConfirmBtn');
    const eid = sel ? parseInt(sel.value, 10) : NaN;
    if (!Number.isFinite(eid)) { showToast('Selecione uma etiqueta.', 'error'); return; }
    const ids = getBulkSelectedIdsResolved();
    if (!ids.length) return;
    let contaId;
    try { contaId = await obterUserIdComStatus(); } catch (e) { if (e.message === 'STATUS_BLOQUEADO') return; return; }
    if (!contaId || !window.supabase) return;
    if (btn) btn.disabled = true;
    try {
        const CHUNK_IN = 200;
        let applied = 0;
        for (let i = 0; i < ids.length; i += CHUNK_IN) {
            const slice = ids.slice(i, i + CHUNK_IN);
            const { data: have, error: e1 } = await window.supabase.from('SAAS_Contatos_Etiquetas').select('contatoId').eq('etiquetaId', eid).eq('contaId', contaId).in('contatoId', slice);
            if (e1) throw e1;
            const has = new Set((have || []).map(r => Number(r.contatoId)));
            const rows = slice.filter(cid => !has.has(cid)).map(contatoId => ({ contatoId, etiquetaId: eid, contaId }));
            if (rows.length) {
                const { error } = await window.supabase.from('SAAS_Contatos_Etiquetas').insert(rows);
                if (error) throw error;
                applied += rows.length;
            }
        }
        if (applied) showToast('Etiqueta aplicada a ' + applied + ' contato(s).', 'success');
        else showToast('Todos os selecionados já tinham esta etiqueta.', 'info');
        closeBulkAddEtiquetaModal();
        contactsBulkClearSelection();
        await loadContacts();
    } catch (e) {
        showToast((e && e.message) || 'Erro ao adicionar etiqueta.', 'error');
    } finally {
        if (btn) btn.disabled = false;
    }
}

function openBulkRemoveEtiquetaModal(ids) {
    const htmlOpts = buildEtiquetasSelectOptionsHtml();
    if (!htmlOpts) {
        showToast('Não ha etiquetas cadastradas.', 'info');
        return;
    }
    const sub = document.getElementById('bulkRemoveEtiquetaSubtitle');
    if (sub) sub.textContent = 'Remover vinculo nos ' + ids.length + ' contato(s) selecionado(s).';
    const sel = document.getElementById('bulkRemoveEtiquetaSelect');
    if (sel) sel.innerHTML = htmlOpts;
    document.getElementById('bulkRemoveEtiquetaModal')?.classList.add('active');
}

function closeBulkRemoveEtiquetaModal() {
    document.getElementById('bulkRemoveEtiquetaModal')?.classList.remove('active');
}

async function executeBulkRemoveEtiqueta() {
    const sel = document.getElementById('bulkRemoveEtiquetaSelect');
    const btn = document.getElementById('bulkRemoveEtiquetaConfirmBtn');
    const eid = sel ? parseInt(sel.value, 10) : NaN;
    if (!Number.isFinite(eid)) { showToast('Selecione uma etiqueta.', 'error'); return; }
    const ids = getBulkSelectedIdsResolved();
    if (!ids.length) return;
    let contaId;
    try { contaId = await obterUserIdComStatus(); } catch (e) { if (e.message === 'STATUS_BLOQUEADO') return; return; }
    if (!contaId || !window.supabase) return;
    if (btn) btn.disabled = true;
    try {
        const CHUNK = 200;
        for (let i = 0; i < ids.length; i += CHUNK) {
            const slice = ids.slice(i, i + CHUNK);
            const { error } = await window.supabase.from('SAAS_Contatos_Etiquetas').delete().eq('etiquetaId', eid).eq('contaId', contaId).in('contatoId', slice);
            if (error) throw error;
        }
        showToast('Etiqueta removida dos contatos selecionados (onde existia).', 'success');
        closeBulkRemoveEtiquetaModal();
        contactsBulkClearSelection();
        await loadContacts();
    } catch (e) {
        showToast((e && e.message) || 'Erro ao remover etiqueta.', 'error');
    } finally {
        if (btn) btn.disabled = false;
    }
}

async function openBulkClearCampoModal(ids) {
    let contaId;
    try { contaId = await obterUserIdComStatus(); } catch (e) { if (e.message === 'STATUS_BLOQUEADO') return; return; }
    if (!contaId || !window.supabase) return;
    const { data: campos, error } = await window.supabase.from('SAAS_Campos_Personalizados').select('id, nome').eq('contaId', contaId).order('nome');
    if (error || !campos || !campos.length) {
        showToast('Não ha campos personalizados cadastrados.', 'info');
        return;
    }
    const sub = document.getElementById('bulkClearCampoSubtitle');
    if (sub) sub.textContent = 'Remover valores salvos deste campo nos ' + ids.length + ' contato(s) selecionado(s).';
    const sel = document.getElementById('bulkClearCampoSelect');
    if (sel) sel.innerHTML = campos.map(c => '<option value="' + escapeHtml(String(c.id)) + '">' + escapeHtml(c.nome || ('Campo ' + c.id)) + '</option>').join('');
    document.getElementById('bulkClearCampoModal')?.classList.add('active');
}

function closeBulkClearCampoModal() {
    document.getElementById('bulkClearCampoModal')?.classList.remove('active');
}

async function executeBulkClearCampo() {
    const sel = document.getElementById('bulkClearCampoSelect');
    const btn = document.getElementById('bulkClearCampoConfirmBtn');
    const idCampo = sel ? parseInt(sel.value, 10) : NaN;
    if (!Number.isFinite(idCampo)) { showToast('Selecione um campo.', 'error'); return; }
    const ids = getBulkSelectedIdsResolved();
    if (!ids.length) return;
    let contaId;
    try { contaId = await obterUserIdComStatus(); } catch (e) { if (e.message === 'STATUS_BLOQUEADO') return; return; }
    if (!contaId || !window.supabase) return;
    if (btn) btn.disabled = true;
    try {
        const CHUNK = 200;
        for (let i = 0; i < ids.length; i += CHUNK) {
            const slice = ids.slice(i, i + CHUNK);
            const { error } = await window.supabase.from('SAAS_Valores_Campos_Personalizados').delete().eq('idCampo', idCampo).eq('contaId', contaId).in('idContato', slice);
            if (error) throw error;
        }
        showToast('Valores do campo removidos dos contatos selecionados.', 'success');
        closeBulkClearCampoModal();
        contactsBulkClearSelection();
        await loadContacts();
    } catch (e) {
        showToast((e && e.message) || 'Erro ao limpar campo.', 'error');
    } finally {
        if (btn) btn.disabled = false;
    }
}

function openBulkDeleteManyModal(ids) {
    bulkDeleteLockedIds = ids.slice();
    const msg = document.getElementById('bulkDeleteManyMessage');
    if (msg) msg.textContent = 'Excluir permanentemente ' + ids.length + ' contato(s)? Esta acao não pode ser desfeita.';
    document.getElementById('bulkDeleteManyModal')?.classList.add('active');
}

function closeBulkDeleteManyModal() {
    bulkDeleteLockedIds = [];
    document.getElementById('bulkDeleteManyModal')?.classList.remove('active');
}

async function executeBulkDeleteContacts() {
    const ids = bulkDeleteLockedIds.slice();
    if (!ids.length) return;
    const btn = document.getElementById('bulkDeleteManyConfirmBtn');
    const cancelBtn = document.getElementById('bulkDeleteManyCancelBtn');
    if (btn) { btn.disabled = true; btn.textContent = 'Excluindo...'; }
    if (cancelBtn) cancelBtn.disabled = true;
    let contaId;
    try { contaId = await obterUserIdComStatus(); } catch (e) {
        if (btn) { btn.disabled = false; btn.textContent = 'Excluir'; }
        if (cancelBtn) cancelBtn.disabled = false;
        if (e.message === 'STATUS_BLOQUEADO') return;
        return;
    }
    if (!contaId || !window.supabase) {
        if (btn) { btn.disabled = false; btn.textContent = 'Excluir'; }
        if (cancelBtn) cancelBtn.disabled = false;
        return;
    }
    try {
        // Validacao previa de permissao: evita tentativa lenta quando não pode excluir
        const { data: authRes } = await window.supabase.auth.getUser();
        const authUserId = authRes && authRes.user ? authRes.user.id : null;
        if (!authUserId) {
            showToast('Sessao invalida. Faca login novamente.', 'error');
            return;
        }
        const { data: roleRow, error: roleErr } = await window.supabase
            .from('SAAS_Usuarios')
            .select('funcao, super_admin')
            .eq('auth_user_id', authUserId)
            .eq('contaId', contaId)
            .limit(1)
            .maybeSingle();
        if (roleErr) throw roleErr;
        const canDelete = !!(roleRow && (roleRow.super_admin === true || roleRow.funcao === 'admin'));
        if (!canDelete) {
            showToast('Você não tem permissao para excluir contatos em massa.', 'error');
            return;
        }

        const deletedCount = await deleteContactsByIds(ids, contaId, processed => {
            if (btn) btn.textContent = `Excluindo ${processed} de ${ids.length}...`;
        });
        showToast(deletedCount + ' contato(s) excluido(s).', 'success');

        closeBulkDeleteManyModal();
        if (contactDetailId != null && ids.includes(Number(contactDetailId))) closeContactDetailModal();
        if (editContactId != null && ids.includes(Number(editContactId))) closeAddContactModal();
        contactsBulkClearSelection();
        await loadContacts();
    } catch (e) {
        showToast((e && e.message) || 'Erro ao excluir contatos.', 'error');
    } finally {
        if (btn) { btn.disabled = false; btn.textContent = 'Excluir'; }
        if (cancelBtn) cancelBtn.disabled = false;
    }
}

async function deleteContactsByIds(ids, contaId, onProgress) {
    const uniqueIds = Array.from(new Set((ids || []).map(Number).filter(n => Number.isFinite(n) && n > 0)));
    if (!uniqueIds.length) return 0;
    const CHUNK = 200;
    let processed = 0;
    const deleteChunk = async slice => {
        let lastErr = null;
        for (let attempt = 1; attempt <= 2; attempt++) {
            try {
                const relatedDeletes = await Promise.all([
                    window.supabase.from('SAAS_Contatos_Etiquetas').delete().eq('contaId', contaId).in('contatoId', slice),
                    window.supabase.from('SAAS_Valores_Campos_Personalizados').delete().eq('contaId', contaId).in('idContato', slice),
                    window.supabase.from('SAAS_Cards_Quadros').delete().in('contatoId', slice)
                ]);
                const relatedError = relatedDeletes.find(result => result.error)?.error;
                if (relatedError) throw relatedError;

                const { error: eContatos } = await window.supabase
                    .from('SAAS_Contatos')
                    .delete()
                    .in('id', slice)
                    .eq('contaId', contaId);
                if (eContatos) throw eContatos;
                processed += slice.length;
                if (onProgress) onProgress(processed);
                return;
            } catch (err) {
                lastErr = err;
                if (attempt < 2) await new Promise(resolve => setTimeout(resolve, 350));
            }
        }
        const retryable = /timeout|timed out|network|failed to fetch|gateway|502|503|504/i.test(String(lastErr?.message || lastErr)) || String(lastErr?.code || '') === '57014';
        if (retryable && slice.length > 1) {
            const half = Math.floor(slice.length / 2);
            await deleteChunk(slice.slice(0, half));
            await deleteChunk(slice.slice(half));
            return;
        }
        throw new Error(`${processed} de ${uniqueIds.length} contatos excluídos; restante não concluído: ${lastErr?.message || lastErr}`);
    };
    for (let i = 0; i < uniqueIds.length; i += CHUNK) {
        await deleteChunk(uniqueIds.slice(i, i + CHUNK));
    }
    return processed;
}

async function openBulkRemoveCrmModal(ids) {
    bulkRemoveCrmLockedIds = ids.slice();
    let contaId;
    try { contaId = await obterUserIdComStatus(); } catch (e) { if (e.message === 'STATUS_BLOQUEADO') return; return; }
    if (!contaId || !window.supabase) return;
    const { data: quadros, error } = await window.supabase.from('SAAS_Quadros').select('id, nome').eq('contaId', contaId).order('nome', { ascending: true });
    if (error || !quadros || !quadros.length) {
        showToast('Nenhum quadro CRM encontrado.', 'info');
        bulkRemoveCrmLockedIds = [];
        return;
    }
    const msg = document.getElementById('bulkRemoveCrmMessage');
    if (msg) msg.textContent = 'Escolha onde remover os cards dos ' + ids.length + ' contato(s) selecionado(s).';
    const qSel = document.getElementById('bulkRemoveCrmQuadroSelect');
    const eSel = document.getElementById('bulkRemoveCrmEtapaSelect');
    if (qSel) {
        qSel.innerHTML = '<option value="">Todos os quadros (CRM)</option>' +
            quadros.map(q => '<option value="' + escapeHtml(String(q.id)) + '">' + escapeHtml(q.nome || ('Quadro ' + q.id)) + '</option>').join('');
    }
    if (eSel) eSel.innerHTML = '<option value="">Todas as etapas</option>';
    document.getElementById('bulkRemoveCrmModal')?.classList.add('active');
    await onBulkRemoveCrmQuadroChange();
}

function closeBulkRemoveCrmModal() {
    bulkRemoveCrmLockedIds = [];
    document.getElementById('bulkRemoveCrmModal')?.classList.remove('active');
}

async function onBulkRemoveCrmQuadroChange() {
    const qSel = document.getElementById('bulkRemoveCrmQuadroSelect');
    const eSel = document.getElementById('bulkRemoveCrmEtapaSelect');
    if (!qSel || !eSel) return;
    const qVal = (qSel.value || '').trim();
    const qid = qVal === '' ? null : parseInt(qVal, 10);
    if (qid == null || !Number.isFinite(qid)) {
        eSel.innerHTML = '<option value="">Todas as etapas</option>';
        eSel.disabled = true;
        return;
    }
    eSel.disabled = false;
    let contaId;
    try { contaId = await obterUserIdComStatus(); } catch (e) { return; }
    if (!contaId || !window.supabase) return;
    const { data: etapas, error } = await window.supabase.from('SAAS_Etapas_Quadros').select('id, nome, ordem').eq('quadroId', qid).order('ordem', { ascending: true });
    if (error || !etapas || !etapas.length) {
        eSel.innerHTML = '<option value="">Todas as etapas</option>';
        return;
    }
    eSel.innerHTML = '<option value="">Todas as etapas</option>' +
        etapas.map(e => '<option value="' + escapeHtml(String(e.id)) + '">' + escapeHtml(e.nome || ('Etapa ' + e.id)) + '</option>').join('');
}

async function executeBulkRemoveFromCrm() {
    const ids = bulkRemoveCrmLockedIds.slice();
    if (!ids.length) return;
    const qRaw = document.getElementById('bulkRemoveCrmQuadroSelect')?.value ?? '';
    const eRaw = document.getElementById('bulkRemoveCrmEtapaSelect')?.value ?? '';
    const qid = qRaw === '' ? null : parseInt(qRaw, 10);
    const etapaId = eRaw === '' ? null : parseInt(eRaw, 10);
    if (qRaw !== '' && !Number.isFinite(qid)) {
        showToast('Selecione um quadro valido.', 'error');
        return;
    }
    if (qid == null && Number.isFinite(etapaId)) {
        showToast('Para escolher uma etapa, selecione um quadro.', 'error');
        return;
    }
    if (qid != null && eRaw !== '' && !Number.isFinite(etapaId)) {
        showToast('Selecione uma etapa valida.', 'error');
        return;
    }
    const btn = document.getElementById('bulkRemoveCrmConfirmBtn');
    const cancelBtn = document.getElementById('bulkRemoveCrmCancelBtn');
    if (btn) { btn.disabled = true; btn.textContent = 'Removendo...'; }
    if (cancelBtn) cancelBtn.disabled = true;
    let contaId;
    try { contaId = await obterUserIdComStatus(); } catch (e) {
        if (btn) { btn.disabled = false; btn.textContent = 'Remover cards'; }
        if (cancelBtn) cancelBtn.disabled = false;
        if (e.message === 'STATUS_BLOQUEADO') return;
        return;
    }
    if (!contaId || !window.supabase) {
        if (btn) { btn.disabled = false; btn.textContent = 'Remover cards'; }
        if (cancelBtn) cancelBtn.disabled = false;
        return;
    }
    try {
        const CHUNK = 150;
        for (let i = 0; i < ids.length; i += CHUNK) {
            const slice = ids.slice(i, i + CHUNK);
            let delQ = window.supabase.from('SAAS_Cards_Quadros').delete().in('contatoId', slice);
            if (Number.isFinite(qid)) delQ = delQ.eq('quadroId', qid);
            if (Number.isFinite(etapaId)) delQ = delQ.eq('etapaQuadroId', etapaId);
            const { error } = await delQ;
            if (error) throw error;
        }
        let scope = 'Remocao concluida.';
        if (Number.isFinite(qid) && Number.isFinite(etapaId)) scope = 'Cards removidos do quadro e etapa escolhidos.';
        else if (Number.isFinite(qid)) scope = 'Cards removidos do quadro (todas as etapas).';
        else scope = 'Cards removidos de todos os quadros.';
        showToast(scope, 'success');
        closeBulkRemoveCrmModal();
        contactsBulkClearSelection();
        await loadContacts();
    } catch (e) {
        showToast((e && e.message) || 'Erro ao remover do CRM (verifique permissao de administrador).', 'error');
    } finally {
        if (btn) { btn.disabled = false; btn.textContent = 'Remover cards'; }
        if (cancelBtn) cancelBtn.disabled = false;
    }
}

async function openBulkLinkCrmModal(ids) {
    bulkLinkCrmLockedIds = ids.slice();
    let contaId;
    try { contaId = await obterUserIdComStatus(); } catch (e) { if (e.message === 'STATUS_BLOQUEADO') return; return; }
    if (!contaId || !window.supabase) return;
    const { data: quadros, error } = await window.supabase.from('SAAS_Quadros').select('id, nome').eq('contaId', contaId).order('nome', { ascending: true });
    if (error || !quadros || !quadros.length) {
        showToast('Nenhum quadro CRM encontrado.', 'info');
        bulkLinkCrmLockedIds = [];
        return;
    }
    const sub = document.getElementById('bulkLinkCrmSubtitle');
    if (sub) sub.textContent = 'Criar um card na etapa escolhida para cada um dos ' + ids.length + ' contato(s) que ainda não tiver card neste quadro.';
    const qSel = document.getElementById('bulkLinkCrmQuadroSelect');
    const eSel = document.getElementById('bulkLinkCrmEtapaSelect');
    if (qSel) {
        qSel.innerHTML = quadros.map(q => '<option value="' + escapeHtml(String(q.id)) + '">' + escapeHtml(q.nome || ('Quadro ' + q.id)) + '</option>').join('');
    }
    if (eSel) eSel.innerHTML = '';
    document.getElementById('bulkLinkCrmModal')?.classList.add('active');
    await onBulkLinkCrmQuadroChange();
}

function closeBulkLinkCrmModal() {
    bulkLinkCrmLockedIds = [];
    document.getElementById('bulkLinkCrmModal')?.classList.remove('active');
}

async function onBulkLinkCrmQuadroChange() {
    const qSel = document.getElementById('bulkLinkCrmQuadroSelect');
    const eSel = document.getElementById('bulkLinkCrmEtapaSelect');
    if (!qSel || !eSel) return;
    const qid = parseInt(qSel.value, 10);
    if (!Number.isFinite(qid)) {
        eSel.innerHTML = '';
        return;
    }
    let contaId;
    try { contaId = await obterUserIdComStatus(); } catch (e) { return; }
    if (!contaId || !window.supabase) return;
    const { data: etapas, error } = await window.supabase.from('SAAS_Etapas_Quadros').select('id, nome, ordem').eq('quadroId', qid).order('ordem', { ascending: true });
    if (error || !etapas || !etapas.length) {
        eSel.innerHTML = '<option value="">Sem etapas neste quadro</option>';
        return;
    }
    eSel.innerHTML = etapas.map(e => '<option value="' + escapeHtml(String(e.id)) + '">' + escapeHtml(e.nome || ('Etapa ' + e.id)) + '</option>').join('');
}

async function executeBulkLinkCrm() {
    const qid = parseInt(document.getElementById('bulkLinkCrmQuadroSelect')?.value, 10);
    const etapaId = parseInt(document.getElementById('bulkLinkCrmEtapaSelect')?.value, 10);
    const btn = document.getElementById('bulkLinkCrmConfirmBtn');
    if (!Number.isFinite(qid) || !Number.isFinite(etapaId)) {
        showToast('Selecione quadro e etapa.', 'error');
        return;
    }
    const ids = bulkLinkCrmLockedIds.slice();
    if (!ids.length) return;
    let contaId;
    try { contaId = await obterUserIdComStatus(); } catch (e) { if (e.message === 'STATUS_BLOQUEADO') return; return; }
    if (!contaId || !window.supabase) return;
    if (btn) btn.disabled = true;
    try {
        const { data: maxRows } = await window.supabase.from('SAAS_Cards_Quadros').select('ordem').eq('etapaQuadroId', etapaId).order('ordem', { ascending: false, nullsFirst: false }).limit(1);
        let baseOrdem = 0;
        if (maxRows && maxRows.length && maxRows[0].ordem != null) baseOrdem = Number(maxRows[0].ordem);
        const jaTem = new Set();
        const LOOKUP_CHUNK = 200;
        for (let i = 0; i < ids.length; i += LOOKUP_CHUNK) {
            const { data: existentes, error: existingError } = await window.supabase
                .from('SAAS_Cards_Quadros').select('contatoId')
                .eq('quadroId', qid).in('contatoId', ids.slice(i, i + LOOKUP_CHUNK));
            if (existingError) throw existingError;
            (existentes || []).forEach(row => jaTem.add(Number(row.contatoId)));
        }
        const criar = ids.filter(cid => !jaTem.has(cid));
        if (!criar.length) {
            showToast('Todos os selecionados já possuem card neste quadro.', 'info');
            closeBulkLinkCrmModal();
            contactsBulkClearSelection();
            return;
        }
        const rows = criar.map((cid, idx) => {
            const c = findContactById(cid);
            const tel = c ? (getDisplayPhone(c) || '').replace(/\D/g, '') : '';
            const nom = c ? ((c.nome || '').trim() || tel || ('Contato ' + cid)) : ('Contato ' + cid);
            return {
                quadroId: qid,
                etapaQuadroId: etapaId,
                contatoId: cid,
                nome: nom,
                contato: tel || null,
                valor: 0,
                observacoes: null,
                tarefas: [],
                ordem: baseOrdem + idx + 1
            };
        });
        const CHUNK = 40;
        for (let i = 0; i < rows.length; i += CHUNK) {
            const batch = rows.slice(i, i + CHUNK);
            const { error } = await window.supabase.from('SAAS_Cards_Quadros').insert(batch);
            if (error) throw error;
        }
        showToast(rows.length + ' card(s) criado(s) no CRM.', 'success');
        closeBulkLinkCrmModal();
        contactsBulkClearSelection();
        await loadContacts();
    } catch (e) {
        showToast((e && e.message) || 'Erro ao vincular no CRM.', 'error');
    } finally {
        if (btn) btn.disabled = false;
    }
}

function renderTable() {
    const tbody = document.getElementById('contactsTableBody');
    const hasFilters = hasActiveContactFilters();
    const start = (currentPage - 1) * contactsPerPage;
    const pageContacts = (hasFilters && filteredServerMode) ? filteredContacts : filteredContacts.slice(start, start + contactsPerPage);
    const totalEl = document.getElementById('totalCount');
    if (totalEl) {
        const shownCount = pageContacts.length;
        const filteredUniverse = hasFilters ? (filteredServerMode ? filteredTotalCount : filteredContacts.length) : totalContactsCount;
        let t = 'Mostrando ' + shownCount + ' contato' + (shownCount !== 1 ? 's' : '');
        if (hasFilters) {
            if (filteredUniverse !== shownCount) t += ' (filtrado de ' + filteredUniverse.toLocaleString('pt-BR') + ')';
            else t += ' (filtro ativo)';
        } else {
            t += ' (total: ' + filteredUniverse.toLocaleString('pt-BR') + ')';
        }
        totalEl.textContent = t;
    }

    if (pageContacts.length === 0) {
        const msg = (!hasFilters && totalContactsCount === 0) ? 'Você ainda não tem contatos.' : 'Nenhum contato encontrado.';
        tbody.innerHTML = '<tr><td colspan="6" class="contacts-empty-msg">' + msg + '</td></tr>';
    } else {
        tbody.innerHTML = pageContacts.map((c, idx) => {
            const isLastThree = pageContacts.length > 10 && idx >= pageContacts.length - 3;
            const isGrupo = c.tipo === 'grupo';
            const phoneDisplay = getDisplayPhone(c);
            const tipoClass = isGrupo ? 'grupo' : 'contato';
            const nomes = c.etiquetaNomes || [];
            const cores = c.etiquetaCores || [];
            const rowCid = normBulkContactId(c.id);
            const checkedBulk = rowCid != null && bulkSelectedContactIds.has(rowCid);
            const etiquetaTags = nomes.length ? nomes.map((n, i) => {
                const cor = (cores[i] || '#6b7280').trim();
                const isHex = /^#[0-9a-fA-F]{6}$/.test(cor);
                const bg = isHex ? cor + '25' : 'rgba(107,114,128,0.2)';
                return `<span class="etiqueta-tag" style="background:${bg};color:${cor}">${escapeHtml(n)}</span>`;
            }).join('') : '';
            return `
            <tr class="contact-table-row" onclick="onContactRowClick(event, ${c.id})">
                <td class="contacts-td-checkbox" onclick="event.stopPropagation();">
                    <input type="checkbox" class="contacts-row-checkbox" data-bulk-cid="${rowCid != null ? rowCid : ''}" ${checkedBulk ? 'checked' : ''} aria-label="Selecionar contato" onclick="event.stopPropagation();" onchange="onBulkRowCheckboxChange(event, ${c.id})">
                </td>
                <td>
                    <div class="contact-cell">
                        ${buildContactTableAvatarHtml(c)}
                        <div class="contact-cell-info">
                            <span class="contact-name">${escapeHtml(c.nome || '-')}</span>
                            ${phoneDisplay ? `<span class="contact-phone-row"><span class="contact-phone">${escapeHtml(phoneDisplay)}</span>${c.validado ? '<span class="contact-phone-validated-badge" title="Número validado no WhatsApp"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg></span>' : ''}</span>` : ''}
                        </div>
                    </div>
                </td>
                <td><span class="tipo-badge ${tipoClass}">${isGrupo ? 'Grupo' : 'Contato'}</span></td>
                <td><div class="etiquetas-tags">${etiquetaTags || '-'}</div></td>
                <td><span class="contact-date">${formatDate(c.created_at)}</span></td>
                <td>
                    <div class="contact-row-menu">
                        <button class="action-btn row-menu-btn" title="Opções" onclick="toggleRowMenu(event, ${c.id}, ${isLastThree})">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="5" r="1.5"></circle><circle cx="12" cy="12" r="1.5"></circle><circle cx="12" cy="19" r="1.5"></circle></svg>
                        </button>
                        <div class="row-menu-dropdown" id="rowMenu-${c.id}" style="display:none;">
                            <button onclick="handleEdit(${c.id});closeRowMenu();">Editar</button>
                            ${!isGrupo && phoneDisplay ? `<button onclick="handleVerifyContact(${c.id});closeRowMenu();">Verificar contato</button>` : ''}
                            ${isGrupo ? `<button id="rowMenuExport-${c.id}" onclick="exportGroupContactsFromRow('${escapeHtml(String(c.id))}', '${escapeHtml(String(c.variaveis?.idConexao || ''))}', '${escapeHtml(String(c.variaveis?.whatsappId || ''))}', '${escapeHtml(String(c.nome || 'grupo'))}')">Exportar contatos</button>` : ''}
                            <button onclick="handleDelete(${c.id});closeRowMenu();">Excluir</button>
                        </div>
                    </div>
                </td>
            </tr>
        `;
        }).join('');
    }
    renderPagination();
    updateContactsBulkBarUI();
}

function escapeHtml(t) {
    const div = document.createElement('div');
    div.textContent = t;
    return div.innerHTML;
}

function toggleRowMenu(ev, id, openUpward) {
    ev.stopPropagation();
    const open = document.querySelector('.row-menu-dropdown[style*="display: block"]');
    if (open && open.id !== 'rowMenu-'+id) open.style.display = 'none';
    const dd = document.getElementById('rowMenu-'+id);
    if (!dd) return;
    const btn = ev.currentTarget;
    if (dd.style.display === 'block') {
        dd.style.display = 'none';
        return;
    }
    const rect = btn.getBoundingClientRect();
    const gap = 4;
    dd.style.position = 'fixed';
    dd.style.left = (rect.right - 120) + 'px';
    dd.style.top = openUpward ? (rect.top - dd.offsetHeight - gap) + 'px' : (rect.bottom + gap) + 'px';
    dd.style.right = 'auto';
    dd.style.bottom = 'auto';
    dd.style.display = 'block';
    const w = dd.offsetWidth || 120;
    dd.style.left = Math.max(8, Math.min(rect.right - w, window.innerWidth - w - 8)) + 'px';
}
function closeRowMenu() {
    document.querySelectorAll('.row-menu-dropdown').forEach(el => el.style.display = 'none');
}
document.addEventListener('click', function(e) {
    if (!e.target.closest('.contact-row-menu')) closeRowMenu();
    if (!e.target.closest('.contacts-bulk-dropdown-wrap')) closeContactsBulkMenu();
});
function handleEdit(id) { openEditContactModal(id); }

function normalizePhoneForWhatsappVerify(telefone) {
    const t = String(telefone || '').trim();
    if (!t) return '';
    if (t.includes('@')) return t.split('@')[0].replace(/\D/g, '');
    return t.replace(/\D/g, '');
}

function isConexaoApiOficialContato(cx) {
    if (!cx) return false;
    const v = cx.apiOficial ?? cx.ApiOficial;
    if (v === true || v === 1) return true;
    if (typeof v === 'string') {
        const s = v.trim().toLowerCase();
        return s === 'true' || s === 't' || s === '1' || s === 'yes' || s === 'sim';
    }
    return false;
}

const MSG_VERIFICAR_SEM_CONEXAO = 'É necessário ter uma conexão para verificar o número.';
const MSG_VERIFICAR_SO_API_OFICIAL = 'Só é possível verificar contato com conexões através de qrcode, caso queira verificar o contato, conecte uma conexão via QRCODE';

async function getConnectedConexaoForVerify() {
    let contaId;
    try { contaId = await obterUserIdComStatus(); } catch (e) { if (e.message === 'STATUS_BLOQUEADO') return { conn: null, reason: 'no_connection' }; throw e; }
    if (!contaId || !window.supabase) return { conn: null, reason: 'no_connection' };
    const { data, error } = await window.supabase
        .from('SAAS_Conexões')
        .select('id, instanceName, NomeConexao, Apikey, apiOficial, "provedorApi", "urlApi"')
        .eq('contaId', contaId);
    if (error || !data || !data.length) return { conn: null, reason: 'no_connection' };

    const qrConns = data.filter(function (cx) { return !isConexaoApiOficialContato(cx); });
    const apiOficialConns = data.filter(isConexaoApiOficialContato);

    for (const cx of qrConns) {
        const instanceName = String(cx.instanceName || '').trim();
        const apikey = cx.Apikey || '';
        if (!instanceName || !apikey) continue;
        try {
            const conexao = {
                instanceName,
                apikey,
                Apikey: apikey,
                provedorApi: cx.provedorApi || null,
                urlApi: cx.urlApi || null
            };
            let statusData;
            if (window.HubLabelApi) {
                statusData = await window.HubLabelApi.connectionState(conexao, instanceName);
            } else {
                const resp = await fetch('__HUB_EVOLUTION_URL__/instance/connectionState/' + encodeURIComponent(instanceName), {
                    method: 'GET',
                    headers: { apikey }
                });
                if (!resp.ok) continue;
                statusData = await resp.json();
            }
            const open = window.HubLabelApi && typeof window.HubLabelApi.isOpenState === 'function'
                ? window.HubLabelApi.isOpenState(statusData)
                : !!(statusData && statusData.instance && statusData.instance.state === 'open');
            if (open) {
                return {
                    conn: {
                        instanceName,
                        apikey,
                        Apikey: apikey,
                        nome: cx.NomeConexao || instanceName,
                        provedorApi: conexao.provedorApi,
                        urlApi: conexao.urlApi
                    },
                    reason: 'ok'
                };
            }
        } catch (e) {}
    }

    if (apiOficialConns.length && qrConns.length === 0) {
        return { conn: null, reason: 'api_oficial_only' };
    }
    return { conn: null, reason: 'no_connection' };
}

async function verifyWhatsappNumberForContato(telefone, options) {
    const forCreate = !!(options && options.forCreate);
    const phoneForApi = normalizePhoneForWhatsappVerify(telefone);
    if (!phoneForApi) {
        return { ok: false, reason: 'invalid_phone', message: 'Telefone inválido para verificação.' };
    }
    const inspect = await getConnectedConexaoForVerify();
    const conn = inspect && inspect.conn;
    if (!conn) {
        const onlyApiOficial = inspect && inspect.reason === 'api_oficial_only';
        // Criar contato: com só API Oficial, permite sem verificar
        if (forCreate && onlyApiOficial) {
            const jid = phoneForApi.indexOf('@') !== -1 ? phoneForApi : (phoneForApi + '@s.whatsapp.net');
            return { ok: true, skipped: true, reason: 'skip_api_oficial', jid: jid, phoneForApi: phoneForApi, validado: false };
        }
        return {
            ok: false,
            reason: onlyApiOficial ? 'api_oficial_only' : 'no_connection',
            message: onlyApiOficial
                ? MSG_VERIFICAR_SO_API_OFICIAL
                : MSG_VERIFICAR_SEM_CONEXAO
        };
    }
    try {
        let list = [];
        if (window.HubLabelApi && typeof window.HubLabelApi.checkWhatsAppNumbers === 'function') {
            list = await window.HubLabelApi.checkWhatsAppNumbers(conn, [phoneForApi]);
        } else {
            const response = await fetch('__HUB_EVOLUTION_URL__/chat/whatsappNumbers/' + encodeURIComponent(conn.instanceName), {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    apikey: conn.apikey
                },
                body: JSON.stringify({ numbers: [phoneForApi] })
            });
            if (!response.ok) {
                const errText = await response.text();
                throw new Error(errText || ('HTTP ' + response.status));
            }
            const responseData = await response.json();
            list = Array.isArray(responseData) ? responseData : [];
        }
        const apiResult = list.find(function (item) {
            return phonesAreEquivalent(phoneForApi, item.jid || item.number || '');
        }) || list[0];
        if (!apiResult || apiResult.exists !== true) {
            return {
                ok: false,
                reason: 'not_whatsapp',
                message: forCreate
                    ? 'Número não encontrado no WhatsApp. O contato não foi criado.'
                    : 'Número não validado no WhatsApp.'
            };
        }
        const jid = String(apiResult.jid || '').trim();
        if (!jid) {
            return { ok: false, reason: 'bad_response', message: 'Resposta inválida ao verificar o número.' };
        }
        return { ok: true, jid, phoneForApi, conn, validado: true };
    } catch (e) {
        return { ok: false, reason: 'error', message: 'Erro ao verificar número: ' + ((e && e.message) || 'erro') };
    }
}

async function handleVerifyContact(id) {
    const c = findContactById(id);
    if (!c || c.tipo === 'grupo') return;
    const verifyBtns = document.querySelectorAll('.contact-detail-verify-btn[data-verify-contact-id="' + String(id) + '"]');
    verifyBtns.forEach(function (btn) { btn.disabled = true; btn.textContent = 'Validando...'; });
    showToast('Verificando número no WhatsApp...', 'info');
    let contaId;
    try { contaId = await obterUserIdComStatus(); } catch (e) { if (e.message === 'STATUS_BLOQUEADO') return; return; }
    if (!contaId || !window.supabase) {
        verifyBtns.forEach(function (btn) { btn.disabled = false; btn.textContent = 'Validar'; });
        showToast('Sessão expirada. Faça login novamente.', 'error');
        return;
    }
    const verification = await verifyWhatsappNumberForContato(c.telefone);
    if (!verification.ok) {
        verifyBtns.forEach(function (btn) { btn.disabled = false; btn.textContent = 'Validar'; });
        showToast(verification.message, (verification.reason === 'no_connection' || verification.reason === 'api_oficial_only') ? 'info' : 'error');
        return;
    }
    let verifiedJid = verification.jid;
    const detailWasOpen = contactDetailId != null;
    try {
        const result = await persistValidatedContactPhone(contaId, id, verifiedJid, { refreshDetail: detailWasOpen });
        if (result.merged) {
            showToast('Contatos duplicados mesclados. Número validado!', 'success');
        } else {
            await loadContacts();
            renderTable();
            if (detailWasOpen) await openContactDetailModal(result.keepId);
            showToast('Número validado!', 'success');
        }
    } catch (e) {
        const errMsg = String((e && e.message) || 'erro');
        if (errMsg.includes('Contato duplicado') && verifiedJid) {
            try {
                const dup = await findExistingContactByPhone(contaId, verifiedJid, id);
                if (dup?.id) {
                    const pair = await resolveContatoMergePair(contaId, dup.id, id);
                    const keepId = await mergeContatosDuplicados(contaId, pair.keepId, pair.removeId, { telefone: verifiedJid, validado: true });
                    showToast('Contatos duplicados mesclados. Número validado!', 'success');
                    await refreshUiAfterContactVerifyMerge(contaId, keepId, pair.removeId, detailWasOpen);
                    return;
                }
            } catch (mergeErr) {
                showToast('Erro ao mesclar contatos: ' + ((mergeErr && mergeErr.message) || 'erro'), 'error');
                return;
            }
        }
        showToast('Erro ao verificar contato: ' + errMsg, 'error');
    } finally {
        document.querySelectorAll('.contact-detail-verify-btn[data-verify-contact-id="' + String(id) + '"]').forEach(function (btn) {
            if (!btn.closest('#contactDetailModalBody')) return;
            btn.disabled = false;
            btn.textContent = 'Validar';
        });
    }
}

function openDeleteContactModal(id) {
    const c = findContactById(id);
    const label = c ? (c.nome || 'Contato').trim() || 'este contato' : 'este contato';
    deleteContactPendingId = id;
    const msgEl = document.getElementById('deleteContactModalMessage');
    if (msgEl) {
        msgEl.textContent = 'Deseja excluir o contato "' + label + '"? Esta acao não pode ser desfeita.';
    }
    const confirmBtn = document.getElementById('deleteContactConfirmBtn');
    const cancelBtn = document.getElementById('deleteContactCancelBtn');
    if (confirmBtn) { confirmBtn.disabled = false; confirmBtn.textContent = 'Excluir'; }
    if (cancelBtn) cancelBtn.disabled = false;
    document.getElementById('deleteContactModal')?.classList.add('active');
}

function closeDeleteContactModal() {
    document.getElementById('deleteContactModal')?.classList.remove('active');
    deleteContactPendingId = null;
    const confirmBtn = document.getElementById('deleteContactConfirmBtn');
    const cancelBtn = document.getElementById('deleteContactCancelBtn');
    if (confirmBtn) { confirmBtn.disabled = false; confirmBtn.textContent = 'Excluir'; }
    if (cancelBtn) cancelBtn.disabled = false;
}

function handleDelete(id) {
    openDeleteContactModal(id);
}

function setContactsExportMessage(message, kind = 'info', showSpinner = false) {
    const el = document.getElementById('contactsExportMessage');
    if (!el) return;
    if (!message) {
        el.style.display = 'none';
        el.classList.remove('error');
        el.innerHTML = '';
        return;
    }
    el.classList.toggle('error', kind === 'error');
    el.innerHTML = showSpinner
        ? '<span class="contacts-export-inline"><span class="contacts-export-spinner"></span><span>' + escapeHtml(message) + '</span></span>'
        : escapeHtml(message);
    el.style.display = 'block';
}

function csvEscapeCell(val) {
    const s = val == null ? '' : String(val);
    return '"' + s.replace(/"/g, '""') + '"';
}

function downloadContactsCsvFile(csvContent, filename) {
    const blob = new Blob(['\ufeff' + csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.style.visibility = 'hidden';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.URL.revokeObjectURL(url);
}

function formatContactCreatedAtForCsv(createdAt) {
    if (!createdAt) return '';
    const d = new Date(createdAt);
    if (isNaN(d.getTime())) return String(createdAt);
    return d.toLocaleString('pt-BR');
}

function getContactTelefoneForExport(c) {
    if (!c) return '';
    if (c.tipo === 'grupo') return (c.variaveis && c.variaveis.whatsappId) ? String(c.variaveis.whatsappId) : '';
    return c.telefone || '';
}

async function executeBulkExportContacts() {
    const ids = getBulkSelectedIdsResolved();
    if (!ids.length) {
        showToast('Selecione ao menos um contato.', 'error');
        return;
    }
    setContactsExportMessage('Exportando ' + ids.length + ' contato(s)...', 'info', true);
    try {
        let contaId;
        try { contaId = await obterUserIdComStatus(); } catch (e) {
            if (e.message === 'STATUS_BLOQUEADO') return;
            throw e;
        }
        if (!contaId || !window.supabase) throw new Error('Sessão indisponível.');

        const CHUNK = 200;
        const contactRows = [];
        for (let i = 0; i < ids.length; i += CHUNK) {
            const slice = ids.slice(i, i + CHUNK);
            const { data, error } = await window.supabase
                .from('SAAS_Contatos')
                .select('id, nome, telefone, email, created_at, variaveis, tipo, lid, fotoPerfil, validado')
                .eq('contaId', contaId)
                .in('id', slice);
            if (error) throw error;
            contactRows.push(...(data || []));
        }
        if (!contactRows.length) {
            showToast('Nenhum contato encontrado para exportar.', 'info');
            return;
        }

        const contatoIds = contactRows.map(r => r.id);
        const etiquetasPorContato = {};
        const etiquetaInfo = {};
        for (let i = 0; i < contatoIds.length; i += CHUNK) {
            const slice = contatoIds.slice(i, i + CHUNK);
            const { data: ceData, error: ceErr } = await window.supabase
                .from('SAAS_Contatos_Etiquetas')
                .select('contatoId, etiquetaId')
                .eq('contaId', contaId)
                .in('contatoId', slice);
            if (ceErr) throw ceErr;
            (ceData || []).forEach(ce => {
                if (!etiquetasPorContato[ce.contatoId]) etiquetasPorContato[ce.contatoId] = [];
                etiquetasPorContato[ce.contatoId].push(ce.etiquetaId);
            });
        }
        const etiquetaIds = [...new Set(Object.values(etiquetasPorContato).flat())];
        if (etiquetaIds.length) {
            for (let i = 0; i < etiquetaIds.length; i += CHUNK) {
                const slice = etiquetaIds.slice(i, i + CHUNK);
                const { data: etData, error: etErr } = await window.supabase
                    .from('SAAS_Etiquetas')
                    .select('id, nome, cor')
                    .in('id', slice);
                if (etErr) throw etErr;
                (etData || []).forEach(e => {
                    etiquetaInfo[e.id] = { nome: e.nome || '', cor: e.cor || '' };
                });
            }
        }

        const { data: camposConta, error: camposErr } = await window.supabase
            .from('SAAS_Campos_Personalizados')
            .select('id, nome')
            .eq('contaId', contaId)
            .order('nome');
        if (camposErr) throw camposErr;
        const camposList = camposConta || [];
        const campoIdToNome = {};
        camposList.forEach(c => { campoIdToNome[c.id] = c.nome || ('Campo ' + c.id); });

        const valoresPorContato = {};
        for (let i = 0; i < contatoIds.length; i += CHUNK) {
            const slice = contatoIds.slice(i, i + CHUNK);
            const { data: vals, error: valsErr } = await window.supabase
                .from('SAAS_Valores_Campos_Personalizados')
                .select('idContato, idCampo, valor')
                .eq('contaId', contaId)
                .in('idContato', slice);
            if (valsErr) throw valsErr;
            (vals || []).forEach(v => {
                if (!valoresPorContato[v.idContato]) valoresPorContato[v.idContato] = {};
                const nomeCampo = campoIdToNome[v.idCampo] || ('Campo ' + v.idCampo);
                valoresPorContato[v.idContato][nomeCampo] = v.valor == null ? '' : String(v.valor);
            });
        }

        const baseHeaders = ['id', 'nome', 'telefone', 'email', 'tipo', 'lid', 'fotoPerfil', 'created_at', 'etiquetas', 'etiquetas_cores', 'variaveis'];
        const campoHeaders = camposList.map(c => c.nome || ('Campo ' + c.id));
        const headers = baseHeaders.concat(campoHeaders);

        const csvRows = [headers.map(csvEscapeCell).join(',')];
        const idOrder = new Map(ids.map((id, idx) => [Number(id), idx]));
        contactRows.sort((a, b) => {
            const ia = idOrder.has(Number(a.id)) ? idOrder.get(Number(a.id)) : 999999;
            const ib = idOrder.has(Number(b.id)) ? idOrder.get(Number(b.id)) : 999999;
            return ia - ib;
        });

        contactRows.forEach(c => {
            const eids = etiquetasPorContato[c.id] || [];
            const nomes = eids.map(eid => (etiquetaInfo[eid] && etiquetaInfo[eid].nome) || '').filter(Boolean);
            const cores = eids.map(eid => (etiquetaInfo[eid] && etiquetaInfo[eid].cor) || '').filter(Boolean);
            const vars = c.variaveis && typeof c.variaveis === 'object' ? c.variaveis : {};
            const valores = valoresPorContato[c.id] || {};
            const row = [
                c.id,
                c.nome || '',
                getContactTelefoneForExport(c),
                c.email || '',
                c.tipo || 'contato',
                c.lid == null ? '' : String(c.lid),
                c.fotoPerfil || '',
                formatContactCreatedAtForCsv(c.created_at),
                nomes.join('; '),
                cores.join('; '),
                JSON.stringify(vars)
            ];
            campoHeaders.forEach(nomeCampo => {
                row.push(valores[nomeCampo] != null ? valores[nomeCampo] : '');
            });
            csvRows.push(row.map(csvEscapeCell).join(','));
        });

        const hoje = new Date();
        const dataArq = hoje.getFullYear() + '-' + String(hoje.getMonth() + 1).padStart(2, '0') + '-' + String(hoje.getDate()).padStart(2, '0');
        downloadContactsCsvFile(csvRows.join('\n'), 'contatos-exportados-' + dataArq + '.csv');
        setContactsExportMessage('');
        showToast(contactRows.length + ' contato(s) exportado(s) em CSV.', 'success');
    } catch (e) {
        setContactsExportMessage('');
        showToast((e && e.message) || 'Erro ao exportar contatos.', 'error');
    }
}

window.exportGroupContactsFromRow = async function(id, idConexao, WhatsAppId, nomeGrupoRaw) {
    const cid = String(id || '');
    const nomeGrupo = (String(nomeGrupoRaw || 'grupo').trim() || 'grupo');
    if (!idConexao || !WhatsAppId) {
        showToast('Este grupo não possui idConexao ou WhatsAppId para exportacao.', 'error');
        return;
    }
    const exportBtn = document.getElementById('rowMenuExport-' + cid);
    if (exportBtn) {
        exportBtn.classList.add('loading');
        exportBtn.textContent = 'Exportando...';
    }
    closeRowMenu();
    const hoje = new Date();
    const dia = String(hoje.getDate()).padStart(2, '0');
    const mes = String(hoje.getMonth() + 1).padStart(2, '0');
    const ano = hoje.getFullYear();
    const dataStr = dia + '/' + mes + '/' + ano;
    try {
        setContactsExportMessage('Exportando contatos...', 'info', true);
        const resp = await chamarAgenteNoWhatsapp({
            acao: 'exportarParticipantes',
            idConexao: Number(idConexao),
            WhatsAppId
        });
        if (!resp.ok) throw new Error('Erro ao exportar participantes');
        const data = await resp.json();
        if (!data.participants || !Array.isArray(data.participants)) throw new Error('Resposta inesperada da API');
        let csv = 'telefone,name\n';
        data.participants.forEach(p => {
            const telefone = String(p.id || '').replace(/@s\.whatsapp\.net$/, '');
            const name = nomeGrupo + ' - ' + dataStr;
            csv += telefone + ',' + name + '\n';
        });
        const blob = new Blob([csv], { type: 'text/csv' });
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        const nomeArquivo = nomeGrupo.replace(/[^a-zA-Z0-9-_]/g, '_') + '-' + dia + '-' + mes + '-' + ano + '.csv';
        a.href = url;
        a.download = nomeArquivo;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        window.URL.revokeObjectURL(url);
        setContactsExportMessage('');
        showToast('Contatos do grupo exportados com sucesso.', 'success');
    } catch (e) {
        setContactsExportMessage('Erro ao exportar participantes: ' + ((e && e.message) || 'erro desconhecido'), 'error');
        setTimeout(() => setContactsExportMessage(''), 5000);
    } finally {
        if (exportBtn) {
            exportBtn.classList.remove('loading');
            exportBtn.textContent = 'Exportar contatos';
        }
    }
};

async function executeDeleteContact() {
    const id = deleteContactPendingId;
    if (id == null) return;

    const confirmBtn = document.getElementById('deleteContactConfirmBtn');
    const cancelBtn = document.getElementById('deleteContactCancelBtn');
    if (confirmBtn) { confirmBtn.disabled = true; confirmBtn.textContent = 'Excluindo...'; }
    if (cancelBtn) cancelBtn.disabled = true;

    let contaId;
    try { contaId = await obterUserIdComStatus(); } catch (e) {
        if (confirmBtn) { confirmBtn.disabled = false; confirmBtn.textContent = 'Excluir'; }
        if (cancelBtn) cancelBtn.disabled = false;
        if (e.message === 'STATUS_BLOQUEADO') return;
        throw e;
    }
    if (!contaId) {
        showToast('Sessao expirada. Faca login novamente.', 'error');
        if (confirmBtn) { confirmBtn.disabled = false; confirmBtn.textContent = 'Excluir'; }
        if (cancelBtn) cancelBtn.disabled = false;
        return;
    }
    try {
        const deletedCount = await deleteContactsByIds([id], contaId);
        if (deletedCount <= 0) {
            showToast('Contato não encontrado ou já removido.', 'info');
        } else {
            showToast('Contato excluido.', 'success');
        }
        closeDeleteContactModal();
        if (editContactId === id) closeAddContactModal();
        await loadContacts();
    } catch (error) {
        const msg = (error && error.message) || '';
        if (msg.includes('disparos') || msg.includes('Não e possivel') || msg.includes('Não é possível')) {
            showToast(msg, 'error');
        } else {
            showToast('Erro ao excluir: ' + (msg || 'Erro desconhecido'), 'error');
        }
        if (confirmBtn) { confirmBtn.disabled = false; confirmBtn.textContent = 'Excluir'; }
        if (cancelBtn) cancelBtn.disabled = false;
        return;
    }
}

function renderPagination() {
    const baseCount = hasActiveContactFilters() ? (filteredServerMode ? filteredTotalCount : filteredContacts.length) : totalContactsCount;
    const totalPages = Math.ceil(baseCount / contactsPerPage);
    const cont = document.getElementById('contactsPagination');
    cont.innerHTML = '';
    if (totalPages <= 1) return;
    cont.style.display = 'flex';
    const maxVisible = 10;
    let start = Math.max(1, currentPage - Math.floor(maxVisible / 2));
    let end = Math.min(totalPages, start + maxVisible - 1);
    if (end - start + 1 < maxVisible) start = Math.max(1, end - maxVisible + 1);

    if (start > 1) {
        const b = document.createElement('button');
        b.textContent = 'Primeira';
        b.className = 'btn btn-secondary';
        b.onclick = () => { void goToContactsPage(1); };
        cont.appendChild(b);
    }
    if (currentPage > 1) {
        const b = document.createElement('button');
        b.textContent = 'Anterior';
        b.className = 'btn btn-secondary';
        b.onclick = () => { void goToContactsPage(currentPage - 1); };
        cont.appendChild(b);
    }
    for (let i = start; i <= end; i++) {
        const b = document.createElement('button');
        b.textContent = i;
        b.className = 'btn btn-secondary';
        b.style.background = i === currentPage ? '#__HUB_COR__' : '';
        b.style.color = i === currentPage ? 'white' : '';
        b.disabled = i === currentPage;
        b.onclick = () => { void goToContactsPage(i); };
        cont.appendChild(b);
    }
    if (currentPage < totalPages) {
        const b = document.createElement('button');
        b.textContent = 'Proxima';
        b.className = 'btn btn-secondary';
        b.onclick = () => { void goToContactsPage(currentPage + 1); };
        cont.appendChild(b);
    }
    if (end < totalPages) {
        const b = document.createElement('button');
        b.textContent = 'Ultima';
        b.className = 'btn btn-secondary';
        b.onclick = () => { void goToContactsPage(totalPages); };
        cont.appendChild(b);
    }
}

function updateKPIs() {
    const filtered = hasActiveContactFilters();
    const pool = filtered ? filteredContacts : allContacts;
    const totalAllContatos = totalContatosOnlyCount;
    const nPoolContatos = filtered
        ? (filteredServerMode ? filteredContatosOnlyCount : pool.filter(c => (c.tipo || 'contato') === 'contato').length)
        : totalContatosOnlyCount;

    document.getElementById('kpiTotal').textContent = nPoolContatos.toLocaleString('pt-BR');
    const hintEl = document.getElementById('kpiTotalHint');
    if (hintEl) {
        if (filtered && totalAllContatos !== nPoolContatos) {
            hintEl.textContent = 'de ' + totalAllContatos.toLocaleString('pt-BR') + ' contatos no total';
        } else if (filtered) {
            hintEl.textContent = 'filtro ativo (todos os resultados visiveis)';
        } else {
            hintEl.textContent = '';
        }
    }

    const newCount = totalNew7dCount;
    const prevCount = totalPrevious7dCount;
    document.getElementById('kpiNew7d').textContent = newCount.toLocaleString('pt-BR');
    const badge = document.getElementById('kpiBadge7d');
    if (prevCount > 0) {
        const pct = Math.round(((newCount - prevCount) / prevCount) * 100);
        badge.textContent = (pct >= 0 ? '+' : '') + pct + '%';
        badge.style.display = 'inline-flex';
    } else if (newCount > 0) {
        badge.textContent = '+100%';
        badge.style.display = 'inline-flex';
    } else {
        badge.style.display = 'none';
    }

    const groupsCount = filtered
        ? (filteredServerMode ? filteredGroupsOnlyCount : pool.filter(c => (c.tipo || 'contato') === 'grupo').length)
        : totalGroupsOnlyCount;
    document.getElementById('kpiGroups').textContent = groupsCount.toLocaleString('pt-BR');
}

function handleCsvImport(input) {
    if (!input.files || !input.files[0]) return;
    const file = input.files[0];
    const reader = new FileReader();
    reader.onload = function(ev) {
        try {
            const text = String(ev.target?.result || '');
            const rows = parseCsvText(text);
            if (!rows.length || rows.length < 2) {
                showToast('CSV vazio ou sem linhas suficientes para importar.', 'error');
                return;
            }
            csvImportHeaders = rows[0].map(v => String(v || '').trim());
            csvImportRawRows = rows.slice(1).filter(r => r.some(cell => String(cell || '').trim() !== ''));
            if (!csvImportHeaders.length || !csvImportRawRows.length) {
                showToast('Não foi possivel ler colunas ou dados do CSV.', 'error');
                return;
            }
            openCsvImportModal();
        } catch (err) {
            showToast('Erro ao ler CSV: ' + ((err && err.message) || 'arquivo invalido'), 'error');
        } finally {
            input.value = '';
        }
    };
    reader.onerror = function() {
        showToast('Falha ao ler o arquivo CSV.', 'error');
        input.value = '';
    };
    reader.readAsText(file);
}

function parseCsvText(text) {
    const clean = String(text || '').replace(/^\uFEFF/, '');
    const lines = clean.split(/\r?\n/).filter(line => line.trim() !== '');
    if (!lines.length) return [];
    const sep = detectCsvSeparator(lines[0]);
    return lines.map(line => parseCsvLine(line, sep));
}

function detectCsvSeparator(headerLine) {
    const cands = [',', ';', '\t', '|'];
    let best = ',';
    let maxParts = 0;
    cands.forEach(sep => {
        const parts = parseCsvLine(headerLine, sep).length;
        if (parts > maxParts) {
            maxParts = parts;
            best = sep;
        }
    });
    return best;
}

function parseCsvLine(line, separator) {
    const out = [];
    let value = '';
    let quoted = false;
    for (let i = 0; i < line.length; i++) {
        const ch = line[i];
        if (ch === '"') {
            if (quoted && line[i + 1] === '"') {
                value += '"';
                i++;
            } else {
                quoted = !quoted;
            }
        } else if (ch === separator && !quoted) {
            out.push(value.trim());
            value = '';
        } else {
            value += ch;
        }
    }
    out.push(value.trim());
    return out.map(v => v.replace(/^"|"$/g, ''));
}

async function loadCsvImportCustomFields() {
    let contaId;
    try { contaId = await obterUserIdComStatus(); } catch (e) {
        if (e.message === 'STATUS_BLOQUEADO') return [];
        throw e;
    }
    if (!contaId || !window.supabase) return [];
    const { data, error } = await window.supabase
        .from('SAAS_Campos_Personalizados')
        .select('id, nome, tipo')
        .eq('contaId', contaId)
        .order('nome');
    if (error || !Array.isArray(data)) return [];
    return data
        .map(item => ({
            id: item.id,
            nome: String(item.nome || '').trim(),
            tipo: String(item.tipo || 'texto').trim().toLowerCase()
        }))
        .filter(item => item.nome);
}

async function openCsvImportModal() {
    csvImportMapping = {};
    csvImportSelectedEtiquetaIds = [];
    const wrap = document.getElementById('csvImportPreviewWrap');
    const grid = document.getElementById('csvImportMappingGrid');
    const msg = document.getElementById('csvImportMessage');
    if (msg) { msg.className = 'sync-groups-message'; msg.textContent = ''; }
    if (!wrap || !grid) return;
    csvImportCustomFields = await loadCsvImportCustomFields();
    document.getElementById('csvImportStep1')?.classList.add('active');
    document.getElementById('csvImportStep2')?.classList.remove('active');
    const continueBtn = document.getElementById('csvImportContinueBtn');
    const importBtn = document.getElementById('csvImportConfirmBtn');
    const backBtn = document.getElementById('csvImportBackBtn');
    if (continueBtn) continueBtn.style.display = 'inline-flex';
    if (importBtn) importBtn.style.display = 'none';
    if (backBtn) backBtn.style.display = 'none';

    const exampleRow = csvImportRawRows[0] || [];
    let table = '<table class="contacts-table" style="min-width:650px;"><thead><tr>';
    csvImportHeaders.forEach(h => { table += '<th>' + escapeHtml(h || '-') + '</th>'; });
    table += '</tr></thead><tbody><tr>';
    csvImportHeaders.forEach((_, idx) => {
        table += '<td>' + escapeHtml(String(exampleRow[idx] || '-')) + '</td>';
    });
    table += '</tr></tbody></table>';
    wrap.innerHTML = table;

    grid.innerHTML = '';
    csvImportHeaders.forEach((header, idx) => {
        const row = document.createElement('div');
        row.className = 'csv-import-map-row';
        row.dataset.columnIndex = String(idx);
        const label = document.createElement('div');
        label.className = 'csv-import-col-label';
        const sample = String(exampleRow[idx] || '').trim() || '-';
        label.innerHTML =
            '<span class="csv-import-col-index">Coluna ' + (idx + 1) + '</span>' +
            '<span class="csv-import-col-name">' + escapeHtml(header || ('Coluna ' + (idx + 1))) + '</span>' +
            '<span class="csv-import-col-sample">Exemplo: ' + escapeHtml(sample) + '</span>';

        const control = document.createElement('div');
        control.className = 'csv-import-col-control';
        const select = document.createElement('select');
        select.className = 'form-select';
        select.dataset.columnIndex = String(idx);
        select.innerHTML = '<option value="">Ignorar</option>' +
            '<option value="nome">Nome</option>' +
            '<option value="email">Email</option>' +
            '<option value="telefone">Telefone (obrigatorio)</option>' +
            '<option value="__sep__" disabled>----</option>';
        if (csvImportCustomFields.length) {
            const sampleValue = String(exampleRow[idx] || '').trim();
            csvImportCustomFields.forEach(field => {
                const opt = document.createElement('option');
                opt.value = 'custom:' + field.nome;
                const compatible = isSampleCompatibleWithFieldType(sampleValue, field.tipo);
                opt.textContent = field.nome + (field.tipo ? (' (' + field.tipo + ')') : '');
                if (!compatible) {
                    opt.disabled = true;
                    opt.textContent += ' - incompatível com exemplo';
                }
                select.appendChild(opt);
            });
        }
        select.onchange = () => onCsvMappingChange(select);
        control.appendChild(select);
        row.appendChild(label);
        row.appendChild(control);
        grid.appendChild(row);
    });

    document.getElementById('csvImportModal')?.classList.add('active');
    updateCsvImportStats();
    updateCsvImportConfirmState();
}

function closeCsvImportModal() {
    document.getElementById('csvImportModal')?.classList.remove('active');
    csvImportMapping = {};
    csvImportHeaders = [];
    csvImportRawRows = [];
    csvImportSelectedEtiquetaIds = [];
}

function onCsvMappingChange(select) {
    const idx = Number(select.dataset.columnIndex);
    const type = select.value;
    if (!Number.isFinite(idx)) return;

    if (type.startsWith('custom:')) {
        const key = type.slice('custom:'.length).trim();
        const field = csvImportCustomFields.find(f => f.nome === key) || null;
        csvImportMapping[idx] = {
            type: 'custom',
            key,
            campoId: field ? Number(field.id) : null,
            campoTipo: field ? field.tipo : 'texto'
        };
    } else if (type) {
        csvImportMapping[idx] = { type, key: type };
    } else {
        delete csvImportMapping[idx];
    }
    const row = select.closest('.csv-import-map-row');
    if (row) row.classList.toggle('mapped', !!type);
    updateCsvImportStats();
    updateCsvImportConfirmState();
}

function updateCsvImportConfirmState() {
    const btn = document.getElementById('csvImportContinueBtn');
    const warn = document.getElementById('csvImportFooterWarning');
    if (!btn) return;
    const hasPhone = Object.values(csvImportMapping).some(m => m.type === 'telefone');
    const customOk = Object.values(csvImportMapping).every(m => m.type !== 'custom' || (m.key || '').trim() !== '');
    btn.disabled = !(hasPhone && customOk);
    if (warn) {
        const step1Active = document.getElementById('csvImportStep1')?.classList.contains('active');
        warn.classList.toggle('show', !!step1Active && !hasPhone);
    }
}

function renderCsvImportSelectedEtiquetas() {
    const el = document.getElementById('csvImportEtiquetasSelected');
    if (!el) return;
    if (!csvImportSelectedEtiquetaIds.length) {
        el.innerHTML = '<span style="color:#64748b;font-size:.82rem;">Nenhuma etiqueta selecionada (opcional)</span>';
        return;
    }
    el.innerHTML = csvImportSelectedEtiquetaIds.map(id => {
        const obj = allEtiquetas[id];
        const nome = obj && (typeof obj === 'object' ? obj.nome : obj) || 'Etiqueta';
        const cor = obj && typeof obj === 'object' && obj.cor ? obj.cor : '#6b7280';
        const bg = /^#[0-9a-fA-F]{6}$/.test(cor) ? (cor + '25') : 'rgba(107,114,128,0.2)';
        return '<span class="etiqueta-tag" style="background:' + bg + ';color:' + cor + ';">' + escapeHtml(nome) + '</span>';
    }).join('');
}

function renderCsvImportEtiquetaResults(filterText) {
    const list = document.getElementById('csvImportEtiquetasResults');
    if (!list) return;
    const term = String(filterText || '').trim().toLowerCase();
    const entries = Object.entries(allEtiquetas || {}).filter(([_, obj]) => {
        const nome = (typeof obj === 'object' ? obj.nome : obj) || '';
        return !term || String(nome).toLowerCase().includes(term);
    });
    if (!entries.length) {
        list.innerHTML = '<div class="csv-import-etiquetas-result-item" style="cursor:default;color:#64748b;">Nenhuma etiqueta encontrada</div>';
        return;
    }
    list.innerHTML = entries.map(([id, obj]) => {
        const nome = (typeof obj === 'object' ? obj.nome : obj) || 'Etiqueta';
        const selected = csvImportSelectedEtiquetaIds.includes(String(id));
        return '<div class="csv-import-etiquetas-result-item" data-etiqueta-id="' + escapeHtml(String(id)) + '" style="' + (selected ? 'background:rgba(37,211,102,.12);' : '') + '">' + (selected ? '✓ ' : '') + escapeHtml(nome) + '</div>';
    }).join('');
}

async function ensureCsvImportEtiquetasLoaded() {
    if (allEtiquetas && Object.keys(allEtiquetas).length) return;
    let contaId;
    try { contaId = await obterUserIdComStatus(); } catch (e) { return; }
    if (!contaId || !window.supabase) return;
    await loadEtiquetas(contaId);
}

async function createCsvImportEtiquetaFromInput() {
    const input = document.getElementById('csvImportEtiquetaInput');
    const nome = String(input?.value || '').trim();
    if (!nome) return;
    let contaId;
    try { contaId = await obterUserIdComStatus(); } catch (e) { if (e.message === 'STATUS_BLOQUEADO') return; throw e; }
    if (!contaId || !window.supabase) return;
    const existente = Object.entries(allEtiquetas || {}).find(([_, obj]) => String((typeof obj === 'object' ? obj.nome : obj) || '').toLowerCase() === nome.toLowerCase());
    if (existente) {
        const id = String(existente[0]);
        if (!csvImportSelectedEtiquetaIds.includes(id)) csvImportSelectedEtiquetaIds.push(id);
        renderCsvImportSelectedEtiquetas();
        renderCsvImportEtiquetaResults(input.value);
        return;
    }
    const { data, error } = await window.supabase
        .from('SAAS_Etiquetas')
        .insert({ nome, descricao: null, cor: '#__HUB_COR__', contaId })
        .select('id, nome, cor')
        .single();
    if (error) {
        showCsvImportMessage('Erro ao criar etiqueta: ' + (error.message || 'erro'), 'error');
        return;
    }
    allEtiquetas[data.id] = { nome: data.nome, cor: data.cor || '#__HUB_COR__', descrição: '' };
    const newId = String(data.id);
    if (!csvImportSelectedEtiquetaIds.includes(newId)) csvImportSelectedEtiquetaIds.push(newId);
    renderCsvImportSelectedEtiquetas();
    renderCsvImportEtiquetaResults(input.value);
}

async function goCsvImportToStep2() {
    const hasPhone = Object.values(csvImportMapping).some(m => m.type === 'telefone');
    if (!hasPhone) {
        showCsvImportMessage('Mapeie uma coluna para Telefone para continuar.', 'error');
        showToast('Telefone e obrigatorio para importar contatos.', 'error');
        return;
    }
    const customInvalid = Object.values(csvImportMapping).some(m => m.type === 'custom' && !(m.key || '').trim());
    if (customInvalid) {
        showCsvImportMessage('Preencha o nome de todos os campos personalizados.', 'error');
        return;
    }
    await ensureCsvImportEtiquetasLoaded();
    document.getElementById('csvImportStep1')?.classList.remove('active');
    document.getElementById('csvImportStep2')?.classList.add('active');
    const continueBtn = document.getElementById('csvImportContinueBtn');
    const importBtn = document.getElementById('csvImportConfirmBtn');
    const backBtn = document.getElementById('csvImportBackBtn');
    const warn = document.getElementById('csvImportFooterWarning');
    if (continueBtn) continueBtn.style.display = 'none';
    if (importBtn) importBtn.style.display = 'inline-flex';
    if (backBtn) backBtn.style.display = 'inline-flex';
    if (warn) warn.classList.remove('show');
    const input = document.getElementById('csvImportEtiquetaInput');
    const createBtn = document.getElementById('csvImportCreateEtiquetaBtn');
    if (input && !input.dataset.boundCsvImportEtiqueta) {
        input.dataset.boundCsvImportEtiqueta = '1';
        input.addEventListener('input', () => renderCsvImportEtiquetaResults(input.value));
    }
    if (createBtn && !createBtn.dataset.boundCsvImportEtiquetaCreate) {
        createBtn.dataset.boundCsvImportEtiquetaCreate = '1';
        createBtn.addEventListener('click', createCsvImportEtiquetaFromInput);
    }
    const results = document.getElementById('csvImportEtiquetasResults');
    if (results && !results.dataset.boundCsvImportEtiquetaSelect) {
        results.dataset.boundCsvImportEtiquetaSelect = '1';
        results.addEventListener('click', (ev) => {
            const item = ev.target.closest('[data-etiqueta-id]');
            if (!item) return;
            const id = String(item.getAttribute('data-etiqueta-id'));
            const idx = csvImportSelectedEtiquetaIds.indexOf(id);
            if (idx >= 0) csvImportSelectedEtiquetaIds.splice(idx, 1);
            else csvImportSelectedEtiquetaIds.push(id);
            renderCsvImportSelectedEtiquetas();
            renderCsvImportEtiquetaResults(input?.value || '');
        });
    }
    renderCsvImportSelectedEtiquetas();
    renderCsvImportEtiquetaResults('');
}

function goCsvImportToStep1() {
    document.getElementById('csvImportStep2')?.classList.remove('active');
    document.getElementById('csvImportStep1')?.classList.add('active');
    const continueBtn = document.getElementById('csvImportContinueBtn');
    const importBtn = document.getElementById('csvImportConfirmBtn');
    const backBtn = document.getElementById('csvImportBackBtn');
    const warn = document.getElementById('csvImportFooterWarning');
    if (continueBtn) continueBtn.style.display = 'inline-flex';
    if (importBtn) importBtn.style.display = 'none';
    if (backBtn) backBtn.style.display = 'none';
    if (warn) warn.classList.remove('show');
    updateCsvImportConfirmState();
}

let csvImportCancelRequested = false;

function resetCsvImportCancelState() {
    csvImportCancelRequested = false;
    const cancelBtn = document.getElementById('csvImportProgressCancelBtn');
    if (cancelBtn) {
        cancelBtn.disabled = false;
        cancelBtn.style.display = 'inline-flex';
    }
}

function requestCsvImportCancel() {
    if (csvImportCancelRequested) return;
    csvImportCancelRequested = true;
    const cancelBtn = document.getElementById('csvImportProgressCancelBtn');
    if (cancelBtn) cancelBtn.disabled = true;
    setCsvImportProgressMessage('Cancelando importação...', 'info');
}

function throwIfCsvImportCancelled() {
    if (csvImportCancelRequested) {
        const err = new Error('CSV_IMPORT_CANCELLED');
        err.code = 'CSV_IMPORT_CANCELLED';
        throw err;
    }
}

function isCsvImportCancelledError(err) {
    return !!(err && (err.code === 'CSV_IMPORT_CANCELLED' || err.message === 'CSV_IMPORT_CANCELLED'));
}

function setCsvImportProgressButtonsState(mode) {
    const cancelBtn = document.getElementById('csvImportProgressCancelBtn');
    const closeBtn = document.getElementById('csvImportProgressCloseBtn');
    if (mode === 'running') {
        if (cancelBtn) { cancelBtn.style.display = 'inline-flex'; cancelBtn.disabled = false; }
        if (closeBtn) closeBtn.style.display = 'none';
    } else if (mode === 'done') {
        if (cancelBtn) cancelBtn.style.display = 'none';
        if (closeBtn) closeBtn.style.display = 'inline-flex';
    } else {
        if (cancelBtn) cancelBtn.style.display = 'none';
        if (closeBtn) closeBtn.style.display = 'none';
    }
}

function openCsvImportProgressModal() {
    resetCsvImportCancelState();
    const modal = document.getElementById('csvImportProgressModal');
    const bar = document.getElementById('csvImportProgressBar');
    const text = document.getElementById('csvImportProgressText');
    const subtitle = document.getElementById('csvImportProgressSubtitle');
    const msg = document.getElementById('csvImportProgressMessage');
    if (bar) bar.style.width = '0%';
    if (text) text.textContent = '0%';
    if (subtitle) subtitle.textContent = 'Processando sua planilha.';
    if (msg) { msg.className = 'sync-groups-message'; msg.textContent = ''; }
    setCsvImportProgressButtonsState('running');
    modal?.classList.add('active');
}

function updateCsvImportProgress(imported, total, subtitleText) {
    const safeTotal = Math.max(1, Number(total) || 1);
    const pct = Math.max(0, Math.min(100, Math.round((Number(imported || 0) / safeTotal) * 100)));
    const bar = document.getElementById('csvImportProgressBar');
    const text = document.getElementById('csvImportProgressText');
    const subtitle = document.getElementById('csvImportProgressSubtitle');
    if (bar) bar.style.width = pct + '%';
    if (text) text.textContent = pct + '%';
    if (subtitle && subtitleText) subtitle.textContent = subtitleText;
    return pct;
}

function setCsvImportProgressMessage(message, type = 'info') {
    const el = document.getElementById('csvImportProgressMessage');
    if (!el) return;
    if (!message) {
        el.className = 'sync-groups-message';
        el.textContent = '';
        return;
    }
    el.textContent = message;
    el.className = 'sync-groups-message show ' + type;
}

function closeCsvImportProgressModal() {
    resetCsvImportCancelState();
    setCsvImportProgressButtonsState('idle');
    document.getElementById('csvImportProgressModal')?.classList.remove('active');
}

window.requestCsvImportCancel = requestCsvImportCancel;

async function importCsvContactsWithEtiquetas() {
    let contaId;
    try { contaId = await obterUserIdComStatus(); } catch (e) { if (e.message === 'STATUS_BLOQUEADO') return; throw e; }
    if (!contaId) {
        showCsvImportMessage('Sessao expirada. Faca login novamente.', 'error');
        return;
    }

    const btn = document.getElementById('csvImportConfirmBtn');
    if (btn) { btn.disabled = true; btn.textContent = 'Importando...'; }
    openCsvImportProgressModal();
    let totalToImportForProgress = 0;
    let importedCountForProgress = 0;
    let importedCount = 0;
    let skippedByPlanoLimit = 0;
    try {
        const etiquetaIds = csvImportSelectedEtiquetaIds
            .map(id => parseInt(id, 10))
            .filter(id => Number.isFinite(id));
        const importedVariantSet = new Set();
        const preparedRows = [];
        const contactIdsToTag = new Set();
        // telefone -> [{ idCampo, valor }] para gravar em SAAS_Valores_Campos_Personalizados,
        // que é de onde a tela do contato e os disparos leem os campos personalizados.
        const customValuesByPhone = new Map();
        let ignoredInvalid = 0;
        let ignoredDuplicate = 0;
        let updatedExisting = 0;

        csvImportRawRows.forEach(row => {
            const payload = { nome: null, telefone: null, email: null, variaveis: {}, campos: [] };
            Object.keys(csvImportMapping).forEach(colIdx => {
                const mapping = csvImportMapping[colIdx];
                const val = String(row[Number(colIdx)] || '').trim();
                if (!mapping || !val) return;
                if (mapping.type === 'nome') payload.nome = val;
                else if (mapping.type === 'email') payload.email = val;
                else if (mapping.type === 'telefone') payload.telefone = val;
                else if (mapping.type === 'custom') {
                    payload.variaveis[mapping.key] = val;
                    const idCampo = Number(mapping.campoId);
                    const valor = normalizeCsvCustomFieldValue(val, mapping.campoTipo);
                    if (Number.isFinite(idCampo) && idCampo > 0 && valor != null) {
                        payload.campos = payload.campos.filter(c => c.idCampo !== idCampo);
                        payload.campos.push({ idCampo, valor });
                    }
                }
            });

            const phone = normalizeBrTelefoneParaSalvar(normalizeTelefoneForCompare(payload.telefone));
            if (!phone) {
                ignoredInvalid += 1;
                return;
            }
            const variants = buildTelefoneVariantes(phone);
            const isDuplicate = variants.some(v => importedVariantSet.has(v));
            if (isDuplicate) {
                ignoredDuplicate += 1;
                return;
            }
            variants.forEach(v => importedVariantSet.add(v));
            if (payload.campos.length) customValuesByPhone.set(phone, payload.campos);
            preparedRows.push({
                nome: payload.nome || null,
                telefone: phone,
                tipo: 'contato',
                email: payload.email || null,
                contaId,
                variaveis: payload.variaveis || {},
                lid: null
            });
        });

        const rowsToInsert = [];
        const rowsToUpdate = [];
        const customValueRows = [];
        if (preparedRows.length) {
            const candidateVariants = new Set();
            preparedRows.forEach(function (r) {
                getTelefoneDbLookupValues(r.telefone).forEach(function (v) { candidateVariants.add(v); });
            });
            const variantList = Array.from(candidateVariants);
            const existingVariantMap = new Map();
            const CHECK_CHUNK = 500;
            for (let i = 0; i < variantList.length; i += CHECK_CHUNK) {
                throwIfCsvImportCancelled();
                const slice = variantList.slice(i, i + CHECK_CHUNK);
                const { data: existingRows, error: existingErr } = await window.supabase
                    .from('SAAS_Contatos')
                    .select('id, telefone, nome, email, variaveis')
                    .eq('contaId', contaId)
                    .eq('tipo', 'contato')
                    .in('telefone', slice);
                if (existingErr) throw existingErr;
                (existingRows || []).forEach(function (row) {
                    const tel = normalizeTelefoneForCompare(row?.telefone || '');
                    if (!tel) return;
                    buildTelefoneVariantes(tel).forEach(function (v) {
                        if (!existingVariantMap.has(v)) existingVariantMap.set(v, row);
                    });
                    getTelefoneDbLookupValues(row.telefone).forEach(function (v) {
                        const digits = normalizeTelefoneForCompare(v);
                        if (digits && !existingVariantMap.has(digits)) existingVariantMap.set(digits, row);
                    });
                });
            }

            preparedRows.forEach(function (r) {
                const existing = buildTelefoneVariantes(r.telefone).map(function (v) { return existingVariantMap.get(v); }).find(Boolean);
                if (!existing) {
                    rowsToInsert.push(r);
                    return;
                }
                const mergedVars = Object.assign({}, (existing.variaveis && typeof existing.variaveis === 'object') ? existing.variaveis : {}, r.variaveis || {});
                const nextNome = r.nome || existing.nome || null;
                const nextEmail = r.email || existing.email || null;
                const changed =
                    String(nextNome || '') !== String(existing.nome || '') ||
                    String(nextEmail || '') !== String(existing.email || '') ||
                    JSON.stringify(mergedVars) !== JSON.stringify((existing.variaveis && typeof existing.variaveis === 'object') ? existing.variaveis : {});
                if (changed) {
                    rowsToUpdate.push({
                        id: existing.id,
                        payload: { nome: nextNome, email: nextEmail, variaveis: mergedVars }
                    });
                    updatedExisting += 1;
                }
                contactIdsToTag.add(existing.id);
                (customValuesByPhone.get(r.telefone) || []).forEach(c => {
                    customValueRows.push({ idCampo: c.idCampo, idContato: existing.id, contaId, valor: c.valor });
                });
            });
        }

        const hasEtiquetaWork = (etiquetaIds.length > 0 && contactIdsToTag.size > 0) || customValueRows.length > 0;
        if (!rowsToInsert.length && !rowsToUpdate.length && !hasEtiquetaWork) {
            closeCsvImportProgressModal();
            const onlyExisting = preparedRows.length > 0 && ignoredInvalid === 0 && ignoredDuplicate === 0;
            showCsvImportMessage(onlyExisting ? 'Todos os contatos já existem.' : 'Nenhum contato novo valido para importar.', onlyExisting ? 'info' : 'error');
            return;
        }

        throwIfCsvImportCancelled();
        const quotaImport = await fetchContatosPlanoQuota(contaId);
        if (rowsToInsert.length && quotaImport.hasLimit) {
            const capImport = applyContatosPlanoCap(quotaImport, rowsToInsert.length);
            if (capImport.skippedByLimit > 0) {
                skippedByPlanoLimit = capImport.skippedByLimit;
                rowsToInsert.splice(capImport.allowed);
            }
            if (!rowsToInsert.length && !rowsToUpdate.length && !hasEtiquetaWork) {
                closeCsvImportProgressModal();
                showCsvImportMessage(mensagemContatosLimitePlano(skippedByPlanoLimit), 'info');
                if (btn) { btn.disabled = false; btn.textContent = 'Importar contatos'; }
                return;
            }
        }

        const insertedContacts = [];
        let ignoredTimeout = 0;
        const shouldReturnInsertedIds = etiquetaIds.length > 0 || customValuesByPhone.size > 0;
        const isRetryableImportError = (err) => {
            const msg = String(err?.message || err?.details || err || '').toLowerCase();
            const code = String(err?.code || '').toLowerCase();
            return (
                msg.includes('timeout') ||
                msg.includes('timed out') ||
                msg.includes('network') ||
                msg.includes('failed to fetch') ||
                msg.includes('gateway') ||
                msg.includes('502') ||
                msg.includes('503') ||
                msg.includes('504') ||
                code === '57014'
            );
        };
        const insertContactsBatch = async (batch) => {
            let q = window.supabase.from('SAAS_Contatos').insert(batch);
            if (shouldReturnInsertedIds) q = q.select('id, telefone');
            return q;
        };
        const totalToImport = rowsToInsert.length + rowsToUpdate.length;
        totalToImportForProgress = totalToImport;
        const refreshImportProgress = () => {
            updateCsvImportProgress(importedCount, totalToImport, `Importando ${importedCount} de ${totalToImport} contatos...`);
            importedCountForProgress = importedCount;
        };
        const insertBatchWithFallback = async (batch) => {
            throwIfCsvImportCancelled();
            if (!batch.length) return;
            let lastErr = null;
            for (let attempt = 1; attempt <= 3; attempt++) {
                throwIfCsvImportCancelled();
                try {
                    const { data, error } = await insertContactsBatch(batch);
                    if (error) throw error;
                    if (shouldReturnInsertedIds && Array.isArray(data) && data.length) insertedContacts.push(...data);
                    importedCount += batch.length;
                    refreshImportProgress();
                    return;
                } catch (err) {
                    if (isCsvImportCancelledError(err)) throw err;
                    lastErr = err;
                    if (attempt < 3) await new Promise(resolve => setTimeout(resolve, 400));
                }
            }

            // Em falhas de timeout/rede, quebra o lote para diminuir pressão e seguir a importação.
            if (isRetryableImportError(lastErr) && batch.length > 1) {
                const mid = Math.floor(batch.length / 2);
                await insertBatchWithFallback(batch.slice(0, mid));
                await insertBatchWithFallback(batch.slice(mid));
                return;
            }

            // Último fallback: tenta contato a contato sem abortar toda a importação.
            for (const row of batch) {
                throwIfCsvImportCancelled();
                let ok = false;
                for (let attempt = 1; attempt <= 2; attempt++) {
                    throwIfCsvImportCancelled();
                    try {
                        const { data, error } = await insertContactsBatch([row]);
                        if (error) throw error;
                        if (shouldReturnInsertedIds && Array.isArray(data) && data.length) insertedContacts.push(...data);
                        importedCount += 1;
                        refreshImportProgress();
                        ok = true;
                        break;
                    } catch (err) {
                        if (isCsvImportCancelledError(err)) throw err;
                        if (attempt < 2) await new Promise(resolve => setTimeout(resolve, 350));
                    }
                }
                if (!ok) ignoredTimeout += 1;
            }
        };

        const CONTACTS_CHUNK = 120;
        for (let i = 0; i < rowsToInsert.length; i += CONTACTS_CHUNK) {
            throwIfCsvImportCancelled();
            const batch = rowsToInsert.slice(i, i + CONTACTS_CHUNK);
            await insertBatchWithFallback(batch);
        }

        // Atualiza contatos já existentes com dados novos da importacao.
        for (const row of rowsToUpdate) {
            throwIfCsvImportCancelled();
            let ok = false;
            for (let attempt = 1; attempt <= 3; attempt++) {
                throwIfCsvImportCancelled();
                try {
                    const { error } = await window.supabase
                        .from('SAAS_Contatos')
                        .update(row.payload)
                        .eq('id', row.id)
                        .eq('contaId', contaId);
                    if (error) throw error;
                    ok = true;
                    importedCount += 1;
                    refreshImportProgress();
                    break;
                } catch (err) {
                    if (isCsvImportCancelledError(err)) throw err;
                    if (attempt < 3) await new Promise(resolve => setTimeout(resolve, 300));
                }
            }
            if (!ok) ignoredTimeout += 1;
        }
        // Grava os valores dos campos personalizados (contatos novos e existentes).
        let customValuesFailed = 0;
        if (customValuesByPhone.size) {
            (insertedContacts || []).forEach(c => {
                const campos = customValuesByPhone.get(c.telefone);
                if (!campos || c.id == null) return;
                campos.forEach(cv => customValueRows.push({ idCampo: cv.idCampo, idContato: c.id, contaId, valor: cv.valor }));
            });
            const uniqueValueRows = Array.from(
                new Map(customValueRows.map(v => [v.idCampo + ':' + v.idContato, v])).values()
            );
            const VALUES_CHUNK = 200;
            for (let i = 0; i < uniqueValueRows.length; i += VALUES_CHUNK) {
                throwIfCsvImportCancelled();
                const batch = uniqueValueRows.slice(i, i + VALUES_CHUNK);
                let lastErr = null;
                for (let attempt = 1; attempt <= 3; attempt++) {
                    const { error } = await window.supabase
                        .from('SAAS_Valores_Campos_Personalizados')
                        .upsert(batch, { onConflict: 'idCampo,idContato' });
                    if (!error) { lastErr = null; break; }
                    lastErr = error;
                    if (attempt < 3) await new Promise(resolve => setTimeout(resolve, 300));
                }
                if (lastErr) {
                    console.warn('Importação CSV: falha ao gravar campos personalizados', lastErr);
                    customValuesFailed += batch.length;
                }
            }
        }
        if (customValuesFailed) {
            showToast('Contatos importados, mas ' + customValuesFailed + ' valor(es) de campos personalizados não foram salvos.', 'error');
        }

        if (totalToImport > 0) {
            updateCsvImportProgress(importedCount, totalToImport, 'Importacao concluida.');
        } else {
            updateCsvImportProgress(1, 1, 'Nenhum contato novo para criar/atualizar. Vinculando etiquetas...');
        }
        setCsvImportProgressMessage('Importacao concluida com sucesso.', 'success');
        setCsvImportProgressButtonsState('done');
        setTimeout(() => closeCsvImportProgressModal(), 1200);

        closeCsvImportModal();
        showToast(
            importedCount + ' contato(s) importado(s) com sucesso.' +
            (ignoredDuplicate ? (' ' + ignoredDuplicate + ' duplicado(s) ignorado(s).') : '') +
            (updatedExisting ? (' ' + updatedExisting + ' existente(s) atualizado(s).') : '') +
            (ignoredTimeout ? (' ' + ignoredTimeout + ' falharam por timeout/rede e foram pulados.') : '') +
            (ignoredInvalid ? (' ' + ignoredInvalid + ' invalido(s) ignorado(s).') : '') +
            (skippedByPlanoLimit ? (' ' + mensagemContatosLimitePlano(skippedByPlanoLimit)) : ''),
            skippedByPlanoLimit ? 'info' : 'success'
        );

        // Vincula etiquetas depois da importacao principal para evitar timeout no fluxo principal.
        if (etiquetaIds.length) {
            (insertedContacts || []).forEach(c => contactIdsToTag.add(c.id));
            const idsToLink = Array.from(contactIdsToTag).filter(id => Number.isFinite(Number(id)));
            if (idsToLink.length) {
                (async () => {
                    try {
                        const existingLinkSet = new Set();
                        const EXISTING_CHUNK = 400;
                        for (let i = 0; i < idsToLink.length; i += EXISTING_CHUNK) {
                            const idsChunk = idsToLink.slice(i, i + EXISTING_CHUNK);
                            const { data: existingRows, error: existingErr } = await window.supabase
                                .from('SAAS_Contatos_Etiquetas')
                                .select('contatoId, etiquetaId')
                                .eq('contaId', contaId)
                                .in('contatoId', idsChunk)
                                .in('etiquetaId', etiquetaIds);
                            if (existingErr) throw existingErr;
                            (existingRows || []).forEach(r => {
                                existingLinkSet.add(`${r.contatoId}:${r.etiquetaId}`);
                            });
                        }

                        const vinculos = [];
                        idsToLink.forEach(cid => {
                            etiquetaIds.forEach(eid => {
                                const key = `${cid}:${eid}`;
                                if (!existingLinkSet.has(key)) {
                                    vinculos.push({ contatoId: cid, etiquetaId: eid, contaId });
                                }
                            });
                        });

                        const CHUNK = 100;
                        for (let i = 0; i < vinculos.length; i += CHUNK) {
                            const batch = vinculos.slice(i, i + CHUNK);
                            let lastErr = null;
                            for (let attempt = 1; attempt <= 3; attempt++) {
                                const { error } = await window.supabase
                                    .from('SAAS_Contatos_Etiquetas')
                                    .insert(batch);
                                if (!error) {
                                    lastErr = null;
                                    break;
                                }
                                lastErr = error;
                                if (attempt < 3) await new Promise(resolve => setTimeout(resolve, 200));
                            }
                            if (lastErr) throw lastErr;
                        }

                        if (vinculos.length) {
                            showToast('Etiquetas aplicadas em ' + idsToLink.length + ' contato(s).', 'success');
                        }
                    } catch (err) {
                        showToast(
                            'Contatos importados, mas houve erro ao vincular etiquetas: ' + ((err && err.message) || 'erro desconhecido'),
                            'error'
                        );
                    } finally {
                        await loadContacts().catch(() => {});
                    }
                })();
            } else {
                loadContacts().catch(() => {});
            }
        } else {
            loadContacts().catch(() => {});
        }
    } catch (e) {
        if (isCsvImportCancelledError(e)) {
            const processed = importedCountForProgress || importedCount || 0;
            updateCsvImportProgress(processed, totalToImportForProgress || 1, 'Importação cancelada.');
            const cancelMsg = processed > 0
                ? `Importação cancelada. ${processed} contato(s) já foram processados antes do cancelamento.`
                : 'Importação cancelada. Nenhum contato foi importado.';
            setCsvImportProgressMessage(cancelMsg, 'warning');
            setCsvImportProgressButtonsState('done');
            showToast(cancelMsg, 'info');
            await loadContacts().catch(() => {});
        } else {
            const pct = updateCsvImportProgress(importedCountForProgress, totalToImportForProgress || 1, 'Importacao interrompida.');
            const failMsg = `${pct}% importado. Para importar o restante, suba novamente sua planilha. Os contatos já importados serão ignorados por duplicidade.`;
            setCsvImportProgressMessage(failMsg, 'warning');
            setCsvImportProgressButtonsState('done');
            showCsvImportMessage('Erro na importacao: ' + ((e && e.message) || 'erro desconhecido') + '. ' + failMsg, 'error');
        }
    } finally {
        if (btn) { btn.disabled = false; btn.textContent = 'Importar contatos'; }
    }
}

function showCsvImportMessage(message, type) {
    const el = document.getElementById('csvImportMessage');
    if (!el) {
        showToast(message, type === 'error' ? 'error' : 'info');
        return;
    }
    el.textContent = message || '';
    el.className = message ? ('sync-groups-message show ' + (type || 'info')) : 'sync-groups-message';
}

function showSyncGroupsMessage(message, type = 'info') {
    const el = document.getElementById('syncGroupsMessage');
    if (!el) return;
    if (!message) {
        el.className = 'sync-groups-message';
        el.textContent = '';
        return;
    }
    el.textContent = message;
    el.className = 'sync-groups-message show ' + type;
}

function resetSyncGroupsData() {
    syncGroupsAll = [];
    syncGroupsFiltered = [];
    const list = document.getElementById('syncGroupsList');
    const count = document.getElementById('syncGroupsCount');
    const resultsWrap = document.getElementById('syncGroupsResultsWrap');
    const saveBtn = document.getElementById('syncGroupsSaveBtn');
    const searchInput = document.getElementById('syncGroupsSearchInput');
    if (list) list.innerHTML = '';
    if (count) count.textContent = '0 grupos encontrados';
    if (resultsWrap) resultsWrap.style.display = 'none';
    if (saveBtn) saveBtn.style.display = 'none';
    if (searchInput) searchInput.value = '';
}

const AGENTE_NO_WHATSAPP_URL = '__HUB_BACK_URL__/agente-no-whatsapp';

async function chamarAgenteNoWhatsapp(payload) {
    return fetch(AGENTE_NO_WHATSAPP_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
    });
}

function closeSyncGroupsModal() {
    document.getElementById('syncGroupsModal')?.classList.remove('active');
    showSyncGroupsMessage('');
    resetSyncGroupsData();
    const sel = document.getElementById('syncGroupsConnectionSelect');
    const fetchBtn = document.getElementById('syncGroupsFetchBtn');
    if (sel) sel.value = '';
    if (fetchBtn) fetchBtn.disabled = true;
    syncGroupsSelectedConnection = null;
    stopSyncGroupsProgress();
}

function openSyncGroupsModal() {
    document.getElementById('syncGroupsModal')?.classList.add('active');
    showSyncGroupsMessage('Carregando conexões...', 'info');
    resetSyncGroupsData();
    loadSyncGroupsConnections();
}

function normalizeSyncPhone(phone) {
    if (!phone) return '';
    return String(phone).replace('@s.whatsapp.net', '').replace(/[^0-9]/g, '');
}

function compareSyncPhones(phone1, phone2) {
    if (!phone1 || !phone2) return false;
    if (phone1 === phone2) return true;
    if (phone1.length === 11 && phone2.length === 10) return (phone1.slice(0, 2) + phone1.slice(3)) === phone2;
    if (phone2.length === 11 && phone1.length === 10) return (phone2.slice(0, 2) + phone2.slice(3)) === phone1;
    return false;
}

function getInstancePhoneFromConnection(conn) {
    const fromFields = [
        conn?.instanceName,
        conn?.instance_name,
        conn?.Telefone,
        conn?.telefone,
        conn?.phone
    ];
    for (const field of fromFields) {
        const n = normalizeSyncPhone(field);
        if (n.length >= 10) return n;
    }
    const nome = String(conn?.NomeConexao || '');
    const match = nome.match(/(\d{10,15})/);
    if (match) return match[1];
    return '';
}

async function loadSyncGroupsConnections() {
    const select = document.getElementById('syncGroupsConnectionSelect');
    const fetchBtn = document.getElementById('syncGroupsFetchBtn');
    if (!select || !fetchBtn) return;

    select.innerHTML = '<option value="">Selecione...</option>';
    fetchBtn.disabled = true;
    syncGroupsSelectedConnection = null;
    syncGroupsConnections = [];

    let contaId;
    try { contaId = await obterUserIdComStatus(); } catch (e) { if (e.message === 'STATUS_BLOQUEADO') return; throw e; }
    if (!contaId) {
        showSyncGroupsMessage('Sessao expirada. Faca login novamente.', 'error');
        return;
    }

    const { data, error } = await window.supabase
        .from('SAAS_Conexões')
        .select('id, instanceName, NomeConexao, Telefone, Apikey, "provedorApi", "urlApi"')
        .eq('contaId', contaId);
    if (error) {
        showSyncGroupsMessage('Erro ao carregar conexões: ' + (error.message || 'erro'), 'error');
        return;
    }

    syncGroupsConnections = (data || []).filter(c => c && (c.instanceName || c.NomeConexao)).map(c => ({
        id: c.id,
        instanceName: c.instanceName,
        instance_name: c.instanceName,
        NomeConexao: c.NomeConexao,
        Telefone: c.Telefone,
        apikey: c.Apikey,
        Apikey: c.Apikey,
        provedorApi: c.provedorApi || null,
        urlApi: c.urlApi || null
    }));

    if (!syncGroupsConnections.length) {
        select.innerHTML = '<option value="">Nenhuma conexão encontrada</option>';
        showSyncGroupsMessage('Nenhuma conexão encontrada.', 'info');
        return;
    }

    select.innerHTML += syncGroupsConnections.map(conn => {
        const nome = conn.NomeConexao || conn.instanceName;
        return `<option value="${escapeHtml(String(conn.instanceName || ''))}" data-connected="checking">🔄 ${escapeHtml(nome)} (verificando...)</option>`;
    }).join('');
    showSyncGroupsMessage('Verificando status das conexões...', 'info');

    let checked = 0;
    syncGroupsConnections.forEach(async (conn, idx) => {
        let isConnected = false;
        try {
            if (window.HubLabelApi) {
                const statusData = await window.HubLabelApi.connectionState(conn, conn.instanceName);
                isConnected = window.HubLabelApi.isOpenState(statusData);
            } else {
                const resp = await fetch(`__HUB_EVOLUTION_URL__/instance/connectionState/${conn.instanceName}`, {
                    method: 'GET',
                    headers: { apikey: conn.apikey || '' }
                });
                if (resp.ok) {
                    const statusData = await resp.json();
                    isConnected = statusData?.instance?.state === 'open';
                }
            }
        } catch (e) {}
        conn.isConnected = isConnected;
        const option = select.options[idx + 1];
        if (option) {
            option.setAttribute('data-connected', isConnected ? '1' : '0');
            option.textContent = (isConnected ? '✅ ' : '❌ ') + (conn.NomeConexao || conn.instanceName) + (isConnected ? ' (Conectada)' : ' (Desconectada)');
        }
        checked += 1;
        if (checked === syncGroupsConnections.length) {
            const on = syncGroupsConnections.filter(c => c.isConnected).length;
            if (on === 0) showSyncGroupsMessage('Nenhuma conexão esta conectada no WhatsApp.', 'error');
            else if (on === syncGroupsConnections.length) showSyncGroupsMessage(`✅ Todas as ${on} conexões estão conectadas.`, 'success');
            else showSyncGroupsMessage('');
        }
    });
}

function setSyncGroupsFetchLoading(loading) {
    const btn = document.getElementById('syncGroupsFetchBtn');
    if (!btn) return;
    btn.disabled = loading || !syncGroupsSelectedConnection;
    btn.textContent = loading ? 'Puxando...' : 'Puxar grupos';
}

function setSyncGroupsSaveLoading(loading) {
    const btn = document.getElementById('syncGroupsSaveBtn');
    if (!btn) return;
    btn.disabled = loading;
    btn.textContent = loading ? 'Salvando...' : 'Salvar';
}

function startSyncGroupsProgress() {
    const wrap = document.getElementById('syncGroupsProgressWrap');
    const bar = document.getElementById('syncGroupsProgressBar');
    const txt = document.getElementById('syncGroupsProgressText');
    if (!wrap || !bar || !txt) return;
    if (syncGroupsProgressTimer) {
        clearInterval(syncGroupsProgressTimer);
        syncGroupsProgressTimer = null;
    }
    wrap.style.display = 'block';
    let pct = 0;
    bar.style.width = '0%';
    txt.textContent = 'Puxando grupos... 0%';
    syncGroupsProgressTimer = setInterval(() => {
        pct = Math.min(92, pct + (100 / 60));
        bar.style.width = pct + '%';
        txt.textContent = `Puxando grupos... ${Math.floor(pct)}%`;
    }, 1000);
}

function stopSyncGroupsProgress(completed = true) {
    const wrap = document.getElementById('syncGroupsProgressWrap');
    const bar = document.getElementById('syncGroupsProgressBar');
    const txt = document.getElementById('syncGroupsProgressText');
    if (syncGroupsProgressTimer) {
        clearInterval(syncGroupsProgressTimer);
        syncGroupsProgressTimer = null;
    }
    if (completed) {
        if (bar) bar.style.width = '100%';
        if (txt) txt.textContent = 'Puxando grupos... 100%';
    } else {
        if (bar) bar.style.width = '0%';
        if (txt) txt.textContent = 'Puxando grupos... 0%';
    }
    setTimeout(() => { if (wrap) wrap.style.display = 'none'; }, 500);
}

function updateSyncGroupsCountAndSave() {
    const count = document.getElementById('syncGroupsCount');
    const saveBtn = document.getElementById('syncGroupsSaveBtn');
    const total = syncGroupsAll.length;
    const selected = syncGroupsAll.filter(g => g.selected).length;
    const novos = syncGroupsAll.filter(g => g.selected && !g.isDuplicate).length;
    const duplicados = syncGroupsAll.filter(g => g.selected && g.isDuplicate).length;
    if (count) {
        let txt = `${selected} de ${total} grupos selecionados`;
        if (duplicados > 0) txt += ` (${novos} novos, ${duplicados} já existem)`;
        count.textContent = txt;
    }
    if (saveBtn) saveBtn.style.display = novos > 0 ? 'inline-flex' : 'none';
}

function renderSyncGroupsList() {
    const list = document.getElementById('syncGroupsList');
    if (!list) return;
    if (!syncGroupsFiltered.length) {
        list.innerHTML = '<div style="padding:22px;text-align:center;color:#64748b;">Nenhum grupo encontrado.</div>';
        updateSyncGroupsCountAndSave();
        return;
    }
    list.innerHTML = syncGroupsFiltered.map(group => {
        const badges = [];
        if (group.isDuplicate) badges.push('<span class="sync-group-badge duplicate">Já existe</span>');
        if (group.isOwner) badges.push('<span class="sync-group-badge owner">Dono</span>');
        if (group.isCommunity) badges.push('<span class="sync-group-badge community">Comunidade</span>');
        if (group.announce) badges.push('<span class="sync-group-badge announce">Bloqueado</span>');
        return `
            <div class="sync-group-item ${group.isDuplicate ? 'duplicate' : ''}" data-id="${escapeHtml(String(group.id))}">
                <input type="checkbox" class="sync-group-checkbox" data-id="${escapeHtml(String(group.id))}" ${group.selected ? 'checked' : ''}>
                <div class="sync-group-main">
                    <div class="sync-group-name">${escapeHtml(group.name || 'Sem nome')}</div>
                    ${badges.length ? `<div class="sync-group-badges">${badges.join('')}</div>` : ''}
                </div>
            </div>
        `;
    }).join('');
    updateSyncGroupsCountAndSave();
}

function filterSyncGroupsBySearch() {
    const term = String(document.getElementById('syncGroupsSearchInput')?.value || '').trim().toLowerCase();
    syncGroupsFiltered = !term ? [...syncGroupsAll] : syncGroupsAll.filter(g => String(g.name || '').toLowerCase().includes(term));
    renderSyncGroupsList();
}

async function fetchExistingGroupIds(contaId) {
    const ids = new Set();
    const PAGE_SIZE = 1000;
    for (let from = 0; ; from += PAGE_SIZE) {
        const { data, error } = await window.supabase.from('SAAS_Contatos')
            .select('id, variaveis').eq('contaId', contaId).eq('tipo', 'grupo')
            .order('id', { ascending: true }).range(from, from + PAGE_SIZE - 1);
        if (error) throw error;
        const rows = data || [];
        rows.forEach(row => {
            const groupId = String(row.variaveis?.whatsappId || '').trim();
            if (groupId) ids.add(groupId);
        });
        if (rows.length < PAGE_SIZE) break;
    }
    return ids;
}

async function fetchWhatsappGroupsForSync() {
    if (!syncGroupsSelectedConnection) return;
    setSyncGroupsFetchLoading(true);
    showSyncGroupsMessage('');
    resetSyncGroupsData();
    startSyncGroupsProgress();
    try {
        let groupsData = [];
        if (window.HubLabelApi?.isUazapi(syncGroupsSelectedConnection)) {
            groupsData = await window.HubLabelApi.fetchGroups(syncGroupsSelectedConnection);
        } else {
        let response = null;
        let lastError = null;
        const maxAttempts = 3;
        const requestBody = {
            acao: 'puxarGruposWpp',
            instanceName: syncGroupsSelectedConnection.instanceName || syncGroupsSelectedConnection.instance_name
        };
        if (syncGroupsSelectedConnection.id) {
            requestBody.idConexao = Number(syncGroupsSelectedConnection.id);
        }
        for (let attempt = 1; attempt <= maxAttempts; attempt++) {
            try {
                response = await chamarAgenteNoWhatsapp(requestBody);
                if (!response.ok) throw new Error('Erro ao puxar grupos.');
                lastError = null;
                break;
            } catch (err) {
                lastError = err;
                if (attempt < maxAttempts) {
                    await new Promise(resolve => setTimeout(resolve, 600));
                }
            }
        }
        if (lastError || !response) throw (lastError || new Error('Falha ao puxar grupos.'));
        if (!response.ok) throw new Error('Erro ao puxar grupos.');
        const data = await response.json();
        if (Array.isArray(data) && data.length > 0 && data[0].data && Array.isArray(data[0].data)) groupsData = data[0].data;
        else if (data && data.data && Array.isArray(data.data)) groupsData = data.data;
        else if (Array.isArray(data)) groupsData = data;
        }

        const contaId = currentContaIdForContacts || await obterUserIdComStatus();
        if (!contaId) throw new Error('Conta indisponível para conferir grupos existentes.');
        const existingGroupIds = await fetchExistingGroupIds(contaId);
        const connPhone = getInstancePhoneFromConnection(syncGroupsSelectedConnection);

        syncGroupsAll = groupsData.map(g => {
            const groupId = String(g.id || g.WhatsAppId || g.WhatsappId || '').trim();
            const ownerPhone = normalizeSyncPhone(g.owner);
            return {
                id: groupId,
                name: g.subject || g.name || '',
                selected: groupId ? !existingGroupIds.has(groupId) : false,
                whatsappId: groupId,
                isDuplicate: groupId ? existingGroupIds.has(groupId) : false,
                owner: g.owner || null,
                announce: g.announce === true,
                isCommunity: g.isCommunity === true,
                isOwner: connPhone && ownerPhone ? compareSyncPhones(connPhone, ownerPhone) : false
            };
        }).filter(g => g.whatsappId);

        syncGroupsFiltered = [...syncGroupsAll];
        document.getElementById('syncGroupsResultsWrap').style.display = 'block';
        renderSyncGroupsList();
        stopSyncGroupsProgress(true);
        showSyncGroupsMessage(`✅ ${syncGroupsAll.length} grupos carregados!`, 'success');
    } catch (e) {
        stopSyncGroupsProgress(false);
        showSyncGroupsMessage(e?.message || 'Falha ao puxar grupos.', 'error');
    } finally {
        setSyncGroupsFetchLoading(false);
    }
}

async function saveSyncedGroupsAsContacts() {
    const selected = syncGroupsAll.filter(g => g.selected);
    if (!selected.length) {
        showSyncGroupsMessage('Selecione pelo menos um grupo para salvar.', 'info');
        return;
    }
    let contaId;
    try { contaId = await obterUserIdComStatus(); } catch (e) { if (e.message === 'STATUS_BLOQUEADO') return; throw e; }
    if (!contaId) {
        showSyncGroupsMessage('Sessao expirada. Faca login novamente.', 'error');
        return;
    }

    let existingGroupIds;
    try {
        existingGroupIds = await fetchExistingGroupIds(contaId);
    } catch (error) {
        showSyncGroupsMessage('Não foi possível conferir todos os grupos existentes: ' + (error?.message || error), 'error');
        return;
    }
    selected.forEach(group => { group.isDuplicate = existingGroupIds.has(group.whatsappId); });
    renderSyncGroupsList();
    const newGroups = selected.filter(group => !group.isDuplicate);
    if (!newGroups.length) {
        showSyncGroupsMessage(`Todos os ${selected.length} grupos selecionados já existem na base de contatos.`, 'info');
        return;
    }

    const quota = await fetchContatosPlanoQuota(contaId);
    const cap = applyContatosPlanoCap(quota, newGroups.length);
    if (cap.allowed < 1) {
        showSyncGroupsMessage(mensagemContatosLimitePlano(0), 'info');
        return;
    }
    const groupsToSave = newGroups.slice(0, cap.allowed);
    const skippedByPlanoLimit = cap.skippedByLimit;

    const idConexao = syncGroupsSelectedConnection?.id || null;
    const rows = groupsToSave.map(g => ({
        nome: g.name || null,
        telefone: null,
        tipo: 'grupo',
        email: null,
        contaId,
        variaveis: {
            whatsappId: g.whatsappId,
            idConexao: idConexao
        },
        lid: null
    }));

    setSyncGroupsSaveLoading(true);
    try {
        const GROUP_CHUNK = 100;
        const saveButton = document.getElementById('syncGroupsSaveBtn');
        for (let i = 0; i < rows.length; i += GROUP_CHUNK) {
            const batch = rows.slice(i, i + GROUP_CHUNK);
            const { error } = await window.supabase.from('SAAS_Contatos').insert(batch);
            if (error) throw new Error(`${i} de ${rows.length} grupos salvos; restante não concluído: ${error.message || error}`);
            if (saveButton) saveButton.textContent = `Salvando ${Math.min(i + batch.length, rows.length)} de ${rows.length}...`;
        }

        // Conta participantes e salva no banco (fire-and-forget por grupo)
        if (idConexao) {
            groupsToSave.forEach(g => {
                if (!g.whatsappId) return;
                chamarAgenteNoWhatsapp({
                    acao: 'contarParticipantes',
                    idConexao: Number(idConexao),
                    WhatsAppId: g.whatsappId
                }).catch(err => console.warn('contarParticipantes falhou:', g.whatsappId, err));
            });
        }

        const ignored = selected.length - newGroups.length;
        let toastMsg = ignored > 0
            ? `${groupsToSave.length} grupo(s) salvo(s) com sucesso. ${ignored} já existia(m) e foi(ram) ignorado(s).`
            : `${groupsToSave.length} grupo(s) salvo(s) com sucesso!`;
        if (skippedByPlanoLimit > 0) {
            toastMsg += ' ' + mensagemContatosLimitePlano(skippedByPlanoLimit);
        }
        showToast(toastMsg, skippedByPlanoLimit > 0 ? 'info' : 'success');
        closeSyncGroupsModal();
        await loadContacts();
    } catch (e) {
        showSyncGroupsMessage(e?.message || 'Erro ao salvar grupos.', 'error');
    } finally {
        setSyncGroupsSaveLoading(false);
    }
}

async function logout() {
    if (window.supabase) await window.supabase.auth.signOut().catch(() => {});
    document.cookie = 'userId=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;';
    if (typeof clearMenuOcultarCache === 'function') clearMenuOcultarCache();
    sessionStorage.clear(); localStorage.clear();
    window.location.href = '__HUB_BACK_URL__/login';
}

function initDarkMode() {
    const dm = getCookie('darkMode');
    const isDark = dm === 'true';
    document.body.classList.toggle('light-mode', !isDark);
    document.body.classList.toggle('dark-mode', isDark);
    const t = document.getElementById('darkModeToggle');
    if (t) {
        t.checked = isDark;
        t.onchange = () => {
            const v = t.checked;
            document.body.classList.toggle('light-mode', !v);
            document.body.classList.toggle('dark-mode', v);
            document.getElementById('themeToggleText').textContent = v ? 'Modo Escuro' : 'Modo Claro';
            setCookie('darkMode', v ? 'true' : 'false', 365);
        };
    }
    const txt = document.getElementById('themeToggleText');
    if (txt) txt.textContent = isDark ? 'Modo Escuro' : 'Modo Claro';
}

async function carregarVersao() {
    // Versão da imagem instalada: o servidor já escreve no HTML (render.js).
}

async function checkAdmin() {
    const el = document.getElementById('menu-item-admin');
    if (!el) return;
    try {
        const { data: { user } } = await window.supabase.auth.getUser();
        if (!user) { el.style.display = 'none'; return; }
        const { data } = await window.supabase.from('SAAS_Usuarios').select('super_admin').eq('auth_user_id', user.id).single();
        el.style.display = (data && data.super_admin) ? 'flex' : 'none';
    } catch (e) { el.style.display = 'none'; }
}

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

(function() {
    var sidebarCollapseTimer = null;
    var SIDEBAR_EDGE = 72;
    var SIDEBAR_EXPANDED_WIDTH = 250;
    var COLLAPSE_DELAY_MS = 120;
    document.addEventListener('mousemove', function(e) {
        if (window.matchMedia('(max-width: 768px)').matches) return;
        var sidebar = document.getElementById('sidebar');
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

async function initMenuOcultar() {
    const CACHE_KEY = 'menuOcultarCache';
    const TTL_MS = 30 * 60 * 1000;
    const cached = typeof getCookie === 'function' ? getCookie(CACHE_KEY) : null;
    if (cached) {
        try {
            const obj = JSON.parse(decodeURIComponent(cached));
            if (obj && Array.isArray(obj.arr) && obj.exp && Date.now() < obj.exp) {
                obj.arr.forEach(id => document.body.classList.add('menu-oculta-' + id));
                return;
            }
        } catch (e) { /* cache invalido */ }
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
        arr.forEach(id => document.body.classList.add('menu-oculta-' + id));
        if (typeof setCookie === 'function') setCookie(CACHE_KEY, encodeURIComponent(JSON.stringify({arr, exp: Date.now() + TTL_MS})), 1/48);
    } catch (e) { console.warn('initMenuOcultar:', e); }
}
function clearMenuOcultarCache() {
    document.cookie = 'menuOcultarCache=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;';
}

function setPullWhatsAppMessage(message, type = 'info') {
    const el = document.getElementById('pullWhatsAppModalMessage');
    if (!el) return;
    if (!message) {
        el.className = 'sync-groups-message';
        el.textContent = '';
        return;
    }
    el.textContent = message;
    el.className = 'sync-groups-message show ' + (type || 'info');
}

function setPullButtonLoading(isLoading) {
    const btn = document.getElementById('pullWhatsAppSubmitBtn');
    if (!btn) return;
    btn.disabled = !!isLoading;
    btn.textContent = isLoading ? 'Puxando...' : 'Puxar Contatos';
}

function openPullWhatsAppModal() {
    document.getElementById('pullWhatsAppModal')?.classList.add('active');
    loadPullWhatsappConnections();
}

function renderPullWhatsAppEtiquetaResults() {
    const input = document.getElementById('pullWhatsAppEtiquetaInput');
    const results = document.getElementById('pullWhatsAppEtiquetasResults');
    const selected = document.getElementById('pullWhatsAppEtiquetasSelected');
    const term = String(input?.value || '').trim().toLowerCase();
    if (results) {
        const entries = Object.entries(allEtiquetas || {}).filter(([_, obj]) =>
            String((typeof obj === 'object' ? obj.nome : obj) || '').toLowerCase().includes(term)
        );
        results.innerHTML = entries.length ? entries.map(([id, obj]) => {
            const nome = (typeof obj === 'object' ? obj.nome : obj) || 'Etiqueta';
            const active = pullWhatsAppSelectedEtiquetaIds.includes(String(id));
            return '<div class="csv-import-etiquetas-result-item" data-etiqueta-id="' + escapeHtml(String(id)) + '" style="' +
                (active ? 'background:rgba(37,211,102,.12);' : '') + '">' + (active ? '✓ ' : '') + escapeHtml(nome) + '</div>';
        }).join('') : '<div class="csv-import-etiquetas-result-item" style="cursor:default;color:#64748b;">Nenhuma etiqueta encontrada</div>';
    }
    if (selected) {
        selected.innerHTML = pullWhatsAppSelectedEtiquetaIds.length
            ? pullWhatsAppSelectedEtiquetaIds.map(id => {
                const obj = allEtiquetas[id];
                const nome = (typeof obj === 'object' ? obj?.nome : obj) || 'Etiqueta';
                const cor = obj && typeof obj === 'object' && /^#[0-9a-fA-F]{6}$/.test(obj.cor || '') ? obj.cor : '#6b7280';
                return '<span class="etiqueta-tag" style="background:' + cor + '25;color:' + cor + ';">' + escapeHtml(nome) + '</span>';
            }).join('')
            : '<span style="color:#64748b;font-size:.82rem;">Nenhuma etiqueta selecionada (opcional)</span>';
    }
}

function togglePullWhatsAppEtiqueta(event) {
    const item = event.target.closest('[data-etiqueta-id]');
    if (!item) return;
    const id = String(item.getAttribute('data-etiqueta-id'));
    const index = pullWhatsAppSelectedEtiquetaIds.indexOf(id);
    if (index >= 0) pullWhatsAppSelectedEtiquetaIds.splice(index, 1);
    else pullWhatsAppSelectedEtiquetaIds.push(id);
    renderPullWhatsAppEtiquetaResults();
}

async function openPullWhatsAppEtiquetasModal() {
    if (!whatsappContacts.some(contact => contact.selected && !contact.isDuplicate)) {
        showToast('Selecione pelo menos um contato novo para salvar.', 'info');
        return;
    }
    pullWhatsAppSelectedEtiquetaIds = [];
    const input = document.getElementById('pullWhatsAppEtiquetaInput');
    if (input) input.value = '';
    const msg = document.getElementById('pullWhatsAppEtiquetasMessage');
    if (msg) { msg.className = 'sync-groups-message'; msg.textContent = ''; }
    document.getElementById('pullWhatsAppEtiquetasModal')?.classList.add('active');
    await ensureCsvImportEtiquetasLoaded();
    renderPullWhatsAppEtiquetaResults();
}

function closePullWhatsAppEtiquetasModal() {
    document.getElementById('pullWhatsAppEtiquetasModal')?.classList.remove('active');
}

async function createPullWhatsAppEtiquetaFromInput() {
    const input = document.getElementById('pullWhatsAppEtiquetaInput');
    const btn = document.getElementById('pullWhatsAppCreateEtiquetaBtn');
    const confirmBtn = document.getElementById('pullWhatsAppConfirmSaveBtn');
    const nome = String(input?.value || '').trim();
    if (!nome || btn?.disabled) return;
    const existente = Object.entries(allEtiquetas || {}).find(([_, obj]) =>
        String((typeof obj === 'object' ? obj.nome : obj) || '').toLowerCase() === nome.toLowerCase()
    );
    if (existente) {
        const id = String(existente[0]);
        if (!pullWhatsAppSelectedEtiquetaIds.includes(id)) pullWhatsAppSelectedEtiquetaIds.push(id);
        renderPullWhatsAppEtiquetaResults();
        return;
    }
    if (btn) btn.disabled = true;
    if (confirmBtn) confirmBtn.disabled = true;
    try {
        const contaId = await obterUserIdComStatus();
        if (!contaId) throw new Error('Sessão expirada. Faça login novamente.');
        const { data, error } = await window.supabase.from('SAAS_Etiquetas')
            .insert({ nome, descricao: null, cor: '#__HUB_COR__', contaId })
            .select('id, nome, cor').single();
        if (error) throw error;
        allEtiquetas[data.id] = { nome: data.nome, cor: data.cor || '#__HUB_COR__', descrição: '' };
        pullWhatsAppSelectedEtiquetaIds.push(String(data.id));
        if (input) input.value = '';
        renderPullWhatsAppEtiquetaResults();
    } catch (error) {
        const msg = document.getElementById('pullWhatsAppEtiquetasMessage');
        if (msg) { msg.textContent = 'Erro ao criar etiqueta: ' + (error?.message || 'erro'); msg.className = 'sync-groups-message show error'; }
    } finally {
        if (btn) btn.disabled = false;
        if (confirmBtn) confirmBtn.disabled = false;
    }
}

function updatePullWhatsAppProgress(done, total, subtitle) {
    const percent = Math.max(0, Math.min(100, Math.round((done / Math.max(1, total)) * 100)));
    const bar = document.getElementById('pullWhatsAppProgressBar');
    const text = document.getElementById('pullWhatsAppProgressText');
    const sub = document.getElementById('pullWhatsAppProgressSubtitle');
    if (bar) bar.style.width = percent + '%';
    if (text) text.textContent = percent + '%';
    if (sub && subtitle) sub.textContent = subtitle;
}

function closePullWhatsAppProgressModal() {
    document.getElementById('pullWhatsAppProgressModal')?.classList.remove('active');
}

function closePullWhatsAppModal() {
    closePullWhatsAppEtiquetasModal();
    pullConnectionsCheckRun += 1;
    pullConnectionsAbortControllers.forEach(controller => controller.abort());
    pullConnectionsAbortControllers = [];
    document.getElementById('pullWhatsAppModal')?.classList.remove('active');
    const form = document.getElementById('pullWhatsAppForm');
    if (form) form.reset();
    const select = document.getElementById('pullConnectionSelect');
    const loading = document.getElementById('pullConnectionsLoading');
    const list = document.getElementById('whatsappContactsList');
    const container = document.getElementById('whatsappContactsContainer');
    const saveBtn = document.getElementById('saveWhatsAppContactsBtn');
    const submitBtn = document.getElementById('pullWhatsAppSubmitBtn');
    const search = document.getElementById('whatsappContactsSearch');
    const summary = document.getElementById('pullConnectedSummary');
    const clearSearch = document.getElementById('clearWhatsAppSearch');
    if (select) {
        select.style.display = 'none';
        select.innerHTML = '<option value="">Selecione...</option>';
        select.style.color = '';
        select.style.backgroundColor = '';
        select.style.borderColor = '';
    }
    if (loading) loading.style.display = 'block';
    if (list) list.innerHTML = '';
    if (container) container.style.display = 'none';
    if (saveBtn) saveBtn.style.display = 'none';
    if (submitBtn) {
        submitBtn.style.display = 'inline-flex';
        submitBtn.disabled = true;
        submitBtn.textContent = 'Puxar Contatos';
    }
    if (search) search.value = '';
    if (clearSearch) clearSearch.style.display = 'none';
    if (summary) summary.hidden = true;
    whatsappContacts = [];
    allWhatsAppContacts = [];
    setPullWhatsAppMessage('');
}

async function loadPullWhatsappConnections() {
    const select = document.getElementById('pullConnectionSelect');
    const loading = document.getElementById('pullConnectionsLoading');
    const summary = document.getElementById('pullConnectedSummary');
    const summaryText = document.getElementById('pullConnectedSummaryText');
    const checkRun = ++pullConnectionsCheckRun;
    pullConnectionsAbortControllers.forEach(controller => controller.abort());
    pullConnectionsAbortControllers = [];
    pullWhatsappConnections = [];
    if (select) {
        select.style.display = 'none';
        select.innerHTML = '<option value="">Verificando conexões...</option>';
    }
    if (loading) loading.style.display = 'flex';
    if (summary) summary.hidden = true;
    setPullWhatsAppMessage('');

    try {
        let contaId;
        try { contaId = await obterUserIdComStatus(); } catch (e) { if (e.message === 'STATUS_BLOQUEADO') return; throw e; }
        if (checkRun !== pullConnectionsCheckRun) return;
        if (!contaId) throw new Error('ID do usuario não encontrado');
        const { data: dataConexoes, error } = await window.supabase
            .from('SAAS_Conexões')
            .select('id, instanceName, NomeConexao, Telefone, FotoPerfil, Apikey, apiOficial, "provedorApi", "urlApi"')
            .eq('contaId', contaId);
        if (error) throw error;

        const allConnections = (Array.isArray(dataConexoes) ? dataConexoes : [])
            .filter(conn => conn && !isConexaoApiOficialContato(conn) && (conn.instanceName || conn.NomeConexao || conn.id || conn.Telefone))
            .map(conn => {
                const mapped = {
                id: conn.id,
                instanceName: conn.instanceName,
                instance_name: conn.instanceName,
                NomeConexao: conn.NomeConexao,
                nomeConexao: conn.NomeConexao,
                name: conn.NomeConexao,
                apikey: conn.Apikey,
                Apikey: conn.Apikey,
                provedorApi: conn.provedorApi || null,
                urlApi: conn.urlApi || null
                };
                if (window.HubLabelApi && typeof window.HubLabelApi.normalizeProvedor === 'function') {
                    mapped.provedorApi = window.HubLabelApi.normalizeProvedor(mapped);
                }
                return mapped;
            });

        if (!allConnections.length) {
            renderPullConnectionsDropdown();
            setPullWhatsAppMessage('Nenhuma conexão por QR Code encontrada nesta conta.', 'warning');
            return;
        }

        let checkedCount = 0;
        const checks = allConnections.map(async (conn) => {
            const connected = await verificarPullConnectionComTimeout(conn);
            if (checkRun !== pullConnectionsCheckRun) return;

            checkedCount += 1;
            if (connected) {
                pullWhatsappConnections.push(conn);
                renderPullConnectionsDropdown();
                if (select) select.style.display = 'block';
            }
            if (summary && summaryText) {
                summary.hidden = false;
                summaryText.textContent = `${pullWhatsappConnections.length} conectada(s) · ${checkedCount} de ${allConnections.length} verificadas`;
            }
        });

        await Promise.allSettled(checks);
        if (checkRun !== pullConnectionsCheckRun) return;

        if (!pullWhatsappConnections.length) {
            renderPullConnectionsDropdown();
            setPullWhatsAppMessage('Nenhuma conexão conectada encontrada. Conecte seu WhatsApp na aba Conexões.', 'warning');
        }
    } catch (e) {
        if (checkRun !== pullConnectionsCheckRun) return;
        setPullWhatsAppMessage((e && e.message) || 'Erro ao carregar conexões.', 'error');
    } finally {
        if (checkRun === pullConnectionsCheckRun) {
            pullConnectionsAbortControllers = [];
            if (loading) loading.style.display = 'none';
            if (select) select.style.display = 'block';
        }
    }
}

async function verificarPullConnectionComTimeout(conn) {
    const instanceName = conn?.instanceName || conn?.instance_name;
    if (!instanceName) return false;

    const isUazapi = !!window.HubLabelApi?.isUazapi(conn);
    const timeout = isUazapi ? 30000 : 10000;
    const controller = new AbortController();
    pullConnectionsAbortControllers.push(controller);
    const timeoutId = setTimeout(() => controller.abort(), timeout);

    try {
        let statusData;
        if (window.HubLabelApi) {
            statusData = await window.HubLabelApi.connectionState(conn, instanceName, { signal: controller.signal });
            return window.HubLabelApi.isOpenState(statusData);
        }
        const statusResp = await fetch(`__HUB_EVOLUTION_URL__/instance/connectionState/${encodeURIComponent(instanceName)}`, {
            method: 'GET',
            headers: { apikey: conn.apikey || '' },
            signal: controller.signal
        });
        if (!statusResp.ok) return false;
        statusData = await statusResp.json();
        const state = statusData?.instance?.state || statusData?.state || statusData?.status || statusData?.connectionState;
        return String(state || '').toLowerCase() === 'open';
    } catch (error) {
        if (error?.name !== 'AbortError') {
            console.warn(`Erro ao verificar conexão ${instanceName}:`, error);
        }
        return false;
    } finally {
        clearTimeout(timeoutId);
        pullConnectionsAbortControllers = pullConnectionsAbortControllers.filter(item => item !== controller);
    }
}

function renderPullConnectionsDropdown() {
    const select = document.getElementById('pullConnectionSelect');
    if (!select) return;
    const selectedValue = select.value;
    if (!pullWhatsappConnections.length) {
        select.innerHTML = '<option value="">Nenhuma conexão conectada</option>';
        const submitBtn = document.getElementById('pullWhatsAppSubmitBtn');
        if (submitBtn) submitBtn.disabled = true;
        return;
    }
    select.innerHTML = '<option value="">Selecione...</option>' + pullWhatsappConnections.map(conn => {
        const nome = conn.NomeConexao || conn.nomeConexao || conn.name || 'Sem nome';
        const instance = conn.instanceName || conn.instance_name || '';
        const provedor = window.HubLabelApi?.isUazapi(conn) ? 'UAZAPI' : 'Evolution';
        return `<option value="${escapeHtml(instance)}" data-connected="1">${escapeHtml(nome)} (${provedor} · Conectada)</option>`;
    }).join('');
    if (selectedValue && pullWhatsappConnections.some(conn => String(conn.instanceName || conn.instance_name || '') === selectedValue)) {
        select.value = selectedValue;
    }
}

function onPullConnectionSelect() {
    const select = document.getElementById('pullConnectionSelect');
    const submitBtn = document.getElementById('pullWhatsAppSubmitBtn');
    if (!select || !submitBtn) return;
    submitBtn.disabled = !select.value;
    setPullWhatsAppMessage('');
}

function renderWhatsAppContactsList() {
    const list = document.getElementById('whatsappContactsList');
    const count = document.getElementById('whatsappContactsCount');
    const saveBtn = document.getElementById('saveWhatsAppContactsBtn');
    const searchWrap = document.getElementById('whatsappSearchContainer');
    if (!list || !count || !saveBtn) return;
    if (searchWrap) searchWrap.style.display = allWhatsAppContacts.length > 0 ? 'block' : 'none';
    if (!whatsappContacts.length) {
        list.innerHTML = '<div style="padding: 12px; color: #94a3b8;">Nenhum contato encontrado</div>';
        count.textContent = '0 contatos encontrados';
        saveBtn.disabled = true;
        return;
    }
    list.innerHTML = whatsappContacts.map((contact, index) => {
        const duplicateClass = contact.isDuplicate || contact.isRepeated ? 'duplicate' : '';
        const phoneLabel = formatWhatsAppPhone(contact.phone || '');
        const duplicateBadge = contact.isDuplicate ? '<span class="duplicate-badge">JÁ EXISTE</span>' :
            contact.isRepeated ? '<span class="duplicate-badge">REPETIDO NA LISTA</span>' : '';
        return `
            <div class="whatsapp-contact-item ${duplicateClass}">
                <input type="checkbox" class="whatsapp-contact-checkbox" ${contact.selected ? 'checked' : ''} onchange="toggleWhatsAppContact(${index})">
                <div class="whatsapp-contact-info">
                    <div class="whatsapp-contact-name">${escapeHtml(contact.name || 'Sem nome')}</div>
                    <div class="whatsapp-contact-phone">${escapeHtml(phoneLabel)}</div>
                </div>
                ${duplicateBadge}
            </div>
        `;
    }).join('');
    updateWhatsAppContactsCount();
}

function toggleWhatsAppContact(index) {
    if (whatsappContacts[index]) {
        whatsappContacts[index].selected = !whatsappContacts[index].selected;
        updateWhatsAppContactsCount();
    }
}

function selectAllWhatsAppContacts(selectAll) {
    whatsappContacts.forEach(c => { c.selected = !!selectAll; });
    const checkboxes = document.querySelectorAll('#whatsappContactsList .whatsapp-contact-checkbox');
    checkboxes.forEach(cb => { cb.checked = !!selectAll; });
    updateWhatsAppContactsCount();
}

function updateWhatsAppContactsCount() {
    const count = document.getElementById('whatsappContactsCount');
    const saveBtn = document.getElementById('saveWhatsAppContactsBtn');
    if (!count || !saveBtn) return;
    const selectedCount = whatsappContacts.filter(c => c.selected).length;
    const totalCount = whatsappContacts.length;
    const newContactsCount = whatsappContacts.filter(c => c.selected && !c.isDuplicate && !c.isRepeated).length;
    const duplicateCount = whatsappContacts.filter(c => c.selected && c.isDuplicate).length;
    const repeatedCount = whatsappContacts.filter(c => c.selected && c.isRepeated && !c.isDuplicate).length;
    count.textContent = `${selectedCount} de ${totalCount} contatos selecionados (${newContactsCount} novos, ${duplicateCount} já existem${repeatedCount ? `, ${repeatedCount} repetidos na lista` : ''})`;
    saveBtn.disabled = newContactsCount === 0;
}

function filterWhatsAppContacts(searchTerm) {
    const term = String(searchTerm || '').toLowerCase().trim();
    if (!term) {
        whatsappContacts = [...allWhatsAppContacts];
    } else {
        whatsappContacts = allWhatsAppContacts.filter(contact => {
            const name = String(contact.name || '').toLowerCase();
            const phone = String(contact.phone || '').toLowerCase();
            return name.includes(term) || phone.includes(term);
        });
    }
    renderWhatsAppContactsList();
}

function formatWhatsAppPhone(remoteJid) {
    if (!remoteJid) return '';
    if (remoteJid.endsWith('@lid')) return remoteJid;
    const phone = remoteJid.split('@')[0];
    if (phone.length === 13 && phone.startsWith('55')) {
        const ddd = phone.substring(2, 4);
        const número = phone.substring(4);
        return `55(${ddd})${número.substring(0, número.length - 4)}-${número.substring(número.length - 4)}`;
    }
    return phone;
}

async function handlePullWhatsAppSubmit(e) {
    e.preventDefault();
    const select = document.getElementById('pullConnectionSelect');
    const container = document.getElementById('whatsappContactsContainer');
    const saveBtn = document.getElementById('saveWhatsAppContactsBtn');
    const submitBtn = document.getElementById('pullWhatsAppSubmitBtn');
    const selectedInstanceName = select?.value;
    if (!selectedInstanceName) {
        showToast('Por favor, selecione uma conexão', 'error');
        return;
    }
    setPullButtonLoading(true);
    try {
        let contaId;
        try { contaId = await obterUserIdComStatus(); } catch (err) { if (err.message === 'STATUS_BLOQUEADO') return; throw err; }
        if (!contaId) throw new Error('ID do usuario não encontrado');

        const conn = (pullWhatsappConnections || []).find(c =>
            String(c.instanceName || c.instance_name || '') === String(selectedInstanceName)
        );

        let contactsArray = [];
        const isUazapi = !!(conn && window.HubLabelApi?.isUazapi(conn));

        if (isUazapi) {
            if (typeof window.HubLabelApi.fetchContacts !== 'function') {
                throw new Error('Busca de contatos UAZAPI indisponível. Atualize a página e tente novamente.');
            }
            contactsArray = await window.HubLabelApi.fetchContacts(conn, 'all');
        } else {
            const pullPayload = {
                acao: 'puxarContatosWpp',
                instanceName: selectedInstanceName,
                provedorApi: 'evolution'
            };
            if (conn?.id) pullPayload.idConexao = Number(conn.id);

            const response = await chamarAgenteNoWhatsapp(pullPayload);
            if (!response.ok) {
                const errorText = await response.text();
                const isNoReturn = /no item to return/i.test(errorText);
                if (response.status === 500 || isNoReturn) {
                    whatsappContacts = [];
                    allWhatsAppContacts = [];
                    if (container) container.style.display = 'none';
                    if (saveBtn) saveBtn.style.display = 'none';
                    setPullWhatsAppMessage('Nenhum contato foi puxado. Normalmente puxa contatos que enviaram mensagem após a conexão da ferramenta.', 'warning');
                    return;
                }
                throw new Error(`Erro ao puxar contatos: ${response.status} - ${errorText}`);
            }
            const responseData = await response.json();
            if (Array.isArray(responseData?.data)) {
                contactsArray = responseData.data;
            } else if (Array.isArray(responseData) && responseData.length > 0) {
                contactsArray = Array.isArray(responseData[0]?.data) ? responseData[0].data : responseData;
            } else if (Array.isArray(responseData)) {
                contactsArray = responseData;
            }
        }
        if (contactsArray.length > 0) {
            const processed = contactsArray
                .map(contact => {
                    const remoteJid = String(contact?.remoteJid || contact?.jid || contact?.wa_chatid || contact?.phone || '');
                    return { contact, remoteJid };
                })
                .filter(item => item.remoteJid && !item.remoteJid.includes('@g.us') && (item.remoteJid.includes('@s.whatsapp.net') || item.remoteJid.includes('@lid') || /^\+?\d+$/.test(item.remoteJid)))
                .map(contact => {
                    const item = contact.contact || {};
                    const remoteJid = contact.remoteJid;
                    let phone = '';
                    if (remoteJid.includes('@s.whatsapp.net')) phone = remoteJid;
                    else if (item.lastMessage && item.lastMessage.key && item.lastMessage.key.remoteJidAlt) phone = item.lastMessage.key.remoteJidAlt;
                    else phone = remoteJid;
                    if (phone && phone.includes('@') && !phone.endsWith('@lid')) phone = phone.split('@')[0];
                    return {
                        name: item.pushName || item.contact_name || item.contact_FirstName || item.name || 'Sem nome',
                        phone,
                        selected: true
                    };
                });
            setPullWhatsAppMessage('Comparando com todos os contatos da conta...', 'info');
            const existingPhones = await fetchExistingContactPhones(contaId);
            const seenInPull = new Set();
            processed.forEach(contact => {
                const raw = String(contact.phone || '').trim();
                const variants = buildTelefoneVariantes(normalizeTelefoneForCompare(raw));
                contact.isDuplicate = existingPhones.rawPhones.has(raw) || variants.some(value => existingPhones.variants.has(value));
                contact.isRepeated = !contact.isDuplicate && variants.some(value => seenInPull.has(value));
                if (!contact.isDuplicate && !contact.isRepeated) variants.forEach(value => seenInPull.add(value));
            });
            setPullWhatsAppMessage('');
            allWhatsAppContacts = [...processed];
            whatsappContacts = [...processed];
            renderWhatsAppContactsList();
            if (container) container.style.display = 'block';
            if (saveBtn) saveBtn.style.display = 'inline-flex';
            if (submitBtn) submitBtn.style.display = 'none';
            showToast(`${whatsappContacts.length} contato(s) encontrado(s) no WhatsApp!`, 'success');
        } else {
            whatsappContacts = [];
            allWhatsAppContacts = [];
            if (container) container.style.display = 'none';
            if (saveBtn) saveBtn.style.display = 'none';
            setPullWhatsAppMessage('Nenhum contato encontrado no WhatsApp.', 'info');
        }
    } catch (error) {
        setPullWhatsAppMessage('');
        const errMsg = String((error && error.message) || '');
        const isNoReturn = /no item to return/i.test(errMsg);
        const isServerError = /\b500\b/.test(errMsg) || errMsg.includes('Erro ao puxar contatos: 500');
        if (isNoReturn || isServerError) {
            whatsappContacts = [];
            allWhatsAppContacts = [];
            if (container) container.style.display = 'none';
            if (saveBtn) saveBtn.style.display = 'none';
            setPullWhatsAppMessage('Nenhum contato foi puxado. Normalmente puxa contatos que enviaram mensagem após a conexão da ferramenta.', 'warning');
        } else {
            whatsappContacts = [];
            allWhatsAppContacts = [];
            if (container) container.style.display = 'none';
            if (saveBtn) saveBtn.style.display = 'none';
            showToast(errMsg || 'Erro ao puxar contatos', 'error');
        }
    } finally {
        setPullButtonLoading(false);
    }
}

async function saveSelectedWhatsAppContacts() {
    const selectedContacts = whatsappContacts.filter(contact => contact.selected);
    if (!selectedContacts.length) {
        showToast('Selecione pelo menos um contato para salvar.', 'info');
        return;
    }
    const saveBtn = document.getElementById('saveWhatsAppContactsBtn');
    const confirmBtn = document.getElementById('pullWhatsAppConfirmSaveBtn');
    if (confirmBtn?.disabled) return;
    if (saveBtn) {
        saveBtn.disabled = true;
        saveBtn.textContent = 'Salvando...';
    }
    if (confirmBtn) { confirmBtn.disabled = true; confirmBtn.textContent = 'Salvando...'; }
    const progressModal = document.getElementById('pullWhatsAppProgressModal');
    const progressCloseBtn = document.getElementById('pullWhatsAppProgressCloseBtn');
    const progressMessage = document.getElementById('pullWhatsAppProgressMessage');
    if (progressCloseBtn) progressCloseBtn.style.display = 'none';
    if (progressMessage) { progressMessage.className = 'sync-groups-message'; progressMessage.textContent = ''; }
    updatePullWhatsAppProgress(0, 100, 'Preparando contatos...');
    progressModal?.classList.add('active');
    try {
        let contaId;
        try { contaId = await obterUserIdComStatus(); } catch (err) { if (err.message === 'STATUS_BLOQUEADO') return; throw err; }
        if (!contaId) throw new Error('ID do usuario não encontrado');

        const selectedVariants = new Set();
        const preparedContacts = [];
        for (const contact of selectedContacts) {
            const phone = String(contact.phone || '').trim();
            const phoneDigits = normalizeTelefoneForCompare(phone);
            if (!phone || phoneDigits.length < 10) continue;
            const variants = buildTelefoneVariantes(phoneDigits);
            if (variants.some(v => selectedVariants.has(v))) continue;
            variants.forEach(v => selectedVariants.add(v));
            preparedContacts.push({ contact, phone, phoneDigits, variants });
        }
        if (!preparedContacts.length) {
            showToast('Todos os contatos selecionados já existem ou são inválidos.', 'info');
            closePullWhatsAppProgressModal();
            return;
        }

        updatePullWhatsAppProgress(5, 100, 'Conferindo contatos existentes na conta...');
        const existingPhones = await fetchExistingContactPhones(contaId);

        const newContactsOnly = preparedContacts.filter(item => {
            return !existingPhones.rawPhones.has(item.phone) && !item.variants.some(v => existingPhones.variants.has(v));
        });
        if (!newContactsOnly.length) {
            showToast('Todos os contatos selecionados já existem ou são inválidos.', 'info');
            closePullWhatsAppProgressModal();
            return;
        }

        updatePullWhatsAppProgress(10, 100, 'Contatos preparados. Iniciando importação...');

        const quotaWa = await fetchContatosPlanoQuota(contaId);
        const capWa = applyContatosPlanoCap(quotaWa, newContactsOnly.length);
        if (capWa.allowed < 1) {
            closePullWhatsAppProgressModal();
            closePullWhatsAppModal();
            setTimeout(() => showToast(mensagemContatosLimitePlano(0), 'info'), 100);
            return;
        }
        const skippedByPlanoLimitWa = capWa.skippedByLimit;
        const contactsToImportWa = newContactsOnly.slice(0, capWa.allowed);

        const contactsToSave = contactsToImportWa.map(item => ({
            nome: item.contact.name || null,
            telefone: item.phone.endsWith('@lid') ? item.phone : item.phone.split('@')[0],
            tipo: 'contato',
            contaId,
            variaveis: {},
            lid: null
        }));

        let savedCount = 0;
        let failedCount = 0;
        const insertedContactIds = [];
        const etiquetaIds = pullWhatsAppSelectedEtiquetaIds.map(id => Number(id)).filter(Number.isFinite);
        const isRetryableSaveError = error => {
            const message = String(error?.message || error?.details || error || '').toLowerCase();
            const code = String(error?.code || '').toLowerCase();
            return message.includes('timeout') || message.includes('timed out') ||
                message.includes('network') || message.includes('failed to fetch') ||
                message.includes('gateway') || message.includes('502') ||
                message.includes('503') || message.includes('504') || code === '57014';
        };
        const updateSaveProgress = () => {
            if (saveBtn) saveBtn.textContent = `Salvando ${savedCount} de ${contactsToSave.length}...`;
            updatePullWhatsAppProgress(10 + Math.round((savedCount + failedCount) / contactsToSave.length * (etiquetaIds.length ? 75 : 85)), 100,
                `Importando ${savedCount + failedCount} de ${contactsToSave.length} contatos...`);
        };
        const insertBatch = async batch => {
            let query = window.supabase.from('SAAS_Contatos').insert(batch);
            if (etiquetaIds.length) query = query.select('id');
            const { data, error } = await query;
            if (error) throw error;
            if (etiquetaIds.length) {
                if (!Array.isArray(data) || data.length !== batch.length) {
                    throw new Error('O banco não retornou os contatos necessários para vincular as etiquetas.');
                }
                insertedContactIds.push(...data.map(row => row.id));
            }
        };
        const insertWhatsAppBatch = async batch => {
            if (!batch.length) return;
            let lastError = null;
            for (let attempt = 1; attempt <= 3; attempt++) {
                try {
                    await insertBatch(batch);
                    savedCount += batch.length;
                    updateSaveProgress();
                    return;
                } catch (error) {
                    lastError = error;
                    if (attempt < 3) await new Promise(resolve => setTimeout(resolve, 400));
                }
            }

            if (isRetryableSaveError(lastError) && batch.length > 1) {
                const middle = Math.floor(batch.length / 2);
                await insertWhatsAppBatch(batch.slice(0, middle));
                await insertWhatsAppBatch(batch.slice(middle));
                return;
            }

            for (const row of batch) {
                let saved = false;
                for (let attempt = 1; attempt <= 2; attempt++) {
                    try {
                        await insertBatch([row]);
                        savedCount += 1;
                        updateSaveProgress();
                        saved = true;
                        break;
                    } catch (_) {
                        if (attempt < 2) await new Promise(resolve => setTimeout(resolve, 350));
                    }
                }
                if (!saved) { failedCount += 1; updateSaveProgress(); }
            }
        };

        updateSaveProgress();
        const CONTACTS_CHUNK = 120;
        for (let i = 0; i < contactsToSave.length; i += CONTACTS_CHUNK) {
            await insertWhatsAppBatch(contactsToSave.slice(i, i + CONTACTS_CHUNK));
        }
        if (!savedCount && failedCount) {
            throw new Error('Não foi possível salvar os contatos por timeout ou falha de rede.');
        }

        let labelError = null;
        if (etiquetaIds.length && insertedContactIds.length) {
            const links = insertedContactIds.flatMap(contatoId => etiquetaIds.map(etiquetaId => ({ contatoId, etiquetaId, contaId })));
            let linked = 0;
            const LABEL_CHUNK = 100;
            try {
                for (let i = 0; i < links.length; i += LABEL_CHUNK) {
                    const batch = links.slice(i, i + LABEL_CHUNK);
                    let lastError = null;
                    for (let attempt = 1; attempt <= 3; attempt++) {
                        const { error } = await window.supabase.from('SAAS_Contatos_Etiquetas').insert(batch);
                        if (!error) { lastError = null; break; }
                        lastError = error;
                        if (attempt < 3) await new Promise(resolve => setTimeout(resolve, 200));
                    }
                    if (lastError) throw lastError;
                    linked += batch.length;
                    updatePullWhatsAppProgress(85 + Math.round(linked / links.length * 10), 100,
                        `Aplicando etiquetas: ${linked} de ${links.length} vínculos...`);
                }
            } catch (error) {
                labelError = error;
            }
        }

        updatePullWhatsAppProgress(95, 100, 'Atualizando a lista de contatos...');
        closePullWhatsAppModal();
        await loadContacts();

        let waToast = `✅ ${savedCount} contato(s) salvo(s) com sucesso!`;
        if (failedCount > 0) {
            waToast += ` ${failedCount} contato(s) falharam por timeout ou rede.`;
        }
        if (skippedByPlanoLimitWa > 0) {
            waToast += ' ' + mensagemContatosLimitePlano(skippedByPlanoLimitWa);
        }
        if (labelError) waToast += ' Houve erro ao vincular etiquetas: ' + (labelError.message || 'erro desconhecido');
        updatePullWhatsAppProgress(100, 100, 'Importação concluída.');
        if (progressMessage) {
            progressMessage.textContent = waToast;
            progressMessage.className = 'sync-groups-message show ' + (labelError ? 'warning' : 'success');
        }
        if (progressCloseBtn) progressCloseBtn.style.display = 'inline-flex';
        showToast(waToast, labelError ? 'error' : skippedByPlanoLimitWa > 0 || failedCount > 0 ? 'info' : 'success');
    } catch (error) {
        const message = (error && error.message) || 'Erro ao salvar contatos';
        if (progressMessage) { progressMessage.textContent = message; progressMessage.className = 'sync-groups-message show error'; }
        if (progressCloseBtn) progressCloseBtn.style.display = 'inline-flex';
        showToast(message, 'error');
    } finally {
        if (saveBtn) {
            saveBtn.disabled = false;
            saveBtn.textContent = 'Salvar contatos';
        }
        if (confirmBtn) { confirmBtn.disabled = false; confirmBtn.textContent = 'Salvar contatos'; }
    }
}

window.toggleWhatsAppContact = toggleWhatsAppContact;
window.selectAllWhatsAppContacts = selectAllWhatsAppContacts;
window.saveSelectedWhatsAppContacts = saveSelectedWhatsAppContacts;

document.addEventListener('DOMContentLoaded', async () => {
    if (!(await checkAuth())) return;
    initDarkMode();
    initMenuOcultar();
    carregarVersao();
    checkAdmin();
    const syncBtn = document.getElementById('syncGroupsContactsBtn');
    const pullBtn = document.getElementById('pullWhatsAppBtn');
    const syncModal = document.getElementById('syncGroupsModal');
    const syncClose = document.getElementById('closeSyncGroupsModalBtn');
    const syncCancel = document.getElementById('syncGroupsCancelBtn');
    const syncConnSelect = document.getElementById('syncGroupsConnectionSelect');
    const syncFetch = document.getElementById('syncGroupsFetchBtn');
    const syncSearch = document.getElementById('syncGroupsSearchInput');
    const syncSave = document.getElementById('syncGroupsSaveBtn');
    const syncList = document.getElementById('syncGroupsList');
    document.getElementById('syncGroupsSelectAllBtn')?.addEventListener('click', () => {
        syncGroupsAll.forEach(g => { g.selected = true; });
        filterSyncGroupsBySearch();
    });
    document.getElementById('syncGroupsUnselectAllBtn')?.addEventListener('click', () => {
        syncGroupsAll.forEach(g => { g.selected = false; });
        filterSyncGroupsBySearch();
    });
    syncBtn?.addEventListener('click', openSyncGroupsModal);
    syncClose?.addEventListener('click', closeSyncGroupsModal);
    syncCancel?.addEventListener('click', closeSyncGroupsModal);
    syncModal?.addEventListener('click', (e) => { if (e.target === syncModal) closeSyncGroupsModal(); });
    syncConnSelect?.addEventListener('change', () => {
        const val = syncConnSelect.value;
        const selectedOption = syncConnSelect.options[syncConnSelect.selectedIndex];
        const connected = selectedOption?.getAttribute('data-connected') === '1';
        syncGroupsSelectedConnection = syncGroupsConnections.find(c => (c.instanceName || c.instance_name) === val) || null;
        syncFetch.disabled = !(syncGroupsSelectedConnection && connected);
        if (syncGroupsSelectedConnection && !connected) {
            showSyncGroupsMessage('Conexão desconectada. Conecte o WhatsApp antes de sincronizar.', 'error');
        } else if (syncGroupsSelectedConnection) {
            showSyncGroupsMessage('', 'info');
        }
        resetSyncGroupsData();
    });
    syncFetch?.addEventListener('click', fetchWhatsappGroupsForSync);
    syncSearch?.addEventListener('input', filterSyncGroupsBySearch);
    syncSave?.addEventListener('click', saveSyncedGroupsAsContacts);
    pullBtn?.addEventListener('click', openPullWhatsAppModal);
    document.getElementById('closePullWhatsAppModal')?.addEventListener('click', closePullWhatsAppModal);
    document.getElementById('pullWhatsAppCancelBtn')?.addEventListener('click', closePullWhatsAppModal);
    document.getElementById('pullWhatsAppModal')?.addEventListener('click', (e) => { if (e.target.id === 'pullWhatsAppModal') closePullWhatsAppModal(); });
    document.getElementById('pullConnectionSelect')?.addEventListener('change', onPullConnectionSelect);
    document.getElementById('pullWhatsAppForm')?.addEventListener('submit', handlePullWhatsAppSubmit);
    document.getElementById('whatsappContactsSearch')?.addEventListener('input', (e) => {
        const clearBtn = document.getElementById('clearWhatsAppSearch');
        if (clearBtn) clearBtn.style.display = String(e.target.value || '').trim() ? 'inline-flex' : 'none';
        filterWhatsAppContacts(e.target.value);
    });
    document.getElementById('clearWhatsAppSearch')?.addEventListener('click', () => {
        const input = document.getElementById('whatsappContactsSearch');
        const clearBtn = document.getElementById('clearWhatsAppSearch');
        if (input) input.value = '';
        if (clearBtn) clearBtn.style.display = 'none';
        filterWhatsAppContacts('');
    });
    syncList?.addEventListener('click', (ev) => {
        const row = ev.target.closest('.sync-group-item');
        if (!row) return;
        const id = row.getAttribute('data-id');
        if (!id) return;
        const targetGroup = syncGroupsAll.find(g => String(g.id) === String(id));
        if (!targetGroup) return;
        if (ev.target.classList.contains('sync-group-checkbox')) {
            targetGroup.selected = ev.target.checked;
        } else {
            targetGroup.selected = !targetGroup.selected;
        }
        filterSyncGroupsBySearch();
    });
    await loadContacts();
    document.getElementById('searchFilter').addEventListener('input', applyFilters);
    document.getElementById('searchFilter').addEventListener('keyup', applyFilters);
    document.getElementById('dateFrom')?.addEventListener('blur', applyFilters);
    document.getElementById('dateTo')?.addEventListener('blur', applyFilters);
});
