import { exporNoWindow, documentoCarregando, documentoCarregado } from '@/nucleo/legado.js';
import { getCookie, setCookie } from '@/nucleo/cookies.js';

// Nomes globais do script antigo (usados em onclick="..." e por outros scripts da tela).
exporNoWindow({
    get setCookie() { return setCookie; },
    get getCookie() { return getCookie; },
    get deleteCookie() { return deleteCookie; }, set deleteCookie(v) { deleteCookie = v; },
    get obterUserIdComStatus() { return obterUserIdComStatus; }, set obterUserIdComStatus(v) { obterUserIdComStatus = v; },
    get getSecureUserId() { return getSecureUserId; }, set getSecureUserId(v) { getSecureUserId = v; },
    get logoutAndRedirectAcessoBloqueado() { return logoutAndRedirectAcessoBloqueado; }, set logoutAndRedirectAcessoBloqueado(v) { logoutAndRedirectAcessoBloqueado = v; },
    get carregarVersao() { return carregarVersao; }, set carregarVersao(v) { carregarVersao = v; },
    get checkAuth() { return checkAuth; }, set checkAuth(v) { checkAuth = v; },
    get navigateToPage() { return navigateToPage; }, set navigateToPage(v) { navigateToPage = v; },
    get verificarMostrarMenuAdmin() { return verificarMostrarMenuAdmin; }, set verificarMostrarMenuAdmin(v) { verificarMostrarMenuAdmin = v; },
    get usuarioEhSuperAdminPlataforma() { return usuarioEhSuperAdminPlataforma; }, set usuarioEhSuperAdminPlataforma(v) { usuarioEhSuperAdminPlataforma = v; },
    get isUsuarioPlanoFree() { return isUsuarioPlanoFree; }, set isUsuarioPlanoFree(v) { isUsuarioPlanoFree = v; },
    get planoPermiteApiOficial() { return planoPermiteApiOficial; }, set planoPermiteApiOficial(v) { planoPermiteApiOficial = v; },
    get sincronizarLimiteConexoesAtingido() { return sincronizarLimiteConexoesAtingido; }, set sincronizarLimiteConexoesAtingido(v) { sincronizarLimiteConexoesAtingido = v; },
    get escapeHtmlAttr() { return escapeHtmlAttr; }, set escapeHtmlAttr(v) { escapeHtmlAttr = v; },
    get escapeHtmlText() { return escapeHtmlText; }, set escapeHtmlText(v) { escapeHtmlText = v; },
    get isFotoPerfilValida() { return isFotoPerfilValida; }, set isFotoPerfilValida(v) { isFotoPerfilValida = v; },
    get obterFotoMetaPerfil() { return obterFotoMetaPerfil; }, set obterFotoMetaPerfil(v) { obterFotoMetaPerfil = v; },
    get obterFotoExibicaoConexao() { return obterFotoExibicaoConexao; }, set obterFotoExibicaoConexao(v) { obterFotoExibicaoConexao = v; },
    get htmlIconeFotoPerfil() { return htmlIconeFotoPerfil; }, set htmlIconeFotoPerfil(v) { htmlIconeFotoPerfil = v; },
    get substituirFotoPerfilPorIcone() { return substituirFotoPerfilPorIcone; }, set substituirFotoPerfilPorIcone(v) { substituirFotoPerfilPorIcone = v; },
    get ligarFallbackFotoCard() { return ligarFallbackFotoCard; }, set ligarFallbackFotoCard(v) { ligarFallbackFotoCard = v; },
    get criarImgFotoPerfil() { return criarImgFotoPerfil; }, set criarImgFotoPerfil(v) { criarImgFotoPerfil = v; },
    get htmlFotoCard() { return htmlFotoCard; }, set htmlFotoCard(v) { htmlFotoCard = v; },
    get conexaoTemDadosMinimos() { return conexaoTemDadosMinimos; }, set conexaoTemDadosMinimos(v) { conexaoTemDadosMinimos = v; },
    get normalizarBooleanoApiOficial() { return normalizarBooleanoApiOficial; }, set normalizarBooleanoApiOficial(v) { normalizarBooleanoApiOficial = v; },
    get isConexaoApiOficial() { return isConexaoApiOficial; }, set isConexaoApiOficial(v) { isConexaoApiOficial = v; },
    get obterConexaoParaExclusao() { return obterConexaoParaExclusao; }, set obterConexaoParaExclusao(v) { obterConexaoParaExclusao = v; },
    get syncFotoApiOficialEmAndamento() { return syncFotoApiOficialEmAndamento; }, set syncFotoApiOficialEmAndamento(v) { syncFotoApiOficialEmAndamento = v; },
    get sincronizarFotoApiOficialNoCard() { return sincronizarFotoApiOficialNoCard; }, set sincronizarFotoApiOficialNoCard(v) { sincronizarFotoApiOficialNoCard = v; },
    get marcarConexaoApiOficialConectada() { return marcarConexaoApiOficialConectada; }, set marcarConexaoApiOficialConectada(v) { marcarConexaoApiOficialConectada = v; },
    get ocultarBotaoRenovarQRModal() { return ocultarBotaoRenovarQRModal; }, set ocultarBotaoRenovarQRModal(v) { ocultarBotaoRenovarQRModal = v; },
    get mostrarBotaoRenovarQRModal() { return mostrarBotaoRenovarQRModal; }, set mostrarBotaoRenovarQRModal(v) { mostrarBotaoRenovarQRModal = v; },
    get liberarSessaoPresaEvolution() { return liberarSessaoPresaEvolution; }, set liberarSessaoPresaEvolution(v) { liberarSessaoPresaEvolution = v; },
    get buscarQRCodeEvolution() { return buscarQRCodeEvolution; }, set buscarQRCodeEvolution(v) { buscarQRCodeEvolution = v; },
    get renovarQRCodeNoModal() { return renovarQRCodeNoModal; }, set renovarQRCodeNoModal(v) { renovarQRCodeNoModal = v; },
    get showError() { return showError; }, set showError(v) { showError = v; },
    get showSuccess() { return showSuccess; }, set showSuccess(v) { showSuccess = v; },
    get showConfirmDialog() { return showConfirmDialog; }, set showConfirmDialog(v) { showConfirmDialog = v; },
    get hideLoading() { return hideLoading; }, set hideLoading(v) { hideLoading = v; },
    get showConexoes() { return showConexoes; }, set showConexoes(v) { showConexoes = v; },
    get showEmptyState() { return showEmptyState; }, set showEmptyState(v) { showEmptyState = v; },
    get setupDemoData() { return setupDemoData; }, set setupDemoData(v) { setupDemoData = v; },
    get carregarConexoes() { return carregarConexoes; }, set carregarConexoes(v) { carregarConexoes = v; },
    get renderConexoes() { return renderConexoes; }, set renderConexoes(v) { renderConexoes = v; },
    get updateKPIs() { return updateKPIs; }, set updateKPIs(v) { updateKPIs = v; },
    get setupToolbarSearch() { return setupToolbarSearch; }, set setupToolbarSearch(v) { setupToolbarSearch = v; },
    get filtrarConexoes() { return filtrarConexoes; }, set filtrarConexoes(v) { filtrarConexoes = v; },
    get createConexaoCard() { return createConexaoCard; }, set createConexaoCard(v) { createConexaoCard = v; },
    get verificarTodasConexoes() { return verificarTodasConexoes; }, set verificarTodasConexoes(v) { verificarTodasConexoes = v; },
    get verificarConexaoComTimeout() { return verificarConexaoComTimeout; }, set verificarConexaoComTimeout(v) { verificarConexaoComTimeout = v; },
    get verificarConexao() { return verificarConexao; }, set verificarConexao(v) { verificarConexao = v; },
    get gerarQRCode() { return gerarQRCode; }, set gerarQRCode(v) { gerarQRCode = v; },
    get mostrarQRModal() { return mostrarQRModal; }, set mostrarQRModal(v) { mostrarQRModal = v; },
    get verificarConexaoSilenciosa() { return verificarConexaoSilenciosa; }, set verificarConexaoSilenciosa(v) { verificarConexaoSilenciosa = v; },
    get fecharQRModal() { return fecharQRModal; }, set fecharQRModal(v) { fecharQRModal = v; },
    get excluirConexao() { return excluirConexao; }, set excluirConexao(v) { excluirConexao = v; },
    get mostrarModalConfirmacaoExclusao() { return mostrarModalConfirmacaoExclusao; }, set mostrarModalConfirmacaoExclusao(v) { mostrarModalConfirmacaoExclusao = v; },
    get confirmarExclusaoModal() { return confirmarExclusaoModal; }, set confirmarExclusaoModal(v) { confirmarExclusaoModal = v; },
    get confirmarExclusaoConexao() { return confirmarExclusaoConexao; }, set confirmarExclusaoConexao(v) { confirmarExclusaoConexao = v; },
    get excluirInstanciaEvolution() { return excluirInstanciaEvolution; }, set excluirInstanciaEvolution(v) { excluirInstanciaEvolution = v; },
    get excluirConexaoConfirmado() { return excluirConexaoConfirmado; }, set excluirConexaoConfirmado(v) { excluirConexaoConfirmado = v; },
    get atualizarVisibilidadeBotaoExcluirDesconectadas() { return atualizarVisibilidadeBotaoExcluirDesconectadas; }, set atualizarVisibilidadeBotaoExcluirDesconectadas(v) { atualizarVisibilidadeBotaoExcluirDesconectadas = v; },
    get formatarTelefoneExibicao() { return formatarTelefoneExibicao; }, set formatarTelefoneExibicao(v) { formatarTelefoneExibicao = v; },
    get preencherAvatarModalConfig() { return preencherAvatarModalConfig; }, set preencherAvatarModalConfig(v) { preencherAvatarModalConfig = v; },
    get definirStatusModalConfig() { return definirStatusModalConfig; }, set definirStatusModalConfig(v) { definirStatusModalConfig = v; },
    get atualizarUIModalConfig() { return atualizarUIModalConfig; }, set atualizarUIModalConfig(v) { atualizarUIModalConfig = v; },
    get abrirModalConfigConexao() { return abrirModalConfigConexao; }, set abrirModalConfigConexao(v) { abrirModalConfigConexao = v; },
    get carregarInfoModalConfigConexao() { return carregarInfoModalConfigConexao; }, set carregarInfoModalConfigConexao(v) { carregarInfoModalConfigConexao = v; },
    get fecharModalConfigConexao() { return fecharModalConfigConexao; }, set fecharModalConfigConexao(v) { fecharModalConfigConexao = v; },
    get excluirConexaoNoModalConfig() { return excluirConexaoNoModalConfig; }, set excluirConexaoNoModalConfig(v) { excluirConexaoNoModalConfig = v; },
    get gerarQRNoModalConfig() { return gerarQRNoModalConfig; }, set gerarQRNoModalConfig(v) { gerarQRNoModalConfig = v; },
    get metaPerfilVerticalAlterado() { return metaPerfilVerticalAlterado; }, set metaPerfilVerticalAlterado(v) { metaPerfilVerticalAlterado = v; },
    get META_PERFIL_SUPABASE_SELECT() { return META_PERFIL_SUPABASE_SELECT; }, set META_PERFIL_SUPABASE_SELECT(v) { META_PERFIL_SUPABASE_SELECT = v; },
    get rowSupabaseParaObjetoConexaoMeta() { return rowSupabaseParaObjetoConexaoMeta; }, set rowSupabaseParaObjetoConexaoMeta(v) { rowSupabaseParaObjetoConexaoMeta = v; },
    get sincronizarConexaoListComRowMetaSupabase() { return sincronizarConexaoListComRowMetaSupabase; }, set sincronizarConexaoListComRowMetaSupabase(v) { sincronizarConexaoListComRowMetaSupabase = v; },
    get recarregarMetaPerfilModalDoSupabase() { return recarregarMetaPerfilModalDoSupabase; }, set recarregarMetaPerfilModalDoSupabase(v) { recarregarMetaPerfilModalDoSupabase = v; },
    get salvarMetaPerfilCache() { return salvarMetaPerfilCache; }, set salvarMetaPerfilCache(v) { salvarMetaPerfilCache = v; },
    get temMetaPerfilCache() { return temMetaPerfilCache; }, set temMetaPerfilCache(v) { temMetaPerfilCache = v; },
    get extrairTierMetaDb() { return extrairTierMetaDb; }, set extrairTierMetaDb(v) { extrairTierMetaDb = v; },
    get extrairLinhaCreditoMetaDb() { return extrairLinhaCreditoMetaDb; }, set extrairLinhaCreditoMetaDb(v) { extrairLinhaCreditoMetaDb = v; },
    get parseMetaPagamentoArray() { return parseMetaPagamentoArray; }, set parseMetaPagamentoArray(v) { parseMetaPagamentoArray = v; },
    get metaPagamentoPrecisaConfigurar() { return metaPagamentoPrecisaConfigurar; }, set metaPagamentoPrecisaConfigurar(v) { metaPagamentoPrecisaConfigurar = v; },
    get META_PAGAMENTO_CONFIG_URL() { return META_PAGAMENTO_CONFIG_URL; }, set META_PAGAMENTO_CONFIG_URL(v) { META_PAGAMENTO_CONFIG_URL = v; },
    get montarUrlPagamentoMeta() { return montarUrlPagamentoMeta; }, set montarUrlPagamentoMeta(v) { montarUrlPagamentoMeta = v; },
    get atualizarAlertaPagamentoMeta() { return atualizarAlertaPagamentoMeta; }, set atualizarAlertaPagamentoMeta(v) { atualizarAlertaPagamentoMeta = v; },
    get montarCacheMetaPerfilDaConexao() { return montarCacheMetaPerfilDaConexao; }, set montarCacheMetaPerfilDaConexao(v) { montarCacheMetaPerfilDaConexao = v; },
    get buscarMetaPerfilDoSupabase() { return buscarMetaPerfilDoSupabase; }, set buscarMetaPerfilDoSupabase(v) { buscarMetaPerfilDoSupabase = v; },
    get usuarioEditouFormularioMetaPerfil() { return usuarioEditouFormularioMetaPerfil; }, set usuarioEditouFormularioMetaPerfil(v) { usuarioEditouFormularioMetaPerfil = v; },
    get atualizarFotoMetaPerfil() { return atualizarFotoMetaPerfil; }, set atualizarFotoMetaPerfil(v) { atualizarFotoMetaPerfil = v; },
    get getWebhookBaseUrl() { return getWebhookBaseUrl; }, set getWebhookBaseUrl(v) { getWebhookBaseUrl = v; },
    get metaPerfilRequest() { return metaPerfilRequest; }, set metaPerfilRequest(v) { metaPerfilRequest = v; },
    get metaDisplayNameRequest() { return metaDisplayNameRequest; }, set metaDisplayNameRequest(v) { metaDisplayNameRequest = v; },
    get recarregarAposAcaoDisplayName() { return recarregarAposAcaoDisplayName; }, set recarregarAposAcaoDisplayName(v) { recarregarAposAcaoDisplayName = v; },
    get setMetaPerfilLoading() { return setMetaPerfilLoading; }, set setMetaPerfilLoading(v) { setMetaPerfilLoading = v; },
    get setMetaPerfilSyncLoading() { return setMetaPerfilSyncLoading; }, set setMetaPerfilSyncLoading(v) { setMetaPerfilSyncLoading = v; },
    get formatarDataMeta() { return formatarDataMeta; }, set formatarDataMeta(v) { formatarDataMeta = v; },
    get parseTierParaNumero() { return parseTierParaNumero; }, set parseTierParaNumero(v) { parseTierParaNumero = v; },
    get formatarTierMeta() { return formatarTierMeta; }, set formatarTierMeta(v) { formatarTierMeta = v; },
    get traduzirMetaValor() { return traduzirMetaValor; }, set traduzirMetaValor(v) { traduzirMetaValor = v; },
    get META_VERIFICACAO_MAP() { return META_VERIFICACAO_MAP; }, set META_VERIFICACAO_MAP(v) { META_VERIFICACAO_MAP = v; },
    get META_QUALIDADE_MAP() { return META_QUALIDADE_MAP; }, set META_QUALIDADE_MAP(v) { META_QUALIDADE_MAP = v; },
    get META_STATUS_NUMERO_MAP() { return META_STATUS_NUMERO_MAP; }, set META_STATUS_NUMERO_MAP(v) { META_STATUS_NUMERO_MAP = v; },
    get META_STATUS_CONTA_MAP() { return META_STATUS_CONTA_MAP; }, set META_STATUS_CONTA_MAP(v) { META_STATUS_CONTA_MAP = v; },
    get META_NAME_STATUS_MAP() { return META_NAME_STATUS_MAP; }, set META_NAME_STATUS_MAP(v) { META_NAME_STATUS_MAP = v; },
    get normalizarStatusNomeMeta() { return normalizarStatusNomeMeta; }, set normalizarStatusNomeMeta(v) { normalizarStatusNomeMeta = v; },
    get formatarStatusNomeMeta() { return formatarStatusNomeMeta; }, set formatarStatusNomeMeta(v) { formatarStatusNomeMeta = v; },
    get classeStatusNomeMeta() { return classeStatusNomeMeta; }, set classeStatusNomeMeta(v) { classeStatusNomeMeta = v; },
    get nomeExibicaoAprovadoMeta() { return nomeExibicaoAprovadoMeta; }, set nomeExibicaoAprovadoMeta(v) { nomeExibicaoAprovadoMeta = v; },
    get preencherStatusDisplayNameMeta() { return preencherStatusDisplayNameMeta; }, set preencherStatusDisplayNameMeta(v) { preencherStatusDisplayNameMeta = v; },
    get META_ACCOUNT_EVENT_MAP() { return META_ACCOUNT_EVENT_MAP; }, set META_ACCOUNT_EVENT_MAP(v) { META_ACCOUNT_EVENT_MAP = v; },
    get META_VIOLATION_TYPE_MAP() { return META_VIOLATION_TYPE_MAP; }, set META_VIOLATION_TYPE_MAP(v) { META_VIOLATION_TYPE_MAP = v; },
    get parseJsonMetaCampo() { return parseJsonMetaCampo; }, set parseJsonMetaCampo(v) { parseJsonMetaCampo = v; },
    get obterEventoAccountUpdate() { return obterEventoAccountUpdate; }, set obterEventoAccountUpdate(v) { obterEventoAccountUpdate = v; },
    get isAccountViolationMeta() { return isAccountViolationMeta; }, set isAccountViolationMeta(v) { isAccountViolationMeta = v; },
    get formatarMetaAccountUpdate() { return formatarMetaAccountUpdate; }, set formatarMetaAccountUpdate(v) { formatarMetaAccountUpdate = v; },
    get META_LINHA_CREDITO_MAP() { return META_LINHA_CREDITO_MAP; }, set META_LINHA_CREDITO_MAP(v) { META_LINHA_CREDITO_MAP = v; },
    get formatarVerificacaoEmpresarialMeta() { return formatarVerificacaoEmpresarialMeta; }, set formatarVerificacaoEmpresarialMeta(v) { formatarVerificacaoEmpresarialMeta = v; },
    get formatarQualidadeMeta() { return formatarQualidadeMeta; }, set formatarQualidadeMeta(v) { formatarQualidadeMeta = v; },
    get formatarStatusNumeroMeta() { return formatarStatusNumeroMeta; }, set formatarStatusNumeroMeta(v) { formatarStatusNumeroMeta = v; },
    get formatarStatusContaMeta() { return formatarStatusContaMeta; }, set formatarStatusContaMeta(v) { formatarStatusContaMeta = v; },
    get formatarLinhaCreditoMeta() { return formatarLinhaCreditoMeta; }, set formatarLinhaCreditoMeta(v) { formatarLinhaCreditoMeta = v; },
    get classeQualidadeMeta() { return classeQualidadeMeta; }, set classeQualidadeMeta(v) { classeQualidadeMeta = v; },
    get preencherStatsMetaPerfil() { return preencherStatsMetaPerfil; }, set preencherStatsMetaPerfil(v) { preencherStatsMetaPerfil = v; },
    get normalizarVerticalMeta() { return normalizarVerticalMeta; }, set normalizarVerticalMeta(v) { normalizarVerticalMeta = v; },
    get preencherFormMetaPerfil() { return preencherFormMetaPerfil; }, set preencherFormMetaPerfil(v) { preencherFormMetaPerfil = v; },
    get preencherModalMetaPerfil() { return preencherModalMetaPerfil; }, set preencherModalMetaPerfil(v) { preencherModalMetaPerfil = v; },
    get limparErrosMetaPerfil() { return limparErrosMetaPerfil; }, set limparErrosMetaPerfil(v) { limparErrosMetaPerfil = v; },
    get validarEmailMeta() { return validarEmailMeta; }, set validarEmailMeta(v) { validarEmailMeta = v; },
    get validarUrlMeta() { return validarUrlMeta; }, set validarUrlMeta(v) { validarUrlMeta = v; },
    get validarFormMetaPerfil() { return validarFormMetaPerfil; }, set validarFormMetaPerfil(v) { validarFormMetaPerfil = v; },
    get lerFormMetaPerfil() { return lerFormMetaPerfil; }, set lerFormMetaPerfil(v) { lerFormMetaPerfil = v; },
    get montarCamposAlteradosMetaPerfil() { return montarCamposAlteradosMetaPerfil; }, set montarCamposAlteradosMetaPerfil(v) { montarCamposAlteradosMetaPerfil = v; },
    get metaCustosIndex() { return metaCustosIndex; }, set metaCustosIndex(v) { metaCustosIndex = v; },
    get metaCustosPeriodo() { return metaCustosPeriodo; }, set metaCustosPeriodo(v) { metaCustosPeriodo = v; },
    get metaCustosSeq() { return metaCustosSeq; }, set metaCustosSeq(v) { metaCustosSeq = v; },
    get META_CUSTOS_CATEGORIAS() { return META_CUSTOS_CATEGORIAS; }, set META_CUSTOS_CATEGORIAS(v) { META_CUSTOS_CATEGORIAS = v; },
    get formatarBrlMetaCustos() { return formatarBrlMetaCustos; }, set formatarBrlMetaCustos(v) { formatarBrlMetaCustos = v; },
    get formatarUsdMetaCustos() { return formatarUsdMetaCustos; }, set formatarUsdMetaCustos(v) { formatarUsdMetaCustos = v; },
    get formatarQtdMetaCustos() { return formatarQtdMetaCustos; }, set formatarQtdMetaCustos(v) { formatarQtdMetaCustos = v; },
    get formatarDataMetaCustos() { return formatarDataMetaCustos; }, set formatarDataMetaCustos(v) { formatarDataMetaCustos = v; },
    get ymdHojeSp() { return ymdHojeSp; }, set ymdHojeSp(v) { ymdHojeSp = v; },
    get periodoMetaCustos() { return periodoMetaCustos; }, set periodoMetaCustos(v) { periodoMetaCustos = v; },
    get selecionarPeriodoMetaCustos() { return selecionarPeriodoMetaCustos; }, set selecionarPeriodoMetaCustos(v) { selecionarPeriodoMetaCustos = v; },
    get abrirModalMetaCustos() { return abrirModalMetaCustos; }, set abrirModalMetaCustos(v) { abrirModalMetaCustos = v; },
    get fecharModalMetaCustos() { return fecharModalMetaCustos; }, set fecharModalMetaCustos(v) { fecharModalMetaCustos = v; },
    get carregarMetaCustos() { return carregarMetaCustos; }, set carregarMetaCustos(v) { carregarMetaCustos = v; },
    get renderizarMetaCustos() { return renderizarMetaCustos; }, set renderizarMetaCustos(v) { renderizarMetaCustos = v; },
    get abrirModalMetaPerfil() { return abrirModalMetaPerfil; }, set abrirModalMetaPerfil(v) { abrirModalMetaPerfil = v; },
    get sincronizarMetaPerfil() { return sincronizarMetaPerfil; }, set sincronizarMetaPerfil(v) { sincronizarMetaPerfil = v; },
    get definirErroCampoDisplayName() { return definirErroCampoDisplayName; }, set definirErroCampoDisplayName(v) { definirErroCampoDisplayName = v; },
    get alternarFormularioDisplayName() { return alternarFormularioDisplayName; }, set alternarFormularioDisplayName(v) { alternarFormularioDisplayName = v; },
    get solicitarNovoDisplayName() { return solicitarNovoDisplayName; }, set solicitarNovoDisplayName(v) { solicitarNovoDisplayName = v; },
    get registrarDisplayName() { return registrarDisplayName; }, set registrarDisplayName(v) { registrarDisplayName = v; },
    get salvarMetaPerfil() { return salvarMetaPerfil; }, set salvarMetaPerfil(v) { salvarMetaPerfil = v; },
    get fecharModalMetaPerfil() { return fecharModalMetaPerfil; }, set fecharModalMetaPerfil(v) { fecharModalMetaPerfil = v; },
    get excluirConexaoNoModalMetaPerfil() { return excluirConexaoNoModalMetaPerfil; }, set excluirConexaoNoModalMetaPerfil(v) { excluirConexaoNoModalMetaPerfil = v; },
    get calcularDimensoesFotoPerfilMeta() { return calcularDimensoesFotoPerfilMeta; }, set calcularDimensoesFotoPerfilMeta(v) { calcularDimensoesFotoPerfilMeta = v; },
    get blobToBase64Jpeg() { return blobToBase64Jpeg; }, set blobToBase64Jpeg(v) { blobToBase64Jpeg = v; },
    get converterImagemParaJpegBase64() { return converterImagemParaJpegBase64; }, set converterImagemParaJpegBase64(v) { converterImagemParaJpegBase64 = v; },
    get desconectarConexaoConfig() { return desconectarConexaoConfig; }, set desconectarConexaoConfig(v) { desconectarConexaoConfig = v; },
    get excluirConexoesDesconectadas() { return excluirConexoesDesconectadas; }, set excluirConexoesDesconectadas(v) { excluirConexoesDesconectadas = v; },
    get mostrarModalConfirmacao() { return mostrarModalConfirmacao; }, set mostrarModalConfirmacao(v) { mostrarModalConfirmacao = v; },
    get fecharModalConfirmacao() { return fecharModalConfirmacao; }, set fecharModalConfirmacao(v) { fecharModalConfirmacao = v; },
    get confirmarExclusaoDesconectadas() { return confirmarExclusaoDesconectadas; }, set confirmarExclusaoDesconectadas(v) { confirmarExclusaoDesconectadas = v; },
    get setupNavigation() { return setupNavigation; }, set setupNavigation(v) { setupNavigation = v; },
    get inicializarPagina() { return inicializarPagina; }, set inicializarPagina(v) { inicializarPagina = v; },
    get logout() { return logout; }, set logout(v) { logout = v; },
    get abrirModalChatGPT() { return abrirModalChatGPT; }, set abrirModalChatGPT(v) { abrirModalChatGPT = v; },
    get fecharModalChatGPT() { return fecharModalChatGPT; }, set fecharModalChatGPT(v) { fecharModalChatGPT = v; },
    get salvarApiKeyChatGPT() { return salvarApiKeyChatGPT; }, set salvarApiKeyChatGPT(v) { salvarApiKeyChatGPT = v; },
    get showToast() { return showToast; }, set showToast(v) { showToast = v; },
    get configApiOficialHabilitada() { return configApiOficialHabilitada; }, set configApiOficialHabilitada(v) { configApiOficialHabilitada = v; },
    get garantirConfigApiOficialVerificada() { return garantirConfigApiOficialVerificada; }, set garantirConfigApiOficialVerificada(v) { garantirConfigApiOficialVerificada = v; },
    get aplicarVisibilidadeOpcaoApiOficialConexao() { return aplicarVisibilidadeOpcaoApiOficialConexao; }, set aplicarVisibilidadeOpcaoApiOficialConexao(v) { aplicarVisibilidadeOpcaoApiOficialConexao = v; },
    get abrirTelaQrCodeNovaConexao() { return abrirTelaQrCodeNovaConexao; }, set abrirTelaQrCodeNovaConexao(v) { abrirTelaQrCodeNovaConexao = v; },
    get abrirModalCriarConexao() { return abrirModalCriarConexao; }, set abrirModalCriarConexao(v) { abrirModalCriarConexao = v; },
    get escolherTipoConexao() { return escolherTipoConexao; }, set escolherTipoConexao(v) { escolherTipoConexao = v; },
    get voltarParaEscolhaTipo() { return voltarParaEscolhaTipo; }, set voltarParaEscolhaTipo(v) { voltarParaEscolhaTipo = v; },
    get apiOficialTipoNumero() { return apiOficialTipoNumero; }, set apiOficialTipoNumero(v) { apiOficialTipoNumero = v; },
    get selecionarTipoNumeroApiOficial() { return selecionarTipoNumeroApiOficial; }, set selecionarTipoNumeroApiOficial(v) { selecionarTipoNumeroApiOficial = v; },
    get iniciarConexaoApiOficialNoModal() { return iniciarConexaoApiOficialNoModal; }, set iniciarConexaoApiOficialNoModal(v) { iniciarConexaoApiOficialNoModal = v; },
    get fecharModalCriarConexao() { return fecharModalCriarConexao; }, set fecharModalCriarConexao(v) { fecharModalCriarConexao = v; },
    get obterProvedorApiNaoOficialConta() { return obterProvedorApiNaoOficialConta; }, set obterProvedorApiNaoOficialConta(v) { obterProvedorApiNaoOficialConta = v; },
    get isConexaoUazapi() { return isConexaoUazapi; }, set isConexaoUazapi(v) { isConexaoUazapi = v; },
    get garantirUrlUazapi() { return garantirUrlUazapi; }, set garantirUrlUazapi(v) { garantirUrlUazapi = v; },
    get conexaoEstaConectada() { return conexaoEstaConectada; }, set conexaoEstaConectada(v) { conexaoEstaConectada = v; },
    get salvarFotoViaWebhook() { return salvarFotoViaWebhook; }, set salvarFotoViaWebhook(v) { salvarFotoViaWebhook = v; },
    get aplicarTelefoneFotoNoCard() { return aplicarTelefoneFotoNoCard; }, set aplicarTelefoneFotoNoCard(v) { aplicarTelefoneFotoNoCard = v; },
    get atualizarTelefoneEFotoAposConectar() { return atualizarTelefoneEFotoAposConectar; }, set atualizarTelefoneEFotoAposConectar(v) { atualizarTelefoneEFotoAposConectar = v; },
    get obterStatusConexaoApi() { return obterStatusConexaoApi; }, set obterStatusConexaoApi(v) { obterStatusConexaoApi = v; },
    get chamarAgenteNoWhatsapp() { return chamarAgenteNoWhatsapp; }, set chamarAgenteNoWhatsapp(v) { chamarAgenteNoWhatsapp = v; },
    get criarConexaoViaWebhook() { return criarConexaoViaWebhook; }, set criarConexaoViaWebhook(v) { criarConexaoViaWebhook = v; },
    get tratarLimiteConexoesResposta() { return tratarLimiteConexoesResposta; }, set tratarLimiteConexoesResposta(v) { tratarLimiteConexoesResposta = v; },
    get localizarConexaoAposCriar() { return localizarConexaoAposCriar; }, set localizarConexaoAposCriar(v) { localizarConexaoAposCriar = v; },
    get obterQrCodeAposCriar() { return obterQrCodeAposCriar; }, set obterQrCodeAposCriar(v) { obterQrCodeAposCriar = v; },
    get gerarQRConexao() { return gerarQRConexao; }, set gerarQRConexao(v) { gerarQRConexao = v; },
    get formatPhoneNumber() { return formatPhoneNumber; }, set formatPhoneNumber(v) { formatPhoneNumber = v; },
    get getCleanPhoneNumber() { return getCleanPhoneNumber; }, set getCleanPhoneNumber(v) { getCleanPhoneNumber = v; },
    get togglePairingModeModal() { return togglePairingModeModal; }, set togglePairingModeModal(v) { togglePairingModeModal = v; },
    get getPairingCodeModal() { return getPairingCodeModal; }, set getPairingCodeModal(v) { getPairingCodeModal = v; },
    get mostrarCodigoPareamentoModal() { return mostrarCodigoPareamentoModal; }, set mostrarCodigoPareamentoModal(v) { mostrarCodigoPareamentoModal = v; },
    get fecharCodigoPareamentoModal() { return fecharCodigoPareamentoModal; }, set fecharCodigoPareamentoModal(v) { fecharCodigoPareamentoModal = v; },
    get iniciarVerificacaoConexaoModal() { return iniciarVerificacaoConexaoModal; }, set iniciarVerificacaoConexaoModal(v) { iniciarVerificacaoConexaoModal = v; },
    get toggleInstructions() { return toggleInstructions; }, set toggleInstructions(v) { toggleInstructions = v; },
    get showModalScreen() { return showModalScreen; }, set showModalScreen(v) { showModalScreen = v; },
    get voltarParaFormulario() { return voltarParaFormulario; }, set voltarParaFormulario(v) { voltarParaFormulario = v; },
    get mostrarQRNoModal() { return mostrarQRNoModal; }, set mostrarQRNoModal(v) { mostrarQRNoModal = v; },
    get mostrarCodigoNoModal() { return mostrarCodigoNoModal; }, set mostrarCodigoNoModal(v) { mostrarCodigoNoModal = v; },
    get toggleMobileMenu() { return toggleMobileMenu; }, set toggleMobileMenu(v) { toggleMobileMenu = v; },
    get openMobileMenu() { return openMobileMenu; }, set openMobileMenu(v) { openMobileMenu = v; },
    get closeMobileMenu() { return closeMobileMenu; }, set closeMobileMenu(v) { closeMobileMenu = v; },
    get initMenuToggleVisibility() { return initMenuToggleVisibility; }, set initMenuToggleVisibility(v) { initMenuToggleVisibility = v; },
    get initMobileMenu() { return initMobileMenu; }, set initMobileMenu(v) { initMobileMenu = v; },
    get normalizeMenuOcultarId() { return normalizeMenuOcultarId; }, set normalizeMenuOcultarId(v) { normalizeMenuOcultarId = v; },
    get applyMenuOcultarClasses() { return applyMenuOcultarClasses; }, set applyMenuOcultarClasses(v) { applyMenuOcultarClasses = v; },
    get initMenuOcultar() { return initMenuOcultar; }, set initMenuOcultar(v) { initMenuOcultar = v; },
    get clearMenuOcultarCache() { return clearMenuOcultarCache; }, set clearMenuOcultarCache(v) { clearMenuOcultarCache = v; },
    get initDarkMode() { return initDarkMode; }, set initDarkMode(v) { initDarkMode = v; },
    get applyTheme() { return applyTheme; }, set applyTheme(v) { applyTheme = v; },
});

