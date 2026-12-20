// Pure scoring engine aligned with Pearson PTE Academic Score Guide principles
// (indicative TASK_WEIGHTS, official TRAIT_MAXIMA, content gate, negative marking, and offline heuristics).

import {
  CEFR_BANDS,
  PTE_TASK_TYPES,
  SKILLS_PROFILE_AREAS,
  TASK_WEIGHTS,
  TRAIT_MAXIMA
} from '../data/exam-blueprint.js';

const UK_US_SPELLING_PAIRS = [
  ['colour', 'color'],
  ['colours', 'colors'],
  ['behaviour', 'behavior'],
  ['behaviours', 'behaviors'],
  ['centre', 'center'],
  ['centres', 'centers'],
  ['analyse', 'analyze'],
  ['analysed', 'analyzed'],
  ['organise', 'organize'],
  ['organised', 'organized'],
  ['recognise', 'recognize'],
  ['recognised', 'recognized'],
  ['programme', 'program'],
  ['programmes', 'programs'],
  ['travelling', 'traveling'],
  ['favour', 'favor'],
  ['favoured', 'favored'],
  ['labour', 'labor'],
  ['practise', 'practice'],
  ['defence', 'defense'],
  ['summarise', 'summarize'],
  ['summarised', 'summarized'],
  ['visualise', 'visualize'],
  ['categorise', 'categorize'],
  ['prioritise', 'prioritize'],
  ['realise', 'realize'],
  ['realising', 'realizing'],
  ['characterise', 'characterize'],
  ['characterised', 'characterized'],
  ['artefact', 'artifact'],
  ['artefacts', 'artifacts'],
  ['flavour', 'flavor'],
  ['flavours', 'flavors'],
  ['neighbour', 'neighbor'],
  ['neighbourhood', 'neighborhood'],
  ['neighbourhoods', 'neighborhoods'],
  ['harbour', 'harbor'],
  ['harbours', 'harbors'],
  ['yoghurt', 'yogurt'],
  ['mould', 'mold']
];

const UK_US_MAP = (() => {
  const map = new Map();
  for (const [a, b] of UK_US_SPELLING_PAIRS) {
    map.set(a, b);
    map.set(b, a);
  }
  return map;
})();

const ACADEMIC_CONNECTORS = [
  'although',
  'however',
  'therefore',
  'consequently',
  'furthermore',
  'moreover',
  'nevertheless',
  'whereas',
  'while',
  'because',
  'since',
  'despite',
  'overall',
  'first',
  'second',
  'finally',
  'for instance',
  'for example',
  'in addition',
  'in conclusion',
  'as a result',
  'on the other hand'
];

const SUBORDINATE_MARKERS = [
  'although',
  'though',
  'whereas',
  'while',
  'because',
  'since',
  'unless',
  'until',
  'whenever',
  'wherever',
  'whether',
  'which',
  'whose',
  'that',
  'despite',
  'even if',
  'provided that'
];

// Curated small list of common learner English misspellings for zero-dependency offline Spelling proxy.
const COMMON_MISSPELLINGS = new Set([
  'teh',
  'recieve',
  'recieved',
  'seperate',
  'definately',
  'definatly',
  'occured',
  'occurence',
  'untill',
  'wich',
  'becuase',
  'becouse',
  'goverment',
  'enviroment',
  'independant',
  'accomodate',
  'neccessary',
  'necesary',
  'tommorow',
  'tomorow',
  'writting',
  'arguement',
  'develope',
  'immediatly',
  'sucess',
  'sucessful',
  'informations',
  'advices',
  'equipments',
  'knowledges',
  'grammer',
  'langauge',
  'studing',
  'beutiful',
  'diffrent',
  'importent',
  'belive',
  'freind',
  'thier',
  'publically',
  'concious',
  'priviledge',
  'responsiblity',
  'strenght',
  'maintanance',
  'temperture',
  'experiance',
  'knwoledge',
  'scientsts'
]);

export function clampScoreValue(val, min, max) {
  return Math.max(min, Math.min(max, val));
}

// WFD partial-credit curve exponent (ratio ** 1.6): 11/11 -> 90, 10/11 -> 79, 8/11 -> 58, 3/11 -> 20
const WFD_CURVE_EXPONENT = 1.6;

export function ratioToGse(ratio) {
  const safe = clampScoreValue(Number.isFinite(ratio) ? ratio : 0, 0, 1);
  return Math.round(10 + safe * 80);
}

export function getCefrForScore(score) {
  const numeric = clampScoreValue(Math.round(Number(score) || 10), 10, 90);
  for (const band of CEFR_BANDS) {
    if (numeric >= band.min && numeric <= band.max) {
      return { code: band.code, label: band.label };
    }
  }
  return { code: 'A1-A2', label: 'Basic User (10-23)' };
}

export function normalizeWord(word) {
  return String(word || '')
    .toLowerCase()
    .replace(/[\u2018\u2019]/g, "'")
    .replace(/^[^a-z0-9]+|[^a-z0-9]+$/g, '');
}

export function tokenizeText(text) {
  return String(text || '')
    .trim()
    .split(/\s+/)
    .map(normalizeWord)
    .filter(Boolean);
}

export function countWordsInText(text) {
  const trimmed = String(text || '').trim();
  if (!trimmed) return 0;
  return trimmed.split(/\s+/).filter(Boolean).length;
}

export function areSpellingEquivalent(wordA, wordB) {
  const a = normalizeWord(wordA);
  const b = normalizeWord(wordB);
  if (!a || !b) return false;
  if (a === b) return true;
  return UK_US_MAP.get(a) === b;
}

export function computeWordDiff(referenceText, userText) {
  const expected = tokenizeText(referenceText);
  const actual = tokenizeText(userText);

  if (expected.length === 0) {
    return {
      tokens: [],
      matchedCount: 0,
      extraWords: actual.length,
      penalty: 0,
      effectiveScore: 0,
      totalExpected: 0,
      accuracyRatio: 0
    };
  }

  // LCS dynamic programming table for word-by-word alignment
  const m = expected.length;
  const n = actual.length;
  const dp = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));

  for (let i = m - 1; i >= 0; i--) {
    for (let j = n - 1; j >= 0; j--) {
      if (areSpellingEquivalent(expected[i], actual[j])) {
        dp[i][j] = 1 + dp[i + 1][j + 1];
      } else {
        dp[i][j] = Math.max(dp[i + 1][j], dp[i][j + 1]);
      }
    }
  }

  const tokens = [];
  let i = 0;
  let j = 0;
  let matchedCount = 0;

  while (i < m && j < n) {
    if (areSpellingEquivalent(expected[i], actual[j])) {
      tokens.push({ word: expected[i], status: 'match' });
      matchedCount += 1;
      i += 1;
      j += 1;
    } else if (dp[i + 1][j] >= dp[i][j + 1]) {
      tokens.push({ word: expected[i], status: 'missing' });
      i += 1;
    } else {
      tokens.push({ word: actual[j], status: 'extra' });
      j += 1;
    }
  }

  while (i < m) {
    tokens.push({ word: expected[i], status: 'missing' });
    i += 1;
  }
  while (j < n) {
    tokens.push({ word: actual[j], status: 'extra' });
    j += 1;
  }

  const extraWords = Math.max(0, actual.length - expected.length);
  const penalty = Number((extraWords * 0.25).toFixed(2));
  const effectiveScore = Math.max(0, Number((matchedCount - penalty).toFixed(2)));
  const accuracyRatio = clampScoreValue(effectiveScore / expected.length, 0, 1);

  return {
    tokens,
    matchedCount,
    extraWords,
    penalty,
    effectiveScore,
    totalExpected: expected.length,
    accuracyRatio
  };
}

