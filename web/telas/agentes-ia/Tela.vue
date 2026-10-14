<script setup>
import AppSidebar from '@/componentes/AppSidebar.vue';
import MenuMobile from '@/componentes/MenuMobile.vue';
</script>

<template>
    <div class="toast-container" id="toastContainer"></div>

    <MenuMobile />

    <div class="app-layout">
        <!-- Sidebar -->
        <AppSidebar ativo="agentes-ia" sidebar-id="sidebar" />

        <!-- Main Content -->
        <div class="main-content">
            <div id="agentesListaView">
            <div class="header header-agentes">
                <div class="header-content">
                    <h1>Agentes IA</h1>
                    <p>Configure e treine a sua equipa virtual</p>
                </div>
                <button type="button" class="btn-roteamento-header" id="btnAbrirRoteamentoPadroes" onclick="abrirModalRoteamentoPadroes()">
                    <i class="fa-solid fa-route"></i> Agentes Padrões
                </button>
                <div class="creditos-pill" id="creditosCard" style="display: none;">
                    <div class="creditos-pill-inner">
                        <div class="creditos-pill-label-wrap">
                            <span class="creditos-pill-icon"><i class="fa-solid fa-coins"></i></span>
                            <span class="creditos-pill-label">CRÉDITOS IA</span>
            </div>
                        <span class="creditos-pill-numbers"><span id="creditosUsados">0</span><span class="creditos-divisor"> / <span id="creditosTotal">0</span></span></span>
                </div>
                </div>
            </div>

            <!-- Alerta de Limite Atingido -->
            <div class="limite-atingido-alerta" id="limiteAtingidoAlerta" style="display: none;">
                <div class="limite-atingido-content">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <circle cx="12" cy="12" r="10"></circle>
                        <line x1="12" y1="8" x2="12" y2="12"></line>
                        <line x1="12" y1="16" x2="12.01" y2="16"></line>
                    </svg>
                    <span>
                        Seus créditos acabaram! O limite será reiniciado dia <span id="dataProximoMes"></span>, ou faça um upgrade do seu plano. 
                        <a href="#" onclick="window.open('https://wa.me/__HUB_TELEFONE_SUPORTE__', '_blank'); return false;" class="limite-atingido-link">Falar com suporte</a>.
                    </span>
                </div>
            </div>

            <!-- Loading State (blocos piscantes como nas demais páginas) -->
            <div class="loading-container skeleton-loading" id="loadingContainer" style="display: none;">
                <div class="skeleton-card"><div class="skeleton-icon"></div><div class="skeleton-line title"></div><div class="skeleton-line subtitle"></div><div class="skeleton-line desc"></div><div class="skeleton-footer"><div class="skeleton-line footer"></div></div></div>
                <div class="skeleton-card"><div class="skeleton-icon"></div><div class="skeleton-line title"></div><div class="skeleton-line subtitle"></div><div class="skeleton-line desc"></div><div class="skeleton-footer"><div class="skeleton-line footer"></div></div></div>
                <div class="skeleton-card"><div class="skeleton-icon"></div><div class="skeleton-line title"></div><div class="skeleton-line subtitle"></div><div class="skeleton-line desc"></div><div class="skeleton-footer"><div class="skeleton-line footer"></div></div></div>
            </div>

            <!-- Agentes Grid -->
            <div class="agentes-grid" id="agentesGrid" style="display: none;"></div>

            <!-- Empty State -->
            <div class="empty-state" id="emptyState" style="display: none;">
                <div class="empty-icon">
                    <svg width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <path d="M12 2L2 7l10 5 10-5-10-5z"></path>
                        <path d="M2 17l10 5 10-5"></path>
                        <path d="M2 12l10 5 10-5"></path>
                    </svg>
                </div>
                <h3>Nenhum agente criado ainda</h3>
                <p>Você ainda não possui agentes de IA.<br>Clique em "Novo Agente" para começar.</p>
            </div>
            </div>

            <!-- Wizard Criar/Editar Agente — tela cheia -->
            <div class="criar-agente-modal" id="criarAgenteModal">
                <div class="wizard-page-topbar" id="wizardPageTopbar">
                    <button type="button" class="wizard-page-back" onclick="fecharModalCriarAgente()" aria-label="Voltar">
                        <i class="fa-solid fa-arrow-left" aria-hidden="true"></i>
                        <span>Voltar</span>
                    </button>
                    <span class="wizard-page-topbar-title" id="wizardPageTopbarTitle">Criar Agente</span>
                    <button type="button" class="wizard-page-concluido" id="btnWizardConcluido" onclick="criarAgente()">
                        <i class="fa-solid fa-check" aria-hidden="true"></i> Concluído
                    </button>
                </div>
                <div class="agente-modal-loading" id="agenteModalLoading" hidden aria-live="polite" aria-busy="true">
                    <div class="agente-modal-loading-shell">
                        <aside class="agente-modal-loading-sidebar" aria-hidden="true">
                            <div class="agente-sk agente-sk-label"></div>
                            <div class="agente-sk agente-sk-avatar"></div>
                            <div class="agente-sk agente-sk-title"></div>
                            <div class="agente-sk agente-sk-input agente-sk-delay-1"></div>
                            <div class="agente-sk agente-sk-label agente-sk-delay-2"></div>
                            <div class="agente-modal-loading-chips">
                                <span class="agente-sk agente-sk-chip"></span>
                                <span class="agente-sk agente-sk-chip agente-sk-delay-1"></span>
                                <span class="agente-sk agente-sk-chip agente-sk-delay-2"></span>
                            </div>
                        </aside>
                        <div class="agente-modal-loading-main">
                            <div class="agente-modal-loading-status">
                                <div class="agente-modal-loading-bot" aria-hidden="true">
                                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                        <rect x="3" y="8" width="18" height="12" rx="2"></rect>
                                        <circle cx="9" cy="14" r="1"></circle>
                                        <circle cx="15" cy="14" r="1"></circle>
                                        <path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"></path>
                                    </svg>
                                </div>
                                <div class="agente-modal-loading-status-copy">
                                    <span class="agente-modal-loading-kicker">Editando agente</span>
                                    <span class="agente-modal-loading-title" id="agenteModalLoadingTitle">Carregando configurações</span>
                                    <span class="agente-modal-loading-hint">Isso leva um instante. Você pode voltar se quiser.</span>
                                </div>
                            </div>
                            <div class="agente-sk agente-sk-title agente-sk-delay-1" aria-hidden="true"></div>
                            <div class="agente-sk agente-sk-line w-80 agente-sk-delay-1" aria-hidden="true"></div>
                            <div class="agente-sk agente-sk-input agente-sk-delay-2" aria-hidden="true"></div>
                            <div class="agente-sk agente-sk-line w-55 agente-sk-delay-2" aria-hidden="true"></div>
                            <div class="agente-sk agente-sk-input agente-sk-delay-3" aria-hidden="true"></div>
                            <div class="agente-sk agente-sk-line agente-sk-delay-3" aria-hidden="true"></div>
                        </div>
                    </div>
                </div>
                <div class="criar-agente-modal-content" id="criarAgenteModalContent">
            <!-- Sidebar: nome e cor -->
            <div class="wizard-sidebar ab-sidebar">
                <div class="wizard-sidebar-identity">
                    <div class="ab-card ab-card-identity">
                        <p class="ab-card-label">Identidade</p>
                        <div class="ab-id-hero">
                            <div class="agente-avatar wz-avatar-lg" id="agenteAvatar" style="background: #__HUB_COR__;">
                                <svg viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                    <rect x="3" y="8" width="18" height="12" rx="2"></rect>
                                    <circle cx="9" cy="14" r="1"></circle>
                                    <circle cx="15" cy="14" r="1"></circle>
                                    <path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"></path>
                                    <path d="M12 20v-2"></path>
                                </svg>
                            </div>
                            <div class="ab-id-hero-fields">
                                <div class="wz-field">
                                    <label class="wz-field-label" for="nomeAgenteInput">Nome <span class="wz-req">*</span></label>
                                    <div class="wz-input-wrap">
                                        <input type="text" id="nomeAgenteInput" class="wz-input" placeholder="Ex.: Atendimento Comercial" required autocomplete="off">
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div class="ab-color-row">
                            <label class="wz-color-swatch-trigger" title="Escolher cor">
                                <span class="wz-color-swatch-preview" id="corAgenteSwatchPreview" style="background: #__HUB_COR__;"></span>
                                <span class="wz-color-swatch-icon" aria-hidden="true"><i class="fa-solid fa-eyedropper"></i></span>
                                <input type="color" id="corAgenteInput" class="wz-color-input-hidden" :value.attr="'#__HUB_COR__'" oninput="atualizarCorAgente(this.value)" aria-label="Cor do agente">
                            </label>
                            <div class="wz-color-presets" role="group" aria-label="Cores sugeridas">
                                <button type="button" class="wz-color-preset is-active" data-color="#__HUB_COR__" style="--preset-color:#__HUB_COR__" title="Verde" onclick="atualizarCorAgente('#__HUB_COR__')" aria-label="Verde"></button>
                                <button type="button" class="wz-color-preset" data-color="#3b82f6" style="--preset-color:#3b82f6" title="Azul" onclick="atualizarCorAgente('#3b82f6')" aria-label="Azul"></button>
                                <button type="button" class="wz-color-preset" data-color="#8b5cf6" style="--preset-color:#8b5cf6" title="Roxo" onclick="atualizarCorAgente('#8b5cf6')" aria-label="Roxo"></button>
                                <button type="button" class="wz-color-preset" data-color="#f59e0b" style="--preset-color:#f59e0b" title="Âmbar" onclick="atualizarCorAgente('#f59e0b')" aria-label="Âmbar"></button>
                                <button type="button" class="wz-color-preset" data-color="#ef4444" style="--preset-color:#ef4444" title="Vermelho" onclick="atualizarCorAgente('#ef4444')" aria-label="Vermelho"></button>
                                <button type="button" class="wz-color-preset" data-color="#ec4899" style="--preset-color:#ec4899" title="Rosa" onclick="atualizarCorAgente('#ec4899')" aria-label="Rosa"></button>
                            </div>
                        </div>
                        <div class="wz-field" id="agenteModeloWrap">
                            <label class="wz-field-label" for="agenteModeloSelect">Modelo base <span class="wz-optional">(opcional)</span></label>
                            <div class="wz-select-wrap">
                                <i class="fa-solid fa-layer-group wz-field-ico" aria-hidden="true"></i>
                                <select id="agenteModeloSelect" class="wz-select">
                                    <option value="">Criar em branco</option>
                                </select>
                                <i class="fa-solid fa-chevron-down wz-field-chevron" aria-hidden="true"></i>
                            </div>
                        </div>
                    </div>

                    <details class="ab-card ab-card-config" open>
                        <summary>Configurações de IA</summary>
                        <div class="ab-config-body wizard-sidebar-config">
                        <div class="wz-field">
                            <label class="wz-field-label" for="modeloIASelect">Modelo de IA <span class="wz-req">*</span></label>
                            <div class="wz-select-wrap">
                                <i class="fa-solid fa-brain wz-field-ico" aria-hidden="true"></i>
                                <select id="modeloIASelect" class="wz-select" required>
                                    <option value="">Selecione</option>
                                    <option value="gpt-5-nano">GPT-5 nano</option>
                                    <option value="gpt-5-mini" :selected.attr="''">GPT-5 mini</option>
                                    <option value="gpt-5">GPT-5</option>
                                    <option value="gpt-4.1-nano">GPT-4.1 nano</option>
                                    <option value="gpt-4.1-mini">GPT-4.1 mini</option>
                                    <option value="gpt-4.1">GPT-4.1</option>
                                    <option value="gpt-4o-mini">GPT-4o mini</option>
                                    <option value="gpt-4o">GPT-4o</option>
                                </select>
                                <i class="fa-solid fa-chevron-down wz-field-chevron" aria-hidden="true"></i>
                            </div>
                            <div class="modelo-explanation" id="modeloExplanation"></div>
                            <div id="modeloFerramentasAviso" class="modelo-ferramentas-aviso hidden">
                                <span class="modelo-ferramentas-aviso-icon">⚠</span>
                                Esse modelo não ativa ferramentas
                            </div>
                        </div>
                        <div class="ab-config-toggles">
                        <div class="wz-sidebar-toggle-row">
                            <span>Ouvir áudio</span>
                            <label class="switch"><input type="checkbox" id="ouvirAudioSwitch" :checked.attr="''"><span class="slider-switch"></span></label>
                        </div>
                        <div class="wz-sidebar-toggle-row">
                            <span>Analisar imagens</span>
                            <label class="switch"><input type="checkbox" id="analisarImagensSwitch" :checked.attr="''"><span class="slider-switch"></span></label>
                        </div>
                        <div class="wz-sidebar-toggle-row">
                            <span class="wz-sidebar-toggle-label">Pausar no atendimento
                                <span class="help-icon" tabindex="0" aria-label="Ajuda">?
                                    <span class="help-icon-tooltip">Quando um atendente enviar uma mensagem pelo chat, ou Whatsapp o agente irá parar de responder automaticamente</span>
                                </span>
                            </span>
                            <label class="switch"><input type="checkbox" id="pausarAgenteAtendimentoSwitch"><span class="slider-switch"></span></label>
                        </div>
                        <div class="wz-sidebar-toggle-row wz-sidebar-toggle-row--agrupar">
                            <div class="wz-sidebar-toggle-head">
                                <span class="wz-sidebar-toggle-label">Agrupar mensagens
                                    <span class="help-icon" tabindex="0" aria-label="Ajuda">?
                                        <span class="help-icon-tooltip">Quando um cliente enviar 3-4 mensagens em sequencia IA irá aguardar o tempo definido ao lado, juntar todas mensagens recebidas no intervalo e gerar apenas 1 resposta.</span>
                                    </span>
                                </span>
                                <label class="switch"><input type="checkbox" id="agruparMensagensSwitch" onchange="toggleIntervaloAgruparMensagens()"><span class="slider-switch"></span></label>
                            </div>
                            <div id="intervaloAgruparMensagensContainer" class="wz-sidebar-intervalo" style="display:none;">
                                <input type="number" id="intervaloAgruparMensagensInput" placeholder="10" min="1" step="1" :value.attr="'10'" aria-label="Intervalo em segundos">
                                <span>Segundos</span>
                            </div>
                        </div>
                        <div class="wz-sidebar-field-block">
                            <label for="quantidadeMensagensHistoricoInput">Mensagens no histórico</label>
                            <input type="number" id="quantidadeMensagensHistoricoInput" class="wz-option-number-input" placeholder="20" min="1" step="1" :value.attr="'20'" aria-label="Quantidade de mensagens para histórico">
                        </div>
                        <input type="range" id="criatividadeSlider" class="temperature-slider" min="0" max="1" step="0.1" :value.attr="'0.7'" style="display:none;" aria-hidden="true">
                        <span id="criatividadeValue" style="display:none;">0.7</span>
                        </div>
                        </div>
                    </details>
                </div>
            </div>

            <!-- Área de conteúdo -->
            <div class="wizard-content">
                <div class="edit-tabs-wrap" id="editTabsWrap">
                    <button type="button" class="edit-tab-btn active" data-agent-tab="instrucao" onclick="switchAgentTab('instrucao')"><i class="fa-solid fa-pen-nib"></i> Instrução</button>
                    <button type="button" class="edit-tab-btn" data-agent-tab="conhecimento" onclick="switchAgentTab('conhecimento')"><i class="fa-solid fa-book"></i> Conhecimento</button>
                    <button type="button" class="edit-tab-btn" data-agent-tab="produtos" onclick="switchAgentTab('produtos')"><i class="fa-solid fa-box"></i> Produtos</button>
                    <button type="button" class="edit-tab-btn" data-agent-tab="ferramentas" onclick="switchAgentTab('ferramentas')"><i class="fa-solid fa-plug"></i> Ferramentas</button>
                    <button type="button" class="edit-tab-btn" data-agent-tab="followup" onclick="switchAgentTab('followup')"><i class="fa-solid fa-clock-rotate-left"></i> Follow-up</button>
                    <button type="button" class="edit-tab-btn" data-agent-tab="ativacao" onclick="switchAgentTab('ativacao')"><i class="fa-solid fa-bolt"></i> Ativação</button>
                </div>
                <div class="wizard-body" id="wizardBody">
                    <div class="wizard-tab-panels" id="wizardTabPanels">
                    <!-- PASSO 1: Identidade (campos na sidebar) -->
                    <div class="wizard-step wz-step-hidden" id="wizard-step-1" data-step="1"></div>

                    <!-- Instrução -->
                    <div class="wizard-step active wz-instrucao-focus" id="wizard-step-2" data-step="2" data-agent-tab="instrucao">
                <div class="ab-instrucao">
                    <div class="ab-prompt-card">
                        <div class="ab-prompt-toolbar">
                            <p class="ab-prompt-toolbar-title">Prompt do agente</p>
                            <div class="ab-prompt-toolbar-actions">
                                <button type="button" class="ab-tool-btn ab-tool-btn--primary" onclick="abrirModalCriarInstrucoes()">
                                    <i class="fa-solid fa-wand-magic-sparkles"></i> Criar com IA
                                </button>
                                <button type="button" class="ab-tool-btn" onclick="abrirFullscreenInstrucoes()" title="Tela cheia">
                                    <i class="fa-solid fa-expand"></i>
                                </button>
                            </div>
                        </div>
                        <div class="instrucoes-textarea-wrapper ab-prompt-editor-wrap" id="instrucoesEditorDropZone">
                            <div id="abPromptPlaceholder" class="ab-prompt-placeholder">Descreva como o agente deve se comportar. Arraste as ações abaixo para inserir no texto.</div>
                            <div id="instrucoesAgenteInput" class="rich-text-editor-compact" contenteditable="true" role="textbox" aria-multiline="true"></div>
                        </div>
                    </div>
                    <div class="ab-acoes-card">
                        <div class="ab-acoes-header">
                            <h4>Ações</h4>
                            <span>Clique ou arraste para o prompt</span>
                        </div>
                        <div class="ab-acoes-grupos">
                        <div class="ab-acoes-grupo">
                            <span class="ab-acoes-grupo-label">Mídia &amp; contato</span>
                            <div class="prompt-acoes-palette" id="promptAcoesPalette">
                                <span class="prompt-acao-tag prompt-acao-tag--media" draggable="true" data-acao-tipo="enviar-midia"><i class="fa-solid fa-image"></i> Enviar mídia</span>
                                <span class="prompt-acao-tag prompt-acao-tag--botoes" draggable="true" data-acao-tipo="enviar-botoes"><i class="fa-solid fa-table-cells-large"></i> Enviar botões</span>
                                <span class="prompt-acao-tag prompt-acao-tag--contato" draggable="true" data-acao-tipo="adicionar-etiqueta"><i class="fa-solid fa-tag"></i> Adicionar etiqueta</span>
                                <span class="prompt-acao-tag prompt-acao-tag--contato" draggable="true" data-acao-tipo="remover-etiqueta"><i class="fa-solid fa-tag"></i> Remover etiqueta</span>
                                <span class="prompt-acao-tag prompt-acao-tag--contato" draggable="true" data-acao-tipo="campo-personalizado"><i class="fa-solid fa-input-text"></i> Campo personalizado</span>
                            </div>
                        </div>
                        <div class="ab-acoes-grupo">
                            <span class="ab-acoes-grupo-label">Atendimento</span>
                            <div class="prompt-acoes-palette">
                                <span class="prompt-acao-tag prompt-acao-tag--atendimento" draggable="true" data-acao-tipo="transferir-atendente"><i class="fa-solid fa-user-check"></i> Transferir atendente</span>
                                <span class="prompt-acao-tag prompt-acao-tag--atendimento" draggable="true" data-acao-tipo="notificar-humano"><i class="fa-solid fa-bell"></i> Notificar humano</span>
                                <span class="prompt-acao-tag prompt-acao-tag--atendimento" draggable="true" data-acao-tipo="transferir-setor"><i class="fa-solid fa-sitemap"></i> Transferir setor</span>
                                <span class="prompt-acao-tag prompt-acao-tag--atendimento" draggable="true" data-acao-tipo="transferir-agente-ia"><i class="fa-solid fa-robot"></i> Transferir agente IA</span>
                            </div>
                        </div>
                        <div class="ab-acoes-grupo">
                            <span class="ab-acoes-grupo-label">CRM</span>
                            <div class="prompt-acoes-palette">
                                <span class="prompt-acao-tag prompt-acao-tag--crm" draggable="true" data-acao-tipo="crm"><i class="fa-solid fa-columns"></i> CRM</span>
                            </div>
                            <div class="prompt-acoes-palette" id="promptAcoesHttpPalette"></div>
                        </div>
                        </div>
                    </div>
                    <div class="ab-midia-section">
                        <div class="ab-midia-section-head">
                            <button type="button" class="ab-tool-btn" onclick="document.getElementById('instrucoesFileInputAll').click()">
                                <i class="fa-solid fa-paperclip"></i> Anexar mídia
                            </button>
                        </div>
                        <input type="file" id="instrucoesFileInputAll" accept="image/*,audio/*,.pdf" multiple class="file-input-hidden" onchange="handleInstrucoesFileSelect(event)">
                        <div class="instrucoes-arquivos-list" id="instrucoesArquivosList"></div>
                    </div>
                </div>
            </div>

                    <!-- Conhecimento -->
                    <div class="wizard-step wz-tab-full" id="wizard-step-3" data-step="3" data-agent-tab="conhecimento">
                <div class="ab-tab-panel ab-tab-panel--full">
                <div class="wz-panel">
                    <div class="wz-panel-header">
                        <div class="wz-panel-title">Base de conhecimento</div>
                        <p class="wz-field-hint" style="margin-top:6px;">Arquivos que o agente usa como referência nas respostas.</p>
                    </div>
                    <div class="wz-panel-scroll">
                    <div class="conhecimentos-section">
                        <div class="wz-panel-title" style="font-size:0.875rem;margin-bottom:12px;">Arquivos de referência</div>
                        <div class="form-group-modal">
                            <div class="file-upload-area" id="fileUploadArea" onclick="document.getElementById('fileInput').click()">
                                <div class="file-upload-icon">
                                    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                        <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                                        <polyline points="17 8 12 3 7 8"></polyline>
                                        <line x1="12" y1="3" x2="12" y2="15"></line>
                                    </svg>
                                </div>
                                <div class="file-upload-text">Clique para fazer upload</div>
                                <div class="file-upload-hint">PDF, TXT, CSV (máx. 10MB por arquivo)</div>
                                <input type="file" id="fileInput" class="file-input-hidden" multiple accept=".pdf,.txt,.csv" onchange="handleFileSelect(event)">
                            </div>
                            <div class="uploaded-files-list" id="uploadedFilesList"></div>
                        </div>
                    </div>
                    </div>
                </div>
                </div>
            </div>

                    <!-- Produtos -->
                    <div class="wizard-step wz-tab-full" id="wizard-step-produtos" data-step="produtos" data-agent-tab="produtos">
                <div class="ab-tab-panel ab-tab-panel--full">
                <div class="wz-panel">
                    <div class="wz-produtos-catalog-header">
                        <div>
                            <div class="wz-panel-title">Catálogo de produtos</div>
                            <p class="wz-field-hint">Produtos que o agente pode recomendar nas conversas.</p>
                        </div>
                        <button type="button" class="wz-btn-criar-produto" onclick="abrirModalProdutoAgente()">
                            <i class="fa-solid fa-plus"></i> Criar produto
                        </button>
                    </div>
                    <div class="wz-produtos-grid" id="agenteProdutosList"></div>
                </div>
                </div>
            </div>

                    <!-- Configurações (campos na sidebar) -->
                    <div class="wizard-step wz-step-hidden" id="wizard-step-4" data-step="4"></div>

                    <!-- Ferramentas HTTP -->
                    <div class="wizard-step" id="wizard-step-5" data-step="5" data-agent-tab="ferramentas">
                <div class="wz-step-intro">
                    <div class="wz-step-intro-icon"><i class="fa-solid fa-bolt" aria-hidden="true"></i></div>
                    <div class="wz-step-intro-text">
                        <h4>Ferramentas e automações</h4>
                        <p>Ative ações reais: transferir para humano, notificações, APIs HTTP e mais. Etapa opcional se não precisar agora.</p>
                    </div>
                </div>
                <div class="wz-panel" style="padding:0;overflow:hidden;">
                    <div class="ferramentas-capacidades-header" style="padding:20px 22px 0;margin:0;border:none;">
                        <div class="ferramentas-capacidades-titulo">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon>
                            </svg>
                            Capacidades do Agente
                        </div>
                        <p class="ferramentas-capacidades-desc">Habilite ferramentas para que o agente execute ações além de conversar.</p>
                    </div>

                    <div class="ferramentas-lista" style="padding:16px 22px 22px;">
                        <!-- Ferramenta: Abrir Atendimento (mesmo bloco que Notificar Humano, só gatilho) -->
                        <div class="notify-card wz-ferramenta-legacy" data-ferramenta="abrir-atendimento" id="abrir-atendimento-card-el">
                            <div class="notify-header">
                                <div class="notify-header-inner">
                                    <div class="notify-header-icon">
                                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                            <path d="M3 18v-6a9 9 0 0 1 18 0v6"></path>
                                            <path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z"></path>
                                        </svg>
                                    </div>
                                    <div class="notify-header-text">
                                        <h4 class="ferramenta-bloco-titulo">Abrir Atendimento</h4>
                                        <p class="ferramenta-bloco-desc">Transfere o status da conversa em Aberto e pausa o Agente de IA.</p>
                                    </div>
                                </div>
                                <div class="ferramenta-bloco-toggle">
                                    <label class="switch">
                                        <input type="checkbox" id="ferramentaAbrirAtendimentoSwitch" onchange="toggleAbrirAtendimentoExpand(this.checked)">
                                        <span class="slider-switch"></span>
                                    </label>
                                </div>
                            </div>
                            <div id="abrirAtendimentoExpand" class="notify-config hidden">
                                <div class="notify-field">
                                    <label class="notify-field-label">Quando Ativar (Gatilho)</label>
                                    <div class="notify-input-wrap">
                                        <span class="notify-input-icon">
                                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="16" height="16"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon></svg>
                                        </span>
                                        <input type="text" id="abrirAtendimentoQuandoAtivar" class="notify-input" placeholder="Ex: Quando o cliente pedir para falar com um atendente ou quiser encerrar o chat">
                                    </div>
                                    <p class="notify-field-hint">Descreva quando deseja que a ferramenta seja ativa. Seja extremamente específico.</p>
                                </div>
                                <div class="notify-field">
                                    <label class="notify-field-label">Exemplos <span class="notify-label-tag notify-label-tag--success">Quando ativar</span></label>
                                    <div class="notify-textarea-wrap">
                                        <textarea id="abrirAtendimentoExemplos" class="notify-textarea" placeholder="Ex:
