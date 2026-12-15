<script setup>
import AppSidebar from '@/componentes/AppSidebar.vue';
import MenuMobile from '@/componentes/MenuMobile.vue';
</script>

<template>
    <div class="toast-container" id="toastContainer"></div>

    <MenuMobile />

    <div class="app-layout">
        <!-- Sidebar -->
        <AppSidebar ativo="adminpannel" sidebar-id="sidebar" logout-id="admin-logout-btn" />
        <!-- Main Content -->
        <div class="main-content">
            <div class="admin-main-content">
                <div class="admin-sticky-head">
                    <div class="header">
                        <div class="header-info">
                            <h1>Administração</h1>
                            <p>Controle financeiro, gestão de clientes e configurações do sistema SaaS.</p>
                        </div>
                    </div>
                    <nav class="nav-tabs" aria-label="Seções do painel">
                        <div class="nav-tabs-container">
                            <button type="button" id="dashboard-tab" class="nav-tab active">
                                <i class="fa-solid fa-chart-pie" aria-hidden="true"></i>
                                Dashboard
                            </button>
                            <button type="button" id="clientes-tab" class="nav-tab">
                                <i class="fa-solid fa-users" aria-hidden="true"></i>
                                Clientes
                            </button>
                            <button type="button" id="planos-tab" class="nav-tab">
                                <i class="fa-solid fa-layer-group" aria-hidden="true"></i>
                                Planos de Assinatura
                            </button>
                            <button type="button" id="integracao-pagamento-tab" class="nav-tab">
                                <i class="fa-solid fa-credit-card" aria-hidden="true"></i>
                                Integração de pagamento
                            </button>
                            <button type="button" id="modelos-tab" class="nav-tab">
                                <i class="fa-solid fa-clone" aria-hidden="true"></i>
                                Modelos
                            </button>
                            <button type="button" id="emails-tab" class="nav-tab">
                                <i class="fa-solid fa-envelope" aria-hidden="true"></i>
                                E-mails
                                <i id="emails-tab-warning-icon" class="fa-solid fa-triangle-exclamation emails-tab-warning-icon emails-hidden" aria-hidden="true"></i>
                            </button>
                            <button type="button" id="personalizacao-tab" class="nav-tab">
                                <i class="fa-solid fa-palette" aria-hidden="true"></i>
                                Personalização
                            </button>
                            <button type="button" id="api-oficial-tab" class="nav-tab">
                                <i class="fa-brands fa-whatsapp" aria-hidden="true"></i>
                                API Oficial
                            </button>
                            <button type="button" id="uazapi-tab" class="nav-tab">
                                <i class="fa-solid fa-server" aria-hidden="true"></i>
                                UazAPI
                            </button>
                            <button type="button" id="pv-tab" class="nav-tab">
                                <i class="fa-solid fa-laptop-code" aria-hidden="true"></i>
                                Página de Vendas
                            </button>
                            <button type="button" id="atualizacoes-tab" class="nav-tab">
                                <i class="fa-solid fa-arrows-rotate" aria-hidden="true"></i>
                                Atualizações
                                <span id="atualizacoes-tab-dot" class="atz-tab-dot" hidden title="Nova versão disponível"></span>
                            </button>
                        </div>
                    </nav>
                </div>

                <div class="admin-page-body">

            <!-- Dashboard Tab -->
            <div id="dashboard-content" class="tab-content active">
                <div class="admin-info-block">
                    <div class="admin-info-block-inner">
                        <div class="admin-info-play" aria-hidden="true"><i class="fa-solid fa-play"></i></div>
                        <div>
                            <div class="admin-info-title">Guia Rápido do Painel Admin</div>
                            <p class="admin-info-sub">Assista a este vídeo de 3 minutos para dominar a gestão do seu SaaS.</p>
                        </div>
                    </div>
                    <a href="#" class="admin-info-link" id="admin-painel-video-link" role="button">Assistir Agora</a>
                </div>

                <div class="stats-grid">
                    <div class="stat-card">
                        <div class="stat-card-header">
                            <span class="stat-card-title">Faturamento Mês</span>
                            <div class="stat-card-icon brand"><i class="fa-solid fa-dollar-sign"></i></div>
                        </div>
                        <div class="stat-kpi-money-row">
                            <span class="stat-kpi-currency">R$</span>
                            <span class="stat-kpi-amount" id="faturamento-amount">0,00</span>
                        </div>
                        <div class="stat-kpi-trend-row">
                            <span class="stat-kpi-trend-badge"><i class="fa-solid fa-arrow-trend-up"></i> +12%</span>
                            <span class="stat-kpi-trend-muted">vs mês passado</span>
                        </div>
                    </div>

                    <div class="stat-card">
                        <div class="stat-card-header">
                            <span class="stat-card-title">Ticket Médio / Cliente</span>
                            <div class="stat-card-icon blue"><i class="fa-solid fa-receipt"></i></div>
                        </div>
                        <div class="stat-kpi-money-row">
                            <span class="stat-kpi-currency">R$</span>
                            <span class="stat-kpi-amount" id="media-cliente-amount">0,00</span>
                        </div>
                        <p class="stat-kpi-foot">Receita Recorrente</p>
                    </div>

                    <div class="stat-card stat-card--clients-total">
                        <div class="stat-card-header">
                            <span class="stat-card-title">Total de Clientes</span>
                            <div class="stat-card-icon indigo"><i class="fa-solid fa-users"></i></div>
                        </div>
                        <div class="stat-kpi-money-row">
                            <span class="stat-kpi-amount-xl" id="total-clientes">0</span>
                        </div>
                        <div class="stat-clients-bar" title="Proporção de clientes ativos">
                            <div class="stat-clients-bar-seg stat-clients-bar-seg--active" id="stat-clients-bar-active" style="width: 0%;"></div>
                            <div class="stat-clients-bar-seg stat-clients-bar-seg--rest" id="stat-clients-bar-rest" style="width: 100%;"></div>
                        </div>
                    </div>

                    <div class="stat-card stat-card--accent">
                        <div class="stat-card-header">
                            <span class="stat-card-title">Clientes Ativos</span>
                            <div class="stat-card-icon brand"><i class="fa-solid fa-user-check"></i></div>
                        </div>
                        <div class="stat-kpi-money-row">
                            <span class="stat-kpi-amount-xl stat-kpi-amount--brand" id="clientes-ativos">0</span>
                        </div>
                        <p class="stat-kpi-foot" style="margin-top: 0.5rem;">Pagantes neste ciclo</p>
                    </div>
                </div>

                <div class="charts-grid">
                    <div class="chart-card">
                        <div class="chart-card-header">
                            <h3 class="chart-title">Aquisição de Clientes</h3>
                            <span class="chart-filter-pill">Este Ano <i class="fa-solid fa-chevron-down"></i></span>
                        </div>
                        <div class="chart-visual-area">
                            <div class="chart-grid-y" aria-hidden="true">
                                <div class="chart-grid-line"><span class="chart-grid-label" id="chart-acq-y-top">0</span></div>
                                <div class="chart-grid-line"><span class="chart-grid-label" id="chart-acq-y-mid">0</span></div>
                                <div class="chart-grid-line chart-grid-line--solid"><span class="chart-grid-label" id="chart-acq-y-bot">0</span></div>
                            </div>
                            <svg id="chart-acquisition-svg" class="chart-svg-acquisition" viewBox="0 0 1000 250" preserveAspectRatio="none" aria-hidden="true">
                                <path id="chart-acq-area" fill="currentColor" fill-opacity="0.1" d></path>
                                <path id="chart-acq-line" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" d></path>
                                <g id="chart-acq-dots"></g>
                            </svg>
                        </div>
                    </div>
                    <div class="chart-card">
                        <div class="chart-card-header">
                            <h3 class="chart-title">Faturamento por Mês</h3>
                            <div class="chart-legend-inline">
                                <span class="chart-legend-swatch"></span>
                                <span class="chart-legend-text">Receita (R$)</span>
                            </div>
                        </div>
                        <div class="chart-visual-area">
                            <div class="chart-grid-y" aria-hidden="true">
                                <div class="chart-grid-line"><span class="chart-grid-label chart-grid-label--wide" id="chart-bar-y-top">0</span></div>
                                <div class="chart-grid-line"><span class="chart-grid-label chart-grid-label--wide" id="chart-bar-y-mid">0</span></div>
                                <div class="chart-grid-line chart-grid-line--solid"><span class="chart-grid-label chart-grid-label--wide" id="chart-bar-y-bot">0</span></div>
                            </div>
                            <div class="chart-bars-row" id="chart-bars-container"></div>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Clientes Tab — layout alinhado ao gemini.html -->
            <div id="clientes-content" class="tab-content">
                <div class="clientes-page-wrap">
                    <div class="clientes-page-head">
                        <h2 class="clientes-page-title">Lista de Clientes</h2>
                        <button type="button" id="criar-cliente-btn" class="clientes-btn-create">
                            <i class="fa-solid fa-plus" aria-hidden="true"></i> Criar Cliente
                        </button>
                    </div>

                    <div class="clientes-list-stack">
                    <div class="clientes-toolbar">
                        <div class="clientes-toolbar-inner">
                            <div class="clientes-search-wrap">
                                <i class="fa-solid fa-search clientes-search-icon" aria-hidden="true"></i>
                                <input type="text" id="search-clientes" class="clientes-search-input" placeholder="Procurar clientes por email ou nome..." autocomplete="off">
                            </div>
                            <div id="clientes-bulk-bar" class="clientes-bulk-bar" hidden>
                                <span id="clientes-bulk-count" class="clientes-bulk-badge">0 selecionados</span>
                                <button type="button" class="clientes-bulk-btn" id="clientes-bulk-plano" disabled title="Selecione um único cliente">Alterar Plano</button>
                                <button type="button" class="clientes-bulk-btn clientes-bulk-btn--danger" id="clientes-bulk-block" disabled title="Em breve"><i class="fa-solid fa-ban" aria-hidden="true"></i> Bloquear</button>
                            </div>
                            <div id="clientes-filters-row" class="clientes-filters-row">
                                <div class="clientes-select-wrap">
                                    <select id="filter-status" class="clientes-filter-select" aria-label="Filtrar por estado">
                                        <option value="">Todos os estados</option>
                                        <option value="true">Ativos</option>
                                        <option value="false">Bloqueados</option>
                                        <option value="expirado">Expirados</option>
                                    </select>
                                    <i class="fa-solid fa-chevron-down clientes-select-chevron" aria-hidden="true"></i>
                                </div>
                                <div class="clientes-select-wrap">
                                    <select id="filter-plano" class="clientes-filter-select" aria-label="Filtrar por plano">
                                        <option value="">Todos os planos</option>
                                    </select>
                                    <i class="fa-solid fa-chevron-down clientes-select-chevron" aria-hidden="true"></i>
                                </div>
                                <button type="button" id="clientes-export-csv" class="clientes-export-btn" title="Exportar CSV" aria-label="Exportar CSV">
                                    <i class="fa-solid fa-download" aria-hidden="true"></i>
                                </button>
                            </div>
                        </div>
                    </div>

                    <div class="clientes-table-card">
                        <div class="clientes-table-scroll">
                            <div class="clientes-table-x-scroll">
                            <table class="clientes-table">
                                <thead>
                                    <tr>
                                        <th class="clientes-th-check">
                                            <input type="checkbox" id="clientes-select-all" class="clientes-checkbox" aria-label="Selecionar todos nesta página">
                                        </th>
                                        <th>Cliente</th>
                                        <th>Plano</th>
                                        <th>Estado</th>
                                        <th>Período (Criação / Expiração)</th>
                                        <th class="clientes-th-actions">Ações</th>
                                    </tr>
                                </thead>
                                <tbody id="clientes-table-body"></tbody>
                            </table>
                            </div>
                        </div>
                        <div class="clientes-table-footer">
                            <span id="clientes-page-info" class="clientes-page-info"></span>
                            <div id="clientesPagination" class="clientes-pagination"></div>
                        </div>
                    </div>
                    </div>
                </div>
            </div>

            <!-- Planos Tab — layout alinhado à lista de clientes -->
            <div id="planos-content" class="tab-content">
                <div class="planos-page-wrap">
                    <div class="planos-page-head">
                        <h2 class="planos-page-title">Planos de Assinatura</h2>
                        <div class="planos-page-head-actions">
                            <div class="planos-head-api-btns">
                                <button type="button" id="configurar-openai-btn" class="btn btn-openai btn-small">
                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                                        <path d="M22.2819 9.8211a5.9847 5.9847 0 0 0-.5157-4.9108 6.0462 6.0462 0 0 0-6.5098-2.9A6.0651 6.0651 0 0 0 4.9807 4.1818a5.9847 5.9847 0 0 0-3.9977 2.9 6.0462 6.0462 0 0 0 .7427 7.0966 5.98 5.98 0 0 0 .511 4.9107 6.051 6.051 0 0 0 6.5146 2.9001A5.9847 5.9847 0 0 0 13.2599 24a6.0557 6.0557 0 0 0 5.7718-4.2058 5.9894 5.9894 0 0 0 3.9977-2.9001 6.0557 6.0557 0 0 0-.7475-7.0729zm-9.022 12.6081a4.4755 4.4755 0 0 1-2.8764-1.0408l.1419-.0804 4.7783-2.7582a.7948.7948 0 0 0 .3927-.6813v-6.7369l2.02 1.1686a.071.071 0 0 1 .038.052v5.5826a4.504 4.504 0 0 1-4.4945 4.4944zm-9.6607-4.1254a4.4708 4.4708 0 0 1-.5346-3.0137l.142-.0852 4.783-2.7582a.7712.7712 0 0 0 .7806 0l5.8428 3.3685v2.3324a.0804.0804 0 0 1-.0332.0615L9.74 19.9502a4.4992 4.4992 0 0 1-6.1408-1.6464zM2.3408 7.8956a4.485 4.485 0 0 1 2.3655-1.9728V11.6a.7664.7664 0 0 0 .3879.6765l5.8144 3.3543-2.0201 1.1685a.0757.0757 0 0 1-.071 0l-4.8303-2.7865A4.504 4.504 0 0 1 2.3408 7.872zm16.5963 3.8558L13.1038 8.364 15.1192 7.2a.0757.0757 0 0 1 .071 0l4.8303 2.7913a4.4944 4.4944 0 0 1-.6765 8.1042v-5.6772a.79.79 0 0 0-.407-.667zm2.0107-3.0231l-.142-.0852-4.7735-2.7818a.7759.7759 0 0 0-.7854 0L9.409 9.2297V6.8974a.0662.0662 0 0 1 .0284-.0615l4.8303-2.7866a4.4992 4.4992 0 0 1 6.6802 4.66zM8.3065 12.863l-2.02-1.1638a.0804.0804 0 0 1-.038-.0567V6.0742a4.4992 4.4992 0 0 1 7.3757-3.4537l-.142.0805L8.704 5.459a.7948.7948 0 0 0-.3927.6813zm1.0976-2.3654l2.602-1.4998 2.6069 1.4998v2.9994l-2.5974 1.4997-2.6067-1.4997Z"></path>
                                    </svg>
                                    Configurar OpenAI
                                </button>
                                <button type="button" id="testar-openai-btn" class="btn btn-openai-test btn-small">
                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                                        <polygon points="5,3 19,12 5,21 5,3"></polygon>
                                    </svg>
                                    Testar API
                                </button>
                            </div>
                            <button type="button" id="criar-plano-btn" class="planos-btn-create">
                                <i class="fa-solid fa-plus" aria-hidden="true"></i> Criar Plano
                            </button>
                        </div>
                    </div>

                    <div class="planos-list-stack">
                        <div class="planos-toolbar">
                            <div class="planos-toolbar-inner">
                                <div class="planos-search-wrap">
                                    <i class="fa-solid fa-search planos-search-icon" aria-hidden="true"></i>
                                    <input type="text" id="search-planos" class="planos-search-input" placeholder="Procurar planos por nome..." autocomplete="off">
                                </div>
                                <div class="planos-filters-row">
                                    <div class="planos-select-wrap">
                                        <select id="filter-planos-preco" class="planos-filter-select" aria-label="Filtrar por preço">
                                            <option value="">Todos os preços</option>
                                            <option value="gratis">Gratuitos</option>
                                            <option value="pago">Pagos</option>
                                        </select>
                                        <i class="fa-solid fa-chevron-down planos-select-chevron" aria-hidden="true"></i>
                                    </div>
                                    <div class="planos-select-wrap">
                                        <select id="filter-planos-contas" class="planos-filter-select" aria-label="Filtrar por clientes vinculados">
                                            <option value="">Todos</option>
                                            <option value="com">Com clientes</option>
                                            <option value="sem">Sem clientes</option>
                                        </select>
                                        <i class="fa-solid fa-chevron-down planos-select-chevron" aria-hidden="true"></i>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div class="planos-table-card">
                            <div class="planos-table-scroll">
                                <div class="planos-table-x-scroll">
                                    <table class="planos-table">
                                        <thead>
                                            <tr>
                                                <th>Plano &amp; Preço</th>
                                                <th>Limites Base</th>
                                                <th>Recursos Avançados</th>
                                                <th class="planos-th-actions">Ações</th>
                                            </tr>
                                        </thead>
                                        <tbody id="planos-table-body"></tbody>
                                    </table>
                                </div>
                            </div>
                            <div class="planos-table-footer">
                                <span id="planos-page-info" class="planos-page-info"></span>
                                <div id="planosPagination" class="planos-pagination"></div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Página de Vendas Tab -->
            <div id="pv-content" class="tab-content">
                <div class="pv-page-wrap">
                    <div class="pv-page-head">
                        <div class="pv-page-title-row">
                            <h2 class="pv-page-title">Página de vendas</h2>
                            <span class="pv-title-badge">Beta</span>
                        </div>
                        <button type="button" id="criar-pv-btn" class="pv-btn-create">
                            <i class="fa-solid fa-plus" aria-hidden="true"></i>
                            Criar página de vendas
                        </button>
                    </div>
                    <div class="pv-main-card">
                        <div class="pv-main-card-inner">
                            <div id="pv-status" class="pv-status pv-status-empty">
                                <span id="pv-status-text">Nenhuma página de vendas criada ainda.</span>
                                <span id="pv-link-inline" class="pv-link-inline" style="display: none;">
                                    <span id="pv-link-text" class="pv-link-tag">
                                        __HUB_BACK_URL__/pv
                                    </span>
                                    <button type="button" id="pv-link-copy-btn" class="pv-link-copy-btn" title="Copiar link">
                                        <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                                            <rect x="9" y="9" width="11" height="11" rx="2" ry="2" fill="none" stroke="currentColor" stroke-width="1.6"></rect>
                                            <rect x="4" y="4" width="11" height="11" rx="2" ry="2" fill="none" stroke="currentColor" stroke-width="1.6"></rect>
                                        </svg>
                                    </button>
                                </span>
                            </div>
                            <div id="pv-preview-wrapper" class="pv-preview-wrapper" style="display: none;">
                                <iframe id="pv-preview-iframe" class="pv-preview-frame" title="Preview página de vendas"></iframe>
                            </div>
                            <div class="pv-edit-block">
                                <div class="pv-section-head">
                                    <i class="fa-solid fa-wand-magic-sparkles" aria-hidden="true"></i>
                                    Personalização com IA
                                </div>
                                <label for="pv-edit-instrucoes" class="pv-edit-label">Instruções para a IA</label>
                                <p class="pv-edit-helper">Descreva o que deseja alterar (cores, textos, seções, provas sociais, CTAs, etc.). A IA proporá uma nova versão com base nisso.</p>
                                <textarea id="pv-edit-instrucoes" class="form-input pv-edit-textarea" rows="4" placeholder="Ex.: Título mais direto para clínicas de estética; incluir depoimentos e FAQ."></textarea>
                                <div class="pv-edit-actions">
                                    <button type="button" id="pv-personalizar-btn" class="pv-btn-action">
                                        <i class="fa-solid fa-pen-to-square" aria-hidden="true"></i>
                                        Personalizar
                                    </button>
                                    <span class="pv-edit-secondary">Será gerada uma pré-visualização antes de publicar.</span>
                                </div>
                                <div id="pv-editando-aviso" class="pv-editando-aviso">
                                    A página está sendo editada; pode demorar alguns minutos. Não feche nem saia desta página.
                                </div>
                            </div>
                            <div id="pv-nova-wrapper" class="pv-nova-wrapper" style="display: none;">
                                <h3 class="pv-nova-titulo"><span class="pv-nova-titulo-verde">Pré-visualização — nova versão</span></h3>
                                <div class="pv-nova-preview-wrapper">
                                    <iframe id="pv-nova-iframe" class="pv-nova-preview-frame" title="Preview nova página de vendas (IA)"></iframe>
                                </div>
                                <div class="pv-nova-actions">
                                    <button type="button" id="pv-publicar-btn" class="pv-btn-action">
                                        <i class="fa-solid fa-cloud-arrow-up" aria-hidden="true"></i>
                                        Publicar edições
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Personalização -->
            <div id="personalizacao-content" class="tab-content">
                <div class="personalizacao-wrap">
                    <div class="personalizacao-head">
                        <div>
                            <h2 class="personalizacao-title">Personalização do Sistema</h2>
                            <p class="personalizacao-subtitle">Configure a identidade visual e os recursos de ajuda do seu SaaS (White-label).</p>
                        </div>
                        <button type="button" class="personalizacao-save-btn">
                            <i class="fa-solid fa-floppy-disk" aria-hidden="true"></i>
                            Salvar Configurações
                        </button>
                    </div>

                    <div class="personalizacao-grid">
                        <div class="personalizacao-column">
                            <section class="personalizacao-card">
                                <h3 class="personalizacao-card-kicker">
                                    <i class="fa-solid fa-paintbrush" aria-hidden="true"></i>
                                    Identidade Visual
                                </h3>

                                <div class="personalizacao-field">
                                    <label class="personalizacao-label" for="personalizacao-nome-sistema">Nome do Sistema <span class="personalizacao-required">*</span></label>
                                    <input id="personalizacao-nome-sistema" type="text" :value.attr="'__HUB_NOME__'" class="form-input">
                                </div>

                                <div class="personalizacao-field">
                                    <label class="personalizacao-label" for="personalizacao-cor-principal">Cor Principal (Hex) <span class="personalizacao-required">*</span></label>
                                    <div class="personalizacao-color-row">
                                        <div class="personalizacao-color-picker">
                                            <input id="personalizacao-cor-principal-picker" type="color" :value.attr="'#__HUB_COR__'">
                                        </div>
                                        <input id="personalizacao-cor-principal" type="text" :value.attr="'#__HUB_COR__'" class="form-input" style="text-transform: uppercase;">
                                    </div>
                                </div>

                                <div class="personalizacao-upload-grid">
                                    <div>
                                        <span class="personalizacao-upload-label">Logotipo</span>
                                        <input id="personalizacao-logo-file" type="file" accept="image/*" hidden>
                                        <div class="personalizacao-upload-box" id="personalizacao-logo-box" style="cursor: pointer;" title="Clique para trocar o logotipo">
                                            <img class="personalizacao-logo-preview" src="__HUB_LOGO_URL__" alt="Logotipo atual">
                                            <span class="personalizacao-help">Clique para trocar o logotipo</span>
                                        </div>
                                        <a class="personalizacao-link-discreto" id="personalizacao-logo-link" href="__HUB_LOGO_URL__" target="_blank" rel="noopener noreferrer">Ver link do logotipo</a>
                                    </div>
                                    <div>
                                        <span class="personalizacao-upload-label">Favicon</span>
                                        <input id="personalizacao-favicon-file" type="file" accept="image/png,image/x-icon,image/vnd.microsoft.icon,image/svg+xml,image/*" hidden>
                                        <div class="personalizacao-upload-box" id="personalizacao-favicon-box" style="cursor: pointer;" title="Clique para trocar o favicon">
                                            <img class="personalizacao-favicon-preview" src="__HUB_FAVICON_URL__" alt="Favicon atual">
                                            <span class="personalizacao-help">Clique para trocar o favicon</span>
                                        </div>
                                        <a class="personalizacao-link-discreto" id="personalizacao-favicon-link" href="__HUB_FAVICON_URL__" target="_blank" rel="noopener noreferrer">Ver link do favicon</a>
                                    </div>
                                </div>
                            </section>

                            <section class="personalizacao-card">
                                <h3 class="personalizacao-card-kicker is-blue">
                                    <i class="fa-solid fa-headset" aria-hidden="true"></i>
                                    Atendimento ao Cliente
                                </h3>

                                <div class="personalizacao-field">
                                    <label class="personalizacao-label" for="personalizacao-whatsapp">Telefone de Suporte (WhatsApp)</label>
                                    <input id="personalizacao-whatsapp" type="text" :value.attr="'__HUB_TELEFONE_SUPORTE__'" class="form-input" inputmode="numeric">
                                    <p class="personalizacao-help">Este número será exibido no botão de ajuda do painel dos seus clientes.</p>
                                </div>
                            </section>

                            <section class="personalizacao-card">
                                <h3 class="personalizacao-card-kicker is-indigo">
                                    <i class="fa-solid fa-right-to-bracket" aria-hidden="true"></i>
                                    Página de Login
                                </h3>

                                <div class="personalizacao-field">
                                    <label class="personalizacao-label" for="personalizacao-login-titulo">Título</label>
                                    <input id="personalizacao-login-titulo" type="text" :value.attr="'__HUB_LOGIN_TITULO__'" class="form-input" maxlength="120">
                                </div>

                                <div class="personalizacao-field">
                                    <label class="personalizacao-label" for="personalizacao-login-subtitulo">Subtítulo</label>
                                    <input id="personalizacao-login-subtitulo" type="text" :value.attr="'__HUB_LOGIN_SUBTITULO__'" class="form-input" maxlength="300">
                                    <p class="personalizacao-help">Aparecem acima do formulário de e-mail e senha.</p>
                                </div>

                                <div class="personalizacao-field">
                                    <label class="personalizacao-label" for="personalizacao-login-painel-titulo">Título do painel lateral</label>
                                    <input id="personalizacao-login-painel-titulo" type="text" :value.attr="'__HUB_LOGIN_PAINEL_TITULO__'" class="form-input" maxlength="120">
                                </div>

                                <div class="personalizacao-field">
                                    <label class="personalizacao-label" for="personalizacao-login-painel-destaque">Final do título em destaque</label>
                                    <input id="personalizacao-login-painel-destaque" type="text" :value.attr="'__HUB_LOGIN_PAINEL_DESTAQUE__'" class="form-input" maxlength="120">
                                    <p class="personalizacao-help">Aparece logo depois do título, na cor principal. Pode deixar vazio.</p>
                                </div>

                                <div class="personalizacao-field">
                                    <label class="personalizacao-label" for="personalizacao-login-painel-texto">Texto do painel lateral</label>
                                    <input id="personalizacao-login-painel-texto" type="text" :value.attr="'__HUB_LOGIN_PAINEL_TEXTO__'" class="form-input" maxlength="400">
                                    <p class="personalizacao-help">O painel lateral aparece em telas grandes. Campo vazio volta ao texto padrão.</p>
                                </div>
                            </section>
                        </div>

                        <section class="personalizacao-card">
                            <h3 class="personalizacao-card-kicker is-indigo">
                                <i class="fa-solid fa-play" aria-hidden="true"></i>
                                Central de Ajuda (Vídeos)
                            </h3>
                            <p class="personalizacao-subtitle" style="margin-bottom: 1rem;">Os links abaixo vêm da tabela SAAS_VideosAjuda no Supabase. Ao salvar, apenas os URLs alterados são atualizados.</p>

                            <div class="personalizacao-videos-list" id="personalizacao-videos-list">
                                <p class="personalizacao-help" id="personalizacao-videos-loading">Carregando vídeos...</p>
                            </div>
                        </section>
                    </div>
                </div>
            </div>

            <!-- API Oficial -->
            <div id="api-oficial-content" class="tab-content">
                <div class="personalizacao-wrap">
                    <div class="personalizacao-head">
                        <div>
                            <h2 class="personalizacao-title">API Oficial (Meta / WhatsApp)</h2>
                            <p class="personalizacao-subtitle">Configure o app da Meta usado no Embedded Signup.</p>
                        </div>
                        <button type="button" id="api-oficial-tutorial-tag" class="emails-tutorial-tag" title="Abrir vídeo tutorial">
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="10"></circle><polygon points="10,8 16,12 10,16 10,8"></polygon></svg>
                            <span>Ver tutorial de configuração</span>
                        </button>
                    </div>

                    <section class="personalizacao-card" style="max-width: 720px;">
                        <h3 class="personalizacao-card-kicker is-blue">
                            <i class="fa-brands fa-meta" aria-hidden="true"></i>
                            Credenciais do App Meta
                        </h3>

                        <div class="personalizacao-field">
                            <label class="personalizacao-label" for="api-oficial-app-id">App ID <span class="personalizacao-required">*</span></label>
                            <input id="api-oficial-app-id" type="text" class="form-input" placeholder="Ex.: 26865081006452696" autocomplete="off" inputmode="numeric">
                            <p class="personalizacao-help">ID do aplicativo em Meta for Developers → Configurações básicas.</p>
                        </div>

                        <div class="personalizacao-field">
                            <label class="personalizacao-label" for="api-oficial-app-secret">App Secret <span class="personalizacao-required">*</span></label>
                            <input id="api-oficial-app-secret" type="password" class="form-input" placeholder="••••••••••••••••" autocomplete="off">
                            <p class="personalizacao-help" id="api-oficial-secret-hint">Usado pelo n8n para trocar o code por token. Nunca é exibido no navegador dos clientes.</p>
                        </div>

                        <div class="personalizacao-field">
                            <label class="personalizacao-label" for="api-oficial-config-id">Config ID (Embedded Signup) <span class="personalizacao-required">*</span></label>
                            <input id="api-oficial-config-id" type="text" class="form-input" placeholder="Ex.: 1464159071696114" autocomplete="off" inputmode="numeric">
                            <p class="personalizacao-help">ID da configuração de Embedded Signup em WhatsApp → Início rápido.</p>
                        </div>

                        <div class="mdl-switch-row" style="margin-top: 1rem;">
                            <div class="mdl-switch-info">
                                <strong>API Oficial visível</strong>
                                <span>Usuário administrador consegue visualizar mesmo desativado.</span>
                            </div>
                            <label class="mdl-switch">
                                <input type="checkbox" id="api-oficial-visivel">
                                <span class="mdl-switch-slider"></span>
                            </label>
                        </div>

                        <button type="button" id="api-oficial-save-btn" class="personalizacao-save-btn" style="margin-top: 0.5rem;">
                            <i class="fa-solid fa-floppy-disk" aria-hidden="true"></i>
                            Salvar Configurações
                        </button>
                    </section>

                    <section class="personalizacao-card" style="max-width: 720px; margin-top: 1rem;">
                        <h3 class="personalizacao-card-kicker is-green">
                            <i class="fa-solid fa-link" aria-hidden="true"></i>
                            URLs para o app na Meta
                        </h3>
                        <p class="personalizacao-help" style="margin-top: 0; margin-bottom: 1rem;">
                            Copie cada URL abaixo e cole no painel do aplicativo em <strong>developers.facebook.com</strong>.
                        </p>

                        <div class="api-oficial-url-list">
                            <div class="api-oficial-url-item">
                                <span class="api-oficial-url-label">URI de redirecionamento OAuth</span>
                                <div class="api-oficial-url-row">
                                    <span id="api-oficial-url-redirect" class="api-oficial-url-tag" title="URI de redirecionamento">—</span>
                                    <button type="button" class="api-oficial-url-copy-btn" data-api-oficial-copy="redirect" title="Copiar URI de redirecionamento" aria-label="Copiar URI de redirecionamento">
                                        <i class="fa-regular fa-copy" aria-hidden="true"></i>
                                    </button>
                                </div>
                                <p class="personalizacao-help">Meta for Developers → seu app → <strong>Login do Facebook</strong> (ou Facebook Login for Business) → <strong>Configurações</strong> → <strong>URIs de redirecionamento OAuth válidos</strong>. É a página onde o cliente conecta a API Oficial (Embedded Signup).</p>
                            </div>

                            <div class="api-oficial-url-item">
                                <span class="api-oficial-url-label">URL de webhook (callback)</span>
                                <div class="api-oficial-url-row">
                                    <span id="api-oficial-url-webhook" class="api-oficial-url-tag" title="URL de webhook">—</span>
                                    <button type="button" class="api-oficial-url-copy-btn" data-api-oficial-copy="webhook" title="Copiar URL de webhook" aria-label="Copiar URL de webhook">
                                        <i class="fa-regular fa-copy" aria-hidden="true"></i>
                                    </button>
                                </div>
                                <p class="personalizacao-help">Meta for Developers → seu app → <strong>WhatsApp</strong> → <strong>Configuração</strong> → <strong>Webhook</strong> → campo <strong>URL de callback</strong>. Use o token de verificação abaixo no mesmo painel.</p>
                            </div>

                            <div class="api-oficial-url-item">
                                <span class="api-oficial-url-label">Token de verificação do webhook</span>
                                <div class="api-oficial-url-row">
                                    <span id="api-oficial-url-verify-token" class="api-oficial-url-tag" title="Token de verificação">—</span>
                                    <button type="button" class="api-oficial-url-copy-btn" data-api-oficial-copy="verifyToken" title="Copiar token de verificação" aria-label="Copiar token de verificação">
                                        <i class="fa-regular fa-copy" aria-hidden="true"></i>
                                    </button>
                                </div>
                                <p class="personalizacao-help">Meta for Developers → seu app → <strong>WhatsApp</strong> → <strong>Configuração</strong> → <strong>Webhook</strong> → campo <strong>Token de verificação</strong>. Deve ser o mesmo valor configurado no workflow n8n.</p>
                            </div>

                            <div class="api-oficial-url-item">
                                <span class="api-oficial-url-label">Domínio permitido</span>
                                <div class="api-oficial-url-row">
                                    <span id="api-oficial-url-domain" class="api-oficial-url-tag" title="Domínio permitido">—</span>
                                    <button type="button" class="api-oficial-url-copy-btn" data-api-oficial-copy="domain" title="Copiar domínio" aria-label="Copiar domínio">
                                        <i class="fa-regular fa-copy" aria-hidden="true"></i>
                                    </button>
                                </div>
                                <p class="personalizacao-help">Adicione em dois lugares: <strong>Configurações básicas</strong> → <strong>Domínios do app</strong>; e em <strong>Login do Facebook</strong> → <strong>Configurações</strong> → <strong>Domínios permitidos para o SDK do JavaScript</strong>. Use só o domínio, sem <code>https://</code>.</p>
                            </div>

                            <div class="api-oficial-url-item">
                                <span class="api-oficial-url-label">URL do site</span>
                                <div class="api-oficial-url-row">
                                    <span id="api-oficial-url-site" class="api-oficial-url-tag" title="URL do site">—</span>
                                    <button type="button" class="api-oficial-url-copy-btn" data-api-oficial-copy="site" title="Copiar URL do site" aria-label="Copiar URL do site">
                                        <i class="fa-regular fa-copy" aria-hidden="true"></i>
                                    </button>
                                </div>
                                <p class="personalizacao-help">Meta for Developers → seu app → <strong>Configurações básicas</strong> → <strong>URL do site</strong>. Base HTTPS do seu painel (mesmo domínio das páginas do sistema).</p>
                            </div>

                            <div class="api-oficial-url-item">
                                <span class="api-oficial-url-label">Política de Privacidade</span>
                                <div class="api-oficial-url-row">
                                    <span id="api-oficial-url-privacidade" class="api-oficial-url-tag" title="Política de Privacidade">—</span>
                                    <button type="button" class="api-oficial-url-copy-btn" data-api-oficial-copy="privacidade" title="Copiar URL da Política de Privacidade" aria-label="Copiar URL da Política de Privacidade">
                                        <i class="fa-regular fa-copy" aria-hidden="true"></i>
                                    </button>
                                </div>
                                <p class="personalizacao-help">Meta for Developers → seu app → <strong>Configurações básicas</strong> → <strong>URL da Política de Privacidade</strong>.</p>
                            </div>

                            <div class="api-oficial-url-item">
                                <span class="api-oficial-url-label">Termos de Uso</span>
                                <div class="api-oficial-url-row">
                                    <span id="api-oficial-url-termos" class="api-oficial-url-tag" title="Termos de Uso">—</span>
                                    <button type="button" class="api-oficial-url-copy-btn" data-api-oficial-copy="termos" title="Copiar URL dos Termos de Uso" aria-label="Copiar URL dos Termos de Uso">
                                        <i class="fa-regular fa-copy" aria-hidden="true"></i>
                                    </button>
                                </div>
                                <p class="personalizacao-help">Meta for Developers → seu app → <strong>Configurações básicas</strong> → <strong>URL dos Termos de Serviço</strong> (quando solicitado pela Meta).</p>
                            </div>
                        </div>
                    </section>
                </div>
            </div>

            <!-- UazAPI (API não oficial alternativa) -->
            <div id="uazapi-content" class="tab-content">
                <div class="personalizacao-wrap">
                    <div class="personalizacao-head">
                        <div>
                            <h2 class="personalizacao-title">UazAPI</h2>
                            <p class="personalizacao-subtitle">API não oficial alternativa à Evolution para conexões por QR Code.</p>
                        </div>
                        <button type="button" id="uazapi-save-btn" class="personalizacao-save-btn">
                            <i class="fa-solid fa-floppy-disk" aria-hidden="true"></i>
                            Salvar Configurações
                        </button>
                    </div>

                    <section class="personalizacao-card" style="max-width: 720px;">
                        <h3 class="personalizacao-card-kicker">
                            <i class="fa-solid fa-key" aria-hidden="true"></i>
                            Credenciais do servidor
                        </h3>

                        <div class="personalizacao-field">
                            <label class="personalizacao-label" for="uazapi-url">URL da UazAPI <span class="personalizacao-required">*</span></label>
                            <input id="uazapi-url" type="url" class="form-input" placeholder="Ex.: https://seu-subdominio.uazapi.com" autocomplete="off">
                            <p class="personalizacao-help">Base URL do servidor, sem barra no final.</p>
                        </div>

                        <div class="personalizacao-field">
                            <label class="personalizacao-label" for="uazapi-token">Admin Token <span class="personalizacao-required">*</span></label>
                            <input id="uazapi-token" type="password" class="form-input" placeholder="••••••••••••••••" autocomplete="off">
                            <p class="personalizacao-help" id="uazapi-token-hint">Token administrativo (header <code>admintoken</code>). Usado apenas no servidor ao criar instâncias.</p>
                        </div>

                        <div class="mdl-switch-row" style="margin-top: 0.35rem;">
                            <div class="mdl-switch-info">
                                <strong>Status da configuração</strong>
                                <span id="uazapi-status-text">Preencha URL e token para ativar.</span>
                            </div>
                            <span id="uazapi-status-pill" class="uazapi-status-pill is-pendente">Pendente</span>
                        </div>
                    </section>

                    <section class="personalizacao-card uazapi-instrucoes-card" style="max-width: 720px;">
                        <button type="button" id="uazapi-instrucoes-toggle" class="uazapi-instrucoes-toggle" aria-expanded="false" aria-controls="uazapi-instrucoes-body">
                            <span class="uazapi-instrucoes-toggle-left">
                                <i class="fa-solid fa-book-open" aria-hidden="true"></i>
                                Instruções para contratar UazAPI
                            </span>
                            <svg class="uazapi-instrucoes-chevron" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M6 9l6 6 6-6"></path></svg>
                        </button>
                        <div id="uazapi-instrucoes-body" class="uazapi-instrucoes-body" hidden>
                            <ol class="uazapi-instrucoes-list">
                                <li>Acesse o site <a href="https://uazapi.dev/" target="_blank" rel="noopener noreferrer">https://uazapi.dev/</a></li>
                                <li>Escolha o plano que desejar. <span class="uazapi-instrucoes-note">Todos os planos liberam todas as funcionalidades; muda apenas a quantidade de conexões de WhatsApp.</span></li>
                                <li>
                                    Após contratar a UazAPI, clique no seu servidor, ali na direita em <strong>Meus Servidores</strong>.
                                    <figure class="uazapi-instrucoes-figure">
                                        <img src="data:image/jpeg;base64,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E3ZHJhvrNTGEX4oeF+mav0e+g7/Udzkk4r6fiO4bn+ZW9M/EsP1RdpKmaokvNe+aaHu0sjqh6ufF/wCjVc82/DoNCanr9BWUtltPZtBDZbVM69r3eslnpGySPj4rG4yv86/RDy/W1FBbNeXujpGJFBBWytjY1MIxu5cInhg1a36vclG1blVKlAuaVFlf/q65z6nl5oi8vAr1Ne+sqZKipqJJ55XK+SSRyuc9fFVXqainE5SZeh63e7/RN2fesvOOtzz6/wARh6Olio11O3TaaboV0ctp463DuyZRdmeLxvN+Ofefnme7VNTSU9JUVs81NS7kgikkc5kWeu1Ojc/As/vPdktPov0zXej1THdeO/hY/lzgk0rEvc9LWqzXPs70R6QdTz3CKOtdbaGpykNTPxFVEeuMYTHT359+DT6Ho4f3U1Fe66iay/R3LgTbLW2rfSswnJsHJGplXN5eB496drkhpIvSVVw6JyvpmcV2IFVcqrE/srnnyLEGrL1TXKW4wXu4R1syIklQ2ofxJETpudnK9PeTRJl7BSx6c9L63uNFp5jIaW1x1LKSvo+GkcyZXKRr0auGrjovNOhq77UTVNo0Fqe36ft9Ve63vLZKeKizHUbHbW5ib1wmV/8A4PMH6lukstXK+71rpK1uypcs78zt8H8/WT5nyHUlzpu58C7VkaUKuWlRsz0SBXe1s8uffgukygq3PdWzOlhSGRZHbo2s2Ixc802+75ER8fUpJI6SSRz3uXLnOyqqpjxo/N+SnRlmDDjR+b8lHGj835KBmDDjR+b8lHGj835KBmDDjR+b8lHGj835KBmDDjR+b8lHGj835KBmDDjR+b8lHGj835KBmDDjR+b8lHGj835KBmDDjR+b8lHGj835KBmDDjR+b8lHGj835KBmDDjR+b8lHGj835KBmDDjR+b8lHGj835KBmDDjR+b8lHGj835KBmDDjR+b8lHGj835KBmDDjR+b8lHGj835KBmDDjR+b8lHGj835KBmDDjR+b8lHGj835KBmDDjR+b8lHGj835KBmDDjR+b8lHGj835KBmDDjR+b8lHGj835KBmDDjR+b8lHGj835KBmDDjR+b8lHGj835KBmDDjR+b8lHGj835KBmDDjR+b8lHGj835KBmDDjR+b8lHGj835KBmDDjR+b8lHGj835KBmDDjR+b8lHGj835KBmDDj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" alt="Painel uazapiGO: selecione o servidor em Meus Servidores e copie Server URL e Admin Token" loading="lazy">
                                    </figure>
                                </li>
                                <li>Copie o <strong>Server URL</strong> e o <strong>Admin Token</strong> e cole acima nos campos.</li>
                                <li>Depois, para os usuários usarem UazAPI, vá em <strong>Planos</strong>, edite o plano desejado (ou crie um novo) e selecione <strong>UazAPI</strong> em API não oficial.</li>
                            </ol>
                        </div>
                    </section>
                </div>
            </div>

            <!-- Atualizações: versão instalada x mais recente (servidor de licenças) e como atualizar -->
            <div id="atualizacoes-content" class="tab-content">
                <div class="personalizacao-wrap">
                    <div class="personalizacao-head">
                        <div>
                            <h2 class="personalizacao-title">Atualizações</h2>
                            <p class="personalizacao-subtitle">Novas versões trazem correções e novidades. A atualização mantém seus dados, conexões e configurações.</p>
                        </div>
                        <button type="button" id="atz-verificar-btn" class="personalizacao-save-btn">
                            <i class="fa-solid fa-arrows-rotate" aria-hidden="true"></i>
                            Verificar agora
                        </button>
                    </div>

                    <section class="personalizacao-card" style="max-width: 720px;">
                        <h3 class="personalizacao-card-kicker">
                            <i class="fa-solid fa-code-branch" aria-hidden="true"></i>
                            Sua versão
                        </h3>
                        <div class="atz-versoes">
                            <div class="atz-versao"><span>Instalada</span><strong id="atz-atual">—</strong></div>
                            <div class="atz-versao" id="atz-caixa-ultima"><span>Mais recente</span><strong id="atz-ultima">—</strong></div>
                        </div>
                        <p class="atz-status" id="atz-status">Verificando...</p>
                        <p class="atz-verificado" id="atz-verificado" hidden></p>
                    </section>

                    <section class="personalizacao-card" id="atz-card-novidades" style="max-width: 720px;" hidden>
                        <h3 class="personalizacao-card-kicker">
                            <i class="fa-solid fa-list-check" aria-hidden="true"></i>
                            O que mudou
                        </h3>
                        <ul class="atz-novidades" id="atz-novidades"></ul>
                    </section>

                    <section class="personalizacao-card" style="max-width: 1180px;">
                        <h3 class="personalizacao-card-kicker">
                            <i class="fa-solid fa-terminal" aria-hidden="true"></i>
                            Como atualizar
                        </h3>
                        <div class="atz-guia">
                        <ol class="atz-passos">
                            <li>
                                Acesse a sua VPS pelo terminal (SSH)
                                <p>Use o mesmo acesso da instalação, por exemplo <code>ssh root@IP-DA-SUA-VPS</code>, ou o terminal do painel da sua hospedagem.</p>
                            </li>
                            <li>
                                Rode o comando do setup
                                <div class="atz-comando">
                                    <code id="atz-comando-setup">bash &lt;(curl -sSL https://raw.githubusercontent.com/victoreder/setup-hublabel/main/setup-hublabel.sh)</code>
                                    <button type="button" id="atz-copiar">Copiar</button>
                                </div>
                            </li>
                            <li>
                                Escolha a opção <span class="atz-opcao">1</span> Atualizar para a versão mais nova
                                <p>O setup encontra a sua instalação, baixa a versão nova e reinicia o sistema. Leva poucos minutos.</p>
                            </li>
                            <li>
                                Pronto
                                <p>Volte nesta aba e clique em <strong>Verificar agora</strong>: a versão instalada deve mostrar a mais recente.</p>
                            </li>
                        </ol>
                        <div class="atz-video">
                            <span class="atz-video-titulo"><i class="fa-brands fa-youtube" aria-hidden="true"></i> Vídeo tutorial da atualização</span>
                            <div class="atz-video-frame">
                                <iframe src="https://www.youtube.com/embed/vF1PcNEupQA" title="Vídeo tutorial da atualização" loading="lazy" allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
                            </div>
                        </div>
                        </div>
                        <p class="atz-aviso">Durante a atualização o sistema fica fora do ar por alguns instantes. Prefira um horário sem disparos em andamento.</p>
                    </section>
                </div>
            </div>

            <!-- Integração de pagamento -->
            <div id="integracao-pagamento-content" class="tab-content">
                <div class="planos-page-wrap">
                    <div class="planos-page-head">
                        <h2 class="planos-page-title">Integração de pagamento</h2>
                        <div class="planos-page-head-actions">
                            <button type="button" id="btn-tutorial-integracao-pagamento" class="emails-tutorial-tag" title="Abrir vídeo tutorial">
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="10"></circle><polygon points="10,8 16,12 10,16 10,8"></polygon></svg>
                                <span>Ver tutorial</span>
                            </button>
                            <button type="button" id="btn-config-cancelamento" class="emails-tutorial-tag" title="Link do botão Cancelar assinatura (Configurações → Plano e Uso)">
                                <i class="fa-solid fa-ban" aria-hidden="true"></i>
                                <span>Configurar link de cancelamento</span>
                            </button>
                            <button type="button" id="btn-nova-integracao-pagamento" class="planos-btn-create">
                                <i class="fa-solid fa-plus" aria-hidden="true"></i>
                                Nova integração
                            </button>
                        </div>
                    </div>
                    <div class="planos-list-stack">
                        <div class="planos-toolbar">
                            <div class="planos-toolbar-inner integ-pag-toolbar-inner">
                                <p class="integ-pag-intro" style="display:none;"></p>
                                <div class="planos-search-wrap">
                                    <i class="fa-solid fa-search planos-search-icon" aria-hidden="true"></i>
                                    <input type="text" id="search-integ-pag" class="planos-search-input" placeholder="Procurar integrações..." autocomplete="off">
                                </div>
                                <span class="info-text" style="margin-top:0; white-space:nowrap;">
                                    Obs: Todo usuário é criado com a senha: <strong>Padrao123456</strong>
                                </span>
                            </div>
                        </div>
                        <div class="planos-table-card integ-pag-table-card">
                            <div class="planos-table-scroll">
                                <div class="integ-pag-list-inner">
                                    <div id="integ-pag-list-empty" class="integ-pag-list-empty">Nenhuma integração cadastrada</div>
                                    <div id="integ-pag-list" class="integ-pag-list" hidden></div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Modelos Tab -->
            <div id="modelos-content" class="tab-content">
                <div class="modelos-page-wrap">
                    <div class="modelos-page-head">
                        <div class="modelos-page-head-text">
                            <h2 class="modelos-page-title">Modelos</h2>
                            <p class="modelos-page-sub">Templates de funil CRM e de Agente IA que seus clientes usam ao criar quadros ou agentes — com etapas, instruções, configurações e ferramentas já definidas.</p>
                        </div>
                        <div class="modelos-page-head-actions">
                            <button type="button" id="btn-novo-modelo" class="modelos-btn-create">
                                <i class="fa-solid fa-plus" aria-hidden="true"></i>
                                Criar modelo
                            </button>
                        </div>
                    </div>

                    <div class="modelos-panel">
                        <div class="modelos-toolbar">
                            <div class="modelos-search-wrap">
                                <i class="fa-solid fa-search modelos-search-icon" aria-hidden="true"></i>
                                    <input type="search" id="search-modelos" class="modelos-search-input" placeholder="Buscar por nome do modelo..." autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" data-lpignore="true" data-1p-ignore aria-label="Buscar modelos">
                            </div>
                            <span id="modelos-count-label" class="modelos-count-label">0 modelos</span>
                        </div>

                        <div class="modelos-panel-body">
                            <div id="modelos-loading" class="modelos-state modelos-state--loading">
                                <i class="fa-solid fa-spinner fa-spin" aria-hidden="true"></i>
                                <span>Carregando modelos...</span>
                            </div>
                            <div id="modelos-empty" class="modelos-state modelos-state--empty" hidden>
                                <div class="modelos-empty-icon" aria-hidden="true"><i class="fa-solid fa-clone"></i></div>
                                <h3>Nenhum modelo cadastrado</h3>
                                <p>Crie um modelo de funil CRM com etapas prontas. Seus clientes escolhem o modelo ao criar um quadro e só informam o nome.</p>
                                <button type="button" class="modelos-btn-create modelos-btn-create--inline" id="btn-novo-modelo-empty">
                                    <i class="fa-solid fa-plus" aria-hidden="true"></i> Criar primeiro modelo
                                </button>
                            </div>
                            <div id="modelos-grid" class="modelos-grid" hidden></div>
                        </div>
                    </div>
                </div>
            </div>

            <!-- E-mails Tab -->
            <div id="emails-content" class="tab-content">
                <div id="emails-coming-soon" class="emails-coming-soon" style="display: none;">
                    <div class="emails-coming-soon-inner">
                        <div class="emails-coming-soon-icon">
                            <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>
                        </div>
                        <h3 class="emails-coming-soon-title">Em breve</h3>
                        <p class="emails-coming-soon-text">A configuração de e-mails e SMTP estará disponível em breve. Você poderá personalizar os templates de confirmação e redefinição de senha.</p>
                    </div>
                </div>
                <div id="emails-tab-content" style="display: block;">
                    <div class="emails-tab-layout">
                        <div class="emails-tab-main">
                            <div class="emails-top-header">
                                <div class="emails-top-header-title-row">
                                    <h3>Personalizar E-mails</h3>
                                    <div class="emails-tutorial-tag" id="emails-tutorial-tag" role="button" tabindex="0" title="Abrir vídeo tutorial">
                                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"></circle><polygon points="10,8 16,12 10,16 10,8"></polygon></svg>
                                        <span>Ver tutorial de configuração</span>
                                    </div>
                                </div>
                                <p>Configure o servidor de envio e os templates transacionais do sistema.</p>
                            </div>

                            <div class="emails-status-grid">
                                <div class="emails-status-card">
                                    <div class="emails-status-card-main">
                                        <div class="emails-status-icon"><i class="fa-solid fa-server" aria-hidden="true"></i></div>
                                        <div>
                                            <span class="emails-status-kicker">Servidor SMTP</span>
                                            <p class="emails-status-title">
                                                <span id="emails-smtp-provider-label">Não configurado</span>
                                                <span id="emails-smtp-status-pill" class="emails-status-pill is-muted">Pendente</span>
                                            </p>
                                        </div>
                                    </div>
                                    <button type="button" id="configurar-smtp-btn" class="emails-status-btn">Configurar</button>
                                </div>

                                <div class="emails-status-card">
                                    <div class="emails-status-card-main">
                                        <div class="emails-status-icon"><i class="fa-solid fa-database" aria-hidden="true"></i></div>
                                        <div>
                                            <span class="emails-status-kicker">Supabase API Token</span>
                                            <p class="emails-status-title">
                                                <span>Personal Access Token</span>
                                                <span id="emails-pat-status-pill" class="emails-status-pill is-muted">Pendente</span>
                                            </p>
                                        </div>
                                    </div>
                                    <button type="button" id="emails-token-focus-btn" class="emails-status-btn">Alterar Token</button>
                                </div>
                            </div>

                            <div class="emails-designer">
                                <aside class="emails-templates-nav">
                                    <p class="emails-templates-kicker">Templates de autenticação</p>
                                    <button type="button" id="email-template-confirmation" class="emails-template-item active" data-email-template="confirmation">
                                        <span class="emails-template-item-ico"><i class="fa-solid fa-user-check" aria-hidden="true"></i></span>
                                        <span>
                                            <span class="emails-template-item-title">Usuário criado</span>
                                            <span class="emails-template-item-desc">Novo usuário registrado</span>
                                        </span>
                                        <span id="email-template-confirmation-unsaved" class="emails-unsaved-badge emails-hidden">Não salvo</span>
                                    </button>
                                    <button type="button" id="email-template-recovery" class="emails-template-item" data-email-template="recovery">
                                        <span class="emails-template-item-ico"><i class="fa-solid fa-key" aria-hidden="true"></i></span>
                                        <span>
                                            <span class="emails-template-item-title">Reset de Senha</span>
                                            <span class="emails-template-item-desc">Recuperação de acesso</span>
                                        </span>
                                        <span id="email-template-recovery-unsaved" class="emails-unsaved-badge emails-hidden">Não salvo</span>
                                    </button>
                                </aside>

                                <section class="emails-editor-shell">
                                    <div class="emails-editor-head">
                                        <div>
                                            <h4 id="emails-editor-title">E-mail de novo usuário</h4>
                                            <p>Modelo para boas-vindas após novo cadastro. Use <strong>[Nome]</strong> e <strong>[Email]</strong>.</p>
                                        </div>
                                        <div class="emails-view-switch">
                                            <button type="button" id="emails-view-preview" class="emails-view-btn active">Preview Visual</button>
                                            <button type="button" id="emails-view-html" class="emails-view-btn"><i class="fa-solid fa-code" aria-hidden="true"></i> HTML</button>
                                        </div>
                                    </div>

                                    <div class="emails-editor-body">
                                        <div id="emails-panel-confirmation">
                                            <div id="email-confirmation-unsaved-alert" class="emails-unsaved-alert emails-hidden">
                                                <i class="fa-solid fa-triangle-exclamation" aria-hidden="true"></i>
                                                Este template está no padrão e ainda não foi salvo. Clique em <strong>Salvar Template</strong>.
                                            </div>
                                            <div class="form-group">
                                                <label class="form-label emails-form-label" for="email-confirmation-subject">Assunto do E-mail</label>
                                                <input type="text" id="email-confirmation-subject" class="form-input" placeholder="Bem-vindo ao __HUB_NOME__" :value.attr="'Bem-vindo ao __HUB_NOME__'">
                                            </div>
                                            <div>
                                                <label class="form-label emails-form-label emails-form-label--upper">Variáveis disponíveis</label>
                                                <div class="emails-var-list">
                                                    <span class="emails-var-chip">[Nome]</span>
                                                    <span class="emails-var-chip">[Email]</span>
                                                </div>
                                            </div>
                                            <div id="email-confirmation-preview-wrap" class="emails-preview-wrap">
                                                <label class="form-label emails-form-label emails-form-label--preview">Corpo do E-mail (Preview)</label>
                                                <iframe id="email-confirmation-preview" class="emails-preview-frame" title="Preview e-mail novo usuário"></iframe>
                                            </div>
                                            <div id="html-wrap-confirmation" class="emails-html-wrap">
                                                <label class="form-label emails-form-label" for="email-confirmation-content">Código Fonte (HTML)</label>
                                                <textarea id="email-confirmation-content" class="form-input emails-html-field" rows="12"></textarea>
                                            </div>
                                        </div>

                                        <div id="emails-panel-recovery" class="emails-hidden">
                                            <div id="email-recovery-unsaved-alert" class="emails-unsaved-alert emails-hidden">
                                                <i class="fa-solid fa-triangle-exclamation" aria-hidden="true"></i>
                                                Este template está no padrão e ainda não foi salvo. Clique em <strong>Salvar Template</strong>.
                                            </div>
                                            <div class="form-group">
                                                <label class="form-label emails-form-label" for="email-recovery-subject">Assunto do E-mail</label>
                                                <input type="text" id="email-recovery-subject" class="form-input" placeholder="Redefina sua senha">
                                            </div>
                                            <div>
                                                <label class="form-label emails-form-label emails-form-label--upper">Variáveis disponíveis</label>
                                                <div class="emails-var-list">
                                                    <span class="emails-var-chip">[ .ConfirmationURL ]</span>
                                                    <span class="emails-var-chip">[ .Token ]</span>
                                                    <span class="emails-var-chip">[ .SiteURL ]</span>
                                                    <span class="emails-var-chip">[ .Email ]</span>
                                                </div>
                                            </div>
                                            <div id="email-recovery-preview-wrap" class="emails-preview-wrap">
                                                <label class="form-label emails-form-label emails-form-label--preview">Corpo do E-mail (Preview)</label>
                                                <iframe id="email-recovery-preview" class="emails-preview-frame" title="Preview e-mail reset senha"></iframe>
                                            </div>
                                            <div id="html-wrap-recovery" class="emails-html-wrap">
                                                <label class="form-label emails-form-label" for="email-recovery-content">Código Fonte (HTML)</label>
                                                <textarea id="email-recovery-content" class="form-input emails-html-field" rows="12"></textarea>
                                            </div>
                                        </div>
                                    </div>

                                    <div class="emails-actions-row">
                                        <div class="emails-send-test-group">
                                            <input type="email" id="emails-test-dest-email" class="emails-test-dest-email" placeholder="E-mail destino do teste" autocomplete="email" aria-label="E-mail para envio de teste">
                                            <button type="button" id="emails-send-test-btn" class="emails-action-text"><i class="fa-regular fa-paper-plane" aria-hidden="true"></i> Enviar Teste</button>
                                        </div>
                                        <div style="display:flex; gap:10px;">
                                            <button type="button" id="toggle-html-confirmation" class="btn btn-secondary emails-html-toggle">Editar HTML</button>
                                            <button type="button" id="toggle-html-recovery" class="btn btn-secondary emails-html-toggle emails-hidden">Editar HTML</button>
                                            <button type="button" id="salvar-confirmacao-email" class="emails-save-btn">Salvar Template</button>
                                            <button type="button" id="salvar-recovery-email" class="emails-save-btn emails-hidden">Salvar Template</button>
                                        </div>
                                    </div>
                                </section>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
                </div>
            </div>
        </div>
    </div>

    <!-- Modal Modelo (CRM / Agente IA) -->
    <div id="modal-modelo" class="modal modal-nc-overlay modal-shell-nc modal-shell-nc--wide modal-modelo--agente" role="dialog" aria-modal="true" aria-labelledby="modal-modelo-title">
        <div class="modal-content modal-nc modal-modelo-content">
            <button type="button" class="modal-nc-close" id="fechar-modal-modelo" aria-label="Fechar">
                <i class="fa-solid fa-xmark" aria-hidden="true"></i>
            </button>
            <div class="modal-nc-header">
                <h2 class="modal-nc-title" id="modal-modelo-title">Novo modelo</h2>
                <p class="modal-nc-kicker" id="modal-modelo-kicker">Monte o funil que será replicado nos quadros dos clientes</p>
            </div>
            <div class="modal-nc-divider" aria-hidden="true"></div>
            <div class="modal-nc-body modal-modelo-body">
                <form id="form-modelo" class="modelo-form-no-autofill" autocomplete="off" novalidate onsubmit="return false;">
                <section class="mdl-panel modelo-modal-section">
                    <div class="mdl-panel-head">
                        <h3 class="modelo-modal-section-title"><i class="fa-solid fa-circle-info" aria-hidden="true"></i> Informações</h3>
                    </div>
                    <div class="modelo-modal-field modelo-modal-field--full" style="margin-bottom:14px;">
                        <label class="modal-nc-label" for="modalModeloNome">Nome do modelo <span class="modal-nc-req">*</span></label>
                        <div class="modal-nc-input-wrap">
                            <i class="fa-solid fa-tag modal-nc-ico" aria-hidden="true"></i>
                            <input type="text" id="modalModeloNome" name="hublabel_modelo_nome" class="modal-nc-input" placeholder="Ex.: Funil vendas B2B ou Atendimento comercial" maxlength="80" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" data-lpignore="true" data-1p-ignore data-form-type="other" inputmode="text">
                        </div>
                    </div>
                    <div class="modelo-modal-field modelo-modal-field--tipo">
                        <label class="modal-nc-label">Tipo de modelo</label>
                        <div class="modelo-tipo-picker" id="modeloTipoPicker" role="group" aria-label="Tipo de modelo">
                            <button type="button" class="modelo-tipo-option is-active" data-tipo-value="crm" aria-pressed="true">
                                <span class="modelo-tipo-option-icon modelo-tipo-option-icon--crm" aria-hidden="true"><i class="fa-solid fa-columns"></i></span>
                                <span class="modelo-tipo-option-text">
                                    <strong>CRM</strong>
                                    <span>Funil com etapas replicado ao criar quadros</span>
                                </span>
                            </button>
                            <button type="button" class="modelo-tipo-option" data-tipo-value="agente_ia" aria-pressed="false">
                                <span class="modelo-tipo-option-icon modelo-tipo-option-icon--agente" aria-hidden="true"><i class="fa-solid fa-robot"></i></span>
                                <span class="modelo-tipo-option-text">
                                    <strong>Agente IA</strong>
                                    <span>Instruções, configurações e ferramentas padrão</span>
                                </span>
                            </button>
                        </div>
                        <select id="modalModeloTipo" class="modelo-tipo-select-hidden" tabindex="-1" aria-hidden="true">
                            <option value="crm">crm</option>
                            <option value="agente_ia">agente_ia</option>
                        </select>
                        <p id="modelo-tipo-hint" class="modelo-modal-hint" style="margin-top:8px;margin-bottom:0;">Escolha o que será replicado quando o cliente usar este modelo.</p>
                    </div>
                </section>

                <section id="modalModeloCrmEtapasWrap" class="mdl-panel modelo-modal-section modelo-modal-section--etapas">
                    <div class="mdl-panel-head">
                        <h3 class="modelo-modal-section-title"><i class="fa-solid fa-layer-group" aria-hidden="true"></i> Etapas do funil</h3>
                        <span class="modelo-etapas-count" id="modeloEtapasCount">0 etapas</span>
                    </div>
                    <p class="modelo-modal-hint">Ordem do funil. Marque no máximo uma etapa como <strong>Venda</strong>, <strong>Perda</strong> ou <strong>Agendamento</strong>.</p>

                    <div class="modelo-etapa-add-bar">
                        <div class="modal-nc-input-wrap modelo-etapa-add-input">
                            <i class="fa-solid fa-arrow-right modal-nc-ico" aria-hidden="true"></i>
                            <input type="text" id="modalModeloEtapaInput" name="hublabel_modelo_etapa" class="modal-nc-input" placeholder="Nome da etapa (ex.: Proposta enviada)" maxlength="80" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" data-lpignore="true" data-1p-ignore data-form-type="other" inputmode="text" aria-label="Nome da nova etapa">
                        </div>
                        <button type="button" class="modelo-btn-add-etapa" id="btnModeloAdicionarEtapa">
                            <i class="fa-solid fa-plus" aria-hidden="true"></i>
                            <span>Adicionar</span>
                        </button>
                    </div>

                    <div id="modalModeloEtapasEmpty" class="modelo-funnel-empty">
                        <i class="fa-solid fa-diagram-project" aria-hidden="true"></i>
                        <span>Nenhuma etapa ainda. Adicione a primeira acima.</span>
                    </div>
                    <ol id="modalModeloEtapasList" class="modelo-funnel-list" aria-live="polite"></ol>
                </section>

                <div id="modalModeloAgenteWrap" class="modelo-agente-wrap" hidden>
                    <section class="mdl-panel modelo-modal-section">
                        <div class="mdl-panel-head">
                            <h3 class="modelo-modal-section-title"><i class="fa-solid fa-scroll" aria-hidden="true"></i> Instruções e ações</h3>
                        </div>
                        <p class="modelo-modal-hint">Monte o prompt e arraste ações para o texto. O cliente ajusta vínculos (etiquetas, setores, CRM) na conta dele.</p>
                        <div class="mdl-instrucao-block">
                            <div class="mdl-prompt-card">
                                <div class="mdl-prompt-toolbar"><h3>Prompt do modelo</h3></div>
                                <div class="mdl-prompt-editor-wrap" id="mdlInstrucoesEditorDropZone">
                                    <div id="mdlPromptPlaceholder" class="mdl-prompt-placeholder">Descreva o comportamento do agente. Arraste as ações abaixo para inserir no texto.</div>
                                    <div id="mdlInstrucoesEditor" class="rich-text-editor-compact" contenteditable="true" role="textbox" aria-multiline="true"></div>
                                </div>
                            </div>
                            <div class="mdl-acoes-card ab-acoes-card">
                                <div class="ab-acoes-header">
                                    <h4>Ações</h4>
                                    <span>Clique ou arraste para o prompt</span>
                                </div>
                                <div class="ab-acoes-grupos">
                                    <div class="ab-acoes-grupo">
                                        <span class="ab-acoes-grupo-label">Mídia &amp; contato</span>
                                        <div class="prompt-acoes-palette">
                                            <span class="prompt-acao-tag" draggable="true" data-acao-tipo="adicionar-etiqueta"><i class="fa-solid fa-tag"></i> Adicionar etiqueta</span>
                                            <span class="prompt-acao-tag" draggable="true" data-acao-tipo="remover-etiqueta"><i class="fa-solid fa-tag"></i> Remover etiqueta</span>
                                            <span class="prompt-acao-tag" draggable="true" data-acao-tipo="campo-personalizado"><i class="fa-solid fa-input-text"></i> Campo personalizado</span>
                                        </div>
                                    </div>
                                    <div class="ab-acoes-grupo">
                                        <span class="ab-acoes-grupo-label">Atendimento</span>
                                        <div class="prompt-acoes-palette">
                                            <span class="prompt-acao-tag" draggable="true" data-acao-tipo="transferir-atendente"><i class="fa-solid fa-user-check"></i> Transferir atendente</span>
                                            <span class="prompt-acao-tag" draggable="true" data-acao-tipo="notificar-humano"><i class="fa-solid fa-bell"></i> Notificar humano</span>
                                            <span class="prompt-acao-tag" draggable="true" data-acao-tipo="transferir-setor"><i class="fa-solid fa-sitemap"></i> Transferir setor</span>
                                            <span class="prompt-acao-tag" draggable="true" data-acao-tipo="transferir-agente-ia"><i class="fa-solid fa-robot"></i> Transferir agente IA</span>
                                        </div>
                                    </div>
                                    <div class="ab-acoes-grupo">
                                        <span class="ab-acoes-grupo-label">CRM &amp; HTTP</span>
                                        <div class="prompt-acoes-palette">
                                            <span class="prompt-acao-tag" draggable="true" data-acao-tipo="crm"><i class="fa-solid fa-columns"></i> CRM</span>
                                        </div>
                                        <div class="prompt-acoes-palette" id="mdlPromptAcoesHttpPalette"></div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </section>

                    <section class="mdl-panel modelo-modal-section modelo-modal-section--config">
                        <div class="mdl-panel-head">
                            <h3 class="modelo-modal-section-title"><i class="fa-solid fa-sliders" aria-hidden="true"></i> Configurações do agente</h3>
                        </div>
                        <div class="modelo-agente-config-grid">
                            <div class="modelo-modal-field">
                                <label class="modal-nc-label" for="mdlModeloIA">Modelo de IA</label>
                                <div class="modal-nc-input-wrap">
                                    <select id="mdlModeloIA" class="modal-nc-select">
                                        <option value="gpt-5-nano">GPT-5 nano</option>
                                        <option value="gpt-6-luna">GPT-6 Luna</option>
                                        <option value="gpt-5-mini" :selected.attr="''">GPT-5 mini</option>
                                        <option value="gpt-5">GPT-5</option>
                                        <option value="gpt-6-sol">GPT-6 Sol</option>
                                    </select>
                                    <i class="fa-solid fa-chevron-down modal-nc-chevron" aria-hidden="true"></i>
                                </div>
                            </div>
                            <div class="modelo-modal-field">
                                <label class="modal-nc-label" for="mdlQntHistorico">Mensagens de histórico</label>
                                <div class="modal-nc-input-wrap">
                                    <input type="number" id="mdlQntHistorico" class="modal-nc-input" min="1" step="1" :value.attr="'20'">
                                </div>
                            </div>
                            <div class="modelo-modal-field modelo-modal-field--full">
                                <label class="modal-nc-label" for="mdlCriatividade">Criatividade: <span id="mdlCriatividadeVal">0.7</span></label>
                                <input type="range" id="mdlCriatividade" class="modelo-agente-range" min="0" max="1" step="0.1" :value.attr="'0.7'">
                            </div>
                        </div>
                        <div class="modelo-agente-options-grid">
                            <div class="mdl-switch-row">
                                <div class="mdl-switch-info">
                                    <strong>Ouvir áudio</strong>
                                    <span>Transcreve mensagens de voz</span>
                                </div>
                                <label class="mdl-switch"><input type="checkbox" id="mdlOuvirAudio" :checked.attr="''"><span class="mdl-switch-slider"></span></label>
                            </div>
                            <div class="mdl-switch-row">
                                <div class="mdl-switch-info">
                                    <strong>Analisar imagens</strong>
                                    <span>Interpreta fotos no chat</span>
                                </div>
                                <label class="mdl-switch"><input type="checkbox" id="mdlAnalisarImagens" :checked.attr="''"><span class="mdl-switch-slider"></span></label>
                            </div>
                            <div class="mdl-switch-row">
                                <div class="mdl-switch-info">
                                    <strong>Digitando / gravando</strong>
                                    <span>Status enquanto processa</span>
                                </div>
                                <label class="mdl-switch"><input type="checkbox" id="mdlAparecerDigitando" :checked.attr="''"><span class="mdl-switch-slider"></span></label>
                            </div>
                            <div class="mdl-switch-row">
                                <div class="mdl-switch-info">
                                    <strong>Pausar no atendimento</strong>
                                    <span>Respeita atendente humano</span>
                                </div>
                                <label class="mdl-switch"><input type="checkbox" id="mdlPausarAtendimento"><span class="mdl-switch-slider"></span></label>
                            </div>
                            <div class="mdl-switch-row mdl-switch-row--wide">
                                <div class="mdl-switch-info">
                                    <strong>Agrupar mensagens</strong>
                                    <span>Uma resposta após intervalo</span>
                                    <span class="modelo-agente-intervalo" id="mdlIntervaloWrap" hidden>
                                        <input type="number" id="mdlIntervaloSegundos" min="1" step="1" :value.attr="'10'" aria-label="Intervalo em segundos">
                                        <span>segundos</span>
                                    </span>
                                </div>
                                <label class="mdl-switch"><input type="checkbox" id="mdlAgruparMensagens"><span class="mdl-switch-slider"></span></label>
                            </div>
                        </div>
                    </section>

                    <section class="mdl-panel modelo-modal-section modelo-modal-section--ferramentas">
                        <div class="mdl-panel-head">
                            <h3 class="modelo-modal-section-title"><i class="fa-solid fa-bolt" aria-hidden="true"></i> Ferramentas</h3>
                        </div>
                        <p class="modelo-modal-hint">Somente requisições HTTP. Demais ações ficam no prompt acima. Ao adicionar HTTP, ela aparece nas ações para arrastar ao texto.</p>

                        <div class="mdl-ferramenta-card" id="mdlCardHttp">
                            <div class="mdl-ferramenta-head">
                                <div class="mdl-ferramenta-head-left">
                                    <i class="mdl-ferramenta-ico fa-solid fa-globe" aria-hidden="true"></i>
                                    <div>
                                        <strong>Requisição HTTP</strong>
                                        <span>Chamadas a APIs externas (GET, POST, etc.)</span>
                                    </div>
                                </div>
                                <label class="mdl-switch mdl-ferramenta-toggle"><input type="checkbox" id="mdlFerramentaRequisicaoHttpSwitch"><span class="mdl-switch-slider"></span></label>
                            </div>
                            <div id="mdlRequisicaoHttpConfig" class="mdl-ferramenta-campos" hidden>
                                <div id="mdl-requisicao-http-itens-list" class="http-itens-list"></div>
                                <button type="button" class="mdl-ft-param-add" id="mdlBtnAddHttp" style="margin-top:10px">
                                    <i class="fa-solid fa-plus" aria-hidden="true"></i> Adicionar outra requisição
                                </button>
                            </div>
                        </div>
                    </section>

                    <section class="mdl-panel modelo-modal-section modelo-modal-section--ativacao">
                        <div class="mdl-panel-head">
                            <h3 class="modelo-modal-section-title"><i class="fa-solid fa-bolt" aria-hidden="true"></i> Ativação</h3>
                        </div>
                        <p class="modelo-modal-hint">Regras que definem quando o agente entra na conversa. O cliente ajusta vínculos de etiqueta, CRM e setor ao usar o modelo.</p>
                        <div class="mdl-ativacao-tipo-grid">
                            <button type="button" class="mdl-ativacao-tipo-card" data-mdl-ativacao-tipo="palavra_chave">
                                <span class="mdl-ativacao-tipo-card-icon"><i class="fa-solid fa-key"></i></span>
                                <span class="mdl-ativacao-tipo-card-label">Palavra-chave</span>
                                <span class="mdl-ativacao-tipo-card-hint">Mensagem contém termo</span>
                            </button>
                            <button type="button" class="mdl-ativacao-tipo-card" data-mdl-ativacao-tipo="etiqueta">
                                <span class="mdl-ativacao-tipo-card-icon"><i class="fa-solid fa-tag"></i></span>
                                <span class="mdl-ativacao-tipo-card-label">Etiqueta</span>
                                <span class="mdl-ativacao-tipo-card-hint">Por nome da etiqueta</span>
                            </button>
                            <button type="button" class="mdl-ativacao-tipo-card" data-mdl-ativacao-tipo="crm">
                                <span class="mdl-ativacao-tipo-card-icon"><i class="fa-solid fa-columns"></i></span>
                                <span class="mdl-ativacao-tipo-card-label">CRM</span>
                                <span class="mdl-ativacao-tipo-card-hint">Etapa ou card no funil</span>
                            </button>
                            <button type="button" class="mdl-ativacao-tipo-card" data-mdl-ativacao-tipo="setor">
                                <span class="mdl-ativacao-tipo-card-icon"><i class="fa-solid fa-sitemap"></i></span>
                                <span class="mdl-ativacao-tipo-card-label">Setor</span>
                                <span class="mdl-ativacao-tipo-card-hint">Por nome do setor</span>
                            </button>
                            <button type="button" class="mdl-ativacao-tipo-card" data-mdl-ativacao-tipo="horario">
                                <span class="mdl-ativacao-tipo-card-icon"><i class="fa-solid fa-clock"></i></span>
                                <span class="mdl-ativacao-tipo-card-label">Horário</span>
                                <span class="mdl-ativacao-tipo-card-hint">Dias e faixa de horário</span>
                            </button>
                        </div>
                        <div class="mdl-ativacao-section-head">
                            <span class="mdl-ativacao-section-title"><i class="fa-solid fa-list-check"></i> Regras do modelo</span>
                            <span class="mdl-ativacao-count-badge" id="mdlAtivacaoRegrasCountBadge">0</span>
                        </div>
                        <div class="mdl-ativacao-list" id="mdlAtivacaoRegrasList"></div>
                    </section>

                    <section class="mdl-panel modelo-modal-section">
                        <div class="mdl-panel-head">
                            <h3 class="modelo-modal-section-title"><i class="fa-solid fa-columns" aria-hidden="true"></i> CRM padrão <span class="modelo-modal-optional-tag">(opcional)</span></h3>
                        </div>
                        <p class="modelo-modal-hint">Valores sugeridos ao criar cards. O cliente escolhe quadro e etapa na conta dele.</p>
                        <div class="modelo-agente-config-grid">
                            <div class="modelo-modal-field">
                                <label class="modal-nc-label" for="mdlCrmValor">Valor padrão no card</label>
                                <div class="modal-nc-input-wrap">
                                    <i class="fa-solid fa-coins modal-nc-ico" aria-hidden="true"></i>
                                    <input type="text" id="mdlCrmValor" class="modal-nc-input" placeholder="R$ 0,00" autocomplete="off">
                                </div>
                            </div>
                            <div class="modelo-modal-field modelo-modal-field--full">
                                <label class="modal-nc-label" for="mdlCrmObs">Observação padrão</label>
                                <textarea id="mdlCrmObs" class="modelo-agente-textarea modelo-agente-textarea--sm" rows="2"></textarea>
                            </div>
                        </div>
                    </section>
                </div>
                </form>
            </div>
            <div class="modal-nc-divider" aria-hidden="true"></div>
            <div class="modal-nc-footer modal-modelo-footer">
                <button type="button" class="modelo-btn-excluir" id="btnModeloExcluir" aria-hidden="true">
                    <i class="fa-solid fa-trash" aria-hidden="true"></i> Excluir modelo
                </button>
                <div class="modal-modelo-footer-actions">
                    <button type="button" class="modal-nc-btn-ghost" id="btnModeloCancelar">Cancelar</button>
                    <button type="button" class="modal-nc-btn-primary" id="btnModeloSalvar">
                        <i class="fa-solid fa-floppy-disk" aria-hidden="true"></i>
                        <span class="modal-nc-btn-label">Salvar modelo</span>
                    </button>
                </div>
            </div>
        </div>
    </div>

    <!-- Modal Integração de pagamento -->
    <div id="modal-integracao-pagamento" class="modal modal-nc-overlay modal-shell-nc modal-shell-nc--wide" role="dialog" aria-modal="true" aria-labelledby="modal-integ-pag-title">
        <div class="modal-content modal-nc">
            <button type="button" class="modal-nc-close" id="fechar-modal-integ-pag" aria-label="Fechar">
                <i class="fa-solid fa-xmark" aria-hidden="true"></i>
            </button>
            <div class="modal-nc-header">
                <h2 class="modal-nc-title" id="modal-integ-pag-title">Nova integração de pagamento</h2>
                <p class="modal-nc-kicker">Webhook e mapeamento</p>
            </div>
            <div class="modal-nc-divider" aria-hidden="true"></div>
            <div class="modal-nc-body modal-nc-body--integ-pag">
                <div class="modal-nc-body" style="padding: 16px 24px 0;">
                    <label class="modal-nc-label" for="modalIntegPagNome">Nome da integração <span class="modal-nc-req" aria-hidden="true">*</span></label>
                    <div class="modal-nc-input-wrap">
                        <i class="fa-solid fa-tag modal-nc-ico" aria-hidden="true"></i>
                        <input type="text" id="modalIntegPagNome" class="modal-nc-input" placeholder="Ex.: Hotmart — Plano Pro">
                    </div>
                </div>
                <div class="modal-integ-pag-grid">
                    <div class="modal-integ-pag-col">
                        <div class="integ-pag-kicker">URL do webhook</div>
                        <div class="integ-pag-url-row">
                            <div class="modal-nc-input-wrap modal-nc-input-wrap--readonly">
                                <input type="text" id="modalIntegPagUrl" class="modal-nc-input" readonly placeholder="URL gerada ao abrir">
                            </div>
                            <button type="button" class="modal-nc-btn-ghost" id="btnIntegPagCopyUrl" title="Copiar URL">Copiar</button>
                        </div>
                        <div class="integ-pag-teste-row">
                            <span class="integ-pag-kicker" style="margin: 0;">Payload (teste)</span>
                            <button type="button" class="integ-pag-btn-teste" id="btnIntegPagAtivarTeste">
                                <span class="integ-pag-teste-dot vermelho" aria-hidden="true"></span>
                                <span class="btn-integ-pag-teste-text">Desativado</span>
                            </button>
                            <button type="button" class="integ-pag-btn-atualizar" id="btnIntegPagAtualizarPayload">
                                <i class="fa-solid fa-rotate" aria-hidden="true"></i>
                                Atualizar
                            </button>
                        </div>
                        <div class="integ-pag-payload" id="modalIntegPagPayload"></div>
                    </div>
                    <div class="modal-integ-pag-col">
                        <div class="integ-pag-kicker">Mapeamento (arraste do payload)</div>
                        <p class="info-text" style="margin: 0 0 12px;">Campos padrão: nome, e-mail, telefone e plano do comprador.</p>
                        <div id="modalIntegPagFieldList">
                        <div class="modal-nc-field--full" style="margin-bottom: 14px;">
                            <label class="modal-nc-label" for="modalIntegPagFieldNome">Nome <span class="modal-nc-req">*</span></label>
                            <div class="modal-nc-input-wrap">
                                <input type="text" id="modalIntegPagFieldNome" class="modal-nc-input integ-pag-map-input" data-integ-field="nome" placeholder="Caminho no JSON (ex.: buyer.name)">
                            </div>
                            <div class="integ-pag-field-path" id="modalIntegPagFieldNomePath"></div>
                        </div>
                        <div class="modal-nc-field--full" style="margin-bottom: 14px;">
                            <label class="modal-nc-label" for="modalIntegPagFieldEmail">E-mail <span class="modal-nc-req">*</span></label>
                            <div class="modal-nc-input-wrap">
                                <input type="text" id="modalIntegPagFieldEmail" class="modal-nc-input integ-pag-map-input" data-integ-field="email" placeholder="Caminho no JSON">
                            </div>
                            <div class="integ-pag-field-path" id="modalIntegPagFieldEmailPath"></div>
                        </div>
                        <div class="modal-nc-field--full" style="margin-bottom: 14px;">
                            <label class="modal-nc-label" for="modalIntegPagFieldTelefone">Telefone <span class="modal-nc-req">*</span></label>
                            <div class="modal-nc-input-wrap">
                                <input type="text" id="modalIntegPagFieldTelefone" class="modal-nc-input integ-pag-map-input" data-integ-field="telefone" placeholder="Caminho no JSON">
                            </div>
                            <div class="integ-pag-field-path" id="modalIntegPagFieldTelefonePath"></div>
                        </div>
                        <div class="modal-nc-field--full" style="margin-bottom: 14px;">
                            <label class="modal-nc-label" for="modalIntegPagFieldPlano">Plano</label>
                            <div class="modal-nc-input-wrap">
                                <input type="text" id="modalIntegPagFieldPlano" class="modal-nc-input integ-pag-map-input" data-integ-field="plano" placeholder="Caminho no JSON">
                            </div>
                            <div class="integ-pag-field-path" id="modalIntegPagFieldPlanoPath"></div>
                        </div>
                        </div>
                        <div class="modal-nc-field--full" style="margin-bottom: 14px;">
                            <label class="modal-nc-label" for="modalIntegPagPlano">Plano reserva</label>
                            <div class="modal-nc-input-wrap">
                                <select id="modalIntegPagPlano" class="modal-nc-select">
                                    <option value="">Selecione o plano</option>
                                </select>
                                <i class="fa-solid fa-chevron-down modal-nc-chevron" aria-hidden="true"></i>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div class="modal-nc-divider" aria-hidden="true"></div>
            <div class="modal-nc-footer" style="justify-content: space-between;">
                <button type="button" class="modal-nc-btn-ghost" id="btnIntegPagExcluir" style="color: #ef4444; border-color: rgba(239,68,68,0.35); display: none; align-items: center; gap: 8px;">
                    <i class="fa-solid fa-trash" aria-hidden="true"></i> Excluir
                </button>
                <div style="display: flex; gap: 12px; margin-left: auto;">
                    <button type="button" class="modal-nc-btn-ghost" id="btnIntegPagCancelar">Cancelar</button>
                    <button type="button" class="modal-nc-btn-primary" id="btnIntegPagSalvar">
                        <i class="fa-solid fa-floppy-disk" aria-hidden="true"></i>
                        <span class="modal-nc-btn-label">Salvar</span>
                    </button>
                </div>
            </div>
        </div>
    </div>

    <!-- Modal Link de cancelamento (Integração de pagamento) -->
    <div id="modal-cancelamento-assinatura" class="modal modal-nc-overlay modal-shell-nc" role="dialog" aria-modal="true" aria-labelledby="modal-cancelamento-title">
        <div class="modal-content modal-nc">
            <button type="button" class="modal-nc-close" id="fechar-modal-cancelamento" aria-label="Fechar">
                <i class="fa-solid fa-xmark" aria-hidden="true"></i>
            </button>
            <div class="modal-nc-header">
                <h2 class="modal-nc-title" id="modal-cancelamento-title">Link de cancelamento</h2>
                <p class="modal-nc-kicker">Botão cancelar assinatura</p>
            </div>
            <div class="modal-nc-divider" aria-hidden="true"></div>
            <div class="modal-nc-body">
                <p class="info-text" style="margin: 0 0 14px;">Para onde o cliente vai ao clicar em <strong>Cancelar assinatura</strong> (Configurações → Plano e Uso).</p>
                <div class="cancel-opcoes" role="radiogroup" aria-label="Tipo de cancelamento">
                    <label class="cancel-opcao">
                        <input type="radio" name="cancelamentoTipo" :value.attr="'link'">
                        <i class="fa-solid fa-link" aria-hidden="true"></i>
                        <span><strong>Link da plataforma</strong><small>Página de cancelamento da sua plataforma de pagamento</small></span>
                    </label>
                    <label class="cancel-opcao">
                        <input type="radio" name="cancelamentoTipo" :value.attr="'whatsapp'">
                        <i class="fa-brands fa-whatsapp" aria-hidden="true"></i>
                        <span><strong>Mensagem no WhatsApp</strong><small>Abre uma conversa com o seu número</small></span>
                    </label>
                </div>
                <div id="cancelamentoCampoLink" class="modal-nc-field--full" style="margin-top: 16px;" hidden>
                    <label class="modal-nc-label" for="cancelamentoLink">Link de cancelamento <span class="modal-nc-req" aria-hidden="true">*</span></label>
                    <div class="modal-nc-input-wrap">
                        <i class="fa-solid fa-link modal-nc-ico" aria-hidden="true"></i>
                        <input type="url" id="cancelamentoLink" class="modal-nc-input" placeholder="https://sua-plataforma.com/cancelar" autocomplete="off">
                    </div>
                </div>
                <div id="cancelamentoCampoWhatsapp" class="modal-nc-field--full" style="margin-top: 16px;" hidden>
                    <label class="modal-nc-label" for="cancelamentoTelefone">Seu WhatsApp <span class="modal-nc-req" aria-hidden="true">*</span></label>
                    <div class="modal-nc-input-wrap">
                        <i class="fa-brands fa-whatsapp modal-nc-ico" aria-hidden="true"></i>
                        <input type="text" id="cancelamentoTelefone" class="modal-nc-input" placeholder="5511999998877" inputmode="numeric" autocomplete="off">
                    </div>
                    <p class="info-text" style="margin: 8px 0 0;">Com DDI e DDD. O cliente cai no WhatsApp com a mensagem: <strong>“Olá, quero cancelar minha assinatura.”</strong></p>
                </div>
            </div>
            <div class="modal-nc-divider" aria-hidden="true"></div>
            <div class="modal-nc-footer" style="justify-content: space-between;">
                <button type="button" class="modal-nc-btn-ghost" id="btnCancelamentoRemover" style="color: #ef4444; display: none;">Remover botão</button>
                <div style="display: flex; gap: 12px; margin-left: auto;">
                    <button type="button" class="modal-nc-btn-ghost" id="btnCancelamentoFechar">Cancelar</button>
                    <button type="button" class="modal-nc-btn-primary" id="btnCancelamentoSalvar">
                        <i class="fa-solid fa-floppy-disk" aria-hidden="true"></i>
                        <span class="modal-nc-btn-label">Salvar</span>
                    </button>
                </div>
            </div>
        </div>
    </div>

    <!-- Modal confirmação produção (Integração de pagamento) -->
    <div id="modal-integ-pag-confirm-producao" class="modal modal-nc-overlay modal-shell-nc" role="dialog" aria-modal="true" aria-labelledby="modal-integ-pag-confirm-producao-title">
        <div class="modal-content modal-nc">
            <button type="button" class="modal-nc-close" id="fechar-modal-integ-pag-confirm-producao" aria-label="Fechar">
                <i class="fa-solid fa-xmark" aria-hidden="true"></i>
            </button>
            <div class="modal-nc-header">
                <h2 class="modal-nc-title" id="modal-integ-pag-confirm-producao-title">Ativar em produção?</h2>
                <p class="modal-nc-kicker">Modo teste</p>
            </div>
            <div class="modal-nc-divider" aria-hidden="true"></div>
            <div class="modal-nc-body">
                <p class="info-text" style="margin: 0;">Se confirmar, o modo teste será desativado e a integração ficará em produção.</p>
            </div>
            <div class="modal-nc-divider" aria-hidden="true"></div>
            <div class="modal-nc-footer" style="justify-content: flex-end;">
                <button type="button" class="modal-nc-btn-ghost" id="btnIntegPagConfirmProducaoCancelar">Manter teste</button>
                <button type="button" class="modal-nc-btn-primary" id="btnIntegPagConfirmProducaoAtivar">
                    <i class="fa-solid fa-check" aria-hidden="true"></i>
                    <span class="modal-nc-btn-label">Ativar produção</span>
                </button>
            </div>
        </div>
    </div>

    <!-- Modal Editar Cliente -->
    <div id="editar-cliente-modal" class="modal modal-nc-overlay modal-shell-nc" role="dialog" aria-modal="true" aria-labelledby="editar-cliente-modal-title">
        <div class="modal-content modal-nc">
            <button type="button" class="modal-nc-close" id="fechar-editar-cliente-modal" aria-label="Fechar">
                <i class="fa-solid fa-xmark" aria-hidden="true"></i>
            </button>
            <div class="modal-nc-header">
                <h2 class="modal-nc-title" id="editar-cliente-modal-title">Editar cliente</h2>
                <p class="modal-nc-kicker">Atualizar dados da conta (e-mail e senha fixos)</p>
            </div>
            <div class="modal-nc-divider" aria-hidden="true"></div>
            <div class="modal-nc-body">
                <form id="editar-cliente-form" novalidate>
                    <input type="hidden" id="editar-cliente-id">
                    <div class="modal-nc-grid">
                        <div class="modal-nc-field--full">
                            <label class="modal-nc-label" for="editar-nome">Nome completo <span class="modal-nc-req" aria-hidden="true">*</span></label>
                            <div class="modal-nc-input-wrap">
                                <i class="fa-regular fa-user modal-nc-ico" aria-hidden="true"></i>
                                <input type="text" id="editar-nome" class="modal-nc-input" placeholder="Ex: João Silva" autocomplete="name" required>
                            </div>
                        </div>
                        <div>
                            <label class="modal-nc-label" for="editar-email">E-mail de login</label>
                            <div class="modal-nc-input-wrap modal-nc-input-wrap--readonly" title="O e-mail de login não pode ser alterado">
                                <i class="fa-regular fa-envelope modal-nc-ico" aria-hidden="true"></i>
                                <input type="email" id="editar-email" class="modal-nc-input" readonly autocomplete="off" aria-readonly="true">
                            </div>
                        </div>
                        <div>
                            <span class="modal-nc-label">Senha</span>
                            <div class="modal-nc-senha-lock" role="note">
                                <i class="fa-solid fa-lock" aria-hidden="true"></i>
                                <span>Não é possível alterar a senha aqui. Use redefinição por e-mail se necessário.</span>
                            </div>
                        </div>
                        <div class="modal-nc-field--full">
                            <label class="modal-nc-label" for="editar-telefone">Telefone</label>
                            <div class="modal-nc-input-wrap">
                                <i class="fa-solid fa-phone modal-nc-ico" aria-hidden="true"></i>
                                <input type="tel" id="editar-telefone" class="modal-nc-input" placeholder="5511912345678" autocomplete="tel">
                            </div>
                        </div>
                        <div>
                            <label class="modal-nc-label" for="editar-vencimento">Data de expiração <span class="modal-nc-req" aria-hidden="true">*</span></label>
                            <div class="modal-nc-input-wrap">
                                <input type="date" id="editar-vencimento" class="modal-nc-input" required>
                                <i class="fa-regular fa-calendar-days modal-nc-ico" aria-hidden="true"></i>
                            </div>
                        </div>
                        <div>
                            <label class="modal-nc-label" for="editar-status">Status da conta</label>
                            <div class="modal-nc-input-wrap modal-nc-status-wrap">
                                <span class="modal-nc-status-dot" id="editar-status-dot" aria-hidden="true"></span>
                                <select id="editar-status" class="modal-nc-select" aria-label="Status da conta">
                                    <option value="true">Ativo</option>
                                    <option value="false">Bloqueado</option>
                                </select>
                                <i class="fa-solid fa-chevron-down modal-nc-chevron" aria-hidden="true"></i>
                            </div>
                        </div>
                    </div>
                </form>
            </div>
            <div class="modal-nc-divider" aria-hidden="true"></div>
            <div class="modal-nc-footer">
                <button type="button" id="cancelar-editar-cliente" class="modal-nc-btn-ghost">Cancelar</button>
                <button type="button" id="salvar-editar-cliente" class="modal-nc-btn-primary">
                    <i class="fa-solid fa-check" aria-hidden="true"></i>
                    <span class="modal-nc-btn-label">Salvar alterações</span>
                </button>
            </div>
        </div>
    </div>

    <!-- Modal Criar Cliente -->
    <div id="criar-cliente-modal" class="modal modal-nc-overlay modal-shell-nc" role="dialog" aria-modal="true" aria-labelledby="criar-cliente-modal-title">
        <div class="modal-content modal-nc">
            <button type="button" class="modal-nc-close" id="fechar-criar-cliente-modal" aria-label="Fechar">
                <i class="fa-solid fa-xmark" aria-hidden="true"></i>
            </button>
            <div class="modal-nc-header">
                <h2 class="modal-nc-title" id="criar-cliente-modal-title">Novo Cliente</h2>
                <p class="modal-nc-kicker">Adicionar acesso à plataforma</p>
            </div>
            <div class="modal-nc-divider" aria-hidden="true"></div>
            <div class="modal-nc-body">
                <form id="criar-cliente-form" novalidate>
                    <div class="modal-nc-grid">
                        <div class="modal-nc-field--full">
                            <label class="modal-nc-label" for="criar-nome">Nome completo <span class="modal-nc-req" aria-hidden="true">*</span></label>
                            <div class="modal-nc-input-wrap">
                                <i class="fa-regular fa-user modal-nc-ico" aria-hidden="true"></i>
                                <input type="text" id="criar-nome" class="modal-nc-input" placeholder="Ex: João Silva" autocomplete="name" required>
                            </div>
                        </div>
                        <div>
                            <label class="modal-nc-label" for="criar-email">E-mail de login <span class="modal-nc-req" aria-hidden="true">*</span></label>
                            <div class="modal-nc-input-wrap">
                                <i class="fa-regular fa-envelope modal-nc-ico" aria-hidden="true"></i>
                                <input type="email" id="criar-email" class="modal-nc-input" placeholder="joao@email.com" autocomplete="email" required>
                            </div>
                        </div>
                        <div>
                            <label class="modal-nc-label" for="criar-senha">Senha <span class="modal-nc-req" aria-hidden="true">*</span></label>
                            <div class="modal-nc-input-wrap">
                                <i class="fa-solid fa-key modal-nc-ico" aria-hidden="true"></i>
                                <input type="password" id="criar-senha" class="modal-nc-input" placeholder="••••••••" autocomplete="new-password" required>
                            </div>
                        </div>
                        <div class="modal-nc-field--full">
                            <label class="modal-nc-label" for="criar-telefone">Telefone</label>
                            <div class="modal-nc-input-wrap">
                                <i class="fa-solid fa-phone modal-nc-ico" aria-hidden="true"></i>
                                <input type="tel" id="criar-telefone" class="modal-nc-input" placeholder="5511912345678" autocomplete="tel">
                            </div>
                        </div>
                        <div>
                            <label class="modal-nc-label" for="criar-plano">Plano de assinatura <span class="modal-nc-req" aria-hidden="true">*</span></label>
                            <div class="modal-nc-input-wrap">
                                <select id="criar-plano" class="modal-nc-select" required aria-label="Plano de assinatura">
                                    <option value="">Selecione um plano</option>
                                </select>
                                <i class="fa-solid fa-chevron-down modal-nc-chevron" aria-hidden="true"></i>
                            </div>
                        </div>
                        <div>
                            <label class="modal-nc-label" for="criar-vencimento">Data de expiração <span class="modal-nc-req" aria-hidden="true">*</span></label>
                            <div class="modal-nc-input-wrap">
                                <input type="date" id="criar-vencimento" class="modal-nc-input" required>
                                <i class="fa-regular fa-calendar-days modal-nc-ico" aria-hidden="true"></i>
                            </div>
                        </div>
                        <div class="modal-nc-field--full">
                            <label class="modal-nc-label" for="criar-status">Status da conta</label>
                            <div class="modal-nc-input-wrap modal-nc-status-wrap">
                                <span class="modal-nc-status-dot" id="criar-status-dot" aria-hidden="true"></span>
                                <select id="criar-status" class="modal-nc-select" aria-label="Status da conta">
                                    <option value="true">Ativo</option>
                                    <option value="false">Bloqueado</option>
                                </select>
                                <i class="fa-solid fa-chevron-down modal-nc-chevron" aria-hidden="true"></i>
                            </div>
                        </div>
                    </div>
                </form>
            </div>
            <div class="modal-nc-divider" aria-hidden="true"></div>
            <div class="modal-nc-footer">
                <button type="button" id="cancelar-criar-cliente" class="modal-nc-btn-ghost">Cancelar</button>
                <button type="button" id="salvar-criar-cliente" class="modal-nc-btn-primary">
                    <i class="fa-solid fa-check" aria-hidden="true"></i>
                    <span class="modal-nc-btn-label">Salvar cliente</span>
                </button>
            </div>
        </div>
    </div>

    <!-- Modal Mudar Plano -->
    <div id="mudar-plano-modal" class="modal modal-nc-overlay modal-shell-nc" role="dialog" aria-modal="true" aria-labelledby="mudar-plano-modal-title">
        <div class="modal-content modal-nc">
            <button type="button" class="modal-nc-close" id="fechar-mudar-plano-modal" aria-label="Fechar">
                <i class="fa-solid fa-xmark" aria-hidden="true"></i>
            </button>
            <div class="modal-nc-header">
                <h2 class="modal-nc-title" id="mudar-plano-modal-title">Mudar plano</h2>
                <p class="modal-nc-kicker">Atualizar assinatura do cliente</p>
            </div>
            <div class="modal-nc-divider" aria-hidden="true"></div>
            <div class="modal-nc-body">
                <form id="mudar-plano-form">
                    <input type="hidden" id="mudar-plano-cliente-id">
                    <div class="modal-nc-field--full">
                        <label class="modal-nc-label" for="novo-plano">Novo plano <span class="modal-nc-req" aria-hidden="true">*</span></label>
                        <div class="modal-nc-input-wrap">
                            <select id="novo-plano" class="modal-nc-select" required aria-label="Novo plano">
                                <option value="">Selecione um plano</option>
                            </select>
                            <i class="fa-solid fa-chevron-down modal-nc-chevron" aria-hidden="true"></i>
                        </div>
                    </div>
                </form>
            </div>
            <div class="modal-nc-divider" aria-hidden="true"></div>
            <div class="modal-nc-footer">
                <button type="button" id="cancelar-mudar-plano" class="modal-nc-btn-ghost">Cancelar</button>
                <button type="button" id="salvar-mudar-plano" class="modal-nc-btn-primary">
                    <i class="fa-solid fa-check" aria-hidden="true"></i>
                    <span class="modal-nc-btn-label">Aplicar plano</span>
                </button>
            </div>
        </div>
    </div>

    <!-- Modal Criar Plano -->
    <div id="criar-plano-modal" class="modal modal-np-overlay modal-plano-np" role="dialog" aria-modal="true" aria-labelledby="criar-plano-modal-title">
        <div class="modal-content modal-np">
            <button type="button" class="modal-np-close" id="fechar-criar-plano-modal" aria-label="Fechar">
                <i class="fa-solid fa-xmark" aria-hidden="true"></i>
            </button>
            <div class="modal-np-header">
                <h2 class="modal-np-title" id="criar-plano-modal-title">Novo Plano</h2>
                <p class="modal-np-kicker">Definir limites e recursos do pacote</p>
            </div>
            <div class="modal-np-divider" aria-hidden="true"></div>
            <div class="modal-np-body">
                <form id="criar-plano-form">
                    <div class="modal-np-section">
                        <div class="modal-np-section-head modal-np-section-head--green">
                            <i class="fa-solid fa-tag" aria-hidden="true"></i>
                            Informações base
                        </div>
                        <div class="modal-np-grid2">
                            <div>
                                <label class="modal-np-lbl" for="criar-plano-nome">Nome do plano <span class="modal-np-req" aria-hidden="true">*</span></label>
                                <div class="modal-np-field">
                                    <input type="text" id="criar-plano-nome" class="modal-np-input" placeholder="Ex: Diamond" autocomplete="off">
                                </div>
                            </div>
                            <div>
                                <label class="modal-np-lbl" for="criar-plano-preco">Preço mensal <span class="modal-np-req" aria-hidden="true">*</span></label>
                                <div class="modal-np-field modal-np-field--prefix">
                                    <span class="modal-np-prefix">R$</span>
                                    <input type="number" id="criar-plano-preco" class="modal-np-input" step="0.01" placeholder="0,00" inputmode="decimal">
                                </div>
                            </div>
                            <div>
                                <label class="modal-np-lbl" for="criar-plano-dias-validade">Dias de validade</label>
                                <div class="modal-np-field">
                                    <input type="number" id="criar-plano-dias-validade" class="modal-np-input" min="1" step="1" :value.attr="'30'">
                                </div>
                            </div>
                        </div>
                        <div class="modal-np-grid2" style="margin-top: 1rem;">
                            <div style="grid-column: 1 / -1;">
                                <label class="modal-np-lbl" for="criar-plano-api-nao-oficial">API não oficial <span class="modal-np-req" aria-hidden="true">*</span></label>
                                <div class="modal-np-field">
                                    <select id="criar-plano-api-nao-oficial" class="modal-np-input">
                                        <option value="evolution" :selected.attr="''">Evolution</option>
                                        <option value="uazapi">UazAPI</option>
                                    </select>
                                </div>
                                <p class="personalizacao-help" style="margin-top: 0.35rem;">Contas neste plano criam conexões QR nesta API.</p>
                            </div>
                        </div>

                        <div class="mdl-switch-row" style="margin-top: 1rem;">
                            <div class="mdl-switch-info">
                                <strong>API Oficial</strong>
                                <span>Liberar criação de conexões pela API Oficial (Meta) neste plano.</span>
                            </div>
                            <label class="mdl-switch">
                                <input type="checkbox" id="criar-plano-liberar-api-oficial">
                                <span class="mdl-switch-slider"></span>
                            </label>
                        </div>

                        <div class="mdl-switch-row" style="margin-top: 1rem;">
                            <div class="mdl-switch-info">
                                <strong>E-mail</strong>
                                <span>Liberar disparo de e-mail neste plano.</span>
                            </div>
                            <label class="mdl-switch">
                                <input type="checkbox" id="criar-plano-liberar-email">
                                <span class="mdl-switch-slider"></span>
                            </label>
                        </div>

                        <div class="mdl-switch-row" style="margin-top: 1rem;">
                            <div class="mdl-switch-info">
                                <strong>IA com a chave do cliente</strong>
                                <span>O cliente cadastra a própria API key da OpenAI em Configurações e usa a IA sem limite de créditos. A sua chave não é usada por essas contas.</span>
                            </div>
                            <label class="mdl-switch">
                                <input type="checkbox" id="criar-plano-ia-chave-cliente" onchange="aplicarChaveIaClientePlano('criar', this.checked)">
                                <span class="mdl-switch-slider"></span>
                            </label>
                        </div>

                    </div>
                    <div class="modal-np-divider modal-np-divider--section" aria-hidden="true"></div>
                    <div class="modal-np-section">
                        <div class="modal-np-section-head modal-np-section-head--blue">
                            <i class="fa-solid fa-layer-group" aria-hidden="true"></i>
                            Limites do sistema
                        </div>
                        <div class="modal-np-cards">
                            <div class="modal-np-card">
                                <div class="modal-np-card-head">
                                    <i class="fa-solid fa-mobile-screen" aria-hidden="true"></i>
                                    Conexões
                                </div>
                                <div class="modal-np-field">
                                    <input type="number" id="criar-plano-conexoes" class="modal-np-input" :value.attr="'1'" placeholder="Ex: 5" min="0">
                                </div>
                                <div class="modal-np-card-foot">
                                    <label class="modal-np-mini"><input type="checkbox" id="criar-plano-conexoes-ilimitado" onchange="toggleUnlimited('criar-plano-conexoes', this.checked)"> Ilimitado</label>
                                    <label class="modal-np-mini"><input type="checkbox" id="criar-plano-oculta-conexoes"> Ocultar</label>
                                </div>
                            </div>
                            <div class="modal-np-card">
                                <div class="modal-np-card-head">
                                    <i class="fa-solid fa-address-book" aria-hidden="true"></i>
                                    Contatos máx.
                                </div>
                                <div class="modal-np-field">
                                    <input type="number" id="criar-plano-contatos" class="modal-np-input" :value.attr="'1000'" placeholder="Ex: 1000" min="0">
                                </div>
                                <div class="modal-np-card-foot">
                                    <label class="modal-np-mini"><input type="checkbox" id="criar-plano-contatos-ilimitado" onchange="toggleUnlimited('criar-plano-contatos', this.checked)"> Ilimitado</label>
                                    <label class="modal-np-mini"><input type="checkbox" id="criar-plano-oculta-contatos"> Ocultar</label>
                                </div>
                            </div>
                            <div class="modal-np-card">
                                <div class="modal-np-card-head">
                                    <i class="fa-solid fa-paper-plane" aria-hidden="true"></i>
                                    Disparos / mês
                                </div>
                                <div class="modal-np-field">
                                    <input type="number" id="criar-plano-disparos" class="modal-np-input" :value.attr="'5000'" placeholder="Ex: 5000" min="0">
                                </div>
                                <div class="modal-np-card-foot">
                                    <label class="modal-np-mini"><input type="checkbox" id="criar-plano-disparos-ilimitado" onchange="toggleUnlimited('criar-plano-disparos', this.checked)"> Ilimitado</label>
                                    <label class="modal-np-mini"><input type="checkbox" id="criar-plano-oculta-disparos"> Ocultar</label>
                                </div>
                            </div>
                            <div class="modal-np-card">
                                <div class="modal-np-card-head">
                                    <i class="fa-solid fa-users" aria-hidden="true"></i>
                                    Usuários
                                </div>
                                <div class="modal-np-field">
                                    <input type="number" id="criar-plano-usuarios" class="modal-np-input" :value.attr="'1'" placeholder="Ex: 3" min="0">
                                </div>
                                <div class="modal-np-card-foot">
                                    <label class="modal-np-mini"><input type="checkbox" id="criar-plano-usuarios-ilimitado" onchange="toggleUnlimited('criar-plano-usuarios', this.checked)"> Ilimitado</label>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div class="modal-np-divider modal-np-divider--section" aria-hidden="true"></div>
                    <div class="modal-np-section">
                        <div class="modal-np-section-head modal-np-section-head--purple">
                            <i class="fa-solid fa-wand-magic-sparkles" aria-hidden="true"></i>
                            Recursos inteligentes
                        </div>
                        <div class="modal-np-cards">
                            <div class="modal-np-card">
                                <div class="modal-np-card-head">
                                    <i class="fa-solid fa-table-columns" aria-hidden="true"></i>
                                    Quadros CRM
                                </div>
                                <div class="modal-np-field">
                                    <input type="number" id="criar-plano-quadros-crm" class="modal-np-input" :value.attr="'1'" placeholder="Ex: 3" min="0">
                                </div>
                                <div class="modal-np-card-foot">
                                    <label class="modal-np-mini"><input type="checkbox" id="criar-plano-quadros-crm-ilimitado" onchange="toggleUnlimited('criar-plano-quadros-crm', this.checked)"> Ilimitado</label>
                                    <label class="modal-np-mini"><input type="checkbox" id="criar-plano-oculta-crm"> Ocultar</label>
                                </div>
                            </div>
                            <div class="modal-np-card">
                                <div class="modal-np-card-head">
                                    <i class="fa-solid fa-robot" aria-hidden="true"></i>
                                    Agentes IA
                                </div>
                                <div class="modal-np-field">
                                    <input type="number" id="criar-plano-agentes" class="modal-np-input" :value.attr="'1'" placeholder="Ex: 2" min="0">
                                </div>
                                <div class="modal-np-card-foot">
                                    <label class="modal-np-mini"><input type="checkbox" id="criar-plano-agentes-ilimitado" onchange="toggleUnlimited('criar-plano-agentes', this.checked)"> Ilimitado</label>
                                    <label class="modal-np-mini"><input type="checkbox" id="criar-plano-oculta-agentes-ia"> Ocultar</label>
                                </div>
                            </div>
                            <div class="modal-np-card">
                                <div class="modal-np-card-head">
                                    <i class="fa-solid fa-bolt modal-np-ico-amber" aria-hidden="true"></i>
                                    Créditos IA
                                </div>
                                <div class="modal-np-field">
                                    <input type="number" id="criar-plano-creditos" class="modal-np-input" :value.attr="'1000'" placeholder="Ex: 1000" min="0" oninput="calcularCustoCreditos('criar-plano-creditos')" onchange="calcularCustoCreditos('criar-plano-creditos')">
                                </div>
                                <div class="modal-np-card-foot">
                                    <label class="modal-np-mini"><input type="checkbox" id="criar-plano-creditos-ilimitado" onchange="toggleUnlimited('criar-plano-creditos', this.checked)"> Ilimitado</label>
                                </div>
                                <p id="criar-plano-creditos-chave-cliente" class="personalizacao-help" style="margin-top: 0.35rem;" hidden>Sem limite: o cliente usa a própria chave de IA.</p>
                            </div>
                        </div>
                        <div class="modal-np-creditos-extra" id="criar-plano-creditos-extra">
                            <div id="custo-creditos-criar" class="custo-creditos-tag"></div>
                            <div class="creditos-info-block" style="margin-top: 10px;">
                                <span class="creditos-info-icon" aria-hidden="true">ℹ️</span>
                                <p class="creditos-info-texto">No modelo intermediário gpt5 mini 1 mensagem custa em média 2 créditos.</p>
                            </div>
                            <div class="calcular-mensagens-wrap" style="margin-top: 12px;">
                                <button type="button" id="toggle-calcular-mensagens-criar" class="btn-toggle-calcular-mensagens" aria-expanded="false">
                                    <span class="btn-toggle-text">Calcular quantidade de mensagens</span>
                                    <svg class="btn-toggle-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 9l6 6 6-6"></path></svg>
                                </button>
                                <div id="calcular-mensagens-content-criar" class="calcular-mensagens-content" hidden>
                                    <div class="form-group" style="margin-bottom: 12px;">
                                        <label class="form-label" style="font-size: 13px;">Modelo de IA</label>
                                        <select id="modelo-ia-criar">
                                            <option value="0.20">gpt-5-nano</option>
                                            <option value="0.40">gpt-6-luna</option>
                                            <option value="1.00" :selected.attr="''">gpt-5-mini</option>
                                            <option value="5.00">gpt-5</option>
                                            <option value="8.00">gpt-6-sol</option>
                                            <option value="60.00">gpt-5-pro</option>
                                        </select>
                                    </div>
                                    <div id="resultado-mensagens-criar" class="resultado-mensagens resultado-mensagens-destaque"></div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div class="modal-np-ajuda-row">
                        <label class="modal-np-mini"><input type="checkbox" id="criar-plano-oculta-ajuda"> Ocultar ajuda</label>
                    </div>
                </form>
            </div>
            <div class="modal-np-footer">
                <button type="button" id="cancelar-criar-plano" class="modal-np-btn-ghost">Cancelar</button>
                <button type="button" id="salvar-criar-plano" class="modal-np-btn-primary">
                    <i class="fa-solid fa-check" aria-hidden="true"></i>
                    <span class="modal-np-btn-label">Criar plano</span>
                </button>
            </div>
        </div>
    </div>

    <!-- Modal Editar Plano -->
    <div id="editar-plano-modal" class="modal modal-np-overlay modal-plano-np" role="dialog" aria-modal="true" aria-labelledby="editar-plano-modal-title">
        <div class="modal-content modal-np">
            <button type="button" class="modal-np-close" id="fechar-editar-plano-modal" aria-label="Fechar">
                <i class="fa-solid fa-xmark" aria-hidden="true"></i>
            </button>
            <div class="modal-np-header">
                <h2 class="modal-np-title" id="editar-plano-modal-title">Editar plano</h2>
                <p class="modal-np-kicker">Definir limites e recursos do pacote</p>
            </div>
            <div class="modal-np-divider" aria-hidden="true"></div>
            <div class="modal-np-body">
                <form id="editar-plano-form">
                    <input type="hidden" id="editar-plano-id">
                    <div class="modal-np-section">
                        <div class="modal-np-section-head modal-np-section-head--green">
                            <i class="fa-solid fa-tag" aria-hidden="true"></i>
                            Informações base
                        </div>
                        <div class="modal-np-grid2">
                            <div>
                                <label class="modal-np-lbl" for="editar-plano-nome">Nome do plano <span class="modal-np-req" aria-hidden="true">*</span></label>
                                <div class="modal-np-field">
                                    <input type="text" id="editar-plano-nome" class="modal-np-input" placeholder="Ex: Diamond" autocomplete="off">
                                </div>
                            </div>
                            <div>
                                <label class="modal-np-lbl" for="editar-plano-preco">Preço mensal <span class="modal-np-req" aria-hidden="true">*</span></label>
                                <div class="modal-np-field modal-np-field--prefix">
                                    <span class="modal-np-prefix">R$</span>
                                    <input type="number" id="editar-plano-preco" class="modal-np-input" step="0.01" placeholder="0,00" inputmode="decimal">
                                </div>
                            </div>
                            <div>
                                <label class="modal-np-lbl" for="editar-plano-dias-validade">Dias de validade</label>
                                <div class="modal-np-field">
                                    <input type="number" id="editar-plano-dias-validade" class="modal-np-input" min="1" step="1" :value.attr="'30'">
                                </div>
                            </div>
                        </div>
                        <div class="modal-np-grid2" style="margin-top: 1rem;">
                            <div style="grid-column: 1 / -1;">
                                <label class="modal-np-lbl" for="editar-plano-api-nao-oficial">API não oficial <span class="modal-np-req" aria-hidden="true">*</span></label>
                                <div class="modal-np-field">
                                    <select id="editar-plano-api-nao-oficial" class="modal-np-input">
                                        <option value="evolution">Evolution</option>
                                        <option value="uazapi">UazAPI</option>
                                    </select>
                                </div>
                                <p class="personalizacao-help" style="margin-top: 0.35rem;">Contas neste plano criam conexões QR nesta API.</p>
                            </div>
                        </div>

                        <div class="mdl-switch-row" style="margin-top: 1rem;">
                            <div class="mdl-switch-info">
                                <strong>API Oficial</strong>
                                <span>Liberar criação de conexões pela API Oficial (Meta) neste plano.</span>
                            </div>
                            <label class="mdl-switch">
                                <input type="checkbox" id="editar-plano-liberar-api-oficial">
                                <span class="mdl-switch-slider"></span>
                            </label>
                        </div>

                        <div class="mdl-switch-row" style="margin-top: 1rem;">
                            <div class="mdl-switch-info">
                                <strong>E-mail</strong>
                                <span>Liberar disparo de e-mail neste plano.</span>
                            </div>
                            <label class="mdl-switch">
                                <input type="checkbox" id="editar-plano-liberar-email">
                                <span class="mdl-switch-slider"></span>
                            </label>
                        </div>

                        <div class="mdl-switch-row" style="margin-top: 1rem;">
                            <div class="mdl-switch-info">
                                <strong>IA com a chave do cliente</strong>
                                <span>O cliente cadastra a própria API key da OpenAI em Configurações e usa a IA sem limite de créditos. A sua chave não é usada por essas contas.</span>
                            </div>
                            <label class="mdl-switch">
                                <input type="checkbox" id="editar-plano-ia-chave-cliente" onchange="aplicarChaveIaClientePlano('editar', this.checked)">
                                <span class="mdl-switch-slider"></span>
                            </label>
                        </div>

                    </div>
                    <div class="modal-np-divider modal-np-divider--section" aria-hidden="true"></div>
                    <div class="modal-np-section">
                        <div class="modal-np-section-head modal-np-section-head--blue">
                            <i class="fa-solid fa-layer-group" aria-hidden="true"></i>
                            Limites do sistema
                        </div>
                        <div class="modal-np-cards">
                            <div class="modal-np-card">
                                <div class="modal-np-card-head">
                                    <i class="fa-solid fa-mobile-screen" aria-hidden="true"></i>
                                    Conexões
                                </div>
                                <div class="modal-np-field">
                                    <input type="number" id="editar-plano-conexoes" class="modal-np-input" placeholder="Ex: 5" min="0">
                                </div>
                                <div class="modal-np-card-foot">
                                    <label class="modal-np-mini"><input type="checkbox" id="editar-plano-conexoes-ilimitado" onchange="toggleUnlimited('editar-plano-conexoes', this.checked)"> Ilimitado</label>
                                    <label class="modal-np-mini"><input type="checkbox" id="editar-plano-oculta-conexoes"> Ocultar</label>
                                </div>
                            </div>
                            <div class="modal-np-card">
                                <div class="modal-np-card-head">
                                    <i class="fa-solid fa-address-book" aria-hidden="true"></i>
                                    Contatos máx.
                                </div>
                                <div class="modal-np-field">
                                    <input type="number" id="editar-plano-contatos" class="modal-np-input" placeholder="Ex: 1000" min="0">
                                </div>
                                <div class="modal-np-card-foot">
                                    <label class="modal-np-mini"><input type="checkbox" id="editar-plano-contatos-ilimitado" onchange="toggleUnlimited('editar-plano-contatos', this.checked)"> Ilimitado</label>
                                    <label class="modal-np-mini"><input type="checkbox" id="editar-plano-oculta-contatos"> Ocultar</label>
                                </div>
                            </div>
                            <div class="modal-np-card">
                                <div class="modal-np-card-head">
                                    <i class="fa-solid fa-paper-plane" aria-hidden="true"></i>
                                    Disparos / mês
                                </div>
                                <div class="modal-np-field">
                                    <input type="number" id="editar-plano-disparos" class="modal-np-input" placeholder="Ex: 5000" min="0">
                                </div>
                                <div class="modal-np-card-foot">
                                    <label class="modal-np-mini"><input type="checkbox" id="editar-plano-disparos-ilimitado" onchange="toggleUnlimited('editar-plano-disparos', this.checked)"> Ilimitado</label>
                                    <label class="modal-np-mini"><input type="checkbox" id="editar-plano-oculta-disparos"> Ocultar</label>
                                </div>
                            </div>
                            <div class="modal-np-card">
                                <div class="modal-np-card-head">
                                    <i class="fa-solid fa-users" aria-hidden="true"></i>
                                    Usuários
                                </div>
                                <div class="modal-np-field">
                                    <input type="number" id="editar-plano-usuarios" class="modal-np-input" placeholder="Ex: 3" min="0">
                                </div>
                                <div class="modal-np-card-foot">
                                    <label class="modal-np-mini"><input type="checkbox" id="editar-plano-usuarios-ilimitado" onchange="toggleUnlimited('editar-plano-usuarios', this.checked)"> Ilimitado</label>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div class="modal-np-divider modal-np-divider--section" aria-hidden="true"></div>
                    <div class="modal-np-section">
                        <div class="modal-np-section-head modal-np-section-head--purple">
                            <i class="fa-solid fa-wand-magic-sparkles" aria-hidden="true"></i>
                            Recursos inteligentes
                        </div>
                        <div class="modal-np-cards">
                            <div class="modal-np-card">
                                <div class="modal-np-card-head">
                                    <i class="fa-solid fa-table-columns" aria-hidden="true"></i>
                                    Quadros CRM
                                </div>
                                <div class="modal-np-field">
                                    <input type="number" id="editar-plano-quadros-crm" class="modal-np-input" placeholder="Ex: 3" min="0">
                                </div>
                                <div class="modal-np-card-foot">
                                    <label class="modal-np-mini"><input type="checkbox" id="editar-plano-quadros-crm-ilimitado" onchange="toggleUnlimited('editar-plano-quadros-crm', this.checked)"> Ilimitado</label>
                                    <label class="modal-np-mini"><input type="checkbox" id="editar-plano-oculta-crm"> Ocultar</label>
                                </div>
                            </div>
                            <div class="modal-np-card">
                                <div class="modal-np-card-head">
                                    <i class="fa-solid fa-robot" aria-hidden="true"></i>
                                    Agentes IA
                                </div>
                                <div class="modal-np-field">
                                    <input type="number" id="editar-plano-agentes" class="modal-np-input" placeholder="Ex: 2" min="0">
                                </div>
                                <div class="modal-np-card-foot">
                                    <label class="modal-np-mini"><input type="checkbox" id="editar-plano-agentes-ilimitado" onchange="toggleUnlimited('editar-plano-agentes', this.checked)"> Ilimitado</label>
                                    <label class="modal-np-mini"><input type="checkbox" id="editar-plano-oculta-agentes-ia"> Ocultar</label>
                                </div>
                            </div>
                            <div class="modal-np-card">
                                <div class="modal-np-card-head">
                                    <i class="fa-solid fa-bolt modal-np-ico-amber" aria-hidden="true"></i>
                                    Créditos IA
                                </div>
                                <div class="modal-np-field">
                                    <input type="number" id="editar-plano-creditos" class="modal-np-input" placeholder="Ex: 1000" min="0" oninput="calcularCustoCreditos('editar-plano-creditos')" onchange="calcularCustoCreditos('editar-plano-creditos')">
                                </div>
                                <div class="modal-np-card-foot">
                                    <label class="modal-np-mini"><input type="checkbox" id="editar-plano-creditos-ilimitado" onchange="toggleUnlimited('editar-plano-creditos', this.checked)"> Ilimitado</label>
                                </div>
                                <p id="editar-plano-creditos-chave-cliente" class="personalizacao-help" style="margin-top: 0.35rem;" hidden>Sem limite: o cliente usa a própria chave de IA.</p>
                            </div>
                        </div>
                        <div class="modal-np-creditos-extra" id="editar-plano-creditos-extra">
                            <div id="custo-creditos-editar" class="custo-creditos-tag"></div>
                            <div class="creditos-info-block" style="margin-top: 10px;">
                                <span class="creditos-info-icon" aria-hidden="true">ℹ️</span>
                                <p class="creditos-info-texto">No modelo intermediário gpt5 mini 1 mensagem custa em média 2 créditos.</p>
                            </div>
                            <div class="calcular-mensagens-wrap" style="margin-top: 12px;">
                                <button type="button" id="toggle-calcular-mensagens-editar" class="btn-toggle-calcular-mensagens" aria-expanded="false">
                                    <span class="btn-toggle-text">Calcular quantidade de mensagens</span>
                                    <svg class="btn-toggle-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 9l6 6 6-6"></path></svg>
                                </button>
                                <div id="calcular-mensagens-content-editar" class="calcular-mensagens-content" hidden>
                                    <div class="form-group" style="margin-bottom: 12px;">
                                        <label class="form-label" style="font-size: 13px;">Modelo de IA</label>
                                        <select id="modelo-ia-editar">
                                            <option value="0.20">gpt-5-nano</option>
                                            <option value="0.40">gpt-6-luna</option>
                                            <option value="1.00" :selected.attr="''">gpt-5-mini</option>
                                            <option value="5.00">gpt-5</option>
                                            <option value="8.00">gpt-6-sol</option>
                                            <option value="60.00">gpt-5-pro</option>
                                        </select>
                                    </div>
                                    <div id="resultado-mensagens-editar" class="resultado-mensagens resultado-mensagens-destaque"></div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div class="modal-np-ajuda-row">
                        <label class="modal-np-mini"><input type="checkbox" id="editar-plano-oculta-ajuda"> Ocultar ajuda</label>
                    </div>
                </form>
            </div>
            <div class="modal-np-footer">
                <button type="button" id="excluir-editar-plano" class="modal-np-btn-danger">
                    <i class="fa-solid fa-trash" aria-hidden="true"></i>
                    Excluir plano
                </button>
                <button type="button" id="cancelar-editar-plano" class="modal-np-btn-ghost">Cancelar</button>
                <button type="button" id="salvar-editar-plano" class="modal-np-btn-primary">
                    <i class="fa-solid fa-check" aria-hidden="true"></i>
                    <span class="modal-np-btn-label">Salvar plano</span>
                </button>
            </div>
        </div>
    </div>

    <!-- Modal Confirmar Exclusão -->
    <div id="confirmar-exclusao-modal" class="modal">
        <div class="modal-content">
            <div class="modal-header">
                <div style="display: flex; align-items: center;">
                    <i class="fas fa-exclamation-triangle" style="color: #ef4444; margin-right: 8px;"></i>
                    <h3 class="modal-title" id="confirmar-exclusao-titulo">Confirmar Exclusão</h3>
                </div>
            </div>
            <div class="modal-body">
                <p id="confirmar-exclusao-mensagem">
                    Tem certeza que deseja excluir este item? Esta ação não pode ser desfeita.
                </p>
            </div>
            <div class="modal-footer">
                <button type="button" id="cancelar-exclusao" class="btn btn-secondary">Cancelar</button>
                <button type="button" id="confirmar-exclusao" class="btn btn-danger">Excluir</button>
            </div>
        </div>
    </div>

    <!-- Modal Configurar OpenAI -->
    <div id="configurar-openai-modal" class="modal modal-nc-overlay modal-shell-nc" role="dialog" aria-modal="true" aria-labelledby="configurar-openai-modal-title">
        <div class="modal-content modal-nc">
            <button type="button" class="modal-nc-close" id="fechar-configurar-openai-modal" aria-label="Fechar">
                <i class="fa-solid fa-xmark" aria-hidden="true"></i>
            </button>
            <div class="modal-nc-header">
                <div class="modal-nc-title-with-ico">
                    <svg class="modal-nc-openai-logo" width="32" height="32" viewBox="0 0 24 24" fill="#10a37f" aria-hidden="true">
                        <path d="M22.2819 9.8211a5.9847 5.9847 0 0 0-.5157-4.9108 6.0462 6.0462 0 0 0-6.5098-2.9A6.0651 6.0651 0 0 0 4.9807 4.1818a5.9847 5.9847 0 0 0-3.9977 2.9 6.0462 6.0462 0 0 0 .7427 7.0966 5.98 5.98 0 0 0 .511 4.9107 6.051 6.051 0 0 0 6.5146 2.9001A5.9847 5.9847 0 0 0 13.2599 24a6.0557 6.0557 0 0 0 5.7718-4.2058 5.9894 5.9894 0 0 0 3.9977-2.9001 6.0557 6.0557 0 0 0-.7475-7.0729zm-9.022 12.6081a4.4755 4.4755 0 0 1-2.8764-1.0408l.1419-.0804 4.7783-2.7582a.7948.7948 0 0 0 .3927-.6813v-6.7369l2.02 1.1686a.071.071 0 0 1 .038.052v5.5826a4.504 4.504 0 0 1-4.4945 4.4944zm-9.6607-4.1254a4.4708 4.4708 0 0 1-.5346-3.0137l.142-.0852 4.783-2.7582a.7712.7712 0 0 0 .7806 0l5.8428 3.3685v2.3324a.0804.0804 0 0 1-.0332.0615L9.74 19.9502a4.4992 4.4992 0 0 1-6.1408-1.6464zM2.3408 7.8956a4.485 4.485 0 0 1 2.3655-1.9728V11.6a.7664.7664 0 0 0 .3879.6765l5.8144 3.3543-2.0201 1.1685a.0757.0757 0 0 1-.071 0l-4.8303-2.7865A4.504 4.504 0 0 1 2.3408 7.872zm16.5963 3.8558L13.1038 8.364 15.1192 7.2a.0757.0757 0 0 1 .071 0l4.8303 2.7913a4.4944 4.4944 0 0 1-.6765 8.1042v-5.6772a.79.79 0 0 0-.407-.667zm2.0107-3.0231l-.142-.0852-4.7735-2.7818a.7759.7759 0 0 0-.7854 0L9.409 9.2297V6.8974a.0662.0662 0 0 1 .0284-.0615l4.8303-2.7866a4.4992 4.4992 0 0 1 6.6802 4.66zM8.3065 12.863l-2.02-1.1638a.0804.0804 0 0 1-.038-.0567V6.0742a4.4992 4.4992 0 0 1 7.3757-3.4537l-.142.0805L8.704 5.459a.7948.7948 0 0 0-.3927.6813zm1.0976-2.3654l2.602-1.4998 2.6069 1.4998v2.9994l-2.5974 1.4997-2.6067-1.4997Z"></path>
                    </svg>
                    <h2 class="modal-nc-title" id="configurar-openai-modal-title">Configurar OpenAI</h2>
                </div>
                <p class="modal-nc-kicker">Chave da API para funcionalidades de IA na plataforma</p>
            </div>
            <div class="modal-nc-divider" aria-hidden="true"></div>
            <div class="modal-nc-body">
                <form id="configurar-openai-form">
                    <div class="modal-nc-field--full">
                        <label class="modal-nc-label" for="openai-apikey-input">Chave de API <span class="modal-nc-req" aria-hidden="true">*</span></label>
                        <div class="modal-nc-input-wrap">
                            <i class="fa-solid fa-key modal-nc-ico" aria-hidden="true"></i>
                            <input type="password" id="openai-apikey-input" class="modal-nc-input" placeholder="sk-..." required autocomplete="off">
                        </div>
                        <p class="info-text">Insira sua chave de API da OpenAI. Ela será armazenada de forma segura.</p>
                    </div>
                </form>
            </div>
            <div class="modal-nc-divider" aria-hidden="true"></div>
            <div class="modal-nc-footer">
                <button type="button" id="cancelar-configurar-openai" class="modal-nc-btn-ghost">Cancelar</button>
                <button type="button" id="salvar-configurar-openai" class="modal-nc-btn-openai">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                        <path d="M22.2819 9.8211a5.9847 5.9847 0 0 0-.5157-4.9108 6.0462 6.0462 0 0 0-6.5098-2.9A6.0651 6.0651 0 0 0 4.9807 4.1818a5.9847 5.9847 0 0 0-3.9977 2.9 6.0462 6.0462 0 0 0 .7427 7.0966 5.98 5.98 0 0 0 .511 4.9107 6.051 6.051 0 0 0 6.5146 2.9001A5.9847 5.9847 0 0 0 13.2599 24a6.0557 6.0557 0 0 0 5.7718-4.2058 5.9894 5.9894 0 0 0 3.9977-2.9001 6.0557 6.0557 0 0 0-.7475-7.0729zm-9.022 12.6081a4.4755 4.4755 0 0 1-2.8764-1.0408l.1419-.0804 4.7783-2.7582a.7948.7948 0 0 0 .3927-.6813v-6.7369l2.02 1.1686a.071.071 0 0 1 .038.052v5.5826a4.504 4.504 0 0 1-4.4945 4.4944zm-9.6607-4.1254a4.4708 4.4708 0 0 1-.5346-3.0137l.142-.0852 4.783-2.7582a.7712.7712 0 0 0 .7806 0l5.8428 3.3685v2.3324a.0804.0804 0 0 1-.0332.0615L9.74 19.9502a4.4992 4.4992 0 0 1-6.1408-1.6464zM2.3408 7.8956a4.485 4.485 0 0 1 2.3655-1.9728V11.6a.7664.7664 0 0 0 .3879.6765l5.8144 3.3543-2.0201 1.1685a.0757.0757 0 0 1-.071 0l-4.8303-2.7865A4.504 4.504 0 0 1 2.3408 7.872zm16.5963 3.8558L13.1038 8.364 15.1192 7.2a.0757.0757 0 0 1 .071 0l4.8303 2.7913a4.4944 4.4944 0 0 1-.6765 8.1042v-5.6772a.79.79 0 0 0-.407-.667zm2.0107-3.0231l-.142-.0852-4.7735-2.7818a.7759.7759 0 0 0-.7854 0L9.409 9.2297V6.8974a.0662.0662 0 0 1 .0284-.0615l4.8303-2.7866a4.4992 4.4992 0 0 1 6.6802 4.66zM8.3065 12.863l-2.02-1.1638a.0804.0804 0 0 1-.038-.0567V6.0742a4.4992 4.4992 0 0 1 7.3757-3.4537l-.142.0805L8.704 5.459a.7948.7948 0 0 0-.3927.6813zm1.0976-2.3654l2.602-1.4998 2.6069 1.4998v2.9994l-2.5974 1.4997-2.6067-1.4997Z"></path>
                    </svg>
                    Salvar chave
                </button>
            </div>
        </div>
    </div>

    <!-- Modal Aviso OpenAI -->
    <div id="aviso-openai-modal" class="modal modal-nc-overlay modal-shell-nc" role="dialog" aria-modal="true" aria-labelledby="aviso-openai-modal-title">
        <div class="modal-content modal-nc">
            <button type="button" class="modal-nc-close" id="fechar-aviso-openai-btn" aria-label="Fechar">
                <i class="fa-solid fa-xmark" aria-hidden="true"></i>
            </button>
            <div class="modal-nc-header">
                <div>
                    <h2 class="modal-nc-title openai-alert-title-wrap" id="aviso-openai-modal-title">
                        <svg class="openai-logo" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                            <path d="M22.2819 9.8211a5.9847 5.9847 0 0 0-.5157-4.9108 6.0462 6.0462 0 0 0-6.5098-2.9A6.0651 6.0651 0 0 0 4.9807 4.1818a5.9847 5.9847 0 0 0-3.9977 2.9 6.0462 6.0462 0 0 0 .7427 7.0966 5.98 5.98 0 0 0 .511 4.9107 6.051 6.051 0 0 0 6.5146 2.9001A5.9847 5.9847 0 0 0 13.2599 24a6.0557 6.0557 0 0 0 5.7718-4.2058 5.9894 5.9894 0 0 0 3.9977-2.9001 6.0557 6.0557 0 0 0-.7475-7.0729zm-9.022 12.6081a4.4755 4.4755 0 0 1-2.8764-1.0408l.1419-.0804 4.7783-2.7582a.7948.7948 0 0 0 .3927-.6813v-6.7369l2.02 1.1686a.071.071 0 0 1 .038.052v5.5826a4.504 4.504 0 0 1-4.4945 4.4944zm-9.6607-4.1254a4.4708 4.4708 0 0 1-.5346-3.0137l.142-.0852 4.783-2.7582a.7712.7712 0 0 0 .7806 0l5.8428 3.3685v2.3324a.0804.0804 0 0 1-.0332.0615L9.74 19.9502a4.4992 4.4992 0 0 1-6.1408-1.6464zM2.3408 7.8956a4.485 4.485 0 0 1 2.3655-1.9728V11.6a.7664.7664 0 0 0 .3879.6765l5.8144 3.3543-2.0201 1.1685a.0757.0757 0 0 1-.071 0l-4.8303-2.7865A4.504 4.504 0 0 1 2.3408 7.872zm16.5963 3.8558L13.1038 8.364 15.1192 7.2a.0757.0757 0 0 1 .071 0l4.8303 2.7913a4.4944 4.4944 0 0 1-.6765 8.1042v-5.6772a.79.79 0 0 0-.407-.667zm2.0107-3.0231l-.142-.0852-4.7735-2.7818a.7759.7759 0 0 0-.7854 0L9.409 9.2297V6.8974a.0662.0662 0 0 1 .0284-.0615l4.8303-2.7866a4.4992 4.4992 0 0 1 6.6802 4.66zM8.3065 12.863l-2.02-1.1638a.0804.0804 0 0 1-.038-.0567V6.0742a4.4992 4.4992 0 0 1 7.3757-3.4537l-.142.0805L8.704 5.459a.7948.7948 0 0 0-.3927.6813zm1.0976-2.3654l2.602-1.4998 2.6069 1.4998v2.9994l-2.5974 1.4997-2.6067-1.4997Z"></path>
                        </svg>
                        Configurar OpenAI
                    </h2>
                    <p class="modal-nc-kicker openai-alert-kicker">Atenção: API key inválida ou não configurada</p>
                </div>
            </div>
            <div class="modal-nc-divider" aria-hidden="true"></div>
            <div class="modal-nc-body">
                <div class="openai-alert-surface">
                    <svg class="openai-alert-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z"></path>
                    </svg>
                    <p class="openai-alert-message">
                        Insira uma API key válida da OpenAI para que seus clientes possam usar os agentes de inteligência artificial.
                    </p>
                </div>
            </div>
            <div class="modal-nc-divider" aria-hidden="true"></div>
            <div class="modal-nc-footer modal-nc-footer--end">
                <button type="button" id="inserir-agora-btn" class="modal-nc-btn-openai">Inserir agora</button>
            </div>
        </div>
    </div>

    <!-- Modal Adicionar Plano ao Cliente -->
    <div id="adicionar-plano-modal" class="modal">
        <div class="modal-content">
            <div class="modal-header">
                <h3 class="modal-title">Adicionar Plano</h3>
            </div>
            <div class="modal-body">
                <form id="adicionar-plano-form">
                    <input type="hidden" id="adicionar-plano-user-id">
                    <div class="form-group">
                        <label class="form-label">Selecione o plano:</label>
                        <select id="adicionar-plano-select" class="form-select">
                            <option value="">Selecione um plano</option>
                        </select>
                    </div>
                </form>
            </div>
            <div class="modal-footer">
                <button type="button" id="cancelar-adicionar-plano" class="btn btn-secondary">Cancelar</button>
                <button type="button" id="salvar-adicionar-plano" class="btn btn-primary">Adicionar</button>
            </div>
        </div>
    </div>

    <!-- Modal Confirmar Bloqueio -->
    <div id="confirmar-bloqueio-modal" class="modal">
        <div class="modal-content">
            <div class="modal-header">
                <div style="display: flex; align-items: center;">
                    <i class="fas fa-exclamation-triangle" style="color: #f59e0b; margin-right: 8px;"></i>
                    <h3 class="modal-title" id="confirmar-bloqueio-titulo">Confirmar Bloqueio</h3>
                </div>
            </div>
            <div class="modal-body">
                <p id="confirmar-bloqueio-mensagem">
                    Tem certeza que deseja bloquear este usuário? Ele perderá o acesso ao sistema.
                </p>
            </div>
            <div class="modal-footer">
                <button type="button" id="cancelar-bloqueio" class="btn btn-secondary">Cancelar</button>
                <button type="button" id="confirmar-bloqueio" class="btn btn-danger">Bloquear</button>
            </div>
        </div>
    </div>

    <!-- Modal Confirmar Desbloqueio -->
    <div id="confirmar-desbloqueio-modal" class="modal">
        <div class="modal-content">
            <div class="modal-header">
                <div style="display: flex; align-items: center;">
                    <i class="fas fa-check-circle" style="color: #__HUB_COR__; margin-right: 8px;"></i>
                    <h3 class="modal-title" id="confirmar-desbloqueio-titulo">Confirmar Desbloqueio</h3>
                </div>
            </div>
            <div class="modal-body">
                <p id="confirmar-desbloqueio-mensagem">
                    Tem certeza que deseja desbloquear este usuário? Ele recuperará o acesso ao sistema.
                </p>
            </div>
            <div class="modal-footer">
                <button type="button" id="cancelar-desbloqueio" class="btn btn-secondary">Cancelar</button>
                <button type="button" id="confirmar-desbloqueio" class="btn btn-success">Desbloquear</button>
            </div>
        </div>
    </div>

    <!-- Modal Confirmar Exclusão de Cliente -->
    <div id="confirmar-exclusao-cliente-modal" class="modal">
        <div class="modal-content">
            <div class="modal-header">
                <div style="display: flex; align-items: center;">
                    <i class="fas fa-exclamation-triangle" style="color: #dc2626; margin-right: 8px;"></i>
                    <h3 class="modal-title" id="confirmar-exclusao-cliente-titulo">Confirmar exclusão</h3>
                </div>
            </div>
            <div class="modal-body">
                <p id="confirmar-exclusao-cliente-mensagem">
                    Tem certeza que deseja excluir esta conta? A conta, os usuários e o acesso (Auth) serão removidos. Esta ação não pode ser desfeita.
                </p>
            </div>
            <div class="modal-footer">
                <button type="button" id="cancelar-exclusao-cliente" class="btn btn-secondary">Cancelar</button>
                <button type="button" id="confirmar-exclusao-cliente" class="btn btn-danger">Excluir</button>
            </div>
        </div>
    </div>

    <!-- Modal Confirmar Resetar Créditos -->
    <div id="confirmar-resetar-creditos-modal" class="modal">
        <div class="modal-content">
            <div class="modal-header">
                <div style="display: flex; align-items: center;">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#f59e0b" stroke-width="2" style="margin-right: 8px;">
                        <path d="M1 4v6h6"></path>
                        <path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10"></path>
                    </svg>
                    <h3 class="modal-title">Confirmar Resetar Créditos</h3>
                </div>
            </div>
            <div class="modal-body">
                <p id="confirmar-resetar-creditos-mensagem">
                    Tem certeza que deseja zerar os tokens do cliente? Esta ação não pode ser desfeita.
                </p>
            </div>
            <div class="modal-footer">
                <button type="button" id="cancelar-resetar-creditos" class="btn btn-secondary">Cancelar</button>
                <button type="button" id="confirmar-resetar-creditos" class="btn btn-warning">Confirmar</button>
            </div>
        </div>
    </div>

    <!-- Modal Confirmar Resetar Disparos -->
    <div id="confirmar-resetar-disparos-modal" class="modal">
        <div class="modal-content">
            <div class="modal-header">
                <div style="display: flex; align-items: center;">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#f59e0b" stroke-width="2" style="margin-right: 8px;">
                        <path d="M1 4v6h6"></path>
                        <path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10"></path>
                    </svg>
                    <h3 class="modal-title">Confirmar Resetar Disparos</h3>
                </div>
            </div>
            <div class="modal-body">
                <p id="confirmar-resetar-disparos-mensagem">
                    Tem certeza que deseja zerar a quantidade de disparos do mês do cliente?
                </p>
            </div>
            <div class="modal-footer">
                <button type="button" id="cancelar-resetar-disparos" class="btn btn-secondary">Cancelar</button>
                <button type="button" id="confirmar-resetar-disparos" class="btn btn-warning">Confirmar</button>
            </div>
        </div>
    </div>

    <!-- Modal Confirmar Exclusão de Plano -->
    <div id="confirmar-exclusao-plano-modal" class="modal">
        <div class="modal-content" style="border: 2px solid #dc2626; background: rgba(220, 38, 38, 0.95); backdrop-filter: blur(10px);">
            <div class="modal-header" style="background: rgba(220, 38, 38, 0.95); border-bottom: 2px solid #dc2626;">
                <div style="display: flex; align-items: center;">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#ffffff" stroke-width="2" style="margin-right: 8px;">
                        <circle cx="12" cy="12" r="10"></circle>
                        <line x1="15" y1="9" x2="9" y2="15"></line>
                        <line x1="9" y1="9" x2="15" y2="15"></line>
                    </svg>
                    <h3 class="modal-title" style="color: #ffffff; font-weight: 700;">Confirmar Exclusão</h3>
                </div>
            </div>
            <div class="modal-body" style="background: rgba(220, 38, 38, 0.1);">
                <p style="color: #ffffff; font-weight: 600; margin-bottom: 16px; font-size: 16px;">
                    ⚠️ Esta ação é irreversível! O plano será permanentemente excluído.
                </p>
                <p style="color: #ffffff; margin-bottom: 16px; font-size: 14px;">
                    Para confirmar a exclusão, digite o nome do plano:
                </p>
                <div class="form-group">
                    <label class="form-label" style="color: #ffffff; font-weight: 600;">Nome do plano:</label>
                    <input type="text" id="confirmar-nome-exclusao-plano" class="form-input" placeholder="Digite o nome do plano" required style="background: rgba(255, 255, 255, 0.9); color: #1a1a1a; border: 2px solid #ffffff;">
                </div>
                <div style="background: rgba(255, 255, 255, 0.2); border: 2px solid #ffffff; border-radius: 8px; padding: 12px; margin-top: 16px;">
                    <p style="color: #ffffff; font-size: 14px; margin: 0; font-weight: 600;">
                        <strong>Nome do plano:</strong> <span id="nome-plano-exclusao"></span>
                    </p>
                </div>
            </div>
            <div class="modal-footer" style="background: rgba(220, 38, 38, 0.95); border-top: 2px solid #dc2626;">
                <button type="button" id="cancelar-exclusao-plano" class="btn btn-secondary" style="background: #6b7280; color: #ffffff; border: 2px solid #6b7280;">Cancelar</button>
                <button type="button" id="confirmar-exclusao-plano" class="btn btn-danger" disabled style="background: #dc2626; color: #ffffff; border: 2px solid #ffffff; font-weight: 700;">Excluir</button>
            </div>
        </div>
    </div>

    <!-- Modal Transferir Usuários antes de Excluir Plano -->
    <div id="transferir-plano-modal" class="modal">
        <div class="modal-content">
            <div class="modal-header">
                <div style="display: flex; align-items: center;">
                    <i class="fas fa-people-arrows" style="color: #2563eb; margin-right: 8px;"></i>
                    <h3 class="modal-title">Transferir usuários de plano</h3>
                </div>
            </div>
            <div class="modal-body">
                <input type="hidden" id="transferir-plano-origem-id">
                <p id="transferir-plano-mensagem" style="margin-bottom: 14px;">
                    Este plano possui usuários. Selecione um plano de destino para transferir todos e concluir a exclusão.
                </p>
                <div class="form-group">
                    <label class="form-label" for="transferir-plano-destino">Plano de destino</label>
                    <select id="transferir-plano-destino" class="form-select">
                        <option value="">Selecione um plano</option>
                    </select>
                </div>
            </div>
            <div class="modal-footer">
                <button type="button" id="cancelar-transferir-plano" class="btn btn-secondary">Cancelar</button>
                <button type="button" id="confirmar-transferir-plano" class="btn btn-primary">Transferir e excluir</button>
            </div>
        </div>
    </div>

    <!-- Modal Ver Usuários da Conta -->
    <div id="ver-usuarios-modal" class="modal modal-nc-overlay modal-shell-nc" role="dialog" aria-modal="true" aria-labelledby="ver-usuarios-modal-title">
        <div class="modal-content modal-nc">
            <button type="button" class="modal-nc-close" id="fechar-ver-usuarios-modal" aria-label="Fechar">
                <i class="fa-solid fa-xmark" aria-hidden="true"></i>
            </button>
            <div class="modal-nc-header">
                <h2 class="modal-nc-title" id="ver-usuarios-modal-title">Usuários da conta</h2>
                <p class="modal-nc-kicker">Membros com acesso a esta conta</p>
            </div>
            <div class="modal-nc-divider" aria-hidden="true"></div>
            <div class="modal-nc-body">
                <div id="ver-usuarios-list">
                    <p class="loading-text">Carregando...</p>
                </div>
            </div>
        </div>
    </div>

    <!-- Modal Vídeo Tutorial Painel Administração -->
    <div id="admin-painel-video-modal" class="modal modal-nc-overlay modal-shell-nc modal-video-shell" role="dialog" aria-modal="true" aria-labelledby="admin-painel-video-modal-title">
        <div class="modal-content modal-nc">
            <button type="button" class="modal-nc-close" data-close="admin-painel-video-modal" aria-label="Fechar">
                <i class="fa-solid fa-xmark" aria-hidden="true"></i>
            </button>
            <div class="modal-nc-header">
                <h2 class="modal-nc-title" id="admin-painel-video-modal-title">Tutorial: Painel de Administração</h2>
                <p class="modal-nc-kicker">Assista ao guia em vídeo</p>
            </div>
            <div class="modal-nc-divider" aria-hidden="true"></div>
            <div class="modal-nc-body modal-nc-body--video">
                <div id="admin-painel-video-container" class="video-wrapper" style="display: none;">
                    <iframe id="admin-painel-video-iframe" title="Vídeo tutorial painel de administração" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
                </div>
                <div id="admin-painel-video-placeholder" class="video-placeholder">
                    O link do vídeo será adicionado em breve.
                </div>
            </div>
        </div>
    </div>

    <!-- Modal Vídeo Tutorial API Oficial -->
    <div id="api-oficial-tutorial-video-modal" class="modal modal-nc-overlay modal-shell-nc modal-video-shell" role="dialog" aria-modal="true" aria-labelledby="api-oficial-tutorial-video-modal-title">
        <div class="modal-content modal-nc">
            <button type="button" class="modal-nc-close" data-close="api-oficial-tutorial-video-modal" aria-label="Fechar">
                <i class="fa-solid fa-xmark" aria-hidden="true"></i>
            </button>
            <div class="modal-nc-header">
                <h2 class="modal-nc-title" id="api-oficial-tutorial-video-modal-title">Tutorial: Configurar API Oficial</h2>
                <p class="modal-nc-kicker">Guia em vídeo para conectar o app Meta ao Hub Label</p>
            </div>
            <div class="modal-nc-divider" aria-hidden="true"></div>
            <div class="modal-nc-body modal-nc-body--video">
                <div id="api-oficial-tutorial-video-container" class="video-wrapper" style="display: none;">
                    <iframe id="api-oficial-tutorial-iframe" title="Vídeo tutorial configuração API Oficial" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
                </div>
                <div id="api-oficial-tutorial-video-placeholder" class="video-placeholder">
                    O link do vídeo será adicionado em breve.
                </div>
                <div class="api-oficial-tutorial-downloads">
                    <a href="https://drive.google.com/drive/folders/1AJC7ROXDxE-DZ_93KGDlpJEgR9qnaXZS?usp=drive_link" target="_blank" rel="noopener noreferrer" class="api-oficial-tutorial-download-tag" title="Acessar materiais para download">
                        <i class="fa-solid fa-folder-open" aria-hidden="true"></i>
                        <span>Acessar materiais para download</span>
                        <i class="fa-solid fa-arrow-up-right-from-square" aria-hidden="true"></i>
                    </a>
                </div>
                <div class="api-oficial-tutorial-video-extra">
                    <h3 class="api-oficial-tutorial-video-extra-title">Se sua tela está diferente da do vídeo, assista esse video</h3>
                    <div id="api-oficial-tutorial-video-container-alt" class="video-wrapper">
                        <iframe id="api-oficial-tutorial-iframe-alt" title="Tutorial alternativo API Oficial — tela diferente" allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
                    </div>
                </div>
            </div>
        </div>
    </div>

    <!-- Modal Vídeo Tutorial E-mails -->
    <div id="emails-tutorial-video-modal" class="modal modal-nc-overlay modal-shell-nc modal-video-shell" role="dialog" aria-modal="true" aria-labelledby="emails-tutorial-video-modal-title">
        <div class="modal-content modal-nc">
            <button type="button" class="modal-nc-close" data-close="emails-tutorial-video-modal" aria-label="Fechar">
                <i class="fa-solid fa-xmark" aria-hidden="true"></i>
            </button>
            <div class="modal-nc-header">
                <h2 class="modal-nc-title" id="emails-tutorial-video-modal-title">Tutorial: Configurar e-mails</h2>
                <p class="modal-nc-kicker">Guia em vídeo para a aba de e-mails</p>
            </div>
            <div class="modal-nc-divider" aria-hidden="true"></div>
            <div class="modal-nc-body modal-nc-body--video">
                <div id="emails-tutorial-video-container" class="video-wrapper" style="display: none;">
                    <iframe id="emails-tutorial-iframe" title="Vídeo tutorial configuração de e-mails" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
                </div>
                <div id="emails-tutorial-video-placeholder" class="video-placeholder">
                    O link do vídeo será adicionado em breve.
                </div>
            </div>
        </div>
    </div>

    <!-- Modal Configurar SMTP (layout gemini.html) -->
    <div id="configurar-smtp-modal" class="email-gm-modal-root" role="dialog" aria-modal="true" aria-labelledby="configurar-smtp-modal-title" style="display: none;">
        <div class="email-gm-modal-backdrop" data-close="configurar-smtp-modal" aria-hidden="true"></div>
        <div class="email-gm-modal-dialog email-gm-modal-dialog--wide">
            <div class="email-gm-modal-header">
                <div class="email-gm-modal-header-main">
                    <div class="email-gm-modal-header-ico" aria-hidden="true"><i class="fa-solid fa-server"></i></div>
                    <div>
                        <h2 class="email-gm-modal-title" id="configurar-smtp-modal-title">Configurar SMTP</h2>
                        <p class="email-gm-modal-kicker">Servidor de envio (SendGrid, Resend, etc.)</p>
                    </div>
                </div>
                <button type="button" class="email-gm-modal-close" data-close="configurar-smtp-modal" aria-label="Fechar"><i class="fa-solid fa-xmark"></i></button>
            </div>
            <div class="email-gm-modal-body email-gm-modal-body--surface">
                <div class="email-gm-modal-stack">
                    <div>
                        <h3 class="email-gm-modal-section-title"><i class="fa-regular fa-id-badge" aria-hidden="true"></i> Identificação do Remetente</h3>
                        <div class="email-gm-modal-grid-2">
                            <div>
                                <label class="email-gm-label" for="smtp-admin-email">E-mail Remetente (From)</label>
                                <input type="email" id="smtp-admin-email" class="email-gm-input" placeholder="no-reply@seudominio.com" autocomplete="off">
                            </div>
                            <div>
                                <label class="email-gm-label" for="smtp-sender-name">Nome do Remetente</label>
                                <input type="text" id="smtp-sender-name" class="email-gm-input" placeholder="Nome do App SaaS" autocomplete="off">
                            </div>
                        </div>
                    </div>
                    <hr class="email-gm-modal-divider" aria-hidden="true">
                    <div>
                        <h3 class="email-gm-modal-section-title email-gm-modal-section-title--blue"><i class="fa-solid fa-network-wired" aria-hidden="true"></i> Credenciais do Servidor</h3>
                        <div class="email-gm-modal-grid-3">
                            <div class="email-gm-field-span2">
                                <label class="email-gm-label" for="smtp-host">Servidor/Host SMTP</label>
                                <input type="text" id="smtp-host" class="email-gm-input email-gm-input--mono" placeholder="smtp.sendgrid.net" autocomplete="off">
                            </div>
                            <div>
                                <label class="email-gm-label" for="smtp-port">Porta</label>
                                <input type="number" id="smtp-port" class="email-gm-input email-gm-input--mono" placeholder="587" :value.attr="'587'" autocomplete="off">
                            </div>
                        </div>
                        <div class="email-gm-modal-grid-2">
                            <div>
                                <label class="email-gm-label" for="smtp-user">Usuário SMTP</label>
                                <input type="text" id="smtp-user" class="email-gm-input email-gm-input--mono" placeholder="apikey" autocomplete="off">
                            </div>
                            <div>
                                <label class="email-gm-label" for="smtp-pass">Senha SMTP / API Key</label>
                                <input type="password" id="smtp-pass" class="email-gm-input email-gm-input--mono" placeholder="••••••••••••••••" autocomplete="off">
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div class="email-gm-modal-footer">
                <div class="email-gm-footer-actions">
                    <button type="button" id="cancelar-smtp" class="email-gm-btn-cancel" data-close="configurar-smtp-modal">Cancelar</button>
                    <button type="button" id="salvar-smtp" class="email-gm-btn-primary">Salvar SMTP</button>
                </div>
            </div>
        </div>
    </div>

    <!-- Modal regra de ativação (modelo agente) -->
    <div id="mdlModalPromptAcao" class="email-gm-modal-root" role="dialog" aria-modal="true" aria-labelledby="mdlModalPromptAcaoTitulo" style="display: none;">
        <div class="email-gm-modal-backdrop" data-close="mdlModalPromptAcao" aria-hidden="true"></div>
        <div class="email-gm-modal-dialog" style="max-width: 520px;">
            <div class="email-gm-modal-body email-gm-modal-body--padonly">
                <h2 class="email-gm-modal-title" id="mdlModalPromptAcaoTitulo" style="margin-bottom: 4px;">Configurar ação</h2>
                <div id="mdlModalPromptAcaoBody" style="margin-top: 12px;"></div>
            </div>
            <div class="email-gm-modal-footer email-gm-modal-footer--end">
                <div class="email-gm-footer-actions">
                    <button type="button" class="email-gm-btn-cancel" data-close="mdlModalPromptAcao">Cancelar</button>
                    <button type="button" class="email-gm-btn-primary" id="btnMdlSalvarPromptAcao">Inserir ação</button>
                </div>
            </div>
        </div>
    </div>

    <div id="mdlModalRegraAtivacao" class="email-gm-modal-root" role="dialog" aria-modal="true" aria-labelledby="mdlModalRegraAtivacaoTitulo" style="display: none;">
        <div class="email-gm-modal-backdrop" data-close="mdlModalRegraAtivacao" aria-hidden="true"></div>
        <div class="email-gm-modal-dialog" style="max-width: 520px;">
            <div class="email-gm-modal-body email-gm-modal-body--padonly">
                <div class="email-gm-modal-header-ico email-gm-modal-header-ico--emerald" aria-hidden="true"><i class="fa-solid fa-bolt"></i></div>
                <h2 class="email-gm-modal-title" id="mdlModalRegraAtivacaoTitulo" style="margin-bottom: 4px;">Nova regra de ativação</h2>
                <p class="email-gm-modal-intro" id="mdlModalRegraAtivacaoSub">Configure quando o agente entra na conversa.</p>
                <div id="mdlModalRegraAtivacaoBody" style="margin-top: 12px;"></div>
            </div>
            <div class="email-gm-modal-footer email-gm-modal-footer--end">
                <div class="email-gm-footer-actions">
                    <button type="button" class="email-gm-btn-cancel" data-close="mdlModalRegraAtivacao">Cancelar</button>
                    <button type="button" class="email-gm-btn-primary" id="btnMdlSalvarRegraAtivacao">Salvar regra</button>
                </div>
            </div>
        </div>
    </div>

    <!-- Modal Token Supabase PAT (layout gemini.html) -->
    <div id="modal-supabase-pat" class="email-gm-modal-root" role="dialog" aria-modal="true" aria-labelledby="modal-supabase-pat-title" style="display: none;">
        <div class="email-gm-modal-backdrop" data-close="modal-supabase-pat" aria-hidden="true"></div>
        <div class="email-gm-modal-dialog">
            <div class="email-gm-modal-body email-gm-modal-body--padonly">
                <div class="email-gm-modal-header-ico email-gm-modal-header-ico--emerald" aria-hidden="true"><i class="fa-solid fa-database"></i></div>
                <h2 class="email-gm-modal-title" id="modal-supabase-pat-title" style="margin-bottom: 8px;">Token de Acesso Supabase</h2>
                <p class="email-gm-modal-intro">
                    Para alterar os templates de e-mail dinamicamente, precisamos do seu <strong>Personal Access Token (PAT)</strong>.
                    <a href="https://supabase.com/dashboard/account/tokens" target="_blank" rel="noopener">Gerar token no Supabase <i class="fa-solid fa-arrow-up-right-from-square" style="font-size:10px;"></i></a>
                </p>
                <div>
                    <label class="email-gm-label-pat" for="supabase-pat">Token PAT</label>
                    <input type="password" id="supabase-pat" class="email-gm-input-pat" placeholder="sbp_xxxxxxxxxxxxxxxxxxxxxxxx" autocomplete="off">
                    <p class="email-gm-pat-hint"><i class="fa-solid fa-lock" aria-hidden="true"></i> Armazenado de forma segura no banco.</p>
                </div>
            </div>
            <div class="email-gm-modal-footer email-gm-modal-footer--end">
                <div class="email-gm-footer-actions">
                    <button type="button" id="cancelar-supabase-pat" class="email-gm-btn-cancel" data-close="modal-supabase-pat">Cancelar</button>
                    <button type="button" id="salvar-supabase-pat" class="email-gm-btn-primary">Salvar Token</button>
                </div>
            </div>
        </div>
    </div>
</template>