export function scoreObjectiveQuestion(question, userAnswer) {
  const code = question.taskCode;

  if (code === 'FIB-DD') {
    const selections = Array.isArray(userAnswer) ? userAnswer : [];
    const total = question.blanks.length;
    let earned = 0;
    const itemDetails = question.blanks.map((blank, idx) => {
      const chosen = String(selections[idx] || '').trim();
      const isCorrect = areSpellingEquivalent(chosen, blank.answer);
      if (isCorrect) earned += 1;
      return { index: idx, chosen, expected: blank.answer, isCorrect, explanationId: blank.explanationId };
    });
    const ratio = total > 0 ? earned / total : 0;
    return {
      rawScore: earned,
      maxScore: total,
      ratio,
      gseScore: ratioToGse(ratio),
      itemDetails,
      summaryId: `Benar ${earned} dari ${total} blank.`
    };
  }

  if (code === 'FIB-DND') {
    const placements = Array.isArray(userAnswer) ? userAnswer : [];
    const total = question.answers.length;
    let earned = 0;
    const itemDetails = question.answers.map((expected, idx) => {
      const chosen = String(placements[idx] || '').trim();
      const isCorrect = areSpellingEquivalent(chosen, expected);
      if (isCorrect) earned += 1;
      return { index: idx, chosen, expected, isCorrect };
    });
    const ratio = total > 0 ? earned / total : 0;
    return {
      rawScore: earned,
      maxScore: total,
      ratio,
      gseScore: ratioToGse(ratio),
      itemDetails,
      summaryId: `Benar ${earned} dari ${total} isian kata.`
    };
  }

  if (code === 'FIB-L') {
    const inputs = Array.isArray(userAnswer) ? userAnswer : [];
    const total = question.answers.length;
    let earned = 0;
    const itemDetails = question.answers.map((expected, idx) => {
      const typed = String(inputs[idx] || '').trim();
      const isCorrect = areSpellingEquivalent(typed, expected);
      if (isCorrect) earned += 1;
      return { index: idx, chosen: typed, expected, isCorrect };
    });
    const ratio = total > 0 ? earned / total : 0;
    return {
      rawScore: earned,
      maxScore: total,
      ratio,
      gseScore: ratioToGse(ratio),
      itemDetails,
      summaryId: `Benar ${earned} dari ${total} kata ketik.`
    };
  }

  if (code === 'RO') {
    const userOrder = Array.isArray(userAnswer) ? userAnswer : [];
    const correctOrder = question.correctOrder || [];
    const maxScore = Math.max(1, correctOrder.length - 1);

    const validPairs = new Set();
    for (let i = 0; i < correctOrder.length - 1; i++) {
      validPairs.add(`${correctOrder[i]}->${correctOrder[i + 1]}`);
    }

    // Deduplicate adjacent pairs so repeated sentence IDs never push earned above maxScore
    const seenPairs = new Set();
    let earned = 0;
    const matchedPairs = [];
    for (let i = 0; i < userOrder.length - 1; i++) {
      const pairKey = `${userOrder[i]}->${userOrder[i + 1]}`;
      if (seenPairs.has(pairKey)) continue;
      seenPairs.add(pairKey);
      const ok = validPairs.has(pairKey);
      if (ok) earned += 1;
      matchedPairs.push({ pair: pairKey, isCorrect: ok });
    }

    const ratio = clampScoreValue(earned / maxScore, 0, 1);
    return {
      rawScore: earned,
      maxScore,
      ratio,
      gseScore: ratioToGse(ratio),
      matchedPairs,
      summaryId: `Skor Adjacent Pairs: ${earned} dari ${maxScore} pasangan berurutan benar.`
    };
  }

  if (code === 'MCMA-R' || code === 'MCMA-L') {
    const selected = Array.isArray(userAnswer) ? [...new Set(userAnswer)] : [];
    const correctSet = new Set(question.correctIndices || []);
    let hits = 0;
    let falsePositives = 0;
    for (const idx of selected) {
      if (correctSet.has(idx)) hits += 1;
      else falsePositives += 1;
    }
    const maxScore = Math.max(1, correctSet.size);
    const earned = clampScoreValue(hits - falsePositives, 0, maxScore);
    const ratio = earned / maxScore;
    return {
      rawScore: earned,
      maxScore,
      hits,
      falsePositives,
      ratio,
      gseScore: ratioToGse(ratio),
      summaryId: `${hits} benar, ${falsePositives} salah (negative marking) -> skor ${earned}/${maxScore}.`
    };
  }

  if (code === 'HIW') {
    const clicked = Array.isArray(userAnswer) ? [...new Set(userAnswer)] : [];
    const targetSet = new Set(question.incorrectWordIndices || []);
    let hits = 0;
    let falsePositives = 0;
    for (const idx of clicked) {
      if (targetSet.has(idx)) hits += 1;
      else falsePositives += 1;
    }
    const maxScore = Math.max(1, targetSet.size);
    const earned = clampScoreValue(hits - falsePositives, 0, maxScore);
    const ratio = earned / maxScore;
    return {
      rawScore: earned,
      maxScore,
      hits,
      falsePositives,
      ratio,
      gseScore: ratioToGse(ratio),
      summaryId: `${hits} kata salah ditemukan, ${falsePositives} salah klik -> skor ${earned}/${maxScore}.`
    };
  }

  if (code === 'MCSA-R' || code === 'MCSA-L' || code === 'HCS' || code === 'SMW') {
    const chosen = typeof userAnswer === 'number' ? userAnswer : -1;
    const isCorrect = chosen === question.correctIndex;
    const earned = isCorrect ? 1 : 0;
    return {
      rawScore: earned,
      maxScore: 1,
      ratio: earned,
      gseScore: ratioToGse(earned),
      isCorrect,
      summaryId: isCorrect ? 'Jawaban tepat (1/1).' : 'Belum tepat (0/1).'
    };
  }

  if (code === 'WFD') {
    const text = String(userAnswer || '');
    const diff = computeWordDiff(question.audioText, text);
    // Pearson scores WFD per correct word, and the item feeds Listening and Writing heavily.
    // A linear map gave 32 GSE for 3/11 words; a convex curve keeps near-perfect answers high
    // while partial recall earns proportionally less toward the estimate.
    const ratio = Number(Math.pow(diff.accuracyRatio, WFD_CURVE_EXPONENT).toFixed(4));
    return {
      rawScore: diff.effectiveScore,
      maxScore: diff.totalExpected,
      ratio,
      gseScore: ratioToGse(ratio),
      diff,
      summaryId:
        diff.extraWords > 0
          ? `Cocok ${diff.matchedCount}/${diff.totalExpected} kata (penalti -${diff.penalty} untuk ${diff.extraWords} kata berlebih -> skor ${diff.effectiveScore}/${diff.totalExpected}).`
          : `Cocok ${diff.matchedCount} dari ${diff.totalExpected} kata.`
    };
  }

  if (code === 'ASQ') {
    const userTokens = tokenizeText(userAnswer);
    const isCorrect = (question.acceptedAnswers || []).some((ans) => {
      const ansTokens = tokenizeText(ans);
      if (ansTokens.length === 0 || userTokens.length < ansTokens.length) return false;
      for (let start = 0; start <= userTokens.length - ansTokens.length; start++) {
        let allMatch = true;
        for (let k = 0; k < ansTokens.length; k++) {
          if (!areSpellingEquivalent(userTokens[start + k], ansTokens[k])) {
            allMatch = false;
            break;
          }
        }
        if (allMatch) return true;
      }
      return false;
    });
    return {
      rawScore: isCorrect ? 1 : 0,
      maxScore: 1,
      ratio: isCorrect ? 1 : 0,
      gseScore: ratioToGse(isCorrect ? 1 : 0),
      isCorrect,
      summaryId: isCorrect ? 'Jawaban akurat (1/1).' : `Jawaban yang diharapkan: ${question.acceptedAnswers?.[0] || '-'}.`
    };
  }

  return { rawScore: 0, maxScore: 1, ratio: 0, gseScore: 10, summaryId: 'Tipe soal tidak dikenali.' };
}

function countSentencesSimple(text) {
  const cleaned = String(text || '').trim();
  if (!cleaned) return 0;
  const matches = cleaned.match(/[.!?]+(?=\s|$)/g);
  return matches ? matches.length : 1;
}

function isAllUppercaseText(text) {
  const letters = String(text || '').replace(/[^a-zA-Z]/g, '');
  if (letters.length < 4) return false;
  return letters === letters.toUpperCase();
}

function splitSentencesRaw(text) {
  return String(text || '')
    .trim()
    .split(/[.!?]+(?:\s+|$)/)
    .map((s) => s.trim())
    .filter(Boolean);
}

/*
 * Offline Spelling heuristic proxy (zero-dependency):
 * Detects common English learner typos, repeated triple letters (e.g. "coool"),
 * and vowelless long consonant tokens. Shared across WE and SST.
 */
export function evaluateSpellingHeuristic(text) {
  const rawWords = String(text || '')
    .trim()
    .split(/\s+/)
    .map((w) => w.replace(/^[^a-zA-Z]+|[^a-zA-Z]+$/g, ''))
    .filter(Boolean);

  if (rawWords.length === 0) return { ratio: 0, issues: [] };

  const issues = [];
  for (const word of rawWords) {
    const low = word.toLowerCase();
    if (!/^[a-z]+$/.test(low)) continue;
    if (COMMON_MISSPELLINGS.has(low)) {
      issues.push(word);
      continue;
    }
    if (/(.)\1\1/.test(low)) {
      issues.push(word);
      continue;
    }
    if (low.length >= 6 && !/[aeiouy]/.test(low) && word !== word.toUpperCase()) {
      issues.push(word);
    }
  }

  const ratio = issues.length === 0 ? 1 : issues.length === 1 ? 0.5 : 0;
  return { ratio, issues };
}

/*
 * Offline General Linguistic Range (GLR) heuristic proxy for Write Essay (max 6):
 * Estimates syntactic variety (subordination markers, sentence-length variance)
 * and lexical breadth (unique tokens + multi-syllable academic words >= 7 chars).
 */
export function evaluateGlrHeuristic(text, tokens) {
  if (!tokens || tokens.length === 0) return 0;
  const lower = String(text || '').toLowerCase();
  const subHits = SUBORDINATE_MARKERS.filter((m) => lower.includes(m)).length;
  const sentences = splitSentencesRaw(text);
  const lengths = sentences.map((s) => countWordsInText(s));
  let varianceScore = 0.2;
  if (lengths.length >= 4) {
    const mean = lengths.reduce((a, b) => a + b, 0) / lengths.length;
    const spread = Math.max(...lengths) - Math.min(...lengths);
    varianceScore = mean >= 10 && spread >= 6 ? 1 : spread >= 3 ? 0.65 : 0.35;
  } else if (lengths.length >= 2) {
    varianceScore = 0.45;
  }

  const uniqueRatio = new Set(tokens).size / tokens.length;
  const longWords = tokens.filter((t) => t.length >= 7).length / tokens.length;
  const subordinationScore = clampScoreValue(subHits / 4, 0, 1);
  const lexicalScore = clampScoreValue(uniqueRatio * 0.65 + longWords * 1.4, 0, 1);

  return clampScoreValue(subordinationScore * 0.4 + varianceScore * 0.3 + lexicalScore * 0.3, 0, 1);
}

function tokenSubarrayMatch(haystackTokens, needleTokens) {
  if (needleTokens.length === 0 || haystackTokens.length < needleTokens.length) return false;
  for (let start = 0; start <= haystackTokens.length - needleTokens.length; start++) {
    let ok = true;
    for (let k = 0; k < needleTokens.length; k++) {
      if (!areSpellingEquivalent(haystackTokens[start + k], needleTokens[k])) {
        ok = false;
        break;
      }
    }
    if (ok) return true;
  }
  return false;
}

