import { exporNoWindow } from '@/nucleo/legado.js';
import { navigateToPage, verificarMostrarMenuAdmin, normalizeMenuOcultarId, applyMenuOcultarClasses, initMenuOcultar, clearMenuOcultarCache } from '@/nucleo/menu.js';

// Nomes globais do script antigo (usados em onclick="..." e por outros scripts da tela).
exporNoWindow({
    get setCookie() { return setCookie; }, set setCookie(v) { setCookie = v; },
    get getCookie() { return getCookie; }, set getCookie(v) { getCookie = v; },
    get deleteCookie() { return deleteCookie; }, set deleteCookie(v) { deleteCookie = v; },
    get obterUserIdComStatus() { return obterUserIdComStatus; }, set obterUserIdComStatus(v) { obterUserIdComStatus = v; },
    get getSecureUserId() { return getSecureUserId; }, set getSecureUserId(v) { getSecureUserId = v; },
    get logoutAndRedirectAcessoBloqueado() { return logoutAndRedirectAcessoBloqueado; }, set logoutAndRedirectAcessoBloqueado(v) { logoutAndRedirectAcessoBloqueado = v; },
    get carregarVersao() { return carregarVersao; }, set carregarVersao(v) { carregarVersao = v; },
    get checkAuth() { return checkAuth; }, set checkAuth(v) { checkAuth = v; },
    get navigateToPage() { return navigateToPage; },
    get toggleDropdown() { return toggleDropdown; }, set toggleDropdown(v) { toggleDropdown = v; },
    get selectDropdownOption() { return selectDropdownOption; }, set selectDropdownOption(v) { selectDropdownOption = v; },
    get showError() { return showError; }, set showError(v) { showError = v; },
    get showSuccess() { return showSuccess; }, set showSuccess(v) { showSuccess = v; },
    get showConfirmDialog() { return showConfirmDialog; }, set showConfirmDialog(v) { showConfirmDialog = v; },
    get hideLoading() { return hideLoading; }, set hideLoading(v) { hideLoading = v; },
    get showTable() { return showTable; }, set showTable(v) { showTable = v; },
    get showEmptyState() { return showEmptyState; }, set showEmptyState(v) { showEmptyState = v; },
    get hideEmptyState() { return hideEmptyState; }, set hideEmptyState(v) { hideEmptyState = v; },
    get showFilters() { return showFilters; }, set showFilters(v) { showFilters = v; },
    get hideTable() { return hideTable; }, set hideTable(v) { hideTable = v; },
    get setupDemoData() { return setupDemoData; }, set setupDemoData(v) { setupDemoData = v; },
    get carregarDisparos() { return carregarDisparos; }, set carregarDisparos(v) { carregarDisparos = v; },
    get renderDisparos() { return renderDisparos; }, set renderDisparos(v) { renderDisparos = v; },
    get createDisparoRow() { return createDisparoRow; }, set createDisparoRow(v) { createDisparoRow = v; },
    get getStatusClass() { return getStatusClass; }, set getStatusClass(v) { getStatusClass = v; },
    get pausarDisparo() { return pausarDisparo; }, set pausarDisparo(v) { pausarDisparo = v; },
    get excluirDisparo() { return excluirDisparo; }, set excluirDisparo(v) { excluirDisparo = v; },
    get retomarDisparo() { return retomarDisparo; }, set retomarDisparo(v) { retomarDisparo = v; },
    get verDetalhes() { return verDetalhes; }, set verDetalhes(v) { verDetalhes = v; },
    get toggleActionsMenu() { return toggleActionsMenu; }, set toggleActionsMenu(v) { toggleActionsMenu = v; },
    get aplicarFiltros() { return aplicarFiltros; }, set aplicarFiltros(v) { aplicarFiltros = v; },
    get limparFiltros() { return limparFiltros; }, set limparFiltros(v) { limparFiltros = v; },
    get atualizarDisparos() { return atualizarDisparos; }, set atualizarDisparos(v) { atualizarDisparos = v; },
    get setupNavigation() { return setupNavigation; }, set setupNavigation(v) { setupNavigation = v; },
    get setupScrollIndicator() { return setupScrollIndicator; }, set setupScrollIndicator(v) { setupScrollIndicator = v; },
    get setupFiltros() { return setupFiltros; }, set setupFiltros(v) { setupFiltros = v; },
    get logout() { return logout; }, set logout(v) { logout = v; },
    get showToast() { return showToast; }, set showToast(v) { showToast = v; },
    get toggleMobileMenu() { return toggleMobileMenu; }, set toggleMobileMenu(v) { toggleMobileMenu = v; },
    get openMobileMenu() { return openMobileMenu; }, set openMobileMenu(v) { openMobileMenu = v; },
    get closeMobileMenu() { return closeMobileMenu; }, set closeMobileMenu(v) { closeMobileMenu = v; },
    get initMobileMenu() { return initMobileMenu; }, set initMobileMenu(v) { initMobileMenu = v; },
    get verificarMostrarMenuAdmin() { return verificarMostrarMenuAdmin; },
    get normalizeMenuOcultarId() { return normalizeMenuOcultarId; },
    get applyMenuOcultarClasses() { return applyMenuOcultarClasses; },
    get initMenuOcultar() { return initMenuOcultar; },
    get clearMenuOcultarCache() { return clearMenuOcultarCache; },
    get escapeHtmlAjuda() { return escapeHtmlAjuda; }, set escapeHtmlAjuda(v) { escapeHtmlAjuda = v; },
    get categoriaCssAjuda() { return categoriaCssAjuda; }, set categoriaCssAjuda(v) { categoriaCssAjuda = v; },
    get carregarVideosAjuda() { return carregarVideosAjuda; }, set carregarVideosAjuda(v) { carregarVideosAjuda = v; },
    get initDarkMode() { return initDarkMode; }, set initDarkMode(v) { initDarkMode = v; },
    get applyTheme() { return applyTheme; }, set applyTheme(v) { applyTheme = v; },
});
// Variáveis globais
let secureUserId = null;
let disparosList = [];
let disparosOriginais = []; // Para manter os dados originais para filtragem

