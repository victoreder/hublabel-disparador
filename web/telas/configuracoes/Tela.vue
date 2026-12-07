<script setup>
import AppSidebar from '@/componentes/AppSidebar.vue';
</script>

<template>
    <!-- Toast Container -->
    <div class="fixed top-5 right-5 z-[10010] pointer-events-none" id="toastContainer"></div>

    <!-- Mobile Sidebar Overlay -->
    <div class="sidebar-overlay" id="sidebarOverlay" onclick="closeMobileMenu()"></div>

    <div class="app-layout">
        <!-- Sidebar -->
        <AppSidebar ativo="configuracoes" sidebar-id="sidebarEl" />

        <!-- ======================================================= -->
        <!-- MAIN CONTENT                                             -->
        <!-- ======================================================= -->
        <div class="main-content">
            <div class="p-8 md:p-10 w-full max-w-none flex-1 flex flex-col">

                <!-- Header -->
                <div class="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
                    <div>
                        <h1 class="text-4xl font-extrabold tracking-tight text-slate-900 mb-2">Configurações da Conta</h1>
                        <p class="text-slate-500 font-medium text-sm">Faça a gestão das suas informações, equipa e integrações do sistema.</p>
                    </div>
                    <!-- User badge top-right -->
                    <div class="flex items-center gap-3 bg-white border border-slate-100 rounded-2xl px-4 py-2.5 shadow-soft">
                        <div class="w-9 h-9 rounded-full bg-brand-500 flex items-center justify-center text-white text-sm font-bold" id="headerUserInitials">VE</div>
                        <div>
                            <div class="text-sm font-bold text-slate-900" id="headerUserName">Carregando...</div>
                            <div class="text-xs text-slate-400" id="headerUserRole">Administrador</div>
                        </div>
                    </div>
                </div>

                <!-- Two-column layout: Settings Nav + Content -->
                <div class="flex gap-8 flex-1" id="configLayout">

                    <!-- Left: Settings Navigation Tabs -->
                    <div class="w-[280px] flex-shrink-0">
                        <nav class="flex flex-col gap-1" id="configNav">
                            <button class="config-tab active" data-tab="perfil" onclick="switchConfigTab('perfil')">
                                <i class="fa-regular fa-user"></i>
                                <span>Perfil Pessoal</span>
                            </button>
                            <button class="config-tab" data-tab="plano" onclick="switchConfigTab('plano')">
                                <i class="fa-solid fa-dollar-sign"></i>
                                <span>Plano e Uso</span>
                            </button>
                            <button class="config-tab" data-tab="usuarios" onclick="switchConfigTab('usuarios')">
                                <i class="fa-solid fa-users"></i>
                                <span>Membros da Equipe</span>
                            </button>
                            <button class="config-tab" data-tab="setores" onclick="switchConfigTab('setores')">
                                <i class="fa-solid fa-sitemap"></i>
                                <span>Setores</span>
                            </button>
                            <button class="config-tab" data-tab="chat" onclick="switchConfigTab('chat')">
                                <i class="fa-solid fa-comments"></i>
                                <span>Chat</span>
                            </button>
                            <button class="config-tab" data-tab="campos-personalizados" onclick="switchConfigTab('campos-personalizados')">
                                <i class="fa-solid fa-sliders"></i>
                                <span>Campos Personalizados</span>
                            </button>
                            <button class="config-tab" data-tab="etiquetas" onclick="switchConfigTab('etiquetas')">
                                <i class="fa-solid fa-tags"></i>
                                <span>Etiquetas</span>
                            </button>
                            <button class="config-tab" id="configTabTemplatesApiOficial" data-tab="templates-api-oficial" onclick="switchConfigTab('templates-api-oficial')" style="display: none;">
                                <i class="fa-solid fa-file-lines"></i>
                                <span>Templates API Oficial</span>
                            </button>
                            <button class="config-tab" data-tab="templates-disparo" onclick="switchConfigTab('templates-disparo')">
                                <i class="fa-solid fa-paper-plane"></i>
                                <span>Templates de Disparo</span>
                            </button>
                            <button class="config-tab" data-tab="integracoes" onclick="switchConfigTab('integracoes')">
                                <i class="fa-solid fa-puzzle-piece"></i>
                                <span>Integrações</span>
                            </button>
                            <button class="config-tab" data-tab="pixel" onclick="switchConfigTab('pixel')">
                                <i class="fa-brands fa-meta"></i>
                                <span>Pixel</span>
                            </button>
                            <button class="config-tab" data-tab="email" onclick="switchConfigTab('email')">
                                <i class="fa-regular fa-envelope"></i>
                                <span>E-mail</span>
                            </button>
                            <button class="config-tab" id="configTabIa" data-tab="ia" onclick="switchConfigTab('ia')" style="display: none;">
                                <i class="fa-solid fa-wand-magic-sparkles"></i>
                                <span>Inteligência Artificial</span>
                            </button>
                            <div class="border-t border-slate-100 my-3" id="configTabSeparatorAvancadas" style="display: none;"></div>
                            <button class="config-tab" id="configTabAvancadas" data-tab="avancadas" onclick="switchConfigTab('avancadas')" style="display: none;">
                                <i class="fa-solid fa-triangle-exclamation"></i>
                                <span>Opções Avançadas</span>
                            </button>
                        </nav>
                    </div>

                    <!-- Right: Tab Content Panels -->
                    <div class="flex-1 min-w-0">

                        <!-- ========== TAB: Perfil Pessoal ========== -->
                        <div class="config-panel" id="panel-perfil">
                            <div class="bg-white rounded-3xl border border-slate-100 shadow-soft p-8">
                                <!-- Avatar + Upload -->
                                <div class="flex items-center gap-5 mb-8">
                                    <div class="w-16 h-16 rounded-full bg-brand-500 flex items-center justify-center text-white text-2xl font-bold" id="avatarInitials">VE</div>
                                    <div>
                                        <button class="bg-white border border-slate-200 text-slate-700 px-5 py-2.5 rounded-2xl text-sm font-bold hover:bg-slate-50 transition-all" onclick="document.getElementById('avatarUpload').click()">Alterar Foto</button>
                                        <input type="file" id="avatarUpload" accept="image/*" class="hidden" onchange="uploadAvatar(this)">
                                        <p class="text-xs text-slate-400 mt-1.5">JPG, GIF ou PNG. Máximo 1MB.</p>
                                    </div>
                                </div>

                                <!-- Nome + Telefone -->
                                <div class="grid grid-cols-1 md:grid-cols-2 gap-5 mb-5">
                                    <div>
                                        <label class="block text-xs font-extrabold text-slate-500 uppercase tracking-widest mb-2">Nome Completo</label>
                                        <input type="text" class="form-input-tw w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-sm font-medium text-slate-700 focus:outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 transition-all" id="userName" placeholder="Digite seu nome completo">
                                    </div>
                                    <div>
                                        <label class="block text-xs font-extrabold text-slate-500 uppercase tracking-widest mb-2">Telefone</label>
                                        <input type="tel" class="form-input-tw w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-sm font-medium text-slate-700 focus:outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 transition-all" id="userPhone" placeholder="+351 912 345 678">
                                    </div>
                                </div>

                                <!-- Email -->
                                <div class="mb-6">
                                    <label class="block text-xs font-extrabold text-slate-500 uppercase tracking-widest mb-2">Email (Login)</label>
                                    <input type="email" class="form-input-tw w-full bg-slate-100 border border-slate-200 rounded-xl p-3 text-sm font-medium text-slate-400 cursor-not-allowed" id="userEmail" disabled>
                                </div>

                                <button class="bg-brand-500 hover:bg-brand-600 text-white px-6 py-3 rounded-2xl text-sm font-bold shadow-soft transition-all flex items-center gap-2 transform hover:-translate-y-0.5" onclick="salvarInformacoesPessoais()">
                                    <i class="fa-solid fa-floppy-disk"></i>
                                    Salvar Alterações
                                </button>

                                <!-- Segurança -->
                                <div class="border-t border-slate-100 mt-8 pt-8">
                                    <h3 class="text-xl font-extrabold text-slate-900 mb-6">Segurança</h3>
                                    <div class="grid grid-cols-1 md:grid-cols-2 gap-5 mb-5">
                                        <div>
                                            <label class="block text-xs font-extrabold text-slate-500 uppercase tracking-widest mb-2">Nova Senha</label>
                                            <div class="relative">
                                                <input type="password" class="form-input-tw w-full bg-slate-50 border border-slate-200 rounded-xl p-3 pr-12 text-sm font-medium text-slate-700 focus:outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 transition-all" id="newPassword" placeholder="••••••••">
                                                <button type="button" class="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors" id="toggleNewPassword">
                                                    <i class="fa-solid fa-eye"></i>
                                                </button>
                                            </div>
                                            <div class="text-xs font-medium mt-2" id="newPasswordStrength"></div>
                                            <div class="strength-bar">
                                                <div class="strength-fill" id="newStrengthFill"></div>
                                            </div>
                                        </div>
                                        <div>
                                            <label class="block text-xs font-extrabold text-slate-500 uppercase tracking-widest mb-2">Confirmar Senha</label>
                                            <div class="relative">
                                                <input type="password" class="form-input-tw w-full bg-slate-50 border border-slate-200 rounded-xl p-3 pr-12 text-sm font-medium text-slate-700 focus:outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 transition-all" id="confirmNewPassword" placeholder="••••••••">
                                                <button type="button" class="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors" id="toggleConfirmNewPassword">
                                                    <i class="fa-solid fa-eye"></i>
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                    <button class="bg-brand-500 hover:bg-brand-600 text-white px-6 py-3 rounded-2xl text-sm font-bold shadow-soft transition-all flex items-center gap-2 transform hover:-translate-y-0.5" onclick="redefinirSenha()">
                                        <i class="fa-solid fa-key"></i>
                                        Redefinir Senha
                                    </button>
                                </div>
                            </div>
                        </div>

                        <!-- ========== TAB: Plano e Uso ========== -->
                        <div class="config-panel" id="panel-plano" style="display: none;">
                            <!-- O Seu Plano card -->
                            <div class="bg-white rounded-3xl border border-slate-100 shadow-soft p-8 mb-6">
                                <div class="flex items-start justify-between mb-6">
                                    <div>
                                        <h3 class="text-xl font-extrabold text-slate-900 italic mb-1">Plano atual</h3>
                                        <p class="text-sm text-slate-500">Gerencie seu plano e uso. Caso queira mudar de plano fale com o suporte</p>
                                    </div>
                                    <div class="flex flex-wrap items-center justify-end gap-2 flex-shrink-0">
                                        <a href="https://wa.me/__HUB_TELEFONE_SUPORTE__" target="_blank" class="bg-brand-50 text-brand-600 border border-brand-100 px-5 py-2.5 rounded-2xl text-sm font-bold hover:bg-brand-100 transition-all flex-shrink-0">Falar com Suporte</a>
                                        <!-- Link configurado no admin (Integração de pagamento → Configurar link de cancelamento); vazio = botão escondido -->
                                        <a id="btnCancelarAssinatura" href="__HUB_LINK_CANCELAMENTO__" target="_blank" rel="noopener" hidden class="btn-cancelar-assinatura border px-4 py-2.5 rounded-2xl text-sm font-bold transition-all flex-shrink-0 items-center gap-2"><i class="fa-solid fa-ban" aria-hidden="true"></i>Cancelar assinatura</a>
                                    </div>
                                </div>

                                <!-- Plan Card Dark -->
                                <div class="bg-slate-900 rounded-3xl p-7 text-white mb-8">
                                    <div class="flex items-start justify-between">
                                        <div>
                                            <div class="flex items-center gap-3 mb-3">
                                                <div class="w-10 h-10 rounded-xl bg-brand-500/20 flex items-center justify-center">
                                                    <i class="fa-solid fa-crown text-brand-500"></i>
                                                </div>
                                            </div>
                                            <h4 class="text-3xl font-extrabold mb-2" id="currentPlan">Plano Gold</h4>
                                        </div>
                                    </div>
                                    <div class="border-t border-white/10 mt-6 pt-5">
                                        <ul class="plan-features grid grid-cols-1 md:grid-cols-2 gap-2 text-sm" id="planFeaturesList">
                                            <li>Disparos: carregando...</li>
                                        </ul>
                                    </div>
                                </div>

                                <!-- Utilização do Ciclo Atual -->
                                <div>
                                    <h4 class="text-xs font-extrabold text-slate-500 uppercase tracking-widest mb-5">Utilização do Ciclo Atual</h4>
                                    <div class="space-y-4" id="usageContent">
                                        <div class="bg-slate-50 border border-slate-100 rounded-2xl p-5">
                                            <div class="flex items-center justify-between mb-3">
                                                <div class="flex items-center gap-3">
                                                    <i class="fa-solid fa-table-columns text-slate-400"></i>
                                                    <span class="text-sm font-bold text-slate-700">Quadros CRM</span>
                                                </div>
                                                <span class="text-sm font-bold text-slate-900"><span id="usageCrm">4</span>/<span id="usageCrmMax">5</span></span>
                                            </div>
                                            <div class="usage-bar"><div class="usage-fill warning" id="usageCrmBar" style="width: 80%"></div></div>
                                        </div>
                                        <div class="bg-slate-50 border border-slate-100 rounded-2xl p-5">
                                            <div class="flex items-center justify-between mb-3">
                                                <div class="flex items-center gap-3">
                                                    <i class="fa-solid fa-robot text-slate-400"></i>
                                                    <span class="text-sm font-bold text-slate-700">Agentes IA</span>
                                                </div>
                                                <span class="text-sm font-bold text-slate-900"><span id="usageAgentes">1</span>/<span id="usageAgentesMax">5</span></span>
                                            </div>
                                            <div class="usage-bar"><div class="usage-fill" id="usageAgentesBar" style="width: 20%"></div></div>
                                        </div>
                                        <div class="bg-slate-50 border border-slate-100 rounded-2xl p-5">
                                            <div class="flex items-center justify-between mb-3">
                                                <div class="flex items-center gap-3">
                                                    <i class="fa-solid fa-bolt text-slate-400"></i>
                                                    <span class="text-sm font-bold text-slate-700">Créditos de IA (Tokens)</span>
                                                </div>
                                                <span class="text-sm font-bold text-slate-900"><span id="usageTokens">58</span>/<span id="usageTokensMax">1.000</span></span>
                                            </div>
                                            <div class="usage-bar"><div class="usage-fill" id="usageTokensBar" style="width: 5.8%"></div></div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <!-- ========== TAB: Usuários da Conta ========== -->
                        <div class="config-panel" id="panel-usuarios" style="display: none;">
                            <div class="bg-white rounded-3xl border border-slate-100 shadow-soft p-8">
                                <div class="flex items-start justify-between mb-6">
                                    <div>
                                        <h3 class="text-xl font-extrabold text-slate-900 mb-1">Membros da Equipe</h3>
                                        <p class="text-sm text-slate-500">Adicione ou remova membros que podem ter acesso à sua conta</p>
                                    </div>
                                    <button type="button" class="bg-brand-500 hover:bg-brand-600 text-white px-5 py-2.5 rounded-2xl text-sm font-bold shadow-soft transition-all flex items-center gap-2" id="btnAdicionarUsuario" onclick="abrirModalAdicionarUsuario()">
                                        <i class="fa-solid fa-plus"></i>
                                        Convidar Membro
                                    </button>
                                </div>
                                <!-- Users table -->
                                <div class="border border-slate-100 rounded-2xl overflow-hidden">
                                    <div class="grid grid-cols-[1fr_auto] gap-4 px-5 py-3 bg-slate-50 border-b border-slate-100">
                                        <span class="text-xs font-extrabold text-slate-400 uppercase tracking-widest">Usuário</span>
                                        <span class="text-xs font-extrabold text-slate-400 uppercase tracking-widest">Nível de Acesso</span>
                                    </div>
                                    <div id="usuariosListContainer">
                                        <div class="text-center text-slate-400 text-sm py-8" id="usuariosListEmpty">Carregando usuarios...</div>
                                        <div class="divide-y divide-slate-100" id="usuariosList" style="display: none;"></div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <!-- ========== TAB: Setores ========== -->
                        <div class="config-panel" id="panel-setores" style="display: none;">
                            <div class="bg-white rounded-3xl border border-slate-100 shadow-soft p-8">
                                <div class="flex items-start justify-between gap-6 mb-6">
                                    <div class="min-w-0 max-w-xl">
                                        <h3 class="text-xl font-extrabold text-slate-900 mb-1">Setores</h3>
                                        <p class="text-sm text-slate-500">Organize a equipe em setores. Conversas vinculadas a um setor ficam visíveis para os membros. Gerentes do setor veem todas as conversas dos membros, mesmo sem serem membros ou administradores.</p>
                                    </div>
                                    <button type="button" class="shrink-0 bg-brand-500 hover:bg-brand-600 text-white px-5 py-2.5 rounded-2xl text-sm font-bold shadow-soft transition-all flex items-center gap-2" onclick="abrirModalNovoSetorConfig()">
                                        <i class="fa-solid fa-plus"></i>
                                        Criar setor
                                    </button>
                                </div>
                                <div class="mb-4 max-w-md">
                                    <label class="sr-only" for="setoresConfigBusca">Buscar setor</label>
                                    <div class="relative">
                                        <i class="fa-solid fa-magnifying-glass absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-sm pointer-events-none" aria-hidden="true"></i>
                                        <input type="search" id="setoresConfigBusca" class="form-input-tw w-full pl-10 pr-3 py-2.5 rounded-xl text-sm font-medium border border-slate-200 bg-slate-50 text-slate-700 focus:outline-none focus:border-brand-500 transition-all" placeholder="Buscar setor..." autocomplete="off" oninput="renderSetoresConfigListaFiltrada()">
                                    </div>
                                </div>
                                <div class="border border-slate-100 rounded-2xl overflow-hidden">
                                    <div id="setoresConfigListContainer">
                                        <div class="text-center text-slate-400 text-sm py-8" id="setoresConfigListEmpty">Carregando...</div>
                                        <div class="divide-y divide-slate-100" id="setoresConfigList" style="display: none;"></div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <!-- ========== TAB: E-mail / SMTP ========== -->
                        <div class="config-panel" id="panel-email" style="display: none;">
                            <div class="bg-white rounded-3xl border border-slate-100 shadow-soft p-8">
                                <div class="flex items-start justify-between mb-6 gap-4 flex-wrap">
                                    <div>
                                        <h3 class="text-xl font-extrabold text-slate-900 mb-1">Remetentes de e-mail</h3>
                                        <p class="text-sm text-slate-500">Configure um ou mais servidores SMTP para disparar e-mails com o seu domínio. Cada remetente tem as próprias credenciais.</p>
                                    </div>
                                    <button type="button" class="bg-brand-500 hover:bg-brand-600 text-white px-5 py-2.5 rounded-2xl text-sm font-bold shadow-soft transition-all flex items-center gap-2" onclick="abrirModalRemetenteEmail()">
                                        <i class="fa-solid fa-plus"></i>
                                        Novo remetente
                                    </button>
                                </div>
                                <div id="remetentesEmailListContainer">
                                    <div class="text-center text-slate-400 text-sm py-8 border border-slate-100 rounded-2xl" id="remetentesEmailListEmpty">Carregando...</div>
                                    <div id="remetentesEmailList" class="space-y-3" style="display: none;"></div>
                                </div>
                            </div>
                        </div>

                        <!-- ========== TAB: Inteligência Artificial (plano com a chave do cliente) ========== -->
                        <div class="config-panel" id="panel-ia" style="display: none;">
                            <div class="bg-white rounded-3xl border border-slate-100 shadow-soft p-8">
                                <h3 class="text-xl font-extrabold text-slate-900 mb-1">API key de Inteligência Artificial</h3>
                                <p class="text-sm text-slate-500 mb-6">Seu plano usa a sua própria conta da OpenAI: agentes de IA, follow-ups, base de conhecimento e geração de mensagens consomem a sua chave, sem limite de créditos. Crie a chave em <a href="https://platform.openai.com/api-keys" target="_blank" rel="noopener" class="text-brand-600 font-bold hover:underline">platform.openai.com/api-keys</a>.</p>
                                <div class="mb-5 text-sm font-bold" id="iaChaveStatus">Carregando...</div>
                                <label class="block text-xs font-extrabold text-slate-500 uppercase tracking-widest mb-2" for="iaChaveInput">API key da OpenAI</label>
                                <input type="password" id="iaChaveInput" class="form-input-tw w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-sm font-medium text-slate-700 focus:outline-none focus:border-brand-500 transition-all font-mono" placeholder="sk-..." autocomplete="off">
                                <p class="text-xs text-slate-400 mt-2" id="iaChaveAjuda">A chave é testada na OpenAI antes de salvar e depois fica oculta. Para trocar, cole uma nova.</p>
                                <div class="flex flex-wrap gap-3 mt-6">
                                    <button type="button" id="iaChaveSalvarBtn" class="bg-brand-500 hover:bg-brand-600 text-white px-5 py-2.5 rounded-2xl text-sm font-bold shadow-soft transition-all flex items-center gap-2" onclick="salvarChaveIaConta()">
                                        <i class="fa-solid fa-floppy-disk"></i> Testar e salvar
                                    </button>
                                    <button type="button" id="iaChaveRemoverBtn" class="bg-slate-100 hover:bg-slate-200 text-slate-700 px-5 py-2.5 rounded-2xl text-sm font-bold transition-all flex items-center gap-2" onclick="removerChaveIaConta()" style="display: none;">
                                        <i class="fa-solid fa-trash"></i> Remover chave
                                    </button>
                                </div>
                            </div>
                        </div>

                        <!-- ========== TAB: Integrações ========== -->
                        <div class="config-panel" id="panel-integracoes" style="display: none;">
                            <div class="bg-white rounded-3xl border border-slate-100 shadow-soft p-8 mb-6">
                                <div class="flex items-start justify-between mb-6">
                                    <div>
                                        <h3 class="text-xl font-extrabold text-slate-900 mb-1">Integrações e Webhooks</h3>
                                        <p class="text-sm text-slate-500">Conecte o seu SaaS a plataformas externas (Hotmart, Kiwify, ActiveCampaign).</p>
                                    </div>
                                    <button type="button" class="bg-hub-cor hover:bg-[var(--brand-600)] text-white px-5 py-2.5 rounded-2xl text-sm font-bold shadow-soft transition-all flex items-center gap-2" onclick="abrirModalWebhook()">
                                        <i class="fa-solid fa-plus"></i>
                                        Novo Webhook
                                    </button>
                                </div>
                                <div id="webhookListContainer">
                                    <div class="text-center text-slate-400 text-sm py-8 border border-slate-100 rounded-2xl" id="webhookListEmpty">Nenhum webhook cadastrado</div>
                                    <div id="webhookList" style="display: none;"></div>
                                </div>
                            </div>
                        </div>

                        <!-- ========== TAB: Pixel da Meta ========== -->
                        <div class="config-panel" id="panel-pixel" style="display: none;">
                            <div class="flex flex-col gap-6">
                            <div class="bg-white rounded-3xl border border-slate-100 shadow-soft p-8">
                                <h3 class="text-xl font-extrabold text-slate-900 mb-1">Pixel da Meta</h3>
                                <p class="text-sm text-slate-500 mb-6">Envia eventos de conversão (API de Conversões) para o pixel da sua conta de anúncios: a venda quando um card entra numa etapa de <strong>venda</strong> no CRM e, pelo chat, o evento que você escolher nos detalhes da conversa. Pegue o ID do pixel e gere o token em <a href="https://business.facebook.com/events_manager2" target="_blank" rel="noopener" class="text-brand-600 font-bold hover:underline">Gerenciador de Eventos</a> &gt; seu pixel &gt; Configurações &gt; API de Conversões.</p>
                                <div class="mb-5 text-sm font-bold" id="pixelStatus">Carregando...</div>
                                <div class="grid grid-cols-1 md:grid-cols-2 gap-5">
                                    <div>
                                        <label class="block text-xs font-extrabold text-slate-500 uppercase tracking-widest mb-2" for="pixelIdInput">ID do pixel</label>
                                        <input type="text" id="pixelIdInput" class="form-input-tw w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-sm font-medium text-slate-700 focus:outline-none focus:border-brand-500 transition-all font-mono" placeholder="123456789012345" inputmode="numeric" autocomplete="off">
                                    </div>
                                    <div>
                                        <label class="block text-xs font-extrabold text-slate-500 uppercase tracking-widest mb-2" for="pixelTokenInput">Token de acesso</label>
                                        <input type="password" id="pixelTokenInput" class="form-input-tw w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-sm font-medium text-slate-700 focus:outline-none focus:border-brand-500 transition-all font-mono" placeholder="EAAB..." autocomplete="off">
                                        <p class="text-xs text-slate-400 mt-2" id="pixelTokenAjuda">O token é testado na Meta antes de salvar e depois fica oculto.</p>
                                    </div>
                                    <div>
                                        <label class="block text-xs font-extrabold text-slate-500 uppercase tracking-widest mb-2" for="pixelEventoVendaSelect">Evento enviado na venda do CRM</label>
                                        <select id="pixelEventoVendaSelect" class="form-input-tw w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-sm font-medium text-slate-700 focus:outline-none focus:border-brand-500 transition-all"></select>
                                    </div>
                                    <div>
                                        <label class="block text-xs font-extrabold text-slate-500 uppercase tracking-widest mb-2" for="pixelMoedaInput">Moeda</label>
                                        <input type="text" id="pixelMoedaInput" class="form-input-tw w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-sm font-medium text-slate-700 focus:outline-none focus:border-brand-500 transition-all font-mono uppercase" maxlength="3" placeholder="BRL" autocomplete="off">
                                    </div>
                                    <div class="md:col-span-2">
                                        <label class="block text-xs font-extrabold text-slate-500 uppercase tracking-widest mb-2" for="pixelTestCodeInput">Código de evento de teste (opcional)</label>
                                        <input type="text" id="pixelTestCodeInput" class="form-input-tw w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-sm font-medium text-slate-700 focus:outline-none focus:border-brand-500 transition-all font-mono" placeholder="TEST12345" autocomplete="off">
                                        <p class="text-xs text-slate-400 mt-2">Com o código, os eventos aparecem em "Eventos de teste" no Gerenciador de Eventos. Apague depois de testar.</p>
                                    </div>
                                </div>
                                <div class="flex flex-col gap-4 mt-6">
                                    <div class="flex items-center justify-between gap-4">
                                        <div>
                                            <p class="text-sm font-bold text-slate-800">Enviar venda quando o card for ganho no CRM</p>
                                            <p class="text-xs text-slate-500">Card que entra numa etapa do tipo venda envia o evento com o valor do card.</p>
                                        </div>
                                        <label class="config-chat-toggle" title="Enviar venda do CRM">
                                            <input type="checkbox" id="pixelEnviarVendaToggle" :checked.attr="''">
                                            <span class="config-chat-toggle-slider"></span>
                                        </label>
                                    </div>
                                    <div class="flex items-center justify-between gap-4">
                                        <div>
                                            <p class="text-sm font-bold text-slate-800">Pixel ativo</p>
                                            <p class="text-xs text-slate-500">Desligado, nenhum evento é enviado (nem do CRM, nem do chat).</p>
                                        </div>
                                        <label class="config-chat-toggle" title="Pixel ativo">
                                            <input type="checkbox" id="pixelAtivoToggle" :checked.attr="''">
                                            <span class="config-chat-toggle-slider"></span>
                                        </label>
                                    </div>
                                </div>
                                <div class="flex flex-wrap gap-3 mt-6">
                                    <button type="button" id="pixelSalvarBtn" class="bg-brand-500 hover:bg-brand-600 text-white px-5 py-2.5 rounded-2xl text-sm font-bold shadow-soft transition-all flex items-center gap-2" onclick="salvarPixelMeta()">
                                        <i class="fa-solid fa-floppy-disk"></i> Testar e salvar
                                    </button>
                                    <button type="button" id="pixelRemoverBtn" class="bg-slate-100 hover:bg-slate-200 text-slate-700 px-5 py-2.5 rounded-2xl text-sm font-bold transition-all flex items-center gap-2" onclick="removerPixelMeta()" style="display: none;">
                                        <i class="fa-solid fa-trash"></i> Remover pixel
                                    </button>
                                </div>
                            </div>
                            <div class="bg-white rounded-3xl border border-slate-100 shadow-soft p-8" id="pixelHistoricoCard" style="display: none;">
                                <h3 class="text-xl font-extrabold text-slate-900 mb-1">Últimos eventos</h3>
                                <p class="text-sm text-slate-500 mb-4">Os 15 eventos mais recentes enviados (ou na fila) para o pixel.</p>
                                <div id="pixelHistoricoList" class="divide-y divide-slate-100"></div>
                            </div>
                            </div>
                        </div>

                        <!-- ========== TAB: Chat ========== -->
                        <div class="config-panel" id="panel-chat" style="display: none;">
                            <div class="flex flex-col gap-6">
                            <div class="bg-white rounded-3xl border border-slate-100 shadow-soft p-8">
                                <div class="flex items-start justify-between mb-6">
                                    <div>
                                        <h3 class="text-xl font-extrabold text-slate-900 mb-1">Respostas Rápidas</h3>
                                        <p class="text-sm text-slate-500">Mensagens pré-configuradas para uso rápido no chat.</p>
                                    </div>
                                    <button type="button" class="bg-brand-500 hover:bg-brand-600 text-white px-5 py-2.5 rounded-2xl text-sm font-bold shadow-soft transition-all flex items-center gap-2" onclick="abrirModalRespostaRapida()">
                                        <i class="fa-solid fa-plus"></i>
                                        Criar resposta rápida
                                    </button>
                                </div>
                                <div id="respostaRapidaListContainer">
                                    <div class="text-center text-slate-400 text-sm py-8 border border-slate-100 rounded-2xl" id="respostaRapidaListEmpty">Nenhuma resposta rápida cadastrada</div>
                                    <div class="divide-y divide-slate-100" id="respostaRapidaList" style="display: none;"></div>
                                </div>
                            </div>
                            <div class="bg-white rounded-3xl border border-slate-100 shadow-soft p-8">
                                <div class="flex items-start justify-between gap-4">
                                    <div>
                                        <h3 class="text-xl font-extrabold text-slate-900 mb-1">Atribuir contatos no CRM</h3>
                                        <p class="text-sm text-slate-500">Quando ativado, toda nova conversa cai no CRM e na etapa escolhidos.</p>
                                    </div>
                                    <label class="config-chat-toggle" title="Ativar atribuição automática">
                                        <input type="checkbox" id="toggleAtribuirContatosCrm" onchange="onToggleAtribuirContatosCrm()">
                                        <span class="config-chat-toggle-slider"></span>
                                    </label>
                                </div>
                                <div id="atribuirContatosCrmCampos" class="grid grid-cols-1 md:grid-cols-2 gap-5 mt-6" style="display: none;">
                                    <div>
                                        <label class="block text-xs font-extrabold text-slate-500 uppercase tracking-widest mb-2" for="selectAtribuirContatosCrmQuadro">CRM</label>
                                        <select id="selectAtribuirContatosCrmQuadro" class="form-input-tw w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-sm font-medium text-slate-700 focus:outline-none focus:border-brand-500 transition-all" onchange="onChangeAtribuirContatosCrmQuadro()">
                                            <option value="">Selecione um CRM</option>
                                        </select>
                                    </div>
                                    <div>
                                        <label class="block text-xs font-extrabold text-slate-500 uppercase tracking-widest mb-2" for="selectAtribuirContatosCrmEtapa">Etapa</label>
                                        <select id="selectAtribuirContatosCrmEtapa" class="form-input-tw w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-sm font-medium text-slate-700 focus:outline-none focus:border-brand-500 transition-all" onchange="onChangeAtribuirContatosCrmEtapa()">
                                            <option value="">Selecione uma etapa</option>
                                        </select>
                                    </div>
                                </div>
                            </div>

                            <div class="bg-white rounded-3xl border border-slate-100 shadow-soft p-8">
                                <div class="flex items-start justify-between gap-4">
                                    <div>
                                        <h3 class="text-xl font-extrabold text-slate-900 mb-1">Distribuição automática de leads</h3>
                                        <p class="text-sm text-slate-500">Quando ativado, novas conversas sem atendente são atribuídas automaticamente.</p>
                                    </div>
                                    <label class="config-chat-toggle" title="Ativar distribuição automática">
                                        <input type="checkbox" id="toggleDistribuicaoLeads" onchange="onChangeDistribuicaoLeadsUI()">
                                        <span class="config-chat-toggle-slider"></span>
                                    </label>
                                </div>
                                <div id="distribuicaoLeadsCampos" class="mt-6 flex flex-col gap-5" style="display: none;">
                                    <div class="grid grid-cols-1 md:grid-cols-2 gap-5">
                                        <div>
                                            <label class="block text-xs font-extrabold text-slate-500 uppercase tracking-widest mb-2" for="selectDistribuicaoLeadsSetor">Setor</label>
                                            <select id="selectDistribuicaoLeadsSetor" class="form-input-tw w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-sm font-medium text-slate-700 focus:outline-none focus:border-brand-500 transition-all" onchange="onChangeDistribuicaoLeadsSetor()">
                                                <option value="">Sem setor (todos)</option>
                                            </select>
                                        </div>
                                        <div>
                                            <label class="block text-xs font-extrabold text-slate-500 uppercase tracking-widest mb-2" for="selectDistribuicaoLeadsModo">Modo</label>
                                            <select id="selectDistribuicaoLeadsModo" class="form-input-tw w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-sm font-medium text-slate-700 focus:outline-none focus:border-brand-500 transition-all" onchange="onChangeDistribuicaoLeadsModo()">
                                                <option value="fixo">Usuário fixo</option>
                                                <option value="aleatorio">Usuário aleatório</option>
                                                <option value="menos_ocupado">Menos ocupado</option>
                                            </select>
                                        </div>
                                    </div>
                                    <div id="distribuicaoLeadsUsuarioFixoWrap" style="display: none;">
                                        <label class="block text-xs font-extrabold text-slate-500 uppercase tracking-widest mb-2" for="selectDistribuicaoLeadsUsuarioFixo">Atendente</label>
                                        <select id="selectDistribuicaoLeadsUsuarioFixo" class="form-input-tw w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-sm font-medium text-slate-700 focus:outline-none focus:border-brand-500 transition-all">
                                            <option value="">Selecione um atendente</option>
                                        </select>
                                    </div>
                                    <div id="distribuicaoLeadsUsuariosWrap" style="display: none;">
                                        <label class="block text-xs font-extrabold text-slate-500 uppercase tracking-widest mb-2">Atendentes elegíveis</label>
                                        <p class="text-xs text-slate-400 mb-2">Selecione quais usuários podem receber os leads neste modo.</p>
                                        <div id="distribuicaoLeadsUsuariosList" class="config-setor-membros-list border border-slate-100 rounded-2xl p-3 max-h-56 overflow-y-auto bg-slate-50"></div>
                                    </div>
                                    <div class="flex justify-end">
                                        <button type="button" class="bg-brand-500 hover:bg-brand-600 text-white px-5 py-2.5 rounded-2xl text-sm font-bold shadow-soft transition-all" onclick="salvarDistribuicaoLeads()">Salvar distribuição</button>
                                    </div>
                                </div>
                            </div>

                            <div class="bg-white rounded-3xl border border-slate-100 shadow-soft p-8">
                                <div class="flex items-start justify-between gap-4">
                                    <div>
                                        <h3 class="text-xl font-extrabold text-slate-900 mb-1">Redistribuição de leads</h3>
                                        <p class="text-sm text-slate-500">Se o lead continuar em aguardando além do prazo, redistribui para outro atendente.</p>
                                    </div>
                                    <label class="config-chat-toggle" title="Ativar redistribuição">
                                        <input type="checkbox" id="toggleRedistribuicaoLeads" onchange="onChangeRedistribuicaoLeadsUI()">
                                        <span class="config-chat-toggle-slider"></span>
                                    </label>
                                </div>
                                <div id="redistribuicaoLeadsCampos" class="mt-6 flex flex-col gap-5" style="display: none;">
                                    <div class="grid grid-cols-1 md:grid-cols-3 gap-5">
                                        <div>
                                            <label class="block text-xs font-extrabold text-slate-500 uppercase tracking-widest mb-2" for="inputRedistribuicaoLeadsTempo">Tempo sem atendimento</label>
                                            <input type="number" min="1" step="1" id="inputRedistribuicaoLeadsTempo" class="form-input-tw w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-sm font-medium text-slate-700 focus:outline-none focus:border-brand-500 transition-all" :value.attr="'15'">
                                        </div>
                                        <div>
                                            <label class="block text-xs font-extrabold text-slate-500 uppercase tracking-widest mb-2" for="selectRedistribuicaoLeadsUnidade">Unidade</label>
                                            <select id="selectRedistribuicaoLeadsUnidade" class="form-input-tw w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-sm font-medium text-slate-700 focus:outline-none focus:border-brand-500 transition-all">
                                                <option value="minutos">Minutos</option>
                                                <option value="horas">Horas</option>
                                            </select>
                                        </div>
                                        <div>
                                            <label class="block text-xs font-extrabold text-slate-500 uppercase tracking-widest mb-2" for="selectRedistribuicaoLeadsSetor">Setor</label>
                                            <select id="selectRedistribuicaoLeadsSetor" class="form-input-tw w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-sm font-medium text-slate-700 focus:outline-none focus:border-brand-500 transition-all" onchange="onChangeRedistribuicaoLeadsSetor()">
                                                <option value="">Sem setor (todos)</option>
                                            </select>
                                        </div>
                                    </div>
                                    <div>
                                        <label class="block text-xs font-extrabold text-slate-500 uppercase tracking-widest mb-2" for="selectRedistribuicaoLeadsModo">Modo do novo atendente</label>
                                        <select id="selectRedistribuicaoLeadsModo" class="form-input-tw w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-sm font-medium text-slate-700 focus:outline-none focus:border-brand-500 transition-all" onchange="onChangeRedistribuicaoLeadsModo()">
                                            <option value="fixo">Usuário fixo</option>
                                            <option value="aleatorio">Usuário aleatório</option>
                                            <option value="menos_ocupado">Menos ocupado</option>
                                        </select>
                                    </div>
                                    <div id="redistribuicaoLeadsUsuarioFixoWrap" style="display: none;">
                                        <label class="block text-xs font-extrabold text-slate-500 uppercase tracking-widest mb-2" for="selectRedistribuicaoLeadsUsuarioFixo">Atendente</label>
                                        <select id="selectRedistribuicaoLeadsUsuarioFixo" class="form-input-tw w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-sm font-medium text-slate-700 focus:outline-none focus:border-brand-500 transition-all">
                                            <option value="">Selecione um atendente</option>
                                        </select>
                                    </div>
                                    <div id="redistribuicaoLeadsUsuariosWrap" style="display: none;">
                                        <label class="block text-xs font-extrabold text-slate-500 uppercase tracking-widest mb-2">Atendentes elegíveis</label>
                                        <p class="text-xs text-slate-400 mb-2">O lead será redistribuído entre os usuários selecionados (exceto o atual).</p>
                                        <div id="redistribuicaoLeadsUsuariosList" class="config-setor-membros-list border border-slate-100 rounded-2xl p-3 max-h-56 overflow-y-auto bg-slate-50"></div>
                                    </div>
                                    <div class="flex justify-end">
                                        <button type="button" class="bg-brand-500 hover:bg-brand-600 text-white px-5 py-2.5 rounded-2xl text-sm font-bold shadow-soft transition-all" onclick="salvarDistribuicaoLeads()">Salvar redistribuição</button>
                                    </div>
                                </div>
                            </div>
                            </div>
                        </div>

                        <!-- ========== TAB: Campos Personalizados ========== -->
                        <div class="config-panel" id="panel-campos-personalizados" style="display: none;">
                            <div class="bg-white rounded-3xl border border-slate-100 shadow-soft p-8">
                                <div class="flex items-start justify-between mb-6">
                                    <div>
                                        <h3 class="text-xl font-extrabold text-slate-900 mb-1">Campos personalizados</h3>
                                        <p class="text-sm text-slate-500">Defina campos reutilizáveis para contatos e variáveis em disparos (ex.: &lt;cidade&gt;).</p>
                                    </div>
                                    <button type="button" class="bg-brand-500 hover:bg-brand-600 text-white px-5 py-2.5 rounded-2xl text-sm font-bold shadow-soft transition-all flex items-center gap-2" onclick="abrirModalNovoCampoPersonalizado()">
                                        <i class="fa-solid fa-plus"></i>
                                        Novo campo
                                    </button>
                                </div>
                                <div class="mb-4 max-w-md">
                                    <label class="sr-only" for="camposPersonalizadosBusca">Buscar campo por nome</label>
                                    <div class="relative">
                                        <i class="fa-solid fa-magnifying-glass absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-sm pointer-events-none" aria-hidden="true"></i>
                                        <input type="search" id="camposPersonalizadosBusca" class="form-input-tw w-full pl-10 pr-3 py-2.5 rounded-xl text-sm font-medium border border-slate-200 bg-slate-50 text-slate-700 focus:outline-none focus:border-brand-500 transition-all" placeholder="Buscar por nome do campo..." autocomplete="off" oninput="renderCamposPersonalizadosListaFiltrada()">
                                    </div>
                                </div>
                                <div class="border border-slate-100 rounded-2xl overflow-hidden">
                                    <div class="flex items-center pl-5 pr-3 py-3 bg-slate-50 border-b border-slate-100">
                                        <span class="text-xs font-extrabold text-slate-400 uppercase tracking-widest shrink-0">Nome</span>
                                        <div class="flex-1 min-w-4 min-h-[1px]" aria-hidden="true"></div>
                                        <div class="campos-pers-col-tipo shrink-0 -ml-[30px] w-32 flex flex-col items-center justify-center px-1">
                                            <span class="text-xs font-extrabold text-slate-400 uppercase tracking-widest whitespace-nowrap text-center">Tipo</span>
                                        </div>
                                        <div class="w-3 shrink-0" aria-hidden="true"></div>
                                        <div class="w-14 shrink-0 flex justify-center items-center">
                                            <span class="text-xs font-extrabold text-slate-400 uppercase tracking-widest whitespace-nowrap text-center">Ações</span>
                                        </div>
                                    </div>
                                    <div id="camposPersonalizadosListContainer">
                                        <div class="text-center text-slate-400 text-sm py-8" id="camposPersonalizadosListEmpty">Carregando...</div>
                                        <div class="divide-y divide-slate-100" id="camposPersonalizadosList" style="display: none;"></div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <!-- ========== TAB: Etiquetas ========== -->
                        <div class="config-panel" id="panel-etiquetas" style="display: none;">
                            <div class="bg-white rounded-3xl border border-slate-100 shadow-soft p-8">
                                <div class="flex items-start justify-between mb-6">
                                    <div>
                                        <h3 class="text-xl font-extrabold text-slate-900 mb-1">Etiquetas</h3>
                                        <p class="text-sm text-slate-500">Organize contatos com etiquetas coloridas. As alterações refletem no chat e na lista de contatos.</p>
                                    </div>
                                    <button type="button" class="bg-brand-500 hover:bg-brand-600 text-white px-5 py-2.5 rounded-2xl text-sm font-bold shadow-soft transition-all flex items-center gap-2" onclick="abrirModalNovaEtiquetaConfig()">
                                        <i class="fa-solid fa-plus"></i>
                                        Nova etiqueta
                                    </button>
                                </div>
                                <div class="mb-4 max-w-md">
                                    <label class="sr-only" for="etiquetasConfigBusca">Buscar etiqueta por nome</label>
                                    <div class="relative">
                                        <i class="fa-solid fa-magnifying-glass absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-sm pointer-events-none" aria-hidden="true"></i>
                                        <input type="search" id="etiquetasConfigBusca" class="form-input-tw w-full pl-10 pr-3 py-2.5 rounded-xl text-sm font-medium border border-slate-200 bg-slate-50 text-slate-700 focus:outline-none focus:border-brand-500 transition-all" placeholder="Buscar por nome da etiqueta..." autocomplete="off" oninput="renderEtiquetasConfigListaFiltrada()">
                                    </div>
                                </div>
                                <div class="border border-slate-100 rounded-2xl overflow-hidden">
                                    <div class="flex items-center pl-5 pr-3 py-3 bg-slate-50 border-b border-slate-100">
                                        <span class="text-xs font-extrabold text-slate-400 uppercase tracking-widest shrink-0">Etiqueta</span>
                                        <div class="flex-1 min-w-4 min-h-[1px]" aria-hidden="true"></div>
                                        <div class="config-etiquetas-col-qtd shrink-0 w-24 flex flex-col items-center justify-center px-1">
                                            <span class="text-xs font-extrabold text-slate-400 uppercase tracking-widest whitespace-nowrap text-center">Contatos</span>
                                        </div>
                                        <div class="config-etiquetas-col-cor shrink-0 w-36 flex flex-col items-center justify-center px-1">
                                            <span class="text-xs font-extrabold text-slate-400 uppercase tracking-widest whitespace-nowrap text-center">Cor</span>
                                        </div>
                                        <div class="w-3 shrink-0" aria-hidden="true"></div>
                                        <div class="w-14 shrink-0 flex justify-center items-center">
                                            <span class="text-xs font-extrabold text-slate-400 uppercase tracking-widest whitespace-nowrap text-center">Ações</span>
                                        </div>
                                    </div>
                                    <div id="etiquetasConfigListContainer">
                                        <div class="text-center text-slate-400 text-sm py-8" id="etiquetasConfigListEmpty">Carregando...</div>
                                        <div class="divide-y divide-slate-100" id="etiquetasConfigList" style="display: none;"></div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <!-- ========== TAB: Templates API Oficial ========== -->
                        <div class="config-panel" id="panel-templates-api-oficial" style="display: none;">
                            <div class="bg-white rounded-3xl border border-slate-100 shadow-soft p-8">
                                <div class="flex items-start justify-between mb-6 gap-4 flex-wrap">
                                    <div>
                                        <h3 class="text-xl font-extrabold text-slate-900 mb-1">Templates API Oficial</h3>
                                        <p class="text-sm text-slate-500">Gerencie os templates da API Oficial vinculados às suas conexões.</p>
                                    </div>
                                    <div class="flex items-center gap-2 shrink-0 flex-wrap">
                                        <a href="#" class="bg-brand-500 hover:bg-brand-600 text-white px-5 py-2.5 rounded-2xl text-sm font-bold shadow-soft transition-all flex items-center gap-2" id="btnCriarTemplateConfig">
                                            <i class="fa-solid fa-plus"></i>
                                            Criar template
                                        </a>
                                    </div>
                                </div>
                                <div id="templatesConfigAlertConexoes" class="config-templates-alert alert-warning" style="display:none;"></div>
                                <div id="templatesConfigContent" style="display:none;">
                                    <div class="config-templates-toolbar">
                                        <div class="config-templates-field">
                                            <label for="templatesConfigConexaoSelect">Conexão</label>
                                            <select id="templatesConfigConexaoSelect"></select>
                                        </div>
                                        <div class="config-templates-field config-templates-search">
                                            <label for="templatesConfigSearchNome">Buscar por nome</label>
                                            <input type="search" id="templatesConfigSearchNome" placeholder="Nome do template..." autocomplete="off">
                                        </div>
                                        <div class="config-templates-field">
                                            <label for="templatesConfigFilterCategoria">Categoria</label>
                                            <select id="templatesConfigFilterCategoria">
                                                <option value="">Todas</option>
                                                <option value="MARKETING">Marketing</option>
                                                <option value="UTILITY">Utilidade</option>
                                            </select>
                                        </div>
                                    </div>
                                    <div id="templatesConfigLoading" class="config-templates-loading">Carregando templates...</div>
                                    <div id="templatesConfigEmpty" class="config-templates-empty" style="display:none;">
                                        <p id="templatesConfigEmptyText">Nenhum template encontrado.</p>
                                    </div>
                                    <div class="config-templates-table-wrap" id="templatesConfigTableWrap" style="display:none;">
                                        <table class="config-templates-table">
                                            <thead>
                                                <tr>
                                                    <th>Nome</th>
                                                    <th>Categoria</th>
                                                    <th>Status</th>
                                                    <th class="config-templates-col-actions"></th>
                                                </tr>
                                            </thead>
                                            <tbody id="templatesConfigBody"></tbody>
                                        </table>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <!-- ========== TAB: Templates de Disparo (API não oficial) ========== -->
                        <div class="config-panel" id="panel-templates-disparo" style="display: none;">
                            <div class="bg-white rounded-3xl border border-slate-100 shadow-soft p-8">
                                <div class="flex items-start justify-between mb-6 gap-4 flex-wrap">
                                    <div>
                                        <h3 class="text-xl font-extrabold text-slate-900 mb-1">Templates de Disparo</h3>
                                        <p class="text-sm text-slate-500">Mensagens prontas para os disparos da API não oficial, com variações, mídia e anexo. A equipe usa o template no disparo sem poder alterá-lo.</p>
                                    </div>
                                    <button type="button" id="btnNovoTemplateDisparo" class="bg-brand-500 hover:bg-brand-600 text-white px-5 py-2.5 rounded-2xl text-sm font-bold shadow-soft transition-all flex items-center gap-2" style="display: none;" onclick="abrirModalTemplateDisparo()">
                                        <i class="fa-solid fa-plus"></i>
                                        Novo template
                                    </button>
                                </div>
                                <div id="templatesDisparoAvisoMembro" class="tpl-disp-aviso" style="display: none;">
                                    <i class="fa-solid fa-lock"></i>
                                    <span>Somente administradores podem criar, editar e excluir templates. Você pode usá-los ao criar um disparo.</span>
                                </div>
                                <div class="tpl-disp-opcao">
                                    <div>
                                        <div class="tpl-disp-opcao-titulo">Bloquear disparos personalizados</div>
                                        <div class="tpl-disp-opcao-desc">Ligado: no disparo individual só é possível usar um template; a opção de escrever mensagens some.</div>
                                    </div>
                                    <label class="tpl-disp-switch" title="Somente administradores podem alterar">
                                        <input type="checkbox" id="templatesDisparoBloquearToggle" onchange="salvarBloqueioDisparosPersonalizados(this)">
                                        <span></span>
                                    </label>
                                </div>
                                <div class="mb-4 max-w-md">
                                    <label class="sr-only" for="templatesDisparoBusca">Buscar template por nome</label>
                                    <div class="relative">
                                        <i class="fa-solid fa-magnifying-glass absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-sm pointer-events-none" aria-hidden="true"></i>
                                        <input type="search" id="templatesDisparoBusca" class="form-input-tw w-full pl-10 pr-3 py-2.5 rounded-xl text-sm font-medium border border-slate-200 bg-slate-50 text-slate-700 focus:outline-none focus:border-brand-500 transition-all" placeholder="Buscar por nome do template..." autocomplete="off" oninput="renderTemplatesDisparoLista()">
                                    </div>
                                </div>
                                <div class="border border-slate-100 rounded-2xl overflow-hidden">
                                    <div class="text-center text-slate-400 text-sm py-8" id="templatesDisparoListEmpty">Carregando...</div>
                                    <div class="divide-y divide-slate-100" id="templatesDisparoList" style="display: none;"></div>
                                </div>
                            </div>
                        </div>

                        <!-- ========== TAB: Opções Avançadas ========== -->
                        <div class="config-panel" id="panel-avancadas" style="display: none;">
                            <div id="resetarDadosWrapper">
                                <div class="bg-white rounded-3xl border border-slate-100 shadow-soft p-8">
                                    <h3 class="text-xl font-extrabold text-slate-900 mb-2">Resetar Dados</h3>
                                    <p class="text-sm text-slate-500 mb-6">As ações abaixo são irreversíveis. Use com cautela.</p>
                                    <div class="flex flex-wrap gap-3">
                                        <button type="button" class="bg-red-500 hover:bg-red-600 text-white px-4 py-2.5 rounded-2xl text-sm font-bold transition-all flex items-center gap-2" onclick="abrirModalResetarDados('conversas')">
                                            <i class="fa-solid fa-comment"></i> Limpar todas conversas
                                        </button>
                                        <button type="button" class="bg-red-500 hover:bg-red-600 text-white px-4 py-2.5 rounded-2xl text-sm font-bold transition-all flex items-center gap-2" onclick="abrirModalResetarDados('conexoes')">
                                            <i class="fa-solid fa-link"></i> Limpar todas conexões
                                        </button>
                                        <button type="button" class="bg-red-500 hover:bg-red-600 text-white px-4 py-2.5 rounded-2xl text-sm font-bold transition-all flex items-center gap-2" onclick="abrirModalResetarDados('contatos')">
                                            <i class="fa-solid fa-address-book"></i> Limpar todos contatos
                                        </button>
                                        <button type="button" class="bg-red-500 hover:bg-red-600 text-white px-4 py-2.5 rounded-2xl text-sm font-bold transition-all flex items-center gap-2" onclick="abrirModalResetarDados('disparos')">
                                            <i class="fa-solid fa-paper-plane"></i> Limpar histórico de disparos
                                        </button>
                                        <button type="button" class="bg-red-500 hover:bg-red-600 text-white px-4 py-2.5 rounded-2xl text-sm font-bold transition-all flex items-center gap-2" onclick="abrirModalResetarDados('conta')">
                                            <i class="fa-solid fa-trash"></i> Resetar toda conta
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>

                    </div><!-- /flex-1 tab content -->
                </div><!-- /flex gap-8 -->
            </div><!-- /p-8 -->
        </div><!-- main-content -->
    </div><!-- app-layout -->

    <!-- ======================================================= -->
    <!-- MODALS                                                   -->
    <!-- ======================================================= -->

    <!-- Modal Novo Campo Personalizado -->
    <div class="modal-overlay" id="modalCampoPersonalizadoOverlay" onclick="if(event.target === this) fecharModalNovoCampoPersonalizado()" style="z-index: 10050;">
        <div class="bg-white rounded-3xl border border-slate-100 shadow-floating p-7 max-w-[440px] w-[90%]" onclick="event.stopPropagation()">
            <div class="flex items-center justify-between mb-4">
                <h3 class="text-lg font-extrabold text-slate-900" id="modalCampoPersonalizadoTitulo">Novo campo personalizado</h3>
                <button type="button" class="text-slate-400 hover:text-slate-600 text-xl leading-none" onclick="fecharModalNovoCampoPersonalizado()" aria-label="Fechar">×</button>
            </div>
            <div class="space-y-4">
                <div>
                    <label class="block text-xs font-extrabold text-slate-500 uppercase tracking-widest mb-2">Nome</label>
                    <input type="text" id="modalCampoPersonalizadoNome" class="form-input-tw w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-sm font-medium text-slate-700 focus:outline-none focus:border-brand-500 transition-all" placeholder="Ex.: Cidade" maxlength="120">
                </div>
                <div>
                    <label class="block text-xs font-extrabold text-slate-500 uppercase tracking-widest mb-2">Descrição <span class="font-normal normal-case text-slate-400">(opcional)</span></label>
                    <textarea id="modalCampoPersonalizadoDescricao" class="form-input-tw w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-sm font-medium text-slate-700 focus:outline-none focus:border-brand-500 transition-all resize-y min-h-[72px]" placeholder="Ex.: Cidade onde o contato reside" maxlength="2000" rows="3"></textarea>
                </div>
                <div>
                    <label class="block text-xs font-extrabold text-slate-500 uppercase tracking-widest mb-2">Tipo</label>
                    <select id="modalCampoPersonalizadoTipo" class="campo-personalizado-tipo-select form-input-tw w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-sm font-medium text-slate-700 focus:outline-none focus:border-brand-500 transition-all">
                        <option value="texto">Texto</option>
                        <option value="numero">Número</option>
                        <option value="data">Data</option>
                        <option value="boolean">Sim / Não</option>
                    </select>
                </div>
            </div>
            <div class="flex justify-end gap-3 mt-6">
                <button type="button" class="bg-white hover:bg-slate-50 text-slate-700 px-5 py-2.5 rounded-2xl text-sm font-bold border border-slate-200 transition-all" onclick="fecharModalNovoCampoPersonalizado()">Cancelar</button>
                <button type="button" class="bg-brand-500 hover:bg-brand-600 text-white px-5 py-2.5 rounded-2xl text-sm font-bold transition-all" id="btnSalvarCampoPersonalizado" onclick="salvarNovoCampoPersonalizado()">Salvar</button>
            </div>
        </div>
    </div>

    <!-- Modal Etiqueta (criar / editar) -->
    <div class="modal-overlay" id="modalEtiquetaConfigOverlay" onclick="if(event.target === this) fecharModalEtiquetaConfig()" style="z-index: 10050;">
        <div class="bg-white rounded-3xl border border-slate-100 shadow-floating p-7 max-w-[440px] w-[90%]" onclick="event.stopPropagation()">
            <div class="flex items-center justify-between mb-4">
                <h3 class="text-lg font-extrabold text-slate-900" id="modalEtiquetaConfigTitulo">Nova etiqueta</h3>
                <button type="button" class="text-slate-400 hover:text-slate-600 text-xl leading-none" onclick="fecharModalEtiquetaConfig()" aria-label="Fechar">×</button>
            </div>
            <div class="space-y-4">
                <div>
                    <label class="block text-xs font-extrabold text-slate-500 uppercase tracking-widest mb-2">Nome</label>
                    <input type="text" id="modalEtiquetaConfigNome" class="form-input-tw w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-sm font-medium text-slate-700 focus:outline-none focus:border-brand-500 transition-all" placeholder="Ex.: Cliente VIP" maxlength="120">
                </div>
                <div>
                    <label class="block text-xs font-extrabold text-slate-500 uppercase tracking-widest mb-2">Descrição <span class="font-normal normal-case text-slate-400">(opcional)</span></label>
                    <textarea id="modalEtiquetaConfigDescricao" class="form-input-tw w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-sm font-medium text-slate-700 focus:outline-none focus:border-brand-500 transition-all resize-y min-h-[72px]" placeholder="Notas internas sobre o uso desta etiqueta" maxlength="2000" rows="3"></textarea>
                </div>
                <div>
                    <label class="block text-xs font-extrabold text-slate-500 uppercase tracking-widest mb-2">Cor</label>
                    <div class="flex items-center gap-3 flex-wrap">
                        <div class="config-color-picker-shell" title="Seletor de cor">
                            <input type="color" id="modalEtiquetaConfigCorPicker" class="config-color-picker-input" :value.attr="'#__HUB_COR__'" aria-label="Seletor de cor">
                        </div>
                        <input type="text" id="modalEtiquetaConfigCorHex" class="form-input-tw flex-1 min-w-[140px] bg-slate-50 border border-slate-200 rounded-xl p-3 text-sm font-mono font-medium text-slate-700 focus:outline-none focus:border-brand-500 transition-all" placeholder="#__HUB_COR__" maxlength="7" autocomplete="off">
                    </div>
                </div>
            </div>
            <div class="flex justify-end gap-3 mt-6">
                <button type="button" class="bg-white hover:bg-slate-50 text-slate-700 px-5 py-2.5 rounded-2xl text-sm font-bold border border-slate-200 transition-all" onclick="fecharModalEtiquetaConfig()">Cancelar</button>
                <button type="button" class="bg-brand-500 hover:bg-brand-600 text-white px-5 py-2.5 rounded-2xl text-sm font-bold transition-all" id="btnSalvarEtiquetaConfig" onclick="salvarEtiquetaConfig()">Salvar</button>
            </div>
        </div>
    </div>

    <!-- Modal Template de Disparo (criar / editar / visualizar) -->
    <div class="modal-overlay" id="modalTemplateDisparoOverlay" onclick="if(event.target === this) fecharModalTemplateDisparo()" style="z-index: 10050;">
        <div class="tpl-disp-modal bg-white rounded-3xl border border-slate-100 shadow-floating p-7" onclick="event.stopPropagation()">
            <div class="flex items-center justify-between mb-4">
                <h3 class="text-lg font-extrabold text-slate-900" id="modalTemplateDisparoTitulo">Novo template de disparo</h3>
                <button type="button" class="text-slate-400 hover:text-slate-600 text-xl leading-none" onclick="fecharModalTemplateDisparo()" aria-label="Fechar">×</button>
            </div>
            <div class="tpl-disp-modal-body">
                <div class="mb-4">
                    <label class="block text-xs font-extrabold text-slate-500 uppercase tracking-widest mb-2" for="modalTemplateDisparoNome">Nome do template</label>
                    <input type="text" id="modalTemplateDisparoNome" class="form-input-tw w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-sm font-medium text-slate-700 focus:outline-none focus:border-brand-500 transition-all" placeholder="Ex.: Reativação de clientes" maxlength="120">
                </div>
                <div class="flex items-center justify-between mb-2 gap-3 flex-wrap">
                    <label class="block text-xs font-extrabold text-slate-500 uppercase tracking-widest">Variações da mensagem</label>
                    <span class="text-xs text-slate-400" id="modalTemplateDisparoContagem"></span>
                </div>
                <p class="text-xs text-slate-400 mb-3">No disparo, cada contato recebe uma das variações (em rodízio). Use *texto* para negrito e _texto_ para itálico.</p>
                <div id="modalTemplateDisparoVariacoes"></div>
                <button type="button" class="tpl-disp-add" id="btnAddVariacaoTemplateDisparo" onclick="adicionarVariacaoTemplateDisparo()">
                    <i class="fa-solid fa-plus"></i> Adicionar variação
                </button>
                <details class="tpl-disp-regras" id="modalTemplateDisparoRegras">
                    <summary>
                        <i class="fa-solid fa-chevron-right tpl-disp-regras-chev"></i>
                        Configurações do disparo <span class="tpl-disp-regras-opcional">(opcional)</span>
                        <span class="tpl-disp-badge" id="modalTemplateDisparoRegrasBadge">Desativado</span>
                    </summary>
                    <div class="tpl-disp-regras-corpo">
                        <div class="flex items-center justify-between gap-4">
                            <p class="text-xs text-slate-500">Desativado: quem dispara escolhe intervalo, pausa, horário e dias. Ativado: o disparo usa estas regras (sem poder alterar) e vai direto para a última etapa.</p>
                            <label class="tpl-disp-switch">
                                <input type="checkbox" id="modalTemplateDisparoRegrasAtivo" onchange="atualizarRegrasTemplateDisparoUI()">
                                <span></span>
                            </label>
                        </div>
                        <div class="tpl-disp-regras-grid" id="modalTemplateDisparoRegrasCampos">
                            <div class="tpl-disp-regras-campo">
                                <label>Intervalo entre mensagens</label>
                                <div class="tpl-disp-regras-linha">
                                    <input type="number" id="tplRegIntervalMin" min="5" max="300" :value.attr="'30'"> e
                                    <input type="number" id="tplRegIntervalMax" min="5" max="300" :value.attr="'60'"> segundos
                                </div>
                            </div>
                            <div class="tpl-disp-regras-campo">
                                <label>Pausa automática</label>
                                <div class="tpl-disp-regras-linha">
                                    Após <input type="number" id="tplRegPauseAfter" min="1" max="1000" :value.attr="'20'"> msgs,
                                    <input type="number" id="tplRegPauseMinutes" min="1" max="1440" :value.attr="'10'"> min
                                </div>
                            </div>
                            <div class="tpl-disp-regras-campo">
                                <label>Horário de envio</label>
                                <div class="tpl-disp-regras-linha">
                                    <input type="time" id="tplRegStartTime" :value.attr="'08:00'"> às
                                    <input type="time" id="tplRegEndTime" :value.attr="'18:00'">
                                </div>
                            </div>
                            <div class="tpl-disp-regras-campo">
                                <label>Dias da semana</label>
                                <div class="tpl-disp-dias" id="tplRegDias">
                                    <span class="tpl-disp-dia" data-day="1" onclick="alternarDiaTemplateDisparo(this)">SEG</span>
                                    <span class="tpl-disp-dia" data-day="2" onclick="alternarDiaTemplateDisparo(this)">TER</span>
                                    <span class="tpl-disp-dia" data-day="3" onclick="alternarDiaTemplateDisparo(this)">QUA</span>
                                    <span class="tpl-disp-dia" data-day="4" onclick="alternarDiaTemplateDisparo(this)">QUI</span>
                                    <span class="tpl-disp-dia" data-day="5" onclick="alternarDiaTemplateDisparo(this)">SEX</span>
                                    <span class="tpl-disp-dia" data-day="6" onclick="alternarDiaTemplateDisparo(this)">SAB</span>
                                    <span class="tpl-disp-dia" data-day="0" onclick="alternarDiaTemplateDisparo(this)">DOM</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </details>
            </div>
            <div class="flex justify-end gap-3 mt-6">
                <button type="button" class="bg-white hover:bg-slate-50 text-slate-700 px-5 py-2.5 rounded-2xl text-sm font-bold border border-slate-200 transition-all" id="btnCancelarTemplateDisparo" onclick="fecharModalTemplateDisparo()">Cancelar</button>
                <button type="button" class="bg-brand-500 hover:bg-brand-600 text-white px-5 py-2.5 rounded-2xl text-sm font-bold transition-all" id="btnSalvarTemplateDisparo" onclick="salvarTemplateDisparo()">Salvar</button>
            </div>
        </div>
    </div>

    <!-- Modal Setor (criar / editar) -->
    <div class="modal-overlay" id="modalSetorConfigOverlay" onclick="if(event.target === this) fecharModalSetorConfig()" style="z-index: 10050;">
        <div class="bg-white rounded-3xl border border-slate-100 shadow-floating p-7 max-w-[480px] w-[90%]" onclick="event.stopPropagation()">
            <div class="flex items-center justify-between mb-4">
                <h3 class="text-lg font-extrabold text-slate-900" id="modalSetorConfigTitulo">Novo setor</h3>
                <button type="button" class="text-slate-400 hover:text-slate-600 text-xl leading-none" onclick="fecharModalSetorConfig()" aria-label="Fechar">×</button>
            </div>
            <div class="space-y-4">
                <div>
                    <label class="block text-xs font-extrabold text-slate-500 uppercase tracking-widest mb-2">Nome</label>
                    <input type="text" id="modalSetorConfigNome" class="form-input-tw w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-sm font-medium text-slate-700 focus:outline-none focus:border-brand-500 transition-all" placeholder="Ex.: Comercial" maxlength="120">
                </div>
                <div>
                    <label class="block text-xs font-extrabold text-slate-500 uppercase tracking-widest mb-2">Cor</label>
                    <div class="flex items-center gap-3 flex-wrap">
                        <div class="config-color-picker-shell" title="Seletor de cor">
                            <input type="color" id="modalSetorConfigCorPicker" class="config-color-picker-input" :value.attr="'#3b82f6'" aria-label="Cor do setor">
                        </div>
                        <input type="text" id="modalSetorConfigCorHex" class="form-input-tw flex-1 min-w-[140px] bg-slate-50 border border-slate-200 rounded-xl p-3 text-sm font-mono font-medium text-slate-700 focus:outline-none focus:border-brand-500 transition-all" placeholder="#3b82f6" maxlength="7" autocomplete="off">
                    </div>
                </div>
                <div>
                    <label class="block text-xs font-extrabold text-slate-500 uppercase tracking-widest mb-2">Membros do setor</label>
                    <p class="text-xs text-slate-400 mb-2">Um membro pode participar de vários setores.</p>
                    <div id="modalSetorConfigMembrosList" class="config-setor-membros-list border border-slate-200 rounded-xl bg-slate-50 max-h-40 overflow-y-auto p-2 space-y-1"></div>
                </div>
                <div>
                    <label class="block text-xs font-extrabold text-slate-500 uppercase tracking-widest mb-2">Gerentes do setor</label>
                    <p class="text-xs text-slate-400 mb-2">Podem ser um ou mais. O gerente vê as conversas dos membros mesmo sem ser membro ou admin.</p>
                    <div id="modalSetorConfigGerentesList" class="config-setor-membros-list border border-slate-200 rounded-xl bg-slate-50 max-h-40 overflow-y-auto p-2 space-y-1"></div>
                </div>
            </div>
            <div class="flex justify-end gap-3 mt-6">
                <button type="button" class="bg-white hover:bg-slate-50 text-slate-700 px-5 py-2.5 rounded-2xl text-sm font-bold border border-slate-200 transition-all" onclick="fecharModalSetorConfig()">Cancelar</button>
                <button type="button" class="bg-brand-500 hover:bg-brand-600 text-white px-5 py-2.5 rounded-2xl text-sm font-bold transition-all" id="btnSalvarSetorConfig" onclick="salvarSetorConfig()">Salvar</button>
            </div>
        </div>
    </div>

    <!-- Modal Resetar Dados -->
    <div class="modal-overlay" id="modalResetarDadosOverlay" onclick="if(event.target === this) fecharModalResetarDados()">
        <div class="bg-white rounded-3xl border border-slate-100 shadow-floating p-7 max-w-[480px] w-[90%]" onclick="event.stopPropagation()">
            <div class="flex items-center gap-3 mb-4">
                <div class="w-10 h-10 rounded-full bg-red-50 flex items-center justify-center text-red-500"><i class="fa-solid fa-triangle-exclamation"></i></div>
                <h3 class="text-lg font-extrabold text-slate-900" id="modalResetarDadosTitulo">Confirmar exclusao</h3>
            </div>
            <div id="modalResetarDadosBody">
                <p class="text-sm text-slate-600" id="modalResetarDadosMensagem">Esta acao e irreversivel. Tem certeza que deseja continuar?</p>
                <div id="modalResetarDadosInputWrap" style="display: none; margin-top: 20px;">
                    <label class="block text-sm font-bold text-slate-700 mb-2">Digite <strong>Confirmar</strong> para prosseguir:</label>
                    <input type="text" class="form-input-tw w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-sm font-medium text-slate-700 focus:outline-none focus:border-brand-500 transition-all" id="modalResetarDadosInput" placeholder="Confirmar" oninput="validarInputConfirmarResetar()">
                </div>
            </div>
            <div class="flex justify-end gap-3 mt-6">
                <button type="button" class="bg-white hover:bg-slate-50 text-slate-700 px-5 py-2.5 rounded-2xl text-sm font-bold border border-slate-200 transition-all" onclick="fecharModalResetarDados()">Cancelar</button>
                <button type="button" class="bg-brand-500 hover:bg-brand-600 text-white px-5 py-2.5 rounded-2xl text-sm font-bold transition-all" id="btnResetarDadosEtapa1" onclick="proximaEtapaResetarDados()">Confirmar</button>
                <button type="button" class="bg-red-500 hover:bg-red-600 text-white px-5 py-2.5 rounded-2xl text-sm font-bold transition-all flex items-center gap-2" id="btnResetarDadosEtapa2" onclick="executarResetarDados()" style="display: none;" disabled>
                    <i class="fa-solid fa-trash"></i> Confirmar exclusao
                </button>
            </div>
        </div>
    </div>

    <!-- Modal Criar Webhook -->
    <div id="modalWebhookOverlay" class="modal-overlay modal-nc-overlay modal-shell-nc modal-shell-nc--wide">
        <div class="modal-content modal-nc">
            <button type="button" class="modal-nc-close" aria-label="Fechar" onclick="fecharModalWebhook()">
                <i class="fa-solid fa-xmark" aria-hidden="true"></i>
            </button>
            <div class="modal-nc-header">
                <h3 class="modal-nc-title" id="modalWebhookTitle">Criar webhook</h3>
                <p class="modal-nc-kicker">Webhook e mapeamento</p>
            </div>
            <div class="modal-nc-divider" aria-hidden="true"></div>
            <div class="modal-nc-body modal-nc-body--webhook">
                <div class="modal-nc-body" style="padding: 16px 24px 0;">
                    <label class="modal-nc-label" for="modalWebhookNome">Nome do webhook <span class="modal-nc-req" aria-hidden="true">*</span></label>
                    <div class="modal-nc-input-wrap">
                        <i class="fa-solid fa-tag modal-nc-ico" aria-hidden="true"></i>
                        <input type="text" id="modalWebhookNome" class="modal-nc-input form-input-tw" placeholder="Nome do webhook">
                    </div>
                </div>
                <div class="modal-webhook-grid">
                    <div class="modal-webhook-col">
                        <div class="integ-pag-kicker">URL do webhook</div>
                        <div class="integ-pag-url-row">
                            <div class="modal-nc-input-wrap modal-nc-input-wrap--readonly">
                                <input type="text" id="modalWebhookUrl" class="modal-nc-input form-input-tw" readonly placeholder="URL gerada ao abrir">
                            </div>
                            <button type="button" class="modal-nc-btn-ghost modal-webhook-btn-copy" id="btnCopyWebhook" onclick="copiarUrlWebhookModal()" title="Copiar URL">
                                <svg class="icon-copy" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path></svg>
                                <svg class="icon-check" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="display: none;"><polyline points="20,6 9,17 4,12"></polyline></svg>
                            </button>
                        </div>
                        <div class="integ-pag-teste-row">
                            <span class="integ-pag-kicker" style="margin: 0;">Payload (teste)</span>
                            <button type="button" class="integ-pag-btn-teste" id="btnAtivarTeste" onclick="ativarTesteWebhook()">
                                <span class="integ-pag-teste-dot vermelho teste-dot"></span>
                                <span class="btn-test-text">Desativado</span>
                            </button>
                            <button type="button" class="integ-pag-btn-atualizar modal-webhook-btn-atualizar" id="btnAtualizarTeste" onclick="atualizarTesteWebhook()">
                                <svg class="icon-refresh" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="23,4 23,10 17,10"></polyline><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"></path></svg>
                                <span class="loading-spinner-btn" style="display: none;"></span>
                                <span>Atualizar</span>
                            </button>
                        </div>
                        <div class="integ-pag-payload modal-webhook-payload" id="modalWebhookPayload"></div>
                    </div>
                    <div class="modal-webhook-col">
                        <div class="integ-pag-kicker">Mapeamento (arraste do payload)</div>
                        <div id="modalWebhookFieldList">
                            <div class="modal-webhook-field-item modal-nc-field--full" style="margin-bottom: 14px;">
                                <label class="modal-nc-label">Nome <span class="modal-nc-req">*</span></label>
                                <div class="modal-nc-input-wrap">
                                    <input type="text" class="modal-nc-input form-input-tw integ-pag-map-input" data-field="nome" placeholder="Campo do payload (ex: nome)">
                                </div>
                                <div class="integ-pag-field-path" data-field-path-hint="nome"></div>
                            </div>
                            <div class="modal-webhook-field-item modal-nc-field--full" style="margin-bottom: 14px;">
                                <label class="modal-nc-label">Telefone <span class="modal-nc-req">*</span></label>
                                <div class="modal-nc-input-wrap">
                                    <input type="text" class="modal-nc-input form-input-tw integ-pag-map-input" data-field="telefone" placeholder="Campo do payload (ex: phone)">
                                </div>
                                <div class="integ-pag-field-path" data-field-path-hint="telefone"></div>
                            </div>
                        </div>
                        <button type="button" class="modal-nc-btn-ghost" style="padding-left:0;" onclick="adicionarCampoWebhook()">
                            <i class="fa-solid fa-plus" aria-hidden="true"></i> Adicionar campo personalizado
                        </button>
                        <div id="modalWebhookEtiquetasWrap" class="modal-nc-field--full" style="margin: 14px 0;">
                            <label class="modal-nc-label">Etiquetas no contato</label>
                            <p class="text-xs text-slate-500" style="margin: 4px 0 10px;">Aplicadas automaticamente ao contato que receber o webhook</p>
                            <div id="modalWebhookEtiquetasLista"></div>
                            <button type="button" class="modal-nc-btn-ghost" style="padding-left:0; margin-top: 4px;" onclick="webhookAdicionarEtiqueta()">
                                <i class="fa-solid fa-plus" aria-hidden="true"></i> Adicionar etiqueta
                            </button>
                        </div>
                        <div class="modal-nc-field--full" style="margin: 14px 0;">
                            <label class="modal-nc-label" for="modalWebhookConexao">Conexão <span class="modal-nc-req">*</span></label>
                            <div class="modal-nc-input-wrap">
                                <select class="modal-nc-select form-input-tw" id="modalWebhookConexao" required>
                                    <option value="">Selecione uma conexão</option>
                                </select>
                                <i class="fa-solid fa-chevron-down modal-nc-chevron" aria-hidden="true"></i>
                            </div>
                        </div>
                        <div class="modal-nc-field--full" style="margin-bottom: 14px;">
                            <label class="modal-nc-label" for="modalWebhookAgente">Agente (opcional)</label>
                            <div class="modal-nc-input-wrap">
                                <select class="modal-nc-select form-input-tw" id="modalWebhookAgente">
                                    <option value="">Agente padrão da conexão</option>
                                </select>
                                <i class="fa-solid fa-chevron-down modal-nc-chevron" aria-hidden="true"></i>
                            </div>
                        </div>
                        <div class="modal-nc-field--full" style="margin-bottom: 14px;">
                            <label class="modal-nc-label" for="modalWebhookMensagemPadrao">Mensagem Inicial</label>
                            <div id="mensagemPadraoChipsWrap" style="margin-bottom: 8px;">
                                <span class="integ-pag-kicker" style="margin-bottom: 6px; display: block;">Campos mapeados - arraste para a mensagem</span>
                                <div class="flex flex-wrap gap-2" id="mensagemPadraoChips"></div>
                            </div>
                            <div class="modal-nc-input-wrap" style="padding: 10px 14px;">
                                <textarea class="modal-nc-input form-input-tw resize-y" id="modalWebhookMensagemPadrao" rows="4" style="min-height:88px;" placeholder="Mensagem inicial enviada ao contato. Arraste os campos acima ou digite [nome], [telefone]..."></textarea>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div class="modal-nc-divider" aria-hidden="true"></div>
            <div class="modal-nc-footer modal-nc-footer--webhook">
                <button type="button" class="modal-nc-btn-ghost" id="btnExcluirWebhook" onclick="excluirWebhook()" style="display: none;">
                    <i class="fa-solid fa-trash" aria-hidden="true"></i> Excluir webhook
                </button>
                <div class="modal-nc-footer-actions">
                    <button type="button" class="modal-nc-btn-ghost" onclick="fecharModalWebhook()">Cancelar</button>
                    <button type="button" class="modal-nc-btn-primary" onclick="criarWebhook()">
                        <i class="fa-solid fa-floppy-disk" aria-hidden="true"></i> Salvar
                    </button>
                </div>
            </div>
        </div>
    </div>

    <!-- Modal Confirmar Ativar Webhook -->
    <div class="confirm-webhook-overlay" id="modalConfirmarAtivarWebhook" onclick="if(event.target === this) fecharModalConfirmarAtivarWebhook()">
        <div class="bg-white rounded-3xl border border-slate-100 shadow-floating p-7 max-w-[420px] w-[90%]" onclick="event.stopPropagation()">
            <div class="flex items-center gap-3 mb-4">
                <div class="w-10 h-10 rounded-full bg-brand-50 flex items-center justify-center text-brand-500"><i class="fa-solid fa-circle-check"></i></div>
                <h3 class="text-lg font-extrabold text-slate-900">Ativar webhook</h3>
            </div>
            <p class="text-sm text-slate-600 mb-6">Deseja ativar o webhook? Ao ativar, o modo teste sera desativado e o webhook passara a processar as mensagens em producao.</p>
            <div class="flex justify-end gap-3">
                <button type="button" class="bg-white hover:bg-slate-50 text-slate-700 px-5 py-2.5 rounded-2xl text-sm font-bold border border-slate-200 transition-all" onclick="fecharModalConfirmarAtivarWebhook(false)">Não, manter em teste</button>
                <button type="button" class="bg-brand-500 hover:bg-brand-600 text-white px-5 py-2.5 rounded-2xl text-sm font-bold transition-all flex items-center gap-2" id="btnConfirmarAtivarWebhookSim" onclick="fecharModalConfirmarAtivarWebhook(true)">
                    <i class="fa-solid fa-check"></i> Sim, ativar
                </button>
            </div>
        </div>
    </div>

    <!-- Modal Resposta Rapida -->
    <div class="modal-overlay" id="modalRespostaRapidaOverlay">
        <div class="bg-white rounded-3xl border border-slate-100 shadow-floating w-full max-w-[960px] max-h-[92vh] overflow-hidden flex flex-col">
            <div class="flex justify-between items-center p-6 border-b border-slate-100 flex-shrink-0">
                <h3 class="text-lg font-extrabold text-slate-900">Criar resposta rapida</h3>
                <button type="button" class="text-slate-400 hover:text-slate-700 hover:bg-slate-50 p-2 rounded-xl transition-all" onclick="fecharModalRespostaRapida()">
                    <i class="fa-solid fa-xmark text-lg"></i>
                </button>
            </div>
            <div class="p-6 overflow-y-auto flex-1">
                <div class="mb-5">
                    <label class="block text-sm font-bold text-slate-700 mb-2">Nome *</label>
                    <input type="text" class="form-input-tw w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-sm font-medium text-slate-700 focus:outline-none focus:border-brand-500 transition-all" id="modalRRNome" placeholder="Ex: Saudacao inicial">
                </div>
                <div class="mb-5">
                    <label class="block text-sm font-bold text-slate-700 mb-2">Atalho</label>
                    <input type="text" class="form-input-tw w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-sm font-medium text-slate-700 focus:outline-none focus:border-brand-500 transition-all" id="modalRRAtalho" placeholder="Ex: oi" oninput="this.value = this.value.split('/').join('')">
                </div>
                <div class="mb-5" id="modalRRTextoWrap">
                    <label class="block text-sm font-bold text-slate-700 mb-2">Texto</label>
                    <textarea class="form-input-tw w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-sm font-medium text-slate-700 focus:outline-none focus:border-brand-500 transition-all resize-y" id="modalRRTexto" rows="4" placeholder="Digite aqui o seu texto completo. Use [nome] ou [telefone]."></textarea>
                    <div class="rr-vars-section">
                        <div class="rr-vars-label">Variáveis</div>
                        <div class="rr-vars-container" id="modalRRVarsContainer"></div>
                    </div>
                </div>
                <div class="mb-5" id="modalRRBotoesWrap">
                    <label class="block text-sm font-bold text-slate-700 mb-2">Botões</label>
                    <label class="inline-flex items-center gap-2.5 cursor-pointer select-none">
                        <input type="checkbox" id="modalRRBotoesAtivo" class="w-4 h-4 rounded border-slate-300 text-brand-500 focus:ring-brand-500" onchange="toggleRRBotoesSection()">
                        <span class="text-sm font-bold text-slate-700">Ativar botões</span>
                    </label>
                    <div id="modalRRBotoesCampos" class="mt-4" style="display:none;">
                        <p class="text-xs text-slate-400 mb-3">Até 3 botões. Tipos: resposta (id), link ou ligação. No chat UazAPI a resposta envia o menu.</p>
                        <div id="modalRRBotoesRows" class="space-y-3"></div>
                        <button type="button" class="mt-2 text-sm font-bold text-brand-600 hover:text-brand-700" id="modalRRAddBotaoBtn" onclick="addRRBotaoRow()">+ Adicionar botão</button>
                        <div class="mt-5">
                            <label class="block text-sm font-bold text-slate-700 mb-2" for="modalRRRodape">Rodapé</label>
                            <input type="text" class="form-input-tw w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-sm font-medium text-slate-700 focus:outline-none focus:border-brand-500 transition-all" id="modalRRRodape" placeholder="Ex: Escolha uma opção" maxlength="60">
                        </div>
                    </div>
                </div>
                <div class="mb-5">
                    <label class="block text-sm font-bold text-slate-700 mb-2">Midia</label>
                    <div class="grid grid-cols-2 md:grid-cols-4 gap-3 mt-2">
                        <div class="rr-media-btn bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-600 cursor-pointer text-center text-sm transition-all hover:border-brand-500 hover:bg-brand-50 flex flex-col items-center gap-1">
                            <input type="file" data-slot="imagem" accept=".png,.jpg,.jpeg,image/png,image/jpeg" onchange="handleMediaUploadRR(this, 'image', 'imagem')">
                            <i class="fa-solid fa-image"></i> Imagem
                            <span class="text-[10px] text-slate-400">Max: 16MB</span>
                        </div>
                        <div class="rr-media-btn bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-600 cursor-pointer text-center text-sm transition-all hover:border-brand-500 hover:bg-brand-50 flex flex-col items-center gap-1">
                            <input type="file" data-slot="video" accept="video/*" onchange="handleMediaUploadRR(this, 'video', 'video')">
                            <i class="fa-solid fa-video"></i> Video
                            <span class="text-[10px] text-slate-400">Max: 16MB</span>
                        </div>
                        <div class="rr-media-btn bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-600 cursor-pointer text-center text-sm transition-all hover:border-brand-500 hover:bg-brand-50 flex flex-col items-center gap-1">
                            <input type="file" data-slot="audio" accept="audio/*" onchange="handleMediaUploadRR(this, 'audio', 'audio')">
                            <i class="fa-solid fa-music"></i> Audio
                            <span class="text-[10px] text-slate-400">Max: 16MB</span>
                        </div>
                        <div class="rr-media-btn bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-600 cursor-pointer text-center text-sm transition-all hover:border-brand-500 hover:bg-brand-50 flex flex-col items-center gap-1">
                            <input type="file" data-slot="documento" accept=".pdf,.doc,.docx,.txt" onchange="handleMediaUploadRR(this, 'document', 'documento')">
                            <i class="fa-solid fa-file"></i> Documento
                            <span class="text-[10px] text-slate-400">Max: 16MB</span>
                        </div>
                    </div>
                    <div class="mt-3 space-y-2" id="modalRRPreviewSection"></div>
                </div>
            </div>
            <div class="p-6 border-t border-slate-100 flex justify-between items-center gap-2">
                <button type="button" id="modalRRBtnExcluir" class="bg-red-500 hover:bg-red-600 text-white px-6 py-2.5 rounded-2xl text-sm font-bold shadow-soft transition-all flex items-center gap-2" style="display:none;" onclick="excluirRespostaRapida()">
                    <i class="fa-solid fa-trash"></i> Excluir
                </button>
                <button type="button" class="bg-brand-500 hover:bg-brand-600 text-white px-6 py-2.5 rounded-2xl text-sm font-bold shadow-soft transition-all flex items-center gap-2 ml-auto" onclick="salvarRespostaRapida()">
                    <i class="fa-solid fa-floppy-disk"></i> Salvar
                </button>
            </div>
        </div>
    </div>

    <!-- Modal Adicionar Usuario -->
    <div class="modal-overlay" id="modalAdicionarUsuarioOverlay">
        <div class="bg-white rounded-3xl border border-slate-100 shadow-floating w-full max-w-[440px] max-h-[92vh] overflow-hidden flex flex-col">
            <div class="flex justify-between items-center p-6 border-b border-slate-100 flex-shrink-0">
                <h3 class="text-lg font-extrabold text-slate-900" id="modalAdicionarUsuarioTitulo">Adicionar usuario</h3>
                <button type="button" class="text-slate-400 hover:text-slate-700 hover:bg-slate-50 p-2 rounded-xl transition-all" onclick="fecharModalAdicionarUsuario()">
                    <i class="fa-solid fa-xmark text-lg"></i>
                </button>
            </div>
            <div class="p-6 overflow-y-auto flex-1">
                <div class="mb-5">
                    <label class="block text-sm font-bold text-slate-700 mb-2">Email *</label>
                    <input type="email" class="form-input-tw w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-sm font-medium text-slate-700 focus:outline-none focus:border-brand-500 transition-all" id="modalUsuarioEmail" placeholder="email@exemplo.com">
                </div>
                <div class="mb-5">
                    <label class="block text-sm font-bold text-slate-700 mb-2">Funcao</label>
                    <select class="form-input-tw w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-sm font-medium text-slate-700 focus:outline-none focus:border-brand-500 transition-all cursor-pointer" id="modalUsuarioFuncao" onchange="atualizarInfoFuncaoUsuario()">
                        <option value="membro">Membro</option>
                        <option value="admin">Administrador</option>
                    </select>
                </div>
                <div class="mb-4 p-3 rounded-xl border border-slate-200 bg-slate-50 text-xs text-slate-600" id="blocoInfoPermissoesPerfil">
                    <p id="textoInfoPermissao"></p>
                </div>
                <p class="text-xs text-slate-400 texto-info-senha-novo-membro">A senha sera exibida apos a criacao para que você possa compartilhar com o novo membro.</p>
            </div>
            <div class="p-6 border-t border-slate-100 flex justify-end gap-3">
                <button type="button" class="bg-white hover:bg-slate-50 text-slate-700 px-5 py-2.5 rounded-2xl text-sm font-bold border border-slate-200 transition-all" onclick="fecharModalAdicionarUsuario()">Cancelar</button>
                <button type="button" class="bg-brand-500 hover:bg-brand-600 text-white px-5 py-2.5 rounded-2xl text-sm font-bold shadow-soft transition-all flex items-center gap-2" id="btnEnviarConvite" onclick="enviarConviteUsuario()">
                    <i class="fa-solid fa-user-plus"></i> Adicionar membro
                </button>
            </div>
        </div>
    </div>

    <div class="usuario-acoes-menu" id="usuarioAcoesMenu">
        <button type="button" class="usuario-acoes-menu-item" onclick="editarUsuarioDaAcao()">
            <i class="fa-solid fa-pen"></i> Editar
        </button>
        <button type="button" class="usuario-acoes-menu-item danger" onclick="excluirUsuarioDaAcao()">
            <i class="fa-solid fa-trash"></i> Excluir
        </button>
    </div>

    <div class="usuario-acoes-menu" id="campoPersonalizadoAcoesMenu">
        <button type="button" class="usuario-acoes-menu-item" onclick="editarCampoPersonalizadoDaAcao()">
            <i class="fa-solid fa-pen"></i> Editar
        </button>
        <button type="button" class="usuario-acoes-menu-item danger" onclick="excluirCampoPersonalizadoDaAcao()">
            <i class="fa-solid fa-trash"></i> Excluir
        </button>
    </div>

    <div class="usuario-acoes-menu" id="etiquetaConfigAcoesMenu">
        <button type="button" class="usuario-acoes-menu-item" onclick="editarEtiquetaConfigDaAcao()">
            <i class="fa-solid fa-pen"></i> Editar
        </button>
        <button type="button" class="usuario-acoes-menu-item danger" onclick="excluirEtiquetaConfigDaAcao()">
            <i class="fa-solid fa-trash"></i> Excluir
        </button>
    </div>

    <!-- Modal Usuario criado -->
    <div class="modal-overlay" id="modalUsuarioCriadoOverlay">
        <div class="bg-white rounded-3xl border border-slate-100 shadow-floating w-full max-w-[440px] max-h-[92vh] overflow-hidden flex flex-col">
            <div class="flex justify-between items-center p-6 border-b border-slate-100 flex-shrink-0">
                <h3 class="text-lg font-extrabold text-slate-900">Usuario criado com sucesso</h3>
                <button type="button" class="text-slate-400 hover:text-slate-700 hover:bg-slate-50 p-2 rounded-xl transition-all" onclick="fecharModalUsuarioCriado()">
                    <i class="fa-solid fa-xmark text-lg"></i>
                </button>
            </div>
            <div class="p-6 overflow-y-auto flex-1">
                <p class="text-sm font-bold text-slate-700 mb-3">Dados de acesso:</p>
                <div class="relative bg-slate-50 border border-slate-200 rounded-xl p-4 font-mono text-sm text-slate-700" id="modalUsuarioCriadoDados">
                    <button type="button" class="absolute top-3 right-3 w-8 h-8 flex items-center justify-center text-slate-400 hover:text-brand-500 hover:bg-brand-50 rounded-lg transition-all" id="btnCopiarDadosAcesso" onclick="copiarDadosAcesso()" title="Copiar">
                        <i class="fa-solid fa-copy"></i>
                    </button>
                    <div><strong>email:</strong> <span id="modalUsuarioCriadoEmail"></span></div>
                    <div><strong>senha:</strong> <span id="modalUsuarioCriadoSenha"></span></div>
                </div>
            </div>
            <div class="p-6 border-t border-slate-100 flex justify-end">
                <button type="button" class="bg-brand-500 hover:bg-brand-600 text-white px-6 py-2.5 rounded-2xl text-sm font-bold transition-all" onclick="fecharModalUsuarioCriado()">Fechar</button>
            </div>
        </div>
    </div>

    <!-- Modal remetente SMTP -->
    <div class="modal-overlay" id="modalRemetenteEmailOverlay" onclick="if(event.target===this) fecharModalRemetenteEmail()" style="z-index: 10050;">
        <div class="bg-white rounded-3xl border border-slate-100 shadow-floating w-full max-w-[640px] max-h-[92vh] overflow-hidden flex flex-col">
            <div class="flex justify-between items-center p-6 border-b border-slate-100 flex-shrink-0">
                <div>
                    <h3 class="text-lg font-extrabold text-slate-900" id="modalRemetenteEmailTitulo">Novo remetente</h3>
                    <p class="text-xs font-bold text-slate-400 uppercase tracking-widest mt-1">Servidor SMTP (SendGrid, Resend, Amazon SES...)</p>
                </div>
                <button type="button" class="text-slate-400 hover:text-slate-700 hover:bg-slate-50 p-2 rounded-xl transition-all" onclick="fecharModalRemetenteEmail()" aria-label="Fechar">
                    <i class="fa-solid fa-xmark text-lg"></i>
                </button>
            </div>
            <div class="p-6 overflow-y-auto flex-1 space-y-5">
                <div id="remetenteEmailAvisoProvedor" class="flex items-start gap-3 rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3">
                    <i class="fa-solid fa-triangle-exclamation text-amber-500 mt-0.5" aria-hidden="true"></i>
                    <p class="text-sm font-medium text-amber-800 leading-relaxed">Recomenda-se utilizar provedores de e-mail específicos para envios automatizados. Utilizar Gmail, Outlook e semelhantes pode não funcionar.</p>
                </div>
                <div>
                    <label class="block text-xs font-extrabold text-slate-500 uppercase tracking-widest mb-2" for="remetenteEmailNome">Nome do remetente (interno)</label>
                    <input type="text" id="remetenteEmailNome" class="form-input-tw w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-sm font-medium text-slate-700 focus:outline-none focus:border-brand-500 transition-all" placeholder="Ex: Marketing, Suporte" autocomplete="off">
                </div>
                <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                        <label class="block text-xs font-extrabold text-slate-500 uppercase tracking-widest mb-2" for="remetenteSmtpEmail">E-mail remetente (From)</label>
                        <input type="email" id="remetenteSmtpEmail" class="form-input-tw w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-sm font-medium text-slate-700 focus:outline-none focus:border-brand-500 transition-all" placeholder="no-reply@seudominio.com" autocomplete="off">
                    </div>
                    <div>
                        <label class="block text-xs font-extrabold text-slate-500 uppercase tracking-widest mb-2" for="remetenteSmtpName">Nome exibido</label>
                        <input type="text" id="remetenteSmtpName" class="form-input-tw w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-sm font-medium text-slate-700 focus:outline-none focus:border-brand-500 transition-all" placeholder="Nome da sua empresa" autocomplete="off">
                    </div>
                </div>
                <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div class="md:col-span-2">
                        <label class="block text-xs font-extrabold text-slate-500 uppercase tracking-widest mb-2" for="remetenteSmtpHost">Servidor / Host SMTP</label>
                        <input type="text" id="remetenteSmtpHost" class="form-input-tw w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-sm font-medium text-slate-700 focus:outline-none focus:border-brand-500 transition-all font-mono" placeholder="smtp.sendgrid.net" autocomplete="off">
                    </div>
                    <div>
                        <label class="block text-xs font-extrabold text-slate-500 uppercase tracking-widest mb-2" for="remetenteSmtpPort">Porta</label>
                        <input type="number" id="remetenteSmtpPort" class="form-input-tw w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-sm font-medium text-slate-700 focus:outline-none focus:border-brand-500 transition-all font-mono" placeholder="587" :value.attr="'587'" autocomplete="off">
                    </div>
                </div>
                <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                        <label class="block text-xs font-extrabold text-slate-500 uppercase tracking-widest mb-2" for="remetenteSmtpUser">Usuário SMTP</label>
                        <input type="text" id="remetenteSmtpUser" class="form-input-tw w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-sm font-medium text-slate-700 focus:outline-none focus:border-brand-500 transition-all font-mono" placeholder="apikey" autocomplete="off">
                    </div>
                    <div>
                        <label class="block text-xs font-extrabold text-slate-500 uppercase tracking-widest mb-2" for="remetenteSmtpPass">Senha SMTP / API Key</label>
                        <input type="password" id="remetenteSmtpPass" class="form-input-tw w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-sm font-medium text-slate-700 focus:outline-none focus:border-brand-500 transition-all font-mono" placeholder="••••••••••••••••" autocomplete="off">
                    </div>
                </div>
                <div class="pt-2 border-t border-slate-100">
                    <label class="block text-xs font-extrabold text-slate-500 uppercase tracking-widest mb-2" for="remetenteTestDestEmail">Enviar e-mail de teste</label>
                    <div class="flex flex-col sm:flex-row gap-2">
                        <input type="email" id="remetenteTestDestEmail" class="form-input-tw flex-1 bg-slate-50 border border-slate-200 rounded-xl p-3 text-sm font-medium text-slate-700 focus:outline-none focus:border-brand-500 transition-all" placeholder="E-mail destino do teste" autocomplete="email">
                        <button type="button" id="remetenteEnviarTesteBtn" class="bg-white border border-slate-200 text-slate-700 px-4 py-2.5 rounded-xl text-sm font-bold hover:bg-slate-50 transition-all flex items-center justify-center gap-2 whitespace-nowrap" onclick="enviarTesteRemetenteEmail()">
                            <i class="fa-regular fa-paper-plane"></i> Enviar teste
                        </button>
                    </div>
                </div>
            </div>
            <div class="p-6 border-t border-slate-100 flex justify-end gap-2 flex-shrink-0">
                <button type="button" class="bg-white border border-slate-200 text-slate-700 px-5 py-2.5 rounded-2xl text-sm font-bold hover:bg-slate-50 transition-all" onclick="fecharModalRemetenteEmail()">Cancelar</button>
                <button type="button" id="remetenteSalvarBtn" class="bg-brand-500 hover:bg-brand-600 text-white px-6 py-2.5 rounded-2xl text-sm font-bold shadow-soft transition-all" onclick="salvarRemetenteEmail()">Salvar SMTP</button>
            </div>
        </div>
    </div>

    <!-- ======================================================= -->
    <!-- JAVASCRIPT (ALL LOGIC PRESERVED)                        -->
</template>
