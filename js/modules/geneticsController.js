// ============================================================
// geneticsController.js — Genetics Lab (Punnett Squares)
// ============================================================

import { traits } from '../data/geneticsData.js';

let activeTrait = null;

export function initGeneticsController() {
  populateTraitSelect();
  populateParentSelects();
  attachGeneticsEvents();

  // Load first trait
  const firstTrait = traits[0];
  loadTrait(firstTrait);
}

function populateTraitSelect() {
  const sel = document.getElementById('trait-select');
  traits.forEach(trait => {
    const opt = document.createElement('option');
    opt.value = trait.id;
    opt.textContent = `${trait.emoji} ${trait.name}`;
    sel.appendChild(opt);
  });
}

function populateParentSelects(trait = null) {
  const p1 = document.getElementById('parent1-select');
  const p2 = document.getElementById('parent2-select');
  [p1, p2].forEach(sel => sel.innerHTML = '');

  if (!trait || trait.isSpecial) {
    // Special handling for codominance (blood type)
    if (trait && trait.genotypeOptions) {
      trait.genotypeOptions.forEach(opt => {
        [p1, p2].forEach(sel => {
          const el = document.createElement('option');
          el.value = opt.value;
          el.textContent = opt.label;
          sel.appendChild(el);
        });
      });
      // Default p2 to something interesting
      p2.value = trait.genotypeOptions[Math.min(2, trait.genotypeOptions.length - 1)].value;
    }
    return;
  }

  const D = trait.dominant.allele;
  const r = trait.recessive.allele;

  const genotypes = [
    { value: `${D}${D}`, label: `${D}${D} — Homozygous Dominant (${trait.dominant.phenotype})` },
    { value: `${D}${r}`, label: `${D}${r} — Heterozygous (${trait.dominant.phenotype})` },
    { value: `${r}${r}`, label: `${r}${r} — Homozygous Recessive (${trait.recessive.phenotype})` }
  ];

  genotypes.forEach(g => {
    [p1, p2].forEach(sel => {
      const opt = document.createElement('option');
      opt.value = g.value;
      opt.textContent = g.label;
      sel.appendChild(opt);
    });
  });

  // Default to classic Aa x Aa (het x het)
  p1.value = `${D}${r}`;
  p2.value = `${D}${r}`;
}

function attachGeneticsEvents() {
  document.getElementById('trait-select').addEventListener('change', e => {
    const trait = traits.find(t => t.id === e.target.value);
    loadTrait(trait);
  });

  document.getElementById('cross-btn').addEventListener('click', runCross);
}

function loadTrait(trait) {
  activeTrait = trait;
  populateParentSelects(trait);
  renderTraitInfoSidebar(trait);

  // Auto-run cross
  runCross();
}

function renderTraitInfoSidebar(trait) {
  const sidebar = document.getElementById('trait-info-sidebar');
  sidebar.innerHTML = `
    <div class="trait-info-card">
      <div class="trait-name">${trait.emoji} ${trait.name}</div>
      <div class="trait-desc">${trait.description}</div>
      <div class="allele-legend">
        <span class="allele-tag dom">${trait.dominant.allele} = ${trait.dominant.phenotype}</span>
        <span class="allele-tag rec">${trait.recessive.allele} = ${trait.recessive.phenotype}</span>
      </div>
    </div>
  `;
}

function runCross() {
  if (!activeTrait) return;

  const p1Val = document.getElementById('parent1-select').value;
  const p2Val = document.getElementById('parent2-select').value;

  if (!p1Val || !p2Val) return;

  let offspring;
  if (activeTrait.isSpecial && activeTrait.id === 'blood-type-abo') {
    offspring = computeABOCross(p1Val, p2Val);
  } else {
    offspring = computeSimpleCross(p1Val, p2Val, activeTrait);
  }

  renderResults(offspring, activeTrait, p1Val, p2Val);
}

