import { exporNoWindow, documentoCarregando, documentoCarregado } from '@/nucleo/legado.js';
import { navigateToPage, verificarMostrarMenuAdmin, normalizeMenuOcultarId, applyMenuOcultarClasses, initMenuOcultar, clearMenuOcultarCache } from '@/nucleo/menu.js';
import { getCookie, setCookie } from '@/nucleo/cookies.js';

// Nomes globais do script antigo (usados em onclick="..." e por outros scripts da tela).
exporNoWindow({
    get getCookie() { return getCookie; },
    get setCookie() { return setCookie; },
    get getSecureUserId() { return getSecureUserId; }, set getSecureUserId(v) { getSecureUserId = v; },
    get carregarVersao() { return carregarVersao; }, set carregarVersao(v) { carregarVersao = v; },
    get checkAuth() { return checkAuth; }, set checkAuth(v) { checkAuth = v; },
    get navigateToPage() { return navigateToPage; },
    get verificarMostrarMenuAdmin() { return verificarMostrarMenuAdmin; },
    get normalizeMenuOcultarId() { return normalizeMenuOcultarId; },
    get applyMenuOcultarClasses() { return applyMenuOcultarClasses; },
    get initMenuOcultar() { return initMenuOcultar; },
    get clearMenuOcultarCache() { return clearMenuOcultarCache; },
    get showError() { return showError; }, set showError(v) { showError = v; },
    get showSuccess() { return showSuccess; }, set showSuccess(v) { showSuccess = v; },
    get hideLoading() { return hideLoading; }, set hideLoading(v) { hideLoading = v; },
    get showDashboard() { return showDashboard; }, set showDashboard(v) { showDashboard = v; },
    get getMockDashboardData() { return getMockDashboardData; }, set getMockDashboardData(v) { getMockDashboardData = v; },
    get generateDemoData() { return generateDemoData; }, set generateDemoData(v) { generateDemoData = v; },
    get verificarStatusConexao() { return verificarStatusConexao; }, set verificarStatusConexao(v) { verificarStatusConexao = v; },
    get processarDadosAPI() { return processarDadosAPI; }, set processarDadosAPI(v) { processarDadosAPI = v; },
    get preencherSelectQuadrosCRM() { return preencherSelectQuadrosCRM; }, set preencherSelectQuadrosCRM(v) { preencherSelectQuadrosCRM = v; },
    get getDashboardPeriodIso() { return getDashboardPeriodIso; }, set getDashboardPeriodIso(v) { getDashboardPeriodIso = v; },
    get parseDashboardDateOnly() { return parseDashboardDateOnly; }, set parseDashboardDateOnly(v) { parseDashboardDateOnly = v; },
    get formatDashboardDateKey() { return formatDashboardDateKey; }, set formatDashboardDateKey(v) { formatDashboardDateKey = v; },
    get formatDashboardDateLabel() { return formatDashboardDateLabel; }, set formatDashboardDateLabel(v) { formatDashboardDateLabel = v; },
    get getDashboardDateRangeYmd() { return getDashboardDateRangeYmd; }, set getDashboardDateRangeYmd(v) { getDashboardDateRangeYmd = v; },
    get preencherPorDiaPeriodoDashboard() { return preencherPorDiaPeriodoDashboard; }, set preencherPorDiaPeriodoDashboard(v) { preencherPorDiaPeriodoDashboard = v; },
    get normalizeDashboardPayload() { return normalizeDashboardPayload; }, set normalizeDashboardPayload(v) { normalizeDashboardPayload = v; },
    get enriquecerMetricasDashboard() { return enriquecerMetricasDashboard; }, set enriquecerMetricasDashboard(v) { enriquecerMetricasDashboard = v; },
    get formatarMoedaDashboard() { return formatarMoedaDashboard; }, set formatarMoedaDashboard(v) { formatarMoedaDashboard = v; },
    get carregarOpcoesFiltros() { return carregarOpcoesFiltros; }, set carregarOpcoesFiltros(v) { carregarOpcoesFiltros = v; },
    get dashboardUserId() { return dashboardUserId; }, set dashboardUserId(v) { dashboardUserId = v; },
    get recarregarApenasCRM() { return recarregarApenasCRM; }, set recarregarApenasCRM(v) { recarregarApenasCRM = v; },
    get recarregarApenasVendas() { return recarregarApenasVendas; }, set recarregarApenasVendas(v) { recarregarApenasVendas = v; },
    get recarregarApenasAgendamentos() { return recarregarApenasAgendamentos; }, set recarregarApenasAgendamentos(v) { recarregarApenasAgendamentos = v; },
    get carregarDashboard() { return carregarDashboard; }, set carregarDashboard(v) { carregarDashboard = v; },
    get renderDashboard() { return renderDashboard; }, set renderDashboard(v) { renderDashboard = v; },
    get renderFunnelStrip() { return renderFunnelStrip; }, set renderFunnelStrip(v) { renderFunnelStrip = v; },
    get renderBlocoVendas() { return renderBlocoVendas; }, set renderBlocoVendas(v) { renderBlocoVendas = v; },
    get renderBlocoAgendamentos() { return renderBlocoAgendamentos; }, set renderBlocoAgendamentos(v) { renderBlocoAgendamentos = v; },
    get renderPerformanceAtendentes() { return renderPerformanceAtendentes; }, set renderPerformanceAtendentes(v) { renderPerformanceAtendentes = v; },
    get escapeHtml() { return escapeHtml; }, set escapeHtml(v) { escapeHtml = v; },
    get setEl() { return setEl; }, set setEl(v) { setEl = v; },
    get renderFunnelVisual() { return renderFunnelVisual; }, set renderFunnelVisual(v) { renderFunnelVisual = v; },
    get updateChangeIndicator() { return updateChangeIndicator; }, set updateChangeIndicator(v) { updateChangeIndicator = v; },
    get getChartOptions() { return getChartOptions; }, set getChartOptions(v) { getChartOptions = v; },
    get scheduleDashboardChartsRender() { return scheduleDashboardChartsRender; }, set scheduleDashboardChartsRender(v) { scheduleDashboardChartsRender = v; },
    get fallbackPorDiaSeVazio() { return fallbackPorDiaSeVazio; }, set fallbackPorDiaSeVazio(v) { fallbackPorDiaSeVazio = v; },
    get chartWrapReady() { return chartWrapReady; }, set chartWrapReady(v) { chartWrapReady = v; },
    get renderChartContatos() { return renderChartContatos; }, set renderChartContatos(v) { renderChartContatos = v; },
    get renderChartConversas() { return renderChartConversas; }, set renderChartConversas(v) { renderChartConversas = v; },
    get renderChartVendas() { return renderChartVendas; }, set renderChartVendas(v) { renderChartVendas = v; },
    get renderChartAgendamentos() { return renderChartAgendamentos; }, set renderChartAgendamentos(v) { renderChartAgendamentos = v; },
    get renderChartDisparos() { return renderChartDisparos; }, set renderChartDisparos(v) { renderChartDisparos = v; },
    get updateDateRangeLabel() { return updateDateRangeLabel; }, set updateDateRangeLabel(v) { updateDateRangeLabel = v; },
    get ymdLocal() { return ymdLocal; }, set ymdLocal(v) { ymdLocal = v; },
    get aplicarPeriodoPadraoDias() { return aplicarPeriodoPadraoDias; }, set aplicarPeriodoPadraoDias(v) { aplicarPeriodoPadraoDias = v; },
    get syncDateRangePresetButtons() { return syncDateRangePresetButtons; }, set syncDateRangePresetButtons(v) { syncDateRangePresetButtons = v; },
    get clearDateRangePresetButtons() { return clearDateRangePresetButtons; }, set clearDateRangePresetButtons(v) { clearDateRangePresetButtons = v; },
    get abrirCalendarioCampo() { return abrirCalendarioCampo; }, set abrirCalendarioCampo(v) { abrirCalendarioCampo = v; },
    get setupDateRangeCalendarButtons() { return setupDateRangeCalendarButtons; }, set setupDateRangeCalendarButtons(v) { setupDateRangeCalendarButtons = v; },
    get updateCurrentPeriodFromInputs() { return updateCurrentPeriodFromInputs; }, set updateCurrentPeriodFromInputs(v) { updateCurrentPeriodFromInputs = v; },
    get openDateRangePopover() { return openDateRangePopover; }, set openDateRangePopover(v) { openDateRangePopover = v; },
    get closeDateRangePopover() { return closeDateRangePopover; }, set closeDateRangePopover(v) { closeDateRangePopover = v; },
    get toggleDateRangePopover() { return toggleDateRangePopover; }, set toggleDateRangePopover(v) { toggleDateRangePopover = v; },
    get aplicarPeriodoCustomizado() { return aplicarPeriodoCustomizado; }, set aplicarPeriodoCustomizado(v) { aplicarPeriodoCustomizado = v; },
    get setupDateFilters() { return setupDateFilters; }, set setupDateFilters(v) { setupDateFilters = v; },
    get recarregarDashboard() { return recarregarDashboard; }, set recarregarDashboard(v) { recarregarDashboard = v; },
    get atualizarDashboard() { return atualizarDashboard; }, set atualizarDashboard(v) { atualizarDashboard = v; },
    get setupNavigation() { return setupNavigation; }, set setupNavigation(v) { setupNavigation = v; },
    get inicializarPagina() { return inicializarPagina; }, set inicializarPagina(v) { inicializarPagina = v; },
    get logoutAndRedirectAcessoBloqueado() { return logoutAndRedirectAcessoBloqueado; }, set logoutAndRedirectAcessoBloqueado(v) { logoutAndRedirectAcessoBloqueado = v; },
    get logout() { return logout; }, set logout(v) { logout = v; },
    get showToast() { return showToast; }, set showToast(v) { showToast = v; },
    get toggleMobileMenu() { return toggleMobileMenu; }, set toggleMobileMenu(v) { toggleMobileMenu = v; },
    get openMobileMenu() { return openMobileMenu; }, set openMobileMenu(v) { openMobileMenu = v; },
    get closeMobileMenu() { return closeMobileMenu; }, set closeMobileMenu(v) { closeMobileMenu = v; },
    get initMobileMenu() { return initMobileMenu; }, set initMobileMenu(v) { initMobileMenu = v; },
    get initDarkMode() { return initDarkMode; }, set initDarkMode(v) { initDarkMode = v; },
    get applyTheme() { return applyTheme; }, set applyTheme(v) { applyTheme = v; },
});

// Enquanto este código roda, document.readyState é 'loading' (como no <script> do HTML antigo).
documentoCarregando();
// Variáveis globais
let secureUserId = null;
let dashboardData = {};
let chartDisparos = null;
let chartConversas = null;
let chartContatos = null;
let chartVendas = null;
let chartAgendamentos = null;
let currentPeriod = 7; // Padrao: 7 dias
const USE_MOCK_DATA = false; // true = dados fictícios; false = puxar do Supabase (get_dashboard)

