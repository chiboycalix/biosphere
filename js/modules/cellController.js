// ============================================================
// cellController.js — Cell Atlas Grid & Map View
// ============================================================

import { organellesData, categoryMeta } from '../data/organellesData.js';
import { openModal } from './modalController.js';

const CATEGORY_ORDER = ['control', 'processing', 'energy', 'transport', 'structural', 'fluid'];

let activeFilter = 'all';   // 'all' | 'animal' | 'plant'
let activeCatFilter = null; // null or category string

export function initCellController() {
  buildGrid();
  attachGridControls();
}

// ──────────────────────────────────────────────
// Grid Builder
// ──────────────────────────────────────────────
function buildGrid() {
  const container = document.getElementById('cell-grid-container');
  container.innerHTML = '';

  CATEGORY_ORDER.forEach(cat => {
    const catData = categoryMeta[cat];
    const orgInCat = organellesData.filter(o => o.category === cat);
    if (!orgInCat.length) return;

    // Section header
    const header = document.createElement('div');
    header.className = 'cell-section-label';
    header.innerHTML = `<span style="color:${catData.color}">${catData.label}</span>
      <span style="font-size:10px;font-weight:400;text-transform:none;letter-spacing:0;color:var(--text-muted)">${catData.description}</span>`;
    container.appendChild(header);

    // Grid
    const grid = document.createElement('div');
    grid.className = 'organelle-grid';
    grid.setAttribute('role', 'list');

    orgInCat.forEach(org => {
      const card = buildOrgCard(org);
      grid.appendChild(card);
    });

    container.appendChild(grid);
  });
}

function buildOrgCard(org) {
  const card = document.createElement('div');
  card.className = 'org-card';
  card.setAttribute('data-cat', org.category);
  card.setAttribute('data-id', org.id);
  card.setAttribute('data-found', org.found);
  card.setAttribute('role', 'listitem');
  card.setAttribute('tabindex', '0');
  card.setAttribute('aria-label', `${org.name} — ${categoryMeta[org.category].label}`);

  if (org.found === 'plant') card.classList.add('plant-only');
  if (org.found === 'animal') card.classList.add('animal-only');

  card.innerHTML = `
    <div class="org-card-number">${String(org.id).padStart(2, '0')}</div>
    <div class="org-card-symbol">${org.symbol}</div>
    <div class="org-card-name">${org.name}</div>
    <div class="org-card-size">${org.size}</div>
  `;

  card.addEventListener('click', () => openModal(org));
  card.addEventListener('keydown', e => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      openModal(org);
    }
  });

  return card;
}

// ──────────────────────────────────────────────
// Cell Map (SVG Diagram)
// ──────────────────────────────────────────────
function buildCellMap() {
  const container = document.getElementById('cell-map-inner');
  container.innerHTML = buildCellSVG();

  // Attach click events to SVG areas
  container.querySelectorAll('[data-org-id]').forEach(el => {
    el.addEventListener('click', () => {
      const id = parseInt(el.getAttribute('data-org-id'));
      const org = organellesData.find(o => o.id === id);
      if (org) openModal(org);
    });
  });
}