export function computeKeywordCoverage(keyPoints, userText) {
  const points = Array.isArray(keyPoints) ? keyPoints.filter((kw) => tokenizeText(kw).length > 0) : [];
  // No free content credit when a question lacks defined keyPoints
  if (points.length === 0) {
    return { ratio: null, notEvaluated: true, matched: [], missed: [] };
  }

  const userTokens = tokenizeText(userText);
  const matched = [];
  const missed = [];
  for (const kw of points) {
    const kwTokens = tokenizeText(kw);
    if (tokenSubarrayMatch(userTokens, kwTokens)) {
      matched.push(kw);
    } else {
      missed.push(kw);
    }
  }
  const threshold = Math.max(1, Math.ceil(points.length * 0.75));
  return {
    ratio: clampScoreValue(matched.length / threshold, 0, 1),
    notEvaluated: false,
    matched,
    missed
  };
}

/*
 * SWT sentence-quality heuristics (zero-dependency):
 * A real one-sentence summary carries function words (articles, prepositions, conjunctions)
 * and at least one finite verb. A pile of keywords has neither, so it must not earn
 * Content/Grammar credit just because the keywords appear.
 */
const SWT_FUNCTION_WORDS = new Set([
  'a', 'an', 'the', 'of', 'to', 'in', 'on', 'at', 'by', 'for', 'with', 'from', 'into', 'over', 'under',
  'about', 'through', 'between', 'during', 'without', 'within', 'across', 'after', 'before', 'than',
  'and', 'or', 'but', 'nor', 'so', 'yet', 'as', 'if', 'that', 'which', 'who', 'whom', 'whose', 'when',
  'while', 'where', 'although', 'though', 'because', 'since', 'whereas', 'unless', 'despite', 'not',
  'this', 'these', 'those', 'their', 'its', 'it', 'they', 'them', 'his', 'her', 'our', 'we', 'such',
  'both', 'many', 'most', 'more', 'some', 'other', 'also', 'how', 'what', 'can', 'could', 'will',
  'would', 'should', 'may', 'might', 'must', 'is', 'are', 'was', 'were', 'be', 'been', 'being',
  'has', 'have', 'had', 'do', 'does', 'did'
]);

const SWT_COMMON_VERBS = new Set([
  'is', 'are', 'was', 'were', 'be', 'been', 'has', 'have', 'had', 'do', 'does', 'did', 'can', 'could',
  'will', 'would', 'should', 'may', 'might', 'must', 'shall',
  'show', 'shows', 'suggest', 'suggests', 'indicate', 'indicates', 'argue', 'argues', 'explain', 'explains',
  'help', 'helps', 'make', 'makes', 'cause', 'causes', 'lead', 'leads', 'led', 'reduce', 'reduces',
  'increase', 'increases', 'improve', 'improves', 'become', 'becomes', 'became', 'remain', 'remains',
  'require', 'requires', 'allow', 'allows', 'need', 'needs', 'provide', 'provides', 'create', 'creates',
  'depend', 'depends', 'affect', 'affects', 'face', 'faces', 'feel', 'feels', 'felt', 'find', 'finds',
  'found', 'keep', 'keeps', 'kept', 'learn', 'learns', 'grow', 'grows', 'grew', 'offer', 'offers',
  'rely', 'relies', 'risk', 'risks', 'shift', 'shifts', 'struggle', 'struggles', 'adapt', 'adapts',
  'overcome', 'overcomes', 'support', 'supports', 'enable', 'enables', 'boost', 'boosts', 'lower',
  'lowers', 'raise', 'raises', 'protect', 'protects', 'benefit', 'benefits', 'claim', 'claims',
  'believe', 'believes', 'emphasize', 'emphasizes', 'emphasise', 'emphasises', 'describe', 'describes',
  'tend', 'tends', 'seem', 'seems', 'contribute', 'contributes', 'result', 'results', 'involve',
  'involves', 'mean', 'means', 'meant', 'take', 'takes', 'took', 'give', 'gives', 'gave', 'get', 'gets',
  'got', 'use', 'uses', 'work', 'works', 'change', 'changes', 'replace', 'replaces', 'fade', 'fades',
  'develop', 'develops', 'build', 'builds', 'built', 'join', 'joins', 'blend', 'blends', 'accelerate',
  'accelerates', 'encourage', 'encourages', 'prevent', 'prevents', 'threaten', 'threatens', 'drive',
  'drives', 'drove', 'come', 'comes', 'came', 'go', 'goes', 'went', 'see', 'sees', 'saw', 'say', 'says',
  'said', 'think', 'thinks', 'thought', 'know', 'knows', 'knew', 'let', 'lets', 'put', 'puts', 'set', 'sets'
]);

const SWT_MODALS = new Set(['can', 'could', 'will', 'would', 'should', 'may', 'might', 'must', 'to', 'not', 'often', 'also']);

function hasLikelyFiniteVerb(tokens) {
  return tokens.some(
    (t, i) =>
      SWT_COMMON_VERBS.has(t) ||
      (t.length > 4 && /ed$/.test(t)) ||
      (t.length > 5 && /(?:izes|ises|ifies|ates|ens)$/.test(t)) ||
      // word right after a modal/"to" is a verb ("can pollinate", "to restore")
      (i > 0 && SWT_MODALS.has(tokens[i - 1]) && t.length > 2 && !SWT_FUNCTION_WORDS.has(t))
  );
}

// ---- SWT meaning-based Content (rewards paraphrase, not copied keywords) ----
const SWT_GENERIC_WORDS = new Set([
  'also', 'often', 'many', 'much', 'more', 'most', 'some', 'very', 'even', 'just', 'still', 'only', 'such',
  'then', 'than', 'they', 'them', 'their', 'there', 'these', 'those', 'this', 'that', 'with', 'from', 'into',
  'what', 'when', 'where', 'which', 'while', 'who', 'whom', 'whose', 'have', 'been', 'being', 'were', 'will',
  'would', 'could', 'should', 'might', 'must', 'can', 'does', 'make', 'makes', 'made', 'people', 'thing',
  'things', 'way', 'ways', 'year', 'years', 'time', 'times', 'however', 'although', 'because', 'whereas',
  'therefore', 'about', 'after', 'before', 'over', 'under', 'between', 'through', 'within', 'without'
]);

// Small groups of common academic synonyms mapped to one concept, so paraphrase is recognised
const SWT_SYNONYM_GROUPS = [
  ['move', 'moving', 'relocat', 'migrat', 'abroad', 'overseas'],
  ['excit', 'enthus', 'energ', 'eager', 'thrill'],
  ['frustr', 'homesi', 'anxie', 'stress', 'struggl', 'difficul', 'discour'],
  ['custom', 'rule', 'norm', 'etiqu', 'expect', 'tradit', 'cultur'],
  ['adapt', 'adjus', 'settl', 'cope', 'fit'],
  ['exerc', 'activ', 'physic', 'sport'],
  ['friend', 'social', 'commun', 'group', 'club', 'neighb'],
  ['cost', 'expens', 'price', 'money', 'afford', 'cheap', 'budget', 'financ'],
  ['safe', 'secur', 'danger', 'risk', 'fear', 'threat', 'harm'],
  ['health', 'wellb', 'sick', 'illn', 'diseas', 'medic'],
  ['pollu', 'emiss', 'dirty', 'contam', 'greenh', 'carbon', 'metha'],
  ['increas', 'grow', 'rise', 'risen', 'boost', 'expand', 'more'],
  ['decreas', 'declin', 'fall', 'fell', 'reduc', 'lower', 'drop', 'cut'],
  ['benef', 'advant', 'improv', 'help', 'gain'],
  ['oppos', 'resist', 'critic', 'object', 'protest'],
  ['trial', 'experim', 'test', 'pilot', 'tempor'],
  ['evide', 'data', 'resear', 'stud', 'find'],
  ['shop', 'busin', 'retail', 'store', 'trade', 'compan', 'firm'],
  ['waste', 'discard', 'throw', 'thrown', 'landf', 'loss', 'lost'],
  ['solut', 'remed', 'measur', 'answer', 'approa', 'strateg'],
  ['govern', 'counc', 'polic', 'law', 'regul', 'author', 'offici'],
  ['student', 'learn', 'pupil', 'educat', 'school', 'teach'],
  ['work', 'job', 'employ', 'staff', 'career'],
  ['food', 'meal', 'diet', 'eat', 'crop'],
  ['water', 'rain', 'flood', 'drough'],
  ['animal', 'wildl', 'speci', 'bird', 'insect', 'fish']
];

function swtStem(token) {
  let t = String(token || '').toLowerCase();
  t = t.replace(/(?:ations?|ments?|ness|ities|ity|ingly|ings?|edly|ers?|ies|ied|ed|es|ly|s)$/, '');
  return t.length > 6 ? t.slice(0, 6) : t;
}

function swtConceptKey(token) {
  const low = String(token || '').toLowerCase();
  for (let g = 0; g < SWT_SYNONYM_GROUPS.length; g++) {
    if (SWT_SYNONYM_GROUPS[g].some((root) => low.startsWith(root))) return `#${g}`;
  }
  return swtStem(low);
}

function swtContentConcepts(text) {
  const out = new Set();
  for (const t of tokenizeText(text)) {
    if (t.length < 4 || SWT_FUNCTION_WORDS.has(t) || SWT_GENERIC_WORDS.has(t) || /^\d+$/.test(t)) continue;
    out.add(swtConceptKey(t));
  }
  return out;
}

function splitSwtIdeas(prompt) {
  const paras = String(prompt || '')
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean);
  if (paras.length >= 2) return paras;
  const sentences = splitSentencesRaw(prompt);
  if (sentences.length < 3) return [String(prompt || '')];
  const size = Math.ceil(sentences.length / 3);
  return [0, 1, 2].map((i) => sentences.slice(i * size, (i + 1) * size).join('. ')).filter(Boolean);
}

/*
 * Content for SWT: each source paragraph is one main idea. An idea counts as covered when the
 * summary shares enough meaning-bearing concepts (stems + small synonym groups) with it, so a
 * correct paraphrase scores as well as a summary that copies the passage's words.
 */