// Função para ler cookies
// getCookie: declarada de novo mais abaixo (no script antigo já valia a última).

// Função para salvar cookies
// setCookie: declarada de novo mais abaixo (no script antigo já valia a última).

// Função para obter contaId de forma segura via cookies (fallback/compatibilidade)
function getSecureUserId() {
    const contaId = getCookie('userId');
    if (contaId && /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(contaId)) {
        console.log('✅ UserId (UUID) obtido dos cookies:', contaId);
        return contaId;
    }
    return null;
}

// Flag para evitar múltiplos redirecionamentos
let hasRedirected = false;

async function carregarVersao() {
    // Versão da imagem instalada: o servidor já escreve no HTML (render.js).
}

// Autenticação obrigatória ao carregar a pagina
async function checkAuth() {
    if (hasRedirected) {
        return;
    }
    
    // Verificar sessão do Supabase Auth imediatamente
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
        // Se o Supabase nao estiver disponível, redirecionar
        hasRedirected = true;
        window.location.replace('__HUB_BACK_URL__/login');
        return;
    }
    
    // Também verificar contaId de cookies (compatibilidade)
    // Nao verificar contaId de cookies aqui - será obtido quando necessário em carregarDashboard()
}

// Navegação simplificada (sem parâmetros de autenticação)
// navigateToPage: web/nucleo/menu.js

// verificarMostrarMenuAdmin: web/nucleo/menu.js

// Aplicar ocultação de itens do menu conforme plano da conta (com cache em cookie)
// normalizeMenuOcultarId: web/nucleo/menu.js

// applyMenuOcultarClasses: web/nucleo/menu.js

// initMenuOcultar: web/nucleo/menu.js
// clearMenuOcultarCache: web/nucleo/menu.js

// Verificar autenticação ao carregar a pagina - imediatamente
document.addEventListener('DOMContentLoaded', async function() {
    await checkAuth();
    verificarMostrarMenuAdmin();
    initMenuOcultar();
});

// Funções de UI
// showError: declarada de novo mais abaixo (no script antigo já valia a última).

// showSuccess: declarada de novo mais abaixo (no script antigo já valia a última).

function hideLoading() {
    document.getElementById('loadingContainer').style.display = 'none';
}

function showDashboard() {
    document.getElementById('filtersContainer').style.display = 'flex';
    const heroCards = document.getElementById('dashboardHeroCards');
    if (heroCards) heroCards.style.display = 'grid';
    const topMetrics = document.getElementById('dashboardTopMetrics');
    if (topMetrics) topMetrics.style.display = 'block';
    const content = document.getElementById('dashboardContent');
    if (content) content.style.display = 'block';
}

// Dados fictícios para visualização da dashboard (estrutura completa)
function getMockDashboardData(days) {
    const today = new Date();
    const conversasPorDia = [];
    const disparosPorDia = [];
    let totalConversas = 0;
    let totalDisparos = 0;

    for (let i = days - 1; i >= 0; i--) {
        const date = new Date(today);
        date.setDate(date.getDate() - i);
        const conv = Math.floor(Math.random() * 25) + 15;
        const disp = Math.floor(Math.random() * 120) + 80;
        totalConversas += conv;
        totalDisparos += disp;
        conversasPorDia.push({
            data: date.toISOString().split('T')[0],
            dataFormatada: date.toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit' }),
            total: conv
        });
        disparosPorDia.push({
            data: date.toISOString().split('T')[0],
            dataFormatada: date.toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit' }),
            disparos: disp
        });
    }

    const totalConexoes = 5;
    const conexoesAtivas = 4;

    var contatosPorDiaMock = conversasPorDia.map(function(d) {
        return { data: d.data, dataFormatada: d.dataFormatada, quantidade: Math.max(1, Math.floor(d.total * 0.15)) };
    });
    var totalContatosMock = contatosPorDiaMock.reduce(function(s, i) { return s + (i.quantidade || 0); }, 0);

    return {
        conversas: {
            total: totalConversas,
            respondidasIA: Math.floor(totalConversas * 0.72),
            tempoMedioAbrirMin: 4,
            tempoMedioConclusaoHoras: 2.5,
            emAberto: 156,
            aguardando: 42,
            fechadas: 1086,
            conversasPorDia: conversasPorDia
        },
        contatos: {
            total: totalContatosMock,
            novos: totalContatosMock,
            porDia: contatosPorDiaMock
        },
        crm: {
            etapas: [
                { nome: 'Contato Inicial', quantidade: 120, percentual: 100 },
                { nome: 'Qualificação', quantidade: 78, percentual: 65 },
                { nome: 'Apresentação', quantidade: 50, percentual: 42 },
                { nome: 'Proposta', quantidade: 34, percentual: 28 },
                { nome: 'Fechado', quantidade: 12, percentual: 10 }
            ],
            conversaoTotal: '10%',
            valorFechado: 'R$ 45k'
        },
        vendas: {
            valorTotal: 45000,
            quantidade: 12,
            porDia: conversasPorDia.map(function(d, i) {
                return { data: d.data, dataFormatada: d.dataFormatada, valor: Math.floor(Math.random() * 8000) + 2000, quantidade: Math.floor(Math.random() * 3) + 1 };
            })
        },
        agendamentos: {
            quantidadeTotal: 28,
            porDia: conversasPorDia.map(function(d) {
                return { data: d.data, dataFormatada: d.dataFormatada, quantidade: Math.floor(Math.random() * 6) + 1 };
            })
        },
        disparos: {
            totalDisparos: totalDisparos,
            conexoesAtivas: conexoesAtivas,
            totalConexoes: totalConexoes,
            mediaDisparosPorConexao: totalConexoes > 0 ? Math.round(totalDisparos / totalConexoes) : 0,
            disparosPorDia: disparosPorDia
        }
    };
}

// Gerar dados fictícios para demonstração (compatibilidade com API antiga)
function generateDemoData(days) {
    const mock = getMockDashboardData(days);
    return {
        totalDisparos: mock.disparos.totalDisparos,
        conexoesAtivas: mock.disparos.conexoesAtivas,
        totalConexoes: mock.disparos.totalConexoes,
        mediaDisparosPorConexao: mock.disparos.mediaDisparosPorConexao,
        disparosPorDia: mock.disparos.disparosPorDia,
        estatisticas: {
            changeDisparos: '12.5',
            changeConexoesAtivas: '0',
            changeTotalConexoes: '0',
            changeMediaConexao: '8.2'
        },
        conversas: mock.conversas,
        crm: mock.crm
    };
}

// Verificar status de conexao de uma instância
async function verificarStatusConexao(instanceName, apikey) {
    try {
        const response = await fetch(`__HUB_EVOLUTION_URL__/instance/connectionState/${instanceName}`, {
            method: 'GET',
            headers: {
                'apikey': apikey
            }
        });

        if (!response.ok) {
            console.log(`Erro ao verificar status da instância ${instanceName}:`, response.status);
            return false;
        }

        const data = await response.json();
        console.log(`Status da instância ${instanceName}:`, data);
        
        // Consideramos conectada se o estado é 'open' ou similar
        return data.state === 'open' || data.instance?.state === 'open';
    } catch (error) {
        console.error(`Erro ao verificar conexao ${instanceName}:`, error);
        return false;
    }
}



