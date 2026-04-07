// ============================================================
// dnaController.js — DNA Lab Tool
// ============================================================

import { codonTable, dnaComplements, rnaTranscribe } from '../data/geneticsData.js';

export function initDNAController() {
  drawHelixAnimation();
  attachDNAEvents();
}

// ──────────────────────────────────────────────
// Animated DNA Helix (Canvas)
// ──────────────────────────────────────────────
function drawHelixAnimation() {
  const canvas = document.getElementById('dna-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  let t = 0;
  const W = canvas.width;
  const H = canvas.height;
  const BASE_COLORS = {
    A: '#ef4444',
    T: '#60a5fa',
    G: '#34d399',
    C: '#fbbf24',
    U: '#a78bfa'
  };
  const bases = ['A','T','G','C'];
  const numRungs = 12;

  function frame() {
    ctx.clearRect(0, 0, W, H);

    // Background gradient
    const bg = ctx.createRadialGradient(W/2, H/2, 0, W/2, H/2, W/2);
    bg.addColorStop(0, 'rgba(34,211,238,0.04)');
    bg.addColorStop(1, 'rgba(6,13,23,0)');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);

    const cx = W / 2;
    const amplitude = 90;
    const freq = (2 * Math.PI) / numRungs;

    for (let i = 0; i <= numRungs; i++) {
      const progress = i / numRungs;
      const y = 20 + progress * (H - 40);
      const phase = t + i * freq;

      const x1 = cx - amplitude * Math.cos(phase);
      const x2 = cx + amplitude * Math.cos(phase);
      const zDepth = Math.sin(phase); // -1 to 1

      // Backbone strand 1
      if (i < numRungs) {
        const ny = 20 + ((i+1)/numRungs) * (H-40);
        const np = t + (i+1) * freq;
        const nx1 = cx - amplitude * Math.cos(np);
        ctx.beginPath();
        ctx.moveTo(x1, y);
        ctx.lineTo(nx1, ny);
        ctx.strokeStyle = `rgba(34,211,238,${0.4 + 0.3 * (0.5 + zDepth * 0.5)})`;
        ctx.lineWidth = 2;
        ctx.stroke();

        // Strand 2
        const nx2 = cx + amplitude * Math.cos(np);
        ctx.beginPath();
        ctx.moveTo(x2, y);
        ctx.lineTo(nx2, ny);
        ctx.strokeStyle = `rgba(74,222,128,${0.4 + 0.3 * (0.5 - zDepth * 0.5)})`;
        ctx.lineWidth = 2;
        ctx.stroke();
      }

      // Only draw rungs when depth is visible enough
      if (Math.abs(zDepth) > 0.15) {
        const base1 = bases[i % 4];
        const base2 = dnaComplements[base1];
        const rungAlpha = 0.5 + 0.5 * Math.abs(zDepth);

        // Rung line
        ctx.beginPath();
        ctx.moveTo(x1, y);
        ctx.lineTo(x2, y);
        ctx.strokeStyle = `rgba(255,255,255,${rungAlpha * 0.15})`;
        ctx.lineWidth = 1;
        ctx.stroke();

        // Base pair dots
        const dotR = 5 + 2 * Math.abs(zDepth);
        ctx.beginPath();
        ctx.arc(x1, y, dotR, 0, 2*Math.PI);
        const c1 = BASE_COLORS[base1] || '#fff';
        ctx.fillStyle = `${c1}${Math.round(rungAlpha * 220).toString(16).padStart(2,'0')}`;
        ctx.shadowColor = c1;
        ctx.shadowBlur = 6 * Math.abs(zDepth);
        ctx.fill();
        ctx.shadowBlur = 0;

        ctx.beginPath();
        ctx.arc(x2, y, dotR, 0, 2*Math.PI);
        const c2 = BASE_COLORS[base2] || '#fff';
        ctx.fillStyle = `${c2}${Math.round(rungAlpha * 220).toString(16).padStart(2,'0')}`;
        ctx.shadowColor = c2;
        ctx.shadowBlur = 6 * Math.abs(zDepth);
        ctx.fill();
        ctx.shadowBlur = 0;
      }
    }

    t += 0.025;
    requestAnimationFrame(frame);
  }

  frame();
}

