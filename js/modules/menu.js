// ============================================
// MÓDULO DE CARDÁPIO
// ============================================

import { AIRTABLE, PRODUTOS_FALLBACK } from '../config.local.js';
import { updateLiveRegion, createSkeletonCard } from './utils.js';

let observer = null;

/**
 * Define o observer para animações
 */
export function setObserver(obs) {
  observer = obs;
}

/**
 * Mostra skeleton loading
 */
function mostrarSkeletons(n = 8) {
  const grid = document.getElementById('produtos-grid');
  if (!grid) return;

  grid.innerHTML = Array.from({ length: n }, () => createSkeletonCard()).join('');
}

/**
 * Renderiza os produtos no cardápio
 */
export function renderProdutos(filtro = 'todos') {
  const grid = document.getElementById('produtos-grid');
  if (!grid) return;

  const fonte = window._produtosCache || PRODUTOS_FALLBACK;

  // Debug
  console.log('Filtro selecionado:', filtro);
  console.log('Produtos disponíveis:', fonte.map(p => ({ nome: p.nome, cat: p.cat })));

  // Normaliza o filtro para lowercase
  const filtroNormalizado = filtro.toLowerCase().trim();
  const lista = filtroNormalizado === 'todos'
    ? fonte
    : fonte.filter(p => p.cat.toLowerCase().trim() === filtroNormalizado);

  console.log('Produtos filtrados:', lista.length);

  if (!lista.length) {
    grid.innerHTML = `<div class="cardapio-erro"><span>🔍</span>Nenhum produto nesta categoria.</div>`;
    return;
  }

  grid.innerHTML = lista.map(p => `
    <article class="produto-card reveal" data-cat="${p.cat}" aria-label="${p.nome}">
      <div class="produto-img" aria-hidden="true">${p.emoji}</div>
      <div class="produto-body">
        <p class="produto-tag">${p.tag}</p>
        <h3 class="produto-nome">${p.nome}</h3>
        <p class="produto-desc">${p.desc}</p>
        <p class="produto-preco" aria-label="Preço: ${p.preco}">${p.preco}</p>
      </div>
    </article>
  `).join('');

  // Observa os novos elementos para animação
  if (observer) {
    document.querySelectorAll('.produto-card.reveal').forEach(el => observer.observe(el));
  }

  const total = lista.length;
  updateLiveRegion(`${total} produto${total !== 1 ? 's' : ''} exibido${total !== 1 ? 's' : ''}.`);
}

/**
 * Carrega cardápio do Airtable
 */
export async function carregarCardapio() {
  mostrarSkeletons();

  try {
    const res = await fetch(
      `${AIRTABLE.url}${AIRTABLE.baseId}/${AIRTABLE.menuId}`,
      { headers: { 'Authorization': `Bearer ${AIRTABLE.token}` } }
    );

    if (!res.ok) throw new Error(`HTTP ${res.status}`);

    const { records } = await res.json();
    if (!records || !records.length) throw new Error('Sem registros');

    window._produtosCache = records.map(r => {
      // Tenta diferentes variações do nome do campo categoria
      const categoria = r.fields.Categoria || r.fields.categoria || r.fields.Category || 'paes';

      console.log('Produto do Airtable:', r.fields);

      return {
        id:    r.id,
        nome:  r.fields.Nome   || 'Sem nome',
        cat:   categoria.toLowerCase().trim(),
        emoji: r.fields.Emoji  || '🍞',
        tag:   r.fields.Tag    || '',
        preco: r.fields.Preco  || '',
        desc:  r.fields.Descricao || '',
      };
    });

    renderProdutos();
  } catch (err) {
    console.warn('Airtable indisponível, usando fallback:', err.message);
    window._produtosCache = PRODUTOS_FALLBACK;
    renderProdutos();
  }
}

/**
 * Inicializa filtros do cardápio
 */
export function initFiltros() {
  const filtrosContainer = document.getElementById('filtros-cardapio');
  if (!filtrosContainer) return;

  filtrosContainer.addEventListener('click', e => {
    const btn = e.target.closest('[data-filtro]');
    if (!btn) return;

    console.log('Botão clicado:', btn.dataset.filtro);

    // Remove seleção de todos os botões
    document.querySelectorAll('[data-filtro]').forEach(b => {
      b.setAttribute('aria-pressed', 'false');
      b.className = 'btn-outline';
      b.style.color = 'var(--cor-terra)';
      b.style.borderColor = 'var(--cor-caramelo)';
    });

    // Marca o botão clicado como selecionado
    btn.setAttribute('aria-pressed', 'true');
    btn.className = 'btn-primary';
    btn.style.color = '';
    btn.style.borderColor = '';

    // Renderiza produtos filtrados
    renderProdutos(btn.dataset.filtro);
  });
}