// Processar dados da API
async function processarDadosAPI(apiData) {
    // Verificar e extrair dados de forma segura
    let dados = {};
    let disparos = [];
    let conexoes = [];
    
    try {
        // Caso 1: Resposta é array com objeto dentro: [{"disparos": [...], "conexoes": [...]}]
        if (Array.isArray(apiData) && apiData.length > 0 && apiData[0]) {
            dados = apiData[0];
        }
        // Caso 2: Resposta é objeto direto: {"disparos": [...], "conexoes": [...]}
        else if (apiData && typeof apiData === 'object' && !Array.isArray(apiData)) {
            dados = apiData;
        }
        // Caso 3: Resposta tem estrutura diferente
        else {
            console.error('Estrutura de resposta nao reconhecida:', apiData);
            throw new Error('Formato de resposta da API nao reconhecido');
        }
        
        // Extrair disparos e conexoes de forma segura
        disparos = dados.disparos || [];
        conexoes = dados.conexoes || [];
        
        if (!Array.isArray(disparos)) {
            console.warn('Disparos nao é array, convertendo:', disparos);
            disparos = [];
        }
        
        if (!Array.isArray(conexoes)) {
            console.warn('Conexoes nao é array, convertendo:', conexoes);
            conexoes = [];
        }
        
        // Filtrar conexoes válidas (nao vazias)
        const conexoesValidas = conexoes.filter(conexao => {
            return conexao && 
                   typeof conexao === 'object' && 
                   Object.keys(conexao).length > 0 &&
                   conexao.Apikey && 
                   conexao.instanceName;
        });
        
        // Usar apenas conexoes válidas
        conexoes = conexoesValidas;
        
        // Filtrar disparos válidos (nao vazios)
        const disparosValidos = disparos.filter(disparo => {
            return disparo && 
                   (typeof disparo === 'string' || 
                    (typeof disparo === 'object' && Object.keys(disparo).length > 0));
        });
        
        // Usar apenas disparos válidos
        disparos = disparosValidos;
        
    } catch (error) {
        console.error('Erro ao processar estrutura da API:', error);
        throw new Error('Erro ao processar dados da API: ' + error.message);
    }

    // Calcular datas do periodo atual
    let hoje = new Date();
    let dataInicial = new Date();
    dataInicial.setDate(hoje.getDate() - currentPeriod);
    

    
    // Ajustar periodo baseado nos dados reais
    if (disparos.length > 0) {
        const primeiroDisparo = new Date(disparos[0]);
        const ultimoDisparo = new Date(disparos[disparos.length - 1]);
        
        // Se os disparos são de 2025, usar o periodo real dos dados
        if (primeiroDisparo.getFullYear() === 2025 || ultimoDisparo.getFullYear() === 2025) {
            // Usar o periodo real dos dados em vez de um periodo fixo
            dataInicial = new Date(primeiroDisparo);
            dataInicial.setDate(dataInicial.getDate() - currentPeriod); // Pegar X dias antes do primeiro disparo
            hoje = new Date(ultimoDisparo);
            hoje.setDate(hoje.getDate() + 1); // Incluir o dia do último disparo
        }
    }

    // Usar todos os disparos disponíveis (ja estao no periodo correto)
    const disparosPeriodo = disparos.filter((disparo, index) => {
        if (!disparo) {
            return false;
        }
        
        // Verificar se disparo é string (timestamp) ou objeto
        let dataDisparo;
        if (typeof disparo === 'string') {
            // Se é string, é o timestamp direto
            dataDisparo = new Date(disparo);
        } else if (disparo && disparo.created_at) {
            // Se é objeto, pegar a propriedade created_at
            dataDisparo = new Date(disparo.created_at);
        } else {
            return false;
        }
        
        // Verificar se a data é válida
        if (isNaN(dataDisparo.getTime())) {
            return false;
        }
        
        return true; // Usar todos os disparos válidos
    });



    // Verificar conexoes ativas (com tratamento de erro)
    let conexoesAtivas = 0;
    
    // Se nao há conexoes, retornar 0
    if (!conexoes || conexoes.length === 0) {
        conexoesAtivas = 0;
    } else {
        const verificacoes = conexoes.map(async (conexao) => {
            try {
                if (conexao && conexao.Apikey && conexao.instanceName) {
                    const ativa = await verificarStatusConexao(conexao.instanceName, conexao.Apikey);
                    if (ativa) conexoesAtivas++;
                    return ativa;
                }
                return false;
            } catch (error) {
                console.warn(`Erro ao verificar conexao ${conexao?.instanceName}:`, error);
                return false;
            }
        });

        try {
            // Aguardar todas as verificações com timeout
            await Promise.race([
                Promise.all(verificacoes),
                new Promise((_, reject) => setTimeout(() => reject(new Error('Timeout')), 10000))
            ]);
        } catch (error) {
            console.warn('Erro ou timeout na verificação de conexoes:', error);
            // Em caso de erro, nao considerar nenhuma conexao como ativa
            conexoesAtivas = 0;
        }
    }

    // Calcular totais - cada disparo conta como 1 mensagem
    const totalDisparos = disparosPeriodo.length;

    const totalConexoes = conexoes.length;
    const mediaDisparosPorConexao = totalConexoes > 0 ? Math.round(totalDisparos / totalConexoes) : 0;

    // Agrupar disparos por dia
    let disparosPorDia = {};
    
    // Inicializar todos os dias do periodo com 0
    const dataAtual = new Date(dataInicial);
    
    while (dataAtual <= hoje) {
        const dataStr = dataAtual.toISOString().split('T')[0];
        disparosPorDia[dataStr] = 0;
        dataAtual.setDate(dataAtual.getDate() + 1);
    }

    // Contar disparos por dia
    disparosPeriodo.forEach((disparo, index) => {
        try {
            let dataDisparo;
            if (typeof disparo === 'string') {
                // Se é string, é o timestamp direto
                dataDisparo = new Date(disparo);
            } else if (disparo && disparo.created_at) {
                // Se é objeto, pegar a propriedade created_at
                dataDisparo = new Date(disparo.created_at);
            } else {
                return;
            }
            
            // Verificar se a data é válida
            if (isNaN(dataDisparo.getTime())) {
                return;
            }
            
            const dataStr = dataDisparo.toISOString().split('T')[0];
            
            // Sempre contar o disparo, independente do periodo
            if (disparosPorDia.hasOwnProperty(dataStr)) {
                // Cada disparo conta como 1 mensagem
                disparosPorDia[dataStr] += 1;
            } else {
                // Se a data nao existe no objeto, criar
                disparosPorDia[dataStr] = 1;
            }
        } catch (error) {
            // Silenciar erros de processamento
        }
    });

    // Converter para array ordenado
    const disparosPorDiaArray = Object.keys(disparosPorDia)
        .sort()
        .map(data => {
            try {
                return {
                    data: data,
                    dataFormatada: new Date(data + 'T00:00:00').toLocaleDateString('pt-BR'),
                    disparos: disparosPorDia[data]
                };
            } catch (error) {
                console.warn('Erro ao formatar data:', data, error);
                return {
                    data: data,
                    dataFormatada: data,
                    disparos: disparosPorDia[data]
                };
            }
        })
        .filter(item => item.disparos > 0); // Mostrar apenas dias com disparos
        


    // Calcular periodo anterior para comparação (usar periodo fixo para comparação)
    const dataInicialAnterior = new Date(dataInicial);
    dataInicialAnterior.setDate(dataInicialAnterior.getDate() - currentPeriod);
    const dataFinalAnterior = new Date(dataInicial);
    dataFinalAnterior.setDate(dataFinalAnterior.getDate() - 1);

    const disparosPeriodoAnterior = disparos.filter(disparo => {
        if (!disparo) return false;
        
        try {
            let dataDisparo;
            if (typeof disparo === 'string') {
                // Se é string, é o timestamp direto
                dataDisparo = new Date(disparo);
            } else if (disparo && disparo.created_at) {
                // Se é objeto, pegar a propriedade created_at
                dataDisparo = new Date(disparo.created_at);
            } else {
                return false;
            }
            
            // Verificar se a data é válida
            if (isNaN(dataDisparo.getTime())) {
                console.warn('Data inválida do disparo para periodo anterior:', disparo);
                return false;
            }
            
            return dataDisparo >= dataInicialAnterior && dataDisparo <= dataFinalAnterior;
        } catch (error) {
            console.warn('Erro ao processar data para periodo anterior:', disparo);
            return false;
        }
    });
    


    // Cada disparo conta como 1 mensagem
    const totalDisparosAnterior = disparosPeriodoAnterior.length;

    // Calcular mudanças percentuais
    const calcularMudancaPercentual = (atual, anterior) => {
        if (anterior === 0) return atual > 0 ? 100 : 0;
        return ((atual - anterior) / anterior * 100).toFixed(1);
    };

    const estatisticas = {
        changeDisparos: calcularMudancaPercentual(totalDisparos, totalDisparosAnterior),
        changeConexoesAtivas: '0.0', // Para conexoes ativas, seria necessário historico
        changeTotalConexoes: '0.0', // Para total de conexoes, seria necessário historico
        changeMediaConexao: calcularMudancaPercentual(mediaDisparosPorConexao, 
            totalConexoes > 0 ? Math.round(totalDisparosAnterior / totalConexoes) : 0)
    };



    const resultado = {
        totalDisparos,
        conexoesAtivas,
        totalConexoes,
        mediaDisparosPorConexao,
        disparosPorDia: disparosPorDiaArray,
        estatisticas
    };


    return resultado;
}

function preencherSelectQuadrosCRM(selectEl, quadros, valorAntes, incluirTodos) {
    if (!selectEl) return;
    selectEl.innerHTML = '';
    if (incluirTodos) {
        var optTodos = document.createElement('option');
        optTodos.value = '';
        optTodos.textContent = 'Todos os quadros';
        selectEl.appendChild(optTodos);
    }
    (quadros || []).forEach(function(q) {
        var opt = document.createElement('option');
        opt.value = q.id;
        opt.textContent = q.nome || ('Quadro ' + q.id);
        selectEl.appendChild(opt);
    });
    if (valorAntes && selectEl.querySelector('option[value="' + valorAntes + '"]')) {
        selectEl.value = valorAntes;
    } else if (!incluirTodos && quadros && quadros.length > 0) {
        selectEl.value = quadros[0].id;
    }
}

function getDashboardPeriodIso() {
    var elDataInicial = document.getElementById('dataInicial');
    var elDataFinal = document.getElementById('dataFinal');
    var di = elDataInicial && elDataInicial.value ? elDataInicial.value : null;
    var df = elDataFinal && elDataFinal.value ? elDataFinal.value : null;
    if (!di || !df) {
        var hoje = new Date();
        var start = new Date(hoje);
        start.setDate(hoje.getDate() - currentPeriod);
        di = start.toISOString().split('T')[0];
        df = hoje.toISOString().split('T')[0];
    }
    return {
        p_data_inicial: new Date(di + 'T00:00:00').toISOString(),
        p_data_final: new Date(df + 'T23:59:59.999').toISOString()
    };
}

function parseDashboardDateOnly(ymd) {
    var p = String(ymd || '').split('-');
    if (p.length !== 3) return new Date();
    return new Date(Number(p[0]), Number(p[1]) - 1, Number(p[2]));
}

function formatDashboardDateKey(d) {
    return d.getFullYear() + '-' +
        ('0' + (d.getMonth() + 1)).slice(-2) + '-' +
        ('0' + d.getDate()).slice(-2);
}

function formatDashboardDateLabel(d) {
    return ('0' + d.getDate()).slice(-2) + '/' + ('0' + (d.getMonth() + 1)).slice(-2);
}

function getDashboardDateRangeYmd() {
    var elDataInicial = document.getElementById('dataInicial');
    var elDataFinal = document.getElementById('dataFinal');
    var di = elDataInicial && elDataInicial.value ? elDataInicial.value : null;
    var df = elDataFinal && elDataFinal.value ? elDataFinal.value : null;
    if (!di || !df) {
        var hoje = new Date();
        hoje = new Date(hoje.getFullYear(), hoje.getMonth(), hoje.getDate());
        var start = new Date(hoje);
        start.setDate(hoje.getDate() - currentPeriod);
        di = formatDashboardDateKey(start);
        df = formatDashboardDateKey(hoje);
    }
    return { di: di, df: df };
}

/** Preenche todos os dias entre dataInicial e dataFinal (zeros onde a API não retornou ponto). */
function preencherPorDiaPeriodoDashboard(porDia, tipo) {
    var range = getDashboardDateRangeYmd();
    var start = parseDashboardDateOnly(range.di);
    var end = parseDashboardDateOnly(range.df);
    if (start.getTime() > end.getTime()) {
        var t = start;
        start = end;
        end = t;
    }
    var map = {};
    (porDia || []).forEach(function(item) {
        if (!item) return;
        var key = item.data || item.dia;
        if (key) map[String(key).slice(0, 10)] = item;
    });
    var out = [];
    var cur = new Date(start.getFullYear(), start.getMonth(), start.getDate());
    var endTs = new Date(end.getFullYear(), end.getMonth(), end.getDate()).getTime();
    while (cur.getTime() <= endTs) {
        var key = formatDashboardDateKey(cur);
        var fmt = formatDashboardDateLabel(cur);
        var existing = map[key];
        if (tipo === 'vendas') {
            out.push({
                data: key,
                dataFormatada: fmt,
                valor: existing != null ? (Number(existing.valor) || 0) : 0,
                quantidade: existing != null ? (Number(existing.quantidade) || 0) : 0
            });
        } else {
            var qtd = 0;
            if (existing != null) {
                qtd = Number(existing.quantidade ?? existing.total ?? existing.conversas) || 0;
            }
            out.push({
                data: key,
                dataFormatada: fmt,
                quantidade: qtd
            });
        }
        cur.setDate(cur.getDate() + 1);
    }
    return out;
}