// Enquanto este código roda, document.readyState é 'loading' (como no <script> do HTML antigo).
documentoCarregando();
// 🍪 Funções para gerenciar cookies
// setCookie: declarada de novo mais abaixo (no script antigo já valia a última).

// getCookie: declarada de novo mais abaixo (no script antigo já valia a última).

function deleteCookie(name) {
    document.cookie = `${name}=;expires=Thu, 01 Jan 1970 00:00:00 UTC;path=/;`;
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

// Autenticação obrigatória ao carregar a pagina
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

// Navegação simplificada (sem parâmetros de autenticação)
function navigateToPage(url) {
    window.location.href = url;
}

// Verificar autenticação ao carregar a pagina
async function verificarMostrarMenuAdmin() {
    const el = document.getElementById('menu-item-admin');
    if (!el || !window.supabase) return;
    try {
        if (await usuarioEhSuperAdminPlataforma()) {
            el.style.display = '';
        }
    } catch (e) { console.warn('Erro ao verificar super_admin:', e); }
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

document.addEventListener('DOMContentLoaded', async function() {
    await checkAuth();
    verificarMostrarMenuAdmin();
});

// Variáveis globais
let conexoesList = [];
window.limiteConexoesAtingido = false;
window.planoLimiteConexoes = null;
window.planoApiNaoOficial = 'evolution';
window.planoLiberarApiOficial = false;
window.totalConexoesConta = null;
window.usuarioPlanoFree = false;

function isUsuarioPlanoFree() {
    return window.usuarioPlanoFree === true;
}

function planoPermiteApiOficial() {
    return window.planoLiberarApiOficial === true;
}

function sincronizarLimiteConexoesAtingido() {
    const limite = window.planoLimiteConexoes;
    const total = typeof window.totalConexoesConta === 'number'
        ? window.totalConexoesConta
        : conexoesList.length;
    if (limite == null || Number.isNaN(limite) || limite < 0) {
        window.limiteConexoesAtingido = false;
        return;
    }
    window.limiteConexoesAtingido = total >= limite;
}

function escapeHtmlAttr(value) {
    return String(value ?? '')
        .replace(/&/g, '&amp;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;');
}

function escapeHtmlText(value) {
    return String(value ?? '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;');
}

function isFotoPerfilValida(foto) {
    if (!foto || typeof foto !== 'string') return false;
    const fotoLimpa = foto.trim();
    if (!fotoLimpa) return false;
    if (!/^https?:\/\//i.test(fotoLimpa)) return false;

    try {
        const url = new URL(fotoLimpa);
        const pathLower = (url.pathname || '').toLowerCase();
        // Bloqueia fallback quebrado que vira ".../logo.com/{instance}".
        if (pathLower.includes('/logo.com')) return false;
        return true;
    } catch (_) {
        return false;
    }
}

function obterFotoMetaPerfil(conexao) {
    var perfil = conexao && conexao.metaPerfil;
    if (typeof perfil === 'string') {
        try { perfil = JSON.parse(perfil); } catch (e) { perfil = null; }
    }
    var url = perfil && (perfil.profile_picture_url || perfil.profilePictureUrl);
    if (typeof url === 'string' && url.trim()) return url.trim();
    return null;
}

function obterFotoExibicaoConexao(conexao) {
    if (isConexaoApiOficial(conexao)) {
        return obterFotoMetaPerfil(conexao) || (conexao && conexao.foto) || null;
    }
    return conexao && conexao.foto ? conexao.foto : null;
}

function htmlIconeFotoPerfil() {
    return `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <rect x="5" y="2" width="14" height="20" rx="2" ry="2"></rect>
                <line x1="12" y1="18" x2="12.01" y2="18"></line>
            </svg>`;
}

function substituirFotoPerfilPorIcone(el) {
    if (!el || !el.parentNode) return;
    el.onerror = null;
    const wrap = document.createElement('div');
    wrap.className = 'profile-photo';
    wrap.innerHTML = htmlIconeFotoPerfil();
    el.replaceWith(wrap);
}

function ligarFallbackFotoCard(img) {
    if (!img) return;
    img.onerror = function () {
        substituirFotoPerfilPorIcone(img);
    };
    if (img.complete && !img.naturalWidth && img.getAttribute('src')) {
        substituirFotoPerfilPorIcone(img);
    }
}
window.substituirFotoPerfilPorIcone = substituirFotoPerfilPorIcone;

function criarImgFotoPerfil(fotoUrl) {
    const img = document.createElement('img');
    img.className = 'profile-photo';
    img.alt = '';
    img.referrerPolicy = 'no-referrer';
    ligarFallbackFotoCard(img);
    img.src = fotoUrl;
    return img;
}

function htmlFotoCard(fotoUrl) {
    const fotoSegura = isFotoPerfilValida(fotoUrl) ? fotoUrl.trim() : null;
    if (!fotoSegura) {
        return `<div class="profile-photo">${htmlIconeFotoPerfil()}</div>`;
    }
    return `<img referrerpolicy="no-referrer" src="${escapeHtmlAttr(fotoSegura)}" alt="" class="profile-photo" onerror="substituirFotoPerfilPorIcone(this)">`;
}

function conexaoTemDadosMinimos(conexao) {
    if (!conexao || typeof conexao !== 'object' || conexao.id == null) {
        return false;
    }
    return !!(
        conexao.NomeConexao || conexao.nomeConexao || conexao.nome ||
        conexao.instanceName || conexao.instance_name || conexao.InstanceName ||
        conexao.Telefone || conexao.telefone ||
        conexao.apiOficial === true ||
        normalizarBooleanoApiOficial(conexao.apiOficial ?? conexao.ApiOficial)
    );
}

function normalizarBooleanoApiOficial(valor) {
    if (valor === true || valor === 1) return true;
    if (typeof valor === 'string') {
        const s = valor.trim().toLowerCase();
        return s === 'true' || s === 't' || s === '1' || s === 'yes' || s === 'sim';
    }
    return false;
}

function isConexaoApiOficial(conexao) {
    if (!conexao) return false;
    const flag = conexao.apiOficial ?? conexao.ApiOficial;
    if (normalizarBooleanoApiOficial(flag)) return true;
    return !!(conexao.waba_id || conexao.wabaId);
}

function obterConexaoParaExclusao(instanceName, index) {
    const idx = index != null && index !== '' ? Number(index) : NaN;
    if (Number.isFinite(idx) && conexoesList[idx]) return conexoesList[idx];
    if (instanceName) {
        const found = conexoesList.find((c) => c.instanceName === instanceName);
        if (found) return found;
    }
    return null;
}

var syncFotoApiOficialEmAndamento = {};

function sincronizarFotoApiOficialNoCard(conexao) {
    if (!conexao || conexao.id == null) return;
    var id = conexao.id;
    if (syncFotoApiOficialEmAndamento[id]) return;
    syncFotoApiOficialEmAndamento[id] = true;
    metaPerfilRequest(id, 'sincronizar')
        .then(function () { return buscarMetaPerfilDoSupabase(id); })
        .catch(function (e) { console.warn('Sync foto API Oficial:', e); })
        .then(function () { delete syncFotoApiOficialEmAndamento[id]; });
}

function marcarConexaoApiOficialConectada(index) {
    const statusEl = document.getElementById(`status-${index}`);
    const btnQrcode = document.getElementById(`btn-qrcode-${index}`);
    const indicator = document.getElementById(`indicator-${index}`);
    if (statusEl) {
        statusEl.textContent = 'Conectado';
        statusEl.className = 'status-badge status-conectado';
    }
    if (btnQrcode) {
        btnQrcode.style.display = 'none';
    }
    if (indicator) {
        indicator.classList.remove('checking', 'disconnected');
    }
    sincronizarFotoApiOficialNoCard(conexoesList[index]);
}
let qrTimer = null;
let connectionChecker = null;
let currentReconnectInstance = null;
let modalNovaConexaoQrPendente = null;

function ocultarBotaoRenovarQRModal() {
    const btn = document.getElementById('btnRenovarQRModal');
    if (btn) {
        btn.style.display = 'none';
        btn.disabled = false;
    }
}

function mostrarBotaoRenovarQRModal() {
    const btn = document.getElementById('btnRenovarQRModal');
    if (btn) btn.style.display = 'flex';
}

// Instância em "connecting" (ex.: o celular removeu o dispositivo, 401) mantém a sessão antiga
// presa na Evolution: o QR novo é gerado, mas o WhatsApp recusa a vinculação. Encerra essa
// sessão antes de pedir o QR. Falha aqui não impede gerar o QR.
async function liberarSessaoPresaEvolution(instanceName, apikey) {
    const nome = encodeURIComponent(instanceName);
    try {
        const resEstado = await fetch(`__HUB_EVOLUTION_URL__/instance/connectionState/${nome}`, {
            method: 'GET', headers: { apikey: apikey }
        });
        const estado = await resEstado.json().catch(() => ({}));
        const state = String((estado && estado.instance && estado.instance.state) || estado.state || '').toLowerCase();
        if (state !== 'connecting') return false;
        await fetch(`__HUB_EVOLUTION_URL__/instance/logout/${nome}`, {
            method: 'DELETE', headers: { apikey: apikey }
        });
        // Dá tempo da Evolution descartar a sessão antes do /instance/connect.
        await new Promise((resolve) => setTimeout(resolve, 1500));
        return true;
    } catch (error) {
        console.warn('Não foi possível liberar a sessão anterior antes do QR:', error);
        return false;
    }
}

async function buscarQRCodeEvolution(instanceName, index) {
    const conexaoPorIndice = (index != null && conexoesList[index]) ? conexoesList[index] : null;
    const conexao = (conexaoPorIndice && conexaoPorIndice.instanceName === instanceName)
        ? conexaoPorIndice
        : (conexoesList.find(c => c.instanceName === instanceName) || conexaoPorIndice);
    const apikey = conexao?.apikey || conexao?.Apikey || modalNovaConexaoQrPendente?.apikey;
    if (!apikey) {
        throw new Error('Conexao sem apikey. Nao foi possível gerar o QR Code.');
    }
    const cx = {
        ...(conexao || {}),
        instanceName: instanceName || conexao?.instanceName || conexao?.instance_name,
        Apikey: apikey,
        apikey,
        urlApi: conexao?.urlApi || conexao?.UrlApi || null
    };
    if (isConexaoUazapi(cx) || String(cx.instanceName || '').toLowerCase().startsWith('uazapi-')) {
        if (!window.HubLabelApi) {
            throw new Error('HubLabelApi nao carregada para UazAPI');
        }
        cx.provedorApi = 'uazapi';
        if (!cx.urlApi && window.supabase) {
            const { data: urlDb } = await window.supabase.rpc('obter_url_uazapi');
            cx.urlApi = urlDb;
        }
        const qr = await window.HubLabelApi.connectQr(cx, instanceName);
        const qrBase64 = (window.HubLabelApi.extractQrBase64 && window.HubLabelApi.extractQrBase64(qr))
            || qr.base64 || qr.qrcode
            || (qr.raw && window.HubLabelApi.extractQrBase64 && window.HubLabelApi.extractQrBase64(qr.raw))
            || null;
        if (!qrBase64) {
            throw new Error((qr.raw && (qr.raw.message || qr.raw.error || qr.raw.erro)) || 'QR Code nao foi retornado pela API');
        }
        return qrBase64;
    }
    await liberarSessaoPresaEvolution(instanceName, apikey);
    const response = await fetch(`__HUB_EVOLUTION_URL__/instance/connect/${encodeURIComponent(instanceName)}`, {
        method: 'GET', headers: { apikey: apikey }
    });
    const data = await response.json().catch(() => ({}));
    if (!response.ok && data) {
        const errMsg = (data.message || data.error || data.erro || '').toString().toLowerCase();
        if (errMsg.includes('instance') && errMsg.includes('does not exist')) {
            const err = new Error('A instância nao existe mais na Evolution.');
            err.instanceNotFound = true;
            throw err;
        }
    }
    const qrBase64 = data.base64 || data.qrcode || null;
    if (!qrBase64) {
        throw new Error((data && (data.message || data.error || data.erro)) || 'QR Code nao foi retornado pela API');
    }
    return qrBase64;
}

async function renovarQRCodeNoModal() {
    const pendente = modalNovaConexaoQrPendente;
    if (!pendente) return;
    const btn = document.getElementById('btnRenovarQRModal');
    if (btn) btn.disabled = true;
    try {
        const qrBase64 = await buscarQRCodeEvolution(pendente.instanceName, pendente.index);
        mostrarQRNoModal(qrBase64, pendente.instanceName, pendente.index);
        showSuccess('Novo QR Code gerado! Escaneie com seu WhatsApp.');
    } catch (error) {
        if (error.instanceNotFound) {
            modalNovaConexaoQrPendente = null;
            ocultarBotaoRenovarQRModal();
        }
        showError(error.message || 'Erro ao gerar novo QR Code');
    } finally {
        if (btn) btn.disabled = false;
    }
}

// Funções de UI
// showError: declarada de novo mais abaixo (no script antigo já valia a última).

// showSuccess: declarada de novo mais abaixo (no script antigo já valia a última).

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

function hideLoading() {
    document.getElementById('loadingContainer').style.display = 'none';
}

function showConexoes() {
    document.getElementById('conexoesGrid').style.display = 'grid';
}

function showEmptyState() {
    document.getElementById('emptyState').style.display = 'block';
}

// Simular dados para demonstração (apenas no ambiente Claude)
function setupDemoData() {
    const isClaudeEnvironment = window.location.hostname.includes('claude.ai') || 
                              window.location.hostname.includes('anthropic') ||
                              window.location.protocol === 'blob:';
                              
    if (isClaudeEnvironment) {
        console.log('Ambiente de demonstração detectado - configurando dados simulados');
        
        // Dados de exemplo
        const demoConexoes = [
            {
                nome: 'WhatsApp Pessoal',
                telefone: '+55 11 99999-1234',
                instanceName: 'pessoal_ABC123',
                foto: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPGNpcmNsZSBjeD0iMzAiIGN5PSIzMCIgcj0iMzAiIGZpbGw9IiMyNWQzNjYiLz4KPHN2ZyB4PSIxNSIgeT0iMTUiIHdpZHRoPSIzMCIgaGVpZ2h0PSIzMCIgdmlld0JveD0iMCAwIDI0IDI0IiBmaWxsPSJ3aGl0ZSI+CjxwYXRoIGQ9Ik0xMiAyQzYuNDggMiAyIDYuNDggMiAxMnM0LjQ4IDEwIDEwIDEwaDEwVjEyQzIyIDYuNDggMTcuNTIgMiAxMiAyem0wIDNjMS42NiAwIDMgMS4zNCAzIDNzLTEuMzQgMy0zIDMtMy0xLjM0LTMtMyAxLjM0LTMgMy0zem0wIDEyLjJjLTIuNSAwLTQuNzEtMS4yOC02LTMuMjJjLjAzLTEuOTkgNC0zLjA4IDYtMy4wOHM1Ljk3IDEuMDkgNiAzLjA4QzE2LjcxIDE1LjkyIDE0LjUgMTcuMiAxMiAxNy4yeiIvPgo8L3N2Zz4KPC9zdmc+'
            },
            {
                nome: 'WhatsApp Comercial',
                telefone: '+55 11 88888-5678',
                instanceName: 'comercial_DEF456',
                foto: null
            },
            {
                nome: 'Suporte Cliente',
                telefone: '+55 11 77777-9012',
                instanceName: 'suporte_GHI789',
                foto: null
            }
        ];
        
        return demoConexoes;
    }
    
    return null;
}

// Carregar conexoes
async function carregarConexoes() {
    console.log('=== INICIANDO CARREGAMENTO DE CONEXÕES ===');
    
    let contaId;
    try {
        contaId = await obterUserIdComStatus();
    } catch (error) {
        if (error.message === 'STATUS_BLOQUEADO') {
            return; // Ja foi redirecionado
        }
        throw error;
    }
    console.log('UserId obtido:', contaId);

    try {
        // Verificar se é ambiente de demo
        const demoData = setupDemoData();
        if (demoData) {
            console.log('=== MODO DEMONSTRAÇÃO ===');
            console.log('Simulando carregamento...');
            
            // Simular delay de loading
            await new Promise(resolve => setTimeout(resolve, 2000));
            
            console.log('Dados de demo carregados:', demoData);
            conexoesList = demoData;
            window.planoLimiteConexoes = null;
            window.totalConexoesConta = null;
            window.limiteConexoesAtingido = false;
            
            hideLoading();
            
            // Sempre renderizar conexoes (inclui card de criar)
            renderConexoes();
            showConexoes();
            
            if (conexoesList.length > 0) {
                verificarTodasConexoes();
            }
            return;
        }
        
        console.log('=== MODO PRODUÇÃO ===');
        console.log('Buscando conexoes diretamente no Supabase...');
        
        // Buscar conexoes diretamente no Supabase
        if (!window.supabase) {
            throw new Error('Supabase nao está disponível');
        }

        const { data: conexoesData, error: conexoesError } = await window.supabase
            .from('SAAS_Conexões')
            .select('*')
            .eq('contaId', contaId)
            .order('created_at', { ascending: false });

        if (conexoesError) {
            console.error('Erro ao buscar conexoes no Supabase:', conexoesError);
            throw new Error(`Erro ao buscar conexoes: ${conexoesError.message}`);
        }

        console.log('Conexoes recebidas do Supabase:', conexoesData);

        let limiteConexoesAtingido = false;
        const totalLista = (conexoesData || []).length;
        const { data: planoData } = await window.supabase
            .from('vw_Contas_Com_Plano')
            .select('plano_qntConexoes, total_conexoes, plano_nome')
            .eq('id', contaId)
            .maybeSingle();
        let planoNome = planoData && planoData.plano_nome;
        let limiteRaw = planoData && (
            planoData.plano_qntConexoes ??
            planoData.planoQntConexoes
        );
        const { data: contaRow } = await window.supabase
            .from('SAAS_Contas')
            .select('plano, status')
            .eq('id', contaId)
            .maybeSingle();
        if (contaRow && contaRow.plano != null) {
            const { data: planoRow } = await window.supabase
                .from('SAAS_Planos')
                .select('"qntConexoes", nome, "apiNaoOficial", "liberarApiOficial"')
                .eq('id', contaRow.plano)
                .maybeSingle();
            if (planoRow) {
                window.planoApiNaoOficial = (planoRow.apiNaoOficial === 'uazapi') ? 'uazapi' : 'evolution';
                window.planoLiberarApiOficial = normalizarBooleanoApiOficial(
                    planoRow.liberarApiOficial ?? planoRow['liberarApiOficial']
                );
                if (!planoNome) planoNome = planoRow.nome;
                if (limiteRaw == null && contaRow.status === true) {
                    limiteRaw = planoRow.qntConexoes ?? planoRow['qntConexoes'];
                }
            }
        }
        window.usuarioPlanoFree = String(planoNome || '').trim().toLowerCase() === 'free';
        if (typeof aplicarVisibilidadeOpcaoApiOficialConexao === 'function') {
            aplicarVisibilidadeOpcaoApiOficialConexao();
        }
        window.planoLimiteConexoes = null;
        window.totalConexoesConta = totalLista;
        if (limiteRaw != null && String(limiteRaw).trim() !== '') {
            const limite = Number(limiteRaw);
            if (!Number.isNaN(limite) && limite >= 0) {
                window.planoLimiteConexoes = limite;
                limiteConexoesAtingido = totalLista >= limite;
            }
        }
        window.limiteConexoesAtingido = limiteConexoesAtingido;

        const conexoesValidas = (conexoesData || []).filter(conexaoTemDadosMinimos);

        console.log(`${conexoesValidas.length} de ${conexoesData?.length || 0} conexoes são válidas`);

        if (totalLista > conexoesValidas.length) {
            console.warn(
                `${totalLista - conexoesValidas.length} conexao(oes) no banco com dados incompletos (sem nome, instancia ou telefone)`
            );
        }

        // Mapear os campos para o formato esperado
        conexoesList = conexoesValidas.map(conexao => {
            const item = {
            nome: conexao.NomeConexao || conexao.nomeConexao || conexao.nome || 'Conexao sem nome',
            telefone: conexao.Telefone || conexao.telefone || 'Telefone nao disponível',
            instanceName: conexao.instanceName || conexao.instance_name || conexao.InstanceName || null,
            foto: conexao.FotoPerfil || conexao.foto || null,
            id: conexao.id,
            idConexao: conexao.idConexao || conexao.id,
            apikey: conexao.Apikey || conexao.apikey,
            Apikey: conexao.Apikey || conexao.apikey,
            provedorApi: (conexao.provedorApi || conexao.ProvedorApi || '').toString().trim().toLowerCase() || 'evolution',
            urlApi: conexao.urlApi || conexao.UrlApi || null,
            apiOficial: normalizarBooleanoApiOficial(conexao.apiOficial ?? conexao.ApiOficial) || !!(conexao.waba_id || conexao.wabaId),
            created_at: conexao.created_at || conexao.createdAt || null,
            metaPerfil: conexao.metaPerfil || null,
            metaDadosUpdatedAt: conexao.metaDadosUpdatedAt || null,
            metaVerifiedName: conexao.metaVerifiedName || null,
            waba_id: conexao.waba_id || conexao.wabaId || null,
            metaPhoneStatus: conexao.metaPhoneStatus || null,
            metaQualityRating: conexao.metaQualityRating || null,
            metaBusinessVerificationStatus: conexao.metaBusinessVerificationStatus || null,
            metaAccountReviewStatus: conexao.metaAccountReviewStatus || null,
            metaAccountEvent: conexao.metaAccountEvent || null,
            metaAccountUpdate: conexao.metaAccountUpdate || null,
            metaAccountUpdatedAt: conexao.metaAccountUpdatedAt || null,
            metaMessagingLimit: conexao.metaMessagingLimit || null,
            metaPagamento: conexao.metaPagamento || null,
            metaLinhaCredito: conexao.metaLinhaCredito || null,
            metaNameStatus: conexao.metaNameStatus || null,
            metaNewDisplayName: conexao.metaNewDisplayName || null,
            metaNewNameStatus: conexao.metaNewNameStatus || null
            };
            if (item.apiOficial) item.provedorApi = 'oficial';
            else if ((!item.provedorApi || item.provedorApi === 'evolution') &&
                String(item.instanceName || '').toLowerCase().startsWith('uazapi-')) {
                item.provedorApi = 'uazapi';
            }
            if (item.apiOficial) {
                var fotoMeta = obterFotoMetaPerfil(item);
                if (fotoMeta) item.foto = fotoMeta;
                var cacheDb = montarCacheMetaPerfilDaConexao(item);
                if (cacheDb) salvarMetaPerfilCache(item.id, cacheDb);
            }
            return item;
        });

        console.log('Conexoes processadas:', conexoesList);
        
        hideLoading();
        
        // Sempre renderizar conexoes (inclui card de criar)
        renderConexoes();
        showConexoes();
        
        if (conexoesList.length > 0) {
            verificarTodasConexoes();
        }

    } catch (error) {
        console.error('ERRO ao carregar conexoes:', error);
        hideLoading();
        showError('Erro ao carregar conexoes: ' + error.message);
    }
}

// Renderizar conexoes
function renderConexoes() {
    const grid = document.getElementById('conexoesGrid');
    const emptyState = document.getElementById('emptyState');
    const toolbar = document.getElementById('conexoesToolbar');

    grid.innerHTML = '';

    // Mostrar toolbar se há conexoes
    if (toolbar) {
        toolbar.style.display = conexoesList.length > 0 ? 'flex' : 'none';
    }

    // Adicionar cards das conexoes existentes
    conexoesList.forEach((conexao, index) => {
        const card = createConexaoCard(conexao, index);
        grid.appendChild(card);
    });

    // Card de criar / aviso de limite (compacto quando já há conexões na lista)
    const criarCard = document.createElement('div');
    const lim = window.limiteConexoesAtingido;
    const limiteCompacto = lim && conexoesList.length > 0;
    let criarCardClass = 'conexao-card conexao-card-criar';
    if (lim) criarCardClass += ' limite-atingido';
    if (limiteCompacto) criarCardClass += ' conexao-card-criar-limite-compact';
    criarCard.className = criarCardClass;
    criarCard.setAttribute('role', lim && !limiteCompacto ? 'button' : 'note');
    criarCard.setAttribute('tabindex', lim ? '-1' : '0');
    criarCard.title = lim ? 'Limite de conexoes do plano atingido' : '';
    criarCard.setAttribute('aria-disabled', lim ? 'true' : 'false');
    if (!lim) {
        criarCard.onclick = () => abrirModalCriarConexao();
    }
    const tTit = lim ? 'Limite atingido' : 'Conectar Whatsapp';
    const tDesc = lim
        ? (limiteCompacto
            ? 'Voce atingiu o maximo de conexoes permitido pelo seu plano.'
            : 'Voce atingiu o maximo de conexoes<br>permitido pelo seu plano')
        : 'Conecte seu WhatsApp através de QR code ou WhatsApp Oficial.';
    const iconLimite = `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path></svg>`;
    const iconAdicionar = `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"></path><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"></path></svg>`;
    criarCard.innerHTML = `
        <div class="conexao-card-criar-icon">
            ${lim ? iconLimite : iconAdicionar}
        </div>
        <div class="conexao-card-criar-title">${tTit}</div>
        <div class="conexao-card-criar-desc">${tDesc}</div>
    `;
    grid.appendChild(criarCard);

    // Garantir que o grid está visível
    grid.style.display = 'grid';

    // Garantir que o emptyState está escondido
    if (emptyState) {
        emptyState.style.display = 'none';
    }

    // Garantir visibilidade correta após re-render (evita cards ocultos por filtro antigo)
    document.querySelectorAll('#conexoesGrid .conexao-card:not(.conexao-card-criar)').forEach((card) => {
        card.style.removeProperty('display');
    });
    filtrarConexoes();

    // Atualizar KPIs
    updateKPIs();

    // Atualizar visibilidade do botao após renderizar
    setTimeout(() => {
        atualizarVisibilidadeBotaoExcluirDesconectadas();
    }, 100);
}

// Atualizar KPI cards
function updateKPIs() {
    const totalEl = document.getElementById('kpiTotal');
    const conectadasEl = document.getElementById('kpiConectadas');
    const desconectadasEl = document.getElementById('kpiDesconectadas');

    if (totalEl) totalEl.textContent = conexoesList.length;

    // Count based on current status badges
    let conectadas = 0;
    let desconectadas = 0;
    conexoesList.forEach((_, index) => {
        const statusEl = document.getElementById(`status-${index}`);
        if (statusEl) {
            if (statusEl.classList.contains('status-conectado')) conectadas++;
            else if (statusEl.classList.contains('status-desconectado')) desconectadas++;
        }
    });

    if (conectadasEl) conectadasEl.textContent = conectadas;
    if (desconectadasEl) desconectadasEl.textContent = desconectadas;
}

function setupToolbarSearch() {
    const wrap = document.getElementById('toolbarSearchWrap');
    const toggle = document.getElementById('toolbarSearchToggle');
    const field = document.getElementById('toolbarSearchField');
    const input = document.getElementById('toolbarSearchInput');
    const closeBtn = document.getElementById('toolbarSearchClose');
    if (!wrap || !toggle || !field || !input) return;

    function expandToolbarSearch() {
        wrap.classList.add('is-expanded');
        field.hidden = false;
        toggle.setAttribute('aria-expanded', 'true');
        requestAnimationFrame(() => input.focus());
    }

    function collapseToolbarSearch(options = {}) {
        const { clear = false, force = false } = options;
        if (clear) {
            input.value = '';
            filtrarConexoes();
        }
        if (!force && input.value.trim()) return;

        wrap.classList.remove('is-expanded');
        field.hidden = true;
        toggle.setAttribute('aria-expanded', 'false');
    }

    toggle.addEventListener('click', expandToolbarSearch);

    if (closeBtn) {
        closeBtn.addEventListener('click', () => collapseToolbarSearch({ clear: true, force: true }));
    }

    input.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            e.preventDefault();
            collapseToolbarSearch({ clear: true, force: true });
            toggle.focus();
        }
    });

    document.addEventListener('mousedown', (e) => {
        if (!wrap.classList.contains('is-expanded')) return;
        if (wrap.contains(e.target)) return;
        collapseToolbarSearch();
    });

    input.addEventListener('blur', () => {
        setTimeout(() => {
            if (!wrap.classList.contains('is-expanded')) return;
            if (wrap.contains(document.activeElement)) return;
            collapseToolbarSearch();
        }, 120);
    });
}

