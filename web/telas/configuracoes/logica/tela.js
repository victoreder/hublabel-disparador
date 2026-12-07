import { exporNoWindow, documentoCarregando, documentoCarregado } from '@/nucleo/legado.js';
import { getCookie, setCookie } from '@/nucleo/cookies.js';

// Nomes globais do script antigo (usados em onclick="..." e por outros scripts da tela).
exporNoWindow({
    get getCookie() { return getCookie; },
    get setCookie() { return setCookie; },
    get obterUserIdComStatus() { return obterUserIdComStatus; }, set obterUserIdComStatus(v) { obterUserIdComStatus = v; },
    get getSecureUserId() { return getSecureUserId; }, set getSecureUserId(v) { getSecureUserId = v; },
    get logoutAndRedirectAcessoBloqueado() { return logoutAndRedirectAcessoBloqueado; }, set logoutAndRedirectAcessoBloqueado(v) { logoutAndRedirectAcessoBloqueado = v; },
    get carregarVersao() { return carregarVersao; }, set carregarVersao(v) { carregarVersao = v; },
    get checkAuth() { return checkAuth; }, set checkAuth(v) { checkAuth = v; },
    get navigateToPage() { return navigateToPage; }, set navigateToPage(v) { navigateToPage = v; },
    get getWebhookBaseUrl() { return getWebhookBaseUrl; }, set getWebhookBaseUrl(v) { getWebhookBaseUrl = v; },
    get toggleConfigSection() { return toggleConfigSection; }, set toggleConfigSection(v) { toggleConfigSection = v; },
    get verificarConfigApiOficialDisponivel() { return verificarConfigApiOficialDisponivel; }, set verificarConfigApiOficialDisponivel(v) { verificarConfigApiOficialDisponivel = v; },
    get usuarioEhSuperAdminPlataforma() { return usuarioEhSuperAdminPlataforma; }, set usuarioEhSuperAdminPlataforma(v) { usuarioEhSuperAdminPlataforma = v; },
    get aplicarVisibilidadeTabTemplatesApiOficial() { return aplicarVisibilidadeTabTemplatesApiOficial; }, set aplicarVisibilidadeTabTemplatesApiOficial(v) { aplicarVisibilidadeTabTemplatesApiOficial = v; },
    get obterRegistroUsuarioConta() { return obterRegistroUsuarioConta; }, set obterRegistroUsuarioConta(v) { obterRegistroUsuarioConta = v; },
    get usuarioEhAdminConta() { return usuarioEhAdminConta; }, set usuarioEhAdminConta(v) { usuarioEhAdminConta = v; },
    get postIaConta() { return postIaConta; }, set postIaConta(v) { postIaConta = v; },
    get renderStatusChaveIa() { return renderStatusChaveIa; }, set renderStatusChaveIa(v) { renderStatusChaveIa = v; },
    get aplicarVisibilidadeTabIa() { return aplicarVisibilidadeTabIa; }, set aplicarVisibilidadeTabIa(v) { aplicarVisibilidadeTabIa = v; },
    get salvarChaveIaConta() { return salvarChaveIaConta; }, set salvarChaveIaConta(v) { salvarChaveIaConta = v; },
    get removerChaveIaConta() { return removerChaveIaConta; }, set removerChaveIaConta(v) { removerChaveIaConta = v; },
    get formatarDataPixel() { return formatarDataPixel; }, set formatarDataPixel(v) { formatarDataPixel = v; },
    get renderHistoricoPixel() { return renderHistoricoPixel; }, set renderHistoricoPixel(v) { renderHistoricoPixel = v; },
    get renderPixelMeta() { return renderPixelMeta; }, set renderPixelMeta(v) { renderPixelMeta = v; },
    get carregarPixelMeta() { return carregarPixelMeta; }, set carregarPixelMeta(v) { carregarPixelMeta = v; },
    get salvarPixelMeta() { return salvarPixelMeta; }, set salvarPixelMeta(v) { salvarPixelMeta = v; },
    get removerPixelMeta() { return removerPixelMeta; }, set removerPixelMeta(v) { removerPixelMeta = v; },
    get aplicarVisibilidadeOpcoesAvancadas() { return aplicarVisibilidadeOpcoesAvancadas; }, set aplicarVisibilidadeOpcoesAvancadas(v) { aplicarVisibilidadeOpcoesAvancadas = v; },
    get aplicarAbaDaUrl() { return aplicarAbaDaUrl; }, set aplicarAbaDaUrl(v) { aplicarAbaDaUrl = v; },
    get switchConfigTab() { return switchConfigTab; }, set switchConfigTab(v) { switchConfigTab = v; },
    get labelTipoCampoPersonalizado() { return labelTipoCampoPersonalizado; }, set labelTipoCampoPersonalizado(v) { labelTipoCampoPersonalizado = v; },
    get classeTagTipoCampoPersonalizado() { return classeTagTipoCampoPersonalizado; }, set classeTagTipoCampoPersonalizado(v) { classeTagTipoCampoPersonalizado = v; },
    get normalizarBuscaNomeCampoPersonalizado() { return normalizarBuscaNomeCampoPersonalizado; }, set normalizarBuscaNomeCampoPersonalizado(v) { normalizarBuscaNomeCampoPersonalizado = v; },
    get htmlLinhaCampoPersonalizadoConfig() { return htmlLinhaCampoPersonalizadoConfig; }, set htmlLinhaCampoPersonalizadoConfig(v) { htmlLinhaCampoPersonalizadoConfig = v; },
    get renderCamposPersonalizadosListaFiltrada() { return renderCamposPersonalizadosListaFiltrada; }, set renderCamposPersonalizadosListaFiltrada(v) { renderCamposPersonalizadosListaFiltrada = v; },
    get carregarCamposPersonalizadosConfig() { return carregarCamposPersonalizadosConfig; }, set carregarCamposPersonalizadosConfig(v) { carregarCamposPersonalizadosConfig = v; },
    get escapeHtmlConfig() { return escapeHtmlConfig; }, set escapeHtmlConfig(v) { escapeHtmlConfig = v; },
    get abrirModalNovoCampoPersonalizado() { return abrirModalNovoCampoPersonalizado; }, set abrirModalNovoCampoPersonalizado(v) { abrirModalNovoCampoPersonalizado = v; },
    get abrirModalEditarCampoPersonalizado() { return abrirModalEditarCampoPersonalizado; }, set abrirModalEditarCampoPersonalizado(v) { abrirModalEditarCampoPersonalizado = v; },
    get fecharModalNovoCampoPersonalizado() { return fecharModalNovoCampoPersonalizado; }, set fecharModalNovoCampoPersonalizado(v) { fecharModalNovoCampoPersonalizado = v; },
    get fecharMenuCampoPersonalizado() { return fecharMenuCampoPersonalizado; }, set fecharMenuCampoPersonalizado(v) { fecharMenuCampoPersonalizado = v; },
    get toggleMenuCampoPersonalizado() { return toggleMenuCampoPersonalizado; }, set toggleMenuCampoPersonalizado(v) { toggleMenuCampoPersonalizado = v; },
    get editarCampoPersonalizadoDaAcao() { return editarCampoPersonalizadoDaAcao; }, set editarCampoPersonalizadoDaAcao(v) { editarCampoPersonalizadoDaAcao = v; },
    get excluirCampoPersonalizadoDaAcao() { return excluirCampoPersonalizadoDaAcao; }, set excluirCampoPersonalizadoDaAcao(v) { excluirCampoPersonalizadoDaAcao = v; },
    get excluirCampoPersonalizadoConfig() { return excluirCampoPersonalizadoConfig; }, set excluirCampoPersonalizadoConfig(v) { excluirCampoPersonalizadoConfig = v; },
    get salvarNovoCampoPersonalizado() { return salvarNovoCampoPersonalizado; }, set salvarNovoCampoPersonalizado(v) { salvarNovoCampoPersonalizado = v; },
    get corSeguraEtiquetaConfig() { return corSeguraEtiquetaConfig; }, set corSeguraEtiquetaConfig(v) { corSeguraEtiquetaConfig = v; },
    get normalizarBuscaEtiquetaConfig() { return normalizarBuscaEtiquetaConfig; }, set normalizarBuscaEtiquetaConfig(v) { normalizarBuscaEtiquetaConfig = v; },
    get htmlLinhaEtiquetaConfig() { return htmlLinhaEtiquetaConfig; }, set htmlLinhaEtiquetaConfig(v) { htmlLinhaEtiquetaConfig = v; },
    get renderEtiquetasConfigListaFiltrada() { return renderEtiquetasConfigListaFiltrada; }, set renderEtiquetasConfigListaFiltrada(v) { renderEtiquetasConfigListaFiltrada = v; },
    get carregarContagensEtiquetasConfig() { return carregarContagensEtiquetasConfig; }, set carregarContagensEtiquetasConfig(v) { carregarContagensEtiquetasConfig = v; },
    get carregarEtiquetasConfig() { return carregarEtiquetasConfig; }, set carregarEtiquetasConfig(v) { carregarEtiquetasConfig = v; },
    get abrirModalNovaEtiquetaConfig() { return abrirModalNovaEtiquetaConfig; }, set abrirModalNovaEtiquetaConfig(v) { abrirModalNovaEtiquetaConfig = v; },
    get abrirModalEditarEtiquetaConfig() { return abrirModalEditarEtiquetaConfig; }, set abrirModalEditarEtiquetaConfig(v) { abrirModalEditarEtiquetaConfig = v; },
    get fecharModalEtiquetaConfig() { return fecharModalEtiquetaConfig; }, set fecharModalEtiquetaConfig(v) { fecharModalEtiquetaConfig = v; },
    get fecharMenuEtiquetaConfig() { return fecharMenuEtiquetaConfig; }, set fecharMenuEtiquetaConfig(v) { fecharMenuEtiquetaConfig = v; },
    get toggleMenuEtiquetaConfig() { return toggleMenuEtiquetaConfig; }, set toggleMenuEtiquetaConfig(v) { toggleMenuEtiquetaConfig = v; },
    get editarEtiquetaConfigDaAcao() { return editarEtiquetaConfigDaAcao; }, set editarEtiquetaConfigDaAcao(v) { editarEtiquetaConfigDaAcao = v; },
    get excluirEtiquetaConfigDaAcao() { return excluirEtiquetaConfigDaAcao; }, set excluirEtiquetaConfigDaAcao(v) { excluirEtiquetaConfigDaAcao = v; },
    get excluirEtiquetaConfig() { return excluirEtiquetaConfig; }, set excluirEtiquetaConfig(v) { excluirEtiquetaConfig = v; },
    get salvarEtiquetaConfig() { return salvarEtiquetaConfig; }, set salvarEtiquetaConfig(v) { salvarEtiquetaConfig = v; },
    get escAttrTemplateDisparo() { return escAttrTemplateDisparo; }, set escAttrTemplateDisparo(v) { escAttrTemplateDisparo = v; },
    get normalizarMensagensTemplateDisparo() { return normalizarMensagensTemplateDisparo; }, set normalizarMensagensTemplateDisparo(v) { normalizarMensagensTemplateDisparo = v; },
    get resumoTemplateDisparo() { return resumoTemplateDisparo; }, set resumoTemplateDisparo(v) { resumoTemplateDisparo = v; },
    get carregarTemplatesDisparoConfig() { return carregarTemplatesDisparoConfig; }, set carregarTemplatesDisparoConfig(v) { carregarTemplatesDisparoConfig = v; },
    get renderTemplatesDisparoLista() { return renderTemplatesDisparoLista; }, set renderTemplatesDisparoLista(v) { renderTemplatesDisparoLista = v; },
    get regrasTemplateDisparoValidas() { return regrasTemplateDisparoValidas; }, set regrasTemplateDisparoValidas(v) { regrasTemplateDisparoValidas = v; },
    get preencherRegrasTemplateDisparo() { return preencherRegrasTemplateDisparo; }, set preencherRegrasTemplateDisparo(v) { preencherRegrasTemplateDisparo = v; },
    get atualizarRegrasTemplateDisparoUI() { return atualizarRegrasTemplateDisparoUI; }, set atualizarRegrasTemplateDisparoUI(v) { atualizarRegrasTemplateDisparoUI = v; },
    get alternarDiaTemplateDisparo() { return alternarDiaTemplateDisparo; }, set alternarDiaTemplateDisparo(v) { alternarDiaTemplateDisparo = v; },
    get lerRegrasTemplateDisparo() { return lerRegrasTemplateDisparo; }, set lerRegrasTemplateDisparo(v) { lerRegrasTemplateDisparo = v; },
    get carregarBloqueioDisparosPersonalizados() { return carregarBloqueioDisparosPersonalizados; }, set carregarBloqueioDisparosPersonalizados(v) { carregarBloqueioDisparosPersonalizados = v; },
    get salvarBloqueioDisparosPersonalizados() { return salvarBloqueioDisparosPersonalizados; }, set salvarBloqueioDisparosPersonalizados(v) { salvarBloqueioDisparosPersonalizados = v; },
    get usarTemplateDisparo() { return usarTemplateDisparo; }, set usarTemplateDisparo(v) { usarTemplateDisparo = v; },
    get carregarCamposPersTemplateDisparo() { return carregarCamposPersTemplateDisparo; }, set carregarCamposPersTemplateDisparo(v) { carregarCamposPersTemplateDisparo = v; },
    get abrirModalTemplateDisparo() { return abrirModalTemplateDisparo; }, set abrirModalTemplateDisparo(v) { abrirModalTemplateDisparo = v; },
    get fecharModalTemplateDisparo() { return fecharModalTemplateDisparo; }, set fecharModalTemplateDisparo(v) { fecharModalTemplateDisparo = v; },
    get renderVariacoesTemplateDisparo() { return renderVariacoesTemplateDisparo; }, set renderVariacoesTemplateDisparo(v) { renderVariacoesTemplateDisparo = v; },
    get textareaVariacaoTemplateDisparo() { return textareaVariacaoTemplateDisparo; }, set textareaVariacaoTemplateDisparo(v) { textareaVariacaoTemplateDisparo = v; },
    get atualizarTextoTemplateDisparo() { return atualizarTextoTemplateDisparo; }, set atualizarTextoTemplateDisparo(v) { atualizarTextoTemplateDisparo = v; },
    get inserirVariavelTemplateDisparo() { return inserirVariavelTemplateDisparo; }, set inserirVariavelTemplateDisparo(v) { inserirVariavelTemplateDisparo = v; },
    get formatarTextoTemplateDisparo() { return formatarTextoTemplateDisparo; }, set formatarTextoTemplateDisparo(v) { formatarTextoTemplateDisparo = v; },
    get adicionarVariacaoTemplateDisparo() { return adicionarVariacaoTemplateDisparo; }, set adicionarVariacaoTemplateDisparo(v) { adicionarVariacaoTemplateDisparo = v; },
    get removerVariacaoTemplateDisparo() { return removerVariacaoTemplateDisparo; }, set removerVariacaoTemplateDisparo(v) { removerVariacaoTemplateDisparo = v; },
    get removerMidiaTemplateDisparo() { return removerMidiaTemplateDisparo; }, set removerMidiaTemplateDisparo(v) { removerMidiaTemplateDisparo = v; },
    get enviarMidiaTemplateDisparo() { return enviarMidiaTemplateDisparo; }, set enviarMidiaTemplateDisparo(v) { enviarMidiaTemplateDisparo = v; },
    get salvarTemplateDisparo() { return salvarTemplateDisparo; }, set salvarTemplateDisparo(v) { salvarTemplateDisparo = v; },
    get excluirTemplateDisparo() { return excluirTemplateDisparo; }, set excluirTemplateDisparo(v) { excluirTemplateDisparo = v; },
    get initEtiquetaConfigColorInputs() { return initEtiquetaConfigColorInputs; }, set initEtiquetaConfigColorInputs(v) { initEtiquetaConfigColorInputs = v; },
    get corSeguraSetorConfig() { return corSeguraSetorConfig; }, set corSeguraSetorConfig(v) { corSeguraSetorConfig = v; },
    get normalizarBuscaSetorConfig() { return normalizarBuscaSetorConfig; }, set normalizarBuscaSetorConfig(v) { normalizarBuscaSetorConfig = v; },
    get htmlLinhaSetorConfig() { return htmlLinhaSetorConfig; }, set htmlLinhaSetorConfig(v) { htmlLinhaSetorConfig = v; },
    get renderSetoresConfigListaFiltrada() { return renderSetoresConfigListaFiltrada; }, set renderSetoresConfigListaFiltrada(v) { renderSetoresConfigListaFiltrada = v; },
    get carregarMembrosContaParaSetores() { return carregarMembrosContaParaSetores; }, set carregarMembrosContaParaSetores(v) { carregarMembrosContaParaSetores = v; },
    get carregarSetoresConfig() { return carregarSetoresConfig; }, set carregarSetoresConfig(v) { carregarSetoresConfig = v; },
    get renderModalSetorPessoasChecklist() { return renderModalSetorPessoasChecklist; }, set renderModalSetorPessoasChecklist(v) { renderModalSetorPessoasChecklist = v; },
    get renderModalSetorMembrosChecklist() { return renderModalSetorMembrosChecklist; }, set renderModalSetorMembrosChecklist(v) { renderModalSetorMembrosChecklist = v; },
    get renderModalSetorGerentesChecklist() { return renderModalSetorGerentesChecklist; }, set renderModalSetorGerentesChecklist(v) { renderModalSetorGerentesChecklist = v; },
    get abrirModalNovoSetorConfig() { return abrirModalNovoSetorConfig; }, set abrirModalNovoSetorConfig(v) { abrirModalNovoSetorConfig = v; },
    get abrirModalEditarSetorConfig() { return abrirModalEditarSetorConfig; }, set abrirModalEditarSetorConfig(v) { abrirModalEditarSetorConfig = v; },
    get fecharModalSetorConfig() { return fecharModalSetorConfig; }, set fecharModalSetorConfig(v) { fecharModalSetorConfig = v; },
    get salvarSetorConfig() { return salvarSetorConfig; }, set salvarSetorConfig(v) { salvarSetorConfig = v; },
    get initSetorConfigColorInputs() { return initSetorConfigColorInputs; }, set initSetorConfigColorInputs(v) { initSetorConfigColorInputs = v; },
    get formatCategoriaTemplateConfig() { return formatCategoriaTemplateConfig; }, set formatCategoriaTemplateConfig(v) { formatCategoriaTemplateConfig = v; },
    get formatStatusTemplateConfig() { return formatStatusTemplateConfig; }, set formatStatusTemplateConfig(v) { formatStatusTemplateConfig = v; },
    get getCriarTemplateConfigUrl() { return getCriarTemplateConfigUrl; }, set getCriarTemplateConfigUrl(v) { getCriarTemplateConfigUrl = v; },
    get getVisualizarTemplateConfigUrl() { return getVisualizarTemplateConfigUrl; }, set getVisualizarTemplateConfigUrl(v) { getVisualizarTemplateConfigUrl = v; },
    get initTemplatesConfigEventos() { return initTemplatesConfigEventos; }, set initTemplatesConfigEventos(v) { initTemplatesConfigEventos = v; },
    get carregarTemplatesConfig() { return carregarTemplatesConfig; }, set carregarTemplatesConfig(v) { carregarTemplatesConfig = v; },
    get carregarTemplatesConfigLista() { return carregarTemplatesConfigLista; }, set carregarTemplatesConfigLista(v) { carregarTemplatesConfigLista = v; },
    get parseJsonTemplateConfig() { return parseJsonTemplateConfig; }, set parseJsonTemplateConfig(v) { parseJsonTemplateConfig = v; },
    get objetoVazioConfig() { return objetoVazioConfig; }, set objetoVazioConfig(v) { objetoVazioConfig = v; },
    get lerEstruturaTemplateConfig() { return lerEstruturaTemplateConfig; }, set lerEstruturaTemplateConfig(v) { lerEstruturaTemplateConfig = v; },
    get pendenciaTemplateConfig() { return pendenciaTemplateConfig; }, set pendenciaTemplateConfig(v) { pendenciaTemplateConfig = v; },
    get getTemplatesConfigFiltrados() { return getTemplatesConfigFiltrados; }, set getTemplatesConfigFiltrados(v) { getTemplatesConfigFiltrados = v; },
    get renderTemplatesConfigLista() { return renderTemplatesConfigLista; }, set renderTemplatesConfigLista(v) { renderTemplatesConfigLista = v; },
    get excluirTemplateConfig() { return excluirTemplateConfig; }, set excluirTemplateConfig(v) { excluirTemplateConfig = v; },
    get webhookSepararMapeamento() { return webhookSepararMapeamento; }, set webhookSepararMapeamento(v) { webhookSepararMapeamento = v; },
    get webhookCampoPorId() { return webhookCampoPorId; }, set webhookCampoPorId(v) { webhookCampoPorId = v; },
    get webhookEtiquetaPorId() { return webhookEtiquetaPorId; }, set webhookEtiquetaPorId(v) { webhookEtiquetaPorId = v; },
    get webhookIdsCamposJaMapeados() { return webhookIdsCamposJaMapeados; }, set webhookIdsCamposJaMapeados(v) { webhookIdsCamposJaMapeados = v; },
    get webhookIdsEtiquetasJaSelecionadas() { return webhookIdsEtiquetasJaSelecionadas; }, set webhookIdsEtiquetasJaSelecionadas(v) { webhookIdsEtiquetasJaSelecionadas = v; },
    get webhookOpcoesSelectCampo() { return webhookOpcoesSelectCampo; }, set webhookOpcoesSelectCampo(v) { webhookOpcoesSelectCampo = v; },
    get webhookOpcoesSelectEtiqueta() { return webhookOpcoesSelectEtiqueta; }, set webhookOpcoesSelectEtiqueta(v) { webhookOpcoesSelectEtiqueta = v; },
    get webhookAtualizarTagTipoCampo() { return webhookAtualizarTagTipoCampo; }, set webhookAtualizarTagTipoCampo(v) { webhookAtualizarTagTipoCampo = v; },
    get webhookHtmlItemCampoPersonalizado() { return webhookHtmlItemCampoPersonalizado; }, set webhookHtmlItemCampoPersonalizado(v) { webhookHtmlItemCampoPersonalizado = v; },
    get webhookHtmlEtiquetaRow() { return webhookHtmlEtiquetaRow; }, set webhookHtmlEtiquetaRow(v) { webhookHtmlEtiquetaRow = v; },
    get webhookOnCampoPersonalizadoChange() { return webhookOnCampoPersonalizadoChange; }, set webhookOnCampoPersonalizadoChange(v) { webhookOnCampoPersonalizadoChange = v; },
    get webhookRemoverCampoExtra() { return webhookRemoverCampoExtra; }, set webhookRemoverCampoExtra(v) { webhookRemoverCampoExtra = v; },
    get webhookOnEtiquetaChange() { return webhookOnEtiquetaChange; }, set webhookOnEtiquetaChange(v) { webhookOnEtiquetaChange = v; },
    get webhookRemoverEtiquetaRow() { return webhookRemoverEtiquetaRow; }, set webhookRemoverEtiquetaRow(v) { webhookRemoverEtiquetaRow = v; },
    get webhookAdicionarEtiqueta() { return webhookAdicionarEtiqueta; }, set webhookAdicionarEtiqueta(v) { webhookAdicionarEtiqueta = v; },
    get preencherEtiquetasWebhook() { return preencherEtiquetasWebhook; }, set preencherEtiquetasWebhook(v) { preencherEtiquetasWebhook = v; },
    get webhookObterIdEtiquetasSelecionadas() { return webhookObterIdEtiquetasSelecionadas; }, set webhookObterIdEtiquetasSelecionadas(v) { webhookObterIdEtiquetasSelecionadas = v; },
    get webhookGetRawValueByPath() { return webhookGetRawValueByPath; }, set webhookGetRawValueByPath(v) { webhookGetRawValueByPath = v; },
    get webhookValorCompativelComTipo() { return webhookValorCompativelComTipo; }, set webhookValorCompativelComTipo(v) { webhookValorCompativelComTipo = v; },
    get webhookTipoDoItemExtra() { return webhookTipoDoItemExtra; }, set webhookTipoDoItemExtra(v) { webhookTipoDoItemExtra = v; },
    get webhookValidarDropCampoExtra() { return webhookValidarDropCampoExtra; }, set webhookValidarDropCampoExtra(v) { webhookValidarDropCampoExtra = v; },
    get webhookChaveParaLabelChip() { return webhookChaveParaLabelChip; }, set webhookChaveParaLabelChip(v) { webhookChaveParaLabelChip = v; },
    get webhookResolverChaveArmazenamentoDeToken() { return webhookResolverChaveArmazenamentoDeToken; }, set webhookResolverChaveArmazenamentoDeToken(v) { webhookResolverChaveArmazenamentoDeToken = v; },
    get webhookTokenMensagemParaLabelExibicao() { return webhookTokenMensagemParaLabelExibicao; }, set webhookTokenMensagemParaLabelExibicao(v) { webhookTokenMensagemParaLabelExibicao = v; },
    get webhookMensagemParaArmazenamento() { return webhookMensagemParaArmazenamento; }, set webhookMensagemParaArmazenamento(v) { webhookMensagemParaArmazenamento = v; },
    get webhookMensagemParaExibicao() { return webhookMensagemParaExibicao; }, set webhookMensagemParaExibicao(v) { webhookMensagemParaExibicao = v; },
    get obterMensagemPadraoWebhookDoForm() { return obterMensagemPadraoWebhookDoForm; }, set obterMensagemPadraoWebhookDoForm(v) { obterMensagemPadraoWebhookDoForm = v; },
    get webhookResolverCampoIdDeChave() { return webhookResolverCampoIdDeChave; }, set webhookResolverCampoIdDeChave(v) { webhookResolverCampoIdDeChave = v; },
    get showConfirmarAtivarWebhook() { return showConfirmarAtivarWebhook; }, set showConfirmarAtivarWebhook(v) { showConfirmarAtivarWebhook = v; },
    get fecharModalConfirmarAtivarWebhook() { return fecharModalConfirmarAtivarWebhook; }, set fecharModalConfirmarAtivarWebhook(v) { fecharModalConfirmarAtivarWebhook = v; },
    get gerarUuid() { return gerarUuid; }, set gerarUuid(v) { gerarUuid = v; },
    get obterWebhooks() { return obterWebhooks; }, set obterWebhooks(v) { obterWebhooks = v; },
    get abrirModalWebhookPorIndice() { return abrirModalWebhookPorIndice; }, set abrirModalWebhookPorIndice(v) { abrirModalWebhookPorIndice = v; },
    get abrirModalWebhook() { return abrirModalWebhook; }, set abrirModalWebhook(v) { abrirModalWebhook = v; },
    get preencherCamposWebhook() { return preencherCamposWebhook; }, set preencherCamposWebhook(v) { preencherCamposWebhook = v; },
    get adicionarCampoWebhook() { return adicionarCampoWebhook; }, set adicionarCampoWebhook(v) { adicionarCampoWebhook = v; },
    get carregarConexoesWebhook() { return carregarConexoesWebhook; }, set carregarConexoesWebhook(v) { carregarConexoesWebhook = v; },
    get carregarAgentesWebhook() { return carregarAgentesWebhook; }, set carregarAgentesWebhook(v) { carregarAgentesWebhook = v; },
    get excluirWebhook() { return excluirWebhook; }, set excluirWebhook(v) { excluirWebhook = v; },
    get copiarUrlWebhookModal() { return copiarUrlWebhookModal; }, set copiarUrlWebhookModal(v) { copiarUrlWebhookModal = v; },
    get fecharModalWebhook() { return fecharModalWebhook; }, set fecharModalWebhook(v) { fecharModalWebhook = v; },
    get ativarTesteWebhook() { return ativarTesteWebhook; }, set ativarTesteWebhook(v) { ativarTesteWebhook = v; },
    get salvarWebhookParcial() { return salvarWebhookParcial; }, set salvarWebhookParcial(v) { salvarWebhookParcial = v; },
    get atualizarTesteWebhook() { return atualizarTesteWebhook; }, set atualizarTesteWebhook(v) { atualizarTesteWebhook = v; },
    get extrairPathsJson() { return extrairPathsJson; }, set extrairPathsJson(v) { extrairPathsJson = v; },
    get renderPayloadComDraggable() { return renderPayloadComDraggable; }, set renderPayloadComDraggable(v) { renderPayloadComDraggable = v; },
    get onPayloadDragStart() { return onPayloadDragStart; }, set onPayloadDragStart(v) { onPayloadDragStart = v; },
    get webhookGetMappedValue() { return webhookGetMappedValue; }, set webhookGetMappedValue(v) { webhookGetMappedValue = v; },
    get webhookSetFieldPathHint() { return webhookSetFieldPathHint; }, set webhookSetFieldPathHint(v) { webhookSetFieldPathHint = v; },
    get webhookGetValueByPath() { return webhookGetValueByPath; }, set webhookGetValueByPath(v) { webhookGetValueByPath = v; },
    get aplicarFormatoTagMapeamentoWebhook() { return aplicarFormatoTagMapeamentoWebhook; }, set aplicarFormatoTagMapeamentoWebhook(v) { aplicarFormatoTagMapeamentoWebhook = v; },
    get configurarAtualizarChipsAoMudarMapeamento() { return configurarAtualizarChipsAoMudarMapeamento; }, set configurarAtualizarChipsAoMudarMapeamento(v) { configurarAtualizarChipsAoMudarMapeamento = v; },
    get configurarDropZonesWebhook() { return configurarDropZonesWebhook; }, set configurarDropZonesWebhook(v) { configurarDropZonesWebhook = v; },
    get atualizarChipsMensagemPadrao() { return atualizarChipsMensagemPadrao; }, set atualizarChipsMensagemPadrao(v) { atualizarChipsMensagemPadrao = v; },
    get configurarDropMensagemPadrao() { return configurarDropMensagemPadrao; }, set configurarDropMensagemPadrao(v) { configurarDropMensagemPadrao = v; },
    get obterMapeamentoWebhook() { return obterMapeamentoWebhook; }, set obterMapeamentoWebhook(v) { obterMapeamentoWebhook = v; },
    get criarWebhook() { return criarWebhook; }, set criarWebhook(v) { criarWebhook = v; },
    get carregarWebhooks() { return carregarWebhooks; }, set carregarWebhooks(v) { carregarWebhooks = v; },
    get renderWebhookList() { return renderWebhookList; }, set renderWebhookList(v) { renderWebhookList = v; },
    get abrirModalResetarDados() { return abrirModalResetarDados; }, set abrirModalResetarDados(v) { abrirModalResetarDados = v; },
    get proximaEtapaResetarDados() { return proximaEtapaResetarDados; }, set proximaEtapaResetarDados(v) { proximaEtapaResetarDados = v; },
    get validarInputConfirmarResetar() { return validarInputConfirmarResetar; }, set validarInputConfirmarResetar(v) { validarInputConfirmarResetar = v; },
    get fecharModalResetarDados() { return fecharModalResetarDados; }, set fecharModalResetarDados(v) { fecharModalResetarDados = v; },
    get executarResetarDados() { return executarResetarDados; }, set executarResetarDados(v) { executarResetarDados = v; },
    get executarLimpeza() { return executarLimpeza; }, set executarLimpeza(v) { executarLimpeza = v; },
    get limparSomenteContatos() { return limparSomenteContatos; }, set limparSomenteContatos(v) { limparSomenteContatos = v; },
    get chamarRpcLimpeza() { return chamarRpcLimpeza; }, set chamarRpcLimpeza(v) { chamarRpcLimpeza = v; },
    get limiteUsuariosAtingido() { return limiteUsuariosAtingido; }, set limiteUsuariosAtingido(v) { limiteUsuariosAtingido = v; },
    get obterLimiteUsuariosConta() { return obterLimiteUsuariosConta; }, set obterLimiteUsuariosConta(v) { obterLimiteUsuariosConta = v; },
    get carregarUsuarios() { return carregarUsuarios; }, set carregarUsuarios(v) { carregarUsuarios = v; },
    get configurarModalUsuarioModoCriacao() { return configurarModalUsuarioModoCriacao; }, set configurarModalUsuarioModoCriacao(v) { configurarModalUsuarioModoCriacao = v; },
    get abrirModalAdicionarUsuario() { return abrirModalAdicionarUsuario; }, set abrirModalAdicionarUsuario(v) { abrirModalAdicionarUsuario = v; },
    get abrirModalEditarUsuario() { return abrirModalEditarUsuario; }, set abrirModalEditarUsuario(v) { abrirModalEditarUsuario = v; },
    get fecharModalAdicionarUsuario() { return fecharModalAdicionarUsuario; }, set fecharModalAdicionarUsuario(v) { fecharModalAdicionarUsuario = v; },
    get fecharMenuAcoesUsuario() { return fecharMenuAcoesUsuario; }, set fecharMenuAcoesUsuario(v) { fecharMenuAcoesUsuario = v; },
    get toggleMenuAcoesUsuario() { return toggleMenuAcoesUsuario; }, set toggleMenuAcoesUsuario(v) { toggleMenuAcoesUsuario = v; },
    get editarUsuarioDaAcao() { return editarUsuarioDaAcao; }, set editarUsuarioDaAcao(v) { editarUsuarioDaAcao = v; },
    get excluirUsuarioDaAcao() { return excluirUsuarioDaAcao; }, set excluirUsuarioDaAcao(v) { excluirUsuarioDaAcao = v; },
    get atualizarInfoFuncaoUsuario() { return atualizarInfoFuncaoUsuario; }, set atualizarInfoFuncaoUsuario(v) { atualizarInfoFuncaoUsuario = v; },
    get removerUsuarioPorDados() { return removerUsuarioPorDados; }, set removerUsuarioPorDados(v) { removerUsuarioPorDados = v; },
    get removerUsuario() { return removerUsuario; }, set removerUsuario(v) { removerUsuario = v; },
    get gerarSenhaAleatoria() { return gerarSenhaAleatoria; }, set gerarSenhaAleatoria(v) { gerarSenhaAleatoria = v; },
    get abrirModalUsuarioCriado() { return abrirModalUsuarioCriado; }, set abrirModalUsuarioCriado(v) { abrirModalUsuarioCriado = v; },
    get fecharModalUsuarioCriado() { return fecharModalUsuarioCriado; }, set fecharModalUsuarioCriado(v) { fecharModalUsuarioCriado = v; },
    get copiarDadosAcesso() { return copiarDadosAcesso; }, set copiarDadosAcesso(v) { copiarDadosAcesso = v; },
    get enviarConviteUsuario() { return enviarConviteUsuario; }, set enviarConviteUsuario(v) { enviarConviteUsuario = v; },
    get normalizeRRVarKey() { return normalizeRRVarKey; }, set normalizeRRVarKey(v) { normalizeRRVarKey = v; },
    get escapeRRAttr() { return escapeRRAttr; }, set escapeRRAttr(v) { escapeRRAttr = v; },
    get getRRCamposPersonalizadosVars() { return getRRCamposPersonalizadosVars; }, set getRRCamposPersonalizadosVars(v) { getRRCamposPersonalizadosVars = v; },
    get renderRRVariaveis() { return renderRRVariaveis; }, set renderRRVariaveis(v) { renderRRVariaveis = v; },
    get insertRRVariavel() { return insertRRVariavel; }, set insertRRVariavel(v) { insertRRVariavel = v; },
    get toggleRRCustomFieldsDropdown() { return toggleRRCustomFieldsDropdown; }, set toggleRRCustomFieldsDropdown(v) { toggleRRCustomFieldsDropdown = v; },
    get filterRRCustomFields() { return filterRRCustomFields; }, set filterRRCustomFields(v) { filterRRCustomFields = v; },
    get obterRespostasRapidas() { return obterRespostasRapidas; }, set obterRespostasRapidas(v) { obterRespostasRapidas = v; },
    get carregarRespostasRapidas() { return carregarRespostasRapidas; }, set carregarRespostasRapidas(v) { carregarRespostasRapidas = v; },
    get atualizarVisibilidadeCamposAtribuirContatosCrm() { return atualizarVisibilidadeCamposAtribuirContatosCrm; }, set atualizarVisibilidadeCamposAtribuirContatosCrm(v) { atualizarVisibilidadeCamposAtribuirContatosCrm = v; },
    get definirControlesAtribuirContatosCrmHabilitados() { return definirControlesAtribuirContatosCrmHabilitados; }, set definirControlesAtribuirContatosCrmHabilitados(v) { definirControlesAtribuirContatosCrmHabilitados = v; },
    get preencherEtapasAtribuirContatosCrm() { return preencherEtapasAtribuirContatosCrm; }, set preencherEtapasAtribuirContatosCrm(v) { preencherEtapasAtribuirContatosCrm = v; },
    get carregarAtribuicaoContatosCrm() { return carregarAtribuicaoContatosCrm; }, set carregarAtribuicaoContatosCrm(v) { carregarAtribuicaoContatosCrm = v; },
    get salvarAtribuicaoContatosCrm() { return salvarAtribuicaoContatosCrm; }, set salvarAtribuicaoContatosCrm(v) { salvarAtribuicaoContatosCrm = v; },
    get onToggleAtribuirContatosCrm() { return onToggleAtribuirContatosCrm; }, set onToggleAtribuirContatosCrm(v) { onToggleAtribuirContatosCrm = v; },
    get onChangeAtribuirContatosCrmQuadro() { return onChangeAtribuirContatosCrmQuadro; }, set onChangeAtribuirContatosCrmQuadro(v) { onChangeAtribuirContatosCrmQuadro = v; },
    get onChangeAtribuirContatosCrmEtapa() { return onChangeAtribuirContatosCrmEtapa; }, set onChangeAtribuirContatosCrmEtapa(v) { onChangeAtribuirContatosCrmEtapa = v; },
    get atualizarVisibilidadeCamposDistribuicaoLeads() { return atualizarVisibilidadeCamposDistribuicaoLeads; }, set atualizarVisibilidadeCamposDistribuicaoLeads(v) { atualizarVisibilidadeCamposDistribuicaoLeads = v; },
    get atualizarVisibilidadeCamposRedistribuicaoLeads() { return atualizarVisibilidadeCamposRedistribuicaoLeads; }, set atualizarVisibilidadeCamposRedistribuicaoLeads(v) { atualizarVisibilidadeCamposRedistribuicaoLeads = v; },
    get atualizarModoDistribuicaoLeadsUI() { return atualizarModoDistribuicaoLeadsUI; }, set atualizarModoDistribuicaoLeadsUI(v) { atualizarModoDistribuicaoLeadsUI = v; },
    get usuariosFiltradosPorSetor() { return usuariosFiltradosPorSetor; }, set usuariosFiltradosPorSetor(v) { usuariosFiltradosPorSetor = v; },
    get preencherSelectSetoresDistribuicao() { return preencherSelectSetoresDistribuicao; }, set preencherSelectSetoresDistribuicao(v) { preencherSelectSetoresDistribuicao = v; },
    get preencherSelectUsuarioFixo() { return preencherSelectUsuarioFixo; }, set preencherSelectUsuarioFixo(v) { preencherSelectUsuarioFixo = v; },
    get renderChecklistUsuariosDistribuicao() { return renderChecklistUsuariosDistribuicao; }, set renderChecklistUsuariosDistribuicao(v) { renderChecklistUsuariosDistribuicao = v; },
    get obterUsuariosMarcados() { return obterUsuariosMarcados; }, set obterUsuariosMarcados(v) { obterUsuariosMarcados = v; },
    get onChangeDistribuicaoLeadsUI() { return onChangeDistribuicaoLeadsUI; }, set onChangeDistribuicaoLeadsUI(v) { onChangeDistribuicaoLeadsUI = v; },
    get onChangeRedistribuicaoLeadsUI() { return onChangeRedistribuicaoLeadsUI; }, set onChangeRedistribuicaoLeadsUI(v) { onChangeRedistribuicaoLeadsUI = v; },
    get onChangeDistribuicaoLeadsModo() { return onChangeDistribuicaoLeadsModo; }, set onChangeDistribuicaoLeadsModo(v) { onChangeDistribuicaoLeadsModo = v; },
    get onChangeRedistribuicaoLeadsModo() { return onChangeRedistribuicaoLeadsModo; }, set onChangeRedistribuicaoLeadsModo(v) { onChangeRedistribuicaoLeadsModo = v; },
    get onChangeDistribuicaoLeadsSetor() { return onChangeDistribuicaoLeadsSetor; }, set onChangeDistribuicaoLeadsSetor(v) { onChangeDistribuicaoLeadsSetor = v; },
    get onChangeRedistribuicaoLeadsSetor() { return onChangeRedistribuicaoLeadsSetor; }, set onChangeRedistribuicaoLeadsSetor(v) { onChangeRedistribuicaoLeadsSetor = v; },
    get carregarDistribuicaoLeads() { return carregarDistribuicaoLeads; }, set carregarDistribuicaoLeads(v) { carregarDistribuicaoLeads = v; },
    get salvarDistribuicaoLeads() { return salvarDistribuicaoLeads; }, set salvarDistribuicaoLeads(v) { salvarDistribuicaoLeads = v; },
    get inferRRBotaoTipo() { return inferRRBotaoTipo; }, set inferRRBotaoTipo(v) { inferRRBotaoTipo = v; },
    get limparValorRRBotao() { return limparValorRRBotao; }, set limparValorRRBotao(v) { limparValorRRBotao = v; },
    get parseRRBotoes() { return parseRRBotoes; }, set parseRRBotoes(v) { parseRRBotoes = v; },
    get isRRBotoesAtivo() { return isRRBotoesAtivo; }, set isRRBotoesAtivo(v) { isRRBotoesAtivo = v; },
    get toggleRRBotoesSection() { return toggleRRBotoesSection; }, set toggleRRBotoesSection(v) { toggleRRBotoesSection = v; },
    get syncRRBotoesAddBtn() { return syncRRBotoesAddBtn; }, set syncRRBotoesAddBtn(v) { syncRRBotoesAddBtn = v; },
    get onRRBotaoTipoChange() { return onRRBotaoTipoChange; }, set onRRBotaoTipoChange(v) { onRRBotaoTipoChange = v; },
    get addRRBotaoRow() { return addRRBotaoRow; }, set addRRBotaoRow(v) { addRRBotaoRow = v; },
    get resetRRBotoesRows() { return resetRRBotoesRows; }, set resetRRBotoesRows(v) { resetRRBotoesRows = v; },
    get collectRRBotoes() { return collectRRBotoes; }, set collectRRBotoes(v) { collectRRBotoes = v; },
    get textoParaExibir() { return textoParaExibir; }, set textoParaExibir(v) { textoParaExibir = v; },
    get textoCompletoParaTooltip() { return textoCompletoParaTooltip; }, set textoCompletoParaTooltip(v) { textoCompletoParaTooltip = v; },
    get renderRespostasRapidasList() { return renderRespostasRapidasList; }, set renderRespostasRapidasList(v) { renderRespostasRapidasList = v; },
    get abrirModalRespostaRapidaPorIndice() { return abrirModalRespostaRapidaPorIndice; }, set abrirModalRespostaRapidaPorIndice(v) { abrirModalRespostaRapidaPorIndice = v; },
    get abrirModalRespostaRapida() { return abrirModalRespostaRapida; }, set abrirModalRespostaRapida(v) { abrirModalRespostaRapida = v; },
    get renderRRPreviewFromSlots() { return renderRRPreviewFromSlots; }, set renderRRPreviewFromSlots(v) { renderRRPreviewFromSlots = v; },
    get fecharModalRespostaRapida() { return fecharModalRespostaRapida; }, set fecharModalRespostaRapida(v) { fecharModalRespostaRapida = v; },
    get formatFileSize() { return formatFileSize; }, set formatFileSize(v) { formatFileSize = v; },
    get handleMediaUploadRR() { return handleMediaUploadRR; }, set handleMediaUploadRR(v) { handleMediaUploadRR = v; },
    get removeMediaRR() { return removeMediaRR; }, set removeMediaRR(v) { removeMediaRR = v; },
    get salvarRespostaRapida() { return salvarRespostaRapida; }, set salvarRespostaRapida(v) { salvarRespostaRapida = v; },
    get excluirRespostaRapida() { return excluirRespostaRapida; }, set excluirRespostaRapida(v) { excluirRespostaRapida = v; },
    get carregarDadosUsuario() { return carregarDadosUsuario; }, set carregarDadosUsuario(v) { carregarDadosUsuario = v; },
    get initPasswordToggles() { return initPasswordToggles; }, set initPasswordToggles(v) { initPasswordToggles = v; },
    get updatePasswordStrength() { return updatePasswordStrength; }, set updatePasswordStrength(v) { updatePasswordStrength = v; },
    get validatePassword() { return validatePassword; }, set validatePassword(v) { validatePassword = v; },
    get aplicarAvatarPerfil() { return aplicarAvatarPerfil; }, set aplicarAvatarPerfil(v) { aplicarAvatarPerfil = v; },
    get uploadAvatar() { return uploadAvatar; }, set uploadAvatar(v) { uploadAvatar = v; },
    get salvarInformacoesPessoais() { return salvarInformacoesPessoais; }, set salvarInformacoesPessoais(v) { salvarInformacoesPessoais = v; },
    get redefinirSenha() { return redefinirSenha; }, set redefinirSenha(v) { redefinirSenha = v; },
    get logout() { return logout; }, set logout(v) { logout = v; },
    get showToast() { return showToast; }, set showToast(v) { showToast = v; },
    get showSuccess() { return showSuccess; }, set showSuccess(v) { showSuccess = v; },
    get showError() { return showError; }, set showError(v) { showError = v; },
    get showConfirmDialog() { return showConfirmDialog; }, set showConfirmDialog(v) { showConfirmDialog = v; },
    get verificarMostrarMenuAdmin() { return verificarMostrarMenuAdmin; }, set verificarMostrarMenuAdmin(v) { verificarMostrarMenuAdmin = v; },
    get inicializarPagina() { return inicializarPagina; }, set inicializarPagina(v) { inicializarPagina = v; },
    get toggleMobileMenu() { return toggleMobileMenu; }, set toggleMobileMenu(v) { toggleMobileMenu = v; },
    get openMobileMenu() { return openMobileMenu; }, set openMobileMenu(v) { openMobileMenu = v; },
    get closeMobileMenu() { return closeMobileMenu; }, set closeMobileMenu(v) { closeMobileMenu = v; },
    get initMenuToggleVisibility() { return initMenuToggleVisibility; }, set initMenuToggleVisibility(v) { initMenuToggleVisibility = v; },
    get normalizeMenuOcultarId() { return normalizeMenuOcultarId; }, set normalizeMenuOcultarId(v) { normalizeMenuOcultarId = v; },
    get applyMenuOcultarClasses() { return applyMenuOcultarClasses; }, set applyMenuOcultarClasses(v) { applyMenuOcultarClasses = v; },
    get initMenuOcultar() { return initMenuOcultar; }, set initMenuOcultar(v) { initMenuOcultar = v; },
    get clearMenuOcultarCache() { return clearMenuOcultarCache; }, set clearMenuOcultarCache(v) { clearMenuOcultarCache = v; },
    get initSidebarAndTheme() { return initSidebarAndTheme; }, set initSidebarAndTheme(v) { initSidebarAndTheme = v; },
    get applyDarkMode() { return applyDarkMode; }, set applyDarkMode(v) { applyDarkMode = v; },
    get initDarkMode() { return initDarkMode; }, set initDarkMode(v) { initDarkMode = v; },
    get remetenteSmtpEstaConfigurado() { return remetenteSmtpEstaConfigurado; }, set remetenteSmtpEstaConfigurado(v) { remetenteSmtpEstaConfigurado = v; },
    get carregarRemetentesEmails() { return carregarRemetentesEmails; }, set carregarRemetentesEmails(v) { carregarRemetentesEmails = v; },
    get abrirModalRemetenteEmail() { return abrirModalRemetenteEmail; }, set abrirModalRemetenteEmail(v) { abrirModalRemetenteEmail = v; },
    get fecharModalRemetenteEmail() { return fecharModalRemetenteEmail; }, set fecharModalRemetenteEmail(v) { fecharModalRemetenteEmail = v; },
    get coletarSmtpRemetenteDoForm() { return coletarSmtpRemetenteDoForm; }, set coletarSmtpRemetenteDoForm(v) { coletarSmtpRemetenteDoForm = v; },
    get salvarRemetenteEmail() { return salvarRemetenteEmail; }, set salvarRemetenteEmail(v) { salvarRemetenteEmail = v; },
    get enviarTesteRemetenteEmail() { return enviarTesteRemetenteEmail; }, set enviarTesteRemetenteEmail(v) { enviarTesteRemetenteEmail = v; },
    get definirRemetenteEmailPadrao() { return definirRemetenteEmailPadrao; }, set definirRemetenteEmailPadrao(v) { definirRemetenteEmailPadrao = v; },
    get excluirRemetenteEmail() { return excluirRemetenteEmail; }, set excluirRemetenteEmail(v) { excluirRemetenteEmail = v; },
});

// Enquanto este código roda, document.readyState é 'loading' (como no <script> do HTML antigo).
documentoCarregando();
// Variaveis globais
let secureUserId = null;
let statusBloqueado = false;

// getCookie: web/nucleo/cookies.js

// setCookie: web/nucleo/cookies.js

async function obterUserIdComStatus() {
    let contaId = null;
    if (window.supabase) {
        try {
            const { data: { user }, error: userError } = await window.supabase.auth.getUser();
            if (!userError && user && user.id) {
                const cookieContaId = getCookie('userId');
                let usuarioData = null;
                let usuarioError = null;
                if (cookieContaId && /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(cookieContaId)) {
                    const res = await window.supabase
                        .from('SAAS_Usuarios')
                        .select('contaId, SAAS_Contas(status)')
                        .eq('auth_user_id', user.id)
                        .eq('contaId', cookieContaId)
                        .maybeSingle();
                    usuarioData = res.data;
                    usuarioError = res.error;
                }
                if (!usuarioData) {
                    const res = await window.supabase
                        .from('SAAS_Usuarios')
                        .select('contaId, SAAS_Contas(status)')
                        .eq('auth_user_id', user.id)
                        .order('created_at', { ascending: true })
                        .limit(1)
                        .maybeSingle();
                    usuarioData = res.data;
                    usuarioError = res.error;
                }
                if (!usuarioError && usuarioData && usuarioData.contaId) {
                    const status = usuarioData?.SAAS_Contas?.status;
                    if (status === false) {
                        logoutAndRedirectAcessoBloqueado();
                        throw new Error('STATUS_BLOQUEADO');
                    }
                    contaId = usuarioData.contaId;
                    setCookie('userId', contaId, 7);
                }
            }
        } catch (error) {
            if (error.message === 'STATUS_BLOQUEADO') throw error;
            console.error('Erro ao obter usuario do Supabase:', error);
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
    if (contaId && /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(contaId)) return contaId;
    return null;
}

function logoutAndRedirectAcessoBloqueado() {
    statusBloqueado = true;
    document.cookie = 'userId=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;';
    document.cookie = 'idLista=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;';
    document.cookie = 'idConexao=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;';
    document.cookie = 'idDisparo=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;';
    sessionStorage.clear();
    localStorage.clear();
    window.location.replace('__HUB_BACK_URL__/acesso-bloqueado');
    if (window.supabase) { window.supabase.auth.signOut().catch(() => {}); }
}

async function carregarVersao() {
    // Versão da imagem instalada: o servidor já escreve no HTML (render.js).
}

async function checkAuth() {
    if (!window.supabase) { window.location.href = '__HUB_BACK_URL__/login'; return null; }
    const { data: { session }, error: sessionError } = await window.supabase.auth.getSession();
    if (sessionError || !session || !session.user) { window.location.href = '__HUB_BACK_URL__/login'; return null; }
    let contaId;
    try { contaId = await obterUserIdComStatus(); } catch (error) { if (error.message === 'STATUS_BLOQUEADO') return null; throw error; }
    if (!contaId) { window.location.href = '__HUB_BACK_URL__/login'; return null; }
    return contaId;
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

function toggleConfigSection(headerEl) {
    const section = headerEl.closest('.config-section');
    if (section) section.classList.toggle('collapsed');
}

let _usuarioEhAdminConta = false;
let _configApiOficialDisponivel = false;
let _configIaChaveCliente = false;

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

async function aplicarVisibilidadeTabTemplatesApiOficial() {
    const tabBtn = document.getElementById('configTabTemplatesApiOficial');
    _configApiOficialDisponivel = await verificarConfigApiOficialDisponivel();
    const display = _configApiOficialDisponivel ? '' : 'none';
    if (tabBtn) tabBtn.style.display = display;
    if (!_configApiOficialDisponivel) {
        const activeTab = document.querySelector('.config-tab.active[data-tab="templates-api-oficial"]');
        if (activeTab) switchConfigTab('perfil');
    }
}

async function obterRegistroUsuarioConta(contaId) {
    if (!window.supabase || !contaId) return null;
    try {
        const { data: { user } } = await window.supabase.auth.getUser();
        if (!user) return null;
        const { data, error } = await window.supabase
            .from('SAAS_Usuarios')
            .select('funcao, super_admin')
            .eq('contaId', contaId)
            .eq('auth_user_id', user.id)
            .maybeSingle();
        if (error || !data) return null;
        return data;
    } catch (e) {
        return null;
    }
}

async function usuarioEhAdminConta(contaId) {
    const registro = await obterRegistroUsuarioConta(contaId);
    return !!(registro && (registro.funcao === 'admin' || registro.super_admin === true));
}

// Chave de IA da conta: o servidor nunca devolve a chave, só se está cadastrada e o final.
const CONFIG_IA_CONTA_URL = '__HUB_BACK_URL__/config-ia-conta';
const SALVAR_CHAVE_IA_URL = '__HUB_BACK_URL__/salvar-chave-ia';

async function postIaConta(url, body) {
    const res = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body || {})
    });
    let json = null;
    try { json = await res.json(); } catch (_) { json = null; }
    if (!res.ok || (json && json.ok === false)) {
        throw new Error((json && json.error) || 'Erro ao falar com o servidor.');
    }
    return json || {};
}

function renderStatusChaveIa(info) {
    const statusEl = document.getElementById('iaChaveStatus');
    const removerBtn = document.getElementById('iaChaveRemoverBtn');
    const salvarBtn = document.getElementById('iaChaveSalvarBtn');
    const input = document.getElementById('iaChaveInput');
    if (statusEl) {
        statusEl.className = 'mb-5 text-sm font-bold ' + (info.configurada ? 'text-emerald-600' : 'text-amber-600');
        statusEl.innerHTML = info.configurada
            ? '<i class="fa-solid fa-circle-check"></i> Chave cadastrada (' + (info.final || 'oculta') + ')'
            : '<i class="fa-solid fa-triangle-exclamation"></i> Nenhuma chave cadastrada: a IA da sua conta fica parada até você cadastrar.';
    }
    const podeEditar = _usuarioEhAdminConta;
    if (removerBtn) removerBtn.style.display = info.configurada && podeEditar ? '' : 'none';
    if (salvarBtn) salvarBtn.style.display = podeEditar ? '' : 'none';
    if (input) {
        input.disabled = !podeEditar;
        input.placeholder = podeEditar ? 'sk-...' : 'Só administradores da conta podem alterar a chave';
    }
}

async function aplicarVisibilidadeTabIa() {
    const tabBtn = document.getElementById('configTabIa');
    let info = null;
    try { info = await postIaConta(CONFIG_IA_CONTA_URL); } catch (e) { info = null; }
    _configIaChaveCliente = !!(info && info.iaChaveCliente);
    if (tabBtn) tabBtn.style.display = _configIaChaveCliente ? '' : 'none';
    if (_configIaChaveCliente) {
        renderStatusChaveIa(info);
    } else {
        const activeTab = document.querySelector('.config-tab.active[data-tab="ia"]');
        if (activeTab) switchConfigTab('perfil');
    }
}

async function salvarChaveIaConta(remover = false) {
    const input = document.getElementById('iaChaveInput');
    const btn = document.getElementById(remover ? 'iaChaveRemoverBtn' : 'iaChaveSalvarBtn');
    const apikey = remover ? '' : (input?.value || '').trim();
    if (!remover && !apikey) {
        showError('Cole a API key da OpenAI antes de salvar.');
        return;
    }
    const htmlOriginal = btn ? btn.innerHTML : '';
    try {
        if (btn) { btn.disabled = true; btn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> ' + (remover ? 'Removendo...' : 'Testando...'); }
        const info = await postIaConta(SALVAR_CHAVE_IA_URL, { apikey });
        if (input) input.value = '';
        renderStatusChaveIa(info);
        showSuccess(remover ? 'Chave de IA removida.' : 'Chave de IA salva e testada com sucesso.');
    } catch (e) {
        showError(e.message || 'Não foi possível salvar a chave.');
    } finally {
        if (btn) { btn.disabled = false; btn.innerHTML = htmlOriginal; }
    }
}

function removerChaveIaConta() {
    if (!confirm('Remover a chave de IA? Os agentes de IA da conta param de responder até você cadastrar outra.')) return;
    salvarChaveIaConta(true);
}

// Pixel da Meta: o servidor guarda o token e só devolve os últimos dígitos.
const PIXEL_STATUS_URL = '__HUB_BACK_URL__/pixel-meta/status';
const PIXEL_SALVAR_URL = '__HUB_BACK_URL__/pixel-meta/salvar';
let _pixelInfo = null;

function formatarDataPixel(iso) {
    if (!iso) return '';
    try { return new Date(iso).toLocaleString('pt-BR', { dateStyle: 'short', timeStyle: 'short' }); } catch (_) { return ''; }
}

function renderHistoricoPixel(lista) {
    const card = document.getElementById('pixelHistoricoCard');
    const mount = document.getElementById('pixelHistoricoList');
    if (!card || !mount) return;
    if (!Array.isArray(lista) || !lista.length) { card.style.display = 'none'; return; }
    card.style.display = '';
    const cores = { enviado: 'text-emerald-600', erro: 'text-red-600', descartado: 'text-slate-400', pendente: 'text-amber-600', enviando: 'text-amber-600' };
    const nomes = { enviado: 'Enviado', erro: 'Erro', descartado: 'Descartado', pendente: 'Na fila', enviando: 'Enviando' };
    mount.innerHTML = lista.map(ev => {
        const valor = ev.valor != null && Number(ev.valor) > 0
            ? Number(ev.valor).toLocaleString('pt-BR', { style: 'currency', currency: ev.moeda || 'BRL' }) : '';
        const origem = ev.origem === 'crm' ? 'Venda no CRM' : 'Chat';
        const erro = ev.erro && ev.status !== 'enviado' ? '<p class="text-xs text-slate-500 mt-1">' + escapeHtmlConfig(ev.erro) + '</p>' : '';
        return '<div class="py-3 flex items-start justify-between gap-4"><div class="min-w-0">' +
            '<p class="text-sm font-bold text-slate-800">' + escapeHtmlConfig(ev.evento) + (valor ? ' · ' + escapeHtmlConfig(valor) : '') + '</p>' +
            '<p class="text-xs text-slate-400">' + escapeHtmlConfig(origem) + ' · ' + escapeHtmlConfig(formatarDataPixel(ev.created_at)) + '</p>' + erro +
            '</div><span class="text-xs font-bold whitespace-nowrap ' + (cores[ev.status] || 'text-slate-500') + '">' + escapeHtmlConfig(nomes[ev.status] || ev.status) + '</span></div>';
    }).join('');
}

function renderPixelMeta(info) {
    _pixelInfo = info || {};
    const statusEl = document.getElementById('pixelStatus');
    const podeEditar = _usuarioEhAdminConta;
    if (statusEl) {
        if (info && info.disponivel === false) {
            statusEl.className = 'mb-5 text-sm font-bold text-amber-600';
            statusEl.innerHTML = '<i class="fa-solid fa-triangle-exclamation"></i> ' + escapeHtmlConfig(info.erro || 'Pixel indisponível.');
        } else if (info && info.configurado) {
            statusEl.className = 'mb-5 text-sm font-bold text-emerald-600';
            statusEl.innerHTML = '<i class="fa-solid fa-circle-check"></i> Pixel ' + escapeHtmlConfig(info.pixelId) + ' conectado (token ' + escapeHtmlConfig(info.tokenFinal || 'oculto') + ')';
        } else if (info && info.pixelId) {
            statusEl.className = 'mb-5 text-sm font-bold text-amber-600';
            statusEl.innerHTML = '<i class="fa-solid fa-circle-pause"></i> Pixel ' + escapeHtmlConfig(info.pixelId) + ' cadastrado, mas desativado.';
        } else {
            statusEl.className = 'mb-5 text-sm font-bold text-slate-500';
            statusEl.innerHTML = '<i class="fa-solid fa-circle-info"></i> Nenhum pixel cadastrado.';
        }
    }
    const sel = document.getElementById('pixelEventoVendaSelect');
    if (sel) {
        const eventos = (info && info.eventos) || ['Purchase'];
        const atual = (info && info.eventoVenda) || 'Purchase';
        sel.innerHTML = eventos.map(ev => '<option value="' + escapeHtmlConfig(ev) + '"' + (ev === atual ? ' selected' : '') + '>' + escapeHtmlConfig(ev) + '</option>').join('');
    }
    const set = (id, v) => { const el = document.getElementById(id); if (el) { el.value = v; el.disabled = !podeEditar; } };
    set('pixelIdInput', (info && info.pixelId) || '');
    set('pixelTokenInput', '');
    set('pixelMoedaInput', (info && info.moeda) || 'BRL');
    set('pixelTestCodeInput', (info && info.testEventCode) || '');
    if (sel) sel.disabled = !podeEditar;
    const tokenInput = document.getElementById('pixelTokenInput');
    if (tokenInput) tokenInput.placeholder = !podeEditar ? 'Só administradores da conta podem alterar' : (info && info.tokenFinal ? 'Deixe em branco para manter o token atual' : 'EAAB...');
    const vendaToggle = document.getElementById('pixelEnviarVendaToggle');
    if (vendaToggle) { vendaToggle.checked = !info || info.enviarVendaCrm !== false; vendaToggle.disabled = !podeEditar; }
    const ativoToggle = document.getElementById('pixelAtivoToggle');
    if (ativoToggle) { ativoToggle.checked = !info || info.ativo !== false; ativoToggle.disabled = !podeEditar; }
    const salvarBtn = document.getElementById('pixelSalvarBtn');
    if (salvarBtn) salvarBtn.style.display = podeEditar && !(info && info.disponivel === false) ? '' : 'none';
    const removerBtn = document.getElementById('pixelRemoverBtn');
    if (removerBtn) removerBtn.style.display = podeEditar && info && info.pixelId ? '' : 'none';
    renderHistoricoPixel(info && info.historico);
}

async function carregarPixelMeta() {
    try {
        if (!_usuarioEhAdminConta) {
            const cid = await obterUserIdComStatus();
            if (cid) _usuarioEhAdminConta = await usuarioEhAdminConta(cid);
        }
        const info = await postIaConta(PIXEL_STATUS_URL, { historico: true });
        renderPixelMeta(info);
    } catch (e) {
        const statusEl = document.getElementById('pixelStatus');
        if (statusEl) { statusEl.className = 'mb-5 text-sm font-bold text-red-600'; statusEl.textContent = e.message || 'Não foi possível carregar o pixel.'; }
    }
}

async function salvarPixelMeta(remover = false) {
    const btn = document.getElementById(remover ? 'pixelRemoverBtn' : 'pixelSalvarBtn');
    const body = remover ? { remover: true } : {
        pixelId: (document.getElementById('pixelIdInput')?.value || '').trim(),
        accessToken: (document.getElementById('pixelTokenInput')?.value || '').trim(),
        eventoVenda: document.getElementById('pixelEventoVendaSelect')?.value || 'Purchase',
        moeda: (document.getElementById('pixelMoedaInput')?.value || 'BRL').trim().toUpperCase(),
        testEventCode: (document.getElementById('pixelTestCodeInput')?.value || '').trim(),
        enviarVendaCrm: !!document.getElementById('pixelEnviarVendaToggle')?.checked,
        ativo: !!document.getElementById('pixelAtivoToggle')?.checked
    };
    if (!remover && !body.pixelId) { showError('Informe o ID do pixel.'); return; }
    if (!remover && !body.accessToken && !(_pixelInfo && _pixelInfo.tokenFinal)) { showError('Informe o token de acesso da API de Conversões.'); return; }
    const htmlOriginal = btn ? btn.innerHTML : '';
    try {
        if (btn) { btn.disabled = true; btn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> ' + (remover ? 'Removendo...' : 'Testando...'); }
        const info = await postIaConta(PIXEL_SALVAR_URL, body);
        renderPixelMeta(info);
        showSuccess(remover ? 'Pixel removido.' : 'Pixel salvo e conferido na Meta.');
    } catch (e) {
        showError(e.message || 'Não foi possível salvar o pixel.');
    } finally {
        if (btn) { btn.disabled = false; btn.innerHTML = htmlOriginal; }
    }
}

function removerPixelMeta() {
    if (!confirm('Remover o pixel? Nenhum evento será mais enviado para a Meta.')) return;
    salvarPixelMeta(true);
}

async function aplicarVisibilidadeOpcoesAvancadas(contaId) {
    const tabBtn = document.getElementById('configTabAvancadas');
    const separator = document.getElementById('configTabSeparatorAvancadas');
    const wrapper = document.getElementById('resetarDadosWrapper');
    let cid = contaId;
    if (!cid) {
        try { cid = await obterUserIdComStatus(); } catch (e) { if (e && e.message === 'STATUS_BLOQUEADO') return; }
    }
    _usuarioEhAdminConta = cid ? await usuarioEhAdminConta(cid) : false;
    const display = _usuarioEhAdminConta ? '' : 'none';
    if (tabBtn) tabBtn.style.display = display;
    if (separator) separator.style.display = display;
    if (wrapper) wrapper.style.display = display;
    if (!_usuarioEhAdminConta) {
        const activeTab = document.querySelector('.config-tab.active[data-tab="avancadas"]');
        if (activeTab) switchConfigTab('perfil');
    }
}

const CONFIG_TABS_VALIDAS = new Set([
    'perfil', 'plano', 'usuarios', 'chat', 'campos-personalizados',
    'etiquetas', 'templates-api-oficial', 'templates-disparo', 'integracoes', 'avancadas', 'ia', 'pixel'
]);
function aplicarAbaDaUrl() {
    const params = new URLSearchParams(window.location.search);
    const aba = params.get('aba') || params.get('tab');
    if (!aba || !CONFIG_TABS_VALIDAS.has(aba)) return;
    switchConfigTab(aba);
    params.delete('aba');
    params.delete('tab');
    const qs = params.toString();
    history.replaceState(null, '', window.location.pathname + (qs ? '?' + qs : '') + window.location.hash);
}

function switchConfigTab(tabId) {
    if (tabId === 'avancadas' && !_usuarioEhAdminConta) {
        tabId = 'perfil';
    }
    if (tabId === 'templates-api-oficial' && !_configApiOficialDisponivel) {
        tabId = 'perfil';
    }
    if (tabId === 'ia' && !_configIaChaveCliente) {
        tabId = 'perfil';
    }
    // Update active tab button
    document.querySelectorAll('.config-tab').forEach(btn => {
        btn.classList.toggle('active', btn.getAttribute('data-tab') === tabId);
    });
    // Show/hide panels
    document.querySelectorAll('.config-panel').forEach(panel => {
        panel.style.display = 'none';
    });
    const activePanel = document.getElementById('panel-' + tabId);
    if (activePanel) activePanel.style.display = 'block';
    if (tabId === 'campos-personalizados') {
        (async () => {
            try {
                const cid = await obterUserIdComStatus();
                if (cid) await carregarCamposPersonalizadosConfig(cid);
            } catch (e) {
                if (e && e.message !== 'STATUS_BLOQUEADO') console.warn('Campos personalizados:', e);
            }
        })();
    }
    if (tabId === 'etiquetas') {
        (async () => {
            try {
                const cid = await obterUserIdComStatus();
                if (cid) await carregarEtiquetasConfig(cid);
            } catch (e) {
                if (e && e.message !== 'STATUS_BLOQUEADO') console.warn('Etiquetas:', e);
            }
        })();
    }
    if (tabId === 'setores') {
        (async () => {
            try {
                const cid = await obterUserIdComStatus();
                if (cid) await carregarSetoresConfig(cid);
            } catch (e) {
                if (e && e.message !== 'STATUS_BLOQUEADO') console.warn('Setores:', e);
            }
        })();
    }
    if (tabId === 'templates-api-oficial') {
        (async () => {
            try {
                const cid = await obterUserIdComStatus();
                if (cid) await carregarTemplatesConfig(cid);
            } catch (e) {
                if (e && e.message !== 'STATUS_BLOQUEADO') console.warn('Templates API Oficial:', e);
            }
        })();
    }
    if (tabId === 'templates-disparo') {
        (async () => {
            try {
                const cid = await obterUserIdComStatus();
                if (cid) await carregarTemplatesDisparoConfig(cid);
            } catch (e) {
                if (e && e.message !== 'STATUS_BLOQUEADO') console.warn('Templates de disparo:', e);
            }
        })();
    }
    if (tabId === 'pixel') {
        void carregarPixelMeta();
    }
    if (tabId === 'email') {
        (async () => {
            try {
                const cid = await obterUserIdComStatus();
                if (cid) await carregarRemetentesEmails(cid);
            } catch (e) {
                if (e && e.message !== 'STATUS_BLOQUEADO') console.warn('Remetentes e-mail:', e);
            }
        })();
    }
    if (tabId === 'chat') {
        (async () => {
            try {
                const cid = await obterUserIdComStatus();
                if (cid) {
                    await carregarAtribuicaoContatosCrm(cid);
                    await carregarDistribuicaoLeads(cid);
                }
            } catch (e) {
                if (e && e.message !== 'STATUS_BLOQUEADO') console.warn('Aba chat:', e);
            }
        })();
    }
}

let campoPersonalizadoEditandoId = null;
let campoPersonalizadoAcaoId = null;
let campoPersonalizadoAcoesBotaoAtual = null;

function labelTipoCampoPersonalizado(tipo) {
    const m = { texto: 'Texto', numero: 'Numero', data: 'Data', boolean: 'Sim / Nao' };
    return m[tipo] || tipo || '—';
}

function classeTagTipoCampoPersonalizado(tipo) {
    const t = String(tipo || 'texto');
    const base = 'text-xs font-bold px-3 py-0.5 rounded-full inline-flex items-center justify-center campo-pers-tipo-tag';
    const map = {
        texto: 'bg-slate-100 text-slate-600 campo-pers-tipo--texto',
        numero: 'bg-blue-50 text-blue-700 campo-pers-tipo--numero',
        data: 'bg-violet-50 text-violet-700 campo-pers-tipo--data',
        boolean: 'bg-emerald-50 text-emerald-700 campo-pers-tipo--boolean'
    };
    return base + ' ' + (map[t] || map.texto);
}

function normalizarBuscaNomeCampoPersonalizado(str) {
    return (str || '')
        .normalize('NFD')
        .replace(/\p{M}/gu, '')
        .toLowerCase()
        .trim();
}

function htmlLinhaCampoPersonalizadoConfig(r) {
    const rid = Number(r.id);
    const desc = (r.descricao != null && String(r.descricao).trim()) ? String(r.descricao).trim() : '';
    const descBlock = desc
        ? `<p class="text-xs text-slate-500 mt-0.5 line-clamp-2">${escapeHtmlConfig(desc)}</p>`
        : '';
    const tagCls = classeTagTipoCampoPersonalizado(r.tipo);
    const tipoLabel = escapeHtmlConfig(labelTipoCampoPersonalizado(r.tipo));
    return `
                <div class="campos-personalizados-row flex items-start pl-5 pr-3 py-4 transition-colors hover:bg-slate-50">
                    <div class="min-w-0 shrink-0 max-w-md lg:max-w-lg">
                        <span class="text-sm font-semibold text-slate-900">${escapeHtmlConfig(String(r.nome || ''))}</span>
                        ${descBlock}
                    </div>
                    <div class="flex-1 min-w-6 min-h-[1px]" aria-hidden="true"></div>
                    <div class="campos-pers-col-tipo shrink-0 -ml-[30px] w-32 flex flex-col items-center justify-center self-center px-1">
                        <span class="${tagCls}">${tipoLabel}</span>
                    </div>
                    <div class="w-3 shrink-0" aria-hidden="true"></div>
                    <div class="w-14 shrink-0 flex justify-center items-start pt-0.5">
                        <button type="button" class="btn-acoes-campo-personalizado w-9 h-9 flex items-center justify-center text-slate-400 hover:text-slate-700 rounded-xl transition-colors" data-campo-id="${rid}" onclick="toggleMenuCampoPersonalizado(event, this)" title="Ações" aria-label="Abrir ações">
                            <i class="fa-solid fa-ellipsis-vertical text-sm"></i>
                        </button>
                    </div>
                </div>`;
}

function renderCamposPersonalizadosListaFiltrada() {
    const emptyEl = document.getElementById('camposPersonalizadosListEmpty');
    const listEl = document.getElementById('camposPersonalizadosList');
    const searchEl = document.getElementById('camposPersonalizadosBusca');
    if (!emptyEl || !listEl) return;
    const all = window._camposPersonalizadosListaCache || [];
    if (all.length === 0) {
        emptyEl.style.display = 'block';
        emptyEl.textContent = 'Nenhum campo cadastrado.';
        listEl.style.display = 'none';
        listEl.innerHTML = '';
        return;
    }
    const term = normalizarBuscaNomeCampoPersonalizado(searchEl ? searchEl.value : '');
    const rows = term === ''
        ? all
        : all.filter(r => normalizarBuscaNomeCampoPersonalizado(String(r.nome || '')).includes(term));
    if (rows.length === 0) {
        emptyEl.style.display = 'block';
        emptyEl.textContent = 'Nenhum campo encontrado para esta busca.';
        listEl.style.display = 'none';
        listEl.innerHTML = '';
        return;
    }
    emptyEl.style.display = 'none';
    listEl.style.display = 'block';
    listEl.innerHTML = rows.map(r => htmlLinhaCampoPersonalizadoConfig(r)).join('');
}

async function carregarCamposPersonalizadosConfig(contaId) {
    const emptyEl = document.getElementById('camposPersonalizadosListEmpty');
    const listEl = document.getElementById('camposPersonalizadosList');
    if (!window.supabase || !contaId) {
        if (emptyEl) { emptyEl.style.display = 'block'; emptyEl.textContent = 'Sessão indisponível.'; }
        if (listEl) listEl.style.display = 'none';
        return;
    }
    if (emptyEl) { emptyEl.style.display = 'block'; emptyEl.textContent = 'Carregando...'; }
    if (listEl) listEl.style.display = 'none';
    try {
        const { data, error } = await window.supabase
            .from('SAAS_Campos_Personalizados')
            .select('id, nome, descricao, tipo, created_at')
            .eq('contaId', contaId)
            .order('nome', { ascending: true });
        if (error) throw error;
        window._camposPersonalizadosListaCache = data || [];
        renderCamposPersonalizadosListaFiltrada();
    } catch (e) {
        console.error(e);
        if (emptyEl) { emptyEl.style.display = 'block'; emptyEl.textContent = 'Nao foi possível carregar os campos.'; }
        if (listEl) listEl.style.display = 'none';
    }
}

function escapeHtmlConfig(s) {
    const d = document.createElement('div');
    d.textContent = s;
    return d.innerHTML;
}

function abrirModalNovoCampoPersonalizado() {
    campoPersonalizadoEditandoId = null;
    const titulo = document.getElementById('modalCampoPersonalizadoTitulo');
    if (titulo) titulo.textContent = 'Novo campo personalizado';
    const nome = document.getElementById('modalCampoPersonalizadoNome');
    const desc = document.getElementById('modalCampoPersonalizadoDescricao');
    const tipo = document.getElementById('modalCampoPersonalizadoTipo');
    if (nome) nome.value = '';
    if (desc) desc.value = '';
    if (tipo) { tipo.value = 'texto'; tipo.disabled = false; }
    document.getElementById('modalCampoPersonalizadoOverlay')?.classList.add('show');
}

function abrirModalEditarCampoPersonalizado(id) {
    const rows = window._camposPersonalizadosListaCache || [];
    const row = rows.find(r => Number(r.id) === Number(id));
    if (!row) { showError('Campo nao encontrado.'); return; }
    campoPersonalizadoEditandoId = Number(row.id);
    const titulo = document.getElementById('modalCampoPersonalizadoTitulo');
    if (titulo) titulo.textContent = 'Editar campo personalizado';
    const nome = document.getElementById('modalCampoPersonalizadoNome');
    const desc = document.getElementById('modalCampoPersonalizadoDescricao');
    const tipo = document.getElementById('modalCampoPersonalizadoTipo');
    if (nome) nome.value = row.nome || '';
    if (desc) desc.value = row.descricao != null ? String(row.descricao) : '';
    if (tipo) {
        tipo.value = row.tipo || 'texto';
        tipo.disabled = true;
    }
    document.getElementById('modalCampoPersonalizadoOverlay')?.classList.add('show');
}

function fecharModalNovoCampoPersonalizado() {
    campoPersonalizadoEditandoId = null;
    const tipo = document.getElementById('modalCampoPersonalizadoTipo');
    const desc = document.getElementById('modalCampoPersonalizadoDescricao');
    if (tipo) tipo.disabled = false;
    if (desc) desc.value = '';
    document.getElementById('modalCampoPersonalizadoOverlay')?.classList.remove('show');
}

function fecharMenuCampoPersonalizado() {
    const menu = document.getElementById('campoPersonalizadoAcoesMenu');
    if (menu) menu.classList.remove('show');
    campoPersonalizadoAcoesBotaoAtual = null;
    campoPersonalizadoAcaoId = null;
}

function toggleMenuCampoPersonalizado(event, btn) {
    if (event) event.stopPropagation();
    const menu = document.getElementById('campoPersonalizadoAcoesMenu');
    if (!menu || !btn) return;
    fecharMenuAcoesUsuario();
    fecharMenuEtiquetaConfig();
    const idAttr = btn.getAttribute('data-campo-id');
    const idNum = idAttr != null ? parseInt(idAttr, 10) : NaN;
    campoPersonalizadoAcaoId = Number.isFinite(idNum) ? idNum : null;
    if (campoPersonalizadoAcaoId == null) return;
    if (campoPersonalizadoAcoesBotaoAtual === btn && menu.classList.contains('show')) {
        fecharMenuCampoPersonalizado();
        return;
    }
    campoPersonalizadoAcoesBotaoAtual = btn;
    const rect = btn.getBoundingClientRect();
    const menuWidth = 170;
    const menuHeight = 96;
    const margin = 8;
    let left = rect.right - menuWidth;
    if (left < margin) left = margin;
    if (left + menuWidth > window.innerWidth - margin) left = window.innerWidth - menuWidth - margin;
    let top = rect.bottom + 6;
    if (top + menuHeight > window.innerHeight - margin) top = rect.top - menuHeight - 6;
    if (top < margin) top = margin;
    menu.style.left = left + 'px';
    menu.style.top = top + 'px';
    menu.classList.add('show');
}

function editarCampoPersonalizadoDaAcao() {
    const id = campoPersonalizadoAcaoId;
    fecharMenuCampoPersonalizado();
    if (id != null) abrirModalEditarCampoPersonalizado(id);
}

function excluirCampoPersonalizadoDaAcao() {
    const id = campoPersonalizadoAcaoId;
    fecharMenuCampoPersonalizado();
    if (id != null) void excluirCampoPersonalizadoConfig(id);
}

async function excluirCampoPersonalizadoConfig(id) {
    if (!id || !window.supabase) return;
    if (!await showConfirmDialog('Excluir este campo? Todos os valores salvos nos contatos e grupos para este campo serao removidos.')) return;
    let contaId;
    try { contaId = await obterUserIdComStatus(); } catch (e) { if (e && e.message === 'STATUS_BLOQUEADO') return; showError('Sessão inválida.'); return; }
    if (!contaId) return;
    try {
        const { error } = await window.supabase.from('SAAS_Campos_Personalizados').delete().eq('id', id).eq('contaId', contaId);
        if (error) throw error;
        showSuccess('Campo excluído.');
        await carregarCamposPersonalizadosConfig(contaId);
    } catch (e) {
        console.error(e);
        showError('Nao foi possível excluir o campo.');
    }
}

async function salvarNovoCampoPersonalizado() {
    const nomeEl = document.getElementById('modalCampoPersonalizadoNome');
    const descEl = document.getElementById('modalCampoPersonalizadoDescricao');
    const tipoEl = document.getElementById('modalCampoPersonalizadoTipo');
    const nome = (nomeEl?.value || '').trim();
    const descricaoRaw = (descEl?.value || '').trim();
    const descricao = descricaoRaw === '' ? null : descricaoRaw;
    const tipo = (tipoEl?.value || 'texto').trim();
    if (!nome) { showError('Informe o nome do campo.'); return; }
    const permitidos = ['texto', 'numero', 'data', 'boolean'];
    if (!permitidos.includes(tipo)) { showError('Tipo inválido.'); return; }
    let contaId;
    try { contaId = await obterUserIdComStatus(); } catch (e) { if (e && e.message === 'STATUS_BLOQUEADO') return; showError('Sessão inválida.'); return; }
    if (!contaId || !window.supabase) { showError('Sessão inválida.'); return; }
    const btn = document.getElementById('btnSalvarCampoPersonalizado');
    if (btn) { btn.disabled = true; }
    try {
        if (campoPersonalizadoEditandoId != null) {
            const { error } = await window.supabase.from('SAAS_Campos_Personalizados').update({ nome, descricao }).eq('id', campoPersonalizadoEditandoId).eq('contaId', contaId);
            if (error) throw error;
            showSuccess('Campo atualizado.');
        } else {
            const { error } = await window.supabase.from('SAAS_Campos_Personalizados').insert({ nome, descricao, tipo, contaId });
            if (error) throw error;
            showSuccess('Campo criado com sucesso.');
        }
        fecharModalNovoCampoPersonalizado();
        await carregarCamposPersonalizadosConfig(contaId);
    } catch (e) {
        console.error(e);
        showError(campoPersonalizadoEditandoId != null ? 'Nao foi possível atualizar o campo.' : 'Nao foi possível criar o campo.');
    } finally {
        if (btn) btn.disabled = false;
    }
}

// ===== ETIQUETAS (CONFIG) =====
let etiquetaConfigModalEditandoId = null;
let etiquetaConfigAcaoId = null;
let etiquetaConfigAcoesBotaoAtual = null;

function corSeguraEtiquetaConfig(hex) {
    const h = String(hex || '').trim();
    if (/^#[0-9a-fA-F]{6}$/.test(h)) return h;
    return '#64748b';
}

function normalizarBuscaEtiquetaConfig(str) {
    return (str || '')
        .normalize('NFD')
        .replace(/\p{M}/gu, '')
        .toLowerCase()
        .trim();
}

function htmlLinhaEtiquetaConfig(r) {
    const eid = String(r.id);
    const nome = String(r.nome || '').trim() || 'Sem nome';
    const desc = (r.descricao != null && String(r.descricao).trim()) ? String(r.descricao).trim() : '';
    const descBlock = desc
        ? `<p class="text-xs text-slate-500 mt-0.5 line-clamp-2">${escapeHtmlConfig(desc)}</p>`
        : '';
    const corHex = corSeguraEtiquetaConfig(r.cor);
    const corHexEsc = escapeHtmlConfig(corHex);
    const qtdContatos = Number.isFinite(Number(r.qtdContatos)) ? Number(r.qtdContatos) : 0;
    return `
                <div class="config-etiquetas-row flex items-start pl-5 pr-3 py-4 transition-colors hover:bg-slate-50">
                    <div class="min-w-0 shrink-0 max-w-md lg:max-w-lg">
                        <span class="text-sm font-semibold text-slate-900">${escapeHtmlConfig(nome)}</span>
                        ${descBlock}
                    </div>
                    <div class="flex-1 min-w-6 min-h-[1px]" aria-hidden="true"></div>
                    <div class="config-etiquetas-col-qtd shrink-0 w-24 flex flex-col items-center justify-center self-center px-1">
                        <span class="text-sm font-semibold text-slate-700 tabular-nums">${qtdContatos}</span>
                    </div>
                    <div class="config-etiquetas-col-cor shrink-0 w-36 flex flex-row items-center justify-center gap-2 self-center px-1">
                        <span class="config-etiqueta-cor-dot" style="background-color: ${corHex}"></span>
                        <span class="text-xs font-mono text-slate-500">${corHexEsc}</span>
                    </div>
                    <div class="w-3 shrink-0" aria-hidden="true"></div>
                    <div class="w-14 shrink-0 flex justify-center items-start pt-0.5">
                        <button type="button" class="btn-acoes-etiqueta-config w-9 h-9 flex items-center justify-center text-slate-400 hover:text-slate-700 rounded-xl transition-colors" data-etiqueta-id="${escapeHtmlConfig(eid)}" onclick="toggleMenuEtiquetaConfig(event, this)" title="Ações" aria-label="Abrir ações">
                            <i class="fa-solid fa-ellipsis-vertical text-sm"></i>
                        </button>
                    </div>
                </div>`;
}

function renderEtiquetasConfigListaFiltrada() {
    const emptyEl = document.getElementById('etiquetasConfigListEmpty');
    const listEl = document.getElementById('etiquetasConfigList');
    const searchEl = document.getElementById('etiquetasConfigBusca');
    if (!emptyEl || !listEl) return;
    const all = window._etiquetasConfigListaCache || [];
    if (all.length === 0) {
        emptyEl.style.display = 'block';
        emptyEl.textContent = 'Nenhuma etiqueta cadastrada.';
        listEl.style.display = 'none';
        listEl.innerHTML = '';
        return;
    }
    const term = normalizarBuscaEtiquetaConfig(searchEl ? searchEl.value : '');
    const rows = term === ''
        ? all
        : all.filter(r => normalizarBuscaEtiquetaConfig(String(r.nome || '')).includes(term));
    if (rows.length === 0) {
        emptyEl.style.display = 'block';
        emptyEl.textContent = 'Nenhuma etiqueta encontrada para esta busca.';
        listEl.style.display = 'none';
        listEl.innerHTML = '';
        return;
    }
    emptyEl.style.display = 'none';
    listEl.style.display = 'block';
    listEl.innerHTML = rows.map(r => htmlLinhaEtiquetaConfig(r)).join('');
}

async function carregarContagensEtiquetasConfig(contaId, etiquetaIds) {
    const counts = {};
    if (!contaId || !window.supabase || !etiquetaIds || !etiquetaIds.length) return counts;
    const ids = etiquetaIds.map(function (id) { return Number(id); }).filter(function (n) { return Number.isFinite(n) && n > 0; });
    const BATCH = 10;
    for (let i = 0; i < ids.length; i += BATCH) {
        await Promise.all(ids.slice(i, i + BATCH).map(async function (eid) {
            const { count, error } = await window.supabase
                .from('SAAS_Contatos_Etiquetas')
                .select('contatoId', { count: 'exact', head: true })
                .eq('contaId', contaId)
                .eq('etiquetaId', eid);
            counts[String(eid)] = (!error && count != null) ? Number(count) : 0;
        }));
    }
    return counts;
}

async function carregarEtiquetasConfig(contaId) {
    const emptyEl = document.getElementById('etiquetasConfigListEmpty');
    const listEl = document.getElementById('etiquetasConfigList');
    if (!window.supabase || !contaId) {
        if (emptyEl) { emptyEl.style.display = 'block'; emptyEl.textContent = 'Sessão indisponível.'; }
        if (listEl) listEl.style.display = 'none';
        return;
    }
    if (emptyEl) { emptyEl.style.display = 'block'; emptyEl.textContent = 'Carregando...'; }
    if (listEl) listEl.style.display = 'none';
    try {
        const { data, error } = await window.supabase
            .from('SAAS_Etiquetas')
            .select('id, nome, descricao, cor')
            .eq('contaId', contaId)
            .order('nome', { ascending: true });
        if (error) throw error;
        const rows = data || [];
        const counts = await carregarContagensEtiquetasConfig(contaId, rows.map(function (r) { return r.id; }));
        window._etiquetasConfigListaCache = rows.map(function (r) {
            return Object.assign({}, r, { qtdContatos: counts[String(r.id)] || 0 });
        });
        renderEtiquetasConfigListaFiltrada();
    } catch (e) {
        console.error(e);
        if (emptyEl) { emptyEl.style.display = 'block'; emptyEl.textContent = 'Nao foi possível carregar as etiquetas.'; }
        if (listEl) listEl.style.display = 'none';
    }
}

function abrirModalNovaEtiquetaConfig() {
    etiquetaConfigModalEditandoId = null;
    const titulo = document.getElementById('modalEtiquetaConfigTitulo');
    if (titulo) titulo.textContent = 'Nova etiqueta';
    const nome = document.getElementById('modalEtiquetaConfigNome');
    const desc = document.getElementById('modalEtiquetaConfigDescricao');
    const picker = document.getElementById('modalEtiquetaConfigCorPicker');
    const hex = document.getElementById('modalEtiquetaConfigCorHex');
    if (nome) nome.value = '';
    if (desc) desc.value = '';
    if (picker) picker.value = '#__HUB_COR__';
    if (hex) hex.value = '#__HUB_COR__';
    document.getElementById('modalEtiquetaConfigOverlay')?.classList.add('show');
}

function abrirModalEditarEtiquetaConfig(id) {
    const rows = window._etiquetasConfigListaCache || [];
    const row = rows.find(r => String(r.id) === String(id));
    if (!row) { showError('Etiqueta nao encontrada.'); return; }
    etiquetaConfigModalEditandoId = row.id;
    const titulo = document.getElementById('modalEtiquetaConfigTitulo');
    if (titulo) titulo.textContent = 'Editar etiqueta';
    const nome = document.getElementById('modalEtiquetaConfigNome');
    const desc = document.getElementById('modalEtiquetaConfigDescricao');
    const picker = document.getElementById('modalEtiquetaConfigCorPicker');
    const hex = document.getElementById('modalEtiquetaConfigCorHex');
    const cor = corSeguraEtiquetaConfig(row.cor);
    if (nome) nome.value = row.nome || '';
    if (desc) desc.value = row.descricao != null ? String(row.descricao) : '';
    if (picker) picker.value = cor;
    if (hex) hex.value = cor;
    document.getElementById('modalEtiquetaConfigOverlay')?.classList.add('show');
}

function fecharModalEtiquetaConfig() {
    etiquetaConfigModalEditandoId = null;
    document.getElementById('modalEtiquetaConfigOverlay')?.classList.remove('show');
}

function fecharMenuEtiquetaConfig() {
    const menu = document.getElementById('etiquetaConfigAcoesMenu');
    if (menu) menu.classList.remove('show');
    etiquetaConfigAcoesBotaoAtual = null;
    etiquetaConfigAcaoId = null;
}

function toggleMenuEtiquetaConfig(event, btn) {
    if (event) event.stopPropagation();
    const menu = document.getElementById('etiquetaConfigAcoesMenu');
    if (!menu || !btn) return;
    fecharMenuAcoesUsuario();
    fecharMenuCampoPersonalizado();
    const idAttr = btn.getAttribute('data-etiqueta-id');
    etiquetaConfigAcaoId = idAttr != null && idAttr !== '' ? idAttr : null;
    if (etiquetaConfigAcaoId == null) return;
    if (etiquetaConfigAcoesBotaoAtual === btn && menu.classList.contains('show')) {
        fecharMenuEtiquetaConfig();
        return;
    }
    etiquetaConfigAcoesBotaoAtual = btn;
    const rect = btn.getBoundingClientRect();
    const menuWidth = 170;
    const menuHeight = 96;
    const margin = 8;
    let left = rect.right - menuWidth;
    if (left < margin) left = margin;
    if (left + menuWidth > window.innerWidth - margin) left = window.innerWidth - menuWidth - margin;
    let top = rect.bottom + 6;
    if (top + menuHeight > window.innerHeight - margin) top = rect.top - menuHeight - 6;
    if (top < margin) top = margin;
    menu.style.left = left + 'px';
    menu.style.top = top + 'px';
    menu.classList.add('show');
}

function editarEtiquetaConfigDaAcao() {
    const id = etiquetaConfigAcaoId;
    fecharMenuEtiquetaConfig();
    if (id != null) abrirModalEditarEtiquetaConfig(id);
}

function excluirEtiquetaConfigDaAcao() {
    const id = etiquetaConfigAcaoId;
    fecharMenuEtiquetaConfig();
    if (id != null) void excluirEtiquetaConfig(id);
}

async function excluirEtiquetaConfig(id) {
    if (!id || !window.supabase) return;
    if (!await showConfirmDialog('Excluir esta etiqueta? Ela será removida de todos os contatos onde estiver aplicada.')) return;
    let contaId;
    try { contaId = await obterUserIdComStatus(); } catch (e) { if (e && e.message === 'STATUS_BLOQUEADO') return; showError('Sessão inválida.'); return; }
    if (!contaId) return;
    if (!await usuarioEhAdminConta(contaId)) {
        showError('Apenas administradores podem excluir etiquetas.');
        return;
    }
    try {
        const { data, error } = await window.supabase.rpc('f_excluir_etiqueta', {
            p_etiqueta_id: Number(id),
            p_conta_id: contaId
        });
        if (error) throw error;
        if (data !== true) {
            showError('Nao foi possível excluir a etiqueta. Verifique suas permissoes.');
            return;
        }
        showSuccess('Etiqueta excluída.');
        await carregarEtiquetasConfig(contaId);
    } catch (e) {
        console.error(e);
        const detalhe = (e && (e.details || e.hint || e.message)) || 'Nao foi possível excluir a etiqueta.';
        showError(detalhe);
    }
}

async function salvarEtiquetaConfig() {
    const nomeEl = document.getElementById('modalEtiquetaConfigNome');
    const descEl = document.getElementById('modalEtiquetaConfigDescricao');
    const hexEl = document.getElementById('modalEtiquetaConfigCorHex');
    const pickerEl = document.getElementById('modalEtiquetaConfigCorPicker');
    const nome = (nomeEl?.value || '').trim();
    const descricaoRaw = (descEl?.value || '').trim();
    const descricao = descricaoRaw === '' ? null : descricaoRaw;
    let cor = (hexEl?.value || '').trim();
    if (!/^#[0-9a-fA-F]{6}$/.test(cor)) cor = (pickerEl?.value || '#__HUB_COR__').trim();
    if (!/^#[0-9a-fA-F]{6}$/.test(cor)) cor = '#__HUB_COR__';
    if (!nome) { showError('Informe o nome da etiqueta.'); return; }
    let contaId;
    try { contaId = await obterUserIdComStatus(); } catch (e) { if (e && e.message === 'STATUS_BLOQUEADO') return; showError('Sessão inválida.'); return; }
    if (!contaId || !window.supabase) { showError('Sessão inválida.'); return; }
    const btn = document.getElementById('btnSalvarEtiquetaConfig');
    if (btn?.disabled) return;
    if (btn) btn.disabled = true;
    const wasEdit = etiquetaConfigModalEditandoId != null;
    const editId = etiquetaConfigModalEditandoId;
    const payload = { nome, descricao, cor, contaId };
    try {
        if (wasEdit) {
            const { error } = await window.supabase.from('SAAS_Etiquetas').update({ nome, descricao, cor }).eq('id', editId).eq('contaId', contaId);
            if (error) throw error;
            showSuccess('Etiqueta atualizada.');
        } else {
            const { error } = await window.supabase.from('SAAS_Etiquetas').insert(payload);
            if (error) throw error;
            showSuccess('Etiqueta criada com sucesso.');
        }
        fecharModalEtiquetaConfig();
        await carregarEtiquetasConfig(contaId);
    } catch (e) {
        console.error(e);
        showError(wasEdit ? 'Nao foi possível atualizar a etiqueta.' : 'Nao foi possível criar a etiqueta.');
    } finally {
        if (btn) btn.disabled = false;
    }
}

// ===== Templates de disparo (API não oficial) =====
// Tabela SAAS_Templates_Disparo (SQL do setup): todos da conta leem; só admin cria/edita/exclui (RLS).
// mensagens: [{ text, media: { type, filename, link } }], o mesmo formato do create_disparo.
const TEMPLATE_DISPARO_MAX_VARIACOES = 10;
const TEMPLATE_DISPARO_MAX_MIDIA = 16 * 1024 * 1024;
const TEMPLATE_DISPARO_TIPOS_MIDIA = {
    image: { rotulo: 'Imagem', icone: 'fa-regular fa-image', accept: '.png,.jpg,.jpeg,image/png,image/jpeg' },
    video: { rotulo: 'Vídeo', icone: 'fa-solid fa-video', accept: 'video/*' },
    audio: { rotulo: 'Áudio', icone: 'fa-solid fa-music', accept: 'audio/*' },
    document: { rotulo: 'Documento', icone: 'fa-regular fa-file-lines', accept: '.pdf,.doc,.docx,.txt,.xls,.xlsx,.csv,.zip' }
};
const TEMPLATE_DISPARO_VARIAVEIS = [
    ['nome', 'Nome'], ['saudacao', 'Saudação'], ['hora', 'Hora'], ['data', 'Data'], ['diadasemana', 'Dia da semana'], ['mes', 'Mês']
];
let _templatesDisparoCache = [];
let _templatesDisparoCamposPers = [];
let _templateDisparoEditor = null; // { id, somenteLeitura, mensagens: [{ text, media, enviando }] }

function escAttrTemplateDisparo(v) {
    return String(v == null ? '' : v).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/'/g, '&#39;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function normalizarMensagensTemplateDisparo(lista) {
    return (Array.isArray(lista) ? lista : []).map(function (m) {
        const text = m && typeof m.text === 'string' ? m.text : '';
        const md = m && m.media && typeof m.media === 'object' ? m.media : null;
        const media = md && md.link && TEMPLATE_DISPARO_TIPOS_MIDIA[md.type]
            ? { type: md.type, filename: String(md.filename || 'arquivo'), link: String(md.link) }
            : null;
        return { text, media };
    });
}

function resumoTemplateDisparo(row) {
    const msgs = normalizarMensagensTemplateDisparo(row && row.mensagens);
    const primeiro = msgs.find(function (m) { return m.text.trim(); });
    const tipos = [];
    msgs.forEach(function (m) { if (m.media && !tipos.includes(m.media.type)) tipos.push(m.media.type); });
    return { qtd: msgs.length, texto: primeiro ? primeiro.text.replace(/\s+/g, ' ').trim() : '', tipos };
}

async function carregarTemplatesDisparoConfig(contaId) {
    const emptyEl = document.getElementById('templatesDisparoListEmpty');
    const listEl = document.getElementById('templatesDisparoList');
    const btnNovo = document.getElementById('btnNovoTemplateDisparo');
    const avisoMembro = document.getElementById('templatesDisparoAvisoMembro');
    if (btnNovo) btnNovo.style.display = _usuarioEhAdminConta ? '' : 'none';
    if (avisoMembro) avisoMembro.style.display = _usuarioEhAdminConta ? 'none' : '';
    if (!window.supabase || !contaId) {
        if (emptyEl) { emptyEl.style.display = 'block'; emptyEl.textContent = 'Sessão indisponível.'; }
        if (listEl) listEl.style.display = 'none';
        return;
    }
    if (emptyEl) { emptyEl.style.display = 'block'; emptyEl.textContent = 'Carregando...'; }
    if (listEl) listEl.style.display = 'none';
    try {
        const { data, error } = await window.supabase
            .from('SAAS_Templates_Disparo')
            .select('id, nome, mensagens, regras, updated_at')
            .eq('contaId', contaId)
            .order('nome', { ascending: true });
        if (error) throw error;
        _templatesDisparoCache = data || [];
        renderTemplatesDisparoLista();
        void carregarBloqueioDisparosPersonalizados(contaId);
    } catch (e) {
        console.error(e);
        _templatesDisparoCache = [];
        if (emptyEl) { emptyEl.style.display = 'block'; emptyEl.textContent = 'Não foi possível carregar os templates de disparo.'; }
        if (listEl) listEl.style.display = 'none';
    }
}

function renderTemplatesDisparoLista() {
    const emptyEl = document.getElementById('templatesDisparoListEmpty');
    const listEl = document.getElementById('templatesDisparoList');
    const searchEl = document.getElementById('templatesDisparoBusca');
    if (!emptyEl || !listEl) return;
    const all = _templatesDisparoCache || [];
    if (all.length === 0) {
        emptyEl.style.display = 'block';
        emptyEl.textContent = _usuarioEhAdminConta
            ? 'Nenhum template de disparo criado. Clique em "Novo template" para criar o primeiro.'
            : 'Nenhum template de disparo criado ainda.';
        listEl.style.display = 'none';
        listEl.innerHTML = '';
        return;
    }
    const term = normalizarBuscaEtiquetaConfig(searchEl ? searchEl.value : '');
    const rows = term === '' ? all : all.filter(function (r) { return normalizarBuscaEtiquetaConfig(String(r.nome || '')).includes(term); });
    if (rows.length === 0) {
        emptyEl.style.display = 'block';
        emptyEl.textContent = 'Nenhum template encontrado para esta busca.';
        listEl.style.display = 'none';
        listEl.innerHTML = '';
        return;
    }
    emptyEl.style.display = 'none';
    listEl.style.display = 'block';
    listEl.innerHTML = rows.map(function (r) {
        const resumo = resumoTemplateDisparo(r);
        const id = Number(r.id);
        const badges = ['<span class="tpl-disp-badge brand">' + resumo.qtd + (resumo.qtd === 1 ? ' variação' : ' variações') + '</span>']
            .concat(regrasTemplateDisparoValidas(r.regras) ? ['<span class="tpl-disp-badge"><i class="fa-regular fa-clock"></i>Regras definidas</span>'] : [])
            .concat(resumo.tipos.map(function (t) {
                const info = TEMPLATE_DISPARO_TIPOS_MIDIA[t];
                return '<span class="tpl-disp-badge"><i class="' + info.icone + '"></i>' + info.rotulo + '</span>';
            })).join('');
        const usar = '<button type="button" class="tpl-disp-acao" title="Usar em um disparo" aria-label="Usar em um disparo" onclick="event.stopPropagation(); usarTemplateDisparo(' + id + ')"><i class="fa-regular fa-paper-plane"></i></button>';
        const acoes = usar + (_usuarioEhAdminConta
            ? '<button type="button" class="tpl-disp-acao" title="Editar" aria-label="Editar template" onclick="event.stopPropagation(); abrirModalTemplateDisparo(' + id + ')"><i class="fa-solid fa-pen"></i></button>' +
              '<button type="button" class="tpl-disp-acao perigo" title="Excluir" aria-label="Excluir template" onclick="event.stopPropagation(); excluirTemplateDisparo(' + id + ')"><i class="fa-regular fa-trash-can"></i></button>'
            : '<button type="button" class="tpl-disp-acao" title="Visualizar" aria-label="Visualizar template" onclick="event.stopPropagation(); abrirModalTemplateDisparo(' + id + ')"><i class="fa-regular fa-eye"></i></button>');
        return '<div class="tpl-disp-row" onclick="abrirModalTemplateDisparo(' + id + ')">' +
            '<div class="tpl-disp-row-info">' +
                '<div class="tpl-disp-row-nome">' + escapeHtmlConfig(r.nome || 'Sem nome') + '</div>' +
                '<div class="tpl-disp-row-resumo">' + escapeHtmlConfig(resumo.texto || 'Somente mídia') + '</div>' +
            '</div>' +
            '<div class="tpl-disp-badges">' + badges + '</div>' +
            '<div class="tpl-disp-acoes">' + acoes + '</div>' +
        '</div>';
    }).join('');
}

// Regras opcionais do disparo no template: { intervalMin, intervalMax, pauseAfterMessages, pauseMinutes, startTime, endTime, selectedDays }.
function regrasTemplateDisparoValidas(r) {
    return !!(r && typeof r === 'object' && !Array.isArray(r));
}

function preencherRegrasTemplateDisparo(regras, somenteLeitura) {
    const ativo = regrasTemplateDisparoValidas(regras);
    const r = ativo ? regras : {};
    const valor = function (id, v, padrao) { const el = document.getElementById(id); if (el) el.value = v != null && v !== '' ? String(v) : padrao; };
    valor('tplRegIntervalMin', r.intervalMin, '30');
    valor('tplRegIntervalMax', r.intervalMax, '60');
    valor('tplRegPauseAfter', r.pauseAfterMessages, '20');
    valor('tplRegPauseMinutes', r.pauseMinutes, '10');
    valor('tplRegStartTime', r.startTime, '08:00');
    valor('tplRegEndTime', r.endTime, '18:00');
    const dias = ativo && Array.isArray(r.selectedDays) ? r.selectedDays.map(Number) : [1, 2, 3, 4, 5];
    document.querySelectorAll('#tplRegDias .tpl-disp-dia').forEach(function (el) {
        el.classList.toggle('ativo', dias.includes(Number(el.getAttribute('data-day'))));
    });
    const toggle = document.getElementById('modalTemplateDisparoRegrasAtivo');
    if (toggle) { toggle.checked = ativo; toggle.disabled = !!somenteLeitura; }
    const det = document.getElementById('modalTemplateDisparoRegras');
    if (det) { det.open = false; det.style.display = somenteLeitura && !ativo ? 'none' : ''; }
    atualizarRegrasTemplateDisparoUI();
}

function atualizarRegrasTemplateDisparoUI() {
    const ativo = !!document.getElementById('modalTemplateDisparoRegrasAtivo')?.checked;
    const bloqueado = !ativo || !!(_templateDisparoEditor && _templateDisparoEditor.somenteLeitura);
    document.querySelectorAll('#modalTemplateDisparoRegrasCampos input').forEach(function (el) { el.disabled = bloqueado; });
    document.querySelectorAll('#tplRegDias .tpl-disp-dia').forEach(function (el) { el.classList.toggle('desativado', bloqueado); });
    const badge = document.getElementById('modalTemplateDisparoRegrasBadge');
    if (badge) { badge.textContent = ativo ? 'Ativado' : 'Desativado'; badge.classList.toggle('brand', ativo); }
}

function alternarDiaTemplateDisparo(el) {
    if (!el || el.classList.contains('desativado')) return;
    el.classList.toggle('ativo');
}

/** null = template sem regras; { erro } = campos inválidos; { regras } = regras para salvar. */
function lerRegrasTemplateDisparo() {
    if (!document.getElementById('modalTemplateDisparoRegrasAtivo')?.checked) return null;
    const num = function (id) { return parseInt(document.getElementById(id)?.value, 10); };
    const hora = function (id) { return String(document.getElementById(id)?.value || '').slice(0, 5); };
    const intervalMin = num('tplRegIntervalMin'), intervalMax = num('tplRegIntervalMax');
    const pauseAfterMessages = num('tplRegPauseAfter'), pauseMinutes = num('tplRegPauseMinutes');
    const startTime = hora('tplRegStartTime'), endTime = hora('tplRegEndTime');
    const selectedDays = Array.from(document.querySelectorAll('#tplRegDias .tpl-disp-dia.ativo')).map(function (el) { return Number(el.getAttribute('data-day')); });
    if (!Number.isFinite(intervalMin) || intervalMin < 5) return { erro: 'Configurações do disparo: o intervalo mínimo é de 5 segundos.' };
    if (!Number.isFinite(intervalMax) || intervalMax < intervalMin) return { erro: 'Configurações do disparo: o intervalo máximo deve ser maior ou igual ao mínimo.' };
    if (!Number.isFinite(pauseAfterMessages) || pauseAfterMessages < 1 || !Number.isFinite(pauseMinutes) || pauseMinutes < 1) return { erro: 'Configurações do disparo: preencha a pausa automática (mínimo 1).' };
    if (!/^\d{2}:\d{2}$/.test(startTime) || !/^\d{2}:\d{2}$/.test(endTime)) return { erro: 'Configurações do disparo: preencha o horário de envio.' };
    if (startTime >= endTime) return { erro: 'Configurações do disparo: o horário final deve ser depois do inicial.' };
    if (!selectedDays.length) return { erro: 'Configurações do disparo: selecione pelo menos um dia da semana.' };
    return { regras: { intervalMin, intervalMax, pauseAfterMessages, pauseMinutes, startTime, endTime, selectedDays } };
}

async function carregarBloqueioDisparosPersonalizados(contaId) {
    const toggle = document.getElementById('templatesDisparoBloquearToggle');
    if (!toggle || !window.supabase || !contaId) return;
    toggle.disabled = !_usuarioEhAdminConta;
    try {
        const { data, error } = await window.supabase
            .from('SAAS_Contas')
            .select('bloquearDisparosPersonalizados')
            .eq('id', contaId)
            .maybeSingle();
        if (error) throw error;
        toggle.checked = !!(data && data.bloquearDisparosPersonalizados);
    } catch (e) {
        console.warn('Bloqueio de disparos personalizados:', e);
        toggle.checked = false;
        toggle.disabled = true;
    }
}

async function salvarBloqueioDisparosPersonalizados(input) {
    const desejado = !!input.checked;
    let contaId;
    try { contaId = await obterUserIdComStatus(); } catch (e) { input.checked = !desejado; if (e && e.message === 'STATUS_BLOQUEADO') return; showError('Sessão inválida.'); return; }
    if (!contaId || !window.supabase || !_usuarioEhAdminConta) { input.checked = !desejado; showError('Apenas administradores podem alterar esta opção.'); return; }
    input.disabled = true;
    try {
        const { data, error } = await window.supabase.rpc('f_salvar_bloqueio_disparos_personalizados', { p_conta_id: contaId, p_bloquear: desejado });
        if (error) throw error;
        if (data !== true) throw new Error('sem permissão');
        showSuccess(desejado ? 'Disparos personalizados bloqueados: só é possível disparar com template.' : 'Disparos personalizados liberados.');
    } catch (e) {
        console.error(e);
        input.checked = !desejado;
        showError('Não foi possível salvar a opção.');
    } finally {
        input.disabled = !_usuarioEhAdminConta;
    }
}

function usarTemplateDisparo(id) {
    window.location.href = '__HUB_BACK_URL__/disparos-individuais?templateDisparo=' + encodeURIComponent(id);
}

async function carregarCamposPersTemplateDisparo() {
    try {
        const contaId = await obterUserIdComStatus();
        if (!contaId || !window.supabase) return;
        const { data, error } = await window.supabase
            .from('SAAS_Campos_Personalizados')
            .select('nome')
            .eq('contaId', contaId)
            .order('nome', { ascending: true });
        if (error) throw error;
        const porChave = new Map();
        (data || []).forEach(function (row) {
            const rotulo = String(row && row.nome || '').trim();
            const chave = rotulo.toLowerCase().replace(/\s+/g, '_');
            if (chave && !porChave.has(chave)) porChave.set(chave, rotulo);
        });
        _templatesDisparoCamposPers = Array.from(porChave.entries());
    } catch (e) {
        _templatesDisparoCamposPers = [];
    }
}

function abrirModalTemplateDisparo(id) {
    let row = null;
    if (id != null) {
        row = (_templatesDisparoCache || []).find(function (r) { return String(r.id) === String(id); });
        if (!row) { showError('Template não encontrado.'); return; }
    } else if (!_usuarioEhAdminConta) {
        showError('Apenas administradores podem criar templates de disparo.');
        return;
    }
    const somenteLeitura = !_usuarioEhAdminConta;
    const mensagens = row ? normalizarMensagensTemplateDisparo(row.mensagens) : [];
    if (!mensagens.length) mensagens.push({ text: '', media: null });
    _templateDisparoEditor = { id: row ? row.id : null, somenteLeitura, mensagens };
    const titulo = document.getElementById('modalTemplateDisparoTitulo');
    if (titulo) titulo.textContent = somenteLeitura ? 'Template de disparo' : (row ? 'Editar template de disparo' : 'Novo template de disparo');
    const nome = document.getElementById('modalTemplateDisparoNome');
    if (nome) { nome.value = row ? (row.nome || '') : ''; nome.readOnly = somenteLeitura; }
    const btnSalvar = document.getElementById('btnSalvarTemplateDisparo');
    if (btnSalvar) btnSalvar.style.display = somenteLeitura ? 'none' : '';
    const btnCancelar = document.getElementById('btnCancelarTemplateDisparo');
    if (btnCancelar) btnCancelar.textContent = somenteLeitura ? 'Fechar' : 'Cancelar';
    renderVariacoesTemplateDisparo();
    preencherRegrasTemplateDisparo(row ? row.regras : null, somenteLeitura);
    document.getElementById('modalTemplateDisparoOverlay')?.classList.add('show');
    if (!somenteLeitura) {
        carregarCamposPersTemplateDisparo().then(function () {
            if (_templateDisparoEditor && !_templateDisparoEditor.somenteLeitura) renderVariacoesTemplateDisparo();
        });
    }
}

function fecharModalTemplateDisparo() {
    document.getElementById('modalTemplateDisparoOverlay')?.classList.remove('show');
    _templateDisparoEditor = null;
}

function renderVariacoesTemplateDisparo() {
    const wrap = document.getElementById('modalTemplateDisparoVariacoes');
    const ed = _templateDisparoEditor;
    if (!wrap || !ed) return;
    const ro = ed.somenteLeitura;
    const total = ed.mensagens.length;
    wrap.innerHTML = ed.mensagens.map(function (m, i) {
        let ferramentas = '';
        if (!ro) {
            const chips = TEMPLATE_DISPARO_VARIAVEIS.map(function (v) {
                return '<button type="button" class="tpl-disp-chip" onclick="inserirVariavelTemplateDisparo(' + i + ', \'' + v[0] + '\')">&lt;' + v[1] + '&gt;</button>';
            }).join('');
            const campos = _templatesDisparoCamposPers.length
                ? '<select class="tpl-disp-chip-select" aria-label="Inserir campo personalizado" onchange="if(this.value){inserirVariavelTemplateDisparo(' + i + ', this.value); this.value=\'\';}">' +
                    '<option value="">+ Campo personalizado</option>' +
                    _templatesDisparoCamposPers.map(function (c) { return '<option value="' + escAttrTemplateDisparo(c[0]) + '">' + escapeHtmlConfig(c[1]) + '</option>'; }).join('') +
                  '</select>'
                : '';
            ferramentas = '<div class="tpl-disp-ferramentas">' +
                '<button type="button" class="tpl-disp-chip" title="Negrito" onclick="formatarTextoTemplateDisparo(' + i + ', \'*\')"><strong>B</strong></button>' +
                '<button type="button" class="tpl-disp-chip" title="Itálico" onclick="formatarTextoTemplateDisparo(' + i + ', \'_\')"><em>I</em></button>' +
                chips + campos + '</div>';
        }
        let midia = '';
        if (m.enviando) {
            midia = '<div class="tpl-disp-midia-enviando"><span class="config-templates-spinner"></span> Enviando ' + escapeHtmlConfig(m.enviando) + '...</div>';
        } else if (m.media) {
            const info = TEMPLATE_DISPARO_TIPOS_MIDIA[m.media.type];
            midia = '<div class="tpl-disp-midia-atual"><i class="' + info.icone + '"></i>' +
                '<span class="tpl-disp-badge">' + info.rotulo + '</span>' +
                (/^https?:\/\//i.test(m.media.link) ? '<a href="' + escAttrTemplateDisparo(m.media.link) + '" target="_blank" rel="noopener">' + escapeHtmlConfig(m.media.filename) + '</a>' : '<a>' + escapeHtmlConfig(m.media.filename) + '</a>') +
                (ro ? '' : '<button type="button" class="tpl-disp-remover" onclick="removerMidiaTemplateDisparo(' + i + ')">Remover</button>') +
                '</div>';
        } else if (!ro) {
            midia = '<div class="tpl-disp-midias">' + Object.keys(TEMPLATE_DISPARO_TIPOS_MIDIA).map(function (tipo) {
                const info = TEMPLATE_DISPARO_TIPOS_MIDIA[tipo];
                return '<label class="tpl-disp-midia-btn"><i class="' + info.icone + '"></i>' + info.rotulo +
                    '<input type="file" accept="' + info.accept + '" onchange="enviarMidiaTemplateDisparo(' + i + ', \'' + tipo + '\', this)"></label>';
            }).join('') + '</div>';
        }
        return '<div class="tpl-disp-variacao">' +
            '<div class="tpl-disp-variacao-head">' +
                '<span class="tpl-disp-variacao-titulo">Variação ' + (i + 1) + '</span>' +
                (!ro && total > 1 ? '<button type="button" class="tpl-disp-remover" onclick="removerVariacaoTemplateDisparo(' + i + ')">Remover</button>' : '') +
            '</div>' +
            ferramentas +
            (ro && !String(m.text || '').trim() ? '' : '<textarea class="tpl-disp-textarea" data-variacao="' + i + '" placeholder="Digite a mensagem... Ex.: Olá <nome>, tudo bem?" maxlength="4096"' + (ro ? ' readonly' : '') +
                ' oninput="atualizarTextoTemplateDisparo(' + i + ', this.value)">' + escapeHtmlConfig(m.text) + '</textarea>') +
            midia +
        '</div>';
    }).join('');
    const btnAdd = document.getElementById('btnAddVariacaoTemplateDisparo');
    if (btnAdd) {
        btnAdd.style.display = ro ? 'none' : '';
        btnAdd.disabled = total >= TEMPLATE_DISPARO_MAX_VARIACOES;
    }
    const contagem = document.getElementById('modalTemplateDisparoContagem');
    if (contagem) contagem.textContent = total + (total === 1 ? ' variação' : ' variações') + (ro ? '' : ' (máx. ' + TEMPLATE_DISPARO_MAX_VARIACOES + ')');
}

function textareaVariacaoTemplateDisparo(i) {
    return document.querySelector('#modalTemplateDisparoVariacoes textarea[data-variacao="' + i + '"]');
}

function atualizarTextoTemplateDisparo(i, valor) {
    const ed = _templateDisparoEditor;
    if (ed && ed.mensagens[i]) ed.mensagens[i].text = valor;
}

function inserirVariavelTemplateDisparo(i, chave) {
    const ta = textareaVariacaoTemplateDisparo(i);
    if (!ta || ta.readOnly) return;
    const trecho = '<' + chave + '>';
    const ini = ta.selectionStart ?? ta.value.length;
    const fim = ta.selectionEnd ?? ini;
    ta.value = ta.value.slice(0, ini) + trecho + ta.value.slice(fim);
    ta.focus();
    ta.setSelectionRange(ini + trecho.length, ini + trecho.length);
    atualizarTextoTemplateDisparo(i, ta.value);
}

function formatarTextoTemplateDisparo(i, marca) {
    const ta = textareaVariacaoTemplateDisparo(i);
    if (!ta || ta.readOnly) return;
    const ini = ta.selectionStart, fim = ta.selectionEnd;
    if (ini === fim) { showError('Selecione o texto que deseja formatar.'); return; }
    ta.value = ta.value.slice(0, ini) + marca + ta.value.slice(ini, fim) + marca + ta.value.slice(fim);
    ta.focus();
    ta.setSelectionRange(fim + 2, fim + 2);
    atualizarTextoTemplateDisparo(i, ta.value);
}

function adicionarVariacaoTemplateDisparo() {
    const ed = _templateDisparoEditor;
    if (!ed || ed.somenteLeitura) return;
    if (ed.mensagens.length >= TEMPLATE_DISPARO_MAX_VARIACOES) {
        showError('Limite de ' + TEMPLATE_DISPARO_MAX_VARIACOES + ' variações por template.');
        return;
    }
    ed.mensagens.push({ text: '', media: null });
    renderVariacoesTemplateDisparo();
    textareaVariacaoTemplateDisparo(ed.mensagens.length - 1)?.focus();
}

function removerVariacaoTemplateDisparo(i) {
    const ed = _templateDisparoEditor;
    if (!ed || ed.somenteLeitura || ed.mensagens.length <= 1) return;
    ed.mensagens.splice(i, 1);
    renderVariacoesTemplateDisparo();
}

function removerMidiaTemplateDisparo(i) {
    const ed = _templateDisparoEditor;
    if (!ed || ed.somenteLeitura || !ed.mensagens[i]) return;
    ed.mensagens[i].media = null;
    renderVariacoesTemplateDisparo();
}

async function enviarMidiaTemplateDisparo(i, tipo, input) {
    const ed = _templateDisparoEditor;
    const file = input && input.files && input.files[0];
    if (!ed || ed.somenteLeitura || !file || !ed.mensagens[i]) return;
    if (tipo === 'image') {
        const ext = '.' + String(file.name.split('.').pop() || '').toLowerCase();
        if (!['image/png', 'image/jpeg', 'image/jpg'].includes(file.type) && !['.png', '.jpg', '.jpeg'].includes(ext)) {
            showError('Imagem não permitida: use PNG, JPG ou JPEG.');
            input.value = '';
            return;
        }
    }
    if (file.size > TEMPLATE_DISPARO_MAX_MIDIA) {
        showError('Arquivo muito grande: o máximo é 16MB.');
        input.value = '';
        return;
    }
    const msg = ed.mensagens[i];
    msg.enviando = file.name;
    renderVariacoesTemplateDisparo();
    try {
        const formData = new FormData();
        formData.append('file', file, file.name);
        formData.append('originalFileName', file.name);
        const response = await fetch('__HUB_BACK_URL__/uploadmedia', { method: 'POST', body: formData });
        const texto = await response.text();
        if (!response.ok) throw new Error('HTTP ' + response.status);
        let dados = null;
        try { dados = JSON.parse(texto); } catch (e) { dados = null; }
        if (!dados || !dados.link) throw new Error('Resposta inválida do servidor');
        msg.media = { type: tipo, filename: file.name, link: String(dados.link) };
        showSuccess('Arquivo "' + file.name + '" carregado.');
    } catch (e) {
        console.error('Upload template de disparo:', e);
        showError('Não foi possível enviar o arquivo: ' + (e && e.message ? e.message : e));
    } finally {
        delete msg.enviando;
        if (_templateDisparoEditor === ed) renderVariacoesTemplateDisparo();
    }
}

async function salvarTemplateDisparo() {
    const ed = _templateDisparoEditor;
    if (!ed || ed.somenteLeitura) return;
    const nome = (document.getElementById('modalTemplateDisparoNome')?.value || '').trim();
    if (!nome) { showError('Informe o nome do template.'); return; }
    if (ed.mensagens.some(function (m) { return m.enviando; })) { showError('Aguarde o envio dos arquivos terminar.'); return; }
    const mensagens = [];
    for (let i = 0; i < ed.mensagens.length; i++) {
        const m = ed.mensagens[i];
        const text = String(m.text || '').trim();
        if (!text && !m.media) { showError('A variação ' + (i + 1) + ' está vazia: escreva um texto ou anexe uma mídia (ou remova a variação).'); return; }
        const item = {};
        if (text) item.text = text;
        if (m.media) item.media = { type: m.media.type, filename: m.media.filename, link: m.media.link };
        mensagens.push(item);
    }
    if (!mensagens.some(function (m) { return m.text; })) { showError('Escreva o texto de pelo menos uma variação.'); return; }
    const regrasLidas = lerRegrasTemplateDisparo();
    if (regrasLidas && regrasLidas.erro) { showError(regrasLidas.erro); return; }
    const regras = regrasLidas ? regrasLidas.regras : null;
    let contaId;
    try { contaId = await obterUserIdComStatus(); } catch (e) { if (e && e.message === 'STATUS_BLOQUEADO') return; showError('Sessão inválida.'); return; }
    if (!contaId || !window.supabase) { showError('Sessão inválida.'); return; }
    if (!await usuarioEhAdminConta(contaId)) { showError('Apenas administradores podem salvar templates de disparo.'); return; }
    const btn = document.getElementById('btnSalvarTemplateDisparo');
    if (btn?.disabled) return;
    if (btn) btn.disabled = true;
    const editando = ed.id != null;
    try {
        if (editando) {
            const { data, error } = await window.supabase.from('SAAS_Templates_Disparo')
                .update({ nome, mensagens, regras }).eq('id', ed.id).eq('contaId', contaId).select('id');
            if (error) throw error;
            if (!data || !data.length) throw new Error('sem permissão');
            showSuccess('Template atualizado.');
        } else {
            const { error } = await window.supabase.from('SAAS_Templates_Disparo').insert({ contaId, nome, mensagens, regras });
            if (error) throw error;
            showSuccess('Template criado com sucesso.');
        }
        fecharModalTemplateDisparo();
        await carregarTemplatesDisparoConfig(contaId);
    } catch (e) {
        console.error(e);
        showError(editando ? 'Não foi possível atualizar o template.' : 'Não foi possível criar o template.');
    } finally {
        if (btn) btn.disabled = false;
    }
}

async function excluirTemplateDisparo(id) {
    if (!id || !window.supabase) return;
    const row = (_templatesDisparoCache || []).find(function (r) { return String(r.id) === String(id); });
    if (!await showConfirmDialog('Excluir o template "' + (row ? row.nome : '') + '"? Os disparos já criados com ele não mudam.')) return;
    let contaId;
    try { contaId = await obterUserIdComStatus(); } catch (e) { if (e && e.message === 'STATUS_BLOQUEADO') return; showError('Sessão inválida.'); return; }
    if (!contaId) return;
    if (!await usuarioEhAdminConta(contaId)) { showError('Apenas administradores podem excluir templates de disparo.'); return; }
    try {
        const { data, error } = await window.supabase.from('SAAS_Templates_Disparo')
            .delete().eq('id', Number(id)).eq('contaId', contaId).select('id');
        if (error) throw error;
        if (!data || !data.length) { showError('Não foi possível excluir o template. Verifique suas permissões.'); return; }
        showSuccess('Template excluído.');
        await carregarTemplatesDisparoConfig(contaId);
    } catch (e) {
        console.error(e);
        showError('Não foi possível excluir o template.');
    }
}

function initEtiquetaConfigColorInputs() {
    const picker = document.getElementById('modalEtiquetaConfigCorPicker');
    const hex = document.getElementById('modalEtiquetaConfigCorHex');
    if (!picker || !hex || picker.dataset.bound === '1') return;
    picker.dataset.bound = '1';
    picker.addEventListener('input', function() { hex.value = this.value; });
    hex.addEventListener('input', function() {
        const v = this.value.trim();
        if (/^#[0-9a-fA-F]{6}$/.test(v)) picker.value = v;
    });
}

// ===== SETORES (CONFIG) =====
let setorConfigModalEditandoId = null;
window._setoresConfigListaCache = [];
window._setoresConfigMembrosContaCache = [];

function corSeguraSetorConfig(cor) {
    const c = (cor || '').trim();
    return /^#[0-9a-fA-F]{6}$/.test(c) ? c : '#3b82f6';
}

function normalizarBuscaSetorConfig(str) {
    return (str || '').normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().trim();
}

function htmlLinhaSetorConfig(r) {
    const sid = String(r.id);
    const nome = String(r.nome || '').trim() || 'Sem nome';
    const corHex = corSeguraSetorConfig(r.cor);
    const qtdMembros = Array.isArray(r.usuarioIds) ? r.usuarioIds.length : 0;
    const qtdGerentes = Array.isArray(r.gerenteIds) ? r.gerenteIds.length : 0;
    const membrosHint = qtdMembros === 1 ? '1 membro' : qtdMembros + ' membros';
    const gerentesHint = qtdGerentes === 1 ? '1 gerente' : qtdGerentes + ' gerentes';
    return `
        <div class="config-setores-row flex items-center gap-3 pl-5 pr-4 py-3">
            <span class="config-etiqueta-cor-dot" style="background-color: ${corHex}"></span>
            <div class="min-w-0 flex-1">
                <span class="text-sm font-semibold text-slate-900">${escapeHtmlConfig(nome)}</span>
                <span class="text-xs text-slate-400 ml-2">${escapeHtmlConfig(membrosHint + ' · ' + gerentesHint)}</span>
            </div>
            <button type="button" class="w-9 h-9 flex items-center justify-center text-slate-400 hover:text-brand-600 rounded-xl transition-colors" onclick="abrirModalEditarSetorConfig('${escapeHtmlConfig(sid)}')" title="Editar setor" aria-label="Editar setor">
                <i class="fa-solid fa-pen text-sm"></i>
            </button>
        </div>`;
}

function renderSetoresConfigListaFiltrada() {
    const emptyEl = document.getElementById('setoresConfigListEmpty');
    const listEl = document.getElementById('setoresConfigList');
    const searchEl = document.getElementById('setoresConfigBusca');
    if (!emptyEl || !listEl) return;
    const all = window._setoresConfigListaCache || [];
    if (all.length === 0) {
        emptyEl.style.display = 'block';
        emptyEl.textContent = 'Nenhum setor cadastrado.';
        listEl.style.display = 'none';
        listEl.innerHTML = '';
        return;
    }
    const term = normalizarBuscaSetorConfig(searchEl ? searchEl.value : '');
    const rows = term === '' ? all : all.filter(r => normalizarBuscaSetorConfig(String(r.nome || '')).includes(term));
    if (rows.length === 0) {
        emptyEl.style.display = 'block';
        emptyEl.textContent = 'Nenhum setor encontrado.';
        listEl.style.display = 'none';
        listEl.innerHTML = '';
        return;
    }
    emptyEl.style.display = 'none';
    listEl.style.display = 'block';
    listEl.innerHTML = rows.map(r => htmlLinhaSetorConfig(r)).join('');
}

async function carregarMembrosContaParaSetores(contaId) {
    if (!window.supabase || !contaId) return [];
    const { data, error } = await window.supabase
        .from('SAAS_Usuarios')
        .select('id, nome, Email')
        .eq('contaId', contaId)
        .order('nome', { ascending: true });
    if (error) throw error;
    return data || [];
}

async function carregarSetoresConfig(contaId) {
    const emptyEl = document.getElementById('setoresConfigListEmpty');
    const listEl = document.getElementById('setoresConfigList');
    if (!window.supabase || !contaId) {
        if (emptyEl) { emptyEl.style.display = 'block'; emptyEl.textContent = 'Sessão indisponível.'; }
        if (listEl) listEl.style.display = 'none';
        return;
    }
    if (emptyEl) { emptyEl.style.display = 'block'; emptyEl.textContent = 'Carregando...'; }
    if (listEl) listEl.style.display = 'none';
    try {
        const [setoresRes, linksRes, gerentesRes, membros] = await Promise.all([
            window.supabase.from('SAAS_Setores').select('id, nome, cor').eq('contaId', contaId).order('nome', { ascending: true }),
            window.supabase.from('SAAS_Setores_Usuarios').select('setorId, usuarioId').eq('contaId', contaId),
            window.supabase.from('SAAS_Setores_Gerentes').select('setorId, usuarioId').eq('contaId', contaId),
            carregarMembrosContaParaSetores(contaId)
        ]);
        if (setoresRes.error) throw setoresRes.error;
        if (linksRes.error) throw linksRes.error;
        if (gerentesRes.error) throw gerentesRes.error;
        window._setoresConfigMembrosContaCache = membros;
        const linksBySetor = {};
        (linksRes.data || []).forEach(function (l) {
            const k = String(l.setorId);
            if (!linksBySetor[k]) linksBySetor[k] = [];
            linksBySetor[k].push(String(l.usuarioId));
        });
        const gerentesBySetor = {};
        (gerentesRes.data || []).forEach(function (l) {
            const k = String(l.setorId);
            if (!gerentesBySetor[k]) gerentesBySetor[k] = [];
            gerentesBySetor[k].push(String(l.usuarioId));
        });
        window._setoresConfigListaCache = (setoresRes.data || []).map(function (r) {
            return Object.assign({}, r, {
                usuarioIds: linksBySetor[String(r.id)] || [],
                gerenteIds: gerentesBySetor[String(r.id)] || []
            });
        });
        renderSetoresConfigListaFiltrada();
    } catch (e) {
        console.error(e);
        if (emptyEl) { emptyEl.style.display = 'block'; emptyEl.textContent = 'Nao foi possível carregar os setores.'; }
        if (listEl) listEl.style.display = 'none';
    }
}

function renderModalSetorPessoasChecklist(wrapId, checkboxClass, selectedIds) {
    const wrap = document.getElementById(wrapId);
    if (!wrap) return;
    const membros = window._setoresConfigMembrosContaCache || [];
    const sel = new Set((selectedIds || []).map(String));
    if (!membros.length) {
        wrap.innerHTML = '<p class="text-xs text-slate-400 p-2">Nenhum membro na equipe.</p>';
        return;
    }
    wrap.innerHTML = membros.map(function (m) {
        const id = String(m.id);
        const label = String((m.nome && m.nome.trim()) || (m.Email && m.Email.trim()) || 'Membro').trim();
        const checked = sel.has(id) ? ' checked' : '';
        return '<label><input type="checkbox" class="' + checkboxClass + '" value="' + escapeHtmlConfig(id) + '"' + checked + '> ' + escapeHtmlConfig(label) + '</label>';
    }).join('');
}

function renderModalSetorMembrosChecklist(selectedIds) {
    renderModalSetorPessoasChecklist('modalSetorConfigMembrosList', 'modal-setor-membro-cb', selectedIds);
}

function renderModalSetorGerentesChecklist(selectedIds) {
    renderModalSetorPessoasChecklist('modalSetorConfigGerentesList', 'modal-setor-gerente-cb', selectedIds);
}

async function abrirModalNovoSetorConfig() {
    setorConfigModalEditandoId = null;
    const titulo = document.getElementById('modalSetorConfigTitulo');
    if (titulo) titulo.textContent = 'Novo setor';
    const nome = document.getElementById('modalSetorConfigNome');
    const picker = document.getElementById('modalSetorConfigCorPicker');
    const hex = document.getElementById('modalSetorConfigCorHex');
    if (nome) nome.value = '';
    if (picker) picker.value = '#3b82f6';
    if (hex) hex.value = '#3b82f6';
    try {
        const contaId = await obterUserIdComStatus();
        window._setoresConfigMembrosContaCache = await carregarMembrosContaParaSetores(contaId);
    } catch (e) {
        if (e && e.message !== 'STATUS_BLOQUEADO') console.warn(e);
    }
    renderModalSetorMembrosChecklist([]);
    renderModalSetorGerentesChecklist([]);
    document.getElementById('modalSetorConfigOverlay')?.classList.add('show');
}

function abrirModalEditarSetorConfig(id) {
    const row = (window._setoresConfigListaCache || []).find(r => String(r.id) === String(id));
    if (!row) { showError('Setor nao encontrado.'); return; }
    setorConfigModalEditandoId = row.id;
    const titulo = document.getElementById('modalSetorConfigTitulo');
    if (titulo) titulo.textContent = 'Editar setor';
    const nome = document.getElementById('modalSetorConfigNome');
    const picker = document.getElementById('modalSetorConfigCorPicker');
    const hex = document.getElementById('modalSetorConfigCorHex');
    const cor = corSeguraSetorConfig(row.cor);
    if (nome) nome.value = row.nome || '';
    if (picker) picker.value = cor;
    if (hex) hex.value = cor;
    renderModalSetorMembrosChecklist(row.usuarioIds || []);
    renderModalSetorGerentesChecklist(row.gerenteIds || []);
    document.getElementById('modalSetorConfigOverlay')?.classList.add('show');
}

function fecharModalSetorConfig() {
    setorConfigModalEditandoId = null;
    document.getElementById('modalSetorConfigOverlay')?.classList.remove('show');
}

async function salvarSetorConfig() {
    const nomeEl = document.getElementById('modalSetorConfigNome');
    const hexEl = document.getElementById('modalSetorConfigCorHex');
    const pickerEl = document.getElementById('modalSetorConfigCorPicker');
    const nome = (nomeEl?.value || '').trim();
    let cor = (hexEl?.value || '').trim();
    if (!/^#[0-9a-fA-F]{6}$/.test(cor)) cor = (pickerEl?.value || '#3b82f6').trim();
    if (!/^#[0-9a-fA-F]{6}$/.test(cor)) cor = '#3b82f6';
    if (!nome) { showError('Informe o nome do setor.'); return; }
    const membrosSel = Array.from(document.querySelectorAll('.modal-setor-membro-cb:checked')).map(cb => cb.value);
    const gerentesSel = Array.from(document.querySelectorAll('.modal-setor-gerente-cb:checked')).map(cb => cb.value);
    let contaId;
    try { contaId = await obterUserIdComStatus(); } catch (e) { if (e && e.message === 'STATUS_BLOQUEADO') return; showError('Sessão inválida.'); return; }
    if (!contaId || !window.supabase) { showError('Sessão inválida.'); return; }
    const btn = document.getElementById('btnSalvarSetorConfig');
    if (btn?.disabled) return;
    if (btn) btn.disabled = true;
    const wasEdit = setorConfigModalEditandoId != null;
    try {
        let setorId = setorConfigModalEditandoId;
        if (wasEdit) {
            const { error } = await window.supabase.from('SAAS_Setores').update({ nome, cor }).eq('id', setorId).eq('contaId', contaId);
            if (error) throw error;
        } else {
            const { data, error } = await window.supabase.from('SAAS_Setores').insert({ nome, cor, contaId }).select('id').single();
            if (error) throw error;
            setorId = data.id;
        }
        await window.supabase.from('SAAS_Setores_Usuarios').delete().eq('setorId', setorId).eq('contaId', contaId);
        if (membrosSel.length) {
            const rows = membrosSel.map(function (uid) {
                return { setorId: setorId, usuarioId: uid, contaId: contaId };
            });
            const { error: linkErr } = await window.supabase.from('SAAS_Setores_Usuarios').insert(rows);
            if (linkErr) throw linkErr;
        }
        await window.supabase.from('SAAS_Setores_Gerentes').delete().eq('setorId', setorId).eq('contaId', contaId);
        if (gerentesSel.length) {
            const rowsGerentes = gerentesSel.map(function (uid) {
                return { setorId: setorId, usuarioId: uid, contaId: contaId };
            });
            const { error: gerErr } = await window.supabase.from('SAAS_Setores_Gerentes').insert(rowsGerentes);
            if (gerErr) throw gerErr;
        }
        showSuccess(wasEdit ? 'Setor atualizado.' : 'Setor criado com sucesso.');
        fecharModalSetorConfig();
        await carregarSetoresConfig(contaId);
    } catch (e) {
        console.error(e);
        showError(wasEdit ? 'Nao foi possível atualizar o setor.' : 'Nao foi possível criar o setor.');
    } finally {
        if (btn) btn.disabled = false;
    }
}

function initSetorConfigColorInputs() {
    const picker = document.getElementById('modalSetorConfigCorPicker');
    const hex = document.getElementById('modalSetorConfigCorHex');
    if (!picker || !hex || picker.dataset.boundSetor === '1') return;
    picker.dataset.boundSetor = '1';
    picker.addEventListener('input', function() { hex.value = this.value; });
    hex.addEventListener('input', function() {
        const v = this.value.trim();
        if (/^#[0-9a-fA-F]{6}$/.test(v)) picker.value = v;
    });
}

// ===== TEMPLATES API OFICIAL (CONFIG) =====
let _templatesConfigConexoes = [];
let _templatesConfigLista = [];
let _templatesConfigExcluindoId = null;
let _templatesConfigEventosOk = false;

function formatCategoriaTemplateConfig(cat) {
    if (!cat) return '—';
    const c = String(cat).toUpperCase();
    if (c === 'MARKETING') return 'Marketing';
    if (c === 'UTILITY') return 'Utilidade';
    return cat;
}

function formatStatusTemplateConfig(status) {
    const s = (status || 'PENDING').toUpperCase();
    const labels = {
        APPROVED: 'Aprovado',
        PENDING: 'Em análise',
        REJECTED: 'Rejeitado',
        PAUSED: 'Pausado',
        DISABLED: 'Desabilitado',
        IN_APPEAL: 'Em recurso',
        LIMIT_EXCEEDED: 'Limite excedido'
    };
    const classes = { APPROVED: 'approved', PENDING: 'pending', REJECTED: 'rejected' };
    return { label: labels[s] || status || '—', cls: classes[s] || 'other' };
}

function getCriarTemplateConfigUrl() {
    return getWebhookBaseUrl() + '/criar-template';
}

function getVisualizarTemplateConfigUrl(templateId) {
    return getCriarTemplateConfigUrl() + '?templateId=' + encodeURIComponent(templateId);
}

function initTemplatesConfigEventos() {
    if (_templatesConfigEventosOk) return;
    const btnCriar = document.getElementById('btnCriarTemplateConfig');
    const selConexao = document.getElementById('templatesConfigConexaoSelect');
    const searchNome = document.getElementById('templatesConfigSearchNome');
    const filterCat = document.getElementById('templatesConfigFilterCategoria');
    if (!btnCriar || !selConexao || !searchNome || !filterCat) return;
    _templatesConfigEventosOk = true;
    btnCriar.addEventListener('click', function (e) {
        e.preventDefault();
        navigateToPage(getCriarTemplateConfigUrl());
    });
    selConexao.addEventListener('change', function () { carregarTemplatesConfigLista(); });
    searchNome.addEventListener('input', renderTemplatesConfigLista);
    filterCat.addEventListener('change', renderTemplatesConfigLista);
}

async function carregarTemplatesConfig(contaId) {
    initTemplatesConfigEventos();
    const alertEl = document.getElementById('templatesConfigAlertConexoes');
    const contentEl = document.getElementById('templatesConfigContent');
    const select = document.getElementById('templatesConfigConexaoSelect');
    if (!window.supabase || !contaId || !alertEl || !contentEl || !select) return;

    try {
        const { data, error } = await window.supabase
            .from('SAAS_Conexões')
            .select('id, NomeConexao, Telefone, apiOficial')
            .eq('contaId', contaId)
            .eq('apiOficial', true)
            .order('created_at', { ascending: false });

        if (error) throw error;

        _templatesConfigConexoes = (data || []).filter(function (c) {
            return c.apiOficial === true || c.apiOficial === 'true';
        });

        if (!_templatesConfigConexoes.length) {
            alertEl.style.display = 'block';
            alertEl.className = 'config-templates-alert alert-warning';
            alertEl.textContent = 'Nenhuma conexão API Oficial encontrada. Conecte um número antes de gerenciar templates.';
            contentEl.style.display = 'none';
            return;
        }

        alertEl.style.display = 'none';
        contentEl.style.display = 'block';

        select.innerHTML = _templatesConfigConexoes.map(function (c) {
            const nome = c.NomeConexao || 'Conexão ' + c.id;
            const tel = c.Telefone ? ' · ' + c.Telefone : '';
            return '<option value="' + c.id + '">' + escapeHtmlConfig(nome + tel) + '</option>';
        }).join('');

        await carregarTemplatesConfigLista();
    } catch (e) {
        console.error(e);
        alertEl.style.display = 'block';
        alertEl.className = 'config-templates-alert alert-error';
        alertEl.textContent = 'Erro ao carregar conexões: ' + (e.message || 'tente novamente');
        contentEl.style.display = 'none';
    }
}

async function carregarTemplatesConfigLista() {
    const conexaoId = document.getElementById('templatesConfigConexaoSelect')?.value;
    const loadingEl = document.getElementById('templatesConfigLoading');
    const emptyEl = document.getElementById('templatesConfigEmpty');
    const tableWrap = document.getElementById('templatesConfigTableWrap');
    if (!conexaoId || !window.supabase) return;

    if (loadingEl) loadingEl.style.display = 'block';
    if (emptyEl) emptyEl.style.display = 'none';
    if (tableWrap) tableWrap.style.display = 'none';

    try {
        const { data, error } = await window.supabase
            .from('SAAS_Templates_Meta')
            .select('id, nome, idioma, categoria, status, conexaoId, created_at, componentes, variaveisCampos')
            .eq('conexaoId', conexaoId)
            .order('created_at', { ascending: false });

        if (error) throw error;
        _templatesConfigLista = data || [];
    } catch (e) {
        showError('Erro ao carregar templates: ' + (e.message || 'tente novamente'));
        _templatesConfigLista = [];
    } finally {
        if (loadingEl) loadingEl.style.display = 'none';
    }
    renderTemplatesConfigLista();
}

function parseJsonTemplateConfig(raw) {
    let atual = raw;
    for (let i = 0; i < 6 && typeof atual === 'string'; i++) {
        try { atual = JSON.parse(atual); } catch (e) { return null; }
    }
    return atual;
}

function objetoVazioConfig(v) {
    if (v == null) return true;
    if (Array.isArray(v)) return v.length === 0;
    return typeof v === 'object' && Object.keys(v).length === 0;
}

/** Mesma leitura do envio (/enviar-template): lista de componentes + variaveisCampos (coluna e blob). */
function lerEstruturaTemplateConfig(t) {
    let blob = parseJsonTemplateConfig(t.componentes);
    let componentes = [];
    let vcBlob = {};
    for (let i = 0; i < 6 && blob; i++) {
        if (Array.isArray(blob)) { componentes = blob; break; }
        if (typeof blob !== 'object') break;
        if (blob.variaveisCampos && typeof blob.variaveisCampos === 'object' && objetoVazioConfig(vcBlob)) vcBlob = blob.variaveisCampos;
        const interno = blob.componentes != null ? blob.componentes : blob.components;
        if (Array.isArray(interno)) { componentes = interno; break; }
        blob = parseJsonTemplateConfig(interno);
    }
    const vcColuna = parseJsonTemplateConfig(t.variaveisCampos);
    const variaveisCampos = Object.assign({}, vcColuna && typeof vcColuna === 'object' ? vcColuna : {});
    Object.keys(vcBlob).forEach(function (k) {
        if (!objetoVazioConfig(vcBlob[k]) || !(k in variaveisCampos)) variaveisCampos[k] = vcBlob[k];
    });
    return { componentes: componentes, variaveisCampos: variaveisCampos };
}

/** 'estrutura' = template sem componentes salvos; 'vincular' = variável {{n}} sem campo do contato. */
function pendenciaTemplateConfig(t) {
    const est = lerEstruturaTemplateConfig(t);
    if (!est.componentes.length) return 'estrutura';
    const vc = est.variaveisCampos;
    const porTipo = function (tipo) {
        return est.componentes.find(function (c) { return String(c && c.type || '').toUpperCase() === tipo; });
    };
    const indices = function (texto) {
        return Array.from(String(texto || '').matchAll(/\{\{(\d+)\}\}/g)).map(function (m) { return m[1]; });
    };
    const vinculado = function (mapa, idx) {
        const ref = mapa && typeof mapa === 'object' ? mapa[idx] : null;
        return ref != null && String(ref).trim() !== '';
    };
    const body = porTipo('BODY');
    if (body && indices(body.text).some(function (i) { return !vinculado(vc.body, i); })) return 'vincular';
    const header = porTipo('HEADER');
    if (header && String(header.format || 'TEXT').toUpperCase() === 'TEXT' &&
        indices(header.text).some(function (i) { return !vinculado(vc.header, i); })) return 'vincular';
    const botoesVc = Array.isArray(vc.buttons) ? vc.buttons : [];
    const botoes = (porTipo('BUTTONS') || {}).buttons || [];
    const botaoSemCampo = botoes.some(function (b, idx) {
        if (String(b && b.type || '').toUpperCase() !== 'URL' || !/\{\{\d+\}\}/.test(b.url || '')) return false;
        const item = botoesVc.find(function (x) { return Number(x && (x.index != null ? x.index : x.idx)) === idx; });
        const ref = item && (item.campoPadrao != null ? item.campoPadrao : (item.fieldId != null ? item.fieldId : (item.idCampo != null ? item.idCampo : item.campoId)));
        return ref == null || String(ref).trim() === '';
    });
    return botaoSemCampo ? 'vincular' : null;
}

function getTemplatesConfigFiltrados() {
    const busca = (document.getElementById('templatesConfigSearchNome')?.value || '').trim().toLowerCase();
    const cat = document.getElementById('templatesConfigFilterCategoria')?.value || '';
    return _templatesConfigLista.filter(function (t) {
        if (busca && !(t.nome || '').toLowerCase().includes(busca)) return false;
        if (cat && String(t.categoria || '').toUpperCase() !== cat) return false;
        return true;
    });
}

function renderTemplatesConfigLista() {
    const lista = getTemplatesConfigFiltrados();
    const tbody = document.getElementById('templatesConfigBody');
    const emptyEl = document.getElementById('templatesConfigEmpty');
    const tableWrap = document.getElementById('templatesConfigTableWrap');
    const emptyText = document.getElementById('templatesConfigEmptyText');
    if (!tbody || !emptyEl || !tableWrap) return;

    if (!lista.length) {
        emptyEl.style.display = 'block';
        tableWrap.style.display = 'none';
        if (emptyText) {
            emptyText.textContent = _templatesConfigLista.length
                ? 'Nenhum template corresponde aos filtros.'
                : 'Nenhum template cadastrado para esta conexão.';
        }
        tbody.innerHTML = '';
        return;
    }

    emptyEl.style.display = 'none';
    tableWrap.style.display = 'block';

    tbody.innerHTML = lista.map(function (t) {
        const st = formatStatusTemplateConfig(t.status);
        const deleting = _templatesConfigExcluindoId === t.id;
        const pendencia = pendenciaTemplateConfig(t);
        let alerta = '';
        if (pendencia === 'vincular') {
            alerta = '<button type="button" class="config-template-alerta" data-acao="vincular" title="Há variáveis sem campo do contato vinculado; o envio deste template vai falhar.">' +
                '<i class="fa-solid fa-triangle-exclamation"></i> Vincular variáveis</button>';
        } else if (pendencia === 'estrutura') {
            alerta = '<span class="config-template-alerta" title="A estrutura deste template não está salva (não foi criado pelo sistema). Exclua e crie o template novamente pelo sistema.">' +
                '<i class="fa-solid fa-triangle-exclamation"></i> Template incompleto</span>';
        }
        return '<tr data-id="' + t.id + '" class="config-template-row-clickable" role="button" tabindex="0">' +
            '<td><div class="config-template-name">' + escapeHtmlConfig(t.nome) + '</div>' +
            (t.idioma ? '<div class="config-template-lang">' + escapeHtmlConfig(t.idioma) + '</div>' : '') +
            alerta +
            '</td>' +
            '<td><span class="config-template-category">' + escapeHtmlConfig(formatCategoriaTemplateConfig(t.categoria)) + '</span></td>' +
            '<td><span class="config-template-status ' + st.cls + '">' + escapeHtmlConfig(st.label) + '</span></td>' +
            '<td class="config-templates-col-actions">' +
            '<button type="button" class="config-template-btn-delete" title="Excluir template" data-id="' + t.id + '" data-conexao="' + t.conexaoId + '" data-nome="' + escapeHtmlConfig(t.nome) + '"' + (deleting ? ' disabled' : '') + '>' +
            (deleting ? '<span class="config-templates-spinner"></span>' : '<i class="fa-solid fa-trash"></i>') +
            '</button></td></tr>';
    }).join('');

    tbody.querySelectorAll('tr.config-template-row-clickable').forEach(function (row) {
        row.addEventListener('click', function (e) {
            if (e.target.closest('.config-template-btn-delete')) return;
            navigateToPage(getVisualizarTemplateConfigUrl(row.dataset.id));
        });
        row.addEventListener('keydown', function (e) {
            if (e.key !== 'Enter' && e.key !== ' ') return;
            e.preventDefault();
            if (!e.target.closest('.config-template-btn-delete')) {
                navigateToPage(getVisualizarTemplateConfigUrl(row.dataset.id));
            }
        });
    });

    tbody.querySelectorAll('.config-template-btn-delete').forEach(function (btn) {
        btn.addEventListener('click', function () {
            excluirTemplateConfig(parseInt(btn.dataset.id, 10), parseInt(btn.dataset.conexao, 10), btn.dataset.nome);
        });
    });
}

async function excluirTemplateConfig(templateId, conexaoId, nome) {
    if (_templatesConfigExcluindoId) return;
    const msg = 'Excluir o template "' + nome + '"? Esta ação remove o template na Meta e no sistema.';
    const ok = await showConfirmDialog(msg);
    if (!ok) return;

    _templatesConfigExcluindoId = templateId;
    renderTemplatesConfigLista();

    try {
        const res = await fetch(getWebhookBaseUrl() + '/meta-excluir-template', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ conexaoId: conexaoId, templateId: templateId })
        });
        const data = await res.json().catch(function () { return {}; });
        if (!res.ok || data.ok === false) {
            const errMsg = data.error_user_msg || data.message || data.error || 'Falha ao excluir template';
            throw new Error(errMsg);
        }
        showSuccess('Template excluído com sucesso');
        _templatesConfigLista = _templatesConfigLista.filter(function (t) { return t.id !== templateId; });
        _templatesConfigExcluindoId = null;
        renderTemplatesConfigLista();
    } catch (err) {
        _templatesConfigExcluindoId = null;
        renderTemplatesConfigLista();
        showError(err.message || 'Erro ao excluir template');
    }
}

// ===== WEBHOOKS =====
const WEBHOOK_BASE_URL = getWebhookBaseUrl() + '/token';
const WEBHOOK_META_ETIQUETAS = '_idEtiquetas';
const WEBHOOK_CAMPO_PREFIX = 'cp_';
let webhookEditandoId = null;
let webhookCriadoPorTeste = false;
let _resolveConfirmarAtivarWebhook = null;

function webhookSepararMapeamento(mapeamento) {
    const bruto = mapeamento && typeof mapeamento === 'object' ? mapeamento : {};
    const paths = {};
    let idEtiquetas = [];
    Object.keys(bruto).forEach((k) => {
        if (k === WEBHOOK_META_ETIQUETAS) {
            const raw = bruto[k];
            idEtiquetas = Array.isArray(raw) ? raw.map((x) => Number(x)).filter((n) => Number.isFinite(n)) : [];
            return;
        }
        paths[k] = bruto[k];
    });
    return { paths, idEtiquetas };
}

function webhookCampoPorId(id) {
    const n = Number(id);
    if (!Number.isFinite(n)) return null;
    return (window._camposPersonalizadosListaCache || []).find((c) => Number(c.id) === n) || null;
}

function webhookEtiquetaPorId(id) {
    const n = Number(id);
    if (!Number.isFinite(n)) return null;
    return (window._etiquetasConfigListaCache || []).find((e) => Number(e.id) === n) || null;
}

function webhookIdsCamposJaMapeados(excluirSelect) {
    const ids = [];
    document.querySelectorAll('#modalWebhookFieldList [data-role="field-campo"]').forEach((sel) => {
        if (sel === excluirSelect) return;
        const v = sel.value?.trim();
        if (v) ids.push(Number(v));
    });
    return ids;
}

function webhookIdsEtiquetasJaSelecionadas(excluirSelect) {
    const ids = [];
    document.querySelectorAll('#modalWebhookEtiquetasLista [data-role="etiqueta-select"]').forEach((sel) => {
        if (sel === excluirSelect) return;
        const v = sel.value?.trim();
        if (v) ids.push(Number(v));
    });
    return ids;
}

function webhookOpcoesSelectCampo(selectedId, excludeIds) {
    const campos = window._camposPersonalizadosListaCache || [];
    const excl = new Set((excludeIds || []).map(Number));
    const sel = selectedId != null && selectedId !== '' ? Number(selectedId) : null;
    let html = '<option value="">Selecione o campo</option>';
    campos.forEach((c) => {
        const id = Number(c.id);
        if (!Number.isFinite(id)) return;
        if (excl.has(id) && id !== sel) return;
        const nome = escapeHtmlConfig(String(c.nome || 'Campo'));
        const tipo = labelTipoCampoPersonalizado(c.tipo);
        html += `<option value="${id}" data-tipo="${escapeHtmlConfig(String(c.tipo || 'texto'))}"${id === sel ? ' selected' : ''}>${nome} (${escapeHtmlConfig(tipo)})</option>`;
    });
    return html;
}

function webhookOpcoesSelectEtiqueta(selectedId, excludeIds) {
    const etiquetas = window._etiquetasConfigListaCache || [];
    const excl = new Set((excludeIds || []).map(Number));
    const sel = selectedId != null && selectedId !== '' ? Number(selectedId) : null;
    let html = '<option value="">Selecione a etiqueta</option>';
    etiquetas.forEach((e) => {
        const id = Number(e.id);
        if (!Number.isFinite(id)) return;
        if (excl.has(id) && id !== sel) return;
        html += `<option value="${id}"${id === sel ? ' selected' : ''}>${escapeHtmlConfig(String(e.nome || 'Etiqueta'))}</option>`;
    });
    return html;
}

function webhookAtualizarTagTipoCampo(item) {
    if (!item) return;
    const sel = item.querySelector('[data-role="field-campo"]');
    const tag = item.querySelector('[data-role="field-tipo-tag"]');
    if (!sel || !tag) return;
    const opt = sel.options[sel.selectedIndex];
    const tipo = opt?.dataset?.tipo || 'texto';
    tag.textContent = labelTipoCampoPersonalizado(tipo);
    tag.className = classeTagTipoCampoPersonalizado(tipo) + ' webhook-campo-tipo-tag';
    tag.setAttribute('data-role', 'field-tipo-tag');
}

function webhookHtmlItemCampoPersonalizado(campoId, pathValue, extraExcludeIds) {
    const cid = campoId != null && campoId !== '' ? String(campoId) : '';
    const exclude = [...webhookIdsCamposJaMapeados(), ...(extraExcludeIds || [])];
    const val = (pathValue || '').replace(/"/g, '&quot;').replace(/</g, '&lt;');
    const campo = cid ? webhookCampoPorId(cid) : null;
    const tipo = campo?.tipo || 'texto';
    const tagCls = classeTagTipoCampoPersonalizado(tipo);
    return `
        <div class="modal-webhook-field-item modal-webhook-field-item-extra modal-nc-field--full" style="margin-bottom: 14px;">
            <div style="display:flex; align-items:center; gap:8px; margin-bottom:6px;">
                <label class="modal-nc-label" style="margin:0;">Campo personalizado</label>
                <span class="${tagCls} webhook-campo-tipo-tag" data-role="field-tipo-tag">${escapeHtmlConfig(labelTipoCampoPersonalizado(tipo))}</span>
            </div>
            <div style="display:flex; gap:10px; align-items:center;">
                <div class="modal-nc-input-wrap" style="max-width:220px;">
                    <select class="modal-nc-select form-input-tw webhook-campo-select" data-role="field-campo" onchange="webhookOnCampoPersonalizadoChange(this)">
                        ${webhookOpcoesSelectCampo(cid, exclude)}
                    </select>
                    <i class="fa-solid fa-chevron-down modal-nc-chevron" aria-hidden="true"></i>
                </div>
                <div class="modal-nc-input-wrap" style="flex:1;">
                    <input type="text" class="modal-nc-input form-input-tw integ-pag-map-input" data-field="extra" data-role="field-path" placeholder="Arraste do payload ou digite o path" value="${val}">
                </div>
                <button type="button" class="text-slate-400 hover:text-red-500 p-1 transition-colors" onclick="webhookRemoverCampoExtra(this)" title="Remover"><i class="fa-solid fa-xmark"></i></button>
            </div>
            <div class="integ-pag-field-path" data-field-path-hint="extra"></div>
        </div>`;
}

function webhookHtmlEtiquetaRow(etiquetaId, extraExcludeIds) {
    const eid = etiquetaId != null && etiquetaId !== '' ? String(etiquetaId) : '';
    const exclude = [...webhookIdsEtiquetasJaSelecionadas(), ...(extraExcludeIds || [])];
    return `
        <div class="modal-webhook-etiqueta-row flex items-center gap-2 mb-2" data-role="etiqueta-row">
            <div class="modal-nc-input-wrap flex-1">
                <select class="modal-nc-select form-input-tw webhook-etiqueta-select" data-role="etiqueta-select" onchange="webhookOnEtiquetaChange(this)">
                    ${webhookOpcoesSelectEtiqueta(eid, exclude)}
                </select>
                <i class="fa-solid fa-chevron-down modal-nc-chevron" aria-hidden="true"></i>
            </div>
            <button type="button" class="text-slate-400 hover:text-red-500 p-1 transition-colors shrink-0" onclick="webhookRemoverEtiquetaRow(this)" title="Remover"><i class="fa-solid fa-xmark"></i></button>
        </div>`;
}

function webhookOnCampoPersonalizadoChange(selectEl) {
    const item = selectEl?.closest('.modal-webhook-field-item-extra');
    if (!item || !selectEl) return;
    const val = selectEl.value?.trim();
    if (val) {
        const duplicado = webhookIdsCamposJaMapeados(selectEl).includes(Number(val));
        if (duplicado) {
            showError('Este campo personalizado ja esta mapeado.');
            selectEl.value = '';
        }
    }
    webhookAtualizarTagTipoCampo(item);
    const pathInput = item.querySelector('[data-role="field-path"]');
    if (pathInput) {
        delete pathInput.dataset.mapPath;
        pathInput.value = '';
        pathInput.classList.remove('tagged-value');
        webhookSetFieldPathHint(pathInput, '');
    }
    atualizarChipsMensagemPadrao();
}

function webhookRemoverCampoExtra(btn) {
    btn?.closest('.modal-webhook-field-item')?.remove();
    atualizarChipsMensagemPadrao();
}

function webhookOnEtiquetaChange(selectEl) {
    if (!selectEl) return;
    const val = selectEl.value?.trim();
    if (val && webhookIdsEtiquetasJaSelecionadas(selectEl).includes(Number(val))) {
        showError('Esta etiqueta ja foi adicionada.');
        selectEl.value = '';
    }
}

function webhookRemoverEtiquetaRow(btn) {
    btn?.closest('[data-role="etiqueta-row"]')?.remove();
}

function webhookAdicionarEtiqueta() {
    const etiquetas = window._etiquetasConfigListaCache || [];
    if (!etiquetas.length) { showError('Cadastre etiquetas antes de adicionar.'); return; }
    const usadas = webhookIdsEtiquetasJaSelecionadas();
    if (usadas.length >= etiquetas.length) { showError('Todas as etiquetas ja foram adicionadas.'); return; }
    const lista = document.getElementById('modalWebhookEtiquetasLista');
    if (!lista) return;
    lista.insertAdjacentHTML('beforeend', webhookHtmlEtiquetaRow(''));
}

function preencherEtiquetasWebhook(idEtiquetas) {
    const lista = document.getElementById('modalWebhookEtiquetasLista');
    if (!lista) return;
    const ids = Array.isArray(idEtiquetas) ? idEtiquetas : [];
    if (!ids.length) { lista.innerHTML = ''; return; }
    const usadasNoLote = [];
    lista.innerHTML = ids.map((id) => {
        const row = webhookHtmlEtiquetaRow(id, usadasNoLote);
        if (id) usadasNoLote.push(Number(id));
        return row;
    }).join('');
}

function webhookObterIdEtiquetasSelecionadas() {
    const ids = [];
    document.querySelectorAll('#modalWebhookEtiquetasLista [data-role="etiqueta-select"]').forEach((sel) => {
        const v = sel.value?.trim();
        if (v && Number.isFinite(Number(v))) ids.push(Number(v));
    });
    return ids;
}

function webhookGetRawValueByPath(source, path) {
    if (!source || !path) return undefined;
    try {
        const normalized = String(path).replace(/\[(\d+)\]/g, '.$1');
        const parts = normalized.split('.').filter(Boolean);
        let curr = source;
        for (const part of parts) {
            if (curr == null) return undefined;
            curr = curr[part];
        }
        return curr;
    } catch (_) {
        return undefined;
    }
}

function webhookValorCompativelComTipo(valor, tipo) {
    if (valor === null || valor === undefined || valor === '') return true;
    const t = String(tipo || 'texto');
    if (t === 'texto') return typeof valor === 'string' || typeof valor === 'number' || typeof valor === 'boolean';
    if (t === 'numero') {
        if (typeof valor === 'number') return Number.isFinite(valor);
        const s = String(valor).trim().replace(',', '.');
        return s !== '' && !Number.isNaN(Number(s));
    }
    if (t === 'boolean') {
        if (typeof valor === 'boolean') return true;
        const s = String(valor).trim().toLowerCase();
        return ['true', 'false', '1', '0', 'sim', 'nao', 'não', 'yes', 'no', 's', 'n'].includes(s);
    }
    if (t === 'data') {
        if (valor instanceof Date && !Number.isNaN(valor.getTime())) return true;
        const s = String(valor).trim();
        if (!s) return false;
        return !Number.isNaN(Date.parse(s));
    }
    return true;
}

function webhookTipoDoItemExtra(item) {
    const sel = item?.querySelector('[data-role="field-campo"]');
    if (!sel) return 'texto';
    const opt = sel.options[sel.selectedIndex];
    return opt?.dataset?.tipo || webhookCampoPorId(sel.value)?.tipo || 'texto';
}

function webhookValidarDropCampoExtra(item, drop) {
    const sel = item?.querySelector('[data-role="field-campo"]');
    if (!sel?.value?.trim()) {
        showError('Selecione o campo personalizado antes de mapear o valor.');
        return false;
    }
    const tipo = webhookTipoDoItemExtra(item);
    let rawVal = drop?.value;
    if (drop?.path && window._webhookPayloadObj) {
        rawVal = webhookGetRawValueByPath(window._webhookPayloadObj, drop.path);
    }
    if (!webhookValorCompativelComTipo(rawVal, tipo)) {
        showError('Valor incompativel com o tipo ' + labelTipoCampoPersonalizado(tipo) + '.');
        return false;
    }
    return true;
}

function webhookChaveParaLabelChip(key) {
    if (key === WEBHOOK_META_ETIQUETAS) return null;
    if (String(key).startsWith(WEBHOOK_CAMPO_PREFIX)) {
        const campo = webhookCampoPorId(String(key).slice(WEBHOOK_CAMPO_PREFIX.length));
        return campo?.nome || key;
    }
    return key;
}

function webhookResolverChaveArmazenamentoDeToken(token) {
    const t = String(token || '').trim();
    if (!t || t === WEBHOOK_META_ETIQUETAS) return t;
    if (t.startsWith(WEBHOOK_CAMPO_PREFIX)) return t;
    if (t === 'nome' || t === 'telefone') return t;
    const campoId = webhookResolverCampoIdDeChave(t);
    if (campoId) return WEBHOOK_CAMPO_PREFIX + campoId;
    return t;
}

function webhookTokenMensagemParaLabelExibicao(token) {
    const t = String(token || '').trim();
    if (!t) return t;
    if (t.startsWith(WEBHOOK_CAMPO_PREFIX)) {
        return webhookChaveParaLabelChip(t) || t;
    }
    return t;
}

function webhookMensagemParaArmazenamento(texto) {
    const s = String(texto || '');
    if (!s.trim()) return '';
    return s.replace(/\[([^\]]+)\]/g, (_, token) => '[' + webhookResolverChaveArmazenamentoDeToken(token) + ']');
}

function webhookMensagemParaExibicao(texto) {
    const s = String(texto || '');
    if (!s.trim()) return '';
    return s.replace(/\[([^\]]+)\]/g, (_, token) => '[' + webhookTokenMensagemParaLabelExibicao(token) + ']');
}

function obterMensagemPadraoWebhookDoForm() {
    const raw = (document.getElementById('modalWebhookMensagemPadrao')?.value || '').trim();
    if (!raw) return null;
    const normalizado = webhookMensagemParaArmazenamento(raw).trim();
    return normalizado || null;
}

function webhookResolverCampoIdDeChave(key) {
    if (String(key).startsWith(WEBHOOK_CAMPO_PREFIX)) return String(key).slice(WEBHOOK_CAMPO_PREFIX.length);
    const campos = window._camposPersonalizadosListaCache || [];
    const norm = normalizarBuscaNomeCampoPersonalizado(String(key).replace(/_/g, ' '));
    const found = campos.find((c) => normalizarBuscaNomeCampoPersonalizado(c.nome) === norm || c.nome === key);
    return found ? String(found.id) : '';
}

function showConfirmarAtivarWebhook() {
    return new Promise((resolve) => {
        _resolveConfirmarAtivarWebhook = resolve;
        const modal = document.getElementById('modalConfirmarAtivarWebhook');
        if (modal) modal.classList.add('show');
    });
}

function fecharModalConfirmarAtivarWebhook(desejaAtivar) {
    const modal = document.getElementById('modalConfirmarAtivarWebhook');
    if (modal) modal.classList.remove('show');
    if (_resolveConfirmarAtivarWebhook) { _resolveConfirmarAtivarWebhook(desejaAtivar === true); _resolveConfirmarAtivarWebhook = null; }
}

function gerarUuid() {
    return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function(c) {
        const r = Math.random() * 16 | 0;
        const v = c === 'x' ? r : (r & 0x3 | 0x8);
        return v.toString(16);
    });
}

async function obterWebhooks(contaId) {
    if (!window.supabase || !contaId) return [];
    try {
        const { data, error } = await window.supabase.from('SAAS_Webhook').select('id, nome, status, tokenWebhook, mapeamento, "idAgente", "conexaoId", "ultimoPayload", teste, "mensagemPadrao"').eq('contaId', contaId).order('created_at', { ascending: false });
        if (error) { console.error('Erro ao carregar webhooks:', error); return []; }
        return (data || []).map(w => ({ id: w.id, tokenWebhook: w.tokenWebhook, nome: w.nome, status: w.status === true ? 'ativo' : 'inativo', mapeamento: w.mapeamento, idAgente: w.idAgente, conexaoId: w.conexaoId, ultimoPayload: w.ultimoPayload, teste: w.teste === true, mensagemPadrao: w.mensagemPadrao }));
    } catch (e) { console.error('Erro ao obter webhooks:', e); return []; }
}

function abrirModalWebhookPorIndice(indice) {
    const w = window._webhooksLista && window._webhooksLista[indice];
    if (w) abrirModalWebhook(w);
}

async function abrirModalWebhook(webhookEditar) {
    webhookEditandoId = webhookEditar ? webhookEditar.id : null;
    webhookCriadoPorTeste = false;
    const modal = document.getElementById('modalWebhookOverlay');
    const urlInput = document.getElementById('modalWebhookUrl');
    const nomeInput = document.getElementById('modalWebhookNome');
    const payloadEl = document.getElementById('modalWebhookPayload');
    const modalTitle = document.getElementById('modalWebhookTitle');
    if (!modal || !urlInput) return;
    if (modalTitle) modalTitle.textContent = webhookEditar ? 'Editar webhook' : 'Criar webhook';
    nomeInput.value = webhookEditar?.nome || '';
    urlInput.value = webhookEditar?.tokenWebhook ? `${WEBHOOK_BASE_URL}?id=${webhookEditar.tokenWebhook}` : `${WEBHOOK_BASE_URL}?id=${gerarUuid()}`;
    if (payloadEl) {
        if (webhookEditar?.ultimoPayload) { renderPayloadComDraggable(typeof webhookEditar.ultimoPayload === 'string' ? webhookEditar.ultimoPayload : webhookEditar.ultimoPayload); }
        else { payloadEl.classList.remove('aguardando-dados'); payloadEl.innerHTML = ''; window._webhookPayloadObj = null; }
    }
    const btnCopy = document.getElementById('btnCopyWebhook');
    const btnTest = document.getElementById('btnAtivarTeste');
    if (btnCopy) btnCopy.classList.remove('copied');
    if (btnTest) {
        const textSpan = btnTest.querySelector('.btn-test-text');
        const dot = btnTest.querySelector('.teste-dot');
        if (webhookEditar?.teste) { if (textSpan) textSpan.textContent = 'Ativo'; if (dot) { dot.classList.remove('vermelho'); dot.classList.add('verde'); } }
        else { if (textSpan) textSpan.textContent = 'Desativado'; if (dot) { dot.classList.remove('verde'); dot.classList.add('vermelho'); } }
    }
    try {
        const contaId = await obterUserIdComStatus();
        if (contaId) {
            if (!window._camposPersonalizadosListaCache?.length) await carregarCamposPersonalizadosConfig(contaId);
            if (!window._etiquetasConfigListaCache?.length) await carregarEtiquetasConfig(contaId);
        }
    } catch (_) {}
    preencherCamposWebhook(webhookEditar?.mapeamento);
    aplicarFormatoTagMapeamentoWebhook(webhookEditar?.mapeamento, webhookEditar?.ultimoPayload);
    configurarDropZonesWebhook();
    configurarAtualizarChipsAoMudarMapeamento();
    configurarDropMensagemPadrao();
    atualizarChipsMensagemPadrao();
    const btnExcluir = document.getElementById('btnExcluirWebhook');
    if (btnExcluir) btnExcluir.style.display = webhookEditar ? 'inline-flex' : 'none';
    const msgPadraoEl = document.getElementById('modalWebhookMensagemPadrao');
    if (msgPadraoEl) msgPadraoEl.value = webhookMensagemParaExibicao(webhookEditar?.mensagemPadrao || '');
    modal.classList.add('show');
    carregarConexoesWebhook(webhookEditar?.conexaoId);
    carregarAgentesWebhook().then(() => {
        const sel = document.getElementById('modalWebhookAgente');
        if (sel && webhookEditar?.idAgente) { const opt = sel.querySelector(`option[value="${webhookEditar.idAgente}"]`); if (opt) opt.selected = true; else sel.value = String(webhookEditar.idAgente); }
    });
}

function preencherCamposWebhook(mapeamento) {
    const fieldList = document.getElementById('modalWebhookFieldList');
    if (!fieldList) return;
    const { paths, idEtiquetas } = webhookSepararMapeamento(mapeamento);
    const padrao = [
        { key: 'nome', label: 'Nome *', placeholder: 'Campo do payload (ex: nome)' },
        { key: 'telefone', label: 'Telefone *', placeholder: 'Campo do payload (ex: phone)' }
    ];
    const map = paths || {};
    const extras = Object.keys(map).filter(k => k !== 'nome' && k !== 'telefone');
    const camposUsadosNoLote = [];
    let html = padrao.map(p => `
        <div class="modal-webhook-field-item modal-nc-field--full" style="margin-bottom: 14px;">
            <label class="modal-nc-label">${p.label}</label>
            <div class="modal-nc-input-wrap">
                <input type="text" class="modal-nc-input form-input-tw integ-pag-map-input" data-field="${p.key}" placeholder="${p.placeholder}" value="${(map[p.key] || '').replace(/"/g, '&quot;')}">
            </div>
            <div class="integ-pag-field-path" data-field-path-hint="${p.key}"></div>
        </div>
    `).join('');
    extras.forEach(k => {
        const val = map[k] || '';
        const campoId = webhookResolverCampoIdDeChave(k);
        html += webhookHtmlItemCampoPersonalizado(campoId, val, camposUsadosNoLote);
        if (campoId) camposUsadosNoLote.push(Number(campoId));
    });
    fieldList.innerHTML = html || `
        <div class="modal-webhook-field-item modal-nc-field--full" style="margin-bottom: 14px;">
            <label class="modal-nc-label">Nome <span class="modal-nc-req">*</span></label>
            <div class="modal-nc-input-wrap">
                <input type="text" class="modal-nc-input form-input-tw integ-pag-map-input" data-field="nome" placeholder="Campo do payload (ex: nome)">
            </div>
            <div class="integ-pag-field-path" data-field-path-hint="nome"></div>
        </div>
        <div class="modal-webhook-field-item modal-nc-field--full" style="margin-bottom: 14px;">
            <label class="modal-nc-label">Telefone <span class="modal-nc-req">*</span></label>
            <div class="modal-nc-input-wrap">
                <input type="text" class="modal-nc-input form-input-tw integ-pag-map-input" data-field="telefone" placeholder="Campo do payload (ex: phone)">
            </div>
            <div class="integ-pag-field-path" data-field-path-hint="telefone"></div>
        </div>
    `;
    preencherEtiquetasWebhook(idEtiquetas);
}

function adicionarCampoWebhook() {
    const campos = window._camposPersonalizadosListaCache || [];
    if (!campos.length) { showError('Cadastre campos personalizados na aba Campos personalizados.'); return; }
    const usados = webhookIdsCamposJaMapeados();
    const disponiveis = campos.filter(c => !usados.includes(Number(c.id)));
    if (!disponiveis.length) { showError('Todos os campos personalizados ja estao mapeados.'); return; }
    const fieldList = document.getElementById('modalWebhookFieldList');
    if (!fieldList) return;
    fieldList.insertAdjacentHTML('beforeend', webhookHtmlItemCampoPersonalizado('', ''));
    configurarDropZonesWebhook();
    atualizarChipsMensagemPadrao();
}

async function carregarConexoesWebhook(conexaoIdSelecionado) {
    const select = document.getElementById('modalWebhookConexao');
    if (!select) return;
    select.innerHTML = '<option value="">Carregando...</option>';
    try {
        const contaId = await obterUserIdComStatus();
        if (!contaId) { select.innerHTML = '<option value="">Selecione uma conexao</option>'; return; }
        const { data, error } = await window.supabase.from('SAAS_Conexões').select('id, "NomeConexao", "instanceName"').eq('contaId', contaId).order('created_at', { ascending: false });
        if (error) { select.innerHTML = '<option value="">Selecione uma conexao</option>'; return; }
        const conexoes = data || [];
        select.innerHTML = '<option value="">Selecione uma conexao</option>' + conexoes.map(c => {
            const nome = c.NomeConexao || c.instanceName || `Conexao #${c.id}`;
            const sel = conexaoIdSelecionado && c.id == conexaoIdSelecionado ? ' selected' : '';
            return `<option value="${c.id}"${sel}>${nome.replace(/</g, '&lt;')}</option>`;
        }).join('');
    } catch (e) { select.innerHTML = '<option value="">Selecione uma conexao</option>'; }
}

async function carregarAgentesWebhook() {
    const select = document.getElementById('modalWebhookAgente');
    if (!select) return;
    select.innerHTML = '<option value="">Carregando...</option>';
    try {
        const contaId = await obterUserIdComStatus();
        if (!contaId || !window.supabase) { select.innerHTML = '<option value="">Agente padrao da conexao</option>'; return; }
        const { data: agentes, error } = await window.supabase.from('SAAS_AgentesIA').select('id, nome').eq('contaId', contaId).order('nome', { ascending: true });
        if (error) { select.innerHTML = '<option value="">Agente padrao da conexao</option>'; return; }
        select.innerHTML = '<option value="">Agente padrao da conexao</option>' + (agentes || []).map(a => `<option value="${a.id || ''}">${(a.nome || 'Agente').replace(/</g, '&lt;')}</option>`).join('');
    } catch (e) { select.innerHTML = '<option value="">Agente padrao da conexao</option>'; }
}

async function excluirWebhook() {
    if (!webhookEditandoId || !window.supabase) return;
    if (!await showConfirmDialog('Tem certeza que deseja excluir este webhook?')) return;
    let contaId;
    try { contaId = await obterUserIdComStatus(); } catch (e) { if (e.message === 'STATUS_BLOQUEADO') return; throw e; }
    if (!contaId) return;
    try {
        const { error } = await window.supabase.from('SAAS_Webhook').delete().eq('id', webhookEditandoId);
        if (error) { showError('Erro ao excluir webhook: ' + (error.message || 'Tente novamente')); return; }
        webhookCriadoPorTeste = false; webhookEditandoId = null;
        const modal = document.getElementById('modalWebhookOverlay');
        if (modal) modal.classList.remove('show');
        await carregarWebhooks(contaId);
        showSuccess('Webhook excluido com sucesso');
    } catch (e) { showError('Erro ao excluir webhook. Tente novamente.'); }
}

function copiarUrlWebhookModal() {
    const urlInput = document.getElementById('modalWebhookUrl');
    const btnCopy = document.getElementById('btnCopyWebhook');
    if (!urlInput || !urlInput.value || urlInput.value.length < 20) return;
    navigator.clipboard.writeText(urlInput.value).then(() => {
        if (btnCopy) { btnCopy.classList.add('copied'); clearTimeout(btnCopy._resetTimer); btnCopy._resetTimer = setTimeout(() => { btnCopy.classList.remove('copied'); }, 3000); }
    }).catch(() => showError('Nao foi possivel copiar'));
}

async function fecharModalWebhook() {
    if (webhookCriadoPorTeste && webhookEditandoId) {
        try { if (window.supabase) await window.supabase.from('SAAS_Webhook').delete().eq('id', webhookEditandoId); } catch (e) {}
    }
    webhookEditandoId = null; webhookCriadoPorTeste = false;
    const modal = document.getElementById('modalWebhookOverlay');
    if (modal) modal.classList.remove('show');
}

async function ativarTesteWebhook() {
    const urlInput = document.getElementById('modalWebhookUrl');
    const payloadEl = document.getElementById('modalWebhookPayload');
    const btnTest = document.getElementById('btnAtivarTeste');
    if (!urlInput || !urlInput.value || urlInput.value.length < 20) return;
    const dot = btnTest?.querySelector('.teste-dot');
    const isAtivo = dot?.classList.contains('verde');
    if (isAtivo) {
        const salvo = await salvarWebhookParcial(false);
        if (salvo) {
            const textSpan = btnTest?.querySelector('.btn-test-text');
            if (textSpan) textSpan.textContent = 'Desativado';
            if (dot) { dot.classList.remove('verde'); dot.classList.add('vermelho'); }
            if (payloadEl) { payloadEl.textContent = ''; payloadEl.classList.remove('aguardando-dados'); }
        }
    } else {
        const salvo = await salvarWebhookParcial(true);
        if (salvo && payloadEl) {
            payloadEl.innerHTML = 'Recebendo dados<span class="loading-dots"><span class="dot"></span><span class="dot"></span><span class="dot"></span></span>';
            payloadEl.classList.add('aguardando-dados');
            const textSpan = btnTest?.querySelector('.btn-test-text');
            if (textSpan) textSpan.textContent = 'Ativo';
            if (dot) { dot.classList.remove('vermelho'); dot.classList.add('verde'); }
        }
    }
}

async function salvarWebhookParcial(paraTeste) {
    const nomeInput = document.getElementById('modalWebhookNome');
    const urlInput = document.getElementById('modalWebhookUrl');
    const agenteSelect = document.getElementById('modalWebhookAgente');
    const conexaoSelect = document.getElementById('modalWebhookConexao');
    if (!nomeInput || !urlInput) return false;
    const nome = nomeInput.value.trim();
    const url = urlInput.value.trim();
    if (!nome) { showError('Informe o nome do webhook'); return false; }
    if (!url || url.length < 20) return false;
    const conexaoIdVal = conexaoSelect?.value?.trim();
    const conexaoId = conexaoIdVal ? parseInt(conexaoIdVal, 10) : null;
    let contaId;
    try { contaId = await obterUserIdComStatus(); } catch (e) { if (e.message === 'STATUS_BLOQUEADO') return false; throw e; }
    if (!contaId || !window.supabase) return false;
    const tokenWebhook = (url.includes('?id=') ? url.split('?id=')[1]?.split('&')[0] : url.split('/').pop()) || gerarUuid();
    const mapeamento = obterMapeamentoWebhook();
    const idAgenteVal = agenteSelect?.value?.trim();
    const idAgente = idAgenteVal ? parseInt(idAgenteVal, 10) : null;
    try {
        if (webhookEditandoId) {
            webhookCriadoPorTeste = false;
            const mensagemPadrao = obterMensagemPadraoWebhookDoForm();
            const { error } = await window.supabase.from('SAAS_Webhook').update({ nome, mapeamento, conexaoId, idAgente, teste: paraTeste || false, mensagemPadrao }).eq('id', webhookEditandoId);
            if (error) { showError('Erro ao salvar: ' + (error.message || 'Tente novamente')); return false; }
        } else {
            webhookCriadoPorTeste = true;
            const mensagemPadrao = obterMensagemPadraoWebhookDoForm();
            const { data, error } = await window.supabase.from('SAAS_Webhook').insert({ contaId, tokenWebhook, nome, status: true, teste: paraTeste || false, mapeamento, conexaoId, idAgente, ultimoPayload: null, mensagemPadrao }).select('id').single();
            if (error) { webhookCriadoPorTeste = false; showError('Erro ao salvar: ' + (error.message || 'Tente novamente')); return false; }
            webhookEditandoId = data?.id;
            await carregarWebhooks(contaId);
        }
        return true;
    } catch (e) { showError('Erro ao salvar. Tente novamente.'); return false; }
}

async function atualizarTesteWebhook() {
    const payloadEl = document.getElementById('modalWebhookPayload');
    const btnAtualizar = document.getElementById('btnAtualizarTeste');
    if (!payloadEl || !btnAtualizar) return;
    if (!webhookEditandoId || !window.supabase) return;
    btnAtualizar.classList.add('loading'); btnAtualizar.disabled = true;
    try {
        const { data, error } = await window.supabase.from('SAAS_Webhook').select('ultimoPayload').eq('id', webhookEditandoId).single();
        if (error) { showError('Erro ao buscar payload: ' + (error.message || 'Tente novamente')); return; }
        const p = data?.ultimoPayload;
        if (p != null) { renderPayloadComDraggable(typeof p === 'string' ? p : p); } else { payloadEl.classList.remove('aguardando-dados'); payloadEl.innerHTML = ''; }
    } catch (e) { showError('Erro ao buscar payload. Tente novamente.'); }
    finally { btnAtualizar.classList.remove('loading'); btnAtualizar.disabled = false; }
}

function extrairPathsJson(obj, prefix) {
    const paths = [];
    if (obj === null || typeof obj !== 'object') return paths;
    const pre = prefix ? prefix + '.' : '';
    for (const [k, v] of Object.entries(obj)) {
        const path = pre + k;
        if (v !== null && typeof v === 'object' && !Array.isArray(v)) { paths.push(...extrairPathsJson(v, path)); }
        else if (Array.isArray(v)) { v.forEach((item, i) => { if (item !== null && typeof item === 'object') { paths.push(...extrairPathsJson(item, path + '[' + i + ']')); } else { paths.push({ path: path + '[' + i + ']', value: item }); } }); }
        else { paths.push({ path, value: v }); }
    }
    return paths;
}

function renderPayloadComDraggable(payload) {
    const el = document.getElementById('modalWebhookPayload');
    if (!el) return;
    el.classList.remove('aguardando-dados');
    if (payload == null || payload === '') { el.innerHTML = ''; return; }
    let obj;
    if (typeof payload === 'string') { try { obj = JSON.parse(payload); } catch (e) { el.textContent = payload; return; } } else { obj = payload; }
    const escapeHtml = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
    function formatValue(v) {
        if (v === null) return 'null';
        if (typeof v === 'string') return '"' + escapeHtml(v.length > 60 ? v.substring(0, 60) + '...' : v) + '"';
        if (typeof v === 'boolean') return v ? 'true' : 'false';
        return String(v);
    }
    function buildJsonHtml(o, indent, pathPrefix) {
        const pad = '  '.repeat(indent); const pad2 = '  '.repeat(indent + 1);
        if (o === null || typeof o !== 'object') return '';
        if (Array.isArray(o)) {
            let html = '[\n';
            o.forEach((item, i) => { const p = pathPrefix + '[' + i + ']'; if (item !== null && typeof item === 'object') { html += pad2 + buildJsonHtml(item, indent + 1, p) + (i < o.length - 1 ? ',' : '') + '\n'; } else { const dropValue = item == null ? '' : String(item); html += pad2 + '<span class="payload-draggable" draggable="true" data-path="' + escapeHtml(p) + '" data-preview="' + escapeHtml(formatValue(item)) + '" data-drop-value="' + escapeHtml(dropValue) + '" title="Arrastar para mapear">' + formatValue(item) + '</span>' + (i < o.length - 1 ? ',' : '') + '\n'; } });
            html += pad + ']'; return html;
        }
        let html = '{\n'; const entries = Object.entries(o);
        entries.forEach(([k, v], i) => {
            const path = pathPrefix ? pathPrefix + '.' + k : k; const comma = i < entries.length - 1 ? ',' : '';
            if (v !== null && typeof v === 'object' && !Array.isArray(v)) { html += pad2 + '"' + escapeHtml(k) + '": ' + buildJsonHtml(v, indent + 1, path) + comma + '\n'; }
            else if (Array.isArray(v)) { html += pad2 + '"' + escapeHtml(k) + '": ' + buildJsonHtml(v, indent + 1, path) + comma + '\n'; }
            else { const valStr = formatValue(v); const dropValue = v == null ? '' : String(v); html += pad2 + '<span class="payload-draggable" draggable="true" data-path="' + escapeHtml(path) + '" data-preview="' + escapeHtml(valStr) + '" data-drop-value="' + escapeHtml(dropValue) + '" title="Arrastar para mapear">"' + escapeHtml(k) + '": ' + valStr + '</span>' + comma + '\n'; }
        });
        html += pad + '}'; return html;
    }
    el.innerHTML = '<pre class="payload-json-pre">' + buildJsonHtml(obj, 0, '') + '</pre>';
    window._webhookPayloadObj = obj;
    el.querySelectorAll('.payload-draggable').forEach(span => { span.addEventListener('dragstart', onPayloadDragStart); });
}

function onPayloadDragStart(e) {
    const path = e.target.dataset?.path;
    const preview = e.target.dataset?.preview;
    const dropValue = e.target.dataset?.dropValue;
    if (path) {
        e.dataTransfer.setData('text/plain', preview || path);
        e.dataTransfer.setData('application/x-webhook-map', JSON.stringify({ path, value: dropValue || '' }));
        e.dataTransfer.effectAllowed = 'copy';
    }
}

function webhookGetMappedValue(inputEl) {
    if (!inputEl) return '';
    const path = inputEl.dataset?.mapPath?.trim();
    if (path) return path;
    return inputEl.value?.trim() || '';
}

function webhookSetFieldPathHint(inputEl, path) {
    if (!inputEl) return;
    const item = inputEl.closest('.modal-webhook-field-item');
    const hintEl = item?.querySelector('.integ-pag-field-path');
    if (!hintEl) return;
    hintEl.textContent = path ? ('Caminho: ' + path) : '';
}

function webhookGetValueByPath(source, path) {
    if (!source || !path) return '';
    try {
        const normalized = String(path).replace(/\[(\d+)\]/g, '.$1');
        const parts = normalized.split('.').filter(Boolean);
        let curr = source;
        for (const part of parts) {
            if (curr == null) return '';
            curr = curr[part];
        }
        if (curr == null) return '';
        return String(curr);
    } catch (_) {
        return '';
    }
}

function aplicarFormatoTagMapeamentoWebhook(mapeamento, ultimoPayload) {
    const { paths } = webhookSepararMapeamento(mapeamento);
    const map = paths || {};
    let payloadObj = null;
    if (ultimoPayload && typeof ultimoPayload === 'object') payloadObj = ultimoPayload;
    if (typeof ultimoPayload === 'string') {
        try { payloadObj = JSON.parse(ultimoPayload); } catch (_) { payloadObj = null; }
    }
    if (payloadObj) window._webhookPayloadObj = payloadObj;
    const items = document.querySelectorAll('#modalWebhookFieldList .modal-webhook-field-item');
    items.forEach((item) => {
        const pathInput = item.querySelector('[data-role="field-path"]');
        const selectCampo = item.querySelector('[data-role="field-campo"]');
        if (pathInput && selectCampo) {
            const campoId = selectCampo.value?.trim();
            const key = campoId ? (WEBHOOK_CAMPO_PREFIX + campoId) : '';
            const path = key ? (map[key] || map[campoId] || '') : '';
            if (!path) return;
            pathInput.dataset.mapPath = String(path);
            const previewValue = webhookGetValueByPath(payloadObj, path);
            pathInput.value = previewValue || String(path);
            pathInput.classList.add('tagged-value');
            webhookSetFieldPathHint(pathInput, String(path));
            return;
        }
        const input = item.querySelector('.modal-nc-input[data-field], .form-input-tw[data-field]');
        if (!input) return;
        const key = input.dataset?.field;
        const path = key ? (map[key] || '') : '';
        if (!path) return;
        input.dataset.mapPath = String(path);
        const previewValue = webhookGetValueByPath(payloadObj, path);
        input.value = previewValue || String(path);
        input.classList.add('tagged-value');
        webhookSetFieldPathHint(input, String(path));
    });
}

function configurarAtualizarChipsAoMudarMapeamento() {
    const list = document.getElementById('modalWebhookFieldList');
    if (!list || list._chipsUpdateConfig) return;
    list._chipsUpdateConfig = true;
    list.addEventListener('input', () => { clearTimeout(list._chipsUpdateTimer); list._chipsUpdateTimer = setTimeout(atualizarChipsMensagemPadrao, 300); });
}

function configurarDropZonesWebhook() {
    const list = document.getElementById('modalWebhookFieldList');
    if (!list) return;
    if (list._webhookDropConfig) return;
    list._webhookDropConfig = true;
    function getInputFromEvent(e) {
        const item = e.target.closest('.modal-webhook-field-item');
        return item?.querySelector('.modal-nc-input[data-field], .form-input-tw[data-field]') || null;
    }
    list.addEventListener('dragover', (e) => { const input = getInputFromEvent(e); if (input) { e.preventDefault(); e.stopPropagation(); e.dataTransfer.dropEffect = 'copy'; list.querySelectorAll('.modal-nc-input.drag-over, .form-input-tw.drag-over').forEach(i => i.classList.remove('drag-over')); input.classList.add('drag-over'); } });
    list.addEventListener('dragleave', (e) => { if (!list.contains(e.relatedTarget)) { list.querySelectorAll('.modal-nc-input.drag-over, .form-input-tw.drag-over').forEach(i => i.classList.remove('drag-over')); } });
    list.addEventListener('drop', (e) => {
        const input = getInputFromEvent(e);
        if (input) {
            e.preventDefault();
            e.stopPropagation();
            input.classList.remove('drag-over');
            const raw = e.dataTransfer.getData('application/x-webhook-map');
            let drop = null;
            if (raw) { try { drop = JSON.parse(raw); } catch (_) {} }
            const itemExtra = input.closest('.modal-webhook-field-item-extra');
            if (itemExtra && drop?.path && !webhookValidarDropCampoExtra(itemExtra, drop)) return;
            if (drop?.path) {
                input.dataset.mapPath = String(drop.path);
                input.value = String(drop.value || '');
                input.classList.add('tagged-value');
                webhookSetFieldPathHint(input, String(drop.path));
            } else {
                const text = e.dataTransfer.getData('text/plain');
                if (text) {
                    input.value = text;
                    delete input.dataset.mapPath;
                    input.classList.remove('tagged-value');
                    webhookSetFieldPathHint(input, '');
                }
            }
            if (itemExtra) atualizarChipsMensagemPadrao();
        }
        list.querySelectorAll('.modal-nc-input.drag-over, .form-input-tw.drag-over').forEach(i => i.classList.remove('drag-over'));
    });
    list.addEventListener('input', (e) => {
        const input = e.target?.closest('.modal-nc-input[data-field], .form-input-tw[data-field]');
        if (!input) return;
        delete input.dataset.mapPath;
        input.classList.remove('tagged-value');
        webhookSetFieldPathHint(input, '');
    });
}

function atualizarChipsMensagemPadrao() {
    const container = document.getElementById('mensagemPadraoChips');
    if (!container) return;
    const map = obterMapeamentoWebhook();
    const keys = Object.keys(map).filter(k => k !== WEBHOOK_META_ETIQUETAS);
    if (keys.length === 0) { container.innerHTML = '<span class="text-xs text-slate-400">Preencha o mapeamento acima para ver os campos</span>'; return; }
    const escapeHtml = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
    container.innerHTML = keys.map(k => {
        const label = webhookChaveParaLabelChip(k) || k;
        return `<span class="mensagem-padrao-chip" draggable="true" data-field="${escapeHtml(k)}" title="Arrastar para mensagem">[${escapeHtml(label)}]</span>`;
    }).join('');
    container.querySelectorAll('.mensagem-padrao-chip').forEach(chip => { chip.addEventListener('dragstart', (e) => { const field = e.target.dataset?.field; if (field) { const label = webhookChaveParaLabelChip(field) || field; e.dataTransfer.setData('text/plain', '[' + label + ']'); e.dataTransfer.effectAllowed = 'copy'; } }); });
}

function configurarDropMensagemPadrao() {
    const ta = document.getElementById('modalWebhookMensagemPadrao');
    if (!ta || ta._mensagemPadraoDropConfig) return;
    ta._mensagemPadraoDropConfig = true;
    ta.addEventListener('dragover', (e) => { e.preventDefault(); e.dataTransfer.dropEffect = 'copy'; ta.classList.add('drag-over'); });
    ta.addEventListener('dragleave', (e) => { if (!ta.contains(e.relatedTarget)) ta.classList.remove('drag-over'); });
    ta.addEventListener('drop', (e) => { e.preventDefault(); ta.classList.remove('drag-over'); const text = e.dataTransfer.getData('text/plain'); if (!text) return; const start = ta.selectionStart; const end = ta.selectionEnd; const val = ta.value; ta.value = val.substring(0, start) + text + val.substring(end); ta.selectionStart = ta.selectionEnd = start + text.length; ta.focus(); });
}

function obterMapeamentoWebhook() {
    const items = document.querySelectorAll('#modalWebhookFieldList .modal-webhook-field-item');
    const map = {};
    items.forEach((item, idx) => {
        const selectCampo = item.querySelector('[data-role="field-campo"]');
        const pathInput = item.querySelector('[data-role="field-path"]');
        if (selectCampo && pathInput) {
            const campoId = selectCampo.value?.trim();
            const payloadField = webhookGetMappedValue(pathInput);
            if (campoId && payloadField) map[WEBHOOK_CAMPO_PREFIX + campoId] = payloadField;
            return;
        }
        const label = item.querySelector('.modal-nc-label, .text-sm.font-bold');
        const input = item.querySelector('.modal-nc-input[data-field], .form-input-tw[data-field]');
        if (!input) return;
        const key = (input.dataset?.field || (label?.textContent || '').replace(/\s*\*$/, '').trim().toLowerCase() || 'campo' + idx).replace(/\s/g, '_');
        const payloadField = webhookGetMappedValue(input);
        if (payloadField) map[key] = payloadField;
    });
    const idEtiquetas = webhookObterIdEtiquetasSelecionadas();
    if (idEtiquetas.length) map[WEBHOOK_META_ETIQUETAS] = idEtiquetas;
    return map;
}

async function criarWebhook() {
    const nomeInput = document.getElementById('modalWebhookNome');
    const urlInput = document.getElementById('modalWebhookUrl');
    const agenteSelect = document.getElementById('modalWebhookAgente');
    if (!nomeInput || !urlInput) return;
    const nome = nomeInput.value.trim(); const url = urlInput.value.trim();
    if (!nome) { showError('Informe o nome do webhook'); return; }
    if (!url || url.length < 20) { showError('A URL do webhook nao foi gerada'); return; }
    const nomeCampo = document.querySelector('[data-field="nome"]');
    const telefoneCampo = document.querySelector('[data-field="telefone"]');
    if (!nomeCampo?.value?.trim() || !telefoneCampo?.value?.trim()) { showError('Preencha os campos obrigatorios Nome e Telefone no mapeamento'); return; }
    const conexaoSelect = document.getElementById('modalWebhookConexao');
    const conexaoIdVal = conexaoSelect?.value?.trim();
    if (!conexaoIdVal) { showError('Selecione uma conexao'); return; }
    const conexaoId = parseInt(conexaoIdVal, 10);
    let contaId;
    try { contaId = await obterUserIdComStatus(); } catch (e) { if (e.message === 'STATUS_BLOQUEADO') return; throw e; }
    if (!contaId) { showError('Sessao invalida'); return; }
    const tokenWebhook = (url.includes('?id=') ? url.split('?id=')[1]?.split('&')[0] : url.split('/').pop()) || gerarUuid();
    const mapeamento = obterMapeamentoWebhook();
    const idAgenteVal = agenteSelect?.value?.trim();
    const idAgente = idAgenteVal ? parseInt(idAgenteVal, 10) : null;
    if (!window.supabase) { showError('Supabase nao inicializado'); return; }
    const btnTest = document.getElementById('btnAtivarTeste');
    const dot = btnTest?.querySelector('.teste-dot');
    const testeAtivo = dot?.classList.contains('verde');
    let valorTeste = false;
    if (testeAtivo) { const desejaAtivar = await showConfirmarAtivarWebhook(); valorTeste = !desejaAtivar; }
    try {
        if (webhookEditandoId) {
            const mensagemPadrao = obterMensagemPadraoWebhookDoForm();
            const { error } = await window.supabase.from('SAAS_Webhook').update({ nome, mapeamento, conexaoId, idAgente, teste: valorTeste, mensagemPadrao }).eq('id', webhookEditandoId);
            if (error) { showError('Erro ao atualizar webhook: ' + (error.message || 'Tente novamente')); return; }
            webhookCriadoPorTeste = false; await fecharModalWebhook(); await carregarWebhooks(contaId); showSuccess('Webhook atualizado com sucesso');
        } else {
            const mensagemPadrao = obterMensagemPadraoWebhookDoForm();
            const { data, error } = await window.supabase.from('SAAS_Webhook').insert({ contaId, tokenWebhook, nome, status: true, teste: valorTeste, mapeamento, conexaoId, idAgente, ultimoPayload: null, mensagemPadrao }).select('id').single();
            if (error) { showError('Erro ao criar webhook: ' + (error.message || 'Tente novamente')); return; }
            webhookCriadoPorTeste = false; await fecharModalWebhook(); await carregarWebhooks(contaId); showSuccess('Webhook criado com sucesso');
        }
    } catch (e) { showError('Erro ao salvar webhook. Tente novamente.'); }
}

async function carregarWebhooks(contaId) { if (!contaId) return; const webhooks = await obterWebhooks(contaId); renderWebhookList(webhooks); }

function renderWebhookList(webhooks) {
    const emptyEl = document.getElementById('webhookListEmpty');
    const listEl = document.getElementById('webhookList');
    if (!emptyEl || !listEl) return;
    if (!webhooks || webhooks.length === 0) { emptyEl.style.display = 'block'; listEl.style.display = 'none'; return; }
    emptyEl.style.display = 'none'; listEl.style.display = 'block';
    const getTagStatus = (w) => {
        if (w.teste) return { text: 'Modo Teste', cls: 'bg-amber-50 text-amber-600' };
        return (w.status === 'ativo' || w.status === true) ? { text: 'Ativo', cls: 'bg-brand-50 text-brand-600' } : { text: 'Inativo', cls: 'bg-slate-100 text-slate-500' };
    };
    window._webhooksLista = webhooks;
    listEl.innerHTML = webhooks.map((w, i) => {
        const tag = getTagStatus(w);
        const webhookUrl = w.tokenWebhook ? WEBHOOK_BASE_URL + '?id=' + w.tokenWebhook : '';
        return `<div class="bg-white border border-slate-100 rounded-2xl p-5 mb-3 hover:shadow-soft cursor-pointer transition-all" onclick="abrirModalWebhookPorIndice(${i})" data-webhook-id="${w.id}" title="Clique para editar">
            <div class="flex items-center gap-4">
                <div class="w-12 h-12 rounded-2xl bg-slate-800 flex items-center justify-center flex-shrink-0">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"></path><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"></path></svg>
                </div>
                <div class="flex-1 min-w-0">
                    <div class="flex items-center gap-2 mb-1">
                        <span class="font-bold text-slate-900 text-sm">${(w.nome || 'Sem nome').replace(/</g, '&lt;')}</span>
                        <span class="text-xs font-bold px-3 py-0.5 rounded-full ${tag.cls}">${tag.text}</span>
                    </div>
                    ${webhookUrl ? `<span class="text-xs text-slate-400 font-mono truncate block">${webhookUrl}</span>` : ''}
                </div>
            </div>
        </div>`;
    }).join('');
}

document.addEventListener('click', function(e) {
    if (e.target.id === 'modalWebhookOverlay') fecharModalWebhook();
    if (e.target.id === 'modalRespostaRapidaOverlay') fecharModalRespostaRapida();
    if (e.target.id === 'modalAdicionarUsuarioOverlay') fecharModalAdicionarUsuario();
    if (e.target.id === 'modalUsuarioCriadoOverlay') fecharModalUsuarioCriado();
    if (e.target.id === 'modalResetarDadosOverlay') fecharModalResetarDados();
    const menu = document.getElementById('usuarioAcoesMenu');
    const clicouNoMenu = menu && menu.contains(e.target);
    const clicouNoBotaoAcoes = e.target.closest && e.target.closest('button[title="Acoes"]');
    if (!clicouNoMenu && !clicouNoBotaoAcoes) fecharMenuAcoesUsuario();
    const menuCampo = document.getElementById('campoPersonalizadoAcoesMenu');
    const clicouNoMenuCampo = menuCampo && menuCampo.contains(e.target);
    const clicouNoBotaoCampo = e.target.closest && e.target.closest('.btn-acoes-campo-personalizado');
    if (!clicouNoMenuCampo && !clicouNoBotaoCampo) fecharMenuCampoPersonalizado();
    if (e.target.id === 'modalEtiquetaConfigOverlay') fecharModalEtiquetaConfig();
    const menuEtiqueta = document.getElementById('etiquetaConfigAcoesMenu');
    const clicouNoMenuEtiqueta = menuEtiqueta && menuEtiqueta.contains(e.target);
    const clicouNoBotaoEtiqueta = e.target.closest && e.target.closest('.btn-acoes-etiqueta-config');
    if (!clicouNoMenuEtiqueta && !clicouNoBotaoEtiqueta) fecharMenuEtiquetaConfig();
});

// ===== RESETAR DADOS =====
let _resetarDadosTipo = null;
const RESETAR_LABELS = { conversas: 'Limpar todas conversas', conexoes: 'Limpar todas conexoes', contatos: 'Limpar todos contatos', disparos: 'Limpar historico de disparos', conta: 'Resetar toda conta' };
const RESETAR_MENSAGENS = { conversas: 'Tem certeza que deseja limpar todas as conversas e mensagens? Esta acao e irreversivel.', conexoes: 'Tem certeza que deseja limpar todas as conexoes? As conversas vinculadas tambem serao removidas. Esta acao e irreversivel.', contatos: 'Tem certeza que deseja limpar todos os contatos e etiquetas? Esta acao e irreversivel.', disparos: 'Tem certeza que deseja limpar todo o historico de disparos? Todos os registros de campanhas e envios serao excluidos permanentemente. Esta acao e irreversivel.', conta: 'Tem certeza que deseja resetar toda a conta? Todas as conversas, conexoes, contatos, disparos, agentes e dados serao excluidos permanentemente. Esta acao e irreversivel.' };

async function abrirModalResetarDados(tipo) {
    if (!_usuarioEhAdminConta) {
        showError('Apenas administradores podem acessar esta acao.');
        return;
    }
    _resetarDadosTipo = tipo;
    const modal = document.getElementById('modalResetarDadosOverlay');
    const titulo = document.getElementById('modalResetarDadosTitulo');
    const msg = document.getElementById('modalResetarDadosMensagem');
    const inputWrap = document.getElementById('modalResetarDadosInputWrap');
    const input = document.getElementById('modalResetarDadosInput');
    const btn1 = document.getElementById('btnResetarDadosEtapa1');
    const btn2 = document.getElementById('btnResetarDadosEtapa2');
    if (!modal || !titulo || !msg) return;
    titulo.textContent = RESETAR_LABELS[tipo] || 'Confirmar exclusao';
    msg.textContent = RESETAR_MENSAGENS[tipo] || 'Esta acao e irreversivel.';
    inputWrap.style.display = 'none'; input.value = '';
    btn1.style.display = 'inline-flex'; btn2.style.display = 'none'; btn2.disabled = true;
    modal.classList.add('show');
}

function proximaEtapaResetarDados() {
    const inputWrap = document.getElementById('modalResetarDadosInputWrap');
    const input = document.getElementById('modalResetarDadosInput');
    const btn1 = document.getElementById('btnResetarDadosEtapa1');
    const btn2 = document.getElementById('btnResetarDadosEtapa2');
    if (!inputWrap || !input || !btn1 || !btn2) return;
    inputWrap.style.display = 'block'; btn1.style.display = 'none'; btn2.style.display = 'inline-flex'; input.focus();
}

function validarInputConfirmarResetar() {
    const input = document.getElementById('modalResetarDadosInput');
    const btn2 = document.getElementById('btnResetarDadosEtapa2');
    if (!input || !btn2) return;
    btn2.disabled = (input.value.trim().toLowerCase() !== 'confirmar');
}

function fecharModalResetarDados() { _resetarDadosTipo = null; const modal = document.getElementById('modalResetarDadosOverlay'); if (modal) modal.classList.remove('show'); }

async function executarResetarDados() {
    if (!_resetarDadosTipo || !window.supabase) return;
    const btn2 = document.getElementById('btnResetarDadosEtapa2');
    if (btn2) { btn2.disabled = true; btn2.textContent = 'Excluindo...'; }
    let contaId;
    try { contaId = await obterUserIdComStatus(); } catch (e) { if (e.message === 'STATUS_BLOQUEADO') return; throw e; }
    if (!contaId) { showError('Sessao invalida'); return; }
    if (!await usuarioEhAdminConta(contaId)) {
        showError('Apenas administradores podem resetar dados da conta.');
        if (btn2) { btn2.disabled = false; btn2.innerHTML = '<i class="fa-solid fa-trash mr-1"></i> Confirmar exclusao'; }
        return;
    }
    try {
        const resultado = await executarLimpeza(_resetarDadosTipo, contaId);
        if (resultado.ok) {
            fecharModalResetarDados();
            showSuccess('Dados resetados com sucesso');
        } else {
            showError(resultado.error || 'Erro ao resetar dados.');
        }
    } catch (e) { showError('Erro ao resetar dados: ' + ((e && e.message) || 'Tente novamente')); }
    finally { if (btn2) { btn2.disabled = false; btn2.innerHTML = '<i class="fa-solid fa-trash mr-1"></i> Confirmar exclusao'; } }
}

async function executarLimpeza(tipo, contaId) {
    if (!window.supabase || !contaId) return { ok: false, error: 'Sessao invalida.' };
    if (tipo === 'conversas') return await chamarRpcLimpeza('f_limpar_conversas', contaId);
    if (tipo === 'conexoes') return await chamarRpcLimpeza('f_limpar_conexoes', contaId);
    if (tipo === 'contatos') {
        const ok = await limparSomenteContatos(contaId);
        return ok
            ? { ok: true }
            : { ok: false, error: 'Erro ao remover contatos. Verifique as permissoes da conta.' };
    }
    if (tipo === 'disparos') return await chamarRpcLimpeza('f_limpar_historico_disparos', contaId);
    if (tipo === 'conta') return await chamarRpcLimpeza('f_resetar_conta', contaId);
    return { ok: false, error: 'Tipo de limpeza invalido.' };
}

async function limparSomenteContatos(contaId) {
    if (!window.supabase || !contaId) return false;
    const id = typeof contaId === 'string' ? contaId : String(contaId);

    // Remove primeiro os vínculos para evitar bloqueios por FK.
    const { error: errVinculos } = await window.supabase
        .from('SAAS_Contatos_Etiquetas')
        .delete()
        .eq('contaId', id);
    if (errVinculos) {
        console.error('Erro ao remover vínculos contato-etiqueta:', errVinculos.message);
        return false;
    }

    const { error: errContatos } = await window.supabase
        .from('SAAS_Contatos')
        .delete()
        .eq('contaId', id);
    if (errContatos) {
        console.error('Erro ao remover contatos:', errContatos.message);
        return false;
    }

    return true;
}

async function chamarRpcLimpeza(nomeFuncao, contaId, silenciarErro = false) {
    const id = typeof contaId === 'string' ? contaId : String(contaId);
    const { data, error } = await window.supabase.rpc(nomeFuncao, { p_conta_id: id });
    if (error) {
        if (!silenciarErro) console.error('RPC', nomeFuncao, 'erro:', error);
        const detalhe = error.details || error.hint || error.message || 'Erro desconhecido';
        return { ok: false, error: 'Erro ao executar limpeza: ' + detalhe };
    }
    if (data === true) return { ok: true };
    if (data === false) {
        return { ok: false, error: 'Operacao negada pelo servidor. Confirme se voce e administrador desta conta.' };
    }
    return { ok: false, error: 'A operacao nao foi concluida. Tente novamente.' };
}

// ===== USUARIOS DA CONTA =====
const INVITE_USER_BACKEND_URL = '__HUB_BACK_URL__/adicionar-usuario';
let usuarioEmEdicao = null;
let usuarioAcaoSelecionado = null;
let usuarioAcoesBotaoAtual = null;
let limiteUsuariosContaInfo = { planoQntUsuarios: null, total_usuarios: 0 };

function limiteUsuariosAtingido(planoQntUsuarios, totalUsuarios) {
    if (planoQntUsuarios == null || isNaN(planoQntUsuarios)) return false;
    const limite = Number(planoQntUsuarios);
    if (limite === 999999999999) return false;
    return Number(totalUsuarios || 0) >= limite;
}

async function obterLimiteUsuariosConta(contaId) {
    if (!contaId || !window.supabase) return { planoQntUsuarios: null, total_usuarios: 0 };
    try {
        const { data, error } = await window.supabase
            .from('vw_Contas_Com_Plano')
            .select('planoQntUsuarios, total_usuarios')
            .eq('id', contaId)
            .single();
        if (!error && data) {
            return {
                planoQntUsuarios: data.planoQntUsuarios != null ? Number(data.planoQntUsuarios) : null,
                total_usuarios: data.total_usuarios != null ? Number(data.total_usuarios) : 0
            };
        }
    } catch (_) {}

    let planoQntUsuarios = null;
    let total_usuarios = 0;
    const { data: contaData } = await window.supabase
        .from('SAAS_Contas')
        .select('plano')
        .eq('id', contaId)
        .single();
    const planoId = contaData?.plano;
    if (planoId != null) {
        const { data: planoData } = await window.supabase
            .from('SAAS_Planos')
            .select('qntUsuarios')
            .eq('id', planoId)
            .single();
        planoQntUsuarios = planoData?.qntUsuarios != null ? Number(planoData.qntUsuarios) : null;
    }
    const { count } = await window.supabase
        .from('SAAS_Usuarios')
        .select('id', { count: 'exact', head: true })
        .eq('contaId', contaId);
    total_usuarios = Number(count || 0);
    return { planoQntUsuarios, total_usuarios };
}

async function carregarUsuarios(contaId) {
    const emptyEl = document.getElementById('usuariosListEmpty');
    const listEl = document.getElementById('usuariosList');
    const btnAdd = document.getElementById('btnAdicionarUsuario');
    if (!emptyEl || !listEl || !contaId || !window.supabase) return;
    try {
        const { data: { user: authUser } } = await window.supabase.auth.getUser();
        if (!authUser) { emptyEl.textContent = 'Faca login para ver os usuarios'; if (btnAdd) { btnAdd.disabled = true; btnAdd.style.opacity = '0.5'; } return; }
        const meuUsuario = await obterRegistroUsuarioConta(contaId);
        const ehAdmin = !!(meuUsuario && (meuUsuario.funcao === 'admin' || meuUsuario.super_admin === true));
        const { data: usuarios, error } = await window.supabase.from('SAAS_Usuarios').select('id, nome, Email, funcao, auth_user_id').eq('contaId', contaId).order('created_at', { ascending: false });
        if (error) { emptyEl.textContent = 'Erro ao carregar usuarios'; return; }
        const limiteInfoView = await obterLimiteUsuariosConta(contaId);
        const totalUsuariosAtual = Array.isArray(usuarios) ? usuarios.length : 0;
        limiteUsuariosContaInfo = { ...limiteInfoView, total_usuarios: totalUsuariosAtual };
        const limiteAtingido = limiteUsuariosAtingido(limiteUsuariosContaInfo.planoQntUsuarios, limiteUsuariosContaInfo.total_usuarios);
        if (btnAdd) {
            const podeAdicionar = !!ehAdmin && !limiteAtingido;
            btnAdd.disabled = !podeAdicionar;
            btnAdd.style.opacity = podeAdicionar ? '1' : '0.5';
            btnAdd.style.cursor = podeAdicionar ? 'pointer' : 'not-allowed';
            btnAdd.title = !ehAdmin
                ? 'Apenas administradores podem adicionar membros'
                : (limiteAtingido ? 'Limite de usuarios do plano atingido' : '');
            if (limiteAtingido && ehAdmin) btnAdd.classList.add('btn-limite-plano');
            else btnAdd.classList.remove('btn-limite-plano');
        }
        if (!usuarios || usuarios.length === 0) { emptyEl.textContent = 'Nenhum usuario nesta conta'; emptyEl.style.display = 'block'; listEl.style.display = 'none'; return; }
        emptyEl.style.display = 'none'; listEl.style.display = 'block';
        listEl.innerHTML = usuarios.map(u => {
            const funcaoLabel = u.funcao === 'admin' ? 'Administrador' : 'Membro';
            const funcaoClass = u.funcao === 'admin' ? 'bg-brand-50 text-brand-600' : 'bg-slate-100 text-slate-600 badge-funcao-membro';
            const nomeExibir = (u.nome || u.Email || 'Sem nome').replace(/</g, '&lt;');
            const emailExibir = (u.Email || '').replace(/</g, '&lt;');
            const ehEuMesmo = u.auth_user_id && authUser && u.auth_user_id === authUser.id;
            const mostrarAcoes = ehAdmin && !ehEuMesmo;
            const idEscapado = (u.id != null ? String(u.id) : '').replace(/"/g, '&quot;');
            const emailEscapado = emailExibir.replace(/"/g, '&quot;');
            const funcaoEscapada = (u.funcao || 'membro').replace(/"/g, '&quot;');
            const btnAcoes = mostrarAcoes ? `<button type="button" class="text-slate-400 hover:text-slate-700 p-1 transition-colors" data-conta-id="${contaId}" data-usuario-id="${idEscapado}" data-usuario-nome="${nomeExibir.replace(/"/g, '&quot;')}" data-usuario-email="${emailEscapado}" data-usuario-funcao="${funcaoEscapada}" onclick="toggleMenuAcoesUsuario(event, this)" title="Acoes"><i class="fa-solid fa-ellipsis-vertical text-sm"></i></button>` : '';
            const avatarBg = u.funcao === 'admin' ? 'bg-brand-500' : 'bg-slate-300';
            const initials = nomeExibir.split(' ').filter(Boolean).map(w => w[0]).slice(0, 2).join('').toUpperCase();
            const voceTag = ehEuMesmo ? `<span class="text-xs text-slate-400 font-medium bg-slate-100 px-2 py-0.5 rounded-full ml-2">Voce</span>` : '';
            return `<div class="grid grid-cols-[1fr_auto] gap-4 items-center px-5 py-4">
                <div class="flex items-center gap-3 min-w-0">
                    <div class="w-10 h-10 rounded-full ${avatarBg} flex items-center justify-center text-white text-sm font-bold flex-shrink-0">${initials}</div>
                    <div class="min-w-0">
                        <div class="flex items-center">
                            <span class="font-bold text-slate-900 text-sm">${nomeExibir}</span>
                            ${voceTag}
                        </div>
                        <span class="text-slate-400 text-xs block truncate">${emailExibir}</span>
                    </div>
                </div>
                <span class="flex items-center gap-2">
                    <span class="text-xs font-bold px-3 py-1 rounded-full ${funcaoClass}">${funcaoLabel}</span>
                    ${btnAcoes}
                </span>
            </div>`;
        }).join('');
    } catch (e) { emptyEl.textContent = 'Erro ao carregar usuarios'; }
}

function configurarModalUsuarioModoCriacao() {
    usuarioEmEdicao = null;
    const titulo = document.getElementById('modalAdicionarUsuarioTitulo');
    const emailInput = document.getElementById('modalUsuarioEmail');
    const funcaoSelect = document.getElementById('modalUsuarioFuncao');
    const btnEnviar = document.getElementById('btnEnviarConvite');
    if (titulo) titulo.textContent = 'Adicionar usuario';
    if (emailInput) {
        emailInput.value = '';
        emailInput.disabled = false;
    }
    if (funcaoSelect) funcaoSelect.value = 'membro';
    if (btnEnviar) btnEnviar.innerHTML = '<i class="fa-solid fa-user-plus mr-1"></i> Adicionar membro';
    atualizarInfoFuncaoUsuario();
}

async function abrirModalAdicionarUsuario() {
    const btnAdd = document.getElementById('btnAdicionarUsuario');
    if (btnAdd && btnAdd.disabled) return;
    let contaId = null;
    try { contaId = await obterUserIdComStatus(); } catch (_) {}
    if (contaId) {
        const limiteInfo = await obterLimiteUsuariosConta(contaId);
        if (limiteUsuariosAtingido(limiteInfo.planoQntUsuarios, limiteInfo.total_usuarios)) {
            showError('Limite de usuarios do plano atingido.');
            return;
        }
    }
    const modal = document.getElementById('modalAdicionarUsuarioOverlay');
    if (!modal) return;
    configurarModalUsuarioModoCriacao();
    modal.classList.add('show');
}

function abrirModalEditarUsuario(usuario) {
    if (!usuario || !usuario.usuarioId) return;
    usuarioEmEdicao = usuario;
    const modal = document.getElementById('modalAdicionarUsuarioOverlay');
    const titulo = document.getElementById('modalAdicionarUsuarioTitulo');
    const emailInput = document.getElementById('modalUsuarioEmail');
    const funcaoSelect = document.getElementById('modalUsuarioFuncao');
    const btnEnviar = document.getElementById('btnEnviarConvite');
    if (!modal || !emailInput || !funcaoSelect || !btnEnviar) return;
    if (titulo) titulo.textContent = 'Editar membro';
    emailInput.value = usuario.email || '';
    emailInput.disabled = true;
    funcaoSelect.value = usuario.funcao || 'membro';
    btnEnviar.innerHTML = '<i class="fa-solid fa-floppy-disk mr-1"></i> Salvar alteracoes';
    atualizarInfoFuncaoUsuario();
    modal.classList.add('show');
}

function fecharModalAdicionarUsuario() {
    const modal = document.getElementById('modalAdicionarUsuarioOverlay');
    if (modal) modal.classList.remove('show');
    configurarModalUsuarioModoCriacao();
}

function fecharMenuAcoesUsuario() {
    const menu = document.getElementById('usuarioAcoesMenu');
    if (menu) menu.classList.remove('show');
    usuarioAcoesBotaoAtual = null;
}

function toggleMenuAcoesUsuario(event, btn) {
    if (event) event.stopPropagation();
    const menu = document.getElementById('usuarioAcoesMenu');
    if (!menu || !btn) return;
    fecharMenuCampoPersonalizado();
    fecharMenuEtiquetaConfig();
    usuarioAcaoSelecionado = {
        contaId: btn.getAttribute('data-conta-id') || '',
        usuarioId: btn.getAttribute('data-usuario-id') || '',
        nome: btn.getAttribute('data-usuario-nome') || '',
        email: btn.getAttribute('data-usuario-email') || '',
        funcao: btn.getAttribute('data-usuario-funcao') || 'membro'
    };
    if (usuarioAcoesBotaoAtual === btn && menu.classList.contains('show')) {
        fecharMenuAcoesUsuario();
        return;
    }
    usuarioAcoesBotaoAtual = btn;
    const rect = btn.getBoundingClientRect();
    const menuWidth = 170;
    const menuHeight = 96;
    const margin = 8;
    let left = rect.right - menuWidth;
    if (left < margin) left = margin;
    if (left + menuWidth > window.innerWidth - margin) left = window.innerWidth - menuWidth - margin;
    let top = rect.bottom + 6;
    if (top + menuHeight > window.innerHeight - margin) top = rect.top - menuHeight - 6;
    if (top < margin) top = margin;
    menu.style.left = left + 'px';
    menu.style.top = top + 'px';
    menu.classList.add('show');
}

function editarUsuarioDaAcao() {
    if (!usuarioAcaoSelecionado) return;
    const usuario = { ...usuarioAcaoSelecionado };
    fecharMenuAcoesUsuario();
    abrirModalEditarUsuario(usuario);
}

function excluirUsuarioDaAcao() {
    if (!usuarioAcaoSelecionado) return;
    const usuario = { ...usuarioAcaoSelecionado };
    fecharMenuAcoesUsuario();
    removerUsuarioPorDados(usuario.contaId, usuario.usuarioId, usuario.nome);
}

function atualizarInfoFuncaoUsuario() {
    const funcaoSelect = document.getElementById('modalUsuarioFuncao');
    const info = document.getElementById('blocoInfoPermissoesPerfil');
    const texto = document.getElementById('textoInfoPermissao');
    if (!funcaoSelect || !info || !texto) return;
    if (funcaoSelect.value === 'admin') {
        texto.innerHTML = '<strong>Admin:</strong> pode realizar qualquer tarefa dentro da conta inclusive adicionar e remover usuarios.';
    } else {
        texto.innerHTML = '<strong>Membro:</strong> Pode realizar as tarefas do dia a dia na conta, mas nao pode excluir conexoes, Agentes de IA ou CRM, nem adicionar ou remover usuarios.';
    }
}

async function removerUsuarioPorDados(contaId, usuarioId, nomeExibir) {
    if (!window.supabase || !contaId || !usuarioId || usuarioId === 'undefined' || usuarioId === 'null') return;
    if (!await showConfirmDialog('Remover o usuario "' + nomeExibir + '" da conta?')) return;
    try {
        const { error } = await window.supabase.from('SAAS_Usuarios').delete().eq('id', usuarioId);
        if (error) { showError('Erro ao remover usuario: ' + (error.message || 'Tente novamente')); return; }
        showSuccess('Usuario removido da conta'); carregarUsuarios(contaId);
    } catch (e) { showError('Erro ao remover usuario. Tente novamente.'); }
}

async function removerUsuario(btn) {
    const contaId = btn?.getAttribute('data-conta-id');
    const usuarioId = btn?.getAttribute('data-usuario-id');
    const nomeExibir = btn?.getAttribute('data-usuario-nome') || '';
    await removerUsuarioPorDados(contaId, usuarioId, nomeExibir);
}

function gerarSenhaAleatoria() {
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghjkmnpqrstuvwxyz23456789';
    let senha = ''; for (let i = 0; i < 8; i++) { senha += chars.charAt(Math.floor(Math.random() * chars.length)); } return senha;
}

function abrirModalUsuarioCriado(email, senha) {
    document.getElementById('modalUsuarioCriadoEmail').textContent = email || '';
    document.getElementById('modalUsuarioCriadoSenha').textContent = senha || '';
    const modal = document.getElementById('modalUsuarioCriadoOverlay');
    if (modal) modal.classList.add('show');
}

function fecharModalUsuarioCriado() { const modal = document.getElementById('modalUsuarioCriadoOverlay'); if (modal) modal.classList.remove('show'); }

function copiarDadosAcesso() {
    const email = document.getElementById('modalUsuarioCriadoEmail').textContent;
    const senha = document.getElementById('modalUsuarioCriadoSenha').textContent;
    navigator.clipboard.writeText('email: ' + email + '\nsenha: ' + senha).then(function() {
        const btn = document.getElementById('btnCopiarDadosAcesso');
        if (btn) {
            btn.classList.add('text-brand-500');
            btn.innerHTML = '<i class="fa-solid fa-check"></i>';
            if (window.copyDadosAcessoIconTimer) clearTimeout(window.copyDadosAcessoIconTimer);
            window.copyDadosAcessoIconTimer = setTimeout(function() {
                btn.classList.remove('text-brand-500');
                btn.innerHTML = '<i class="fa-solid fa-copy"></i>';
            }, 1000);
        }
    }).catch(function() { showError('Nao foi possivel copiar'); });
}

async function enviarConviteUsuario() {
    const emailInput = document.getElementById('modalUsuarioEmail');
    const funcaoSelect = document.getElementById('modalUsuarioFuncao');
    const btnEnviar = document.getElementById('btnEnviarConvite');
    if (!emailInput || !funcaoSelect || !btnEnviar || !window.supabase) return;
    const email = (emailInput.value || '').trim();
    if (!email) { showError('Informe o email'); return; }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { showError('Email invalido'); return; }
    let contaId;
    try { contaId = await obterUserIdComStatus(); } catch (e) { showError('Erro ao obter conta.'); return; }
    if (!contaId) { showError('Conta nao encontrada.'); return; }
    const funcao = funcaoSelect.value || 'membro';

    if (usuarioEmEdicao && usuarioEmEdicao.usuarioId) {
        btnEnviar.disabled = true;
        btnEnviar.innerHTML = '<span class="loading-spinner-btn" style="display: inline-block;"></span> Salvando...';
        try {
            const { data: rpcData, error: updateErr } = await window.supabase.rpc('f_atualizar_funcao_usuario', {
                p_usuario_id: usuarioEmEdicao.usuarioId,
                p_funcao: funcao,
                p_conta_id: contaId
            });
            if (updateErr) { showError(updateErr.message || 'Erro ao atualizar usuario'); return; }
            if (!rpcData || rpcData.ok !== true) {
                showError((rpcData && rpcData.erro) || 'Erro ao atualizar usuario');
                return;
            }
            fecharModalAdicionarUsuario();
            carregarUsuarios(contaId);
            showSuccess('Usuario atualizado com sucesso');
        } catch (e) {
            showError('Erro ao atualizar usuario: ' + (e.message || 'Tente novamente'));
        } finally {
            btnEnviar.disabled = false;
            if (usuarioEmEdicao && usuarioEmEdicao.usuarioId) {
                btnEnviar.innerHTML = '<i class="fa-solid fa-floppy-disk mr-1"></i> Salvar alteracoes';
            }
        }
        return;
    }

    const { data: { session } } = await window.supabase.auth.getSession();
    if (!session?.access_token) { showError('Sessao invalida.'); return; }
    const limiteInfo = await obterLimiteUsuariosConta(contaId);
    if (limiteUsuariosAtingido(limiteInfo.planoQntUsuarios, limiteInfo.total_usuarios)) {
        showError('Limite de usuarios do plano atingido.');
        return;
    }
    const { data: checkData, error: checkErr } = await window.supabase.rpc('f_check_email_usuario', { p_email: email, p_conta_id: contaId });
    if (!checkErr && checkData && checkData.existe) {
        fecharModalAdicionarUsuario();
        if (checkData.mesma_conta) { showError('Usuario ja adicionado na conta.'); } else { showError('Usuario ja esta vinculado em outra conta.'); }
        return;
    }
    if (checkErr) { showError('Erro ao verificar email.'); return; }
    const senhaGerada = gerarSenhaAleatoria();
    let inserted = null;
    btnEnviar.disabled = true;
    btnEnviar.innerHTML = '<span class="loading-spinner-btn" style="display: inline-block;"></span> Adicionando...';
    try {
        const { data: insertedData, error: insertErr } = await window.supabase.from('SAAS_Usuarios').insert({ contaId, Email: email, funcao }).select('id').single();
        if (insertErr) { showError(insertErr.message || 'Erro ao preparar usuario'); return; }
        inserted = insertedData;
        const res = await fetch(INVITE_USER_BACKEND_URL, { method: 'POST', headers: { 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + session.access_token }, body: JSON.stringify({ email, password: senhaGerada, funcao, contaId, redirectTo: window.location.origin + '/configuracoes.html' }) });
        const rawText = await res.text();
        let data = {}; try { data = JSON.parse(rawText); } catch (_) { data = { _raw: rawText }; }
        if (res.status === 200) { fecharModalAdicionarUsuario(); carregarUsuarios(contaId); abrirModalUsuarioCriado(email, senhaGerada); }
        else { if (inserted?.id) { try { await window.supabase.from('SAAS_Usuarios').delete().eq('id', inserted.id); } catch (_) {} } showError(data.error || 'Erro ao adicionar usuario'); }
    } catch (e) {
        if (inserted?.id) { try { await window.supabase.from('SAAS_Usuarios').delete().eq('id', inserted.id); } catch (_) {} }
        showError('Erro ao adicionar usuario: ' + (e.message || 'Tente novamente'));
    } finally {
        btnEnviar.disabled = false;
        btnEnviar.innerHTML = '<i class="fa-solid fa-user-plus mr-1"></i> Adicionar membro';
    }
}

// ===== RESPOSTAS RAPIDAS =====
let respostaRapidaEditandoId = null;
let rrVarsDocClickBound = false;

const RR_VAR_PLUS_SVG = '<svg width="16" height="16" viewBox="0 0 16 16" fill="none" style="vertical-align:middle;margin-right:4px;" xmlns="http://www.w3.org/2000/svg"><path d="M8 3v10M3 8h10" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';
const RR_VAR_ARROW_SVG = '<svg width="12" height="12" viewBox="0 0 12 12" fill="none" style="vertical-align:middle;margin-left:4px;" xmlns="http://www.w3.org/2000/svg"><path d="M3 4.5L6 7.5L9 4.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>';

function normalizeRRVarKey(name) {
    return String(name || '').trim().toLowerCase().replace(/\s+/g, '_');
}

function escapeRRAttr(s) {
    return String(s || '').replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/'/g, '&#39;').replace(/</g, '&lt;');
}

function getRRCamposPersonalizadosVars() {
    const byKey = new Map();
    (window._camposPersonalizadosListaCache || []).forEach((row) => {
        const label = String(row?.nome || '').trim();
        if (!label) return;
        const key = normalizeRRVarKey(label);
        if (!key || key === 'nome' || key === 'telefone') return;
        if (!byKey.has(key)) byKey.set(key, label);
    });
    return Array.from(byKey.entries())
        .map(([key, label]) => ({ key, label }))
        .sort((a, b) => a.label.localeCompare(b.label, 'pt-BR'));
}

function renderRRVariaveis() {
    const container = document.getElementById('modalRRVarsContainer');
    if (!container) return;
    const campos = getRRCamposPersonalizadosVars();
    const fieldButtonsHtml = campos.length > 0
        ? campos.map((field) => {
            const safeKey = String(field.key).replace(/\\/g, '\\\\').replace(/'/g, "\\'");
            return '<button type="button" class="rr-var-btn rr-custom-field-option" data-field-name="' + escapeRRAttr(field.key) + '" data-field-label="' + escapeRRAttr(field.label) + '" onclick="insertRRVariavel(\'' + safeKey + '\', this)">' + RR_VAR_PLUS_SVG + escapeHtmlConfig(field.label) + '</button>';
        }).join('')
        : '<div class="rr-custom-fields-empty">Nenhum campo personalizado encontrado</div>';
    container.innerHTML =
        '<button type="button" class="rr-var-btn" onclick="insertRRVariavel(\'nome\', this)">' + RR_VAR_PLUS_SVG + 'Nome</button>' +
        '<button type="button" class="rr-var-btn" onclick="insertRRVariavel(\'telefone\', this)">' + RR_VAR_PLUS_SVG + 'Telefone</button>' +
        '<div class="rr-custom-fields-container" id="modalRRVarsCustom">' +
            '<button type="button" class="rr-var-btn rr-custom-fields-toggle" onclick="toggleRRCustomFieldsDropdown(this)">' + RR_VAR_PLUS_SVG + 'Campos personalizados' + RR_VAR_ARROW_SVG + '</button>' +
            '<div class="rr-custom-fields-dropdown">' +
                '<input type="text" class="rr-custom-fields-search" placeholder="Buscar campo..." oninput="filterRRCustomFields(this)">' +
                '<div class="rr-custom-fields-options">' + fieldButtonsHtml + '</div>' +
            '</div>' +
        '</div>';
    if (!rrVarsDocClickBound) {
        rrVarsDocClickBound = true;
        document.addEventListener('click', function (e) {
            const wrap = document.getElementById('modalRRVarsCustom');
            if (!wrap || wrap.contains(e.target)) return;
            wrap.querySelector('.rr-custom-fields-dropdown')?.classList.remove('show');
        });
    }
}

function insertRRVariavel(variableName, button) {
    const textarea = document.getElementById('modalRRTexto');
    if (!textarea) return;
    const variableText = '[' + variableName + ']';
    const start = textarea.selectionStart || 0;
    const end = textarea.selectionEnd || 0;
    const text = textarea.value;
    textarea.value = text.substring(0, start) + variableText + text.substring(end);
    const newCursorPos = start + variableText.length;
    textarea.setSelectionRange(newCursorPos, newCursorPos);
    textarea.focus();
    const customContainer = button && button.closest ? button.closest('.rr-custom-fields-container') : null;
    if (customContainer) customContainer.querySelector('.rr-custom-fields-dropdown')?.classList.remove('show');
    if (button) {
        button.style.background = 'rgba(__HUB_COR_RGB__, 0.3)';
        setTimeout(() => { button.style.background = ''; }, 200);
    }
}

function toggleRRCustomFieldsDropdown(button) {
    const container = button.closest('.rr-custom-fields-container');
    if (!container) return;
    const dropdown = container.querySelector('.rr-custom-fields-dropdown');
    if (!dropdown) return;
    const willOpen = !dropdown.classList.contains('show');
    dropdown.classList.toggle('show', willOpen);
    if (willOpen) {
        const searchInput = dropdown.querySelector('.rr-custom-fields-search');
        if (searchInput) {
            searchInput.value = '';
            filterRRCustomFields(searchInput);
            searchInput.focus();
        }
    }
}

function filterRRCustomFields(searchInput) {
    const dropdown = searchInput.closest('.rr-custom-fields-dropdown');
    if (!dropdown) return;
    const query = searchInput.value.trim().toLowerCase();
    const options = dropdown.querySelectorAll('.rr-custom-field-option');
    let visibleCount = 0;
    options.forEach((option) => {
        const fieldName = (option.getAttribute('data-field-name') || '').toLowerCase();
        const fieldLabel = (option.getAttribute('data-field-label') || '').toLowerCase();
        const labelText = option.textContent.toLowerCase();
        const match = !query || fieldName.includes(query) || fieldLabel.includes(query) || labelText.includes(query);
        option.style.display = match ? 'flex' : 'none';
        if (match) visibleCount++;
    });
    let emptyState = dropdown.querySelector('.rr-custom-fields-empty');
    if (visibleCount === 0) {
        if (!emptyState) {
            emptyState = document.createElement('div');
            emptyState.className = 'rr-custom-fields-empty';
            emptyState.textContent = 'Nenhum campo encontrado';
            dropdown.querySelector('.rr-custom-fields-options').appendChild(emptyState);
        }
    } else if (emptyState && !options.length) {
        emptyState.remove();
    } else if (emptyState && visibleCount > 0 && emptyState.textContent === 'Nenhum campo encontrado') {
        emptyState.remove();
    }
}

async function obterRespostasRapidas(contaId) {
    if (!window.supabase) return [];
    const { data, error } = await window.supabase.from('SAAS_Resposta_Rapidas').select('*').eq('contaId', contaId).order('created_at', { ascending: false });
    if (error) { console.error('Erro ao obter respostas rapidas:', error); return []; }
    return data || [];
}

async function carregarRespostasRapidas(contaId) { if (!contaId) return; const items = await obterRespostasRapidas(contaId); renderRespostasRapidasList(items); }

let _atribuirContatosCrmCarregando = false;
let _atribuirContatosCrmSalvando = false;

function atualizarVisibilidadeCamposAtribuirContatosCrm() {
    const toggle = document.getElementById('toggleAtribuirContatosCrm');
    const campos = document.getElementById('atribuirContatosCrmCampos');
    if (campos) campos.style.display = (toggle && toggle.checked) ? 'grid' : 'none';
}

function definirControlesAtribuirContatosCrmHabilitados(habilitado) {
    const toggle = document.getElementById('toggleAtribuirContatosCrm');
    const quadro = document.getElementById('selectAtribuirContatosCrmQuadro');
    const etapa = document.getElementById('selectAtribuirContatosCrmEtapa');
    if (toggle) toggle.disabled = !habilitado;
    if (quadro) quadro.disabled = !habilitado;
    if (etapa) etapa.disabled = !habilitado;
}

async function preencherEtapasAtribuirContatosCrm(quadroId, etapaSelecionada) {
    const etapaSelect = document.getElementById('selectAtribuirContatosCrmEtapa');
    if (!etapaSelect) return;
    const qid = Number(quadroId);
    if (!Number.isFinite(qid) || qid <= 0) {
        etapaSelect.innerHTML = '<option value="">Selecione uma etapa</option>';
        return;
    }
    etapaSelect.innerHTML = '<option value="">Carregando etapas...</option>';
    const { data, error } = await window.supabase
        .from('SAAS_Etapas_Quadros')
        .select('id, nome, ordem')
        .eq('quadroId', qid)
        .order('ordem', { ascending: true });
    if (error || !data || !data.length) {
        etapaSelect.innerHTML = '<option value="">Nenhuma etapa</option>';
        return;
    }
    const selected = etapaSelecionada != null ? String(etapaSelecionada) : '';
    etapaSelect.innerHTML = '<option value="">Selecione uma etapa</option>' + data.map(function (etapa) {
        const idStr = String(etapa.id);
        const isSelected = idStr === selected ? ' selected' : '';
        return '<option value="' + escapeHtmlConfig(idStr) + '"' + isSelected + '>' + escapeHtmlConfig(etapa.nome || ('Etapa ' + idStr)) + '</option>';
    }).join('');
    if (selected && Array.from(etapaSelect.options).some(function (opt) { return opt.value === selected; })) {
        etapaSelect.value = selected;
    } else if (data[0]) {
        etapaSelect.value = String(data[0].id);
    }
}

async function carregarAtribuicaoContatosCrm(contaId) {
    if (!contaId || !window.supabase) return;
    const toggle = document.getElementById('toggleAtribuirContatosCrm');
    const quadroSelect = document.getElementById('selectAtribuirContatosCrmQuadro');
    const etapaSelect = document.getElementById('selectAtribuirContatosCrmEtapa');
    if (!toggle || !quadroSelect || !etapaSelect) return;
    _atribuirContatosCrmCarregando = true;
    definirControlesAtribuirContatosCrmHabilitados(false);
    try {
        const [{ data: conta, error: errConta }, { data: quadros, error: errQuadros }] = await Promise.all([
            window.supabase.from('SAAS_Contas').select('atribuirContatosCrm, quadroIdAtribuicaoCrm, etapaQuadroIdAtribuicaoCrm').eq('id', contaId).maybeSingle(),
            window.supabase.from('SAAS_Quadros').select('id, nome').eq('contaId', contaId).order('nome', { ascending: true })
        ]);
        if (errConta) {
            console.warn('Atribuir contatos CRM:', errConta);
            return;
        }
        quadroSelect.innerHTML = '<option value="">Selecione um CRM</option>' + (quadros || []).map(function (q) {
            return '<option value="' + escapeHtmlConfig(String(q.id)) + '">' + escapeHtmlConfig(q.nome || ('CRM ' + q.id)) + '</option>';
        }).join('');
        if (errQuadros) console.warn('Quadros CRM:', errQuadros);
        const quadroId = conta && conta.quadroIdAtribuicaoCrm != null ? String(conta.quadroIdAtribuicaoCrm) : '';
        const etapaId = conta && conta.etapaQuadroIdAtribuicaoCrm != null ? String(conta.etapaQuadroIdAtribuicaoCrm) : '';
        if (quadroId && Array.from(quadroSelect.options).some(function (opt) { return opt.value === quadroId; })) {
            quadroSelect.value = quadroId;
        }
        await preencherEtapasAtribuirContatosCrm(quadroSelect.value, etapaId);
        toggle.checked = !!(conta && conta.atribuirContatosCrm);
        atualizarVisibilidadeCamposAtribuirContatosCrm();
    } finally {
        _atribuirContatosCrmCarregando = false;
        definirControlesAtribuirContatosCrmHabilitados(true);
    }
}

async function salvarAtribuicaoContatosCrm() {
    if (_atribuirContatosCrmCarregando || _atribuirContatosCrmSalvando) return;
    const toggle = document.getElementById('toggleAtribuirContatosCrm');
    const quadroSelect = document.getElementById('selectAtribuirContatosCrmQuadro');
    const etapaSelect = document.getElementById('selectAtribuirContatosCrmEtapa');
    if (!toggle || !quadroSelect || !etapaSelect || !window.supabase) return;
    let contaId;
    try { contaId = await obterUserIdComStatus(); } catch (e) {
        if (e && e.message === 'STATUS_BLOQUEADO') return;
        showError('Sessão inválida.');
        return;
    }
    if (!contaId) { showError('Sessão inválida.'); return; }
    const ativo = !!toggle.checked;
    const quadroId = quadroSelect.value ? Number(quadroSelect.value) : null;
    const etapaId = etapaSelect.value ? Number(etapaSelect.value) : null;
    if (ativo && (!quadroId || !etapaId)) return;
    _atribuirContatosCrmSalvando = true;
    try {
        const { data, error } = await window.supabase.rpc('f_salvar_atribuicao_contatos_crm', {
            p_conta_id: contaId,
            p_ativo: ativo,
            p_quadro_id: quadroId,
            p_etapa_id: etapaId
        });
        if (error) throw error;
        if (!data || data.ok !== true) {
            showError((data && data.erro) ? String(data.erro) : 'Não foi possível salvar a atribuição no CRM.');
            return;
        }
        showSuccess(ativo ? 'Novas conversas serão atribuídas ao CRM escolhido.' : 'Atribuição automática no CRM desativada.');
    } catch (err) {
        console.warn('Salvar atribuição CRM:', err);
        showError(err && err.message ? err.message : 'Não foi possível salvar a atribuição no CRM.');
    } finally {
        _atribuirContatosCrmSalvando = false;
    }
}

async function onToggleAtribuirContatosCrm() {
    atualizarVisibilidadeCamposAtribuirContatosCrm();
    const toggle = document.getElementById('toggleAtribuirContatosCrm');
    if (toggle && toggle.checked) {
        const quadroSelect = document.getElementById('selectAtribuirContatosCrmQuadro');
        const etapaSelect = document.getElementById('selectAtribuirContatosCrmEtapa');
        if (quadroSelect && !quadroSelect.value) {
            showError('Selecione um CRM e uma etapa.');
            return;
        }
        if (etapaSelect && !etapaSelect.value) {
            showError('Selecione um CRM e uma etapa.');
            return;
        }
    }
    await salvarAtribuicaoContatosCrm();
}

async function onChangeAtribuirContatosCrmQuadro() {
    const quadroSelect = document.getElementById('selectAtribuirContatosCrmQuadro');
    await preencherEtapasAtribuirContatosCrm(quadroSelect ? quadroSelect.value : '', null);
    await salvarAtribuicaoContatosCrm();
}

async function onChangeAtribuirContatosCrmEtapa() {
    await salvarAtribuicaoContatosCrm();
}

let _distribuicaoLeadsCarregando = false;
let _distribuicaoLeadsSalvando = false;
let _distribuicaoLeadsUsuariosCache = [];
let _distribuicaoLeadsSetoresCache = [];
let _distribuicaoLeadsMembrosPorSetor = {};

function atualizarVisibilidadeCamposDistribuicaoLeads() {
    const toggle = document.getElementById('toggleDistribuicaoLeads');
    const campos = document.getElementById('distribuicaoLeadsCampos');
    if (campos) campos.style.display = (toggle && toggle.checked) ? 'flex' : 'none';
    atualizarModoDistribuicaoLeadsUI('distribuicao');
}

function atualizarVisibilidadeCamposRedistribuicaoLeads() {
    const toggle = document.getElementById('toggleRedistribuicaoLeads');
    const campos = document.getElementById('redistribuicaoLeadsCampos');
    if (campos) campos.style.display = (toggle && toggle.checked) ? 'flex' : 'none';
    atualizarModoDistribuicaoLeadsUI('redistribuicao');
}

function atualizarModoDistribuicaoLeadsUI(prefixo) {
    const modoEl = document.getElementById(prefixo === 'redistribuicao' ? 'selectRedistribuicaoLeadsModo' : 'selectDistribuicaoLeadsModo');
    const fixoWrap = document.getElementById(prefixo === 'redistribuicao' ? 'redistribuicaoLeadsUsuarioFixoWrap' : 'distribuicaoLeadsUsuarioFixoWrap');
    const listaWrap = document.getElementById(prefixo === 'redistribuicao' ? 'redistribuicaoLeadsUsuariosWrap' : 'distribuicaoLeadsUsuariosWrap');
    const modo = modoEl ? String(modoEl.value || 'aleatorio') : 'aleatorio';
    if (fixoWrap) fixoWrap.style.display = modo === 'fixo' ? 'block' : 'none';
    if (listaWrap) listaWrap.style.display = (modo === 'aleatorio' || modo === 'menos_ocupado') ? 'block' : 'none';
}

function usuariosFiltradosPorSetor(setorId) {
    const all = _distribuicaoLeadsUsuariosCache || [];
    if (!setorId) return all.slice();
    const membros = _distribuicaoLeadsMembrosPorSetor[String(setorId)] || [];
    const set = new Set(membros.map(String));
    return all.filter(function (u) { return set.has(String(u.id)); });
}

function preencherSelectSetoresDistribuicao(selectEl, selecionado) {
    if (!selectEl) return;
    const selected = selecionado != null && selecionado !== '' ? String(selecionado) : '';
    selectEl.innerHTML = '<option value="">Sem setor (todos)</option>' + (_distribuicaoLeadsSetoresCache || []).map(function (s) {
        return '<option value="' + escapeHtmlConfig(String(s.id)) + '">' + escapeHtmlConfig(s.nome || ('Setor ' + s.id)) + '</option>';
    }).join('');
    if (selected && Array.from(selectEl.options).some(function (opt) { return opt.value === selected; })) {
        selectEl.value = selected;
    } else {
        selectEl.value = '';
    }
}

function preencherSelectUsuarioFixo(selectEl, setorId, selecionado) {
    if (!selectEl) return;
    const users = usuariosFiltradosPorSetor(setorId);
    const selected = selecionado != null && selecionado !== '' ? String(selecionado) : '';
    selectEl.innerHTML = '<option value="">Selecione um atendente</option>' + users.map(function (u) {
        const nome = u.nome || u.Email || ('Usuário ' + u.id);
        return '<option value="' + escapeHtmlConfig(String(u.id)) + '">' + escapeHtmlConfig(nome) + '</option>';
    }).join('');
    if (selected && Array.from(selectEl.options).some(function (opt) { return opt.value === selected; })) {
        selectEl.value = selected;
    }
}

function renderChecklistUsuariosDistribuicao(listEl, setorId, selecionados) {
    if (!listEl) return;
    const users = usuariosFiltradosPorSetor(setorId);
    const selectedSet = new Set((selecionados || []).map(String));
    if (!users.length) {
        listEl.innerHTML = '<div class="text-sm text-slate-400 py-2 px-1">Nenhum usuário disponível para este filtro.</div>';
        return;
    }
    listEl.innerHTML = users.map(function (u) {
        const id = String(u.id);
        const nome = u.nome || u.Email || ('Usuário ' + id);
        const checked = selectedSet.has(id) ? ' checked' : '';
        return '<label class="flex items-center gap-2 px-2 py-1.5 rounded-lg cursor-pointer text-sm text-slate-700">' +
            '<input type="checkbox" class="rounded border-slate-300 text-brand-500 focus:ring-brand-500" value="' + escapeHtmlConfig(id) + '"' + checked + '>' +
            '<span>' + escapeHtmlConfig(nome) + '</span></label>';
    }).join('');
}

function obterUsuariosMarcados(listEl) {
    if (!listEl) return [];
    return Array.from(listEl.querySelectorAll('input[type="checkbox"]:checked')).map(function (el) {
        return el.value;
    }).filter(Boolean);
}

function onChangeDistribuicaoLeadsUI() {
    atualizarVisibilidadeCamposDistribuicaoLeads();
}

function onChangeRedistribuicaoLeadsUI() {
    atualizarVisibilidadeCamposRedistribuicaoLeads();
}

function onChangeDistribuicaoLeadsModo() {
    atualizarModoDistribuicaoLeadsUI('distribuicao');
}

function onChangeRedistribuicaoLeadsModo() {
    atualizarModoDistribuicaoLeadsUI('redistribuicao');
}

function onChangeDistribuicaoLeadsSetor() {
    const setorSelect = document.getElementById('selectDistribuicaoLeadsSetor');
    const setorId = setorSelect ? setorSelect.value : '';
    const fixoSelect = document.getElementById('selectDistribuicaoLeadsUsuarioFixo');
    const lista = document.getElementById('distribuicaoLeadsUsuariosList');
    const selecionados = obterUsuariosMarcados(lista);
    const fixoAtual = fixoSelect ? fixoSelect.value : '';
    preencherSelectUsuarioFixo(fixoSelect, setorId, fixoAtual);
    renderChecklistUsuariosDistribuicao(lista, setorId, selecionados);
}

function onChangeRedistribuicaoLeadsSetor() {
    const setorSelect = document.getElementById('selectRedistribuicaoLeadsSetor');
    const setorId = setorSelect ? setorSelect.value : '';
    const fixoSelect = document.getElementById('selectRedistribuicaoLeadsUsuarioFixo');
    const lista = document.getElementById('redistribuicaoLeadsUsuariosList');
    const selecionados = obterUsuariosMarcados(lista);
    const fixoAtual = fixoSelect ? fixoSelect.value : '';
    preencherSelectUsuarioFixo(fixoSelect, setorId, fixoAtual);
    renderChecklistUsuariosDistribuicao(lista, setorId, selecionados);
}

async function carregarDistribuicaoLeads(contaId) {
    if (!contaId || !window.supabase) return;
    _distribuicaoLeadsCarregando = true;
    try {
        const [
            { data: conta, error: errConta },
            { data: usuarios, error: errUsers },
            { data: setores, error: errSetores },
            { data: membros, error: errMembros }
        ] = await Promise.all([
            window.supabase.from('SAAS_Contas').select(
                'distribuicaoLeadsAtivo, distribuicaoLeadsSetorId, distribuicaoLeadsModo, distribuicaoLeadsUsuarioFixoId, distribuicaoLeadsUsuariosIds, redistribuicaoLeadsAtivo, redistribuicaoLeadsTempo, redistribuicaoLeadsUnidade, redistribuicaoLeadsSetorId, redistribuicaoLeadsModo, redistribuicaoLeadsUsuarioFixoId, redistribuicaoLeadsUsuariosIds'
            ).eq('id', contaId).maybeSingle(),
            window.supabase.from('SAAS_Usuarios').select('id, nome, Email').eq('contaId', contaId).order('nome', { ascending: true }),
            window.supabase.from('SAAS_Setores').select('id, nome').eq('contaId', contaId).order('nome', { ascending: true }),
            window.supabase.from('SAAS_Setores_Usuarios').select('setorId, usuarioId').eq('contaId', contaId)
        ]);

        if (errConta) {
            console.warn('Distribuição leads:', errConta);
            return;
        }
        if (errUsers) console.warn('Usuários distribuição:', errUsers);
        if (errSetores) console.warn('Setores distribuição:', errSetores);
        if (errMembros) console.warn('Membros setor distribuição:', errMembros);

        _distribuicaoLeadsUsuariosCache = usuarios || [];
        _distribuicaoLeadsSetoresCache = setores || [];
        _distribuicaoLeadsMembrosPorSetor = {};
        (membros || []).forEach(function (m) {
            const k = String(m.setorId);
            if (!_distribuicaoLeadsMembrosPorSetor[k]) _distribuicaoLeadsMembrosPorSetor[k] = [];
            _distribuicaoLeadsMembrosPorSetor[k].push(m.usuarioId);
        });

        const distSetor = conta && conta.distribuicaoLeadsSetorId != null ? String(conta.distribuicaoLeadsSetorId) : '';
        const redistSetor = conta && conta.redistribuicaoLeadsSetorId != null ? String(conta.redistribuicaoLeadsSetorId) : '';
        const distModo = (conta && conta.distribuicaoLeadsModo) ? String(conta.distribuicaoLeadsModo) : 'aleatorio';
        const redistModo = (conta && conta.redistribuicaoLeadsModo) ? String(conta.redistribuicaoLeadsModo) : 'aleatorio';
        const distFixo = conta && conta.distribuicaoLeadsUsuarioFixoId ? String(conta.distribuicaoLeadsUsuarioFixoId) : '';
        const redistFixo = conta && conta.redistribuicaoLeadsUsuarioFixoId ? String(conta.redistribuicaoLeadsUsuarioFixoId) : '';
        const distUsers = Array.isArray(conta && conta.distribuicaoLeadsUsuariosIds) ? conta.distribuicaoLeadsUsuariosIds : [];
        const redistUsers = Array.isArray(conta && conta.redistribuicaoLeadsUsuariosIds) ? conta.redistribuicaoLeadsUsuariosIds : [];

        const toggleDist = document.getElementById('toggleDistribuicaoLeads');
        const toggleRedist = document.getElementById('toggleRedistribuicaoLeads');
        const selectDistSetor = document.getElementById('selectDistribuicaoLeadsSetor');
        const selectRedistSetor = document.getElementById('selectRedistribuicaoLeadsSetor');
        const selectDistModo = document.getElementById('selectDistribuicaoLeadsModo');
        const selectRedistModo = document.getElementById('selectRedistribuicaoLeadsModo');
        const selectDistFixo = document.getElementById('selectDistribuicaoLeadsUsuarioFixo');
        const selectRedistFixo = document.getElementById('selectRedistribuicaoLeadsUsuarioFixo');
        const listDist = document.getElementById('distribuicaoLeadsUsuariosList');
        const listRedist = document.getElementById('redistribuicaoLeadsUsuariosList');
        const tempo = document.getElementById('inputRedistribuicaoLeadsTempo');
        const unidade = document.getElementById('selectRedistribuicaoLeadsUnidade');

        preencherSelectSetoresDistribuicao(selectDistSetor, distSetor);
        preencherSelectSetoresDistribuicao(selectRedistSetor, redistSetor);
        if (selectDistModo) selectDistModo.value = ['fixo', 'aleatorio', 'menos_ocupado'].includes(distModo) ? distModo : 'aleatorio';
        if (selectRedistModo) selectRedistModo.value = ['fixo', 'aleatorio', 'menos_ocupado'].includes(redistModo) ? redistModo : 'aleatorio';
        preencherSelectUsuarioFixo(selectDistFixo, distSetor, distFixo);
        preencherSelectUsuarioFixo(selectRedistFixo, redistSetor, redistFixo);
        renderChecklistUsuariosDistribuicao(listDist, distSetor, distUsers);
        renderChecklistUsuariosDistribuicao(listRedist, redistSetor, redistUsers);
        if (tempo) tempo.value = String((conta && conta.redistribuicaoLeadsTempo) || 15);
        if (unidade) unidade.value = (conta && conta.redistribuicaoLeadsUnidade === 'horas') ? 'horas' : 'minutos';
        if (toggleDist) toggleDist.checked = !!(conta && conta.distribuicaoLeadsAtivo);
        if (toggleRedist) toggleRedist.checked = !!(conta && conta.redistribuicaoLeadsAtivo);
        atualizarVisibilidadeCamposDistribuicaoLeads();
        atualizarVisibilidadeCamposRedistribuicaoLeads();
    } finally {
        _distribuicaoLeadsCarregando = false;
    }
}

async function salvarDistribuicaoLeads() {
    if (_distribuicaoLeadsCarregando || _distribuicaoLeadsSalvando) return;
    if (!window.supabase) return;
    let contaId;
    try { contaId = await obterUserIdComStatus(); } catch (e) {
        if (e && e.message === 'STATUS_BLOQUEADO') return;
        showError('Sessão inválida.');
        return;
    }
    if (!contaId) { showError('Sessão inválida.'); return; }

    const toggleDist = document.getElementById('toggleDistribuicaoLeads');
    const toggleRedist = document.getElementById('toggleRedistribuicaoLeads');
    const distAtivo = !!(toggleDist && toggleDist.checked);
    const redistAtivo = !!(toggleRedist && toggleRedist.checked);
    const distModo = (document.getElementById('selectDistribuicaoLeadsModo') || {}).value || 'aleatorio';
    const redistModo = (document.getElementById('selectRedistribuicaoLeadsModo') || {}).value || 'aleatorio';
    const distSetorRaw = (document.getElementById('selectDistribuicaoLeadsSetor') || {}).value || '';
    const redistSetorRaw = (document.getElementById('selectRedistribuicaoLeadsSetor') || {}).value || '';
    const distFixoRaw = (document.getElementById('selectDistribuicaoLeadsUsuarioFixo') || {}).value || '';
    const redistFixoRaw = (document.getElementById('selectRedistribuicaoLeadsUsuarioFixo') || {}).value || '';
    const distUsers = obterUsuariosMarcados(document.getElementById('distribuicaoLeadsUsuariosList'));
    const redistUsers = obterUsuariosMarcados(document.getElementById('redistribuicaoLeadsUsuariosList'));
    const tempoRaw = Number((document.getElementById('inputRedistribuicaoLeadsTempo') || {}).value);
    const unidade = (document.getElementById('selectRedistribuicaoLeadsUnidade') || {}).value || 'minutos';

    if (distAtivo && distModo === 'fixo' && !distFixoRaw) {
        showError('Selecione um atendente fixo para a distribuição.');
        return;
    }
    if (distAtivo && distModo !== 'fixo' && !distUsers.length) {
        showError('Selecione ao menos um atendente para a distribuição.');
        return;
    }
    if (redistAtivo && (!Number.isFinite(tempoRaw) || tempoRaw < 1)) {
        showError('Informe um tempo válido para a redistribuição.');
        return;
    }
    if (redistAtivo && redistModo === 'fixo' && !redistFixoRaw) {
        showError('Selecione um atendente fixo para a redistribuição.');
        return;
    }
    if (redistAtivo && redistModo !== 'fixo' && !redistUsers.length) {
        showError('Selecione ao menos um atendente para a redistribuição.');
        return;
    }

    _distribuicaoLeadsSalvando = true;
    try {
        const { data, error } = await window.supabase.rpc('f_salvar_distribuicao_leads', {
            p_conta_id: contaId,
            p_distribuicao_ativo: distAtivo,
            p_distribuicao_setor_id: distSetorRaw ? Number(distSetorRaw) : null,
            p_distribuicao_modo: distModo,
            p_distribuicao_usuario_fixo: distFixoRaw || null,
            p_distribuicao_usuarios_ids: distModo === 'fixo' ? null : distUsers,
            p_redistribuicao_ativo: redistAtivo,
            p_redistribuicao_tempo: Number.isFinite(tempoRaw) ? tempoRaw : 15,
            p_redistribuicao_unidade: unidade,
            p_redistribuicao_setor_id: redistSetorRaw ? Number(redistSetorRaw) : null,
            p_redistribuicao_modo: redistModo,
            p_redistribuicao_usuario_fixo: redistFixoRaw || null,
            p_redistribuicao_usuarios_ids: redistModo === 'fixo' ? null : redistUsers
        });
        if (error) throw error;
        if (!data || data.ok !== true) {
            showError((data && data.erro) ? String(data.erro) : 'Não foi possível salvar a distribuição de leads.');
            return;
        }
        showSuccess('Configurações de distribuição de leads salvas.');
    } catch (err) {
        console.warn('Salvar distribuição leads:', err);
        showError(err && err.message ? err.message : 'Não foi possível salvar a distribuição de leads.');
    } finally {
        _distribuicaoLeadsSalvando = false;
    }
}

const RR_BOTOES_MAX = 3;

function inferRRBotaoTipo(valor, tipo) {
    const t = String(tipo || '').trim().toLowerCase();
    if (t === 'resposta' || t === 'reply' || t === 'quick_reply') return 'resposta';
    if (t === 'link' || t === 'url') return 'link';
    if (t === 'ligacao' || t === 'call' || t === 'ligar') return 'ligacao';
    const v = String(valor || '').trim();
    if (/^call:/i.test(v) || /^\+?\d[\d\s()-]{8,}$/.test(v)) return 'ligacao';
    if (/^url:/i.test(v) || /^https?:\/\//i.test(v)) return 'link';
    return 'resposta';
}

function limparValorRRBotao(tipo, valor) {
    let v = String(valor || '').trim();
    if (tipo === 'ligacao') v = v.replace(/^call:/i, '').trim();
    if (tipo === 'link') v = v.replace(/^url:/i, '').trim();
    return v;
}

function parseRRBotoes(raw) {
    if (!raw) return [];
    let arr = raw;
    if (typeof raw === 'string') {
        try { arr = JSON.parse(raw); } catch (_) { return []; }
    }
    if (!Array.isArray(arr)) return [];
    return arr.map(function (b) {
        if (!b) return null;
        let titulo = '';
        let valor = '';
        let tipo = '';
        if (typeof b === 'string') {
            const p = b.split('|');
            titulo = (p[0] || '').trim();
            valor = (p.slice(1).join('|') || '').trim();
        } else {
            titulo = String(b.titulo || b.title || '').trim();
            valor = String(b.valor || b.value || b.id || '').trim();
            tipo = b.tipo || b.type || '';
        }
        tipo = inferRRBotaoTipo(valor, tipo);
        valor = limparValorRRBotao(tipo, valor);
        return (titulo || valor) ? { titulo: titulo, valor: valor, tipo: tipo } : null;
    }).filter(Boolean);
}

function isRRBotoesAtivo() {
    return !!document.getElementById('modalRRBotoesAtivo')?.checked;
}

function toggleRRBotoesSection() {
    const campos = document.getElementById('modalRRBotoesCampos');
    const ativo = isRRBotoesAtivo();
    if (campos) campos.style.display = ativo ? '' : 'none';
    if (ativo) {
        const wrap = document.getElementById('modalRRBotoesRows');
        if (wrap && !wrap.querySelector('.rr-botao-row')) addRRBotaoRow();
    }
    syncRRBotoesAddBtn();
}

function syncRRBotoesAddBtn() {
    const wrap = document.getElementById('modalRRBotoesRows');
    const addBtn = document.getElementById('modalRRAddBotaoBtn');
    if (!wrap || !addBtn) return;
    addBtn.style.display = wrap.querySelectorAll('.rr-botao-row').length >= RR_BOTOES_MAX ? 'none' : '';
}

function onRRBotaoTipoChange(sel) {
    const row = sel && sel.closest ? sel.closest('.rr-botao-row') : null;
    if (!row) return;
    const input = row.querySelector('.rr-botao-valor');
    const label = row.querySelector('.rr-botao-valor-label');
    const valorWrap = row.querySelector('.rr-botao-valor-wrap');
    const tipo = sel.value;
    if (!input || !label) return;
    if (tipo === 'link') {
        if (valorWrap) valorWrap.style.display = '';
        label.textContent = 'Link';
        input.placeholder = 'https://exemplo.com';
        input.type = 'url';
        row.classList.remove('rr-botao-row--resposta');
    } else if (tipo === 'ligacao') {
        if (valorWrap) valorWrap.style.display = '';
        label.textContent = 'Telefone';
        input.placeholder = '+5511999999999';
        input.type = 'tel';
        row.classList.remove('rr-botao-row--resposta');
    } else {
        if (valorWrap) valorWrap.style.display = 'none';
        input.value = '';
        input.type = 'text';
        row.classList.add('rr-botao-row--resposta');
    }
}

function addRRBotaoRow(titulo, valor, tipo) {
    const wrap = document.getElementById('modalRRBotoesRows');
    if (!wrap) return;
    if (wrap.querySelectorAll('.rr-botao-row').length >= RR_BOTOES_MAX) {
        showError('Máximo de 3 botões.');
        return;
    }
    tipo = inferRRBotaoTipo(valor, tipo);
    valor = limparValorRRBotao(tipo, valor);
    const row = document.createElement('div');
    row.className = 'rr-botao-row rounded-2xl border border-slate-100 bg-slate-50/70 p-3 grid grid-cols-1 md:grid-cols-[160px_1fr_1fr_auto] gap-2 items-end';
    row.innerHTML =
        '<div><label class="block text-[11px] font-bold text-slate-500 mb-1">Tipo</label>' +
        '<select class="rr-botao-tipo form-input-tw w-full bg-white border border-slate-200 rounded-xl p-2.5 text-sm" onchange="onRRBotaoTipoChange(this)">' +
        '<option value="resposta">Resposta</option>' +
        '<option value="link">Link</option>' +
        '<option value="ligacao">Ligação</option>' +
        '</select></div>' +
        '<div><label class="block text-[11px] font-bold text-slate-500 mb-1">Título</label>' +
        '<input type="text" class="rr-botao-titulo form-input-tw w-full bg-white border border-slate-200 rounded-xl p-2.5 text-sm" maxlength="20" placeholder="Ex: Suporte"></div>' +
        '<div class="rr-botao-valor-wrap"><label class="rr-botao-valor-label block text-[11px] font-bold text-slate-500 mb-1">Link</label>' +
        '<input type="text" class="rr-botao-valor form-input-tw w-full bg-white border border-slate-200 rounded-xl p-2.5 text-sm" maxlength="256" placeholder="https://exemplo.com"></div>' +
        '<button type="button" class="text-slate-400 hover:text-red-500 p-2 mb-0.5 justify-self-start" title="Remover" onclick="this.closest(\'.rr-botao-row\').remove(); syncRRBotoesAddBtn();"><i class="fa-solid fa-xmark"></i></button>';
    wrap.appendChild(row);
    const sel = row.querySelector('.rr-botao-tipo');
    if (sel) sel.value = tipo;
    if (titulo) row.querySelector('.rr-botao-titulo').value = titulo;
    if (valor) row.querySelector('.rr-botao-valor').value = valor;
    onRRBotaoTipoChange(sel);
    syncRRBotoesAddBtn();
}

function resetRRBotoesRows(botoes) {
    const wrap = document.getElementById('modalRRBotoesRows');
    if (wrap) wrap.innerHTML = '';
    const rodapeEl = document.getElementById('modalRRRodape');
    if (rodapeEl) rodapeEl.value = '';
    const ativoEl = document.getElementById('modalRRBotoesAtivo');
    const list = parseRRBotoes(botoes);
    if (ativoEl) ativoEl.checked = list.length > 0;
    if (list.length) {
        list.slice(0, RR_BOTOES_MAX).forEach(function (b) { addRRBotaoRow(b.titulo, b.valor, b.tipo); });
    }
    toggleRRBotoesSection();
}

function collectRRBotoes() {
    if (!isRRBotoesAtivo()) return [];
    const wrap = document.getElementById('modalRRBotoesRows');
    if (!wrap) return [];
    const out = [];
    wrap.querySelectorAll('.rr-botao-row').forEach(function (row) {
        const titulo = (row.querySelector('.rr-botao-titulo')?.value || '').trim();
        const tipoSel = row.querySelector('.rr-botao-tipo')?.value;
        const valorRaw = tipoSel === 'resposta' ? titulo : (row.querySelector('.rr-botao-valor')?.value || '').trim();
        const tipo = inferRRBotaoTipo(valorRaw, tipoSel);
        const valor = tipo === 'resposta' ? titulo : limparValorRRBotao(tipo, valorRaw);
        if (!titulo && !valor) return;
        if (!titulo) throw new Error('Cada botão precisa de título.');
        if (!valor) throw new Error(tipo === 'link' ? 'Informe o link do botão.' : (tipo === 'ligacao' ? 'Informe o telefone do botão.' : 'Informe o título do botão.'));
        if (tipo === 'link' && !/^https?:\/\//i.test(valor)) throw new Error('O link deve começar com http:// ou https://');
        if (tipo === 'ligacao' && !/\d{8,}/.test(valor.replace(/\D/g, ''))) throw new Error('Informe um telefone válido para ligação.');
        out.push({ titulo: titulo, valor: valor, tipo: tipo });
    });
    if (out.length > RR_BOTOES_MAX) throw new Error('Máximo de 3 botões.');
    if (!out.length) throw new Error('Adicione ao menos um botão ou desative os botões.');
    return out;
}

function textoParaExibir(item) {
    if (item.texto) { const t = (item.texto || '').trim(); return t.length > 50 ? t.substring(0, 50) + '...' : t; }
    if (parseRRBotoes(item.botoes).length) return '[Botões]';
    const tipo = item.tipoMedia || 'midia';
    const labels = { imagem: '[Imagem]', video: '[Video]', documento: '[Documento]', audio: '[Audio]', imagem_video: '[Imagem + Video]' };
    return labels[tipo] || '[Midia]';
}

function textoCompletoParaTooltip(item) {
    if (item.texto) return (item.texto || '').trim();
    if (parseRRBotoes(item.botoes).length) return '[Botões]';
    const tipo = item.tipoMedia || 'midia';
    const labels = { imagem: '[Imagem]', video: '[Video]', documento: '[Documento]', audio: '[Audio]', imagem_video: '[Imagem + Video]' };
    return labels[tipo] || '[Midia]';
}

function renderRespostasRapidasList(items) {
    const emptyEl = document.getElementById('respostaRapidaListEmpty');
    const listEl = document.getElementById('respostaRapidaList');
    if (!emptyEl || !listEl) return;
    if (!items || items.length === 0) { emptyEl.style.display = 'block'; listEl.style.display = 'none'; return; }
    emptyEl.style.display = 'none'; listEl.style.display = 'block';
    window._respostasRapidasLista = items;
    listEl.innerHTML = items.map((r, i) => {
        const textoExibir = textoParaExibir(r);
        const textoFull = textoCompletoParaTooltip(r);
        const titulo = textoExibir.length < textoFull.length ? textoFull.replace(/"/g, '&quot;') : '';
        const atalhoTag = r.atalho ? `<span class="text-[11px] font-bold bg-brand-50 text-brand-600 px-2 py-0.5 rounded-md">${(r.atalho || '').replace(/</g, '&lt;')}</span>` : '';
        const clipIcon = r.arquivo ? '<span class="text-slate-400"><i class="fa-solid fa-paperclip text-xs"></i></span>' : '';
        const botoesTag = parseRRBotoes(r.botoes).length ? '<span class="text-[11px] font-bold bg-slate-100 text-slate-600 px-2 py-0.5 rounded-md">Botões</span>' : '';
        return `<div class="grid grid-cols-[auto_minmax(0,1fr)] gap-5 items-center px-5 py-4 hover:bg-slate-50 cursor-pointer transition-colors" onclick="abrirModalRespostaRapidaPorIndice(${i})" title="Clique para editar">
            <div class="flex items-center gap-2.5">
                <span class="font-medium text-slate-900 text-sm">${(r.nome || 'Sem nome').replace(/</g, '&lt;')}</span>
                ${atalhoTag} ${botoesTag} ${clipIcon}
            </div>
            <span class="text-xs text-slate-400 truncate" title="${titulo}">${(textoExibir || '-').replace(/</g, '&lt;')}</span>
        </div>`;
    }).join('');
}

function abrirModalRespostaRapidaPorIndice(i) { const lista = window._respostasRapidasLista; if (lista && lista[i]) abrirModalRespostaRapida(lista[i]); }

function abrirModalRespostaRapida(item) {
    respostaRapidaEditandoId = item ? item.id : null;
    const modal = document.getElementById('modalRespostaRapidaOverlay');
    if (!modal) return;
    const btnExcluir = document.getElementById('modalRRBtnExcluir');
    if (btnExcluir) btnExcluir.style.display = respostaRapidaEditandoId ? '' : 'none';
    document.getElementById('modalRRNome').value = item ? (item.nome || '') : '';
    document.getElementById('modalRRAtalho').value = item ? (item.atalho || '') : '';
    document.getElementById('modalRRTexto').value = item ? (item.texto || '') : '';
    resetRRBotoesRows(item ? item.botoes : null);
    const rodapeEl = document.getElementById('modalRRRodape');
    if (rodapeEl) rodapeEl.value = item ? (item.rodape || '') : '';
    ['imagem', 'video', 'audio', 'documento'].forEach(s => removeMediaRR(s));
    const tipoMedia = item ? (item.tipoMedia || null) : null;
    const temArquivo = item && item.arquivo;
    if (temArquivo && tipoMedia === 'imagem_video') {
        try {
            const j = typeof item.arquivo === 'string' ? JSON.parse(item.arquivo) : item.arquivo;
            if (j.imagem) { const inp = document.querySelector('input[data-slot="imagem"]'); if (inp) { inp.setAttribute('data-upload-link', j.imagem); inp.closest('.rr-media-btn')?.classList.add('active'); } }
            if (j.video) { const inp = document.querySelector('input[data-slot="video"]'); if (inp) { inp.setAttribute('data-upload-link', j.video); inp.closest('.rr-media-btn')?.classList.add('active'); } }
            renderRRPreviewFromSlots();
        } catch (_) {}
    } else if (temArquivo) {
        const url = typeof item.arquivo === 'string' ? item.arquivo : '';
        const slot = (tipoMedia === 'audio' ? 'audio' : 'documento');
        const inp = document.querySelector(`input[data-slot="${slot}"]`);
        if (inp) { inp.setAttribute('data-upload-link', url); inp.closest('.rr-media-btn')?.classList.add('active'); }
        renderRRPreviewFromSlots();
    }
    modal.classList.add('show');
    renderRRVariaveis();
    if (!window._camposPersonalizadosListaCache?.length) {
        obterUserIdComStatus().then((contaId) => {
            if (contaId) return carregarCamposPersonalizadosConfig(contaId);
        }).then(() => renderRRVariaveis()).catch(() => {});
    }
}

function renderRRPreviewFromSlots() {
    const prev = document.getElementById('modalRRPreviewSection');
    if (!prev) return;
    const slots = ['imagem', 'video', 'audio', 'documento'];
    const labels = { imagem: 'Imagem', video: 'Video', audio: 'Audio', documento: 'Documento' };
    const icons = { imagem: 'fa-image', video: 'fa-video', audio: 'fa-music', documento: 'fa-file' };
    const items = [];
    slots.forEach(slot => {
        const inp = document.querySelector(`input[data-slot="${slot}"]`);
        const link = inp?.getAttribute('data-upload-link');
        if (link) {
            const name = inp?.getAttribute('data-file-name') || labels[slot] + ' carregado';
            const size = inp?.getAttribute('data-file-size');
            const sizeStr = size ? formatFileSize(parseInt(size, 10)) : '';
            items.push({ slot, label: labels[slot], name, sizeStr, icon: icons[slot] });
        }
    });
    if (items.length === 0) { prev.innerHTML = ''; return; }
    prev.innerHTML = items.map(i => `<div class="bg-brand-50 border border-brand-100 rounded-xl p-3 flex items-center justify-between">
        <span class="flex items-center gap-2.5 text-sm"><i class="fa-solid ${i.icon} text-brand-500"></i>
        <div><div class="font-medium text-slate-700 text-sm">${(i.name || '').replace(/</g, '&lt;')}</div>${i.sizeStr ? '<div class="text-xs text-slate-400">'+i.sizeStr+'</div>' : ''}</div></span>
        <button type="button" class="text-red-400 hover:text-red-600 text-sm font-bold transition-colors" onclick="removeMediaRR('${i.slot}')"><i class="fa-solid fa-xmark"></i></button>
    </div>`).join('');
}

function fecharModalRespostaRapida() {
    respostaRapidaEditandoId = null;
    const modal = document.getElementById('modalRespostaRapidaOverlay');
    if (modal) modal.classList.remove('show');
    document.querySelector('#modalRRVarsCustom .rr-custom-fields-dropdown')?.classList.remove('show');
}

function formatFileSize(bytes) {
    if (bytes === 0) return '0 Bytes';
    const k = 1024; const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
}

async function handleMediaUploadRR(input, type, slot) {
    const file = input.files[0]; if (!file) return;
    if (file.size > 16 * 1024 * 1024) { showError('Arquivo muito grande! Maximo 16MB.'); input.value = ''; return; }
    const previewEl = document.getElementById('modalRRPreviewSection');
    const mediaBtn = input.closest('.rr-media-btn');
    if (!previewEl || !mediaBtn) return;
    document.querySelectorAll('.rr-media-btn').forEach(b => b.classList.remove('active'));
    mediaBtn.classList.add('active');
    previewEl.innerHTML = '<div class="bg-blue-50 border border-blue-100 rounded-xl p-3 flex items-center gap-2 text-blue-600 text-sm"><div class="rr-upload-spinner"></div><span>Fazendo upload...</span></div>';
    try {
        const formData = new FormData(); formData.append('file', file);
        const response = await fetch('__HUB_BACK_URL__/uploadmedia', { method: 'POST', body: formData });
        const responseText = await response.text();
        if (!response.ok) throw new Error(responseText || 'Erro no upload');
        const uploadData = JSON.parse(responseText);
        if (!uploadData.link) throw new Error('Link nao retornado');
        if (slot === 'audio' || slot === 'documento') { document.querySelectorAll('input[data-slot]').forEach(inp => { inp.value = ''; inp.removeAttribute('data-upload-link'); }); document.querySelectorAll('.rr-media-btn').forEach(b => b.classList.remove('active')); }
        else { ['audio', 'documento'].forEach(s => { const i = document.querySelector(`input[data-slot="${s}"]`); if (i) { i.value = ''; i.removeAttribute('data-upload-link'); i.closest('.rr-media-btn')?.classList.remove('active'); } }); }
        input.setAttribute('data-upload-link', uploadData.link);
        mediaBtn.classList.add('active');
        document.querySelectorAll('input[data-slot="imagem"], input[data-slot="video"]').forEach(inp => { if (inp.getAttribute('data-upload-link')) inp.closest('.rr-media-btn')?.classList.add('active'); });
        input.setAttribute('data-file-name', file.name); input.setAttribute('data-file-size', String(file.size));
        renderRRPreviewFromSlots(); showSuccess('Arquivo carregado');
    } catch (e) { input.value = ''; mediaBtn.classList.remove('active'); previewEl.innerHTML = ''; showError('Erro no upload: ' + (e.message || 'Tente novamente')); }
}

function removeMediaRR(slot) {
    const targetInput = document.querySelector(`input[data-slot="${slot}"]`);
    const mediaBtn = targetInput?.closest('.rr-media-btn');
    if (targetInput) { targetInput.value = ''; targetInput.removeAttribute('data-upload-link'); targetInput.removeAttribute('data-file-name'); targetInput.removeAttribute('data-file-size'); }
    if (mediaBtn) mediaBtn.classList.remove('active');
    renderRRPreviewFromSlots();
}

async function salvarRespostaRapida() {
    const nome = (document.getElementById('modalRRNome')?.value || '').trim();
    if (!nome) { showError('Informe o nome.'); return; }
    const atalho = (document.getElementById('modalRRAtalho')?.value || '').trim() || null;
    const textoVal = (document.getElementById('modalRRTexto')?.value || '').trim() || null;
    const imgLink = document.querySelector('input[data-slot="imagem"]')?.getAttribute('data-upload-link') || '';
    const vidLink = document.querySelector('input[data-slot="video"]')?.getAttribute('data-upload-link') || '';
    const audioLink = document.querySelector('input[data-slot="audio"]')?.getAttribute('data-upload-link') || '';
    const docLink = document.querySelector('input[data-slot="documento"]')?.getAttribute('data-upload-link') || '';
    let texto = null, arquivo = null, tipoMedia = null;
    if (audioLink || docLink) {
        if (audioLink && docLink) { showError('Selecione apenas audio ou documento.'); return; }
        tipoMedia = audioLink ? 'audio' : 'documento'; arquivo = audioLink || docLink; texto = textoVal;
    } else if (imgLink || vidLink) {
        tipoMedia = (imgLink && vidLink) ? 'imagem_video' : (imgLink ? 'imagem' : 'video');
        arquivo = (imgLink && vidLink) ? JSON.stringify({ imagem: imgLink, video: vidLink }) : (imgLink || vidLink);
        texto = textoVal;
    } else {
        if (!textoVal) { showError('Informe o texto ou envie uma midia.'); return; }
        texto = textoVal;
    }
    let botoes;
    try { botoes = collectRRBotoes(); } catch (e) { showError(e.message || 'Botões inválidos.'); return; }
    const rodape = (isRRBotoesAtivo() ? (document.getElementById('modalRRRodape')?.value || '').trim() : '') || null;
    const imagemBotao = null;
    if (botoes.length && !textoVal) { showError('Informe o texto da mensagem para enviar com botões.'); return; }
    let contaId;
    try { contaId = await obterUserIdComStatus(); } catch (e) { if (e.message === 'STATUS_BLOQUEADO') return; throw e; }
    if (!contaId || !window.supabase) { showError('Sessao invalida'); return; }
    const payload = { nome, atalho, texto, arquivo, tipoMedia, rodape, botoes: botoes.length ? botoes : null, imagemBotao };
    try {
        if (respostaRapidaEditandoId) { const { error } = await window.supabase.from('SAAS_Resposta_Rapidas').update(payload).eq('id', respostaRapidaEditandoId); if (error) throw error; showSuccess('Resposta rapida atualizada'); }
        else { const { error } = await window.supabase.from('SAAS_Resposta_Rapidas').insert({ contaId, ...payload }); if (error) throw error; showSuccess('Resposta rapida criada'); }
        fecharModalRespostaRapida(); await carregarRespostasRapidas(contaId);
    } catch (e) { showError('Erro ao salvar: ' + (e.message || 'Tente novamente')); }
}

async function excluirRespostaRapida() {
    if (!respostaRapidaEditandoId) return;
    if (!await showConfirmDialog('Excluir esta resposta rápida? Esta ação nao pode ser desfeita.')) return;
    let contaId;
    try { contaId = await obterUserIdComStatus(); } catch (e) { if (e.message === 'STATUS_BLOQUEADO') return; throw e; }
    if (!contaId || !window.supabase) { showError('Sessao invalida'); return; }
    try {
        const { error } = await window.supabase.from('SAAS_Resposta_Rapidas').delete().eq('id', respostaRapidaEditandoId);
        if (error) throw error;
        showSuccess('Resposta rapida excluida');
        fecharModalRespostaRapida();
        await carregarRespostasRapidas(contaId);
    } catch (e) { showError('Erro ao excluir: ' + (e.message || 'Tente novamente')); }
}

// Carregar dados do usuario
async function carregarDadosUsuario() {
    let contaId;
    try { contaId = await obterUserIdComStatus(); } catch (error) { if (error.message === 'STATUS_BLOQUEADO') return; throw error; }
    if (!contaId) { showError('Sessao invalida.'); return; }
    if (!window.supabase) { showError('Supabase nao inicializado.'); return; }
    try {
        const { data: { user: authUser } } = await window.supabase.auth.getUser();
        if (!authUser?.id) throw new Error('Usuario nao autenticado');
        const { data: userData, error: userError } = await window.supabase.from('SAAS_Usuarios').select('nome, Email, telefone, funcao').eq('contaId', contaId).eq('auth_user_id', authUser.id).single();
        if (userError) throw new Error(userError.message);
        const { data: planoData, error: planoError } = await window.supabase.from('vw_Contas_Com_Plano').select('*').eq('id', contaId).single();
        if (planoError) throw new Error(planoError.message);
        const configData = { ...userData, ...planoData };
        const limiteInfoPlano = await obterLimiteUsuariosConta(contaId);
        if (configData.planoQntUsuarios == null) configData.planoQntUsuarios = limiteInfoPlano.planoQntUsuarios;
        if (configData.total_usuarios == null) configData.total_usuarios = limiteInfoPlano.total_usuarios;

        const nameInput = document.getElementById('userName');
        if (configData.nome) nameInput.value = configData.nome;

        const headerUserName = document.getElementById('headerUserName');
        if (headerUserName) {
            headerUserName.textContent = configData.nome || authUser?.user_metadata?.name || authUser?.email || 'Usuario';
        }

        const headerUserInitials = document.getElementById('headerUserInitials');
        if (headerUserInitials) {
            const nomeBase = configData.nome || authUser?.user_metadata?.name || authUser?.email || '';
            const iniciais = nomeBase
                .trim()
                .split(/\s+/)
                .filter(Boolean)
                .slice(0, 2)
                .map((p) => p[0]?.toUpperCase() || '')
                .join('');
            headerUserInitials.textContent = iniciais || 'U';
        }

        const nomeBaseAvatar = configData.nome || authUser?.user_metadata?.name || authUser?.email || '';
        const avatarUrl = authUser?.user_metadata?.avatar_url || '';
        aplicarAvatarPerfil(nomeBaseAvatar, avatarUrl);

        const headerUserRole = document.getElementById('headerUserRole');
        if (headerUserRole) {
            headerUserRole.textContent = configData.funcao === 'admin' ? 'Administrador' : (configData.funcao === 'membro' ? 'Membro' : (configData.funcao || 'Usuario'));
        }

        const emailInput = document.getElementById('userEmail');
        if (configData.Email) emailInput.value = configData.Email;

        const phoneInput = document.getElementById('userPhone');
        if (configData.telefone) { phoneInput.value = configData.telefone; phoneInput.style.borderColor = ''; }
        else { phoneInput.placeholder = 'Preencher telefone'; phoneInput.style.borderColor = '#ff6b6b'; phoneInput.style.backgroundColor = 'rgba(255, 107, 107, 0.1)'; }

        window.currentUserPassword = configData.senha;

        // Cancelar assinatura: só com link configurado no admin e só para o admin da conta.
        const btnCancelarAssinatura = document.getElementById('btnCancelarAssinatura');
        if (btnCancelarAssinatura) {
            const hrefCancelamento = (btnCancelarAssinatura.getAttribute('href') || '').trim();
            const temLinkCancelamento = /^https?:\/\//i.test(hrefCancelamento);
            btnCancelarAssinatura.hidden = !(temLinkCancelamento && configData.funcao === 'admin');
        }

        const currentPlanElement = document.getElementById('currentPlan');
        const planFeaturesElement = document.querySelector('.plan-features');
        if (currentPlanElement && configData.plano_nome) currentPlanElement.textContent = configData.plano_nome;

        if (planFeaturesElement) {
            function formatQuantity(quantity) {
                if (quantity == null || isNaN(quantity)) return null;
                return Number(quantity) === 999999999999 ? 'Ilimitado' : Number(quantity).toLocaleString('pt-BR');
            }
            const planItems = [
                { label: 'Disparos', value: configData.plano_qntDisparos },
                { label: 'Conexoes', value: configData.plano_qntConexoes },
                { label: 'Contatos', value: configData.plano_qntContatos },
                { label: 'Usuarios', value: configData.planoQntUsuarios },
                { label: 'Listas', value: configData.plano_qntListas },
                { label: 'Quadros CRM', value: configData.plano_qntQuadros },
                { label: 'Agentes IA', value: configData.planoQntAgentes },
                { label: 'Creditos IA', value: configData.planoQntCreditos }
            ];
            const features = planItems
                .map((item) => {
                    const qty = formatQuantity(item.value);
                    if (qty == null) return '';
                    return `<li>${item.label}: ${qty}</li>`;
                })
                .filter(Boolean);
            if (configData.iaChaveCliente === true) {
                features.push('<li>Creditos IA: Ilimitado (sua chave de IA)</li>');
            }
            if (configData.total_usuarios != null) {
                const limiteTxt = formatQuantity(configData.planoQntUsuarios);
                const usoTxt = Number(configData.total_usuarios || 0).toLocaleString('pt-BR');
                features.push(`<li>Usuarios em uso: ${usoTxt}${limiteTxt ? ` / ${limiteTxt}` : ''}</li>`);
            }
            planFeaturesElement.innerHTML = features.length ? features.join('') : '<li>Plano sem limites configurados</li>';
        }

        const usageContentElement = document.getElementById('usageContent');
        if (usageContentElement) {
            const usageItems = [];
            function createUsageItem(label, used, limit) {
                used = used == null || isNaN(used) ? 0 : Number(used); limit = limit == null || isNaN(limit) ? 0 : Number(limit);
                const isUnlimited = limit === 999999999999;
                const percentage = isUnlimited ? 0 : (limit === 0 ? 0 : Math.min((used / limit) * 100, 100));
                let barClass = ''; if (isUnlimited) barClass = 'unlimited'; else if (percentage >= 90) barClass = 'danger'; else if (percentage >= 70) barClass = 'warning';
                return `<div class="mb-4 last:mb-0">
                    <div class="flex justify-between items-center mb-1.5 text-sm">
                        <span class="text-slate-600 usage-item-label">${label}</span>
                        <span class="font-bold text-brand-500 usage-item-value">${used.toLocaleString('pt-BR')} / ${isUnlimited ? 'Ilimitado' : limit.toLocaleString('pt-BR')}</span>
                    </div>
                    <div class="usage-bar"><div class="usage-fill ${barClass}" style="width: ${isUnlimited ? 100 : percentage}%"></div></div>
                </div>`;
            }
            if (configData.plano_qntDisparos != null && configData.total_disparos != null) usageItems.push(createUsageItem('Disparos', configData.total_disparos, configData.plano_qntDisparos));
            if (configData.plano_qntConexoes != null && configData.total_conexoes != null) usageItems.push(createUsageItem('Conexoes', configData.total_conexoes, configData.plano_qntConexoes));
            if (configData.plano_qntContatos != null && configData.total_contatos != null) usageItems.push(createUsageItem('Contatos', configData.total_contatos, configData.plano_qntContatos));
            if (configData.planoQntUsuarios != null && configData.total_usuarios != null) usageItems.push(createUsageItem('Usuarios', configData.total_usuarios, configData.planoQntUsuarios));
            if (configData.plano_qntListas != null && configData.total_listas != null) usageItems.push(createUsageItem('Listas', configData.total_listas, configData.plano_qntListas));
            if (configData.plano_qntQuadros != null && configData.total_quadros != null) usageItems.push(createUsageItem('Quadros de CRM', configData.total_quadros, configData.plano_qntQuadros));
            if (configData.planoQntAgentes != null && configData.total_agentes != null) usageItems.push(createUsageItem('Agentes de IA', configData.total_agentes, configData.planoQntAgentes));
            if (configData.planoQntCreditos != null && configData.total_creditos != null) usageItems.push(createUsageItem('Creditos', configData.total_creditos, configData.planoQntCreditos));
            usageContentElement.innerHTML = usageItems.join('');
        }

        limiteUsuariosContaInfo = {
            planoQntUsuarios: configData.planoQntUsuarios != null ? Number(configData.planoQntUsuarios) : null,
            total_usuarios: configData.total_usuarios != null ? Number(configData.total_usuarios) : 0
        };

        carregarWebhooks(contaId); carregarRespostasRapidas(contaId); carregarAtribuicaoContatosCrm(contaId); carregarDistribuicaoLeads(contaId); carregarUsuarios(contaId); carregarCamposPersonalizadosConfig(contaId); carregarEtiquetasConfig(contaId); carregarRemetentesEmails(contaId);

        phoneInput.addEventListener('input', function() { if (this.style.borderColor === 'rgb(255, 107, 107)') { this.style.borderColor = ''; this.style.backgroundColor = ''; this.placeholder = 'Digite seu telefone'; } });
    } catch (error) { showError('Erro ao carregar dados de configuracao.'); }
}

function initPasswordToggles() {
    const toggleCurrentPassword = document.getElementById('toggleCurrentPassword');
    const currentPasswordInput = document.getElementById('currentPassword');
    if (toggleCurrentPassword && currentPasswordInput) { toggleCurrentPassword.addEventListener('click', function() { const type = currentPasswordInput.getAttribute('type') === 'password' ? 'text' : 'password'; currentPasswordInput.setAttribute('type', type); }); }
    const toggleNewPassword = document.getElementById('toggleNewPassword');
    const newPasswordInput = document.getElementById('newPassword');
    if (toggleNewPassword && newPasswordInput) { toggleNewPassword.addEventListener('click', function() { const type = newPasswordInput.getAttribute('type') === 'password' ? 'text' : 'password'; newPasswordInput.setAttribute('type', type); }); newPasswordInput.addEventListener('input', function() { updatePasswordStrength(this.value, 'newPasswordStrength', 'newStrengthFill'); }); }
    const toggleConfirmNewPassword = document.getElementById('toggleConfirmNewPassword');
    const confirmNewPasswordInput = document.getElementById('confirmNewPassword');
    if (toggleConfirmNewPassword && confirmNewPasswordInput) { toggleConfirmNewPassword.addEventListener('click', function() { const type = confirmNewPasswordInput.getAttribute('type') === 'password' ? 'text' : 'password'; confirmNewPasswordInput.setAttribute('type', type); }); }
}

function updatePasswordStrength(password, strengthElementId, fillElementId) {
    const strengthElement = document.getElementById(strengthElementId);
    const fillElement = document.getElementById(fillElementId);
    if (!strengthElement || !fillElement) return;
    let strengthText = '', strengthColor = '';
    if (password.length <= 6) { strengthText = 'Muito fraca'; strengthColor = '#ff4757'; }
    else if (password.length <= 8) { strengthText = 'Fraca'; strengthColor = '#ff6b6b'; }
    else if (password.length <= 12) { strengthText = 'Media'; strengthColor = '#ffa726'; }
    else if (password.length <= 16) { strengthText = 'Forte'; strengthColor = '#__HUB_COR__'; }
    else { strengthText = 'Muito forte'; strengthColor = '#16a34a'; }
    strengthElement.textContent = strengthText; strengthElement.style.color = strengthColor;
    fillElement.style.width = `${Math.min((password.length / 20) * 100, 100)}%`;
    fillElement.style.backgroundColor = strengthColor;
}

function validatePassword(password) { return password.length > 6; }

function aplicarAvatarPerfil(nomeBase, avatarUrl = '') {
    const iniciais = (nomeBase || '')
        .trim()
        .split(/\s+/)
        .filter(Boolean)
        .slice(0, 2)
        .map((p) => p[0]?.toUpperCase() || '')
        .join('') || 'U';

    const avatarEl = document.getElementById('avatarInitials');
    if (!avatarEl) return;

    if (avatarUrl) {
        avatarEl.textContent = '';
        avatarEl.style.backgroundImage = `url('${String(avatarUrl).replace(/'/g, "\\'")}')`;
        avatarEl.style.backgroundSize = 'cover';
        avatarEl.style.backgroundPosition = 'center';
        avatarEl.style.backgroundColor = '#e2e8f0';
        return;
    }

    avatarEl.textContent = iniciais;
    avatarEl.style.backgroundImage = '';
    avatarEl.style.backgroundSize = '';
    avatarEl.style.backgroundPosition = '';
    avatarEl.style.backgroundColor = '';
}

async function uploadAvatar(input) {
    const file = input?.files?.[0];
    if (!file) return;
    if (!file.type || !file.type.startsWith('image/')) {
        showError('Selecione um arquivo de imagem valido.');
        input.value = '';
        return;
    }
    if (file.size > 1 * 1024 * 1024) {
        showError('Arquivo muito grande. Maximo 1MB.');
        input.value = '';
        return;
    }
    if (!window.supabase) {
        showError('Supabase nao inicializado.');
        input.value = '';
        return;
    }

    try {
        const formData = new FormData();
        formData.append('file', file);

        const response = await fetch('__HUB_BACK_URL__/uploadmedia', {
            method: 'POST',
            body: formData
        });
        const responseText = await response.text();
        if (!response.ok) throw new Error(responseText || 'Erro no upload');

        let uploadData = {};
        try {
            uploadData = JSON.parse(responseText);
        } catch (_) {
            throw new Error('Resposta invalida do servidor de upload');
        }

        const avatarUrl = uploadData.link || uploadData.url || uploadData.mediaUrl;
        if (!avatarUrl) throw new Error('Link nao retornado');

        const { data: { user: authUser }, error: authError } = await window.supabase.auth.getUser();
        if (authError || !authUser?.id) throw new Error('Usuario nao autenticado');

        const { error: updateAuthError } = await window.supabase.auth.updateUser({
            data: { avatar_url: avatarUrl }
        });
        if (updateAuthError) throw new Error(updateAuthError.message || 'Erro ao salvar foto');

        const nomeAtual = (document.getElementById('userName')?.value || authUser?.user_metadata?.name || authUser?.email || 'Usuario').trim();
        aplicarAvatarPerfil(nomeAtual, avatarUrl);
        showSuccess('Foto de perfil atualizada com sucesso!');
    } catch (error) {
        showError('Erro no upload da foto: ' + (error.message || 'Tente novamente'));
    } finally {
        input.value = '';
    }
}

async function salvarInformacoesPessoais() {
    const name = document.getElementById('userName').value.trim();
    const phone = document.getElementById('userPhone').value.trim();
    const contaId = await obterUserIdComStatus();
    if (!contaId) { showError('Sessao invalida.'); return; }
    if (!name) { showError('Preencha o campo nome'); return; }
    if (!phone) { showError('Preencha o campo telefone'); return; }
    if (!window.supabase) { showError('Supabase nao inicializado.'); return; }
    try {
        const { data: { user: authUser } } = await window.supabase.auth.getUser();
        if (!authUser?.id) throw new Error('Usuario nao autenticado');
        const { error } = await window.supabase.from('SAAS_Usuarios').update({ nome: name, telefone: phone }).eq('auth_user_id', authUser.id);
        if (error) throw new Error(error.message);
        showSuccess('Informacoes pessoais salvas com sucesso!');
    } catch (error) { showError('Erro ao salvar informacoes pessoais.'); }
}

async function redefinirSenha() {
    const newPasswordEl = document.getElementById('newPassword');
    const confirmNewPasswordEl = document.getElementById('confirmNewPassword');
    if (!newPasswordEl || !confirmNewPasswordEl) {
        showError('Formulario de senha indisponivel. Recarregue a pagina.');
        return;
    }
    const newPassword = newPasswordEl.value.trim();
    const confirmNewPassword = confirmNewPasswordEl.value.trim();
    if (!window.supabase) { showError('Supabase nao inicializado.'); return; }
    if (!newPassword) { showError('Digite sua nova senha.'); newPasswordEl.focus(); return; }
    if (newPassword.length < 6) { showError('A nova senha deve ter pelo menos 6 caracteres.'); return; }
    if (newPassword !== confirmNewPassword) { showError('As novas senhas nao coincidem.'); return; }
    try {
        const { data: { session }, error: sessionError } = await window.supabase.auth.getSession();
        if (sessionError || !session || !session.access_token) {
            showError('Sessao invalida. Faca login novamente.');
            return;
        }
        const { error: updateError } = await window.supabase.auth.updateUser({ password: newPassword });
        if (updateError) { showError('Erro ao atualizar senha: ' + updateError.message); return; }
        newPasswordEl.value = '';
        confirmNewPasswordEl.value = '';
        const strengthFill = document.getElementById('newStrengthFill');
        const strengthText = document.getElementById('newPasswordStrength');
        if (strengthFill) strengthFill.style.width = '0%';
        if (strengthText) strengthText.textContent = '';
        showSuccess('Senha redefinida com sucesso!');
    } catch (error) { showError('Erro ao redefinir senha.'); }
}

async function logout() {
    try { if (window.supabase) { await window.supabase.auth.signOut(); } } catch (error) {}
    document.cookie = 'userId=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;';
    document.cookie = 'idLista=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;';
    document.cookie = 'idConexao=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;';
    document.cookie = 'idDisparo=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;';
    if (typeof clearMenuOcultarCache === 'function') clearMenuOcultarCache();
    sessionStorage.clear(); localStorage.clear();
    window.location.href = '__HUB_BACK_URL__/login';
}

// ===== TOAST NOTIFICATIONS =====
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
    setTimeout(() => { toast.classList.add('show'); }, 100);
    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => { if (toast.parentNode) toast.parentNode.removeChild(toast); }, 300);
    }, 5000);
}

function showSuccess(message) { showToast(message, 'success'); }
function showError(message) { if (statusBloqueado) return; showToast(message, 'error'); }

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

async function verificarMostrarMenuAdmin() {
    const el = document.getElementById('menu-item-admin');
    if (!el || !window.supabase) return;
    try {
        if (await usuarioEhSuperAdminPlataforma()) {
            el.style.display = '';
        }
    } catch (e) {}
}

async function inicializarPagina() {
    const uid = await checkAuth();
    if (!uid) return;
    verificarMostrarMenuAdmin();
    await aplicarVisibilidadeOpcoesAvancadas(uid);
    await aplicarVisibilidadeTabTemplatesApiOficial();
    await aplicarVisibilidadeTabIa();
    aplicarAbaDaUrl();
    await carregarDadosUsuario();
    carregarVersao();
    initPasswordToggles();
    initEtiquetaConfigColorInputs();
    initSetorConfigColorInputs();
}

if (document.readyState === 'loading') { document.addEventListener('DOMContentLoaded', inicializarPagina); }
else { inicializarPagina(); }

// Mobile Menu Functions
function toggleMobileMenu() {
    const sidebar = document.getElementById('sidebarEl');
    const overlay = document.getElementById('sidebarOverlay');
    if (sidebar.classList.contains('mobile-open')) { closeMobileMenu(); } else { openMobileMenu(); }
}

function openMobileMenu() {
    const sidebar = document.getElementById('sidebarEl');
    const overlay = document.getElementById('sidebarOverlay');
    sidebar.classList.add('mobile-open');
    overlay.classList.add('active');
    overlay.style.display = 'block';
    document.body.style.overflow = 'hidden';
    sidebar.style.pointerEvents = 'auto';
}

function closeMobileMenu() {
    const sidebar = document.getElementById('sidebarEl');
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
}

// Fechar menu ao redimensionar para desktop
(function() {
    var resizeTimer;
    window.addEventListener('resize', function() {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(function() {
            if (window.innerWidth > 768) closeMobileMenu();
        }, 120);
    });
})();

function initMenuToggleVisibility() {
    const menuToggle = document.getElementById('mobileMenuToggle');
    const titleElement = document.querySelector('h1');
    if (!menuToggle || !titleElement) return;
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => { menuToggle.style.display = entry.isIntersecting ? 'block' : 'none'; });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });
    observer.observe(titleElement);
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
    const cached = getCookie(CACHE_KEY);
    if (cached) {
        try {
            const obj = JSON.parse(decodeURIComponent(cached));
            if (obj && Array.isArray(obj.arr) && obj.exp && Date.now() < obj.exp) {
                applyMenuOcultarClasses(obj.arr);
                return;
            }
        } catch (e) {}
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
        setCookie(CACHE_KEY, encodeURIComponent(JSON.stringify({arr: arrNormalized, exp: Date.now() + TTL_MS})), 1/48);
    } catch (e) {}
}

function clearMenuOcultarCache() { document.cookie = 'menuOcultarCache=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;'; }

// Sidebar: expandir só quando o mouse está na faixa de 70px (throttle para nao travar)
(function() {
    var sidebarCollapseTimer = null;
    var SIDEBAR_EDGE = 70;
    var SIDEBAR_EXPANDED_WIDTH = 250;
    var COLLAPSE_DELAY_MS = 120;
    var lastMove = 0;
    var THROTTLE_MS = 80;
    function onMouseMove(e) {
        if (window.matchMedia('(max-width: 768px)').matches) return;
        var sidebar = document.querySelector('.sidebar');
        if (!sidebar || sidebar.classList.contains('mobile-open')) return;
        var now = Date.now();
        if (now - lastMove < THROTTLE_MS) return;
        lastMove = now;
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
    }
    document.addEventListener('mousemove', onMouseMove, { passive: true });
})();

function initSidebarAndTheme() {
    initMenuToggleVisibility();
    initDarkMode();
    initMenuOcultar();

    // Mobile menu touch handlers
    var sidebarEl = document.querySelector('.sidebar');
    if (sidebarEl) {
        sidebarEl.addEventListener('touchend', function(e) {
            if (window.innerWidth > 768) return;
            var item = e.target.closest('.menu-item');
            if (item) {
                e.preventDefault();
                e.stopPropagation();
                var onclick = item.getAttribute('onclick');
                if (onclick) {
                    closeMobileMenu();
                    if (onclick.includes('navigateToPage')) { var m = onclick.match(/navigateToPage\('([^']+)'\)/); if (m) window.location.href = m[1]; }
                    else if (onclick.includes('logout')) { if (typeof logout === 'function') logout(); }
                }
            }
        }, { passive: false });
        sidebarEl.addEventListener('click', function(e) {
            if (window.innerWidth > 768) return;
            var item = e.target.closest('.menu-item');
            if (item) {
                e.preventDefault();
                e.stopPropagation();
                var onclick = item.getAttribute('onclick');
                if (onclick) {
                    closeMobileMenu();
                    if (onclick.includes('navigateToPage')) { var m = onclick.match(/navigateToPage\('([^']+)'\)/); if (m) window.location.href = m[1]; }
                    else if (onclick.includes('logout')) { if (typeof logout === 'function') logout(); }
                }
            }
        }, { capture: true });
    }
}

if (document.readyState === 'loading') { document.addEventListener('DOMContentLoaded', initSidebarAndTheme); }
else { initSidebarAndTheme(); }

// ===== DARK MODE / LIGHT MODE =====
function applyDarkMode(isDark) {
    if (isDark) {
        document.body.classList.remove('light-mode');
        document.body.classList.add('dark-mode');
    } else {
        document.body.classList.remove('dark-mode');
        document.body.classList.add('light-mode');
    }
    const themeText = document.getElementById('themeToggleText');
    if (themeText) themeText.textContent = isDark ? 'Modo Escuro' : 'Modo Claro';
    const themeIcon = document.querySelector('.theme-toggle-item .menu-icon svg');
    if (themeIcon) {
        if (isDark) {
            themeIcon.innerHTML = '<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>';
        } else {
            themeIcon.innerHTML = '<circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>';
        }
    }
}

function initDarkMode() {
    const toggle = document.getElementById('darkModeToggle');
    // Read saved preference from cookie
    const savedMode = getCookie('darkMode');
    const isDark = savedMode === 'true';

    if (toggle) {
        toggle.checked = isDark;
        applyDarkMode(isDark);

        toggle.addEventListener('change', function() {
            const newMode = this.checked;
            applyDarkMode(newMode);
            setCookie('darkMode', newMode ? 'true' : 'false', 365);
        });
    }
}

const ENVIAR_TESTE_EMAIL_URL = '__HUB_BACK_URL__/enviar-teste-email';
let remetenteEmailEditandoId = null;
let remetenteEmailApikeySalva = '';

function remetenteSmtpEstaConfigurado(r) {
    return !!(r && String(r.smtp_host || '').trim() && String(r.smtp_user || '').trim() && String(r.smtp_email || '').trim() && String(r.smtp_apikey || '').trim());
}

async function carregarRemetentesEmails(contaId) {
    const emptyEl = document.getElementById('remetentesEmailListEmpty');
    const listEl = document.getElementById('remetentesEmailList');
    if (!emptyEl || !listEl || !window.supabase || !contaId) return;
    emptyEl.style.display = 'block';
    emptyEl.textContent = 'Carregando...';
    listEl.style.display = 'none';
    listEl.innerHTML = '';
    try {
        const { data, error } = await window.supabase
            .from('SAAS_RemetentesEmails')
            .select('id, nome, smtp_email, smtp_name, smtp_host, smtp_port, smtp_user, smtp_apikey, padrao, created_at')
            .eq('contaId', contaId)
            .order('padrao', { ascending: false })
            .order('created_at', { ascending: false });
        if (error) throw error;
        const rows = Array.isArray(data) ? data : [];
        if (!rows.length) {
            emptyEl.textContent = 'Nenhum remetente cadastrado. Crie o primeiro para disparar e-mails.';
            return;
        }
        emptyEl.style.display = 'none';
        listEl.style.display = 'block';
        listEl.innerHTML = rows.map((r) => {
            const nome = escapeHtmlConfig(r.nome || r.smtp_name || r.smtp_email || 'Remetente');
            const from = escapeHtmlConfig(r.smtp_email || '—');
            const host = escapeHtmlConfig(r.smtp_host || 'Host não informado');
            const ok = remetenteSmtpEstaConfigurado(r);
            const pill = ok
                ? '<span class="text-[10px] font-extrabold uppercase tracking-widest px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700">Configurado</span>'
                : '<span class="text-[10px] font-extrabold uppercase tracking-widest px-2.5 py-1 rounded-full bg-slate-100 text-slate-500">Pendente</span>';
            const padrao = r.padrao
                ? '<span class="text-[10px] font-extrabold uppercase tracking-widest px-2.5 py-1 rounded-full bg-brand-50 text-brand-600">Padrão</span>'
                : '';
            return `<div class="border border-slate-100 rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center gap-4">
                <div class="w-11 h-11 rounded-xl bg-brand-50 text-brand-600 flex items-center justify-center flex-shrink-0"><i class="fa-solid fa-envelope"></i></div>
                <div class="min-w-0 flex-1">
                    <div class="flex items-center gap-2 flex-wrap mb-0.5">
                        <span class="text-sm font-extrabold text-slate-900">${nome}</span>
                        ${pill}${padrao}
                    </div>
                    <div class="text-xs text-slate-500 truncate">${from} · ${host}${r.smtp_port ? ':' + r.smtp_port : ''}</div>
                </div>
                <div class="flex items-center gap-2 flex-wrap">
                    ${r.padrao ? '' : `<button type="button" class="text-xs font-bold text-slate-500 hover:text-slate-800 px-3 py-2 rounded-xl hover:bg-slate-50" onclick="definirRemetenteEmailPadrao(${r.id})">Tornar padrão</button>`}
                    <button type="button" class="text-xs font-bold text-slate-600 hover:text-slate-900 px-3 py-2 rounded-xl hover:bg-slate-50" onclick="abrirModalRemetenteEmail(${r.id})"><i class="fa-solid fa-pen mr-1"></i>Editar</button>
                    <button type="button" class="text-xs font-bold text-red-500 hover:text-red-700 px-3 py-2 rounded-xl hover:bg-red-50" onclick="excluirRemetenteEmail(${r.id})"><i class="fa-solid fa-trash mr-1"></i>Excluir</button>
                </div>
            </div>`;
        }).join('');
    } catch (e) {
        console.warn('Remetentes e-mail:', e);
        emptyEl.textContent = 'Não foi possível carregar os remetentes.';
    }
}

function abrirModalRemetenteEmail(id) {
    remetenteEmailEditandoId = id || null;
    const overlay = document.getElementById('modalRemetenteEmailOverlay');
    const titulo = document.getElementById('modalRemetenteEmailTitulo');
    if (titulo) titulo.textContent = id ? 'Editar remetente' : 'Novo remetente';
    const avisoProvedor = document.getElementById('remetenteEmailAvisoProvedor');
    if (avisoProvedor) avisoProvedor.style.display = id ? 'none' : 'flex';
    const fields = {
        remetenteEmailNome: '',
        remetenteSmtpEmail: '',
        remetenteSmtpName: '',
        remetenteSmtpHost: '',
        remetenteSmtpPort: '587',
        remetenteSmtpUser: '',
        remetenteSmtpPass: '',
        remetenteTestDestEmail: ''
    };
    Object.keys(fields).forEach((fid) => {
        const el = document.getElementById(fid);
        if (el) el.value = fields[fid];
    });
    remetenteEmailApikeySalva = '';
    const passEl = document.getElementById('remetenteSmtpPass');
    if (passEl) passEl.placeholder = '••••••••••••••••';
    if (id && window.supabase) {
        window.supabase
            .from('SAAS_RemetentesEmails')
            .select('*')
            .eq('id', id)
            .maybeSingle()
            .then(({ data, error }) => {
                if (error || !data) return;
                document.getElementById('remetenteEmailNome').value = data.nome || '';
                document.getElementById('remetenteSmtpEmail').value = data.smtp_email || '';
                document.getElementById('remetenteSmtpName').value = data.smtp_name || '';
                document.getElementById('remetenteSmtpHost').value = data.smtp_host || '';
                document.getElementById('remetenteSmtpPort').value = data.smtp_port || 587;
                document.getElementById('remetenteSmtpUser').value = data.smtp_user || '';
                remetenteEmailApikeySalva = data.smtp_apikey || '';
                if (passEl) passEl.placeholder = remetenteEmailApikeySalva ? 'Deixe em branco para manter a senha atual' : '••••••••••••••••';
            });
    }
    if (overlay) overlay.classList.add('show');
}

function fecharModalRemetenteEmail() {
    const overlay = document.getElementById('modalRemetenteEmailOverlay');
    if (overlay) overlay.classList.remove('show');
    remetenteEmailEditandoId = null;
    remetenteEmailApikeySalva = '';
}

function coletarSmtpRemetenteDoForm() {
    const passRaw = (document.getElementById('remetenteSmtpPass')?.value || '').trim();
    return {
        nome: (document.getElementById('remetenteEmailNome')?.value || '').trim(),
        smtp_email: (document.getElementById('remetenteSmtpEmail')?.value || '').trim(),
        smtp_name: (document.getElementById('remetenteSmtpName')?.value || '').trim(),
        smtp_host: (document.getElementById('remetenteSmtpHost')?.value || '').trim(),
        smtp_port: parseInt(document.getElementById('remetenteSmtpPort')?.value, 10) || 587,
        smtp_user: (document.getElementById('remetenteSmtpUser')?.value || '').trim(),
        smtp_apikey: passRaw || remetenteEmailApikeySalva || ''
    };
}

async function salvarRemetenteEmail() {
    const btn = document.getElementById('remetenteSalvarBtn');
    const cfg = coletarSmtpRemetenteDoForm();
    if (!cfg.smtp_email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cfg.smtp_email)) {
        showError('Informe um e-mail remetente válido.');
        return;
    }
    if (!cfg.smtp_host || !cfg.smtp_user) {
        showError('Informe host e usuário SMTP.');
        return;
    }
    if (!cfg.smtp_apikey) {
        showError('Informe a senha SMTP / API Key.');
        return;
    }
    if (!cfg.nome) cfg.nome = cfg.smtp_name || cfg.smtp_email;
    if (!cfg.smtp_name) cfg.smtp_name = cfg.nome;
    try {
        if (btn) { btn.disabled = true; btn.textContent = 'Salvando...'; }
        const contaId = await obterUserIdComStatus();
        if (!contaId) throw new Error('Conta não identificada');
        if (remetenteEmailEditandoId) {
            const { error } = await window.supabase
                .from('SAAS_RemetentesEmails')
                .update(cfg)
                .eq('id', remetenteEmailEditandoId)
                .eq('contaId', contaId);
            if (error) throw error;
        } else {
            const { count } = await window.supabase
                .from('SAAS_RemetentesEmails')
                .select('id', { count: 'exact', head: true })
                .eq('contaId', contaId);
            const { error } = await window.supabase
                .from('SAAS_RemetentesEmails')
                .insert({ ...cfg, contaId, padrao: !count });
            if (error) throw error;
        }
        showToast('Remetente salvo.', 'success');
        fecharModalRemetenteEmail();
        await carregarRemetentesEmails(contaId);
    } catch (e) {
        if (e && e.message === 'STATUS_BLOQUEADO') return;
        showError(e.message || 'Erro ao salvar remetente.');
    } finally {
        if (btn) { btn.disabled = false; btn.textContent = 'Salvar SMTP'; }
    }
}

async function enviarTesteRemetenteEmail() {
    const btn = document.getElementById('remetenteEnviarTesteBtn');
    const para = (document.getElementById('remetenteTestDestEmail')?.value || '').trim();
    const cfg = coletarSmtpRemetenteDoForm();
    if (!para || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(para)) {
        showError('Informe um e-mail de destino válido para o teste.');
        return;
    }
    if (!cfg.smtp_host || !cfg.smtp_user || !cfg.smtp_email) {
        showError('Preencha host, usuário e e-mail remetente antes do teste.');
        return;
    }
    if (!cfg.smtp_apikey) {
        showError('Informe a senha SMTP ou salve o remetente primeiro.');
        return;
    }
    try {
        if (btn) { btn.disabled = true; btn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Enviando...'; }
        const res = await fetch(ENVIAR_TESTE_EMAIL_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                smtp_email: cfg.smtp_email,
                smtp_name: cfg.smtp_name || cfg.nome || cfg.smtp_email,
                smtp_host: cfg.smtp_host,
                smtp_port: String(cfg.smtp_port || 587),
                smtp_user: cfg.smtp_user,
                smtp_apikey: cfg.smtp_apikey,
                para,
                assunto: 'Teste de SMTP',
                html: '<p>Este é um e-mail de teste do remetente <strong>' + (cfg.smtp_name || cfg.smtp_email) + '</strong>.</p><p>Se você recebeu esta mensagem, o SMTP está funcionando.</p>'
            })
        });
        if (!res.ok) {
            const errText = await res.text();
            throw new Error(errText || 'Erro ao enviar e-mail de teste.');
        }
        const text = await res.text();
        let json = null;
        try { json = text ? JSON.parse(text) : null; } catch (_) { /* texto simples */ }
        if (json && (json.erro === true || json.ok === false || json.success === false)) {
            throw new Error(json.mensagem || json.message || json.error || 'O servidor recusou o envio.');
        }
        showToast('E-mail de teste enviado.', 'success');
    } catch (e) {
        showError(e.message || 'Não foi possível enviar o teste. Confirme o SMTP e o webhook enviar-teste-email.');
    } finally {
        if (btn) { btn.disabled = false; btn.innerHTML = '<i class="fa-regular fa-paper-plane"></i> Enviar teste'; }
    }
}

async function definirRemetenteEmailPadrao(id) {
    try {
        const contaId = await obterUserIdComStatus();
        if (!contaId) return;
        await window.supabase.from('SAAS_RemetentesEmails').update({ padrao: false }).eq('contaId', contaId);
        const { error } = await window.supabase.from('SAAS_RemetentesEmails').update({ padrao: true }).eq('id', id).eq('contaId', contaId);
        if (error) throw error;
        showToast('Remetente padrão atualizado.', 'success');
        await carregarRemetentesEmails(contaId);
    } catch (e) {
        if (e && e.message === 'STATUS_BLOQUEADO') return;
        showError(e.message || 'Erro ao definir remetente padrão.');
    }
}

async function excluirRemetenteEmail(id) {
    if (!confirm('Excluir este remetente?')) return;
    try {
        const contaId = await obterUserIdComStatus();
        if (!contaId) return;
        const { error } = await window.supabase.from('SAAS_RemetentesEmails').delete().eq('id', id).eq('contaId', contaId);
        if (error) throw error;
        showToast('Remetente excluído.', 'success');
        await carregarRemetentesEmails(contaId);
    } catch (e) {
        if (e && e.message === 'STATUS_BLOQUEADO') return;
        showError(e.message || 'Erro ao excluir remetente.');
    }
}

documentoCarregado();