function normalizeDashboardPayload(raw) {
    if (raw == null) return {};
    var d = raw;
    if (typeof d === 'string') {
        try { d = JSON.parse(d); } catch (e) { return {}; }
    }
    if (Array.isArray(d) && d.length) d = d[0];
    if (d && typeof d === 'object' && d.data != null && typeof d.data === 'object' && !d.conversas && !d.vendas) {
        d = d.data;
    }
    return d && typeof d === 'object' ? d : {};
}

async function enriquecerMetricasDashboard(contaId) {
    if (!window.supabase || !contaId) return;
    var periodo = getDashboardPeriodIso();
    var quadroVal = document.getElementById('filtroQuadroBloco') && document.getElementById('filtroQuadroBloco').value;
    var p_quadro_id = (!quadroVal || quadroVal === '') ? null : parseInt(quadroVal, 10);

    // As três buscas abaixo são independentes: rodam juntas (antes era uma depois da outra).
    async function contatosFallback() {
        if (dashboardData.contatos && dashboardData.contatos.total != null) return;
        try {
            var resCount = await window.supabase
                .from('SAAS_Contatos')
                .select('id', { count: 'exact', head: true })
                .eq('contaId', contaId)
                .gte('created_at', periodo.p_data_inicial)
                .lte('created_at', periodo.p_data_final);
            if (!resCount.error) {
                var totalCont = resCount.count != null ? resCount.count : 0;
                // O Supabase devolve no máximo 1000 linhas por consulta: busca em páginas
                // (antes o gráfico parava nas primeiras 1000 do período).
                var PAGINA = 1000;
                var paginas = Math.min(Math.ceil(totalCont / PAGINA), 50);
                var resPaginas = await Promise.all(Array.from({ length: paginas }, function(_, i) {
                    return window.supabase
                        .from('SAAS_Contatos')
                        .select('created_at')
                        .eq('contaId', contaId)
                        .gte('created_at', periodo.p_data_inicial)
                        .lte('created_at', periodo.p_data_final)
                        .order('id', { ascending: true })
                        .range(i * PAGINA, (i + 1) * PAGINA - 1);
                }));
                var porDiaMap = {};
                resPaginas.forEach(function(resRows) {
                    (resRows.data || []).forEach(function(row) {
                        if (!row || !row.created_at) return;
                        var key = formatDashboardDateKey(new Date(row.created_at));
                        porDiaMap[key] = (porDiaMap[key] || 0) + 1;
                    });
                });
                var porDiaArr = Object.keys(porDiaMap).sort().map(function(key) {
                    return {
                        data: key,
                        dataFormatada: formatDashboardDateLabel(parseDashboardDateOnly(key)),
                        quantidade: porDiaMap[key]
                    };
                });
                dashboardData.contatos = { total: totalCont, novos: totalCont, porDia: porDiaArr };
            }
        } catch (e) {
            console.warn('Fallback contatos dashboard:', e);
        }
    }

    async function vendas() {
        var quadroVendas = document.getElementById('filtroQuadroVendas') && document.getElementById('filtroQuadroVendas').value;
        var p_quadro_vendas = (!quadroVendas || quadroVendas === '') ? null : parseInt(quadroVendas, 10);
        try {
            var rV = await window.supabase.rpc('get_dashboard_vendas', {
                p_user_id: contaId,
                p_data_inicial: periodo.p_data_inicial,
                p_data_final: periodo.p_data_final,
                p_quadro_id: p_quadro_vendas
            });
            if (!rV.error && rV.data) dashboardData.vendas = normalizeDashboardPayload(rV.data);
        } catch (e) { console.warn('get_dashboard_vendas:', e); }
    }

    async function agendamentos() {
        var quadroAgend = document.getElementById('filtroQuadroAgendamentos') && document.getElementById('filtroQuadroAgendamentos').value;
        var p_quadro_agend = (!quadroAgend || quadroAgend === '') ? null : parseInt(quadroAgend, 10);
        try {
            var rA = await window.supabase.rpc('get_dashboard_agendamentos', {
                p_user_id: contaId,
                p_data_inicial: periodo.p_data_inicial,
                p_data_final: periodo.p_data_final,
                p_quadro_id: p_quadro_agend
            });
            if (!rA.error && rA.data) dashboardData.agendamentos = normalizeDashboardPayload(rA.data);
        } catch (e) { console.warn('get_dashboard_agendamentos:', e); }
    }

    await Promise.all([contatosFallback(), vendas(), agendamentos()]);
}

function formatarMoedaDashboard(valor) {
    var n = Number(valor) || 0;
    return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 }).format(n);
}

// Carregar opcoes dos filtros (conexoes e quadros) do Supabase
async function carregarOpcoesFiltros(contaId) {
    if (!window.supabase || !contaId) return;
    var selConexoes = document.getElementById('filtroConexoes');
    var selQuadros = document.getElementById('filtroQuadroBloco');
    var selVendas = document.getElementById('filtroQuadroVendas');
    var selAgend = document.getElementById('filtroQuadroAgendamentos');
    if (!selConexoes || !selQuadros) return;

    var valorConexaoAntes = selConexoes.value;
    var valorQuadroAntes = selQuadros.value;
    var valorVendasAntes = selVendas ? selVendas.value : '';
    var valorAgendAntes = selAgend ? selAgend.value : '';

    try {
        // Conexões e quadros são independentes: as duas consultas saem juntas.
        var resultados = await Promise.all([
            window.supabase
                .from('SAAS_Conexões')
                .select('id, NomeConexao, instanceName')
                .eq('contaId', contaId)
                .order('id', { ascending: true }),
            window.supabase
                .from('SAAS_Quadros')
                .select('id, nome')
                .eq('contaId', contaId)
                .order('id', { ascending: true })
        ]);
        var conexRes = resultados[0];
        if (conexRes.error) throw conexRes.error;
        selConexoes.innerHTML = '<option value="">Todas</option>';
        (conexRes.data || []).forEach(function(c) {
            var opt = document.createElement('option');
            opt.value = c.id;
            opt.textContent = c.NomeConexao || c.instanceName || ('Conexao ' + c.id);
            selConexoes.appendChild(opt);
        });
        if (valorConexaoAntes && selConexoes.querySelector('option[value="' + valorConexaoAntes + '"]')) {
            selConexoes.value = valorConexaoAntes;
        }

        var quadrosRes = resultados[1];
        if (quadrosRes.error) throw quadrosRes.error;
        var quadrosLista = quadrosRes.data || [];
        preencherSelectQuadrosCRM(selQuadros, quadrosLista, valorQuadroAntes, false);
        preencherSelectQuadrosCRM(selVendas, quadrosLista, valorVendasAntes, true);
        preencherSelectQuadrosCRM(selAgend, quadrosLista, valorAgendAntes, true);
    } catch (e) {
        console.warn('Erro ao carregar opcoes dos filtros:', e);
    }
}

// Carregar dados do dashboard
// Flag global para indicar que o status está bloqueado (evita toasts)
let statusBloqueado = false;
var dashboardUserId = null;

async function recarregarApenasCRM() {
    if (!dashboardUserId || !window.supabase) return;
    var selQuadro = document.getElementById('filtroQuadroBloco');
    if (!selQuadro) return;
    var quadroVal = selQuadro.value;
    var p_quadro_id = (!quadroVal || quadroVal === '') ? null : parseInt(quadroVal, 10);
    try {
        var _r = await window.supabase.rpc('get_dashboard_crm', {
            p_user_id: dashboardUserId,
            p_quadro_id: p_quadro_id
        });
        if (_r.error) return;
        var crm = _r.data || {};
        if (dashboardData) dashboardData.crm = crm;
        if (crm.etapas && crm.etapas.length) renderFunnelVisual(crm.etapas);
        setEl('crmConversaoTotal', crm.conversaoTotal || '—');
        setEl('crmValorFechado', crm.valorFechado || '—');
    } catch (e) {
        console.warn('Erro ao atualizar CRM:', e);
    }
}

async function recarregarApenasVendas() {
    if (!dashboardUserId || !window.supabase) return;
    var sel = document.getElementById('filtroQuadroVendas');
    var quadroVal = sel ? sel.value : '';
    var p_quadro_id = (!quadroVal || quadroVal === '') ? null : parseInt(quadroVal, 10);
    var periodo = getDashboardPeriodIso();
    try {
        var _r = await window.supabase.rpc('get_dashboard_vendas', {
            p_user_id: dashboardUserId,
            p_data_inicial: periodo.p_data_inicial,
            p_data_final: periodo.p_data_final,
            p_quadro_id: p_quadro_id
        });
        if (_r.error) return;
        var vendas = normalizeDashboardPayload(_r.data) || {};
        if (dashboardData) dashboardData.vendas = vendas;
        var tc = Number((dashboardData.contatos || {}).total ?? (dashboardData.contatos || {}).novos ?? 0);
        var qv = vendas.quantidade != null ? Number(vendas.quantidade) : 0;
        var qa = (dashboardData.agendamentos || {}).quantidadeTotal != null ? Number(dashboardData.agendamentos.quantidadeTotal) : 0;
        renderBlocoVendas(vendas, tc);
        renderChartVendas(vendas.porDia || []);
        setEl('kpiVendasFechadas', qv.toLocaleString('pt-BR'));
        setEl('kpiFaturamento', formatarMoedaDashboard(vendas.valorTotal || 0));
        renderFunnelStrip(tc, qa, qv);
    } catch (e) {
        console.warn('Erro ao atualizar vendas:', e);
    }
}

async function recarregarApenasAgendamentos() {
    if (!dashboardUserId || !window.supabase) return;
    var sel = document.getElementById('filtroQuadroAgendamentos');
    var quadroVal = sel ? sel.value : '';
    var p_quadro_id = (!quadroVal || quadroVal === '') ? null : parseInt(quadroVal, 10);
    var periodo = getDashboardPeriodIso();
    try {
        var _r = await window.supabase.rpc('get_dashboard_agendamentos', {
            p_user_id: dashboardUserId,
            p_data_inicial: periodo.p_data_inicial,
            p_data_final: periodo.p_data_final,
            p_quadro_id: p_quadro_id
        });
        if (_r.error) return;
        var agend = normalizeDashboardPayload(_r.data) || {};
        if (dashboardData) dashboardData.agendamentos = agend;
        var tc = Number((dashboardData.contatos || {}).total ?? (dashboardData.contatos || {}).novos ?? 0);
        renderBlocoAgendamentos(agend, tc);
        renderChartAgendamentos(agend.porDia || []);
        var qa = agend.quantidadeTotal != null ? Number(agend.quantidadeTotal) : 0;
        setEl('kpiAgendamentos', qa.toLocaleString('pt-BR'));
        var qv = (dashboardData.vendas || {}).quantidade != null ? Number(dashboardData.vendas.quantidade) : 0;
        renderFunnelStrip(tc, qa, qv);
        setEl('iaPctConsulta', (tc > 0 ? Math.round((qa / tc) * 100) : 0) + '%');
    } catch (e) {
        console.warn('Erro ao atualizar agendamentos:', e);
    }
}