// Filtrar conexoes via toolbar
function filtrarConexoes() {
    const searchTerm = (document.getElementById('toolbarSearchInput')?.value || '').trim().toLowerCase();
    const filterValue = document.getElementById('toolbarFilterSelect')?.value || 'todas';

    const cards = document.querySelectorAll('#conexoesGrid .conexao-card:not(.conexao-card-criar)');
    cards.forEach((card) => {
        const indexRaw = card.getAttribute('data-card-index');
        if (indexRaw == null || indexRaw === '') return;
        const index = parseInt(indexRaw, 10);
        if (Number.isNaN(index)) return;

        const conexao = conexoesList[index];
        if (!conexao) {
            card.style.display = 'none';
            return;
        }

        const nome = (conexao.nome || '').toLowerCase();
        const telefone = (conexao.telefone || '').toLowerCase();
        const instance = (conexao.instanceName || '').toLowerCase();
        const matchesSearch = !searchTerm ||
            nome.includes(searchTerm) ||
            telefone.includes(searchTerm) ||
            instance.includes(searchTerm);

        const statusEl = document.getElementById(`status-${index}`);
        let matchesFilter = true;
        if (filterValue === 'conectadas') {
            matchesFilter = !!(statusEl && statusEl.classList.contains('status-conectado'));
        } else if (filterValue === 'desconectadas') {
            matchesFilter = !!(statusEl && (
                statusEl.classList.contains('status-desconectado') ||
                statusEl.classList.contains('status-verificando')
            ));
        }

        card.style.display = (matchesSearch && matchesFilter) ? '' : 'none';
    });
}

