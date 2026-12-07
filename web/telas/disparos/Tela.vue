<script setup>
import AppSidebar from '@/componentes/AppSidebar.vue';
import MenuMobile from '@/componentes/MenuMobile.vue';
</script>

<template>
    <div class="toast-container" id="toastContainer"></div>

    <MenuMobile />

    <div class="app-layout">
        <!-- Sidebar -->
        <AppSidebar ativo="disparos" ativo-navega />

        <!-- Main Content -->
        <div class="main-content">
            <!-- Page Header -->
            <div class="page-header">
                <div>
                    <h1>Campanhas e Disparos</h1>
                    <p>Crie, acompanhe e otimize seus envios de mensagens em massa.</p>
                </div>
                <div class="page-header-actions">
                    <button class="btn-nova-campanha" onclick="abrirModalNovaCampanha()">
                        Nova Campanha
                    </button>
                </div>

                <!-- Modal: Escolher tipo de disparo -->
                <div id="modalNovaCampanha" class="modal-nova-campanha-backdrop" style="display:none;" onclick="if(event.target===this)this.style.display='none'">
                    <div class="modal-nova-campanha-panel">
                        <button type="button" class="modal-nova-campanha-close" onclick="document.getElementById('modalNovaCampanha').style.display='none'" aria-label="Fechar"><i class="fa-solid fa-xmark"></i></button>
                        <h3 class="modal-nova-campanha-title">Nova Campanha</h3>
                        <p class="modal-nova-campanha-subtitle">Escolha o tipo de disparo que deseja criar</p>
                        <div class="modal-nova-campanha-options">
                            <button type="button" class="modal-nova-campanha-option" onclick="navigateToPage('__HUB_BACK_URL__/disparos-individuais')">
                                <div class="modal-nova-campanha-option-icon"><i class="fa-solid fa-user" aria-hidden="true"></i></div>
                                <span class="modal-nova-campanha-option-title">Individuais</span>
                                <span class="modal-nova-campanha-option-desc">Enviar para contatos<br>de uma lista</span>
                            </button>
                            <button type="button" class="modal-nova-campanha-option" onclick="navigateToPage('__HUB_BACK_URL__/disparos-grupos')">
                                <div class="modal-nova-campanha-option-icon"><i class="fa-solid fa-users" aria-hidden="true"></i></div>
                                <span class="modal-nova-campanha-option-title">Grupos</span>
                                <span class="modal-nova-campanha-option-desc">Enviar para grupos<br>do WhatsApp</span>
                            </button>
                            <button type="button" id="modalNovaCampanhaOpcaoApiOficial" class="modal-nova-campanha-option" style="display:none;" onclick="navigateToPage('__HUB_BACK_URL__/disparos-apioficial')">
                                <div class="modal-nova-campanha-option-icon" style="background:#eff6ff;">
                                    <img class="meta-logo-img" src="https://upload.wikimedia.org/wikipedia/commons/0/05/Meta_Platforms_Inc._logo_%28cropped%29.svg" alt="" width="28" height="18" style="display:block;">
                                </div>
                                <span class="modal-nova-campanha-option-title">API Oficial</span>
                                <span class="modal-nova-campanha-option-desc">Disparo com templates<br>Meta / WhatsApp</span>
                            </button>
                            <button type="button" id="modalNovaCampanhaOpcaoEmail" class="modal-nova-campanha-option" style="display:none;" onclick="navigateToPage('__HUB_BACK_URL__/disparos-email')">
                                <div class="modal-nova-campanha-option-icon">
                                    <i class="fa-solid fa-envelope" aria-hidden="true"></i>
                                </div>
                                <span class="modal-nova-campanha-option-title">E-mail</span>
                                <span class="modal-nova-campanha-option-desc">Enviar para contatos<br>que têm e-mail</span>
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            <!-- KPI Cards -->
            <div class="kpi-grid">
                <div class="kpi-card">
                    <div class="kpi-watermark"><i class="fa-solid fa-layer-group"></i></div>
                    <div class="kpi-card-header">
                        <span class="kpi-label">Total de Disparos</span>
                    </div>
                    <div class="kpi-value-row">
                        <span class="kpi-value" id="kpiTotal">0</span>
                        <span class="kpi-unit">campanhas</span>
                    </div>
                </div>
                <div class="kpi-card">
                    <div class="kpi-card-header">
                        <div style="display: flex; align-items: center; gap: 8px;">
                            <span class="kpi-dot blue"></span>
                            <span class="kpi-label">Em Andamento</span>
                        </div>
                    </div>
                    <div class="kpi-value-row">
                        <span class="kpi-value" id="kpiEmAndamento">0</span>
                        <span class="kpi-unit">ativas</span>
                    </div>
                </div>
                <div class="kpi-card kpi-finalizados">
                    <div class="kpi-card-header">
                        <span class="kpi-label">Finalizados</span>
                        <span class="kpi-icon green"><i class="fa-solid fa-check-circle"></i></span>
                    </div>
                    <div class="kpi-value-row">
                        <span class="kpi-value" id="kpiFinalizados">0</span>
                        <span class="kpi-unit">concluídos</span>
                    </div>
                </div>
                <div class="kpi-card">
                    <div class="kpi-card-header">
                        <span class="kpi-label">Mensagens Enviadas</span>
                        <span class="kpi-icon slate"><i class="fa-solid fa-paper-plane"></i></span>
                    </div>
                    <div class="kpi-value-row">
                        <span class="kpi-value" id="kpiMensagens">0</span>
                        <span class="kpi-unit">envios globais</span>
                    </div>
                </div>
            </div>

            <!-- Filter Bar -->
            <div class="filter-bar">
                <div class="filter-search">
                    <i class="fa-solid fa-search"></i>
                    <input type="text" placeholder="Buscar por nome da campanha...">
                </div>
                <div class="filter-divider"></div>
                <div class="filter-controls no-scrollbar">
                    <div class="filter-date-pill">
                        <i class="fa-regular fa-calendar"></i>
                        <span>Últimos 30 dias</span>
                        <i class="fa-solid fa-chevron-down"></i>
                    </div>
                    <select class="filter-select">
                        <option>Todos os tipos</option>
                        <option>Individual</option>
                        <option>Grupos</option>
                        <option>API Oficial</option>
                        <option id="filtroTipoEmail">E-mail</option>
                    </select>
                    <select class="filter-select">
                        <option>Qualquer Status</option>
                        <option>Em andamento</option>
                        <option>Finalizado</option>
                        <option>Pausado</option>
                    </select>
                </div>
            </div>

            <!-- Campaigns Table -->
            <div class="campaigns-table-wrapper">
                <div class="campaigns-table-scroll">
                    <table class="campaigns-table">
                        <thead>
                            <tr>
                                <th>Campanha</th>
                                <th>Público / Conexão</th>
                                <th style="width: 25%;">Progresso do Envio</th>
                                <th>Status</th>
                                <th></th>
                            </tr>
                        </thead>
                        <tbody id="campaignsTableBody">
                            <tr><td colspan="5" style="text-align: center; padding: 40px; color: #94a3b8; font-weight: 600;">Carregando disparos...</td></tr>
                        </tbody>
                    </table>
                </div>

                <!-- Pagination -->
                <div class="pagination-bar" id="paginationBar" style="display: none;">
                    <span class="pagination-info" id="paginationInfo"></span>
                    <div class="pagination-buttons" id="paginationButtons"></div>
                </div>
            </div>
        </div>
    </div>

    <div id="modalDisparoOverlay" class="modal-disparo-overlay" style="display: none;" aria-hidden="true">
        <div class="modal-disparo-dialog" role="dialog" aria-modal="true" aria-labelledby="modalDisparoTitle" onclick="event.stopPropagation();">
            <h3 id="modalDisparoTitle" class="modal-disparo-title"></h3>
            <p id="modalDisparoMessage" class="modal-disparo-message"></p>
            <div class="modal-disparo-actions">
                <button type="button" id="modalDisparoCancel" class="modal-disparo-btn modal-disparo-btn-secondary">Cancelar</button>
                <button type="button" id="modalDisparoOk" class="modal-disparo-btn modal-disparo-btn-primary">OK</button>
            </div>
        </div>
    </div>

    <div id="modalEditDisparoOverlay" class="modal-edit-disparo-overlay" onclick="if(event.target===this)closeEditDisparoModal()">
        <div class="modal-edit-disparo-box" onclick="event.stopPropagation()">
            <div class="modal-edit-disparo-head">
                <h3>Editar disparo</h3>
                <button class="modal-edit-disparo-close" type="button" onclick="closeEditDisparoModal()" aria-label="Fechar"><i class="fa-solid fa-xmark"></i></button>
            </div>
            <div class="modal-edit-disparo-body">
                <div class="med-section med-full">
                    <h2 class="step-card-title">Para quem vamos enviar?</h2>
                    <p class="step-card-desc">Edite o público, mensagens e regras do disparo com o mesmo padrão da tela principal.</p>
                    <div class="campaign-name-section">
                        <label class="section-title" for="editDisparoNome">Nome da campanha *</label>
                        <input id="editDisparoNome" class="campaign-name-input" type="text" placeholder="Ex: Campanha de reativação março/2026" autocomplete="off" autocapitalize="sentences" spellcheck="false">
                    </div>
                </div>
                <div class="med-section med-full">
                    <div class="med-connections-header">
                        <label class="section-title">Conexões disponíveis *</label>
                        <div class="med-connections-actions">
                            <button type="button" class="select-active-btn" onclick="selectAllEditConnections()"><i class="fa-solid fa-check"></i> Selecionar ativas</button>
                            <button type="button" class="refresh-connections-btn-small" onclick="refreshEditSegments()"><i class="fa-solid fa-rotate"></i></button>
                        </div>
                    </div>
                    <p class="section-desc">Selecione uma ou mais conexões para o disparo. O sistema alternará entre as conexões selecionadas.</p>
                    <div id="editDisparoConexoes" class="connections-grid"></div>
                </div>
                <div class="med-section med-full">
                    <h4 class="med-section-title">Segmentação por Etiquetas e CRM</h4>
                    <p class="section-desc">Selecione etiquetas e/ou etapas de CRM. Você pode combinar várias seleções ao mesmo tempo.</p>
                    <div class="med-subtitle">Filtrar por etiquetas</div>
                    <div id="editDisparoEtiquetas" class="lists-grid"></div>
                    <div class="med-subtitle">Filtrar pelo funil (CRM)</div>
                    <div class="crm-filter-builder">
                        <select id="editCrmSelect" class="segment-select" onchange="onEditCrmChange()">
                            <option value="">Selecione um CRM</option>
                        </select>
                        <select id="editCrmStageSelect" class="segment-select" onchange="toggleEditAddStageButton()">
                            <option value="">Selecione uma etapa</option>
                        </select>
                        <button type="button" id="editAddCrmStageBtn" class="segment-add-btn" onclick="addSelectedEditCrmStage()" disabled>Selecionar etapa</button>
                    </div>
                    <div id="editDisparoCrmStages" class="crm-selected-list"></div>
                </div>
                <div class="med-section med-full">
                    <h2 class="step-card-title">O que vamos enviar?</h2>
                    <p class="step-card-desc">Crie variações de mensagens. O sistema enviará apenas 1 por contato.</p>
                    <label class="section-title">Mensagens a serem enviadas *</label>
                    <div id="editMsgsTravadasAviso" class="med-aviso-travado" hidden><i class="fa-solid fa-lock"></i> <span></span></div>
                    <div id="editDisparoMensagensList"></div>
                    <button type="button" class="add-message-btn" onclick="addMensagemEditDisparo()"><i class="fa-solid fa-plus"></i> Adicionar mensagem</button>
                </div>
                <div class="med-section med-full">
                    <h2 class="step-card-title">Regras e Agendamento</h2>
                    <p class="step-card-desc">Defina os horários, intervalos e proteções anti-bloqueio.</p>
                    <div id="editRegrasTravadasAviso" class="med-aviso-travado" hidden><i class="fa-solid fa-lock"></i> <span>Intervalo, pausa, horário e dias definidos pelo template: não podem ser alterados. O agendamento continua editável.</span></div>

                    <div class="schedule-section">
                        <div class="schedule-title"><span class="schedule-title-bar"></span>Agendar disparo</div>
                        <div class="schedule-toggle-row">
                            <label class="toggle-label">Agendar para data específica</label>
                            <label class="toggle-switch">
                                <input type="checkbox" id="editScheduleToggle" onchange="toggleEditScheduleInput()">
                                <span class="toggle-slider"></span>
                            </label>
                        </div>
                        <div class="schedule-input-container" id="editScheduleInputContainer" style="display:none;">
                            <input id="editScheduleData" class="schedule-datetime-input" type="datetime-local">
                        </div>
                    </div>

                    <div class="schedule-section">
                        <div class="schedule-title"><span class="schedule-title-bar"></span>Intervalo entre mensagens</div>
                        <div class="interval-row">
                            <input id="editIntervalMin" class="interval-input" type="number" min="5" :value.attr="'30'">
                            <span class="interval-label">e</span>
                            <input id="editIntervalMax" class="interval-input" type="number" min="5" :value.attr="'60'">
                            <span class="interval-label">segundos</span>
                        </div>
                    </div>

                    <div class="schedule-section">
                        <div class="schedule-title"><span class="schedule-title-bar"></span>Pausa automática</div>
                        <div class="pause-row">
                            <span class="pause-label">Após</span>
                            <input id="editPauseAfter" class="pause-input" type="number" min="0" :value.attr="'20'">
                            <span class="pause-label">mensagens, aguardar</span>
                            <input id="editPauseMinutes" class="pause-input" type="number" min="0" :value.attr="'10'">
                            <span class="pause-label">minutos</span>
                        </div>
                    </div>

                    <div class="schedule-section">
                        <div class="schedule-title"><span class="schedule-title-bar"></span>Horário de envio</div>
                        <div class="time-row">
                            <div class="time-input"><input id="editStartTime" type="time" :value.attr="'08:00'"></div>
                            <span class="time-label">às</span>
                            <div class="time-input"><input id="editEndTime" type="time" :value.attr="'18:00'"></div>
                        </div>
                    </div>

                    <div class="schedule-section days-section">
                        <div class="schedule-title"><span class="schedule-title-bar"></span>Dias da semana</div>
                        <div id="editSelectedDays" class="days-grid">
                            <button type="button" class="day-btn" data-day="1"><span class="day-abbr">SEG</span></button>
                            <button type="button" class="day-btn" data-day="2"><span class="day-abbr">TER</span></button>
                            <button type="button" class="day-btn" data-day="3"><span class="day-abbr">QUA</span></button>
                            <button type="button" class="day-btn" data-day="4"><span class="day-abbr">QUI</span></button>
                            <button type="button" class="day-btn" data-day="5"><span class="day-abbr">SEX</span></button>
                            <button type="button" class="day-btn" data-day="6"><span class="day-abbr">SAB</span></button>
                            <button type="button" class="day-btn" data-day="0"><span class="day-abbr">DOM</span></button>
                        </div>
                    </div>

                    <div class="med-row" id="editGroupMentionRow" style="display:none;">
                        <label class="toggle-label">Marcar @todos na mensagem do grupo</label>
                        <div class="toggle-container">
                            <input type="checkbox" id="editMentionAll" class="toggle-checkbox">
                            <div class="mention-toggle-switch" id="editMentionToggleSwitch" onclick="handleEditMentionToggleClick()">
                                <div class="mention-toggle-slider"><span id="editMentionToggleIcon">✗</span></div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div class="modal-edit-disparo-foot">
                <button class="btn-cancel" type="button" onclick="closeEditDisparoModal()">Cancelar</button>
                <button class="btn-save" id="btnSalvarEditDisparo" type="button" onclick="saveEditDisparo()">Salvar alterações</button>
            </div>
        </div>
    </div>
</template>