async function carregarDashboard() {
    
    let contaId = null;
    
    // Primeiro tentar obter do Supabase Auth
    if (window.supabase) {
        try {
            const { data: { user }, error: userError } = await window.supabase.auth.getUser();
            if (!userError && user && user.id) {
                // Buscar o contaId e status na tabela SAAS_Usuarios usando auth_user_id
                const { data: usuarioData, error: usuarioError } = await window.supabase
                    .from('SAAS_Usuarios')
                    .select('contaId, SAAS_Contas(status)')
                    .eq('auth_user_id', user.id)
                    .single();
                
                if (!usuarioError && usuarioData && usuarioData.contaId) {
                    const status = usuarioData?.SAAS_Contas?.status;
                    if (status === false) {
                        console.warn('⚠️ Usuário com status inativo. Redirecionando para acesso-bloqueado.');
                        // Redirecionar imediatamente (nao aguardar)
                        logoutAndRedirectAcessoBloqueado();
                        // Lançar erro especial que será ignorado nos catch blocks
                        throw new Error('STATUS_BLOQUEADO');
                    }
                    contaId = usuarioData.contaId;
                    // Salvar nos cookies para compatibilidade (opcional)
                    setCookie('userId', contaId, 7);
                } else {
                    console.warn('⚠️ Usuário nao encontrado na tabela SAAS_Usuarios');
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
    
    // Fallback: tentar obter dos cookies (compatibilidade)
    if (!contaId) {
        contaId = getSecureUserId();
    }
    
    if (!contaId) {
        hideLoading();
        showError('Sessão inválida. Faça login novamente.');
        // Redirecionar para login
        window.location.replace('__HUB_BACK_URL__/login');
        return;
    }

    try {
        if (USE_MOCK_DATA) {
            dashboardData = getMockDashboardData(currentPeriod);
            hideLoading();
            showDashboard();
            renderDashboard();
            return;
        }

        const isClaudeEnvironment = window.location.hostname.includes('claude.ai') ||
                                  window.location.hostname.includes('anthropic') ||
                                  window.location.protocol === 'blob:';

        if (isClaudeEnvironment) {
            dashboardData = getMockDashboardData(currentPeriod);
            hideLoading();
            showDashboard();
            renderDashboard();
            return;
        }

        // Dados reais: Supabase RPC get_dashboard
        if (!window.supabase) {
            throw new Error('Supabase nao disponível');
        }

        dashboardUserId = contaId;
        await carregarOpcoesFiltros(contaId);

        var elDataInicial = document.getElementById('dataInicial');
        var elDataFinal = document.getElementById('dataFinal');
        var di = elDataInicial && elDataInicial.value ? elDataInicial.value : null;
        var df = elDataFinal && elDataFinal.value ? elDataFinal.value : null;
        if (!di || !df) {
            var hoje = new Date();
            var start = new Date(hoje);
            start.setDate(hoje.getDate() - currentPeriod);
            di = start.toISOString().split('T')[0];
            df = hoje.toISOString().split('T')[0];
        }
        var p_data_inicial = new Date(di + 'T00:00:00').toISOString();
        var p_data_final = new Date(df + 'T23:59:59.999').toISOString();
        var conexVal = document.getElementById('filtroConexoes') && document.getElementById('filtroConexoes').value;
        var p_conexao_ids = (!conexVal || conexVal === '') ? null : [parseInt(conexVal, 10)];
        var quadroVal = document.getElementById('filtroQuadroBloco') && document.getElementById('filtroQuadroBloco').value;
        var p_quadro_id = (!quadroVal || quadroVal === '') ? null : parseInt(quadroVal, 10);

        var _r = await window.supabase.rpc('get_dashboard', {
            p_user_id: contaId,
            p_data_inicial: p_data_inicial,
            p_data_final: p_data_final,
            p_conexao_ids: p_conexao_ids,
            p_quadro_id: p_quadro_id
        });

        if (_r.error) {
            throw new Error(_r.error.message || 'Erro ao carregar dashboard');
        }
        dashboardData = normalizeDashboardPayload(_r.data);
        await enriquecerMetricasDashboard(contaId);
        hideLoading();
        showDashboard();
        renderDashboard();

    } catch (error) {
        console.error('ERRO ao carregar dashboard:', error);
        hideLoading();
        showError('Erro ao carregar dashboard: ' + error.message);
    }
}

// Renderizar dados no dashboard (estrutura nova: conversas, contatos, crm, vendas, disparos)
function renderDashboard() {
    let d = normalizeDashboardPayload(dashboardData);
    dashboardData = d;
    // Normalizar formato antigo da API (só disparos no root) para estrutura nova
    if (d && !d.conversas && (d.totalDisparos != null || d.disparosPorDia)) {
        d = {
            conversas: {},
            contatos: d.contatos || { total: 0, novos: 0, porDia: [] },
            crm: d.crm || { etapas: [] },
            vendas: d.vendas || { valorTotal: 0, quantidade: 0, porDia: [] },
            agendamentos: d.agendamentos || { quantidadeTotal: 0, porDia: [] },
            disparos: {
                totalDisparos: d.totalDisparos ?? 0,
                conexoesAtivas: d.conexoesAtivas ?? 0,
                totalConexoes: d.totalConexoes ?? 0,
                mediaDisparosPorConexao: d.mediaDisparosPorConexao ?? 0,
                disparosPorDia: d.disparosPorDia || []
            },
            performanceAtendentes: d.performanceAtendentes || []
        };
        dashboardData = d;
    }
    const conv = d.conversas || {};
    const crm = d.crm || {};
    const disp = d.disparos || {};
    const performanceAtendentes = Array.isArray(d.performanceAtendentes) ? d.performanceAtendentes : [];

    // Bloco Conversas
    setEl('totalConversas', (conv.total ?? 0).toLocaleString('pt-BR'));
    setEl('conversasRespondidasIA', (conv.respondidasIA ?? 0).toLocaleString('pt-BR'));
    setEl('tempoMedioAbrir', conv.tempoMedioAbrirMin != null ? conv.tempoMedioAbrirMin + ' min' : '—');
    setEl('tempoMedioConclusao', conv.tempoMedioConclusaoHoras != null ? conv.tempoMedioConclusaoHoras + ' h' : '—');
    setEl('conversasEmAberto', (conv.emAberto ?? 0).toLocaleString('pt-BR'));
    setEl('conversasAguardando', (conv.aguardando ?? 0).toLocaleString('pt-BR'));
    setEl('conversasFechadas', (conv.fechadas ?? 0).toLocaleString('pt-BR'));
    var totalConv = conv.total || 0;
    var respIA = conv.respondidasIA || 0;
    var pctIA = totalConv > 0 ? Math.round((respIA / totalConv) * 100) : 0;
    var elProgress = document.getElementById('progressIA');
    if (elProgress) elProgress.style.width = pctIA + '%';
    setEl('pctIA', pctIA + '% do total');
    setEl('trendTotalConversas', '+12% vs periodo anterior');
    setEl('trendAbertura', '-5s vs média');
    var vendas = d.vendas || {};
    var agendamentos = d.agendamentos || {};
    var contatos = d.contatos || {};
    var qtdVendas = vendas.quantidade != null ? Number(vendas.quantidade) : 0;
    var qtdAgend = agendamentos.quantidadeTotal != null ? Number(agendamentos.quantidadeTotal) : 0;
    var qtdContatos = contatos.total != null ? Number(contatos.total) : (contatos.novos != null ? Number(contatos.novos) : 0);
    var valorFat = vendas.valorTotal != null ? Number(vendas.valorTotal) : 0;

    setEl('kpiContatosNovos', qtdContatos.toLocaleString('pt-BR'));
    setEl('kpiAgendamentos', qtdAgend.toLocaleString('pt-BR'));
    setEl('kpiVendasFechadas', qtdVendas.toLocaleString('pt-BR'));
    setEl('kpiFaturamento', formatarMoedaDashboard(valorFat));

    renderFunnelStrip(qtdContatos, qtdAgend, qtdVendas);
    setEl('iaAtendimentosPeriodo', (respIA).toLocaleString('pt-BR'));
    var pctConsulta = qtdContatos > 0 ? Math.round((qtdAgend / qtdContatos) * 100) : 0;
    setEl('iaPctConsulta', pctConsulta + '%');

    // Bloco CRM (funil visual estilo dash-estilo)
    if (crm.etapas && crm.etapas.length) {
        renderFunnelVisual(crm.etapas);
    }
    setEl('crmConversaoTotal', crm.conversaoTotal || '—');
    setEl('crmValorFechado', crm.valorFechado || '—');

    renderBlocoVendas(vendas, qtdContatos);
    renderBlocoAgendamentos(agendamentos, qtdContatos);

    // Bloco Disparos (formato "X / Y")
    setEl('totalDisparos', (disp.totalDisparos ?? 0).toLocaleString('pt-BR'));
    const ativas = disp.conexoesAtivas ?? 0;
    const totalConn = disp.totalConexoes ?? 0;
    setEl('conexoesAtivas', ativas + ' / ' + totalConn);

    // Tabela Performance por Atendente
    renderPerformanceAtendentes(performanceAtendentes);

    // Gráficos: rAF após layout + re-render do conversas após flex layout estabilizar
    var contatosPorDia = contatos.porDia || [];
    const dispData = disp.disparosPorDia || [];
    const vendasData = vendas.porDia || [];
    const agendData = agendamentos.porDia || [];
    scheduleDashboardChartsRender(function() {
        renderChartVendas(vendasData);
        renderChartAgendamentos(agendData);
        renderChartContatos(contatosPorDia);
        renderChartDisparos(dispData);
    });
}

function renderFunnelStrip(totalConv, qtdAgend, qtdVendas) {
    function pct(num, den) {
        if (!den || den <= 0) return 0;
        return Math.round((num / den) * 100);
    }
    var p1 = pct(qtdAgend, totalConv);
    var p2 = pct(qtdVendas, qtdAgend);
    var p3 = pct(qtdVendas, totalConv);
    setEl('funnelPctConvAgend', p1 + '%');
    setEl('funnelPctAgendVendas', p2 + '%');
    setEl('funnelPctConvVendas', p3 + '%');
    setEl('funnelRatioConvAgend', qtdAgend + '/' + totalConv);
    setEl('funnelRatioAgendVendas', qtdVendas + '/' + qtdAgend);
    setEl('funnelRatioConvVendas', qtdVendas + '/' + totalConv);
}

function renderBlocoVendas(vendas, totalConv) {
    var v = vendas || {};
    var valor = Number(v.valorTotal) || 0;
    var qtd = v.quantidade != null ? Number(v.quantidade) : 0;
    var ticket = qtd > 0 ? valor / qtd : 0;
    setEl('vendasReceitaTotal', formatarMoedaDashboard(valor));
    setEl('vendasTicketMedio', formatarMoedaDashboard(ticket));
}

function renderBlocoAgendamentos(agend, totalConv) {
    var a = agend || {};
    var qtd = a.quantidadeTotal != null ? Number(a.quantidadeTotal) : 0;
    setEl('agendamentosQuantidadeTotal', qtd.toLocaleString('pt-BR'));
    var pctConv = totalConv > 0 ? Math.round((qtd / totalConv) * 100) : 0;
    setEl('agendMetricConvAgend', pctConv + '%');
}

function renderPerformanceAtendentes(lista) {
    const tbody = document.getElementById('performanceAtendentesBody');
    if (!tbody) return;
    if (!lista || lista.length === 0) {
        tbody.innerHTML = '';
        return;
    }
    var maxQtd = Math.max.apply(null, lista.map(function(r) { return r.quantidadeAtendimentos || 0; })) || 1;
    var userIconSvg = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>';
    tbody.innerHTML = lista.map(function(row, idx) {
        var rawNome = row.nome != null ? String(row.nome).trim() : '';
        var email = (row.email != null && String(row.email).trim() !== '') ? String(row.email).trim() : ((row.Email != null && String(row.Email).trim() !== '') ? String(row.Email).trim() : '');
        var semNome = !rawNome || rawNome === '—';
        var nome = semNome ? (email || 'Nao atribuído') : rawNome;
        var isUnassigned = nome === 'Nao atribuído';
        var iniciais = '—';
        if (!isUnassigned) {
            if (nome.indexOf('@') !== -1) {
                var loc = (nome.split('@')[0] || '').replace(/[^a-zA-Z0-9]/g, '');
                iniciais = loc.length >= 2 ? (loc[0] + loc[1]).toUpperCase() : (loc[0] ? (loc[0] + loc[0]).toUpperCase() : '—');
            } else {
                iniciais = nome.split(' ').map(function(s) { return (s && s[0]) ? s[0].toUpperCase() : ''; }).slice(0,2).join('') || '—';
            }
        }
        var qtd = row.quantidadeAtendimentos != null ? Number(row.quantidadeAtendimentos) : 0;
        var pct = maxQtd > 0 ? Math.round((qtd / maxQtd) * 100) : 0;
        var abertura = row.tempoMedioAberturaMin != null ? row.tempoMedioAberturaMin + ' min' : '—';
        var avatarCl = isUnassigned ? 'perf-avatar-unassigned' : (qtd > 0 ? 'perf-avatar-active' : 'perf-avatar-inactive');
        var avatarHtml = isUnassigned ? '<span class="perf-avatar ' + avatarCl + '">' + userIconSvg + '</span>' : '<span class="perf-avatar ' + avatarCl + '">' + escapeHtml(iniciais) + '</span>';
        var rowCl = qtd > 0 ? '' : ' perf-row-inactive';
        var nomeCl = isUnassigned ? ' perf-nome-unassigned' : '';
        var aberturaTag = abertura !== '—' ? '<span class="perf-tag">' + escapeHtml(abertura) + '</span>' : '<span class="perf-dash">—</span>';
        return '<tr class="' + rowCl + '"><td><div class="perf-cell-atendente">' + avatarHtml + '<span class="perf-nome' + nomeCl + '">' + escapeHtml(nome) + '</span></div></td><td><div class="perf-cell-atendimentos"><span class="perf-qtd">' + qtd.toLocaleString('pt-BR') + '</span><div class="perf-bar-wrap"><div class="perf-bar-fill" style="width:' + pct + '%;"></div></div></div></td><td>' + aberturaTag + '</td></tr>';
    }).join('');
}

function escapeHtml(s) {
    if (s == null) return '';
    var div = document.createElement('div');
    div.textContent = s;
    return div.innerHTML;
}

function setEl(id, text) {
    const el = document.getElementById(id);
    if (el) el.textContent = text;
}

function renderFunnelVisual(etapas) {
    const container = document.getElementById('funnelVisual');
    if (!container) return;
    var html = '';
    (etapas || []).forEach(function(e, i) {
        var qtd = e.quantidade ?? 0;
        var pct = e.percentual ?? 0;
        var label = e.nome || 'Etapa ' + (i + 1);
        var isDrop = (pct >= 100 && qtd === 0) || qtd === 0;
        var dotCl = isDrop ? 'inactive' : 'active';
        var subTxt = 'ETAPA ' + (i + 1);
        var subCl = '';
        var valTxt = isDrop ? '0 (0%)' : (qtd + (pct > 0 && pct < 100 ? ' (' + pct + '%)' : ''));
        var valCl = isDrop ? ' muted' : '';
        html += '<div class="funnel-timeline-step">';
        html += '<div class="funnel-timeline-left">';
        html += '<span class="funnel-timeline-dot ' + dotCl + '"></span>';
        html += '<div class="funnel-timeline-line" style="background:' + (isDrop ? '#e2e8f0' : '#__HUB_COR__') + ';"></div>';
        html += '</div>';
        html += '<div class="funnel-timeline-content">';
        html += '<div><div class="funnel-timeline-title' + (isDrop ? ' muted' : '') + '">' + escapeHtml(label) + '</div><div class="funnel-timeline-subtitle' + subCl + '">' + subTxt + '</div></div>';
        html += '<span class="funnel-timeline-value' + valCl + '">' + escapeHtml(valTxt) + '</span>';
        html += '</div></div>';
    });
    container.innerHTML = html;
}

// Atualizar indicadores de mudança
function updateChangeIndicator(elementId, change) {
    const element = document.getElementById(elementId);
    const changeValue = parseFloat(change);
    const span = element.querySelector('span');
    
    span.textContent = `${changeValue >= 0 ? '+' : ''}${changeValue}%`;
    
    // Remover classes existentes
    element.classList.remove('positive', 'negative', 'neutral');
    
    // Adicionar classe apropriada
    if (changeValue > 0) {
        element.classList.add('positive');
    } else if (changeValue < 0) {
        element.classList.add('negative');
    } else {
        element.classList.add('neutral');
    }
}

function getChartOptions(labelTooltip) {
    const isLightMode = document.body.classList.contains('light-mode');
    const gridColor = isLightMode ? 'rgba(0, 0, 0, 0.1)' : 'rgba(255, 255, 255, 0.1)';
    const borderGridColor = isLightMode ? 'rgba(0, 0, 0, 0.2)' : 'rgba(255, 255, 255, 0.2)';
    const ticksColor = isLightMode ? '#666' : '#888';
    const tooltipBg = isLightMode ? 'rgba(255, 255, 255, 0.95)' : 'rgba(0, 0, 0, 0.8)';
    const tooltipText = isLightMode ? '#333' : '#ffffff';
    const pointBorder = isLightMode ? '#ffffff' : '#ffffff';
    return {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: { display: false },
            tooltip: {
                backgroundColor: tooltipBg,
                titleColor: tooltipText,
                bodyColor: tooltipText,
                borderColor: '#__HUB_COR__',
                borderWidth: 1,
                cornerRadius: 8,
                displayColors: false,
                callbacks: {
                    label: function(context) {
                        return (labelTooltip || '').replace('{y}', context.parsed.y.toLocaleString('pt-BR'));
                    }
                }
            }
        },
        scales: {
            x: {
                grid: { color: gridColor, borderColor: borderGridColor },
                ticks: { color: ticksColor, font: { size: 11 } }
            },
            y: {
                beginAtZero: true,
                grid: { color: gridColor, borderColor: borderGridColor },
                ticks: {
                    color: ticksColor,
                    font: { size: 11 },
                    callback: function(value) { return value.toLocaleString('pt-BR'); }
                }
            }
        },
        interaction: { intersect: false, mode: 'index' }
    };
}

function scheduleDashboardChartsRender(fn) {
    requestAnimationFrame(function() {
        requestAnimationFrame(function() {
            setTimeout(fn, 50);
        });
    });
}

/** Se a API não devolver série diária mas houver totais, concentra no último dia do filtro (fallback até RPC atualizada). */
function fallbackPorDiaSeVazio(porDia, tipo, totais) {
    var lista = Array.isArray(porDia) ? porDia : [];
    var soma = lista.reduce(function(acc, item) {
        if (!item) return acc;
        if (tipo === 'vendas') {
            return acc + (Number(item.quantidade) || 0) + (Number(item.valor) || 0);
        }
        return acc + (Number(item.quantidade ?? item.total) || 0);
    }, 0);
    if (soma > 0) return lista;
    var range = getDashboardDateRangeYmd();
    var key = range.df;
    var fmt = formatDashboardDateLabel(parseDashboardDateOnly(key));
    if (tipo === 'vendas') {
        var qtd = Number(totais.quantidade) || 0;
        var valor = Number(totais.valorTotal) || 0;
        if (qtd <= 0 && valor <= 0) return lista;
        return [{ data: key, dataFormatada: fmt, quantidade: qtd, valor: valor }];
    }
    var qtdAg = Number(totais.quantidadeTotal) || 0;
    if (qtdAg <= 0) return lista;
    return [{ data: key, dataFormatada: fmt, quantidade: qtdAg }];
}

function chartWrapReady(wrap, attempt) {
    if (!wrap) return true;
    if (wrap.offsetWidth > 0) return true;
    return (attempt || 0) < 10;
}

function renderChartContatos(porDia, attempt) {
    attempt = attempt || 0;
    var canvas = document.getElementById('chartContatosDia');
    if (!canvas) return;
    var wrap = canvas.closest('.chart-canvas-wrap');
    if (!chartWrapReady(wrap, attempt)) return;
    if (wrap && wrap.offsetWidth === 0) {
        setTimeout(function() { renderChartContatos(porDia, attempt + 1); }, 60);
        return;
    }
    if (chartContatos) {
        try { chartContatos.destroy(); } catch (e) {}
        chartContatos = null;
    }
    var w = wrap ? wrap.clientWidth : 400;
    var h = 220;
    canvas.width = w;
    canvas.height = h;
    canvas.style.width = w + 'px';
    canvas.style.height = h + 'px';
    var serie = preencherPorDiaPeriodoDashboard(porDia, 'agendamentos');
    var labels = serie.map(function(i) { return i.dataFormatada || ''; });
    var data = serie.map(function(i) { return Number(i.quantidade) || 0; });
    chartContatos = new Chart(canvas.getContext('2d'), {
        type: 'line',
        data: {
            labels: labels,
            datasets: [{
                label: 'Contatos',
                data: data,
                borderColor: '#__HUB_COR__',
                backgroundColor: 'rgba(__HUB_COR_RGB__, 0.08)',
                borderWidth: 2.5,
                tension: 0.35,
                fill: false,
                pointRadius: 5,
                pointHoverRadius: 7,
                pointBackgroundColor: '#ffffff',
                pointBorderColor: '#__HUB_COR__',
                pointBorderWidth: 2
            }]
        },
        options: Object.assign({}, getChartOptions('{y} contatos'), { responsive: false, maintainAspectRatio: false })
    });
}

function renderChartConversas(conversasPorDia) {
    const canvas = document.getElementById('chartConversasDia');
    if (!canvas) return;
    const wrap = canvas.closest('.evolucao-chart-wrap') || canvas.closest('.chart-canvas-wrap');
    if (wrap && wrap.offsetWidth === 0) return;
    try {
        if (chartConversas) {
            chartConversas.destroy();
            chartConversas = null;
        }
        var w = wrap ? wrap.clientWidth : canvas.parentElement.clientWidth || 400;
        var h = wrap ? Math.max(380, wrap.clientHeight) : 380;
        canvas.width = w;
        canvas.height = h;
        canvas.style.width = '100%';
        canvas.style.height = h + 'px';
        canvas.style.maxHeight = h + 'px';
        const labels = (conversasPorDia || []).map(i => i.dataFormatada || '');
        const data = (conversasPorDia || []).map(i => i.total != null ? i.total : (i.conversas ?? 0));
        var ctx = canvas.getContext('2d');
        var grad = ctx.createLinearGradient(0, 0, 0, h);
        grad.addColorStop(0, 'rgba(__HUB_COR_RGB__, 0.25)');
        grad.addColorStop(1, 'rgba(__HUB_COR_RGB__, 0)');
        var isLight = document.body.classList.contains('light-mode');
        var tooltipBg = isLight ? 'rgba(255,255,255,0.95)' : 'rgba(15, 23, 42, 0.95)';
        var tooltipColor = isLight ? '#333' : '#e2e8f0';
        var ticksColor = isLight ? '#94a3b8' : '#94a3b8';
        var gridColor = isLight ? 'rgba(148, 163, 184, 0.3)' : 'rgba(148, 163, 184, 0.2)';
        var pointBg = isLight ? '#ffffff' : '#1e293b';
        chartConversas = new Chart(ctx, {
            type: 'line',
            data: {
                labels: labels,
                datasets: [{
                    label: 'Conversas',
                    data: data,
                    borderColor: '#__HUB_COR__',
                    backgroundColor: grad,
                    borderWidth: 3,
                    fill: true,
                    tension: 0.4,
                    pointRadius: 5,
                    pointHoverRadius: 7,
                    pointBackgroundColor: pointBg,
                    pointBorderColor: '#__HUB_COR__',
                    pointBorderWidth: 2
                }]
            },
            options: {
                responsive: false,
                maintainAspectRatio: false,
                plugins: {
                    legend: { display: false },
                    tooltip: {
                        backgroundColor: tooltipBg,
                        titleColor: tooltipColor,
                        bodyColor: tooltipColor,
                        borderColor: '#__HUB_COR__',
                        borderWidth: 1,
                        cornerRadius: 8,
                        displayColors: false,
                        callbacks: { label: function(c) { return c.parsed.y.toLocaleString('pt-BR') + ' conversas'; } }
                    }
                },
                scales: {
                    x: {
                        grid: { display: false },
                        ticks: { color: ticksColor, font: { size: 11, weight: 600 } }
                    },
                    y: {
                        beginAtZero: true,
                        grid: {
                            color: gridColor,
                            borderDash: [4, 4]
                        },
                        ticks: {
                            color: ticksColor,
                            font: { size: 11 },
                            callback: function(v) { return v.toLocaleString('pt-BR'); }
                        }
                    }
                },
                interaction: { intersect: false, mode: 'index' }
            }
        });
    } catch (e) {
        console.warn('Erro ao renderizar gráfico de conversas:', e);
    }
}

function renderChartVendas(porDia, attempt) {
    attempt = attempt || 0;
    var canvas = document.getElementById('chartVendasDia');
    if (!canvas) return;
    var wrap = canvas.closest('.chart-canvas-wrap');
    if (!chartWrapReady(wrap, attempt)) return;
    if (wrap && wrap.offsetWidth === 0) {
        setTimeout(function() { renderChartVendas(porDia, attempt + 1); }, 60);
        return;
    }
    if (chartVendas) {
        try { chartVendas.destroy(); } catch (e) {}
        chartVendas = null;
    }
    var w = wrap ? wrap.clientWidth : 400;
    var h = wrap.closest('.chart-section-chart-wrap') ? 280 : 220;
    canvas.width = w;
    canvas.height = h;
    canvas.style.width = w + 'px';
    canvas.style.height = h + 'px';
    var vendasTotais = (dashboardData && dashboardData.vendas) ? dashboardData.vendas : {};
    var porDiaEff = fallbackPorDiaSeVazio(porDia, 'vendas', vendasTotais);
    var serie = preencherPorDiaPeriodoDashboard(porDiaEff, 'vendas');
    var labels = serie.map(function(i) { return i.dataFormatada || ''; });
    var valores = serie.map(function(i) { return Number(i.valor) || 0; });
    var qtds = serie.map(function(i) { return Number(i.quantidade) || 0; });
    chartVendas = new Chart(canvas.getContext('2d'), {
        type: 'bar',
        data: {
            labels: labels,
            datasets: [
                {
                    type: 'bar',
                    label: 'Faturamento',
                    data: valores,
                    backgroundColor: 'rgba(__HUB_COR_RGB__, 0.55)',
                    borderRadius: 6,
                    yAxisID: 'y'
                },
                {
                    type: 'line',
                    label: 'Qtd. vendas',
                    data: qtds,
                    borderColor: '#16a34a',
                    backgroundColor: 'rgba(__HUB_COR_RGB__, 0.08)',
                    borderWidth: 2,
                    tension: 0.35,
                    yAxisID: 'y1'
                }
            ]
        },
        options: {
            responsive: false,
            maintainAspectRatio: false,
            plugins: {
                legend: { display: true, position: 'top' },
                tooltip: {
                    callbacks: {
                        label: function(c) {
                            if (c.dataset.label === 'Faturamento') {
                                return formatarMoedaDashboard(c.parsed.y);
                            }
                            return c.parsed.y + ' vendas';
                        }
                    }
                }
            },
            scales: {
                y: {
                    type: 'linear',
                    position: 'left',
                    beginAtZero: true,
                    ticks: {
                        callback: function(v) {
                            return formatarMoedaDashboard(v);
                        }
                    }
                },
                y1: {
                    type: 'linear',
                    position: 'right',
                    beginAtZero: true,
                    grid: { drawOnChartArea: false },
                    ticks: { stepSize: 1 }
                }
            }
        }
    });
}

function renderChartAgendamentos(porDia, attempt) {
    attempt = attempt || 0;
    var canvas = document.getElementById('chartAgendamentosDia');
    if (!canvas) return;
    var wrap = canvas.closest('.chart-canvas-wrap');
    if (!chartWrapReady(wrap, attempt)) return;
    if (wrap && wrap.offsetWidth === 0) {
        setTimeout(function() { renderChartAgendamentos(porDia, attempt + 1); }, 60);
        return;
    }
    if (chartAgendamentos) {
        try { chartAgendamentos.destroy(); } catch (e) {}
        chartAgendamentos = null;
    }
    var w = wrap ? wrap.clientWidth : 400;
    var h = wrap.closest('.chart-section-chart-wrap') ? 280 : 220;
    canvas.width = w;
    canvas.height = h;
    canvas.style.width = w + 'px';
    canvas.style.height = h + 'px';
    var agendTotais = (dashboardData && dashboardData.agendamentos) ? dashboardData.agendamentos : {};
    var porDiaEff = fallbackPorDiaSeVazio(porDia, 'agendamentos', agendTotais);
    var serie = preencherPorDiaPeriodoDashboard(porDiaEff, 'agendamentos');
    var labels = serie.map(function(i) { return i.dataFormatada || ''; });
    var data = serie.map(function(i) { return Number(i.quantidade) || 0; });
    chartAgendamentos = new Chart(canvas.getContext('2d'), {
        type: 'bar',
        data: {
            labels: labels,
            datasets: [{
                label: 'Agendamentos',
                data: data,
                backgroundColor: 'rgba(__HUB_COR_RGB__, 0.55)',
                borderRadius: 6,
                hoverBackgroundColor: 'rgba(__HUB_COR_RGB__, 0.75)'
            }]
        },
        options: Object.assign({}, getChartOptions('{y} agendamentos'), { responsive: false, maintainAspectRatio: false })
    });
}

function renderChartDisparos(disparosPorDia) {
    const canvas = document.getElementById('chartDisparosDia');
    if (!canvas) return;
    var wrap = canvas.closest('.chart-canvas-wrap');
    if (wrap && wrap.offsetWidth === 0) return;
    if (chartDisparos) {
        try { chartDisparos.destroy(); } catch (e) {}
        chartDisparos = null;
    }
    var w = wrap ? wrap.clientWidth : canvas.parentElement.clientWidth || 400;
    var h = 220;
    canvas.width = w;
    canvas.height = h;
    canvas.style.width = w + 'px';
    canvas.style.height = h + 'px';
    canvas.style.maxHeight = h + 'px';
    var labels = (disparosPorDia || []).map(function(i) { return i.dataFormatada || ''; });
    var data = (disparosPorDia || []).map(function(i) { return i.disparos != null ? i.disparos : 0; });
    chartDisparos = new Chart(canvas.getContext('2d'), {
        type: 'bar',
        data: {
            labels: labels,
            datasets: [{
                label: 'Disparos',
                data: data,
                backgroundColor: '#__HUB_COR__',
                borderRadius: 6,
                hoverBackgroundColor: '#20bd5a'
            }]
        },
        options: Object.assign({}, getChartOptions('{y} disparos'), { responsive: false, maintainAspectRatio: false })
    });
}

function updateDateRangeLabel() {
    var di = document.getElementById('dataInicial');
    var df = document.getElementById('dataFinal');
    var lbl1 = document.getElementById('dateRangeLabel');
    var lbl2 = document.getElementById('dateRangeLabelEnd');
    if (di && df && lbl1 && lbl2) {
        var d1 = di.value ? new Date(di.value) : null;
        var d2 = df.value ? new Date(df.value) : null;
        if (d1 && d2) {
            var fmt = function(d) { return ('0' + d.getDate()).slice(-2) + '/' + ('0' + (d.getMonth() + 1)).slice(-2); };
            lbl1.textContent = fmt(d1);
            lbl2.textContent = fmt(d2);
        }
    }
}

function ymdLocal(d) {
    return d.getFullYear() + '-' +
        ('0' + (d.getMonth() + 1)).slice(-2) + '-' +
        ('0' + d.getDate()).slice(-2);
}

function aplicarPeriodoPadraoDias(days, opts) {
    opts = opts || {};
    var elDataInicial = document.getElementById('dataInicial');
    var elDataFinal = document.getElementById('dataFinal');
    if (!elDataInicial || !elDataFinal) return;
    var dias = parseInt(days, 10);
    if (!dias || dias < 1) dias = 7;
    currentPeriod = dias;
    var hoje = new Date();
    hoje = new Date(hoje.getFullYear(), hoje.getMonth(), hoje.getDate());
    var di = new Date(hoje);
    di.setDate(hoje.getDate() - dias);
    elDataInicial.value = ymdLocal(di);
    elDataFinal.value = ymdLocal(hoje);
    updateDateRangeLabel();
    syncDateRangePresetButtons(dias);
    if (!opts.skipReload) recarregarDashboard();
}

function syncDateRangePresetButtons(days) {
    var d = String(days);
    document.querySelectorAll('.btn-date-range:not(.btn-date-range-custom)').forEach(function(btn) {
        btn.classList.toggle('active', btn.dataset.days === d);
    });
}

function clearDateRangePresetButtons() {
    document.querySelectorAll('.btn-date-range:not(.btn-date-range-custom)').forEach(function(btn) {
        btn.classList.remove('active');
    });
}

function abrirCalendarioCampo(inputId) {
    var input = document.getElementById(inputId);
    if (!input) return;
    if (typeof input.showPicker === 'function') {
        try {
            input.showPicker();
            return;
        } catch (e) { /* fallback abaixo */ }
    }
    input.focus();
    input.click();
}

function setupDateRangeCalendarButtons() {
    document.querySelectorAll('.date-range-cal-btn').forEach(function(btn) {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            var id = btn.getAttribute('data-date-input');
            if (id) abrirCalendarioCampo(id);
        });
    });
}

function updateCurrentPeriodFromInputs() {
    var elDataInicial = document.getElementById('dataInicial');
    var elDataFinal = document.getElementById('dataFinal');
    if (!elDataInicial || !elDataFinal || !elDataInicial.value || !elDataFinal.value) return;
    var di = parseDashboardDateOnly(elDataInicial.value);
    var df = parseDashboardDateOnly(elDataFinal.value);
    var diff = Math.round((df.getTime() - di.getTime()) / (1000 * 60 * 60 * 24));
    currentPeriod = diff >= 0 ? diff : 0;
}

function openDateRangePopover() {
    var trigger = document.getElementById('dateRangeTrigger');
    var popover = document.getElementById('dateRangePopover');
    if (!trigger || !popover) return;
    popover.classList.add('is-open');
    popover.setAttribute('aria-hidden', 'false');
    trigger.setAttribute('aria-expanded', 'true');
}

function closeDateRangePopover() {
    var trigger = document.getElementById('dateRangeTrigger');
    var popover = document.getElementById('dateRangePopover');
    if (!popover) return;
    popover.classList.remove('is-open');
    popover.setAttribute('aria-hidden', 'true');
    if (trigger) trigger.setAttribute('aria-expanded', 'false');
}

function toggleDateRangePopover() {
    var popover = document.getElementById('dateRangePopover');
    if (!popover) return;
    if (popover.classList.contains('is-open')) closeDateRangePopover();
    else openDateRangePopover();
}

function aplicarPeriodoCustomizado(recarregar) {
    var elDataInicial = document.getElementById('dataInicial');
    var elDataFinal = document.getElementById('dataFinal');
    if (!elDataInicial || !elDataFinal || !elDataInicial.value || !elDataFinal.value) return false;
    var di = parseDashboardDateOnly(elDataInicial.value);
    var df = parseDashboardDateOnly(elDataFinal.value);
    if (di.getTime() > df.getTime()) {
        showError('A data inicial não pode ser depois da data final.');
        return false;
    }
    updateCurrentPeriodFromInputs();
    var diff = currentPeriod;
    if ([7, 14, 30].indexOf(diff) >= 0) syncDateRangePresetButtons(diff);
    else clearDateRangePresetButtons();
    updateDateRangeLabel();
    closeDateRangePopover();
    if (recarregar !== false) recarregarDashboard();
    return true;
}

// Configurar filtros de data
function setupDateFilters() {
    var elDataInicial = document.getElementById('dataInicial');
    var elDataFinal = document.getElementById('dataFinal');
    var dateRangeButtons = document.querySelectorAll('.btn-date-range:not(.btn-date-range-custom)');
    var dateRangeTrigger = document.getElementById('dateRangeTrigger');
    var dateRangePopover = document.getElementById('dateRangePopover');
    var dateRangeApply = document.getElementById('dateRangeApply');

    aplicarPeriodoPadraoDias(7, { skipReload: true });
    setupDateRangeCalendarButtons();

    dateRangeButtons.forEach(function(button) {
        button.addEventListener('click', function() {
            aplicarPeriodoPadraoDias(parseInt(this.dataset.days, 10));
        });
    });

    if (dateRangeTrigger) {
        dateRangeTrigger.addEventListener('click', function(e) {
            e.stopPropagation();
            toggleDateRangePopover();
        });
    }

    if (dateRangeApply) {
        dateRangeApply.addEventListener('click', function() {
            aplicarPeriodoCustomizado(true);
        });
    }

    if (dateRangePopover) {
        dateRangePopover.addEventListener('click', function(e) {
            e.stopPropagation();
        });
    }

    document.addEventListener('click', function() {
        closeDateRangePopover();
    });

    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') closeDateRangePopover();
    });

    elDataInicial.addEventListener('change', function() {
        clearDateRangePresetButtons();
        updateCurrentPeriodFromInputs();
        updateDateRangeLabel();
    });

    elDataFinal.addEventListener('change', function() {
        clearDateRangePresetButtons();
        updateCurrentPeriodFromInputs();
        updateDateRangeLabel();
    });

    var elFiltroConexoes = document.getElementById('filtroConexoes');
    if (elFiltroConexoes) elFiltroConexoes.addEventListener('change', recarregarDashboard);
    var elFiltroQuadro = document.getElementById('filtroQuadroBloco');
    if (elFiltroQuadro) elFiltroQuadro.addEventListener('change', recarregarApenasCRM);
    var elFiltroVendas = document.getElementById('filtroQuadroVendas');
    if (elFiltroVendas) elFiltroVendas.addEventListener('change', recarregarApenasVendas);
    var elFiltroAgend = document.getElementById('filtroQuadroAgendamentos');
    if (elFiltroAgend) elFiltroAgend.addEventListener('change', recarregarApenasAgendamentos);
}

