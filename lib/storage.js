// Local persistence (localStorage), bookmarks, mistake tracking, and JSON export/import.

export const PTE_STORAGE_KEY = 'pte_academic_studio_v1';

export function computeDefaultExamDateIso(daysAhead = 30) {
  const d = new Date();
  d.setDate(d.getDate() + daysAhead);
  return d.toISOString().slice(0, 10);
}

export function createInitialAppState() {
  return {
    version: 2,
    targetScore: 40,
    whvMinScore: 24,
    examDate: computeDefaultExamDateIso(30),
    studyMode: 'fast-track',
    theme: 'light',
    audioRate: 1.0,
    audioAccent: 'auto',
    micCaptureMode: 'auto',
    examStrictMode: false,
    geminiApiKey: '',
    geminiModel: 'gemini-2.5-flash',
    azureSpeechKey: '',
    azureSpeechRegion: '',
    attempts: {},
    bookmarks: [],
    mockHistory: [],
    planDone: {},
    checklistRatings: {}
  };
}

export function loadAppState(storageObj = typeof window !== 'undefined' ? window.localStorage : null) {
  const base = createInitialAppState();
  if (!storageObj) return base;
  try {
    const raw = storageObj.getItem(PTE_STORAGE_KEY);
    if (!raw) return base;
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object') return base;
    return {
      ...base,
      ...parsed,
      version: 2,
      attempts: parsed.attempts && typeof parsed.attempts === 'object' ? parsed.attempts : {},
      bookmarks: Array.isArray(parsed.bookmarks) ? parsed.bookmarks : [],
      mockHistory: Array.isArray(parsed.mockHistory) ? parsed.mockHistory : [],
      planDone: parsed.planDone && typeof parsed.planDone === 'object' ? parsed.planDone : {},
      checklistRatings:
        parsed.checklistRatings && typeof parsed.checklistRatings === 'object' ? parsed.checklistRatings : {}
    };
  } catch {
    return base;
  }
}

export function saveAppState(state, storageObj = typeof window !== 'undefined' ? window.localStorage : null) {
  if (!storageObj) return false;
  try {
    storageObj.setItem(PTE_STORAGE_KEY, JSON.stringify(state));
    return true;
  } catch {
    return false;
  }
}

export function recordQuestionAttempt(state, questionId, taskCode, gseScore, details = {}) {
  const prev = state.attempts[questionId] || {
    taskCode,
    attemptsCount: 0,
    bestScore: 0,
    lastScore: 0,
    lastRatio: null,
    bestRatio: null,
    lastPracticedAt: null
  };
  const numericScore = typeof gseScore === 'number' ? Math.round(gseScore) : null;
  const numericRatio =
    typeof details.ratio === 'number' && Number.isFinite(details.ratio)
      ? Math.max(0, Math.min(1, Number(details.ratio.toFixed(4))))
      : null;
  const nextEntry = {
    taskCode,
    attemptsCount: prev.attemptsCount + 1,
    bestScore: numericScore !== null ? Math.max(prev.bestScore || 0, numericScore) : prev.bestScore,
    lastScore: numericScore !== null ? numericScore : prev.lastScore,
    lastRatio: numericRatio !== null ? numericRatio : prev.lastRatio ?? null,
    bestRatio:
      numericRatio !== null
        ? Math.max(typeof prev.bestRatio === 'number' ? prev.bestRatio : 0, numericRatio)
        : prev.bestRatio ?? null,
    lastPracticedAt: new Date().toISOString(),
    lastSummary: details.summaryId || ''
  };
  return {
    ...state,
    attempts: {
      ...state.attempts,
      [questionId]: nextEntry
    }
  };
}

export function toggleQuestionBookmark(state, questionId) {
  const exists = state.bookmarks.includes(questionId);
  return {
    ...state,
    bookmarks: exists
      ? state.bookmarks.filter((id) => id !== questionId)
      : [...state.bookmarks, questionId]
  };
}

export function exportAppStateJson(state) {
  // Secrets stay on this device: the Gemini API key is never written into a backup file
  const { geminiApiKey: _omitKey, azureSpeechKey: _omitAzureKey, ...safeState } = state || {};
  return JSON.stringify(
    {
      exportedAt: new Date().toISOString(),
      app: 'PTE Engine: Belajar PTE Academic',
      data: safeState
    },
    null,
    2
  );
}

export function importAppStateJson(rawText) {
  let parsed;
  try {
    parsed = JSON.parse(String(rawText || ''));
  } catch {
    return { ok: false, error: 'File bukan JSON yang valid.' };
  }

  const candidate = parsed && parsed.data && typeof parsed.data === 'object' ? parsed.data : parsed;
  if (!candidate || typeof candidate !== 'object' || typeof candidate.targetScore !== 'number') {
    return { ok: false, error: 'Struktur backup JSON tidak cocok dengan PTE Engine: Belajar PTE Academic.' };
  }

  const base = createInitialAppState();
  const { geminiApiKey: _ignoredKey, azureSpeechKey: _ignoredAzureKey, ...candidateWithoutKey } = candidate;
  return {
    ok: true,
    state: {
      ...base,
      ...candidateWithoutKey,
      version: 2,
      attempts: candidate.attempts && typeof candidate.attempts === 'object' ? candidate.attempts : {},
      bookmarks: Array.isArray(candidate.bookmarks) ? candidate.bookmarks : [],
      mockHistory: Array.isArray(candidate.mockHistory) ? candidate.mockHistory : [],
      planDone: candidate.planDone && typeof candidate.planDone === 'object' ? candidate.planDone : {},
      checklistRatings:
        candidate.checklistRatings && typeof candidate.checklistRatings === 'object'
          ? candidate.checklistRatings
          : {}
    }
  };
}
