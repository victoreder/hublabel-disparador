// Comum a todas as telas em Vue (carrega antes do código da tela).
import './base.css';

// O menu lateral (AppSidebar) navega por navigateToPage(url). Quase toda tela define a sua; a que
// não define (painel admin, que navegava com location.href direto) usa esta.
if (typeof window !== 'undefined' && typeof window.navigateToPage !== 'function') {
  window.navigateToPage = (url) => {
    window.location.href = url;
  };
}