// Criar card de conexao
function createConexaoCard(conexao, index) {
    const ehApiOficial = isConexaoApiOficial(conexao);
    const card = document.createElement('div');
    card.className = 'conexao-card' + (ehApiOficial ? ' conexao-card-api-oficial' : '');
    card.setAttribute('data-card-index', String(index));

    // Validar dados da conexao
    const nomeSeguro = (conexao.nome && typeof conexao.nome === 'string') ? conexao.nome : 'Conexao sem nome';
    const telefoneSeguro = (conexao.telefone && typeof conexao.telefone === 'string') ? conexao.telefone : 'Telefone nao disponível';
    const instanceNameSeguro = (conexao.instanceName && typeof conexao.instanceName === 'string') ? conexao.instanceName : '';
    const instanceNameAttr = escapeHtmlAttr(instanceNameSeguro);
    const photoElement = htmlFotoCard(obterFotoExibicaoConexao(conexao));

    // Format date if available
    const createdAt = conexao.created_at || conexao.createdAt;
    let dateStr = '';
    if (createdAt) {
        try {
            const d = new Date(createdAt);
            dateStr = d.toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit', year: 'numeric' });
        } catch(e) { dateStr = ''; }
    }

    const configBtnSvg = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <circle cx="12" cy="12" r="3"></circle>
                    <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"></path>
                </svg>`;

    const statusInicialHtml = ehApiOficial
        ? `<div class="status-badge status-conectado" id="status-${index}">
                <span class="status-dot">
                    <span class="status-dot-ping"></span>
                    <span class="status-dot-core"></span>
                </span>
                Conectado
            </div>`
        : `<div class="status-badge status-verificando" id="status-${index}">
                <span class="status-dot">
                    <span class="status-dot-ping"></span>
                    <span class="status-dot-core"></span>
                </span>
                Verificando...
            </div>`;
    const indicatorClass = ehApiOficial ? 'card-indicator' : 'card-indicator checking';
    const metaLogoUrl = 'https://upload.wikimedia.org/wikipedia/commons/0/05/Meta_Platforms_Inc._logo_%28cropped%29.svg';
    const apiOficialTagHtml = ehApiOficial ? `
        <span class="conexao-api-oficial-tag" title="WhatsApp Business API Oficial (Meta)">
            <img class="meta-logo-img" src="${metaLogoUrl}" alt="" width="18" height="12">
            API Oficial
        </span>` : '';

    const acoesHtml = ehApiOficial ? `
            <button class="btn-verificar" onclick="abrirModalMetaCustos(${index})" title="Custos das mensagens (Meta)">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M20 12V8H6a2 2 0 0 1 0-4h12v4"></path>
                    <path d="M4 6v12a2 2 0 0 0 2 2h14v-4"></path>
                    <path d="M18 12a2 2 0 0 0 0 4h4v-4z"></path>
                </svg>
                Custos
            </button>
            <button class="btn-config-conexao" onclick="abrirModalConfigConexao('${instanceNameAttr}', ${index})" title="Configuracoes">
                ${configBtnSvg}
            </button>` : (instanceNameSeguro ? `
            <button class="btn-verificar" onclick="verificarConexao('${instanceNameAttr}', ${index})" id="btn-verificar-${index}">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <polyline points="23,4 23,10 17,10"></polyline>
                    <polyline points="1,20 1,14 7,14"></polyline>
                    <path d="M20.49 9A9 9 0 0 0 5.64 5.64L1 10m22 4l-4.64 4.36A9 9 0 0 1 3.51 15"></path>
                </svg>
                Verificar
            </button>
            <button class="btn-qrcode" onclick="gerarQRCode('${instanceNameAttr}', ${index})" id="btn-qrcode-${index}" style="display: none;">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <rect x="3" y="3" width="7" height="7"></rect>
                    <rect x="14" y="3" width="7" height="7"></rect>
                    <rect x="3" y="14" width="7" height="7"></rect>
                    <rect x="14" y="14" width="7" height="7"></rect>
                </svg>
                Conectar
            </button>
            <button class="btn-config-conexao" onclick="abrirModalConfigConexao('${instanceNameAttr}', ${index})" title="Configuracoes">
                ${configBtnSvg}
            </button>` : `
            <button class="btn-config-conexao" title="Configuracoes" disabled>
                ${configBtnSvg}
            </button>`);

    card.innerHTML = `
        <div class="${indicatorClass}" id="indicator-${index}"></div>
        ${apiOficialTagHtml}
        <div class="conexao-header">
            ${photoElement}
            <div class="conexao-info">
                <h3>${escapeHtmlText(nomeSeguro)}</h3>
                <div class="telefone">${escapeHtmlText(telefoneSeguro)}</div>
            </div>
        </div>
        <div class="card-status-area">
            ${statusInicialHtml}
        </div>
        ${dateStr ? `<div class="card-date-info"><div class="card-date-badge"><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg> Criada em ${dateStr}</div></div>` : ''}
        <div class="conexao-actions">
            ${acoesHtml}
        </div>
    `;

    ligarFallbackFotoCard(card.querySelector('img.profile-photo'));
    return card;
}

// Verificar todas as conexoes em paralelo
async function verificarTodasConexoes() {
    console.log('🚀 Iniciando verificação paralela de todas as conexoes...');

    conexoesList.forEach((conexao, index) => {
        if (isConexaoApiOficial(conexao)) {
            marcarConexaoApiOficialConectada(index);
            return;
        }
        const statusEl = document.getElementById(`status-${index}`);
        if (statusEl) {
            statusEl.textContent = 'Verificando...';
            statusEl.className = 'status-badge status-verificando';
        }
    });

    const conexoesEvolution = conexoesList.filter(function (conexao) {
        return conexao.instanceName && !isConexaoApiOficial(conexao);
    });
    if (conexoesEvolution.length === 0) {
        console.log('⚠️ Nenhuma conexao Evolution para verificar');
        updateKPIs();
        filtrarConexoes();
        atualizarVisibilidadeBotaoExcluirDesconectadas();
        return;
    }

    // Criar array de promessas para verificação paralela com timeout
    const verificacoes = conexoesEvolution.map((conexao) => {
        const originalIndex = conexoesList.findIndex(c => c.instanceName === conexao.instanceName);
        return verificarConexaoComTimeout(conexao.instanceName, originalIndex, true);
    });
    
    // Executar todas as verificações em paralelo
    try {
        const resultados = await Promise.allSettled(verificacoes);
        console.log('✅ Todas as verificações de conexao concluídas em paralelo');
        
        // Contar sucessos e falhas
        const sucessos = resultados.filter(r => r.status === 'fulfilled').length;
        const falhas = resultados.filter(r => r.status === 'rejected').length;
        
        console.log(`📊 Resultados: ${sucessos} sucessos, ${falhas} falhas`);
        
        // Atualizar KPIs e visibilidade do botao de excluir desconectadas
        updateKPIs();
        filtrarConexoes();
        atualizarVisibilidadeBotaoExcluirDesconectadas();

    } catch (error) {
        console.error('❌ Erro durante verificação paralela:', error);
        

    }
}

// Verificar conexao individual com timeout
async function verificarConexaoComTimeout(instanceName, index, silent = false) {
    const conexao = conexoesList[index];
    // A UazAPI pode levar mais que 10s para consultar o WhatsApp. O próprio
    // cliente oficial trabalha com uma janela de 30s para essas chamadas.
    const timeout = isConexaoUazapi(conexao) ? 30000 : 10000;
    const controller = new AbortController();
    let expirou = false;
    const timeoutId = setTimeout(() => {
        expirou = true;
        controller.abort();
    }, timeout);

    try {
        return await verificarConexao(instanceName, index, silent, controller.signal);
    } catch (error) {
        console.error(`❌ Timeout ou erro na conexao ${instanceName}:`, error.message);

        // Atualizar status para erro
        const statusEl = document.getElementById(`status-${index}`);
        if (statusEl) {
            statusEl.textContent = expirou ? 'Timeout' : 'Erro';
            statusEl.className = 'status-badge status-desconectado';
        }
        updateKPIs();
        filtrarConexoes();

        throw error;
    } finally {
        clearTimeout(timeoutId);
    }
}

// Verificar conexao individual
async function verificarConexao(instanceName, index, silent = false, requestSignal) {
    const statusEl = document.getElementById(`status-${index}`);
    const btnVerificar = document.getElementById(`btn-verificar-${index}`);
    const btnQrcode = document.getElementById(`btn-qrcode-${index}`);
    const conexaoAtual = conexoesList[index];

    if (isConexaoApiOficial(conexaoAtual)) {
        marcarConexaoApiOficialConectada(index);
        updateKPIs();
        filtrarConexoes();
        if (!silent) {
            atualizarVisibilidadeBotaoExcluirDesconectadas();
        }
        return;
    }

    // Validar instanceName
    if (!instanceName || instanceName === 'instance_indefinida') {
        console.error('InstanceName inválido para verificação:', instanceName);
        if (statusEl) {
            statusEl.textContent = 'Erro';
            statusEl.className = 'status-badge status-desconectado';
        }
        if (btnQrcode) {
            btnQrcode.style.display = 'none';
        }
        return;
    }

    if (!silent && statusEl && btnVerificar) {
        statusEl.textContent = 'Verificando...';
        statusEl.className = 'status-badge status-verificando';
        btnVerificar.disabled = true;
    }

    try {
        const conexao = conexoesList[index];
        const data = await obterStatusConexaoApi(conexao, instanceName, requestSignal);
        console.log(`Status da conexao ${instanceName}:`, data);

        if (conexaoEstaConectada(data)) {
            // Conectado
            if (statusEl) {
                statusEl.textContent = 'Conectado';
                statusEl.className = 'status-badge status-conectado';
            }
            if (btnQrcode) {
                btnQrcode.style.display = 'none';
            }
            
            // Salvar foto do perfil apenas quando clicar no botao Verificar (nao em verificações automaticas)
            if (!silent) {
                atualizarTelefoneEFotoAposConectar(instanceName, index);
            }
        } else {
            // Desconectado
            if (statusEl) {
                statusEl.textContent = 'Desconectado';
                statusEl.className = 'status-badge status-desconectado';
            }
            if (btnQrcode) {
                btnQrcode.style.display = 'block';
            }
        }

        // Atualizar KPIs e visibilidade do botao de excluir desconectadas
        updateKPIs();
        filtrarConexoes();
        if (!silent) {
            atualizarVisibilidadeBotaoExcluirDesconectadas();
        }

    } catch (error) {
        console.error('Erro ao verificar conexao:', error);
        if (error && error.name === 'AbortError') {
            throw error;
        }
        if (statusEl) {
            statusEl.textContent = 'Erro';
            statusEl.className = 'status-badge status-desconectado';
        }
        if (btnQrcode) {
            btnQrcode.style.display = 'block';
        }
        updateKPIs();
        filtrarConexoes();
    } finally {
        if (btnVerificar) {
            btnVerificar.disabled = false;
        }
    }
}

// Gerar QR Code
async function gerarQRCode(instanceName, index) {
    if (isConexaoApiOficial(conexoesList[index])) {
        return;
    }
    const btnQrcode = document.getElementById(`btn-qrcode-${index}`);
    
    // Salvar texto original do botao
    const textoOriginal = btnQrcode.innerHTML;
    
    try {
        console.log('Gerando QR Code para:', instanceName);
        
        // Alterar texto do botao para "Gerando..."
        btnQrcode.innerHTML = `
            <svg style="animation: spin 1s linear infinite;" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <circle cx="12" cy="12" r="10"/>
                <path d="M16 12a4 4 0 0 0-8 0"/>
            </svg>
            Gerando...
        `;
        btnQrcode.disabled = true;

        const qrBase64 = await buscarQRCodeEvolution(instanceName, index);
        mostrarQRModal(qrBase64, instanceName, index);

    } catch (error) {
        console.error('Erro ao gerar QR Code:', error);
        if (error.instanceNotFound) {
            await excluirConexaoConfirmado(instanceName, index, true);
            showError('A instância nao existe mais. A conexao foi removida. Crie uma nova conexao para conectar o WhatsApp.');
            abrirModalCriarConexao();
            return;
        }
        showError('Erro ao gerar QR Code: ' + error.message);
    } finally {
        // Restaurar texto original do botao
        btnQrcode.innerHTML = textoOriginal;
        btnQrcode.disabled = false;
    }
}

// Mostrar modal do QR Code
function mostrarQRModal(qrCodeBase64, instanceName, index) {
    const modal = document.getElementById('qrModal');
    const qrImage = document.getElementById('qrImage');
    const timerEl = document.getElementById('qrTimer');
    
    qrImage.src = qrCodeBase64;
    modal.classList.add('show');
    
    currentReconnectInstance = { instanceName, index };
    
    // Iniciar timer
    let timeLeft = 29;
    timerEl.textContent = `Expira em ${timeLeft} segundos`;
    
    qrTimer = setInterval(() => {
        timeLeft--;
        timerEl.textContent = `Expira em ${timeLeft} segundos`;
        
        if (timeLeft <= 0) {
            clearInterval(qrTimer);
            qrTimer = null;
            timerEl.textContent = 'QR Code expirado';
            // Parar verificação quando QR expirar
            if (connectionChecker) {
                clearInterval(connectionChecker);
                connectionChecker = null;
            }
        }
    }, 1000);
    
    // Verificar conexao a cada 5 segundos
    connectionChecker = setInterval(async () => {
        console.log(`🔄 Verificando conexao ${instanceName}...`);
        const isConnected = await verificarConexaoSilenciosa(instanceName);
        if (isConnected) {
            // Encontrar o nome da conexao
            const conexao = conexoesList.find(c => c.instanceName === instanceName);
            const nomeConexao = conexao ? conexao.nome : instanceName;
            console.log(`✅ Conexao "${nomeConexao}" estabelecida!`);
            fecharQRModal();
            fecharModalCriarConexao();
            showSuccess('WhatsApp conectado com sucesso!');
            await atualizarTelefoneEFotoAposConectar(instanceName, index);
            verificarConexao(instanceName, index);
        }
    }, 5000);
    
    console.log(`🔄 Iniciado verificação para ${instanceName} (a cada 5s)`);
}

// Verificar conexao silenciosa (para o modal)
async function verificarConexaoSilenciosa(instanceName) {
    try {
        const conexao = conexoesList.find(c => c.instanceName === instanceName)
            || (configConexaoModalIndex != null ? conexoesList[configConexaoModalIndex] : null);
        if (isConexaoApiOficial(conexao)) {
            return true;
        }
        const data = await obterStatusConexaoApi(conexao, instanceName);
        const isConnected = conexaoEstaConectada(data);
        console.log(`🔍 Status silencioso ${instanceName}: ${isConnected ? 'Conectado' : 'Desconectado'}`);
        return isConnected;
    } catch (error) {
        console.error(`❌ Erro na verificação silenciosa ${instanceName}:`, error);
        return false;
    }
}

// Fechar modal do QR Code
function fecharQRModal() {
    console.log('🔒 Fechando modal do QR Code...');
    
    const modal = document.getElementById('qrModal');
    modal.classList.remove('show');
    
    if (qrTimer) {
        console.log('⏹️ Parando timer do QR Code...');
        clearInterval(qrTimer);
        qrTimer = null;
    }
    
    if (connectionChecker) {
        console.log('⏹️ Parando verificação de conexao...');
        clearInterval(connectionChecker);
        connectionChecker = null;
    }
    
    console.log('✅ Modal fechado e verificações paradas');
}

// Excluir conexao
async function excluirConexao(instanceName, index) {
    // Usar modal de confirmação personalizado
    mostrarModalConfirmacaoExclusao(instanceName, index);
}

// Mostrar modal de confirmação para exclusão de conexao
function mostrarModalConfirmacaoExclusao(instanceName, index) {
    const modal = document.getElementById('confirmModal');
    const messageEl = document.getElementById('confirmMessage');
    const detailsEl = document.getElementById('confirmDetails');
    
    // Encontrar o nome da conexao
    const conexao = conexoesList.find(c => c.instanceName === instanceName);
    const nomeConexao = conexao ? conexao.nome : instanceName;
    
    if (!modal || !messageEl) {
        // Fallback para confirm se modal nao existir
        showConfirmDialog(`Ao excluir a conexão "${nomeConexao}", todas as conversas e disparos vinculados a essa conexão serão excluídos também. Deseja continuar?`).then((confirmou) => {
            if (confirmou) excluirConexaoConfirmado(instanceName, index);
        });
        return;
    }

    const nomeEscapado = String(nomeConexao)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');

    messageEl.innerHTML = `
        <div style="
            display: inline-block;
            background: #fee2e2;
            border: 1px solid #ef4444;
            color: #b91c1c;
            border-radius: 8px;
            padding: 10px 14px;
            font-weight: 600;
            margin-bottom: 4px;
        ">${nomeEscapado}</div>
    `;
    detailsEl.innerHTML = `
        <p style="margin: 0;">Ao excluir essa conexão, todas as conversas e disparos vinculados a essa conexão serão excluídos também.</p>
        <p style="color: #ff6b6b; font-size: 0.9rem; margin-top: 10px;">⚠️ Esta ação não pode ser desfeita.</p>
    `;

    const btnConfirm = document.getElementById('btnConfirmDelete');
    if (btnConfirm) {
        btnConfirm.innerHTML = 'Confirmar';
    }
    
    // Armazenar dados para confirmação (exclusão única)
    modal.dataset.instanceName = instanceName;
    modal.dataset.index = index;
    modal.dataset.conexoesDesconectadas = '';
    
    // Mostrar modal
    modal.classList.add('show');
}

// Confirmar exclusão (chamado pelo botao do modal)
function confirmarExclusaoModal() {
    const modal = document.getElementById('confirmModal');
    const conexoesDesconectadas = modal.dataset.conexoesDesconectadas;
    if (conexoesDesconectadas && conexoesDesconectadas.length > 0) {
        confirmarExclusaoDesconectadas();
        return;
    }
    confirmarExclusaoConexao();
}

async function confirmarExclusaoConexao() {
    const modal = document.getElementById('confirmModal');
    const instanceName = modal.dataset.instanceName;
    const index = modal.dataset.index;
    
    if (!instanceName) {
        showError('Erro: dados da conexao nao encontrados');
        return;
    }
    
    await excluirConexaoConfirmado(instanceName, index);
    fecharModalConfirmacao();
}

// Função original de exclusão (renomeada). silent=true nao exibe toast de sucesso.
async function excluirInstanciaEvolution(instanceName, apikey) {
    const response = await (async () => {
        const cxDel = (typeof obterConexaoParaExclusao === 'function' ? obterConexaoParaExclusao(instanceName) : null) || { Apikey: apikey, apikey };
        if (isConexaoUazapi(cxDel) && window.HubLabelApi) {
            return window.HubLabelApi.deleteInstance({ ...cxDel, Apikey: apikey, apikey }, instanceName);
        }
        return fetch(`__HUB_EVOLUTION_URL__/instance/delete/${encodeURIComponent(instanceName)}`, {
            method: 'DELETE',
            headers: { 'apikey': apikey }
        });
    })();
    console.log('Status da resposta de exclusão (Evolution):', response.status);
    if (!response.ok && response.status !== 404) {
        const errText = await response.text();
        let errMsg = `Erro ${response.status}: ${response.statusText}`;
        try {
            const errJson = JSON.parse(errText);
            if (errJson && (errJson.message || errJson.erro)) errMsg = errJson.message || errJson.erro;
        } catch (_) {}
        console.warn('Evolution retornou erro na exclusão (registro já removido do banco):', errMsg);
    } else if (response.status === 404) {
        console.log('Instância nao encontrada na Evolution (404).');
    }
}

async function excluirConexaoConfirmado(instanceName, index, silent) {

    try {
        const conexao = obterConexaoParaExclusao(instanceName, index);
        if (!conexao) {
            showError('Conexao nao encontrada para exclusao.');
            return;
        }
        const nomeConexao = conexao.nome || instanceName;
        console.log('Excluindo conexao:', nomeConexao);

        const ehApiOficial = isConexaoApiOficial(conexao);
        let apikey = null;

        if (!ehApiOficial) {
            apikey = conexao.apikey || conexao.Apikey;
            if (!apikey) {
                showError('Conexao sem apikey. Nao é possível excluir.');
                return;
            }
        }

        // 1. Excluir no Supabase primeiro (se falhar, nao remove na Evolution)
        if (window.supabase && conexao.id) {
            const { error: deleteError } = await window.supabase
                .from('SAAS_Conexões')
                .delete()
                .eq('id', conexao.id);

            if (deleteError) {
                console.error('Erro ao excluir conexao no Supabase:', deleteError);
                showError('Falha ao excluir conexao no banco: ' + deleteError.message);
                await carregarConexoes();
                return;
            }
        } else if (!ehApiOficial) {
            showError('Conexao sem registro no banco. Nao é possível excluir.');
            return;
        }

        // 2. Evolution só após Supabase OK (conexões não API Oficial)
        if (!ehApiOficial && apikey) {
            await excluirInstanciaEvolution(instanceName, apikey);
        } else if (ehApiOficial) {
            console.log('Conexao API Oficial: exclusão apenas no banco (sem Evolution/apikey).');
        }

        // Remover da lista local e atualizar UI
        conexoesList.splice(index, 1);
        if (typeof window.totalConexoesConta === 'number') {
            window.totalConexoesConta = Math.max(0, window.totalConexoesConta - 1);
        }
        sincronizarLimiteConexoesAtingido();
        renderConexoes();
        if (conexoesList.length > 0) {
            verificarTodasConexoes();
        }
        if (!silent) {
            showSuccess('Conexao excluída com sucesso!');
        }

    } catch (error) {
        console.error('Erro ao excluir conexao:', error);
        showError('Erro ao excluir conexao: ' + error.message);
    }
}

// Atualizar visibilidade do botao de excluir conexoes desconectadas
function atualizarVisibilidadeBotaoExcluirDesconectadas() {
    const btnDelete = document.getElementById('btnDeleteDisconnected');
    if (!btnDelete) return;

    // Verificar se há conexoes desconectadas
    let temDesconectadas = false;
    for (let i = 0; i < conexoesList.length; i++) {
        const statusEl = document.getElementById(`status-${i}`);
        if (statusEl && statusEl.textContent === 'Desconectado') {
            temDesconectadas = true;
            break;
        }
    }

    // Mostrar/ocultar botao baseado na presença de conexoes desconectadas
    if (temDesconectadas) {
        btnDelete.style.display = 'flex';
        console.log('🔴 Mostrando botao de excluir conexoes desconectadas');
    } else {
        btnDelete.style.display = 'none';
        console.log('🟢 Ocultando botao de excluir conexoes desconectadas');
    }
}

// ========== Modal Configuracoes da Conexao ==========
let configConexaoModalIndex = null;
let configConexaoModalInstanceName = null;

function formatarTelefoneExibicao(telefone) {
    if (!telefone || typeof telefone !== 'string') return '—';
    const t = telefone.trim();
    if (!t || t === 'Telefone nao disponível' || t === 'Telefone não disponível') return '—';
    const digits = t.replace(/\D/g, '');
    if (digits.length === 13 && digits.startsWith('55')) {
        return `+${digits.slice(0, 2)} (${digits.slice(2, 4)}) ${digits.slice(4, 9)}-${digits.slice(9)}`;
    }
    if (digits.length === 11) {
        return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7)}`;
    }
    return t;
}

function preencherAvatarModalConfig(conexao) {
    const avatarEl = document.getElementById('configModalAvatar');
    if (!avatarEl) return;
    const foto = conexao?.foto;
    if (isFotoPerfilValida(foto)) {
        avatarEl.innerHTML = `<img src="${escapeHtmlAttr(foto.trim())}" alt="">`;
    } else {
        avatarEl.innerHTML = `<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="5" y="2" width="14" height="20" rx="2" ry="2"></rect><line x1="12" y1="18" x2="12.01" y2="18"></line></svg>`;
    }
}

function definirStatusModalConfig(texto, classe) {
    const statusEl = document.getElementById('configConexaoStatus');
    if (!statusEl) return;
    statusEl.className = `config-modal-status ${classe}`;
    statusEl.innerHTML = `<span class="status-dot"></span>${escapeHtmlText(texto)}`;
}

function atualizarUIModalConfig(estado) {
    const modal = document.getElementById('configConexaoModal');
    const hero = document.getElementById('configModalHero');
    const hint = document.getElementById('configModalHint');
    const btnQR = document.getElementById('configBtnGerarQR');
    const btnDesconectar = document.getElementById('configBtnDesconectar');
    if (!modal) return;

    modal.classList.remove('is-loading', 'is-connected', 'is-disconnected');
    hero?.classList.remove('is-connected', 'is-disconnected');

    if (estado === 'loading') {
        modal.classList.add('is-loading');
        definirStatusModalConfig('Verificando...', 'status-verificando');
        if (hint) hint.textContent = 'Aguarde enquanto verificamos o status da conexão.';
        if (btnQR) btnQR.hidden = true;
        if (btnDesconectar) btnDesconectar.hidden = true;
        return;
    }

    if (estado === 'connected') {
        modal.classList.add('is-connected');
        hero?.classList.add('is-connected');
        definirStatusModalConfig('Conectado', 'status-conectado');
        if (hint) hint.textContent = 'WhatsApp ativo. Você pode enviar mensagens normalmente.';
        if (btnQR) btnQR.hidden = true;
        if (btnDesconectar) {
            btnDesconectar.hidden = false;
            btnDesconectar.disabled = false;
        }
        return;
    }

    modal.classList.add('is-disconnected');
    hero?.classList.add('is-disconnected');
    definirStatusModalConfig('Desconectado', 'status-desconectado');
    if (hint) hint.textContent = 'Escaneie o QR Code no celular para vincular este aparelho.';
    if (btnQR) btnQR.hidden = false;
    if (btnDesconectar) btnDesconectar.hidden = true;
}

function abrirModalConfigConexao(instanceName, index) {
    const conexao = conexoesList[index];
    if (!conexao) return;
    if (isConexaoApiOficial(conexao)) {
        abrirModalMetaPerfil(index);
        return;
    }
    configConexaoModalIndex = index;
    configConexaoModalInstanceName = instanceName;

    document.getElementById('configConexaoNome').textContent = conexao.nome || 'Conexão sem nome';
    document.getElementById('configConexaoTelefone').textContent = formatarTelefoneExibicao(conexao.telefone);
    const instanciaEl = document.getElementById('configConexaoInstancia');
    if (instanciaEl) {
        instanciaEl.textContent = instanceName || conexao.instanceName || '—';
    }
    preencherAvatarModalConfig(conexao);
    atualizarUIModalConfig('loading');

    const modal = document.getElementById('configConexaoModal');
    modal.classList.add('show');
    document.body.style.overflow = 'hidden';

    carregarInfoModalConfigConexao(instanceName);
}

async function carregarInfoModalConfigConexao(instanceName) {
    const conexao = configConexaoModalIndex != null ? conexoesList[configConexaoModalIndex] : null;
    if (isConexaoApiOficial(conexao)) {
        atualizarUIModalConfig('connected');
        const hint = document.getElementById('configModalHint');
        const btnQR = document.getElementById('configBtnGerarQR');
        const btnDesconectar = document.getElementById('configBtnDesconectar');
        if (hint) hint.textContent = 'WhatsApp Oficial (Meta) ativo via API.';
        if (btnQR) btnQR.hidden = true;
        if (btnDesconectar) btnDesconectar.hidden = true;
        return;
    }
    const isConnected = await verificarConexaoSilenciosa(instanceName);
    if (configConexaoModalInstanceName !== instanceName) return;
    atualizarUIModalConfig(isConnected ? 'connected' : 'disconnected');
}

function fecharModalConfigConexao() {
    const modal = document.getElementById('configConexaoModal');
    if (modal) {
        modal.classList.remove('show', 'is-loading', 'is-connected', 'is-disconnected');
    }
    document.body.style.overflow = '';
    configConexaoModalIndex = null;
    configConexaoModalInstanceName = null;
}

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && document.getElementById('metaPerfilModal')?.classList.contains('show')) {
        fecharModalMetaPerfil();
        return;
    }
    if (e.key === 'Escape' && document.getElementById('configConexaoModal')?.classList.contains('show')) {
        fecharModalConfigConexao();
    }
});

function excluirConexaoNoModalConfig() {
    if (configConexaoModalInstanceName == null || configConexaoModalIndex == null) return;
    const instanceName = configConexaoModalInstanceName;
    const index = configConexaoModalIndex;
    fecharModalConfigConexao();
    mostrarModalConfirmacaoExclusao(instanceName, index);
}

function gerarQRNoModalConfig() {
    if (configConexaoModalInstanceName == null || configConexaoModalIndex == null) return;
    fecharModalConfigConexao();
    gerarQRCode(configConexaoModalInstanceName, configConexaoModalIndex);
}

// ========== Modal Perfil API Oficial (Meta) ==========
let metaPerfilModalIndex = null;
let metaPerfilOriginal = null;
let metaPerfilPendingPhoto = null;
let metaPerfilVerticalAlterado = false;
let metaDisplayNameEditando = false;
let metaPerfilCache = {};

var META_PERFIL_SUPABASE_SELECT =
    'id, "NomeConexao", "Telefone", "FotoPerfil", "metaPerfil", "metaDadosUpdatedAt", "metaVerifiedName", waba_id, ' +
    '"metaPhoneStatus", "metaQualityRating", "metaBusinessVerificationStatus", "metaAccountReviewStatus", "metaMessagingLimit", "metaPagamento", ' +
    '"metaNameStatus", "metaNewDisplayName", "metaNewNameStatus", "metaPrimaryFundingId", ' +
    '"metaWabaStatus", "metaWabaName", "metaWabaCurrency", "metaWabaTimezoneId", ' +
    '"metaAccountEvent", "metaAccountUpdate", "metaAccountUpdatedAt"';

function rowSupabaseParaObjetoConexaoMeta(data) {
    return {
        id: data.id,
        nome: data.NomeConexao,
        telefone: data.Telefone,
        foto: obterFotoMetaPerfil({ metaPerfil: data.metaPerfil }) || data.FotoPerfil,
        metaPerfil: data.metaPerfil,
        metaDadosUpdatedAt: data.metaDadosUpdatedAt,
        metaVerifiedName: data.metaVerifiedName,
        waba_id: data.waba_id,
        metaPhoneStatus: data.metaPhoneStatus,
        metaQualityRating: data.metaQualityRating,
        metaBusinessVerificationStatus: data.metaBusinessVerificationStatus,
        metaAccountReviewStatus: data.metaAccountReviewStatus,
        metaAccountEvent: data.metaAccountEvent,
        metaAccountUpdate: data.metaAccountUpdate,
        metaAccountUpdatedAt: data.metaAccountUpdatedAt,
        metaMessagingLimit: data.metaMessagingLimit,
        metaPagamento: data.metaPagamento,
        metaNameStatus: data.metaNameStatus,
        metaNewDisplayName: data.metaNewDisplayName,
        metaNewNameStatus: data.metaNewNameStatus,
        metaPrimaryFundingId: data.metaPrimaryFundingId,
        metaWabaStatus: data.metaWabaStatus,
        metaWabaName: data.metaWabaName,
        metaWabaCurrency: data.metaWabaCurrency,
        metaWabaTimezoneId: data.metaWabaTimezoneId
    };
}

function sincronizarConexaoListComRowMetaSupabase(data) {
    if (!data || data.id == null) return -1;
    var idx = conexoesList.findIndex(function (c) { return c.id === data.id; });
    if (idx < 0) return -1;
    var mapped = rowSupabaseParaObjetoConexaoMeta(data);
    Object.keys(mapped).forEach(function (key) {
        if (key === 'id') return;
        if (mapped[key] !== undefined) {
            conexoesList[idx][key] = mapped[key];
        }
    });
    aplicarTelefoneFotoNoCard(idx, conexoesList[idx].telefone, obterFotoExibicaoConexao(conexoesList[idx]));
    return idx;
}

async function recarregarMetaPerfilModalDoSupabase(conexaoId, options) {
    options = options || {};
    var dataDb = await buscarMetaPerfilDoSupabase(conexaoId);
    if (!dataDb) return null;
    if (metaPerfilModalIndex == null) return dataDb;
    var conexao = conexoesList[metaPerfilModalIndex];
    if (!conexao || conexao.id !== conexaoId) return dataDb;

    atualizarAlertaPagamentoMeta(conexao);

    var atualizarFormulario = options.atualizarFormulario;
    if (atualizarFormulario === undefined) {
        atualizarFormulario = !usuarioEditouFormularioMetaPerfil();
    }

    preencherModalMetaPerfil(dataDb, { atualizarFormulario: atualizarFormulario });
    return dataDb;
}

function salvarMetaPerfilCache(conexaoId, data) {
    if (conexaoId && data) metaPerfilCache[conexaoId] = data;
}

function temMetaPerfilCache(conexaoId) {
    var cached = metaPerfilCache[conexaoId];
    return !!(cached && (cached.dados || cached.perfil));
}

function extrairTierMetaDb(conexao) {
    conexao = conexao || {};
    return String(
        conexao.metaMessagingLimit ||
        conexao.metaLimiteMensagens ||
        conexao.metaLimiteMensagensLabel ||
        ''
    ).trim();
}

function extrairLinhaCreditoMetaDb(conexao) {
    conexao = conexao || {};
    var valor = String(
        conexao.metaLinhaCredito ||
        conexao.metaLinhaCreditoLabel ||
        conexao.linhaCredito ||
        ''
    ).trim();
    if (valor) return valor;

    var pag = parseMetaPagamentoArray(conexao);
    if (!pag.length) return '';
    var cfg = pag[pag.length - 1];
    if (cfg && typeof cfg === 'object') {
        return String(
            cfg.credit_line_status ||
            cfg.creditLineStatus ||
            cfg.status ||
            ''
        ).trim();
    }
    return '';
}

function parseMetaPagamentoArray(conexao) {
    var pag = conexao && conexao.metaPagamento;
    if (!pag) return [];
    if (typeof pag === 'string') {
        try { pag = JSON.parse(pag); } catch (e) { return []; }
    }
    return Array.isArray(pag) ? pag : [];
}

function metaPagamentoPrecisaConfigurar(conexao) {
    conexao = conexao || {};
    var arr = parseMetaPagamentoArray(conexao);
    if (!arr.length) return true;

    var linha = extrairLinhaCreditoMetaDb(conexao);
    if (!linha) return true;

    var chave = String(linha).trim().toLowerCase().replace(/\s+/g, '_');
    return chave === 'needs_update' || chave === 'need_update';
}

var META_PAGAMENTO_CONFIG_URL = 'https://business.facebook.com/billing_hub/payment_methods';

function montarUrlPagamentoMeta() {
    return META_PAGAMENTO_CONFIG_URL;
}

function atualizarAlertaPagamentoMeta(conexao) {
    var alertEl = document.getElementById('metaPagamentoAlert');
    var linkEl = document.getElementById('metaPagamentoConfigLink');
    if (!alertEl || !linkEl) return;

    var precisa = metaPagamentoPrecisaConfigurar(conexao);
    var url = montarUrlPagamentoMeta();

    if (precisa) {
        linkEl.href = url;
        alertEl.hidden = false;
    } else {
        alertEl.hidden = true;
        linkEl.href = '#';
    }
}

