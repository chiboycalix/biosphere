// ============================================================
// curriculumController.js — Curriculum Study View
// Two-panel: sidebar (unit/chapter/topic tree) + content panel
// ============================================================
import { curriculum, getTopicById } from '../data/curriculum.js';
import { getQuestionCount } from '../data/questionBank.js';
import { initQuizController } from './quizController.js';

let _ready = false;
let _activeTopic = null;
let _progress = {};   // { topicId: true } — stored in localStorage

// ─── Public init ─────────────────────────────────────────────
export function initCurriculumController() {
  const view = document.getElementById('view-study');
  if (!view || view.dataset.studyReady === '1') return;
  view.dataset.studyReady = '1';

  _loadProgress();
  _render(view);
}

// ─── Progress persistence ─────────────────────────────────────
function _loadProgress() {
  try {
    _progress = JSON.parse(localStorage.getItem('bio_progress') || '{}');
  } catch { _progress = {}; }
}
function _saveProgress() {
  try { localStorage.setItem('bio_progress', JSON.stringify(_progress)); } catch {}
}
function _markStudied(topicId) {
  _progress[topicId] = true;
  _saveProgress();
  // update progress indicator in sidebar
  const indicator = document.querySelector(`[data-progress="${topicId}"]`);
  if (indicator) { indicator.textContent = '✓'; indicator.classList.add('done'); }
  _updateChapterProgress();
}

// ─── Main render ─────────────────────────────────────────────
function _render(view) {
  view.innerHTML = `
    <div id="study-layout">
      <aside id="study-sidebar">
        <div id="study-sidebar-header">
          <h2>📚 Curriculum</h2>
          <div id="study-overall-progress"></div>
        </div>
        <div id="study-tree"></div>
      </aside>
      <main id="study-content">
        <div id="study-welcome">
          <div class="study-welcome-icon">📚</div>
          <h2>Modern Biology</h2>
          <p>Nigerian Secondary School Curriculum</p>
          <p class="study-welcome-sub">Select a topic from the sidebar to start studying.</p>
          <div class="study-unit-cards" id="study-unit-cards"></div>
        </div>
      </main>
    </div>
  `;

  _buildTree();
  _buildUnitCards();
  _updateOverallProgress();
}

// ─── Sidebar tree ─────────────────────────────────────────────
function _buildTree() {
  const tree = document.getElementById('study-tree');
  if (!tree) return;

  curriculum.forEach(unit => {
    const unitEl = document.createElement('div');
    unitEl.className = 'study-unit-item';
    unitEl.style.setProperty('--unit-color', unit.color || '#4ade80');

    const topicsTotal = unit.chapters.reduce((a, c) => a + c.topics.length, 0);
    const topicsDone  = unit.chapters.reduce((a, c) => a + c.topics.filter(t => _progress[t.id]).length, 0);

    const unitHeader = document.createElement('button');
    unitHeader.className = 'study-unit-header';
    unitHeader.setAttribute('data-unit', unit.id);
    unitHeader.setAttribute('aria-expanded', 'false');
    unitHeader.innerHTML = `
      <span class="study-unit-emoji">${unit.emoji}</span>
      <span class="study-unit-title">${unit.title}</span>
      <span class="study-unit-prog" data-uprog="${unit.id}">${topicsDone}/${topicsTotal}</span>
      <span class="study-unit-chevron">›</span>
    `;

    const chapterList = document.createElement('div');
    chapterList.className = 'study-chapter-list';
    chapterList.hidden = true;

    unit.chapters.forEach(chapter => {
      const chEl = document.createElement('div');
      chEl.className = 'study-chapter-item';

      const chHeader = document.createElement('button');
      chHeader.className = 'study-chapter-header';
      chHeader.setAttribute('data-chapter', chapter.id);
      const chDone = chapter.topics.filter(t => _progress[t.id]).length;
      chHeader.innerHTML = `
        <span class="study-chapter-title">${chapter.title}</span>
        <span class="study-chapter-prog" data-cprog="${chapter.id}">${chDone}/${chapter.topics.length}</span>
        <span class="study-ch-chevron">›</span>
      `;

      const topicList = document.createElement('div');
      topicList.className = 'study-topic-list';
      topicList.hidden = true;

      chapter.topics.forEach(topic => {
        const topicBtn = document.createElement('button');
        topicBtn.className = 'study-topic-btn';
        if (_progress[topic.id]) topicBtn.classList.add('studied');
        topicBtn.setAttribute('data-topic', topic.id);
        topicBtn.innerHTML = `
          <span class="study-topic-icon">${topic.icon || '📌'}</span>
          <span class="study-topic-title">${topic.title}</span>
          <span class="study-topic-check" data-progress="${topic.id}">${_progress[topic.id] ? '✓' : ''}</span>
        `;
        topicBtn.addEventListener('click', () => _showTopic(topic.id));
        topicList.appendChild(topicBtn);
      });

      chHeader.addEventListener('click', () => {
        const open = !topicList.hidden;
        topicList.hidden = open;
        chHeader.setAttribute('aria-expanded', String(!open));
        chHeader.querySelector('.study-ch-chevron').textContent = open ? '›' : '⌄';
        chEl.classList.toggle('open', !open);
      });

      chEl.appendChild(chHeader);
      chEl.appendChild(topicList);
      chapterList.appendChild(chEl);
    });

    unitHeader.addEventListener('click', () => {
      const open = !chapterList.hidden;
      chapterList.hidden = open;
      unitHeader.setAttribute('aria-expanded', String(!open));
      unitHeader.querySelector('.study-unit-chevron').textContent = open ? '›' : '⌄';
      unitEl.classList.toggle('open', !open);
    });

    unitEl.appendChild(unitHeader);
    unitEl.appendChild(chapterList);
    tree.appendChild(unitEl);
  });
}