// 🍪 Funções para gerenciar cookies
function setCookie(name, value, days = 7) {
    const expires = new Date();
    expires.setTime(expires.getTime() + (days * 24 * 60 * 60 * 1000));
    document.cookie = `${name}=${value};expires=${expires.toUTCString()};path=/;SameSite=Strict`;
}

function getCookie(name) {
    const nameEQ = name + "=";
    const ca = document.cookie.split(';');
    for(let i = 0; i < ca.length; i++) {
        let c = ca[i];
        while (c.charAt(0) === ' ') c = c.substring(1, c.length);
        if (c.indexOf(nameEQ) === 0) return c.substring(nameEQ.length, c.length);
    }
    return null;
}

function deleteCookie(name) {
    document.cookie = `${name}=;expires=Thu, 01 Jan 1970 00:00:00 UTC;path=/;`;
}

// Flag global para indicar que o status está bloqueado (evita toasts)
let statusBloqueado = false;
let hasRedirected = false;

// Função padrao para obter contaId e verificar status (padrao dashboard/chat)
async function obterUserIdComStatus() {
    let contaId = null;
    if (window.supabase) {
        try {
            const { data: { user }, error: userError } = await window.supabase.auth.getUser();
            if (!userError && user && user.id) {
                const { data: usuarioData, error: usuarioError } = await window.supabase
                    .from('SAAS_Usuarios')
                    .select('contaId, SAAS_Contas(status)')
                    .eq('auth_user_id', user.id)
                    .single();
                if (!usuarioError && usuarioData && usuarioData.contaId) {
                    const status = usuarioData?.SAAS_Contas?.status;
                    if (status === false) {
                        // Redirecionar imediatamente (nao aguardar)
                        logoutAndRedirectAcessoBloqueado();
                        // Lançar erro especial que será ignorado nos catch blocks
                        throw new Error('STATUS_BLOQUEADO');
                    }
                    contaId = usuarioData.contaId;
                    setCookie('userId', contaId, 7);
                }
            }
        } catch (error) {
            // Se for erro de status bloqueado, re-lançar
            if (error.message === 'STATUS_BLOQUEADO') {
                throw error;
            }
            console.error('Erro ao obter usuário do Supabase:', error);
        }
    }
    if (!contaId) {
        const cookieUserId = getCookie('userId');
        if (cookieUserId && /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(cookieUserId)) {
            contaId = cookieUserId;
        }
    }
    return contaId;
}

function getSecureUserId() {
    const contaId = getCookie('userId');
    if (contaId && /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(contaId)) {
        return contaId;
    }
    return null;
}

function logoutAndRedirectAcessoBloqueado() {
    // Marcar flag imediatamente para evitar toasts
    statusBloqueado = true;
    
    // Limpar dados imediatamente
    document.cookie = 'userId=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;';
    document.cookie = 'idLista=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;';
    document.cookie = 'idConexao=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;';
    document.cookie = 'idDisparo=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;';
    sessionStorage.clear();
    localStorage.clear();
    
    // Redirecionar imediatamente (nao aguardar signOut)
    window.location.replace('__HUB_BACK_URL__/acesso-bloqueado');
    
    // Fazer signOut em background (nao bloqueia o redirecionamento)
    if (window.supabase) {
        window.supabase.auth.signOut().catch(() => {
            // Ignorar erros no signOut
        });
    }
}

async function carregarVersao() {
    // Versão da imagem instalada: o servidor já escreve no HTML (render.js).
}

async function checkAuth() {
    if (hasRedirected) {
        return;
    }
    if (window.supabase) {
        try {
            const { data: { session }, error } = await window.supabase.auth.getSession();
            if (error) {
                console.error('Erro ao verificar sessão:', error);
                return;
            }
            if (!session || !session.access_token) {
                hasRedirected = true;
                window.location.replace('__HUB_BACK_URL__/login');
                return;
            }
        } catch (error) {
            console.error('Erro ao verificar sessão:', error);
            return;
        }
    } else {
        hasRedirected = true;
        window.location.replace('__HUB_BACK_URL__/login');
        return;
    }
}

// navigateToPage: web/nucleo/menu.js

// Funções do dropdown personalizado para filtros
function toggleDropdown(dropdownId) {
    const dropdown = document.getElementById(dropdownId);
    const header = dropdown.querySelector('.dropdown-header');
    const options = dropdown.querySelector('.dropdown-options');
    
    // Fecha outros dropdowns
    document.querySelectorAll('.dropdown-options').forEach(opt => {
        if (opt !== options) {
            opt.classList.remove('show');
            opt.closest('.custom-dropdown').querySelector('.dropdown-header').classList.remove('active');
        }
    });
    
    // Toggle do dropdown atual
    const isOpen = options.classList.contains('show');
    if (isOpen) {
        options.classList.remove('show');
        header.classList.remove('active');
    } else {
        options.classList.add('show');
        header.classList.add('active');
    }
}

