import { exporNoWindow } from '@/nucleo/legado.js';
import { verificarMostrarMenuAdmin, normalizeMenuOcultarId, applyMenuOcultarClasses, initMenuOcultar, clearMenuOcultarCache } from '@/nucleo/menu.js';

// Nomes globais do script antigo (usados em onclick="..." e por outros scripts da tela).
exporNoWindow({
    get showToast() { return showToast; }, set showToast(v) { showToast = v; },
    get showSuccess() { return showSuccess; }, set showSuccess(v) { showSuccess = v; },
    get showError() { return showError; }, set showError(v) { showError = v; },
    get showConfirmDialog() { return showConfirmDialog; }, set showConfirmDialog(v) { showConfirmDialog = v; },
    get toggleMobileMenu() { return toggleMobileMenu; }, set toggleMobileMenu(v) { toggleMobileMenu = v; },
    get openMobileMenu() { return openMobileMenu; }, set openMobileMenu(v) { openMobileMenu = v; },
    get closeMobileMenu() { return closeMobileMenu; }, set closeMobileMenu(v) { closeMobileMenu = v; },
    get initMobileMenu() { return initMobileMenu; }, set initMobileMenu(v) { initMobileMenu = v; },
    get verificarMostrarMenuAdmin() { return verificarMostrarMenuAdmin; },
    get normalizeMenuOcultarId() { return normalizeMenuOcultarId; },
    get applyMenuOcultarClasses() { return applyMenuOcultarClasses; },
    get initMenuOcultar() { return initMenuOcultar; },
    get clearMenuOcultarCache() { return clearMenuOcultarCache; },
    get initDarkMode() { return initDarkMode; }, set initDarkMode(v) { initDarkMode = v; },
    get applyTheme() { return applyTheme; }, set applyTheme(v) { applyTheme = v; },
});
// ===== FUNÇÕES DE MENSAGENS DE FEEDBACK =====
function showToast(message, type = 'info') {
    if (typeof statusBloqueado !== 'undefined' && statusBloqueado) return;
    const toastContainer = document.getElementById('toastContainer');
    if (!toastContainer) return;
    const cleanMessage = String(message || '').replace(/^(\u2705|\u274C|\u2139\uFE0F?|\u26A0\uFE0F?)\s*/, '');
    const safeType = type === 'success' || type === 'error' ? type : 'info';
    const toast = document.createElement('div');
    toast.className = 'toast-notification ' + safeType;
    toast.setAttribute('role', safeType === 'error' ? 'alert' : 'status');
    toast.setAttribute('aria-live', safeType === 'error' ? 'assertive' : 'polite');
    const messageSpan = document.createElement('span');
    messageSpan.className = 'toast-message';
    messageSpan.textContent = cleanMessage;
    toast.appendChild(messageSpan);
    toastContainer.appendChild(toast);
    setTimeout(() => {
        toast.classList.add('show');
    }, 100);
    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => {
            if (toast.parentNode) toast.parentNode.removeChild(toast);
        }, 300);
    }, 5000);
}

function showSuccess(message) {
    showToast(message, 'success');
}

function showError(message) {
    // Nao exibir toast se o status estiver bloqueado (ja foi redirecionado)
    if (statusBloqueado) {
        return;
    }
    showToast(message, 'error');
}

