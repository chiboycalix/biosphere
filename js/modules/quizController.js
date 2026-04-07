// ============================================================
// quizController.js — Biology Quiz (state machine + UI)
// ============================================================

import { generateQuiz, getQuestionCount, unitMeta, typeMeta } from '../data/questionBank.js';

// ─────────────── State ───────────────
let state = {              // 'setup' | 'question' | 'feedback' | 'results'
  phase: 'setup',
  questions: [],           // filtered + shuffled question pool
  current: 0,             // index in questions[]
  selected: null,         // option index user clicked (0-3)
  score: 0,
  streak: 0,
  maxStreak: 0,
  unitStats: {},           // { unit: { correct, total } }
  timerId: null,
  timeLeft: 0,
  TIMER_SECS: 20,
  selectedUnits: new Set(Object.keys(unitMeta)),
  selectedTypes: new Set(['mcq']),
  difficulty: 'all',
  questionCount: 20,
};

// ─────────────── Init ───────────────
export function initQuizController() {
  const container = document.getElementById('view-quiz');
  if (!container || container.dataset.quizReady === '1') return;
  container.dataset.quizReady = '1';
  renderSetup();
}

// ─────────────── Setup Screen ───────────────
function renderSetup() {
  const container = document.getElementById('view-quiz');
  resetState();

  container.innerHTML = `
    <div id="quiz-setup">
      <h2 class="quiz-setup-title">🏆 Biology Quiz</h2>
      <p class="quiz-setup-sub">Test your knowledge — from organelles to ecosystems</p>

      <div class="quiz-section-label">Choose Units</div>
      <div class="quiz-cat-grid" id="quiz-cat-grid"></div>

      <div class="quiz-section-label" style="margin-top:1.2rem">Question Types</div>
      <div class="quiz-cat-grid" id="quiz-type-grid"></div>

      <div class="quiz-config-row">
        <div class="quiz-config-group">
          <div class="quiz-section-label">Difficulty</div>
          <div class="quiz-diff-btns" id="quiz-diff-btns">
            <button class="quiz-diff-btn active" data-diff="all">All</button>
            <button class="quiz-diff-btn" data-diff="easy">Easy</button>
            <button class="quiz-diff-btn" data-diff="medium">Medium</button>
            <button class="quiz-diff-btn" data-diff="hard">Hard</button>
          </div>
        </div>
        <div class="quiz-config-group">
          <div class="quiz-section-label">Questions</div>
          <div class="quiz-count-btns" id="quiz-count-btns">
            <button class="quiz-count-btn" data-count="10">10</button>
            <button class="quiz-count-btn" data-count="20">20</button>
            <button class="quiz-count-btn active" data-count="30">30</button>
            <button class="quiz-count-btn" data-count="50">50</button>
            <button class="quiz-count-btn" data-count="100">100</button>
          </div>
        </div>
      </div>

      <button class="quiz-start-btn" id="quiz-start-btn">
        <span>Start Quiz</span>
        <span class="quiz-start-arrow">→</span>
      </button>
      <div class="quiz-pool-count" id="quiz-pool-count"></div>
    </div>
  `;

  // Build unit cards
  const grid = document.getElementById('quiz-cat-grid');
  Object.entries(unitMeta).forEach(([key, meta]) => {
    const count = getQuestionCount({ unitIds: [key], types: ['mcq'] });
    const card = document.createElement('button');
    card.className = 'cat-select-card selected';
    card.setAttribute('data-unit', key);
    card.style.setProperty('--cat-accent', meta.color);
    card.innerHTML = `
      <span class="cat-card-emoji">${meta.emoji}</span>
      <span class="cat-card-label">${meta.label}</span>
      <span class="cat-card-count">${count}q+</span>
      <span class="cat-check">✓</span>
    `;
    card.addEventListener('click', () => {
      if (state.selectedUnits.has(key) && state.selectedUnits.size <= 1) return;
      if (state.selectedUnits.has(key)) {
        state.selectedUnits.delete(key);
        card.classList.remove('selected');
      } else {
        state.selectedUnits.add(key);
        card.classList.add('selected');
      }
      updatePoolCount();
    });
    grid.appendChild(card);
  });

  // Build question type cards
  const typeGrid = document.getElementById('quiz-type-grid');
  Object.entries(typeMeta).forEach(([key, meta]) => {
    const card = document.createElement('button');
    card.className = key === 'mcq' ? 'cat-select-card selected' : 'cat-select-card';
    card.setAttribute('data-type', key);
    card.style.setProperty('--cat-accent', '#a78bfa');
    card.innerHTML = `
      <span class="cat-card-emoji">${meta.emoji}</span>
      <span class="cat-card-label">${meta.label}</span>
      <span class="cat-check">✓</span>
    `;
    card.addEventListener('click', () => {
      if (state.selectedTypes.has(key) && state.selectedTypes.size <= 1) return;
      if (state.selectedTypes.has(key)) {
        state.selectedTypes.delete(key);
        card.classList.remove('selected');
      } else {
        state.selectedTypes.add(key);
        card.classList.add('selected');
      }
      updatePoolCount();
    });
    typeGrid.appendChild(card);
  });

  // Difficulty buttons
  document.querySelectorAll('.quiz-diff-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.quiz-diff-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      state.difficulty = btn.dataset.diff;
      updatePoolCount();
    });
  });

  // Count buttons
  document.querySelectorAll('.quiz-count-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.quiz-count-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      state.questionCount = parseInt(btn.dataset.count) || 20;
    });
  });

  // Start button
  document.getElementById('quiz-start-btn').addEventListener('click', startQuiz);

  updatePoolCount();
}

