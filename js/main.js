// ============================================================
// main.js — BioSphere App Entry Point
// ============================================================

import { initCellController } from './modules/cellController.js';
import { initModal } from './modules/modalController.js';
import { initDNAController } from './modules/dnaController.js';
import { initBodyController } from './modules/bodyController.js';
import { initGeneticsController } from './modules/geneticsController.js';
import { initTaxonomyController } from './modules/taxonomyController.js';
import { initBgCanvas } from './modules/bgCanvas.js';
import { initThreeCell, pauseThreeCell, resumeThreeCell } from './modules/threeCell.js';
import { initQuizController } from './modules/quizController.js';
import { initCurriculumController } from './modules/curriculumController.js';

// ──────────────────────────────────────────────
// View Navigation
// ──────────────────────────────────────────────

const VIEWS = ['home', 'cell', 'dna', 'body', 'genetics', 'taxonomy', '3d', 'quiz', 'study'];
let currentView = 'home';

// Track which views have been initialized
const initialized = new Set();

function switchView(viewId) {
  if (!VIEWS.includes(viewId)) return;
  if (viewId === currentView) return;

  // Update progress if returning to home
  if (viewId === 'home') updateProgressStats();

  // Pause Three.js when leaving the 3D view
  if (currentView === '3d') pauseThreeCell();

  // Hide current
  const current = document.getElementById(`view-${currentView}`);
  if (current) {
    current.classList.remove('visible');
    setTimeout(() => {
      current.classList.remove('active');
      current.hidden = true;
    }, 300);
  }

  // Show new
  const next = document.getElementById(`view-${viewId}`);
  if (next) {
    next.hidden = false;
    next.classList.add('active');
    // Force reflow then add visible class for transition
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        next.classList.add('visible');
      });
    });
  }

  // Update nav tabs
  document.querySelectorAll('.nav-tab').forEach(tab => {
    const tv = tab.getAttribute('data-view');
    tab.classList.toggle('active', tv === viewId);
    tab.setAttribute('aria-selected', tv === viewId ? 'true' : 'false');
  });

  currentView = viewId;

  // Resume Three.js when returning to the 3D view
  if (viewId === '3d' && initialized.has('3d')) resumeThreeCell();

  // Lazy-initialize view on first visit
  if (!initialized.has(viewId)) {
    initialized.add(viewId);
    initView(viewId);
  }
}

function initView(viewId) {
  switch (viewId) {
    case 'dna':
      initDNAController();
      break;
    case 'body':
      initBodyController();
      break;
    case 'genetics':
      initGeneticsController();
      break;
    case 'taxonomy':
      initTaxonomyController();
      break;
    case '3d':
      initThreeCell();
      break;
    case 'quiz':
      initQuizController();
      break;
    case 'study':
      initCurriculumController();
      break;
    case 'cell':
      initCellController();
      break;
  }
}

// ──────────────────────────────────────────────
// Bootstrap
// ──────────────────────────────────────────────

function init() {
  // Background animation
  initBgCanvas();

  // Modal system (always needed)
  initModal();

  // Initial view: Home
  initialized.add('home');
  updateProgressStats();

  // Show initial view with transition
  const homeView = document.getElementById('view-home');
  if (homeView) {
    homeView.classList.add('active');
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        homeView.classList.add('visible');
      });
    });
  }

  // Home card click handlers (deep navigation)
  document.querySelectorAll('.home-card, [data-nav]').forEach(el => {
    el.addEventListener('click', () => {
      const target = el.getAttribute('data-nav');
      if (target) switchView(target);
    });
  });

  // Nav tab click handlers
  document.querySelectorAll('.nav-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      const viewId = tab.getAttribute('data-view');
      if (viewId) switchView(viewId);
    });
  });

  // Keyboard shortcut hints (1-9 switch views)
  document.addEventListener('keydown', e => {
    // Don't intercept when typing in an input
    if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;
    const key = parseInt(e.key);
    if (key >= 1 && key <= VIEWS.length) {
      switchView(VIEWS[key - 1]);
    }
  });
}

function updateProgressStats() {
  try {
    const studied = JSON.parse(localStorage.getItem('biosphere_studied') || '[]');
    const totalTopics = 200; // rough estimate based on curriculum.js
    const percent = Math.round((studied.length / totalTopics) * 100);
    const progressEl = document.getElementById('stat-progress');
    if (progressEl) progressEl.textContent = `${percent}%`;
  } catch (e) {
    console.warn('Failed to update progress', e);
  }
}

// Run when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
