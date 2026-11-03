// Importar Supabase via CDN ESM
import { createClient } from 'virtual:supabase-telas';

// Configuração do Supabase
const SUPABASE_URL = '__HUB_SUPABASE_URL__';
const SUPABASE_ANON_KEY = '__HUB_SUPABASE_ANON_KEY__';

/**
 * Inicializa o cliente Supabase global (window.supabase)
 * Esta função deve ser chamada uma vez no carregamento da pagina
 */
function initSupabase() {
    if (window.supabase) {
        console.log('✅ Supabase ja inicializado, reutilizando cliente existente');
        return window.supabase;
    }
    
    console.log('🔧 Inicializando Supabase Client...');
    window.supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
        auth: {
            persistSession: true,
            autoRefreshToken: true,
            detectSessionInUrl: true,
            storage: window.localStorage
        }
    });
    
    console.log('✅ Supabase Client inicializado e salvo em window.supabase');
    return window.supabase;
}

// Inicializar Supabase imediatamente
const supabase = initSupabase();

// Elementos do DOM
const loginForm = document.getElementById('loginForm');
const emailInput = document.getElementById('email');
const passwordInput = document.getElementById('password');
const togglePassword = document.getElementById('togglePassword');
const loginBtn = document.getElementById('loginBtn');
const btnText = document.getElementById('btnText');
const successMessage = document.getElementById('successMessage');
const errorMessage = document.getElementById('errorMessage');
const createAccountBtn = document.getElementById('createAccountBtn');
const forgotPasswordBtn = document.getElementById('forgotPasswordBtn');
const forgotPasswordModal = document.getElementById('forgotPasswordModal');
const closeForgotPasswordModalBtn = document.getElementById('closeForgotPasswordModalBtn');
const cancelForgotPasswordBtn = document.getElementById('cancelForgotPasswordBtn');
const forgotPasswordForm = document.getElementById('forgotPasswordForm');
const forgotPasswordEmailInput = document.getElementById('forgotPasswordEmail');
const submitForgotPasswordBtn = document.getElementById('submitForgotPasswordBtn');

// 🍪 Função para salvar cookies
function setCookie(name, value, days = 7) {
    const expires = new Date();
    expires.setTime(expires.getTime() + (days * 24 * 60 * 60 * 1000));
    document.cookie = `${name}=${value};expires=${expires.toUTCString()};path=/;SameSite=Strict`;
}

// Funções de feedback
function showSuccessMessage(message) {
    successMessage.textContent = message;
    successMessage.classList.add('show');
    errorMessage.classList.remove('show');
    setTimeout(() => {
        successMessage.classList.remove('show');
    }, 5000);
}

function showErrorMessage(message) {
    errorMessage.textContent = message;
    errorMessage.classList.add('show');
    successMessage.classList.remove('show');
    
    // Resetar campo de senha quando erro
    passwordInput.value = '';
    passwordInput.focus();
    
    setTimeout(() => {
        errorMessage.classList.remove('show');
    }, 5000);
}

function setLoading(loading) {
    if (loading) {
        loginBtn.classList.add('loading');
        loginBtn.disabled = true;
        btnText.textContent = 'Verificando...';
    } else {
        loginBtn.classList.remove('loading');
        loginBtn.disabled = false;
        btnText.innerHTML = `
            <i class="fa-solid fa-arrow-right-to-bracket"></i>
            Entrar na Plataforma
        `;
    }
}

// Validação em tempo real
function validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function openForgotPasswordModal() {
    forgotPasswordModal.classList.remove('hidden');
    forgotPasswordModal.classList.add('flex');
    forgotPasswordEmailInput.value = emailInput.value.trim();
    forgotPasswordEmailInput.focus();
}

function closeForgotPasswordModal() {
    forgotPasswordModal.classList.add('hidden');
    forgotPasswordModal.classList.remove('flex');
    forgotPasswordForm.reset();
}

