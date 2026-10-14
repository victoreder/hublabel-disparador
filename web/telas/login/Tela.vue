<template>
    <div class="toast-container" id="toastContainer"></div>

    <div class="flex flex-1 w-full min-h-screen">
        <div class="w-full lg:w-1/2 flex flex-col items-center justify-center p-8 sm:p-12 relative">
            <div class="w-full max-w-md mx-auto flex flex-col justify-center min-h-full py-8 lg:py-12">

                <div class="mb-10 text-center">
                    <img src="__HUB_LOGO_URL__" alt="__HUB_NOME__" class="h-12 sm:h-14 w-auto max-w-[min(100%,320px)] object-contain object-center mx-auto" width="320" height="112" onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';">
                    <div class="flex items-center justify-center gap-3" style="display: none;">
                        <div class="w-10 h-10 rounded-xl bg-brand-500 text-white flex items-center justify-center text-xl font-bold shadow-[0_4px_14px_rgba(37,211,102,0.35)] shrink-0">__HUB_INICIAL__</div>
                        <span class="font-extrabold text-2xl tracking-tight text-slate-900">__HUB_NOME__</span>
                    </div>
                </div>

                <h1 class="text-3xl font-extrabold text-slate-900 mb-2 tracking-tight text-center">Bem-vindo de volta! 👋</h1>
                <p class="text-slate-500 font-medium mb-8 text-center">Digite suas credenciais para acessar sua conta.</p>

                <form id="loginForm" class="space-y-5 w-full">
                    <div class="success-message rounded-xl border border-success-200 bg-success-50 text-success-800 text-sm font-semibold text-center py-3 px-4" id="successMessage"></div>
                    <div class="error-message rounded-xl border border-red-200 bg-red-50 text-red-800 text-sm font-semibold text-center py-3 px-4" id="errorMessage"></div>

                    <div>
                        <label class="block text-sm font-bold text-slate-700 mb-2" for="email">E-mail <span class="text-brand-500">*</span></label>
                        <div class="relative">
                            <div class="absolute inset-y-0 left-0 flex items-center pl-4 pointer-events-none">
                                <i class="fa-regular fa-envelope text-slate-400 text-sm"></i>
                            </div>
                            <input type="email" id="email" name="email" placeholder="seu@email.com" required autocomplete="email" class="w-full bg-white border border-slate-200 rounded-xl pl-11 pr-4 py-3.5 text-sm font-semibold text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-brand-500 focus:ring-4 focus:ring-brand-500/10 transition-all shadow-sm">
                        </div>
                    </div>

                    <div>
                        <label class="block text-sm font-bold text-slate-700 mb-2" for="password">Senha <span class="text-brand-500">*</span></label>
                        <div class="relative">
                            <div class="absolute inset-y-0 left-0 flex items-center pl-4 pointer-events-none">
                                <i class="fa-solid fa-lock text-slate-400 text-sm"></i>
                            </div>
                            <input type="password" id="password" name="password" placeholder="Digite sua senha" required autocomplete="current-password" class="w-full bg-white border border-slate-200 rounded-xl pl-11 pr-12 py-3.5 text-sm font-semibold text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-brand-500 focus:ring-4 focus:ring-brand-500/10 transition-all shadow-sm">
                            <button type="button" class="absolute inset-y-0 right-0 flex items-center pr-4 text-slate-400 hover:text-slate-600 transition-colors" id="togglePassword" aria-label="Mostrar ou ocultar senha">
                                <span class="eye-icon flex items-center justify-center">
                                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                        <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
                                        <circle cx="12" cy="12" r="3"></circle>
                                    </svg>
                                </span>
                            </button>
                        </div>
                    </div>

                    <div class="flex justify-end -mt-2">
                        <button type="button" id="forgotPasswordBtn" class="text-sm font-bold text-hub-cor hover:underline bg-transparent border-0 cursor-pointer p-0">
                            Esqueci minha senha
                        </button>
                    </div>

                    <button type="submit" class="login-btn w-full bg-hub-cor disabled:hover:bg-hub-cor text-white font-extrabold py-4 rounded-xl transition-all hover:-translate-y-0.5 disabled:transform-none mt-2 flex items-center justify-center gap-2 disabled:opacity-70" id="loginBtn">
                        <div class="loading-spinner"></div>
                        <span id="btnText" class="inline-flex items-center justify-center gap-2">
                            <i class="fa-solid fa-arrow-right-to-bracket"></i>
                            Entrar na Plataforma
                        </span>
                    </button>

                    <div class="flex items-start gap-2 bg-brand-50 border border-brand-100 rounded-lg p-3">
                        <i class="fa-solid fa-shield-halved text-brand-500 text-sm mt-0.5 shrink-0"></i>
                        <span class="text-xs font-bold text-brand-800 leading-snug">Os seus dados estão protegidos com criptografia de ponta a ponta.</span>
                    </div>
                </form>

                <div class="mt-8 text-center">
                    <p class="text-sm font-medium text-slate-500">Ainda não tem uma conta?
                        <button type="button" id="createAccountBtn" class="text-hub-cor font-extrabold hover:underline bg-transparent border-0 cursor-pointer p-0 font-inherit">Crie uma conta grátis</button>
                    </p>
                </div>
            </div>

            <div class="w-full text-center mt-auto pt-8 pb-4">
                <p class="text-[11px] font-bold text-slate-400 uppercase tracking-widest">© 2026 • Plataforma segura e confiável</p>
            </div>
        </div>

        <div class="hidden lg:flex w-1/2 bg-slate-900 relative overflow-hidden items-center justify-center p-12">
            <div class="absolute inset-0 bg-pattern opacity-10"></div>
            <div class="absolute -top-40 -right-40 w-[600px] h-[600px] bg-brand-500 rounded-full blur-[120px] opacity-20 animate-pulse"></div>
            <div class="absolute -bottom-40 -left-40 w-[600px] h-[600px] bg-blue-600 rounded-full blur-[120px] opacity-20"></div>

            <div class="relative z-10 w-full max-w-lg text-left">
                <div class="flex gap-4 mb-8">
                    <div class="w-12 h-12 rounded-xl bg-white/10 backdrop-blur-md flex items-center justify-center text-white border border-white/20 shadow-xl">
                        <i class="fa-brands fa-whatsapp text-2xl"></i>
                    </div>
                    <div class="login-robot-badge w-12 h-12 rounded-xl flex items-center justify-center text-white border transform -translate-y-2">
                        <i class="fa-solid fa-robot text-xl"></i>
                    </div>
                    <div class="w-12 h-12 rounded-xl bg-white/10 backdrop-blur-md flex items-center justify-center text-white border border-white/20 shadow-xl">
                        <i class="fa-solid fa-chart-line text-xl"></i>
                    </div>
                </div>

                <h2 class="text-4xl font-black text-white leading-tight mb-6">
                    Automatize o seu WhatsApp e <span class="text-brand-500">escale as suas vendas.</span>
                </h2>
                <p class="text-lg text-slate-300 font-medium leading-relaxed">
                    Transforme mensagens em receitas com a plataforma completa de CRM, Disparos e Agentes IA. Tudo o que precisa para vender mais e melhor.
                </p>
            </div>
        </div>
    </div>

    <div id="forgotPasswordModal" class="fixed inset-0 z-[10001] hidden items-center justify-center bg-slate-900/60 p-4">
        <div class="w-full max-w-md rounded-2xl bg-white shadow-2xl border border-slate-200 p-6">
            <div class="flex items-start justify-between gap-4 mb-4">
                <div>
                    <h3 class="text-xl font-extrabold text-slate-900">Redefinir senha</h3>
                    <p class="text-sm text-slate-500 mt-1">Digite o e-mail da conta para receber o link de redefinição.</p>
                </div>
                <button type="button" id="closeForgotPasswordModalBtn" class="text-slate-400 hover:text-slate-600 text-lg leading-none bg-transparent border-0 cursor-pointer" aria-label="Fechar popup">
                    <i class="fa-solid fa-xmark"></i>
                </button>
            </div>

            <form id="forgotPasswordForm" class="space-y-4">
                <div>
                    <label class="block text-sm font-bold text-slate-700 mb-2" for="forgotPasswordEmail">E-mail</label>
                    <input type="email" id="forgotPasswordEmail" placeholder="seu@email.com" required autocomplete="email" class="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 text-sm font-semibold text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-brand-500 focus:ring-4 focus:ring-brand-500/10 transition-all shadow-sm">
                </div>

                <div class="flex items-center justify-end gap-3 pt-1">
                    <button type="button" id="cancelForgotPasswordBtn" class="px-4 py-2.5 rounded-lg border border-slate-200 text-slate-700 text-sm font-bold hover:bg-slate-50 transition-colors">
                        Cancelar
                    </button>
                    <button type="submit" id="submitForgotPasswordBtn" class="px-4 py-2.5 rounded-lg bg-hub-cor text-white text-sm font-extrabold transition-colors">
                        Redefinir senha
                    </button>
                </div>
            </form>
        </div>
    </div>
</template>
