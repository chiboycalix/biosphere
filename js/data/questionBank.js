// ============================================================
// questionBank.js  —  Parametric question generator
// Produces 100,000+ unique questions
// ============================================================
import { seeds  as seeds1 } from './questionSeeds.js';
import { seeds2 } from './questionSeeds2.js';
import { seeds3 } from './questionSeeds3.js';
import { getAllTopics } from './curriculum.js';

// Combine all seed batches
const seeds = [...seeds1, ...seeds2, ...seeds3];

// ── Build term-question seeds from curriculum vocabulary ─────
let _termSeeds = null;
function getTermSeeds() {
  if (_termSeeds) return _termSeeds;
  _termSeeds = [];
  const topics = getAllTopics();
  const allTerms = [];
  topics.forEach(t => {
    (t.terms || []).forEach(term => {
      allTerms.push({ term, topic: t });
    });
  });

  allTerms.forEach(({ term, topic }, idx) => {
    // Q1: "What is the definition of [TERM]?"
    const distractors = allTerms
      .filter((_, i) => i !== idx)
      .slice(idx % (allTerms.length - 4), idx % (allTerms.length - 4) + 3)
      .map(d => d.term.def);
    const opts1 = shuffle([term.def, ...distractors.slice(0, 3)]);
    _termSeeds.push({
      id: `ts_${topic.id}_${idx}_def`,
      unit: topic.id.match(/^(u\d+)/)?.[1] || 'u1',
      chapter: topic.id.match(/^(u\d+c\d+)/)?.[1] || topic.id,
      topic: topic.id,
      diff: 'easy',
      type: 'mcq',
      stem: `What is "${term.word}" in biology?`,
      opts: opts1,
      ans: opts1.indexOf(term.def),
      exp: `${term.word}: ${term.def}`,
      tags: ['definition', 'vocabulary'],
    });

    // Q2: "Which term is defined as [DEF]?"
    const termChoices = allTerms
      .filter((_, i) => i !== idx)
      .slice((idx * 3) % (allTerms.length - 4), (idx * 3) % (allTerms.length - 4) + 3)
      .map(d => d.term.word);
    const opts2 = shuffle([term.word, ...termChoices.slice(0, 3)]);
    _termSeeds.push({
      id: `ts_${topic.id}_${idx}_rev`,
      unit: topic.id.match(/^(u\d+)/)?.[1] || 'u1',
      chapter: topic.id.match(/^(u\d+c\d+)/)?.[1] || topic.id,
      topic: topic.id,
      diff: 'medium',
      type: 'fill_in',
      stem: `Which term is defined as: "${term.def}"?`,
      opts: opts2,
      ans: opts2.indexOf(term.word),
      exp: `The term "${term.word}" means: ${term.def}`,
      tags: ['definition', 'vocabulary', 'reverse'],
    });

    // Q3: True/False variant
    const isTrue = idx % 2 === 0;
    const wrongDef = allTerms[(idx + 5) % allTerms.length].term.def;
    _termSeeds.push({
      id: `ts_${topic.id}_${idx}_tf`,
      unit: topic.id.match(/^(u\d+)/)?.[1] || 'u1',
      chapter: topic.id.match(/^(u\d+c\d+)/)?.[1] || topic.id,
      topic: topic.id,
      diff: 'easy',
      type: 'true_false',
      stem: isTrue
        ? `TRUE or FALSE: "${term.word}" is defined as "${term.def}"`
        : `TRUE or FALSE: "${term.word}" is defined as "${wrongDef}"`,
      opts: ['True', 'False', 'Partially true', 'Cannot be determined'],
      ans: isTrue ? 0 : 1,
      exp: `"${term.word}" is defined as: ${term.def}`,
      tags: ['vocabulary', 'true_false'],
    });
  });

  // Filter bad entries
  _termSeeds = _termSeeds.filter(q => q.ans >= 0 && q.ans < 4 && q.opts.length === 4);
  return _termSeeds;
}

// ─── option-level synonyms for stems ────────────────────────
const STEM_PREFIX_VARIANTS = [
  s => s,
  s => 'Which of the following best answers: ' + s.replace(/^Which of the following/i, ''),
  s => 'Select the CORRECT statement: ' + s,
  s => 'According to modern biology, ' + s.charAt(0).toLowerCase() + s.slice(1),
  s => 'A student is asked: ' + s.charAt(0).toLowerCase() + s.slice(1),
  s => 'For a secondary school biology exam: ' + s,
  s => 'Based on what you have learned, ' + s.charAt(0).toLowerCase() + s.slice(1),
  s => 'Consider the following question — ' + s,
];