// ──────────────────────────────────────────────
// Event Listeners
// ──────────────────────────────────────────────
function attachDNAEvents() {
  document.getElementById('dna-analyze-btn').addEventListener('click', runAnalysis);

  document.getElementById('dna-input').addEventListener('keydown', e => {
    if (e.key === 'Enter') runAnalysis();
  });

  document.querySelectorAll('[data-dna-preset]').forEach(btn => {
    btn.addEventListener('click', () => {
      document.getElementById('dna-input').value = btn.getAttribute('data-dna-preset');
      runAnalysis();
    });
  });
}

function runAnalysis() {
  const raw = document.getElementById('dna-input').value.toUpperCase().replace(/\s/g, '');
  const errorEl = document.getElementById('dna-error');

  if (!raw) {
    showError('Please enter a DNA sequence.');
    return;
  }

  const invalid = [...raw].filter(b => !['A','T','G','C'].includes(b));
  if (invalid.length) {
    showError(`Invalid base(s): ${[...new Set(invalid)].join(', ')}. Only A, T, G, C are valid.`);
    return;
  }

  errorEl.style.display = 'none';

  // Compute strands
  const template = raw;
  const complementary = [...template].map(b => dnaComplements[b]).join('');
  const mRNA = [...template].map(b => rnaTranscribe[b]).join('');

  // Render strands
  renderStrandDisplay(document.getElementById('dna-strand-display'), [
    { label: "5'→3'", bases: template, type: 'dna' },
    { label: '|||', bases: template.split('').map(() => '|'), type: 'bonds' },
    { label: "3'→5'", bases: complementary, type: 'dna' }
  ]);

  renderStrandDisplay(document.getElementById('mrna-strand-display'), [
    { label: 'DNA', bases: template, type: 'dna' },
    { label: '↓', bases: null, type: 'arrow' },
    { label: 'mRNA', bases: mRNA, type: 'rna' }
  ]);

  // Translation
  renderTranslation(mRNA);

  // Show results
  document.getElementById('dna-empty-state').style.display = 'none';
  document.getElementById('dna-output').style.display = 'block';
}

function showError(msg) {
  const el = document.getElementById('dna-error');
  el.textContent = msg;
  el.style.display = 'block';
  document.getElementById('dna-empty-state').style.display = 'flex';
  document.getElementById('dna-output').style.display = 'none';
}

function renderStrandDisplay(container, rows) {
  container.innerHTML = '';
  rows.forEach(row => {
    if (row.type === 'arrow') {
      const div = document.createElement('div');
      div.className = 'strand-row';
      div.innerHTML = `<span class="strand-label" style="color:var(--text-muted)">${row.label}</span>`;
      container.appendChild(div);
      return;
    }

    if (row.type === 'bonds') {
      const div = document.createElement('div');
      div.className = 'strand-row';
      div.innerHTML = `<span class="strand-label" style="color:var(--text-muted);font-size:11px">Bonds</span>`;
      const basesDiv = document.createElement('div');
      basesDiv.className = 'strand-bases';
      // pair bonds
      row.bases.forEach(() => {
        const span = document.createElement('span');
        span.className = 'base-bond';
        span.textContent = '—';
        basesDiv.appendChild(span);
      });
      div.appendChild(basesDiv);
      container.appendChild(div);
      return;
    }

    const div = document.createElement('div');
    div.className = 'strand-row';
    div.innerHTML = `<span class="strand-label">${row.label}</span>`;

    const basesDiv = document.createElement('div');
    basesDiv.className = 'strand-bases';

    row.bases.split('').forEach(base => {
      const span = document.createElement('span');
      span.className = `base-pill base-${base}`;
      span.textContent = base;
      basesDiv.appendChild(span);
    });

    div.appendChild(basesDiv);
    container.appendChild(div);
  });
}

function renderTranslation(mRNA) {
  const container = document.getElementById('codon-result');
  container.innerHTML = '';

  for (let i = 0; i + 2 < mRNA.length; i += 3) {
    const codon = mRNA.slice(i, i + 3);
    const aa = codonTable[codon] || '?';

    const chip = document.createElement('div');
    chip.className = 'codon-chip';

    const isStop = aa.startsWith('Stop');
    const isStart = aa.includes('Start');

    chip.innerHTML = `
      <span class="codon-seq" style="${isStop ? 'color:var(--accent-rose)' : isStart ? 'color:var(--accent-green)' : ''}">${codon}</span>
      <span class="codon-aa">${aa}</span>
    `;

    container.appendChild(chip);
  }

  if (!container.children.length) {
    container.innerHTML = `<p style="color:var(--text-muted);font-size:13px">Sequence too short to form a codon (need at least 3 bases).</p>`;
  }
}
