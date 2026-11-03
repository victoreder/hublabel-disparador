<script setup>
import AppSidebar from '@/componentes/AppSidebar.vue';
import MenuMobile from '@/componentes/MenuMobile.vue';
</script>

<template>
    <div class="toast-container" id="toastContainer"></div>

    <MenuMobile />

    <div id="metaConfigurandoOverlay" role="alertdialog" aria-live="assertive" aria-busy="true" aria-labelledby="metaConfigurandoTitulo" aria-describedby="metaConfigurandoTexto">
        <div class="meta-configurando-box">
            <div class="meta-configurando-spinner" aria-hidden="true"></div>
            <h3 class="meta-configurando-titulo" id="metaConfigurandoTitulo">Configurando API Oficial</h3>
            <p class="meta-configurando-texto" id="metaConfigurandoTexto">Aguarde enquanto finalizamos a conexão com a Meta...</p>
        </div>
    </div>

    <div class="app-layout">
        <!-- Sidebar -->
        <AppSidebar ativo="conexoes" />

        <!-- Main Content -->
        <div class="main-content">
            <div class="header">
                <div class="header-content">
                    <h1>Conexões WhatsApp</h1>
                    <p>Gerencie todas as suas conexões e vincule novos números em um só lugar.</p>
                </div>
            </div>

            <!-- KPI Stats Cards -->
            <div class="kpi-grid" id="kpiGrid">
                <div class="kpi-card">
                    <div class="kpi-card-header">
                        <span class="kpi-card-label">Total de Conexões</span>
                        <div class="kpi-card-icon default">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="5" y="2" width="14" height="20" rx="2" ry="2"></rect><line x1="12" y1="18" x2="12.01" y2="18"></line></svg>
                        </div>
                    </div>
                    <div class="kpi-card-value">
                        <span class="kpi-card-number" id="kpiTotal">0</span>
                        <span class="kpi-card-sublabel">aparelhos</span>
                    </div>
                </div>
                <div class="kpi-card">
                    <div class="kpi-card-header">
                        <span class="kpi-card-label">Conectadas</span>
                        <div class="kpi-card-icon success">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>
                        </div>
                    </div>
                    <div class="kpi-card-value">
                        <span class="kpi-card-number success" id="kpiConectadas">0</span>
                        <span class="kpi-card-sublabel">ativas</span>
                    </div>
                </div>
                <div class="kpi-card danger-border">
                    <div class="kpi-card-header">
                        <span class="kpi-card-label" style="color: #ef4444;">Desconectadas</span>
                        <div class="kpi-card-icon danger">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path><line x1="12" y1="9" x2="12" y2="13"></line><line x1="12" y1="17" x2="12.01" y2="17"></line></svg>
                        </div>
                    </div>
                    <div class="kpi-card-value">
                        <span class="kpi-card-number danger" id="kpiDesconectadas">0</span>
                        <span class="kpi-card-sublabel danger">inativas</span>
                    </div>
                </div>
            </div>

            <!-- Toolbar / Search / Filters -->
            <div class="conexoes-toolbar" id="conexoesToolbar" style="display: none;">
                <div class="toolbar-search" id="toolbarSearchWrap">
                    <button type="button" class="toolbar-search-toggle" id="toolbarSearchToggle" aria-label="Buscar conexões" aria-expanded="false" aria-controls="toolbarSearchInput">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
                    </button>
                    <div class="toolbar-search-field" id="toolbarSearchField" hidden>
                        <input type="search" id="toolbarSearchInput" class="toolbar-search-input" name="conexoes-filtro-busca" placeholder="Buscar por número ou nome..." oninput="filtrarConexoes()" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" aria-label="Buscar conexões por número ou nome" data-lpignore="true" data-1p-ignore>
                        <button type="button" class="toolbar-search-close" id="toolbarSearchClose" aria-label="Fechar busca">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
                        </button>
                    </div>
                </div>
                <div class="toolbar-divider"></div>
                <div class="toolbar-actions">
                    <select class="toolbar-select" id="toolbarFilterSelect" onchange="filtrarConexoes()">
                        <option value="todas">Todas as conexões</option>
                        <option value="conectadas">Apenas Conectadas</option>
                        <option value="desconectadas">Apenas Desconectadas</option>
                    </select>
                    <button class="toolbar-btn-delete" onclick="excluirConexoesDesconectadas()" id="toolbarBtnDelete" style="display: none;">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3,6 5,6 21,6"></polyline><path d="M19,6v14a2,2 0 0,1 -2,2H7a2,2 0 0,1 -2,-2V6m3,0V4a2,2 0 0,1 2,-2h4a2,2 0 0,1 2,2v2"></path></svg>
                        Excluir Desconectadas
                    </button>
                </div>
            </div>

            <!-- Loading State - mesmo design dos cards, cinza piscando (shimmer igual chat) -->
            <div class="loading-container" id="loadingContainer">
                <div class="loading-skeleton-card">
                    <div class="skeleton-indicator"></div>
                    <div class="skeleton-header">
                        <div class="skeleton-avatar"></div>
                        <div class="skeleton-info">
                            <div class="skeleton-line-name"></div>
                            <div class="skeleton-line-phone"></div>
                        </div>
                    </div>
                    <div class="skeleton-status"></div>
                    <div class="skeleton-date"></div>
                    <div class="skeleton-actions">
                        <div class="skeleton-btn"></div>
                        <div class="skeleton-btn-small"></div>
                    </div>
                </div>
                <div class="loading-skeleton-card">
                    <div class="skeleton-indicator"></div>
                    <div class="skeleton-header">
                        <div class="skeleton-avatar"></div>
                        <div class="skeleton-info">
                            <div class="skeleton-line-name"></div>
                            <div class="skeleton-line-phone"></div>
                        </div>
                    </div>
                    <div class="skeleton-status"></div>
                    <div class="skeleton-date"></div>
                    <div class="skeleton-actions">
                        <div class="skeleton-btn"></div>
                        <div class="skeleton-btn-small"></div>
                    </div>
                </div>
                <div class="loading-skeleton-card">
                    <div class="skeleton-indicator"></div>
                    <div class="skeleton-header">
                        <div class="skeleton-avatar"></div>
                        <div class="skeleton-info">
                            <div class="skeleton-line-name"></div>
                            <div class="skeleton-line-phone"></div>
                        </div>
                    </div>
                    <div class="skeleton-status"></div>
                    <div class="skeleton-date"></div>
                    <div class="skeleton-actions">
                        <div class="skeleton-btn"></div>
                        <div class="skeleton-btn-small"></div>
                    </div>
                </div>
            </div>

            <!-- Error Message -->
            <div class="error-message" id="errorMessage" style="display: none;"></div>

            <!-- Success Message -->
            <div class="success-message" id="successMessage" style="display: none;"></div>

            <!-- Conexões Grid -->
            <div class="conexoes-grid" id="conexoesGrid" style="display: none;"></div>

            <!-- Empty State -->
            <div class="empty-state" id="emptyState" style="display: none;">
                <div class="empty-icon">
                    <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"></path>
                        <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"></path>
                    </svg>
                </div>
                <h3>Nenhuma conexão encontrada</h3>
                <p>Você ainda não possui conexões WhatsApp.<br>Clique em "Nova Conexão" para começar.</p>
            </div>
        </div>
    </div>

    <!-- Botão Fixo de Excluir Conexões Desconectadas -->
    <button class="btn-delete-disconnected" onclick="excluirConexoesDesconectadas()" id="btnDeleteDisconnected" style="display: none;">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <polyline points="3,6 5,6 21,6"></polyline>
            <path d="M19,6v14a2,2 0 0,1 -2,2H7a2,2 0 0,1 -2,-2V6m3,0V4a2,2 0 0,1 2,-2h4a2,2 0 0,1 2,2v2"></path>
        </svg>
        Excluir conexões desconectadas
    </button>

    <!-- QR Code Modal -->
    <div class="qr-modal" id="qrModal">
        <div class="qr-modal-content">
            <h3>Escaneie o QR Code</h3>
            <div class="qr-code-container">
                <img id="qrImage" src="" alt="QR Code">
            </div>
            <div class="qr-timer" id="qrTimer">Expira em 29 segundos</div>
            <button class="qr-close" id="closeQrModal">Fechar</button>
        </div>
    </div>

    <!-- Modal de Confirmação para Exclusão -->
    <div class="confirm-modal" id="confirmModal">
        <div class="confirm-modal-content">
            <div class="confirm-header">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <circle cx="12" cy="12" r="10"></circle>
                    <line x1="15" y1="9" x2="9" y2="15"></line>
                    <line x1="9" y1="9" x2="15" y2="15"></line>
                </svg>
                <h3>Confirmar Exclusão</h3>
            </div>
            <div class="confirm-body">
                <p id="confirmMessage">Tem certeza que deseja excluir as conexões desconectadas?</p>
                <div class="confirm-details" id="confirmDetails"></div>
            </div>
            <div class="confirm-actions">
                <button class="btn-confirm-cancel" onclick="fecharModalConfirmacao()">
                    Cancelar
                </button>
                <button class="btn-confirm-delete" id="btnConfirmDelete" onclick="confirmarExclusaoModal()">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <polyline points="3,6 5,6 21,6"></polyline>
                        <path d="M19,6v14a2,2 0 0,1 -2,2H7a2,2 0 0,1 -2,-2V6m3,0V4a2,2 0 0,1 2,-2h4a2,2 0 0,1 2,2v2"></path>
                    </svg>
                    Excluir
                </button>
            </div>
        </div>
    </div>

    <!-- Modal Configurações da Conexão -->
    <div class="config-conexao-modal" id="configConexaoModal" role="dialog" aria-modal="true" aria-labelledby="configConexaoNome" onclick="if(event.target === this) fecharModalConfigConexao()">
        <div class="config-conexao-modal-content" onclick="event.stopPropagation()">
            <button type="button" class="config-modal-close" onclick="fecharModalConfigConexao()" title="Fechar" aria-label="Fechar">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
            </button>

            <div class="config-modal-hero" id="configModalHero">
                <div class="config-modal-avatar" id="configModalAvatar" aria-hidden="true">
                    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <rect x="5" y="2" width="14" height="20" rx="2" ry="2"></rect>
                        <line x1="12" y1="18" x2="12.01" y2="18"></line>
                    </svg>
                </div>
                <div class="config-modal-hero-text">
                    <h3 class="config-modal-hero-title" id="configConexaoNome">—</h3>
                    <span id="configConexaoStatus" class="config-modal-status status-verificando">
                        <span class="status-dot"></span>
                        Verificando...
                    </span>
                </div>
            </div>

            <div class="config-modal-body">
                <div class="config-modal-details">
                    <div class="config-detail-row">
                        <div class="config-detail-icon" aria-hidden="true">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>
                        </div>
                        <div class="config-detail-content">
                            <span class="config-detail-label">Telefone</span>
                            <span class="config-detail-value" id="configConexaoTelefone">—</span>
                        </div>
                    </div>
                    <div class="config-detail-row">
                        <div class="config-detail-icon" aria-hidden="true">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"></path><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"></path></svg>
                        </div>
                        <div class="config-detail-content">
                            <span class="config-detail-label">Instância</span>
                            <span class="config-detail-value" id="configConexaoInstancia">—</span>
                        </div>
                    </div>
                </div>
                <p class="config-modal-hint" id="configModalHint">Verificando status da conexão...</p>
            </div>

            <div class="config-modal-footer">
                <button type="button" class="config-modal-btn config-modal-btn-primary" id="configBtnGerarQR" hidden onclick="gerarQRNoModalConfig()">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="7"></rect><rect x="14" y="3" width="7" height="7"></rect><rect x="3" y="14" width="7" height="7"></rect><rect x="14" y="14" width="7" height="7"></rect></svg>
                    Conectar com QR Code
                </button>
                <button type="button" class="config-modal-btn config-modal-btn-secondary" id="configBtnDesconectar" hidden onclick="desconectarConexaoConfig()">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18.36 6.64a9 9 0 1 1-12.73 0"></path><line x1="12" y1="2" x2="12" y2="12"></line></svg>
                    Desconectar WhatsApp
                </button>
                <button type="button" class="config-modal-btn config-modal-btn-danger" onclick="excluirConexaoNoModalConfig()">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>
                    Excluir conexão
                </button>
            </div>
        </div>
    </div>

    <!-- Modal Perfil API Oficial (Meta) -->
    <div class="meta-perfil-modal" id="metaCustosModal" role="dialog" aria-modal="true" aria-labelledby="metaCustosTitulo" onclick="if(event.target === this) fecharModalMetaCustos()">
        <div class="meta-perfil-modal-content meta-custos-content" onclick="event.stopPropagation()">
            <div class="meta-perfil-loading">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="animation:spin 0.8s linear infinite"><path d="M21 12a9 9 0 1 1-6.219-8.56"></path></svg>
                <span>Consultando custos na Meta...</span>
            </div>
            <button type="button" class="meta-perfil-close" onclick="fecharModalMetaCustos()" title="Fechar" aria-label="Fechar">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
            </button>
            <div class="meta-custos-scroll">
                <h3 class="meta-custos-title" id="metaCustosTitulo">Custos da API Oficial</h3>
                <p class="meta-custos-sub" id="metaCustosSub">—</p>
                <div class="meta-custos-periodo">
                    <button type="button" data-periodo="mes" class="is-active" onclick="selecionarPeriodoMetaCustos('mes')">Este mês</button>
                    <button type="button" data-periodo="anterior" onclick="selecionarPeriodoMetaCustos('anterior')">Mês passado</button>
                    <button type="button" data-periodo="custom" onclick="selecionarPeriodoMetaCustos('custom')">Personalizado</button>
                    <div class="meta-custos-datas" id="metaCustosDatas">
                        <input type="date" id="metaCustosInicio" aria-label="Início">
                        <span>até</span>
                        <input type="date" id="metaCustosFim" aria-label="Fim">
                        <button type="button" onclick="carregarMetaCustos()">Aplicar</button>
                    </div>
                </div>
                <div class="meta-custos-erro" id="metaCustosErro"></div>
                <div class="meta-custos-total">
                    <div>
                        <div class="meta-custos-total-label">Total gasto no período</div>
                        <div class="meta-custos-total-brl" id="metaCustosTotalBrl">R$ 0,00</div>
                    </div>
                    <div class="meta-custos-total-usd" id="metaCustosTotalUsd">US$ 0.00</div>
                </div>
                <div class="meta-custos-grid" id="metaCustosGrid"></div>
                <div class="meta-custos-franquia" id="metaCustosFranquia"></div>
                <p class="meta-custos-aviso" id="metaCustosAviso"></p>
            </div>
        </div>
    </div>

    <div class="meta-perfil-modal" id="metaPerfilModal" role="dialog" aria-modal="true" aria-labelledby="metaPerfilNomeExibir" onclick="if(event.target === this) fecharModalMetaPerfil()">
        <div class="meta-perfil-modal-content" onclick="event.stopPropagation()">
            <div class="meta-perfil-loading" id="metaPerfilLoading">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="animation:spin 0.8s linear infinite"><path d="M21 12a9 9 0 1 1-6.219-8.56"></path></svg>
                <span id="metaPerfilLoadingText">Carregando perfil...</span>
            </div>
            <button type="button" class="meta-perfil-close" onclick="fecharModalMetaPerfil()" title="Fechar" aria-label="Fechar">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
            </button>

            <div class="meta-perfil-scroll">
                <div class="meta-perfil-header">
                    <div class="meta-perfil-photo-wrap">
                        <div class="meta-perfil-photo-frame" id="metaPerfilFotoFrame">
                            <img class="meta-perfil-photo-img" id="metaPerfilFoto" src="" alt="" hidden referrerpolicy="no-referrer">
                            <div class="meta-perfil-photo-placeholder" id="metaPerfilFotoPlaceholder">
                                <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>
                            </div>
                        </div>
                        <label class="meta-perfil-photo-btn" for="metaPerfilFotoInput">Alterar foto</label>
                        <input type="file" id="metaPerfilFotoInput" accept="image/*" hidden>
                    </div>
                    <div class="meta-perfil-header-info">
                        <div class="meta-perfil-title-row">
                            <h3 class="meta-perfil-title" id="metaPerfilNomeExibir">—</h3>
                            <span class="meta-name-status-badge" id="metaPerfilNameStatusBadge" hidden></span>
                        </div>
                        <p class="meta-perfil-subtitle" id="metaPerfilTelefone">—</p>
                        <div class="meta-display-name-panel" id="metaDisplayNamePanel" hidden>
                            <p class="meta-display-name-info" id="metaDisplayNameInfo"></p>
                            <div class="meta-display-name-actions">
                                <button type="button" class="meta-perfil-btn-sync" id="btnMetaEditarNome" hidden onclick="alternarFormularioDisplayName()">
                                    Editar nome
                                </button>
                            </div>
                            <div class="meta-display-name-form" id="metaDisplayNameForm" hidden>
                                <div class="meta-form-group">
                                    <label for="metaNovoDisplayName">Novo nome de exibição</label>
                                    <input type="text" id="metaNovoDisplayName" maxlength="512" placeholder="Nome da empresa" autocomplete="organization">
                                    <span class="meta-form-hint">O nome entra em análise na Meta. Depois de aprovado, use o PIN de 2FA para ativar.</span>
                                    <span class="meta-form-error" id="errMetaDisplayName"></span>
                                </div>
                                <button type="button" class="meta-perfil-btn meta-perfil-btn-primary" id="btnMetaSolicitarNome" onclick="solicitarNovoDisplayName()">
                                    Enviar para análise
                                </button>
                            </div>
                            <div class="meta-display-name-form" id="metaRegistrarNomeForm" hidden>
                                <div class="meta-form-group">
                                    <label for="metaPinRegister">PIN de 2FA (6 dígitos)</label>
                                    <input type="text" id="metaPinRegister" inputmode="numeric" maxlength="6" placeholder="000000" autocomplete="one-time-code" oninput="this.value=this.value.replace(/\D/g,'').slice(0,6)">
                                    <span class="meta-form-hint">Sem o registro com o PIN, o nome aprovado não entra em vigor.</span>
                                    <span class="meta-form-error" id="errMetaPinRegister"></span>
                                </div>
                                <button type="button" class="meta-perfil-btn meta-perfil-btn-primary" id="btnMetaRegistrarNome" onclick="registrarDisplayName()">
                                    Ativar nome aprovado
                                </button>
                            </div>
                        </div>
                        <div class="meta-perfil-header-actions">
                            <button type="button" class="meta-perfil-btn-sync" id="btnMetaPerfilSync" onclick="sincronizarMetaPerfil()">
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="23 4 23 10 17 10"></polyline><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"></path></svg>
                                Atualizar dados
                            </button>
                        </div>
                        <p class="meta-perfil-updated" id="metaPerfilAtualizadoEm"></p>
                    </div>
                </div>

                <div class="meta-pagamento-alert" id="metaPagamentoAlert" hidden>
                    <div class="meta-pagamento-alert-inner">
                        <p class="meta-pagamento-alert-text">Método de pagamento não configurado na Meta. Configure para enviar mensagens com esta conta.</p>
                        <a class="meta-pagamento-config-link" id="metaPagamentoConfigLink" href="https://business.facebook.com/billing_hub/payment_methods" target="_blank" rel="noopener noreferrer">
                            Configurar pagamento na Meta
                        </a>
                    </div>
                </div>

                <div class="meta-perfil-stats" id="metaPerfilStats"></div>

                <div class="meta-perfil-form-section">
                    <h4 class="meta-perfil-form-title">Perfil comercial (editável)</h4>
                    <div class="meta-perfil-form-grid">
                        <div class="meta-form-group full-width">
                            <label for="metaPerfilAbout">Texto curto</label>
                            <textarea id="metaPerfilAbout" maxlength="139" rows="2" placeholder="Breve descrição do negócio"></textarea>
                            <span class="meta-form-hint">1–139 caracteres</span>
                            <span class="meta-form-error" id="errMetaAbout"></span>
                        </div>
                        <div class="meta-form-group full-width">
                            <label for="metaPerfilDescription">Descrição</label>
                            <textarea id="metaPerfilDescription" maxlength="512" rows="3" placeholder="Descrição completa"></textarea>
                            <span class="meta-form-hint">Máx. 512 caracteres</span>
                            <span class="meta-form-error" id="errMetaDescription"></span>
                        </div>
                        <div class="meta-form-group">
                            <label for="metaPerfilAddress">Endereço</label>
                            <input type="text" id="metaPerfilAddress" maxlength="256" placeholder="Endereço comercial">
                            <span class="meta-form-error" id="errMetaAddress"></span>
                        </div>
                        <div class="meta-form-group">
                            <label for="metaPerfilEmail">E-mail</label>
                            <input type="email" id="metaPerfilEmail" maxlength="128" placeholder="contato@empresa.com">
                            <span class="meta-form-error" id="errMetaEmail"></span>
                        </div>
                        <div class="meta-form-group">
                            <label for="metaPerfilSite1">Site 1 (opcional)</label>
                            <input type="url" id="metaPerfilSite1" placeholder="https://www.empresa.com">
                            <span class="meta-form-error" id="errMetaSite1"></span>
                        </div>
                        <div class="meta-form-group">
                            <label for="metaPerfilSite2">Site 2 (opcional)</label>
                            <input type="url" id="metaPerfilSite2" placeholder="https://...">
                            <span class="meta-form-error" id="errMetaSite2"></span>
                        </div>
                        <div class="meta-form-group full-width">
                            <label for="metaPerfilVertical">Tipo de negócio</label>
                            <select id="metaPerfilVertical" onchange="metaPerfilVerticalAlterado = true">
                                <option value="">Selecione...</option>
                                <option value="RETAIL">Varejo</option>
                                <option value="AUTO">Automotivo</option>
                                <option value="BEAUTY">Beleza</option>
                                <option value="APPAREL">Moda</option>
                                <option value="EDU">Educação</option>
                                <option value="ENTERTAIN">Entretenimento</option>
                                <option value="EVENT_PLAN">Eventos</option>
                                <option value="FINANCE">Finanças</option>
                                <option value="GROCERY">Supermercado</option>
                                <option value="GOVT">Governo</option>
                                <option value="HOTEL">Hotel</option>
                                <option value="HEALTH">Saúde</option>
                                <option value="NONPROFIT">Sem fins lucrativos</option>
                                <option value="PROF_SERVICES">Serviços profissionais</option>
                                <option value="RESTAURANT">Restaurante</option>
                                <option value="TRAVEL">Viagens</option>
                                <option value="OTHER">Outro</option>
                            </select>
                            <span class="meta-form-error" id="errMetaVertical"></span>
                        </div>
                    </div>
                </div>
            </div>

            <div class="meta-perfil-footer">
                <div class="meta-perfil-footer-left">
                    <button type="button" class="meta-perfil-btn meta-perfil-btn-danger" onclick="excluirConexaoNoModalMetaPerfil()">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>
                        Excluir conexão
                    </button>
                </div>
                <div class="meta-perfil-footer-right">
                    <button type="button" class="meta-perfil-btn meta-perfil-btn-primary" id="btnMetaPerfilSalvar" onclick="salvarMetaPerfil()">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"></path><polyline points="17,21 17,13 7,13 7,21"></polyline><polyline points="7,3 7,8 15,8"></polyline></svg>
                        Salvar perfil
                    </button>
                </div>
            </div>
        </div>
    </div>

    <!-- ChatGPT API Key Modal -->
    <div class="chatgpt-modal" id="chatgptModal">
        <div class="chatgpt-modal-content">
            <h3>
                <svg class="chatgpt-icon" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M22.2819 9.8211a5.9847 5.9847 0 0 0-.5157-4.9108 6.0462 6.0462 0 0 0-6.5098-2.9A6.0651 6.0651 0 0 0 4.9807 4.1818a5.9847 5.9847 0 0 0-3.9977 2.9 6.0462 6.0462 0 0 0 .7427 7.0966 5.98 5.98 0 0 0 .511 4.9107 6.051 6.051 0 0 0 6.5146 2.9001A5.9847 5.9847 0 0 0 13.2599 24a6.0557 6.0557 0 0 0 5.7718-4.2058 5.9894 5.9894 0 0 0 3.9977-2.9001 6.0557 6.0557 0 0 0-.7475-7.0729zm-9.022 12.6081a4.4755 4.4755 0 0 1-2.8764-1.0408l.1419-.0804 4.7783-2.7582a.7948.7948 0 0 0 .3927-.6813v-6.7369l2.02 1.1686a.071.071 0 0 1 .038.052v5.5826a4.504 4.504 0 0 1-4.4945 4.4944zm-9.6607-4.1254a4.4708 4.4708 0 0 1-.5346-3.0137l.142-.0852 4.783-2.7582a.7712.7712 0 0 0 .7806 0l5.8428 3.3685v2.3324a.0804.0804 0 0 1-.0332.0615L9.74 19.9502a4.4992 4.4992 0 0 1-6.1408-1.6464zM2.3408 7.8956a4.485 4.485 0 0 1 2.3655-1.9728V11.6a.7664.7664 0 0 0 .3879.6765l5.8144 3.3543-2.0201 1.1685a.0757.0757 0 0 1-.071 0l-4.8303-2.7865A4.504 4.504 0 0 1 2.3408 7.872zm16.5963 3.8558L13.1038 8.364 15.1192 7.2a.0757.0757 0 0 1 .071 0l4.8303 2.7913a4.4944 4.4944 0 0 1-.6765 8.1042v-5.6772a.79.79 0 0 0-.407-.667zm2.0107-3.0231l-.142-.0852-4.7735-2.7818a.7759.7759 0 0 0-.7854 0L9.409 9.2297V6.8974a.0662.0662 0 0 1 .0284-.0615l4.8303-2.7866a4.4992 4.4992 0 0 1 6.6802 4.66zM8.3065 12.863l-2.02-1.1638a.0804.0804 0 0 1-.038-.0567V6.0742a4.4992 4.4992 0 0 1 7.3757-3.4537l-.142.0805L8.704 5.459a.7948.7948 0 0 0-.3927.6813zm1.0976-2.3654l2.602-1.4998 2.6069 1.4998v2.9994l-2.5974 1.4997-2.6067-1.4997Z"></path>
                </svg>
                Configurar API Key do ChatGPT
            </h3>
            <div class="chatgpt-modal-body">
                <div class="form-group-modal">
                    <label for="apiKeyInput">API Key do ChatGPT:</label>
                    <input type="password" id="apiKeyInput" placeholder="sk-..." autocomplete="off">
                </div>
                <p style="color: #888; font-size: 0.9rem; margin-top: 10px;">
                    Esta chave será usada para gerar mensagens personalizadas com inteligência artificial.
                </p>
            </div>
            <div class="chatgpt-modal-actions">
                <button class="btn-modal-cancel" onclick="fecharModalChatGPT()">
                    Cancelar
                </button>
                <button class="btn-modal-save" id="btnSalvarApiKey" onclick="salvarApiKeyChatGPT()">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"></path>
                        <polyline points="17,21 17,13 7,13 7,21"></polyline>
                        <polyline points="7,3 7,8 15,8"></polyline>
                    </svg>
                    Salvar
                </button>
            </div>
        </div>
    </div>

    <!-- Modal de Criar Conexão -->
    <div class="criar-conexao-modal" id="criarConexaoModal">
        <div class="criar-conexao-modal-content">

            <!-- Header Bar -->
            <div class="modal-header-bar">
                <h3>Nova Conexão</h3>
                <button class="modal-close-btn" onclick="fecharModalCriarConexao()">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
                        <line x1="18" y1="6" x2="6" y2="18"></line>
                        <line x1="6" y1="6" x2="18" y2="18"></line>
                    </svg>
                </button>
            </div>

            <!-- Body Area -->
            <div class="modal-body-area">

            <!-- Tela 0: Escolher tipo de conexão -->
            <div class="modal-screen" id="modalChooseTypeScreen">
                <p class="modal-subtitle" style="margin-bottom: 4px;">Escolha como deseja conectar seu WhatsApp.</p>
                <div class="conexao-tipo-grid">
                    <button type="button" class="conexao-tipo-option" onclick="escolherTipoConexao('qrcode')">
                        <span class="conexao-tipo-option-ico" aria-hidden="true">
                            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="7"></rect><rect x="14" y="3" width="7" height="7"></rect><rect x="3" y="14" width="7" height="7"></rect><rect x="14" y="14" width="3" height="3"></rect><line x1="21" y1="14" x2="21" y2="17"></line><line x1="14" y1="21" x2="17" y2="21"></line></svg>
                        </span>
                        <span class="conexao-tipo-option-title">QR Code</span>
                        <span class="conexao-tipo-option-desc">Escaneie o QR Code no celular ou use código de pareamento.</span>
                    </button>
                    <button type="button" id="modalConexaoOpcaoApiOficial" class="conexao-tipo-option" style="display:none;" onclick="escolherTipoConexao('api-oficial')">
                        <span class="conexao-tipo-option-ico is-meta" aria-hidden="true">
                            <img class="meta-logo-img" src="https://upload.wikimedia.org/wikipedia/commons/0/05/Meta_Platforms_Inc._logo_%28cropped%29.svg" alt="" width="30" height="20">
                        </span>
                        <span class="conexao-tipo-option-title">WhatsApp Oficial</span>
                        <span class="conexao-tipo-option-desc" id="modalConexaoOpcaoApiOficialDesc">Conecte via API Oficial da Meta.</span>
                        <span class="conexao-tipo-option-aviso" id="modalConexaoOpcaoApiOficialAviso" style="display:none;">API Oficial não está liberado para usuário grátis</span>
                    </button>
                </div>
            </div>

            <!-- Tela 1: Formulário de Criação (QR Code) -->
            <div class="modal-screen" id="modalFormScreen" style="display: none;">
                <div class="modal-back-row" id="modalFormBackRow">
                    <button type="button" class="btn-modal-back" onclick="voltarParaEscolhaTipo()">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                            <polyline points="15,18 9,12 15,6"></polyline>
                        </svg>
                        Voltar
                    </button>
                </div>

                <div class="criar-conexao-section">
                    <h4 id="modalSectionTitle">Nome da Conexão <span style="color: #ef4444;">*</span></h4>

                    <div class="form-section" id="modalFormSection">
                        <div class="form-group-modal">
                            <input type="text" id="nomeConexaoInput" placeholder="Ex: Atendimento Suporte" autocomplete="off">
                        </div>

                        <div class="phone-input-section" id="modalPhoneInputSection" style="display: none;">
                            <div class="form-group-modal">
                                <input type="tel" id="modalPhoneNumber" placeholder="(55) 11 99999-9999" maxlength="19">
                            </div>
                        </div>

                        <button class="btn-gerar-qr" id="btnGerarQR" onclick="gerarQRConexao()">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="7"></rect><rect x="14" y="3" width="7" height="7"></rect><rect x="3" y="14" width="7" height="7"></rect><rect x="14" y="14" width="3" height="3"></rect><line x1="21" y1="14" x2="21" y2="17"></line><line x1="14" y1="21" x2="17" y2="21"></line></svg>
                            Gerar QR Code
                        </button>
                        <button class="btn-gerar-qr" id="btnGetCode" onclick="getPairingCodeModal()" style="display: none;">
                            Obter código
                        </button>
                    </div>
                </div>

                <div class="modal-footer">
                    <a href="#" class="link-pareamento" id="modalPairingLink" onclick="togglePairingModeModal()">
                        Conectar via código de pareamento
                    </a>
                    <a href="#" class="link-pareamento" id="modalBackToQR" onclick="togglePairingModeModal()" style="display: none;">
                        Voltar para QR Code
                    </a>

                    <button class="instructions-toggle" id="instructionsToggle" onclick="toggleInstructions()">
                        <span id="instructionsToggleText">Como conectar?</span>
                        <svg id="instructionsToggleIcon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
                            <polyline points="6,9 12,15 18,9"></polyline>
                        </svg>
                    </button>

                    <div class="instructions-content" id="instructionsContent" style="display: none;">
                        <h4>Passo a passo</h4>

                        <div class="instruction-step">
                            <div class="step-number">1</div>
                            <div class="step-content">
                                <p>Abra o <strong>WhatsApp</strong> no seu celular.</p>
                            </div>
                        </div>

                        <div class="instruction-step">
                            <div class="step-number">2</div>
                            <div class="step-content">
                                <p>Toque em <strong>Dispositivos conectados</strong>.</p>
                            </div>
                        </div>

                        <div class="instruction-step">
                            <div class="step-number">3</div>
                            <div class="step-content">
                                <p>Toque em <strong>Conectar um dispositivo</strong> e escaneie o QR Code ou digite o código de pareamento.</p>
                            </div>
                        </div>

                        <div class="instruction-step">
                            <div class="step-number">4</div>
                            <div class="step-content">
                                <p>Aguarde a confirmação da conexão.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Tela: API Oficial -->
            <div class="modal-screen" id="modalApiOficialScreen" style="display: none;">
                <div class="modal-back-row">
                    <button type="button" class="btn-modal-back" onclick="voltarParaEscolhaTipo()">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                            <polyline points="15,18 9,12 15,6"></polyline>
                        </svg>
                        Voltar
                    </button>
                </div>
                <h3 style="font-size: 1.25rem; font-weight: 800; color: #0f172a; margin-bottom: 8px;">WhatsApp Oficial (Meta)</h3>
                <p class="modal-api-oficial-intro">Autorize o app da Meta para vincular sua conta WhatsApp Business API. Você será redirecionado ao fluxo oficial de cadastro da Meta.</p>
                <div class="criar-conexao-section" style="margin-bottom: 16px;">
                    <h4>Nome da Conexão <span style="color: #ef4444;">*</span></h4>
                    <div class="form-group-modal">
                        <input type="text" id="apiOficialNomeConexaoInput" placeholder="Ex: WhatsApp Principal" autocomplete="off">
                    </div>
                </div>
                <div class="criar-conexao-section" style="margin-bottom: 16px;">
                    <h4>Qual número você vai conectar? <span style="color: #ef4444;">*</span></h4>
                    <div class="conexao-tipo-grid api-oficial-numero-grid" role="radiogroup" aria-label="Tipo de número">
                        <button type="button" class="conexao-tipo-option is-selected" id="apiOficialTipoNumeroNovo" role="radio" aria-checked="true" onclick="selecionarTipoNumeroApiOficial('novo')">
                            <span class="conexao-tipo-option-ico" aria-hidden="true">
                                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="5" y="2" width="14" height="20" rx="2"></rect><line x1="12" y1="18" x2="12.01" y2="18"></line><line x1="12" y1="7" x2="12" y2="13"></line><line x1="9" y1="10" x2="15" y2="10"></line></svg>
                            </span>
                            <span class="conexao-tipo-option-title">Número novo</span>
                            <span class="conexao-tipo-option-desc">Número que não está em uso no WhatsApp. Será usado só pela API Oficial.</span>
                        </button>
                        <button type="button" class="conexao-tipo-option" id="apiOficialTipoNumeroBusiness" role="radio" aria-checked="false" onclick="selecionarTipoNumeroApiOficial('coexistencia')">
                            <span class="conexao-tipo-option-ico" aria-hidden="true">
                                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path></svg>
                            </span>
                            <span class="conexao-tipo-option-title">Número do WhatsApp Business</span>
                            <span class="conexao-tipo-option-desc">Número que já usa o app WhatsApp Business. Continua funcionando no celular (coexistência).</span>
                        </button>
                    </div>
                </div>
                <button type="button" class="btn-conectar-api-oficial" id="btnConectarApiOficialModal" onclick="iniciarConexaoApiOficialNoModal()">
                    <img class="meta-logo-img" src="https://upload.wikimedia.org/wikipedia/commons/0/05/Meta_Platforms_Inc._logo_%28cropped%29.svg" alt="" width="27" height="18">
                    Conectar via API Oficial
                </button>
            </div>

            <!-- Tela 2: Exibição do QR Code -->
            <div class="modal-screen" id="modalQRScreen" style="display: none;">
                <div class="modal-back-row">
                    <button type="button" class="btn-modal-back" onclick="voltarParaFormulario()">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                            <polyline points="15,18 9,12 15,6"></polyline>
                        </svg>
                        Voltar
                    </button>
                </div>
                <h3 style="font-size: 1.25rem; font-weight: 800; color: #0f172a; margin-bottom: 8px;">Escaneie o QR Code</h3>
                <p class="modal-subtitle">Escaneie o QR Code ou use o código de pareamento para conectar.</p>

                <div class="qr-code-container">
                    <img id="modalQRImage" src="" alt="QR Code">
                </div>
                <div class="qr-timer" id="modalQRTimer">Expira em 29 segundos</div>
                <button type="button" class="btn-gerar-qr" id="btnRenovarQRModal" style="display: none; margin-top: 12px;" onclick="renovarQRCodeNoModal()">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="23,4 23,10 17,10"></polyline><polyline points="1,20 1,14 7,14"></polyline><path d="M20.49 9A9 9 0 0 0 5.64 5.64L1 10m22 4l-4.64 4.36A9 9 0 0 1 3.51 15"></path></svg>
                    Gerar novo QR Code
                </button>
            </div>

            <!-- Tela 3: Exibição do Código de Pareamento -->
            <div class="modal-screen" id="modalCodeScreen" style="display: none;">
                <div class="modal-back-row">
                    <button type="button" class="btn-modal-back" onclick="voltarParaFormulario()">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                            <polyline points="15,18 9,12 15,6"></polyline>
                        </svg>
                        Voltar
                    </button>
                </div>
                <h3 style="font-size: 1.25rem; font-weight: 800; color: #0f172a; margin-bottom: 8px;">Digite o código no WhatsApp</h3>
                <p class="modal-subtitle">Digite este código no seu WhatsApp para conectar.</p>

                <div class="code-container">
                    <h4>Código de Pareamento</h4>
                    <div class="pairing-code" id="modalPairingCode">000000</div>
                    <p>Digite este código no seu WhatsApp</p>
                </div>
            </div>

            </div><!-- /modal-body-area -->
        </div>
    </div>
</template>