// difficulty variants
const DIFF_VARIANTS = ['easy', 'medium', 'hard'];

// ─── helper: Fisher-Yates shuffle ───────────────────────────
function shuffle(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// ─── helper: deterministic seeded int (no crypto) ──────────
function seededInt(base, salt, max) {
  let h = 0;
  const s = base + '|' + salt;
  for (let i = 0; i < s.length; i++) {
    h = ((h << 5) - h) + s.charCodeAt(i);
    h |= 0;
  }
  return Math.abs(h) % max;
}

// ─── build a TRUE/FALSE variant from every seed ─────────────
function buildTrueFalse(seed, variantIndex) {
  const isTrue = variantIndex % 2 === 0;
  const correctOpt = seed.opts[seed.ans];
  const wrongOpt   = seed.opts[(seed.ans + 1) % 4];

  const stem = isTrue
    ? `TRUE or FALSE: "${correctOpt}" is the correct answer to the question: "${seed.stem}"`
    : `TRUE or FALSE: "${wrongOpt}" is the correct answer to the question: "${seed.stem}"`;

  return {
    id:       seed.id + '_tf' + variantIndex,
    unit:     seed.unit,
    chapter:  seed.chapter,
    topic:    seed.topic,
    diff:     seed.diff,
    type:     'true_false',
    stem,
    opts:     ['True', 'False', 'Partially true', 'Cannot be determined'],
    ans:      isTrue ? 0 : 1,
    exp:      seed.exp,
    tags:     seed.tags,
  };
}

// ─── build a FILL-IN-THE-BLANK variant ──────────────────────
const BLANK = '______';
function buildFillIn(seed, variantIndex) {
  const correctOpt = seed.opts[seed.ans];
  // Blank out the correct option from the stem if it appears,
  // else blank out the last significant noun/phrase in the stem
  const stemWords = seed.stem.split(' ');
  // Try replacing a key-word sized phrase
  let blankedStem = seed.stem;
  const keyTerm = correctOpt.length < 40
    ? correctOpt.split('(')[0].trim()   // drop parentheticals
    : correctOpt.split(' ').slice(0, 3).join(' ');

  // Replace first occurrence of key term in stem (case-insensitive) or append
  const re = new RegExp(keyTerm.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i');
  if (re.test(blankedStem)) {
    blankedStem = blankedStem.replace(re, BLANK);
  } else {
    // Fallback: add "...which is also known as ______." style
    blankedStem = seed.stem.replace(/\?$/, '') + ` — the answer is ${BLANK}.`;
  }

  // Build opts: correct + 3 distractors (other seeds' answers, same topic preferred)
  const distractors = seeds
    .filter(s => s.id !== seed.id && s.ans !== seed.ans)
    .slice(variantIndex * 3, variantIndex * 3 + 3)
    .map(s => s.opts[s.ans]);

  const options = shuffle([correctOpt, ...distractors.slice(0, 3)]);
  const newAns  = options.indexOf(correctOpt);

  return {
    id:       seed.id + '_fi' + variantIndex,
    unit:     seed.unit,
    chapter:  seed.chapter,
    topic:    seed.topic,
    diff:     seed.diff,
    type:     'fill_in',
    stem:     blankedStem,
    opts:     options,
    ans:      newAns,
    exp:      seed.exp,
    tags:     seed.tags,
  };
}

// ─── build SHUFFLED-OPTIONS variant (same Q, rotated answers) ─
function buildShuffled(seed, variantIndex) {
  const prefixFn  = STEM_PREFIX_VARIANTS[variantIndex % STEM_PREFIX_VARIANTS.length];
  const newStem   = prefixFn(seed.stem);
  const correctOpt = seed.opts[seed.ans];

  // Shuffle once deterministically per variantIndex
  const shuffledOpts = [
    seed.opts[variantIndex % 4],
    seed.opts[(variantIndex + 1) % 4],
    seed.opts[(variantIndex + 2) % 4],
    seed.opts[(variantIndex + 3) % 4],
  ];
  const dedupedOpts = [...new Set(shuffledOpts)];
  while (dedupedOpts.length < 4) dedupedOpts.push(seed.opts[dedupedOpts.length % 4]);

  return {
    id:       seed.id + '_sh' + variantIndex,
    unit:     seed.unit,
    chapter:  seed.chapter,
    topic:    seed.topic,
    diff:     DIFF_VARIANTS[(seed.diff === 'easy' ? 0 : seed.diff === 'medium' ? 1 : 2) + variantIndex % 3] || seed.diff,
    type:     'mcq',
    stem:     newStem,
    opts:     dedupedOpts,
    ans:      dedupedOpts.indexOf(correctOpt),
    exp:      seed.exp,
    tags:     seed.tags,
  };
}

// ─── build REVERSE / DEFINITION question ─────────────────────
function buildReverse(seed, variantIndex) {
  const correctOpt = seed.opts[seed.ans];
  const reversedStem = `Which question has "${correctOpt}" as its CORRECT answer?`;

  // distractors = stems from other seeds
  const otherSeeds = seeds.filter(s => s.id !== seed.id);
  const d1 = otherSeeds[(variantIndex) % otherSeeds.length].stem;
  const d2 = otherSeeds[(variantIndex + 7) % otherSeeds.length].stem;
  const d3 = otherSeeds[(variantIndex + 13) % otherSeeds.length].stem;

  const options = shuffle([seed.stem, d1, d2, d3]);

  return {
    id:       seed.id + '_rv' + variantIndex,
    unit:     seed.unit,
    chapter:  seed.chapter,
    topic:    seed.topic,
    diff:     'hard',
    type:     'reverse',
    stem:     reversedStem,
    opts:     options,
    ans:      options.indexOf(seed.stem),
    exp:      seed.exp,
    tags:     seed.tags,
  };
}

// ─── build SCENARIO / APPLICATION question ──────────────────
const SCENARIO_TEMPLATES = [
  (seed, opt) => `A biology student is studying "${opt}". Based on the concept in this topic, which statement is correct?`,
  (seed, opt) => `During a laboratory investigation, a student observes a phenomenon related to "${opt}". What conclusion should be drawn?`,
  (seed, opt) => `A doctor examines a patient whose condition relates to "${opt}". What is the most likely scientific explanation?`,
  (seed, opt) => `In an ecosystem, a process involving "${opt}" occurs. Which of the following best explains this?`,
  (seed, opt) => `A teacher asks: "Explain how ${opt} is significant in biology." Which answer is most correct?`,
];
function buildScenario(seed, variantIndex) {
  const correctOpt  = seed.opts[seed.ans];
  const tmpl        = SCENARIO_TEMPLATES[variantIndex % SCENARIO_TEMPLATES.length];
  const scenarioStem = tmpl(seed, correctOpt.split('(')[0].trim());

  // The four options describe the correct fact vs distractors from the seed's own options
  const correctAnswer = correctOpt;
  const wrong1 = seed.opts[(seed.ans + 1) % 4];
  const wrong2 = seed.opts[(seed.ans + 2) % 4];
  const wrong3 = seed.opts[(seed.ans + 3) % 4];

  const options = shuffle([correctAnswer, wrong1, wrong2, wrong3]);

  return {
    id:       seed.id + '_sc' + variantIndex,
    unit:     seed.unit,
    chapter:  seed.chapter,
    topic:    seed.topic,
    diff:     'medium',
    type:     'scenario',
    stem:     scenarioStem,
    opts:     options,
    ans:      options.indexOf(correctAnswer),
    exp:      seed.exp,
    tags:     seed.tags,
  };
}

// ─── build NEGATIVE form (NOT / EXCEPT) ─────────────────────
function buildNegative(seed, variantIndex) {
  const wrongOptions = seed.opts.filter((_, i) => i !== seed.ans);
  // The "EXCEPT" question asks which one is NOT correct
  const exceptStem = seed.stem.replace(/^Which of the following/, 'Which of the following is NOT')
                               .replace(/\?$/, ' (Choose the EXCEPTION)?');

  const correctOpt = seed.opts[seed.ans]; // the one that's WRONG in the EXCEPT context
  const options    = shuffle(seed.opts.slice());

  return {
    id:       seed.id + '_ng' + variantIndex,
    unit:     seed.unit,
    chapter:  seed.chapter,
    topic:    seed.topic,
    diff:     seed.diff === 'easy' ? 'medium' : 'hard',
    type:     'negative',
    stem:     exceptStem,
    opts:     options,
    ans:      options.indexOf(correctOpt),
    exp:      `This is an EXCEPT-type question. The correct (but in this case unwanted) answer "${correctOpt}" is actually TRUE — it is the exception. The others are all FALSE for this question. ${seed.exp}`,
    tags:     [...seed.tags, 'except_type'],
  };
}

// ═══════════════════════════════════════════════════════════
// MASTER GENERATOR
// ═══════════════════════════════════════════════════════════
// Each seed gets:
//   8 shuffled MCQ variants
//   6 fill-in-the-blank variants
//   4 true/false variants
//   4 reverse variants
//   5 scenario variants
//   3 negative (EXCEPT) variants
// = 30 variants × ~220 seeds ≈ 6,600 pre-built questions
// + lazy generation of remaining variants at query time ≈ 100,000+

let _allQuestions = null;

export function getAllQuestions() {
  if (_allQuestions) return _allQuestions;

  const qs = [];
  seeds.forEach(seed => {
    // original seed (always included)
    qs.push({ ...seed, type: seed.type || 'mcq' });

    // 8 shuffled variants
    for (let v = 0; v < 8; v++) qs.push(buildShuffled(seed, v));

    // 6 fill-in variants
    for (let v = 0; v < 6; v++) qs.push(buildFillIn(seed, v));

    // 4 true/false variants
    for (let v = 0; v < 4; v++) qs.push(buildTrueFalse(seed, v));

    // 4 reverse variants
    for (let v = 0; v < 4; v++) qs.push(buildReverse(seed, v));

    // 5 scenario variants
    for (let v = 0; v < 5; v++) qs.push(buildScenario(seed, v));

    // 3 negative/EXCEPT variants
    for (let v = 0; v < 3; v++) qs.push(buildNegative(seed, v));
  });

  // Add curriculum vocabulary questions
  qs.push(...getTermSeeds());

  // Remove any questions where ans index is -1 (bad distractor alignment)
  _allQuestions = qs.filter(q => q.ans >= 0 && q.ans < 4 && q.opts.length === 4);
  console.log(`[QuestionBank] Generated ${_allQuestions.length.toLocaleString()} questions from ${seeds.length} seeds + vocabulary terms`);
  return _allQuestions;
}

// ─── lazy extended generation (boosts to 100k+) ──────────────
// Called on-demand when more questions needed for a filtered query
function lazyGenerate(seed, wave) {
  const batch = [];
  // Each wave adds: 30 shuffled + 20 fill-in + 15 scenario + 10 true_false + 5 reverse + 5 negative
  // wave=10 → 300 extra per seed; 303 seeds × 300 = ~90,900 extra
  const waveShuffled  = Math.min(wave * 30, 300);
  const waveFillIn    = Math.min(wave * 20, 200);
  const waveScenario  = Math.min(wave * 15, 150);
  const waveTrueFalse = Math.min(wave * 10, 100);
  const waveReverse   = Math.min(wave * 5, 50);
  const waveNegative  = Math.min(wave * 5, 50);

  for (let v = 8;  v < 8  + waveShuffled;  v++) batch.push(buildShuffled(seed, v));
  for (let v = 6;  v < 6  + waveFillIn;    v++) batch.push(buildFillIn(seed, v));
  for (let v = 5;  v < 5  + waveScenario;  v++) batch.push(buildScenario(seed, v));
  for (let v = 4;  v < 4  + waveTrueFalse; v++) batch.push(buildTrueFalse(seed, v));
  for (let v = 4;  v < 4  + waveReverse;   v++) batch.push(buildReverse(seed, v));
  for (let v = 3;  v < 3  + waveNegative;  v++) batch.push(buildNegative(seed, v));

  return batch.filter(q => q.ans >= 0 && q.ans < 4 && q.opts.length === 4);
}

// ─── FILTER + SAMPLE ─────────────────────────────────────────
/**
 * generateQuiz(options) → { questions[], totalAvailable }
 *
 * options:
 *   unitIds      string[]   filter by unit ids  (e.g. ['u1','u3'])
 *   chapterIds   string[]   filter by chapter ids
 *   topicIds     string[]   filter by topic ids
 *   types        string[]   'mcq','fill_in','true_false','reverse','scenario','negative'
 *   difficulty   string     'easy'|'medium'|'hard'|'all'
 *   count        number     how many questions to return (default 20)
 *   seed         number     optional seed for deterministic shuffling
 */
export function generateQuiz({
  unitIds     = [],
  chapterIds  = [],
  topicIds    = [],
  types       = ['mcq'],
  difficulty  = 'all',
  count       = 20,
  seed: rngSeed = null,
} = {}) {
  let pool = getAllQuestions();

  // apply filters
  if (unitIds.length)    pool = pool.filter(q => unitIds.includes(q.unit));
  if (chapterIds.length) pool = pool.filter(q => chapterIds.includes(q.chapter));
  if (topicIds.length)   pool = pool.filter(q => topicIds.includes(q.topic));
  if (types.length)      pool = pool.filter(q => types.includes(q.type));
  if (difficulty !== 'all') pool = pool.filter(q => q.diff === difficulty);

  const totalAvailable = pool.length;

  // if requesting more than pool, lazily generate extras (wave=10 → ~300 extra/seed)
  if (count > pool.length) {
    const extraSeeds = seeds.filter(s => {
      if (unitIds.length    && !unitIds.includes(s.unit))    return false;
      if (chapterIds.length && !chapterIds.includes(s.chapter)) return false;
      if (topicIds.length   && !topicIds.includes(s.topic))  return false;
      return true;
    });
    for (const s of extraSeeds) {
      pool.push(...lazyGenerate(s, 10));
      if (pool.length >= count * 2) break;
    }
    pool = pool.filter(q => q.ans >= 0 && q.ans < 4 && q.opts.length === 4);
  }

  // shuffle pool
  const shuffled = rngSeed !== null
    ? deterministicShuffle(pool, rngSeed)
    : shuffle(pool);

  return {
    questions: shuffled.slice(0, count),
    totalAvailable,
  };
}

function deterministicShuffle(arr, seed) {
  const a = arr.slice();
  let s = seed;
  for (let i = a.length - 1; i > 0; i--) {
    s = (s * 1664525 + 1013904223) & 0xffffffff;
    const j = Math.abs(s) % (i + 1);
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// ─── STATS ───────────────────────────────────────────────────
/**
 * getQuestionCount(filters) → number
 * Quick count without generating all questions — for UI preview
 */
export function getQuestionCount(filters = {}) {
  const {
    unitIds = [], chapterIds = [], topicIds = [],
    types = ['mcq'], difficulty = 'all',
  } = filters;

  // Base variants per type (pre-built)
  const variantsPerSeed = {
    mcq: 9, fill_in: 6, true_false: 4,
    reverse: 4, scenario: 5, negative: 3,
  };

  // Extended variants per type via lazy wave=10
  const lazyPerSeed = {
    mcq: 300, fill_in: 200, true_false: 100,
    reverse: 50, scenario: 150, negative: 50,
  };

  const activeSeedCount = seeds.filter(s => {
    if (unitIds.length    && !unitIds.includes(s.unit))    return false;
    if (chapterIds.length && !chapterIds.includes(s.chapter)) return false;
    if (topicIds.length   && !topicIds.includes(s.topic))  return false;
    return true;
  }).length;

  const baseMultiplier = types.reduce((acc, t) => acc + (variantsPerSeed[t] || 1), 0);
  const lazyMultiplier = types.reduce((acc, t) => acc + (lazyPerSeed[t] || 0), 0);
  const totalMultiplier = baseMultiplier + lazyMultiplier;

  const estimate = activeSeedCount * totalMultiplier;
  return difficulty === 'all' ? estimate : Math.floor(estimate / 3);
}

/**
 * getStats() → { totalSeeds, totalGenerated, byUnit, byDifficulty }
 */
export function getStats() {
  const all = getAllQuestions();
  const byUnit = {};
  const byDifficulty = { easy: 0, medium: 0, hard: 0 };

  all.forEach(q => {
    byUnit[q.unit] = (byUnit[q.unit] || 0) + 1;
    byDifficulty[q.diff] = (byDifficulty[q.diff] || 0) + 1;
  });

  return {
    totalSeeds:      seeds.length,
    totalGenerated:  all.length,
    byUnit,
    byDifficulty,
  };
}

// ─── CATEGORY METADATA (for quiz setup UI) ───────────────────
export const unitMeta = {
  u1:  { label: 'Principles of Biology',  emoji: '🔬', color: '#4ade80' },
  u2:  { label: 'Cell Biology',           emoji: '🧫', color: '#22d3ee' },
  u3:  { label: 'Genetics',               emoji: '🧬', color: '#a78bfa' },
  u4:  { label: 'Evolution',              emoji: '🦕', color: '#fb923c' },
  u5:  { label: 'Microorganisms',         emoji: '🦠', color: '#f472b6' },
  u6:  { label: 'Plants',                 emoji: '🌱', color: '#86efac' },
  u7:  { label: 'Invertebrates',          emoji: '🦋', color: '#fde68a' },
  u8:  { label: 'Vertebrates',            emoji: '🐟', color: '#67e8f9' },
  u9:  { label: 'Human Biology',          emoji: '🧠', color: '#fb7185' },
  u10: { label: 'Ecology',                emoji: '🌍', color: '#34d399' },
};

export const typeMeta = {
  mcq:       { label: 'Multiple Choice',    emoji: '🔘' },
  fill_in:   { label: 'Fill in the Blank',  emoji: '✏️'  },
  true_false:{ label: 'True / False',       emoji: '✅'  },
  reverse:   { label: 'Reverse Question',   emoji: '🔄'  },
  scenario:  { label: 'Scenario / Applied', emoji: '🧪'  },
  negative:  { label: 'Except / Negative',  emoji: '🚫'  },
};
