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
                        <h1 class="wizard-title">Campanha de E-mail</h1>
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
                                <span class="stepper-label">Envio</span>
                            </div>
                        </div>

                        <form id="dispatchForm">
                            <!-- =================== STEP 1: DESTINO =================== -->
                            <div class="step-content active" id="stepContent1">
                                <div class="step-card">
                                    <h2 class="step-card-title">Para quem vamos enviar?</h2>
                                    <p class="step-card-desc">Escolha o remetente e filtre os contatos que têm e-mail.</p>

                                    <div class="campaign-name-section">
                                        <label class="section-title" for="campaignName">Nome da campanha *</label>
                                        <input type="text" id="campaignName" name="campaignName" class="campaign-name-input" placeholder="Ex: Campanha de reativação março/2026" maxlength="120" required>
                                    </div>

                                    <div class="connections-section">
                                        <div class="connections-header">
                                            <label class="section-title">Remetente *</label>
                                            <div class="connections-header-buttons">
                                                <button type="button" class="refresh-connections-btn-small" onclick="loadRemetentes()" title="Atualizar remetentes">
                                                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                                        <polyline points="23,4 23,10 17,10"></polyline>
                                                        <polyline points="1,20 1,14 7,14"></polyline>
                                                        <path d="M20.49 9A9 9 0 0 0 5.64 5.64L1 10m22 4l-4.64 4.36A9 9 0 0 1 3.51 15"></path>
                                                    </svg>
                                                </button>
                                            </div>
                                        </div>
                                        <p class="section-desc">Selecione o remetente SMTP cadastrado em Configurações → E-mail.</p>
                                        <div id="remetentesContainer">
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
                                                <div class="audience-metric-label">Contatos com e-mail</div>
                                                <div class="audience-metric-value" id="eligibleContactsCount">0</div>
                                                <div class="audience-metric-status" id="eligibleContactsStatus">Somente contatos que possuem e-mail</div>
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
                                    <p class="step-card-desc">Escreva o assunto e o HTML do e-mail. À direita você vê o preview.</p>

                                    <div class="campaign-name-section" style="margin-bottom: 20px;">
                                        <label class="section-title" for="emailSubject">Assunto do e-mail *</label>
                                        <input type="text" id="emailSubject" class="email-subject-input" placeholder="Ex: Novidades da semana para você, <nome>" maxlength="200">
                                    </div>

                                    <div id="emailVariablesContainer" class="variables-container" style="margin-bottom: 16px;"></div>

                                    <div class="email-editor-layout">
                                        <div>
                                            <label class="section-title" for="emailHtmlContent">HTML do e-mail *</label>
                                            <div class="email-html-wrap">
                                                <pre class="email-html-highlight" id="emailHtmlHighlight" aria-hidden="true"></pre>
                                                <textarea id="emailHtmlContent" class="email-html-field" spellcheck="false"></textarea>
                                            </div>
                                        </div>
                                        <div>
                                            <label class="section-title">Preview</label>
                                            <iframe id="emailPreviewFrame" class="email-preview-frame" title="Preview do e-mail"></iframe>
                                        </div>
                                    </div>

                                    <div class="email-ai-block">
                                        <button type="button" class="email-ai-btn" id="emailAiBtn" onclick="togglePainelEmailIA()">
                                            <i class="fa-solid fa-wand-magic-sparkles"></i>
                                            <span id="emailAiBtnText">Criar e-mail com IA</span>
                                        </button>
                                        <div class="email-ai-hint" id="emailAiHint">A IA usa os créditos do seu plano.</div>
                                        <div id="emailAiExtra" class="email-ai-panel">
                                            <textarea id="aiInstructions" class="ai-textarea" placeholder="Descreva o e-mail. Ex: tom institucional, oferta de 20%, call-to-action no final..."></textarea>
                                            <button type="button" class="generate-ai-btn" id="emailAiGerarBtn" onclick="gerarEmailComIA()">
                                                <i class="fa-solid fa-sparkles"></i>
                                                <span id="emailAiGerarBtnText">Gerar</span>
                                            </button>
                                        </div>
                                    </div>
                                    <div id="messagesContainer" style="display:none;"></div>
                                </div>
                            </div>

                            <!-- =================== STEP 3: REGRAS =================== -->
                            <div class="step-content" id="stepContent3" style="display:none;">
                                <div class="step-card">
                                    <h2 class="step-card-title">Agendamento</h2>
                                    <p class="step-card-desc">Agende o disparo ou envie imediatamente.</p>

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
