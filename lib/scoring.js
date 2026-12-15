// Pure scoring engine for all 23 PTE Academic tasks (10-90 GSE, partial credit, negative marking, word diff, fluency).

import { CEFR_BANDS, PTE_TASK_TYPES, SKILLS_PROFILE_AREAS } from '../data/exam-blueprint.js';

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

export function clampScoreValue(val, min, max) {
  return Math.max(min, Math.min(max, val));
}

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
    return { tokens: [], matchedCount: 0, totalExpected: 0, accuracyRatio: 0 };
  }

  // LCS dynamic programming table for clean word-by-word alignment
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

  const penalty = Math.max(0, actual.length - expected.length) * 0.25;
  const effective = Math.max(0, matchedCount - penalty);
  const accuracyRatio = clampScoreValue(effective / expected.length, 0, 1);

  return {
    tokens,
    matchedCount,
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
      const chosen = selections[idx] || '';
      const isCorrect = chosen === blank.answer;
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
      const chosen = placements[idx] || '';
      const isCorrect = chosen === expected;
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

    let earned = 0;
    const matchedPairs = [];
    for (let i = 0; i < userOrder.length - 1; i++) {
      const pairKey = `${userOrder[i]}->${userOrder[i + 1]}`;
      const ok = validPairs.has(pairKey);
      if (ok) earned += 1;
      matchedPairs.push({ pair: pairKey, isCorrect: ok });
    }

    const ratio = earned / maxScore;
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
    const ratio = diff.accuracyRatio;
    return {
      rawScore: diff.matchedCount,
      maxScore: diff.totalExpected,
      ratio,
      gseScore: ratioToGse(ratio),
      diff,
      summaryId: `Cocok ${diff.matchedCount} dari ${diff.totalExpected} kata.`
    };
  }

  if (code === 'ASQ') {
    const normalized = normalizeWord(String(userAnswer || '').trim());
    const fullClean = String(userAnswer || '')
      .toLowerCase()
      .replace(/[^a-z0-9\s]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
    const accepted = (question.acceptedAnswers || []).map((a) =>
      a
        .toLowerCase()
        .replace(/[^a-z0-9\s]/g, ' ')
        .replace(/\s+/g, ' ')
        .trim()
    );
    const isCorrect = accepted.some(
      (ans) => fullClean === ans || fullClean.includes(ans) || normalized === normalizeWord(ans)
    );
    return {
      rawScore: isCorrect ? 1 : 0,
      maxScore: 1,
      ratio: isCorrect ? 1 : 0,
      gseScore: ratioToGse(isCorrect ? 1 : 0),
      isCorrect,
      summaryId: isCorrect ? 'Jawaban akurat (1/1).' : `Jawaban yang diharapkan: ${question.acceptedAnswers[0]}.`
    };
  }

  return { rawScore: 0, maxScore: 1, ratio: 0, gseScore: 10, summaryId: 'Tipe soal tidak dikenali.' };
}

function countSentencesSimple(text) {
  const cleaned = String(text || '').trim();
  if (!cleaned) return 0;
  // Count sentence-ending punctuation marks followed by space/end
  const matches = cleaned.match(/[.!?]+(?=\s|$)/g);
  return matches ? matches.length : 1;
}

function isAllUppercaseText(text) {
  const letters = String(text || '').replace(/[^a-zA-Z]/g, '');
  if (letters.length < 4) return false;
  return letters === letters.toUpperCase();
}