function montarCacheMetaPerfilDaConexao(conexao) {
    if (!conexao) return null;
    var perfil = conexao.metaPerfil;
    if (typeof perfil === 'string') {
        try { perfil = JSON.parse(perfil); } catch (e) { perfil = null; }
    }
    if (!perfil || typeof perfil !== 'object') perfil = {};
    var tier = extrairTierMetaDb(conexao);
    var linhaCredito = extrairLinhaCreditoMetaDb(conexao);
    var temDados = conexao.metaDadosUpdatedAt || tier || linhaCredito ||
        Object.keys(perfil).length > 0 || conexao.metaVerifiedName ||
        conexao.metaAccountUpdate || conexao.metaAccountEvent ||
        conexao.metaNameStatus || conexao.metaNewDisplayName || conexao.metaNewNameStatus;
    if (!temDados) return null;
    return {
        ok: true,
        dados: {
            nomeExibir: conexao.metaVerifiedName || conexao.nome || '—',
            telefone: conexao.telefone,
            telefoneFormatado: formatarTelefoneExibicao(conexao.telefone),
            fotoPerfil: perfil.profile_picture_url || conexao.foto || '',
            wabaId: conexao.waba_id || '—',
            limiteMensagens: tier,
            limiteMensagensLabel: tier,
            statusNumero: conexao.metaPhoneStatus || '',
            statusNumeroLabel: conexao.metaPhoneStatus || '',
            qualidade: conexao.metaQualityRating || '',
            verificacaoEmpresarial: conexao.metaBusinessVerificationStatus || '',
            verificacaoEmpresarialLabel: conexao.metaBusinessVerificationStatus || '',
            statusConta: conexao.metaAccountReviewStatus || '',
            statusContaLabel: conexao.metaAccountReviewStatus || '',
            linhaCredito: linhaCredito,
            linhaCreditoLabel: linhaCredito,
            accountEvent: conexao.metaAccountEvent || '',
            accountUpdate: conexao.metaAccountUpdate || null,
            nameStatus: conexao.metaNameStatus || '',
            newDisplayName: conexao.metaNewDisplayName || '',
            newNameStatus: conexao.metaNewNameStatus || '',
            atualizadoEm: conexao.metaDadosUpdatedAt || null
        },
        perfil: perfil
    };
}

async function buscarMetaPerfilDoSupabase(conexaoId) {
    if (!window.supabase || !conexaoId) return null;
    try {
        const { data, error } = await window.supabase
            .from('SAAS_Conexões')
            .select(META_PERFIL_SUPABASE_SELECT)
            .eq('id', conexaoId)
            .maybeSingle();
        if (error || !data) return null;
        sincronizarConexaoListComRowMetaSupabase(data);
        return montarCacheMetaPerfilDaConexao(rowSupabaseParaObjetoConexaoMeta(data));
    } catch (e) {
        console.warn('Erro ao buscar perfil Meta no Supabase:', e);
        return null;
    }
}

function usuarioEditouFormularioMetaPerfil() {
    if (metaPerfilPendingPhoto || metaPerfilVerticalAlterado) return true;
    if (!metaPerfilOriginal) return false;
    var atual = lerFormMetaPerfil();
    var origSites = metaPerfilOriginal.websites || [];
    var sitesChanged = atual.websites.length !== origSites.length ||
        atual.websites.some(function (s, i) { return s !== origSites[i]; });
    return atual.about !== metaPerfilOriginal.about ||
        atual.description !== metaPerfilOriginal.description ||
        atual.address !== metaPerfilOriginal.address ||
        atual.email !== metaPerfilOriginal.email ||
        atual.vertical !== metaPerfilOriginal.vertical ||
        sitesChanged;
}

function atualizarFotoMetaPerfil(fotoUrl) {
    if (metaPerfilPendingPhoto) return;
    var frameEl = document.getElementById('metaPerfilFotoFrame');
    var fotoEl = document.getElementById('metaPerfilFoto');
    if (!frameEl || !fotoEl) return;

    if (isFotoPerfilValida(fotoUrl)) {
        fotoEl.referrerPolicy = 'no-referrer';
        fotoEl.onerror = function () {
            fotoEl.hidden = true;
            fotoEl.removeAttribute('src');
            frameEl.classList.remove('has-photo');
        };
        fotoEl.onload = function () {
            fotoEl.hidden = false;
            frameEl.classList.add('has-photo');
        };
        fotoEl.src = fotoUrl;
    } else {
        fotoEl.hidden = true;
        fotoEl.removeAttribute('src');
        frameEl.classList.remove('has-photo');
    }
}

function getWebhookBaseUrl() {
    const origin = window.location.origin;
    const path = window.location.pathname || '';
    if (path === '/webhook' || path.startsWith('/webhook/')) {
        return origin + '/webhook';
    }
    return '__HUB_BACK_URL__';
}
window.getWebhookBaseUrl = getWebhookBaseUrl;

async function metaPerfilRequest(conexaoId, acao, campos) {
    campos = campos || {};
    const url = getWebhookBaseUrl() + '/meta-perfil';
    const res = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(Object.assign({ conexaoId: conexaoId, acao: acao }, campos))
    });
    const data = await res.json().catch(function () { return {}; });
    if (!res.ok || data.ok === false) {
        throw new Error(data.error_user_msg || data.message || data.error || 'Erro ao processar perfil');
    }
    return data;
}

async function metaDisplayNameRequest(conexaoId, acao, campos) {
    campos = campos || {};
    const url = getWebhookBaseUrl() + '/meta-display-name';
    const res = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(Object.assign({ conexaoId: conexaoId, acao: acao }, campos))
    });
    const data = await res.json().catch(function () { return {}; });
    if (!res.ok || data.ok === false) {
        throw new Error(data.error_user_msg || data.message || data.error || 'Erro ao processar nome de exibição');
    }
    return data;
}

async function recarregarAposAcaoDisplayName(conexaoId) {
    try {
        await metaPerfilRequest(conexaoId, 'sincronizar');
    } catch (e) {}
    return recarregarMetaPerfilModalDoSupabase(conexaoId, {
        atualizarFormulario: !usuarioEditouFormularioMetaPerfil()
    });
}

function setMetaPerfilLoading(ativo, texto, mostrarOverlay) {
    if (mostrarOverlay === undefined) mostrarOverlay = true;
    const modal = document.getElementById('metaPerfilModal');
    const txt = document.getElementById('metaPerfilLoadingText');
    if (modal && mostrarOverlay) modal.classList.toggle('is-loading', !!ativo);
    if (txt && texto) txt.textContent = texto;
    const btnSync = document.getElementById('btnMetaPerfilSync');
    const btnSalvar = document.getElementById('btnMetaPerfilSalvar');
    if (btnSync) btnSync.disabled = !!ativo && mostrarOverlay;
    if (btnSalvar) btnSalvar.disabled = !!ativo && mostrarOverlay;
    ['btnMetaEditarNome', 'btnMetaSolicitarNome', 'btnMetaRegistrarNome'].forEach(function (id) {
        var el = document.getElementById(id);
        if (el) el.disabled = !!ativo && mostrarOverlay;
    });
}

function setMetaPerfilSyncLoading(ativo) {
    const btnSync = document.getElementById('btnMetaPerfilSync');
    if (btnSync) {
        btnSync.disabled = !!ativo;
        btnSync.classList.toggle('is-syncing', !!ativo);
    }
}

function formatarDataMeta(iso) {
    if (!iso) return '';
    try {
        return new Date(iso).toLocaleString('pt-BR', { dateStyle: 'short', timeStyle: 'short' });
    } catch (e) {
        return iso;
    }
}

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

function formatarTierMeta(valor, label) {
    var raw = (valor || label || '').trim();
    if (!raw) return '—';
    if (/UNLIMITED/i.test(raw)) return 'Ilimitado';
    var num = parseTierParaNumero(raw);
    if (num == null && label && label !== valor) {
        num = parseTierParaNumero(label);
    }
    if (num != null) {
        return num.toLocaleString('pt-BR') + ' conversas / 24h';
    }
    if (/TIER_/i.test(raw)) return raw;
    return label && !/TIER_/i.test(label) ? label : raw;
}

function traduzirMetaValor(valor, label, mapa) {
    var fonte = (label || valor || '').trim();
    if (!fonte) return '—';
    var chave = String(fonte).toLowerCase().replace(/\s+/g, '_');
    if (mapa[chave]) return mapa[chave];
    var chaveUpper = String(fonte).toUpperCase();
    if (mapa[chaveUpper]) return mapa[chaveUpper];
    if (label && label !== valor && !mapa[chave]) return label;
    return fonte.replace(/_/g, ' ').replace(/\b\w/g, function (c) { return c.toUpperCase(); });
}

var META_VERIFICACAO_MAP = {
    verified: 'Verificado',
    not_verified: 'Não verificado',
    pending: 'Pendente',
    rejected: 'Rejeitado'
};

var META_QUALIDADE_MAP = {
    green: 'Alta',
    yellow: 'Média',
    red: 'Baixa',
    unknown: 'Desconhecida',
    unknow: 'Desconhecida'
};

var META_STATUS_NUMERO_MAP = {
    connected: 'Conectado',
    disconnected: 'Desconectado',
    unconnected: 'Não conectado',
    flagged: 'Sinalizado',
    restricted: 'Restrito',
    banned: 'Banido',
    pending: 'Pendente',
    offline: 'Offline',
    migrating: 'Em migração'
};

var META_STATUS_CONTA_MAP = {
    approved: 'Aprovado',
    pending: 'Em análise',
    rejected: 'Rejeitado',
    declined: 'Recusado',
    disabled: 'Desabilitado',
    in_review: 'Em revisão',
    not_verified: 'Não verificado'
};

var META_NAME_STATUS_MAP = {
    APPROVED: 'Aprovado',
    PENDING_REVIEW: 'Em análise',
    DECLINED: 'Recusado',
    AVAILABLE_WITHOUT_REVIEW: 'Disponível sem revisão',
    EXPIRED: 'Expirado',
    NONE: 'Sem certificado'
};

function normalizarStatusNomeMeta(valor) {
    return String(valor || '').trim().toUpperCase();
}

function formatarStatusNomeMeta(valor) {
    var chave = normalizarStatusNomeMeta(valor);
    if (!chave) return '';
    return META_NAME_STATUS_MAP[chave] || chave.replace(/_/g, ' ');
}

function classeStatusNomeMeta(valor) {
    var u = normalizarStatusNomeMeta(valor);
    if (u === 'APPROVED' || u === 'AVAILABLE_WITHOUT_REVIEW') return 'quality-green';
    if (u === 'PENDING_REVIEW') return 'quality-yellow';
    if (u === 'DECLINED' || u === 'EXPIRED' || u === 'NONE') return 'quality-red';
    return '';
}

function nomeExibicaoAprovadoMeta(status) {
    var u = normalizarStatusNomeMeta(status);
    return u === 'APPROVED' || u === 'AVAILABLE_WITHOUT_REVIEW';
}

function preencherStatusDisplayNameMeta(dados, conexao) {
    conexao = conexao || {};
    dados = dados || {};
    var nameStatus = dados.nameStatus || conexao.metaNameStatus || '';
    var newDisplayName = dados.newDisplayName || conexao.metaNewDisplayName || '';
    var newNameStatus = dados.newNameStatus || conexao.metaNewNameStatus || '';

    var badge = document.getElementById('metaPerfilNameStatusBadge');
    var panel = document.getElementById('metaDisplayNamePanel');
    var info = document.getElementById('metaDisplayNameInfo');
    var btnEditar = document.getElementById('btnMetaEditarNome');
    var formEditar = document.getElementById('metaDisplayNameForm');
    var formRegistrar = document.getElementById('metaRegistrarNomeForm');
    var inputNome = document.getElementById('metaNovoDisplayName');

    if (badge) {
        var label = formatarStatusNomeMeta(nameStatus);
        var cls = classeStatusNomeMeta(nameStatus);
        badge.className = 'meta-name-status-badge' + (cls ? ' ' + cls : '');
        if (label) {
            badge.innerHTML = '<span class="meta-quality-dot"></span>' + escapeHtmlText(label);
            badge.hidden = false;
        } else {
            badge.textContent = '';
            badge.hidden = true;
        }
    }

    var statusAtual = normalizarStatusNomeMeta(nameStatus);
    var novoStatus = normalizarStatusNomeMeta(newNameStatus);
    var nameAprovado = nomeExibicaoAprovadoMeta(statusAtual);
    var emAnalise = statusAtual === 'PENDING_REVIEW' || novoStatus === 'PENDING_REVIEW';
    var novoAprovado = novoStatus === 'APPROVED';
    var podeEditar = !nameAprovado && !emAnalise && !novoAprovado;
    var mostrarPainel = !nameAprovado || !!newDisplayName || emAnalise || novoAprovado;

    if (!panel) return;
    if (!mostrarPainel) {
        panel.hidden = true;
        if (formEditar) formEditar.hidden = true;
        if (formRegistrar) formRegistrar.hidden = true;
        if (btnEditar) btnEditar.hidden = true;
        metaDisplayNameEditando = false;
        return;
    }

    panel.hidden = false;
    var partes = [];
    var LINK_DIRETRIZES_NOME = 'https://pt-br.facebook.com/business/help/757569725593362';
    if (!nameAprovado && statusAtual) {
        partes.push('O nome de exibição atual não está aprovado (' + formatarStatusNomeMeta(statusAtual) + ').');
    } else if (!statusAtual) {
        partes.push('Status do nome de exibição ainda não disponível.');
    }
    if (newDisplayName) {
        partes.push('Novo nome solicitado: “' + newDisplayName + '” — ' + (formatarStatusNomeMeta(newNameStatus) || 'sem status') + '.');
    }
    if (emAnalise) {
        partes.push('A Meta ainda está analisando. Quando for aprovado, será preciso o PIN de 2FA para ativar.');
    }
    if (novoAprovado) {
        partes.push('O novo nome foi aprovado. Informe o PIN de 2FA do WhatsApp para ativá-lo neste número.');
    }
    if (podeEditar) {
        partes.push('Solicite um novo nome para revisão da Meta.');
    }
    if (info) {
        var htmlPartes = partes.map(function (p) { return escapeHtmlText(p); });
        if (!nameAprovado && statusAtual && htmlPartes.length) {
            htmlPartes[0] += ' <a class="meta-display-name-help-link" href="' + LINK_DIRETRIZES_NOME + '" target="_blank" rel="noopener noreferrer">Ver diretrizes de nome de exibição</a>';
        }
        info.innerHTML = htmlPartes.join(' ');
    }

    if (btnEditar) btnEditar.hidden = !podeEditar;
    if (formEditar) formEditar.hidden = !(podeEditar && metaDisplayNameEditando);
    if (formRegistrar) formRegistrar.hidden = !novoAprovado;
    if (inputNome && !metaDisplayNameEditando) {
        inputNome.value = newDisplayName || (nameAprovado ? '' : (dados.nomeExibir && dados.nomeExibir !== '—' ? dados.nomeExibir : '')) || '';
    }
}

var META_ACCOUNT_EVENT_MAP = {
    account_violation: 'Violação da conta',
    ACCOUNT_VIOLATION: 'Violação da conta',
    disabled_update: 'Conta desabilitada',
    DISABLED_UPDATE: 'Conta desabilitada',
    account_deleted: 'Conta excluída',
    ACCOUNT_DELETED: 'Conta excluída'
};

var META_VIOLATION_TYPE_MAP = {
    spam: 'Spam',
    SPAM: 'Spam',
    scam: 'Golpe',
    SCAM: 'Golpe',
    user_report: 'Denúncia de usuário',
    USER_REPORT: 'Denúncia de usuário',
    illegal: 'Conteúdo ilegal',
    ILLEGAL: 'Conteúdo ilegal',
    fraud: 'Fraude',
    FRAUD: 'Fraude'
};

function parseJsonMetaCampo(raw) {
    if (!raw) return null;
    if (typeof raw === 'object') {
        if (Array.isArray(raw)) return raw.length ? raw : null;
        return Object.keys(raw).length ? raw : null;
    }
    if (typeof raw !== 'string') return null;
    var t = raw.trim();
    if (!t || t === '{}' || t === 'null') return null;
    try { return JSON.parse(t); } catch (e) { return null; }
}

function obterEventoAccountUpdate(update, eventName) {
    return String(eventName || (update && update.event) || '').trim();
}

function isAccountViolationMeta(update, eventName) {
    return obterEventoAccountUpdate(update, eventName).toUpperCase() === 'ACCOUNT_VIOLATION';
}

function formatarMetaAccountUpdate(update, eventName) {
    var event = obterEventoAccountUpdate(update, eventName);
    if (!event && !update) return '';
    var eventLabel = event
        ? traduzirMetaValor(event, event, META_ACCOUNT_EVENT_MAP)
        : 'Atualização da conta';
    var viol = update && (update.violation_info || update.violationInfo);
    var tipo = viol && (viol.violation_type || viol.violationType);
    if (tipo) {
        return eventLabel + ' — ' + traduzirMetaValor(tipo, tipo, META_VIOLATION_TYPE_MAP);
    }
    return eventLabel;
}

var META_LINHA_CREDITO_MAP = {
    needs_update: 'Atualização necessária',
    need_update: 'Atualização necessária',
    NEEDS_UPDATE: 'Atualização necessária',
    active: 'Ativa',
    ACTIVE: 'Ativa',
    inactive: 'Inativa',
    INACTIVE: 'Inativa',
    pending: 'Pendente',
    PENDING: 'Pendente'
};

function formatarVerificacaoEmpresarialMeta(valor, label) {
    return traduzirMetaValor(valor, label, META_VERIFICACAO_MAP);
}

function formatarQualidadeMeta(valor) {
    if (!valor) return '—';
    var chave = String(valor).toLowerCase().replace(/\s+/g, '_');
    return META_QUALIDADE_MAP[chave] || META_QUALIDADE_MAP[String(valor).toUpperCase()] || traduzirMetaValor(valor, null, META_QUALIDADE_MAP);
}

function formatarStatusNumeroMeta(valor, label) {
    return traduzirMetaValor(valor, label, META_STATUS_NUMERO_MAP);
}

function formatarStatusContaMeta(valor, label) {
    return traduzirMetaValor(valor, label, META_STATUS_CONTA_MAP);
}

function formatarLinhaCreditoMeta(valor, label, conexao) {
    var fonte = (valor || label || '').trim();
    if (!fonte) {
        if (conexao && metaPagamentoPrecisaConfigurar(conexao)) {
            var url = montarUrlPagamentoMeta();
            return '<a class="meta-pagamento-config-link" href="' + escapeHtmlAttr(url) + '" target="_blank" rel="noopener noreferrer">Configurar pagamento</a>';
        }
        return 'Configuração necessária';
    }
    return traduzirMetaValor(valor, label, META_LINHA_CREDITO_MAP);
}

function classeQualidadeMeta(q) {
    if (!q) return '';
    var u = String(q).trim().toUpperCase();
    if (u === 'GREEN' || u === 'ALTA') return 'quality-green';
    if (u === 'YELLOW' || u === 'MEDIA' || u === 'MÉDIA') return 'quality-yellow';
    if (u === 'RED' || u === 'BAIXA') return 'quality-red';
    return '';
}

function preencherStatsMetaPerfil(dados, conexao) {
    const container = document.getElementById('metaPerfilStats');
    if (!container || !dados) return;
    const qualidadeCls = classeQualidadeMeta(dados.qualidade);
    const items = [
        { label: 'Limites (tier)', value: formatarTierMeta(dados.limiteMensagens, dados.limiteMensagensLabel) },
        { label: 'Status do número', value: formatarStatusNumeroMeta(dados.statusNumero, dados.statusNumeroLabel) },
        { label: 'Qualidade', value: formatarQualidadeMeta(dados.qualidade), cls: qualidadeCls, isQuality: true },
        { label: 'WABA ID', value: dados.wabaId || '—' },
        { label: 'Verificação empresarial', value: formatarVerificacaoEmpresarialMeta(dados.verificacaoEmpresarial, dados.verificacaoEmpresarialLabel) },
        { label: 'Status da conta', value: formatarStatusContaMeta(dados.statusConta, dados.statusContaLabel) },
        { label: 'Linha de crédito', value: formatarLinhaCreditoMeta(dados.linhaCredito, dados.linhaCreditoLabel, conexao), allowHtml: true }
    ];
    var accountUpdate = parseJsonMetaCampo(dados.accountUpdate || (conexao && conexao.metaAccountUpdate));
    var accountEvent = dados.accountEvent || (conexao && conexao.metaAccountEvent) || '';
    var accountLabel = formatarMetaAccountUpdate(accountUpdate, accountEvent);
    if (accountLabel) {
        var isViolation = isAccountViolationMeta(accountUpdate, accountEvent);
        items.splice(3, 0, {
            label: 'Atualização da conta',
            value: accountLabel,
            cls: isViolation ? 'quality-yellow' : '',
            isQuality: isViolation
        });
    }
    container.innerHTML = items.map(function (item) {
        var valorHtml = item.allowHtml ? String(item.value) : escapeHtmlText(String(item.value));
        if (item.isQuality && item.cls) {
            valorHtml = '<span class="meta-quality-badge"><span class="meta-quality-dot"></span>' + valorHtml + '</span>';
        }
        return '<div class="meta-stat-card' + (item.cls ? ' ' + item.cls : '') + '">' +
            '<div class="meta-stat-label">' + escapeHtmlText(item.label) + '</div>' +
            '<div class="meta-stat-value' + (item.cls ? ' ' + item.cls : '') + '">' + valorHtml + '</div>' +
            '</div>';
    }).join('');
}

function normalizarVerticalMeta(val) {
    if (!val) return '';
    var sel = document.getElementById('metaPerfilVertical');
    if (!sel) return String(val);
    var existe = Array.from(sel.options).some(function (o) { return o.value === val; });
    return existe ? val : '';
}

function preencherFormMetaPerfil(perfil) {
    perfil = perfil || {};
    metaPerfilVerticalAlterado = false;
    metaPerfilOriginal = {
        about: perfil.about || '',
        description: perfil.description || '',
        address: perfil.address || '',
        email: perfil.email || '',
        vertical: normalizarVerticalMeta(perfil.vertical),
        websites: Array.isArray(perfil.websites) ? perfil.websites.slice(0, 2) : []
    };
    metaPerfilPendingPhoto = null;

    document.getElementById('metaPerfilAbout').value = metaPerfilOriginal.about;
    document.getElementById('metaPerfilDescription').value = metaPerfilOriginal.description;
    document.getElementById('metaPerfilAddress').value = metaPerfilOriginal.address;
    document.getElementById('metaPerfilEmail').value = metaPerfilOriginal.email;
    document.getElementById('metaPerfilSite1').value = metaPerfilOriginal.websites[0] || '';
    document.getElementById('metaPerfilSite2').value = metaPerfilOriginal.websites[1] || '';
    document.getElementById('metaPerfilVertical').value = metaPerfilOriginal.vertical || '';
    document.getElementById('metaPerfilFotoInput').value = '';
    limparErrosMetaPerfil();
}

function preencherModalMetaPerfil(data, options) {
    options = options || {};
    var atualizarFormulario = options.atualizarFormulario !== false;

    const dados = data.dados || {};
    const perfil = data.perfil || {};
    const fotoUrl = perfil.profile_picture_url || dados.fotoPerfil || '';

    document.getElementById('metaPerfilNomeExibir').textContent = dados.nomeExibir || '—';
    document.getElementById('metaPerfilTelefone').textContent = dados.telefoneFormatado || dados.telefone || '—';

    atualizarFotoMetaPerfil(fotoUrl);

    const atualizadoEl = document.getElementById('metaPerfilAtualizadoEm');
    if (atualizadoEl) {
        atualizadoEl.textContent = dados.atualizadoEm
            ? 'Última atualização: ' + formatarDataMeta(dados.atualizadoEm)
            : '';
    }

    var conexaoModal = metaPerfilModalIndex != null ? conexoesList[metaPerfilModalIndex] : null;
    preencherStatusDisplayNameMeta(dados, conexaoModal);
    preencherStatsMetaPerfil(dados, conexaoModal);
    if (metaPerfilModalIndex != null) {
        atualizarAlertaPagamentoMeta(conexoesList[metaPerfilModalIndex]);
    } else {
        atualizarAlertaPagamentoMeta(null);
    }
    if (atualizarFormulario) {
        preencherFormMetaPerfil(perfil);
    }

    if (metaPerfilModalIndex != null) {
        var conexaoAtual = conexoesList[metaPerfilModalIndex];
        if (conexaoAtual && conexaoAtual.id) {
            salvarMetaPerfilCache(conexaoAtual.id, data);
            if (perfil && typeof perfil === 'object') {
                conexaoAtual.metaPerfil = perfil;
            }
            if (isFotoPerfilValida(fotoUrl)) {
                conexaoAtual.foto = fotoUrl.trim();
            }
            aplicarTelefoneFotoNoCard(
                metaPerfilModalIndex,
                conexaoAtual.telefone,
                obterFotoExibicaoConexao(conexaoAtual)
            );
        }
    }
}