// Recarregar dashboard
async function recarregarDashboard() {
    setEl('totalConversas', '...');
    setEl('conversasRespondidasIA', '...');
    setEl('tempoMedioAbrir', '...');
    setEl('tempoMedioConclusao', '...');
    setEl('conversasEmAberto', '...');
    setEl('conversasAguardando', '...');
    setEl('conversasFechadas', '...');
    setEl('totalDisparos', '...');
    setEl('conexoesAtivas', '...');
    setEl('totalConexoes', '...');
    setEl('mediaPorConexao', '...');
    await carregarDashboard();
}

// Atualizar dashboard
async function atualizarDashboard() {
    const btnAtualizar = document.getElementById('btnAtualizar');
    btnAtualizar.disabled = true;
    btnAtualizar.innerHTML = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="animation: spin 1s linear infinite;"><polyline points="23,4 23,10 17,10"></polyline><polyline points="1,20 1,14 7,14"></polyline><path d="M20.49 9A9 9 0 0 0 5.64 5.64L1 10m22 4l-4.64 4.36A9 9 0 0 1 3.51 15"></path></svg> Atualizando...';

    try {
        await carregarDashboard();
        showSuccess('Dashboard atualizado com sucesso!');
    } catch (error) {
        showError('Erro ao atualizar dashboard: ' + error.message);
    } finally {
        btnAtualizar.disabled = false;
        btnAtualizar.innerHTML = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="23,4 23,10 17,10"></polyline><polyline points="1,20 1,14 7,14"></polyline><path d="M20.49 9A9 9 0 0 0 5.64 5.64L1 10m22 4l-4.64 4.36A9 9 0 0 1 3.51 15"></path></svg> Atualizar';
    }
}