function updatePoolCount() {
  const count = getQuestionCount({
    unitIds:    [...state.selectedUnits],
    types:      [...state.selectedTypes],
    difficulty: state.difficulty,
  });
  const el = document.getElementById('quiz-pool-count');
  if (el) {
    el.textContent = `~${count.toLocaleString()} questions available`;
    el.style.color = count === 0 ? '#fb7185' : 'var(--text-muted)';
  }
  const btn = document.getElementById('quiz-start-btn');
  if (btn) btn.disabled = count === 0;
}

// ─────────────── Question Pool ───────────────
function buildPool() {
  const { questions } = generateQuiz({
    unitIds:    [...state.selectedUnits],
    types:      [...state.selectedTypes],
    difficulty: state.difficulty,
    count:      state.questionCount,
  });
  return questions;
}

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function resetState() {
  clearTimer();
  state.phase = 'setup';
  state.current = 0;
  state.selected = null;
  state.score = 0;
  state.streak = 0;
  state.maxStreak = 0;
  state.unitStats = {};
  Object.keys(unitMeta).forEach(k => { state.unitStats[k] = { correct: 0, total: 0 }; });
}

// ─────────────── Start Quiz ───────────────
function startQuiz() {
  const pool = buildPool();
  state.questions = pool;
  state.current = 0;
  state.phase = 'question';
  renderQuestion();
}

// ─────────────── Question Rendering ───────────────
function renderQuestion() {
  const container = document.getElementById('view-quiz');
  const q = state.questions[state.current];
  const total = state.questions.length;
  const pct = Math.round((state.current / total) * 100);

  container.innerHTML = `
    <div id="quiz-active">

      <!-- Top bar: progress + stats -->
      <div class="quiz-top-bar">
        <div class="quiz-progress-wrap">
          <div class="quiz-progress-bar" id="quiz-progress-bar" style="width:${pct}%"></div>
        </div>
        <div class="quiz-stats-row">
          <div class="quiz-stat">
            <span class="quiz-stat-label">Question</span>
            <span class="quiz-stat-value">${state.current + 1}<span style="color:var(--text-muted)">/${total}</span></span>
          </div>
          <div class="quiz-stat">
            <span class="quiz-stat-label">Score</span>
            <span class="quiz-stat-value" id="quiz-score-display">${state.score}</span>
          </div>
          <div class="quiz-stat">
            <span class="quiz-stat-label">Streak 🔥</span>
            <span class="quiz-stat-value" id="quiz-streak-display">${state.streak}</span>
          </div>
          <div class="quiz-timer-wrap">
            <svg class="quiz-timer-ring" viewBox="0 0 36 36">
              <circle class="quiz-timer-bg" cx="18" cy="18" r="15.9"/>
              <circle class="quiz-timer-arc" id="quiz-timer-arc" cx="18" cy="18" r="15.9"
                stroke-dasharray="100 100" stroke-dashoffset="0"/>
            </svg>
            <span class="quiz-timer-num" id="quiz-timer-num">${state.TIMER_SECS}</span>
          </div>
        </div>
      </div>

      <!-- Category badge -->
      <div class="quiz-cat-badge" style="--badge-color:${unitMeta[q.unit]?.color || '#4ade80'}">
        ${unitMeta[q.unit]?.emoji || '🔬'} ${unitMeta[q.unit]?.label || q.unit}
        <span class="quiz-diff-badge quiz-diff-${q.diff}">${q.diff}</span>
        <span class="quiz-diff-badge" style="background:rgba(167,139,250,0.2);color:#a78bfa">${typeMeta[q.type || 'mcq']?.emoji || ''} ${typeMeta[q.type || 'mcq']?.label || 'MCQ'}</span>
      </div>

      <!-- Question card -->
      <div class="quiz-question-card" id="quiz-question-card">
        <p class="quiz-question-text">${q.stem}</p>
      </div>

      <!-- Options grid -->
      <div class="quiz-options-grid" id="quiz-options-grid">
        ${q.opts.map((opt, i) => `
          <button class="quiz-opt-btn" data-idx="${i}">
            <span class="quiz-opt-letter">${'ABCD'[i]}</span>
            <span class="quiz-opt-text">${opt}</span>
          </button>
        `).join('')}
      </div>

      <!-- Explanation (hidden until answer) -->
      <div class="quiz-explanation" id="quiz-explanation" hidden></div>

      <!-- Next button (hidden until answer) -->
      <div class="quiz-nav-row" id="quiz-nav-row" hidden>
        <button class="quiz-next-btn" id="quiz-next-btn">
          ${state.current + 1 < total ? 'Next Question →' : 'View Results 🏆'}
        </button>
      </div>

    </div>
  `;

  // Wire option buttons
  document.querySelectorAll('.quiz-opt-btn').forEach(btn => {
    btn.addEventListener('click', () => handleAnswer(parseInt(btn.dataset.idx)));
  });

  startTimer(q);
}