function selectDropdownOption(dropdownId, value, text) {
    const dropdown = document.getElementById(dropdownId);
    const header = dropdown.querySelector('.dropdown-header');
    const options = dropdown.querySelector('.dropdown-options');
    const selectedSpan = dropdown.querySelector('.dropdown-selected');
    const hiddenInput = dropdown.querySelector('input[type="hidden"]');
    
    // Atualiza o texto selecionado
    selectedSpan.textContent = text;
    
    // Atualiza o input hidden
    hiddenInput.value = value;
    
    // Remove selecao anterior
    options.querySelectorAll('.dropdown-option').forEach(option => {
        option.classList.remove('selected');
    });
    
    // Adiciona selecao ao item clicado
    const selectedOption = options.querySelector(`[data-value="${value}"]`);
    if (selectedOption) {
        selectedOption.classList.add('selected');
    }
    
    // Fecha o dropdown
    options.classList.remove('show');
    header.classList.remove('active');
    
    // Dispara evento de change para aplicar filtros
    hiddenInput.dispatchEvent(new Event('change'));
    
    // Aplica os filtros se for um filtro
    if (dropdownId === 'tipoFilterDropdown' || dropdownId === 'statusFilterDropdown') {
        aplicarFiltros();
    }
}

// Fecha dropdowns ao clicar fora
document.addEventListener('click', function(event) {
    if (!event.target.closest('.custom-dropdown')) {
        document.querySelectorAll('.dropdown-options').forEach(options => {
            options.classList.remove('show');
            options.closest('.custom-dropdown').querySelector('.dropdown-header').classList.remove('active');
        });
    }
});

// Funções de UI
// showError: declarada de novo mais abaixo (no script antigo já valia a última).

// showSuccess: declarada de novo mais abaixo (no script antigo já valia a última).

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

function hideLoading() {
    document.getElementById('loadingContainer').style.display = 'none';
}

function showTable() {
    document.getElementById('tableContainer').style.display = 'block';
}

function showEmptyState() {
    document.getElementById('emptyState').style.display = 'block';
}

function hideEmptyState() {
    document.getElementById('emptyState').style.display = 'none';
}

function showFilters() {
    document.getElementById('filtersContainer').style.display = 'flex';
}

function hideTable() {
    document.getElementById('tableContainer').style.display = 'none';
}

// Simular dados para demonstração (apenas no ambiente Claude)
function setupDemoData() {
    const isClaudeEnvironment = window.location.hostname.includes('claude.ai') || 
                              window.location.hostname.includes('anthropic') ||
                              window.location.protocol === 'blob:';
                              
    if (isClaudeEnvironment) {
        console.log('Ambiente de demonstração detectado - configurando dados simulados');
        
        // Dados de exemplo válidos (sem objetos vazios)
        const demoDisparos = [
            {
                id: 1,
                data: '2025-06-20T14:30:00Z',
                tipo: 'Individual',
                totalContatos: 150,
                enviados: 150,
                status: 'Finalizado'
            },
            {
                id: 2,
                data: '2025-06-20T10:15:00Z',
                tipo: 'Grupos',
                totalContatos: 50,
                enviados: 32,
                status: 'Em andamento'
            },
            {
                id: 3,
                data: '2025-06-19T16:45:00Z',
                tipo: 'Individual',
                totalContatos: 80,
                enviados: 80,
                status: 'Enviado'
            },
            {
                id: 4,
                data: '2025-06-21T09:00:00Z',
                tipo: 'Grupos',
                totalContatos: 25,
                enviados: 0,
                status: 'Aguardando'
            },
            {
                id: 5,
                data: '2025-06-18T13:20:00Z',
                tipo: 'Individual',
                totalContatos: 200,
                enviados: 45,
                status: 'Pausado'
            }
        ];
        
        return demoDisparos;
    }
    
    return null;
}

// Carregar disparos
async function carregarDisparos() {
    console.log('=== INICIANDO CARREGAMENTO DE DISPAROS ===');
    
    let contaId;
    try {
        contaId = await obterUserIdComStatus();
    } catch (error) {
        if (error.message === 'STATUS_BLOQUEADO') {
            return;
        }
        throw error;
    }
    if (!contaId) {
        console.log('ERRO: UserId nao encontrado');
        hideLoading();
        showError('Sessão inválida. Faça login novamente.');
        return;
    }

    console.log('UserId obtido:', contaId);

    try {
        // Verificar se é ambiente de demo
        const demoData = setupDemoData();
        if (demoData) {
            console.log('=== MODO DEMONSTRAÇÃO ===');
            console.log('Simulando carregamento...');
            
            // Simular delay de loading
            await new Promise(resolve => setTimeout(resolve, 1500));
            
            console.log('Dados de demo carregados:', demoData);
            
            // CRÍTICO: Salvar dados originais IMEDIATAMENTE  
            disparosOriginais = [...demoData];
            
            // Ordenar dados demo por data (mais recente primeiro)
            disparosList = [...demoData].sort((a, b) => {
                const dataA = new Date(a.data);
                const dataB = new Date(b.data);
                return dataB - dataA;
            });
            
            console.log('Dados originais salvos (demo):', disparosOriginais.length, disparosOriginais);
            
            hideLoading();
            
            if (disparosList.length === 0) {
                hideTable();
                showEmptyState();
            } else {
                hideEmptyState();
                showFilters();
                renderDisparos();
                showTable();
                // CONFIGURAR FILTROS APÓS CARREGAR DADOS
                setupFiltros();
            }
            return;
        }
        
        console.log('=== MODO PRODUÇÃO ===');
        console.log('Buscando disparos no Supabase...');
        
        // Busca direta na tabela SAAS_Disparos via Supabase
        const { data: dataDisparos, error: errorDisparos } = await window.supabase
            .from('SAAS_Disparos')
            .select('id, created_at, TipoDisparo, TotalDisparos, MensagensDisparadas, StatusDisparo, contaId')
            .eq('contaId', contaId)
            .order('created_at', { ascending: false });

        if (errorDisparos) {
            throw new Error(errorDisparos.message || 'Erro ao carregar disparos');
        }

        const processedDisparos = Array.isArray(dataDisparos) ? dataDisparos : [];
        console.log('Disparos recebidos do Supabase:', processedDisparos.length);

        // Mapear os campos para o formato esperado
        disparosList = processedDisparos.map(disparo => ({
            id: disparo.id,
            data: disparo.created_at,
            tipo: disparo.TipoDisparo || 'Individual',
            totalContatos: disparo.TotalDisparos || 0,
            enviados: disparo.MensagensDisparadas || 0,
            status: disparo.StatusDisparo || 'Em andamento',
            contaId: disparo.contaId
        }));
        
        console.log('Disparos processados:', disparosList);
        
        hideLoading();
        
        if (disparosList.length === 0) {
            hideTable();
            showEmptyState();
        } else {
            hideEmptyState();
            showFilters();
            renderDisparos();
            showTable();
            // CONFIGURAR FILTROS APÓS CARREGAR DADOS
            setupFiltros();
        }

    } catch (error) {
        // Ignorar erro de status bloqueado (ja foi redirecionado)
        if (error.message === 'STATUS_BLOQUEADO') {
            return;
        }
        console.error('ERRO ao carregar disparos:', error);
        hideLoading();
        showError('Erro ao carregar disparos: ' + error.message);
    }
}

