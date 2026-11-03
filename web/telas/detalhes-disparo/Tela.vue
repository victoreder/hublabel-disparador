<script setup>
import AppSidebar from '@/componentes/AppSidebar.vue';
import MenuMobile from '@/componentes/MenuMobile.vue';
</script>

<template>
    <div class="toast-container fixed top-6 right-6 z-[9999] flex flex-col gap-3" id="toastContainer"></div>

    <MenuMobile />

    <div class="app-layout">
        <!-- Sidebar -->
        <AppSidebar ativo="disparos" ativo-navega />

        <!-- Main Content -->
        <div class="main-content custom-scroll">
            <div class="max-w-[1400px] mx-auto w-full">

            <!-- Breadcrumb & Header -->
            <div class="mb-8">
                <div class="flex items-center gap-2 text-xs font-bold text-slate-400 mb-4 uppercase tracking-widest">
                    <a href="#" class="hover:text-brand-500 transition-colors" onclick="voltarHistorico(); return false;">Disparos</a>
                    <i class="fa-solid fa-chevron-right text-[8px]"></i>
                    <span class="text-brand-500">Detalhes da Campanha</span>
                </div>

                <div class="flex flex-col md:flex-row md:items-start justify-between gap-6">
                    <div>
                        <div class="flex items-center gap-3 mb-1">
                            <h1 class="text-3xl font-extrabold tracking-tight text-slate-900">
                                <span id="campaignTitle">Carregando...</span>
                            </h1>
                            <span id="campaignStatusPill" class="status-pill bg-amber-50 border border-amber-200 text-amber-700 px-3 py-1 rounded-full text-[10px] font-bold tracking-wide flex items-center gap-1.5 whitespace-nowrap" data-pill="andamento">
                                <span id="campaignStatusDot" class="status-dot w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse"></span>
                                <span id="campaignStatusLabel">Carregando…</span>
                            </span>
                            <span id="campaignApiOficialBadge" class="audience-badge-api-oficial" style="display:none;">
                                <img class="meta-logo-img" src="https://upload.wikimedia.org/wikipedia/commons/0/05/Meta_Platforms_Inc._logo_%28cropped%29.svg" alt="Meta">
                                API Oficial
                            </span>
                        </div>
                        <p class="text-slate-500 text-sm font-medium mt-1">Acompanhe o progresso e estatísticas em tempo real.</p>
                    </div>

                    <div class="header-actions flex flex-wrap items-center gap-3">
                        <a href="#" class="btn-voltar bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 px-5 py-2.5 rounded-xl text-sm font-bold shadow-sm transition-all flex items-center gap-2 no-underline" onclick="voltarHistorico(); return false;">
                            <i class="fa-solid fa-arrow-left"></i> Voltar
                        </a>
                        <div class="disparo-actions relative">
                            <div class="actions-menu">
                                <button type="button" class="actions-trigger w-10 h-10 rounded-xl bg-white border border-slate-200 text-slate-500 hover:text-brand-600 hover:border-brand-200 hover:bg-brand-50 flex items-center justify-center transition-all shadow-sm" onclick="toggleActionsMenu(); event.stopPropagation();" aria-expanded="false" aria-haspopup="true" aria-controls="actionsDropdown">
                                    <i class="fa-solid fa-ellipsis-vertical" aria-hidden="true"></i>
                                </button>
                                <div class="actions-dropdown" id="actionsDropdown" role="menu" aria-label="Ações da campanha">
                                    <button type="button" class="actions-menu-item actions-menu-item--brand" role="menuitem" onclick="carregarDetalhes()">
                                        <i class="fa-solid fa-rotate-right actions-menu-item-icon" aria-hidden="true"></i>
                                        <span>Atualizar dados</span>
                                    </button>
                                    <div id="dynamicActions" class="flex flex-col gap-0.5"></div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Loading Skeleton -->
            <div id="loadingContainer" class="space-y-6">
                <!-- Row 1: KPI skeletons -->
                <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    <div class="bg-white rounded-3xl p-6 shadow-soft border border-slate-100 animate-pulse">
                        <div class="h-3 w-24 bg-slate-200 rounded mb-4"></div>
                        <div class="h-10 w-32 bg-slate-200 rounded mb-6"></div>
                        <div class="h-2 w-full bg-slate-200 rounded"></div>
                    </div>
                    <div class="bg-white rounded-3xl p-6 shadow-soft border border-slate-100 animate-pulse">
                        <div class="h-3 w-24 bg-slate-200 rounded mb-4"></div>
                        <div class="flex gap-6 mt-4">
                            <div><div class="h-2 w-12 bg-slate-200 rounded mb-2"></div><div class="h-8 w-16 bg-slate-200 rounded"></div></div>
                            <div><div class="h-2 w-12 bg-slate-200 rounded mb-2"></div><div class="h-8 w-16 bg-slate-200 rounded"></div></div>
                        </div>
                    </div>
                    <div class="bg-white rounded-3xl p-6 shadow-soft border border-slate-100 animate-pulse">
                        <div class="h-3 w-32 bg-slate-200 rounded mb-4"></div>
                        <div class="grid grid-cols-2 gap-3">
                            <div class="h-12 bg-slate-200 rounded-xl"></div>
                            <div class="h-12 bg-slate-200 rounded-xl"></div>
                            <div class="h-12 bg-slate-200 rounded-xl"></div>
                            <div class="h-12 bg-slate-200 rounded-xl"></div>
                        </div>
                    </div>
                    <div class="bg-white rounded-3xl p-6 shadow-soft border border-slate-100 animate-pulse">
                        <div class="h-3 w-28 bg-slate-200 rounded mb-4"></div>
                        <div class="h-10 w-full bg-slate-200 rounded"></div>
                    </div>
                </div>
                <!-- Row 2: Chart skeletons -->
                <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    <div class="lg:col-span-2 bg-white rounded-3xl p-6 shadow-soft border border-slate-100 animate-pulse h-[300px]">
                        <div class="h-4 w-48 bg-slate-200 rounded mb-6"></div>
                        <div class="h-full w-full bg-slate-100 rounded-xl"></div>
                    </div>
                    <div class="bg-white rounded-3xl p-6 shadow-soft border border-slate-100 animate-pulse h-[300px]">
                        <div class="h-4 w-24 bg-slate-200 rounded mb-4"></div>
                        <div class="space-y-3">
                            <div class="h-20 bg-slate-100 rounded-xl"></div>
                            <div class="h-20 bg-slate-100 rounded-xl"></div>
                        </div>
                    </div>
                </div>
                <!-- Row 3: Table skeleton -->
                <div class="bg-white rounded-3xl shadow-soft border border-slate-100 animate-pulse overflow-hidden">
                    <div class="p-5 border-b border-slate-100"><div class="h-4 w-40 bg-slate-200 rounded"></div></div>
                    <div class="p-4 space-y-3">
                        <div class="h-10 bg-slate-100 rounded"></div>
                        <div class="h-10 bg-slate-100 rounded"></div>
                        <div class="h-10 bg-slate-100 rounded"></div>
                        <div class="h-10 bg-slate-100 rounded"></div>
                        <div class="h-10 bg-slate-100 rounded"></div>
                    </div>
                </div>
            </div>

            <!-- Connection Warning -->
            <div class="conexoes-aviso bg-red-50 border-2 border-red-300 rounded-2xl p-6 mb-6 relative overflow-hidden" id="conexoesAviso" style="display: none;">
                <div class="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-red-400 via-red-500 to-red-400 animate-pulse"></div>
                <div class="flex items-center gap-4">
                    <div class="flex-shrink-0 text-red-500 animate-pulse">
                        <i class="fa-solid fa-triangle-exclamation text-3xl"></i>
                    </div>
                    <div class="flex-1">
                        <div class="aviso-title text-red-600 text-lg font-extrabold uppercase tracking-wide mb-1">Disparo cancelado por falta de conexões ativas</div>
                        <div class="aviso-subtitle text-red-500/80 text-sm font-medium">Nenhuma conexão vinculada. Vincule um WhatsApp com status conectado para retomar o disparo.</div>
                    </div>
                    <button id="btnAdicionarConexoes" class="flex-shrink-0 bg-red-500 hover:bg-red-600 text-white px-5 py-2.5 rounded-xl font-bold text-sm transition-colors shadow-sm">
                        Adicionar Conexões
                    </button>
                </div>
            </div>

            <!-- Dashboard -->
            <div class="dashboard" id="dashboardGrid" style="display: none;">

                <!-- ROW 1: KPIs -->
                <div class="stats-row grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">

                    <!-- Progress Card (Brand Green) -->
                    <div class="status-stats-container rounded-3xl p-6 md:p-7 shadow-soft relative overflow-hidden flex flex-col min-h-[180px] border border-white/10">
                        <div class="absolute -right-10 -bottom-10 w-40 h-40 bg-white rounded-full opacity-[0.08] pointer-events-none"></div>
                        <div class="absolute right-5 top-5 opacity-[0.18] pointer-events-none">
                            <svg width="44" height="44" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="1.5" aria-hidden="true"><path d="M22 12h-4l-3 9L9 3l-3 9H2"></path></svg>
                        </div>
                        <div class="disparo-status relative z-10 flex flex-col gap-4 flex-1 justify-between w-full min-w-0">
                            <div>
                                <h3 class="text-[11px] font-bold text-white/80 uppercase tracking-[0.12em] mb-3">Progresso do disparo</h3>
                                <div class="flex flex-wrap items-baseline gap-x-2 gap-y-1">
                                    <span id="statusGeralProcessados" class="text-[2.5rem] sm:text-5xl font-black text-white tabular-nums leading-none tracking-tight">0</span>
                                    <span class="text-base sm:text-lg font-semibold text-white/75">de</span>
                                    <span id="statusGeralTotalMeta" class="text-2xl sm:text-3xl font-bold text-white tabular-nums leading-none">0</span>
                                </div>
                                <p class="text-[12px] text-white/65 font-medium mt-2 leading-snug max-w-[260px]">Contatos já processados na fila (enviados + falhas) em relação ao total da campanha.</p>
                            </div>
                            <div class="w-full pt-1">
                                <div class="flex items-center justify-between gap-2 mb-2">
                                    <span id="statusGeralPct" class="text-[11px] font-bold text-white/80 uppercase tracking-wide">0% concluído</span>
                                </div>
                                <div class="h-2.5 rounded-full bg-black/15 overflow-hidden ring-1 ring-white/10" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0" id="statusGeralProgressWrap">
                                    <div id="statusGeralBar" class="h-full rounded-full bg-white shadow-sm transition-[width] duration-500 ease-out" style="width: 0%; min-width: 0;"></div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <!-- Delivery Stats Card -->
                    <div class="stats-section bg-white rounded-3xl p-6 shadow-soft border border-slate-100 flex flex-col items-center min-h-[160px] text-center">
                        <h3 class="section-title text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-3 w-full shrink-0 text-center">Taxa de entrega</h3>
                        <div class="flex-1 w-full flex items-center justify-center min-h-0 py-1">
                            <div class="stats-compact-delivery grid grid-cols-2 gap-3 w-full max-w-[320px] mx-auto">
                            <div class="stat-cell-delivery px-2 sm:px-3 py-3 min-w-0 flex flex-col items-center text-center">
                                <div class="flex items-center justify-center gap-1 mb-1.5">
                                    <span class="w-2 h-2 rounded-full shrink-0" style="background:#__HUB_COR__;" aria-hidden="true"></span>
                                    <span class="text-[9px] sm:text-[10px] font-bold text-slate-500 uppercase tracking-wide leading-tight">Enviados</span>
                                </div>
                                <span class="text-lg sm:text-2xl font-black text-slate-900 tabular-nums leading-tight tracking-tight" id="enviados">0</span>
                            </div>
                            <div class="stat-cell-delivery px-2 sm:px-3 py-3 min-w-0 flex flex-col items-center text-center">
                                <div class="flex items-center justify-center gap-1 mb-1.5">
                                    <span class="w-2 h-2 rounded-full shrink-0 bg-amber-500" aria-hidden="true"></span>
                                    <span class="text-[9px] sm:text-[10px] font-bold text-slate-500 uppercase tracking-wide leading-tight">Pendentes</span>
                                </div>
                                <span class="text-lg sm:text-2xl font-black text-amber-600 tabular-nums leading-tight tracking-tight" id="pendentes">0</span>
                            </div>
                            <div class="stat-cell-delivery px-2 sm:px-3 py-3 min-w-0 flex flex-col items-center text-center">
                                <div class="flex items-center justify-center gap-1 mb-1.5">
                                    <span class="w-2 h-2 rounded-full shrink-0 bg-red-500" aria-hidden="true"></span>
                                    <span class="text-[9px] sm:text-[10px] font-bold text-slate-500 uppercase tracking-wide leading-tight">Falhas</span>
                                </div>
                                <span class="text-lg sm:text-2xl font-black text-red-500 tabular-nums leading-tight tracking-tight" id="falhas">0</span>
                            </div>
                            <div class="stat-cell-delivery px-2 sm:px-3 py-3 min-w-0 flex flex-col items-center text-center">
                                <div class="flex items-center justify-center gap-1 mb-1.5">
                                    <span class="w-2 h-2 rounded-full shrink-0 bg-sky-500" aria-hidden="true"></span>
                                    <span class="text-[9px] sm:text-[10px] font-bold text-slate-500 uppercase tracking-wide leading-tight">% entrega</span>
                                </div>
                                <span class="text-lg sm:text-2xl font-black text-sky-600 tabular-nums leading-tight tracking-tight" id="taxaEntregaPct">—</span>
                            </div>
                            <div id="statCellLidas" class="stat-cell-delivery px-2 sm:px-3 py-3 min-w-0 flex flex-col items-center text-center" style="display:none;">
                                <div class="flex items-center justify-center gap-1 mb-1.5">
                                    <span class="w-2 h-2 rounded-full shrink-0 bg-violet-500" aria-hidden="true"></span>
                                    <span class="text-[9px] sm:text-[10px] font-bold text-slate-500 uppercase tracking-wide leading-tight">Lidas</span>
                                </div>
                                <span class="text-lg sm:text-2xl font-black text-violet-600 tabular-nums leading-tight tracking-tight" id="lidas">0</span>
                            </div>
                            <div id="statCellPctLeitura" class="stat-cell-delivery px-2 sm:px-3 py-3 min-w-0 flex flex-col items-center text-center" style="display:none;">
                                <div class="flex items-center justify-center gap-1 mb-1.5">
                                    <span class="w-2 h-2 rounded-full shrink-0 bg-indigo-500" aria-hidden="true"></span>
                                    <span class="text-[9px] sm:text-[10px] font-bold text-slate-500 uppercase tracking-wide leading-tight">% leitura</span>
                                </div>
                                <span class="text-lg sm:text-2xl font-black text-indigo-600 tabular-nums leading-tight tracking-tight" id="taxaLeituraPct">—</span>
                            </div>
                            </div>
                        </div>
                        <span class="sr-only" id="totalDisparos">0</span>
                    </div>

                    <!-- Config Card -->
                    <div class="config-section-inline bg-white rounded-3xl p-6 shadow-soft border border-slate-100 min-h-[160px]">
                        <h3 class="section-title text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-3 flex items-center gap-1.5">
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="text-slate-300"><path d="M4 21v-7"></path><path d="M4 10V3"></path><path d="M12 21v-9"></path><path d="M12 8V3"></path><path d="M20 21v-5"></path><path d="M20 12V3"></path><path d="M1 14h6"></path><path d="M9 8h6"></path><path d="M17 16h6"></path></svg>
                            Parâmetros da Campanha
                        </h3>
                        <div class="config-grid-inline grid grid-cols-2 gap-2.5" id="configContainer">
                            <div class="config-row contents">
                                <div class="config-item bg-slate-50 rounded-xl p-2.5 border border-slate-100">
                                    <p class="config-label text-[8px] font-bold text-slate-400 uppercase mb-0.5">Intervalo</p>
                                    <p class="config-value text-[13px] font-bold text-slate-700 leading-tight" id="intervaloDisparo">-</p>
                                </div>
                                <div class="config-item bg-slate-50 rounded-xl p-2.5 border border-slate-100">
                                    <p class="config-label text-[8px] font-bold text-slate-400 uppercase mb-0.5">Pausa</p>
                                    <p class="config-value text-[13px] font-bold text-slate-700 leading-tight" id="pausaDisparo">-</p>
                                </div>
                            </div>
                            <div class="config-row contents">
                                <div class="config-item bg-slate-50 rounded-xl p-2.5 border border-slate-100">
                                    <p class="config-label text-[8px] font-bold text-slate-400 uppercase mb-0.5">Horário</p>
                                    <p class="config-value text-[13px] font-bold text-slate-700 leading-tight" id="horarioDisparo">-</p>
                                </div>
                                <div class="config-item bg-slate-50 rounded-xl p-2.5 border border-slate-100">
                                    <p class="config-label text-[8px] font-bold text-slate-400 uppercase mb-0.5">Conexões</p>
                                    <p class="config-value text-[13px] font-bold text-slate-700 leading-tight" id="conexoesDisparo">-</p>
                                </div>
                            </div>
                            <div class="config-row contents">
                                <div class="config-item config-item-full col-span-2 bg-slate-50 rounded-xl p-2.5 border border-slate-100">
                                    <p class="config-label text-[8px] font-bold text-slate-400 uppercase mb-0.5">Dias da semana</p>
                                    <p class="config-value text-[13px] font-bold text-slate-700 leading-tight" id="diasDisparo">-</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <!-- Custo da campanha (API Oficial) -->
                    <div class="custo-disparo-section bg-white rounded-3xl p-6 shadow-soft border border-slate-100 flex flex-col min-h-[160px]" id="custoDisparoCard" style="display:none;">
                        <h3 class="section-title text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-3 flex items-center gap-1.5">
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="text-slate-300" aria-hidden="true"><path d="M20 12V8H6a2 2 0 0 1 0-4h12v4"></path><path d="M4 6v12a2 2 0 0 0 2 2h14v-4"></path><path d="M18 12a2 2 0 0 0 0 4h4v-4z"></path></svg>
                            Custo estimado (Meta)
                        </h3>
                        <div class="flex items-baseline justify-between gap-2 flex-wrap">
                            <span class="text-2xl font-black text-slate-900 tabular-nums leading-none" id="custoDisparoBrl">—</span>
                            <span class="text-[12px] font-bold text-slate-500 tabular-nums" id="custoDisparoUsd"></span>
                        </div>
                        <div class="grid grid-cols-2 gap-2 mt-3" id="custoDisparoCategorias"></div>
                        <p class="text-[10px] text-slate-400 font-medium mt-auto pt-3 leading-snug" id="custoDisparoNota">Só templates entregues são cobrados pela Meta.</p>
                    </div>

                    <!-- Completion Forecast Card -->
                    <div class="finalizacao-section bg-white rounded-3xl p-6 shadow-soft border border-slate-100 flex flex-col min-h-[160px]">
                        <h3 class="section-title text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-3 w-full text-left shrink-0">Previsão de Finalização</h3>
                        <div class="finalizacao-info flex-1 flex flex-col items-center justify-center text-center gap-3 sm:gap-3.5 w-full min-h-0">
                            <div class="previsao-finaliz-icon-wrap is-vazio shrink-0" id="previsaoFinalizacaoIconWrap" aria-hidden="true">
                                <i class="fa-solid fa-minus text-[1.15rem] sm:text-xl" id="previsaoFinalizacaoIcon"></i>
                            </div>
                            <div class="finalizacao-value text-lg sm:text-2xl font-extrabold text-slate-900 leading-snug min-w-0 max-w-full" id="previsaoFinalizacao">-</div>
                        </div>
                    </div>
                </div>

                <!-- ROW 2: Charts & Messages -->
                <div class="table-messages-row grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
                    <!-- Chart Section -->
                    <div class="table-section lg:col-span-2 bg-white rounded-3xl p-6 shadow-soft border border-slate-100 flex flex-col">
                        <div class="chart-title flex items-center justify-between mb-6">
                            <h3 class="text-lg font-extrabold text-slate-900 flex items-center gap-2">
                                <i class="fa-solid fa-chart-area text-slate-300"></i> Rendimento (Envios / Hora)
                            </h3>
                            <div class="flex items-center gap-3 text-[10px] font-bold">
                                <div class="flex items-center gap-1.5 text-slate-500"><div class="w-2 h-2 rounded-full bg-brand-500"></div> Sucesso</div>
                                <div class="flex items-center gap-1.5 text-slate-500"><div class="w-2 h-2 rounded-full bg-red-500"></div> Falha</div>
                            </div>
                        </div>
                        <div class="chart-container flex-1 min-h-[220px]">
                            <canvas id="hourlyChart"></canvas>
                        </div>
                    </div>

                    <!-- Status doughnut + preview mensagem (canvas visível — Chart.js precisa de layout) -->
                    <div class="messages-section-side bg-white rounded-3xl p-6 shadow-soft border border-slate-100 flex flex-col gap-6">
                        <div>
                            <div class="chart-title mb-3">
                                <h3 class="text-lg font-extrabold text-slate-900 flex items-center gap-2">
                                    <i class="fa-solid fa-chart-pie text-slate-300"></i> Status dos envios
                                </h3>
                            </div>
                            <div class="relative w-full min-h-[200px] max-h-[240px]">
                                <canvas id="statusChart"></canvas>
                            </div>
                        </div>
                        <div class="flex-1 flex flex-col min-h-0 border-t border-slate-100 pt-5">
                            <div class="chart-title mb-4">
                                <h3 class="text-lg font-extrabold text-slate-900 flex items-center gap-2">
                                    <i class="fa-regular fa-comment-dots text-slate-300"></i> Prévia da mensagem
                                </h3>
                            </div>
                            <div class="detalhes-phone-preview-wrap">
                                <div class="detalhes-phone-frame">
                                    <div class="detalhes-phone-chat custom-scroll" id="messagesGrid"></div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- ROW 3: Table -->
                <div class="table-section bg-white rounded-3xl shadow-soft border border-slate-100 flex flex-col overflow-hidden mb-12">
                    <!-- Table Toolbar -->
                    <div class="p-5 border-b border-slate-100 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-slate-50/30">
                        <h3 class="text-base font-extrabold text-slate-900 flex items-center gap-2 shrink-0">
                            <i class="fa-solid fa-list-ul text-slate-400"></i> Histórico de Envios
                        </h3>
                        <div class="flex flex-wrap items-center gap-3 w-full sm:w-auto sm:justify-end">
                            <div class="relative flex-1 min-w-[200px] max-w-full sm:max-w-xs">
                                <div class="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                                    <i class="fa-solid fa-search text-slate-400 text-xs"></i>
                                </div>
                                <input type="text" id="buscaHistoricoEnvios" class="bg-white border border-slate-200 text-slate-900 text-xs font-medium w-full pl-9 pr-4 py-2 rounded-lg outline-none focus:border-brand-500 shadow-sm" placeholder="Buscar telefone ou mensagem..." autocomplete="off">
                            </div>
                            <div class="relative shrink-0">
                                <select id="statusFilter" class="appearance-none bg-white border border-slate-200 text-slate-700 font-bold text-xs rounded-lg pl-3 pr-8 py-2 focus:outline-none focus:border-brand-500 shadow-sm cursor-pointer">
                                    <option value="all">Status: Todos</option>
                                    <option value="sent">Enviados</option>
                                    <option value="failed">Falhas</option>
                                    <option value="pending">Pendentes</option>
                                </select>
                                <i class="fa-solid fa-chevron-down absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 text-[10px] pointer-events-none"></i>
                            </div>
                            <button type="button" id="btnExportar" class="bg-white border border-slate-200 text-slate-600 hover:text-slate-900 hover:bg-slate-50 text-xs font-bold px-4 py-2 rounded-lg shadow-sm transition-colors flex items-center gap-2 shrink-0" onclick="abrirPopupExportar()" title="Exportar contatos">
                                <i class="fa-solid fa-download"></i> Exportar
                            </button>
                        </div>
                    </div>

                    <!-- Table -->
                    <div class="table-wrapper overflow-x-auto custom-scroll">
                        <table class="w-full text-left border-collapse whitespace-nowrap min-w-[1080px]">
                            <thead>
                                <tr class="bg-slate-50/50 border-b border-slate-100">
                                    <th class="px-6 py-4 text-[10px] uppercase tracking-widest font-extrabold text-slate-400">Contato / Telefone</th>
                                    <th class="px-6 py-4 text-[10px] uppercase tracking-widest font-extrabold text-slate-400">Mensagem</th>
                                    <th class="px-6 py-4 text-[10px] uppercase tracking-widest font-extrabold text-slate-400">Status</th>
                                    <th id="thColunaLida" class="px-6 py-4 text-[10px] uppercase tracking-widest font-extrabold text-slate-400" style="display:none;">Lida</th>
                                    <th class="px-6 py-4 text-[10px] uppercase tracking-widest font-extrabold text-slate-400">Data / Hora</th>
                                    <th class="px-6 py-4 text-[10px] uppercase tracking-widest font-extrabold text-slate-400">Conexão utilizada</th>
                                </tr>
                            </thead>
                            <tbody id="disparosTableBody" class="divide-y divide-slate-50"></tbody>
                        </table>
                    </div>

                    <!-- Pagination -->
                    <div class="table-pagination p-5 border-t border-slate-100 bg-white flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                        <div class="pagination-info flex flex-col gap-0.5">
                            <span id="historicoRangeContatos" class="text-xs font-bold text-slate-500">Exibindo 0 de 0 contatos</span>
                            <span id="paginationInfo" class="text-[11px] font-semibold text-slate-400">Página 1 de 1</span>
                        </div>
                        <div class="pagination-controls flex items-center gap-2">
                            <button id="prevPage" class="pagination-btn w-8 h-8 rounded-lg border border-slate-200 bg-white text-slate-400 flex items-center justify-center hover:bg-slate-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed" disabled>
                                <i class="fa-solid fa-chevron-left text-[10px]"></i>
                            </button>
                            <div class="page-numbers flex gap-1" id="pageNumbers"></div>
                            <button id="nextPage" class="pagination-btn w-8 h-8 rounded-lg border border-slate-200 bg-white text-slate-400 flex items-center justify-center hover:bg-slate-50 transition-colors">
                                <i class="fa-solid fa-chevron-right text-[10px]"></i>
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            </div>
        </div>
    </div>

    <!-- Export Popup -->
    <div id="popupExportar" class="fixed inset-0 z-[9998] flex items-center justify-center bg-black/60 backdrop-blur-sm" style="display:none;">
        <div class="bg-white rounded-2xl p-8 max-w-md w-full mx-4 shadow-2xl">
            <div class="flex justify-between items-center mb-6">
                <h3 class="text-xl font-extrabold text-slate-900"><i class="fa-solid fa-download mr-2 text-brand-500"></i> Exportar Contatos</h3>
                <button onclick="fecharPopupExportar()" class="w-8 h-8 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100 flex items-center justify-center transition-colors"><i class="fa-solid fa-xmark"></i></button>
            </div>
            <p class="text-sm text-slate-500 mb-6">Selecione quais contatos deseja exportar em CSV:</p>
            <div class="space-y-3">
                <button class="btn-opcao-exportar w-full bg-slate-50 border border-slate-200 hover:border-brand-500 hover:bg-brand-50 text-slate-700 hover:text-brand-600 px-4 py-3 rounded-xl text-sm font-bold transition-all flex items-center gap-3" onclick="exportarCSV('all')"><i class="fa-solid fa-users text-slate-400"></i> Todos os contatos</button>
                <button class="btn-opcao-exportar w-full bg-slate-50 border border-slate-200 hover:border-brand-500 hover:bg-brand-50 text-slate-700 hover:text-brand-600 px-4 py-3 rounded-xl text-sm font-bold transition-all flex items-center gap-3" onclick="exportarCSV('pending')"><i class="fa-solid fa-clock text-amber-400"></i> Apenas pendentes</button>
                <button class="btn-opcao-exportar w-full bg-slate-50 border border-slate-200 hover:border-brand-500 hover:bg-brand-50 text-slate-700 hover:text-brand-600 px-4 py-3 rounded-xl text-sm font-bold transition-all flex items-center gap-3" onclick="exportarCSV('failed')"><i class="fa-solid fa-circle-xmark text-red-400"></i> Apenas falhas</button>
            </div>
        </div>
    </div>

    <!-- Connections Popup -->
    <div id="popupConexoes" class="fixed inset-0 bg-black/60 backdrop-blur-sm z-[9998] items-center justify-center" style="display:none;">
        <div class="bg-white rounded-2xl p-8 max-w-lg w-full mx-4 shadow-2xl max-h-[80vh] overflow-y-auto custom-scroll">
            <div class="flex justify-between items-center mb-6">
                <h3 class="text-xl font-extrabold text-slate-900"><i class="fa-solid fa-link mr-2 text-brand-500"></i> Conexões Disponíveis</h3>
                <button onclick="fecharPopupConexoes()" class="w-8 h-8 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100 flex items-center justify-center transition-colors"><i class="fa-solid fa-xmark"></i></button>
            </div>
            <p id="verificationProgress" class="text-sm text-slate-500 mb-3" style="display:none;"></p>
            <div id="conexoesLoading" class="text-center py-8 text-slate-500" style="display:none;">
                <i class="fa-solid fa-spinner fa-spin text-brand-500 text-2xl mb-3"></i>
                <p class="text-sm font-medium">Carregando conexões conectadas...</p>
            </div>
            <div id="conexoesGrid" class="space-y-3 mb-6"></div>
            <button type="button" id="btnConfirmarConexoes" onclick="vincularConexoes()" disabled class="w-full bg-brand-500 hover:bg-brand-600 disabled:opacity-50 disabled:cursor-not-allowed text-white py-3 rounded-xl font-bold text-sm transition-colors shadow-sm">
                <i class="fa-solid fa-check mr-2"></i> Vincular Conexões Selecionadas
            </button>
        </div>
    </div>
</template>
