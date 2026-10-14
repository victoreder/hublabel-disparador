import { createClient } from 'virtual:supabase-telas';

const SUPABASE_URL = '__HUB_SUPABASE_URL__';
const SUPABASE_ANON_KEY = '__HUB_SUPABASE_ANON_KEY__';

const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
    auth: {
        persistSession: true,
        autoRefreshToken: true,
        detectSessionInUrl: true
    }
});

document.addEventListener('DOMContentLoaded', function() {
    initResetPassword();
});

function eyeOpenSvg() {
    return `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
        <circle cx="12" cy="12" r="3"></circle>
    </svg>`;
}
function eyeSlashSvg() {
    return `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"></path>
        <line x1="1" y1="1" x2="23" y2="23"></line>
    </svg>`;
}

function initResetPassword() {
    const resetForm = document.getElementById('resetForm');
    const newPasswordInput = document.getElementById('newPassword');
    const confirmPasswordInput = document.getElementById('confirmPassword');
    const toggleNewPassword = document.getElementById('toggleNewPassword');
    const toggleConfirmPassword = document.getElementById('toggleConfirmPassword');
    const resetBtn = document.getElementById('resetBtn');
    const btnText = document.getElementById('btnText');
    const errorMessage = document.getElementById('errorMessage');
    const successMessage = document.getElementById('successMessage');
    const passwordStrength = document.getElementById('passwordStrength');
    const strengthFill = document.getElementById('strengthFill');

    toggleNewPassword.addEventListener('click', function() {
        const type = newPasswordInput.getAttribute('type') === 'password' ? 'text' : 'password';
        newPasswordInput.setAttribute('type', type);
        const wrap = toggleNewPassword.querySelector('.eye-icon-new');
        wrap.innerHTML = type === 'password' ? eyeOpenSvg() : eyeSlashSvg();
    });

    toggleConfirmPassword.addEventListener('click', function() {
        const type = confirmPasswordInput.getAttribute('type') === 'password' ? 'text' : 'password';
        confirmPasswordInput.setAttribute('type', type);
        const wrap = toggleConfirmPassword.querySelector('.eye-icon-confirm');
        wrap.innerHTML = type === 'password' ? eyeOpenSvg() : eyeSlashSvg();
    });

    function updatePasswordStrength(password) {
        if (!password) {
            passwordStrength.textContent = '';
            strengthFill.style.width = '0%';
            strengthFill.className = 'strength-fill';
            return;
        }

        let strength = 0;
        if (password.length >= 8) strength++;
        if (password.length >= 12) strength++;
        if (/[a-z]/.test(password) && /[A-Z]/.test(password)) strength++;
        if (/\d/.test(password)) strength++;
        if (/[^a-zA-Z\d]/.test(password)) strength++;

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
        strengthFill.style.width = `${(strength / 5) * 100}%`;
        strengthFill.className = `strength-fill ${strengthClass}`;
    }

    newPasswordInput.addEventListener('input', function() {
        updatePasswordStrength(this.value);
    });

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
            resetBtn.classList.add('loading');
            resetBtn.disabled = true;
            btnText.textContent = 'Redefinindo...';
        } else {
            resetBtn.classList.remove('loading');
            resetBtn.disabled = false;
            btnText.innerHTML = `
                <i class="fa-solid fa-key"></i>
                Redefinir senha
            `;
        }
    }

    function validateForm() {
        const newPassword = newPasswordInput.value.trim();
        const confirmPassword = confirmPasswordInput.value.trim();

        if (!newPassword) {
            showError('Por favor, digite sua nova senha.');
            newPasswordInput.focus();
            return false;
        }

        if (newPassword.length < 6) {
            showError('A senha deve ter pelo menos 6 caracteres.');
            newPasswordInput.focus();
            return false;
        }

        if (!confirmPassword) {
            showError('Por favor, confirme sua nova senha.');
            confirmPasswordInput.focus();
            return false;
        }

        if (newPassword !== confirmPassword) {
            showError('As senhas não coincidem.');
            confirmPasswordInput.focus();
            return false;
        }

        return true;
    }

    resetForm.addEventListener('submit', async function(e) {
        e.preventDefault();

        successMessage.classList.remove('show');
        errorMessage.classList.remove('show');

        if (!validateForm()) {
            return;
        }

        const newPassword = newPasswordInput.value;

        setLoading(true);

        try {
            const { data: { session }, error: sessionError } = await supabase.auth.getSession();

            if (sessionError) {
                console.error('Erro ao verificar sessão:', sessionError);
                showError('Erro ao processar link de redefinição. Verifique se o link está completo.');
                setLoading(false);
                return;
            }

            if (!session) {
                console.error('Nenhuma sessão encontrada');
                showError('Link de redefinição inválido ou expirado. Solicite um novo link de redefinição de senha.');
                setLoading(false);
                return;
            }

            const { error: updateError } = await supabase.auth.updateUser({
                password: newPassword
            });

            if (updateError) {
                console.error('Erro ao atualizar senha:', updateError);
                showError(`Erro ao redefinir senha: ${updateError.message}`);
                setLoading(false);
                return;
            }

            showSuccess('Senha redefinida com sucesso! Redirecionando para login...');
            setLoading(false);

            resetForm.reset();
            updatePasswordStrength('');

            setTimeout(() => {
                window.location.href = '__HUB_BACK_URL__/login';
            }, 2000);

        } catch (error) {
            console.error('Erro ao redefinir senha:', error);
            showError('Erro ao redefinir senha. Tente novamente.');
            setLoading(false);
        }
    });
}