export function computeSwtIdeaCoverage(question, summaryText) {
  const ideas = splitSwtIdeas(question.prompt);
  const summary = swtContentConcepts(summaryText);
  const ideaConcepts = ideas.map((para) => swtContentConcepts(para));
  const perIdea = ideaConcepts.map((concepts, idx) => {
    // Only concepts that belong to this paragraph alone show that its idea was conveyed
    const distinctive = [...concepts].filter((c) => ideaConcepts.every((other, j) => j === idx || !other.has(c)));
    let overlap = 0;
    for (const c of distinctive) if (summary.has(c)) overlap += 1;
    const needed = Math.max(2, Math.min(3, Math.ceil(distinctive.length * 0.08)));
    return clampScoreValue(overlap / needed, 0, 1);
  });
  const ideaRatio = perIdea.length ? perIdea.reduce((a, b) => a + b, 0) / perIdea.length : 0;
  // Topic anchor: share of the item's key points whose concept appears in the summary
  const keyPoints = (question.keyPoints || []).filter((kw) => tokenizeText(kw).length > 0);
  const anchorHits = keyPoints.filter((kw) => [...swtContentConcepts(kw)].some((c) => summary.has(c))).length;
  const topicAnchor = keyPoints.length ? anchorHits / keyPoints.length : 1;
  // A summary that shares no key concept with the passage is off topic, however fluent it is
  const ratio = topicAnchor === 0 ? Math.min(0.1, ideaRatio) : clampScoreValue(ideaRatio * 0.8 + topicAnchor * 0.2, 0, 1);
  return { ratio, ideaRatio, topicAnchor, perIdea, ideasCovered: perIdea.filter((v) => v >= 0.99).length, ideasTotal: perIdea.length };
}

function findOverusedWords(tokens) {
  const counts = new Map();
  for (const t of tokens) {
    if (['a', 'an', 'the', 'of', 'to', 'in'].includes(t)) continue;
    counts.set(t, (counts.get(t) || 0) + 1);
  }
  const limit = Math.max(3, Math.ceil(tokens.length * 0.12));
  return [...counts.entries()].filter(([w, n]) => n > limit || (n >= 3 && !SWT_FUNCTION_WORDS.has(w))).map(([w]) => w);
}

function makeTraitEntry(
  key,
  label,
  ratio,
  max,
  { counted = true, notEvaluated = false, customDisplay = null, note = null } = {}
) {
  if (notEvaluated || ratio === null || ratio === undefined) {
    return {
      key,
      label,
      score: null,
      max,
      ratio: null,
      counted: false,
      notEvaluated: true,
      display: customDisplay || 'Tidak dinilai',
      note
    };
  }
  const safeRatio = clampScoreValue(ratio, 0, 1);
  const score = max ? Math.round(safeRatio * max) : null;
  const display = customDisplay || (max ? `${score}/${max}` : `${Math.round(safeRatio * 100)}%`);
  return {
    key,
    label,
    score,
    max,
    ratio: safeRatio,
    counted,
    notEvaluated: false,
    display,
    note
  };
}

function aggregateWeightedTraits(traitEntries) {
  let num = 0;
  let den = 0;
  for (const tr of traitEntries) {
    if (!tr.counted || tr.notEvaluated || typeof tr.ratio !== 'number' || !(tr.max > 0)) continue;
    num += tr.ratio * tr.max;
    den += tr.max;
  }
  return den > 0 ? clampScoreValue(num / den, 0, 1) : 0;
}

function traitPctMap(traitEntries) {
  const out = {};
  for (const tr of traitEntries) {
    out[tr.key] = tr.notEvaluated || tr.ratio === null ? null : Math.round(tr.ratio * 100);
  }
  return out;
}