// ──────────────────────────────────────────────
// Simple Mendelian Cross (2 alleles)
// ──────────────────────────────────────────────
function computeSimpleCross(p1, p2, trait) {
  const d = trait.dominant.allele;
  const r = trait.recessive.allele;

  const a1 = [p1[0], p1[1]];
  const a2 = [p2[0], p2[1]];

  const boxes = [];
  for (const allA of a1) {
    for (const allB of a2) {
      const sorted = [allA, allB].sort((a, b) => (a === d ? -1 : 1));
      boxes.push(sorted.join(''));
    }
  }

  // Count phenotypes
  const phenoCounts = {};
  boxes.forEach(box => {
    const phenotype = box.includes(d) ? trait.dominant.phenotype : trait.recessive.phenotype;
    phenoCounts[phenotype] = (phenoCounts[phenotype] || 0) + 1;
  });

  // Count genotypes
  const genoCounts = {};
  boxes.forEach(box => {
    genoCounts[box] = (genoCounts[box] || 0) + 1;
  });

  return { boxes, phenoCounts, genoCounts, p1Alleles: a1, p2Alleles: a2, trait };
}

// ──────────────────────────────────────────────
// ABO Blood Type Cross
// ──────────────────────────────────────────────
function computeABOCross(p1Code, p2Code) {
  const alleleMap = {
    IAIA: ['IA','IA'], IAi: ['IA','i'], IBIB: ['IB','IB'],
    IBi: ['IB','i'], IAIB: ['IA','IB'], ii: ['i','i']
  };

  const phenoMap = {
    'IA': { alleles: ['IA','IA','IA'], phenotype: 'Type A' },
    'IB': { alleles: ['IB','IB','IB'], phenotype: 'Type B' },
    'i' : { phenotype: 'Type O' }
  };

  const a1 = alleleMap[p1Code] || ['i','i'];
  const a2 = alleleMap[p2Code] || ['i','i'];

  const boxes = [];
  for (const allA of a1) {
    for (const allB of a2) {
      boxes.push([allA, allB]);
    }
  }

  const phenoCounts = {};
  const genoCounts  = {};

  boxes.forEach(box => {
    const sorted = box.sort((a,b) => {
      const order = ['IA','IB','i'];
      return order.indexOf(a) - order.indexOf(b);
    });
    const genoKey = sorted.join('');

    let phenotype;
    if (sorted.includes('IA') && sorted.includes('IB')) phenotype = 'Type AB';
    else if (sorted.includes('IA')) phenotype = 'Type A';
    else if (sorted.includes('IB')) phenotype = 'Type B';
    else phenotype = 'Type O';

    phenoCounts[phenotype] = (phenoCounts[phenotype] || 0) + 1;
    genoCounts[genoKey] = (genoCounts[genoKey] || 0) + 1;
  });

  return { boxes: boxes.map(b => b.join('')), phenoCounts, genoCounts,
           p1Alleles: a1, p2Alleles: a2, isABO: true };
}

