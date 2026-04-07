// ============================================================
// bodyController.js — Body Systems Explorer
// ============================================================

import { bodySystemsData } from '../data/systemsData.js';

let activeSystemId = null;

export function initBodyController() {
  buildSystemButtons();
  // Select first system by default
  selectSystem(bodySystemsData[0].id);
}

function buildSystemButtons() {
  const list = document.getElementById('system-btn-list');
  list.innerHTML = '';

  bodySystemsData.forEach(sys => {
    const btn = document.createElement('button');
    btn.className = 'system-btn';
    btn.setAttribute('data-sys', sys.id);
    btn.setAttribute('role', 'listitem');
    btn.innerHTML = `
      <span class="system-btn-dot" style="background:${sys.color}"></span>
      <span>${sys.emoji} ${sys.name}</span>
    `;
    btn.addEventListener('click', () => selectSystem(sys.id));
    list.appendChild(btn);
  });
}

function selectSystem(id) {
  activeSystemId = id;
  const sys = bodySystemsData.find(s => s.id === id);
  if (!sys) return;

  // Update active button
  document.querySelectorAll('.system-btn').forEach(b => {
    b.classList.toggle('active', b.getAttribute('data-sys') === id);
  });

  // Render detail
  renderSystemDetail(sys);
}

function renderSystemDetail(sys) {
  const detail = document.getElementById('body-system-detail');

  detail.innerHTML = `
    <div class="system-overview" style="border-color:${sys.color}22">
      <div style="display:flex;align-items:center;gap:12px;margin-bottom:12px">
        <span style="font-size:36px;line-height:1">${sys.emoji}</span>
        <div>
          <div class="system-name-big">${sys.name}</div>
          <div style="display:flex;gap:6px;margin-top:4px">
            <span style="font-size:11px;padding:2px 8px;border-radius:12px;background:${sys.color}22;color:${sys.color};border:1px solid ${sys.color}44;font-weight:600">
              ${sys.organs.length} Organs / Structures
            </span>
          </div>
        </div>
      </div>
      <p class="system-description">${sys.description}</p>
      <div class="sys-stat-row">
        ${sys.stats.map(s => `
          <div class="sys-stat-box">
            <div class="sys-stat-val" style="color:${sys.color}">${s.value}</div>
            <div class="sys-stat-lbl">${s.label}</div>
          </div>
        `).join('')}
      </div>
    </div>

    <div style="margin-bottom:24px">
      <p class="info-section-title">Organs & Structures</p>
      <div class="body-system-organs" id="body-organs-list">
        ${sys.organs.map((organ, i) => `
          <div class="organ-chip" style="animation:fadeUp 0.2s ease ${i * 0.05}s both">
            <div class="organ-chip-name">${organ.name}</div>
            <div class="organ-chip-role">${organ.role}</div>
          </div>
        `).join('')}
      </div>
    </div>

    <div style="background:${sys.color}11;border-radius:12px;padding:16px;border:1px solid ${sys.color}22">
      <p style="font-size:11px;font-weight:700;letter-spacing:0.8px;text-transform:uppercase;color:${sys.color};margin-bottom:6px">⚡ Did You Know?</p>
      <p style="font-size:13px;line-height:1.7;color:var(--text-secondary)">${sys.funFact}</p>
    </div>
  `;
}
