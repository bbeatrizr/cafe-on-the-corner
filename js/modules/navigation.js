// ============================================
// MÓDULO DE NAVEGAÇÃO
// ============================================

/**
 * Inicializa o menu hamburger responsivo
 */
export function initNavigation() {
  const toggle = document.querySelector('.nav-toggle');
  const navLinks = document.getElementById('nav-menu');

  if (!toggle || !navLinks) return;

  // Toggle do menu
  toggle.addEventListener('click', () => {
    const aberto = toggle.getAttribute('aria-expanded') === 'true';
    toggle.setAttribute('aria-expanded', String(!aberto));
    navLinks.classList.toggle('open', !aberto);
  });

  // Fecha o menu ao clicar em um link
  navLinks.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      toggle.setAttribute('aria-expanded', 'false');
      navLinks.classList.remove('open');
    });
  });
}
