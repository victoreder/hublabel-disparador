<script setup>
import AppSidebar from '@/componentes/AppSidebar.vue';
import MenuMobile from '@/componentes/MenuMobile.vue';
</script>

<template>
    <div class="toast-container" id="toastContainer"></div>
    <MenuMobile />

    <div class="app-layout">
        <AppSidebar ativo="ajuda" ativo-navega />

        <!-- Main Content -->
        <div class="main-content">
            <div class="header">
                <div class="header-info">
                    <h1>Central de ajuda</h1>
                    <p>Tutoriais em vídeo para aproveitar ao máximo a plataforma</p>
                </div>
            </div>

            <!-- Vídeos tutoriais carregados de SAAS_VideosAjuda (Supabase) -->
            <div class="tutoriais-grid" id="tutoriais-grid">
                <p class="tutorial-description" id="tutoriais-loading" style="grid-column: 1 / -1;">Carregando tutoriais...</p>
            </div>

            <!-- Bloco Falar com Suporte -->
            <div class="suporte-block">
                <div class="suporte-block-text">
                    <h3 class="suporte-block-title">Ainda precisa de ajuda?</h3>
                    <p class="suporte-block-desc">Nossa equipe de suporte técnico está pronta para te atender.</p>
                </div>
                <a href="https://wa.me/__HUB_TELEFONE_SUPORTE__" target="_blank" rel="noopener noreferrer" class="suporte-block-btn">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <circle cx="12" cy="12" r="10"></circle>
                        <path d="M2 12h20"></path>
                        <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path>
                    </svg>
                    Falar com Suporte
                </a>
            </div>
        </div>
    </div>
</template>