// ─── Unit cards (welcome screen) ─────────────────────────────
function _buildUnitCards() {
  const container = document.getElementById('study-unit-cards');
  if (!container) return;

  curriculum.forEach(unit => {
    const topicsTotal = unit.chapters.reduce((a, c) => a + c.topics.length, 0);
    const topicsDone  = unit.chapters.reduce((a, c) => a + c.topics.filter(t => _progress[t.id]).length, 0);
    const pct = topicsTotal > 0 ? Math.round((topicsDone / topicsTotal) * 100) : 0;
    const qCount = getQuestionCount({ unitIds: [unit.id], types: ['mcq'] });

    const card = document.createElement('button');
    card.className = 'study-unit-card';
    card.style.setProperty('--uc-color', unit.color || '#4ade80');
    card.innerHTML = `
      <span class="uc-emoji">${unit.emoji}</span>
      <span class="uc-title">${unit.title}</span>
      <span class="uc-meta">${topicsTotal} topics · ${qCount}+ questions</span>
      <div class="uc-progress-bar"><div class="uc-progress-fill" style="width:${pct}%"></div></div>
      <span class="uc-pct">${pct}% studied</span>
    `;
    card.addEventListener('click', () => _openUnit(unit.id));
    container.appendChild(card);
  });
}

function _openUnit(unitId) {
  // Expand unit in sidebar and scroll to it
  const unitHeader = document.querySelector(`[data-unit="${unitId}"]`);
  if (unitHeader) {
    const chapterList = unitHeader.nextElementSibling;
    if (chapterList && chapterList.hidden) {
      unitHeader.click();
    }
    unitHeader.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

// ─── Topic content display ────────────────────────────────────
function _showTopic(topicId) {
  // Find topic
  const topic = getTopicById(topicId);
  if (!topic) return;

  _activeTopic = topicId;

  // Find unit color
  const unit = curriculum.find(u => u.chapters.some(c => c.topics.some(t => t.id === topicId)));
  const unitColor = unit?.color || '#4ade80';

  const content = document.getElementById('study-content');
  if (!content) return;

  // Mark active in sidebar
  document.querySelectorAll('.study-topic-btn').forEach(b => b.classList.remove('active'));
  const activeBtn = document.querySelector(`[data-topic="${topicId}"]`);
  if (activeBtn) {
    activeBtn.classList.add('active');
    activeBtn.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }

  const qCount = getQuestionCount({ topicIds: [topicId], types: ['mcq', 'fill_in', 'true_false'] });

  content.innerHTML = `
    <div id="study-topic-view">
      <div class="study-topic-header" style="--th-color:${unitColor}">
        <span class="study-topic-header-icon">${topic.icon || '📌'}</span>
        <div class="study-topic-header-text">
          <h2>${topic.title}</h2>
          <p class="study-topic-unit-label">${unit?.emoji || ''} ${unit?.title || ''}</p>
        </div>
        <button class="study-mark-btn ${_progress[topicId] ? 'marked' : ''}" id="study-mark-btn">
          ${_progress[topicId] ? '✓ Studied' : 'Mark as Studied'}
        </button>
      </div>

      <div class="study-topic-summary">${topic.summary || ''}</div>

      <!-- Key Points -->
      ${topic.keyPoints?.length ? `
      <section class="study-section">
        <h3 class="study-section-title">🎯 Key Points</h3>
        <ul class="study-keypoints">
          ${topic.keyPoints.map(p => `<li class="study-keypoint">${p}</li>`).join('')}
        </ul>
      </section>` : ''}

      <!-- Facts -->
      ${topic.facts?.length ? `
      <section class="study-section">
        <h3 class="study-section-title">💡 Did You Know?</h3>
        <div class="study-facts-grid">
          ${topic.facts.map(f => `<div class="study-fact-card">${f}</div>`).join('')}
        </div>
      </section>` : ''}

      <!-- Terms / Vocabulary (flashcard mode) -->
      ${topic.terms?.length ? `
      <section class="study-section">
        <h3 class="study-section-title">📖 Vocabulary</h3>
        <div class="study-terms-grid" id="study-terms-grid">
          ${topic.terms.map((t, i) => `
            <div class="study-flashcard" id="fc_${i}" data-flipped="false" role="button" tabindex="0"
                 aria-label="Flashcard: ${t.word}">
              <div class="study-flashcard-inner">
                <div class="study-flashcard-front">
                  <span class="fc-word">${t.word}</span>
                  <span class="fc-hint">Tap to reveal definition</span>
                </div>
                <div class="study-flashcard-back">
                  <span class="fc-def">${t.def}</span>
                </div>
              </div>
            </div>
          `).join('')}
        </div>
      </section>` : ''}

      <!-- Quiz this topic -->
      <section class="study-section">
        <div class="study-quiz-cta">
          <div class="study-quiz-cta-text">
            <h3>🧪 Test Your Knowledge</h3>
            <p>${qCount}+ questions available for this topic</p>
          </div>
          <button class="study-quiz-btn" id="study-quiz-this-btn" data-topic="${topicId}">
            Start Topic Quiz →
          </button>
        </div>
      </section>

    </div>
  `;

  // Flashcard interaction
  document.querySelectorAll('.study-flashcard').forEach(card => {
    const flip = () => {
      const flipped = card.dataset.flipped === 'true';
      card.dataset.flipped = String(!flipped);
      card.classList.toggle('flipped', !flipped);
    };
    card.addEventListener('click', flip);
    card.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') flip(); });
  });

  // Mark studied button
  document.getElementById('study-mark-btn')?.addEventListener('click', () => {
    _markStudied(topicId);
    const btn = document.getElementById('study-mark-btn');
    if (btn) {
      btn.textContent = '✓ Studied';
      btn.classList.add('marked');
    }
    // also update sidebar button
    const topicBtn = document.querySelector(`[data-topic="${topicId}"]`);
    if (topicBtn) topicBtn.classList.add('studied');
    _updateOverallProgress();
  });

  // Quiz this topic button — switches to quiz view with topic filter
  document.getElementById('study-quiz-this-btn')?.addEventListener('click', () => {
    _launchTopicQuiz(topicId);
  });
}

// ─── Launch quiz filtered to this topic ──────────────────────
function _launchTopicQuiz(topicId) {
  // Switch to quiz view
  document.querySelectorAll('.nav-tab').forEach(btn => btn.classList.remove('active'));
  const quizTab = document.querySelector('[data-view="quiz"]');
  if (quizTab) quizTab.classList.add('active');

  document.querySelectorAll('.view-section').forEach(v => { v.hidden = true; v.classList.remove('active'); });
  const quizView = document.getElementById('view-quiz');
  if (quizView) {
    quizView.hidden = false;
    quizView.classList.add('active');
  }

  // Pre-configure quiz for this topic by dispatching custom event
  const event = new CustomEvent('biosphere:quizTopic', {
    detail: { topicId },
    bubbles: true,
  });
  document.dispatchEvent(event);

  // Init quiz if not already
  initQuizController();
}

// ─── Progress counters ────────────────────────────────────────
function _updateChapterProgress() {
  curriculum.forEach(unit => {
    unit.chapters.forEach(chapter => {
      const done = chapter.topics.filter(t => _progress[t.id]).length;
      const el = document.querySelector(`[data-cprog="${chapter.id}"]`);
      if (el) el.textContent = `${done}/${chapter.topics.length}`;
    });
    _updateUnitProgress(unit);
  });
}

function _updateUnitProgress(unit) {
  const total = unit.chapters.reduce((a, c) => a + c.topics.length, 0);
  const done  = unit.chapters.reduce((a, c) => a + c.topics.filter(t => _progress[t.id]).length, 0);
  const el = document.querySelector(`[data-uprog="${unit.id}"]`);
  if (el) el.textContent = `${done}/${total}`;
}

function _updateOverallProgress() {
  const allTopics = curriculum.flatMap(u => u.chapters.flatMap(c => c.topics));
  const total = allTopics.length;
  const done = allTopics.filter(t => _progress[t.id]).length;
  const pct = total > 0 ? Math.round((done / total) * 100) : 0;
  const el = document.getElementById('study-overall-progress');
  if (el) {
    el.innerHTML = `
      <div class="study-overall-bar-wrap">
        <div class="study-overall-bar" style="width:${pct}%"></div>
      </div>
      <span class="study-overall-label">${done}/${total} topics studied (${pct}%)</span>
    `;
  }
}
