// ============================================================
// taxonomyController.js — Taxonomy Browser
// ============================================================

import { kingdoms, organisms } from '../data/taxonomyData.js';

let activeKingdom = null;
let activeOrganism = null;

export function initTaxonomyController() {
  buildKingdomCards();
  buildOrganismGrid(null);
}

function buildKingdomCards() {
  const container = document.getElementById('kingdom-cards');
  container.innerHTML = '';

  kingdoms.forEach(k => {
    const card = document.createElement('div');
    card.className = 'kingdom-card';
    card.setAttribute('data-kingdom', k.id);
    card.innerHTML = `
      <div class="kingdom-emoji">${k.emoji}</div>
      <div class="kingdom-name">${k.name}</div>
      <div class="kingdom-desc">${k.desc}</div>
    `;
    card.addEventListener('click', () => selectKingdom(k.id));
    container.appendChild(card);
  });
}

function selectKingdom(id) {
  activeKingdom = id;
  activeOrganism = null;

  document.querySelectorAll('.kingdom-card').forEach(c => {
    c.classList.toggle('active', c.getAttribute('data-kingdom') === id);
  });

  buildOrganismGrid(id);

  // Clear tree
  document.getElementById('taxonomy-tree-container').innerHTML = `
    <div id="taxonomy-empty-state" style="display:flex;flex-direction:column;align-items:center;justify-content:center;height:100%;min-height:300px;gap:16px;color:var(--text-muted)">
      <div style="font-size:48px;line-height:1">${kingdoms.find(k=>k.id===id)?.emoji || '🌳'}</div>
      <p style="font-size:14px;text-align:center;max-width:280px;line-height:1.6">
        Now select an organism from the list to see its full classification tree.
      </p>
    </div>
  `;
}

function buildOrganismGrid(kingdomId) {
  const container = document.getElementById('organism-grid');
  container.innerHTML = '';

  const filteredOrgs = kingdomId
    ? organisms.filter(o => o.kingdom === kingdomId)
    : organisms;

  if (!filteredOrgs.length) {
    container.innerHTML = `<p style="font-size:12px;color:var(--text-muted);grid-column:span 2">No organisms available for this kingdom yet.</p>`;
    return;
  }

  filteredOrgs.forEach(org => {
    const btn = document.createElement('button');
    btn.className = 'org-select-btn';
    btn.setAttribute('data-org', org.id);
    btn.innerHTML = `<span class="org-emoji">${org.emoji}</span> ${org.commonName}`;
    btn.addEventListener('click', () => selectOrganism(org.id));
    container.appendChild(btn);
  });
}

function selectOrganism(id) {
  activeOrganism = id;
  const org = organisms.find(o => o.id === id);
  if (!org) return;

  // Update button states
  document.querySelectorAll('.org-select-btn').forEach(b => {
    b.classList.toggle('active', b.getAttribute('data-org') === id);
  });

  renderTaxonomyTree(org);
}

function renderTaxonomyTree(org) {
  const container = document.getElementById('taxonomy-tree-container');
  container.innerHTML = '';

  // Header
  const header = document.createElement('div');
  header.style.cssText = 'display:flex;align-items:center;gap:14px;margin-bottom:20px;padding-bottom:16px;border-bottom:1px solid var(--border-subtle)';
  header.innerHTML = `
    <span style="font-size:48px;line-height:1">${org.emoji}</span>
    <div>
      <div style="font-size:22px;font-weight:700;color:var(--text-primary)">${org.commonName}</div>
      <div style="font-size:13px;color:var(--text-secondary);margin-top:2px;font-style:italic">
        ${org.taxonomy[org.taxonomy.length - 1].name}
      </div>
      <div style="margin-top:6px;display:flex;flex-wrap:wrap;gap:4px">
        ${org.taxonomy.map(t => `
          <span style="font-size:10px;padding:1px 6px;border-radius:8px;background:rgba(74,222,128,0.08);color:var(--text-muted);border:1px solid var(--border-subtle)">${t.rank}</span>
        `).join('')}
      </div>
    </div>
  `;
  container.appendChild(header);

  // Tree nodes
  const tree = document.createElement('div');
  tree.className = 'taxonomy-tree';

  org.taxonomy.forEach((taxon, i) => {
    const level = document.createElement('div');
    level.className = 'taxon-level';
    level.style.animationDelay = `${i * 0.06}s`;

    // Connector
    const connector = document.createElement('div');
    connector.className = 'taxon-connector';
    if (i > 0) {
      const line = document.createElement('div');
      line.className = 'taxon-connector-line';
      connector.appendChild(line);
    }
    const dot = document.createElement('div');
    dot.className = 'taxon-connector-dot';
    dot.style.background = getRankColor(taxon.rank);
    dot.style.boxShadow = `0 0 8px ${getRankColor(taxon.rank)}80`;
    connector.appendChild(dot);

    // Card
    const card = document.createElement('div');
    card.className = 'taxon-card';

    const isLastLevel = i === org.taxonomy.length - 1;

    card.innerHTML = `
      <div class="taxon-rank" style="color:${getRankColor(taxon.rank)}">${taxon.rank}</div>
      <div class="taxon-name ${needsItalics(taxon.rank) ? '' : 'not-italic'}" 
           style="${isLastLevel ? `color:var(--accent-green);font-size:17px` : ''}">
        ${taxon.name}
      </div>
      ${taxon.commonName && taxon.commonName !== taxon.name ? `<div class="taxon-common">${taxon.commonName}</div>` : ''}
      ${taxon.fact ? `<div class="taxon-fact">${taxon.fact}</div>` : ''}
    `;

    if (isLastLevel) {
      card.style.borderColor = 'rgba(74,222,128,0.3)';
      card.style.background = 'rgba(74,222,128,0.06)';
    }

    level.appendChild(connector);
    level.appendChild(card);
    tree.appendChild(level);
  });

  container.appendChild(tree);
}

function getRankColor(rank) {
  const colors = {
    'Domain':  '#22d3ee',
    'Kingdom': '#a78bfa',
    'Phylum':  '#60a5fa',
    'Class':   '#34d399',
    'Order':   '#fbbf24',
    'Family':  '#fb923c',
    'Genus':   '#f472b6',
    'Species': '#4ade80'
  };
  return colors[rank] || '#7aada0';
}

function needsItalics(rank) {
  return rank === 'Genus' || rank === 'Species';
}
