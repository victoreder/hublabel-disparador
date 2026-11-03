<script setup>
/**
 * Promover o primeiro super admin (só funciona enquanto não existe nenhum; a regra está na
 * função promover_primeiro_super_admin do banco). Precisa estar logado.
 */
import { onMounted, ref } from 'vue';
import { criarSupabase } from '@/nucleo/supabase.js';

const LOGIN_URL = '__HUB_BACK_URL__/login';
const DASHBOARD_URL = '__HUB_BACK_URL__/dashboard';
const ADMIN_URL = '__HUB_BACK_URL__/adminpannel';

// No build (pré-renderização) não há navegador nem sessão: o cliente só existe na página.
const supabase = import.meta.env.SSR
    ? null
    : criarSupabase({ auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: false } });

/** Mensagem na tela: { texto, tipo: 'error' | 'success' } ou null. */
const mensagem = ref(null);
const enviando = ref(false);

function mostrar(texto, tipo = 'error') {
    mensagem.value = { texto, tipo };
}

async function promover() {
    mensagem.value = null;
    enviando.value = true;
    try {
        const { data, error } = await supabase.rpc('promover_primeiro_super_admin');
        if (error) {
            mostrar(error.message || 'Erro ao promover.');
            enviando.value = false;
            return;
        }
        if (data && data.ok === true) {
            // Botão continua desabilitado até sair da tela.
            mostrar('Conta definida como Super Admin. Redirecionando...', 'success');
            setTimeout(() => { window.location.href = ADMIN_URL; }, 1200);
            return;
        }
        mostrar(data && data.erro ? data.erro : 'Não foi possível promover.');
    } catch (err) {
        mostrar(err.message || 'Erro inesperado.');
    }
    enviando.value = false;
}

function voltar() {
    window.location.href = DASHBOARD_URL;
}

onMounted(async () => {
    try {
        const { data: { session } } = await supabase.auth.getSession();
        if (!session || !session.access_token) window.location.replace(LOGIN_URL);
    } catch (_) {
        window.location.replace(LOGIN_URL);
    }
});
</script>

<template>
    <div class="card">
        <h1>Definir primeiro Super Admin</h1>
        <p>Use esta página apenas quando ainda não existir nenhum super admin no sistema. Você precisa estar logado. Ao clicar no botão, esta conta será definida como super admin.</p>
        <div v-show="mensagem" id="msg" :class="['msg', mensagem?.tipo]">{{ mensagem?.texto }}</div>
        <form id="form" autocomplete="off" @submit.prevent="promover">
            <button type="submit" class="btn btn-primary" id="btnSubmit" :disabled="enviando">Tornar-me Super Admin</button>
            <button type="button" class="btn btn-secondary" id="btnVoltar" @click="voltar">Voltar ao Dashboard</button>
        </form>
    </div>
</template>
