// ============================================
// SCROLL REVEAL - Animação ao fazer scroll
// ============================================

export function initScrollReveal() {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        observer.unobserve(e.target);
      }
    });
  }, { threshold: 0.12 });

  // Observa todos os elementos com classe .reveal
  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

  return observer;
}
