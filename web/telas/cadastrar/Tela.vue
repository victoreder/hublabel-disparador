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

                <h1 class="text-3xl font-extrabold text-slate-900 mb-2 tracking-tight text-center">Crie sua conta</h1>
                <p class="text-slate-500 font-medium mb-8 text-center">Preencha os dados abaixo para começar a usar a plataforma gratuitamente.</p>

                <div class="cadastro-form w-full">
                    <form id="cadastroForm" class="space-y-4">
                        <div class="success-message rounded-xl border border-success-200 bg-success-50 text-success-800 text-sm font-semibold text-center py-3 px-4" id="successMessage"></div>
                        <div class="error-message rounded-xl border border-red-200 bg-red-50 text-red-800 text-sm font-semibold text-center py-3 px-4" id="errorMessage"></div>

                        <div>
                            <label class="block text-sm font-bold text-slate-700 mb-1.5" for="nome">Nome Completo <span class="text-brand-500">*</span></label>
                            <input type="text" id="nome" name="nome" placeholder="Ex: João Silva" required autocomplete="name" class="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 text-sm font-semibold text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-brand-500 focus:ring-4 focus:ring-brand-500/10 transition-all shadow-sm">
                        </div>

                        <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div>
                                <label class="block text-sm font-bold text-slate-700 mb-1.5" for="email">E-mail <span class="text-brand-500">*</span></label>
                                <input type="email" id="email" name="email" placeholder="seu@email.com" required autocomplete="email" class="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 text-sm font-semibold text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-brand-500 focus:ring-4 focus:ring-brand-500/10 transition-all shadow-sm">
                            </div>
                            <div>
                                <label class="block text-sm font-bold text-slate-700 mb-1.5" for="telefone">Telefone <span class="text-brand-500">*</span></label>
                                <input type="tel" id="telefone" name="telefone" placeholder="(11) 99999-9999" required autocomplete="tel" class="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 text-sm font-semibold text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-brand-500 focus:ring-4 focus:ring-brand-500/10 transition-all shadow-sm">
                            </div>
                        </div>

                        <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div>
                                <label class="block text-sm font-bold text-slate-700 mb-1.5" for="senha">Senha <span class="text-brand-500">*</span></label>
                                <div class="relative password-container">
                                    <input type="password" id="senha" name="senha" placeholder="Mín. 8 caracteres" required autocomplete="new-password" class="w-full bg-white border border-slate-200 rounded-xl pl-4 pr-11 py-3 text-sm font-semibold text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-brand-500 focus:ring-4 focus:ring-brand-500/10 transition-all shadow-sm">
                                    <button type="button" class="toggle-password absolute inset-y-0 right-0 flex items-center pr-3 text-slate-400 hover:text-slate-600 transition-colors bg-transparent border-0 cursor-pointer" id="toggleSenha" aria-label="Mostrar ou ocultar senha">
                                        <span class="eye-icon flex items-center justify-center">
                                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                                <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
                                                <circle cx="12" cy="12" r="3"></circle>
                                            </svg>
                                        </span>
                                    </button>
                                </div>
                                <div class="password-strength" id="passwordStrength"></div>
                                <div class="strength-bar">
                                    <div class="strength-fill" id="strengthFill"></div>
                                </div>
                            </div>
                            <div>
                                <label class="block text-sm font-bold text-slate-700 mb-1.5" for="confirmarSenha">Confirmar senha <span class="text-brand-500">*</span></label>
                                <div class="relative password-container">
                                    <input type="password" id="confirmarSenha" name="confirmarSenha" placeholder="Repita a senha" required autocomplete="new-password" class="w-full bg-white border border-slate-200 rounded-xl pl-4 pr-11 py-3 text-sm font-semibold text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-brand-500 focus:ring-4 focus:ring-brand-500/10 transition-all shadow-sm">
                                    <button type="button" class="toggle-password absolute inset-y-0 right-0 flex items-center pr-3 text-slate-400 hover:text-slate-600 transition-colors bg-transparent border-0 cursor-pointer" id="toggleConfirmarSenha" aria-label="Mostrar ou ocultar confirmação">
                                        <span class="eye-icon flex items-center justify-center">
                                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                                <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
                                                <circle cx="12" cy="12" r="3"></circle>
                                            </svg>
                                        </span>
                                    </button>
                                </div>
                            </div>
                        </div>

                        <button type="submit" class="cadastro-btn w-full bg-hub-cor disabled:hover:bg-hub-cor text-white font-extrabold py-4 rounded-xl transition-all hover:-translate-y-0.5 disabled:transform-none mt-4 flex items-center justify-center gap-2 disabled:opacity-70" id="cadastroBtn">
                            <div class="loading-spinner"></div>
                            <span id="btnText" class="inline-flex items-center justify-center gap-2">
                                <i class="fa-regular fa-user"></i>
                                Criar Conta Gratuita
                            </span>
                        </button>

                        <div class="mt-6 text-center">
                            <p class="text-sm font-medium text-slate-500">Já tem uma conta?
                                <a href="__HUB_BACK_URL__/login" class="text-slate-900 font-extrabold hover:underline" id="loginLinkBtn">Fazer Login</a>
                            </p>
                        </div>
                    </form>

                    <div class="flex items-start gap-2 bg-brand-50 border border-brand-100 rounded-lg p-3 mt-6">
                        <i class="fa-solid fa-shield-halved text-brand-500 text-sm mt-0.5 shrink-0"></i>
                        <span class="text-xs font-bold text-brand-800 leading-snug">Os seus dados estão protegidos com criptografia de ponta a ponta.</span>
                    </div>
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
                    <div class="cadastro-robot-badge w-12 h-12 rounded-xl flex items-center justify-center text-white border transform -translate-y-2">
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
</template>