// Renderizar disparos na tabela
function renderDisparos() {
    console.log('=== RENDERIZANDO DISPAROS ===');
    console.log('Disparos para renderizar:', disparosList.length, disparosList);
    
    const tableBody = document.getElementById('disparosTableBody');
    tableBody.innerHTML = '';

    // Validação antes de renderizar
    if (!disparosList || disparosList.length === 0) {
        console.log('Lista de disparos vazia - nao renderizando nada');
        return;
    }

    // Ordenar por data (mais recente primeiro)
    const disparosOrdenados = [...disparosList].sort((a, b) => {
        const dataA = new Date(a.data);
        const dataB = new Date(b.data);
        return dataB - dataA; // Ordem decrescente (mais recente primeiro)
    });

    console.log('Renderizando disparos ordenados por data (mais recente primeiro):', disparosOrdenados.length);

    let linhasRenderizadas = 0;
    disparosOrdenados.forEach((disparo, index) => {
        const row = createDisparoRow(disparo);
        if (row) { // Só adiciona se a linha foi criada com sucesso
            tableBody.appendChild(row);
            linhasRenderizadas++;
        } else {
            console.warn(`Linha ${index} nao foi criada (disparo inválido):`, disparo);
        }
    });
    
    console.log(`Renderização concluída: ${linhasRenderizadas} linhas criadas de ${disparosOrdenados.length} disparos`);
    
    // Se nenhuma linha foi criada, algo está errado
    if (linhasRenderizadas === 0) {
        console.error('ERRO: Nenhuma linha foi renderizada mesmo tendo disparos na lista!');
        console.log('Forçando empty state...');
        document.getElementById('tableContainer').style.display = 'none';
        document.getElementById('emptyState').style.display = 'block';
    }

    // Configurar indicador de scroll após renderizar
    setupScrollIndicator();
}

// Criar linha da tabela
function createDisparoRow(disparo) {
    console.log('Criando linha para disparo:', disparo);
    
    // VALIDAÇÃO CRÍTICA: Verificar se disparo tem dados válidos
    if (!disparo || !disparo.id || disparo.id === 0 || disparo.id === undefined) {
        console.error('ERRO: Tentativa de criar linha com disparo inválido:', disparo);
        return null; // Nao criar linha para dados inválidos
    }
    
    const row = document.createElement('tr');
    
    // Formatar data com validação
    let dataFormatada = 'Data inválida';
    let horaFormatada = '';
    
    try {
        const data = new Date(disparo.data);
        if (!isNaN(data.getTime())) {
            dataFormatada = data.toLocaleDateString('pt-BR', {
                day: '2-digit',
                month: '2-digit',
                year: 'numeric'
            });
            horaFormatada = data.toLocaleTimeString('pt-BR', {
                hour: '2-digit',
                minute: '2-digit'
            });
        }
    } catch (error) {
        console.warn('Erro ao formatar data:', disparo.data, error);
    }

    // Determinar classe do tipo
    const tipo = disparo.tipo || 'Individual';
    const tipoClass = tipo.toLowerCase() === 'individual' ? 'pill-individual' : 'pill-grupos';

    // Calcular progresso com validação
    const total = parseInt(disparo.totalContatos) || 0;
    const enviados = parseInt(disparo.enviados) || 0;
    const progresso = total > 0 ? Math.round((enviados / total) * 100) : 0;

    // Determinar classe do status
    const status = disparo.status || 'Desconhecido';
    const statusClass = getStatusClass(status);

    // Determinar ações disponíveis baseado no status
    let actions = [];
    
    // Sempre incluir "Ver detalhes" como primeira opcao
    actions.push({
        text: 'Ver detalhes',
        action: `verDetalhes(${disparo.id})`,
        class: ''
    });
    
    // Adicionar ações específicas baseado no status
    if (status === 'Aguardando' || status === 'Em andamento') {
        actions.push({
            text: 'Pausar',
            action: `pausarDisparo(${disparo.id})`,
            class: 'warning'
        });
    } else if (status === 'Pausado') {
        actions.push({
            text: 'Retomar',
            action: `retomarDisparo(${disparo.id})`,
            class: 'success'
        });
        actions.push({
            text: 'Excluir',
            action: `excluirDisparo(${disparo.id})`,
            class: 'danger'
        });
    } else if (status === 'Cancelado' || status === 'Finalizado') {
        actions.push({
            text: 'Excluir',
            action: `excluirDisparo(${disparo.id})`,
            class: 'danger'
        });
    }
    
    // Gerar HTML do menu dropdown
    const actionsHtml = actions.map(action => 
        `<button class="actions-item ${action.class}" onclick="${action.action}">${action.text}</button>`
    ).join('');
    
    const acaoHtml = `
        <div class="actions-menu">
            <button class="actions-trigger" onclick="toggleActionsMenu(this)">⋯</button>
            <div class="actions-dropdown">
                ${actionsHtml}
            </div>
        </div>
    `;

    row.innerHTML = `
        <td class="date-cell">
            ${dataFormatada}
            <span class="date-time">${horaFormatada}</span>
        </td>
        <td>
            <span class="pill ${tipoClass}">${tipo}</span>
        </td>
        <td class="count-cell">${total.toLocaleString('pt-BR')}</td>
        <td class="count-cell">${enviados.toLocaleString('pt-BR')}</td>
        <td>
            <div class="progress-container">
                <div class="progress-bar" style="width: ${progresso}%"></div>
            </div>
            <div class="progress-text">${progresso}%</div>
        </td>
        <td>
            <span class="pill ${statusClass}">${status}</span>
        </td>
        <td>
            ${acaoHtml}
        </td>
    `;

    return row;
}