async function solicitarRedefinicaoSenha(email) {
    if (!email) {
        showToastError('Digite um e-mail para redefinir a senha.');
        return;
    }

    if (!validateEmail(email)) {
        showToastError('Digite um e-mail válido.');
        return;
    }

    submitForgotPasswordBtn.disabled = true;
    submitForgotPasswordBtn.textContent = 'Enviando...';

    try {
        const { error } = await supabase.auth.resetPasswordForEmail(email, {
            redirectTo: '__HUB_BACK_URL__/redefinir-senha',
        });

        if (error) {
            showToastError(`Erro ao enviar e-mail: ${error.message}`);
            return;
        }

        showToastSuccess(`E-mail de redefinição enviado para ${email}`);
        closeForgotPasswordModal();
    } catch (error) {
        showToastError('Erro ao enviar e-mail de redefinição. Tente novamente.');
        console.error('Erro ao solicitar redefinição de senha:', error);
    } finally {
        submitForgotPasswordBtn.disabled = false;
        submitForgotPasswordBtn.textContent = 'Redefinir senha';
    }
}

function validateForm() {
    const email = emailInput.value.trim();
    const password = passwordInput.value.trim();
    
    if (!email) {
        showErrorMessage('Por favor, digite seu e-mail.');
        emailInput.focus();
        return false;
    }
    
    if (!validateEmail(email)) {
        showErrorMessage('Por favor, digite um e-mail válido.');
        emailInput.focus();
        return false;
    }
    
    if (!password) {
        showErrorMessage('Por favor, digite sua senha.');
        passwordInput.focus();
        return false;
    }
    
    if (password.length < 6) {
        showErrorMessage('A senha deve ter pelo menos 6 caracteres.');
        passwordInput.focus();
        return false;
    }
    
    return true;
}



async function loginPeloServidor(email, password) {
    let resp;
    try {
        resp = await fetch('__HUB_BACK_URL__/auth/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email: email, password: password })
        });
    } catch (e) {
        return { data: null, error: { message: 'Não foi possível conectar. Verifique sua internet.', doServidor: true } };
    }
    const body = await resp.json().catch(() => ({}));
    if (!resp.ok || !body.session) {
        return { data: null, error: { message: body.error || 'Erro ao fazer login.', doServidor: true } };
    }
    const { data, error } = await supabase.auth.setSession({
        access_token: body.session.access_token,
        refresh_token: body.session.refresh_token
    });
    return { data: data, error: error, trocarSenha: body.trocarSenha === true };
}