export function scoreWritingQuestion(question, userText) {
  const text = String(userText || '').trim();
  const wordCount = countWordsInText(text);
  const sentenceCount = countSentencesSimple(text);
  const allCaps = isAllUppercaseText(text);
  const tokens = tokenizeText(text);
  const uniqueRatio = tokens.length > 0 ? new Set(tokens).size / tokens.length : 0;
  const lower = text.toLowerCase();
  const connectorHits = ACADEMIC_CONNECTORS.filter((c) => lower.includes(c)).length;
  const coverage = computeKeywordCoverage(question.keyPoints, text);
  const warnings = [];
  const maxima = TRAIT_MAXIMA[question.taskCode];

  if (question.taskCode === 'SWT') {
    if (!text) {
      const zeroTraits = [
        makeTraitEntry('content', 'Content', 0, maxima.content),
        makeTraitEntry('form', 'Form', 0, maxima.form),
        makeTraitEntry('grammar', 'Grammar', 0, maxima.grammar),
        makeTraitEntry('vocabulary', 'Vocabulary', 0, maxima.vocabulary)
      ];
      return {
        wordCount: 0,
        sentenceCount: 0,
        ratio: 0,
        gseScore: 10,
        traitScores: zeroTraits,
        traits: traitPctMap(zeroTraits),
        warnings: ['Kotak jawaban masih kosong.'],
        coverage
      };
    }

    // Sentence-quality signals: finite verb, share of function words, keyword stuffing, repetition
    const hasVerb = hasLikelyFiniteVerb(tokens);
    const functionWordRatio = tokens.length > 0 ? tokens.filter((t) => SWT_FUNCTION_WORDS.has(t)).length / tokens.length : 0;
    const matchedKeyTokens = new Set((coverage.matched || []).flatMap((kw) => tokenizeText(kw)));
    const keywordDensity =
      tokens.length > 0 ? tokens.filter((t) => [...matchedKeyTokens].some((k) => areSpellingEquivalent(t, k))).length / tokens.length : 0;
    const overusedWords = findOverusedWords(tokens);
    const looksLikeKeywordList = functionWordRatio < 0.06 || (!hasVerb && (functionWordRatio < 0.15 || keywordDensity > 0.35));

    let formRatio = 1;
    if (allCaps) {
      formRatio = 0;
      warnings.push('Jebakan Skor 0: Seluruh teks ditulis huruf kapital (ALL CAPS).');
    } else if (wordCount < 5 || wordCount > 75) {
      formRatio = 0;
      warnings.push(`Jebakan Skor 0: Jumlah kata ${wordCount} berada di luar batas wajib 5-75 kata.`);
    } else if (sentenceCount !== 1) {
      formRatio = 0;
      warnings.push(`Jebakan Skor 0: Terdeteksi ${sentenceCount} kalimat. SWT wajib tepat SATU kalimat utuh.`);
    } else if (looksLikeKeywordList) {
      formRatio = 0;
      warnings.push(
        'Jebakan Skor 0: Jawaban terbaca seperti daftar kata kunci, bukan satu kalimat utuh (tidak ada kata kerja/kata penghubung yang cukup).'
      );
    } else if (!/[.]$/.test(text)) {
      formRatio = 0.6;
      warnings.push('Akhiri kalimat ringkasan dengan satu tanda titik (.).');
    }

    if (wordCount >= 5 && wordCount < 25) {
      warnings.push('Ringkasan agak terlalu pendek; target nyaman 35-65 kata agar cakupan ide kuat.');
    }

    // Content = how many of the passage's main ideas (one per paragraph) the summary conveys,
    // judged by meaning (stems + synonym groups), so paraphrase is not penalised
    const ideaCoverage = computeSwtIdeaCoverage(question, text);
    const ideaSignals = ideaCoverage.perIdea.map((signal, i) => ({ paragraph: i + 1, detected: signal >= 0.99 }));
    let rawContentRatio = coverage.notEvaluated ? null : ideaCoverage.ratio;
    if (rawContentRatio !== null) {
      if (ideaCoverage.ideasCovered < ideaCoverage.ideasTotal) {
        // Don't round up to full credit when the same heuristic still flags gaps.
        rawContentRatio = Math.min(rawContentRatio, (maxima.content - 1) / maxima.content);
      }
      if (keywordDensity > 0.4 || (!hasVerb && functionWordRatio < 0.2)) {
        rawContentRatio = Math.min(rawContentRatio, 0.5);
      }
    }

    const startsCapital = /^[A-Z]/.test(text) ? 0.5 : 0.1;
    let grammarRatio = clampScoreValue(startsCapital + (connectorHits > 0 ? 0.45 : 0.2), 0, 1);
    // The verb list is a heuristic, so a missing verb only costs Grammar when the sentence also
    // lacks the function words of normal prose; otherwise a correct sentence is never flagged
    if (!hasVerb && functionWordRatio < 0.2) {
      grammarRatio = 0;
      warnings.push('Grammar: tidak terdeteksi kata kerja utama, jadi belum terbaca sebagai kalimat lengkap.');
    } else if (functionWordRatio < 0.12) {
      grammarRatio = Math.min(grammarRatio, 0.5);
    }

    let vocabRatio = clampScoreValue(uniqueRatio * 0.9 + (connectorHits >= 2 ? 0.2 : 0.05), 0, 1);
    if (overusedWords.length > 0) {
      vocabRatio = clampScoreValue(vocabRatio - 0.3 * overusedWords.length, 0, 1);
      warnings.push(`Vocabulary: kata diulang berlebihan (${overusedWords.join(', ')}). Pakai sinonim atau parafrase.`);
    }

    if (formRatio === 0) {
      // Form 0 zeroes the whole item, so every trait shows 0 and the panel matches the total
      const formNote = 'Jadi 0 karena Form 0';
      const gatedTraits = [
        makeTraitEntry('content', 'Content', 0, maxima.content, { note: formNote }),
        makeTraitEntry('form', 'Form', 0, maxima.form),
        makeTraitEntry('grammar', 'Grammar', 0, maxima.grammar, { note: formNote }),
        makeTraitEntry('vocabulary', 'Vocabulary', 0, maxima.vocabulary, { note: formNote })
      ];
      return {
        wordCount,
        sentenceCount,
        ratio: 0,
        gseScore: 10,
        formGateTriggered: true,
        traitScores: gatedTraits,
        traits: { content: 0, form: 0, grammar: 0, vocabulary: 0 },
        warnings,
        coverage
      };
    }

    if (!coverage.notEvaluated && rawContentRatio < 0.15) {
      warnings.push(
        'Content Gate: Ringkasan belum menjawab kata kunci bacaan (<15%). Trait lain ditampilkan sebagai referensi namun tidak dihitung.'
      );
      const gateNote = 'Jadi 0 karena Content di bawah ambang';
      const gatedTraits = [
        makeTraitEntry('content', 'Content', rawContentRatio, maxima.content),
        makeTraitEntry('form', 'Form', 0, maxima.form, { note: gateNote }),
        makeTraitEntry('grammar', 'Grammar', 0, maxima.grammar, { note: gateNote }),
        makeTraitEntry('vocabulary', 'Vocabulary', 0, maxima.vocabulary, { note: gateNote })
      ];
      return {
        wordCount,
        sentenceCount,
        ratio: 0,
        gseScore: 10,
        contentGateTriggered: true,
        traitScores: gatedTraits,
        traits: traitPctMap(gatedTraits),
        warnings,
        coverage
      };
    }

    const lowConfidence = Boolean(coverage.notEvaluated);
    if (lowConfidence) {
      warnings.push('Soal ini tidak memiliki keyPoints; Content tidak dinilai (estimasi kepercayaan rendah).');
    }

    const traitScores = [
      makeTraitEntry('content', 'Content', rawContentRatio, maxima.content, {
        counted: !lowConfidence,
        notEvaluated: lowConfidence
      }),
      makeTraitEntry('form', 'Form', formRatio, maxima.form),
      makeTraitEntry('grammar', 'Grammar', grammarRatio, maxima.grammar),
      makeTraitEntry('vocabulary', 'Vocabulary', vocabRatio, maxima.vocabulary)
    ];

    const overallRatio = aggregateWeightedTraits(traitScores);
    return {
      wordCount,
      sentenceCount,
      ratio: overallRatio,
      gseScore: ratioToGse(overallRatio),
      lowConfidence,
      swtIdeaSignals: lowConfidence ? [] : ideaSignals,
      traitScores,
      traits: traitPctMap(traitScores),
      warnings,
      coverage
    };
  }

  if (question.taskCode === 'SST') {
    if (!text) {
      const zeroTraits = [
        makeTraitEntry('content', 'Content', 0, maxima.content),
        makeTraitEntry('form', 'Form', 0, maxima.form),
        makeTraitEntry('grammar', 'Grammar', 0, maxima.grammar),
        makeTraitEntry('vocabulary', 'Vocabulary', 0, maxima.vocabulary),
        makeTraitEntry('spelling', 'Spelling', 0, maxima.spelling)
      ];
      return {
        wordCount: 0,
        sentenceCount: 0,
        ratio: 0,
        gseScore: 10,
        traitScores: zeroTraits,
        traits: traitPctMap(zeroTraits),
        warnings: ['Kotak jawaban masih kosong.'],
        coverage
      };
    }

    let formRatio = 1;
    if (allCaps || wordCount < 40 || wordCount > 100) {
      formRatio = 0;
      warnings.push(
        allCaps
          ? 'Jebakan Skor 0: Jangan menulis memakai ALL CAPS.'
          : `Jebakan Skor 0: Jumlah kata ${wordCount} terlalu jauh dari syarat 50-70 kata (wajib 40-100 kata).`
      );
    } else if (wordCount < 50 || wordCount > 70) {
      formRatio = 0.5;
      warnings.push(`Jumlah kata ${wordCount} di luar rentang ideal 50-70 kata (poin Form terpotong 1/2).`);
    }

    const rawContentRatio = coverage.notEvaluated ? null : coverage.ratio;
    const grammarRatio = clampScoreValue(0.35 + (sentenceCount >= 2 ? 0.35 : 0.15) + Math.min(0.3, connectorHits * 0.12), 0, 1);
    const vocabRatio = clampScoreValue(uniqueRatio * 0.95, 0, 1);
    const spellingEval = evaluateSpellingHeuristic(text);
    const spellingRatio = spellingEval.ratio;
    if (spellingEval.issues.length > 0) {
      warnings.push(`Periksa kemungkinan salah eja: ${spellingEval.issues.slice(0, 4).join(', ')}.`);
    }

    if (formRatio === 0) {
      const gatedTraits = [
        makeTraitEntry('content', 'Content', rawContentRatio, maxima.content, {
          counted: false,
          notEvaluated: coverage.notEvaluated
        }),
        makeTraitEntry('form', 'Form', 0, maxima.form),
        makeTraitEntry('grammar', 'Grammar', grammarRatio, maxima.grammar, { counted: false }),
        makeTraitEntry('vocabulary', 'Vocabulary', vocabRatio, maxima.vocabulary, { counted: false }),
        makeTraitEntry('spelling', 'Spelling', spellingRatio, maxima.spelling, { counted: false })
      ];
      return {
        wordCount,
        sentenceCount,
        ratio: 0,
        gseScore: 10,
        formGateTriggered: true,
        traitScores: gatedTraits,
        traits: { content: 0, form: 0, grammar: 0, vocabulary: 0, spelling: 0 },
        warnings,
        coverage
      };
    }

    if (!coverage.notEvaluated && rawContentRatio < 0.15) {
      warnings.push(
        'Content Gate: Ringkasan belum mencakup topik/kata kunci audio (<15%). Trait lain ditampilkan sebagai umpan balik namun tidak dihitung.'
      );
      const gatedTraits = [
        makeTraitEntry('content', 'Content', rawContentRatio, maxima.content),
        makeTraitEntry('form', 'Form', formRatio, maxima.form, { counted: false }),
        makeTraitEntry('grammar', 'Grammar', grammarRatio, maxima.grammar, { counted: false }),
        makeTraitEntry('vocabulary', 'Vocabulary', vocabRatio, maxima.vocabulary, { counted: false }),
        makeTraitEntry('spelling', 'Spelling', spellingRatio, maxima.spelling, { counted: false })
      ];
      return {
        wordCount,
        sentenceCount,
        ratio: 0,
        gseScore: 10,
        contentGateTriggered: true,
        traitScores: gatedTraits,
        traits: traitPctMap(gatedTraits),
        warnings,
        coverage
      };
    }

    const lowConfidence = Boolean(coverage.notEvaluated);
    if (lowConfidence) {
      warnings.push('Soal ini tidak memiliki keyPoints; Content tidak dinilai (estimasi kepercayaan rendah).');
    }

    const traitScores = [
      makeTraitEntry('content', 'Content', rawContentRatio, maxima.content, {
        counted: !lowConfidence,
        notEvaluated: lowConfidence
      }),
      makeTraitEntry('form', 'Form', formRatio, maxima.form),
      makeTraitEntry('grammar', 'Grammar', grammarRatio, maxima.grammar),
      makeTraitEntry('vocabulary', 'Vocabulary', vocabRatio, maxima.vocabulary),
      makeTraitEntry('spelling', 'Spelling', spellingRatio, maxima.spelling)
    ];

    const overallRatio = aggregateWeightedTraits(traitScores);
    return {
      wordCount,
      sentenceCount,
      ratio: overallRatio,
      gseScore: ratioToGse(overallRatio),
      lowConfidence,
      traitScores,
      traits: traitPctMap(traitScores),
      warnings,
      coverage
    };
  }

  // Write Essay (WE) with all 7 official Pearson traits
  if (!text) {
    const zeroTraits = [
      makeTraitEntry('content', 'Content', 0, maxima.content),
      makeTraitEntry('form', 'Form', 0, maxima.form),
      makeTraitEntry('dsc', 'Development, Structure & Coherence', 0, maxima.dsc),
      makeTraitEntry('grammar', 'Grammar', 0, maxima.grammar),
      makeTraitEntry('glr', 'General Linguistic Range', 0, maxima.glr),
      makeTraitEntry('vocabulary', 'Vocabulary Range', 0, maxima.vocabulary),
      makeTraitEntry('spelling', 'Spelling', 0, maxima.spelling)
    ];
    return {
      wordCount: 0,
      sentenceCount: 0,
      ratio: 0,
      gseScore: 10,
      traitScores: zeroTraits,
      traits: traitPctMap(zeroTraits),
      warnings: ['Esai masih kosong.'],
      coverage
    };
  }

  const paragraphs = text
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean);

  let formRatio = 1;
  if (allCaps || wordCount < 120 || wordCount > 380) {
    formRatio = 0;
    warnings.push(
      allCaps
        ? 'Jebakan Skor 0: Jangan menulis esai dalam huruf kapital semua.'
        : `Jebakan Skor 0: Jumlah kata ${wordCount} berada di luar batas minimal/maksimal (120-380 kata).`
    );
  } else if (wordCount < 200 || wordCount > 300) {
    formRatio = 0.5;
    warnings.push(`Jumlah kata ${wordCount} di luar rentang ideal 200-300 kata (poin Form terpotong 1/2).`);
  }

  if (paragraphs.length < 3) {
    warnings.push(`Baru terdeteksi ${paragraphs.length} paragraf. Bagi menjadi 3-4 paragraf (Intro, Isi 1, Isi 2, Kesimpulan).`);
  }

  const rawContentRatio = coverage.notEvaluated ? null : coverage.ratio;
  const dscRatio = clampScoreValue(
    (paragraphs.length >= 4 ? 0.55 : paragraphs.length >= 3 ? 0.4 : 0.2) + Math.min(0.45, connectorHits * 0.12),
    0,
    1
  );
  const grammarRatio = clampScoreValue(0.4 + (sentenceCount >= 8 ? 0.35 : 0.15) + (/[.]$/.test(text) ? 0.2 : 0), 0, 1);
  const glrRatio = evaluateGlrHeuristic(text, tokens);
  const vocabRatio = clampScoreValue(uniqueRatio * 1.15, 0, 1);
  const spellingEval = evaluateSpellingHeuristic(text);
  const spellingRatio = spellingEval.ratio;
  if (spellingEval.issues.length > 0) {
    warnings.push(`Periksa kemungkinan salah eja: ${spellingEval.issues.slice(0, 4).join(', ')}.`);
  }

  if (formRatio === 0) {
    const gatedTraits = [
      makeTraitEntry('content', 'Content', rawContentRatio, maxima.content, {
        counted: false,
        notEvaluated: coverage.notEvaluated
      }),
      makeTraitEntry('form', 'Form', 0, maxima.form),
      makeTraitEntry('dsc', 'Development, Structure & Coherence', dscRatio, maxima.dsc, { counted: false }),
      makeTraitEntry('grammar', 'Grammar', grammarRatio, maxima.grammar, { counted: false }),
      makeTraitEntry('glr', 'General Linguistic Range', glrRatio, maxima.glr, { counted: false }),
      makeTraitEntry('vocabulary', 'Vocabulary Range', vocabRatio, maxima.vocabulary, { counted: false }),
      makeTraitEntry('spelling', 'Spelling', spellingRatio, maxima.spelling, { counted: false })
    ];
    return {
      wordCount,
      sentenceCount,
      paragraphCount: paragraphs.length,
      ratio: 0,
      gseScore: 10,
      formGateTriggered: true,
      traitScores: gatedTraits,
      traits: { content: 0, form: 0, dsc: 0, grammar: 0, glr: 0, vocabulary: 0, spelling: 0 },
      warnings,
      coverage
    };
  }

  if (!coverage.notEvaluated && rawContentRatio < 0.15) {
    warnings.push(
      'Content Gate: Esai belum menjawab topik/kata kunci prompt (<15%). Trait lain ditampilkan sebagai umpan balik namun tidak dihitung.'
    );
    const gatedTraits = [
      makeTraitEntry('content', 'Content', rawContentRatio, maxima.content),
      makeTraitEntry('form', 'Form', formRatio, maxima.form, { counted: false }),
      makeTraitEntry('dsc', 'Development, Structure & Coherence', dscRatio, maxima.dsc, { counted: false }),
      makeTraitEntry('grammar', 'Grammar', grammarRatio, maxima.grammar, { counted: false }),
      makeTraitEntry('glr', 'General Linguistic Range', glrRatio, maxima.glr, { counted: false }),
      makeTraitEntry('vocabulary', 'Vocabulary Range', vocabRatio, maxima.vocabulary, { counted: false }),
      makeTraitEntry('spelling', 'Spelling', spellingRatio, maxima.spelling, { counted: false })
    ];
    return {
      wordCount,
      sentenceCount,
      paragraphCount: paragraphs.length,
      ratio: 0,
      gseScore: 10,
      contentGateTriggered: true,
      traitScores: gatedTraits,
      traits: traitPctMap(gatedTraits),
      warnings,
      coverage
    };
  }

  const lowConfidence = Boolean(coverage.notEvaluated);
  if (lowConfidence) {
    warnings.push('Soal ini tidak memiliki keyPoints; Content tidak dinilai (estimasi kepercayaan rendah).');
  }

  const traitScores = [
    makeTraitEntry('content', 'Content', rawContentRatio, maxima.content, {
      counted: !lowConfidence,
      notEvaluated: lowConfidence
    }),
    makeTraitEntry('form', 'Form', formRatio, maxima.form),
    makeTraitEntry('dsc', 'Development, Structure & Coherence', dscRatio, maxima.dsc),
    makeTraitEntry('grammar', 'Grammar', grammarRatio, maxima.grammar),
    makeTraitEntry('glr', 'General Linguistic Range', glrRatio, maxima.glr),
    makeTraitEntry('vocabulary', 'Vocabulary Range', vocabRatio, maxima.vocabulary),
    makeTraitEntry('spelling', 'Spelling', spellingRatio, maxima.spelling)
  ];

  const overallRatio = aggregateWeightedTraits(traitScores);
  return {
    wordCount,
    sentenceCount,
    paragraphCount: paragraphs.length,
    ratio: overallRatio,
    gseScore: ratioToGse(overallRatio),
    lowConfidence,
    traitScores,
    traits: traitPctMap(traitScores),
    warnings,
    coverage
  };
}