function showConfirmDialog(message) {
    return new Promise((resolve) => {
        const overlay = document.createElement('div');
        overlay.style.cssText = 'position:fixed;inset:0;background:rgba(15,23,42,.55);display:flex;align-items:center;justify-content:center;z-index:100000;padding:16px;';
        const box = document.createElement('div');
        box.style.cssText = 'width:100%;max-width:460px;background:#fff;border-radius:16px;padding:20px;box-shadow:0 20px 45px rgba(2,6,23,.3);';
        box.innerHTML = `
            <h3 style="margin:0 0 10px 0;font-size:18px;font-weight:700;color:#0f172a;">Confirmar ação</h3>
            <p style="margin:0 0 18px 0;font-size:14px;line-height:1.6;color:#334155;">${String(message || '').replace(/</g, '&lt;').replace(/\n/g, '<br>')}</p>
            <div style="display:flex;justify-content:flex-end;gap:10px;">
                <button type="button" data-cancel style="border:1px solid #cbd5e1;background:#fff;color:#334155;padding:10px 14px;border-radius:10px;font-weight:600;cursor:pointer;">Cancelar</button>
                <button type="button" data-confirm style="border:0;background:#dc2626;color:#fff;padding:10px 14px;border-radius:10px;font-weight:600;cursor:pointer;">Confirmar</button>
            </div>
        `;
        overlay.appendChild(box);
        document.body.appendChild(overlay);
        const close = (value) => {
            overlay.remove();
            resolve(value);
        };
        overlay.addEventListener('click', (event) => {
            if (event.target === overlay) close(false);
        });
        box.querySelector('[data-cancel]').addEventListener('click', () => close(false));
        box.querySelector('[data-confirm]').addEventListener('click', () => close(true));
    });
}

// Sidebar: expandir só quando o mouse está na faixa de 70px (throttle — padrao dashboard.html)
(function() {
    var sidebarCollapseTimer = null;
    var SIDEBAR_EDGE = 70;
    var SIDEBAR_EXPANDED_WIDTH = 250;
    var COLLAPSE_DELAY_MS = 120;
    var lastMove = 0;
    var THROTTLE_MS = 80;
    document.addEventListener('mousemove', function(e) {
        if (window.matchMedia('(max-width: 768px)').matches) return;
        var sidebar = document.querySelector('.sidebar');
        if (!sidebar || sidebar.classList.contains('mobile-open')) return;
        var now = Date.now();
        if (now - lastMove < THROTTLE_MS) return;
        lastMove = now;
        var x = e.clientX;
        if (x < SIDEBAR_EDGE) {
            if (sidebarCollapseTimer) { clearTimeout(sidebarCollapseTimer); sidebarCollapseTimer = null; }
            sidebar.classList.add('sidebar-expanded');
        } else if (x > SIDEBAR_EXPANDED_WIDTH) {
            if (sidebarCollapseTimer) return;
            sidebarCollapseTimer = setTimeout(function() {
                sidebar.classList.remove('sidebar-expanded');
                sidebarCollapseTimer = null;
            }, COLLAPSE_DELAY_MS);
        } else {
            if (sidebarCollapseTimer) { clearTimeout(sidebarCollapseTimer); sidebarCollapseTimer = null; }
        }
    }, { passive: true });
})();

// ===== MOBILE MENU FUNCTIONS =====
function toggleMobileMenu() {
    const sidebar = document.querySelector('.sidebar');
    const overlay = document.getElementById('sidebarOverlay');

    if (sidebar.classList.contains('mobile-open')) {
        closeMobileMenu();
    } else {
        openMobileMenu();
    }
}

function openMobileMenu() {
    const sidebar = document.querySelector('.sidebar');
    const overlay = document.getElementById('sidebarOverlay');

    sidebar.classList.add('mobile-open');
    if (overlay) {
        overlay.style.display = '';
        overlay.style.pointerEvents = '';
        overlay.classList.add('active');
    }
    document.body.style.overflow = 'hidden';
    sidebar.style.pointerEvents = 'auto';
}

function closeMobileMenu() {
    const sidebar = document.querySelector('.sidebar');
    const overlay = document.getElementById('sidebarOverlay');

    if (sidebar) {
        sidebar.classList.remove('mobile-open');
        sidebar.style.pointerEvents = '';
    }
    if (overlay) {
        overlay.classList.remove('active');
        overlay.style.display = 'none';
        overlay.style.pointerEvents = 'none';
    }
    document.body.style.overflow = '';
}