Quero falar com um humano
Preciso de atendente
Pode me transferir?
Encerrar conversa" rows="4"></textarea>
                                    </div>
                                    <p class="notify-field-hint">Uma frase por linha. Esses exemplos serão incluídos na instrução para o agente.</p>
                                </div>
                                <div class="notify-field">
                                    <label class="notify-field-label">Exemplos <span class="notify-label-tag notify-label-tag--danger">Quando não ativar</span></label>
                                    <div class="notify-textarea-wrap">
                                        <textarea id="abrirAtendimentoExemplosNaoAtivar" class="notify-textarea" placeholder="Ex:
Só quero tirar uma dúvida simples
Pode me explicar melhor antes?
Ainda não quero falar com atendente" rows="3"></textarea>
                                    </div>
                                    <p class="notify-field-hint">Uma frase por linha. Esses exemplos ajudam o agente a evitar ativações indevidas.</p>
                                </div>
                            </div>
                        </div>

                        <!-- Ferramenta: Notificar Humano (Expandida) -->
                        <div class="notify-card wz-ferramenta-legacy" data-ferramenta="notificar-humano" id="notify-card-el">
                            <!-- Cabeçalho da Ferramenta (Sempre visível) -->
                            <div class="notify-header">
                                <div class="notify-header-inner">
                                    <div class="notify-header-icon">
                                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                            <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"></path>
                                            <path d="M13.73 21a2 2 0 0 1-3.46 0"></path>
                                        </svg>
                                    </div>
                                    <div class="notify-header-text">
                                        <h4 class="ferramenta-bloco-titulo">Notificar Humano</h4>
                                        <p class="ferramenta-bloco-desc">Envia um alerta ou mensagem no WhatsApp ou e-mail para avisar.</p>
                                    </div>
                                </div>
                                <div class="ferramenta-bloco-toggle">
                                    <label class="switch">
                                        <input type="checkbox" id="toggle-notify-main" onchange="toggleNotifyConfig()">
                                        <span class="slider-switch"></span>
                                    </label>
                                </div>
                            </div>

                            <!-- Área de Configuração (Visível se Ativo) -->
                            <div id="notify-config" class="notify-config hidden">
                                <div id="notify-itens-list" class="notify-itens-list"></div>
                                <button type="button" class="btn-add-another" id="btn-add-notify" onclick="addNotifyItem()">
                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 5v14M5 12h14"></path></svg>
                                    Adicionar outra notificação
                                </button>
                            </div>
                        </div>

                        <!-- Ferramenta: Requisição HTTP -->
                        <div class="notify-card" data-ferramenta="requisicao-http" id="requisicao-http-card-el">
                            <div class="notify-header">
                                <div class="notify-header-inner">
                                    <div class="notify-header-icon">
                                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                            <line x1="22" y1="2" x2="11" y2="13"></line>
                                            <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
                                        </svg>
                                    </div>
                                    <div class="notify-header-text">
                                        <h4 class="ferramenta-bloco-titulo">Requisição HTTP</h4>
                                        <p class="ferramenta-bloco-desc">Crie integrações com APIs externas e arraste a ação para o prompt do agente.</p>
                                    </div>
                                </div>
                            </div>
                            <div id="requisicaoHttpConfig" class="notify-config">
                                <div id="requisicao-http-itens-list" class="http-itens-list"></div>
                                <button type="button" class="btn-add-another" id="btn-add-http" onclick="addHttpItem()">
                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 5v14M5 12h14"></path></svg>
                                    Criar requisição HTTP
                                </button>
                            </div>
                        </div>
                        <div id="http-curl-area-global" class="http-curl-popup hidden" aria-hidden="true">
                            <div class="http-curl-popup-backdrop" onclick="toggleHttpCurlArea(null)"></div>
                            <div class="http-curl-popup-card" role="dialog" aria-modal="true" aria-label="Importar requisição via cURL">
                                <h4 class="http-curl-popup-title">Importar via cURL</h4>
                                <textarea id="http-curl-input-global" class="notify-textarea http-curl-textarea" placeholder="Cole aqui o comando curl..." rows="6"></textarea>
                                <div class="http-curl-actions">
                                    <button type="button" class="http-curl-cancel" onclick="toggleHttpCurlArea(null)">Cancelar</button>
                                    <button type="button" class="http-curl-apply" onclick="aplicarCurlHttpFromGlobal()">Salvar</button>
                                </div>
                            </div>
                        </div>

                        <div class="ferramenta-bloco ferramenta-bloco-em-breve" data-ferramenta="agendamento">
                            <div class="ferramenta-bloco-icon-wrap">
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                    <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                                    <line x1="16" y1="2" x2="16" y2="6"></line>
                                    <line x1="8" y1="2" x2="8" y2="6"></line>
                                    <line x1="3" y1="10" x2="21" y2="10"></line>
                                </svg>
                            </div>
                            <div class="ferramenta-bloco-body">
                                <div class="ferramenta-bloco-titulo-row">
                                    <h4 class="ferramenta-bloco-titulo">Agendamento</h4>
                                    <span class="ferramenta-em-breve">Em breve</span>
                                </div>
                                <p class="ferramenta-bloco-desc">Agende mensagens e ações para serem executadas em data e hora definidas.</p>
                            </div>
                        </div>
                    </div>

                </div>
            </div>

                    <!-- CRM (oculto — via etiqueta no prompt) -->
                    <div class="wizard-step wz-step-hidden" id="wizard-step-6" data-step="6">
                <div class="wz-step-intro">
                    <div class="wz-step-intro-icon"><i class="fa-solid fa-columns" aria-hidden="true"></i></div>
                    <div class="wz-step-intro-text">
                        <h4>Integração com CRM</h4>
                        <p>Vincule o quadro, escolha a etapa inicial e configure o fluxo do funil.</p>
                    </div>
                </div>
                <div class="wz-panel">
                    <div class="wz-panel-title">Vínculo com o funil</div>
                    <div class="wz-crm-grid">
                        <div class="wz-field">
                            <label class="wz-field-label" for="crmQuadroSelect">Quadro CRM</label>
                            <div class="wz-select-wrap">
                                <i class="fa-solid fa-table-columns wz-field-ico" aria-hidden="true"></i>
                                <select id="crmQuadroSelect" class="wz-select" onchange="onCrmQuadroChange()">
                                    <option value="">Selecione um quadro</option>
                                </select>
                                <i class="fa-solid fa-chevron-down wz-field-chevron" aria-hidden="true"></i>
                            </div>
                        </div>
                        <div class="wz-field">
                            <label class="wz-field-label" for="crmEtapaInicialSelect">Etapa inicial <span class="wz-req">*</span></label>
                            <div class="wz-select-wrap">
                                <i class="fa-solid fa-flag wz-field-ico" aria-hidden="true"></i>
                                <select id="crmEtapaInicialSelect" class="wz-select" disabled onchange="onCrmEtapaInicialChange()">
                                    <option value="">Selecione o quadro primeiro</option>
                                </select>
                                <i class="fa-solid fa-chevron-down wz-field-chevron" aria-hidden="true"></i>
                            </div>
                        </div>
                    </div>
                    <div id="crmEtapasConfigContainer" class="crm-etapas-config-list">
                        <div class="crm-config-placeholder" id="crmConfigPlaceholder">
                            <i class="fa-solid fa-route" aria-hidden="true"></i>
                            <p>Selecione o <strong>quadro</strong> e a <strong>etapa inicial</strong> para configurar o funil.</p>
                        </div>
                    </div>
                    <p class="crm-hint-box" id="crmHintMovimentacao" style="display:none;">O agente avalia o gatilho de <strong>todas as etapas</strong> a cada conversa. Se várias condições forem atendidas, move para a etapa <strong>mais avançada</strong> no funil.</p>
                </div>
            </div>

                    <!-- Follow-up -->
                    <div class="wizard-step wz-tab-ativacao" id="wizard-step-followup" data-step="followup" data-agent-tab="followup">
                    <div class="wz-followup-layout" id="followupTabRoot">
                        <div class="wz-followup-hero">
                            <div class="wz-followup-hero-icon"><i class="fa-solid fa-clock-rotate-left"></i></div>
                            <div class="wz-followup-hero-text">
                                <h4>Follow-up</h4>
                                <p>Se o cliente parar de responder, o agente retoma nos prazos abaixo. Não reinicia: o próximo silêncio continua do passo em que parou. Mensagens saem com origem <code>followup</code>.</p>
                            </div>
                            <label class="switch" title="Ativar follow-up">
                                <input type="checkbox" id="followupAtivoSwitch" onchange="followupToggleAtivo(this)">
                                <span class="slider-switch"></span>
                            </label>
                        </div>
                        <div id="followupViewSimples">
                        <div class="wz-ativacao-section wz-followup-cadencia">
                            <div class="wz-followup-section-head">
                                <span class="wz-ativacao-section-title"><i class="fa-solid fa-hourglass-half"></i> Cadência (silêncio)</span>
                                <div style="display:flex;align-items:center;gap:8px;">
                                    <span class="wz-ativacao-count-badge" id="followupPassosCount">1</span>
                                    <button type="button" class="wz-followup-btn-add" onclick="followupAbrirAvancado()">
                                        Avançado <span id="followupEtapasBadge" hidden></span> <i class="fa-solid fa-arrow-right"></i>
                                    </button>
                                </div>
                            </div>
                            <div class="wz-followup-aviso-prioridade" id="followupAvisoAvancado" hidden>
                                <i class="fa-solid fa-triangle-exclamation"></i>
                                <span>Somente o follow-up avançado irá funcionar. Se quiser usar esta cadência, retire o avançado.</span>
                            </div>
                            <div class="wz-followup-passos" id="followupPassosList"></div>
                            <button type="button" class="wz-followup-btn-add" onclick="followupAddPasso()" style="margin-top:8px;">
                                <i class="fa-solid fa-plus"></i> Adicionar passo
                            </button>
                        </div>
                        </div>
                        <div class="wz-followup-avancado" id="followupViewAvancado" hidden>
                            <button type="button" class="wz-followup-back" onclick="followupFecharAvancado()">
                                <i class="fa-solid fa-arrow-left"></i> Voltar
                            </button>
                            <div class="wz-followup-section-head">
                                <span class="wz-ativacao-section-title"><i class="fa-solid fa-layer-group"></i> Etapas do funil</span>
                                <span class="wz-ativacao-count-badge" id="followupEtapasCount">0</span>
                            </div>
                            <p class="wz-field-hint" style="margin:0;">Cada etapa precisa de um critério no formato “cumprida quando…”. Sem isso a etapa é ignorada. Coloque na ordem do funil.</p>
                            <div class="wz-followup-etapas" id="followupEtapasList"></div>
                            <button type="button" class="wz-followup-btn-add" onclick="followupAddEtapa()">
                                <i class="fa-solid fa-plus"></i> Adicionar etapa
                            </button>
                        </div>
                    </div>
                    </div>

                    <!-- Ativação -->
                    <div class="wizard-step wz-tab-ativacao" id="wizard-step-ativacao" data-step="ativacao" data-agent-tab="ativacao">
                    <div class="wz-ativacao-layout">
                        <div class="wz-ativacao-hero">
                            <div class="wz-ativacao-hero-icon"><i class="fa-solid fa-bolt"></i></div>
                            <div class="wz-ativacao-hero-text">
                                <h4>Quando este agente entra na conversa?</h4>
                                <p>Configure gatilhos específicos. Se nenhum bater, valem os agentes padrões da conta.</p>
                            </div>
                            <button type="button" class="wz-btn-roteamento-inline" onclick="abrirModalRoteamentoPadroes()">
                                <i class="fa-solid fa-route"></i> Agentes Padrões
                            </button>
                        </div>
                        <div class="wz-ativacao-section">
                            <div class="wz-ativacao-tipo-grid">
                                <button type="button" class="wz-ativacao-tipo-card" onclick="abrirModalRegraAtivacao('palavra_chave')">
                                    <span class="wz-ativacao-tipo-card-icon"><i class="fa-solid fa-key"></i></span>
                                    <span class="wz-ativacao-tipo-card-label">Palavra-chave</span>
                                    <span class="wz-ativacao-tipo-card-hint">Mensagem contém termo</span>
                                </button>
                                <button type="button" class="wz-ativacao-tipo-card" onclick="abrirModalRegraAtivacao('etiqueta')">
                                    <span class="wz-ativacao-tipo-card-icon"><i class="fa-solid fa-tag"></i></span>
                                    <span class="wz-ativacao-tipo-card-label">Etiqueta</span>
                                    <span class="wz-ativacao-tipo-card-hint">Tem ou não tem etiqueta</span>
                                </button>
                                <button type="button" class="wz-ativacao-tipo-card" onclick="abrirModalRegraAtivacao('crm')">
                                    <span class="wz-ativacao-tipo-card-icon"><i class="fa-solid fa-columns"></i></span>
                                    <span class="wz-ativacao-tipo-card-label">CRM</span>
                                    <span class="wz-ativacao-tipo-card-hint">Está ou não está no funil</span>
                                </button>
                                <button type="button" class="wz-ativacao-tipo-card" onclick="abrirModalRegraAtivacao('setor')">
                                    <span class="wz-ativacao-tipo-card-icon"><i class="fa-solid fa-sitemap"></i></span>
                                    <span class="wz-ativacao-tipo-card-label">Setor</span>
                                    <span class="wz-ativacao-tipo-card-hint">Conversa no setor</span>
                                </button>
                                <button type="button" class="wz-ativacao-tipo-card" onclick="abrirModalRegraAtivacao('horario')">
                                    <span class="wz-ativacao-tipo-card-icon"><i class="fa-solid fa-clock"></i></span>
                                    <span class="wz-ativacao-tipo-card-label">Horário</span>
                                    <span class="wz-ativacao-tipo-card-hint">Dias e faixa de horário</span>
                                </button>
                            </div>
                        </div>
                        <div class="wz-ativacao-section">
                            <div class="wz-ativacao-section-head">
                                <span class="wz-ativacao-section-title"><i class="fa-solid fa-list-check"></i> Regras deste agente</span>
                                <span class="wz-ativacao-count-badge" id="ativacaoRegrasCountBadge">0</span>
                            </div>
                            <div class="wz-ativacao-list" id="agenteAtivacaoRegrasList"></div>
                        </div>
                    </div>
            </div>
                    </div>

                    <!-- Footer do Wizard -->
                <div class="wizard-footer">
                    <div class="wizard-footer-left">
                        <button type="button" class="btn-wizard-back" id="btnWizardBack" onclick="wizardPrev()" style="display: none;"><i class="fa-solid fa-arrow-left" aria-hidden="true"></i> Voltar</button>
                    </div>
                    <div class="wizard-footer-center" id="wizardFooterDots" aria-hidden="true"></div>
                    <div class="wizard-footer-actions">
                        <button type="button" class="btn-wizard-skip" id="btnWizardSkip" onclick="wizardSkip()" style="display: none;">Pular etapa</button>
                        <button type="button" class="btn-wizard-skip" id="btnWizardSkipFinish" onclick="wizardSkipAndFinish()" style="display: none;">Pular e concluir</button>
                        <button type="button" class="btn-wizard-next" id="btnWizardNext" onclick="wizardNext()">Continuar <i class="fa-solid fa-arrow-right" aria-hidden="true"></i></button>
                        <button type="button" class="btn-wizard-finish" id="btnCriarAgente" onclick="criarAgente()" style="display: none;"><i class="fa-solid fa-check" aria-hidden="true"></i> Criar agente</button>
                    </div>
                </div>
                <!-- Footer do modo Editar (mostra em edit-mode) -->
                <div class="edit-footer" id="editFooter">
                    <button type="button" class="btn-edit-cancel" onclick="fecharModalCriarAgente()">Cancelar</button>
                    <button type="button" class="btn-edit-save" onclick="criarAgente()"><i class="fa-solid fa-check"></i> Salvar Alterações</button>
                </div>
            </div>
        </div>
        </div>
    </div>

    <!-- Modal de Criar Instruções com Ajuda -->
    <div class="criar-instrucoes-modal" id="criarInstrucoesModal">
        <div class="criar-instrucoes-modal-content">
            <div class="criar-instrucoes-modal-header">
                <h3>Criar Instruções</h3>
                <button class="criar-instrucoes-close-btn" onclick="fecharModalCriarInstrucoes()">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <line x1="18" y1="6" x2="6" y2="18"></line>
                        <line x1="6" y1="6" x2="18" y2="18"></line>
                    </svg>
                </button>
            </div>

            <!-- Indicador de Etapas -->
            <div class="etapa-indicador" id="etapaIndicador"></div>

            <!-- Conteúdo das Etapas -->
            <div class="etapa-conteudo" id="etapaConteudo">
                <!-- Conteúdo será preenchido dinamicamente -->
            </div>

            <!-- Animação de Carregamento -->
            <div class="loading-instrucoes" id="loadingInstrucoes">
                <div class="loading-spinner-inst"></div>
                <div class="loading-frases" id="loadingFrases">
                    <!-- Frases serão adicionadas dinamicamente -->
                </div>
            </div>
        </div>
    </div>
    <!-- Fim Modal de Criar Instruções -->

    <!-- Modal Confirmar Exclusão Agente -->
    <div class="criar-quadro-modal" id="modalExcluirAgente">
        <div class="criar-quadro-modal-content" style="border: 2px solid #ff4444; background: rgba(255, 68, 68, 0.1);">
            <button class="modal-close-btn" onclick="fecharModalExcluirAgente()">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <line x1="18" y1="6" x2="6" y2="18"></line>
                    <line x1="6" y1="6" x2="18" y2="18"></line>
                </svg>
            </button>
            <h3 style="color: #ff4444;">Tem certeza que deseja excluir este agente?</h3>
            <p style="color: #ccc; margin: 15px 0;" id="mensagemExcluirAgente">Ao clicar em confirmar, o agente <strong id="nomeAgenteExcluir"></strong> será excluído permanentemente. Esta ação não pode ser desfeita.</p>
            <div class="modal-footer">
                <button class="btn-modal-cancel" onclick="fecharModalExcluirAgente()" style="background: rgba(255, 255, 255, 0.25) !important; border: 2px solid rgba(255, 255, 255, 0.6) !important; color: white !important; font-weight: 600;">Cancelar</button>
                <button class="btn-modal-create" id="btnConfirmarExcluirAgente" onclick="confirmarExcluirAgente()" style="background: #ff4444; border-color: #ff4444;">Confirmar</button>
            </div>
        </div>
    </div>

    <!-- Modal Confirmar Exclusão Conhecimento -->
    <div class="criar-quadro-modal" id="modalExcluirConhecimento">
        <div class="criar-quadro-modal-content" style="border: 2px solid #ff4444; background: rgba(255, 68, 68, 0.1);">
            <button class="modal-close-btn" onclick="fecharModalExcluirConhecimento()">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <line x1="18" y1="6" x2="6" y2="18"></line>
                    <line x1="6" y1="6" x2="18" y2="18"></line>
                </svg>
            </button>
            <h3 style="color: #ff4444;">Tem certeza que deseja excluir este conhecimento?</h3>
            <p style="color: #ccc; margin: 15px 0;" id="mensagemExcluirConhecimento">Ao clicar em confirmar, o conhecimento <strong id="nomeExcluirConhecimento"></strong> será excluído permanentemente. Esta ação não pode ser desfeita.</p>
            <div class="modal-footer">
                <button class="btn-modal-cancel" onclick="fecharModalExcluirConhecimento()" style="background: rgba(255, 255, 255, 0.25) !important; border: 2px solid rgba(255, 255, 255, 0.6) !important; color: white !important; font-weight: 600;">Cancelar</button>
                <button class="btn-modal-create" id="btnConfirmarExcluirConhecimento" onclick="confirmarExcluirConhecimento()" style="background: #ff4444; border-color: #ff4444;">Confirmar</button>
            </div>
        </div>
    </div>

    <!-- Modal configurar ação no prompt -->
    <div class="criar-quadro-modal modal-prompt-acao" id="modalPromptAcao">
        <div class="criar-quadro-modal-content modal-prompt-acao-content">
            <button class="modal-close-btn" type="button" onclick="fecharModalPromptAcao()" aria-label="Fechar">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <line x1="18" y1="6" x2="6" y2="18"></line>
                    <line x1="6" y1="6" x2="18" y2="18"></line>
                </svg>
            </button>
            <h3 id="modalPromptAcaoTitulo">Configurar ação</h3>
            <div id="modalPromptAcaoBody" class="modal-prompt-acao-body"></div>
            <div class="modal-footer">
                <button type="button" class="btn-modal-cancel" onclick="fecharModalPromptAcao()">Cancelar</button>
                <button type="button" class="btn-modal-create" id="btnConfirmarPromptAcao" onclick="confirmarPromptAcao()"><i class="fa-solid fa-plus"></i> Inserir no prompt</button>
            </div>
        </div>
    </div>

    <!-- Modal cadastro de produto -->
    <div class="criar-quadro-modal modal-produto-agente" id="modalProdutoAgente" onclick="if(event.target===this)fecharModalProdutoAgente()">
        <div class="criar-quadro-modal-content modal-produto-agente-content">
            <button class="modal-close-btn" type="button" onclick="fecharModalProdutoAgente()" aria-label="Fechar">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <line x1="18" y1="6" x2="6" y2="18"></line>
                    <line x1="6" y1="6" x2="18" y2="18"></line>
                </svg>
            </button>
            <h3 id="modalProdutoAgenteTitulo">Novo produto</h3>
            <div class="wz-produto-modal-foto-wrap">
                <div class="wz-produto-midias-preview" id="produtoMidiasPreview"></div>
                <div class="wz-produto-modal-foto-actions">
                    <button type="button" class="ab-tool-btn" onclick="document.getElementById('produtoFotoInput').click()">
                        <i class="fa-solid fa-photo-film"></i> Adicionar imagens ou vídeos
                    </button>
                    <p class="wz-produto-modal-foto-hint">Selecione até 20 arquivos. Eles serão enviados e o produto guardará somente os links.</p>
                </div>
            </div>
            <input type="file" id="produtoFotoInput" accept="image/*,video/*" multiple class="file-input-hidden" onchange="previewProdutoMidias(event)">
            <div class="wz-produto-form-grid">
                <div class="wz-field">
                    <label class="wz-field-label" for="produtoNomeInput">Nome <span class="wz-req">*</span></label>
                    <input type="text" id="produtoNomeInput" class="wz-input" placeholder="Nome do produto" autocomplete="off">
                </div>
                <div class="wz-field">
                    <label class="wz-field-label" for="produtoValorInput">Valor (R$)</label>
                    <input type="text" id="produtoValorInput" class="wz-input" placeholder="0,00" autocomplete="off">
                </div>
            </div>
            <div class="wz-field">
                <label class="wz-field-label" for="produtoDescricaoInput">Descrição</label>
                <textarea id="produtoDescricaoInput" class="notify-textarea" rows="4" placeholder="Descreva o produto para o agente recomendar"></textarea>
            </div>
            <div class="modal-footer">
                <button type="button" class="btn-modal-cancel" onclick="fecharModalProdutoAgente()">Cancelar</button>
                <button type="button" class="btn-modal-create" onclick="salvarProdutoAgente()"><i class="fa-solid fa-check"></i> Salvar produto</button>
            </div>
        </div>
    </div>

    <!-- Modal regra de ativação -->
    <div class="criar-quadro-modal modal-prompt-acao modal-ativacao-regra" id="modalRegraAtivacao">
        <div class="criar-quadro-modal-content modal-prompt-acao-content modal-ativacao-content">
            <button class="modal-close-btn" type="button" onclick="fecharModalRegraAtivacao()" aria-label="Fechar">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line>
                </svg>
            </button>
            <div class="ativacao-regra-head">
                <div class="ativacao-regra-head-icon" id="modalRegraAtivacaoIcon"><i class="fa-solid fa-bolt"></i></div>
                <div class="ativacao-regra-head-text">
                    <h3 id="modalRegraAtivacaoTitulo">Nova regra</h3>
                    <p id="modalRegraAtivacaoSubtitulo">Configure quando este agente entra na conversa.</p>
                </div>
            </div>
            <div id="modalRegraAtivacaoBody" class="modal-prompt-acao-body modal-ativacao-body"></div>
            <div class="modal-footer">
                <button type="button" class="btn-modal-cancel" onclick="fecharModalRegraAtivacao()">Cancelar</button>
                <button type="button" class="btn-modal-create" onclick="salvarModalRegraAtivacao()"><i class="fa-solid fa-check"></i> Salvar regra</button>
            </div>
        </div>
    </div>

    <!-- Modal roteamento padrões -->
    <div class="criar-quadro-modal modal-prompt-acao modal-roteamento-padroes" id="modalRoteamentoPadroes">
        <div class="criar-quadro-modal-content modal-prompt-acao-content modal-roteamento-content">
            <button class="modal-close-btn" type="button" onclick="fecharModalRoteamentoPadroes()" aria-label="Fechar">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line>
                </svg>
            </button>
            <div class="roteamento-modal-head">
                <div class="roteamento-modal-head-icon"><i class="fa-solid fa-route"></i></div>
                <div>
                    <h3>Agentes Padrões</h3>
                    <p>Define quem responde quando nenhuma regra de ativação do agente corresponde.</p>
                </div>
            </div>
            <div class="modal-roteamento-body">
                <div class="roteamento-section roteamento-section--global">
                    <div class="roteamento-section-label"><i class="fa-solid fa-globe"></i> Agente padrão global</div>
                    <div class="roteamento-global-card">
                        <p class="wz-field-hint" style="margin:0 0 12px;">Vale para todas as conexões quando não houver padrão específico.</p>
                        <div class="wz-select-wrap">
                            <i class="fa-solid fa-robot wz-field-ico" aria-hidden="true"></i>
                            <select id="roteamentoAgenteGlobal" class="wz-select" onchange="atualizarPreviewRoteamentoGlobal()">
                                <option value="">Nenhum — IA não entra automaticamente</option>
                            </select>
                            <i class="fa-solid fa-chevron-down wz-field-chevron"></i>
                        </div>
                        <div id="roteamentoGlobalPreview" class="roteamento-agente-preview-wrap"></div>
                    </div>
                </div>
                <div class="roteamento-section">
                    <div class="roteamento-section-label"><i class="fa-brands fa-whatsapp"></i> Agente padrão por conexão</div>
                    <div id="roteamentoConexoesWrap" class="roteamento-conexoes-list"></div>
                </div>
            </div>
            <div class="modal-footer">
                <button type="button" class="btn-modal-cancel" onclick="fecharModalRoteamentoPadroes()">Cancelar</button>
                <button type="button" class="btn-modal-create" onclick="salvarModalRoteamentoPadroes()"><i class="fa-solid fa-check"></i> Salvar agentes padrões</button>
            </div>
        </div>
    </div>

    <!-- Modal de Tela Cheia para Instruções -->
    <div class="fullscreen-instrucoes-modal" id="fullscreenInstrucoesModal">
        <div class="fullscreen-instrucoes-content">
            <div class="fullscreen-instrucoes-header">
                <h3>Instruções do Agente</h3>
                <button class="fullscreen-close-btn" onclick="fecharFullscreenInstrucoes()">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <line x1="18" y1="6" x2="6" y2="18"></line>
                        <line x1="6" y1="6" x2="18" y2="18"></line>
                    </svg>
                    Fechar
                </button>
            </div>
            <div class="fullscreen-instrucoes-body">
                <div class="fullscreen-editor-panel">
                    <div id="fullscreenInstrucoesTextarea" class="rich-text-editor" contenteditable="true" role="textbox" aria-multiline="true" placeholder="Digite as instruções para o agente..."></div>
                </div>
            </div>
        </div>
    </div>

    <!-- Biblioteca Marked para converter Markdown para HTML -->

</div></div>
</template>