/* ---------------- Speaking: Pearson-style Oral Fluency & Pronunciation bands ---------------- */
// Band labels from Pearson's PTE Academic Score Guide (0-5 trait scales)
const FLUENCY_BAND_LABELS = ['Disfluent', 'Limited', 'Intermediate', 'Good', 'Advanced', 'Highly proficient'];
const PRONUNCIATION_BAND_LABELS = ['Non-English', 'Intrusive', 'Intermediate', 'Good', 'Advanced', 'Highly proficient'];
const FILLER_PATTERN = /^(?:u+h*m*|e+r+m*|e{2,}|a+h+|e+h+|h+m+|m{2,}|erm|umm+)$/;

// Hesitation markers the recognizer returned: fillers ("um", "eee"), repeated words and restarted phrases
export function analyzeFluencyMarkers(transcript) {
  const tokens = tokenizeText(transcript);
  let fillers = 0;
  let repetitions = 0;
  const words = [];
  for (const t of tokens) {
    if (FILLER_PATTERN.test(t)) fillers += 1;
    else words.push(t);
  }
  for (let i = 1; i < words.length; i++) {
    if (words[i] === words[i - 1] && !['very', 'had', 'that'].includes(words[i])) repetitions += 1;
    // restarted two-word phrase: "in the in the"
    if (i >= 3 && words[i] === words[i - 2] && words[i - 1] === words[i - 3]) repetitions += 1;
  }
  return { fillers, repetitions, wordCount: words.length };
}

/*
 * Oral Fluency band 0-5 following Pearson's descriptors: hesitations, repetitions and false starts,
 * long pauses, and an even, acceptable speaking speed. words = null when there is audio but no
 * transcript, so speed and hesitations cannot be judged and only timing is used.
 */
export function rateOralFluencyBand({ words, durationSec, pauseCount = 0, longestPauseMs = 0, fillers = 0, repetitions = 0 }) {
  const reasons = [];
  let band = 5;
  const hesitations = fillers + repetitions;
  if (hesitations > 0) {
    band -= Math.min(2, hesitations * 0.5);
    reasons.push(`${fillers} kata pengisi, ${repetitions} pengulangan`);
  }
  if (pauseCount > 0) {
    band -= Math.min(2, pauseCount * 0.5);
    reasons.push(`${pauseCount} jeda panjang`);
  }
  if (longestPauseMs >= 3000) {
    band -= 1;
    reasons.push('diam 3 detik (di ujian asli mic tertutup)');
  }
  let wpm = null;
  if (typeof words === 'number' && durationSec > 0) {
    wpm = Math.round((words / durationSec) * 60);
    if (wpm < 60) {
      band = Math.min(band, 1);
      reasons.push(`sangat lambat (~${wpm} kata/menit)`);
    } else if (wpm < 90) {
      band -= 1.5;
      reasons.push(`lambat (~${wpm} kata/menit)`);
    } else if (wpm < 110) {
      band -= 0.5;
    } else if (wpm > 200) {
      band -= 1;
      reasons.push(`terlalu cepat (~${wpm} kata/menit)`);
    } else if (wpm > 175) {
      band -= 0.5;
    }
  }
  const finalBand = clampScoreValue(Math.round(band), 0, 5);
  return { band: finalBand, label: FLUENCY_BAND_LABELS[finalBand], wpm, reasons };
}

/*
 * Pronunciation band without an AI key. A browser cannot judge individual sounds, so this only uses
 * how confidently the browser's recognizer understood the speech, capped at 4 (Advanced): band 5
 * needs real phoneme analysis. Returns null when the recognizer gave no confidence data.
 */
export function ratePronunciationFromConfidence(avgConfidence) {
  const conf = Number(avgConfidence);
  if (avgConfidence === null || avgConfidence === undefined || !Number.isFinite(conf) || conf <= 0) return null;
  const band = conf >= 0.92 ? 4 : conf >= 0.85 ? 3 : conf >= 0.7 ? 2 : conf >= 0.5 ? 1 : 0;
  return { band, label: PRONUNCIATION_BAND_LABELS[band] };
}

// Maps AI pronunciation-assessment scores (0-100) to Pearson-style 0-5 bands
export function bandsFromAiAssessment(ai) {
  if (!ai || typeof ai.accuracy !== 'number') return null;
  const prosody = typeof ai.prosody === 'number' ? ai.prosody : null;
  const fluency = typeof ai.fluency === 'number' ? ai.fluency : null;
  const pronPct = prosody !== null ? ai.accuracy * 0.7 + prosody * 0.3 : ai.accuracy;
  const fluencyParts = [fluency, prosody].filter((v) => v !== null);
  const fluPct = fluencyParts.length ? fluencyParts.reduce((a, b) => a + b, 0) / fluencyParts.length : null;
  const toBand = (pct) => clampScoreValue(Math.round((pct / 100) * 5), 0, 5);
  return {
    pronunciation: { band: toBand(pronPct), label: PRONUNCIATION_BAND_LABELS[toBand(pronPct)] },
    fluency: fluPct === null ? null : { band: toBand(fluPct), label: FLUENCY_BAND_LABELS[toBand(fluPct)] }
  };
}

function normalizeSelfCheckRatio(rawVal) {
  if (typeof rawVal !== 'number' || !Number.isFinite(rawVal)) return null;
  if (rawVal <= 5) return clampScoreValue(rawVal / 5, 0, 1);
  return clampScoreValue(rawVal / 100, 0, 1);
}

