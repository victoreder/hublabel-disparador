// A ordem dos imports é a ordem de execução: estilo, a tela montada (DOM pronto) e o código
// da tela na ordem do HTML antigo (scripts comuns e depois os <script type="module">).
import './estilo.css';
import './tailwind.css';
import '@/nucleo/chart.js';
import './montar.js';
import './logica/hub-label-api.js';
import './logica/tela.js';
import './logica/script-4.js';
import './logica/supabase.js';
