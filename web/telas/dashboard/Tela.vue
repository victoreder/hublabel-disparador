<script setup>
import AppSidebar from '@/componentes/AppSidebar.vue';
import MenuMobile from '@/componentes/MenuMobile.vue';
</script>

<template>
    <div class="toast-container" id="toastContainer"></div>

    <MenuMobile />

    <div class="app-layout">
        <!-- Sidebar -->
        <AppSidebar ativo="dashboard" />

        <!-- Main Content - layout gemini.html -->
        <div class="main-content">
            <!-- Header + Filtros na mesma linha (como gemini) -->
            <div class="header header-with-filters">
                <div class="header-info">
                    <h1>Visão Geral</h1>
                    <p>Acompanhe as suas métricas e performance em tempo real</p>
                </div>
                <div class="header-filters" id="filtersContainer">
                    <div class="filter-pills-row">
                        <div class="date-range-buttons">
                            <button class="btn-date-range active" data-days="7">7 dias</button>
                            <button class="btn-date-range" data-days="14">14 dias</button>
                            <button class="btn-date-range" data-days="30">30 dias</button>
                        </div>
                        <div class="filter-date-sep"></div>
                        <div class="filter-date-range-wrap" id="dateRangeWrap">
                            <button type="button" class="filter-date-range" id="dateRangeTrigger" aria-expanded="false" aria-haspopup="dialog" aria-controls="dateRangePopover" title="Escolher período">
                                <span id="dateRangeLabel">07/03</span>
                                <span class="filter-date-dash">-</span>
                                <span id="dateRangeLabelEnd">14/03</span>
                                <span class="filter-date-range-icon" aria-hidden="true">
                                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="18" rx="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>
                                </span>
                            </button>
                            <div class="date-range-popover" id="dateRangePopover" role="dialog" aria-label="Selecionar período" aria-hidden="true">
                                <p class="date-range-popover-title">Período</p>
                                <div class="date-range-popover-fields">
                                    <div class="date-range-field">
                                        <label for="dataInicial">Início</label>
                                        <div class="date-range-input-wrap">
                                            <input type="date" id="dataInicial" class="filter-input filter-input-date" tabindex="-1">
                                            <button type="button" class="date-range-cal-btn" data-date-input="dataInicial" aria-label="Abrir calendário — início">
                                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3" y="4" width="18" height="18" rx="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>
                                            </button>
                                        </div>
                                    </div>
                                    <div class="date-range-field">
                                        <label for="dataFinal">Fim</label>
                                        <div class="date-range-input-wrap">
                                            <input type="date" id="dataFinal" class="filter-input filter-input-date" tabindex="-1">
                                            <button type="button" class="date-range-cal-btn" data-date-input="dataFinal" aria-label="Abrir calendário — fim">
                                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3" y="4" width="18" height="18" rx="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>
                                            </button>
                                        </div>
                                    </div>
                                </div>
                                <button type="button" class="date-range-popover-apply" id="dateRangeApply">Aplicar período</button>
                            </div>
                        </div>
                        <div class="filter-date-sep"></div>
                        <select class="filter-select-inline" id="filtroConexoes">
                            <option value="">Todas as conexões</option>
                        </select>
                    </div>
                    <button class="btn-refresh-header" id="btnAtualizar" title="Atualizar">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="23,4 23,10 17,10"></polyline><polyline points="1,20 1,14 7,14"></polyline><path d="M20.49 9A9 9 0 0 0 5.64 5.64L1 10m22 4l-4.64 4.36A9 9 0 0 1 3.51 15"></path></svg>
                    </button>
                </div>
            </div>

            <!-- KPIs: contatos, agendamentos, vendas, faturamento -->
            <div class="dashboard-hero-cards" id="dashboardHeroCards" style="display: none;">
                <div class="hero-card">
                    <div class="hero-card-header">
                        <span class="hero-card-title">Contatos novos</span>
                        <span class="hero-card-icon hero-card-icon-contatos"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M23 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path></svg></span>
                    </div>
                    <div class="hero-card-body kpi-only">
                        <div class="hero-card-left">
                            <div class="hero-card-value" id="kpiContatosNovos">0</div>
                        </div>
                    </div>
                    <div class="hero-card-footer">
                        <span class="hero-card-period">no período</span>
                        <span class="hero-card-spark"></span>
                    </div>
                </div>
                <div class="hero-card">
                    <div class="hero-card-header">
                        <span class="hero-card-title">Agendamentos</span>
                        <span class="hero-card-icon hero-card-icon-agend"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="18" rx="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg></span>
                    </div>
                    <div class="hero-card-body kpi-only">
                        <div class="hero-card-left">
                            <div class="hero-card-value" id="kpiAgendamentos">0</div>
                        </div>
                    </div>
                    <div class="hero-card-footer">
                        <span class="hero-card-period">no período</span>
                        <span class="hero-card-spark"></span>
                    </div>
                </div>
                <div class="hero-card">
                    <div class="hero-card-header">
                        <span class="hero-card-title">Vendas fechadas</span>
                        <span class="hero-card-icon hero-card-icon-vendas"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg></span>
                    </div>
                    <div class="hero-card-body kpi-only">
                        <div class="hero-card-left">
                            <div class="hero-card-value" id="kpiVendasFechadas">0</div>
                        </div>
                    </div>
                    <div class="hero-card-footer">
                        <span class="hero-card-period">no período</span>
                        <span class="hero-card-spark"></span>
                    </div>
                </div>
                <div class="hero-card">
                    <div class="hero-card-header">
                        <span class="hero-card-title">Faturamento</span>
                        <span class="hero-card-icon hero-card-icon-faturamento"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="12" y1="1" x2="12" y2="23"></line><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path></svg></span>
                    </div>
                    <div class="hero-card-body kpi-only">
                        <div class="hero-card-left">
                            <div class="hero-card-value" id="kpiFaturamento">R$ 0</div>
                        </div>
                    </div>
                    <div class="hero-card-footer">
                        <span class="hero-card-period">no período</span>
                        <span class="hero-card-spark"></span>
                    </div>
                </div>
            </div>

            <!-- Funil de conversão + IA -->
            <div id="dashboardTopMetrics" style="display: none;">
                <div class="dashboard-funnel-strip" id="dashboardFunnelStrip">
                    <span class="dashboard-funnel-label">FUNIL</span>
                    <div class="dashboard-funnel-items">
                        <div class="dashboard-funnel-item">
                            <span>Contatos → Agend.</span>
                            <strong id="funnelPctConvAgend">0%</strong>
                            <span class="dashboard-funnel-ratio" id="funnelRatioConvAgend">0/0</span>
                        </div>
                        <div class="dashboard-funnel-item">
                            <span>Agend. → Vendas</span>
                            <strong id="funnelPctAgendVendas">0%</strong>
                            <span class="dashboard-funnel-ratio" id="funnelRatioAgendVendas">0/0</span>
                        </div>
                        <div class="dashboard-funnel-item">
                            <span>Contatos → Vendas</span>
                            <strong id="funnelPctConvVendas">0%</strong>
                            <span class="dashboard-funnel-ratio" id="funnelRatioConvVendas">0/0</span>
                        </div>
                    </div>
                </div>
                <div class="dashboard-ia-strip">
                    <div class="dashboard-ia-left">
                        <span class="dashboard-ia-icon"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="8" width="18" height="12" rx="2"></rect><circle cx="9" cy="14" r="1"></circle><circle cx="15" cy="14" r="1"></circle><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"></path></svg></span>
                        <span class="dashboard-ia-title">IA trabalhando agora</span>
                    </div>
                    <div class="dashboard-ia-stats">
                        <div class="dashboard-ia-stat">
                            <div class="dashboard-ia-stat-value" id="iaAtendimentosPeriodo">0</div>
                            <div class="dashboard-ia-stat-label">Atendimentos no período</div>
                        </div>
                        <div class="dashboard-ia-stat">
                            <div class="dashboard-ia-stat-value" id="iaPctConsulta">0%</div>
                            <div class="dashboard-ia-stat-label">Convertidos em consulta</div>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Error Message -->
            <div class="error-message" id="errorMessage" style="display: none;"></div>

            <!-- Success Message -->
            <div class="success-message" id="successMessage" style="display: none;"></div>

            <!-- Loading State - blocos piscando cinza (abaixo dos filtros) -->
            <div class="loading-container skeleton-loading" id="loadingContainer">
                <div class="skeleton-card">
                    <div class="skeleton-icon"></div>
                    <div class="skeleton-line title"></div>
                    <div class="skeleton-line subtitle"></div>
                </div>
                <div class="skeleton-card">
                    <div class="skeleton-icon"></div>
                    <div class="skeleton-line title"></div>
                    <div class="skeleton-line subtitle"></div>
                </div>
                <div class="skeleton-card">
                    <div class="skeleton-icon"></div>
                    <div class="skeleton-line title"></div>
                    <div class="skeleton-line subtitle"></div>
                </div>
                <div class="skeleton-card">
                    <div class="skeleton-icon"></div>
                    <div class="skeleton-line title"></div>
                    <div class="skeleton-line subtitle"></div>
                </div>
                <div class="skeleton-card skeleton-card-full">
                    <div class="skeleton-icon"></div>
                    <div class="skeleton-line title"></div>
                    <div class="skeleton-line bar"></div>
                    <div class="skeleton-line subtitle"></div>
                </div>
                <div class="skeleton-card skeleton-card-wide">
                    <div class="skeleton-icon"></div>
                    <div class="skeleton-line title"></div>
                    <div class="skeleton-line bar"></div>
                    <div class="skeleton-line bar"></div>
                    <div class="skeleton-line subtitle"></div>
                </div>
                <div class="skeleton-card skeleton-card-wide">
                    <div class="skeleton-icon"></div>
                    <div class="skeleton-line title"></div>
                    <div class="skeleton-line bar"></div>
                    <div class="skeleton-line subtitle"></div>
                </div>
            </div>

            <!-- Gráficos — ordem: vendas → agendamentos → contatos/CRM → equipe/disparos -->
            <div id="dashboardContent" style="display: none;">
                <div class="dashboard-charts-stack">
                    <section class="dashboard-chart-section vendas-card-wrapper" id="sectionVendas">
                        <div class="disparos-card">
                            <div class="disparos-card-header">
                                <div>
                                    <h2 class="disparos-card-title">
                                        <span class="disparos-card-icon disparos-card-icon-brand"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="12" y1="1" x2="12" y2="23"></line><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path></svg></span>
                                        Faturamento / Vendas
                                    </h2>
                                    <p class="disparos-card-subtitle">Evolução de vendas no período selecionado</p>
                                </div>
                                <div class="crm-filter-pill">
                                    <svg class="crm-filter-icon" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"></polygon></svg>
                                    <select class="crm-filter-select" id="filtroQuadroVendas" title="Quadro CRM">
                                        <option value="">Todos os quadros</option>
                                    </select>
                                </div>
                            </div>
                            <div class="chart-section-chart-wrap">
                                <div class="chart-canvas-wrap">
                                    <canvas id="chartVendasDia"></canvas>
                                </div>
                            </div>
                            <div class="chart-section-metrics">
                                <h4 class="chart-section-metrics-title">Financeiro do período</h4>
                                <div class="metrics-row-2">
                                    <div class="metric-mini-card">
                                        <div class="metric-mini-card-label">Receita total</div>
                                        <div class="metric-mini-card-value" id="vendasReceitaTotal">R$ 0</div>
                                    </div>
                                    <div class="metric-mini-card">
                                        <div class="metric-mini-card-label">Ticket médio</div>
                                        <div class="metric-mini-card-value" id="vendasTicketMedio">R$ 0</div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </section>

                    <section class="dashboard-chart-section agendamentos-card-wrapper" id="sectionAgendamentos">
                        <div class="disparos-card">
                            <div class="disparos-card-header">
                                <div>
                                    <h2 class="disparos-card-title">
                                        <span class="disparos-card-icon disparos-card-icon-brand"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="18" rx="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg></span>
                                        Agendamentos
                                    </h2>
                                    <p class="disparos-card-subtitle">Consultas agendadas no período</p>
                                </div>
                                <div class="crm-filter-pill">
                                    <svg class="crm-filter-icon" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"></polygon></svg>
                                    <select class="crm-filter-select" id="filtroQuadroAgendamentos" title="Quadro CRM">
                                        <option value="">Todos os quadros</option>
                                    </select>
                                </div>
                            </div>
                            <div class="chart-section-chart-wrap">
                                <div class="chart-canvas-wrap">
                                    <canvas id="chartAgendamentosDia"></canvas>
                                </div>
                            </div>
                            <div class="chart-section-metrics">
                                <h4 class="chart-section-metrics-title">Métricas de agendamento</h4>
                                <div class="metrics-row-2">
                                    <div class="metric-mini-card">
                                        <div class="metric-mini-card-label">Contatos → Agend.</div>
                                        <div class="metric-mini-card-value" id="agendMetricConvAgend">0%</div>
                                    </div>
                                    <div class="metric-mini-card">
                                        <div class="metric-mini-card-label">Total agendamentos</div>
                                        <div class="metric-mini-card-value" id="agendamentosQuantidadeTotal">0</div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </section>

                    <div class="dashboard-row-2col">
                        <section class="dashboard-chart-section contatos-card-wrapper" id="sectionContatos">
                            <div class="disparos-card evolucao-card contatos-card">
                                <div class="disparos-card-header">
                                    <div>
                                        <h2 class="disparos-card-title">Novos contatos por dia</h2>
                                        <p class="disparos-card-subtitle">Novas entradas no período selecionado</p>
                                    </div>
                                </div>
                                <div class="chart-section-chart-wrap">
                                    <div class="chart-canvas-wrap">
                                        <canvas id="chartContatosDia"></canvas>
                                    </div>
                                </div>
                            </div>
                        </section>
                        <section class="dashboard-section crm-card-wrapper" id="sectionCRM">
                            <div class="crm-card">
                                <div class="crm-card-header">
                                    <h2 class="crm-card-title">
                                        <span class="crm-card-icon disparos-card-icon-brand"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="7"></rect><rect x="14" y="3" width="7" height="7"></rect><rect x="3" y="14" width="7" height="7"></rect><rect x="14" y="14" width="7" height="7"></rect></svg></span>
                                        CRM
                                    </h2>
                                    <div class="crm-filter-pill">
                                        <svg class="crm-filter-icon" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"></polygon></svg>
                                        <select class="crm-filter-select" id="filtroQuadroBloco" title="Quadro">
                                            <option value="">Todos os quadros</option>
                                        </select>
                                    </div>
                                </div>
                                <div class="crm-inner-box">
                                    <h3 class="crm-inner-title">TAXA DE CONVERSÃO</h3>
                                    <div class="funnel-visual" id="funnelVisual"></div>
                                    <div class="crm-inner-footer">
                                        <span class="crm-footer-label">VENDAS</span>
                                        <span class="crm-footer-valor" id="crmValorFechado">R$ 0,00</span>
                                    </div>
                                </div>
                            </div>
                        </section>
                    </div>

                    <div class="dashboard-row-2col">
                        <section class="dashboard-section equipe-card-wrapper" id="sectionPerformanceAtendentes">
                            <div class="equipe-card">
                                <div class="equipe-card-header">
                                    <div>
                                        <h2 class="equipe-card-title">
                                            <span class="equipe-card-icon disparos-card-icon-brand"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M23 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path></svg></span>
                                            Equipe
                                        </h2>
                                        <p class="equipe-card-subtitle">Performance por Atendente</p>
                                    </div>
                                    <a href="#" class="equipe-link-ver-todos">Ver todos</a>
                                </div>
                                <div class="equipe-table-wrap">
                                    <table class="equipe-table">
                                        <thead>
                                            <tr>
                                                <th>ATENDENTE</th>
                                                <th>ATENDIMENTOS</th>
                                                <th>T.M. ABERTURA</th>
                                            </tr>
                                        </thead>
                                        <tbody id="performanceAtendentesBody"></tbody>
                                    </table>
                                </div>
                            </div>
                        </section>
                        <section class="dashboard-section disparos-card-wrapper" id="sectionDisparos">
                            <div class="disparos-card">
                                <div class="disparos-card-header">
                                    <div>
                                        <h2 class="disparos-card-title">
                                            <span class="disparos-card-icon disparos-card-icon-brand"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="22" y1="2" x2="11" y2="13"></line><polygon points="22 2 15 22 11 13 2 9 22 2"></polygon></svg></span>
                                            Disparos em Massa
                                        </h2>
                                        <p class="disparos-card-subtitle">Volume enviado diariamente</p>
                                    </div>
                                    <span class="disparos-badge-ativo"><span class="disparos-badge-dot"></span> Ativo</span>
                                </div>
                                <div class="disparos-stats-row">
                                    <div class="disparos-stat-item">
                                        <span class="disparos-stat-label">TOTAL DISP.</span>
                                        <span class="disparos-stat-value" id="totalDisparos">0</span>
                                    </div>
                                    <div class="disparos-stat-divider"></div>
                                    <div class="disparos-stat-item">
                                        <span class="disparos-stat-label">CONEXÕES ATIVAS</span>
                                        <span class="disparos-stat-value" id="conexoesAtivas">0 / 0</span>
                                    </div>
                                </div>
                                <div class="disparos-chart-wrap">
                                    <div class="chart-canvas-wrap">
                                        <canvas id="chartDisparosDia"></canvas>
                                    </div>
                                </div>
                            </div>
                        </section>
                    </div>
                </div>
            </div>

        </div>
    </div>
</template>