function initMobileMenu() {
    var resizeTimer;
    window.addEventListener('resize', function() {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(function() {
            if (window.innerWidth > 768) closeMobileMenu();
        }, 120);
    });

    function handleMenuAction(originalOnclick) {
        if (!originalOnclick) return;
        closeMobileMenu();
        if (originalOnclick.includes('navigateToPage')) {
            var urlMatch = originalOnclick.match(/navigateToPage\('([^']+)'\)/);
            if (urlMatch && urlMatch[1]) window.location.href = urlMatch[1];
        } else if (originalOnclick.includes('window.open')) {
            var openMatch = originalOnclick.match(/window\.open\('([^']+)'/);
            if (openMatch && openMatch[1]) window.open(openMatch[1], '_blank');
        } else if (originalOnclick.includes('logout') && typeof logout === 'function') {
            logout();
        }
    }

    var sidebarEl = document.querySelector('.sidebar');
    if (sidebarEl) {
        sidebarEl.addEventListener('touchend', function(e) {
            if (window.innerWidth > 768) return;
            var item = e.target.closest('.menu-item');
            if (item) {
                e.preventDefault();
                e.stopPropagation();
                handleMenuAction(item.getAttribute('onclick'));
            }
        }, { passive: false });

        sidebarEl.addEventListener('click', function(e) {
            if (window.innerWidth > 768) return;
            var item = e.target.closest('.menu-item');
            if (item) {
                e.preventDefault();
                e.stopPropagation();
                handleMenuAction(item.getAttribute('onclick'));
            }
        }, { capture: true });
    }

    const overlay = document.getElementById('sidebarOverlay');
    if (overlay) {
        overlay.addEventListener('click', function(e) {
            e.stopPropagation();
            closeMobileMenu();
        });
    }
}

// Initialize mobile menu visibility on page load
// verificarMostrarMenuAdmin: web/nucleo/menu.js

// normalizeMenuOcultarId: web/nucleo/menu.js

// applyMenuOcultarClasses: web/nucleo/menu.js

// initMenuOcultar: web/nucleo/menu.js
// clearMenuOcultarCache: web/nucleo/menu.js

document.addEventListener('DOMContentLoaded', function() {
    initMobileMenu();
    initDarkMode();
    initMenuOcultar();
    verificarMostrarMenuAdmin();
});

// ===== DARK MODE / LIGHT MODE =====
function initDarkMode() {
    const darkMode = getCookie('darkMode');
    const isDarkMode = darkMode === 'true';
    applyTheme(isDarkMode);
    const toggle = document.getElementById('darkModeToggle');
    if (toggle) {
        toggle.checked = isDarkMode;
        toggle.addEventListener('change', function() {
            const newMode = this.checked;
            applyTheme(newMode);
            setCookie('darkMode', newMode ? 'true' : 'false', 365);
        });
    }
}

function applyTheme(isDarkMode) {
    const themeText = document.getElementById('themeToggleText');
    if (isDarkMode) {
        document.body.classList.remove('light-mode');
        document.body.classList.add('dark-mode');
        if (themeText) themeText.textContent = 'Modo Escuro';
    } else {
        document.body.classList.remove('dark-mode');
        document.body.classList.add('light-mode');
        if (themeText) themeText.textContent = 'Modo Claro';
    }
    
    // Re-renderizar gráficos quando o tema mudar
    if (typeof criarGraficoStatus === 'function' && dadosDisparo && chartArrayGlobal && chartArrayGlobal.length > 0) {
        requestAnimationFrame(() => {
            requestAnimationFrame(() => {
                const enviados = chartArrayGlobal.filter(msg => normalizeDetailStatus(msg.Status) === 'sent').length;
                const falhas = chartArrayGlobal.filter(msg => normalizeDetailStatus(msg.Status) === 'failed').length;
                const pendentes = chartArrayGlobal.filter(msg => normalizeDetailStatus(msg.Status) === 'pending').length;
                criarGraficoStatus(enviados, falhas, pendentes);
                criarGraficoHorario(chartArrayGlobal);
            });
        });
    }
}