// Event listeners para navegação
function setupNavigation() {
    // Event listener para botao atualizar
    const btnAtualizar = document.getElementById('btnAtualizar');
    if (btnAtualizar) {
        btnAtualizar.addEventListener('click', atualizarDashboard);
    }
}

// Inicialização
async function inicializarPagina() {
    checkAuth();
    carregarVersao();
    setupNavigation();
    setupDateFilters();
    
    // Carregar dashboard
    await carregarDashboard();
}

// Executar quando o DOM estiver pronto
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', inicializarPagina);
} else {
    inicializarPagina();
}



// Logout e redirecionar para pagina de acesso bloqueado (quando status do usuário é false)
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
    if (typeof statusBloqueado !== 'undefined' && statusBloqueado) {
        return;
    }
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
    overlay.classList.add('active');
    document.body.style.overflow = 'hidden';
    
    // Garantir que o menu seja visível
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

// Sidebar: expandir só quando o mouse está na faixa de 70px (throttle para nao travar)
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

// ===== INICIALIZAÇÃO DO MENU MOBILE =====
function initMobileMenu() {
    // Fechar menu ao redimensionar para desktop (debounce para evitar múltiplos reflows)
    var resizeTimer;
    window.addEventListener('resize', function() {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(function() {
            if (window.innerWidth > 768) closeMobileMenu();
        }, 120);
    });
    
    // Um único listener no sidebar (delegação) para mobile - menos memória e mais fluido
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
    
    // Fechar menu ao clicar no overlay
    const overlay = document.getElementById('sidebarOverlay');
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
    
    // NÃO prevenir propagação no sidebar - isso estava bloqueando os cliques!
    // Removido o stopPropagation que estava impedindo a navegação
}

// Inicializar quando DOM estiver pronto
document.addEventListener('DOMContentLoaded', function() {
    initMobileMenu();
    initDarkMode();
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
    if (dashboardData && Object.keys(dashboardData).length) {
        setTimeout(() => {
            var c = dashboardData.contatos || {};
            var conv = dashboardData.conversas || {};
            renderChartContatos(c.porDia || conv.conversasPorDia || []);
            renderChartVendas((dashboardData.vendas || {}).porDia || []);
            renderChartAgendamentos((dashboardData.agendamentos || {}).porDia || []);
            renderChartDisparos((dashboardData.disparos || {}).disparosPorDia || []);
        }, 100);
    }
}

// getCookie: web/nucleo/cookies.js

// setCookie: web/nucleo/cookies.js

documentoCarregado();
