<script setup>
/**
 * Menu lateral de todas as telas do sistema (antes copiado em cada HTML).
 *
 * A marcação é a mesma do HTML antigo, inclusive os atributos onclick: o código das telas lê
 * esses atributos (ex.: no celular, o toque num item navega pela URL do navigateToPage) e
 * chama as funções globais (navigateToPage, logout, closeMobileMenu). O item da tela atual
 * fica marcado como ativo e sem onclick.
 */
defineProps({
  /** data-menu-id do item da tela atual (ex.: 'chat'); vazio = nenhum. */
  ativo: { type: String, default: '' },
  /** id do <div class="sidebar"> que o código da tela procura (algumas usam 'sidebar', outras 'sidebarEl'). */
  sidebarId: { type: String, default: null },
  /**
   * O item ativo continua navegando (telas "filhas": em crm-etapas, clicar em CRM volta para a lista
   * do CRM; nos detalhes/criação de disparo, Disparos volta para a lista). Sem isso, não faz nada.
   */
  ativoNavega: { type: Boolean, default: false },
  /** Tela que liga o "Sair" pelo id (o painel admin): o item sai com esse id e sem onclick. */
  logoutId: { type: String, default: null },
});

const BACK = '__HUB_BACK_URL__';

const itens = [
  { id: 'dashboard', texto: 'Dashboard', simbolo: 'analytics' },
  { id: 'chat', texto: 'Chat', simbolo: 'chat' },
  { id: 'agentes-ia', texto: 'Agentes IA', simbolo: 'network_intel_node' },
  { id: 'crm', texto: 'CRM', simbolo: 'view_kanban' },
  { id: 'conexoes', texto: 'Conexões', simbolo: 'qr_code' },
  { id: 'disparos', texto: 'Disparos', simbolo: 'send' },
  { id: 'contatos', texto: 'Contatos', simbolo: 'contacts' },
  { divisor: true },
  { id: 'ajuda', texto: 'Ajuda', simbolo: 'help' },
  { id: 'configuracoes', texto: 'Configurações', engrenagem: true },
];

const onclickDe = (id) => `navigateToPage('${BACK}/${id}')`;
</script>

<template>
        <div class="sidebar" :id="sidebarId || undefined">
            <!-- Botão de fechar para mobile -->
            <button class="mobile-close-btn" id="mobileCloseBtn" onclick="closeMobileMenu()">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <line x1="18" y1="6" x2="6" y2="18"></line>
                    <line x1="6" y1="6" x2="18" y2="18"></line>
                </svg>
            </button>

            <div class="sidebar-header">
                <a href="#" class="sidebar-logo-link" onclick="return false;">
                    <img class="sidebar-logo-img sidebar-logo-favicon" src="__HUB_FAVICON_URL__" alt="__HUB_NOME__">
                    <img class="sidebar-logo-img sidebar-logo-full" src="__HUB_LOGO_URL__" alt="__HUB_NOME__" onerror="this.onerror=null;this.src='__HUB_FAVICON_URL__'">
                </a>
            </div>
            <nav class="sidebar-menu">
                <template v-for="item in itens" :key="item.id || 'divisor'">
                <div v-if="item.divisor" class="sidebar-nav-divider"></div>
                <a v-else href="#" :class="['menu-item', { active: item.id === ativo }]" :data-menu-id="item.id" :onclick="item.id === ativo && !ativoNavega ? undefined : onclickDe(item.id)">
                    <span class="menu-icon">
                        <svg v-if="item.engrenagem" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <circle cx="12" cy="12" r="3"></circle>
                            <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1 1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"></path>
                        </svg>
                        <span v-else class="material-symbols-rounded" aria-hidden="true">{{ item.simbolo }}</span>
                    </span>
                    <span class="menu-text">{{ item.texto }}</span>
                </a>
                </template>
                <!-- No próprio painel admin o item fica ativo e sempre visível; nas outras telas aparece só para o super admin. -->
                <a v-if="ativo === 'adminpannel'" href="#" class="menu-item menu-item-admin active">
                    <span class="menu-icon">
                        <span class="material-symbols-rounded" aria-hidden="true">admin_panel_settings</span>
                    </span>
                    <span class="menu-text">Administração</span>
                    <span class="menu-badge-admin">Admin</span>
                </a>
                <a v-else href="#" id="menu-item-admin" class="menu-item menu-item-admin" style="display: none;" onclick="if(typeof navigateToPage==='function'){navigateToPage('__HUB_BACK_URL__/adminpannel');return false;}">
                    <span class="menu-icon">
                        <span class="material-symbols-rounded" aria-hidden="true">admin_panel_settings</span>
                    </span>
                    <span class="menu-text">Administração</span>
                    <span class="menu-badge-admin">Admin</span>
                </a>
            </nav>
            <div class="version-text" id="versaoAtualTexto">Versão atual: __HUB_VERSAO__</div>
            <div class="sidebar-footer">
                <!-- Dark Mode Toggle -->
                <div class="menu-item theme-toggle-item" onclick="event.stopPropagation();">
                    <span class="menu-icon">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <circle cx="12" cy="12" r="5"></circle>
                            <line x1="12" y1="1" x2="12" y2="3"></line>
                            <line x1="12" y1="21" x2="12" y2="23"></line>
                            <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line>
                            <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line>
                            <line x1="1" y1="12" x2="3" y2="12"></line>
                            <line x1="21" y1="12" x2="23" y2="12"></line>
                            <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line>
                            <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>
                        </svg>
                    </span>
                    <span class="menu-text" id="themeToggleText">Modo Escuro</span>
                    <label class="theme-switch">
                        <input type="checkbox" id="darkModeToggle">
                        <span class="slider"></span>
                    </label>
                </div>
                <a href="#" class="menu-item logout-item" :id="logoutId || undefined" :onclick="logoutId ? undefined : 'logout()'">
                    <span class="menu-icon">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path>
                            <polyline points="16,17 21,12 16,7"></polyline>
                            <line x1="21" y1="12" x2="9" y2="12"></line>
                        </svg>
                    </span>
                    <span class="menu-text">Sair</span>
                </a>
            </div>
        </div>
</template>