// Determinar classe CSS para o status
function getStatusClass(status) {
    const statusLower = status.toLowerCase();
    
    if (statusLower.includes('aguardando')) return 'pill-em-andamento';
    if (statusLower.includes('andamento')) return 'pill-em-andamento';
    if (statusLower.includes('agendado')) return 'pill-agendado';
    if (statusLower.includes('enviado')) return 'pill-enviado';
    if (statusLower.includes('finalizado') || statusLower.includes('concluído')) return 'pill-finalizado';
    if (statusLower.includes('cancelado')) return 'pill-cancelado';
    if (statusLower.includes('pausado')) return 'pill-pausado';
    
    return 'pill-em-andamento'; // Default
}

// Pausar disparo
async function pausarDisparo(idDisparo) {
    if (!await showConfirmDialog('Tem certeza que deseja pausar este disparo?')) {
        return;
    }

    let contaId;
    try {
        contaId = await obterUserIdComStatus();
    } catch (error) {
        if (error.message === 'STATUS_BLOQUEADO') {
            return;
        }
        throw error;
    }
    if (!contaId) {
        showError('Sessão inválida. Faça login novamente.');
        return;
    }

    try {
        console.log('Pausando disparo:', idDisparo);
        
        const { error } = await window.supabase.rpc('pause_disparo', {
            p_disparo_id: idDisparo,
            p_user_id: contaId
        });

        if (error) {
            throw new Error(error.message || 'Erro ao pausar disparo');
        }

        showSuccess('Disparo pausado com sucesso!');
        
        // Atualizar o status localmente nos dados originais e na lista atual
        disparosOriginais = disparosOriginais.map(disparo => 
            disparo.id === idDisparo ? { ...disparo, status: 'Pausado' } : disparo
        );
        
        disparosList = disparosList.map(disparo => 
            disparo.id === idDisparo ? { ...disparo, status: 'Pausado' } : disparo
        );
        
        console.log('Status atualizado localmente para Pausado');
        
        // Re-renderizar a tabela para mostrar as mudanças
        renderDisparos();

    } catch (error) {
        // Ignorar erro de status bloqueado (ja foi redirecionado)
        if (error.message === 'STATUS_BLOQUEADO') {
            return;
        }
        console.error('Erro ao pausar disparo:', error);
        showError('Erro ao pausar disparo: ' + error.message);
    }
}

// Excluir disparo
async function excluirDisparo(idDisparo) {
    if (!await showConfirmDialog('Tem certeza que deseja excluir este disparo? Esta ação nao pode ser desfeita.')) {
        return;
    }

    let contaId;
    try {
        contaId = await obterUserIdComStatus();
    } catch (error) {
        if (error.message === 'STATUS_BLOQUEADO') {
            return;
        }
        throw error;
    }
    if (!contaId) {
        showError('Sessão inválida. Faça login novamente.');
        return;
    }

    try {
        console.log('Excluindo disparo:', idDisparo);
        
        const { error } = await window.supabase.rpc('delete_disparo', {
            p_disparo_id: idDisparo,
            p_user_id: contaId
        });

        if (error) {
            throw new Error(error.message || 'Erro ao excluir disparo');
        }

        showSuccess('Disparo excluído com sucesso!');
        
        // Remover o disparo dos dados originais e da lista atual
        disparosOriginais = disparosOriginais.filter(disparo => disparo.id !== idDisparo);
        disparosList = disparosList.filter(disparo => disparo.id !== idDisparo);
        
        console.log('Disparo removido localmente');
        
        // Re-renderizar a tabela para mostrar as mudanças
        renderDisparos();

    } catch (error) {
        // Ignorar erro de status bloqueado (ja foi redirecionado)
        if (error.message === 'STATUS_BLOQUEADO') {
            return;
        }
        console.error('Erro ao excluir disparo:', error);
        showError('Erro ao excluir disparo: ' + error.message);
    }
}

