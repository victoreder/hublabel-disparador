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
                                <span class="stepper-label">Template</span>
                            </div>
                            <div class="stepper-step" id="stepperStep3" onclick="goToStep(3)">
                                <div class="stepper-circle"><span>3</span></div>
                                <span class="stepper-label">Agendamento</span>
                            </div>
                        </div>

                        <form id="dispatchForm">
                            <!-- =================== STEP 1: DESTINO =================== -->
                            <div class="step-content active" id="stepContent1">
                                <div class="step-card">
                                    <h2 class="step-card-title">Para quem vamos enviar?</h2>
                                    <p class="step-card-desc">Escolha a conexão API Oficial, etiquetas e/ou etapas de CRM para definir o público.</p>

                                    <div class="campaign-name-section">
                                        <label class="section-title" for="campaignName">Nome da campanha *</label>
                                        <input type="text" id="campaignName" name="campaignName" class="campaign-name-input" placeholder="Ex: Campanha de reativação março/2026" maxlength="120" required>
                                    </div>

                                    <!-- Connections Section -->
                                    <div class="connections-section">
                                        <div class="connections-header">
                                            <label class="section-title">Conexão API Oficial *</label>
                                            <div class="connections-header-buttons">
                                                <button type="button" class="refresh-connections-btn-small" onclick="loadConnections()" title="Atualizar conexões">
                                                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                                        <polyline points="23,4 23,10 17,10"></polyline>
                                                        <polyline points="1,20 1,14 7,14"></polyline>
                                                        <path d="M20.49 9A9 9 0 0 0 5.64 5.64L1 10m22 4l-4.64 4.36A9 9 0 0 1 3.51 15"></path>
                                                    </svg>
                                                </button>
                                            </div>
                                        </div>
                                        <p class="section-desc">Selecione uma conexão API Oficial (Meta). Apenas conexões oficiais aparecem aqui.</p>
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
                                        <div class="api-oficial-tier-warning" id="apiOficialQualityWarning" style="display:none;"></div>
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

                            <!-- =================== STEP 2: TEMPLATE =================== -->
                            <div class="step-content" id="stepContent2" style="display:none;">
                                <div class="step-card">
                                    <h2 class="step-card-title">Qual template enviar?</h2>
                                    <p class="step-card-desc">Escolha um template aprovado da conexão selecionada. Apenas um template por disparo.</p>

                                    <div class="messages-section">
                                        <label class="section-title">Templates aprovados *</label>
                                        <div id="templatesLoading" style="display:none;padding:20px;color:#64748b;font-size:0.875rem;">Carregando templates...</div>
                                        <div id="templatesEmpty" style="display:none;padding:20px;border-radius:12px;border:1px dashed #cbd5e1;color:#64748b;font-size:0.875rem;">
                                            Nenhum template aprovado para esta conexão. Crie e aguarde aprovação em Templates.
                                        </div>
                                        <div class="templates-grid" id="templatesGrid"></div>

                                        <div class="template-preview-box" id="templatePreviewBox" style="display:none;">
                                            <div class="template-preview-title">Prévia do template</div>
                                            <div id="templatePreviewMedia"></div>
                                            <div class="template-preview-header" id="templatePreviewHeader" style="display:none;"></div>
                                            <div class="template-preview-body" id="templatePreviewBody"></div>
                                            <div class="template-preview-footer" id="templatePreviewFooter" style="display:none;"></div>
                                            <div class="template-preview-buttons" id="templatePreviewButtons"></div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <!-- =================== STEP 3: REGRAS =================== -->
                            <div class="step-content" id="stepContent3" style="display:none;">
                                <div class="step-card">
                                    <h2 class="step-card-title">Agendamento</h2>
                                    <p class="step-card-desc">Agende o disparo ou envie imediatamente.</p>

                                    <div class="main-schedule-container">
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

                                        <div class="schedule-section" id="loteSection">
                                            <div class="schedule-title"><span class="schedule-title-bar"></span>Envio em lotes</div>
                                            <div class="schedule-toggle-row">
                                                <label class="toggle-label">Enviar em lotes</label>
                                                <label class="toggle-switch">
                                                    <input type="checkbox" id="loteToggle" onchange="toggleLoteInput()">
                                                    <span class="toggle-slider"></span>
                                                </label>
                                            </div>
                                            <div class="schedule-input-container" id="loteInputContainer" style="display: none;">
                                                <div class="pause-row">
                                                    <input type="number" id="pauseAfterMessages" name="pauseAfterMessages" min="1" max="10000" :value.attr="'50'" class="pause-input">
                                                    <span class="pause-label">mensagens a cada</span>
                                                    <input type="number" id="pauseMinutes" name="pauseMinutes" min="1" max="1440" :value.attr="'5'" class="pause-input">
                                                    <span class="pause-label">minutos</span>
                                                </div>
                                            </div>
                                        </div>

                                        <div class="schedule-section">
                                            <div class="schedule-title"><span class="schedule-title-bar"></span>Avançado</div>
                                            <div class="schedule-toggle-row">
                                                <label class="toggle-label">Usar intervalo, horário e dias</label>
                                                <label class="toggle-switch">
                                                    <input type="checkbox" id="avancadoToggle" onchange="toggleAvancadoInput()">
                                                    <span class="toggle-slider"></span>
                                                </label>
                                            </div>
                                            <div class="schedule-input-container" id="avancadoInputContainer" style="display: none;">
                                                <div class="schedule-section">
                                                    <div class="schedule-title"><span class="schedule-title-bar"></span>Intervalo entre mensagens</div>
                                                    <div class="interval-row">
                                                        <input type="number" id="intervalMin" name="intervalMin" min="5" max="300" :value.attr="'30'" class="interval-input">
                                                        <span class="interval-label">e</span>
                                                        <input type="number" id="intervalMax" name="intervalMax" min="5" max="300" :value.attr="'60'" class="interval-input">
                                                        <span class="interval-label">segundos</span>
                                                    </div>
                                                </div>

                                                <div class="schedule-section">
                                                    <div class="schedule-title"><span class="schedule-title-bar"></span>Pausa automática</div>
                                                    <div class="pause-row">
                                                        <span class="pause-label">Após</span>
                                                        <input type="number" id="avancadoPauseAfterMessages" name="avancadoPauseAfterMessages" min="1" max="1000" :value.attr="'20'" class="pause-input">
                                                        <span class="pause-label">mensagens, aguardar</span>
                                                        <input type="number" id="avancadoPauseMinutes" name="avancadoPauseMinutes" min="1" max="1440" :value.attr="'10'" class="pause-input">
                                                        <span class="pause-label">minutos</span>
                                                    </div>
                                                </div>

                                                <div class="schedule-section">
                                                    <div class="schedule-title"><span class="schedule-title-bar"></span>Horário de envio</div>
                                                    <div class="time-row">
                                                        <div class="time-input"><input type="text" id="startTime" name="startTime" :value.attr="'08:00'" inputmode="numeric" maxlength="5" placeholder="HH:MM" autocomplete="off"></div>
                                                        <span class="time-label">às</span>
                                                        <div class="time-input"><input type="text" id="endTime" name="endTime" :value.attr="'18:00'" inputmode="numeric" maxlength="5" placeholder="HH:MM" autocomplete="off"></div>
                                                    </div>
                                                </div>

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
                                        </div>
                                    </div>

                                    <div class="api-oficial-summary-panel" id="apiOficialSummaryPanel">
                                        <div class="api-oficial-summary-row">
                                            <div>
                                                <div class="api-oficial-summary-label">Contatos no disparo</div>
                                                <div class="api-oficial-summary-value" id="apiOficialContactsCount">0</div>
                                            </div>
                                            <div>
                                                <div class="api-oficial-summary-label">Limite da conexão (24h)</div>
                                                <div class="api-oficial-summary-value" id="apiOficialTierLimit">—</div>
                                            </div>
                                            <div>
                                                <div class="api-oficial-summary-label">Custo prévio (USD)</div>
                                                <div class="api-oficial-summary-value" id="apiOficialCostEstimate">$0,00</div>
                                            </div>
                                        </div>
                                        <div class="api-oficial-tier-warning" id="apiOficialTierWarning" style="display:none;"></div>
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
