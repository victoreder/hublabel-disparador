<script setup>
import AppSidebar from '@/componentes/AppSidebar.vue';
import MenuMobile from '@/componentes/MenuMobile.vue';
</script>

<template>
    <div class="toast-container" id="toastContainer"></div>

    <MenuMobile />

    <div class="app-layout">
        <!-- Sidebar -->
        <AppSidebar ativo="crm" ativo-navega sidebar-id="sidebar" />

        <!-- Main Content -->
        <div class="main-content">
            <div class="board-header">
            <div class="header">
                <div class="header-left">
                    <button class="header-back-btn" onclick="navigateToPage('__HUB_BACK_URL__/crm')">
                        <i class="fa-solid fa-arrow-left"></i>
                    </button>
                    <div>
                        <div class="header-breadcrumb">
                            <span>CRM</span>
                            <span>/</span>
                            <span class="highlight" id="quadroBreadcrumbTipo">PIPELINE</span>
                        </div>
                        <div class="header-content">
                            <h1 id="quadroNome">Etapas do Quadro</h1>
                            <p>Gerencie as etapas e cards do seu quadro CRM</p>
                        </div>
                    </div>
                </div>
                <div class="header-right">
                    <div class="header-pipeline">
                        <p class="header-pipeline-label" id="pipelineValorLabel">Valor em vendas</p>
                        <p class="header-pipeline-value" id="pipelineValorTopo">R$ 0,00</p>
                    </div>
                    <div class="header-search">
                        <i class="fa-solid fa-search"></i>
                        <input type="text" id="buscarLeadInput" placeholder="Buscar lead...">
                    </div>
                    <div class="header-actions">
                        <button type="button" class="btn-definir-etapas" id="btnDefinirEtapasTipos" onclick="abrirModalDefinirEtapasTipos()" title="Definir etapa de venda, perda e agendamento">
                            <span class="material-symbols-rounded" style="font-size:18px" aria-hidden="true">tune</span>
                            Definir etapas
                        </button>
                        <button type="button" class="btn-criar-etapa" onclick="criarNovaEtapa()">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                <path d="M12 5v14M5 12h14"></path>
                            </svg>
                            Nova Etapa
                        </button>
                    </div>
                </div>
            </div>
            </div>

            <!-- Loading State (skeleton 3 colunas - animação piscando) -->
            <div class="loading-container skeleton-loading" id="loadingContainer">
                <div class="skeleton-etapa-column">
                    <div class="skeleton-header" style="width: 70%;"></div>
                    <div class="skeleton-card"></div>
                    <div class="skeleton-card"></div>
                    <div class="skeleton-card"></div>
                </div>
                <div class="skeleton-etapa-column">
                    <div class="skeleton-header" style="width: 60%;"></div>
                    <div class="skeleton-card"></div>
                    <div class="skeleton-card"></div>
                </div>
                <div class="skeleton-etapa-column">
                    <div class="skeleton-header" style="width: 75%;"></div>
                    <div class="skeleton-card"></div>
                    <div class="skeleton-card"></div>
                    <div class="skeleton-card"></div>
                </div>
            </div>

            <!-- Kanban Board -->
            <div class="kanban-board" id="kanbanBoard" style="display: none;"></div>

            <!-- Empty State -->
            <div class="empty-state" id="emptyState" style="display: none;">
                <h3>Nenhuma etapa criada ainda</h3>
                <p>Clique em "Nova Etapa" para criar sua primeira etapa.</p>
            </div>
        </div>
    </div>

    <!-- Modal Criar Card -->
    <div class="modal" id="modalCriarCard">
        <div class="modal-content">
            <button class="modal-close-btn" onclick="fecharModalCriarCard()">
                <i class="fa-solid fa-xmark" style="font-size:16px"></i>
            </button>

            <!-- Header -->
            <div class="modal-header-section">
                <h3>Novo Card</h3>
                <p class="modal-subtitle">ADICIONAR AO FUNIL</p>
            </div>

            <!-- Seção: Dados do Contato -->
            <div class="modal-body-section">
                <div class="modal-section-title green">
                    <i class="fa-solid fa-address-card"></i> CONTATO
                </div>

                <div class="form-group-modal">
                    <label>Contato <span class="required">*</span></label>
                    <p class="detalhes-contato-hint">Busque e selecione um contato da base. Toque no lápis para trocar depois de escolher.</p>
                    <div id="criarContatosPickerBlock">
                        <div class="input-wrapper">
                            <i class="fa-solid fa-magnifying-glass input-icon"></i>
                            <input type="text" id="criarContatosBusca" class="has-icon" placeholder="Buscar por nome ou telefone..." autocomplete="off">
                        </div>
                        <input type="hidden" id="criarContatoId" :value.attr="''">
                        <input type="hidden" id="criarContatoTelefone" :value.attr="''">
                        <div id="criarContatosLista" class="contatos-lista-scroll" role="listbox" aria-label="Lista de contatos para novo card"></div>
                    </div>
                    <div id="criarContatoResumo" class="detalhes-contato-resumo detalhes-contato-resumo--empty">
                        <div class="detalhes-contato-resumo-header">
                            <p class="detalhes-contato-resumo-titulo"><i class="fa-solid fa-id-card"></i> Contato selecionado</p>
                            <button type="button" id="criarContatoTrocarBtn" class="detalhes-contato-edit-btn" title="Trocar contato" aria-label="Trocar contato" style="display: none;">
                                <i class="fa-solid fa-pencil"></i>
                            </button>
                        </div>
                        <div id="criarContatoResumoInner" class="detalhes-contato-resumo-inner">
                            <p class="detalhes-contato-resumo-placeholder">Selecione um contato na lista acima.</p>
                        </div>
                    </div>
                </div>
            </div>

            <hr class="modal-section-divider">

            <!-- Seção: Detalhes do Negócio -->
            <div class="modal-body-section">
                <div class="modal-section-title blue">
                    <i class="fa-solid fa-briefcase"></i> DETALHES DO NEGÓCIO
                </div>

                <div class="form-row">
                    <div class="form-group-modal">
                        <label>Valor</label>
                        <input type="text" id="cardValorInput" placeholder="R$ 0,00">
                    </div>
                    <div class="form-group-modal">
                        <label>Etapa (Coluna)</label>
                        <select id="cardEtapaSelect"></select>
                    </div>
                </div>
            </div>

            <hr class="modal-section-divider">

            <!-- Seção: Anotações e Tarefas -->
            <div class="modal-body-section">
                <div class="modal-section-title orange">
                    <i class="fa-solid fa-list-check"></i> ANOTAÇÕES E TAREFAS
                </div>

                <div class="form-group-modal">
                    <label>Observações</label>
                    <textarea id="cardObservacoesInput" placeholder="Detalhes importantes sobre este lead..."></textarea>
                </div>

                <div class="tarefas-section">
                    <label style="display:block;color:#0f172a;font-size:0.875rem;margin-bottom:10px;font-weight:700;">Tarefas</label>
                    <div id="tarefasContainer"></div>
                    <button type="button" class="btn-add-tarefa" onclick="adicionarTarefa()">
                        <i class="fa-solid fa-plus" style="font-size:11px"></i>
                        Adicionar Tarefa
                    </button>
                </div>
            </div>

            <div class="modal-footer">
                <button class="btn-modal-cancel" onclick="fecharModalCriarCard()">Cancelar</button>
                <button class="btn-modal-create" onclick="salvarCard()">
                    <i class="fa-solid fa-check"></i> Criar Card
                </button>
            </div>
        </div>
    </div>

    <!-- Modal Detalhes Card -->
    <div class="modal" id="modalDetalhesCard">
        <div class="modal-content modal-detalhes-shell">
            <button type="button" class="modal-close-btn" onclick="fecharModalDetalhesCard()" aria-label="Fechar">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <line x1="18" y1="6" x2="6" y2="18"></line>
                    <line x1="6" y1="6" x2="18" y2="18"></line>
                </svg>
            </button>
            <div class="modal-detalhes-header">
                <p class="modal-subtitle">Detalhes do negócio</p>
                <h3 id="cardDetalhesTitulo">Card</h3>
            </div>
            <div id="cardDetalhesContent" class="modal-detalhes-body"></div>
            <div class="modal-footer">
                <button type="button" class="btn-modal-cancel" onclick="fecharModalDetalhesCard()">Fechar</button>
                <button type="button" class="btn-modal-create" onclick="salvarCardDetalhes()">Salvar</button>
            </div>
        </div>
    </div>

    <!-- Modal Editar Card -->
    <div class="modal" id="modalEditarCard">
        <div class="modal-content">
            <button class="modal-close-btn" onclick="fecharModalEditarCard()">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <line x1="18" y1="6" x2="6" y2="18"></line>
                    <line x1="6" y1="6" x2="18" y2="18"></line>
                </svg>
            </button>
            <h3>Editar Card</h3>

            <div class="form-group-modal">
                <label>Contato <span class="required">*</span></label>
                <p class="detalhes-contato-hint">Busque e selecione um contato. Com um contato já escolhido, use o lápis para trocar.</p>
                <div id="editarContatosPickerBlock">
                    <div class="input-wrapper">
                        <i class="fa-solid fa-magnifying-glass input-icon"></i>
                        <input type="text" id="editarContatosBusca" class="has-icon" placeholder="Buscar por nome ou telefone..." autocomplete="off">
                    </div>
                    <input type="hidden" id="editarContatoId" :value.attr="''">
                    <input type="hidden" id="editarContatoTelefone" :value.attr="''">
                    <div id="editarContatosLista" class="contatos-lista-scroll" role="listbox" aria-label="Lista de contatos ao editar card"></div>
                </div>
                <div id="editarContatoResumo" class="detalhes-contato-resumo detalhes-contato-resumo--empty">
                    <div class="detalhes-contato-resumo-header">
                        <p class="detalhes-contato-resumo-titulo"><i class="fa-solid fa-id-card"></i> Contato selecionado</p>
                        <button type="button" id="editarContatoTrocarBtn" class="detalhes-contato-edit-btn" title="Trocar contato" aria-label="Trocar contato" style="display: none;">
                            <i class="fa-solid fa-pencil"></i>
                        </button>
                    </div>
                    <div id="editarContatoResumoInner" class="detalhes-contato-resumo-inner">
                        <p class="detalhes-contato-resumo-placeholder">Selecione um contato na lista para ver nome, telefone e e-mail.</p>
                    </div>
                </div>
            </div>

            <div class="form-group-modal">
                <label>Valor</label>
                <input type="text" id="editarCardValorInput" placeholder="R$ 0,00">
            </div>

            <div class="form-group-modal">
                <label>Observações</label>
                <textarea id="editarCardObservacoesInput" placeholder="Digite as observações"></textarea>
            </div>

            <div class="modal-footer">
                <button class="btn-modal-cancel" onclick="fecharModalEditarCard()">Cancelar</button>
                <button class="btn-modal-create" onclick="salvarEdicaoCard()">Salvar</button>
            </div>
        </div>
    </div>

    <!-- Popup detalhes do contato (mesmo conteúdo base que contatos.html) -->
    <div id="crmEtapasContactDetailOverlay" onclick="if (event.target === this) fecharCrmEtapasContactDetailModal();">
        <div class="ce-cd-modal-box" onclick="event.stopPropagation();">
            <div class="ce-cd-modal-header">
                <div class="ce-cd-header-main">
                    <h2 class="ce-cd-modal-title" id="crmEtapasContactDetailTitle">Contato</h2>
                    <p class="ce-cd-header-sub" id="crmEtapasContactDetailSubtitle"></p>
                </div>
                <button type="button" class="ce-cd-modal-close" onclick="fecharCrmEtapasContactDetailModal();" aria-label="Fechar">×</button>
            </div>
            <div class="contact-detail-modal-scroll" id="crmEtapasContactDetailBody"></div>
            <div class="ce-cd-modal-footer">
                <button type="button" class="btn-modal-cancel" onclick="fecharCrmEtapasContactDetailModal();">Fechar</button>
                <button type="button" class="btn-modal-create" id="crmEtapasContactDetailConversarBtn" onclick="void crmEtapasContactDetailIrConversar();">Conversar</button>
            </div>
        </div>
    </div>

    <div id="crmEtapasNotaCompletaOverlay" onclick="if (event.target === this) crmEtapasCloseNotaCompleta();">
        <div class="ce-cd-modal-box" onclick="event.stopPropagation();" style="max-width:520px;max-height:86vh;">
            <div class="ce-cd-modal-header">
                <div class="ce-cd-header-main">
                    <h2 class="ce-cd-modal-title" id="crmEtapasNotaCompletaTitle">Nota</h2>
                </div>
                <button type="button" class="ce-cd-modal-close" onclick="crmEtapasCloseNotaCompleta();" aria-label="Fechar">×</button>
            </div>
            <div class="contact-detail-modal-scroll" style="padding-top:16px;">
                <pre class="contact-detail-nota-completa-pre" id="crmEtapasNotaCompletaBody"></pre>
            </div>
            <div class="ce-cd-modal-footer">
                <button type="button" class="btn-modal-cancel" onclick="crmEtapasCloseNotaCompleta();">Fechar</button>
            </div>
        </div>
    </div>

    <div id="crmEtapasCampoValorOverlay" onclick="if (event.target === this) crmEtapasCloseCampoValorModal();">
        <div class="modal-content crm-etapas-conexao-modal-content" onclick="event.stopPropagation();">
            <button type="button" class="modal-close-btn" onclick="crmEtapasCloseCampoValorModal();" aria-label="Fechar">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <line x1="18" y1="6" x2="6" y2="18"></line>
                    <line x1="6" y1="6" x2="18" y2="18"></line>
                </svg>
            </button>
            <div class="modal-header-section">
                <p class="modal-subtitle">CAMPOS PERSONALIZADOS</p>
                <h3 id="crmEtapasCampoValorModalTitle">Atribuir campo</h3>
            </div>
            <div class="modal-body-section">
                <div class="form-group-modal">
                    <label for="crmEtapasCampoValorSelect">Campo</label>
                    <select id="crmEtapasCampoValorSelect" onchange="crmEtapasOnCampoValorSelectChange()"></select>
                </div>
                <div class="form-group-modal">
                    <label for="crmEtapasCampoValorInputText" id="crmEtapasCampoValorLabel">Valor</label>
                    <div id="crmEtapasCampoValorDynamicMount">
                        <input type="text" id="crmEtapasCampoValorInputText" placeholder="Digite o valor">
                    </div>
                </div>
            </div>
            <div class="modal-footer">
                <button type="button" class="btn-modal-cancel" onclick="crmEtapasCloseCampoValorModal();">Cancelar</button>
                <button type="button" class="btn-modal-create" id="crmEtapasCampoValorSaveBtn" onclick="crmEtapasSaveCampoValorModal();">Salvar</button>
            </div>
        </div>
    </div>

    <div class="modal" id="crmEtapasConversaConexaoModal" onclick="if(event.target===this) window.closeCrmEtapasConversaConexaoModal();">
        <div class="modal-content crm-etapas-conexao-modal-content" onclick="event.stopPropagation();">
            <button type="button" class="modal-close-btn" onclick="window.closeCrmEtapasConversaConexaoModal();" aria-label="Fechar">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <line x1="18" y1="6" x2="6" y2="18"></line>
                    <line x1="6" y1="6" x2="18" y2="18"></line>
                </svg>
            </button>
            <div class="modal-header-section">
                <p class="modal-subtitle" id="crmEtapasConversaConexaoSub">MÚLTIPLAS CONEXÕES</p>
                <h3 id="crmEtapasConversaConexaoTitulo">Com qual conexão deseja conversar?</h3>
            </div>
            <div class="modal-body-section">
                <div class="form-group-modal">
                    <label for="crmEtapasConversaConexaoSelect">Conexão</label>
                    <select id="crmEtapasConversaConexaoSelect"></select>
                </div>
            </div>
            <div class="modal-footer">
                <button type="button" class="btn-modal-cancel" onclick="window.closeCrmEtapasConversaConexaoModal();">Cancelar</button>
                <button type="button" class="btn-modal-create" onclick="window.confirmCrmEtapasConversaConexaoModal();">Ir para conversa</button>
            </div>
        </div>
    </div>

    <div class="modal" id="crmEtapasEtiquetaEtapaModal" onclick="if (event.target === this) crmEtapasFecharModalEtiquetaEtapa();">
        <div class="modal-content crm-etapas-conexao-modal-content" onclick="event.stopPropagation();">
            <button type="button" class="modal-close-btn" onclick="crmEtapasFecharModalEtiquetaEtapa();" aria-label="Fechar">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <line x1="18" y1="6" x2="6" y2="18"></line>
                    <line x1="6" y1="6" x2="18" y2="18"></line>
                </svg>
            </button>
            <div class="modal-header-section">
                <p class="modal-subtitle">ETIQUETAS</p>
                <h3>Adicionar etiqueta</h3>
                <p class="crm-etapas-etiqueta-modal-desc">Adicionar etiquetas a todos contatos dessa etapa.</p>
            </div>
            <div class="modal-body-section">
                <div class="form-group-modal">
                    <label for="crmEtapasEtiquetaEtapaNomeInput">Nome da etiqueta</label>
                    <input type="text" id="crmEtapasEtiquetaEtapaNomeInput" placeholder="Nome da etiqueta" autocomplete="off">
                </div>
            </div>
            <div class="modal-footer">
                <button type="button" class="btn-modal-cancel" id="crmEtapasEtiquetaEtapaCancelBtn" onclick="crmEtapasFecharModalEtiquetaEtapa();">Cancelar</button>
                <button type="button" class="btn-modal-create" id="crmEtapasEtiquetaEtapaBtn" onclick="void crmEtapasSubmitEtiquetaEtapa();">
                    <span id="crmEtapasEtiquetaEtapaBtnText">Adicionar etiqueta</span>
                    <span id="crmEtapasEtiquetaEtapaBtnSpinner" class="crm-etapas-etiqueta-btn-spinner" style="display: none;" aria-hidden="true"></span>
                </button>
            </div>
        </div>
    </div>

    <!-- Modal definir tipos de etapa (venda / perda / agendamento) -->
    <div class="modal" id="modalDefinirEtapasTipos">
        <div class="modal-content modal-definir-etapas-tipos" onclick="event.stopPropagation();">
            <button type="button" class="modal-close-btn" onclick="fecharModalDefinirEtapasTipos()" aria-label="Fechar">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                    <line x1="18" y1="6" x2="6" y2="18"></line>
                    <line x1="6" y1="6" x2="18" y2="18"></line>
                </svg>
            </button>
            <div class="modal-header-section">
                <h3>Definir etapas do quadro</h3>
                <p class="crm-tipo-etapa-hint">Escolha qual coluna representa venda fechada, perda e agendamento. Cada tipo pode ter no máximo uma etapa. As demais permanecem normais.</p>
            </div>
            <div class="modal-body-section">
                <div class="crm-tipo-etapa-row">
                    <label class="crm-tipo-etapa-row-label venda" for="selectEtapaVenda">
                        <span class="material-symbols-rounded" aria-hidden="true">payments</span>
                        Venda
                    </label>
                    <select id="selectEtapaVenda" class="crm-tipo-etapa-select"></select>
                </div>
                <div class="crm-tipo-etapa-row">
                    <label class="crm-tipo-etapa-row-label perda" for="selectEtapaPerda">
                        <span class="material-symbols-rounded" aria-hidden="true">close</span>
                        Perda
                    </label>
                    <select id="selectEtapaPerda" class="crm-tipo-etapa-select"></select>
                </div>
                <div class="crm-tipo-etapa-row">
                    <label class="crm-tipo-etapa-row-label agendamento" for="selectEtapaAgendamento">
                        <span class="material-symbols-rounded" aria-hidden="true">event</span>
                        Agendamento
                    </label>
                    <select id="selectEtapaAgendamento" class="crm-tipo-etapa-select"></select>
                </div>
            </div>
            <div class="modal-footer">
                <button type="button" class="btn-modal-cancel" onclick="fecharModalDefinirEtapasTipos()">Cancelar</button>
                <button type="button" class="btn-modal-create" id="btnSalvarEtapasTipos" onclick="salvarDefinirEtapasTipos()">Salvar</button>
            </div>
        </div>
    </div>

    <!-- Modal Confirmar Exclusão Etapa -->
    <div class="modal" id="modalExcluirEtapa">
        <div class="modal-content modal-excluir-etapa" onclick="event.stopPropagation();">
            <div class="modal-excluir-etapa-header">
                <button type="button" class="modal-close-btn" onclick="fecharModalExcluirEtapa()" aria-label="Fechar">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                        <line x1="18" y1="6" x2="6" y2="18"></line>
                        <line x1="6" y1="6" x2="18" y2="18"></line>
                    </svg>
                </button>
                <div class="modal-excluir-etapa-icon" aria-hidden="true">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <path d="M3 6h18"></path>
                        <path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                        <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"></path>
                        <line x1="10" y1="11" x2="10" y2="17"></line>
                        <line x1="14" y1="11" x2="14" y2="17"></line>
                    </svg>
                </div>
                <h3 class="modal-excluir-etapa-title">Excluir esta etapa?</h3>
                <p class="modal-excluir-etapa-text">Ao confirmar, a etapa e todos os cards dentro dela serão removidos permanentemente. Esta ação não pode ser desfeita.</p>
            </div>
            <div class="modal-footer modal-excluir-etapa-footer">
                <button type="button" class="btn-modal-cancel" onclick="fecharModalExcluirEtapa()">Cancelar</button>
                <button type="button" class="btn-modal-danger" onclick="confirmarExcluirEtapa()">Excluir etapa</button>
            </div>
        </div>
    </div>

    <div class="crm-mini-chat-dock" id="crmMiniChatDock"></div>
    <template id="crmMiniChatWinTpl">
        <div class="crm-mini-chat" role="dialog" aria-label="Conversa">
            <div class="crm-mini-chat-min" data-mc="MinBtn" title="Abrir conversa">
                <div class="crm-mini-chat-avatar" data-mc="MinAvatar">?</div>
                <button type="button" class="crm-mini-chat-min-close" data-mc="MinClose" aria-label="Fechar"><i class="fa-solid fa-xmark"></i></button>
            </div>
            <div class="crm-mini-chat-head">
                <div class="crm-mini-chat-avatar" data-mc="Avatar">?</div>
                <div class="crm-mini-chat-head-text">
                    <strong data-mc="Nome">Conversa</strong>
                    <span data-mc="Sub">WhatsApp</span>
                </div>
                <div class="crm-mini-chat-head-actions">
                    <button type="button" class="crm-mini-chat-close" data-mc="MinHeaderBtn" title="Minimizar" aria-label="Minimizar">
                        <i class="fa-solid fa-minus"></i>
                    </button>
                    <button type="button" class="crm-mini-chat-close" data-mc="CloseBtn" aria-label="Fechar">
                        <i class="fa-solid fa-xmark"></i>
                    </button>
                </div>
            </div>
            <div class="crm-mini-chat-msgs" data-mc="Msgs">
                <div class="crm-mc-more" data-mc="More">Carregando...</div>
            </div>
            <div class="crm-mini-chat-composer" data-mc="Composer">
                <div class="crm-mc-menu" data-mc="MediaMenu">
                    <button type="button" data-mc="PickImage"><i class="fa-regular fa-image"></i> Imagem</button>
                    <button type="button" data-mc="PickVideo"><i class="fa-solid fa-video"></i> Vídeo</button>
                    <button type="button" data-mc="PickDoc"><i class="fa-regular fa-file"></i> Documento</button>
                    <button type="button" data-mc="PickAudio"><i class="fa-solid fa-microphone"></i> Áudio</button>
                </div>
                <div class="crm-mc-menu" data-mc="QuickMenu"></div>
                <button type="button" class="crm-mc-icon-btn" data-mc="MediaBtn" title="Mídias">
                    <i class="fa-solid fa-plus"></i>
                </button>
                <button type="button" class="crm-mc-icon-btn" data-mc="QuickBtn" title="Respostas rápidas">
                    <i class="fa-solid fa-bolt"></i>
                </button>
                <textarea data-mc="Input" rows="1" placeholder="Mensagem"></textarea>
                <div class="crm-mc-tpl-bar" data-mc="TplBar">
                    <p>Janela de 24h encerrada. Envie um template aprovado para continuar.</p>
                    <button type="button" data-mc="TplOpenBtn">Enviar template</button>
                </div>
                <div class="crm-mc-menu" data-mc="TplMenu"></div>
                <div class="crm-mc-rec" data-mc="Rec">
                    <button type="button" class="crm-mc-icon-btn" title="Cancelar áudio" data-mc="RecCancel">
                        <i class="fa-solid fa-trash-can"></i>
                    </button>
                    <span class="crm-mc-rec-dot"></span>
                    <span data-mc="RecTime">0:00</span>
                </div>
                <button type="button" class="crm-mc-icon-btn" data-mc="MicBtn" title="Áudio">
                    <i class="fa-solid fa-microphone"></i>
                </button>
                <button type="button" class="crm-mc-icon-btn send" data-mc="SendBtn" title="Enviar">
                    <i class="fa-solid fa-paper-plane"></i>
                </button>
                <input type="file" data-mc="FileImage" accept="image/*" hidden>
                <input type="file" data-mc="FileVideo" accept="video/*" hidden>
                <input type="file" data-mc="FileDoc" hidden>
                <input type="file" data-mc="FileAudio" accept="audio/*" hidden>
                <div class="crm-mc-preview" data-mc="Preview">
                    <div class="crm-mc-preview-top">
                        <button type="button" class="crm-mc-icon-btn" style="color:#fff" data-mc="PreviewClose"><i class="fa-solid fa-xmark"></i></button>
                        <span>Enviar mídia</span>
                        <span></span>
                    </div>
                    <div class="crm-mc-preview-body" data-mc="PreviewBody"></div>
                    <div class="crm-mc-preview-foot">
                        <input type="text" data-mc="PreviewCaption" placeholder="Legenda (opcional)">
                        <button type="button" class="crm-mc-icon-btn send" data-mc="PreviewSend"><i class="fa-solid fa-paper-plane"></i></button>
                    </div>
                </div>
            </div>
            <div class="crm-mc-fs" data-mc="Fs">
                <button type="button" data-mc="FsClose" aria-label="Fechar">
                    <i class="fa-solid fa-xmark"></i>
                </button>
                <img data-mc="FsImg" alt="Imagem">
            </div>
        </div>
    </template>
</template>
