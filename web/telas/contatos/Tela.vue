<script setup>
import AppSidebar from '@/componentes/AppSidebar.vue';
import MenuMobile from '@/componentes/MenuMobile.vue';
</script>

<template>
    <div class="toast-container" id="toastContainer"></div>

    <MenuMobile />

    <div class="app-layout">
        <!-- SIDEBAR (from dashboard.html, contatos active) -->
        <AppSidebar ativo="contatos" ativo-navega sidebar-id="sidebar" />

        <!-- MAIN CONTENT -->
        <div class="main-content-wrapper">
            <div class="container">
                <!-- Header -->
                <div class="header">
                    <div class="header-info">
                        <h1>Base de Contatos</h1>
                        <p>Gerencie, filtre e organize todos os contatos da sua conta.</p>
                    </div>
                    <div style="display:flex;gap:12px;align-items:center;">
                        <button type="button" class="btn btn-import" id="syncGroupsContactsBtn">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M23 4v6h-6"></path><path d="M1 20v-6h6"></path><path d="M3.5 9a9 9 0 0 1 14.13-3.36L23 10"></path><path d="M20.5 15a9 9 0 0 1-14.13 3.36L1 14"></path></svg>
                            Sincronizar Grupos
                        </button>
                        <button type="button" class="btn btn-import" id="pullWhatsAppBtn">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="17 8 12 3 7 8"></polyline><line x1="12" y1="3" x2="12" y2="15"></line></svg>
                            Puxar do WhatsApp
                        </button>
                        <button type="button" class="btn btn-import" onclick="document.getElementById('csvFileInput').click()">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="17 8 12 3 7 8"></polyline><line x1="12" y1="3" x2="12" y2="15"></line></svg>
                            Importar CSV
                        </button>
                        <input type="file" id="csvFileInput" accept=".csv" style="display:none" onchange="handleCsvImport(this)">
                        <button type="button" class="btn" onclick="openAddContactModal()">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
                            Novo Contato
                        </button>
                    </div>
                </div>

                <!-- KPI Cards -->
                <div class="kpi-grid">
                    <div class="kpi-card">
                        <div class="kpi-card-header">
                            <span class="kpi-card-title">TOTAL DE CONTATOS (TIPO CONTATO)</span>
                            <div class="kpi-card-icon kpi-icon-users">
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M23 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path></svg>
                            </div>
                        </div>
                        <div class="kpi-card-value" id="kpiTotal">0</div>
                        <span class="kpi-card-sub" id="kpiTotalHint" style="display:block;min-height:1.2em;margin-top:6px;"></span>
                    </div>
                    <div class="kpi-card">
                        <div class="kpi-card-header">
                            <span class="kpi-card-title">NOVOS (ULTIMOS 7 DIAS)</span>
                            <div class="kpi-card-icon kpi-icon-trend">
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"></polyline><polyline points="17 6 23 6 23 12"></polyline></svg>
                            </div>
                        </div>
                        <div style="display:flex;align-items:baseline;gap:8px;">
                            <div class="kpi-card-value kpi-value-blue" id="kpiNew7d">0</div>
                            <span class="kpi-badge-blue" id="kpiBadge7d" style="display:none;">+0%</span>
                        </div>
                    </div>
                    <div class="kpi-card">
                        <div class="kpi-card-header">
                            <span class="kpi-card-title">TOTAL DE GRUPOS</span>
                            <div class="kpi-card-icon kpi-icon-tag">
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"></path><line x1="7" y1="7" x2="7.01" y2="7"></line></svg>
                            </div>
                        </div>
                        <div style="display:flex;align-items:baseline;gap:8px;">
                            <div class="kpi-card-value" id="kpiGroups">0</div>
                            <span class="kpi-card-sub">grupos na base</span>
                        </div>
                    </div>
                </div>

                <!-- Search Bar -->
                <div class="search-bar-container">
                    <svg class="search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
                    <input type="text" id="searchFilter" class="search-input" placeholder="Buscar por nome, telefone ou e-mail...">
                </div>
                <div id="contactsExportMessage" class="contacts-export-message"></div>

                <!-- Modals -->
                <div class="modal-overlay" id="addContactModal" style="z-index:10068;">
                    <div class="modal-box" onclick="event.stopPropagation()">
                        <div class="modal-header">
                            <h2 class="modal-title" id="addContactModalTitle">Adicionar contato</h2>
                            <button type="button" class="modal-close" onclick="closeAddContactModal()" aria-label="Fechar">×</button>
                        </div>
                        <div class="modal-body">
                            <div class="form-group">
                                <label class="form-label" for="addContactNome">Nome</label>
                                <input type="text" id="addContactNome" class="form-input" placeholder="Nome do contato">
                            </div>
                            <div class="form-group">
                                <label class="form-label" for="addContactPhone">Telefone <span class="required">*</span></label>
                                <div class="phone-row-single">
                                    <input type="text" id="addContactDDI" class="form-input phone-ddi" :value.attr="'55'" placeholder="55" inputmode="numeric" aria-label="DDI" maxlength="4">
                                    <input type="text" id="addContactPhone" class="form-input phone-full" placeholder="48 9999-9999 ou 48 99999-9999" inputmode="numeric">
                                </div>
                            </div>
                            <div class="form-group">
                                <label class="form-label" for="addContactEmail">E-mail</label>
                                <input type="email" id="addContactEmail" class="form-input" placeholder="email@exemplo.com">
                            </div>
                            <div class="form-group">
                                <label class="form-label">Etiquetas</label>
                                <div class="etiquetas-multiselect" id="etiquetasMultiselect">
                                    <div class="etiquetas-multiselect-trigger" id="etiquetasMultiselectTrigger">
                                        <span class="etiquetas-multiselect-placeholder" id="etiquetasMultiselectPlaceholder">Selecionar etiquetas</span>
                                        <div id="etiquetasMultiselectTags"></div>
                                    </div>
                                    <div class="etiquetas-multiselect-dropdown" id="etiquetasMultiselectDropdown"></div>
                                </div>
                            </div>
                        </div>
                        <div class="modal-footer">
                            <button type="button" class="btn btn-secondary" onclick="closeAddContactModal()">Cancelar</button>
                            <button type="button" class="btn" id="addContactSaveBtn" onclick="saveContact()">Salvar</button>
                        </div>
                    </div>
                </div>

                <div class="modal-overlay" id="etiquetaModal" style="z-index:10080;">
                    <div class="modal-box" onclick="event.stopPropagation()" style="max-width:400px;">
                        <div class="modal-header">
                            <h2 class="modal-title" id="etiquetaModalTitle">Criar etiqueta</h2>
                            <button type="button" class="modal-close" onclick="closeEtiquetaModal()" aria-label="Fechar">×</button>
                        </div>
                        <div class="modal-body">
                            <div class="form-group">
                                <label class="form-label" for="etiquetaNome">Nome <span class="required">*</span></label>
                                <input type="text" id="etiquetaNome" class="form-input" placeholder="Nome da etiqueta">
                            </div>
                            <div class="form-group">
                                <label class="form-label" for="etiquetaDescricao">Descrição</label>
                                <input type="text" id="etiquetaDescricao" class="form-input" placeholder="Descrição (opcional)">
                            </div>
                            <div class="form-group">
                                <label class="form-label" for="etiquetaCor">Cor</label>
                                <div style="display:flex;gap:10px;align-items:center;">
                                    <input type="color" id="etiquetaCorPicker" class="color-picker-input" :value.attr="'#__HUB_COR__'">
                                    <input type="text" id="etiquetaCor" class="form-input" placeholder="#__HUB_COR__" :value.attr="'#__HUB_COR__'" style="flex:1;">
                                </div>
                            </div>
                        </div>
                        <div class="modal-footer">
                            <button type="button" class="btn btn-secondary" onclick="closeEtiquetaModal()">Cancelar</button>
                            <button type="button" class="btn" id="etiquetaModalSaveBtn" onclick="saveEtiqueta()">Salvar</button>
                        </div>
                    </div>
                </div>

                <div class="modal-overlay" id="deleteContactModal" style="z-index:10050;">
                    <div class="modal-box" onclick="event.stopPropagation()" style="max-width:420px;">
                        <div class="modal-header">
                            <h2 class="modal-title">Excluir contato</h2>
                            <button type="button" class="modal-close" onclick="closeDeleteContactModal()" aria-label="Fechar">×</button>
                        </div>
                        <div class="modal-body">
                            <p class="delete-contact-modal-text" id="deleteContactModalMessage"></p>
                        </div>
                        <div class="modal-footer">
                            <button type="button" class="btn btn-secondary" id="deleteContactCancelBtn" onclick="closeDeleteContactModal()">Cancelar</button>
                            <button type="button" class="btn btn-danger" id="deleteContactConfirmBtn" onclick="executeDeleteContact()">Excluir</button>
                        </div>
                    </div>
                </div>

                <div class="modal-overlay" id="bulkAddEtiquetaModal" style="z-index:10052;" onclick="if (event.target === this) closeBulkAddEtiquetaModal();">
                    <div class="modal-box" onclick="event.stopPropagation()" style="max-width:440px;">
                        <div class="modal-header">
                            <h2 class="modal-title">Adicionar etiqueta</h2>
                            <button type="button" class="modal-close" onclick="closeBulkAddEtiquetaModal()" aria-label="Fechar">×</button>
                        </div>
                        <div class="modal-body">
                            <p class="delete-contact-modal-text" id="bulkAddEtiquetaSubtitle" style="margin-bottom:12px;"></p>
                            <div class="form-group">
                                <label class="form-label" for="bulkAddEtiquetaSelect">Etiqueta</label>
                                <select id="bulkAddEtiquetaSelect" class="form-select"></select>
                            </div>
                        </div>
                        <div class="modal-footer">
                            <button type="button" class="btn btn-secondary" onclick="closeBulkAddEtiquetaModal()">Cancelar</button>
                            <button type="button" class="btn" id="bulkAddEtiquetaConfirmBtn" onclick="executeBulkAddEtiqueta()">Aplicar</button>
                        </div>
                    </div>
                </div>

                <div class="modal-overlay" id="bulkRemoveEtiquetaModal" style="z-index:10052;" onclick="if (event.target === this) closeBulkRemoveEtiquetaModal();">
                    <div class="modal-box" onclick="event.stopPropagation()" style="max-width:440px;">
                        <div class="modal-header">
                            <h2 class="modal-title">Remover etiqueta</h2>
                            <button type="button" class="modal-close" onclick="closeBulkRemoveEtiquetaModal()" aria-label="Fechar">×</button>
                        </div>
                        <div class="modal-body">
                            <p class="delete-contact-modal-text" id="bulkRemoveEtiquetaSubtitle" style="margin-bottom:12px;"></p>
                            <div class="form-group">
                                <label class="form-label" for="bulkRemoveEtiquetaSelect">Etiqueta a remover</label>
                                <select id="bulkRemoveEtiquetaSelect" class="form-select"></select>
                            </div>
                        </div>
                        <div class="modal-footer">
                            <button type="button" class="btn btn-secondary" onclick="closeBulkRemoveEtiquetaModal()">Cancelar</button>
                            <button type="button" class="btn" id="bulkRemoveEtiquetaConfirmBtn" onclick="executeBulkRemoveEtiqueta()">Remover</button>
                        </div>
                    </div>
                </div>

                <div class="modal-overlay" id="bulkClearCampoModal" style="z-index:10052;" onclick="if (event.target === this) closeBulkClearCampoModal();">
                    <div class="modal-box" onclick="event.stopPropagation()" style="max-width:440px;">
                        <div class="modal-header">
                            <h2 class="modal-title">Limpar campo personalizado</h2>
                            <button type="button" class="modal-close" onclick="closeBulkClearCampoModal()" aria-label="Fechar">×</button>
                        </div>
                        <div class="modal-body">
                            <p class="delete-contact-modal-text" id="bulkClearCampoSubtitle" style="margin-bottom:12px;"></p>
                            <div class="form-group">
                                <label class="form-label" for="bulkClearCampoSelect">Campo</label>
                                <select id="bulkClearCampoSelect" class="form-select"></select>
                            </div>
                        </div>
                        <div class="modal-footer">
                            <button type="button" class="btn btn-secondary" onclick="closeBulkClearCampoModal()">Cancelar</button>
                            <button type="button" class="btn btn-danger" id="bulkClearCampoConfirmBtn" onclick="executeBulkClearCampo()">Limpar</button>
                        </div>
                    </div>
                </div>

                <div class="modal-overlay" id="bulkDeleteManyModal" style="z-index:10052;" onclick="if (event.target === this) closeBulkDeleteManyModal();">
                    <div class="modal-box" onclick="event.stopPropagation()" style="max-width:440px;">
                        <div class="modal-header">
                            <h2 class="modal-title">Excluir contatos</h2>
                            <button type="button" class="modal-close" onclick="closeBulkDeleteManyModal()" aria-label="Fechar">×</button>
                        </div>
                        <div class="modal-body">
                            <p class="delete-contact-modal-text" id="bulkDeleteManyMessage"></p>
                        </div>
                        <div class="modal-footer">
                            <button type="button" class="btn btn-secondary" id="bulkDeleteManyCancelBtn" onclick="closeBulkDeleteManyModal()">Cancelar</button>
                            <button type="button" class="btn btn-danger" id="bulkDeleteManyConfirmBtn" onclick="executeBulkDeleteContacts()">Excluir</button>
                        </div>
                    </div>
                </div>

                <div class="modal-overlay" id="bulkRemoveCrmModal" style="z-index:10052;" onclick="if (event.target === this) closeBulkRemoveCrmModal();">
                    <div class="modal-box" onclick="event.stopPropagation()" style="max-width:480px;">
                        <div class="modal-header">
                            <h2 class="modal-title">Remover do CRM</h2>
                            <button type="button" class="modal-close" onclick="closeBulkRemoveCrmModal()" aria-label="Fechar">×</button>
                        </div>
                        <div class="modal-body">
                            <p class="delete-contact-modal-text" id="bulkRemoveCrmMessage" style="margin-bottom:12px;"></p>
                            <div class="form-group">
                                <label class="form-label" for="bulkRemoveCrmQuadroSelect">Quadro (CRM)</label>
                                <select id="bulkRemoveCrmQuadroSelect" class="form-select" onchange="onBulkRemoveCrmQuadroChange()"></select>
                            </div>
                            <div class="form-group">
                                <label class="form-label" for="bulkRemoveCrmEtapaSelect">Etapa</label>
                                <select id="bulkRemoveCrmEtapaSelect" class="form-select"></select>
                            </div>
                            <p class="delete-contact-modal-text" style="font-size:0.85rem;margin-top:8px;opacity:0.92;">Com um quadro e "Todas as etapas", remove apenas daquele quadro. Com "Todos os quadros", remove em todos os CRMs (a etapa permanece em "Todas").</p>
                        </div>
                        <div class="modal-footer">
                            <button type="button" class="btn btn-secondary" id="bulkRemoveCrmCancelBtn" onclick="closeBulkRemoveCrmModal()">Cancelar</button>
                            <button type="button" class="btn btn-danger" id="bulkRemoveCrmConfirmBtn" onclick="executeBulkRemoveFromCrm()">Remover cards</button>
                        </div>
                    </div>
                </div>

                <div class="modal-overlay" id="bulkLinkCrmModal" style="z-index:10052;" onclick="if (event.target === this) closeBulkLinkCrmModal();">
                    <div class="modal-box" onclick="event.stopPropagation()" style="max-width:440px;">
                        <div class="modal-header">
                            <h2 class="modal-title">Vincular em CRM</h2>
                            <button type="button" class="modal-close" onclick="closeBulkLinkCrmModal()" aria-label="Fechar">×</button>
                        </div>
                        <div class="modal-body">
                            <p class="delete-contact-modal-text" id="bulkLinkCrmSubtitle" style="margin-bottom:12px;"></p>
                            <div class="form-group">
                                <label class="form-label" for="bulkLinkCrmQuadroSelect">Quadro</label>
                                <select id="bulkLinkCrmQuadroSelect" class="form-select" onchange="onBulkLinkCrmQuadroChange()"></select>
                            </div>
                            <div class="form-group">
                                <label class="form-label" for="bulkLinkCrmEtapaSelect">Etapa inicial</label>
                                <select id="bulkLinkCrmEtapaSelect" class="form-select"></select>
                            </div>
                        </div>
                        <div class="modal-footer">
                            <button type="button" class="btn btn-secondary" onclick="closeBulkLinkCrmModal()">Cancelar</button>
                            <button type="button" class="btn" id="bulkLinkCrmConfirmBtn" onclick="executeBulkLinkCrm()">Vincular</button>
                        </div>
                    </div>
                </div>

                <div class="modal-overlay" id="modalCampoPersonalizadoValor" style="z-index:10065;">
                    <div class="modal-box" onclick="event.stopPropagation()" style="max-width:440px;">
                        <div class="modal-header">
                            <h2 class="modal-title" id="modalCampoPersonalizadoTitulo">Atribuir campo</h2>
                            <button type="button" class="modal-close" onclick="closeModalCampoPersonalizadoValor()" aria-label="Fechar">×</button>
                        </div>
                        <div class="modal-body">
                            <div class="form-group">
                                <label class="form-label" for="modalCampoValorSelect">Campo</label>
                                <select id="modalCampoValorSelect" class="form-select" onchange="onModalCampoValorSelectChange()"></select>
                            </div>
                            <div class="form-group" id="modalCampoValorDynamicWrap">
                                <label class="form-label" for="modalCampoValorInputText" id="modalCampoValorValueLabel">Valor</label>
                                <div id="modalCampoValorDynamicMount">
                                    <input type="text" id="modalCampoValorInputText" class="form-input" placeholder="Digite o valor">
                                </div>
                            </div>
                        </div>
                        <div class="modal-footer">
                            <button type="button" class="btn btn-secondary" onclick="closeModalCampoPersonalizadoValor()">Cancelar</button>
                            <button type="button" class="btn" id="modalCampoValorSalvarBtn" onclick="salvarModalCampoPersonalizadoValor()">Salvar</button>
                        </div>
                    </div>
                </div>

                <div class="modal-overlay" id="modalNotaCompletaContatoOverlay" style="z-index:10067;" onclick="if (event.target === this) closeContactDetailNotaCompleta()">
                    <div class="modal-box" onclick="event.stopPropagation()" style="max-width:520px;">
                        <div class="modal-header">
                            <h2 class="modal-title" id="modalNotaCompletaContatoTitulo">Nota</h2>
                            <button type="button" class="modal-close" onclick="closeContactDetailNotaCompleta()" aria-label="Fechar">×</button>
                        </div>
                        <div class="modal-body">
                            <pre class="contact-detail-nota-completa-pre" id="modalNotaCompletaContatoBody"></pre>
                        </div>
                        <div class="modal-footer">
                            <button type="button" class="btn btn-secondary" onclick="closeContactDetailNotaCompleta()">Fechar</button>
                        </div>
                    </div>
                </div>

                <div class="modal-overlay" id="contactDetailModal" style="z-index:10060;">
                    <div class="modal-box contact-detail-modal-box" onclick="event.stopPropagation()">
                        <div class="modal-header">
                            <div class="contact-detail-header-main">
                                <h2 class="modal-title" id="contactDetailModalTitle">Contato</h2>
                                <p class="contact-detail-header-sub" id="contactDetailModalSubtitle"></p>
                            </div>
                            <div class="contact-detail-header-actions">
                                <button type="button" class="contact-detail-edit-btn" onclick="openEditContactFromDetail()" title="Editar contato" aria-label="Editar contato">
                                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                                        <path d="M12 20h9"></path>
                                        <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"></path>
                                    </svg>
                                </button>
                                <button type="button" class="modal-close" onclick="closeContactDetailModal()" aria-label="Fechar">×</button>
                            </div>
                        </div>
                        <div class="contact-detail-modal-scroll" id="contactDetailModalBody"></div>
                        <div class="modal-footer" style="justify-content:space-between;flex-wrap:wrap;gap:10px;">
                            <button type="button" class="btn btn-secondary" onclick="closeContactDetailModal()">Fechar</button>
                            <button type="button" class="btn btn-conversar" id="contactDetailConversarBtn" onclick="goToChatWithContact()">Conversar</button>
                        </div>
                    </div>
                </div>
                <div class="modal-overlay" id="chatConnectionModal" style="z-index:10070;">
                    <div class="modal-box" onclick="event.stopPropagation()" style="max-width:420px;">
                        <div class="modal-header">
                            <h2 class="modal-title">Escolher conexão</h2>
                            <button type="button" class="modal-close" onclick="closeChatConnectionModal()" aria-label="Fechar">×</button>
                        </div>
                        <div class="modal-body">
                            <p class="delete-contact-modal-text" style="margin-bottom:10px;">Com qual conexão de WhatsApp deseja conversar?</p>
                            <select id="chatConnectionSelect" class="form-select"></select>
                        </div>
                        <div class="modal-footer">
                            <button type="button" class="btn btn-secondary" onclick="closeChatConnectionModal()">Cancelar</button>
                            <button type="button" class="btn btn-conversar" id="chatConnectionConfirmBtn" onclick="confirmChatConnection()">Conversar</button>
                        </div>
                    </div>
                </div>
                <div class="modal-overlay" id="syncGroupsModal" style="z-index:10090;">
                    <div class="modal-box" onclick="event.stopPropagation()" style="max-width:680px;">
                        <div class="modal-header">
                            <h2 class="modal-title">Sincronizar grupos</h2>
                            <button type="button" class="modal-close" id="closeSyncGroupsModalBtn" aria-label="Fechar">×</button>
                        </div>
                        <div class="modal-body">
                            <div class="form-group">
                                <label class="form-label" for="syncGroupsConnectionSelect">Escolha uma conexão *</label>
                                <select id="syncGroupsConnectionSelect" class="form-select">
                                    <option value="">Selecione...</option>
                                </select>
                            </div>
                            <div class="form-group">
                                <button type="button" class="btn" id="syncGroupsFetchBtn" disabled>Puxar grupos</button>
                            </div>
                            <div class="sync-groups-progress-wrap" id="syncGroupsProgressWrap">
                                <div class="sync-groups-progress-track">
                                    <div class="sync-groups-progress-bar" id="syncGroupsProgressBar"></div>
                                </div>
                                <div class="sync-groups-progress-text" id="syncGroupsProgressText">Puxando grupos... 0%</div>
                            </div>
                            <div id="syncGroupsResultsWrap" style="display:none;">
                                <div class="form-group">
                                    <input type="text" id="syncGroupsSearchInput" class="form-input" placeholder="Pesquisar grupos...">
                                </div>
                                <div class="sync-groups-list-header">
                                    <div class="sync-groups-count" id="syncGroupsCount">0 grupos encontrados</div>
                                    <div class="sync-groups-actions">
                                        <button type="button" class="btn-link-inline" id="syncGroupsSelectAllBtn">Selecionar todos</button>
                                        <button type="button" class="btn-link-inline" id="syncGroupsUnselectAllBtn">Desmarcar todos</button>
                                    </div>
                                </div>
                                <div class="sync-groups-list" id="syncGroupsList"></div>
                            </div>
                            <div class="sync-groups-message" id="syncGroupsMessage"></div>
                        </div>
                        <div class="modal-footer">
                            <button type="button" class="btn btn-secondary" id="syncGroupsCancelBtn">Cancelar</button>
                            <button type="button" class="btn" id="syncGroupsSaveBtn" style="display:none;">Salvar</button>
                        </div>
                    </div>
                </div>
                <div class="modal-overlay" id="pullWhatsAppModal" style="z-index:10095;">
                    <div class="modal-box" onclick="event.stopPropagation()" style="max-width:720px;">
                        <div class="modal-header">
                            <h2 class="modal-title">
                                <svg style="width:20px;height:20px;fill:#__HUB_COR__;margin-right:8px;vertical-align:middle;" viewBox="0 0 24 24"><path d="M19.05 4.91A9.816 9.816 0 0 0 12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01z"></path></svg>
                                Puxar Contatos do WhatsApp
                            </h2>
                            <button type="button" class="modal-close" id="closePullWhatsAppModal" aria-label="Fechar">×</button>
                        </div>
                        <form id="pullWhatsAppForm">
                            <div class="modal-body">
                                <div class="form-group">
                                    <label class="form-label" for="pullConnectionSelect">Selecione uma conexão *</label>
                                    <div class="pull-wa-subtitle">Mostramos somente conexões conectadas para evitar erro durante o pull.</div>
                                    <div id="pullConnectionsLoading" class="whatsapp-loading"><div class="loading-spinner"></div><span>Verificando conexões conectadas...</span></div>
                                    <div id="pullConnectedSummary" class="pull-wa-conn-status" hidden>
                                        <span class="dot"></span>
                                        <span id="pullConnectedSummaryText"></span>
                                    </div>
                                    <select id="pullConnectionSelect" class="connection-dropdown" style="display:none;">
                                        <option value="">Selecione...</option>
                                    </select>
                                </div>
                                <div class="whatsapp-contacts-container" id="whatsappContactsContainer">
                                    <div class="whatsapp-contacts-header">
                                        <span class="whatsapp-contacts-count" id="whatsappContactsCount">0 contatos encontrados</span>
                                        <div class="whatsapp-contacts-actions">
                                            <button type="button" class="btn-link" onclick="selectAllWhatsAppContacts(true)">Selecionar todos</button>
                                            <button type="button" class="btn-link" onclick="selectAllWhatsAppContacts(false)">Desmarcar todos</button>
                                        </div>
                                    </div>
                                    <div class="whatsapp-search-container" id="whatsappSearchContainer" style="display:none;">
                                        <div class="search-input-wrapper">
                                            <svg class="pull-wa-search-icon" viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
                                            <input type="text" id="whatsappContactsSearch" class="search-input" placeholder="Pesquisar por nome ou número...">
                                            <button type="button" class="clear-search-btn" id="clearWhatsAppSearch" style="display:none;">✕</button>
                                        </div>
                                    </div>
                                    <div class="whatsapp-contacts-list" id="whatsappContactsList"></div>
                                </div>
                                <div class="sync-groups-message" id="pullWhatsAppModalMessage"></div>
                            </div>
                            <div class="modal-footer">
                                <button type="button" class="btn btn-secondary" id="pullWhatsAppCancelBtn">Cancelar</button>
                                <button type="submit" class="btn" id="pullWhatsAppSubmitBtn" disabled>Puxar Contatos</button>
                                <button type="button" class="btn" id="saveWhatsAppContactsBtn" style="display:none;" onclick="openPullWhatsAppEtiquetasModal()">Salvar contatos</button>
                            </div>
                        </form>
                    </div>
                </div>
                <div class="modal-overlay" id="pullWhatsAppEtiquetasModal" style="z-index:10100;">
                    <div class="modal-box" onclick="event.stopPropagation()" style="max-width:680px;">
                        <div class="modal-header">
                            <h2 class="modal-title">Adicionar etiqueta em contatos</h2>
                            <button type="button" class="modal-close" onclick="closePullWhatsAppEtiquetasModal()" aria-label="Fechar">×</button>
                        </div>
                        <div class="modal-body">
                            <div class="csv-import-header">
                                <div class="csv-import-subtitle">Pesquise etiquetas existentes, selecione várias ou use + para criar uma nova. Esta etapa é opcional.</div>
                            </div>
                            <div class="csv-import-etiquetas-wrap">
                                <div class="csv-import-etiquetas-input-row">
                                    <input type="text" id="pullWhatsAppEtiquetaInput" class="form-input" placeholder="Digite para pesquisar etiquetas..." oninput="renderPullWhatsAppEtiquetaResults()">
                                    <button type="button" class="btn" id="pullWhatsAppCreateEtiquetaBtn" onclick="createPullWhatsAppEtiquetaFromInput()" title="Criar etiqueta">+</button>
                                </div>
                                <div id="pullWhatsAppEtiquetasResults" class="csv-import-etiquetas-results" onclick="togglePullWhatsAppEtiqueta(event)"></div>
                                <div id="pullWhatsAppEtiquetasSelected" class="csv-import-etiquetas-selected"></div>
                            </div>
                            <div class="sync-groups-message" id="pullWhatsAppEtiquetasMessage" style="margin-top:12px;"></div>
                        </div>
                        <div class="modal-footer">
                            <button type="button" class="btn btn-secondary" onclick="closePullWhatsAppEtiquetasModal()">Voltar</button>
                            <button type="button" class="btn" id="pullWhatsAppConfirmSaveBtn" onclick="saveSelectedWhatsAppContacts()">Salvar contatos</button>
                        </div>
                    </div>
                </div>
                <div class="modal-overlay" id="pullWhatsAppProgressModal" style="z-index:10110;">
                    <div class="modal-box" onclick="event.stopPropagation()" style="max-width:520px;">
                        <div class="modal-header"><h2 class="modal-title">Importando contatos</h2></div>
                        <div class="modal-body">
                            <div class="csv-import-progress-title">Importando...</div>
                            <div class="csv-import-progress-subtitle" id="pullWhatsAppProgressSubtitle">Preparando contatos...</div>
                            <div class="csv-import-progress-track"><div class="csv-import-progress-bar" id="pullWhatsAppProgressBar"></div></div>
                            <div class="csv-import-progress-text" id="pullWhatsAppProgressText">0%</div>
                            <div class="sync-groups-message" id="pullWhatsAppProgressMessage" style="margin-top:12px;"></div>
                        </div>
                        <div class="modal-footer" style="justify-content:flex-end;">
                            <button type="button" class="btn btn-secondary" id="pullWhatsAppProgressCloseBtn" style="display:none;" onclick="closePullWhatsAppProgressModal()">Fechar</button>
                        </div>
                    </div>
                </div>
                <div class="modal-overlay" id="csvImportModal" style="z-index:10100;">
                    <div class="modal-box" onclick="event.stopPropagation()" style="max-width:920px;">
                        <div class="modal-header">
                            <h2 class="modal-title">Mapear colunas do CSV</h2>
                            <button type="button" class="modal-close" onclick="closeCsvImportModal()" aria-label="Fechar">×</button>
                        </div>
                        <div class="modal-body">
                            <div id="csvImportStep1" class="csv-import-step active">
                                <div class="csv-import-header">
                                    <div class="csv-import-title">Mapeamento inteligente de colunas</div>
                                    <div class="csv-import-subtitle">Defina como cada coluna do CSV deve ser salva no sistema. Para importar, e necessario mapear ao menos uma coluna como Telefone.</div>
                                </div>
                                <div class="csv-import-stats" id="csvImportStats">
                                    <span class="csv-import-stat-chip" id="csvImportStatsColumns">0 colunas no CSV</span>
                                    <span class="csv-import-stat-chip warn" id="csvImportStatsPhone">Telefone não mapeado</span>
                                    <span class="csv-import-stat-chip" id="csvImportStatsMapped">0 colunas mapeadas</span>
                                </div>
                                <div class="csv-import-section-title"><span>Previa dos dados</span></div>
                                <div id="csvImportPreviewWrap" class="csv-import-preview"></div>
                                <div class="csv-import-section-title"><span>Mapeamento de campos</span></div>
                                <div id="csvImportMappingGrid" class="csv-import-mapping-grid"></div>
                            </div>
                            <div id="csvImportStep2" class="csv-import-step">
                                <div class="csv-import-header">
                                    <div class="csv-import-title">Adicionar etiqueta em contatos</div>
                                    <div class="csv-import-subtitle">Pesquise etiquetas existentes, selecione varias e use + para criar uma nova com o texto digitado.</div>
                                </div>
                                <div class="csv-import-etiquetas-wrap">
                                    <div class="csv-import-etiquetas-input-row">
                                        <input type="text" id="csvImportEtiquetaInput" class="form-input" placeholder="Digite para pesquisar etiquetas...">
                                        <button type="button" class="btn" id="csvImportCreateEtiquetaBtn" title="Criar etiqueta">+</button>
                                    </div>
                                    <div id="csvImportEtiquetasResults" class="csv-import-etiquetas-results"></div>
                                    <div id="csvImportEtiquetasSelected" class="csv-import-etiquetas-selected"></div>
                                </div>
                            </div>
                            <div class="sync-groups-message" id="csvImportMessage" style="margin-top:12px;"></div>
                        </div>
                        <div class="modal-footer">
                            <span id="csvImportFooterWarning" class="csv-import-footer-warning">Mapeie o Telefone para continuar</span>
                            <button type="button" class="btn btn-secondary" onclick="closeCsvImportModal()">Cancelar</button>
                            <button type="button" class="btn btn-secondary" id="csvImportBackBtn" onclick="goCsvImportToStep1()" style="display:none;">Voltar</button>
                            <button type="button" class="btn" id="csvImportContinueBtn" onclick="goCsvImportToStep2()">Continuar</button>
                            <button type="button" class="btn" id="csvImportConfirmBtn" onclick="importCsvContactsWithEtiquetas()" style="display:none;">Importar contatos</button>
                        </div>
                    </div>
                </div>

                <div class="modal-overlay" id="csvImportProgressModal" style="z-index:10110;">
                    <div class="modal-box" onclick="event.stopPropagation()" style="max-width:520px;">
                        <div class="modal-header">
                            <h2 class="modal-title">Importando contatos</h2>
                        </div>
                        <div class="modal-body">
                            <div class="csv-import-progress-title">Importando...</div>
                            <div class="csv-import-progress-subtitle" id="csvImportProgressSubtitle">Processando sua planilha.</div>
                            <div class="csv-import-progress-track">
                                <div class="csv-import-progress-bar" id="csvImportProgressBar"></div>
                            </div>
                            <div class="csv-import-progress-text" id="csvImportProgressText">0%</div>
                            <div class="sync-groups-message" id="csvImportProgressMessage" style="margin-top:12px;"></div>
                        </div>
                        <div class="modal-footer" style="display:flex;gap:10px;justify-content:flex-end;flex-wrap:wrap;">
                            <button type="button" class="btn btn-secondary" id="csvImportProgressCancelBtn" onclick="requestCsvImportCancel()">Cancelar</button>
                            <button type="button" class="btn btn-secondary" id="csvImportProgressCloseBtn" style="display:none;" onclick="closeCsvImportProgressModal()">Fechar</button>
                        </div>
                    </div>
                </div>

                <!-- Content with lateral filters -->
                <div class="content-with-lateral">
                    <aside class="filters-sidebar">
                        <div class="filter-card">
                            <div class="filter-card-title">
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>
                                Data de criação
                            </div>
                            <div class="filter-date-row">
                                <label class="filter-date-label">A partir de:</label>
                                <div class="filter-date-wrap">
                                    <svg class="calendar-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>
                                    <input type="text" id="dateFrom" class="filter-date-input" placeholder="dd/mm/aaaa" maxlength="10" oninput="formatDateInput(this)" onchange="applyFilters()">
                                </div>
                            </div>
                            <div class="filter-date-row">
                                <label class="filter-date-label">Até:</label>
                                <div class="filter-date-wrap">
                                    <svg class="calendar-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>
                                    <input type="text" id="dateTo" class="filter-date-input" placeholder="dd/mm/aaaa" maxlength="10" oninput="formatDateInput(this)" onchange="applyFilters()">
                                </div>
                            </div>
                        </div>
                        <div class="filter-card filter-card-etiquetas" id="etiquetasFilterCard">
                            <div class="filter-card-title">
                                <span style="display:flex;align-items:center;gap:8px;"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="16" height="16"><path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"></path><line x1="7" y1="7" x2="7.01" y2="7"></line></svg>Etiquetas</span>
                                <button type="button" class="etiqueta-add-btn" onclick="openCreateEtiquetaModal()" title="Criar etiqueta"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg></button>
                            </div>
                            <div class="etiquetas-lateral-list" id="etiquetasLateralList"></div>
                        </div>
                        <div class="filter-card">
                            <div class="filter-card-title">
                                <span style="display:flex;align-items:center;gap:8px;">
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="16" height="16">
                                        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
                                        <circle cx="9" cy="7" r="4"></circle>
                                        <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
                                        <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
                                    </svg>
                                    Tipo
                                </span>
                            </div>
                            <div class="tipo-filter-tags">
                                <span class="tipo-filter-tag active" id="tipoContatoFilterTag" onclick="toggleTipoFilter('contato')">Contato</span>
                                <span class="tipo-filter-tag active" id="tipoGrupoFilterTag" onclick="toggleTipoFilter('grupo')">Grupo</span>
                            </div>
                        </div>
                        <div class="filter-card">
                            <div class="filter-card-title">
                                <span style="display:flex;align-items:center;gap:8px;">
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="16" height="16"><rect x="3" y="3" width="7" height="7" rx="1"></rect><rect x="14" y="3" width="7" height="7" rx="1"></rect><rect x="3" y="14" width="7" height="7" rx="1"></rect><rect x="14" y="14" width="7" height="7" rx="1"></rect></svg>
                                    CRM
                                </span>
                            </div>
                            <label class="filter-date-label" for="crmQuadroFilter">Quadro</label>
                            <select id="crmQuadroFilter" class="filter-crm-select" onchange="onCrmQuadroFilterChange()">
                                <option value="">Todos os quadros</option>
                            </select>
                            <div id="crmEtapaFilterWrap" class="crm-etapa-filter-wrap" style="display:none;">
                                <label class="filter-date-label" for="crmEtapaFilter">Etapa</label>
                                <select id="crmEtapaFilter" class="filter-crm-select" onchange="applyFilters()">
                                    <option value="">Todas as etapas</option>
                                </select>
                            </div>
                        </div>
                    </aside>
                    <input type="hidden" id="etiquetaFilter" :value.attr="''">
                    <div class="contacts-main">
                        <div class="top-bar">
                            <span class="total-count" id="totalCount">Mostrando 0 contatos</span>
                            <div id="contactsBulkBar" class="contacts-bulk-bar" aria-live="polite">
                                <div class="contacts-bulk-summary">
                                    <span id="contactsBulkCount" class="contacts-bulk-count"></span>
                                    <button type="button" class="contacts-bulk-link-all" id="contactsBulkSelectAllFilteredBtn" title="Selecionar todos os contatos que aparecem com os filtros atuais" onclick="contactsSelectAllFiltered(event)">Selecionar todos</button>
                                </div>
                                <div class="contacts-bulk-dropdown-wrap">
                                    <button type="button" class="contacts-bulk-actions-btn" id="contactsBulkActionsBtn" onclick="event.stopPropagation(); toggleContactsBulkMenu(event);">
                                        Ações em massa
                                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><polyline points="6 9 12 15 18 9"></polyline></svg>
                                    </button>
                                    <div id="contactsBulkMenu" class="contacts-bulk-menu" role="menu">
                                        <button type="button" role="menuitem" onclick="contactsBulkMenuAction('addEtiqueta')">Adicionar etiqueta</button>
                                        <button type="button" role="menuitem" onclick="contactsBulkMenuAction('removeEtiqueta')">Remover etiqueta</button>
                                        <button type="button" role="menuitem" onclick="contactsBulkMenuAction('clearCampo')">Limpar campo personalizado</button>
                                        <button type="button" role="menuitem" onclick="contactsBulkMenuAction('addCampo')">Adicionar campo personalizado</button>
                                        <button type="button" role="menuitem" onclick="contactsBulkMenuAction('deleteContacts')">Excluir contato</button>
                                        <button type="button" role="menuitem" onclick="contactsBulkMenuAction('removeCrm')">Remover do CRM</button>
                                        <button type="button" role="menuitem" onclick="contactsBulkMenuAction('linkCrm')">Vincular em CRM</button>
                                        <button type="button" role="menuitem" onclick="contactsBulkMenuAction('export')">Exportar</button>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div class="contacts-table-container">
                            <table class="contacts-table">
                                <thead>
                                    <tr>
                                        <th class="contacts-th-checkbox">
                                            <input type="checkbox" class="contacts-row-checkbox" id="contactsSelectAllPage" title="Marca todos desta página; desmarcar limpa toda a seleção" aria-label="Selecionar todos os contatos desta página ou limpar toda a seleção" onclick="event.stopPropagation();" onchange="onContactsSelectAllPageChange(event)">
                                        </th>
                                        <th style="width: 26%;">Nome / Telefone</th>
                                        <th style="width: 12%;">Tipo</th>
                                        <th style="width: 30%;">Etiquetas</th>
                                        <th style="width: 14%;">Criado em</th>
                                        <th style="width: 10%;"></th>
                                    </tr>
                                </thead>
                                <tbody id="contactsTableBody"></tbody>
                            </table>
                        </div>
                        <div id="contactsPagination"></div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>