// Retomar disparo
async function retomarDisparo(idDisparo) {
    if (!await showConfirmDialog('Tem certeza que deseja retomar este disparo?')) {
        return;
    }

    let contaId;
    try {
        contaId = await obterUserIdComStatus();
    } catch (error) {
        if (error.message === 'STATUS_BLOQUEADO') {
            return;
        }
        throw error;
    }
    if (!contaId) {
        showError('Sessão inválida. Faça login novamente.');
        return;
    }

    try {
        console.log('Retomando disparo:', idDisparo);
        
        const { error } = await window.supabase.rpc('resume_disparo', {
            p_disparo_id: idDisparo,
            p_user_id: contaId
        });

        if (error) {
            throw new Error(error.message || 'Erro ao retomar disparo');
        }

        showSuccess('Disparo retomado com sucesso!');
        
        // Atualizar o status localmente nos dados originais e na lista atual
        disparosOriginais = disparosOriginais.map(disparo => 
            disparo.id === idDisparo ? { ...disparo, status: 'Em andamento' } : disparo
        );
        
        disparosList = disparosList.map(disparo => 
            disparo.id === idDisparo ? { ...disparo, status: 'Em andamento' } : disparo
        );
        
        console.log('Status atualizado localmente para Em andamento');
        
        // Re-renderizar a tabela para mostrar as mudanças
        renderDisparos();

    } catch (error) {
        // Ignorar erro de status bloqueado (ja foi redirecionado)
        if (error.message === 'STATUS_BLOQUEADO') {
            return;
        }
        console.error('Erro ao retomar disparo:', error);
        showError('Erro ao retomar disparo: ' + error.message);
    }
}

// Ver detalhes do disparo
function verDetalhes(idDisparo) {
    console.log('Ver detalhes do disparo:', idDisparo);
    
    // Redirecionar para pagina de detalhes com id na URL
    window.location.href = '__HUB_BACK_URL__/detalhes-disparo?id=' + idDisparo;
}

// Toggle menu de ações
function toggleActionsMenu(trigger) {
    // Fechar todos os outros menus primeiro
    const allDropdowns = document.querySelectorAll('.actions-dropdown');
    allDropdowns.forEach(dropdown => {
        if (dropdown !== trigger.nextElementSibling) {
            dropdown.classList.remove('show');
        }
    });
    
    // Toggle do menu atual
    const dropdown = trigger.nextElementSibling;
    dropdown.classList.toggle('show');
}

// Fechar menus quando clicar fora
document.addEventListener('click', function(event) {
    if (!event.target.closest('.actions-menu')) {
        const allDropdowns = document.querySelectorAll('.actions-dropdown');
        allDropdowns.forEach(dropdown => {
            dropdown.classList.remove('show');
        });
    }
});

// Aplicar filtros
function aplicarFiltros() {
    console.log('=== APLICANDO FILTROS - INÍCIO ===');
    console.log('Função aplicarFiltros foi chamada!');
    
    // VERIFICAÇÃO CRÍTICA: Se nao há dados originais, nao pode filtrar
    if (!disparosOriginais || disparosOriginais.length === 0) {
        console.error('ERRO: Nao há dados originais para filtrar!');
        console.log('disparosOriginais:', disparosOriginais);
        console.log('disparosList length:', disparosList ? disparosList.length : 'undefined');
        
        if (disparosList && disparosList.length > 0) {
            console.log('Usando disparosList como backup...');
            disparosOriginais = [...disparosList];
            console.log('Backup realizado. Dados originais agora:', disparosOriginais.length);
        } else {
            console.error('ERRO CRÍTICO: Nem disparosList nem disparosOriginais têm dados!');
            return;
        }
    }

    const filtroTipo = document.getElementById('filtroTipo').value;
    const filtroStatus = document.getElementById('filtroStatus').value;

    console.log('Valores dos filtros:', {
        tipo: filtroTipo,
        status: filtroStatus
    });
    console.log('Dados originais para filtrar:', disparosOriginais.length);

    // Sempre começar com uma cópia limpa dos dados originais
    let disparosFiltrados = [...disparosOriginais];
    console.log('Cópia inicial criada:', disparosFiltrados.length);

    // Filtrar por tipo se selecionado
    if (filtroTipo && filtroTipo !== '') {
        console.log('Aplicando filtro de tipo:', filtroTipo);
        const antesLength = disparosFiltrados.length;
        disparosFiltrados = disparosFiltrados.filter(disparo => {
            const match = disparo.tipo === filtroTipo;
            if (match) console.log(`✓ Mantendo: ${disparo.tipo}`);
            return match;
        });
        console.log(`Filtro tipo: ${antesLength} → ${disparosFiltrados.length}`);
    }

    // Filtrar por status se selecionado
    if (filtroStatus && filtroStatus !== '') {
        console.log('Aplicando filtro de status:', filtroStatus);
        const antesLength = disparosFiltrados.length;
        disparosFiltrados = disparosFiltrados.filter(disparo => {
            const match = disparo.status === filtroStatus;
            if (match) console.log(`✓ Mantendo: ${disparo.status}`);
            return match;
        });
        console.log(`Filtro status: ${antesLength} → ${disparosFiltrados.length}`);
    }

    console.log('Resultado final dos filtros:', disparosFiltrados.length);

    // Atualizar a lista de exibição
    disparosList = disparosFiltrados;
    console.log('disparosList atualizado');
    
    // Renderizar a tabela
    console.log('Chamando renderDisparos...');
    renderDisparos();

    // Controlar visibilidade da tabela e empty state
    const tableContainer = document.getElementById('tableContainer');
    const emptyState = document.getElementById('emptyState');
    
    if (disparosList.length === 0) {
        console.log('Nenhum resultado - mostrando empty state');
        tableContainer.style.display = 'none';
        emptyState.style.display = 'block';
    } else {
        console.log('Resultados encontrados - mostrando tabela');
        emptyState.style.display = 'none';
        tableContainer.style.display = 'block';
    }
    
    console.log('=== APLICANDO FILTROS - FIM ===');
}