export function scoreSpeakingQuestion(question, payload) {
  const {
    transcript = '',
    durationSec = 0,
    pauseCount = 0,
    longestPauseMs = 0,
    activeSpeechMs = 0,
    avgConfidence = 0.78,
    selfCheckScore = null,
    audioCaptured = true,
    aiPronunciation = null,
    aiError = null
  } = payload || {};

  if (question.taskCode === 'PI') {
    return {
      isScored: false,
      ratio: null,
      gseScore: null,
      traitScores: [],
      traits: null,
      summaryId:
        durationSec >= 10
          ? `Rekaman ${Math.round(durationSec)} detik selesai. Personal Introduction tidak masuk skor, siap lanjut.`
          : 'Rekaman selesai (usahakan minimal 15-25 detik saat tes asli).'
    };
  }

  if (question.taskCode === 'ASQ') {
    const obj = scoreObjectiveQuestion(question, transcript);
    const ts = [makeTraitEntry('accuracy', 'Accuracy', obj.ratio, 1)];
    return {
      isScored: true,
      ratio: obj.ratio,
      gseScore: obj.gseScore,
      traitScores: ts,
      traits: { accuracy: Math.round(obj.ratio * 100) },
      summaryId: obj.summaryId
    };
  }

  const selfRatio = normalizeSelfCheckRatio(selfCheckScore);
  const spokenWords = countWordsInText(transcript);
  const maximaEarly = TRAIT_MAXIMA[question.taskCode] || { content: 6, pronunciation: 5, oralFluency: 5 };

  // Self-Check is a personal note only: with no speech captured it never becomes a score or feeds the estimate
  if (selfRatio !== null && spokenWords === 0 && activeSpeechMs < 800) {
    const selfNote = 'Tidak dinilai (belum ada rekaman suara)';
    const noteTraits = [
      makeTraitEntry('content', 'Content', null, maximaEarly.content, { notEvaluated: true, note: selfNote }),
      makeTraitEntry('pronunciation', 'Pronunciation', null, maximaEarly.pronunciation, { notEvaluated: true, note: selfNote }),
      makeTraitEntry('oralFluency', 'Oral Fluency', null, maximaEarly.oralFluency, { notEvaluated: true, note: selfNote })
    ];
    return {
      isScored: false,
      selfCheckOnly: true,
      selfCheckScore: Math.round(selfRatio * 5),
      ratio: null,
      gseScore: null,
      wpm: null,
      pauseCount: 0,
      traitScores: noteTraits,
      traits: traitPctMap(noteTraits),
      diff: null,
      coverage: null,
      warnings: [
        `Self-Check ${Math.round(selfRatio * 5)}/5 disimpan sebagai catatan pribadi. Skor Speaking hanya dihitung dari rekaman suara, jadi soal ini tidak masuk estimasi.`
      ],
      summaryId: `Catatan Self-Check ${Math.round(selfRatio * 5)}/5 (tidak dinilai).`
    };
  }
  const effectiveDuration = Math.max(1, Number(durationSec) || 1);
  const wpm = Math.round((spokenWords / effectiveDuration) * 60);
  const markers = analyzeFluencyMarkers(transcript);
  const aiBands = bandsFromAiAssessment(aiPronunciation);

  // Oral Fluency: Pearson-style 0-5 band from hesitations, repetitions, pauses and speed
  // (strictly zero when neither speech nor time qualifies)
  let fluencyRatio = 0;
  let fluencyInfo = null;
  if (effectiveDuration >= 3 && (spokenWords > 0 || activeSpeechMs > 800)) {
    fluencyInfo = rateOralFluencyBand({
      words: spokenWords > 0 ? markers.wordCount : null,
      durationSec: effectiveDuration,
      pauseCount,
      longestPauseMs,
      fillers: markers.fillers,
      repetitions: markers.repetitions
    });
    if (aiBands && aiBands.fluency) {
      fluencyInfo = { ...fluencyInfo, band: aiBands.fluency.band, label: aiBands.fluency.label, fromAi: true };
    }
    fluencyRatio = fluencyInfo.band / 5;
  }

  const maxima = TRAIT_MAXIMA[question.taskCode] || { content: 6, pronunciation: 5, oralFluency: 5 };
  const warnings = [];
  let contentRatio = 0;
  let contentNotEvaluated = false;
  let diff = null;
  let coverage = null;

  if (question.taskCode === 'RA' || question.taskCode === 'RS') {
    const refText = question.taskCode === 'RA' ? question.prompt : question.audioText;
    if (spokenWords > 0) {
      diff = computeWordDiff(refText, transcript);
      contentRatio = diff.accuracyRatio;
    }
  } else {
    // DI, RL, SGD, RTS: pure keyword coverage without artificial length floor
    if (spokenWords > 0) {
      coverage = computeKeywordCoverage(question.keyPoints, transcript);
      if (coverage.notEvaluated) {
        contentRatio = null;
        contentNotEvaluated = true;
      } else {
        contentRatio = coverage.ratio;
      }
    }
  }

  // Typed transcript without any recording: Pronunciation & Oral Fluency cannot be judged from text,
  // so the item stays unscored (excluded from the estimate) and Content is shown as feedback only.
  if (audioCaptured === false && spokenWords > 0) {
    const typedContentDisplay =
      question.taskCode === 'RA' && diff ? `${diff.matchedCount}/${diff.totalExpected} kata` : null;
    const noAudioNote = 'Tidak dinilai (tidak ada rekaman suara)';
    const typedTraits = [
      makeTraitEntry('content', 'Content', contentNotEvaluated ? null : contentRatio, maxima.content, {
        counted: false,
        notEvaluated: contentNotEvaluated,
        customDisplay: typedContentDisplay,
        note: contentNotEvaluated ? null : 'Cek isi teks saja (tidak masuk skor)'
      }),
      makeTraitEntry('pronunciation', 'Pronunciation', null, maxima.pronunciation, { notEvaluated: true, note: noAudioNote }),
      makeTraitEntry('oralFluency', 'Oral Fluency', null, maxima.oralFluency, { notEvaluated: true, note: noAudioNote })
    ];
    const typedWarning =
      'Belum ada rekaman suara. Speaking dinilai dari suaramu, jadi jawaban yang cuma diketik tidak diberi skor dan tidak masuk estimasi. Rekam jawabanmu dulu untuk mendapat skor.';
    return {
      isScored: false,
      typedOnly: true,
      ratio: null,
      gseScore: null,
      wpm: null,
      pauseCount: 0,
      traitScores: typedTraits,
      traits: traitPctMap(typedTraits),
      diff,
      coverage,
      warnings: [typedWarning],
      summaryId: 'Transkrip diketik tanpa rekaman: tidak diberi skor Speaking.'
    };
  }

  // Pronunciation: from the AI assessment when a key is set, otherwise a capped estimate from the
  // browser recognizer's confidence. Content (word accuracy) is no longer mixed in.
  let pronunciationRatio = null;
  let pronunciationInfo = null;
  if (spokenWords > 0) {
    if (aiBands) {
      pronunciationInfo = { ...aiBands.pronunciation, fromAi: true };
    } else {
      pronunciationInfo = ratePronunciationFromConfidence(avgConfidence);
    }
    if (pronunciationInfo) pronunciationRatio = pronunciationInfo.band / 5;
  }

  // Silent / empty capture
  if (spokenWords === 0 && activeSpeechMs < 800) {
    const raContentDisplay = question.taskCode === 'RA' ? `0/${tokenizeText(question.prompt).length} kata` : null;
    const zeroTraits = [
      makeTraitEntry('content', 'Content', 0, maxima.content, { customDisplay: raContentDisplay }),
      makeTraitEntry('pronunciation', 'Pronunciation', 0, maxima.pronunciation),
      makeTraitEntry('oralFluency', 'Oral Fluency', 0, maxima.oralFluency)
    ];
    return {
      isScored: true,
      ratio: 0,
      gseScore: 10,
      wpm: 0,
      pauseCount,
      traitScores: zeroTraits,
      traits: traitPctMap(zeroTraits),
      diff,
      coverage,
      warnings: ['Tidak ada suara atau transkrip yang terdeteksi.'],
      summaryId: 'Tidak ada suara atau transkrip yang terdeteksi.'
    };
  }

  // Recorded audio present (activeSpeechMs >= 800) but browser STT produced 0 words & no self-check
  if (spokenWords === 0) {
    const audioOnlyRatio = clampScoreValue(fluencyRatio * 0.78, 0.2, 0.72);
    const partialTraits = [
      makeTraitEntry('content', 'Content', null, maxima.content, { notEvaluated: true }),
      makeTraitEntry('pronunciation', 'Pronunciation', null, maxima.pronunciation, { notEvaluated: true }),
      makeTraitEntry('oralFluency', 'Oral Fluency', fluencyRatio, maxima.oralFluency)
    ];
    return {
      isScored: true,
      sttMissing: true,
      lowConfidence: true,
      ratio: audioOnlyRatio,
      gseScore: ratioToGse(audioOnlyRatio),
      wpm: 0,
      pauseCount,
      traitScores: partialTraits,
      traits: traitPctMap(partialTraits),
      diff: null,
      coverage: null,
      warnings: [
        'Audio rekaman terdeteksi, tetapi transkrip otomatis browser kosong sehingga Content & Pronunciation tidak dinilai. Gunakan Chrome/Edge desktop online untuk transkrip otomatis, atau koreksi kotak transkrip.'
      ],
      summaryId: `Audio ${Math.round(effectiveDuration)} detik terekam tanpa transkrip teks; estimasi kelancaran sementara (${pauseCount} jeda).`
    };
  }

  const raContentDisplay =
    question.taskCode === 'RA' && diff ? `${diff.matchedCount}/${diff.totalExpected} kata` : null;

  // Content Gate for Speaking:
  // RA / RS require word-accuracy ratio >= 0.10; DI / RL / SGD / RTS require content coverage ratio >= 0.15
  const gateThreshold = question.taskCode === 'RA' || question.taskCode === 'RS' ? 0.1 : 0.15;
  if (!contentNotEvaluated && typeof contentRatio === 'number' && contentRatio < gateThreshold) {
    warnings.push(
      question.taskCode === 'RA' || question.taskCode === 'RS'
        ? 'Content Gate: Kecocokan kata dengan teks/audio soal di bawah 10%, sehingga skor item menjadi 10 GSE.'
        : 'Content Gate: Jawaban belum menjawab topik/kata kunci soal (<15%), sehingga skor item menjadi 10 GSE.'
    );
    const gatedTraits = [
      makeTraitEntry('content', 'Content', contentRatio, maxima.content, { customDisplay: raContentDisplay }),
      makeTraitEntry('pronunciation', 'Pronunciation', 0, maxima.pronunciation, { note: 'Jadi 0 karena Content di bawah ambang' }),
      makeTraitEntry('oralFluency', 'Oral Fluency', 0, maxima.oralFluency, { note: 'Jadi 0 karena Content di bawah ambang' })
    ];
    return {
      isScored: true,
      ratio: 0,
      gseScore: 10,
      wpm,
      pauseCount,
      contentGateTriggered: true,
      traitScores: gatedTraits,
      traits: traitPctMap(gatedTraits),
      diff,
      coverage,
      warnings,
      summaryId: 'Content di bawah ambang minimal; skor item 10 GSE.'
    };
  }

  if (contentNotEvaluated) {
    warnings.push('Soal ini tidak memiliki keyPoints; Content tidak dinilai (estimasi kepercayaan rendah).');
  }

  if (aiError) {
    warnings.push(`Penilaian pengucapan AI gagal (${aiError}), jadi dipakai penilaian aturan bawaan.`);
  }
  const pronNotEvaluated = pronunciationRatio === null;
  if (pronNotEvaluated) {
    warnings.push(
      'Pronunciation tidak dinilai: browser tidak memberi data keyakinan pengenal suara. Isi key AI pengucapan di Pengaturan untuk menilainya.'
    );
  } else if (!pronunciationInfo.fromAi) {
    warnings.push(
      'Pronunciation di sini perkiraan kasar dari seberapa yakin browser mengenali ucapanmu (maksimal 4/5). Untuk penilaian per bunyi, isi key AI pengucapan di Pengaturan.'
    );
  }
  if (fluencyInfo && fluencyInfo.reasons && fluencyInfo.reasons.length && !fluencyInfo.fromAi) {
    warnings.push(`Oral Fluency turun karena: ${fluencyInfo.reasons.join(', ')}.`);
  }
  const bandDisplay = (info, max) => (info ? `${info.band}/${max} (${info.label})${info.fromAi ? ' · AI' : ''}` : null);

  const traitScores = [
    makeTraitEntry('content', 'Content', contentRatio, maxima.content, {
      counted: !contentNotEvaluated,
      notEvaluated: contentNotEvaluated,
      customDisplay: raContentDisplay
    }),
    makeTraitEntry('pronunciation', 'Pronunciation', pronunciationRatio, maxima.pronunciation, {
      notEvaluated: pronNotEvaluated,
      customDisplay: bandDisplay(pronunciationInfo, maxima.pronunciation),
      note: pronNotEvaluated ? 'Tidak dinilai (tanpa data keyakinan atau key AI)' : null
    }),
    makeTraitEntry('oralFluency', 'Oral Fluency', fluencyRatio, maxima.oralFluency, {
      customDisplay: bandDisplay(fluencyInfo, maxima.oralFluency)
    })
  ];

  let overallRatio;
  if (question.taskCode === 'RA') {
    // RA Content maximum depends on prompt word count rather than a fixed integer max.
    // Approximate RA item ratio as the mean of word accuracy, Pronunciation and Fluency (those evaluated).
    const parts = [contentRatio, pronunciationRatio, fluencyRatio].filter((v) => typeof v === 'number');
    overallRatio = clampScoreValue(parts.reduce((a, b) => a + b, 0) / parts.length, 0, 1);
  } else {
    overallRatio = aggregateWeightedTraits(traitScores);
  }

  return {
    isScored: true,
    ratio: overallRatio,
    gseScore: ratioToGse(overallRatio),
    wpm,
    pauseCount,
    lowConfidence: contentNotEvaluated,
    traitScores,
    traits: traitPctMap(traitScores),
    diff,
    coverage,
    warnings,
    pronunciationSource: pronunciationInfo?.fromAi ? 'ai' : pronNotEvaluated ? 'none' : 'browser-confidence',
    summaryId:
      `Kecepatan bicara ~${wpm} kata/menit, jeda panjang: ${pauseCount}x, kata pengisi/pengulangan: ${markers.fillers + markers.repetitions}.`
  };
}

