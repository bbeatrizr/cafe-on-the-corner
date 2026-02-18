// ============================================
// MÓDULO DE FORMULÁRIO DE CONTATO
// ============================================

import { AIRTABLE } from '../config.local.js';
import { updateLiveRegion } from './utils.js';

/**
 * Mostra erro em um campo
 */
function mostrarErro(campo, msg) {
  const el = document.getElementById(`${campo}-erro`);
  if (el) {
    el.textContent = msg;
    el.style.display = 'block';
  }

  const input = document.getElementById(campo);
  if (input) {
    input.setAttribute('aria-invalid', 'true');
  }
}

/**
 * Limpa erro de um campo
 */
function limparErro(campo) {
  const el = document.getElementById(`${campo}-erro`);
  if (el) {
    el.textContent = '';
    el.style.display = 'none';
  }

  const input = document.getElementById(campo);
  if (input) {
    input.setAttribute('aria-invalid', 'false');
  }
}

/**
 * Formata telefone
 */
function formatarTelefone(input) {
  let v = input.value.replace(/\D/g, '').slice(0, 11);

  if (v.length > 6) {
    v = `(${v.slice(0,2)}) ${v.slice(2,7)}-${v.slice(7)}`;
  } else if (v.length > 2) {
    v = `(${v.slice(0,2)}) ${v.slice(2)}`;
  } else if (v.length > 0) {
    v = `(${v}`;
  }

  input.value = v;
}

/**
 * Valida email
 */
function validarEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

/**
 * Inicializa o formulário de contato
 */
export function initFormulario() {
  const form = document.getElementById('form-contato');
  if (!form) return;

  const textarea = document.getElementById('mensagem');
  const charCount = document.getElementById('char-count');
  const telefone = document.getElementById('telefone');

  // Contador de caracteres
  if (textarea && charCount) {
    textarea.addEventListener('input', () => {
      charCount.textContent = `${textarea.value.length} / 1000 caracteres`;
    });
  }

  // Formatação de telefone
  if (telefone) {
    telefone.addEventListener('input', () => formatarTelefone(telefone));
  }

  // Envio do formulário
  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const fb = document.getElementById('form-feedback');
    if (fb) {
      fb.className = 'form-feedback';
    }

    // Proteção anti-spam (honeypot)
    const honeypot = form.querySelector('[name="website"]');
    if (honeypot && honeypot.value !== '') {
      return;
    }

    // Coleta valores
    const nome = document.getElementById('nome').value.trim();
    const email = document.getElementById('email').value.trim();
    const telefoneVal = telefone ? telefone.value.trim() : '';
    const mensagem = textarea.value.trim();

    // Limpa erros anteriores
    ['nome', 'email', 'mensagem'].forEach(limparErro);

    // Validação
    let valido = true;

    if (!nome) {
      mostrarErro('nome', 'Por favor, informe seu nome.');
      valido = false;
    }

    if (!email || !validarEmail(email)) {
      mostrarErro('email', 'Informe um e-mail válido.');
      valido = false;
    }

    if (!mensagem || mensagem.length < 10) {
      mostrarErro('mensagem', 'A mensagem deve ter ao menos 10 caracteres.');
      valido = false;
    }

    if (!valido) {
      if (fb) {
        fb.className = 'form-feedback error';
        fb.textContent = 'Por favor, corrija os campos destacados.';
      }
      return;
    }

    // Envio para Airtable
    const btn = document.getElementById('btn-submit');
    if (btn) {
      btn.disabled = true;
      btn.textContent = 'Enviando…';
    }

    try {
      const res = await fetch(
        `${AIRTABLE.url}${AIRTABLE.baseId}/${AIRTABLE.contId}`,
        {
          method: 'POST',
          headers: {
            'Authorization': `Bearer ${AIRTABLE.token}`,
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            fields: {
              nome,
              email,
              telefone: telefoneVal,
              mensagem,
              data: new Date().toISOString(),
              status: 'Novo'
            }
          })
        }
      );

      if (!res.ok) throw new Error(`HTTP ${res.status}`);

      if (fb) {
        fb.className = 'form-feedback success';
        fb.textContent = `✅ Obrigado, ${nome}! Sua mensagem foi recebida. Retornaremos em breve.`;
      }

      form.reset();

      if (charCount) {
        charCount.textContent = '0 / 1000 caracteres';
      }

      updateLiveRegion('Formulário enviado com sucesso!');

    } catch (err) {
      console.error('Erro ao enviar para Airtable:', err);

      if (fb) {
        fb.className = 'form-feedback error';
        fb.textContent = '❌ Não foi possível enviar. Tente novamente ou use o WhatsApp.';
      }
    } finally {
      if (btn) {
        btn.disabled = false;
        btn.textContent = 'Enviar Mensagem';
      }
    }
  });
}