// Depois que a sessão está gravada: confere o usuário/conta, salva o cookie e redireciona.
async function finalizarLogin(primeiroAcesso) {
    console.log('✅ Login realizado com sucesso!');
    console.log('✅ Sessão salva automaticamente no localStorage');

    // Verificar se a sessão foi salva
    const { data: { session: verifySession } } = await supabase.auth.getSession();
    if (verifySession && verifySession.access_token) {
        console.log('✅ Sessão verificada e access_token presente:', verifySession.access_token.substring(0, 20) + '...');
    } else {
        console.warn('⚠️ Sessão nao encontrada após login');
    }

    // Buscar o usuário do Supabase Auth para pegar o auth_user_id
    const { data: { user }, error: userError } = await supabase.auth.getUser();

    if (userError || !user) {
        console.error('Erro ao buscar usuário:', userError);
        showErrorMessage('❌ Erro ao buscar informacoes do usuário. Tente novamente.');
        return;
    }

    console.log('🔍 Buscando usuário na tabela SAAS_Usuarios com auth_user_id:', user.id);

    // Consultar a tabela SAAS_Usuarios usando auth_user_id (id e status)
    const { data: usuarioData, error: usuarioError } = await supabase
        .from('SAAS_Usuarios')
        .select('contaId, super_admin, SAAS_Contas(status)')
        .eq('auth_user_id', user.id)
        .single();

    if (usuarioError) {
        console.error('Erro ao buscar usuário na tabela SAAS_Usuarios:', usuarioError);
        showErrorMessage('❌ Erro ao buscar informacoes do usuário. Tente novamente.');
        return;
    }

    if (!usuarioData || !usuarioData.contaId) {
        console.error('Usuário nao encontrado na tabela SAAS_Usuarios');
        showErrorMessage('❌ Usuário nao encontrado. Entre em contato com o suporte.');
        return;
    }

    // Se status for false, fazer logout e redirecionar para acesso-bloqueado
    const status = usuarioData?.SAAS_Contas?.status;
    if (status === false) {
        console.warn('⚠️ Usuário com status inativo. Redirecionando para acesso-bloqueado.');

        // Fazer logout do Supabase
        try {
            await supabase.auth.signOut();
        } catch (e) {
            console.warn('Erro ao fazer signOut:', e);
        }

        // Limpar todos os cookies
        document.cookie = 'userId=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;';
        document.cookie = 'idLista=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;';
        document.cookie = 'idConexao=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;';
        document.cookie = 'idDisparo=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;';

        // Limpar storage
        sessionStorage.clear();
        localStorage.clear();

        // Redirecionar para pagina de acesso bloqueado
        window.location.replace('__HUB_BACK_URL__/acesso-bloqueado');
        return;
    }

    console.log('✅ Usuário encontrado na tabela SAAS_Usuarios. contaId:', usuarioData.contaId);

    // Salvar o contaId nos cookies como userId (compatibilidade)
    setCookie('userId', usuarioData.contaId, 7); // 7 dias de duração
    console.log('✅ contaId salvo nos cookies:', usuarioData.contaId);

    // Primeiro acesso do super admin: direto para Admin → Personalização (cores, logo, nome).
    if (primeiroAcesso && usuarioData.super_admin === true) {
        window.location.href = '__HUB_BACK_URL__/adminpannel#personalizacao';
        return;
    }

    // Redirecionar para o dashboard
    window.location.href = '__HUB_BACK_URL__/dashboard';
}

// Submissão do formulário
loginForm.addEventListener('submit', async function(e) {
    e.preventDefault();
    
    // Verificar se ja está logado antes de processar o formulário
    if (await checkExistingLogin()) {
        return; // Se ja está logado, nao processar o formulário
    }
    
    // Limpar mensagens anteriores
    successMessage.classList.remove('show');
    errorMessage.classList.remove('show');
    
    // Validar formulário
    if (!validateForm()) {
        return;
    }
    
    const email = emailInput.value.trim();
    const password = passwordInput.value.trim();
    
    setLoading(true);
    
    try {
        console.log('Enviando requisição de login via Supabase Auth...');
        
        // Login pelo servidor (conta tentativas erradas e bloqueia após o limite);
        // a sessão devolvida é gravada no supabase-js como antes.
        const { data, error, trocarSenha } = await loginPeloServidor(email, password);
        
        if (error) {
            console.error('Erro no login:', error);
            
            if (error.doServidor) {
                showErrorMessage('❌ ' + error.message);
                return;
            }
            
            // Tratar erros específicos do Supabase
            if (error.message.includes('Invalid login credentials') || 
                error.message.includes('Email not confirmed') ||
                error.message.includes('User not found')) {
                showErrorMessage('❌ E-mail ou senha incorretos. Tente novamente.');
            } else {
                showErrorMessage(`❌ Erro ao fazer login: ${error.message}`);
            }
            return;
        }
        
        if (data && data.session) {
            // Entrou com a senha padrão: as telas do sistema abrem o popup para criar a senha nova.
            try {
                if (trocarSenha) localStorage.setItem('hub_trocar_senha', '1');
                else localStorage.removeItem('hub_trocar_senha');
            } catch (e) {}
            await finalizarLogin(trocarSenha);
        } else {
            showErrorMessage('❌ Erro: Sessão nao criada. Tente novamente.');
        }
        
    } catch (error) {
        console.error('Erro no login:', error);
        showErrorMessage(`❌ Erro ao fazer login: ${error.message}`);
    } finally {
        setLoading(false);
    }
});

