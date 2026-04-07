// ============================================================
// modalController.js — Organelle Detail Modal
// ============================================================

import { categoryMeta } from '../data/organellesData.js';

const overlay = () => document.getElementById('bio-modal-overlay');
const modal   = () => document.getElementById('bio-modal');

export function initModal() {
  // Close on overlay click
  overlay().addEventListener('click', e => {
    if (e.target === overlay()) closeModal();
  });

  // Close button
  document.getElementById('modal-close-btn').addEventListener('click', closeModal);

  // Keyboard: close with Escape, tab trap
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && overlay().classList.contains('open')) closeModal();
  });

  // Modal tab switching
  document.querySelectorAll('[data-modal-tab]').forEach(tab => {
    tab.addEventListener('click', () => {
      const key = tab.getAttribute('data-modal-tab');
      document.querySelectorAll('[data-modal-tab]').forEach(t => t.classList.remove('active'));
      document.querySelectorAll('[data-modal-content]').forEach(c => c.classList.remove('active'));
      tab.classList.add('active');
      document.querySelector(`[data-modal-content="${key}"]`).classList.add('active');
    });
  });
}

export function openModal(org) {
  const catData = categoryMeta[org.category];
  const catColor = catData.color;

  // Reset to overview tab
  document.querySelectorAll('[data-modal-tab]').forEach(t => t.classList.remove('active'));
  document.querySelectorAll('[data-modal-content]').forEach(c => c.classList.remove('active'));
  document.querySelector('[data-modal-tab="overview"]').classList.add('active');
  document.querySelector('[data-modal-content="overview"]').classList.add('active');

  // Apply category color CSS var
  modal().style.setProperty('--modal-cat-color', catColor);
  overlay().style.setProperty('--modal-cat-color', catColor);

  // Symbol badge
  document.getElementById('modal-symbol').textContent = org.symbol;

  // Name & tags
  document.getElementById('modal-name').textContent = org.name;
  document.getElementById('modal-cat-tag').textContent = catData.label;
  document.getElementById('modal-found-tag').textContent =
    org.found === 'both' ? 'Animal & Plant Cells' :
    org.found === 'plant' ? '🌿 Plant Cells Only' :
    '🐾 Animal Cells Only';
  document.getElementById('modal-size-tag').textContent = org.size;

  // ── Overview tab ──────────
  if (org.analogy) {
    document.getElementById('modal-analogy-emoji').textContent = org.analogy.emoji;
    document.getElementById('modal-analogy-label').textContent = org.analogy.title;
    document.getElementById('modal-analogy-text').textContent = org.analogy.body;
    document.getElementById('modal-analogy').hidden = false;
  } else {
    document.getElementById('modal-analogy').hidden = true;
  }

  document.getElementById('modal-description').textContent = org.description;

  document.getElementById('modal-info-grid').innerHTML = `
    <div class="info-stat">
      <div class="info-stat-label">Category</div>
      <div class="info-stat-value" style="color:${catColor}">${catData.label}</div>
    </div>
    <div class="info-stat">
      <div class="info-stat-label">Size</div>
      <div class="info-stat-value">${org.size}</div>
    </div>
    <div class="info-stat">
      <div class="info-stat-label">Found In</div>
      <div class="info-stat-value">${
        org.found === 'both' ? 'Animal & Plant' :
        org.found === 'plant' ? 'Plant Cells Only' : 'Animal Cells Only'
      }</div>
    </div>
    <div class="info-stat">
      <div class="info-stat-label">Organelle #</div>
      <div class="info-stat-value" style="font-family:var(--font-mono)">${String(org.id).padStart(2,'0')}</div>
    </div>
  `;

  // ── Functions tab ──────────
  document.getElementById('modal-functions-list').innerHTML =
    org.functions.map(fn => `<li>${fn}</li>`).join('');

  // ── Facts tab ──────────
  document.getElementById('modal-facts').innerHTML =
    org.facts.map(fact => `<div class="fact-card">${fact}</div>`).join('');

  // ── Discovery tab ──────────
  document.getElementById('modal-disc-year').textContent = org.discoveredYear;
  document.getElementById('modal-disc-who').textContent = org.discoveredBy;
  document.getElementById('modal-disc-context').innerHTML =
    `Identified in <strong style="color:var(--text-primary)">${org.discoveredYear}</strong>`;

  document.getElementById('modal-keywords').innerHTML =
    (org.keywords || []).map(kw =>
      `<span style="background:rgba(255,255,255,0.06);color:var(--text-secondary);border:1px solid var(--border-subtle);border-radius:20px;padding:3px 10px;font-size:11px;">${kw}</span>`
    ).join('');

  // Open
  overlay().classList.add('open');
  overlay().setAttribute('aria-hidden', 'false');
  modal().classList.add('open');
  document.getElementById('modal-close-btn').focus();
}

export function closeModal() {
  overlay().classList.remove('open');
  overlay().setAttribute('aria-hidden', 'true');
  modal().classList.remove('open');
}
