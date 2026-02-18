// ============================================
// MÓDULO DE HORÁRIOS
// ============================================

import { HORARIOS } from '../config.js';

/**
 * Renderiza os horários de funcionamento
 */
export function renderHorarios() {
  const now  = new Date();
  const hoje = now.getDay();
  const min  = now.getHours() * 60 + now.getMinutes();

  const horariosGrid = document.querySelector('.horarios-grid');
  if (!horariosGrid) return;

  horariosGrid.innerHTML = HORARIOS.map(h => {
    const isHoje = h.js === hoje;
    return `
      <div class="horario-card ${isHoje ? 'hoje' : ''}" ${isHoje ? 'aria-current="true"' : ''}>
        <div>
          <p class="horario-dia">${h.dia}</p>
          ${isHoje ? '<span class="horario-badge-hoje">Hoje</span>' : ''}
        </div>
        <p class="horario-hora" aria-label="Das ${h.abre} às ${h.fecha}">${h.abre} – ${h.fecha}</p>
      </div>
    `;
  }).join('');

  // Atualiza badge de status (aberto/fechado)
  atualizarStatus(hoje, min);
}

/**
 * Atualiza o badge de status do estabelecimento
 */
function atualizarStatus(hoje, minAtual) {
  const horHoje = HORARIOS.find(h => h.js === hoje);
  if (!horHoje) return;

  const [ah, am] = horHoje.abre.split(':').map(Number);
  const [fh, fm] = horHoje.fecha.split(':').map(Number);
  const aberto = minAtual >= (ah * 60 + am) && minAtual < (fh * 60 + fm);

  const badge = document.getElementById('status-badge');
  if (!badge) return;

  badge.className = aberto ? 'aberto' : 'fechado';
  badge.innerHTML = `
    <span>${aberto ? '🟢' : '🔴'}</span>
    <span id="status-texto">${aberto
      ? `Aberto agora — fechamos às ${horHoje.fecha}`
      : `Fechado no momento — abrimos às ${horHoje.abre}`
    }</span>
  `;
}

/**
 * Inicializa atualização periódica dos horários
 */
export function initHorarios() {
  renderHorarios();

  // Atualiza a cada minuto
  setInterval(renderHorarios, 60_000);
}