function limparErrosMetaPerfil() {
    document.querySelectorAll('#metaPerfilModal .meta-form-group').forEach(function (g) {
        g.classList.remove('has-error');
    });
    ['errMetaAbout', 'errMetaEmail', 'errMetaSite1', 'errMetaSite2', 'errMetaDescription', 'errMetaAddress', 'errMetaVertical'].forEach(function (id) {
        var el = document.getElementById(id);
        if (el) el.textContent = '';
    });
}

function validarEmailMeta(email) {
    if (!email) return true;
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) && email.length <= 128;
}

function validarUrlMeta(url) {
    return /^https?:\/\/.+/i.test(url.trim());
}

function validarFormMetaPerfil() {
    limparErrosMetaPerfil();
    var ok = true;

    function err(errId, inputId, msg) {
        var el = document.getElementById(errId);
        var input = document.getElementById(inputId);
        if (el) el.textContent = msg;
        if (input && input.closest('.meta-form-group')) {
            input.closest('.meta-form-group').classList.add('has-error');
        }
        ok = false;
    }

    var about = document.getElementById('metaPerfilAbout').value.trim();
    if (about && (about.length < 1 || about.length > 139)) {
        err('errMetaAbout', 'metaPerfilAbout', 'Texto curto: 1–139 caracteres');
    }

    var desc = document.getElementById('metaPerfilDescription').value;
    if (desc.length > 512) err('errMetaDescription', 'metaPerfilDescription', 'Máximo 512 caracteres');

    var address = document.getElementById('metaPerfilAddress').value;
    if (address.length > 256) err('errMetaAddress', 'metaPerfilAddress', 'Máximo 256 caracteres');

    var email = document.getElementById('metaPerfilEmail').value.trim();
    if (!validarEmailMeta(email)) err('errMetaEmail', 'metaPerfilEmail', 'E-mail inválido (máx. 128)');

    var site1 = document.getElementById('metaPerfilSite1').value.trim();
    var site2 = document.getElementById('metaPerfilSite2').value.trim();
    if (site1 && !validarUrlMeta(site1)) err('errMetaSite1', 'metaPerfilSite1', 'Use http:// ou https://');
    if (site2 && !validarUrlMeta(site2)) err('errMetaSite2', 'metaPerfilSite2', 'Use http:// ou https://');

    return ok;
}

function lerFormMetaPerfil() {
    var sites = [];
    var s1 = document.getElementById('metaPerfilSite1').value.trim();
    var s2 = document.getElementById('metaPerfilSite2').value.trim();
    if (s1) sites.push(s1);
    if (s2) sites.push(s2);
    return {
        about: document.getElementById('metaPerfilAbout').value.trim(),
        description: document.getElementById('metaPerfilDescription').value.trim(),
        address: document.getElementById('metaPerfilAddress').value.trim(),
        email: document.getElementById('metaPerfilEmail').value.trim(),
        vertical: document.getElementById('metaPerfilVertical').value,
        websites: sites
    };
}

function montarCamposAlteradosMetaPerfil() {
    if (!metaPerfilOriginal) return {};
    var atual = lerFormMetaPerfil();
    var campos = {};

    // Envia só o que mudou; string vazia limpa o campo no backend
    if (atual.about !== metaPerfilOriginal.about) campos.about = atual.about;
    if (atual.description !== metaPerfilOriginal.description) campos.description = atual.description;
    if (atual.address !== metaPerfilOriginal.address) campos.address = atual.address;
    if (atual.email !== metaPerfilOriginal.email) campos.email = atual.email;

    // vertical só quando o usuário escolher uma categoria no select
    if (metaPerfilVerticalAlterado && atual.vertical && atual.vertical !== metaPerfilOriginal.vertical) {
        campos.vertical = atual.vertical;
    }

    var origSites = metaPerfilOriginal.websites || [];
    var sitesChanged = atual.websites.length !== origSites.length ||
        atual.websites.some(function (s, i) { return s !== origSites[i]; });
    if (sitesChanged) campos.websites = atual.websites;

    if (metaPerfilPendingPhoto) {
        campos.foto_base64 = metaPerfilPendingPhoto.base64;
        campos.foto_mime = metaPerfilPendingPhoto.mime;
    }

    return campos;
}

// ===== Custos da API Oficial (marketing / utilidade / serviço) =====
var metaCustosIndex = null;
var metaCustosPeriodo = 'mes';
var metaCustosSeq = 0;
var META_CUSTOS_CATEGORIAS = [
    { chave: 'marketing', nome: 'Marketing', cor: '#8b5cf6' },
    { chave: 'utility', nome: 'Utilidade', cor: '#0ea5e9' },
    { chave: 'service', nome: 'Serviço', cor: '#10b981' },
    { chave: 'authentication', nome: 'Autenticação', cor: '#f59e0b' }
];

function formatarBrlMetaCustos(v) {
    var n = Number(v) || 0;
    var casas = n > 0 && n < 1 ? 4 : 2;
    return n.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL', minimumFractionDigits: casas, maximumFractionDigits: casas });
}
function formatarUsdMetaCustos(v) {
    var n = Number(v) || 0;
    var casas = n > 0 && n < 1 ? 4 : 2;
    return 'US$ ' + n.toLocaleString('en-US', { minimumFractionDigits: casas, maximumFractionDigits: casas });
}
function formatarQtdMetaCustos(n) { return (Number(n) || 0).toLocaleString('pt-BR'); }
function formatarDataMetaCustos(ymd) {
    var p = String(ymd || '').split('-');
    return p.length === 3 ? p[2] + '/' + p[1] + '/' + p[0] : '—';
}
function ymdHojeSp() {
    return new Date(Date.now() - 3 * 3600 * 1000).toISOString().slice(0, 10);
}

function periodoMetaCustos() {
    var hoje = ymdHojeSp();
    var ano = Number(hoje.slice(0, 4));
    var mes = Number(hoje.slice(5, 7));
    if (metaCustosPeriodo === 'anterior') {
        var a = mes === 1 ? ano - 1 : ano;
        var m = mes === 1 ? 12 : mes - 1;
        var ultimo = new Date(Date.UTC(a, m, 0)).getUTCDate();
        var mm = String(m).padStart(2, '0');
        return { inicio: a + '-' + mm + '-01', fim: a + '-' + mm + '-' + String(ultimo).padStart(2, '0') };
    }
    if (metaCustosPeriodo === 'custom') {
        return {
            inicio: document.getElementById('metaCustosInicio').value || null,
            fim: document.getElementById('metaCustosFim').value || null
        };
    }
    return { inicio: hoje.slice(0, 8) + '01', fim: hoje };
}

function selecionarPeriodoMetaCustos(periodo) {
    metaCustosPeriodo = periodo;
    document.querySelectorAll('#metaCustosModal .meta-custos-periodo > button').forEach(function (b) {
        b.classList.toggle('is-active', b.getAttribute('data-periodo') === periodo);
    });
    document.getElementById('metaCustosDatas').classList.toggle('show', periodo === 'custom');
    if (periodo === 'custom') {
        var ini = document.getElementById('metaCustosInicio');
        var fim = document.getElementById('metaCustosFim');
        if (!ini.value) ini.value = ymdHojeSp().slice(0, 8) + '01';
        if (!fim.value) fim.value = ymdHojeSp();
        return;
    }
    carregarMetaCustos();
}

function abrirModalMetaCustos(index) {
    var conexao = conexoesList[index];
    if (!conexao || !conexao.id) return;
    metaCustosIndex = index;
    var nome = conexao.NomeConexao || conexao.instanceName || 'Conexão';
    document.getElementById('metaCustosSub').textContent = nome + (conexao.Telefone ? ' · ' + conexao.Telefone : '');
    document.getElementById('metaCustosModal').classList.add('show');
    document.body.style.overflow = 'hidden';
    selecionarPeriodoMetaCustos('mes');
}

function fecharModalMetaCustos() {
    document.getElementById('metaCustosModal').classList.remove('show', 'is-loading');
    document.body.style.overflow = '';
    metaCustosIndex = null;
    metaCustosSeq++;
}

async function carregarMetaCustos() {
    if (metaCustosIndex == null) return;
    var conexao = conexoesList[metaCustosIndex];
    if (!conexao) return;
    var modal = document.getElementById('metaCustosModal');
    var erroEl = document.getElementById('metaCustosErro');
    var seq = ++metaCustosSeq;
    erroEl.classList.remove('show');
    modal.classList.add('is-loading');
    try {
        var periodo = periodoMetaCustos();
        var res = await fetch('__HUB_BACK_URL__/meta-custos', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ conexaoId: conexao.id, inicio: periodo.inicio, fim: periodo.fim })
        });
        var data = await res.json().catch(function () { return {}; });
        if (seq !== metaCustosSeq) return;
        if (!res.ok || data.ok === false) throw new Error(data.error || 'Não foi possível consultar os custos.');
        renderizarMetaCustos(data);
    } catch (e) {
        if (seq !== metaCustosSeq) return;
        erroEl.textContent = e.message || 'Erro ao consultar custos.';
        erroEl.classList.add('show');
    } finally {
        if (seq === metaCustosSeq) modal.classList.remove('is-loading');
    }
}

function renderizarMetaCustos(data) {
    document.getElementById('metaCustosTotalBrl').textContent = formatarBrlMetaCustos(data.total && data.total.brl);
    document.getElementById('metaCustosTotalUsd').textContent = formatarUsdMetaCustos(data.total && data.total.usd);

    var grid = document.getElementById('metaCustosGrid');
    grid.innerHTML = '';
    META_CUSTOS_CATEGORIAS.forEach(function (cat) {
        var c = (data.categorias || {})[cat.chave] || {};
        if (cat.chave === 'authentication' && !c.mensagens) return;
        var linhas = [formatarQtdMetaCustos(c.mensagens) + ' entregue(s)'];
        if (c.cobradas) linhas.push(formatarQtdMetaCustos(c.cobradas) + ' cobrada(s)');
        if (c.gratisServico) linhas.push(formatarQtdMetaCustos(c.gratisServico) + ' grátis');
        if (c.gratisAnuncio) linhas.push(formatarQtdMetaCustos(c.gratisAnuncio) + ' grátis (anúncio)');
        var card = document.createElement('div');
        card.className = 'meta-custos-card';
        card.innerHTML =
            '<h4><span class="meta-custos-dot" style="background:' + cat.cor + '"></span>' + cat.nome + '</h4>' +
            '<div class="v-brl">' + formatarBrlMetaCustos(c.brl) + '</div>' +
            '<div class="v-usd">' + formatarUsdMetaCustos(c.usd) + '</div>' +
            '<div class="v-qtd">' + linhas.join(' · ') + '</div>';
        grid.appendChild(card);
    });

    var f = data.franquiaServico || { limite: 1000, usadas: 0, restantes: 1000, excedentes: 0 };
    var franquia = document.getElementById('metaCustosFranquia');
    var pct = f.limite ? Math.min(100, Math.round((f.usadas / f.limite) * 100)) : 0;
    var esgotada = f.restantes <= 0;
    var precoServico = data.precos && data.precos.BRL ? data.precos.BRL.service : null;
    franquia.classList.toggle('is-esgotada', esgotada);
    franquia.innerHTML =
        '<div class="meta-custos-franquia-topo"><span>Mensagens de serviço grátis (mês atual)</span>' +
        '<span>' + formatarQtdMetaCustos(f.restantes) + ' de ' + formatarQtdMetaCustos(f.limite) + ' restantes</span></div>' +
        '<div class="meta-custos-barra"><span style="width:' + pct + '%"></span></div>' +
        '<small>' + (esgotada
            ? 'Franquia esgotada: ' + formatarQtdMetaCustos(f.excedentes) + ' mensagem(ns) de serviço cobrada(s) além das grátis' +
              (precoServico ? ' (~' + formatarBrlMetaCustos(precoServico) + ' cada)' : '') + '. '
            : formatarQtdMetaCustos(f.usadas) + ' usada(s). ') +
        'Renova em ' + formatarDataMetaCustos(f.renovaEm) + '.</small>';

    var avisos = [];
    avisos.push('Período: ' + formatarDataMetaCustos(data.periodo && data.periodo.inicio) + ' a ' + formatarDataMetaCustos(data.periodo && data.periodo.fim) + '.');
    if (data.fonteValor === 'meta') {
        avisos.push('Valores aproximados informados pela Meta (conta em ' + (data.moedaConta || '—') + '); a outra moeda é convertida pela cotação.');
    } else {
        avisos.push('Estimativa: mensagens cobradas × tabela da Meta para o Brasil (vigente desde ' + formatarDataMetaCustos(data.precos && data.precos.vigencia) + ').');
    }
    if (data.meta && data.meta.ok === false) {
        avisos.push('Relatório da Meta indisponível (' + (data.meta.erro || 'erro') + ') — quantidades do registro do sistema.');
    }
    if (data.cotacao && data.cotacao.valor) {
        avisos.push('Cotação US$ 1 = ' + formatarBrlMetaCustos(data.cotacao.valor) + '.');
    }
    avisos.push('A Meta só cobra mensagens entregues; mensagens com erro não contam. Cada template é cobrado, mesmo vários para o mesmo contato no mesmo dia.');
    document.getElementById('metaCustosAviso').textContent = avisos.join(' ');
}

async function abrirModalMetaPerfil(index) {
    const conexao = conexoesList[index];
    if (!conexao || !conexao.id) return;

    metaPerfilModalIndex = index;
    metaPerfilOriginal = null;
    metaPerfilPendingPhoto = null;
    metaPerfilVerticalAlterado = false;
    metaDisplayNameEditando = false;

    const modal = document.getElementById('metaPerfilModal');
    modal.classList.remove('is-loading');
    modal.classList.add('show');
    document.body.style.overflow = 'hidden';

    atualizarAlertaPagamentoMeta(conexao);

    var dadosIniciais = metaPerfilCache[conexao.id] || montarCacheMetaPerfilDaConexao(conexao);
    if (dadosIniciais) {
        preencherModalMetaPerfil(dadosIniciais, { atualizarFormulario: true });
    }

    buscarMetaPerfilDoSupabase(conexao.id).then(function (dataDb) {
        if (metaPerfilModalIndex !== index || !dataDb) return;
        if (conexoesList[index] && dataDb.dados && dataDb.dados.wabaId && dataDb.dados.wabaId !== '—') {
            conexoesList[index].waba_id = dataDb.dados.wabaId;
        }
        preencherModalMetaPerfil(dataDb, {
            atualizarFormulario: !usuarioEditouFormularioMetaPerfil()
        });
    });

    setMetaPerfilSyncLoading(true);
    try {
        await metaPerfilRequest(conexao.id, 'sincronizar');
        if (metaPerfilModalIndex === index) {
            var dataDb = await recarregarMetaPerfilModalDoSupabase(conexao.id, {
                atualizarFormulario: !usuarioEditouFormularioMetaPerfil()
            });
            if (!dataDb && !dadosIniciais) {
                showError('Não foi possível carregar os dados atualizados do Supabase');
            }
        }
    } catch (err) {
        if (metaPerfilModalIndex === index && !dadosIniciais) {
            showError(err.message || 'Erro ao sincronizar perfil');
        }
    } finally {
        if (metaPerfilModalIndex === index) {
            setMetaPerfilSyncLoading(false);
        }
    }
}

async function sincronizarMetaPerfil() {
    if (metaPerfilModalIndex == null) return;
    const conexao = conexoesList[metaPerfilModalIndex];
    if (!conexao || !conexao.id) return;

    setMetaPerfilSyncLoading(true);
    try {
        await metaPerfilRequest(conexao.id, 'sincronizar');
        var dataDb = await recarregarMetaPerfilModalDoSupabase(conexao.id, {
            atualizarFormulario: !usuarioEditouFormularioMetaPerfil()
        });
        if (dataDb) {
            showSuccess('Dados atualizados com sucesso');
        } else {
            showError('Sincronização concluída, mas não foi possível carregar os dados do Supabase');
        }
    } catch (err) {
        showError(err.message || 'Erro ao sincronizar');
    } finally {
        setMetaPerfilSyncLoading(false);
    }
}

function definirErroCampoDisplayName(inputId, errId, msg) {
    var input = document.getElementById(inputId);
    var err = document.getElementById(errId);
    var group = input && input.closest('.meta-form-group');
    if (group) group.classList.toggle('has-error', !!msg);
    if (err) err.textContent = msg || '';
}

function alternarFormularioDisplayName() {
    var form = document.getElementById('metaDisplayNameForm');
    if (!form) return;
    metaDisplayNameEditando = form.hidden;
    form.hidden = !metaDisplayNameEditando;
    if (metaDisplayNameEditando) {
        definirErroCampoDisplayName('metaNovoDisplayName', 'errMetaDisplayName', '');
        var input = document.getElementById('metaNovoDisplayName');
        if (input) input.focus();
    }
}

async function solicitarNovoDisplayName() {
    if (metaPerfilModalIndex == null) return;
    const conexao = conexoesList[metaPerfilModalIndex];
    if (!conexao || !conexao.id) return;

    var input = document.getElementById('metaNovoDisplayName');
    var nome = ((input && input.value) || '').trim();
    if (nome.length < 3 || nome.length > 512) {
        definirErroCampoDisplayName('metaNovoDisplayName', 'errMetaDisplayName', 'O nome deve ter entre 3 e 512 caracteres');
        return;
    }
    definirErroCampoDisplayName('metaNovoDisplayName', 'errMetaDisplayName', '');

    setMetaPerfilLoading(true, 'Enviando nome para análise...');
    try {
        await metaDisplayNameRequest(conexao.id, 'solicitar', { display_name: nome });
        metaDisplayNameEditando = false;
        var form = document.getElementById('metaDisplayNameForm');
        if (form) form.hidden = true;
        var dataDb = await recarregarAposAcaoDisplayName(conexao.id);
        if (dataDb) {
            showSuccess('Nome enviado para análise da Meta');
        } else {
            showSuccess('Nome enviado. Atualize os dados se o status não mudar agora.');
        }
    } catch (err) {
        showError(err.message || 'Erro ao solicitar nome');
    } finally {
        setMetaPerfilLoading(false);
    }
}

async function registrarDisplayName() {
    if (metaPerfilModalIndex == null) return;
    const conexao = conexoesList[metaPerfilModalIndex];
    if (!conexao || !conexao.id) return;

    var input = document.getElementById('metaPinRegister');
    var pin = ((input && input.value) || '').trim();
    if (!/^\d{6}$/.test(pin)) {
        definirErroCampoDisplayName('metaPinRegister', 'errMetaPinRegister', 'Informe o PIN de 2FA com 6 dígitos');
        return;
    }
    definirErroCampoDisplayName('metaPinRegister', 'errMetaPinRegister', '');

    setMetaPerfilLoading(true, 'Ativando nome aprovado...');
    try {
        await metaDisplayNameRequest(conexao.id, 'registrar', { pin: pin });
        if (input) input.value = '';
        var dataDb = await recarregarAposAcaoDisplayName(conexao.id);
        if (dataDb) {
            showSuccess('Nome ativado com sucesso');
        } else {
            showSuccess('Registro enviado. Atualize os dados se o nome ainda não mudou.');
        }
    } catch (err) {
        showError(err.message || 'Erro ao ativar nome');
    } finally {
        setMetaPerfilLoading(false);
    }
}

async function salvarMetaPerfil() {
    if (metaPerfilModalIndex == null) return;
    const conexao = conexoesList[metaPerfilModalIndex];
    if (!conexao || !conexao.id) return;

    if (!validarFormMetaPerfil()) {
        showError('Corrija os campos destacados antes de salvar');
        return;
    }

    var campos = montarCamposAlteradosMetaPerfil();
    if (Object.keys(campos).length === 0) {
        showToast('Nenhuma alteração para salvar', 'info');
        return;
    }

    setMetaPerfilLoading(true, 'Salvando perfil...');
    try {
        await metaPerfilRequest(conexao.id, 'atualizar', campos);
        metaPerfilPendingPhoto = null;
        metaPerfilVerticalAlterado = false;
        var dataDb = await recarregarMetaPerfilModalDoSupabase(conexao.id, { atualizarFormulario: true });
        if (dataDb) {
            showSuccess('Perfil atualizado com sucesso');
        } else {
            showError('Perfil salvo, mas não foi possível carregar os dados atualizados do Supabase');
        }
    } catch (err) {
        showError(err.message || 'Erro ao salvar perfil');
    } finally {
        setMetaPerfilLoading(false);
    }
}

function fecharModalMetaPerfil() {
    const modal = document.getElementById('metaPerfilModal');
    if (modal) modal.classList.remove('show', 'is-loading');
    document.body.style.overflow = '';
    metaPerfilModalIndex = null;
    metaPerfilOriginal = null;
    metaPerfilPendingPhoto = null;
    metaPerfilVerticalAlterado = false;
    metaDisplayNameEditando = false;
    definirErroCampoDisplayName('metaNovoDisplayName', 'errMetaDisplayName', '');
    definirErroCampoDisplayName('metaPinRegister', 'errMetaPinRegister', '');
    var pinEl = document.getElementById('metaPinRegister');
    if (pinEl) pinEl.value = '';
}

function excluirConexaoNoModalMetaPerfil() {
    if (metaPerfilModalIndex == null) return;
    const conexao = conexoesList[metaPerfilModalIndex];
    if (!conexao) return;
    const instanceName = conexao.instanceName;
    const index = metaPerfilModalIndex;
    fecharModalMetaPerfil();
    mostrarModalConfirmacaoExclusao(instanceName, index);
}

function calcularDimensoesFotoPerfilMeta(largura, altura) {
    var MIN = 192;
    var MAX = 640;
    var w = largura;
    var h = altura;
    if (w < MIN || h < MIN) {
        var up = MIN / Math.min(w, h);
        w = Math.round(w * up);
        h = Math.round(h * up);
    }
    if (w > MAX || h > MAX) {
        var down = MAX / Math.max(w, h);
        w = Math.round(w * down);
        h = Math.round(h * down);
    }
    return { width: Math.max(MIN, w), height: Math.max(MIN, h) };
}

function blobToBase64Jpeg(blob) {
    return new Promise(function (resolve, reject) {
        var reader = new FileReader();
        reader.onload = function () {
            var result = reader.result || '';
            resolve(String(result).split(',')[1] || '');
        };
        reader.onerror = reject;
        reader.readAsDataURL(blob);
    });
}

function converterImagemParaJpegBase64(file) {
    return new Promise(function (resolve, reject) {
        if (!file.type || !file.type.startsWith('image/')) {
            reject(new Error('Selecione um arquivo de imagem válido'));
            return;
        }
        var url = URL.createObjectURL(file);
        var img = new Image();
        img.onload = function () {
            var dims = calcularDimensoesFotoPerfilMeta(img.naturalWidth, img.naturalHeight);
            var canvas = document.createElement('canvas');
            canvas.width = dims.width;
            canvas.height = dims.height;
            var ctx = canvas.getContext('2d');
            ctx.fillStyle = '#ffffff';
            ctx.fillRect(0, 0, dims.width, dims.height);
            ctx.drawImage(img, 0, 0, dims.width, dims.height);
            canvas.toBlob(async function (blob) {
                URL.revokeObjectURL(url);
                try {
                    if (!blob) {
                        reject(new Error('Erro ao converter imagem para JPEG'));
                        return;
                    }
                    if (blob.size > 5 * 1024 * 1024) {
                        reject(new Error('A foto deve ter no máximo 5 MB após conversão'));
                        return;
                    }
                    var base64 = await blobToBase64Jpeg(blob);
                    if (!base64) {
                        reject(new Error('Erro ao ler a imagem'));
                        return;
                    }
                    resolve({
                        base64: base64,
                        mime: 'image/jpeg',
                        previewUrl: URL.createObjectURL(blob)
                    });
                } catch (err) {
                    reject(err);
                }
            }, 'image/jpeg', 0.92);
        };
        img.onerror = function () {
            URL.revokeObjectURL(url);
            reject(new Error('Não foi possível carregar a imagem'));
        };
        img.src = url;
    });
}

document.getElementById('metaPerfilFotoInput')?.addEventListener('change', async function (e) {
    var file = e.target.files && e.target.files[0];
    if (!file) return;

    if (!file.type || !file.type.startsWith('image/')) {
        showError('Selecione um arquivo de imagem válido');
        e.target.value = '';
        return;
    }
    if (file.size > 5 * 1024 * 1024) {
        showError('A foto deve ter no máximo 5 MB');
        e.target.value = '';
        return;
    }

    try {
        var converted = await converterImagemParaJpegBase64(file);
        metaPerfilPendingPhoto = { base64: converted.base64, mime: 'image/jpeg' };
        var frameEl = document.getElementById('metaPerfilFotoFrame');
        var fotoEl = document.getElementById('metaPerfilFoto');
        fotoEl.onerror = null;
        fotoEl.src = converted.previewUrl;
        fotoEl.hidden = false;
        if (frameEl) frameEl.classList.add('has-photo');
    } catch (err) {
        showError(err.message || 'Erro ao processar a foto');
        e.target.value = '';
    }
});

window.sincronizarMetaPerfilPosConexao = async function (conexaoId) {
    try {
        await metaPerfilRequest(parseInt(conexaoId, 10), 'sincronizar');
    } catch (e) {
        console.warn('Sync perfil pós-conexão:', e);
    }
};

