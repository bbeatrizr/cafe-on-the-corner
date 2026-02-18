// ============================================
// FUNÇÕES UTILITÁRIAS
// ============================================

/**
 * Atualiza a região ARIA live para leitores de tela
 */
export function updateLiveRegion(message) {
  const liveRegion = document.getElementById('live-region');
  if (liveRegion) {
    liveRegion.textContent = message;
  }
}

/**
 * Cria skeleton loading cards
 */
export function createSkeletonCard() {
  return `
    <div class="skeleton-card" aria-hidden="true">
      <div class="skeleton-img"></div>
      <div class="skeleton-body">
        <div class="skeleton-line w40"></div>
        <div class="skeleton-line w80"></div>
        <div class="skeleton-line w60"></div>
        <div class="skeleton-line w40"></div>
      </div>
    </div>
  `;
}

/**
 * Botão "Voltar ao Topo"
 */
export function initBackToTop() {
  const backTop = document.getElementById('back-top');
  if (!backTop) return;

  window.addEventListener('scroll', () => {
    backTop.classList.toggle('visible', window.scrollY > 400);
  });

  backTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}