// Limpar filtros
function limparFiltros() {
    console.log('=== LIMPANDO FILTROS ===');
    console.log('Dados originais antes de limpar:', disparosOriginais.length);
    
    // Limpar os dropdowns customizados
    const tipoDropdown = document.getElementById('tipoFilterDropdown');
    const statusDropdown = document.getElementById('statusFilterDropdown');
    
    if (tipoDropdown) {
        const selectedSpan = tipoDropdown.querySelector('.dropdown-selected');
        const hiddenInput = tipoDropdown.querySelector('input[type="hidden"]');
        const options = tipoDropdown.querySelector('.dropdown-options');
        const header = tipoDropdown.querySelector('.dropdown-header');
        
        selectedSpan.textContent = 'Todos os tipos';
        hiddenInput.value = '';
        options.classList.remove('show');
        header.classList.remove('active');
        
        // Remove selecao das opcoes
        options.querySelectorAll('.dropdown-option').forEach(option => {
            option.classList.remove('selected');
        });
    }
    
    if (statusDropdown) {
        const selectedSpan = statusDropdown.querySelector('.dropdown-selected');
        const hiddenInput = statusDropdown.querySelector('input[type="hidden"]');
        const options = statusDropdown.querySelector('.dropdown-options');
        const header = statusDropdown.querySelector('.dropdown-header');
        
        selectedSpan.textContent = 'Todos os status';
        hiddenInput.value = '';
        options.classList.remove('show');
        header.classList.remove('active');
        
        // Remove selecao das opcoes
        options.querySelectorAll('.dropdown-option').forEach(option => {
            option.classList.remove('selected');
        });
    }
    
    // Restaurar todos os dados originais
    disparosList = [...disparosOriginais];
    console.log('Dados restaurados:', disparosList.length, disparosList);
    
    // Renderizar tudo novamente
    renderDisparos();
    
    // Mostrar a tabela
    const tableContainer = document.getElementById('tableContainer');
    const emptyState = document.getElementById('emptyState');
    
    if (disparosList.length === 0) {
        console.log('Nenhum dado original - mostrando empty state');
        tableContainer.style.display = 'none';
        emptyState.style.display = 'block';
    } else {
        console.log('Dados restaurados - mostrando tabela');
        emptyState.style.display = 'none';
        tableContainer.style.display = 'block';
    }
}

// Atualizar dados
async function atualizarDisparos() {
    const btnAtualizar = document.getElementById('btnAtualizar');
    btnAtualizar.disabled = true;
    btnAtualizar.innerHTML = '<span><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="23,4 23,10 17,10"></polyline><polyline points="1,20 1,14 7,14"></polyline><path d="M20.49 9A9 9 0 0 0 5.64 5.64L1 10m22 4l-4.64 4.36A9 9 0 0 1 3.51 15"></path></svg></span> Atualizando...';

    try {
        // Limpar filtros antes de atualizar
        limparFiltros();
        
        await carregarDisparos();
        showSuccess('Dados atualizados com sucesso!');
    } catch (error) {
        showError('Erro ao atualizar dados: ' + error.message);
    } finally {
        btnAtualizar.disabled = false;
        btnAtualizar.innerHTML = '<span><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="23,4 23,10 17,10"></polyline><polyline points="1,20 1,14 7,14"></polyline><path d="M20.49 9A9 9 0 0 0 5.64 5.64L1 10m22 4l-4.64 4.36A9 9 0 0 1 3.51 15"></path></svg></span> Atualizar';
    }
}

// Event listeners para botões
function setupNavigation() {
    // Event listener para botao atualizar
    const btnAtualizar = document.getElementById('btnAtualizar');
    if (btnAtualizar) {
        btnAtualizar.addEventListener('click', atualizarDisparos);
    }
}

// Configurar indicador de scroll horizontal
function setupScrollIndicator() {
    const tableContainer = document.getElementById('tableContainer');
    const scrollIndicator = document.getElementById('scrollIndicator');
    
    if (!tableContainer || !scrollIndicator) return;
    
    // Só mostrar em mobile
    if (window.innerWidth > 768) {
        scrollIndicator.style.display = 'none';
        return;
    }
    
    // Verificar se há scroll horizontal disponível
    const hasHorizontalScroll = tableContainer.scrollWidth > tableContainer.clientWidth;
    
    if (hasHorizontalScroll) {
        scrollIndicator.style.display = 'flex';
        
        // Esconder após 3 segundos ou quando o usuário começar a fazer scroll
        const hideTimer = setTimeout(() => {
            scrollIndicator.style.opacity = '0';
            setTimeout(() => {
                scrollIndicator.style.display = 'none';
            }, 300);
        }, 3000);
        
        // Esconder quando o usuário fizer scroll
        const hideOnScroll = () => {
            clearTimeout(hideTimer);
            scrollIndicator.style.opacity = '0';
            setTimeout(() => {
                scrollIndicator.style.display = 'none';
            }, 300);
            tableContainer.removeEventListener('scroll', hideOnScroll);
        };
        
        tableContainer.addEventListener('scroll', hideOnScroll, { once: true });
    } else {
        scrollIndicator.style.display = 'none';
    }
}

// Configurar filtros (chamado APÓS carregar dados)
function setupFiltros() {
    console.log('=== CONFIGURANDO FILTROS ===');
    console.log('Dados originais disponíveis para filtros:', disparosOriginais.length);
    
    // Event listeners para filtros com bind direto
    const filtroTipo = document.getElementById('filtroTipo');
    const filtroStatus = document.getElementById('filtroStatus');
    const btnLimparFiltros = document.getElementById('btnLimparFiltros');

    console.log('Elementos encontrados:', {
        filtroTipo: !!filtroTipo,
        filtroStatus: !!filtroStatus,
        btnLimparFiltros: !!btnLimparFiltros
    });

    if (filtroTipo) {
        filtroTipo.onchange = function() {
            console.log('EVENTO: Filtro tipo mudou para:', this.value);
            console.log('Dados originais no momento:', disparosOriginais.length);
            aplicarFiltros();
        };
        console.log('Event listener adicionado ao filtroTipo');
    }

    if (filtroStatus) {
        filtroStatus.onchange = function() {
            console.log('EVENTO: Filtro status mudou para:', this.value);
            console.log('Dados originais no momento:', disparosOriginais.length);
            aplicarFiltros();
        };
        console.log('Event listener adicionado ao filtroStatus');
    }

    if (btnLimparFiltros) {
        btnLimparFiltros.onclick = function() {
            console.log('EVENTO: Botao limpar clicado');
            console.log('Dados originais no momento:', disparosOriginais.length);
            limparFiltros();
        };
        console.log('Event listener adicionado ao btnLimparFiltros');
    }

    // Garantir que todos os dropdowns comecem fechados
    document.querySelectorAll('.dropdown-options').forEach(options => {
        options.classList.remove('show');
    });
    document.querySelectorAll('.dropdown-header').forEach(header => {
        header.classList.remove('active');
    });

    console.log('=== FILTROS CONFIGURADOS ===');
}