async function desconectarConexaoConfig() {
    if (configConexaoModalInstanceName == null) return;
    const conexao = conexoesList[configConexaoModalIndex];
    if (isConexaoApiOficial(conexao)) {
        return;
    }
    const apikey = conexao?.apikey;
    const btnDesconectar = document.getElementById('configBtnDesconectar');
    if (btnDesconectar) btnDesconectar.disabled = true;
    try {
        const cxLogout = conexoesList[configConexaoModalIndex] || { Apikey: apikey, apikey };
        const response = (isConexaoUazapi(cxLogout) && window.HubLabelApi)
            ? await window.HubLabelApi.logout(cxLogout, configConexaoModalInstanceName)
            : await fetch(`__HUB_EVOLUTION_URL__/instance/logout/${configConexaoModalInstanceName}`, {
            method: 'DELETE',
            headers: { 'apikey': apikey || '' }
        });
        if (response.ok) {
            showSuccess('Conexão desconectada.');
            atualizarUIModalConfig('disconnected');
            verificarConexao(configConexaoModalInstanceName, configConexaoModalIndex);
        } else {
            const err = await response.json().catch(() => ({}));
            showError(err.message || 'Falha ao desconectar');
            if (btnDesconectar) btnDesconectar.disabled = false;
        }
    } catch (e) {
        showError('Erro ao desconectar: ' + e.message);
        if (btnDesconectar) btnDesconectar.disabled = false;
    }
}

// Excluir todas as conexoes desconectadas
async function excluirConexoesDesconectadas() {
    // Encontrar todas as conexoes desconectadas
    const conexoesDesconectadas = [];
    
    for (let i = 0; i < conexoesList.length; i++) {
        const statusEl = document.getElementById(`status-${i}`);
        if (statusEl && statusEl.textContent === 'Desconectado') {
            conexoesDesconectadas.push({
                index: i,
                conexao: conexoesList[i]
            });
        }
    }

    if (conexoesDesconectadas.length === 0) {
        showError('Nenhuma conexao desconectada encontrada.');
        return;
    }

    // Mostrar modal de confirmação
    mostrarModalConfirmacao(conexoesDesconectadas);
}

// Mostrar modal de confirmação
function mostrarModalConfirmacao(conexoesDesconectadas) {
    const modal = document.getElementById('confirmModal');
    const messageEl = document.getElementById('confirmMessage');
    const detailsEl = document.getElementById('confirmDetails');
    
    // Atualizar mensagem
    const count = conexoesDesconectadas.length;
    messageEl.textContent = `Tem certeza que deseja excluir ${count} conexao(ões) desconectada(s)?`;
    
    // Mostrar detalhes das conexoes
    detailsEl.innerHTML = `
        <h4>Conexoes que serao excluídas:</h4>
        <ul>
            ${conexoesDesconectadas.map(item => 
                `<li>${item.conexao.nome} (${item.conexao.telefone})</li>`
            ).join('')}
        </ul>
        <p style="color: #ff6b6b; font-size: 0.9rem; margin-top: 10px;">
            ⚠️ Esta ação nao pode ser desfeita.
        </p>
    `;
    
    // Armazenar dados para uso posterior
    modal.dataset.conexoesDesconectadas = JSON.stringify(conexoesDesconectadas);
    
    // Mostrar modal
    modal.classList.add('show');
}

// Fechar modal de confirmação
function fecharModalConfirmacao() {
    const modal = document.getElementById('confirmModal');
    modal.classList.remove('show');
    modal.dataset.conexoesDesconectadas = '';
}

// Confirmar exclusão (chamado pelo botao do modal)
async function confirmarExclusaoDesconectadas() {
    const modal = document.getElementById('confirmModal');
    const conexoesDesconectadas = JSON.parse(modal.dataset.conexoesDesconectadas || '[]');
    
    if (conexoesDesconectadas.length === 0) {
        showError('Nenhuma conexao para excluir.');
        return;
    }

    // Fechar modal
    fecharModalConfirmacao();

    const btnDelete = document.getElementById('btnDeleteDisconnected');
    const textoOriginal = btnDelete.innerHTML;
    
    try {
        // Desabilitar botao e mostrar loading
        btnDelete.disabled = true;
        btnDelete.innerHTML = `
            <svg style="animation: spin 1s linear infinite;" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <circle cx="12" cy="12" r="10"/>
                <path d="M16 12a4 4 0 0 0-8 0"/>
            </svg>
            Excluindo...
        `;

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
            showError('Sessão inválida. Recarregue a pagina.');
            btnDelete.disabled = false;
            btnDelete.innerHTML = textoOriginal;
            return;
        }
        let sucessos = 0;
        let falhas = 0;
        const nomesNaoExcluidos = [];

        // Excluir cada conexao desconectada: Supabase primeiro, Evolution depois (se nao for API Oficial)
        for (const { index, conexao } of conexoesDesconectadas) {
            try {
                console.log(`Excluindo conexao desconectada: ${conexao.nome}`);
                const ehApiOficial = isConexaoApiOficial(conexao);
                let apikey = null;

                if (!ehApiOficial) {
                    apikey = conexao.apikey || conexao.Apikey;
                    if (!apikey) {
                        falhas++;
                        nomesNaoExcluidos.push(conexao.nome + ' (sem apikey)');
                        console.error(`❌ "${conexao.nome}" sem apikey`);
                        continue;
                    }
                }

                if (window.supabase && conexao.id) {
                    const { error: deleteError } = await window.supabase
                        .from('SAAS_Conexões')
                        .delete()
                        .eq('id', conexao.id);
                    if (deleteError) {
                        falhas++;
                        const msg = (deleteError && deleteError.message) ? String(deleteError.message) : '';
                        const textoErro = msg ? (conexao.nome + ': ' + msg) : conexao.nome;
                        nomesNaoExcluidos.push(textoErro);
                        console.error(`❌ Falha Supabase ao excluir "${conexao.nome}":`, deleteError.message || deleteError);
                        continue;
                    }
                } else if (!ehApiOficial) {
                    falhas++;
                    nomesNaoExcluidos.push(conexao.nome + ' (sem registro no banco)');
                    continue;
                }

                if (!ehApiOficial && apikey) {
                    await excluirInstanciaEvolution(conexao.instanceName, apikey);
                } else if (ehApiOficial) {
                    console.log(`Conexao API Oficial "${conexao.nome}": exclusão apenas no banco.`);
                }

                sucessos++;
                console.log(`✅ Conexao "${conexao.nome}" excluída com sucesso`);
            } catch (error) {
                falhas++;
                const msg = error && error.message ? String(error.message) : '';
                nomesNaoExcluidos.push(msg ? (conexao.nome + ': ' + msg) : conexao.nome);
                console.error(`❌ Erro ao excluir "${conexao.nome}":`, error);
            }
        }

        fecharModalConfirmacao();

        // Atualizar interface
        if (sucessos > 0) {
            await carregarConexoes();
            showSuccess(`${sucessos} conexao(ões) desconectada(s) excluída(s) com sucesso!`);
        } else {
            showError('Nenhuma conexao foi excluída. Verifique os logs para mais detalhes.');
        }
        if (nomesNaoExcluidos.length > 0) {
            showError('Nao foi possível excluir: ' + nomesNaoExcluidos.join(', '));
        }

    } catch (error) {
        console.error('Erro geral ao excluir conexoes desconectadas:', error);
        showError('Erro ao excluir conexoes desconectadas: ' + error.message);
    } finally {
        // Restaurar botao
        btnDelete.disabled = false;
        btnDelete.innerHTML = textoOriginal;
    }
}



// Event listeners para modais e teclas
function setupNavigation() {
    setupToolbarSearch();

    // Event listener para fechar modal
    const closeQrModal = document.getElementById('closeQrModal');
    if (closeQrModal) {
        closeQrModal.addEventListener('click', fecharQRModal);
    }
    
    // Fechar modal clicando fora dele
    const qrModal = document.getElementById('qrModal');
    if (qrModal) {
        qrModal.addEventListener('click', (e) => {
            if (e.target === qrModal) {
                fecharQRModal();
            }
        });
    }
    
    // Fechar modal com ESC
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            const modal = document.getElementById('qrModal');
            if (modal && modal.classList.contains('show')) {
                fecharQRModal();
            }
        }
    });
    if (qrModal) {
        qrModal.addEventListener('click', function(e) {
            if (e.target === qrModal) {
                fecharQRModal();
            }
        });
    }

    // Event listeners para o modal de confirmação
    const confirmModal = document.getElementById('confirmModal');
    if (confirmModal) {
        confirmModal.addEventListener('click', function(e) {
            if (e.target === confirmModal) {
                fecharModalConfirmacao();
            }
        });
    }

    // Event listeners para o modal do ChatGPT
    const chatgptModal = document.getElementById('chatgptModal');
    if (chatgptModal) {
        chatgptModal.addEventListener('click', function(e) {
            if (e.target === chatgptModal) {
                fecharModalChatGPT();
            }
        });
    }

    // Event listeners para o modal de criar conexao
    const criarConexaoModal = document.getElementById('criarConexaoModal');
    if (criarConexaoModal) {
        criarConexaoModal.addEventListener('click', function(e) {
            if (e.target === criarConexaoModal) {
                fecharModalCriarConexao();
            }
        });
    }

    // Fechar modal com tecla ESC
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            if (document.getElementById('confirmModal').classList.contains('show')) {
                fecharModalConfirmacao();
            }
            if (document.getElementById('chatgptModal').classList.contains('show')) {
                fecharModalChatGPT();
            }
            if (document.getElementById('criarConexaoModal').classList.contains('show')) {
                fecharModalCriarConexao();
            }
            if (document.getElementById('qrModal').classList.contains('show')) {
                fecharQRModal();
            }
        }
    });
    
    // Enviar com Enter no input da API Key
    const apiKeyInput = document.getElementById('apiKeyInput');
    if (apiKeyInput) {
        apiKeyInput.addEventListener('keydown', function(e) {
            if (e.key === 'Enter') {
                salvarApiKeyChatGPT();
            }
        });
    }

    // Enviar com Enter no input do nome da conexao
    const nomeConexaoInput = document.getElementById('nomeConexaoInput');
    if (nomeConexaoInput) {
        nomeConexaoInput.addEventListener('keydown', function(e) {
            if (e.key === 'Enter') {
                gerarQRConexao();
            }
        });
        
        // Permitir apenas letras (incl. acentuadas), numeros e espaço
        nomeConexaoInput.addEventListener('input', function(e) {
            let value = e.target.value;
            value = value.replace(/[^a-zA-ZÀ-ÿ0-9\s]/g, '');
            if (value !== e.target.value) {
                e.target.value = value;
            }
        });
        
        // Bloquear teclas que nao sejam letra, numero ou espaço
        nomeConexaoInput.addEventListener('keydown', function(e) {
            if (!e.ctrlKey && !e.metaKey && !e.altKey && e.key.length === 1 && !/^[a-zA-ZÀ-ÿ0-9\s]$/.test(e.key)) {
                e.preventDefault();
            }
        });
    }

    // Enviar com Enter no input do telefone
    const modalPhoneNumber = document.getElementById('modalPhoneNumber');
    if (modalPhoneNumber) {
        modalPhoneNumber.addEventListener('keydown', function(e) {
            if (e.key === 'Enter') {
                getPairingCodeModal();
            }
        });

        // Formatação automatica do telefone (igual à pagina original)
        modalPhoneNumber.addEventListener('input', function(e) {
            const cursorPosition = e.target.selectionStart;
            const oldValue = e.target.value;
            const formatted = formatPhoneNumber(e.target.value);
            
            // Só atualiza se o valor realmente mudou
            if (oldValue !== formatted) {
                e.target.value = formatted;
                
                // Calcula a nova posição do cursor baseada na quantidade de caracteres nao numéricos
                const numbersBeforeCursor = oldValue.substring(0, cursorPosition).replace(/\D/g, '');
                const numbersInFormatted = formatted.replace(/\D/g, '');
                
                // Encontra a posição correspondente no texto formatado
                let newCursorPosition = 0;
                let numbersCount = 0;
                
                for (let i = 0; i < formatted.length; i++) {
                    if (/\d/.test(formatted[i])) {
                        numbersCount++;
                        if (numbersCount === numbersBeforeCursor.length) {
                            newCursorPosition = i + 1;
                            break;
                        }
                    }
                }
                
                // Se nao encontrou posição específica, coloca no final
                if (newCursorPosition === 0) {
                    newCursorPosition = formatted.length;
                }
                
                // Aplica a nova posição do cursor
                e.target.setSelectionRange(newCursorPosition, newCursorPosition);
            }
        });
    }
}

// Inicialização
async function inicializarPagina() {
    console.log('Inicializando pagina de conexoes');
    carregarVersao();
    
    // Verificar autenticação e status ANTES de qualquer coisa
    let contaId;
    try {
        contaId = await checkAuth();
    } catch (error) {
        if (error.message === 'STATUS_BLOQUEADO') {
            return; // Ja foi redirecionado
        }
        throw error;
    }
    if (!contaId) {
        return; // checkAuth ja redireciona se necessário
    }
    
    console.log('Configurando navegação e carregando conexoes...');
    setupNavigation();

    if (typeof handleMetaOAuthReturn === 'function') {
        handleMetaOAuthReturn();
    }
    
    // Carregar conexoes
    try {
        await carregarConexoes();
    } catch (error) {
        if (error.message === 'STATUS_BLOQUEADO') {
            return; // Ja foi redirecionado
        }
        throw error;
    }
    

}

// Executar quando o DOM estiver pronto
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', inicializarPagina);
} else {
    inicializarPagina();
}

console.log('=== SCRIPT DA PÁGINA DE CONEXÕES CARREGADO ===');
console.log('🔐 Sistema de autenticação por cookies - navegação simplificada');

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

// Funções para gerenciar o modal do ChatGPT
async function abrirModalChatGPT() {
    const modal = document.getElementById('chatgptModal');
    const input = document.getElementById('apiKeyInput');
    
    modal.classList.add('show');
    
    // Buscar API key existente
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
        
        const response = await fetch('__HUB_BACK_URL__/buscar-gpt', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                contaId: contaId
            })
        });

        if (response.ok) {
            const data = await response.json();
            console.log('API Key encontrada:', data);
            
            // Preencher o campo se existir API key
            if (data.apikey_gpt) {
                input.value = data.apikey_gpt;
            } else {
                input.value = '';
            }
        } else {
            console.error('Erro ao buscar API key:', response.status);
            input.value = '';
        }
    } catch (error) {
        console.error('Erro ao buscar API key:', error);
        input.value = '';
    }
    
    // Foco no input
    setTimeout(() => {
        input.focus();
    }, 100);
}

function fecharModalChatGPT() {
    const modal = document.getElementById('chatgptModal');
    const input = document.getElementById('apiKeyInput');
    
    modal.classList.remove('show');
    input.value = '';
}

// Função para salvar API Key do ChatGPT
async function salvarApiKeyChatGPT() {
    const apiKeyInput = document.getElementById('apiKeyInput');
    const btnSalvar = document.getElementById('btnSalvarApiKey');
    const apiKey = apiKeyInput.value.trim();

    // Validação básica
    if (!apiKey) {
        showError('Por favor, insira uma API Key válida.');
        return;
    }

    if (!apiKey.startsWith('sk-')) {
        showError('A API Key deve começar com "sk-".');
        return;
    }

    // Obter contaId (ja validado na inicialização)
    let contaId;
    try {
        contaId = await obterUserIdComStatus();
    } catch (error) {
        if (error.message === 'STATUS_BLOQUEADO') {
            return;
        }
        throw error;
    }

    // Desabilitar botao e mostrar loading
    btnSalvar.disabled = true;
    btnSalvar.innerHTML = `
        <svg style="animation: spin 1s linear infinite;" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <circle cx="12" cy="12" r="10"/>
            <path d="M16 12a4 4 0 0 0-8 0"/>
        </svg>
        Salvando...
    `;

    try {
        console.log('Salvando API Key do ChatGPT...');

        const response = await fetch('__HUB_BACK_URL__/salvar-gpt', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                contaId: contaId,
                apikeyGpt: apiKey
            })
        });

        console.log('Status da resposta:', response.status);

        if (!response.ok) {
            const errorText = await response.text();
            console.error('Erro na resposta:', errorText);
            throw new Error(`Erro ${response.status}: ${response.statusText}`);
        }

        const result = await response.json();
        console.log('Resposta da API:', result);

        showSuccess('API Key do ChatGPT salva com sucesso!');
        fecharModalChatGPT();

    } catch (error) {
        console.error('Erro ao salvar API Key:', error);
        showError(`Erro ao salvar API Key: ${error.message}`);
    } finally {
        // Restaurar botao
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

// ===== FUNÇÕES DE MENSAGENS DE FEEDBACK =====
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

// ===== FUNÇÕES DO MODAL DE CRIAR CONEXÃO =====

function configApiOficialHabilitada() {
    return typeof window.isConfigApiOficialDisponivel === 'function' && window.isConfigApiOficialDisponivel();
}

async function garantirConfigApiOficialVerificada() {
    if (configApiOficialHabilitada()) return true;
    if (typeof window.verificarOuCarregarConfigApiOficial === 'function') {
        return !!(await window.verificarOuCarregarConfigApiOficial());
    }
    return false;
}

function aplicarVisibilidadeOpcaoApiOficialConexao() {
    const opcao = document.getElementById('modalConexaoOpcaoApiOficial');
    const backRow = document.getElementById('modalFormBackRow');
    const descEl = document.getElementById('modalConexaoOpcaoApiOficialDesc');
    const avisoEl = document.getElementById('modalConexaoOpcaoApiOficialAviso');
    const configOk = configApiOficialHabilitada();
    const bloqueadoPlano = configOk && !planoPermiteApiOficial();

    if (opcao) {
        opcao.style.display = configOk ? '' : 'none';
        opcao.classList.toggle('bloqueado-plano-free', bloqueadoPlano);
        opcao.setAttribute('aria-disabled', bloqueadoPlano ? 'true' : 'false');
    }
    if (descEl) descEl.style.display = bloqueadoPlano ? 'none' : '';
    if (avisoEl) {
        avisoEl.style.display = bloqueadoPlano ? '' : 'none';
        if (bloqueadoPlano) {
            avisoEl.textContent = 'API Oficial não está liberada neste plano';
        }
    }
    if (backRow) backRow.style.display = configOk ? '' : 'none';
}

function abrirTelaQrCodeNovaConexao() {
    showModalScreen('modalFormScreen');
    setTimeout(function () {
        var input = document.getElementById('nomeConexaoInput');
        if (input) input.focus();
    }, 100);
}

// Abrir modal de criar conexao
async function abrirModalCriarConexao() {
    if (window.limiteConexoesAtingido) {
        showToast('Limite de conexoes atingido. Verifique seu plano nas configuracoes', 'info');
        return;
    }
    const modal = document.getElementById('criarConexaoModal');
    const input = document.getElementById('nomeConexaoInput');
    
    modal.classList.add('show');
    
    // Limpar campo de entrada
    input.value = '';

    const configOk = await garantirConfigApiOficialVerificada();
    aplicarVisibilidadeOpcaoApiOficialConexao();

    if (configOk) {
        showModalScreen('modalChooseTypeScreen');
    } else {
        abrirTelaQrCodeNovaConexao();
    }
}

function escolherTipoConexao(tipo) {
    if (tipo === 'qrcode') {
        abrirTelaQrCodeNovaConexao();
        return;
    }
    if (tipo === 'api-oficial') {
        if (!configApiOficialHabilitada()) return;
        if (!planoPermiteApiOficial()) {
            showToast('API Oficial não está liberada neste plano', 'info');
            return;
        }
        showModalScreen('modalApiOficialScreen');
        setTimeout(function () {
            var input = document.getElementById('apiOficialNomeConexaoInput');
            if (input) input.focus();
        }, 100);
    }
}

function voltarParaEscolhaTipo() {
    if (!configApiOficialHabilitada()) {
        fecharModalCriarConexao();
        return;
    }
    showModalScreen('modalChooseTypeScreen');
    if (qrTimer) {
        clearInterval(qrTimer);
        qrTimer = null;
    }
    if (connectionChecker) {
        clearInterval(connectionChecker);
        connectionChecker = null;
    }
}

var apiOficialTipoNumero = 'novo';

function selecionarTipoNumeroApiOficial(tipo) {
    apiOficialTipoNumero = tipo === 'coexistencia' ? 'coexistencia' : 'novo';
    var opcoes = [
        ['apiOficialTipoNumeroNovo', 'novo'],
        ['apiOficialTipoNumeroBusiness', 'coexistencia']
    ];
    opcoes.forEach(function (par) {
        var el = document.getElementById(par[0]);
        if (!el) return;
        var ativo = par[1] === apiOficialTipoNumero;
        el.classList.toggle('is-selected', ativo);
        el.setAttribute('aria-checked', ativo ? 'true' : 'false');
    });
}

function iniciarConexaoApiOficialNoModal() {
    if (!planoPermiteApiOficial()) {
        showToast('API Oficial não está liberada neste plano', 'info');
        return;
    }
    const nomeInput = document.getElementById('apiOficialNomeConexaoInput');
    const nomeConexao = nomeInput ? nomeInput.value.trim() : '';

    if (!nomeConexao) {
        showError('Por favor, digite o nome da conexão');
        if (nomeInput) nomeInput.focus();
        return;
    }
    if (/[^a-zA-ZÀ-ÿ0-9\s]/.test(nomeConexao)) {
        showError('O nome da conexão só pode conter letras, números e espaço');
        if (nomeInput) nomeInput.focus();
        return;
    }

    const tipoNumero = apiOficialTipoNumero;

    fecharModalCriarConexao();

    if (typeof window.prepararConexaoApiOficial === 'function') {
        window.prepararConexaoApiOficial(nomeConexao, null, tipoNumero);
    }
    if (typeof window.conectarWhatsApp === 'function') {
        window.conectarWhatsApp();
    }
}

// Fechar modal de criar conexao
function fecharModalCriarConexao() {
    const modal = document.getElementById('criarConexaoModal');
    const input = document.getElementById('nomeConexaoInput');
    const phoneInput = document.getElementById('modalPhoneNumber');
    const apiOficialNomeInput = document.getElementById('apiOficialNomeConexaoInput');
    
    modal.classList.remove('show');
    input.value = '';
    phoneInput.value = '';
    if (apiOficialNomeInput) apiOficialNomeInput.value = '';
    selecionarTipoNumeroApiOficial('novo');
    if (typeof window.limparMetaPendente === 'function') window.limparMetaPendente();
    
    // Voltar para a tela inicial
    showModalScreen('modalChooseTypeScreen');
    
    // Parar timers e verificações se estiverem rodando
    if (qrTimer) {
        clearInterval(qrTimer);
        qrTimer = null;
    }
    if (connectionChecker) {
        clearInterval(connectionChecker);
        connectionChecker = null;
    }
    modalNovaConexaoQrPendente = null;
    ocultarBotaoRenovarQRModal();
}

// Gerar QR Code para nova conexao (igual à pagina original)

async function obterProvedorApiNaoOficialConta(contaId) {
    try {
        if (window.planoApiNaoOficial === 'uazapi' || window.planoApiNaoOficial === 'evolution') {
            // ainda confirma no banco
        }
        const { data, error } = await window.supabase.rpc('obter_api_nao_oficial_conta', { p_conta_id: contaId });
        if (!error && data) {
            window.planoApiNaoOficial = data === 'uazapi' ? 'uazapi' : 'evolution';
            return window.planoApiNaoOficial;
        }
    } catch (e) {
        console.warn('obter_api_nao_oficial_conta:', e);
    }
    return window.planoApiNaoOficial === 'uazapi' ? 'uazapi' : 'evolution';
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

async function salvarFotoViaWebhook(instanceName) {
    const contaId = await obterUserIdComStatus();
    const savePhotoResponse = await chamarAgenteNoWhatsapp({
        acao: 'salvarFoto',
        contaId: contaId,
        instanceName: instanceName
    });
    if (!savePhotoResponse.ok) {
        console.error('Erro ao salvar foto:', await savePhotoResponse.text());
    }
}

function aplicarTelefoneFotoNoCard(index, telefone, foto) {
    const card = document.querySelector('[data-card-index="' + String(index) + '"]');
    if (!card) return;
    if (telefone) {
        const telEl = card.querySelector('.telefone');
        if (telEl) telEl.textContent = telefone;
    }
    const photoWrap = card.querySelector('.profile-photo');
    if (!photoWrap) return;
    if (foto && isFotoPerfilValida(foto)) {
        const url = foto.trim();
        if (photoWrap.tagName === 'IMG') {
            photoWrap.alt = '';
            photoWrap.referrerPolicy = 'no-referrer';
            ligarFallbackFotoCard(photoWrap);
            photoWrap.src = url;
        } else {
            photoWrap.replaceWith(criarImgFotoPerfil(url));
        }
    } else if (photoWrap.tagName === 'IMG') {
        substituirFotoPerfilPorIcone(photoWrap);
    }
}

async function atualizarTelefoneEFotoAposConectar(instanceName, index) {
    const conexao = (index != null && conexoesList[index] && conexoesList[index].instanceName === instanceName)
        ? conexoesList[index]
        : conexoesList.find(c => c.instanceName === instanceName);
    const ehUaz = isConexaoUazapi(conexao) || String(instanceName || '').toLowerCase().startsWith('uazapi-');
    if (!ehUaz) {
        try { await salvarFotoViaWebhook(instanceName); } catch (e) { console.error('Erro ao salvar foto:', e); }
        return;
    }
    if (!window.HubLabelApi || typeof window.HubLabelApi.fetchInstanceProfile !== 'function') return;
    try {
        const cx = await garantirUrlUazapi({ ...(conexao || {}), provedorApi: 'uazapi', instanceName });
        const perfil = await window.HubLabelApi.fetchInstanceProfile(cx, instanceName);
        const telefone = perfil.phone || '';
        const foto = perfil.foto || '';
        if (conexao && telefone) conexao.telefone = telefone;
        if (conexao && foto) conexao.foto = foto;
        if (window.supabase && conexao && conexao.id && (telefone || foto)) {
            const patch = {};
            if (telefone) patch.Telefone = telefone;
            if (foto) patch.FotoPerfil = foto;
            const { error } = await window.supabase.from('SAAS_Conexões').update(patch).eq('id', conexao.id);
            if (error) console.error('Erro ao salvar telefone/foto UazAPI:', error);
        }
        const cardIndex = index != null ? index : conexoesList.indexOf(conexao);
        aplicarTelefoneFotoNoCard(cardIndex, telefone, foto);
    } catch (e) {
        console.error('Erro ao atualizar telefone/foto UazAPI:', e);
    }
}

async function obterStatusConexaoApi(conexao, instanceName, requestSignal) {
    const apikey = conexao?.apikey || conexao?.Apikey || null;
    const name = instanceName || conexao?.instanceName;
    const cxStatus = { ...(conexao || {}), instanceName: name, apikey, Apikey: apikey };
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
        return window.HubLabelApi.connectionState(cx, name, { signal: requestSignal });
    }
    const response = await fetch(`__HUB_EVOLUTION_URL__/instance/connectionState/${encodeURIComponent(name)}`, {
        method: 'GET',
        headers: { apikey },
        signal: requestSignal
    });
    return response.json().catch(() => ({}));
}

const AGENTE_NO_WHATSAPP_URL = '__HUB_BACK_URL__/agente-no-whatsapp';

async function chamarAgenteNoWhatsapp(payload) {
    return fetch(AGENTE_NO_WHATSAPP_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
    });
}