// ──────────────────────────────────────────────
// Render Results
// ──────────────────────────────────────────────
function renderResults(result, trait, p1Val, p2Val) {
  const output = document.getElementById('genetics-output');
  const emptyState = document.getElementById('genetics-empty-state');

  emptyState.style.display = 'none';
  output.style.display = 'block';

  const d = trait.dominant.allele;
  const r = trait.recessive.allele;

  const p1Alleles = result.p1Alleles;
  const p2Alleles = result.p2Alleles;

  // Build Punnett grid HTML
  let punnettHTML = `
    <div class="punnett-wrapper">
      <p class="info-section-title">Punnett Square — ${trait.name}</p>
      <div style="display:inline-flex;flex-direction:column;align-items:center;gap:4px">
        <!-- Column headers -->
        <div style="display:flex;gap:4px;padding-left:52px">
          ${p2Alleles.map(a => `<div class="punnett-header" style="font-size:20px;color:var(--accent-cyan)">${formatAllele(a)}</div>`).join('')}
        </div>
        <!-- Rows -->
        ${p1Alleles.map((rowA, ri) => `
          <div style="display:flex;gap:4px;align-items:center">
            <div class="punnett-header" style="width:48px;font-size:20px;color:var(--accent-green)">${formatAllele(rowA)}</div>
            ${p2Alleles.map(colA => {
              const combo = result.isABO
                ? sortABOAlleles([rowA, colA])
                : sortAlleles([rowA, colA], d, r);

              let phenotype = '';
              if (result.isABO) {
                const sorted = [...[rowA, colA]].sort((a,b) => ['IA','IB','i'].indexOf(a) - ['IA','IB','i'].indexOf(b));
                if (sorted.includes('IA') && sorted.includes('IB')) phenotype = 'AB';
                else if (sorted.includes('IA')) phenotype = 'A';
                else if (sorted.includes('IB')) phenotype = 'B';
                else phenotype = 'O';
              } else {
                const comboStr = Array.isArray(combo) ? combo.join('') : combo;
                phenotype = comboStr.includes(d) ? 'Dom' : 'Rec';
              }

              return `<div class="punnett-cell">
                <div class="punnett-allele">${formatAllelePair(combo, d, r, result.isABO)}</div>
                <div class="punnett-phenotype-tag" style="color:${phenotype === 'Rec' ? 'var(--text-muted)' : 'var(--accent-green)'}">${phenotype}</div>
              </div>`;
            }).join('')}
          </div>
        `).join('')}
      </div>
    </div>
  `;

  // Phenotype probabilities
  const total = Object.values(result.phenoCounts).reduce((a, b) => a + b, 0);
  const probBars = Object.entries(result.phenoCounts).map(([phen, count]) => {
    const pct = Math.round((count / total) * 100);
    return `
      <div class="prob-bar-item">
        <div class="prob-bar-meta">
          <span class="prob-bar-label">${phen}</span>
          <span class="prob-bar-pct">${count}/${total} (${pct}%)</span>
        </div>
        <div class="prob-bar-track">
          <div class="prob-bar-fill" style="width:${pct}%"></div>
        </div>
      </div>
    `;
  }).join('');

  // Genotype breakdown
  const genoBars = Object.entries(result.genoCounts).map(([geno, count]) => {
    const pct = Math.round((count / total) * 100);
    return `
      <div class="prob-bar-item">
        <div class="prob-bar-meta">
          <span class="prob-bar-label" style="font-family:var(--font-mono);font-size:13px">${geno}</span>
          <span class="prob-bar-pct">${pct}%</span>
        </div>
        <div class="prob-bar-track">
          <div class="prob-bar-fill" style="width:${pct}%;background:linear-gradient(90deg,var(--accent-purple),var(--accent-blue))"></div>
        </div>
      </div>
    `;
  }).join('');

  output.innerHTML = `
    ${punnettHTML}

    <div style="margin-top:24px;display:grid;grid-template-columns:1fr 1fr;gap:16px">
      <div>
        <p class="info-section-title">Phenotype Ratios</p>
        <div class="prob-bar-list">${probBars}</div>
      </div>
      <div>
        <p class="info-section-title">Genotype Ratios</p>
        <div class="prob-bar-list">${genoBars}</div>
      </div>
    </div>

    ${trait.realWorldNote ? `
      <div style="margin-top:20px;background:rgba(74,222,128,0.07);border-radius:12px;padding:14px;border:1px solid rgba(74,222,128,0.15)">
        <p style="font-size:11px;font-weight:700;letter-spacing:0.5px;text-transform:uppercase;color:var(--accent-green);margin-bottom:5px">🌍 Real-World Note</p>
        <p style="font-size:13px;color:var(--text-secondary);line-height:1.7">${trait.realWorldNote}</p>
      </div>
    ` : ''}
  `;
}

function sortAlleles(pair, d, r) {
  return [...pair].sort((a,b) => (a === d ? -1 : 1)).join('');
}

function sortABOAlleles(pair) {
  const order = ['IA','IB','i'];
  return [...pair].sort((a,b) => order.indexOf(a) - order.indexOf(b));
}

function formatAllele(a) {
  return a.replace('IA', 'I<sup>A</sup>').replace('IB', 'I<sup>B</sup>');
}

function formatAllelePair(pair, d, r, isABO) {
  if (isABO) {
    const arr = Array.isArray(pair) ? pair : [pair];
    return arr.map(a => `<span style="color:${a === 'i' ? 'var(--text-secondary)' : 'var(--accent-green)'}">${a}</span>`).join('');
  }
  // pair is a string like 'Aa' or 'aa'
  const pairStr = Array.isArray(pair) ? pair.join('') : String(pair);
  return pairStr.split('').map(a =>
    `<span class="${a === d ? 'dominant' : 'recessive'}">${a}</span>`
  ).join('');
}
