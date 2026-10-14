<script setup>
import AppSidebar from '@/componentes/AppSidebar.vue';
import MenuMobile from '@/componentes/MenuMobile.vue';
</script>

<template>
    <div class="toast-container" id="toastContainer"></div>

    <MenuMobile />

    <div class="app-layout">
        <!-- Sidebar -->
        <AppSidebar ativo="crm" sidebar-id="sidebar" />

        <!-- Main Content -->
        <div class="main-content">
            <div class="header">
                <div class="header-content">
                    <h1>CRM</h1>
                    <p>Gerencie os seus quadros, funis de vendas e acompanhe as receitas.</p>
                </div>
            </div>

            <!-- Métricas globais -->
                <div class="crm-metrics-grid" id="crmMetrics">
                <div class="crm-metric-card">
                    <div class="crm-metric-icon money">
                        <i class="fa-solid fa-sack-dollar"></i>
                    </div>
                    <div>
                        <div class="crm-metric-label">Faturamento · 30 dias</div>
                        <div class="crm-metric-value" id="metricFaturamento30d">R$ 0,00</div>
                    </div>
                </div>
                <div class="crm-metric-card">
                    <div class="crm-metric-icon deals">
                        <i class="fa-solid fa-briefcase"></i>
                    </div>
                    <div>
                        <div class="crm-metric-label">Oportunidades</div>
                        <div class="crm-metric-value" id="metricOportunidades">0</div>
                    </div>
                </div>
                <div class="crm-metric-card">
                    <div class="crm-metric-icon vendas">
                        <i class="fa-solid fa-circle-check"></i>
                    </div>
                    <div>
                        <div class="crm-metric-label">Vendas · 30 dias</div>
                        <div class="crm-metric-value" id="metricVendas">0</div>
                    </div>
                </div>
                <div class="crm-metric-card">
                    <div class="crm-metric-icon agendamentos">
                        <i class="fa-solid fa-calendar-check"></i>
                    </div>
                    <div>
                        <div class="crm-metric-label">Agendamentos</div>
                        <div class="crm-metric-value" id="metricAgendamentos">0</div>
                    </div>
                </div>
            </div>

            <!-- Controles: buscar e ordenar -->
            <div class="crm-controls">
                <div class="crm-search">
                    <div class="crm-search-icon">
                        <i class="fa-solid fa-search"></i>
                    </div>
                    <input type="text" id="crmSearchInput" class="crm-search-input" placeholder="Buscar quadro..." oninput="aplicarFiltrosOrdenacao()">
                </div>
                <div class="crm-order">
                    <span class="crm-order-label">Ordenar por:</span>
                    <select id="crmOrderSelect" class="crm-order-select" onchange="aplicarFiltrosOrdenacao()">
                        <option value="recentes">Mais Recentes</option>
                        <option value="valor">Maior Valor</option>
                        <option value="nome">Ordem Alfabética</option>
                    </select>
                </div>
            </div>

            <!-- Loading State (skeleton cards) - visível desde o início -->
            <div class="loading-container skeleton-loading" id="loadingContainer">
                <div class="skeleton-card"><div class="skeleton-icon"></div><div class="skeleton-line title"></div><div class="skeleton-line desc"></div><div class="skeleton-line valor"></div><div class="skeleton-line label"></div><div class="skeleton-line stats"></div><div class="skeleton-footer"><div class="skeleton-line footer"></div></div></div>
                <div class="skeleton-card"><div class="skeleton-icon"></div><div class="skeleton-line title"></div><div class="skeleton-line desc"></div><div class="skeleton-line valor"></div><div class="skeleton-line label"></div><div class="skeleton-line stats"></div><div class="skeleton-footer"><div class="skeleton-line footer"></div></div></div>
                <div class="skeleton-card"><div class="skeleton-icon"></div><div class="skeleton-line title"></div><div class="skeleton-line desc"></div><div class="skeleton-line valor"></div><div class="skeleton-line label"></div><div class="skeleton-line stats"></div><div class="skeleton-footer"><div class="skeleton-line footer"></div></div></div>
            </div>

            <!-- Quadros Grid -->
            <div class="quadros-grid" id="quadrosGrid" style="display: none;"></div>

            <!-- Empty State -->
            <div class="empty-state" id="emptyState" style="display: none;">
                <div class="empty-icon">
                    <svg width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
                        <line x1="9" y1="3" x2="9" y2="21"></line>
                        <line x1="15" y1="3" x2="15" y2="21"></line>
                        <line x1="3" y1="9" x2="21" y2="9"></line>
                        <line x1="3" y1="15" x2="21" y2="15"></line>
                    </svg>
                </div>
                <h3>Nenhum quadro criado ainda</h3>
                <p>Você ainda não possui quadros do CRM.<br>Clique em "Criar Quadro" para começar.</p>
            </div>
        </div>
    </div>

    <!-- Modal de Criar Quadro -->
    <div class="criar-quadro-modal" id="criarQuadroModal" role="dialog" aria-modal="true" aria-labelledby="criarQuadroModalTitle">
        <div class="criar-quadro-modal-content criar-quadro-modal-content--create">
            <button type="button" class="cq-modal-close" onclick="fecharModalCriarQuadro()" aria-label="Fechar">
                <i class="fa-solid fa-xmark" aria-hidden="true"></i>
            </button>

            <header class="cq-modal-header">
                <span class="modal-kicker-create">Novo quadro CRM</span>
                <h3 id="criarQuadroModalTitle">Criar quadro</h3>
                <p class="cq-modal-subtitle" id="criarQuadroModalSubtitle">Defina nome, descrição e visual do seu funil de vendas.</p>
            </header>

            <div class="cq-modal-body">
                <section class="cq-section">
                    <span class="cq-section-label">Como deseja começar?</span>
                    <div class="cq-modo-grid" role="radiogroup" aria-label="Modo de criação do quadro">
                        <label class="cq-modo-card is-selected">
                            <input type="radio" name="criarQuadroModo" :value.attr="'branco'" :checked.attr="''">
                            <span class="cq-modo-card-icon" aria-hidden="true"><i class="fa-solid fa-table-columns"></i></span>
                            <span class="cq-modo-card-title">Em branco</span>
                            <span class="cq-modo-card-desc">Quadro vazio — você cria as etapas depois</span>
                        </label>
                        <label class="cq-modo-card">
                            <input type="radio" name="criarQuadroModo" :value.attr="'modelo'">
                            <span class="cq-modo-card-icon cq-modo-card-icon--modelo" aria-hidden="true"><i class="fa-solid fa-clone"></i></span>
                            <span class="cq-modo-card-title">Usar modelo</span>
                            <span class="cq-modo-card-desc">Funil pronto com etapas já configuradas</span>
                        </label>
                    </div>
                </section>

                <div class="cq-panel cq-panel--modelo" id="criarQuadroModeloWrap" hidden>
                    <span class="cq-section-label">Modelo do funil</span>
                    <div class="cq-select-wrap">
                        <i class="fa-solid fa-layer-group cq-field-ico" aria-hidden="true"></i>
                        <select id="modeloQuadroSelect" class="crm-modelo-select" aria-label="Selecionar modelo CRM">
                            <option value="">Carregando modelos...</option>
                        </select>
                        <i class="fa-solid fa-chevron-down cq-select-chevron" aria-hidden="true"></i>
                    </div>
                    <p class="modal-field-help">As etapas do modelo serão copiadas automaticamente para o novo quadro.</p>
                    <div id="modeloQuadroPreview" class="cq-modelo-preview" hidden></div>
                </div>

                <section class="cq-section cq-section--nome">
                    <label class="cq-field-label" for="nomeQuadroInput">Nome do quadro <span class="cq-req">*</span></label>
                    <div class="cq-input-wrap">
                        <i class="fa-solid fa-tag cq-field-ico" aria-hidden="true"></i>
                        <input type="text" id="nomeQuadroInput" class="cq-input" placeholder="Ex.: Vendas Inbound B2B" maxlength="80" required autocomplete="off" autocorrect="off" spellcheck="false" data-lpignore="true" data-form-type="other">
                    </div>
                    <p class="modal-field-help">Um nome claro ajuda seu time a encontrar o quadro na listagem.</p>
                </section>

                <div class="cq-panel cq-panel--extras" id="criarQuadroCamposExtrasWrap">
                    <div class="form-group-modal cq-field-block">
                        <span class="cq-section-label" id="descricaoQuadroLabel">Descrição</span>
                        <textarea id="descricaoQuadroInput" class="cq-textarea" placeholder="Ex.: Pipeline de leads qualificados com proposta e fechamento." maxlength="280" rows="3" aria-labelledby="descricaoQuadroLabel"></textarea>
                        <p class="modal-field-help">Opcional — resuma o objetivo do quadro em uma frase.</p>
                    </div>
                    <div class="cq-extras-grid">
                        <div class="cq-field-block cq-field-block--color">
                            <label class="cq-field-label" for="corQuadroInput">Cor</label>
                            <div class="cq-color-wrap">
                                <input type="color" id="corQuadroInput" :value.attr="'#__HUB_COR__'" aria-label="Cor do quadro">
                                <span class="cq-color-hint">Identidade visual na listagem</span>
                            </div>
                        </div>
                        <div class="cq-field-block cq-field-block--icon">
                            <label class="cq-field-label">Ícone <span class="cq-req">*</span></label>
                            <div class="icon-selector cq-icon-selector" id="iconSelector"></div>
                        </div>
                    </div>
                </div>
            </div>

            <footer class="cq-modal-footer">
                <button type="button" class="btn-modal-cancel" onclick="fecharModalCriarQuadro()">Cancelar</button>
                <button type="button" class="btn-modal-create" onclick="criarQuadro()" id="btnCriarQuadro">
                    <i class="fa-solid fa-plus" aria-hidden="true"></i>
                    <span class="cq-btn-label">Criar quadro</span>
                </button>
            </footer>
        </div>
    </div>

    <!-- Modal de Editar Quadro -->
    <div class="criar-quadro-modal" id="editarQuadroModal">
        <div class="criar-quadro-modal-content">
            <button class="modal-close-btn" onclick="fecharModalEditarQuadro()">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <line x1="18" y1="6" x2="6" y2="18"></line>
                    <line x1="6" y1="6" x2="18" y2="18"></line>
                </svg>
            </button>
            <h3>Editar Quadro</h3>
            <p class="modal-subtitle">Atualize os dados do quadro</p>

            <div class="criar-quadro-section">
                <div class="form-group-modal">
                    <label for="editarNomeQuadroInput">Nome do Quadro *</label>
                    <input type="text" id="editarNomeQuadroInput" placeholder="Digite o nome do quadro" required>
                </div>

                <div class="form-group-modal">
                    <label for="editarDescricaoQuadroInput">Descrição</label>
                    <textarea id="editarDescricaoQuadroInput" placeholder="Digite a descrição do quadro"></textarea>
                </div>

                <div class="form-group-modal">
                    <label for="editarCorQuadroInput">Cor do Quadro</label>
                    <input type="color" id="editarCorQuadroInput" :value.attr="'#__HUB_COR__'">
                </div>

                <div class="form-group-modal">
                    <label>Ícone do Quadro *</label>
                    <div class="icon-selector" id="editarIconSelector">
                        <!-- Ícones serão inseridos via JavaScript -->
                    </div>
                </div>
            </div>

            <div class="modal-footer">
                <button class="btn-modal-cancel" onclick="fecharModalEditarQuadro()">Cancelar</button>
                <button class="btn-modal-create" onclick="salvarEdicaoQuadro()" id="btnSalvarQuadro">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"></path>
                        <polyline points="17,21 17,13 7,13 7,21"></polyline>
                        <polyline points="7,3 7,8 15,8"></polyline>
                    </svg>
                    Salvar
                </button>
            </div>
        </div>
    </div>

    <!-- Modal Confirmar Exclusão Quadro -->
    <div class="criar-quadro-modal" id="modalExcluirQuadro" role="alertdialog" aria-modal="true" aria-labelledby="excluirQuadroTitulo" aria-describedby="excluirQuadroDesc">
        <div class="criar-quadro-modal-content cq-modal-excluir">
            <button type="button" class="cq-modal-close" onclick="fecharModalExcluirQuadro()" aria-label="Fechar">
                <i class="fa-solid fa-xmark" aria-hidden="true"></i>
            </button>
            <div class="cq-excluir-body">
                <div class="cq-excluir-icon" aria-hidden="true">
                    <i class="fa-solid fa-trash-can"></i>
                </div>
                <h3 id="excluirQuadroTitulo" class="cq-excluir-title">Excluir quadro?</h3>
                <p id="excluirQuadroDesc" class="cq-excluir-desc">
                    O quadro <strong id="excluirQuadroNome">—</strong> e todos os cards vinculados serão removidos permanentemente. Esta ação não pode ser desfeita.
                </p>
            </div>
            <footer class="cq-modal-footer cq-modal-footer--excluir">
                <button type="button" class="cq-btn-secondary" onclick="fecharModalExcluirQuadro()">Cancelar</button>
                <button type="button" class="cq-btn-danger" id="btnConfirmarExcluirQuadro" onclick="confirmarExcluirQuadro()">
                    <i class="fa-solid fa-trash-can" aria-hidden="true"></i>
                    <span class="cq-btn-label">Excluir quadro</span>
                </button>
            </footer>
        </div>
    </div>
</template>
