// ============================================
// ARQUIVO PRINCIPAL - Inicialização
// ============================================

import { initScrollReveal } from './modules/scroll-reveal.js';
import { carregarCardapio, initFiltros, setObserver } from './modules/menu.js';
import { initHorarios } from './modules/horarios.js';
import { initFormulario } from './modules/formulario.js';
import { initNavigation } from './modules/navigation.js';
import { initBackToTop } from './modules/utils.js';

/**
 * Inicializa a aplicação quando o DOM estiver pronto
 */
function init() {
  // Scroll reveal
  const observer = initScrollReveal();
  setObserver(observer);

  // Cardápio
  carregarCardapio();
  initFiltros();

  // Horários
  initHorarios();

  // Formulário
  initFormulario();

  // Navegação
  initNavigation();

  // Botão voltar ao topo
  initBackToTop();
}

// Executa quando o DOM estiver pronto
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