function resolveAttemptRatio(attempt) {
  if (!attempt || typeof attempt !== 'object') return null;
  // Older versions scored Self-Check alone; those saved attempts are notes, not scores
  if (String(attempt.lastSummary || '').startsWith('Dinilai berdasarkan Self-Check')) return null;
  if (typeof attempt.lastRatio === 'number' && Number.isFinite(attempt.lastRatio)) {
    return clampScoreValue(attempt.lastRatio, 0, 1);
  }
  // GSE is never below 10; a lastScore of 0 is the "not scored yet" placeholder (e.g. typed speaking practice)
  if (typeof attempt.lastScore === 'number' && Number.isFinite(attempt.lastScore) && attempt.lastScore >= 10) {
    return clampScoreValue((attempt.lastScore - 10) / 80, 0, 1);
  }
  return null;
}

export function computeIntegratedScoreReport(attemptsMap, allQuestions, blueprint = PTE_TASK_TYPES) {
  const questionById = new Map((allQuestions || []).map((q) => [q.id, q]));
  const taskByCode = new Map((blueprint || []).map((t) => [t.code, t]));

  const typeRatiosBucket = {};
  let totalAttemptedScored = 0;
  let totalAttemptedUnscored = 0;

  for (const [qId, attempt] of Object.entries(attemptsMap || {})) {
    const q = questionById.get(qId);
    if (!q) continue;
    const taskMeta = taskByCode.get(q.taskCode);
    if (!taskMeta) continue;

    if (!taskMeta.isScored) {
      totalAttemptedUnscored += 1;
      continue;
    }

    const ratio = resolveAttemptRatio(attempt);
    if (ratio === null) continue;

    totalAttemptedScored += 1;
    if (!typeRatiosBucket[q.taskCode]) typeRatiosBucket[q.taskCode] = [];
    typeRatiosBucket[q.taskCode].push(ratio);
  }

  // Group first by task type so item counts do not distort indicative Pearson task weights
  const typeAvgRatio = {};
  for (const [code, ratios] of Object.entries(typeRatiosBucket)) {
    typeAvgRatio[code] = ratios.reduce((a, b) => a + b, 0) / ratios.length;
  }

  const skillRatios = { listening: null, reading: null, speaking: null, writing: null };
  const skills = { listening: null, reading: null, speaking: null, writing: null };
  const skillEvidence = {};
  const scoredCodes = [...taskByCode.values()].filter((task) => task.isScored).map((task) => task.code);

  for (const skillKey of ['listening', 'reading', 'speaking', 'writing']) {
    let num = 0;
    let den = 0;
    let taskTypes = 0;
    const maxWeight = scoredCodes.reduce((sum, code) => sum + (TASK_WEIGHTS[code]?.[skillKey] || 0), 0);
    for (const [code, tRatio] of Object.entries(typeAvgRatio)) {
      const w = TASK_WEIGHTS[code]?.[skillKey] || 0;
      if (w <= 0) continue;
      num += tRatio * w;
      den += w;
      taskTypes += 1;
    }
    const skillCoverage = maxWeight > 0 ? den / maxWeight : 0;
    skillEvidence[skillKey] = {
      coveragePercent: Math.round(skillCoverage * 1000) / 10,
      taskTypes,
      enoughEvidence: taskTypes >= 2 && skillCoverage >= 0.7
    };
    if (den > 0) {
      skillRatios[skillKey] = clampScoreValue(num / den, 0, 1);
      skills[skillKey] = ratioToGse(skillRatios[skillKey]);
    }
  }

  // Overall uses Pearson overall task-type weights directly (never averaged across the 4 skills)
  let overallNum = 0;
  let overallDen = 0;
  for (const [code, tRatio] of Object.entries(typeAvgRatio)) {
    const w = TASK_WEIGHTS[code]?.overall || 0;
    if (w <= 0) continue;
    overallNum += tRatio * w;
    overallDen += w;
  }

  const overallRatio = overallDen > 0 ? clampScoreValue(overallNum / overallDen, 0, 1) : null;
  const overall = overallRatio !== null ? ratioToGse(overallRatio) : null;
  const coverage = Number((overallDen / 100).toFixed(4));
  const coveragePercent = Math.round(coverage * 1000) / 10;
  const isPartialEstimate = overall !== null ? coverage < 0.7 : false;
  const enoughEvidence = overall !== null && !isPartialEstimate &&
    Object.values(skillEvidence).every((evidence) => evidence.enoughEvidence);
  const cefr = overall !== null ? getCefrForScore(overall) : null;

  const skillsProfile = SKILLS_PROFILE_AREAS.map((area) => {
    let num = 0;
    let den = 0;
    let attemptedCount = 0;
    for (const code of area.taskCodes) {
      if (typeof typeAvgRatio[code] !== 'number') continue;
      attemptedCount += typeRatiosBucket[code].length;
      const w = TASK_WEIGHTS[code]?.overall || 1;
      num += typeAvgRatio[code] * w;
      den += w;
    }
    return {
      ...area,
      score: den > 0 ? ratioToGse(num / den) : null,
      attemptedCount
    };
  });

  return {
    schemaVersion: 2,
    overall,
    overallRatio,
    cefr,
    coverage,
    coveragePercent,
    isPartialEstimate,
    enoughEvidence,
    skillEvidence,
    skills,
    skillRatios,
    skillsProfile,
    totalAttempted: totalAttemptedScored,
    totalAttemptedScored,
    totalAttemptedUnscored
  };
}