// ─────────────── Timer ───────────────
function startTimer(q) {
  state.timeLeft = state.TIMER_SECS;
  clearTimer();

  updateTimerDisplay(state.timeLeft);

  state.timerId = setInterval(() => {
    state.timeLeft--;
    updateTimerDisplay(state.timeLeft);

    if (state.timeLeft <= 0) {
      clearTimer();
      handleAnswer(null); // time's up
    }
  }, 1000);
}

function updateTimerDisplay(t) {
  const numEl = document.getElementById('quiz-timer-num');
  const arc   = document.getElementById('quiz-timer-arc');
  if (!numEl || !arc) return;

  numEl.textContent = t;
  const pct = (t / state.TIMER_SECS) * 100;
  arc.setAttribute('stroke-dasharray', `${pct} 100`);

  numEl.className = 'quiz-timer-num';
  arc.className = 'quiz-timer-arc';
  if (t <= 4) {
    numEl.classList.add('critical');
    arc.classList.add('critical');
  } else if (t <= 8) {
    numEl.classList.add('warning');
    arc.classList.add('warning');
  }
}

function clearTimer() {
  if (state.timerId) {
    clearInterval(state.timerId);
    state.timerId = null;
  }
}

// ─────────────── Answer Handling ───────────────
function handleAnswer(selectedIdx) {
  clearTimer();

  const q = state.questions[state.current];
  const isCorrect = selectedIdx === q.ans;
  const isTimeout = selectedIdx === null;

  state.selected = selectedIdx;
  state.phase = 'feedback';
  if (!state.unitStats[q.unit]) state.unitStats[q.unit] = { correct: 0, total: 0 };
  state.unitStats[q.unit].total++;

  if (isCorrect) {
    state.score++;
    state.streak++;
    state.maxStreak = Math.max(state.maxStreak, state.streak);
    state.unitStats[q.unit].correct++;
    document.getElementById('quiz-score-display').textContent = state.score;
    document.getElementById('quiz-streak-display').textContent = state.streak;
  } else {
    state.streak = 0;
    document.getElementById('quiz-streak-display').textContent = '0';
  }

  // Style all option buttons
  document.querySelectorAll('.quiz-opt-btn').forEach(btn => {
    const idx = parseInt(btn.dataset.idx);
    btn.disabled = true;
    if (idx === q.ans) btn.classList.add('correct');
    else if (idx === selectedIdx && !isCorrect) btn.classList.add('wrong');
    btn.setAttribute('tabindex', '-1');
  });

  // Show explanation
  const expEl = document.getElementById('quiz-explanation');
  if (expEl) {
    expEl.hidden = false;
    expEl.className = isTimeout
      ? 'quiz-explanation timeout-exp'
      : isCorrect
        ? 'quiz-explanation correct-exp'
        : 'quiz-explanation wrong-exp';

    const icon  = isTimeout ? '⏱' : isCorrect ? '✅' : '❌';
    const label = isTimeout ? "Time's up!" : isCorrect ? 'Correct!' : 'Not quite…';
    expEl.innerHTML = `
      <div class="exp-header">
        <span class="exp-icon">${icon}</span>
        <strong>${label}</strong>
        ${!isCorrect && !isTimeout ? `<span class="exp-correct-ans">Correct: <strong>${q.opts[q.ans]}</strong></span>` : ''}
      </div>
      <p class="exp-text">${q.exp}</p>
    `;
  }

  // Show Next button
  const navRow = document.getElementById('quiz-nav-row');
  if (navRow) {
    navRow.hidden = false;
    document.getElementById('quiz-next-btn').addEventListener('click', nextQuestion);
  }
}