// Inicialização
// Função de logout
async function logout() {
    console.log('🚪 Iniciando logout...');
    
    try {
        // Fazer logout do Supabase Auth
        if (window.supabase) {
            const { error } = await window.supabase.auth.signOut();
            if (error) {
                console.error('Erro ao fazer logout do Supabase:', error);
            } else {
                console.log('✅ Logout do Supabase realizado com sucesso');
            }
        }
    } catch (error) {
        console.error('Erro ao fazer logout:', error);
    }
    
    // Limpar todos os cookies
    document.cookie = 'userId=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;';
    document.cookie = 'idLista=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;';
    document.cookie = 'idConexao=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;';
    document.cookie = 'idDisparo=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;';
    if (typeof clearMenuOcultarCache === 'function') clearMenuOcultarCache();
    
    // Limpar sessionStorage e localStorage
    sessionStorage.clear();
    localStorage.clear();
    
    console.log('🧹 Cookies, sessionStorage e localStorage limpos');
    console.log('🔄 Redirecionando para login...');
    
    // Redirecionar para pagina de login
    window.location.href = '__HUB_BACK_URL__/login';
}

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

(function() {
    var sidebarCollapseTimer = null;
    var SIDEBAR_EDGE = 70;
    var SIDEBAR_EXPANDED_WIDTH = 250;
    var COLLAPSE_DELAY_MS = 120;
    var lastMove = 0;
    var THROTTLE_MS = 80;
    function onMouseMove(e) {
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
    }
    document.addEventListener('mousemove', onMouseMove, { passive: true });
})();

function toggleMobileMenu() {
    const sidebar = document.querySelector('.sidebar');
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
    overlay.classList.add('active');
    overlay.style.display = '';
    overlay.style.pointerEvents = '';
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

    var overlay = document.getElementById('sidebarOverlay');
    if (overlay) {
        overlay.addEventListener('click', function(e) {
            e.stopPropagation();
            const sidebar = document.querySelector('.sidebar');
            if (sidebar) {
                sidebar.classList.remove('mobile-open');
                sidebar.style.pointerEvents = '';
            }
            overlay.classList.remove('active');
            overlay.style.display = 'none';
            overlay.style.pointerEvents = 'none';
            document.body.style.overflow = '';
        });
    }
}

// verificarMostrarMenuAdmin: web/nucleo/menu.js

// normalizeMenuOcultarId: web/nucleo/menu.js

// applyMenuOcultarClasses: web/nucleo/menu.js

// initMenuOcultar: web/nucleo/menu.js
// clearMenuOcultarCache: web/nucleo/menu.js

function escapeHtmlAjuda(str) {
    return String(str ?? '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}

function categoriaCssAjuda(categoriaCss) {
    const map = {
        config: 'tutorial-category-config',
        ia: 'tutorial-category-ia',
        disparos: 'tutorial-category-disparos',
        crm: 'tutorial-category-crm',
        chat: 'tutorial-category-chat'
    };
    return map[categoriaCss] || 'tutorial-category-config';
}

async function carregarVideosAjuda() {
    const grid = document.getElementById('tutoriais-grid');
    if (!grid || !window.supabase) return;

    try {
        const { data, error } = await window.supabase
            .from('SAAS_VideosAjuda')
            .select('titulo, descricao, categoria, categoriaCss, urlVideo, ordem')
            .eq('ativo', true)
            .order('ordem', { ascending: true });

        if (error) throw error;

        if (!data || data.length === 0) {
            grid.innerHTML = '<p class="tutorial-description" style="grid-column: 1 / -1;">Nenhum tutorial disponível no momento.</p>';
            return;
        }

        grid.innerHTML = data.map((video) => {
            const titulo = escapeHtmlAjuda(video.titulo);
            const descricao = escapeHtmlAjuda(video.descricao || '');
            const categoria = escapeHtmlAjuda(video.categoria || '');
            const url = escapeHtmlAjuda(video.urlVideo || '');
            const catClass = categoriaCssAjuda(video.categoriaCss);
            return `
        <div class="tutorial-card">
            <div class="video-placeholder">
                <iframe src="${url}" title="${titulo}" allowfullscreen loading="lazy"></iframe>
            </div>
            <div class="tutorial-card-content">
                <span class="tutorial-category ${catClass}">${categoria}</span>
                <h3 class="tutorial-title">${titulo}</h3>
                <p class="tutorial-description">${descricao}</p>
            </div>
        </div>`;
        }).join('');
    } catch (e) {
        console.error('Erro ao carregar vídeos da ajuda:', e);
        grid.innerHTML = '<p class="tutorial-description" style="grid-column: 1 / -1;">Não foi possível carregar os tutoriais.</p>';
    }
}

document.addEventListener('DOMContentLoaded', async function() {
    await checkAuth();
    await carregarVersao();
    verificarMostrarMenuAdmin();
    initMenuOcultar();
    initMobileMenu();
    initDarkMode();
    await carregarVideosAjuda();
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
}
