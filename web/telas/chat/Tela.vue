<script setup>
import AppSidebar from '@/componentes/AppSidebar.vue';
import MenuMobile from '@/componentes/MenuMobile.vue';
</script>

<template>
    <MenuMobile />

    <div class="app-layout">
        <!-- Sidebar -->
        <AppSidebar ativo="chat" ativo-navega sidebar-id="sidebar" />

        <!-- Chat Container -->
        <div class="chat-container">
            <!-- Conversations List (design gemini.html) -->
            <div class="conversations-list show" id="conversationsList">
                <div class="conversations-panel">
                    <div class="conversations-header">
                        <h2 class="conversations-title">Conversas</h2>
                        <div class="conversations-header-actions">
                            <button type="button" class="conversations-new-chat-btn" id="conversationsNewChatBtn" title="Nova conversa" aria-label="Nova conversa" onclick="window.openNewConversationModal()">
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path><line x1="12" y1="8" x2="12" y2="14"></line><line x1="9" y1="11" x2="15" y2="11"></line></svg>
                            </button>
                            <button type="button" class="conversations-sound-toggle-btn" id="conversationsSoundToggleBtn" title="Som de notificação" aria-label="Ativar/desativar som de notificação" aria-pressed="true" onclick="window.toggleNotificationSound()">
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon><path d="M15.54 8.46a5 5 0 0 1 0 7.07"></path><path d="M19.07 4.93a10 10 0 0 1 0 14.14"></path></svg>
                            </button>
                            <button type="button" class="conversations-filter-btn" id="conversationsFilterToggleBtn" title="Filtros" aria-expanded="false" aria-controls="conversationsFiltersPanel" onclick="window.toggleConversationsFiltersPanel(event)">
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"></polygon></svg>
                            </button>
                        </div>
                    </div>
                    <div class="conversations-search-wrap">
                        <span class="conversations-search-icon">
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
                        </span>
                        <input type="text" class="conversations-search-input" placeholder="Buscar conversas..." id="searchInput">
                    </div>
                    <div id="conversationsFiltersPanel" class="conversations-filters-panel" role="region" aria-label="Filtros de conversas">
                        <div class="conversations-filters-inner">
                            <div class="chat-filter-nao-lidas-wrap">
                                <label class="chat-filter-nao-lidas-label">
                                    <input type="checkbox" id="chatFilterSomenteNaoLidas" class="chat-filter-nao-lidas-cb">
                                    Somente não lidas
                                </label>
                                <label class="chat-filter-nao-lidas-label">
                                    <input type="checkbox" id="chatFilterUltimaMensagemCliente" class="chat-filter-ultima-mensagem-cliente-cb">
                                    Última mensagem é do cliente
                                </label>
                            </div>
                            <div class="chat-filter-accordion" id="chatFilterAccordionConexao" data-chat-filter-section="conexao">
                                <button type="button" class="chat-filter-accordion-toggle" id="chatFilterAccordionBtnConexao" aria-expanded="false" aria-controls="chatFilterAccordionBodyConexao" onclick="window.toggleChatFilterAccordion('conexao')">
                                    <span class="chat-filter-accordion-label-wrap">
                                        <span class="chat-filter-accordion-title">Conexão</span>
                                        <span class="chat-filter-accordion-summary" id="chatFilterSummaryConexao"></span>
                                    </span>
                                    <svg class="chat-filter-accordion-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M6 9l6 6 6-6"></path></svg>
                                </button>
                                <div class="chat-filter-accordion-body" id="chatFilterAccordionBodyConexao" hidden>
                                    <div id="chatFilterConexoesSearchWrap" class="chat-filter-etiquetas-search-wrap" hidden>
                                        <input type="text" id="chatFilterConexoesSearch" class="chat-filter-tag-search-input" placeholder="Buscar conexão por nome..." autocomplete="off" aria-label="Buscar conexão por nome">
                                    </div>
                                    <div id="conexaoFilterList" class="chat-filter-checkboxes chat-filter-scroll-5"><span class="chat-filter-hint">Carregando conexões…</span></div>
                                </div>
                            </div>
                            <div class="chat-filter-accordion" id="chatFilterAccordionSetor" data-chat-filter-section="setor">
                                <button type="button" class="chat-filter-accordion-toggle" id="chatFilterAccordionBtnSetor" aria-expanded="false" aria-controls="chatFilterAccordionBodySetor" onclick="window.toggleChatFilterAccordion('setor')">
                                    <span class="chat-filter-accordion-label-wrap">
                                        <span class="chat-filter-accordion-title">Setor</span>
                                        <span class="chat-filter-accordion-summary" id="chatFilterSummarySetor"></span>
                                    </span>
                                    <svg class="chat-filter-accordion-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M6 9l6 6 6-6"></path></svg>
                                </button>
                                <div class="chat-filter-accordion-body" id="chatFilterAccordionBodySetor" hidden>
                                    <div id="chatFilterSetoresSearchWrap" class="chat-filter-etiquetas-search-wrap" hidden>
                                        <input type="text" id="chatFilterSetoresSearch" class="chat-filter-tag-search-input" placeholder="Buscar setor por nome..." autocomplete="off" aria-label="Buscar setor por nome">
                                    </div>
                                    <div id="setorFilterList" class="chat-filter-checkboxes chat-filter-scroll-5"><span class="chat-filter-hint">Carregando setores…</span></div>
                                </div>
                            </div>
                            <div class="chat-filter-accordion" id="chatFilterAccordionEtiquetas" data-chat-filter-section="etiquetas">
                                <button type="button" class="chat-filter-accordion-toggle" id="chatFilterAccordionBtnEtiquetas" aria-expanded="false" aria-controls="chatFilterAccordionBodyEtiquetas" onclick="window.toggleChatFilterAccordion('etiquetas')">
                                    <span class="chat-filter-accordion-label-wrap">
                                        <span class="chat-filter-accordion-title">Etiquetas</span>
                                        <span class="chat-filter-accordion-summary" id="chatFilterSummaryEtiquetas"></span>
                                    </span>
                                    <svg class="chat-filter-accordion-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M6 9l6 6 6-6"></path></svg>
                                </button>
                                <div class="chat-filter-accordion-body" id="chatFilterAccordionBodyEtiquetas" hidden>
                                    <div class="chat-filter-etiqueta-mode">
                                        <label><input type="radio" name="chatEtiquetaMode" :value.attr="'or'" :checked.attr="''"> Qualquer (OU)</label>
                                        <label><input type="radio" name="chatEtiquetaMode" :value.attr="'and'"> Todas (E)</label>
                                    </div>
                                    <div id="chatFilterEtiquetasSearchWrap" class="chat-filter-etiquetas-search-wrap" hidden>
                                        <input type="text" id="chatFilterEtiquetasSearch" class="chat-filter-tag-search-input" placeholder="Buscar etiqueta por nome..." autocomplete="off" aria-label="Buscar etiqueta por nome">
                                    </div>
                                    <div id="chatFilterEtiquetasList" class="chat-filter-checkboxes chat-filter-scroll-5"><span class="chat-filter-hint">Abra esta seção para carregar etiquetas</span></div>
                                </div>
                            </div>
                            <div class="chat-filter-accordion" id="chatFilterAccordionCrm" data-chat-filter-section="crm">
                                <button type="button" class="chat-filter-accordion-toggle" id="chatFilterAccordionBtnCrm" aria-expanded="false" aria-controls="chatFilterAccordionBodyCrm" onclick="window.toggleChatFilterAccordion('crm')">
                                    <span class="chat-filter-accordion-label-wrap">
                                        <span class="chat-filter-accordion-title">CRM</span>
                                        <span class="chat-filter-accordion-summary" id="chatFilterSummaryCrm"></span>
                                    </span>
                                    <svg class="chat-filter-accordion-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M6 9l6 6 6-6"></path></svg>
                                </button>
                                <div class="chat-filter-accordion-body" id="chatFilterAccordionBodyCrm" hidden>
                                    <div id="chatFilterQuadroPickerWrap">
                                        <div class="chat-filter-field-label">Quadro</div>
                                        <div id="chatFilterQuadroPickerList" class="chat-filter-checkboxes chat-filter-scroll-5"><span class="chat-filter-hint">Carregando quadros…</span></div>
                                    </div>
                                    <div id="chatFilterCrmQuadroChosenBar" class="chat-filter-crm-chosen-bar" hidden>
                                        <span class="chat-filter-quadro-name" id="chatFilterCrmQuadroChosenLabel"></span>
                                        <button type="button" class="chat-filter-crm-change-quadro-btn" id="chatFilterCrmChangeQuadroBtn" title="Alterar quadro" aria-label="Alterar quadro">
                                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 20h9"></path><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"></path></svg>
                                        </button>
                                    </div>
                                    <div id="chatFilterEtapasSection" hidden>
                                        <div id="chatFilterEtapasPickerWrap" class="chat-filter-crm-etapas-picker-wrap">
                                            <div class="chat-filter-field-label">Etapas</div>
                                            <div id="chatFilterEtapasList" class="chat-filter-checkboxes chat-filter-scroll-5"><span class="chat-filter-hint">Selecione um quadro</span></div>
                                        </div>
                                        <div id="chatFilterCrmEtapasChosenBar" class="chat-filter-crm-chosen-bar" hidden>
                                            <span class="chat-filter-quadro-name" id="chatFilterCrmEtapasChosenLabel"></span>
                                            <button type="button" class="chat-filter-crm-change-quadro-btn" id="chatFilterCrmChangeEtapasBtn" title="Alterar etapas" aria-label="Alterar etapas">
                                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 20h9"></path><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"></path></svg>
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div class="conversations-status-filters">
                        <button type="button" class="status-filter-btn active" data-status="aberto" onclick="window.setConversationsStatusFilter('aberto')"><span class="status-label">Aberto</span><span class="status-count" data-status="aberto">—</span></button>
                        <button type="button" class="status-filter-btn" data-status="aguardando" onclick="window.setConversationsStatusFilter('aguardando')"><span class="status-label">Aguardando</span><span class="status-count" data-status="aguardando">—</span></button>
                        <button type="button" class="status-filter-btn" data-status="fechado" onclick="window.setConversationsStatusFilter('fechado')"><span class="status-label">Fechado</span><span class="status-count" data-status="fechado">—</span></button>
                        <button type="button" class="status-filter-btn" data-status="agente-ia" onclick="window.setConversationsStatusFilter('agente-ia')"><span class="status-label">IA</span><span class="status-count" data-status="agente-ia">—</span></button>
                    </div>
                </div>
                <div class="conversations-scroll" id="conversationsScroll">
                    <div class="conversations-skeleton" id="conversationsLoading" style="display: none;">
                        <div class="skeleton-conv-row">
                            <div class="skeleton-conv-avatar"></div>
                            <div class="skeleton-conv-info">
                                <div class="skeleton-conv-name"></div>
                                <div class="skeleton-conv-preview"></div>
                    </div>
                            <div class="skeleton-conv-time"></div>
                        </div>
                        <div class="skeleton-conv-row">
                            <div class="skeleton-conv-avatar"></div>
                            <div class="skeleton-conv-info">
                                <div class="skeleton-conv-name"></div>
                                <div class="skeleton-conv-preview"></div>
                            </div>
                            <div class="skeleton-conv-time"></div>
                        </div>
                        <div class="skeleton-conv-row">
                            <div class="skeleton-conv-avatar"></div>
                            <div class="skeleton-conv-info">
                                <div class="skeleton-conv-name"></div>
                                <div class="skeleton-conv-preview"></div>
                            </div>
                            <div class="skeleton-conv-time"></div>
                        </div>
                        <div class="skeleton-conv-row">
                            <div class="skeleton-conv-avatar"></div>
                            <div class="skeleton-conv-info">
                                <div class="skeleton-conv-name"></div>
                                <div class="skeleton-conv-preview"></div>
                            </div>
                            <div class="skeleton-conv-time"></div>
                        </div>
                        <div class="skeleton-conv-row">
                            <div class="skeleton-conv-avatar"></div>
                            <div class="skeleton-conv-info">
                                <div class="skeleton-conv-name"></div>
                                <div class="skeleton-conv-preview"></div>
                            </div>
                            <div class="skeleton-conv-time"></div>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Chat Area -->
            <div class="chat-area" id="chatArea">
                <div class="chat-empty" id="chatEmpty">
                    <img src="__HUB_LOGO_URL__" alt="__HUB_NOME__" class="chat-empty-logo">
                </div>
            </div>
            <div class="chat-switch-loading" id="chatSwitchLoading" hidden>
                <div class="chat-switch-loading-box">
                    <span class="new-conv-loading-spinner" aria-hidden="true"></span>
                    <span class="chat-switch-loading-text" id="chatSwitchLoadingText">Carregando conversa...</span>
                </div>
            </div>
        </div>
    </div>

    <!-- Popup vermelho de confirmação de exclusão de conversa -->
    <div class="delete-confirm-overlay" id="deleteConfirmOverlay" onclick="if(event.target===this) window.closeDeleteConfirmPopup()">
        <div class="delete-confirm-popup" onclick="event.stopPropagation()">
            <div class="delete-confirm-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 6h18M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path><line x1="10" y1="11" x2="10" y2="17"></line><line x1="14" y1="11" x2="14" y2="17"></line></svg>
            </div>
            <h3 class="delete-confirm-title">Excluir conversa?</h3>
            <p class="delete-confirm-text">Tem certeza que deseja excluir esta conversa? Todas as mensagens serão removidas e esta ação não pode ser desfeita.</p>
            <div class="delete-confirm-actions">
                <button type="button" class="delete-confirm-btn delete-confirm-cancel" onclick="window.closeDeleteConfirmPopup()">Cancelar</button>
                <button type="button" class="delete-confirm-btn delete-confirm-excluir" onclick="window.confirmDeleteConversation()">Excluir</button>
            </div>
        </div>
    </div>

    <!-- Modal campos personalizados (detalhes do contato no chat) -->
    <div class="chat-cf-modal-overlay" id="chatCampoValorModalOverlay" onclick="if(event.target===this) window.closeChatCampoValorModal()">
        <div class="chat-cf-modal-box" onclick="event.stopPropagation()">
            <div class="chat-cf-modal-head">
                <h3 class="chat-cf-modal-title" id="chatCampoValorModalTitle">Atribuir campo</h3>
                <button type="button" class="chat-cf-modal-close" onclick="window.closeChatCampoValorModal()" aria-label="Fechar">×</button>
            </div>
            <div class="chat-cf-modal-body">
                <label class="chat-cf-label" for="chatCampoValorSelect">Campo</label>
                <select id="chatCampoValorSelect" class="chat-cf-select" onchange="window.onChatCampoValorSelectChange()"></select>
                <div id="chatCampoValorDynamicWrap">
                    <label class="chat-cf-label" for="chatCampoValorInputText">Valor</label>
                    <div id="chatCampoValorDynamicMount">
                        <input type="text" id="chatCampoValorInputText" class="chat-cf-input" placeholder="Digite o valor">
                    </div>
                </div>
            </div>
            <div class="chat-cf-modal-foot">
                <button type="button" class="chat-cf-btn chat-cf-btn-secondary" onclick="window.closeChatCampoValorModal()">Cancelar</button>
                <button type="button" class="chat-cf-btn chat-cf-btn-primary" id="chatCampoValorSaveBtn" onclick="window.saveChatCampoValorModal()">Salvar</button>
            </div>
        </div>
    </div>

    <!-- Modal adicionar card CRM (detalhes do contato no chat) -->
    <div class="chat-cf-modal-overlay" id="contactDetailsCrmAddModalOverlay" onclick="if(event.target===this) window.closeContactDetailsCrmAddModal()">
        <div class="chat-cf-modal-box chat-cf-modal-box--scroll" onclick="event.stopPropagation()">
            <div class="chat-cf-modal-head">
                <h3 class="chat-cf-modal-title">Adicionar ao CRM</h3>
                <button type="button" class="chat-cf-modal-close" onclick="window.closeContactDetailsCrmAddModal()" aria-label="Fechar">×</button>
            </div>
            <div class="chat-cf-modal-body">
                <p class="chat-crm-add-contact-hint" id="contactDetailsCrmAddContactHint">Contato</p>
                <label class="chat-cf-label" for="contactDetailsCrmAddQuadroSelect">Quadro</label>
                <select id="contactDetailsCrmAddQuadroSelect" class="chat-cf-select" onchange="window.onContactDetailsCrmAddQuadroChange()"></select>
                <label class="chat-cf-label" for="contactDetailsCrmAddEtapaSelect">Etapa</label>
                <select id="contactDetailsCrmAddEtapaSelect" class="chat-cf-select"></select>
                <label class="chat-cf-label" for="contactDetailsCrmAddNomeInput">Nome do card</label>
                <input type="text" id="contactDetailsCrmAddNomeInput" class="chat-cf-input" placeholder="Nome exibido no card" autocomplete="off">
                <label class="chat-cf-label" for="contactDetailsCrmAddValorInput">Valor</label>
                <input type="text" id="contactDetailsCrmAddValorInput" class="chat-cf-input" placeholder="R$ 0,00" inputmode="decimal" autocomplete="off">
                <label class="chat-cf-label" for="contactDetailsCrmAddObsInput">Descrição / observações</label>
                <textarea id="contactDetailsCrmAddObsInput" class="chat-cf-textarea" rows="3" placeholder="Detalhes sobre este negócio..."></textarea>
                <label class="chat-cf-label">Tarefas</label>
                <div class="chat-crm-tarefas-wrap">
                    <div id="contactDetailsCrmAddTarefasList" class="chat-crm-tarefas-list"></div>
                    <button type="button" class="chat-crm-add-tarefa-btn" onclick="window.chatCrmAddTarefaRow()">+ Adicionar tarefa</button>
                </div>
            </div>
            <div class="chat-cf-modal-foot">
                <button type="button" class="chat-cf-btn chat-cf-btn-secondary" onclick="window.closeContactDetailsCrmAddModal()">Cancelar</button>
                <button type="button" class="chat-cf-btn chat-cf-btn-primary" id="contactDetailsCrmAddSaveBtn" onclick="window.saveContactDetailsCrmAddModal()">Criar card</button>
            </div>
        </div>
    </div>

    <!-- Modal enviar evento ao pixel da Meta (detalhes do contato no chat) -->
    <div class="chat-cf-modal-overlay" id="pixelEventoModalOverlay" onclick="if(event.target===this) window.closePixelEventoModal()">
        <div class="chat-cf-modal-box" onclick="event.stopPropagation()">
            <div class="chat-cf-modal-head">
                <h3 class="chat-cf-modal-title">Enviar evento para o pixel</h3>
                <button type="button" class="chat-cf-modal-close" onclick="window.closePixelEventoModal()" aria-label="Fechar">×</button>
            </div>
            <div class="chat-cf-modal-body">
                <p class="chat-crm-add-contact-hint" id="pixelEventoContatoHint">Contato</p>
                <label class="chat-cf-label" for="pixelEventoSelect">Evento</label>
                <select id="pixelEventoSelect" class="chat-cf-select"></select>
                <label class="chat-cf-label" for="pixelEventoValorInput" style="margin-top:12px;">Valor (opcional)</label>
                <input type="text" id="pixelEventoValorInput" class="chat-cf-input" placeholder="R$ 0,00" inputmode="decimal" autocomplete="off">
            </div>
            <div class="chat-cf-modal-foot">
                <button type="button" class="chat-cf-btn chat-cf-btn-secondary" onclick="window.closePixelEventoModal()">Cancelar</button>
                <button type="button" class="chat-cf-btn chat-cf-btn-primary" id="pixelEventoEnviarBtn" onclick="window.enviarPixelEventoModal()">Enviar evento</button>
            </div>
        </div>
    </div>

    <!-- Modal editar CRM/etapa (detalhes do contato no chat) -->
    <div class="chat-cf-modal-overlay" id="contactDetailsCrmEditModalOverlay" onclick="if(event.target===this) window.closeContactDetailsCrmEditModal()">
        <div class="chat-cf-modal-box" onclick="event.stopPropagation()">
            <div class="chat-cf-modal-head">
                <h3 class="chat-cf-modal-title">Editar CRM e etapa</h3>
                <button type="button" class="chat-cf-modal-close" onclick="window.closeContactDetailsCrmEditModal()" aria-label="Fechar">×</button>
            </div>
            <div class="chat-cf-modal-body">
                <label class="chat-cf-label" for="contactDetailsCrmEditQuadroSelect">CRM</label>
                <select id="contactDetailsCrmEditQuadroSelect" class="chat-cf-select" onchange="window.onContactDetailsCrmEditQuadroChange()"></select>
                <label class="chat-cf-label" for="contactDetailsCrmEditEtapaSelect" style="margin-top:12px;">Etapa</label>
                <select id="contactDetailsCrmEditEtapaSelect" class="chat-cf-select"></select>
            </div>
            <div class="chat-cf-modal-foot">
                <button type="button" class="chat-cf-btn chat-cf-btn-secondary" onclick="window.closeContactDetailsCrmEditModal()">Cancelar</button>
                <button type="button" class="chat-cf-btn chat-cf-btn-primary" id="contactDetailsCrmEditSaveBtn" onclick="window.saveContactDetailsCrmEditModal()">Salvar</button>
            </div>
        </div>
    </div>

    <!-- Preview de Mídia Overlay -->
    <div class="media-preview-overlay" id="mediaPreviewOverlay">
        <div class="media-preview-container">
            <div class="media-preview-header">
                <div class="media-preview-title" id="mediaPreviewTitle">Enviar arquivo</div>
                <button class="media-preview-close" onclick="closeMediaPreview()" title="Fechar">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <line x1="18" y1="6" x2="6" y2="18"></line>
                        <line x1="6" y1="6" x2="18" y2="18"></line>
                    </svg>
                </button>
                </div>
            <div class="media-preview-content" id="mediaPreviewContent">
                <!-- Conteúdo dinâmico: imagem, vídeo ou documento -->
            </div>
            <div class="media-preview-caption-wrap">
                <label for="mediaPreviewCaption">Legenda (opcional)</label>
                <textarea class="media-preview-caption-input" id="mediaPreviewCaption" placeholder="Digite uma legenda para a mensagem..." rows="2"></textarea>
            </div>
            <div class="media-preview-actions">
                <button class="media-preview-btn media-preview-btn-cancel" onclick="closeMediaPreview()">Cancelar</button>
                <button class="media-preview-btn media-preview-btn-send" id="mediaPreviewSendBtn" onclick="confirmSendMedia()">Enviar</button>
            </div>
        </div>
    </div>

    <!-- Nova conversa: contato existente ou novo número -->
    <div class="modal-overlay save-contact-modal-overlay" id="newConversationModal" onclick="if(event.target === this &amp;&amp; !this.classList.contains('new-conv-submitting')) closeNewConversationModal()">
        <div class="modal-box" onclick="event.stopPropagation()">
            <div class="new-conv-loading-overlay" id="newConvLoadingOverlay" hidden>
                <div class="new-conv-loading-box">
                    <span class="new-conv-loading-spinner" aria-hidden="true"></span>
                    <span class="new-conv-loading-text" id="newConvLoadingText">Carregando...</span>
                </div>
            </div>
            <div class="modal-header">
                <h2 class="modal-title">Nova conversa</h2>
                <button type="button" class="modal-close" onclick="closeNewConversationModal()" aria-label="Fechar" title="Fechar">×</button>
            </div>
            <div class="modal-body">
                <div class="form-group">
                    <label class="form-label" for="newConvConexaoSelect">Conexão WhatsApp</label>
                    <select id="newConvConexaoSelect" class="form-select" required></select>
                </div>
                <div class="new-conv-mode-tabs" role="tablist">
                    <button type="button" class="new-conv-tab active" data-mode="existing" onclick="window.setNewConversationMode('existing')">Contato salvo</button>
                    <button type="button" class="new-conv-tab" data-mode="new" onclick="window.setNewConversationMode('new')">Novo número</button>
                </div>
                <div id="newConvPanelExisting">
                    <div class="form-group">
                        <label class="form-label" for="newConvContactSearch">Buscar contato</label>
                        <input type="text" id="newConvContactSearch" class="form-input" placeholder="Nome ou telefone..." autocomplete="off">
                    </div>
                    <div id="newConvContactsList" class="new-conv-contacts-list" role="listbox" aria-label="Lista de contatos"></div>
                    <p class="new-conv-selected-hint" id="newConvSelectedHint"></p>
                    <div class="modal-footer new-conv-modal-footer">
                        <button type="button" class="btn btn-secondary" onclick="closeNewConversationModal()">Cancelar</button>
                        <button type="button" class="btn" id="newConvSubmitExistingBtn" onclick="window.submitNewConversationExisting()">Abrir conversa</button>
                    </div>
                </div>
                <div id="newConvPanelNew" hidden>
                    <div class="form-group">
                        <label class="form-label" for="newConvNewNome">Nome <span class="required">*</span></label>
                        <input type="text" id="newConvNewNome" class="form-input" placeholder="Nome do contato" autocomplete="name">
                    </div>
                    <div class="form-group">
                        <label class="form-label" for="newConvNewTelefone">Telefone <span class="required">*</span></label>
                        <div class="new-conv-phone-row">
                            <select id="newConvNewDDI" class="form-select phone-ddi" aria-label="DDI">
                                <option value="55" :selected.attr="''">+55</option>
                                <option value="1">+1</option>
                                <option value="54">+54</option>
                                <option value="351">+351</option>
                                <option value="34">+34</option>
                                <option value="49">+49</option>
                                <option value="33">+33</option>
                                <option value="44">+44</option>
                                <option value="39">+39</option>
                                <option value="52">+52</option>
                                <option value="56">+56</option>
                                <option value="57">+57</option>
                                <option value="598">+598</option>
                                <option value="595">+595</option>
                            </select>
                            <input type="text" id="newConvNewTelefone" class="form-input phone-full" placeholder="DDD + número (só dígitos)" inputmode="numeric" autocomplete="tel-national">
                        </div>
                    </div>
                    <div class="modal-footer new-conv-modal-footer">
                        <button type="button" class="btn btn-secondary" onclick="closeNewConversationModal()">Cancelar</button>
                        <button type="button" class="btn" id="newConvSubmitNewBtn" onclick="window.submitNewConversationNew()">Criar e abrir</button>
                    </div>
                </div>
            </div>
        </div>
    </div>

    <!-- Modal confirmar exclusão da mensagem -->
    <div class="modal-overlay save-contact-modal-overlay" id="deleteMessageModal" onclick="if(event.target === this) closeDeleteMessageConfirm()">
        <div class="modal-box" onclick="event.stopPropagation()">
            <div class="modal-header">
                <h2 class="modal-title">Excluir mensagem</h2>
                <button type="button" class="modal-close" onclick="closeDeleteMessageConfirm()" aria-label="Fechar" title="Fechar">×</button>
            </div>
            <div class="modal-body">
                <input type="hidden" id="deleteMessageHiddenId" :value.attr="''">
                <p style="margin:0;color:inherit;opacity:0.9;line-height:1.45;">Excluir para todos? A mensagem será removida no WhatsApp para você e para o contato.</p>
                <div class="modal-footer delete-message-modal-footer">
                    <button type="button" class="btn btn-secondary" id="deleteMessageCancelBtn" onclick="closeDeleteMessageConfirm()">Cancelar</button>
                    <button type="button" class="btn" id="deleteMessageConfirmBtn" onclick="submitDeleteMessageForEveryone()" style="background:#c62828;">Excluir</button>
                </div>
            </div>
        </div>
    </div>

    <!-- Modal editar mensagem (texto) -->
    <div class="modal-overlay save-contact-modal-overlay" id="editMessageModal" onclick="if(event.target === this) closeEditMessageModal()">
        <div class="modal-box" onclick="event.stopPropagation()">
            <div class="modal-header">
                <h2 class="modal-title">Editar mensagem</h2>
                <button type="button" class="modal-close" onclick="closeEditMessageModal()" aria-label="Fechar" title="Fechar">×</button>
            </div>
            <div class="modal-body">
                <input type="hidden" id="editMessageHiddenId" :value.attr="''">
                <input type="hidden" id="editMessageEvolutionIdHidden" :value.attr="''">
                <div class="form-group">
                    <label class="form-label" for="editMessageTextInput">Texto</label>
                    <textarea id="editMessageTextInput" class="form-input" rows="5" placeholder="Digite o novo texto" style="min-height:120px;resize:vertical;"></textarea>
                </div>
                <div class="modal-footer">
                    <button type="button" class="btn btn-secondary" id="editMessageCancelBtn" onclick="closeEditMessageModal()">Cancelar</button>
                    <button type="button" class="btn" id="editMessageSaveBtn">Salvar</button>
                </div>
            </div>
        </div>
    </div>

    <!-- Modal encaminhar mensagem -->
    <div class="modal-overlay save-contact-modal-overlay" id="forwardMessageModal" onclick="if(event.target === this) closeForwardMessageModal()">
        <div class="modal-box forward-message-modal-box" onclick="event.stopPropagation()">
            <div class="modal-header">
                <h2 class="modal-title">Encaminhar mensagem</h2>
                <button type="button" class="modal-close" onclick="closeForwardMessageModal()" aria-label="Fechar" title="Fechar">×</button>
            </div>
            <div class="modal-body" style="display:flex;flex-direction:column;min-height:0;">
                <input type="text" id="forwardMessageSearch" class="form-input forward-message-search" placeholder="Buscar contatos..." autocomplete="off">
                <div id="forwardMessageList" class="forward-message-list" role="listbox" aria-label="Contatos para encaminhar"></div>
                <p class="forward-message-hint" id="forwardMessageHint">Selecione um ou mais contatos.</p>
                <div class="modal-footer">
                    <button type="button" class="btn btn-secondary" id="forwardMessageCancelBtn" onclick="closeForwardMessageModal()">Cancelar</button>
                    <button type="button" class="btn" id="forwardMessageConfirmBtn" disabled>Encaminhar</button>
                </div>
            </div>
        </div>
    </div>

    <!-- Modal de templates API Oficial (chat) -->
    <div class="modal-overlay save-contact-modal-overlay chat-template-modal-overlay" id="chatTemplateModal" onclick="if(event.target === this) closeChatTemplateModal()">
        <div class="modal-box" onclick="event.stopPropagation()">
            <div class="modal-header">
                <h2 class="modal-title">Enviar template</h2>
                <button type="button" class="modal-close" onclick="closeChatTemplateModal()" aria-label="Fechar" title="Fechar">×</button>
            </div>
            <div class="modal-body">
                <p style="margin: 0 0 12px; font-size: 0.85rem; opacity: 0.8;">Templates aprovados desta conexão:</p>
                <div class="chat-template-loading" id="chatTemplateLoading" style="display:none;">Carregando templates...</div>
                <div class="chat-template-empty" id="chatTemplateEmpty" style="display:none;">Nenhum template aprovado para esta conexão.</div>
                <div class="chat-template-list" id="chatTemplateList"></div>
            </div>
            <div class="modal-footer">
                <button type="button" class="btn btn-secondary" onclick="closeChatTemplateModal()">Cancelar</button>
                <button type="button" class="btn" id="chatTemplateSendBtn" disabled onclick="sendChatTemplate()">Enviar template</button>
            </div>
        </div>
    </div>

    <!-- Modal de botões interativos (UazAPI /send/menu) -->
    <div class="modal-overlay save-contact-modal-overlay chat-buttons-modal-overlay" id="chatButtonsModal" onclick="if(event.target === this) window.closeChatButtonsModal()">
        <div class="modal-box" onclick="event.stopPropagation()">
            <div class="modal-header">
                <h2 class="modal-title">Enviar botões</h2>
                <button type="button" class="modal-close" onclick="window.closeChatButtonsModal()" aria-label="Fechar" title="Fechar">×</button>
            </div>
            <div class="modal-body">
                <p class="chat-buttons-hint">Até 3 botões. Escolha o tipo: resposta (só o texto), link ou ligação.</p>
                <div class="form-group">
                    <label class="form-label" for="chatButtonsText">Texto da mensagem <span class="required">*</span></label>
                    <textarea id="chatButtonsText" class="form-input" rows="3" placeholder="Como podemos ajudar?" maxlength="1024"></textarea>
                </div>
                <div class="form-group">
                    <label class="form-label" for="chatButtonsFooter">Rodapé <span style="font-weight:400;opacity:.7">(opcional)</span></label>
                    <input type="text" id="chatButtonsFooter" class="form-input" placeholder="Escolha uma opção" maxlength="60">
                </div>
                <div class="form-group">
                    <label class="form-label" for="chatButtonsImage">URL da imagem <span style="font-weight:400;opacity:.7">(opcional)</span></label>
                    <input type="url" id="chatButtonsImage" class="form-input" placeholder="https://…">
                </div>
                <div class="form-group">
                    <div class="chat-buttons-section-head">
                        <label class="form-label">Botões <span class="required">*</span></label>
                        <span class="chat-buttons-count" id="chatButtonsCountLabel">0 / 3</span>
                    </div>
                    <div id="chatButtonsRows"></div>
                    <button type="button" class="btn btn-secondary chat-buttons-add-btn" id="chatButtonsAddBtn" onclick="window.addChatButtonRow()">+ Adicionar botão</button>
                </div>
            </div>
            <div class="modal-footer">
                <button type="button" class="btn btn-secondary" onclick="window.closeChatButtonsModal()">Cancelar</button>
                <button type="button" class="btn" id="chatButtonsSendBtn" onclick="window.sendChatButtonsMessage()">Enviar</button>
            </div>
        </div>
    </div>

    <!-- Modal de Salvar Contato (layout alinhado a contatos.html — addContactModal) -->
    <div class="modal-overlay save-contact-modal-overlay" id="saveContactModal" onclick="if(event.target === this) closeSaveContactModal()">
        <div class="modal-box" onclick="event.stopPropagation()">
            <div class="modal-header">
                <h2 class="modal-title" id="saveContactModalTitle">Editar contato</h2>
                <button type="button" class="modal-close" onclick="closeSaveContactModal()" aria-label="Fechar" title="Fechar">×</button>
            </div>
            <form id="saveContactForm" class="modal-body" onsubmit="saveContact(event)">
                <div class="form-group">
                    <label class="form-label" for="contactName">Nome</label>
                    <input type="text" id="contactName" name="contactName" class="form-input" placeholder="Nome do contato" required autocomplete="name">
                </div>
                <div class="form-group">
                    <label class="form-label" for="contactPhone">Telefone <span class="required">*</span></label>
                    <input type="tel" id="contactPhone" name="contactPhone" class="form-input" placeholder="Ex: 5511999999999" required autocomplete="tel">
                </div>
                <div class="form-group">
                    <label class="form-label" for="contactEmail">E-mail</label>
                    <input type="email" id="contactEmail" name="contactEmail" class="form-input" placeholder="email@exemplo.com" autocomplete="email">
                </div>
                <div class="modal-footer">
                    <button type="button" class="btn btn-secondary" onclick="closeSaveContactModal()">Cancelar</button>
                    <button type="submit" class="btn">Salvar</button>
                </div>
            </form>
        </div>
    </div>

    <!-- Toasts por cima dos modais (z-index no CSS) -->
    <div class="toast-container" id="toastContainer"></div>
</template>