async function criarConexaoViaWebhook({ instanceName, contaId, pairCode, phoneNumber }) {
    const payload = {
        acao: 'criarConexao',
        instanceName,
        contaId,
        pairCode: pairCode === true
    };
    if (payload.pairCode) {
        payload.phoneNumber = phoneNumber;
    }
    const response = await chamarAgenteNoWhatsapp(payload);
    const data = await response.json().catch(() => ({}));
    return { response, data };
}

function tratarLimiteConexoesResposta(data) {
    if (data.plano === 'limite atingido') {
        window.limiteConexoesAtingido = true;
        renderConexoes();
        fecharModalCriarConexao();
        setTimeout(() => {
            showToast('Limite de conexoes atingido. Verifique seu plano nas configuracoes', 'info');
        }, 100);
        return true;
    }
    return false;
}

async function localizarConexaoAposCriar(data) {
    await carregarConexoes();
    let index = conexoesList.findIndex(c => c.instanceName === data.instanceName);
    if (index === -1 && data.idConexao != null) {
        const idNum = Number(data.idConexao);
        index = conexoesList.findIndex(c => Number(c.id) === idNum);
    }
    return {
        index,
        conexao: index !== -1 ? conexoesList[index] : null
    };
}

async function obterQrCodeAposCriar(data, conexao) {
    if (data.qrcode) return data.qrcode;
    const instanceName = data.instanceName;
    let apikey = conexao?.apikey || conexao?.Apikey || null;
    if (!apikey) {
        await carregarConexoes();
        const conn = conexoesList.find(c => c.instanceName === instanceName);
        apikey = conn?.apikey || conn?.Apikey || null;
    }
    if (!apikey) return null;
    const cxQr = {
        instanceName,
        Apikey: apikey,
        apikey,
        provedorApi: data.provedorApi || conexao?.provedorApi || window.planoApiNaoOficial,
        urlApi: conexao?.urlApi || data.urlApi || null
    };
    if (!cxQr.urlApi && isConexaoUazapi(cxQr) && window.supabase) {
        const { data: urlDb } = await window.supabase.rpc('obter_url_uazapi');
        cxQr.urlApi = urlDb;
    }
    if (isConexaoUazapi(cxQr) && window.HubLabelApi) {
        const qr = await window.HubLabelApi.connectQr(cxQr, instanceName);
        return qr.base64 || qr.qrcode || null;
    }
    const resConnect = await fetch(`__HUB_EVOLUTION_URL__/instance/connect/${encodeURIComponent(instanceName)}`, {
        method: 'GET',
        headers: { apikey }
    });
    const connectData = await resConnect.json().catch(() => ({}));
    return connectData.base64 || connectData.qrcode || null;
}

async function gerarQRConexao() {
    const nomeConexaoInput = document.getElementById('nomeConexaoInput');
    const btnGerarQR = document.getElementById('btnGerarQR');
    if (btnGerarQR.disabled) return;
    btnGerarQR.disabled = true;
    btnGerarQR.innerHTML = `
        <svg style="animation: spin 1s linear infinite;" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <circle cx="12" cy="12" r="10"/>
            <path d="M16 12a4 4 0 0 0-8 0"/>
        </svg>
        Gerando...
    `;
    const nomeConexao = nomeConexaoInput.value.trim();

    // Validação - nome nao pode ser vazio
    if (!nomeConexao) {
        showError('Por favor, digite o nome da conexao');
        nomeConexaoInput.focus();
        btnGerarQR.disabled = false;
        btnGerarQR.innerHTML = 'Gerar QR Code';
        return;
    }
    
    // Validação - apenas letras, numeros e espaço
    if (/[^a-zA-ZÀ-ÿ0-9\s]/.test(nomeConexao)) {
        showError('O nome da conexao só pode conter letras, numeros e espaço');
        nomeConexaoInput.focus();
        btnGerarQR.disabled = false;
        btnGerarQR.innerHTML = 'Gerar QR Code';
        return;
    }

    // Se já existe conexão pendente com o mesmo nome, só renova o QR (não cria outra no banco)
    if (modalNovaConexaoQrPendente && (
        modalNovaConexaoQrPendente.nomeExibido === nomeConexao ||
        modalNovaConexaoQrPendente.instanceName === nomeConexao
    )) {
        try {
            const qrBase64 = await buscarQRCodeEvolution(modalNovaConexaoQrPendente.instanceName, modalNovaConexaoQrPendente.index);
            mostrarQRNoModal(qrBase64, modalNovaConexaoQrPendente.instanceName, modalNovaConexaoQrPendente.index);
            showSuccess('Novo QR Code gerado! Escaneie com seu WhatsApp.');
        } catch (error) {
            if (error.instanceNotFound) {
                modalNovaConexaoQrPendente = null;
            } else {
                showError(error.message || 'Erro ao gerar novo QR Code');
                btnGerarQR.disabled = false;
                btnGerarQR.innerHTML = 'Gerar QR Code';
                return;
            }
        }
        if (modalNovaConexaoQrPendente) {
            btnGerarQR.disabled = false;
            btnGerarQR.innerHTML = 'Gerar QR Code';
            return;
        }
    } else if (modalNovaConexaoQrPendente && (
        modalNovaConexaoQrPendente.nomeExibido !== nomeConexao &&
        modalNovaConexaoQrPendente.instanceName !== nomeConexao
    )) {
        modalNovaConexaoQrPendente = null;
    }

    // Obter contaId
    let contaId;
    try {
        contaId = await obterUserIdComStatus();
    } catch (error) {
        if (error.message === 'STATUS_BLOQUEADO') {
            btnGerarQR.disabled = false;
            btnGerarQR.innerHTML = 'Gerar QR Code';
            return;
        }
        btnGerarQR.disabled = false;
        btnGerarQR.innerHTML = 'Gerar QR Code';
        throw error;
    }
    if (!contaId) {
        showError('Sessão inválida. Recarregue a pagina.');
        btnGerarQR.disabled = false;
        btnGerarQR.innerHTML = 'Gerar QR Code';
        return;
    }

    console.log('Processando requisição para instância:', nomeConexao);

    try {
        await obterProvedorApiNaoOficialConta(contaId);
        console.log('Fazendo requisição para criar conexao via webhook');

        const { response, data } = await criarConexaoViaWebhook({
            instanceName: nomeConexao,
            contaId,
            pairCode: false
        });

        console.log('Status da resposta:', response.status);
        console.log('Dados recebidos:', data);

        if (tratarLimiteConexoesResposta(data)) return;

        if (!response.ok) {
            throw new Error(data.message || data.erro || 'Erro ao gerar QR Code');
        }

        if (data.instanceName) {
            const { index: novaConexaoIndex, conexao: novaConexao } = await localizarConexaoAposCriar(data);
            const qrBase64 = await obterQrCodeAposCriar(data, novaConexao);
            const apikeyNova = novaConexao?.apikey || novaConexao?.Apikey || null;

            if (qrBase64 && novaConexaoIndex !== -1) {
                console.log('QR Code recebido, exibindo');
                showSuccess('QR Code gerado! Escaneie com seu WhatsApp.');
                modalNovaConexaoQrPendente = {
                    instanceName: data.instanceName,
                    nomeExibido: nomeConexao,
                    index: novaConexaoIndex,
                    apikey: apikeyNova,
                    idConexao: data.idConexao || null,
                    provedorApi: data.provedorApi || null
                };
                mostrarQRNoModal(qrBase64, data.instanceName, novaConexaoIndex);
            } else if (novaConexaoIndex !== -1) {
                showError('Conexao criada, mas nao foi possível obter o QR Code. Use o botao Conectar no card.');
            } else {
                console.warn('Nova conexao nao encontrada na lista após recarregar');
                showError('Conexao criada, mas nao foi possível gerar o QR Code automaticamente.');
            }
        } else {
            throw new Error('InstanceName nao foi retornado pela API');
        }

    } catch (error) {
        console.error('Erro:', error);
        showError(error.message || 'Erro ao conectar com a API');
    } finally {
        // Restaurar botao
        btnGerarQR.disabled = false;
        btnGerarQR.innerHTML = 'Gerar QR Code';
    }
}

// Função para formatar numero de telefone (igual à pagina original)
function formatPhoneNumber(value) {
    // Remove tudo que nao é numero
    let numbers = value.replace(/\D/g, '');
    
    // Se nao há numeros, retorna vazio
    if (numbers.length === 0) {
        return '';
    }
    
    // Limita a 13 dígitos (55 + DDD + numero)
    if (numbers.length > 13) {
        numbers = numbers.substring(0, 13);
    }
    
    // Formata o numero baseado na quantidade de dígitos
    if (numbers.length <= 2) {
        // Apenas os primeiros dígitos
        return numbers;
    } else if (numbers.length <= 4) {
        // (55) DD
        return '(' + numbers.substring(0, 2) + ') ' + numbers.substring(2);
    } else if (numbers.length <= 9) {
        // (55) DD NNNNN
        return '(' + numbers.substring(0, 2) + ') ' + numbers.substring(2, 4) + ' ' + numbers.substring(4);
    } else {
        // (55) DD NNNNN-NNNN
        return '(' + numbers.substring(0, 2) + ') ' + numbers.substring(2, 4) + ' ' + numbers.substring(4, 9) + '-' + numbers.substring(9);
    }
}

// Função para obter numero limpo (apenas numeros)
function getCleanPhoneNumber(value) {
    return value.replace(/\D/g, '');
}

// Função para alternar entre QR Code e código de pareamento no modal
function togglePairingModeModal() {
    const phoneInputSection = document.getElementById('modalPhoneInputSection');
    const btnGerarQR = document.getElementById('btnGerarQR');
    const btnGetCode = document.getElementById('btnGetCode');
    const modalPairingLink = document.getElementById('modalPairingLink');
    const modalBackToQR = document.getElementById('modalBackToQR');
    const modalPhoneNumber = document.getElementById('modalPhoneNumber');
    const nomeConexaoInput = document.getElementById('nomeConexaoInput');

    if (phoneInputSection.style.display === 'none') {
        // Mostrar input de telefone
        phoneInputSection.style.display = 'block';
        btnGerarQR.style.display = 'none';
        btnGetCode.style.display = 'block';
        modalPairingLink.style.display = 'none';
        modalBackToQR.style.display = 'inline';
        modalPhoneNumber.focus();
    } else {
        // Esconder input de telefone
        phoneInputSection.style.display = 'none';
        btnGerarQR.style.display = 'block';
        btnGetCode.style.display = 'none';
        modalPairingLink.style.display = 'inline';
        modalBackToQR.style.display = 'none';
        nomeConexaoInput.focus();
        // Limpar o input de telefone
        modalPhoneNumber.value = '';
    }
}

// Função para obter código de pareamento no modal (igual à pagina original)
async function getPairingCodeModal() {
    const phoneNumberInput = document.getElementById('modalPhoneNumber');
    const nomeConexaoInput = document.getElementById('nomeConexaoInput');
    const btnGetCode = document.getElementById('btnGetCode');
    if (btnGetCode.disabled) return;
    btnGetCode.disabled = true;
    btnGetCode.innerHTML = `
        <svg style="animation: spin 1s linear infinite;" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <circle cx="12" cy="12" r="10"/>
            <path d="M16 12a4 4 0 0 0-8 0"/>
        </svg>
        Gerando...
    `;

    const phoneNumber = getCleanPhoneNumber(phoneNumberInput.value);
    const instanceBaseName = nomeConexaoInput.value.trim();
    let contaId;
    try {
        contaId = await obterUserIdComStatus();
    } catch (error) {
        if (error.message === 'STATUS_BLOQUEADO') {
            btnGetCode.disabled = false;
            btnGetCode.innerHTML = 'Obter código';
            return;
        }
        btnGetCode.disabled = false;
        btnGetCode.innerHTML = 'Obter código';
        throw error;
    }
    
    if (!phoneNumber || phoneNumber.length < 13) {
        showError('Por favor, digite um numero de telefone válido com DDD');
        phoneNumberInput.focus();
        btnGetCode.disabled = false;
        btnGetCode.innerHTML = 'Obter código';
        return;
    }

    // Validação - nome nao pode ser vazio
    if (!instanceBaseName) {
        showError('Por favor, digite o nome da conexao');
        nomeConexaoInput.focus();
        btnGetCode.disabled = false;
        btnGetCode.innerHTML = 'Obter código';
        return;
    }
    
    // Validação - apenas letras, numeros e espaço
    if (/[^a-zA-ZÀ-ÿ0-9\s]/.test(instanceBaseName)) {
        showError('O nome da conexao só pode conter letras, numeros e espaço');
        nomeConexaoInput.focus();
        btnGetCode.disabled = false;
        btnGetCode.innerHTML = 'Obter código';
        return;
    }

    if (!contaId) {
        showError('Sessão inválida. Recarregue a pagina.');
        btnGetCode.disabled = false;
        btnGetCode.innerHTML = 'Obter código';
        return;
    }

    console.log('Processando requisição para instância:', instanceBaseName, 'com telefone:', phoneNumber);

    try {
        console.log('Fazendo requisição para criar conexao com código de pareamento');
        const { response, data } = await criarConexaoViaWebhook({
            instanceName: instanceBaseName,
            contaId,
            pairCode: true,
            phoneNumber
        });

        console.log('Status da resposta:', response.status);
        console.log('Dados recebidos:', data);

        if (tratarLimiteConexoesResposta(data)) return;

        if (!response.ok) {
            throw new Error(data.message || data.erro || 'Erro ao obter código de pareamento');
        }

        if (data.pairingCode && data.instanceName) {
            console.log('Código de pareamento recebido:', data.pairingCode);
            showSuccess('Código de pareamento gerado! Digite no seu WhatsApp.');
            const { index: novaConexaoIndex } = await localizarConexaoAposCriar(data);
            if (novaConexaoIndex !== -1) {
                console.log('Exibindo código de pareamento no modal...');
                mostrarCodigoNoModal(data.pairingCode, data.instanceName, novaConexaoIndex);
            } else {
                console.warn('Nova conexao nao encontrada na lista após recarregar');
                showError('Conexao criada, mas nao foi possível gerar o código automaticamente.');
            }
        } else {
            throw new Error('Código de pareamento nao foi retornado pela API');
        }

    } catch (error) {
        console.error('Erro:', error);
        showError(error.message || 'Erro ao conectar com a API');
    } finally {
        // Restaurar botao
        btnGetCode.disabled = false;
        btnGetCode.innerHTML = 'Obter código';
    }
}

// Função para mostrar código de pareamento no modal
function mostrarCodigoPareamentoModal(code, instanceName, index) {
    // Criar modal específico para código de pareamento
    const modal = document.createElement('div');
    modal.className = 'criar-conexao-modal show';
    modal.id = 'pairingCodeModal';
    
    modal.innerHTML = `
        <div class="criar-conexao-modal-content">
            <h3>Digite o código no WhatsApp</h3>
            <p class="modal-subtitle">Digite este código no seu WhatsApp para conectar.</p>
            
            <div class="criar-conexao-section">
                <div class="code-container" style="background: rgba(255, 255, 255, 0.05); border: 1px solid rgba(255, 255, 255, 0.1); border-radius: 12px; padding: 30px; text-align: center;">
                    <h4 style="color: #__HUB_COR__; margin-bottom: 20px; font-size: 1.2rem;">Código de Pareamento</h4>
                    <div style="font-size: 2.5rem; font-weight: bold; color: #fff; background: #__HUB_COR__; padding: 20px 40px; border-radius: 8px; margin: 20px 0; letter-spacing: 3px; font-family: 'Courier New', monospace;">${code}</div>
                    <p style="color: #888; font-size: 0.9rem; margin-top: 15px;">Digite este código no seu WhatsApp</p>
                </div>
            </div>
            
            <div class="modal-footer">
                <button class="btn-modal-cancel" onclick="fecharCodigoPareamentoModal()">
                    Fechar
                </button>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    
    // Iniciar verificação de conexao
    iniciarVerificacaoConexaoModal(instanceName, index);
}

// Função para fechar modal de código de pareamento
function fecharCodigoPareamentoModal() {
    const modal = document.getElementById('pairingCodeModal');
    if (modal) {
        modal.remove();
    }
}

// Função para iniciar verificação de conexao no modal
function iniciarVerificacaoConexaoModal(instanceName, index) {
    const checkInterval = setInterval(async () => {
        try {
            const conexao = conexoesList.find(c => c.instanceName === instanceName);
            const data = await obterStatusConexaoApi(conexao, instanceName);
            
            if (conexaoEstaConectada(data)) {
                // Conexao estabelecida com sucesso
                clearInterval(checkInterval);
                fecharCodigoPareamentoModal();
                fecharModalCriarConexao();
                
                // Encontrar o nome da conexao
                const conexao = conexoesList.find(c => c.instanceName === instanceName);
                const nomeConexao = conexao ? conexao.nome : instanceName;
                console.log(`✅ Conexao "${nomeConexao}" estabelecida!`);
                
                showSuccess('✅ WhatsApp conectado com sucesso!');
                await atualizarTelefoneEFotoAposConectar(instanceName, index);
                await carregarConexoes();
            }
        } catch (err) {
            console.error('Erro ao verificar conexao:', err);
        }
    }, 5000);
}

// Função para alternar instruções no modal
function toggleInstructions() {
    const instructionsContent = document.getElementById('instructionsContent');
    const toggleText = document.getElementById('instructionsToggleText');
    const toggleIcon = document.getElementById('instructionsToggleIcon');
    
    if (instructionsContent.style.display === 'none') {
        // Mostrar instruções
        instructionsContent.style.display = 'block';
        toggleText.textContent = 'Instruções -';
        toggleIcon.style.transform = 'rotate(180deg)';
    } else {
        // Esconder instruções
        instructionsContent.style.display = 'none';
        toggleText.textContent = 'Instruções +';
        toggleIcon.style.transform = 'rotate(0deg)';
    }
}

// Função para alternar entre telas do modal
function showModalScreen(screenId) {
    var screens = [
        'modalChooseTypeScreen',
        'modalFormScreen',
        'modalApiOficialScreen',
        'modalQRScreen',
        'modalCodeScreen'
    ];
    screens.forEach(function (id) {
        var el = document.getElementById(id);
        if (el) el.style.display = 'none';
    });
    var target = document.getElementById(screenId);
    if (target) target.style.display = 'flex';
}

// Função para voltar ao formulário
function voltarParaFormulario() {
    showModalScreen('modalFormScreen');
    ocultarBotaoRenovarQRModal();
    
    // Parar timers e verificações se estiverem rodando
    if (qrTimer) {
        clearInterval(qrTimer);
        qrTimer = null;
    }
    if (connectionChecker) {
        clearInterval(connectionChecker);
        connectionChecker = null;
    }
}

// Função para mostrar QR Code no modal
function mostrarQRNoModal(qrCodeBase64, instanceName, index) {
    const qrImage = document.getElementById('modalQRImage');
    const timerEl = document.getElementById('modalQRTimer');
    const conexao = (index != null && conexoesList[index])
        ? conexoesList[index]
        : conexoesList.find(c => c.instanceName === instanceName);

    modalNovaConexaoQrPendente = {
        instanceName,
        nomeExibido: modalNovaConexaoQrPendente?.nomeExibido || null,
        index,
        apikey: conexao?.apikey || conexao?.Apikey || modalNovaConexaoQrPendente?.apikey || null,
        idConexao: modalNovaConexaoQrPendente?.idConexao || conexao?.id || null,
        provedorApi: conexao?.provedorApi || modalNovaConexaoQrPendente?.provedorApi || null
    };
    ocultarBotaoRenovarQRModal();
    
    // Definir a imagem do QR Code
    qrImage.src = qrCodeBase64;
    
    // Mostrar a tela do QR Code
    showModalScreen('modalQRScreen');
    
    if (qrTimer) {
        clearInterval(qrTimer);
        qrTimer = null;
    }
    
    // Iniciar timer
    let timeLeft = 29;
    timerEl.textContent = `Expira em ${timeLeft} segundos`;
    
    qrTimer = setInterval(() => {
        timeLeft--;
        timerEl.textContent = `Expira em ${timeLeft} segundos`;
        
        if (timeLeft <= 0) {
            clearInterval(qrTimer);
            qrTimer = null;
            timerEl.textContent = 'QR Code expirado';
            mostrarBotaoRenovarQRModal();
            // Parar verificação quando QR expirar
            if (connectionChecker) {
                clearInterval(connectionChecker);
                connectionChecker = null;
            }
        }
    }, 1000);
    
    if (connectionChecker) {
        clearInterval(connectionChecker);
        connectionChecker = null;
    }
    
    // Verificar conexao a cada 5 segundos
    connectionChecker = setInterval(async () => {
        console.log(`🔄 Verificando conexao ${instanceName}...`);
        const isConnected = await verificarConexaoSilenciosa(instanceName);
        if (isConnected) {
            modalNovaConexaoQrPendente = null;
            ocultarBotaoRenovarQRModal();
            // Encontrar o nome da conexao
            const conexao = conexoesList.find(c => c.instanceName === instanceName);
            const nomeConexao = conexao ? conexao.nome : instanceName;
            console.log(`✅ Conexao "${nomeConexao}" estabelecida!`);
            voltarParaFormulario();
            fecharModalCriarConexao();
            showSuccess('WhatsApp conectado com sucesso!');
            await atualizarTelefoneEFotoAposConectar(instanceName, index);
            verificarConexao(instanceName, index);
        }
    }, 5000);
    
    console.log(`🔄 Iniciado verificação para ${instanceName} (a cada 5s)`);
}

// Função para mostrar código de pareamento no modal
function mostrarCodigoNoModal(code, instanceName, index) {
    const pairingCodeEl = document.getElementById('modalPairingCode');
    
    // Definir o código de pareamento
    pairingCodeEl.textContent = code;
    
    // Mostrar a tela do código
    showModalScreen('modalCodeScreen');
    
    // Iniciar verificação de conexao
    iniciarVerificacaoConexaoModal(instanceName, index);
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

// ===== MOBILE MENU FUNCTIONS =====
function toggleMobileMenu() {
    const sidebar = document.querySelector('.sidebar');
    const overlay = document.getElementById('sidebarOverlay');
    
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

// Inicializar quando DOM estiver pronto
document.addEventListener('DOMContentLoaded', function() {
    initMobileMenu();
    initDarkMode();
    initMenuOcultar();
});

// ===== DARK MODE / LIGHT MODE =====
function initDarkMode() {
    // Carregar preferência do cookie
    const darkMode = getCookie('darkMode');
    const isDarkMode = darkMode === 'true';
    
    // Aplicar modo
    applyTheme(isDarkMode);
    
    // Configurar switch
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

documentoCarregado();
