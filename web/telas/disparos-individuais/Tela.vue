<script setup>
import AppSidebar from '@/componentes/AppSidebar.vue';
import MenuMobile from '@/componentes/MenuMobile.vue';
</script>

<template>
    <div class="toast-container" id="toastContainer"></div>

    <MenuMobile />

    <div class="app-layout">
        <!-- Sidebar (Dashboard Style) -->
        <AppSidebar ativo="disparos" ativo-navega />

        <!-- Main Content Wrapper -->
        <div class="main-content-wrapper">
            <!-- Wizard Header -->
            <div class="wizard-header">
                <div class="wizard-header-left">
                    <button class="wizard-back-arrow" onclick="navigateToPage('__HUB_BACK_URL__/disparos')">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <path d="M19 12H5"></path>
                            <polyline points="12,19 5,12 12,5"></polyline>
                        </svg>
                    </button>
                    <div>
                        <h1 class="wizard-title">Criar Nova Campanha</h1>
                        <p class="wizard-subtitle">Assistente passo a passo</p>
                    </div>
                </div>
                <div class="wizard-header-right">
                    <span class="wizard-step-indicator">Etapa <span id="currentStepLabel">1</span> de 3</span>
                </div>
            </div>

            <!-- Wizard Body: Split layout -->
            <div class="wizard-body">
                <!-- Left Column: Form -->
                <div class="wizard-form-column">
                    <div class="wizard-form-inner">
                        <!-- Stepper -->
                        <div class="wizard-stepper">
                            <div class="stepper-line-bg"></div>
                            <div class="stepper-line-progress" id="stepperProgress"></div>
                            <div class="stepper-step active" id="stepperStep1" onclick="goToStep(1)">
                                <div class="stepper-circle">
                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><circle cx="12" cy="12" r="8"></circle></svg>
                                </div>
                                <span class="stepper-label">Destino</span>
                            </div>
                            <div class="stepper-step" id="stepperStep2" onclick="goToStep(2)">
                                <div class="stepper-circle"><span>2</span></div>
                                <span class="stepper-label">Mensagem</span>
                            </div>
                            <div class="stepper-step" id="stepperStep3" onclick="goToStep(3)">
                                <div class="stepper-circle"><span>3</span></div>
                                <span class="stepper-label">Regras</span>
                            </div>
                        </div>

                        <form id="dispatchForm">
                            <!-- =================== STEP 1: DESTINO =================== -->
                            <div class="step-content active" id="stepContent1">
                                <div class="step-card">
                                    <h2 class="step-card-title">Para quem vamos enviar?</h2>
                                    <p class="step-card-desc">Escolha as conexões e listas de contatos para o disparo.</p>

                                    <div class="campaign-name-section">
                                        <label class="section-title" for="campaignName">Nome da campanha *</label>
                                        <input type="text" id="campaignName" name="campaignName" class="campaign-name-input" placeholder="Ex: Campanha de reativação março/2026" maxlength="120" required>
                                    </div>

                                    <!-- Connections Section -->
                                    <div class="connections-section">
                                        <div class="connections-header">
                                            <label class="section-title">Conexões disponíveis *</label>
                                            <div class="connections-header-buttons">
                                                <button type="button" class="select-active-btn" onclick="selectActiveConnections()" title="Selecionar conexões ativas">
                                                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                                        <polyline points="20,6 9,17 4,12"></polyline>
                                                    </svg>
                                                    Selecionar ativas
                                                </button>
                                                <button type="button" class="refresh-connections-btn-small" onclick="loadConnections()" title="Atualizar conexões">
                                                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                                        <polyline points="23,4 23,10 17,10"></polyline>
                                                        <polyline points="1,20 1,14 7,14"></polyline>
                                                        <path d="M20.49 9A9 9 0 0 0 5.64 5.64L1 10m22 4l-4.64 4.36A9 9 0 0 1 3.51 15"></path>
                                                    </svg>
                                                </button>
                                            </div>
                                        </div>
                                        <p class="section-desc">Selecione uma ou mais conexões para o disparo. O sistema alternará entre as conexões selecionadas.</p>
                                        <div id="connectionsContainer">
                                            <div class="loading-connections-container">
                                                <div class="loading-skeleton-connection-card">
                                                    <div class="skeleton-status-pill"></div>
                                                    <div class="skeleton-header">
                                                        <div class="skeleton-avatar"></div>
                                                        <div class="skeleton-info">
                                                            <div class="skeleton-line-name"></div>
                                                            <div class="skeleton-line-phone"></div>
                                                        </div>
                                                    </div>
                                                </div>
                                                <div class="loading-skeleton-connection-card">
                                                    <div class="skeleton-status-pill"></div>
                                                    <div class="skeleton-header">
                                                        <div class="skeleton-avatar"></div>
                                                        <div class="skeleton-info">
                                                            <div class="skeleton-line-name"></div>
                                                            <div class="skeleton-line-phone"></div>
                                                        </div>
                                                    </div>
                                                </div>
                                                <div class="loading-skeleton-connection-card">
                                                    <div class="skeleton-status-pill"></div>
                                                    <div class="skeleton-header">
                                                        <div class="skeleton-avatar"></div>
                                                        <div class="skeleton-info">
                                                            <div class="skeleton-line-name"></div>
                                                            <div class="skeleton-line-phone"></div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    <!-- Segmentação Section -->
                                    <div class="lists-section">
                                        <div class="lists-header">
                                            <div class="segment-main-title">
                                                <span class="segment-main-title-icon">
                                                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                                        <path d="M20.59 13.41L11 3.83a2 2 0 0 0-1.41-.58H4a2 2 0 0 0-2 2v5.59a2 2 0 0 0 .58 1.41L12.17 22a2 2 0 0 0 2.83 0l5.59-5.59a2 2 0 0 0 0-2.83z"></path>
                                                        <line x1="7" y1="7" x2="7.01" y2="7"></line>
                                                    </svg>
                                                </span>
                                                <label class="section-title segment-main-title-label">Segmentação por Etiquetas e CRM</label>
                                            </div>
                                            <button type="button" class="refresh-lists-btn-small" onclick="loadSegments()" title="Atualizar segmentação">
                                                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                                    <polyline points="23,4 23,10 17,10"></polyline>
                                                    <polyline points="1,20 1,14 7,14"></polyline>
                                                    <path d="M20.49 9A9 9 0 0 0 5.64 5.64L1 10m22 4l-4.64 4.36A9 9 0 0 1 3.51 15"></path>
                                                </svg>
                                            </button>
                                        </div>
                                        <p class="section-desc">Selecione etiquetas e/ou etapas de CRM. Você pode combinar várias seleções ao mesmo tempo.</p>
                                        <div class="segment-subtitle">Filtrar pelo funil (CRM)</div>
                                        <div class="crm-filter-builder">
                                            <select id="crmSelect" class="segment-select" onchange="onCrmChange()">
                                                <option value="">Selecione um CRM</option>
                                            </select>
                                            <select id="crmStageSelect" class="segment-select" onchange="toggleAddStageButton()">
                                                <option value="">Selecione uma etapa</option>
                                            </select>
                                            <button type="button" id="addCrmStageBtn" class="segment-add-btn" onclick="addSelectedCrmStage()" disabled>Selecionar etapa</button>
                                        </div>
                                        <div id="crmSelectedStages" class="crm-selected-list"></div>
                                        <div class="segment-subtitle">Filtrar por etiquetas</div>
                                        <div id="listsContainer">
                                            <div class="loading-lists-container">
                                                <div class="loading-skeleton-list-card">
                                                    <div class="skeleton-icon"></div>
                                                    <div class="skeleton-line"></div>
                                                </div>
                                                <div class="loading-skeleton-list-card">
                                                    <div class="skeleton-icon"></div>
                                                    <div class="skeleton-line"></div>
                                                </div>
                                                <div class="loading-skeleton-list-card">
                                                    <div class="skeleton-icon"></div>
                                                    <div class="skeleton-line"></div>
                                                </div>
                                            </div>
                                        </div>
                                        <div class="audience-summary" id="audienceSummary">
                                            <div class="audience-summary-title">Resumo do Público</div>
                                            <div class="audience-summary-desc">Estimativa baseada nos filtros selecionados.</div>
                                            <div class="audience-metric">
                                                <div class="audience-metric-label">Contatos Elegíveis</div>
                                                <div class="audience-metric-value" id="eligibleContactsCount">0</div>
                                                <div class="audience-metric-status" id="eligibleContactsStatus">Todos os contatos selecionados</div>
                                            </div>
                                            <div class="applied-filters">
                                                <h4>Filtros Aplicados</h4>
                                                <div class="filter-row">
                                                    <div class="filter-row-title">Etapas CRM</div>
                                                    <div class="filter-row-value" id="filterCrmStages">Nenhuma etapa selecionada</div>
                                                </div>
                                                <div class="filter-row">
                                                    <div class="filter-row-title">Etiquetas</div>
                                                    <div class="filter-row-value" id="filterEtiquetas">Nenhuma etiqueta selecionada</div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <!-- =================== STEP 2: MENSAGEM =================== -->
                            <div class="step-content" id="stepContent2" style="display:none;">
                                <div class="step-card">
                                    <h2 class="step-card-title">O que vamos enviar?</h2>
                                    <p class="step-card-desc">Crie variações de mensagens. O sistema enviará apenas 1 mensagem por contato (escolhida aleatoriamente).</p>

                                    <div class="template-disparo-section" id="templateDisparoSection" hidden>
                                        <label class="section-title" for="templateDisparoSelect">Template de disparo</label>
                                        <select id="templateDisparoSelect" class="segment-select" onchange="onTemplateDisparoChange()">
                                            <option value="">Nenhum (escrever as mensagens)</option>
                                        </select>
                                        <div class="template-disparo-hint">Templates prontos criados pelos administradores em Configurações &gt; Templates de Disparo.</div>
                                        <div class="template-disparo-vazio" id="templateDisparoVazio" hidden>Esta conta só permite disparos com template, mas nenhum template foi criado ainda. Peça a um administrador para criar em Configurações &gt; Templates de Disparo.</div>
                                        <div class="template-disparo-resumo" id="templateDisparoResumo" hidden></div>
                                    </div>

                                    <div class="messages-section" id="messagesSection">
                                        <label class="section-title">Mensagens a serem enviadas *</label>
                                        <div id="messagesContainer">
                                            <!-- Mensagens serão adicionadas aqui dinamicamente -->
                                        </div>
                                        <button type="button" class="add-message-btn" id="addMessageBtn">
                                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                                <line x1="12" y1="5" x2="12" y2="19"></line>
                                                <line x1="5" y1="12" x2="19" y2="12"></line>
                                            </svg>
                                            Adicionar Mensagem
                                        </button>

                                        <!-- Advanced Settings Section -->
                                        <div class="advanced-settings-section">
                                            <div class="advanced-settings-label">Configurações avançadas:</div>
                                            <div class="advanced-settings-container">
                                                <div class="setting-item">
                                                    <div class="setting-info">
                                                        <div class="setting-title">
                                                            <svg class="chatgpt-icon" width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                                                                <path d="M22.2819 9.8211a5.9847 5.9847 0 0 0-.5157-4.9108 6.0462 6.0462 0 0 0-6.5098-2.9A6.0651 6.0651 0 0 0 4.9807 4.1818a5.9847 5.9847 0 0 0-3.9977 2.9 6.0462 6.0462 0 0 0 .7427 7.0966 5.98 5.98 0 0 0 .511 4.9107 6.051 6.051 0 0 0 6.5146 2.9001A5.9847 5.9847 0 0 0 13.2599 24a6.0557 6.0557 0 0 0 5.7718-4.2058 5.9894 5.9894 0 0 0 3.9977-2.9001 6.0557 6.0557 0 0 0-.7475-7.0729zm-9.022 12.6081a4.4755 4.4755 0 0 1-2.8764-1.0408l.1419-.0804 4.7783-2.7582a.7948.7948 0 0 0 .3927-.6813v-6.7369l2.02 1.1686a.071.071 0 0 1 .038.052v5.5826a4.504 4.504 0 0 1-4.4945 4.4944zm-9.6607-4.1254a4.4708 4.4708 0 0 1-.5346-3.0137l.142-.0852 4.783-2.7582a.7712.7712 0 0 0 .7806 0l5.8428 3.3685v2.3324a.0804.0804 0 0 1-.0332.0615L9.74 19.9502a4.4992 4.4992 0 0 1-6.1408-1.6464zM2.3408 7.8956a4.485 4.485 0 0 1 2.3655-1.9728V11.6a.7664.7664 0 0 0 .3879.6765l5.8144 3.3543-2.0201 1.1685a.0757.0757 0 0 1-.071 0l-4.8303-2.7865A4.504 4.504 0 0 1 2.3408 7.872zm16.5963 3.8558L13.1038 8.364 15.1192 7.2a.0757.0757 0 0 1 .071 0l4.8303 2.7913a4.4944 4.4944 0 0 1-.6765 8.1042v-5.6772a.79.79 0 0 0-.407-.667zm2.0107-3.0231l-.142-.0852-4.7735-2.7818a.7759.7759 0 0 0-.7854 0L9.409 9.2297V6.8974a.0662.0662 0 0 1 .0284-.0615l4.8303-2.7866a4.4992 4.4992 0 0 1 6.6802 4.66zM8.3065 12.863l-2.02-1.1638a.0804.0804 0 0 1-.038-.0567V6.0742a4.4992 4.4992 0 0 1 7.3757-3.4537l-.142.0805L8.704 5.459a.7948.7948 0 0 0-.3927.6813zm1.0976-2.3654l2.602-1.4998 2.6069 1.4998v2.9994l-2.5974 1.4997-2.6067-1.4997Z"></path>
                                                            </svg>
                                                            Gerar mensagens com IA
                                                        </div>
                                                        <div class="setting-description">Utiliza inteligência artificial para criar mensagens personalizadas e persuasivas</div>
                                                    </div>
                                                    <label class="toggle-switch">
                                                        <input type="checkbox" id="aiMessagesToggle" onchange="toggleAIMessages()">
                                                        <span class="toggle-slider"></span>
                                                    </label>
                                                </div>

                                                <!-- AI Settings Container -->
                                                <div id="aiSettingsContainer" class="ai-settings-container" style="display: none;">
                                                    <div class="ai-settings-content">
                                                        <div class="ai-input-group">
                                                            <label for="aiVariationsCount">Quantidade de variações de mensagens:</label>
                                                            <input type="number" id="aiVariationsCount" min="1" max="10" :value.attr="'3'" class="ai-input">
                                                        </div>
                                                        <div class="ai-input-group">
                                                            <label for="aiInstructions">Instruções adicionais:</label>
                                                            <textarea id="aiInstructions" placeholder="Ex: Torne a mensagem mais persuasiva, use tom profissional, inclua call-to-action..." class="ai-textarea"></textarea>
                                                        </div>
                                                        <div class="ai-note">
                                                            <svg class="info-icon" width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                                                                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"></path>
                                                            </svg>
                                                            <span>A mensagem será gerada a partir das mensagens já inseridas e dessas instruções adicionais.</span>
                                                        </div>
                                                        <button type="button" class="generate-ai-btn" onclick="generateAIMessages()">
                                                            <svg class="chatgpt-btn-icon" width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                                                                <path d="M22.2819 9.8211a5.9847 5.9847 0 0 0-.5157-4.9108 6.0462 6.0462 0 0 0-6.5098-2.9A6.0651 6.0651 0 0 0 4.9807 4.1818a5.9847 5.9847 0 0 0-3.9977 2.9 6.0462 6.0462 0 0 0 .7427 7.0966 5.98 5.98 0 0 0 .511 4.9107 6.051 6.051 0 0 0 6.5146 2.9001A5.9847 5.9847 0 0 0 13.2599 24a6.0557 6.0557 0 0 0 5.7718-4.2058 5.9894 5.9894 0 0 0 3.9977-2.9001 6.0557 6.0557 0 0 0-.7475-7.0729zm-9.022 12.6081a4.4755 4.4755 0 0 1-2.8764-1.0408l.1419-.0804 4.7783-2.7582a.7948.7948 0 0 0 .3927-.6813v-6.7369l2.02 1.1686a.071.071 0 0 1 .038.052v5.5826a4.504 4.504 0 0 1-4.4945 4.4944zm-9.6607-4.1254a4.4708 4.4708 0 0 1-.5346-3.0137l.142-.0852 4.783-2.7582a.7712.7712 0 0 0 .7806 0l5.8428 3.3685v2.3324a.0804.0804 0 0 1-.0332.0615L9.74 19.9502a4.4992 4.4992 0 0 1-6.1408-1.6464zM2.3408 7.8956a4.485 4.485 0 0 1 2.3655-1.9728V11.6a.7664.7664 0 0 0 .3879.6765l5.8144 3.3543-2.0201 1.1685a.0757.0757 0 0 1-.071 0l-4.8303-2.7865A4.504 4.504 0 0 1 2.3408 7.872zm16.5963 3.8558L13.1038 8.364 15.1192 7.2a.0757.0757 0 0 1 .071 0l4.8303 2.7913a4.4944 4.4944 0 0 1-.6765 8.1042v-5.6772a.79.79 0 0 0-.407-.667zm2.0107-3.0231l-.142-.0852-4.7735-2.7818a.7759.7759 0 0 0-.7854 0L9.409 9.2297V6.8974a.0662.0662 0 0 1 .0284-.0615l4.8303-2.7866a4.4992 4.4992 0 0 1 6.6802 4.66zM8.3065 12.863l-2.02-1.1638a.0804.0804 0 0 1-.038-.0567V6.0742a4.4992 4.4992 0 0 1 7.3757-3.4537l-.142.0805L8.704 5.459a.7948.7948 0 0 0-.3927.6813zm1.0976-2.3654l2.602-1.4998 2.6069 1.4998v2.9994l-2.5974 1.4997-2.6067-1.4997Z"></path>
                                                            </svg>
                                                            <span>Gerar mensagens com IA</span>
                                                        </button>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <!-- =================== STEP 3: REGRAS =================== -->
                            <div class="step-content" id="stepContent3" style="display:none;">
                                <div class="step-card">
                                    <h2 class="step-card-title">Regras e Agendamento</h2>
                                    <p class="step-card-desc">Defina os horários, intervalos e proteções anti-bloqueio.</p>
                                    <div class="template-disparo-aviso" id="templateRegrasAviso" hidden>
                                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="11" width="18" height="11" rx="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path></svg>
                                        <span>Intervalo, pausa, horário e dias definidos pelo template: não podem ser alterados aqui. Você ainda pode agendar a data.</span>
                                    </div>

                                    <div class="main-schedule-container">
                                        <!-- Agendar disparo -->
                                        <div class="schedule-section">
                                            <div class="schedule-title"><span class="schedule-title-bar"></span>Agendar disparo</div>
                                            <div class="schedule-toggle-row">
                                                <label class="toggle-label">Agendar para data específica</label>
                                                <label class="toggle-switch">
                                                    <input type="checkbox" id="scheduleToggle" onchange="toggleScheduleInput()">
                                                    <span class="toggle-slider"></span>
                                                </label>
                                            </div>
                                            <div class="schedule-input-container" id="scheduleInputContainer" style="display: none;">
                                                <input type="datetime-local" id="scheduleDateTime" class="schedule-datetime-input">
                                            </div>
                                        </div>

                                        <!-- Intervalo -->
                                        <div class="schedule-section">
                                            <div class="schedule-title"><span class="schedule-title-bar"></span>Intervalo entre mensagens</div>
                                            <div class="interval-row">
                                                <input type="number" id="intervalMin" name="intervalMin" min="5" max="300" :value.attr="'30'" required class="interval-input">
                                                <span class="interval-label">e</span>
                                                <input type="number" id="intervalMax" name="intervalMax" min="5" max="300" :value.attr="'60'" required class="interval-input">
                                                <span class="interval-label">segundos</span>
                                            </div>
                                        </div>

                                        <!-- Pausa automática -->
                                        <div class="schedule-section">
                                            <div class="schedule-title"><span class="schedule-title-bar"></span>Pausa automática</div>
                                            <div class="pause-row">
                                                <span class="pause-label">Após</span>
                                                <input type="number" id="pauseAfterMessages" name="pauseAfterMessages" min="1" max="1000" :value.attr="'20'" required class="pause-input">
                                                <span class="pause-label">mensagens, aguardar</span>
                                                <input type="number" id="pauseMinutes" name="pauseMinutes" min="1" max="1440" :value.attr="'10'" required class="pause-input">
                                                <span class="pause-label">minutos</span>
                                            </div>
                                        </div>

                                        <!-- Horário de envio -->
                                        <div class="schedule-section">
                                            <div class="schedule-title"><span class="schedule-title-bar"></span>Horário de envio</div>
                                            <div class="time-row">
                                                <div class="time-input"><input type="text" id="startTime" name="startTime" :value.attr="'08:00'" required inputmode="numeric" maxlength="5" placeholder="HH:MM" autocomplete="off"></div>
                                                <span class="time-label">às</span>
                                                <div class="time-input"><input type="text" id="endTime" name="endTime" :value.attr="'18:00'" required inputmode="numeric" maxlength="5" placeholder="HH:MM" autocomplete="off"></div>
                                            </div>
                                        </div>

                                        <!-- Dias da semana -->
                                        <div class="schedule-section days-section">
                                            <div class="schedule-title"><span class="schedule-title-bar"></span>Dias da semana</div>
                                            <div class="days-grid" id="daysGrid">
                                                <div class="day-btn" data-day="1" onclick="toggleDayBtn(this)"><span class="day-full">SEGUNDA</span><span class="day-abbr">SEG</span></div>
                                                <div class="day-btn" data-day="2" onclick="toggleDayBtn(this)"><span class="day-full">TERÇA</span><span class="day-abbr">TER</span></div>
                                                <div class="day-btn" data-day="3" onclick="toggleDayBtn(this)"><span class="day-full">QUARTA</span><span class="day-abbr">QUA</span></div>
                                                <div class="day-btn" data-day="4" onclick="toggleDayBtn(this)"><span class="day-full">QUINTA</span><span class="day-abbr">QUI</span></div>
                                                <div class="day-btn" data-day="5" onclick="toggleDayBtn(this)"><span class="day-full">SEXTA</span><span class="day-abbr">SEX</span></div>
                                                <div class="day-btn" data-day="6" onclick="toggleDayBtn(this)"><span class="day-full">SÁBADO</span><span class="day-abbr">SAB</span></div>
                                                <div class="day-btn" data-day="0" onclick="toggleDayBtn(this)"><span class="day-full">DOMINGO</span><span class="day-abbr">DOM</span></div>
                                            </div>
                                        </div>
                                    </div>

                                    <div class="dispatch-capacity-panel" id="dispatchCapacityPanel" hidden>
                                        <div class="dispatch-capacity-title">Quantidade de envios por dia</div>
                                        <div class="dispatch-capacity-row">
                                            <div class="dispatch-capacity-metric">
                                                <div class="dispatch-capacity-value" id="statDispatchesTotal">—/dia</div>
                                            </div>
                                            <div class="dispatch-capacity-metric">
                                                <div class="dispatch-capacity-value" id="statDispatchesPerConn">—/dia por conexão</div>
                                            </div>
                                        </div>
                                    </div>

                                    <!-- Validation warnings -->
                                    <div class="error-message" id="validationWarnings">
                                        <div class="warning-messages" id="warningMessages"></div>
                                    </div>

                                    <div class="schedule-toggle-row" style="margin: 20px 0 16px;">
                                        <label class="toggle-label" for="mostrarMensagemToggle">Aparecer mensagem disparada no chat</label>
                                        <label class="toggle-switch">
                                            <input type="checkbox" id="mostrarMensagemToggle" :checked.attr="''">
                                            <span class="toggle-slider"></span>
                                        </label>
                                    </div>

                                    <!-- Dispatch Button -->
                                    <button type="button" class="dispatch-btn" id="dispatchBtn">
                                        <div class="loading-spinner"></div>
                                        <span id="btnText">Iniciar Disparo</span>
                                    </button>
                                </div>

                                <div class="success-message" id="successMessage"></div>
                                <div class="error-message" id="errorMessage"></div>

                                <div class="stats" id="stats" style="display: none;">
                                    <div class="stat-card">
                                        <div class="stat-value" id="statContactsCount">0</div>
                                        <div class="stat-label">Quantidade de contatos</div>
                                    </div>
                                    <div class="stat-card">
                                        <div class="stat-value stat-value-compact" id="statETA">—</div>
                                        <div class="stat-label">Previsão de finalização</div>
                                    </div>
                                </div>
                            </div>
                        </form>
                    </div>

                    <!-- Wizard Navigation Bar (Floating) -->
                    <div class="wizard-nav">
                        <button type="button" class="btn-wizard-back" id="wizardBackBtn" onclick="wizardPrev()">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                <path d="M19 12H5"></path>
                                <polyline points="12,19 5,12 12,5"></polyline>
                            </svg>
                            <span id="wizardBackText">Cancelar</span>
                        </button>
                        <button type="button" class="btn-wizard-next" id="wizardNextBtn" onclick="wizardNext()">
                            <span id="wizardNextText">Próximo Passo</span>
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" id="wizardNextIcon">
                                <path d="M5 12h14"></path>
                                <polyline points="12,5 19,12 12,19"></polyline>
                            </svg>
                        </button>
                    </div>
                </div>

                <!-- Right Column: Phone Preview (visible only on step 2) -->
                <div class="phone-preview" id="phonePreviewColumn" style="display:none;">
                    <div class="phone-preview-title">Preview no Celular</div>
                    <p class="phone-preview-subtitle">Como o cliente vai ver</p>
                    <div class="phone-container">
                        <div class="phone-screen">
                            <div class="whatsapp-header">
                                <div class="contact-avatar">
                                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                                        <circle cx="12" cy="7" r="4"></circle>
                                    </svg>
                                </div>
                                <div class="contact-info">
                                    <div class="contact-name">Contato Exemplo</div>
                                    <div class="contact-status">online</div>
                                </div>
                            </div>
                            <div class="chat-area" id="chatArea">
                                <div class="no-messages">
                                    Digite uma mensagem para ver o preview
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>
