// URL do endpoint de cadastro (POST com body: nome, telefone, senha, email)
const CADASTRO_URL = '__HUB_BACK_URL__/usuario-gratis';

// Aguardar DOM estar pronto antes de acessar elementos
document.addEventListener('DOMContentLoaded', function() {
    initCadastro();
});

function initCadastro() {
    // Elementos do DOM
    const cadastroForm = document.getElementById('cadastroForm');
    const nomeInput = document.getElementById('nome');
    const emailInput = document.getElementById('email');
    const telefoneInput = document.getElementById('telefone');
    const senhaInput = document.getElementById('senha');
    const confirmarSenhaInput = document.getElementById('confirmarSenha');
    const toggleSenha = document.getElementById('toggleSenha');
    const toggleConfirmarSenha = document.getElementById('toggleConfirmarSenha');
    const cadastroBtn = document.getElementById('cadastroBtn');
    const btnText = document.getElementById('btnText');
    const successMessage = document.getElementById('successMessage');
    const errorMessage = document.getElementById('errorMessage');
    const passwordStrength = document.getElementById('passwordStrength');
    const strengthFill = document.getElementById('strengthFill');

    // Máscara para telefone
    function maskPhone(value) {
    return value
        .replace(/\D/g, '')
        .replace(/(\d{2})(\d)/, '($1) $2')
        .replace(/(\d{5})(\d)/, '$1-$2')
        .replace(/(-\d{4})\d+?$/, '$1');
}

    // Aplicar máscara no telefone
    telefoneInput.addEventListener('input', function(e) {
        e.target.value = maskPhone(e.target.value);
    });

    // Função para verificar força da senha
    function checkPasswordStrength(password) {
    let strength = 0;
    let feedback = [];

    if (password.length >= 8) strength += 1;
    else feedback.push('Pelo menos 8 caracteres');

    if (/[a-z]/.test(password)) strength += 1;
    else feedback.push('Uma letra minúscula');

    if (/[A-Z]/.test(password)) strength += 1;
    else feedback.push('Uma letra maiúscula');

    if (/[0-9]/.test(password)) strength += 1;
    else feedback.push('Um numero');

    if (/[^A-Za-z0-9]/.test(password)) strength += 1;
    else feedback.push('Um caractere especial');

        return { strength, feedback };
    }

    // Atualizar indicador de força da senha
    function updatePasswordStrength(password) {
    const { strength, feedback } = checkPasswordStrength(password);
    
    strengthFill.className = 'strength-fill';
    
    if (password.length === 0) {
        passwordStrength.textContent = '';
        strengthFill.style.width = '0%';
        return;
    }

    let strengthText = '';
    let strengthClass = '';

    if (strength <= 1) {
        strengthText = 'Senha fraca';
        strengthClass = 'strength-weak';
    } else if (strength <= 2) {
        strengthText = 'Senha média';
        strengthClass = 'strength-medium';
    } else if (strength <= 3) {
        strengthText = 'Senha forte';
        strengthClass = 'strength-strong';
    } else {
        strengthText = 'Senha muito forte';
        strengthClass = 'strength-very-strong';
    }

        passwordStrength.textContent = strengthText;
        strengthFill.classList.add(strengthClass);
    }

    // Monitorar mudanças na senha
    senhaInput.addEventListener('input', function() {
        updatePasswordStrength(this.value);
    });

    // Funções de feedback
    function showSuccess(message) {
    successMessage.textContent = message;
    successMessage.classList.add('show');
    errorMessage.classList.remove('show');
    setTimeout(() => {
        successMessage.classList.remove('show');
    }, 5000);
}

function showError(message) {
    errorMessage.textContent = message;
    errorMessage.classList.add('show');
    successMessage.classList.remove('show');
    setTimeout(() => {
        errorMessage.classList.remove('show');
    }, 5000);
    }

    function setLoading(loading) {
    if (loading) {
        cadastroBtn.classList.add('loading');
        cadastroBtn.disabled = true;
        btnText.textContent = 'Criando conta...';
    } else {
        cadastroBtn.classList.remove('loading');
        cadastroBtn.disabled = false;
        btnText.innerHTML = `
            <i class="fa-regular fa-user"></i>
            Criar Conta Gratuita
        `;
    }
    }

    // Validações
    function validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }

    function validatePhone(phone) {
        const phoneRegex = /^\(\d{2}\) \d{5}-\d{4}$/;
        return phoneRegex.test(phone);
    }

    function validatePassword(password) {
        const { strength } = checkPasswordStrength(password);
        return strength >= 3; // Pelo menos 3 critérios atendidos
    }

    function validateForm() {
    const nome = nomeInput.value.trim();
    const email = emailInput.value.trim();
    const telefone = telefoneInput.value.trim();
    const senha = senhaInput.value;
    const confirmarSenha = confirmarSenhaInput.value;
    
    if (!nome) {
        showError('Por favor, digite seu nome completo.');
        nomeInput.focus();
        return false;
    }
    
    if (nome.length < 3) {
        showError('O nome deve ter pelo menos 3 caracteres.');
        nomeInput.focus();
        return false;
    }
    
    if (!email) {
        showError('Por favor, digite seu e-mail.');
        emailInput.focus();
        return false;
    }
    
    if (!validateEmail(email)) {
        showError('Por favor, digite um e-mail válido.');
        emailInput.focus();
        return false;
    }
    
    if (!telefone) {
        showError('Por favor, digite seu telefone.');
        telefoneInput.focus();
        return false;
    }
    
    if (!validatePhone(telefone)) {
        showError('Por favor, digite um telefone válido no formato (11) 99999-9999.');
        telefoneInput.focus();
        return false;
    }
    
    if (!senha) {
        showError('Por favor, digite sua senha.');
        senhaInput.focus();
        return false;
    }
    
    if (!validatePassword(senha)) {
        showError('A senha deve ser mais forte. Use pelo menos 8 caracteres, incluindo letras maiúsculas, minúsculas, numeros e caracteres especiais.');
        senhaInput.focus();
        return false;
    }
    
    if (senha !== confirmarSenha) {
        showError('As senhas nao coincidem.');
        confirmarSenhaInput.focus();
        return false;
    }
    
        return true;
    }

    // Extrai mensagem de erro amigável da resposta do webhook
    function extrairMensagemErroCadastro(result, status) {
        let raw = '';
        if (result.error && result.error.message) {
            raw = result.error.message;
            const jsonMatch = raw.match(/"msg"\s*:\s*"([^"]+)"/);
            if (jsonMatch) raw = jsonMatch[1].replace(/\\"/g, '"');
        }
        if (!raw) raw = result.message || result.msg || result.error || (typeof result.error === 'string' ? result.error : '');
        if (typeof raw !== 'string') raw = String(raw || '');

        const msg = raw.toLowerCase();
        if (msg.includes('invalid format') || msg.includes('validate email') || msg.includes('email inválido') || msg.includes('invalid email')) {
            return 'E-mail inválido. Verifique o formato (ex: usuario@dominio.com), sem espaços.';
        }
        if (msg.includes('already registered') || msg.includes('already been registered') || msg.includes('email_exists') || msg.includes('already exists') || msg.includes('ja cadastrado') || msg.includes('duplicate')) {
            return 'Este e-mail ja está cadastrado.';
        }
        if (msg.includes('password') || msg.includes('senha') || msg.includes('too short') || msg.includes('weak')) {
            return 'A senha nao atende aos requisitos. Use no minimo 8 caracteres, incluindo maiúsculas, minúsculas, numeros e caracteres especiais.';
        }
        if (msg.includes('validation_failed') || msg.includes('validation failed')) {
            return raw || 'Erro de validação. Verifique os dados enviados.';
        }
        return raw || `Erro ao criar conta (${status || 'erro'}).`;
    }

    // Submissão do formulário
    cadastroForm.addEventListener('submit', async function(e) {
    e.preventDefault();
    
    // Limpar mensagens anteriores
    successMessage.classList.remove('show');
    errorMessage.classList.remove('show');
    
    // Validar formulário
    if (!validateForm()) {
        return;
    }
    
    const formData = {
        nome: nomeInput.value.trim(),
        email: emailInput.value.trim(),
        telefone: telefoneInput.value.trim(),
        senha: senhaInput.value
    };
    
    setLoading(true);
    
    try {
        console.log('🚀 Enviando dados de cadastro (body)...');
        console.log('📋 Dados do formulário:', formData);
        
        const response = await fetch(CADASTRO_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(formData)
        });
        
        const result = await response.json().catch(() => ({}));
        
        if (!response.ok) {
            const msg = extrairMensagemErroCadastro(result, response.status);
            showError(msg.startsWith('❌') ? msg : `❌ ${msg}`);
            setLoading(false);
            return;
        }

        if (result.error && result.error.message) {
            const msg = extrairMensagemErroCadastro(result, result.error.status || 400);
            showError(msg.startsWith('❌') ? msg : `❌ ${msg}`);
            setLoading(false);
            return;
        }
        
        console.log('✅ Cadastro realizado com sucesso:', result);
        showSuccess(result.message || result.msg || '✅ Conta criada com sucesso! Redirecionando...');
        
        cadastroForm.reset();
        updatePasswordStrength('');
        
        setTimeout(() => {
            window.location.href = '__HUB_BACK_URL__/login';
        }, 2000);
        
    } catch (error) {
        console.error('Erro no cadastro:', error);
        let msg = error.message || 'Erro desconhecido. Tente novamente.';
        if (msg.includes('Failed to fetch') || msg.includes('NetworkError') || msg.includes('Network request failed') || error.name === 'TypeError') {
            msg = 'Erro de conexao. Verifique sua internet e tente novamente.';
        }
        showError(`❌ ${msg}`);
    } finally {
        setLoading(false);
    }
    });

    // Funcionalidade dos botões de mostrar/ocultar senha
    toggleSenha.addEventListener('click', function() {
    const type = senhaInput.getAttribute('type') === 'password' ? 'text' : 'password';
    senhaInput.setAttribute('type', type);
    
    const eyeIcon = toggleSenha.querySelector('.eye-icon');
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

    toggleConfirmarSenha.addEventListener('click', function() {
    const type = confirmarSenhaInput.getAttribute('type') === 'password' ? 'text' : 'password';
    confirmarSenhaInput.setAttribute('type', type);
    
    const eyeIcon = toggleConfirmarSenha.querySelector('.eye-icon');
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
    [nomeInput, emailInput, telefoneInput, senhaInput, confirmarSenhaInput].forEach(input => {
        input.addEventListener('input', function() {
            if (errorMessage.classList.contains('show')) {
                errorMessage.classList.remove('show');
            }
    });
    });

    // Enter para submeter
    confirmarSenhaInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
        cadastroForm.dispatchEvent(new Event('submit'));
    }
    });

    // Auto focus no nome
    nomeInput.focus();

    console.log('Script de cadastro carregado com sucesso');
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

// Funções showSuccess e showError ja estao definidas acima (linhas 944-960)
// Removidas duplicatas para evitar erro de sintaxe