function buildCellSVG() {
  return `
  <svg id="cell-svg" viewBox="0 0 900 550" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Animal cell diagram">
    <defs>
      <radialGradient id="cellBg" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="#162840" stop-opacity="1"/>
        <stop offset="100%" stop-color="#0d1825" stop-opacity="1"/>
      </radialGradient>
      <radialGradient id="nucGrad" cx="40%" cy="40%" r="60%">
        <stop offset="0%" stop-color="#ef4444" stop-opacity="0.35"/>
        <stop offset="100%" stop-color="#7f1d1d" stop-opacity="0.5"/>
      </radialGradient>
      <radialGradient id="mitoGrad" cx="50%" cy="50%" r="60%">
        <stop offset="0%" stop-color="#f59e0b" stop-opacity="0.35"/>
        <stop offset="100%" stop-color="#92400e" stop-opacity="0.4"/>
      </radialGradient>
      <radialGradient id="golgiGrad" cx="50%" cy="50%" r="60%">
        <stop offset="0%" stop-color="#3b82f6" stop-opacity="0.35"/>
        <stop offset="100%" stop-color="#1e3a8a" stop-opacity="0.4"/>
      </radialGradient>
      <radialGradient id="lysoGrad" cx="50%" cy="50%" r="60%">
        <stop offset="0%" stop-color="#8b5cf6" stop-opacity="0.35"/>
        <stop offset="100%" stop-color="#4c1d95" stop-opacity="0.4"/>
      </radialGradient>
      <filter id="glow">
        <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
        <feMerge><feMergeNode in="coloredBlur"/><feMergeNode in="SourceGraphic"/></feMerge>
      </filter>
      <filter id="glowStrong">
        <feGaussianBlur stdDeviation="5" result="coloredBlur"/>
        <feMerge><feMergeNode in="coloredBlur"/><feMergeNode in="SourceGraphic"/></feMerge>
      </filter>
    </defs>

    <!-- Cell Membrane (outer boundary) -->
    <g data-org-id="16" class="org-svg-area" cursor="pointer" style="cursor:pointer">
      <ellipse cx="450" cy="275" rx="420" ry="250" fill="url(#cellBg)" stroke="#10b981" stroke-width="3" stroke-dasharray="none" opacity="0.9" filter="url(#glow)"/>
      <ellipse cx="450" cy="275" rx="420" ry="250" fill="none" stroke="rgba(16,185,129,0.15)" stroke-width="8"/>
      <text x="450" y="32" text-anchor="middle" fill="#10b981" font-size="10" font-family="Inter,sans-serif" font-weight="600" opacity="0.8">Cell Membrane</text>
    </g>

    <!-- Cytoplasm label -->
    <text x="80" y="200" fill="rgba(6,182,212,0.5)" font-size="9" font-family="Inter,sans-serif" font-weight="600" transform="rotate(-70,80,200)" data-org-id="21" style="cursor:pointer">CYTOPLASM</text>

    <!-- Nucleus -->
    <g data-org-id="1" class="org-svg-area" cursor="pointer" style="cursor:pointer" filter="url(#glow)">
      <ellipse cx="380" cy="255" rx="115" ry="95" fill="url(#nucGrad)" stroke="#ef4444" stroke-width="2.5"/>
      <!-- Nuclear envelope double line -->
      <ellipse cx="380" cy="255" rx="115" ry="95" fill="none" stroke="rgba(239,68,68,0.2)" stroke-width="8"/>
      <!-- Nucleolus (id=2) -->
      <g data-org-id="2">
        <circle cx="375" cy="250" r="28" fill="rgba(239,68,68,0.55)" stroke="#ef4444" stroke-width="1.5"/>
        <text x="375" y="254" text-anchor="middle" fill="#fca5a5" font-size="8.5" font-family="Inter,sans-serif" font-weight="700">Nucleolus</text>
      </g>
      <!-- Chromatin dots -->
      <circle cx="340" cy="280" r="4" fill="rgba(239,68,68,0.5)"/>
      <circle cx="420" cy="230" r="3" fill="rgba(239,68,68,0.45)"/>
      <circle cx="410" cy="285" r="5" fill="rgba(239,68,68,0.4)"/>
      <circle cx="355" cy="215" r="3.5" fill="rgba(239,68,68,0.4)"/>
      <text x="380" y="330" text-anchor="middle" fill="#fca5a5" font-size="11" font-family="Inter,sans-serif" font-weight="700">Nucleus</text>
    </g>

    <!-- Nuclear Pores (nuclear envelope) as dots around nucleus -->
    <g data-org-id="3" style="cursor:pointer">
      ${Array.from({length:12}, (_, i) => {
        const angle = (i/12)*2*Math.PI - Math.PI/6;
        const x = 380 + 118 * Math.cos(angle);
        const y = 255 + 98 * Math.sin(angle);
        return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="3.5" fill="#ef4444" opacity="0.6"/>`;
      }).join('')}
    </g>

    <!-- Rough ER (wavy lines coming off nucleus) -->
    <g data-org-id="6" class="org-svg-area" style="cursor:pointer">
      <path d="M 495 220 Q 530 210 555 230 Q 580 250 610 240 Q 635 228 650 248" fill="none" stroke="#3b82f6" stroke-width="3" opacity="0.7"/>
      <path d="M 495 235 Q 530 225 555 245 Q 580 265 610 255 Q 635 243 650 263" fill="none" stroke="#3b82f6" stroke-width="3" opacity="0.7"/>
      <!-- Ribosome dots on rER -->
      ${Array.from({length:8}, (_, i) => `<circle cx="${498+i*22}" cy="${229+Math.sin(i)*5}" r="3" fill="#3b82f6" opacity="0.7"/>`).join('')}
      <text x="572" y="208" text-anchor="middle" fill="#93c5fd" font-size="9.5" font-family="Inter,sans-serif" font-weight="600">Rough ER</text>
    </g>

    <!-- Ribosomes (free) -->
    <g data-org-id="5" style="cursor:pointer">
      <circle cx="510" cy="165" r="4" fill="#3b82f6" opacity="0.8"/>
      <circle cx="525" cy="155" r="4" fill="#3b82f6" opacity="0.8"/>
      <circle cx="545" cy="170" r="4" fill="#3b82f6" opacity="0.8"/>
      <circle cx="565" cy="158" r="4" fill="#3b82f6" opacity="0.8"/>
      <circle cx="580" cy="172" r="4" fill="#3b82f6" opacity="0.8"/>
      <text x="545" y="145" text-anchor="middle" fill="#93c5fd" font-size="9.5" font-family="Inter,sans-serif" font-weight="600">Ribosomes</text>
    </g>

    <!-- Golgi Apparatus -->
    <g data-org-id="8" class="org-svg-area" style="cursor:pointer" filter="url(#glow)">
      ${[0,1,2,3,4].map(i => `
        <path d="M ${590+i*2} ${300+i*12} Q ${645+i*3} ${284+i*12} ${700+i*2} ${300+i*12}" 
          fill="none" stroke="#3b82f6" stroke-width="${4-i*0.4}" opacity="${0.85-i*0.1}"/>
      `).join('')}
      <text x="645" y="370" text-anchor="middle" fill="#93c5fd" font-size="10" font-family="Inter,sans-serif" font-weight="700">Golgi</text>
    </g>

    <!-- Vesicles near Golgi -->
    <g data-org-id="14" style="cursor:pointer">
      <circle cx="730" cy="300" r="8" fill="none" stroke="#8b5cf6" stroke-width="1.5" opacity="0.7"/>
      <circle cx="748" cy="318" r="6" fill="none" stroke="#8b5cf6" stroke-width="1.5" opacity="0.7"/>
      <circle cx="735" cy="335" r="7" fill="none" stroke="#8b5cf6" stroke-width="1.5" opacity="0.7"/>
      <text x="755" y="295" fill="#c4b5fd" font-size="9" font-family="Inter,sans-serif" font-weight="600">Vesicles</text>
    </g>

    <!-- Mitochondria (2) -->
    <g data-org-id="9" class="org-svg-area" style="cursor:pointer" filter="url(#glow)">
      <!-- Mito 1 -->
      <ellipse cx="230" cy="340" rx="52" ry="28" fill="url(#mitoGrad)" stroke="#f59e0b" stroke-width="2"/>
      <path d="M 195 340 Q 210 325 230 340 Q 250 355 265 340" fill="none" stroke="#f59e0b" stroke-width="1.5" opacity="0.6"/>
      <path d="M 195 340 Q 210 350 230 340 Q 250 328 265 340" fill="none" stroke="#f59e0b" stroke-width="1.5" opacity="0.5"/>
      <!-- Mito 2 -->
      <ellipse cx="680" cy="195" rx="44" ry="22" fill="url(#mitoGrad)" stroke="#f59e0b" stroke-width="2"/>
      <path d="M 650 195 Q 666 183 680 195 Q 694 207 710 195" fill="none" stroke="#f59e0b" stroke-width="1.5" opacity="0.6"/>
      <text x="230" y="384" text-anchor="middle" fill="#fcd34d" font-size="10" font-family="Inter,sans-serif" font-weight="700">Mitochondria</text>
    </g>

    <!-- Lysosomes -->
    <g data-org-id="12" class="org-svg-area" style="cursor:pointer">
      <circle cx="570" cy="410" r="18" fill="url(#lysoGrad)" stroke="#8b5cf6" stroke-width="1.8"/>
      <circle cx="610" cy="430" r="14" fill="url(#lysoGrad)" stroke="#8b5cf6" stroke-width="1.8"/>
      <circle cx="543" cy="435" r="12" fill="url(#lysoGrad)" stroke="#8b5cf6" stroke-width="1.5"/>
      <text x="577" y="470" text-anchor="middle" fill="#c4b5fd" font-size="10" font-family="Inter,sans-serif" font-weight="700">Lysosomes</text>
    </g>

    <!-- Vacuole (small, animal) -->
    <g data-org-id="13" style="cursor:pointer">
      <circle cx="300" cy="180" r="22" fill="rgba(139,92,246,0.15)" stroke="#8b5cf6" stroke-width="1.5" opacity="0.7"/>
      <text x="300" y="164" text-anchor="middle" fill="#c4b5fd" font-size="9" font-family="Inter,sans-serif" font-weight="600">Vacuole</text>
    </g>

    <!-- Peroxisome -->
    <g data-org-id="11" style="cursor:pointer">
      <circle cx="200" cy="200" r="14" fill="rgba(245,158,11,0.15)" stroke="#f59e0b" stroke-width="1.5" opacity="0.7"/>
      <text x="200" y="183" text-anchor="middle" fill="#fcd34d" font-size="9" font-family="Inter,sans-serif" font-weight="600">Peroxisome</text>
    </g>

    <!-- Smooth ER -->
    <g data-org-id="7" style="cursor:pointer">
      <path d="M 220 270 Q 240 255 255 275 Q 270 295 290 280" fill="none" stroke="#60a5fa" stroke-width="2.5" opacity="0.6"/>
      <path d="M 220 285 Q 240 270 255 290 Q 270 310 290 295" fill="none" stroke="#60a5fa" stroke-width="2.5" opacity="0.6"/>
      <text x="255" y="250" text-anchor="middle" fill="#93c5fd" font-size="9" font-family="Inter,sans-serif" font-weight="600">Smooth ER</text>
    </g>

    <!-- Centrioles -->
    <g data-org-id="18" style="cursor:pointer">
      <rect x="155" y="370" width="18" height="8" rx="2" fill="rgba(16,185,129,0.25)" stroke="#10b981" stroke-width="1.2"/>
      <rect x="155" y="382" width="18" height="8" rx="2" fill="rgba(16,185,129,0.25)" stroke="#10b981" stroke-width="1.2"/>
      <text x="164" y="365" text-anchor="middle" fill="#6ee7b7" font-size="9" font-family="Inter,sans-serif" font-weight="600">Centrioles</text>
    </g>

    <!-- Cytoskeleton lines -->
    <g data-org-id="17" style="opacity:0.25;cursor:pointer">
      <line x1="150" y1="430" x2="700" y2="130" stroke="#10b981" stroke-width="1"/>
      <line x1="120" y1="300" x2="750" y2="380" stroke="#10b981" stroke-width="0.8"/>
      <line x1="200" y1="450" x2="600" y2="110" stroke="#10b981" stroke-width="0.7"/>
    </g>
    <text x="720" y="390" fill="rgba(16,185,129,0.5)" font-size="9" font-family="Inter,sans-serif" font-weight="600">Cytoskeleton</text>

    <!-- Labels for click hints at bottom -->
    <text x="450" y="535" text-anchor="middle" fill="var(--text-muted)" font-size="10" font-family="Inter,sans-serif" opacity="0.6">Click any structure to explore — Animal Cell</text>
  </svg>`;
}

// ──────────────────────────────────────────────
// Filter Controls
// ──────────────────────────────────────────────
function attachGridControls() {
  // Cell type filter
  const typeToggle = document.getElementById('cell-type-toggle');
  typeToggle.querySelectorAll('button').forEach(btn => {
    btn.addEventListener('click', () => {
      typeToggle.querySelectorAll('button').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      activeFilter = btn.getAttribute('data-filter');
      applyFilters();
    });
  });

  // Category legend filter
  document.getElementById('cat-legend').querySelectorAll('.cat-legend-item').forEach(item => {
    item.addEventListener('click', () => {
      const cat = item.getAttribute('data-cat');
      if (activeCatFilter === cat) {
        activeCatFilter = null;
        item.style.background = '';
      } else {
        document.querySelectorAll('.cat-legend-item').forEach(i => i.style.background = '');
        activeCatFilter = cat;
        item.style.background = 'rgba(255,255,255,0.07)';
      }
      applyFilters();
    });
  });

  // View mode toggle
  document.getElementById('grid-mode-btn').addEventListener('click', () => {
    document.getElementById('cell-grid-container').hidden = false;
    document.getElementById('cell-map-container').hidden = true;
    document.getElementById('grid-mode-btn').classList.add('active');
    document.getElementById('map-mode-btn').classList.remove('active');
  });

  document.getElementById('map-mode-btn').addEventListener('click', () => {
    document.getElementById('cell-grid-container').hidden = true;
    document.getElementById('cell-map-container').hidden = false;
    document.getElementById('grid-mode-btn').classList.remove('active');
    document.getElementById('map-mode-btn').classList.add('active');
  });
}

function applyFilters() {
  document.querySelectorAll('.org-card').forEach(card => {
    const found = card.getAttribute('data-found');
    const cat = card.getAttribute('data-cat');

    const passFound = activeFilter === 'all'
      || found === 'both'
      || found === activeFilter;

    const passCat = !activeCatFilter || cat === activeCatFilter;

    card.classList.toggle('dimmed', !passFound || !passCat);
  });
}