function computeKeywordCoverage(keyPoints, userText) {
  const points = Array.isArray(keyPoints) ? keyPoints : [];
  if (points.length === 0) return { ratio: 0.7, matched: [], missed: [] };
  const normalizedText = ` ${tokenizeText(userText).join(' ')} `;
  const matched = [];
  const missed = [];
  for (const kw of points) {
    const normKw = tokenizeText(kw).join(' ');
    if (normKw && normalizedText.includes(` ${normKw} `)) {
      matched.push(kw);
    } else if (normKw && normalizedText.includes(normKw)) {
      matched.push(kw);
    } else {
      missed.push(kw);
    }
  }
  return {
    ratio: clampScoreValue(matched.length / Math.max(1, Math.ceil(points.length * 0.75)), 0, 1),
    matched,
    missed
  };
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

  if (question.taskCode === 'SWT') {
    if (!text) {
      return {
        wordCount: 0,
        sentenceCount: 0,
        gseScore: 10,
        traits: { content: 0, form: 0, grammar: 0, vocabulary: 0 },
        warnings: ['Kotak jawaban masih kosong.'],
        coverage
      };
    }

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
    } else if (!/[.]$/.test(text)) {
      formRatio = 0.6;
      warnings.push('Akhiri kalimat ringkasan dengan satu tanda titik (.).');
    }

    if (wordCount >= 5 && wordCount < 25) {
      warnings.push('Ringkasan agak terlalu pendek; target nyaman 35-65 kata agar cakupan ide kuat.');
    }

    if (formRatio === 0) {
      return {
        wordCount,
        sentenceCount,
        gseScore: 10,
        traits: { content: 0, form: 0, grammar: 0, vocabulary: 0 },
        warnings,
        coverage
      };
    }

    const contentRatio = coverage.ratio;
    const startsCapital = /^[A-Z]/.test(text) ? 0.5 : 0.1;
    const grammarRatio = clampScoreValue(startsCapital + (connectorHits > 0 ? 0.45 : 0.2), 0, 1);
    const vocabRatio = clampScoreValue(uniqueRatio * 0.9 + (connectorHits >= 2 ? 0.2 : 0.05), 0, 1);

    const overallRatio =
      contentRatio * 0.35 + formRatio * 0.25 + grammarRatio * 0.2 + vocabRatio * 0.2;

    return {
      wordCount,
      sentenceCount,
      gseScore: ratioToGse(overallRatio),
      traits: {
        content: Math.round(contentRatio * 100),
        form: Math.round(formRatio * 100),
        grammar: Math.round(grammarRatio * 100),
        vocabulary: Math.round(vocabRatio * 100)
      },
      warnings,
      coverage
    };
  }

  if (question.taskCode === 'SST') {
    if (!text) {
      return {
        wordCount: 0,
        sentenceCount: 0,
        gseScore: 10,
        traits: { content: 0, form: 0, grammar: 0, vocabulary: 0, spelling: 0 },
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
          : `Jebakan Skor 0: Jumlah kata ${wordCount} terlalu jauh dari syarat 50-70 kata.`
      );
    } else if (wordCount < 50 || wordCount > 70) {
      formRatio = 0.5;
      warnings.push(`Jumlah kata ${wordCount} di luar rentang ideal 50-70 kata (poin Form terpotong).`);
    }

    if (formRatio === 0) {
      return {
        wordCount,
        sentenceCount,
        gseScore: 10,
        traits: { content: 0, form: 0, grammar: 0, vocabulary: 0, spelling: 0 },
        warnings,
        coverage
      };
    }

    const contentRatio = coverage.ratio;
    const grammarRatio = clampScoreValue(0.35 + (sentenceCount >= 2 ? 0.35 : 0.15) + Math.min(0.3, connectorHits * 0.12), 0, 1);
    const vocabRatio = clampScoreValue(uniqueRatio * 0.95, 0, 1);
    const spellingRatio = clampScoreValue(/^[A-Z]/.test(text) && /[.!?]$/.test(text) ? 0.9 : 0.65, 0, 1);
    const overallRatio =
      contentRatio * 0.3 + formRatio * 0.25 + grammarRatio * 0.15 + vocabRatio * 0.15 + spellingRatio * 0.15;

    return {
      wordCount,
      sentenceCount,
      gseScore: ratioToGse(overallRatio),
      traits: {
        content: Math.round(contentRatio * 100),
        form: Math.round(formRatio * 100),
        grammar: Math.round(grammarRatio * 100),
        vocabulary: Math.round(vocabRatio * 100),
        spelling: Math.round(spellingRatio * 100)
      },
      warnings,
      coverage
    };
  }

  // Write Essay (WE)
  if (!text) {
    return {
      wordCount: 0,
      sentenceCount: 0,
      gseScore: 10,
      traits: { content: 0, form: 0, dsc: 0, grammar: 0, vocabulary: 0 },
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
        : `Jebakan Skor 0: Jumlah kata ${wordCount} jauh di luar batas 200-300 kata.`
    );
  } else if (wordCount < 200 || wordCount > 300) {
    formRatio = 0.55;
    warnings.push(`Jumlah kata ${wordCount} di luar rentang ideal 200-300 kata.`);
  }

  if (paragraphs.length < 3) {
    warnings.push(`Baru terdeteksi ${paragraphs.length} paragraf. Bagi menjadi 3-4 paragraf (Intro, Isi 1, Isi 2, Kesimpulan).`);
  }

  if (formRatio === 0) {
    return {
      wordCount,
      sentenceCount,
      gseScore: 10,
      traits: { content: 0, form: 0, dsc: 0, grammar: 0, vocabulary: 0 },
      warnings,
      coverage
    };
  }

  const contentRatio = coverage.ratio;
  const dscRatio = clampScoreValue(
    (paragraphs.length >= 4 ? 0.55 : paragraphs.length >= 3 ? 0.4 : 0.2) + Math.min(0.45, connectorHits * 0.12),
    0,
    1
  );
  const grammarRatio = clampScoreValue(0.4 + (sentenceCount >= 8 ? 0.35 : 0.15) + (/[.]$/.test(text) ? 0.2 : 0), 0, 1);
  const vocabRatio = clampScoreValue(uniqueRatio * 1.15, 0, 1);

  const overallRatio =
    contentRatio * 0.25 + formRatio * 0.2 + dscRatio * 0.2 + grammarRatio * 0.18 + vocabRatio * 0.17;

  return {
    wordCount,
    sentenceCount,
    paragraphCount: paragraphs.length,
    gseScore: ratioToGse(overallRatio),
    traits: {
      content: Math.round(contentRatio * 100),
      form: Math.round(formRatio * 100),
      dsc: Math.round(dscRatio * 100),
      grammar: Math.round(grammarRatio * 100),
      vocabulary: Math.round(vocabRatio * 100)
    },
    warnings,
    coverage
  };
}