// ─────────────── Next Question ───────────────
function nextQuestion() {
  state.current++;
  if (state.current >= state.questions.length) {
    renderResults();
  } else {
    state.phase = 'question';
    renderQuestion();
  }
}

// ─────────────── Results Screen ───────────────
function renderResults() {
  clearTimer();
  const container = document.getElementById('view-quiz');
  const total = state.questions.length;
  const pct   = total > 0 ? Math.round((state.score / total) * 100) : 0;
  const grade = getGrade(pct);

  const catBreakdown = Object.entries(state.unitStats)
    .filter(([, s]) => s.total > 0)
    .map(([key, s]) => {
      const meta  = unitMeta[key] || { emoji: '🔬', label: key, color: '#4ade80' };
      const catPct = s.total > 0 ? Math.round((s.correct / s.total) * 100) : 0;
      return `
        <div class="results-cat-row">
          <span class="results-cat-emoji">${meta.emoji}</span>
          <span class="results-cat-name">${meta.label}</span>
          <div class="results-cat-bar-wrap">
            <div class="results-cat-bar" style="width:${catPct}%;background:${meta.color}"></div>
          </div>
          <span class="results-cat-score" style="color:${meta.color}">${s.correct}/${s.total}</span>
        </div>
      `;
    }).join('');

  container.innerHTML = `
    <div id="quiz-results">
      <div class="results-header">
        <div class="results-grade-ring" style="--grade-pct:${pct};--grade-color:${grade.color}">
          <div class="results-grade-inner">
            <span class="results-grade-pct">${pct}%</span>
            <span class="results-grade-letter">${grade.letter}</span>
          </div>
        </div>
        <div class="results-summary">
          <h2 class="results-title">${grade.title}</h2>
          <p class="results-sub">${grade.message}</p>
          <div class="results-stats">
            <div class="results-stat-item">
              <span class="results-stat-num" style="color:#4ade80">${state.score}</span>
              <span class="results-stat-lbl">Correct</span>
            </div>
            <div class="results-stat-item">
              <span class="results-stat-num" style="color:#fb7185">${total - state.score}</span>
              <span class="results-stat-lbl">Wrong</span>
            </div>
            <div class="results-stat-item">
              <span class="results-stat-num" style="color:#fbbf24">${state.maxStreak}</span>
              <span class="results-stat-lbl">Best Streak 🔥</span>
            </div>
          </div>
        </div>
      </div>

      <div class="results-breakdown">
        <h3 class="results-breakdown-title">Performance by Topic</h3>
        ${catBreakdown}
      </div>

      <div class="results-actions">
        <button class="results-btn-retry" id="results-retry-btn">
          🔄 Try Again
        </button>
        <button class="results-btn-new" id="results-new-btn">
          🎲 New Setup
        </button>
      </div>
    </div>
  `;

  document.getElementById('results-retry-btn').addEventListener('click', startQuiz);
  document.getElementById('results-new-btn').addEventListener('click', () => renderSetup());
}

// ─────────────── Grade Calc ───────────────
function getGrade(pct) {
  if (pct >= 90) return { letter: 'A+', color: '#4ade80', title: '🌟 Outstanding!', message: "You're a biology master. Incredible work!" };
  if (pct >= 80) return { letter: 'A',  color: '#4ade80', title: '🎉 Excellent!',   message: "Strong performance — you really know your biology." };
  if (pct >= 70) return { letter: 'B',  color: '#22d3ee', title: '👍 Great Work!',  message: "Above average — a few more study sessions and you'll ace it." };
  if (pct >= 60) return { letter: 'C',  color: '#fbbf24', title: '📚 Good Effort!', message: "Solid foundation! Review the topics you missed." };
  if (pct >= 50) return { letter: 'D',  color: '#f97316', title: '💪 Keep Going!',  message: "You're getting there — explore BioSphere to sharpen your skills." };
  return             { letter: 'F',  color: '#fb7185', title: '🔬 Keep Learning!',message: "Don't worry — dive into the Cell Atlas and Body Systems to build your knowledge!" };
}