// Funcionalidade do botao de mostrar/ocultar senha
togglePassword.addEventListener('click', function() {
    const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
    passwordInput.setAttribute('type', type);
    
    // Trocar ícone
    const eyeIcon = togglePassword.querySelector('.eye-icon');
    if (type === 'password') {
        eyeIcon.innerHTML = `
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
                <circle cx="12" cy="12" r="3"></circle>
            </svg>
        `;
    } else {
        eyeIcon.innerHTML = `
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"></path>
                <line x1="1" y1="1" x2="23" y2="23"></line>
            </svg>
        `;
    }
});

// Limpar mensagens quando o usuário começar a digitar
emailInput.addEventListener('input', function() {
    if (errorMessage.classList.contains('show')) {
        errorMessage.classList.remove('show');
    }
});

passwordInput.addEventListener('input', function() {
    if (errorMessage.classList.contains('show')) {
        errorMessage.classList.remove('show');
    }
});

forgotPasswordBtn.addEventListener('click', openForgotPasswordModal);
closeForgotPasswordModalBtn.addEventListener('click', closeForgotPasswordModal);
cancelForgotPasswordBtn.addEventListener('click', closeForgotPasswordModal);

forgotPasswordModal.addEventListener('click', function(event) {
    if (event.target === forgotPasswordModal) {
        closeForgotPasswordModal();
    }
});

forgotPasswordForm.addEventListener('submit', async function(event) {
    event.preventDefault();
    const email = forgotPasswordEmailInput.value.trim();
    await solicitarRedefinicaoSenha(email);
});

document.addEventListener('keydown', function(event) {
    if (event.key === 'Escape' && !forgotPasswordModal.classList.contains('hidden')) {
        closeForgotPasswordModal();
    }
});

// Enter para submeter
passwordInput.addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        loginForm.dispatchEvent(new Event('submit'));
    }
});

// Auto focus no email
emailInput.focus();

// ===== VERIFICAÇÃO AUTOMÁTICA DE LOGIN =====
async function checkExistingLogin() {
    try {
        // Garantir que o Supabase está inicializado
        if (!window.supabase && !supabase) {
            return false;
        }
        
        const supabaseClient = window.supabase || supabase;
        const { data: { session }, error } = await supabaseClient.auth.getSession();
        
        if (error) {
            console.error('Erro ao verificar sessão:', error);
            return false;
        }
        
        if (!session || !session.access_token) {
            return false;
        }
        
        // Verificar na tabela SAAS_Usuarios e SAAS_Contas(status) antes de redirecionar
        const { data: { user }, error: userError } = await supabaseClient.auth.getUser();
        if (userError || !user) {
            return false;
        }
        
        const { data: usuarioData, error: usuarioError } = await supabaseClient
            .from('SAAS_Usuarios')
            .select('contaId, SAAS_Contas(status)')
            .eq('auth_user_id', user.id)
            .single();
        
        if (usuarioError || !usuarioData || !usuarioData.contaId) {
            await supabaseClient.auth.signOut();
            return false;
        }
        
        if (usuarioData?.SAAS_Contas?.status === false) {
            await supabaseClient.auth.signOut();
            document.cookie = 'userId=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;';
            sessionStorage.clear();
            localStorage.clear();
            window.location.replace('__HUB_BACK_URL__/acesso-bloqueado');
            return true;
        }
        
        // Sessão válida, usuário existe e conta ativa: redirecionar para o dashboard
        window.location.replace('__HUB_BACK_URL__/dashboard');
        return true;
    } catch (error) {
        console.error('Erro ao verificar sessão:', error);
        return false;
    }
}

// Verificar login existente ao carregar a pagina
document.addEventListener('DOMContentLoaded', async function() {
    // Verificar imediatamente, sem delays
    await checkExistingLogin();
});


// Função para lidar com "Crie uma conta gratuita"
createAccountBtn.addEventListener('click', function() {
    // Redirecionar diretamente para a pagina de cadastro
    window.location.href = '__HUB_BACK_URL__/cadastrar';
});

console.log('Script de login carregado com sucesso');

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

// Funções de toast (usadas apenas para notificações toast, nao para mensagens inline)
function showToastSuccess(message) {
    showToast(message, 'success');
}

function showToastError(message) {
    showToast(message, 'error');
}