export function scoreSpeakingQuestion(question, payload) {
  const {
    transcript = '',
    durationSec = 0,
    pauseCount = 0,
    longestPauseMs = 0,
    activeSpeechMs = 0,
    avgConfidence = 0.78,
    selfCheckScore = null
  } = payload || {};

  if (question.taskCode === 'PI') {
    return {
      isScored: false,
      gseScore: null,
      traits: null,
      summaryId:
        durationSec >= 10
          ? `Rekaman ${Math.round(durationSec)} detik selesai. Personal Introduction tidak masuk skor, siap lanjut.`
          : 'Rekaman selesai (usahakan minimal 15-25 detik saat tes asli).'
    };
  }

  if (question.taskCode === 'ASQ') {
    const obj = scoreObjectiveQuestion(question, transcript);
    return {
      isScored: true,
      gseScore: obj.gseScore,
      traits: { accuracy: Math.round(obj.ratio * 100) },
      summaryId: obj.summaryId
    };
  }

  const spokenWords = countWordsInText(transcript);
  const effectiveDuration = Math.max(1, Number(durationSec) || 1);
  const wpm = Math.round((spokenWords / effectiveDuration) * 60);

  // Fluency calculation from real recording timing & pauses
  let fluencyRatio = 0;
  if (effectiveDuration >= 3 && (spokenWords > 0 || activeSpeechMs > 800)) {
    const activeRatio = activeSpeechMs > 0 ? clampScoreValue(activeSpeechMs / (effectiveDuration * 1000), 0.2, 1) : 0.7;
    const pausePenalty = Math.min(0.45, pauseCount * 0.12 + (longestPauseMs > 2200 ? 0.2 : 0));
    let wpmScore = 0.75;
    if (wpm > 0) {
      if (wpm >= 105 && wpm <= 165) wpmScore = 0.95;
      else if (wpm >= 80 && wpm <= 185) wpmScore = 0.78;
      else wpmScore = 0.52;
    }
    fluencyRatio = clampScoreValue(wpmScore * 0.6 + activeRatio * 0.4 - pausePenalty, 0.1, 1);
  }

  let contentRatio = 0;
  let diff = null;
  let coverage = null;

  if (question.taskCode === 'RA' || question.taskCode === 'RS') {
    const refText = question.taskCode === 'RA' ? question.prompt : question.audioText;
    if (spokenWords > 0) {
      diff = computeWordDiff(refText, transcript);
      contentRatio = diff.accuracyRatio;
    } else if (typeof selfCheckScore === 'number') {
      contentRatio = clampScoreValue(selfCheckScore / 100, 0, 1);
    }
  } else {
    // DI, RL, SGD, RTS
    if (spokenWords > 0) {
      coverage = computeKeywordCoverage(question.keyPoints, transcript);
      const lengthFactor = clampScoreValue(spokenWords / (question.taskCode === 'SGD' ? 75 : 35), 0.2, 1);
      contentRatio = clampScoreValue(coverage.ratio * 0.7 + lengthFactor * 0.3, 0, 1);
    } else if (typeof selfCheckScore === 'number') {
      contentRatio = clampScoreValue(selfCheckScore / 100, 0, 1);
    }
  }

  if (spokenWords === 0 && typeof selfCheckScore === 'number' && fluencyRatio === 0) {
    fluencyRatio = clampScoreValue(selfCheckScore / 100, 0.1, 1);
  }

  const pronunciationRatio =
    spokenWords > 0
      ? clampScoreValue((Number(avgConfidence) || 0.75) * 0.55 + contentRatio * 0.45, 0.1, 1)
      : typeof selfCheckScore === 'number'
        ? clampScoreValue(selfCheckScore / 100, 0.1, 1)
        : 0;

  if (spokenWords === 0 && typeof selfCheckScore !== 'number' && activeSpeechMs < 800) {
    return {
      isScored: true,
      gseScore: 10,
      wpm: 0,
      pauseCount,
      traits: { content: 0, pronunciation: 0, oralFluency: 0 },
      diff,
      coverage,
      summaryId: 'Tidak ada suara atau transkrip yang terdeteksi.'
    };
  }

  const overallRatio = contentRatio * 0.4 + pronunciationRatio * 0.3 + fluencyRatio * 0.3;

  return {
    isScored: true,
    gseScore: ratioToGse(overallRatio),
    wpm,
    pauseCount,
    traits: {
      content: Math.round(contentRatio * 100),
      pronunciation: Math.round(pronunciationRatio * 100),
      oralFluency: Math.round(fluencyRatio * 100)
    },
    diff,
    coverage,
    summaryId:
      spokenWords > 0
        ? `Kecepatan bicara ~${wpm} kata/menit, jeda panjang: ${pauseCount}x.`
        : 'Dinilai berdasarkan rekaman audio & evaluasi mandiri.'
  };
}

