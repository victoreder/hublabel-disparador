// A ordem dos imports é a ordem de execução: estilo e o código da tela na ordem do HTML antigo
// (scripts comuns e depois os <script type="module">). A marcação (Tela.vue) já vem pronta no
// HTML, pré-renderizada no build (web/build.mjs).
import './estilo.css';
import './tailwind.css';
import '@/nucleo/chart.js';
import '@/nucleo/base.js';
import './logica/hub-label-api.js';
import './logica/tela.js';
import './logica/script-4.js';
import './logica/supabase.js';