export function computeIntegratedScoreReport(attemptsMap, allQuestions, blueprint = PTE_TASK_TYPES) {
  const questionById = new Map((allQuestions || []).map((q) => [q.id, q]));
  const taskByCode = new Map((blueprint || []).map((t) => [t.code, t]));

  const skillBuckets = {
    listening: [],
    reading: [],
    speaking: [],
    writing: []
  };

  const taskScores = {};

  for (const [qId, attempt] of Object.entries(attemptsMap || {})) {
    const q = questionById.get(qId);
    if (!q || typeof attempt?.lastScore !== 'number') continue;
    const taskMeta = taskByCode.get(q.taskCode);
    if (!taskMeta || !taskMeta.isScored) continue;

    if (!taskScores[q.taskCode]) taskScores[q.taskCode] = [];
    taskScores[q.taskCode].push(attempt.lastScore);

    for (const skill of taskMeta.skillsAssessed || []) {
      if (skillBuckets[skill]) {
        skillBuckets[skill].push(attempt.lastScore);
      }
    }
  }

  const avg = (arr) => (arr.length ? Math.round(arr.reduce((a, b) => a + b, 0) / arr.length) : null);

  const skills = {
    listening: avg(skillBuckets.listening),
    reading: avg(skillBuckets.reading),
    speaking: avg(skillBuckets.speaking),
    writing: avg(skillBuckets.writing)
  };

  const availableSkillValues = Object.values(skills).filter((v) => typeof v === 'number');
  const overall = availableSkillValues.length ? avg(availableSkillValues) : null;
  const cefr = overall !== null ? getCefrForScore(overall) : null;

  const skillsProfile = SKILLS_PROFILE_AREAS.map((area) => {
    const vals = [];
    for (const code of area.taskCodes) {
      if (taskScores[code]) vals.push(...taskScores[code]);
    }
    return {
      ...area,
      score: avg(vals),
      attemptedCount: vals.length
    };
  });

  return {
    overall,
    cefr,
    skills,
    skillsProfile,
    totalAttempted: Object.keys(attemptsMap || {}).length
  };
}
