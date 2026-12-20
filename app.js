// Main application controller for PTE Engine: Belajar PTE Academic (2025 Edition).

import {
  PTE_PARTS,
  PTE_TASK_TYPES,
  SCORE_DISCLAIMER_ID,
  SCORE_PRESETS,
  SKILLS_PROFILE_AREAS
} from './data/exam-blueprint.js';
import { SPEAKING_QUESTIONS } from './data/questions-speaking.js';
import { WRITING_QUESTIONS } from './data/questions-writing.js';
import { READING_QUESTIONS } from './data/questions-reading.js';
import { LISTENING_QUESTIONS } from './data/questions-listening.js';
import {
  ACADEMIC_COLLOCATIONS,
  EFFECTIVE_SKILLS_CHECKLISTS,
  MODEL_WALKTHROUGHS,
  PTE_GLOSSARY,
  SAFE_FRAMEWORKS_2025,
  SECTION_TIME_PLAN,
  TEST_DAY_GUIDE,
  WHV_30DAY_PLAN
} from './data/study-materials.js';
import {
  computeIntegratedScoreReport,
  countWordsInText,
  getCefrForScore,
  scoreObjectiveQuestion,
  scoreSpeakingQuestion,
  scoreWritingQuestion
} from './lib/scoring.js';
import { renderDescribeImageSvg } from './lib/chart-renderer.js';
import { getSpeechSupportInfo, isMobileDevice, PteAudioEngine } from './lib/audio-engine.js';
import {
  exportAppStateJson,
  importAppStateJson,
  loadAppState,
  recordQuestionAttempt,
  saveAppState,
  toggleQuestionBookmark
} from './lib/storage.js';
import {
  checkServerGeminiStatus,
  requestGeminiReview,
  requestGeminiTranscription
} from './lib/gemini-client.js';
import { assessPronunciationWithAzure, isAiPronunciationConfigured } from './lib/pronunciation-ai.js';

const ALL_BANK_QUESTIONS = [
  ...SPEAKING_QUESTIONS,
  ...WRITING_QUESTIONS,
  ...READING_QUESTIONS,
  ...LISTENING_QUESTIONS
];

const QUESTION_MAP = new Map(ALL_BANK_QUESTIONS.map((q) => [q.id, q]));
const TASK_META_MAP = new Map(PTE_TASK_TYPES.map((t) => [t.code, t]));

const audioEngine = new PteAudioEngine();

const uiState = {
  appData: loadAppState(),
  currentView: 'beranda',
  activePlanWeek: 1,
  priorityExpanded: false,
  activeTaskCode: 'RA',
  activeQuestionId: 'ra-01',
  difficultyFilter: 'all',
  mobileSidebarOpen: false,
  scratchpadOpen: false,
  scratchpadText: '',
  senseGroupPreview: false,
  timerIntervalId: null,
  timerSecondsLeft: 0,
  timerPhase: 'idle', // idle | prep | record | work
  audioProgressTimerId: null,
  audioPlayedCount: 0,
  speakingStage: 'ready', // ready | prep | recording | recorded
  speakingNotice: '',
  stopMicFn: null,
  _stopSpeakingRecFn: null,
  recordedPayload: null,
  isSubmitting: false,
  editorClipboard: '',
  selectedBankWord: null,
  activeDndSlot: null,
  draftAnswer: null,
  lastResult: null,
  geminiStatusText: '',
  geminiFeedback: '',
  geminiBusy: false,
  geminiTranscribeBusy: false,
  serverGeminiAvailable: false,
  // Study center state
  materiTab: 'guides',
  materiGuideCode: 'RA',
  collocationCat: 'all',
  flashcardIdx: 0,
  flashcardFlipped: false,
  glossaryQuery: '',
  // Mistake book filter
  mistakeFilter: 'all',
  // Mock test state
  mockSession: null, // { mode, queue, index, startedAt, sectionSecondsLeft, results: [], paused, pausedState }
  sessionContext: 'practice', // which screen owns draftAnswer/timer/recording: practice | mock
  mockReport: null,
  // Mic modal state
  stopTestMicFn: null
};

function escapeHtml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function formatClock(sec) {
  const s = Math.max(0, Math.floor(sec));
  const m = Math.floor(s / 60);
  const r = s % 60;
  return `${String(m).padStart(2, '0')}:${String(r).padStart(2, '0')}`;
}

function daysUntilDate(isoDate) {
  if (!isoDate) return 30;
  const target = new Date(`${isoDate}T00:00:00`);
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  return Math.ceil((target.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
}

function getQuestionsByTask(taskCode, difficulty = 'all') {
  return ALL_BANK_QUESTIONS.filter(
    (q) => q.taskCode === taskCode && (difficulty === 'all' || q.difficulty === difficulty)
  );
}

function clearActiveTimer() {
  if (uiState.timerIntervalId) {
    clearInterval(uiState.timerIntervalId);
    uiState.timerIntervalId = null;
  }
}

function clearAudioProgressTimer() {
  if (uiState.audioProgressTimerId) {
    clearInterval(uiState.audioProgressTimerId);
    uiState.audioProgressTimerId = null;
  }
}

// Pearson: "The microphone will close after 3 seconds of silence and stop recording."
const SILENCE_CLOSE_MS = 3000;

function getActiveMicCaptureMode() {
  const m = uiState.appData?.micCaptureMode;
  return m === 'stt-only' || m === 'both' || m === 'auto' ? m : 'auto';
}

function resetQuestionSession(question) {
  clearActiveTimer();
  clearAudioProgressTimer();
  audioEngine.stopAll();
  uiState.stopMicFn = null;
  uiState._stopSpeakingRecFn = null;
  uiState.recordedPayload = null;
  uiState.speakingStage = 'ready';
  uiState.speakingNotice = '';
  uiState.isSubmitting = false;
  uiState.audioPlayedCount = 0;
  uiState.selectedBankWord = null;
  uiState.activeDndSlot = null;
  uiState.lastResult = null;
  uiState.geminiFeedback = '';
  uiState.geminiStatusText = '';
  uiState.geminiBusy = false;
  uiState.geminiTranscribeBusy = false;

  const taskMeta = TASK_META_MAP.get(question.taskCode);
  uiState.timerSecondsLeft = taskMeta ? taskMeta.responseSeconds : 60;
  uiState.timerPhase = 'idle';

  if (question.taskCode === 'FIB-DD') {
    uiState.draftAnswer = new Array(question.blanks.length).fill('');
  } else if (question.taskCode === 'FIB-DND') {
    uiState.draftAnswer = new Array(question.answers.length).fill('');
  } else if (question.taskCode === 'FIB-L') {
    uiState.draftAnswer = new Array(question.answers.length).fill('');
  } else if (question.taskCode === 'RO') {
    uiState.draftAnswer = {
      sourceIds: question.sentences.map((s) => s.id),
      targetIds: []
    };
  } else if (question.taskCode === 'MCMA-R' || question.taskCode === 'MCMA-L' || question.taskCode === 'HIW') {
    uiState.draftAnswer = [];
  } else if (question.taskCode === 'MCSA-R' || question.taskCode === 'MCSA-L' || question.taskCode === 'HCS' || question.taskCode === 'SMW') {
    uiState.draftAnswer = null;
  } else {
    uiState.draftAnswer = '';
  }
}

function persistAppData(nextData) {
  uiState.appData = nextData;
  saveAppState(nextData);
  updateMistakeCounterBadge();
}

function applyTheme(theme) {
  const safeTheme = theme === 'dark' ? 'dark' : 'light';
  document.documentElement.setAttribute('data-theme', safeTheme);
  const nextLabel = safeTheme === 'dark' ? 'Light' : 'Dark';
  const label = document.getElementById('theme-icon-label');
  if (label) {
    label.textContent = nextLabel;
  }
  const mobileThemeBtn = document.getElementById('mobile-theme-toggle');
  if (mobileThemeBtn) {
    mobileThemeBtn.textContent = `Ganti Tema (${nextLabel})`;
  }
}

function getMistakeQuestionIds() {
  const target = Number(uiState.appData.targetScore) || 40;
  const ids = new Set(uiState.appData.bookmarks || []);
  for (const [qId, att] of Object.entries(uiState.appData.attempts || {})) {
    const q = QUESTION_MAP.get(qId);
    const meta = q ? TASK_META_MAP.get(q.taskCode) : null;
    // Only real scores (GSE 10-90) count; unscored notes such as typed-only speaking stay out
    if (meta && meta.isScored && typeof att.lastScore === 'number' && att.lastScore >= 10 && att.lastScore < target) {
      ids.add(qId);
    }
  }
  return [...ids].filter((id) => QUESTION_MAP.has(id));
}

function updateMistakeCounterBadge() {
  const el = document.getElementById('nav-mistake-count');
  if (!el) return;
  const count = getMistakeQuestionIds().length;
  el.textContent = String(count);
  el.hidden = count === 0;
}

function switchView(viewName, { taskCode = null, questionId = null, materiTab = null } = {}) {
  // Leaving a running mock through the nav pauses it, so its draft and time left are kept
  if (uiState.mockSession && !uiState.mockSession.paused && uiState.currentView === 'simulasi' && viewName !== 'simulasi') {
    const sess = uiState.mockSession;
    pauseMockSession(sess.queue[sess.index]);
  }
  clearActiveTimer();
  audioEngine.stopAll();
  uiState.currentView = viewName;

  if (taskCode && TASK_META_MAP.has(taskCode)) {
    uiState.activeTaskCode = taskCode;
    const list = getQuestionsByTask(taskCode, 'all');
    const chosen = questionId ? QUESTION_MAP.get(questionId) : list[0];
    if (chosen) {
      uiState.activeQuestionId = chosen.id;
      uiState.difficultyFilter = 'all';
      resetQuestionSession(chosen);
    }
  } else if (viewName === 'latihan') {
    const currentQ = QUESTION_MAP.get(uiState.activeQuestionId);
    if (!currentQ) {
      const first = ALL_BANK_QUESTIONS[0];
      uiState.activeTaskCode = first.taskCode;
      uiState.activeQuestionId = first.id;
      resetQuestionSession(first);
    }
  }

  if (materiTab) {
    uiState.materiTab = materiTab;
  }

  document.querySelectorAll('.nav-tab').forEach((btn) => {
    btn.classList.toggle('is-active', btn.dataset.view === viewName);
  });

  // Close mobile menu drawer if open
  const nav = document.getElementById('primary-nav');
  const menuBtn = document.getElementById('mobile-menu-btn');
  if (nav && menuBtn) {
    nav.classList.remove('is-open');
    menuBtn.setAttribute('aria-expanded', 'false');
  }

  renderCurrentView();
  // A new menu always opens at the top, not at the previous scroll position
  if (typeof window !== 'undefined' && typeof window.scrollTo === 'function') window.scrollTo(0, 0);
}

function renderCurrentView() {
  const container = document.getElementById('view-container');
  if (!container) return;

  const isMockActive = uiState.currentView === 'simulasi' && Boolean(uiState.mockSession) && !uiState.mockSession.paused;
  document.body.classList.toggle('is-exam-fullscreen', isMockActive);

  if (uiState.currentView === 'beranda') {
    renderDashboardView(container);
  } else if (uiState.currentView === 'latihan') {
    renderPracticeView(container);
  } else if (uiState.currentView === 'simulasi') {
    renderSimulationView(container);
  } else if (uiState.currentView === 'materi') {
    renderStudyCenterView(container);
  } else if (uiState.currentView === 'catatan') {
    renderMistakeBookView(container);
  }

  if (uiState.mockSession && uiState.currentView !== 'simulasi') {
    const sess = uiState.mockSession;
    const banner = document.createElement('div');
    banner.className = 'resume-mock-banner';
    banner.innerHTML = `
      <div>
        <strong>Simulasi Terjeda (${escapeHtml(mockModeLabel(sess.mode))})</strong>
        <span class="helper-text" style="margin-left:8px;">Soal ${sess.index + 1} dari ${sess.queue.length}</span>
      </div>
      <div style="display:flex;gap:8px;flex-wrap:wrap;">
        <button type="button" id="banner-resume-mock" class="btn btn-primary btn-sm">Lanjutkan Simulasi</button>
        <button type="button" id="banner-abort-mock" class="cbt-btn-subtle">Batalkan</button>
      </div>
    `;
    container.prepend(banner);
    banner.querySelector('#banner-resume-mock')?.addEventListener('click', () => {
      resumeMockSession();
      switchView('simulasi');
    });
    banner.querySelector('#banner-abort-mock')?.addEventListener('click', () => {
      discardMockSession();
      renderCurrentView();
    });
  }
}

/* ============================================================================
 * VIEW 1: BERANDA (DASHBOARD & 30-DAY WHV STUDY PLAN)
 * ============================================================================ */
function renderDashboardView(container) {
  const data = uiState.appData;
  const report = computeIntegratedScoreReport(data.attempts, ALL_BANK_QUESTIONS, PTE_TASK_TYPES);
  const daysLeft = daysUntilDate(data.examDate);
  const targetCefr = getCefrForScore(data.targetScore);

  const highImpactTasks = PTE_TASK_TYPES.filter((t) => t.impactLevel === 'high' || t.isNew2025);
  const nextStep = getNextPlanStep(data);
  const activeWeekObj = WHV_30DAY_PLAN.find((w) => w.week === uiState.activePlanWeek) || WHV_30DAY_PLAN[0];

  const skillCardsHtml = [
    { key: 'speaking', label: 'Speaking', hint: 'RA, RS, DI, RL, SGD, RTS', firstTask: 'RA' },
    { key: 'writing', label: 'Writing', hint: 'SWT, WE, SST, WFD', firstTask: 'SWT' },
    { key: 'reading', label: 'Reading', hint: 'FIB-DD, FIB-DND, RO, HIW, SWT', firstTask: 'FIB-DD' },
    { key: 'listening', label: 'Listening', hint: 'RS, WFD, FIB-L, HIW, SST, SGD', firstTask: 'WFD' }
  ]
    .map((sk) => {
      const val = report.skills[sk.key];
      const pct = val !== null ? Math.round(((val - 10) / 80) * 100) : 0;
      const whvPct = Math.round(((Math.max(10, Math.min(90, data.whvMinScore)) - 10) / 80) * 100);
      const targetPct = Math.round(((Math.max(10, Math.min(90, data.targetScore)) - 10) / 80) * 100);
      if (val === null) {
        return `
          <article class="skill-card">
            <div class="audio-controls-row">
              <h3>${sk.label}</h3>
            </div>
            <div class="empty-action-row">
              <p class="helper-text">Belum ada soal ${sk.label} yang dinilai pada progres saat ini.</p>
              <button type="button" class="text-btn" data-jump-task="${sk.firstTask}">Latih ${sk.firstTask}</button>
            </div>
            <p class="muted-note">${sk.hint}</p>
          </article>
        `;
      }
      const statusTag =
        val >= data.targetScore
          ? `<span class="tag tag-ok">Mencapai target ${data.targetScore}</span>`
          : val >= data.whvMinScore
            ? `<span class="tag tag-teal">Di atas batas WHV ${data.whvMinScore}</span>`
            : `<span class="tag tag-err">Di bawah batas ${data.whvMinScore}</span>`;
      return `
        <article class="skill-card">
          <div class="audio-controls-row">
            <h3>${sk.label}</h3>
            ${statusTag}
          </div>
          <div class="skill-score-num">${val} / 90</div>
          <div class="bar-track" aria-hidden="true">
            <div class="bar-fill" style="width: ${pct}%"></div>
            <span class="bar-marker-whv" style="left: ${whvPct}%" title="Min WHV ${data.whvMinScore}"></span>
            <span class="bar-marker-target" style="left: ${targetPct}%" title="Target ${data.targetScore}"></span>
          </div>
          <p class="muted-note">${sk.hint}</p>
        </article>
      `;
    })
    .join('');

  const visiblePriorityTasks = uiState.priorityExpanded ? highImpactTasks : highImpactTasks.slice(0, 5);
  const overallLabelText =
    report.overall === null
      ? 'Estimasi Skor Saat Ini'
      : report.isPartialEstimate
        ? `Estimasi Parsial (${report.coveragePercent}% cakupan)`
        : `Estimasi Skor (${report.coveragePercent}% cakupan)`;

  container.innerHTML = `
    <section class="hero-band">
      <div class="hero-copy">
        <p class="hero-eyebrow">${daysLeft >= 0 ? `${daysLeft} hari lagi menuju tes` : 'Tanggal tes sudah lewat'}</p>
        <h1>Latihan PTE Academic, satu hari satu langkah</h1>
        <p class="helper-text">
          Semua 23 tipe soal format 2025, roadmap 30 hari menuju target <strong>${data.targetScore}</strong>, dan simulasi bergaya ruang tes komputer.
        </p>
        <div class="hero-actions">
          <button type="button" id="dash-continue" class="btn btn-primary">${escapeHtml(nextStep.label)}</button>
          <button type="button" id="dash-open-mock" class="text-btn">Coba simulasi</button>
          <button type="button" id="dash-open-materi" class="text-btn">Pusat Materi</button>
        </div>
      </div>

      <aside class="target-box" aria-label="Ringkasan Target Skor dan Jadwal">
        <div class="target-metrics-row">
          <div class="metric-pair">
            <span class="metric-label">${escapeHtml(overallLabelText)}</span>
            <span class="metric-big">${report.overall !== null ? report.overall : '--'}</span>
            ${
              report.overall !== null
                ? `<span class="muted-note">
                    ${report.isPartialEstimate ? '<span class="tag tag-amber">Estimasi Parsial &lt; 70%</span> ' : ''}
                    CEFR ${report.cefr.code} (${report.totalAttemptedScored ?? report.totalAttempted} soal dinilai)
                  </span>`
                : `<span class="muted-note">Estimasi muncul setelah kamu mengerjakan soal yang dinilai.</span>`
            }
          </div>
          <div class="metric-pair">
            <span class="metric-label">Target / batas WHV</span>
            <span class="metric-big">${data.targetScore} <small style="font-size:0.9rem;color:var(--text-muted)">/ min ${data.whvMinScore}</small></span>
            <span class="muted-note">CEFR ${targetCefr.code} | ${daysLeft >= 0 ? `${daysLeft} hari menuju tes` : 'Jadwal tes terlewat'}</span>
          </div>
        </div>
        <div class="form-row">
          <label for="dash-target-select" class="field-label">Ganti target</label>
          <select id="dash-target-select" class="inline-select">
            ${SCORE_PRESETS.map(
              (p) => `<option value="${p.score}" ${data.targetScore === p.score ? 'selected' : ''}>${escapeHtml(p.label)}</option>`
            ).join('')}
            ${
              SCORE_PRESETS.some((p) => p.score === data.targetScore)
                ? ''
                : `<option value="${data.targetScore}" selected>Target sendiri (${data.targetScore})</option>`
            }
          </select>
        </div>
      </aside>
    </section>

    <section aria-label="Ringkasan 4 Kemampuan Utama">
      <div class="skills-strip">${skillCardsHtml}</div>
    </section>

    <section class="dashboard-split">
      <div class="card">
        <h2>Prioritas Bobot Tinggi &amp; Tipe Baru 2025</h2>
        <p class="helper-text">
          Fokuskan latihan pada tipe dengan kontribusi bobot tertinggi berikut agar estimasi aman di atas batas WHV ${data.whvMinScore}.
        </p>
        <div class="priority-list">
          ${visiblePriorityTasks
            .map((t) => {
              const count = getQuestionsByTask(t.code).length;
              const statusText = t.isNew2025 ? '<span class="tag tag-amber">Baru 2025</span>' : '';
              return `
                <button type="button" class="priority-item" data-jump-task="${t.code}">
                  <div>
                    <strong>${escapeHtml(t.name)}</strong>
                    <div class="muted-note">${escapeHtml(t.whvTipId)}</div>
                  </div>
                  <div style="display:flex;flex-direction:column;align-items:flex-end;gap:4px;flex-shrink:0;">
                    ${statusText}
                    <span class="priority-meta-inline">${count} soal</span>
                  </div>
                </button>
              `;
            })
            .join('')}
        </div>
        ${
          highImpactTasks.length > 5
            ? `<button type="button" id="dash-toggle-priority" class="btn btn-outline btn-sm" style="margin-top:12px;">
                ${uiState.priorityExpanded ? 'Ringkas (5 teratas)' : `Tampilkan semua (${highImpactTasks.length})`}
              </button>`
            : ''
        }
      </div>

      <div class="card dashboard-roadmap-card">
        <div class="audio-controls-row">
          <div>
            <h2>Roadmap Belajar 30 Hari (Target ${data.targetScore}+)</h2>
            <p class="helper-text">${escapeHtml(activeWeekObj.goalId)}</p>
          </div>
          <span class="tag tag-navy">${countCompletedPlanTasks()} / ${countTotalPlanTasks()} selesai</span>
        </div>

        ${renderPlanCalendarHtml(data, daysLeft)}

        <div class="week-tabs" role="tablist" aria-label="Pilih minggu belajar">
          ${WHV_30DAY_PLAN.map(
            (w) =>
              `<button type="button" role="tab" aria-selected="${w.week === uiState.activePlanWeek}" class="week-tab ${
                w.week === uiState.activePlanWeek ? 'is-active' : ''
              }" data-plan-week="${w.week}">Minggu ${w.week}</button>`
          ).join('')}
        </div>

        <div>
          ${activeWeekObj.days
            .map(
              (dayItem) => `
              <div class="plan-day-card">
                <div class="audio-controls-row">
                  <h3>${escapeHtml(dayItem.day)}: ${escapeHtml(dayItem.title)}</h3>
                  <button type="button" class="btn btn-outline btn-sm" data-jump-task="${dayItem.practiceLink}">Latih ${dayItem.practiceLink}</button>
                </div>
                ${dayItem.tasks
                  .map((txt, idx) => {
                    const key = `${dayItem.id}_${idx}`;
                    const checked = Boolean(data.planDone[key]);
                    return `
                      <label class="plan-task-row">
                        <input type="checkbox" data-plan-key="${key}" ${checked ? 'checked' : ''} />
                        <span>${escapeHtml(txt)}</span>
                      </label>
                    `;
                  })
                  .join('')}
              </div>
            `
            )
            .join('')}
        </div>
      </div>
    </section>
  `;

  container.querySelector('#dash-continue')?.addEventListener('click', () => {
    if (nextStep.week) uiState.activePlanWeek = nextStep.week;
    switchView('latihan', { taskCode: nextStep.taskCode });
  });
  container.querySelector('#dash-toggle-priority')?.addEventListener('click', () => {
    uiState.priorityExpanded = !uiState.priorityExpanded;
    renderDashboardView(container);
  });
  container.querySelector('#dash-open-materi')?.addEventListener('click', () => switchView('materi'));
  container.querySelector('#dash-open-mock')?.addEventListener('click', () => switchView('simulasi'));

  container.querySelector('#dash-target-select')?.addEventListener('change', (ev) => {
    const nextTarget = Number(ev.target.value);
    persistAppData({ ...uiState.appData, targetScore: nextTarget });
    renderDashboardView(container);
  });

  container.querySelectorAll('[data-jump-task]').forEach((btn) => {
    btn.addEventListener('click', () => switchView('latihan', { taskCode: btn.dataset.jumpTask }));
  });

  container.querySelectorAll('[data-plan-week]').forEach((btn) => {
    btn.addEventListener('click', () => {
      uiState.activePlanWeek = Number(btn.dataset.planWeek);
      renderDashboardView(container);
    });
  });

  wireTablistKeyboard(container, '[data-plan-week]');

  container.querySelectorAll('[data-cal-week]').forEach((btn) => {
    btn.addEventListener('click', () => {
      uiState.activePlanWeek = Number(btn.dataset.calWeek);
      renderDashboardView(container);
    });
  });

  container.querySelectorAll('[data-plan-key]').forEach((chk) => {
    chk.addEventListener('change', () => {
      const nextPlan = { ...uiState.appData.planDone, [chk.dataset.planKey]: chk.checked };
      persistAppData({ ...uiState.appData, planDone: nextPlan });
      renderDashboardView(container);
    });
  });
}

// "Hari 1-2" -> [1, 2], "Hari 30" -> [30]
function parsePlanDayRange(dayLabel) {
  const nums = String(dayLabel || '').match(/\d+/g) || [];
  const start = Number(nums[0]);
  const end = Number(nums[1] || nums[0]);
  if (!Number.isFinite(start)) return [];
  const out = [];
  for (let d = start; d <= end; d++) out.push(d);
  return out;
}

function getPlanDayStatus(dayItem, planDone) {
  const doneCount = dayItem.tasks.filter((_, idx) => planDone[`${dayItem.id}_${idx}`]).length;
  if (doneCount === 0) return 'todo';
  return doneCount === dayItem.tasks.length ? 'done' : 'partial';
}

function getNextPlanStep(data) {
  for (const week of WHV_30DAY_PLAN) {
    for (const dayItem of week.days) {
      if (getPlanDayStatus(dayItem, data.planDone || {}) !== 'done') {
        return { label: `Lanjut ${dayItem.day}: latihan ${dayItem.practiceLink}`, taskCode: dayItem.practiceLink, week: week.week };
      }
    }
  }
  return { label: 'Latihan bebas', taskCode: 'RA', week: null };
}

// 30 cells, one per day of the plan: filled when that day's checklist is done, outlined for today
function renderPlanCalendarHtml(data, daysLeft) {
  const todayIdx = Number.isFinite(daysLeft) ? 31 - daysLeft : null;
  const cells = [];
  for (const week of WHV_30DAY_PLAN) {
    for (const dayItem of week.days) {
      const status = getPlanDayStatus(dayItem, data.planDone || {});
      for (const d of parsePlanDayRange(dayItem.day)) {
        cells[d] = { d, status, week: week.week, title: dayItem.title };
      }
    }
  }
  const items = [];
  for (let d = 1; d <= 30; d++) {
    const c = cells[d] || { d, status: 'todo', week: Math.min(4, Math.ceil(d / 7.5)), title: '' };
    const label = `Hari ${d}${c.title ? `: ${c.title}` : ''} (${c.status === 'done' ? 'selesai' : c.status === 'partial' ? 'sebagian' : 'belum'})`;
    items.push(
      `<button type="button" class="plan-cal-cell is-${c.status} ${todayIdx === d ? 'is-today' : ''}" data-cal-week="${c.week}" title="${escapeHtml(label)}" aria-label="${escapeHtml(label)}">${d}</button>`
    );
  }
  return `<div class="plan-calendar" aria-label="Kalender progres 30 hari">${items.join('')}</div>`;
}

function countTotalPlanTasks() {
  return WHV_30DAY_PLAN.reduce((sum, w) => sum + w.days.reduce((s, d) => s + d.tasks.length, 0), 0);
}

function countCompletedPlanTasks() {
  return Object.values(uiState.appData.planDone || {}).filter(Boolean).length;
}

/* ============================================================================
 * VIEW 2: LATIHAN SOAL (ALL 23 TASK TYPES)
 * ============================================================================ */
function renderPracticeView(container) {
  const taskMeta = TASK_META_MAP.get(uiState.activeTaskCode) || PTE_TASK_TYPES[0];
  const filteredList = getQuestionsByTask(taskMeta.code, uiState.difficultyFilter);
  let activeQ = QUESTION_MAP.get(uiState.activeQuestionId);
  if (!activeQ || activeQ.taskCode !== taskMeta.code) {
    activeQ = filteredList[0] || getQuestionsByTask(taskMeta.code, 'all')[0];
    if (activeQ) {
      uiState.activeQuestionId = activeQ.id;
      resetQuestionSession(activeQ);
    }
  }
  // Coming back from a (paused) mock: never reuse the mock's draft, timer or recording
  if (activeQ && uiState.sessionContext !== 'practice') {
    uiState.sessionContext = 'practice';
    resetQuestionSession(activeQ);
  }

  const sections = [
    { key: 'speaking', label: 'Part 1: Speaking (8)' },
    { key: 'writing', label: 'Part 1: Writing (2)' },
    { key: 'reading', label: 'Part 2: Reading (5)' },
    { key: 'listening', label: 'Part 3: Listening (8)' }
  ];

  const sidebarHtml = sections
    .map((sec) => {
      const tasks = PTE_TASK_TYPES.filter((t) => t.section === sec.key);
      return `
        <div>
          <div class="sidebar-group-title">${sec.label}</div>
          ${tasks
            .map((t) => {
              const list = getQuestionsByTask(t.code);
              const done = list.filter((q) => uiState.appData.attempts[q.id]).length;
              return `
                <button type="button" class="task-nav-btn ${t.code === taskMeta.code ? 'is-active' : ''}" data-select-task="${t.code}">
                  <span>${escapeHtml(t.shortName)}${t.isNew2025 ? ' *' : ''}</span>
                  <span class="task-nav-meta">${done}/${list.length}</span>
                </button>
              `;
            })
            .join('')}
        </div>
      `;
    })
    .join('');

  const allInTask = getQuestionsByTask(taskMeta.code, 'all');
  const displayList = filteredList.length > 0 ? filteredList : allInTask;
  const isBookmarked = activeQ ? uiState.appData.bookmarks.includes(activeQ.id) : false;

  container.innerHTML = `
    <div style="display:flex;justify-content:space-between;align-items:flex-end;gap:12px;flex-wrap:wrap;">
      <div>
        <h1>Latihan Soal: ${escapeHtml(taskMeta.name)}</h1>
        <p class="helper-text">${escapeHtml(taskMeta.summaryId)}</p>
      </div>
      <div style="display:flex;gap:8px;flex-wrap:wrap;">
        ${taskMeta.isNew2025 ? '<span class="tag tag-amber">Tipe Baru 2025</span>' : ''}
        <span class="tag tag-teal">${escapeHtml(taskMeta.scoringMode)}</span>
        <span class="tag tag-navy">${escapeHtml(taskMeta.taskCountRange)} di ujian</span>
        <button type="button" id="btn-open-task-guide" class="btn btn-outline btn-sm">Lihat Strategi ${taskMeta.code}</button>
      </div>
    </div>

    <div class="practice-layout">
      <aside class="task-sidebar ${uiState.mobileSidebarOpen ? '' : 'is-collapsed-mobile'}" aria-label="Daftar 23 tipe soal PTE Academic">
        <button
          type="button"
          id="btn-toggle-sidebar-mobile"
          class="btn btn-outline btn-sm sidebar-mobile-toggle"
          aria-expanded="${uiState.mobileSidebarOpen}"
        >
          <span>Pilih Tipe Soal (23): ${escapeHtml(taskMeta.shortName)}</span>
          <span>${uiState.mobileSidebarOpen ? 'Tutup' : 'Buka'}</span>
        </button>
        <div class="task-sidebar-groups">
          ${sidebarHtml}
          <p class="muted-note" style="padding:0 6px;">* Tipe soal baru PTE Academic 2025.</p>
        </div>
      </aside>

      <div class="practice-main">
        <div class="question-selector-bar">
          <div class="audio-controls-row">
            <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;">
              <label for="diff-filter" class="field-label" style="margin:0;">Tingkat:</label>
              <select id="diff-filter" class="inline-select" style="margin:0;">
                <option value="all" ${uiState.difficultyFilter === 'all' ? 'selected' : ''}>Semua (${allInTask.length})</option>
                <option value="dasar" ${uiState.difficultyFilter === 'dasar' ? 'selected' : ''}>Dasar</option>
                <option value="menengah" ${uiState.difficultyFilter === 'menengah' ? 'selected' : ''}>Menengah</option>
                <option value="lanjut" ${uiState.difficultyFilter === 'lanjut' ? 'selected' : ''}>Lanjut</option>
              </select>
            </div>
            <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;">
              <button type="button" id="btn-toggle-strict" class="btn btn-outline btn-sm">
                ${uiState.appData.examStrictMode ? 'Mode Ujian Ketat: ON' : 'Mode Latihan Bebas'}
              </button>
              <button type="button" id="btn-toggle-bookmark" class="btn btn-outline btn-sm">
                ${isBookmarked ? 'Tersimpan di Bookmark' : 'Simpan Bookmark'}
              </button>
            </div>
          </div>

          <div class="question-pills" role="list" aria-label="Pilih nomor soal">
            ${displayList
              .map((q, idx) => {
                const attempted = Boolean(uiState.appData.attempts[q.id]);
                return `<button type="button" class="q-pill ${q.id === activeQ.id ? 'is-active' : ''} ${attempted ? 'is-done' : ''}" data-select-q="${q.id}" title="${escapeHtml(q.title)}">#${idx + 1}</button>`;
              })
              .join('')}
          </div>
        </div>

        <div id="exam-simulator-mount"></div>
      </div>
    </div>
  `;

  container.querySelector('#btn-open-task-guide')?.addEventListener('click', () => {
    uiState.materiGuideCode = taskMeta.code;
    switchView('materi', { materiTab: 'guides' });
  });

  container.querySelector('#btn-toggle-sidebar-mobile')?.addEventListener('click', () => {
    uiState.mobileSidebarOpen = !uiState.mobileSidebarOpen;
    renderPracticeView(container);
  });

  container.querySelectorAll('[data-select-task]').forEach((btn) => {
    btn.addEventListener('click', () => {
      uiState.mobileSidebarOpen = false;
      switchView('latihan', { taskCode: btn.dataset.selectTask });
      scrollToActiveQuestion();
    });
  });

  container.querySelector('#diff-filter')?.addEventListener('change', (ev) => {
    uiState.difficultyFilter = ev.target.value;
    const filtered = getQuestionsByTask(taskMeta.code, uiState.difficultyFilter);
    if (filtered.length > 0) {
      uiState.activeQuestionId = filtered[0].id;
      resetQuestionSession(filtered[0]);
    }
    renderPracticeView(container);
  });

  container.querySelector('#btn-toggle-strict')?.addEventListener('click', () => {
    persistAppData({ ...uiState.appData, examStrictMode: !uiState.appData.examStrictMode });
    renderPracticeView(container);
  });

  container.querySelector('#btn-toggle-bookmark')?.addEventListener('click', () => {
    persistAppData(toggleQuestionBookmark(uiState.appData, activeQ.id));
    renderPracticeView(container);
  });

  container.querySelectorAll('[data-select-q]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const q = QUESTION_MAP.get(btn.dataset.selectQ);
      if (q) {
        uiState.activeQuestionId = q.id;
        resetQuestionSession(q);
        renderPracticeView(container);
      }
    });
  });

  const simMount = container.querySelector('#exam-simulator-mount');
  if (simMount && activeQ) {
    renderExamCard(simMount, activeQ, { isMock: false });
  }
}

/* ============================================================================
 * SHARED EXAM SIMULATOR CARD (USED BY PRACTICE & MOCK TEST)
 * ============================================================================ */
function renderExamCard(mountEl, question, { isMock = false, itemIndex = null, totalItems = null } = {}) {
  const taskMeta = TASK_META_MAP.get(question.taskCode);
  const strict = isMock || uiState.appData.examStrictMode;
  const isSpeaking = taskMeta.section === 'speaking';
  const isWriting = taskMeta.section === 'writing' || taskMeta.code === 'SST';
  const partLabel =
    taskMeta.section === 'speaking'
      ? 'Part 1: Speaking'
      : taskMeta.section === 'writing'
        ? 'Part 1: Writing'
        : taskMeta.section === 'reading'
          ? 'Part 2: Reading'
          : 'Part 3: Listening';
  const itemCounterText =
    isMock && typeof itemIndex === 'number' && typeof totalItems === 'number'
      ? `Soal ${itemIndex + 1} dari ${totalItems}`
      : `${taskMeta.code} | ${question.id.toUpperCase()}`;

  mountEl.innerHTML = `
    <article class="exam-surface">
      <div class="cbt-topbar">
        <span class="cbt-topbar-title">PTE Engine | ${escapeHtml(taskMeta.name)}</span>
        <div class="cbt-topbar-meta">
          <div class="cbt-clock-wrap">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
              <circle cx="12" cy="12" r="10" />
              <polyline points="12 6 12 12 16 14" />
            </svg>
            <span>Sisa waktu</span>
            <span id="sim-timer-display" class="timer-pill ${uiState.timerSecondsLeft <= 10 && uiState.timerIntervalId ? 'is-urgent' : ''}">
              ${formatClock(uiState.timerSecondsLeft)}
            </span>
          </div>
          <span class="cbt-item-counter">${escapeHtml(itemCounterText)}</span>
        </div>
      </div>

      <div class="cbt-subbar">
        <span class="cbt-subbar-part">${escapeHtml(partLabel)} | ${escapeHtml(question.title)}</span>
        <div class="exam-bar-controls">
          <button
            type="button"
            id="sim-toggle-scratchpad"
            class="cbt-btn-subtle"
            aria-expanded="${uiState.scratchpadOpen}"
          >
            ${uiState.scratchpadOpen ? 'Tutup catatan' : 'Papan catatan'}
          </button>
          ${
            isMock
              ? ''
              : `<button type="button" id="sim-start-timer" class="cbt-btn-subtle">
                  ${uiState.timerIntervalId ? 'Ulang timer' : 'Mulai timer'}
                </button>`
          }
        </div>
      </div>

      <div class="cbt-canvas">
        <div id="sim-scratchpad-wrap" class="scratchpad-box" ${uiState.scratchpadOpen ? '' : 'hidden'}>
          <label for="sim-scratchpad-input" class="field-label">Papan catatan (Catatan Cepat)</label>
          <textarea id="sim-scratchpad-input" rows="3" class="textarea-field" placeholder="Tulis singkatan atau kata kunci selama mendengar/membaca...">${escapeHtml(uiState.scratchpadText)}</textarea>
        </div>

        <div id="sim-task-body"></div>

        ${!isMock && uiState.lastResult ? renderResultPanelHtml(question, taskMeta, uiState.lastResult) : ''}
      </div>

      <div class="cbt-bottombar">
        <div class="cbt-bottom-actions">
          ${
            isMock
              ? `<button type="button" id="cbt-save-exit" class="cbt-btn-subtle">Simpan &amp; keluar</button>`
              : `<button type="button" id="sim-reset-answer" class="cbt-btn-subtle">Ulangi Soal</button>`
          }
        </div>
        <div class="cbt-bottom-actions">
          <button type="button" id="cbt-primary-submit" class="btn btn-primary" ${uiState.isSubmitting ? 'disabled' : ''}>
            ${isMock ? 'Lanjut &rarr;' : isSpeaking ? 'Cek skor' : 'Cek jawaban'}
          </button>
          ${
            !isMock
              ? `<button type="button" id="sim-next-question" class="btn btn-outline">Soal berikutnya &rarr;</button>`
              : ''
          }
        </div>
      </div>
    </article>
  `;

  mountEl.querySelector('#sim-toggle-scratchpad')?.addEventListener('click', (ev) => {
    uiState.scratchpadOpen = !uiState.scratchpadOpen;
    const wrap = mountEl.querySelector('#sim-scratchpad-wrap');
    if (wrap) wrap.hidden = !uiState.scratchpadOpen;
    ev.currentTarget.textContent = uiState.scratchpadOpen ? 'Tutup catatan' : 'Papan catatan';
    ev.currentTarget.setAttribute('aria-expanded', String(uiState.scratchpadOpen));
    if (uiState.scratchpadOpen) {
      mountEl.querySelector('#sim-scratchpad-input')?.focus();
    }
  });

  mountEl.querySelector('#sim-scratchpad-input')?.addEventListener('input', (ev) => {
    uiState.scratchpadText = ev.target.value;
  });

  mountEl.querySelector('#sim-start-timer')?.addEventListener('click', () => {
    clearActiveTimer();
    uiState.timerSecondsLeft = taskMeta.responseSeconds;
    startCountdownTimer(mountEl);
  });

  mountEl.querySelector('#sim-reset-answer')?.addEventListener('click', () => {
    resetQuestionSession(question);
    renderExamCard(mountEl, question, { isMock: false });
  });

  mountEl.querySelector('#cbt-save-exit')?.addEventListener('click', () => {
    if (uiState.speakingStage === 'recording' && typeof uiState._stopSpeakingRecFn === 'function') {
      uiState._stopSpeakingRecFn();
    }
    pauseMockSession(question);
    document.body.classList.remove('is-exam-fullscreen');
    renderSimulationView(document.getElementById('view-container'));
  });

  mountEl.querySelector('#sim-next-question')?.addEventListener('click', () => {
    const list = getQuestionsByTask(taskMeta.code, uiState.difficultyFilter);
    const pool = list.length ? list : getQuestionsByTask(taskMeta.code, 'all');
    const idx = pool.findIndex((item) => item.id === question.id);
    const nextQ = pool[(idx + 1) % pool.length];
    uiState.activeQuestionId = nextQ.id;
    resetQuestionSession(nextQ);
    renderPracticeView(document.getElementById('view-container'));
  });

  const bodyMount = mountEl.querySelector('#sim-task-body');
  if (isSpeaking) {
    renderSpeakingTaskBody(bodyMount, mountEl, question, taskMeta, { strict, isMock });
  } else if (isWriting) {
    renderWritingTaskBody(bodyMount, mountEl, question, taskMeta, { strict, isMock });
  } else if (taskMeta.section === 'reading') {
    renderReadingTaskBody(bodyMount, mountEl, question);
  } else {
    renderListeningTaskBody(bodyMount, mountEl, question, taskMeta, { strict });
  }

  mountEl.querySelector('#cbt-primary-submit')?.addEventListener('click', async () => {
    if (uiState.isSubmitting) return;
    uiState.isSubmitting = true;
    const submitBtn = mountEl.querySelector('#cbt-primary-submit');
    if (submitBtn) submitBtn.disabled = true;

    try {
      if (isSpeaking) {
        if (uiState.speakingStage === 'recording' && typeof uiState._stopSpeakingRecFn === 'function') {
          await uiState._stopSpeakingRecFn();
        }
        const selfValRaw = mountEl.querySelector('#sp-self-check')?.value || '';
        const selfCheckScore = selfValRaw ? Number(selfValRaw) : null;
        const textVal = String(
          uiState.draftAnswer || mountEl.querySelector('#sp-transcript-input')?.value || ''
        ).trim();
        // No recording: never invent duration/confidence for a typed transcript
        const basePayload = uiState.recordedPayload || {
          durationSec: 0,
          pauseCount: 0,
          longestPauseMs: 0,
          activeSpeechMs: 0,
          audioCaptured: false
        };
        // Optional AI pronunciation scoring with the user's own key; any failure falls back to the rules
        let aiPronunciation = null;
        let aiError = null;
        const canUseAi =
          isAiPronunciationConfigured(uiState.appData) &&
          uiState.recordedPayload?.blob &&
          textVal &&
          !['PI', 'ASQ'].includes(question.taskCode);
        if (canUseAi) {
          const statusEl = mountEl.querySelector('#sp-rec-status');
          if (statusEl) statusEl.textContent = 'Status: Menilai pengucapan dengan AI...';
          if (submitBtn) submitBtn.textContent = 'Menilai...';
          try {
            const referenceText =
              question.taskCode === 'RA' ? question.prompt : question.taskCode === 'RS' ? question.audioText : textVal;
            aiPronunciation = await assessPronunciationWithAzure({
              key: uiState.appData.azureSpeechKey,
              region: uiState.appData.azureSpeechRegion,
              audioBlob: uiState.recordedPayload.blob,
              referenceText
            });
          } catch (err) {
            aiError = err?.message || 'tidak diketahui';
          }
        }
        const result = scoreSpeakingQuestion(question, {
          ...basePayload,
          transcript: textVal,
          selfCheckScore,
          aiPronunciation,
          aiError
        });
        handleScoredSubmission(mountEl, question, taskMeta, result.gseScore, result, { isMock });
      } else if (isWriting) {
        const liveVal = mountEl.querySelector('#wr-textarea')?.value;
        if (typeof liveVal === 'string') uiState.draftAnswer = liveVal;
        const result = scoreWritingQuestion(question, uiState.draftAnswer);
        handleScoredSubmission(mountEl, question, taskMeta, result.gseScore, result, { isMock });
      } else {
        const result = evaluateObjectiveDraft(question, uiState.draftAnswer);
        handleScoredSubmission(mountEl, question, taskMeta, result.gseScore, result, { isMock });
      }
    } finally {
      uiState.isSubmitting = false;
    }
  });

  if (isMock && !isSpeaking && !uiState.timerIntervalId) {
    startCountdownTimer(mountEl);
  }

  if (!isMock && uiState.lastResult) {
    wireResultPanelHandlers(mountEl, question, taskMeta, uiState.lastResult);
  }
}

function startCountdownTimer(mountEl, onExpire = null, onTick = null) {
  clearActiveTimer();
  const pill = mountEl.querySelector('#sim-timer-display');
  if (pill) pill.textContent = formatClock(uiState.timerSecondsLeft);
  const timerBtn = mountEl.querySelector('#sim-start-timer');
  if (timerBtn) timerBtn.textContent = 'Ulang timer';
  if (onTick) onTick(uiState.timerSecondsLeft);

  uiState.timerIntervalId = setInterval(() => {
    uiState.timerSecondsLeft -= 1;
    const el = mountEl.querySelector('#sim-timer-display');
    if (el) {
      el.textContent = formatClock(uiState.timerSecondsLeft);
      el.classList.toggle('is-urgent', uiState.timerSecondsLeft <= 10);
    }
    if (onTick) onTick(uiState.timerSecondsLeft);
    if (uiState.timerSecondsLeft <= 0) {
      clearActiveTimer();
      if (onExpire) onExpire();
    }
  }, 1000);
}

// True when the user gave no answer at all (nothing typed, picked, placed or recorded)
function isDraftEmpty(draft, payload) {
  const recorded = payload && ((Number(payload.activeSpeechMs) || 0) >= 800 || String(payload.transcript || '').trim());
  if (recorded) return false;
  if (draft === null || draft === undefined) return true;
  if (typeof draft === 'number') return draft < 0;
  if (typeof draft === 'string') return draft.trim() === '';
  if (Array.isArray(draft)) return draft.every((v) => v === null || v === undefined || String(v).trim() === '');
  if (typeof draft === 'object' && Array.isArray(draft.targetIds)) return draft.targetIds.length === 0;
  return false;
}

function handleScoredSubmission(mountEl, question, taskMeta, gseScore, resultObj, { isMock = false } = {}) {
  clearActiveTimer();
  clearAudioProgressTimer();
  audioEngine.stopAll();

  // A mock item skipped without any answer still scores 10 in the mock report,
  // but it is not practice: keep it out of Latihan progress and Catatan Salah
  const skippedInMock = isMock && isDraftEmpty(uiState.draftAnswer, uiState.recordedPayload);
  if (!skippedInMock) {
    const updated = recordQuestionAttempt(uiState.appData, question.id, question.taskCode, gseScore, resultObj);
    persistAppData(updated);
  }

  if (isMock) {
    advanceMockQuestion(question, gseScore, resultObj);
    return;
  }

  uiState.lastResult = resultObj;
  renderExamCard(mountEl, question, { isMock: false });
}

/* ---------------- SPEAKING BODY ---------------- */
function renderSpeakingTaskBody(bodyEl, mountEl, question, taskMeta, { strict, isMock }) {
  const hasAudioStimulus = ['RS', 'RL', 'ASQ', 'SGD', 'RTS'].includes(question.taskCode);
  const canReplay = !strict || uiState.audioPlayedCount === 0;
  const payload = uiState.recordedPayload;
  const speechInfo = getSpeechSupportInfo();

  let stimulusHtml = '';
  if (question.taskCode === 'PI' || question.taskCode === 'RA') {
    const textDisplay =
      question.taskCode === 'RA' && !isMock && uiState.senseGroupPreview && Array.isArray(question.senseGroups)
        ? question.senseGroups.map((ch) => `<span class="sense-group-chunk">${escapeHtml(ch)}</span>`).join(' ')
        : escapeHtml(question.prompt);

    stimulusHtml = `
      <div class="exam-instruction">
        ${
          question.taskCode === 'PI'
            ? `Kamu punya ${taskMeta.prepSeconds} detik persiapan dan ${taskMeta.responseSeconds} detik untuk memperkenalkan diri secara alami.`
            : `Persiapan ${taskMeta.prepSeconds} detik, lalu baca lantang teks berikut dalam ${taskMeta.responseSeconds} detik.`
        }
      </div>
      <div class="academic-passage">${textDisplay}</div>
      ${
        question.taskCode === 'RA' && !isMock
          ? `<div style="display:flex;gap:8px;flex-wrap:wrap;">
              <button type="button" id="sp-toggle-sense" class="btn btn-outline btn-sm">
                ${uiState.senseGroupPreview ? 'Sembunyikan Sense Groups' : 'Tampilkan Sense Groups (Panduan Jeda)'}
              </button>
              <button type="button" id="sp-listen-model" class="btn btn-outline btn-sm">Dengar Contoh Pengucapan</button>
            </div>`
          : ''
      }
    `;
  } else if (question.taskCode === 'DI') {
    stimulusHtml = `
      <div class="exam-instruction">
        Amati grafik/diagram di bawah selama ${taskMeta.prepSeconds} detik, lalu jelaskan poin-poin utamanya dalam ${taskMeta.responseSeconds} detik.
      </div>
      <div class="di-chart-wrap">${renderDescribeImageSvg(question.chartSpec)}</div>
    `;
  } else if (question.taskCode === 'RTS') {
    stimulusHtml = `
      <div class="exam-instruction">
        Baca dan dengarkan situasi berikut. Siapkan respons selama ${taskMeta.prepSeconds} detik, lalu bicara setelah bunyi beep selama ${taskMeta.responseSeconds} detik.
      </div>
      <div class="academic-passage">${escapeHtml(question.situationText)}</div>
      ${renderAudioPlayerBarHtml({ canReplay, showBeepInfo: true, audioPlayed: uiState.audioPlayedCount })}
    `;
  } else if (hasAudioStimulus) {
    stimulusHtml = `
      <div class="exam-instruction">
        ${
          question.taskCode === 'RS'
            ? 'Putar kalimat audio 1 kali, lalu ulangi kalimat persis seperti yang kamu dengar (15 detik).'
            : question.taskCode === 'RL'
              ? 'Putar rekaman kuliah, catat kata kunci, lalu ceritakan kembali dalam 40 detik.'
              : question.taskCode === 'ASQ'
                ? 'Dengarkan pertanyaan singkat lalu jawab dalam 1-3 kata (10 detik).'
                : 'Dengarkan diskusi 3 pembicara, catat poin tiap pembicara, lalu rangkum dalam 2 menit setelah bunyi beep.'
        }
      </div>
      ${renderAudioPlayerBarHtml({
        canReplay,
        showBeepInfo: Boolean(taskMeta.hasBeepBeforeRecord),
        audioPlayed: uiState.audioPlayedCount
      })}
      ${
        question.taskCode === 'SGD' && !strict
          ? `<details style="margin-top:4px;">
              <summary class="text-btn" style="padding-left:0;">Lihat Transkrip Diskusi 3 Pembicara (Mode Latihan)</summary>
              <div class="speaker-turns-list" style="margin-top:8px;">
                ${question.dialogue
                  .map(
                    (turn, idx) =>
                      `<div class="speaker-turn" data-sgd-turn="${idx}"><strong>${escapeHtml(turn.speaker)} (${escapeHtml(turn.name)}, ${escapeHtml(turn.role)}):</strong> ${escapeHtml(turn.text)}</div>`
                  )
                  .join('')}
              </div>
            </details>`
          : ''
      }
      ${
        question.taskCode === 'RL' && !strict
          ? `<details style="margin-top:4px;">
              <summary class="text-btn" style="padding-left:0;">Lihat Transkrip Kuliah (Mode Latihan)</summary>
              <div class="academic-passage" style="margin-top:8px;">${escapeHtml(question.audioText)}</div>
            </details>`
          : ''
      }
    `;
  }

  const recorderBoxHtml = `
    <div class="pte-status-box">
      <div class="pte-status-header">
        <span>Perekam Suara</span>
        <span id="sp-status-sub" class="muted-note" style="font-family:var(--font-mono);">
          ${
            uiState.speakingStage === 'recording'
              ? 'Merekam'
              : uiState.speakingStage === 'recorded'
                ? 'Selesai'
                : uiState.speakingStage === 'prep'
                  ? `Mulai dalam ${uiState.timerSecondsLeft} dtk`
                  : 'Siap'
          }
        </span>
      </div>

      <div class="pte-status-row">
        <div class="recording-indicator">
          <span class="rec-dot ${uiState.speakingStage === 'recording' ? 'is-live' : ''}"></span>
          <span id="sp-rec-status">${
            uiState.speakingStage === 'recording'
              ? 'Status: Merekam...'
              : uiState.speakingStage === 'recorded'
                ? 'Status: Selesai'
                : uiState.speakingStage === 'prep'
                  ? 'Status: Persiapan...'
                  : 'Status: Siap merekam'
          }</span>
        </div>
      </div>

      <div class="pte-progress-track" aria-label="Progres fase rekam">
        <div id="sp-rec-progress" class="pte-progress-fill" style="width:${
          uiState.speakingStage === 'recorded' ? 100 : 0
        }%"></div>
      </div>

      <div class="meter-wrap" aria-label="Level suara mikrofon">
        <div id="sp-meter-bar" class="meter-fill"></div>
      </div>

      <div class="speaking-flow-bar">
        <div class="speaking-primary-flow" role="group" aria-label="Alur berurutan Speaking">
          ${
            isMock || taskMeta.prepSeconds <= 0
              ? ''
              : `<button type="button" id="sp-btn-prep" class="btn btn-outline btn-sm" ${
                  uiState.speakingStage === 'recording' ? 'disabled' : ''
                }>Persiapan (${taskMeta.prepSeconds} dtk)</button>`
          }
          ${
            isMock
              ? ''
              : `<button type="button" id="sp-btn-record" class="btn btn-primary btn-sm" ${
                  uiState.speakingStage === 'recording' ? 'disabled' : ''
                }>Rekam</button>`
          }
          <button type="button" id="sp-btn-stop" class="btn btn-navy btn-sm" ${
            uiState.speakingStage !== 'recording' ? 'disabled' : ''
          }>${isMock ? 'Berhenti' : 'Selesai rekam'}</button>
        </div>
      </div>

      <div class="mic-mode-row speaking-secondary-tools">
        <label for="sp-capture-mode" class="muted-note" style="font-size:0.82rem;">Mode Mic:</label>
        <select id="sp-capture-mode" class="inline-select mic-mode-select" ${
          uiState.speakingStage === 'recording' ? 'disabled' : ''
        }>
          <option value="auto" ${getActiveMicCaptureMode() === 'auto' ? 'selected' : ''}>Otomatis (${
            isMobileDevice() ? 'HP: Transkrip Langsung' : 'PC: Audio + Transkrip'
          })</option>
          <option value="stt-only" ${getActiveMicCaptureMode() === 'stt-only' ? 'selected' : ''}>Transkrip Langsung (Anti Konflik Mic)</option>
          <option value="both" ${getActiveMicCaptureMode() === 'both' ? 'selected' : ''}>Rekam Audio + Transkrip (PC)</option>
        </select>
      </div>

      <p id="sp-mic-error" class="muted-note" aria-live="polite">${escapeHtml(uiState.speakingNotice || '')}</p>
    </div>
  `;

  const speechBannerHtml = !speechInfo.supported
    ? `<div class="stt-warning-banner" role="status">
        <strong>Info Transkrip Otomatis:</strong> ${escapeHtml(speechInfo.reasonId)}
        Rekaman suara tetap bisa diputar ulang bila perangkat mendukung. Skor Speaking butuh rekaman dengan transkrip, jadi di browser ini kotak <strong>Transkrip Manual</strong> dan <strong>Self-Check</strong> hanya jadi catatan latihan.
      </div>`
    : '';

  const playbackHtml = payload?.blobUrl
    ? `<div style="display:flex;flex-direction:column;gap:8px;">
        <label class="field-label">Putar ulang rekamanmu:</label>
        <audio src="${payload.blobUrl}" controls style="width:100%;max-width:460px;"></audio>
        ${
          uiState.serverGeminiAvailable && payload.blob
            ? `<div class="gemini-transcribe-row">
                <button type="button" id="sp-btn-gemini-transcribe" class="btn btn-outline btn-sm" ${
                  uiState.geminiTranscribeBusy ? 'disabled' : ''
                }>
                  ${uiState.geminiTranscribeBusy ? 'Mentranskrip via Gemini...' : 'Transkrip via Gemini (Server Lokal)'}
                </button>
                <span class="muted-note">Mengirim audio rekaman ke bridge lokal server.js.</span>
              </div>`
            : ''
        }
      </div>`
    : '';

  const speakingExtrasHtml = `
    ${speechBannerHtml}
    ${playbackHtml}
    <div>
      <label for="sp-transcript-input" class="field-label">
        ${
          isMock
            ? 'Transkrip Suara (otomatis dari rekaman, tidak bisa diedit saat Simulasi):'
            : speechInfo.supported
              ? 'Transkrip Suara (Otomatis via Chrome/Edge atau edit manual sebelum dinilai):'
              : 'Transkrip Jawaban Manual (untuk cek isi; skor Speaking butuh rekaman suara):'
        }
      </label>
      <textarea
        id="sp-transcript-input"
        rows="3"
        class="textarea-field"
        ${isMock ? 'readonly aria-readonly="true"' : ''}
        placeholder="${
          isMock
            ? 'Transkrip muncul otomatis saat kamu merekam.'
            : speechInfo.supported
              ? 'Saat merekam di Chrome/Edge desktop online, transkrip muncul di sini. Kamu juga bisa mengetik atau mengedit teksnya.'
              : 'Browser ini tidak mendukung transkrip otomatis live. Ketik apa yang kamu ucapkan di sini untuk cek isi jawaban.'
        }"
      >${escapeHtml(typeof uiState.draftAnswer === 'string' ? uiState.draftAnswer : payload?.transcript || '')}</textarea>
    </div>

    ${
      isMock
        ? ''
        : `<div class="speaking-secondary-tools">
      <label for="sp-self-check" class="muted-note">Self-Check 0-5 (catatan pribadi, tidak masuk skor):</label>
      <select id="sp-self-check" class="inline-select" style="margin:0;">
        <option value="">Otomatis dari suara &amp; transkrip</option>
        <option value="5">5 / 5 - Sangat lancar, jelas, dan lengkap</option>
        <option value="4">4 / 5 - Lancar, jeda minimal</option>
        <option value="3">3 / 5 - Cukup jelas, ada beberapa jeda</option>
        <option value="2">2 / 5 - Terputus-putus atau kurang lengkap</option>
        <option value="1">1 / 5 - Sangat terbata / isi minimal</option>
        <option value="0">0 / 5 - Tidak menjawab / tidak relevan</option>
      </select>
    </div>`
    }
  `;

  if (question.taskCode === 'DI') {
    bodyEl.innerHTML = `
      <div class="exam-instruction">
        Amati grafik/diagram di kiri selama ${taskMeta.prepSeconds} detik, lalu jelaskan poin-poin utamanya dalam ${taskMeta.responseSeconds} detik.
      </div>
      <div class="pte-di-split">
        <div class="di-chart-wrap">${renderDescribeImageSvg(question.chartSpec)}</div>
        ${recorderBoxHtml}
      </div>
      ${speakingExtrasHtml}
    `;
  } else {
    bodyEl.innerHTML = `
      ${stimulusHtml}
      ${recorderBoxHtml}
      ${speakingExtrasHtml}
    `;
  }

  const examRenderOpts = {
    isMock,
    itemIndex: isMock && uiState.mockSession ? uiState.mockSession.index : null,
    totalItems: isMock && uiState.mockSession ? uiState.mockSession.queue.length : null
  };

  bodyEl.querySelector('#sp-toggle-sense')?.addEventListener('click', () => {
    uiState.senseGroupPreview = !uiState.senseGroupPreview;
    renderExamCard(mountEl, question, examRenderOpts);
  });

  bodyEl.querySelector('#sp-capture-mode')?.addEventListener('change', (ev) => {
    persistAppData({ ...uiState.appData, micCaptureMode: ev.target.value });
  });

  bodyEl.querySelector('#sp-btn-gemini-transcribe')?.addEventListener('click', async () => {
    if (!payload?.blob || uiState.geminiTranscribeBusy) return;
    uiState.geminiTranscribeBusy = true;
    uiState.speakingNotice = 'Mengirim audio ke bridge lokal server.js untuk ditranskrip...';
    renderExamCard(mountEl, question, examRenderOpts);
    const trRes = await requestGeminiTranscription({
      blob: payload.blob,
      model: uiState.appData.geminiModel,
      serverProxyAvailable: uiState.serverGeminiAvailable
    });
    uiState.geminiTranscribeBusy = false;
    if (trRes.ok && trRes.transcript) {
      uiState.draftAnswer = trRes.transcript;
      if (uiState.recordedPayload) uiState.recordedPayload.transcript = trRes.transcript;
      uiState.speakingNotice = 'Transkrip via Gemini selesai. Kamu bisa mengedit teksnya sebelum klik Cek skor.';
    } else {
      uiState.speakingNotice = trRes.error || 'Gagal mentranskrip audio lewat Gemini lokal.';
    }
    renderExamCard(mountEl, question, examRenderOpts);
  });

  bodyEl.querySelector('#sp-listen-model')?.addEventListener('click', () => {
    audioEngine.speakText(question.prompt, {
      rate: uiState.appData.audioRate,
      accent: uiState.appData.audioAccent
    });
  });

  // Mock: like the real test, recording follows the audio automatically (prep and beep where the task has them)
  wireAudioPlayerButton(bodyEl, question, taskMeta, {
    strict,
    onAudioEnd: () => {
      if (!isMock || uiState.speakingStage !== 'ready') return;
      if (taskMeta.prepSeconds > 0) {
        startPrepFlow();
      } else if (taskMeta.hasBeepBeforeRecord) {
        audioEngine.playBeep(300, 880).then(() => startRecFlow());
      } else {
        startRecFlow();
      }
    }
  });

  const startRecFlow = async () => {
    const errEl = bodyEl.querySelector('#sp-mic-error');
    if (errEl) errEl.textContent = '';
    clearActiveTimer();
    const support = getSpeechSupportInfo();

    // Like the real test, the microphone closes after 3 seconds of silence (Pearson PTE Academic Test Tips)
    const silenceWatch = { lastVoiceAt: Date.now(), levelsSeen: false };

    try {
      uiState.speakingStage = 'recording';
      uiState.speakingNotice = support.supported
        ? ''
        : `${support.reasonId} Rekaman audio berjalan; transkrip bisa diisi manual setelah selesai.`;
      uiState.draftAnswer = '';
      uiState.recordedPayload = null;
      uiState.timerSecondsLeft = taskMeta.responseSeconds;
      const speechLang = uiState.appData.audioAccent === 'auto' ? 'en-US' : uiState.appData.audioAccent;
      const stopFn = await audioEngine.startRecording({
        lang: speechLang,
        mode: getActiveMicCaptureMode(),
        onStatus: (statusMsg) => {
          const stEl = mountEl.querySelector('#sp-rec-status');
          if (stEl) stEl.textContent = statusMsg;
        },
        onLevel: (pct) => {
          const bar = mountEl.querySelector('#sp-meter-bar');
          if (bar) bar.style.width = `${pct}%`;
          silenceWatch.levelsSeen = true;
          if (pct >= 9) silenceWatch.lastVoiceAt = Date.now(); // same speech threshold as the audio engine (rms > 0.025)
        },
        onTranscript: (liveText) => {
          if (liveText && liveText !== uiState.draftAnswer) silenceWatch.lastVoiceAt = Date.now();
          uiState.draftAnswer = liveText;
          const box = mountEl.querySelector('#sp-transcript-input');
          if (box) box.value = liveText;
        },
        onError: (msg) => {
          uiState.speakingNotice = msg;
          const liveErr = mountEl.querySelector('#sp-mic-error');
          if (liveErr) liveErr.textContent = msg;
        },
        onFallbackManual: (msg) => {
          uiState.speakingNotice = msg;
          const liveErr = mountEl.querySelector('#sp-mic-error');
          if (liveErr) liveErr.textContent = msg;
          const box = mountEl.querySelector('#sp-transcript-input');
          if (box) box.focus();
        }
      });
      uiState.stopMicFn = stopFn;
      renderExamCard(mountEl, question, examRenderOpts);
      if (!support.supported) {
        mountEl.querySelector('#sp-transcript-input')?.focus();
      }
      startCountdownTimer(
        mountEl,
        () => stopRecFlow(),
        (left) => {
          if (
            silenceWatch.levelsSeen &&
            Date.now() - silenceWatch.lastVoiceAt >= SILENCE_CLOSE_MS &&
            uiState.speakingStage === 'recording'
          ) {
            stopRecFlow({ closedBySilence: true });
            return;
          }
          const prog = mountEl.querySelector('#sp-rec-progress');
          if (prog) {
            const pct = Math.min(100, Math.round(((taskMeta.responseSeconds - left) / Math.max(1, taskMeta.responseSeconds)) * 100));
            prog.style.width = `${pct}%`;
          }
        }
      );
    } catch (err) {
      uiState.speakingStage = 'ready';
      const baseErr = err.message || 'Mikrofon tidak dapat diakses.';
      uiState.speakingNotice = `${baseErr} Tanpa mikrofon aktif, kamu tetap bisa mengetik transkrip untuk cek isi, tapi soal ini tidak diberi skor.`;
      const el = mountEl.querySelector('#sp-mic-error');
      if (el) el.textContent = uiState.speakingNotice;
      mountEl.querySelector('#sp-transcript-input')?.focus();
    }
  };

  const stopRecFlow = async ({ closedBySilence = false } = {}) => {
    clearActiveTimer();
    if (!uiState.stopMicFn) return;
    const stopFn = uiState.stopMicFn;
    uiState.stopMicFn = null;
    const statusEl = mountEl.querySelector('#sp-rec-status');
    if (statusEl) statusEl.textContent = 'Status: Menyelesaikan transkrip...';
    const stopBtn = mountEl.querySelector('#sp-btn-stop');
    if (stopBtn) stopBtn.disabled = true;

    const res = await stopFn();
    uiState.recordedPayload = res;
    if (res.transcript) {
      uiState.draftAnswer = res.transcript;
      uiState.speakingNotice =
        res.captureMode === 'stt-only'
          ? 'Transkrip suara berhasil ditangkap. Kamu dapat mengedit teksnya sebelum menghitung skor.'
          : 'Rekaman dan transkrip suara berhasil ditangkap. Kamu dapat mengedit teks transkrip sebelum menilai.';
    } else if (!uiState.draftAnswer) {
      if ((res.maxLevel || 0) > 4) {
        uiState.speakingNotice = `Suara terekam (level puncak ${res.maxLevel}%), tetapi browser tidak menghasilkan transkrip otomatis${
          res.sttError ? ` (${res.sttError})` : ''
        }. Silakan coba rekam lagi atau ketik transkrip manual.`;
      } else if (!uiState.speakingNotice) {
        uiState.speakingNotice =
          'Tidak ada ucapan yang tertranskrip. Cek izin mikrofon di Chrome/Edge desktop online, atau ketik transkrip manual.';
      }
    }
    if (closedBySilence) {
      uiState.speakingNotice = `Mikrofon tertutup karena diam 3 detik, sama seperti di ujian asli. ${uiState.speakingNotice || ''}`.trim();
    }
    uiState.speakingStage = 'recorded';
    renderExamCard(mountEl, question, examRenderOpts);
    if (!res.transcript && !uiState.draftAnswer) {
      mountEl.querySelector('#sp-transcript-input')?.focus();
    }
  };

  uiState._stopSpeakingRecFn = stopRecFlow;

  const startPrepFlow = () => {
    clearActiveTimer();
    uiState.speakingStage = 'prep';
    uiState.timerSecondsLeft = taskMeta.prepSeconds;
    const subEl = mountEl.querySelector('#sp-status-sub');
    const stEl = mountEl.querySelector('#sp-rec-status');
    if (stEl) stEl.textContent = 'Status: Persiapan...';
    startCountdownTimer(
      mountEl,
      async () => {
        if (taskMeta.hasBeepBeforeRecord) {
          await audioEngine.playBeep(300, 880);
        }
        startRecFlow();
      },
      (left) => {
        if (subEl) subEl.textContent = `Mulai dalam ${left} dtk`;
        const prog = mountEl.querySelector('#sp-rec-progress');
        if (prog) {
          const pct = Math.min(100, Math.round(((taskMeta.prepSeconds - left) / Math.max(1, taskMeta.prepSeconds)) * 100));
          prog.style.width = `${pct}%`;
        }
      }
    );
  };

  bodyEl.querySelector('#sp-btn-prep')?.addEventListener('click', () => startPrepFlow());

  bodyEl.querySelector('#sp-btn-record')?.addEventListener('click', () => startRecFlow());
  bodyEl.querySelector('#sp-btn-stop')?.addEventListener('click', () => stopRecFlow());

  bodyEl.querySelector('#sp-transcript-input')?.addEventListener('input', (ev) => {
    uiState.draftAnswer = ev.target.value;
  });

  if (isMock && uiState.speakingStage === 'ready' && !uiState.timerIntervalId) {
    if (hasAudioStimulus) {
      if (uiState.audioPlayedCount === 0) bodyEl.querySelector('#btn-play-stimulus')?.click();
    } else if (taskMeta.prepSeconds > 0) {
      startPrepFlow();
    } else {
      startRecFlow();
    }
  }
}

/* ---------------- WRITING BODY ---------------- */
function renderWritingTaskBody(bodyEl, mountEl, question, taskMeta, { strict, isMock }) {
  const minW = question.taskCode === 'SWT' ? 5 : question.taskCode === 'SST' ? 50 : 200;
  const maxW = question.taskCode === 'SWT' ? 75 : question.taskCode === 'SST' ? 70 : 300;
  const currentText = typeof uiState.draftAnswer === 'string' ? uiState.draftAnswer : '';
  const initialCount = countWordsInText(currentText);
  const canReplay = !strict || uiState.audioPlayedCount === 0;

  bodyEl.innerHTML = `
    <div class="exam-instruction">
      ${
        question.taskCode === 'SWT'
          ? 'Rangkum bacaan di bawah menjadi <strong>TEPAT SATU KALIMAT</strong> (5-75 kata, ideal 35-65 kata) dalam 10 menit.'
          : question.taskCode === 'SST'
            ? 'Dengarkan rekaman kuliah lalu tulis ringkasan <strong>50-70 kata</strong> dalam 10 menit.'
            : 'Tulis esai akademik sepanjang <strong>200-300 kata</strong> dalam 20 menit untuk menanggapi topik berikut.'
      }
    </div>

    ${
      question.taskCode === 'SST'
        ? `${renderAudioPlayerBarHtml({ canReplay, showBeepInfo: false, audioPlayed: uiState.audioPlayedCount })}
           ${
             !strict
               ? `<details><summary class="text-btn" style="padding-left:0;">Lihat Transkrip Audio (Mode Latihan)</summary><div class="academic-passage" style="margin-top:8px;">${escapeHtml(question.audioText)}</div></details>`
               : ''
           }`
        : `<div class="academic-passage">${escapeHtml(question.prompt).replace(/\n\n/g, '<br><br>')}</div>`
    }

    <div>
      <label for="wr-textarea" class="field-label">Kotak Jawaban (${taskMeta.shortName})</label>
      <textarea
        id="wr-textarea"
        rows="${question.taskCode === 'WE' ? 11 : 5}"
        class="textarea-field"
        spellcheck="false"
        placeholder="${
          question.taskCode === 'SWT'
            ? 'Tulis ringkasan tepat 1 kalimat berakhiran satu tanda titik...'
            : question.taskCode === 'SST'
              ? 'Tulis ringkasan kuliah 50-70 kata...'
              : 'Tulis esai 4 paragraf (200-300 kata)...'
        }"
      >${escapeHtml(currentText)}</textarea>
      <div class="pte-editor-footer">
        <div class="toolbar-btns">
          <button type="button" id="wr-cut" class="cbt-btn-subtle">Cut</button>
          <button type="button" id="wr-copy" class="cbt-btn-subtle">Copy</button>
          <button type="button" id="wr-paste" class="cbt-btn-subtle">Paste</button>
          <button type="button" id="wr-clear" class="cbt-btn-subtle">Clear</button>
        </div>
        <span id="wr-word-count" class="word-counter ${
          initialCount >= minW && initialCount <= maxW ? 'is-valid' : initialCount > 0 ? 'is-warn' : ''
        }">Total Word Count: ${initialCount} (target ${minW}-${maxW})</span>
      </div>
      <p id="wr-clipboard-note" class="muted-note" aria-live="polite" style="margin-top:4px;"></p>
    </div>
  `;

  if (question.taskCode === 'SST') {
    wireAudioPlayerButton(bodyEl, question, taskMeta, { strict });
  }

  const textarea = bodyEl.querySelector('#wr-textarea');
  const counterEl = bodyEl.querySelector('#wr-word-count');
  const noteEl = bodyEl.querySelector('#wr-clipboard-note');

  const updateCount = () => {
    uiState.draftAnswer = textarea.value;
    const wc = countWordsInText(textarea.value);
    counterEl.textContent = `Total Word Count: ${wc} (target ${minW}-${maxW})`;
    counterEl.classList.toggle('is-valid', wc >= minW && wc <= maxW);
    counterEl.classList.toggle('is-warn', wc > 0 && (wc < minW || wc > maxW));
  };

  textarea.addEventListener('input', updateCount);

  bodyEl.querySelector('#wr-cut')?.addEventListener('click', () => {
    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;
    if (start === end) {
      noteEl.textContent = 'Blok teks dulu untuk memakai Cut.';
      return;
    }
    uiState.editorClipboard = textarea.value.slice(start, end);
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(uiState.editorClipboard).catch(() => {});
    }
    textarea.value = textarea.value.slice(0, start) + textarea.value.slice(end);
    textarea.setSelectionRange(start, start);
    textarea.focus();
    updateCount();
  });

  bodyEl.querySelector('#wr-copy')?.addEventListener('click', () => {
    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;
    if (start === end) {
      noteEl.textContent = 'Blok teks dulu untuk memakai Copy.';
      return;
    }
    uiState.editorClipboard = textarea.value.slice(start, end);
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(uiState.editorClipboard).catch(() => {});
    }
    noteEl.textContent = 'Teks disalin ke clipboard.';
  });

  bodyEl.querySelector('#wr-paste')?.addEventListener('click', async () => {
    let pasteText = uiState.editorClipboard || '';
    if (navigator.clipboard && navigator.clipboard.readText) {
      try {
        const sysClip = await navigator.clipboard.readText();
        if (sysClip) pasteText = sysClip;
      } catch {
        // Fallback cleanly to internal editorClipboard
      }
    }
    if (!pasteText) {
      noteEl.textContent = 'Gunakan Ctrl+V atau salin teks memakai tombol Copy terlebih dahulu.';
      return;
    }
    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;
    textarea.value = textarea.value.slice(0, start) + pasteText + textarea.value.slice(end);
    textarea.setSelectionRange(start + pasteText.length, start + pasteText.length);
    textarea.focus();
    updateCount();
  });

  bodyEl.querySelector('#wr-clear')?.addEventListener('click', () => {
    textarea.value = '';
    updateCount();
    textarea.focus();
  });
}

/* ---------------- READING BODY ---------------- */
function renderReadingTaskBody(bodyEl, mountEl, question) {
  if (question.taskCode === 'FIB-DD') {
    const selections = Array.isArray(uiState.draftAnswer) ? uiState.draftAnswer : [];
    const renderedPassage = escapeHtml(question.template).replace(/\{\{(\d+)\}\}/g, (_, idxStr) => {
      const idx = Number(idxStr);
      const blank = question.blanks[idx];
      const chosen = selections[idx] || '';
      const opts = blank.options
        .map((opt) => `<option value="${escapeHtml(opt)}" ${chosen === opt ? 'selected' : ''}>${escapeHtml(opt)}</option>`)
        .join('');
      return `<select class="inline-select" data-fibdd-idx="${idx}" aria-label="Pilihan blank ${idx + 1}"><option value="">-- pilih --</option>${opts}</select>`;
    });

    bodyEl.innerHTML = `
      <div class="exam-instruction">Pilih satu kata paling tepat dari setiap dropdown untuk melengkapi teks berikut.</div>
      <div class="academic-passage">${renderedPassage}</div>
    `;

    bodyEl.querySelectorAll('[data-fibdd-idx]').forEach((sel) => {
      sel.addEventListener('change', () => {
        const current = Array.isArray(uiState.draftAnswer)
          ? uiState.draftAnswer
          : new Array(question.blanks.length).fill('');
        const next = [...current];
        next[Number(sel.dataset.fibddIdx)] = sel.value;
        uiState.draftAnswer = next;
      });
    });
    return;
  }

  if (question.taskCode === 'FIB-DND') {
    const placements = Array.from(
      { length: question.answers.length },
      (_, i) => (Array.isArray(uiState.draftAnswer) && uiState.draftAnswer[i]) || ''
    );
    const usedCounts = {};
    for (const w of placements) {
      if (w) usedCounts[w] = (usedCounts[w] || 0) + 1;
    }

    const renderedPassage = escapeHtml(question.template).replace(/\{\{(\d+)\}\}/g, (_, idxStr) => {
      const idx = Number(idxStr);
      const placedWord = placements[idx] || '';
      return `<button type="button" class="dnd-slot ${placedWord ? 'is-filled' : ''} ${
        uiState.activeDndSlot === idx ? 'is-active-slot' : ''
      }" data-dnd-slot="${idx}" aria-label="Blank ${idx + 1}: ${placedWord || 'kosong'}">${
        placedWord ? escapeHtml(placedWord) : `Blank ${idx + 1}`
      }</button>`;
    });

    bodyEl.innerHTML = `
      <div class="exam-instruction">
        Tarik kata dari kotak ke bagian kosong, atau klik kata di kotak lalu klik slot blank tujuan. Klik slot terisi untuk mengosongkannya.
      </div>
      <div class="academic-passage">${renderedPassage}</div>
      <div>
        <span class="field-label">Kotak Pilihan Kata (termasuk 3 kata pengecoh):</span>
        <div class="word-bank">
          ${question.wordBank
            .map((word) => {
              const isUsed = Boolean(usedCounts[word]);
              const isSel = uiState.selectedBankWord === word;
              return `<button type="button" draggable="${!isUsed}" class="bank-chip ${isSel ? 'is-selected' : ''} ${
                isUsed ? 'is-used' : ''
              }" data-bank-word="${escapeHtml(word)}" ${isUsed ? 'disabled' : ''}>${escapeHtml(word)}</button>`;
            })
            .join('')}
        </div>
      </div>
    `;

    bodyEl.querySelectorAll('[data-bank-word]').forEach((chip) => {
      chip.addEventListener('dragstart', (ev) => {
        ev.dataTransfer.setData('text/plain', chip.dataset.bankWord);
      });
      chip.addEventListener('click', () => {
        const w = chip.dataset.bankWord;
        if (uiState.activeDndSlot !== null) {
          const next = [...placements];
          next[uiState.activeDndSlot] = w;
          uiState.draftAnswer = next;
          uiState.activeDndSlot = null;
          uiState.selectedBankWord = null;
          renderReadingTaskBody(bodyEl, mountEl, question);
        } else {
          uiState.selectedBankWord = uiState.selectedBankWord === w ? null : w;
          renderReadingTaskBody(bodyEl, mountEl, question);
        }
      });
    });

    bodyEl.querySelectorAll('[data-dnd-slot]').forEach((slot) => {
      const idx = Number(slot.dataset.dndSlot);
      slot.addEventListener('dragover', (ev) => ev.preventDefault());
      slot.addEventListener('drop', (ev) => {
        ev.preventDefault();
        const droppedWord = ev.dataTransfer.getData('text/plain');
        if (!droppedWord) return;
        const next = [...placements];
        next[idx] = droppedWord;
        uiState.draftAnswer = next;
        uiState.selectedBankWord = null;
        renderReadingTaskBody(bodyEl, mountEl, question);
      });
      slot.addEventListener('click', () => {
        const next = [...placements];
        if (uiState.selectedBankWord) {
          next[idx] = uiState.selectedBankWord;
          uiState.draftAnswer = next;
          uiState.selectedBankWord = null;
          uiState.activeDndSlot = null;
        } else if (next[idx]) {
          next[idx] = '';
          uiState.draftAnswer = next;
        } else {
          uiState.activeDndSlot = uiState.activeDndSlot === idx ? null : idx;
        }
        renderReadingTaskBody(bodyEl, mountEl, question);
      });
    });
    return;
  }

  if (question.taskCode === 'RO') {
    const stateObj = uiState.draftAnswer || { sourceIds: [], targetIds: [] };
    const sentenceMap = new Map(question.sentences.map((s) => [s.id, s]));

    bodyEl.innerHTML = `
      <div class="exam-instruction">
        Susun kalimat menjadi paragraf utuh di panel kanan (Target). Pakai tombol panah atau drag ke kanan, lalu atur urutan Atas/Bawah.
      </div>
      <div class="ro-grid">
        <div class="ro-panel" data-ro-drop="source">
          <h3>Source (Acak)</h3>
          ${
            stateObj.sourceIds.length === 0
              ? '<p class="muted-note">Semua kotak sudah dipindahkan ke Target.</p>'
              : stateObj.sourceIds
                  .map((id) => {
                    const s = sentenceMap.get(id);
                    return `
                      <div class="ro-item" draggable="true" data-ro-drag="${id}">
                        <span>${escapeHtml(s.text)}</span>
                        <div class="ro-item-actions">
                          <button type="button" class="btn btn-outline btn-sm" data-ro-to-target="${id}">Pindah ke Target</button>
                        </div>
                      </div>
                    `;
                  })
                  .join('')
          }
        </div>

        <div class="ro-panel" data-ro-drop="target">
          <h3>Target (Urutan Jawabanmu)</h3>
          ${
            stateObj.targetIds.length === 0
              ? '<p class="muted-note">Belum ada kalimat dipilih. Klik "Pindah ke Target" atau tarik kotak ke sini.</p>'
              : stateObj.targetIds
                  .map((id, idx) => {
                    const s = sentenceMap.get(id);
                    return `
                      <div class="ro-item" draggable="true" data-ro-drag="${id}">
                        <span><strong>${idx + 1}.</strong> ${escapeHtml(s.text)}</span>
                        <div class="ro-item-actions">
                          <button type="button" class="btn btn-outline btn-sm" data-ro-up="${idx}" ${idx === 0 ? 'disabled' : ''}>Naik</button>
                          <button type="button" class="btn btn-outline btn-sm" data-ro-down="${idx}" ${
                            idx === stateObj.targetIds.length - 1 ? 'disabled' : ''
                          }>Turun</button>
                          <button type="button" class="btn btn-outline btn-sm" data-ro-to-source="${id}">Kembalikan</button>
                        </div>
                      </div>
                    `;
                  })
                  .join('')
          }
        </div>
      </div>
    `;

    // Sync score answer array seamlessly whenever RO changes
    const syncRoState = (sourceIds, targetIds) => {
      uiState.draftAnswer = { sourceIds, targetIds };
      renderReadingTaskBody(bodyEl, mountEl, question);
    };

    bodyEl.querySelectorAll('[data-ro-to-target]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.roToTarget;
        syncRoState(
          stateObj.sourceIds.filter((x) => x !== id),
          [...stateObj.targetIds, id]
        );
      });
    });

    bodyEl.querySelectorAll('[data-ro-to-source]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.roToSource;
        syncRoState(
          [...stateObj.sourceIds, id],
          stateObj.targetIds.filter((x) => x !== id)
        );
      });
    });

    bodyEl.querySelectorAll('[data-ro-up]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const i = Number(btn.dataset.roUp);
        if (i <= 0) return;
        const nextT = [...stateObj.targetIds];
        [nextT[i - 1], nextT[i]] = [nextT[i], nextT[i - 1]];
        syncRoState(stateObj.sourceIds, nextT);
      });
    });

    bodyEl.querySelectorAll('[data-ro-down]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const i = Number(btn.dataset.roDown);
        if (i >= stateObj.targetIds.length - 1) return;
        const nextT = [...stateObj.targetIds];
        [nextT[i], nextT[i + 1]] = [nextT[i + 1], nextT[i]];
        syncRoState(stateObj.sourceIds, nextT);
      });
    });

    bodyEl.querySelectorAll('[data-ro-drag]').forEach((el) => {
      el.addEventListener('dragstart', (ev) => {
        ev.dataTransfer.setData('text/plain', el.dataset.roDrag);
      });
    });

    bodyEl.querySelectorAll('[data-ro-drop]').forEach((panel) => {
      panel.addEventListener('dragover', (ev) => ev.preventDefault());
      panel.addEventListener('drop', (ev) => {
        ev.preventDefault();
        const id = ev.dataTransfer.getData('text/plain');
        if (!id || !sentenceMap.has(id)) return;
        if (panel.dataset.roDrop === 'target' && !stateObj.targetIds.includes(id)) {
          syncRoState(
            stateObj.sourceIds.filter((x) => x !== id),
            [...stateObj.targetIds, id]
          );
        } else if (panel.dataset.roDrop === 'source' && !stateObj.sourceIds.includes(id)) {
          syncRoState(
            [...stateObj.sourceIds, id],
            stateObj.targetIds.filter((x) => x !== id)
          );
        }
      });
    });
    return;
  }

  // MCMA-R or MCSA-R
  const isMulti = question.taskCode === 'MCMA-R';
  const selectedArr = Array.isArray(uiState.draftAnswer) ? uiState.draftAnswer : [];

  bodyEl.innerHTML = `
    <div class="exam-instruction">
      ${
        isMulti
          ? 'Pilih LEBIH DARI SATU jawaban yang benar. Hati-hati: pilihan salah mengurangi poin pilihan benar (negative marking).'
          : 'Pilih SATU jawaban yang paling tepat berdasarkan bacaan.'
      }
    </div>
    <div class="academic-passage">${escapeHtml(question.passage).replace(/\n\n/g, '<br><br>')}</div>
    <div>
      <p style="font-weight:700;margin-bottom:10px;">${escapeHtml(question.question)}</p>
      <div class="options-list">
        ${question.options
          .map((opt, idx) => {
            const checked = isMulti ? selectedArr.includes(idx) : uiState.draftAnswer === idx;
            return `
              <label class="option-row">
                <input type="${isMulti ? 'checkbox' : 'radio'}" name="mc-opt-${question.id}" value="${idx}" ${
              checked ? 'checked' : ''
            } />
                <span>${escapeHtml(opt)}</span>
              </label>
            `;
          })
          .join('')}
      </div>
    </div>
  `;

  bodyEl.querySelectorAll(`input[name="mc-opt-${question.id}"]`).forEach((inp) => {
    inp.addEventListener('change', () => {
      const idx = Number(inp.value);
      if (isMulti) {
        const cur = new Set(Array.isArray(uiState.draftAnswer) ? uiState.draftAnswer : []);
        if (inp.checked) cur.add(idx);
        else cur.delete(idx);
        uiState.draftAnswer = [...cur];
      } else {
        uiState.draftAnswer = idx;
      }
    });
  });
}

// Helper for evaluating objective items including Reorder Paragraph object state
function evaluateObjectiveDraft(question, draftAnswer) {
  if (question.taskCode === 'RO' && draftAnswer && !Array.isArray(draftAnswer)) {
    return scoreObjectiveQuestion(question, draftAnswer.targetIds || []);
  }
  return scoreObjectiveQuestion(question, draftAnswer);
}

/* ---------------- LISTENING BODY ---------------- */
function renderListeningTaskBody(bodyEl, mountEl, question, taskMeta, { strict }) {
  const canReplay = !strict || uiState.audioPlayedCount === 0;
  const audioBar = renderAudioPlayerBarHtml({
    canReplay,
    showBeepInfo: question.taskCode === 'SMW',
    audioPlayed: uiState.audioPlayedCount
  });

  if (question.taskCode === 'FIB-L') {
    const inputs = Array.isArray(uiState.draftAnswer) ? uiState.draftAnswer : [];
    const rendered = escapeHtml(question.displayTemplate).replace(/\{\{(\d+)\}\}/g, (_, idxStr) => {
      const idx = Number(idxStr);
      const val = inputs[idx] || '';
      return `<input type="text" class="inline-blank-input" data-fibl-idx="${idx}" value="${escapeHtml(val)}" placeholder="kata ${idx + 1}" aria-label="Ketik kata hilang ${idx + 1}" autocomplete="off" />`;
    });

    bodyEl.innerHTML = `
      <div class="exam-instruction">Dengarkan rekaman lalu ketik kata yang hilang langsung pada kotak kosong. Cek ejaan dan akhiran -s/-ed!</div>
      ${audioBar}
      <div class="academic-passage">${rendered}</div>
    `;

    wireAudioPlayerButton(bodyEl, question, taskMeta, { strict });
    bodyEl.querySelectorAll('[data-fibl-idx]').forEach((inp) => {
      inp.addEventListener('input', () => {
        const next = [...(Array.isArray(uiState.draftAnswer) ? uiState.draftAnswer : [])];
        next[Number(inp.dataset.fiblIdx)] = inp.value;
        uiState.draftAnswer = next;
      });
    });
    return;
  }

  if (question.taskCode === 'HIW') {
    const clickedSet = new Set(Array.isArray(uiState.draftAnswer) ? uiState.draftAnswer : []);
    const words = question.displayText.split(/\s+/);
    const wordsHtml = words
      .map((w, idx) => {
        const active = clickedSet.has(idx);
        return `<button type="button" class="hiw-word ${active ? 'is-highlighted' : ''}" data-hiw-idx="${idx}" aria-pressed="${active}">${escapeHtml(w)}</button>`;
      })
      .join(' ');

    bodyEl.innerHTML = `
      <div class="exam-instruction">
        Klik kata tunggal yang bunyinya BERBEDA dari rekaman audio. Ada negative marking: jangan asal mengklik kata yang meragukan.
      </div>
      ${audioBar}
      <div class="hiw-passage">${wordsHtml}</div>
    `;

    wireAudioPlayerButton(bodyEl, question, taskMeta, { strict });
    bodyEl.querySelectorAll('[data-hiw-idx]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.hiwIdx);
        const set = new Set(Array.isArray(uiState.draftAnswer) ? uiState.draftAnswer : []);
        if (set.has(idx)) set.delete(idx);
        else set.add(idx);
        uiState.draftAnswer = [...set];
        const pressed = set.has(idx);
        btn.classList.toggle('is-highlighted', pressed);
        btn.setAttribute('aria-pressed', String(pressed));
      });
    });
    return;
  }

  if (question.taskCode === 'WFD') {
    const typed = typeof uiState.draftAnswer === 'string' ? uiState.draftAnswer : '';
    bodyEl.innerHTML = `
      <div class="exam-instruction">Dengarkan satu kalimat singkat lalu ketik persis seperti yang kamu dengar. Awali huruf kapital dan akhiri titik.</div>
      ${audioBar}
      <div>
        <label for="wfd-input" class="field-label">Kalimat Dikte (Word Count: <span id="wfd-wc">${countWordsInText(typed)}</span>)</label>
        <textarea id="wfd-input" rows="3" class="textarea-field" spellcheck="false" placeholder="Ketik kalimat yang kamu dengar di sini...">${escapeHtml(typed)}</textarea>
      </div>
    `;

    wireAudioPlayerButton(bodyEl, question, taskMeta, { strict });
    const inp = bodyEl.querySelector('#wfd-input');
    const wcEl = bodyEl.querySelector('#wfd-wc');
    inp.addEventListener('input', () => {
      uiState.draftAnswer = inp.value;
      wcEl.textContent = String(countWordsInText(inp.value));
    });
    return;
  }

  // MCMA-L, MCSA-L, HCS, SMW
  const isMulti = question.taskCode === 'MCMA-L';
  const selectedArr = Array.isArray(uiState.draftAnswer) ? uiState.draftAnswer : [];
  const promptTitle =
    question.taskCode === 'HCS'
      ? 'Pilih satu paragraf ringkasan yang paling akurat menggambarkan rekaman:'
      : question.taskCode === 'SMW'
        ? `Topik: ${question.topic}. Pilih kata/frasa yang tepat untuk menggantikan bunyi BEEP di akhir audio:`
        : question.question;

  bodyEl.innerHTML = `
    <div class="exam-instruction">
      ${
        isMulti
          ? 'Dengarkan rekaman lalu pilih lebih dari satu jawaban benar (berlaku negative marking).'
          : question.taskCode === 'SMW'
            ? 'Dengarkan rekaman hingga bunyi BEEP di bagian akhir, lalu pilih pelengkap yang paling logis.'
            : 'Dengarkan rekaman sekali dan pilih satu jawaban yang paling tepat.'
      }
    </div>
    ${audioBar}
    <div>
      <p style="font-weight:700;margin-bottom:10px;">${escapeHtml(promptTitle)}</p>
      <div class="options-list">
        ${question.options
          .map((opt, idx) => {
            const checked = isMulti ? selectedArr.includes(idx) : uiState.draftAnswer === idx;
            return `
              <label class="option-row">
                <input type="${isMulti ? 'checkbox' : 'radio'}" name="ls-opt-${question.id}" value="${idx}" ${
              checked ? 'checked' : ''
            } />
                <span>${escapeHtml(opt)}</span>
              </label>
            `;
          })
          .join('')}
      </div>
    </div>
    ${
      !strict
        ? `<details><summary class="text-btn" style="padding-left:0;">Lihat Transkrip Audio (Mode Latihan)</summary><div class="academic-passage" style="margin-top:8px;">${escapeHtml(
            question.audioText || `${question.audioTextBeforeBeep} [BEEP: ${question.missingPhrase}]`
          )}</div></details>`
        : ''
    }
  `;

  wireAudioPlayerButton(bodyEl, question, taskMeta, { strict });
  bodyEl.querySelectorAll(`input[name="ls-opt-${question.id}"]`).forEach((inp) => {
    inp.addEventListener('change', () => {
      const idx = Number(inp.value);
      if (isMulti) {
        const cur = new Set(Array.isArray(uiState.draftAnswer) ? uiState.draftAnswer : []);
        if (inp.checked) cur.add(idx);
        else cur.delete(idx);
        uiState.draftAnswer = [...cur];
      } else {
        uiState.draftAnswer = idx;
      }
    });
  });
}

function renderAudioPlayerBarHtml({ canReplay, showBeepInfo, audioPlayed }) {
  return `
    <div class="pte-status-box">
      <div class="pte-status-header">
        <span>Audio soal</span>
        <span class="muted-note" style="font-variant-numeric:tabular-nums;font-size:0.76rem;">
          ${uiState.appData.audioRate}x | ${escapeHtml(uiState.appData.audioAccent)}${
            showBeepInfo ? ' | BEEP' : ''
          }${audioPlayed > 0 ? ` | ${audioPlayed}x` : ''}
        </span>
      </div>
      <div class="pte-status-row">
        <span id="audio-play-status" aria-live="polite" style="font-weight:600;">
          ${canReplay ? 'Status: Siap diputar' : 'Status: Selesai (hanya 1x putar)'}
        </span>
      </div>
      <div class="pte-progress-track" aria-hidden="true">
        <div id="audio-progress-fill" class="pte-progress-fill" style="width:${canReplay ? 0 : 100}%"></div>
      </div>
      <div style="display:flex;gap:8px;flex-wrap:wrap;">
        <button type="button" id="btn-play-stimulus" class="btn btn-teal btn-sm" ${canReplay ? '' : 'disabled'}>
          ${audioPlayed > 0 ? 'Putar lagi' : 'Putar audio'}
        </button>
        <button type="button" id="btn-stop-stimulus" class="cbt-btn-subtle">Berhenti</button>
      </div>
    </div>
  `;
}

function wireAudioPlayerButton(bodyEl, question, taskMeta, { strict, onAudioEnd = null }) {
  const playBtn = bodyEl.querySelector('#btn-play-stimulus');
  const stopBtn = bodyEl.querySelector('#btn-stop-stimulus');
  const statusEl = bodyEl.querySelector('#audio-play-status');
  const progressFill = bodyEl.querySelector('#audio-progress-fill');

  playBtn?.addEventListener('click', () => {
    if (strict && uiState.audioPlayedCount > 0) return;
    uiState.audioPlayedCount += 1;
    if (strict) playBtn.disabled = true;
    if (statusEl) statusEl.textContent = 'Status: Memutar audio...';

    const rawText =
      question.taskCode === 'SGD'
        ? question.dialogue.map((t) => t.text).join(' ')
        : question.situationText || question.audioTextBeforeBeep || question.spokenText || question.audioText || '';
    const estDurationMs = Math.max(2500, (countWordsInText(rawText) / (2.5 * (Number(uiState.appData.audioRate) || 1))) * 1000);
    const playStart = Date.now();
    clearAudioProgressTimer();
    if (progressFill) progressFill.style.width = '5%';
    uiState.audioProgressTimerId = setInterval(() => {
      if (!progressFill || !document.contains(progressFill)) {
        clearAudioProgressTimer();
        return;
      }
      const pct = Math.min(95, Math.round(((Date.now() - playStart) / estDurationMs) * 100));
      progressFill.style.width = `${pct}%`;
    }, 200);

    const opts = {
      rate: uiState.appData.audioRate,
      accent: uiState.appData.audioAccent,
      trailingBeep: question.taskCode === 'SMW' || Boolean(taskMeta.hasBeepBeforeRecord),
      onEnd: () => {
        clearAudioProgressTimer();
        if (progressFill) progressFill.style.width = '100%';
        if (statusEl) statusEl.textContent = 'Status: Selesai';
        bodyEl.querySelectorAll('.speaker-turn').forEach((el) => el.classList.remove('is-speaking'));
        if (typeof onAudioEnd === 'function') onAudioEnd();
      },
      onError: (msg) => {
        clearAudioProgressTimer();
        uiState.audioPlayedCount = Math.max(0, uiState.audioPlayedCount - 1);
        if (playBtn) playBtn.disabled = false;
        if (progressFill) progressFill.style.width = '0%';
        if (statusEl) statusEl.textContent = msg;
      }
    };

    if (question.taskCode === 'SGD') {
      audioEngine.speakDialogue(question.dialogue, {
        ...opts,
        onTurnStart: (turnIdx, turn) => {
          if (statusEl) statusEl.textContent = `Status: Memutar (${turn.speaker} - ${turn.name})`;
          bodyEl.querySelectorAll('.speaker-turn').forEach((el, idx) => {
            el.classList.toggle('is-speaking', idx === turnIdx);
          });
        }
      });
    } else if (question.taskCode === 'RTS') {
      audioEngine.speakText(question.situationText, opts);
    } else if (question.taskCode === 'SMW') {
      audioEngine.speakText(question.audioTextBeforeBeep, opts);
    } else if (question.taskCode === 'HIW') {
      audioEngine.speakText(question.spokenText, opts);
    } else {
      audioEngine.speakText(question.audioText, opts);
    }
  });

  stopBtn?.addEventListener('click', () => {
    clearAudioProgressTimer();
    audioEngine.stopTts();
    if (statusEl) statusEl.textContent = 'Status: Dihentikan';
  });
}

/* ---------------- RESULT PANEL & OPTIONAL GEMINI REVIEW ---------------- */
function renderResultPanelHtml(question, taskMeta, res) {
  const target = Number(uiState.appData.targetScore) || 40;
  const gse = typeof res.gseScore === 'number' ? res.gseScore : null;
  const progressReport = computeIntegratedScoreReport(uiState.appData.attempts, ALL_BANK_QUESTIONS, PTE_TASK_TYPES);
  const statusBadge =
    gse === null
      ? '<span class="tag tag-navy">Tidak dinilai</span>'
      : res.contentGateTriggered
        ? '<span class="tag tag-err">Content Gate (Skor 10)</span>'
        : // One item is not an overall score, so no per-question "pass"/WHV label
          '<span class="tag tag-navy">Estimasi per soal</span>';

  const gseScaleHtml =
    gse !== null
      ? (() => {
          const fillPct = Math.max(0, Math.min(100, Math.round(((gse - 10) / 80) * 100)));
          const targetPinPct = Math.max(0, Math.min(100, Math.round(((target - 10) / 80) * 100)));
          return `<div class="gse-scale-wrap" aria-label="Posisi skor pada skala 10 sampai 90">
            <div class="gse-scale-bar">
              <div class="gse-scale-fill" style="width:${fillPct}%"></div>
              <span class="gse-scale-pin" style="left:${targetPinPct}%" title="Target ${target}"></span>
            </div>
            <div class="gse-scale-ticks">
              <span>10</span>
              <span>Target: ${target}</span>
              <span>90 GSE</span>
            </div>
          </div>`;
        })()
      : '';

  let traitsHtml = '';
  if (Array.isArray(res.traitScores) && res.traitScores.length > 0) {
    traitsHtml = `<div class="traits-grid">
      ${res.traitScores
        .map((tr) => {
          const isNotEvaluated = Boolean(tr.notEvaluated);
          const pct = isNotEvaluated ? 0 : Math.max(0, Math.min(100, Math.round((tr.ratio || 0) * 100)));
          const uncounted = tr.counted === false || isNotEvaluated;
          const note = tr.note
            ? tr.note
            : isNotEvaluated
              ? 'Tidak dinilai (soal tanpa key points)'
              : tr.counted === false
                ? 'Feedback saja (tidak dihitung: Content Gate / Form 0)'
                : '';
          return `
            <div class="trait-scale-card ${uncounted ? 'is-uncounted' : ''}">
              <div class="trait-scale-top">
                <span class="muted-note" style="font-size:0.82rem;font-weight:700;">${escapeHtml(tr.label || tr.key)}</span>
                <strong style="font-variant-numeric:tabular-nums;font-size:0.95rem;">${escapeHtml(tr.display || (tr.max ? `${tr.score ?? 0}/${tr.max}` : `${pct}%`))}</strong>
              </div>
              <div class="trait-scale-bar" aria-hidden="true">
                <div class="trait-scale-fill" style="width:${pct}%"></div>
              </div>
              ${note ? `<span class="muted-note" style="font-size:0.8rem;">${escapeHtml(note)}</span>` : ''}
            </div>
          `;
        })
        .join('')}
    </div>`;
  } else if (res.traits) {
    traitsHtml = `<div class="traits-grid">
      ${Object.entries(res.traits)
        .map(
          ([k, v]) => `
          <div class="trait-box">
            <div class="muted-note" style="text-transform:uppercase;font-size:0.8rem;font-weight:700;">${escapeHtml(k)}</div>
            <div style="font-size:1.15rem;font-weight:700;font-variant-numeric:tabular-nums;">${v === null || v === undefined ? 'N/A' : `${v}%`}</div>
          </div>
        `
        )
        .join('')}
    </div>`;
  }

  const warningsHtml =
    Array.isArray(res.warnings) && res.warnings.length
      ? `<div class="card" style="background:var(--err-soft);border-color:var(--err);padding:12px;">
          <strong style="color:var(--err-text);">Catatan Penting / Jebakan Skor:</strong>
          <ul style="margin:6px 0 0 18px;color:var(--err-text);">
            ${res.warnings.map((w) => `<li>${escapeHtml(w)}</li>`).join('')}
          </ul>
        </div>`
      : '';

  const diffHtml =
    res.diff && Array.isArray(res.diff.tokens) && res.diff.tokens.length
      ? `<div>
          <span class="field-label">Perbandingan Kata (Hijau = cocok, Merah = terlewat, Kuning = kata tambahan):</span>
          <div class="diff-tokens">
            ${res.diff.tokens
              .map((t) => `<span class="diff-tok ${t.status}">${escapeHtml(t.word)}</span>`)
              .join('')}
          </div>
        </div>`
      : '';

  let answerKeyHtml = '';
  if (question.taskCode === 'FIB-DD' && Array.isArray(res.itemDetails)) {
    answerKeyHtml = `<div><span class="field-label">Kunci &amp; Pembahasan per Blank:</span>
      <ul style="margin:6px 0 0 18px;">
        ${res.itemDetails
          .map(
            (d) =>
              `<li>Blank ${d.index + 1}: jawabanmu <strong>${escapeHtml(d.chosen || '(kosong)')}</strong>, kunci <strong>${escapeHtml(d.expected)}</strong> (${
                d.isCorrect ? 'Benar' : 'Salah'
              }) - ${escapeHtml(d.explanationId)}</li>`
          )
          .join('')}
      </ul></div>`;
  } else if ((question.taskCode === 'FIB-DND' || question.taskCode === 'FIB-L') && Array.isArray(res.itemDetails)) {
    answerKeyHtml = `<div><span class="field-label">Kunci Jawaban:</span>
      <p class="helper-text">${res.itemDetails
        .map(
          (d) =>
            `#${d.index + 1}: <strong>${escapeHtml(d.expected)}</strong> (kamu: ${escapeHtml(d.chosen || 'kosong')})`
        )
        .join(' | ')}</p>
      <p class="helper-text" style="margin-top:6px;">${escapeHtml(question.explanationId || '')}</p></div>`;
  } else if (question.taskCode === 'RO') {
    const seq = (question.correctOrder || [])
      .map((id, i) => {
        const sent = question.sentences.find((s) => s.id === id);
        return `<li><strong>${i + 1}.</strong> ${escapeHtml(sent ? sent.text : id)}</li>`;
      })
      .join('');
    answerKeyHtml = `<div>
      <span class="field-label">Urutan Paragraf Benar:</span>
      <ol style="margin:6px 0 8px 18px;">${seq}</ol>
      <ul style="margin:0 0 0 18px;color:var(--text-secondary);font-size:0.9rem;">
        ${(question.pairExplanations || []).map((ex) => `<li>${escapeHtml(ex)}</li>`).join('')}
      </ul>
    </div>`;
  } else if (question.taskCode === 'HIW') {
    const list = (question.incorrectWordIndices || [])
      .map((idx) => {
        const w = question.displayText.split(/\s+/)[idx];
        return `<li>Kata "<strong>${escapeHtml(w)}</strong>" seharusnya "<strong>${escapeHtml(question.corrections[idx])}</strong>"</li>`;
      })
      .join('');
    answerKeyHtml = `<div><span class="field-label">Kata yang Diubah pada Audio:</span><ul style="margin:6px 0 0 18px;">${list}</ul></div>`;
  } else if (question.modelAnswer) {
    answerKeyHtml = `<div>
      <span class="field-label">Model Answer (Contoh Jawaban Skor Tinggi):</span>
      <div class="academic-passage" style="margin-top:4px;">${escapeHtml(question.modelAnswer).replace(/\n\n/g, '<br><br>')}</div>
      ${question.explanationId ? `<p class="helper-text" style="margin-top:6px;">${escapeHtml(question.explanationId)}</p>` : ''}
    </div>`;
  } else if (question.explanationId) {
    answerKeyHtml = `<p class="helper-text"><strong>Pembahasan:</strong> ${escapeHtml(question.explanationId)}</p>`;
  }

  const canGemini = ['speaking', 'writing'].includes(taskMeta.section) || taskMeta.code === 'SST';

  return `
    <div class="result-panel">
      <div class="score-banner">
        <div>
          <span class="muted-note">Hasil Penilaian Instan (${escapeHtml(taskMeta.shortName)})</span>
          <div style="display:flex;align-items:center;gap:12px;margin-top:4px;">
            <span class="gse-badge">${gse !== null ? `${gse} / 90 GSE` : 'Selesai'}</span>
            ${statusBadge}
          </div>
          ${res.summaryId ? `<p class="helper-text" style="margin-top:4px;">${escapeHtml(res.summaryId)}</p>` : ''}
        </div>
        ${
          canGemini
            ? `<button type="button" id="btn-gemini-review" class="btn btn-outline btn-sm" ${uiState.geminiBusy ? 'disabled' : ''}>
                ${uiState.geminiBusy ? 'Meminta Review...' : 'Minta Review Detail (Gemini Opsional)'}
              </button>`
            : ''
        }
      </div>

      ${gseScaleHtml}
      ${traitsHtml}
      ${
        res.lowConfidence
          ? `<div class="partial-estimate-banner"><strong>Kepercayaan Rendah:</strong> Soal ini belum memiliki key points sehingga trait Content tidak dinilai.</div>`
          : ''
      }
      ${warningsHtml}
      ${diffHtml}
      ${answerKeyHtml}

      <div class="disclaimer-box">
        <strong>Cakupan progres saat ini:</strong> ${progressReport.coveragePercent}% dari total bobot tipe soal${
          progressReport.isPartialEstimate ? ' (Estimasi Parsial — belum mewakili tes penuh).' : '.'
        }
      </div>

      ${
        uiState.geminiStatusText
          ? `<p class="muted-note">${escapeHtml(uiState.geminiStatusText)}</p>`
          : ''
      }
      ${
        uiState.geminiFeedback
          ? `<div class="card" style="background:var(--bg-subtle);padding:14px;">
              <strong>Ulasan Tambahan Gemini:</strong>
              <p style="white-space:pre-wrap;margin-top:6px;font-size:0.92rem;">${escapeHtml(uiState.geminiFeedback)}</p>
            </div>`
          : ''
      }
    </div>
  `;
}

function wireResultPanelHandlers(mountEl, question, taskMeta, res) {
  mountEl.querySelector('#btn-gemini-review')?.addEventListener('click', async () => {
    uiState.geminiBusy = true;
    uiState.geminiStatusText = 'Menghubungi Gemini API...';
    renderExamCard(mountEl, question, { isMock: false });

    const userText =
      typeof uiState.draftAnswer === 'string'
        ? uiState.draftAnswer
        : uiState.recordedPayload?.transcript || '';

    const reply = await requestGeminiReview({
      question,
      taskMeta,
      userResponse: userText,
      localScore: res.gseScore || 0,
      targetScore: uiState.appData.targetScore,
      apiKey: uiState.appData.geminiApiKey,
      model: uiState.appData.geminiModel,
      serverProxyAvailable: uiState.serverGeminiAvailable
    });

    uiState.geminiBusy = false;
    if (reply.ok) {
      uiState.geminiStatusText = '';
      uiState.geminiFeedback = reply.feedbackText;
    } else {
      uiState.geminiStatusText = reply.error;
    }
    renderExamCard(mountEl, question, { isMock: false });
  });
}

/* ============================================================================
 * VIEW 3: SIMULASI TES & PTE SCORE REPORT
 * ============================================================================ */
function shuffleArray(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

const MOCK_MODE_LABELS = {
  mini: 'Mini Mock',
  part1: 'Part 1',
  part2: 'Part 2',
  part3: 'Part 3',
  full: 'Full Mock'
};

function mockModeLabel(mode) {
  return MOCK_MODE_LABELS[mode] || String(mode || '').toUpperCase();
}

function buildMockQueue(mode) {
  const attempts = uiState.appData.attempts || {};
  const pick = (code, n) => {
    const all = getQuestionsByTask(code, 'all');
    const unattempted = shuffleArray(all.filter((q) => !attempts[q.id]));
    const attempted = shuffleArray(all.filter((q) => attempts[q.id]));
    return [...unattempted, ...attempted].slice(0, n);
  };
  if (mode === 'part1') {
    return [
      ...pick('RA', 2),
      ...pick('RS', 2),
      ...pick('DI', 2),
      ...pick('RL', 1),
      ...pick('SGD', 1),
      ...pick('RTS', 1),
      ...pick('SWT', 1),
      ...pick('WE', 1)
    ];
  }
  if (mode === 'part2') {
    return [
      ...pick('FIB-DD', 2),
      ...pick('MCMA-R', 1),
      ...pick('RO', 2),
      ...pick('FIB-DND', 2),
      ...pick('MCSA-R', 1)
    ];
  }
  if (mode === 'part3') {
    return [
      ...pick('SST', 1),
      ...pick('MCMA-L', 1),
      ...pick('FIB-L', 2),
      ...pick('HCS', 1),
      ...pick('SMW', 1),
      ...pick('HIW', 2),
      ...pick('WFD', 2)
    ];
  }
  if (mode === 'full') {
    // Full mock: every task type in test order, at the low end of Pearson's item range (about 2 hours)
    return PTE_TASK_TYPES.flatMap((t) => pick(t.code, parseInt(t.taskCountRange, 10) || 1));
  }
  // Mini Mock (~25 mins cross-section)
  return [
    ...pick('RA', 1),
    ...pick('RS', 1),
    ...pick('DI', 1),
    ...pick('SGD', 1),
    ...pick('RTS', 1),
    ...pick('SWT', 1),
    ...pick('FIB-DD', 1),
    ...pick('RO', 1),
    ...pick('FIB-DND', 1),
    ...pick('SST', 1),
    ...pick('FIB-L', 1),
    ...pick('HIW', 1),
    ...pick('WFD', 2)
  ];
}

function startMockSession(mode) {
  const queue = buildMockQueue(mode);
  uiState.mockSession = {
    mode,
    queue,
    index: 0,
    startedAt: new Date().toISOString(),
    results: [],
    paused: false,
    pausedState: null
  };
  uiState.mockReport = null;
  uiState.sessionContext = 'mock';
  resetQuestionSession(queue[0]);
  persistPausedMock();
  renderCurrentView();
}

// Saved copy of an unfinished mock so Save & Exit (or closing the tab) can be resumed later
function persistPausedMock() {
  const sess = uiState.mockSession;
  const pausedMock = sess
    ? {
        mode: sess.mode,
        queueIds: sess.queue.map((q) => q.id),
        index: sess.index,
        startedAt: sess.startedAt,
        results: sess.results,
        pausedState: sess.pausedState || null
      }
    : null;
  persistAppData({ ...uiState.appData, pausedMock });
}

function restorePausedMockFromStorage() {
  const saved = uiState.appData.pausedMock;
  if (!saved || !Array.isArray(saved.queueIds)) return;
  const queue = saved.queueIds.map((id) => QUESTION_MAP.get(id)).filter(Boolean);
  if (queue.length !== saved.queueIds.length || saved.index >= queue.length) {
    uiState.appData = { ...uiState.appData, pausedMock: null };
    return;
  }
  uiState.mockSession = {
    mode: saved.mode,
    queue,
    index: saved.index,
    startedAt: saved.startedAt,
    results: Array.isArray(saved.results) ? saved.results : [],
    paused: true,
    pausedState: saved.pausedState || null
  };
}

function pauseMockSession(question) {
  const sess = uiState.mockSession;
  clearActiveTimer();
  clearAudioProgressTimer();
  audioEngine.stopAll();
  if (!sess) return;
  const taskMeta = TASK_META_MAP.get(question.taskCode);
  const isSpeakingItem = taskMeta?.section === 'speaking';
  sess.paused = true;
  // Speaking items restart on resume (a recording cannot be continued); other items keep the draft and time left
  sess.pausedState = isSpeakingItem
    ? null
    : {
        questionId: question.id,
        draftAnswer: JSON.parse(JSON.stringify(uiState.draftAnswer ?? null)),
        timerSecondsLeft: uiState.timerSecondsLeft
      };
  persistPausedMock();
}

function resumeMockSession() {
  const sess = uiState.mockSession;
  if (!sess) return;
  const currentQ = sess.queue[sess.index];
  sess.paused = false;
  uiState.sessionContext = 'mock';
  resetQuestionSession(currentQ);
  const saved = sess.pausedState;
  if (saved && saved.questionId === currentQ.id) {
    uiState.draftAnswer = saved.draftAnswer;
    if (typeof saved.timerSecondsLeft === 'number' && saved.timerSecondsLeft > 0) {
      uiState.timerSecondsLeft = saved.timerSecondsLeft;
    }
  }
  sess.pausedState = null;
}

function discardMockSession() {
  clearActiveTimer();
  clearAudioProgressTimer();
  audioEngine.stopAll();
  uiState.mockSession = null;
  persistPausedMock();
}

function formatMockUserAnswerText(question, draftAnswer, recordedPayload) {
  const code = question.taskCode;
  if (code === 'FIB-DD' || code === 'FIB-DND' || code === 'FIB-L') {
    const arr = Array.isArray(draftAnswer) ? draftAnswer : [];
    const total = code === 'FIB-DD' ? question.blanks.length : question.answers.length;
    const lines = [];
    for (let i = 0; i < total; i++) {
      lines.push(`#${i + 1}: ${arr[i] ? String(arr[i]).trim() : '(kosong)'}`);
    }
    return lines.join('\n');
  }
  if (code === 'RO') {
    const order = Array.isArray(draftAnswer) ? draftAnswer : draftAnswer?.targetIds || [];
    if (!order.length) return '(Tidak ada kalimat dipindahkan ke Target)';
    const sentMap = new Map(question.sentences.map((s) => [s.id, s.text]));
    return order.map((id, idx) => `${idx + 1}. [${id}] ${sentMap.get(id) || ''}`).join('\n');
  }
  if (code === 'MCMA-R' || code === 'MCMA-L') {
    const sel = Array.isArray(draftAnswer) ? draftAnswer : [];
    if (!sel.length) return '(Tidak ada opsi dipilih)';
    return sel.map((idx) => `- ${question.options[idx] || `Opsi ${idx + 1}`}`).join('\n');
  }
  if (code === 'MCSA-R' || code === 'MCSA-L' || code === 'HCS' || code === 'SMW') {
    if (typeof draftAnswer !== 'number' || draftAnswer < 0) return '(Tidak ada opsi dipilih)';
    return question.options[draftAnswer] || '(Opsi tidak valid)';
  }
  if (code === 'HIW') {
    const clicked = Array.isArray(draftAnswer) ? [...new Set(draftAnswer)].sort((a, b) => a - b) : [];
    if (!clicked.length) return '(Tidak ada kata yang diklik)';
    const words = question.displayText.split(/\s+/);
    return clicked.map((idx) => `"${words[idx] || '?'}"`).join(', ');
  }
  if (code === 'WFD' || code === 'SWT' || code === 'WE' || code === 'SST') {
    const txt = String(draftAnswer || '').trim();
    return txt ? `${txt}\n(${countWordsInText(txt)} kata)` : '(Kosong)';
  }
  // Speaking tasks
  const spoken = String(draftAnswer || recordedPayload?.transcript || '').trim();
  if (spoken) return spoken;
  if (recordedPayload?.durationSec) {
    return `(Rekaman audio ${Math.round(recordedPayload.durationSec)} detik tanpa transkrip teks)`;
  }
  return '(Tidak ada rekaman / transkrip)';
}

function formatMockCorrectKeyText(question) {
  const code = question.taskCode;
  if (code === 'FIB-DD') {
    return question.blanks.map((b, i) => `#${i + 1}: ${b.answer}`).join('\n');
  }
  if (code === 'FIB-DND' || code === 'FIB-L') {
    return question.answers.map((ans, i) => `#${i + 1}: ${ans}`).join('\n');
  }
  if (code === 'RO') {
    const sentMap = new Map(question.sentences.map((s) => [s.id, s.text]));
    return question.correctOrder.map((id, idx) => `${idx + 1}. [${id}] ${sentMap.get(id) || ''}`).join('\n');
  }
  if (code === 'MCMA-R' || code === 'MCMA-L') {
    return question.correctIndices.map((idx) => `- ${question.options[idx]}`).join('\n');
  }
  if (code === 'MCSA-R' || code === 'MCSA-L' || code === 'HCS' || code === 'SMW') {
    return question.options[question.correctIndex] || '';
  }
  if (code === 'HIW') {
    const words = question.displayText.split(/\s+/);
    return question.incorrectWordIndices
      .map((idx) => `"${words[idx]}" -> "${question.corrections[idx]}"`)
      .join('\n');
  }
  if (code === 'WFD') return question.audioText;
  if (code === 'ASQ') return (question.acceptedAnswers || []).join(' / ');
  return question.modelAnswer || question.prompt || '';
}

function advanceMockQuestion(question, gseScore, resultObj) {
  const sess = uiState.mockSession;
  if (!sess) return;
  const explanationText =
    question.taskCode === 'RO' && Array.isArray(question.pairExplanations)
      ? question.pairExplanations.join(' | ')
      : question.taskCode === 'FIB-DD' && Array.isArray(question.blanks)
        ? question.blanks.map((b, i) => `#${i + 1} (${b.answer}): ${b.explanationId}`).join(' | ')
        : question.explanationId || '';

  sess.results.push({
    questionId: question.id,
    taskCode: question.taskCode,
    title: question.title,
    gseScore: typeof gseScore === 'number' ? gseScore : 10,
    ratio:
      typeof resultObj.ratio === 'number'
        ? resultObj.ratio
        : Math.max(0, Math.min(1, ((typeof gseScore === 'number' ? gseScore : 10) - 10) / 80)),
    summaryId: resultObj.summaryId || '',
    warnings: Array.isArray(resultObj.warnings) ? resultObj.warnings : [],
    userAnswerText: formatMockUserAnswerText(question, uiState.draftAnswer, uiState.recordedPayload),
    correctAnswerText: formatMockCorrectKeyText(question),
    explanationId: explanationText
  });

  sess.index += 1;
  if (sess.index >= sess.queue.length) {
    // Compute Mock Report from this session's results
    const mockAttempts = {};
    for (const item of sess.results) {
      mockAttempts[item.questionId] = {
        lastScore: item.gseScore,
        lastRatio: item.ratio
      };
    }
    const report = computeIntegratedScoreReport(mockAttempts, ALL_BANK_QUESTIONS, PTE_TASK_TYPES);
    const entry = {
      id: `mock-${Date.now()}`,
      mode: sess.mode,
      finishedAt: new Date().toISOString(),
      overall: report.overall,
      cefr: report.cefr,
      coverage: report.coverage,
      coveragePercent: report.coveragePercent,
      isPartialEstimate: report.isPartialEstimate,
      skills: report.skills,
      skillsProfile: report.skillsProfile,
      itemsCount: sess.results.length,
      items: sess.results
    };
    const nextHistory = [entry, ...(uiState.appData.mockHistory || [])].slice(0, 15);
    persistAppData({ ...uiState.appData, mockHistory: nextHistory, pausedMock: null });
    uiState.mockSession = null;
    uiState.mockReport = entry;
    renderCurrentView();
    return;
  }

  const nextQ = sess.queue[sess.index];
  resetQuestionSession(nextQ);
  persistPausedMock();
  renderCurrentView();
}

function renderSimulationView(container) {
  if (uiState.mockSession && !uiState.mockSession.paused) {
    const sess = uiState.mockSession;
    const currentQ = sess.queue[sess.index];
    if (uiState.sessionContext !== 'mock') {
      resumeMockSession();
    }

    container.innerHTML = `<div id="mock-card-mount"></div>`;
    const mount = container.querySelector('#mock-card-mount');
    renderExamCard(mount, currentQ, {
      isMock: true,
      itemIndex: sess.index,
      totalItems: sess.queue.length
    });
    return;
  }

  const history = uiState.appData.mockHistory || [];
  const activeReport =
    (uiState.mockReport && history.find((h) => h.id === uiState.mockReport.id)) ||
    uiState.mockReport ||
    history[0] ||
    null;

  container.innerHTML = `
    <div>
      <h1>Simulasi Tes &amp; PTE Academic Score Report</h1>
      <p class="helper-text">
        Uji kesiapan dalam format terurut ala ruang tes komputer, lengkap dengan penilaian terintegrasi skala 10-90 GSE, 8 Skills Profile, serta rincian jawaban per soal.
      </p>
    </div>

    ${
      uiState.mockSession && uiState.mockSession.paused
        ? `<div class="card mock-resume-card">
            <div>
              <h2>Simulasi belum selesai</h2>
              <p class="helper-text">${escapeHtml(mockModeLabel(uiState.mockSession.mode))}, soal ${uiState.mockSession.index + 1} dari ${uiState.mockSession.queue.length}. Jawaban yang sudah dikirim tetap tersimpan.</p>
            </div>
            <div class="mock-resume-actions">
              <button type="button" class="btn btn-primary" id="sim-resume-mock">Lanjutkan simulasi</button>
              <button type="button" class="cbt-btn-subtle" id="sim-discard-mock">Buang</button>
            </div>
          </div>`
        : ''
    }

    <div class="mock-grid">
      <article class="card mock-card-recommended" style="display:flex;flex-direction:column;gap:10px;justify-content:space-between;">
        <div>
          <span class="tag tag-amber">Direkomendasikan: Melintasi 4 Skill</span>
          <h2 style="margin-top:8px;">Mini Mock Test Lintas 4 Skill</h2>
          <p class="helper-text" style="margin-top:6px;">
            14 soal pilihan dari seluruh tipe inti (RA, RS, DI, SGD, RTS, SWT, FIB-DD, RO, FIB-DND, SST, FIB-L, HIW, WFD). Estimasi 20-25 menit.
          </p>
        </div>
        <button type="button" class="btn btn-primary" data-start-mock="mini">Mulai Mini Mock</button>
      </article>

      <article class="card" style="display:flex;flex-direction:column;gap:10px;justify-content:space-between;">
        <div>
          <span class="tag tag-navy">Tes lengkap</span>
          <h2 style="margin-top:8px;">Full Mock: Part 1 sampai 3</h2>
          <p class="helper-text" style="margin-top:6px;">
            66 soal dari 23 tipe dengan urutan dan jumlah seperti tes asli, sekitar 2 jam. Bisa disimpan di tengah jalan lalu dilanjutkan.
          </p>
        </div>
        <button type="button" class="btn btn-outline" data-start-mock="full">Mulai Full Mock</button>
      </article>

      <article class="card" style="display:flex;flex-direction:column;gap:10px;justify-content:space-between;">
        <div>
          <span class="tag tag-navy">Part 1</span>
          <h2 style="margin-top:8px;">Sectional Mock: Speaking &amp; Writing</h2>
          <p class="helper-text" style="margin-top:6px;">
            11 soal gabungan Speaking (termasuk SGD &amp; RTS baru 2025) ditambah SWT dan Write Essay.
          </p>
        </div>
        <button type="button" class="btn btn-outline" data-start-mock="part1">Mulai Part 1</button>
      </article>

      <article class="card" style="display:flex;flex-direction:column;gap:10px;justify-content:space-between;">
        <div>
          <span class="tag tag-navy">Part 2</span>
          <h2 style="margin-top:8px;">Sectional Mock: Reading</h2>
          <p class="helper-text" style="margin-top:6px;">
            8 soal Reading (FIB Dropdown, MCMA, Reorder Paragraph, FIB Drag-Drop, MCSA).
          </p>
        </div>
        <button type="button" class="btn btn-outline" data-start-mock="part2">Mulai Part 2</button>
      </article>

      <article class="card" style="display:flex;flex-direction:column;gap:10px;justify-content:space-between;">
        <div>
          <span class="tag tag-navy">Part 3</span>
          <h2 style="margin-top:8px;">Sectional Mock: Listening</h2>
          <p class="helper-text" style="margin-top:6px;">
            10 soal Listening (SST, MCMA, FIB Type In, HCS, SMW, Highlight Incorrect Words, Write from Dictation).
          </p>
        </div>
        <button type="button" class="btn btn-outline" data-start-mock="part3">Mulai Part 3</button>
      </article>
    </div>

    ${
      history.length > 0
        ? `<div class="card">
            <div class="mock-history-strip">
              <span class="field-label" style="margin:0;">Riwayat Simulasi (${history.length}):</span>
              ${history
                .map((h, i) => {
                  const isSel = activeReport && activeReport.id === h.id;
                  const dt = new Date(h.finishedAt).toLocaleDateString('id-ID', {
                    day: '2-digit',
                    month: 'short',
                    hour: '2-digit',
                    minute: '2-digit'
                  });
                  return `<button type="button" class="preset-btn ${isSel ? 'is-selected' : ''}" data-select-mock-report="${escapeHtml(
                    h.id
                  )}">#${i + 1} ${escapeHtml(mockModeLabel(h.mode))} (${h.overall ?? '--'}) | ${escapeHtml(dt)}</button>`;
                })
                .join('')}
            </div>
          </div>`
        : ''
    }

    ${
      activeReport
        ? renderScoreReportCardHtml(activeReport)
        : `<div class="card">
            <h2>Belum Ada Laporan Skor Simulasi</h2>
            <p class="helper-text" style="margin-top:6px;">
              Jalankan salah satu simulasi di atas hingga soal terakhir untuk melihat PTE Academic Score Report 10-90 GSE, 8 Skills Profile, dan rincian jawaban per soal.
            </p>
          </div>`
    }
  `;

  container.querySelectorAll('[data-start-mock]').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (
        uiState.mockSession &&
        !window.confirm('Ada simulasi yang belum selesai. Mulai simulasi baru dan buang yang lama?')
      ) {
        return;
      }
      startMockSession(btn.dataset.startMock);
    });
  });

  container.querySelector('#sim-resume-mock')?.addEventListener('click', () => {
    resumeMockSession();
    renderCurrentView();
  });
  container.querySelector('#sim-discard-mock')?.addEventListener('click', () => {
    discardMockSession();
    renderCurrentView();
  });

  container.querySelectorAll('[data-select-mock-report]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const found = history.find((h) => h.id === btn.dataset.selectMockReport);
      if (found) {
        uiState.mockReport = found;
        renderSimulationView(container);
      }
    });
  });

  container.querySelectorAll('[data-mock-retry-q]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const q = QUESTION_MAP.get(btn.dataset.mockRetryQ);
      if (q) switchView('latihan', { taskCode: q.taskCode, questionId: q.id });
    });
  });
}

function renderScoreReportCardHtml(report) {
  const target = Number(uiState.appData.targetScore) || 40;
  const whvMin = Number(uiState.appData.whvMinScore) || 24;
  const overall = report.overall || 10;
  const cefr = report.cefr || getCefrForScore(overall);
  const coveragePercent =
    typeof report.coveragePercent === 'number'
      ? report.coveragePercent
      : typeof report.coverage === 'number'
        ? Math.round(report.coverage * 1000) / 10
        : null;
  const isPartial =
    typeof report.isPartialEstimate === 'boolean'
      ? report.isPartialEstimate
      : coveragePercent === null
        ? report.mode !== 'mini'
        : coveragePercent < 70;
  const verdict =
    overall >= target
      ? `Estimasi sudah melampaui target pribadimu (${target}) dan batas WHV (${whvMin}).`
      : overall >= whvMin
        ? `Sudah melewati batas minimal WHV (${whvMin}), tinggal sedikit lagi menuju target pribadi (${target}).`
        : `Masih di bawah batas minimal WHV (${whvMin}). Fokuskan latihan di Read Aloud, Repeat Sentence, Describe Image, dan Write from Dictation.`;

  const commSkills = [
    { key: 'listening', label: 'Listening' },
    { key: 'reading', label: 'Reading' },
    { key: 'speaking', label: 'Speaking' },
    { key: 'writing', label: 'Writing' }
  ];

  return `
    <section class="card" style="display:flex;flex-direction:column;gap:20px;">
      <div class="audio-controls-row">
        <div>
          <h2>PTE Academic | Score Report Simulasi</h2>
          <p class="muted-note">Mode: ${escapeHtml(mockModeLabel(report.mode))} | Cakupan bobot: ${
            coveragePercent !== null ? `${coveragePercent}%` : 'Legacy'
          } | Selesai: ${new Date(report.finishedAt).toLocaleString('id-ID')}</p>
        </div>
        <span class="tag ${isPartial ? 'tag-amber' : 'tag-navy'}">${
          isPartial ? `Estimasi Parsial | CEFR ${escapeHtml(cefr.code)}` : `CEFR ${escapeHtml(cefr.code)} - ${escapeHtml(cefr.label)}`
        }</span>
      </div>

      ${
        isPartial
          ? `<div class="partial-estimate-banner">
              <strong>Estimasi Parsial (${coveragePercent !== null ? `${coveragePercent}%` : '< 70%'} cakupan bobot tes):</strong>
              Sesi ini hanya mencakup sebagian task type (di bawah 70%), sehingga angka overall di bawah ini adalah <strong>estimasi parsial berbobot</strong>, bukan padanan skor mock penuh lintas 4 skill.
            </div>`
          : ''
      }

      <div class="report-header-grid">
        <div class="overall-score-box">
          <span style="font-size:0.84rem;opacity:0.9;">${isPartial ? 'Estimasi Parsial' : 'Estimated Overall'}</span>
          <span class="overall-big">${overall}</span>
          <span style="font-size:0.88rem;">CEFR ${escapeHtml(cefr.code)} (${escapeHtml(cefr.label)})</span>
        </div>

        <div style="display:flex;flex-direction:column;gap:12px;">
          <p class="helper-text"><strong>Evaluasi Target WHV (${whvMin}) &amp; Target Pribadi (${target}):</strong> ${escapeHtml(
            verdict
          )}</p>
          <div class="skills-strip">
            ${commSkills
              .map(
                (sk) => `
                <div class="trait-box">
                  <div class="muted-note">${sk.label}</div>
                  <div style="font-size:1.35rem;font-weight:700;font-variant-numeric:tabular-nums;">
                    ${report.skills[sk.key] !== null ? report.skills[sk.key] : '--'}
                  </div>
                </div>
              `
              )
              .join('')}
          </div>
        </div>
      </div>

      <div>
        <h3>Skills Profile (8 Area Resmi PTE)</h3>
        <div class="profile-bars" style="margin-top:10px;">
          ${(report.skillsProfile || SKILLS_PROFILE_AREAS)
            .map((area) => {
              const sc = area.score;
              const pct = typeof sc === 'number' ? Math.round(((sc - 10) / 80) * 100) : 0;
              return `
                <div class="profile-row">
                  <div>
                    <strong style="font-size:0.9rem;">${escapeHtml(area.name)}</strong>
                    <div class="muted-note" style="font-size:0.84rem;">${escapeHtml(area.descriptionId)}</div>
                  </div>
                  <div class="bar-track" aria-hidden="true">
                    <div class="bar-fill" style="width:${pct}%"></div>
                  </div>
                  <span style="font-variant-numeric:tabular-nums;font-weight:700;text-align:right;">
                    ${typeof sc === 'number' ? sc : '--'}
                  </span>
                </div>
              `;
            })
            .join('')}
        </div>
      </div>

      <div>
        <h3>Rincian Jawaban &amp; Pembahasan per Soal</h3>
        ${
          Array.isArray(report.items) && report.items.length > 0
            ? `<div class="mock-review-list" style="margin-top:10px;">
                ${report.items
                  .map((item, idx) => {
                    const q = QUESTION_MAP.get(item.questionId);
                    const meta = TASK_META_MAP.get(item.taskCode);
                    const sc = Number(item.gseScore) || 10;
                    const tagCls = sc >= target ? 'tag-ok' : sc >= whvMin ? 'tag-teal' : 'tag-err';
                    const titleText = item.title || q?.title || item.questionId;
                    const explainText =
                      item.explanationId ||
                      (q?.taskCode === 'RO' && Array.isArray(q.pairExplanations)
                        ? q.pairExplanations.join(' | ')
                        : q?.taskCode === 'FIB-DD' && Array.isArray(q.blanks)
                          ? q.blanks.map((b, i) => `#${i + 1} (${b.answer}): ${b.explanationId}`).join(' | ')
                          : q?.explanationId || '');
                    return `
                      <details class="mock-review-item" ${sc < target || idx === 0 ? 'open' : ''}>
                        <summary class="mock-review-summary">
                          <span style="display:inline-flex;align-items:center;gap:8px;flex-wrap:wrap;">
                            <span class="tag tag-navy">#${idx + 1} ${escapeHtml(meta ? meta.code : item.taskCode)}</span>
                            <span>${escapeHtml(titleText)}</span>
                          </span>
                          <span class="tag ${tagCls}">${sc} / 90 GSE</span>
                        </summary>
                        <div class="mock-review-body">
                          ${item.summaryId ? `<p class="helper-text"><strong>Ringkasan Skor:</strong> ${escapeHtml(item.summaryId)}</p>` : ''}
                          ${
                            Array.isArray(item.warnings) && item.warnings.length
                              ? `<p class="helper-text" style="color:var(--err-text);"><strong>Catatan:</strong> ${escapeHtml(
                                  item.warnings.join(' | ')
                                )}</p>`
                              : ''
                          }
                          <div class="mock-qa-grid">
                            <div>
                              <span class="field-label">Jawaban Kamu</span>
                              <div class="mock-answer-box">${escapeHtml(item.userAnswerText || '(Tidak tercatat)')}</div>
                            </div>
                            <div>
                              <span class="field-label">Kunci / Model Answer</span>
                              <div class="mock-answer-box">${escapeHtml(
                                item.correctAnswerText || (q ? formatMockCorrectKeyText(q) : '-')
                              )}</div>
                            </div>
                          </div>
                          ${explainText ? `<p class="helper-text"><strong>Pembahasan:</strong> ${escapeHtml(explainText)}</p>` : ''}
                          <div>
                            <button type="button" class="btn btn-outline btn-sm" data-mock-retry-q="${escapeHtml(item.questionId)}">
                              Latih Ulang Soal Ini
                            </button>
                          </div>
                        </div>
                      </details>
                    `;
                  })
                  .join('')}
              </div>`
            : `<p class="muted-note" style="margin-top:8px;">
                Simulasi lama ini belum menyimpan rincian jawaban per soal. Jalankan simulasi baru untuk melihat perbandingan jawaban lengkap.
              </p>`
        }
      </div>

    </section>
  `;
}

/* ============================================================================
 * VIEW 4: PUSAT MATERI (GUIDES, FRAMEWORKS, COLLOCATIONS, GLOSSARY, CHECKLIST)
 * ============================================================================ */
function renderGlossaryListHtml(list) {
  if (!list.length) {
    return '<p class="helper-text">Tidak ditemukan istilah yang cocok. Coba kata kunci lain.</p>';
  }
  return `<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:10px;">
    ${list
      .map(
        (g) => `
        <div class="trait-box">
          <div class="audio-controls-row">
            <strong>${escapeHtml(g.term)}</strong>
            <span class="tag tag-navy">${escapeHtml(g.pos)}</span>
          </div>
          <p class="helper-text" style="margin-top:4px;">${escapeHtml(g.meaningId)}</p>
          <p class="muted-note" style="font-size:0.82rem;margin-top:4px;">${escapeHtml(g.definitionEn)}</p>
        </div>
      `
      )
      .join('')}
  </div>`;
}

const MODEL_WALKTHROUGH_MAP = new Map(MODEL_WALKTHROUGHS.map((w) => [w.code, w]));

function multilineHtml(text) {
  return escapeHtml(text).replace(/\n\n/g, '<br><br>').replace(/\n/g, '<br>');
}

function renderModelWalkthroughHtml(w) {
  if (!w) return '';
  return `
    <section class="walkthrough-box" aria-label="Contoh soal dan jawaban lengkap">
      <div class="audio-controls-row">
        <h3>Contoh Soal &amp; Jawaban Lengkap</h3>
        <span class="tag tag-navy">${escapeHtml(w.topic)}</span>
      </div>
      <p class="field-label" style="margin:0;">${escapeHtml(w.promptLabel)}</p>
      <div class="academic-passage">${multilineHtml(w.prompt)}</div>
      ${w.chartSpec ? `<div class="di-chart-wrap">${renderDescribeImageSvg(w.chartSpec)}</div>` : ''}
      ${w.notesId ? `<p class="helper-text">${escapeHtml(w.notesId)}</p>` : ''}
      <details class="walkthrough-answer">
        <summary>Lihat ${escapeHtml(w.answerLabel.charAt(0).toLowerCase() + w.answerLabel.slice(1))}</summary>
        <div class="academic-passage">${multilineHtml(w.answer)}</div>
        <h4>Kenapa jawaban ini aman</h4>
        <ul style="margin:6px 0 0 18px;">
          ${w.whyId.map((x) => `<li>${escapeHtml(x)}</li>`).join('')}
        </ul>
      </details>
      <p class="helper-text"><strong>Pembagian waktu:</strong> ${escapeHtml(w.timingId)}</p>
      <p class="muted-note">Soal dan jawaban ini ditulis khusus untuk app ini, bukan soal asli Pearson. Coba jawab sendiri dulu sebelum membuka contohnya.</p>
    </section>
  `;
}

function renderSectionTimePlanHtml() {
  const plan = SECTION_TIME_PLAN;
  return `
    <div style="display:flex;flex-direction:column;gap:14px;">
      <div class="card">
        <h2>Manajemen Waktu per Bagian</h2>
        <ul style="margin:8px 0 0 18px;">
          ${plan.overviewId.map((x) => `<li>${escapeHtml(x)}</li>`).join('')}
        </ul>
        <p class="muted-note" style="margin-top:8px;">${escapeHtml(plan.sourceNoteId)}</p>
      </div>
      ${plan.parts
        .map(
          (part) => `
        <article class="card" style="display:flex;flex-direction:column;gap:10px;">
          <div class="audio-controls-row">
            <h3>${escapeHtml(part.name)}</h3>
            <span class="tag tag-navy">${escapeHtml(part.officialId)}</span>
          </div>
          <p class="helper-text">${escapeHtml(part.timerId)}</p>
          <div class="time-plan-table" role="table" aria-label="Pembagian waktu ${escapeHtml(part.name)}">
            ${part.rows
              .map(
                (row) => `
              <div class="time-plan-row" role="row">
                <span class="time-plan-task" role="cell">${escapeHtml(row.task)}</span>
                <span role="cell">${escapeHtml(row.timeId)}</span>
              </div>
            `
              )
              .join('')}
          </div>
          <ul style="margin:0 0 0 18px;">
            ${part.tipsId.map((x) => `<li>${escapeHtml(x)}</li>`).join('')}
          </ul>
        </article>
      `
        )
        .join('')}
    </div>
  `;
}

function renderStudyCenterView(container) {
  const tabs = [
    { id: 'guides', label: 'Panduan 23 Tipe Soal' },
    { id: 'frameworks', label: 'Kerangka Aman 2025' },
    { id: 'timing', label: 'Manajemen Waktu' },
    { id: 'collocations', label: 'Collocations & Flashcard' },
    { id: 'glossary', label: 'Glossary PTE' },
    { id: 'checklist', label: 'Checklist & Hari H' }
  ];

  let bodyHtml = '';
  if (uiState.materiTab === 'guides') {
    const g = TASK_META_MAP.get(uiState.materiGuideCode) || PTE_TASK_TYPES[0];
    bodyHtml = `
      <div class="card" style="display:flex;flex-direction:column;gap:16px;">
        <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">
          <label for="guide-task-select" class="field-label" style="margin:0;">Pilih Tipe Soal:</label>
          <select id="guide-task-select" class="inline-select" style="margin:0;">
            ${PTE_TASK_TYPES.map(
              (t) => `<option value="${t.code}" ${t.code === g.code ? 'selected' : ''}>${escapeHtml(t.name)} (${t.code})</option>`
            ).join('')}
          </select>
          <button type="button" id="guide-go-practice" class="btn btn-primary btn-sm">Latih Tipe Ini</button>
        </div>

        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <span class="tag tag-navy">${escapeHtml(g.taskCountRange)}</span>
          <span class="tag tag-teal">Penilaian: ${escapeHtml(g.scoringMode)}</span>
          <span class="tag tag-amber">Persiapan ${g.prepSeconds}d / Jawab ${g.responseSeconds}d</span>
          ${g.isNew2025 ? '<span class="tag tag-amber">Baru di Edisi 2025</span>' : ''}
        </div>

        <p>${escapeHtml(g.summaryId)}</p>
        <p class="helper-text"><strong>Tips Target 40+ WHV:</strong> ${escapeHtml(g.whvTipId)}</p>

        <div class="guide-detail-grid">
          <div class="trait-box">
            <h3>Strategi Sebelum Ujian</h3>
            <ul style="margin:8px 0 0 18px;">
              ${g.strategyBefore.map((s) => `<li>${escapeHtml(s)}</li>`).join('')}
            </ul>
          </div>
          <div class="trait-box">
            <h3>Strategi Saat Ujian Berlangsung</h3>
            <ul style="margin:8px 0 0 18px;">
              ${g.strategyDuring.map((s) => `<li>${escapeHtml(s)}</li>`).join('')}
            </ul>
          </div>
        </div>

        <div class="trait-box">
          <h3>Language Focus</h3>
          <p class="helper-text" style="margin-top:6px;">${escapeHtml(g.languageFocus)}</p>
        </div>

        <div class="card" style="background:var(--err-soft);border-color:var(--err);padding:14px;">
          <h3 style="color:var(--err-text);">Jebakan Skor Rendah / Nol (Look Out!)</h3>
          <ul style="margin:8px 0 0 18px;color:var(--err-text);">
            ${g.zeroScoreTraps.map((z) => `<li>${escapeHtml(z)}</li>`).join('')}
          </ul>
        </div>

        ${renderModelWalkthroughHtml(MODEL_WALKTHROUGH_MAP.get(g.code))}
      </div>
    `;
  } else if (uiState.materiTab === 'frameworks') {
    bodyHtml = `
      <div style="display:flex;flex-direction:column;gap:14px;">
        <div class="card">
          <h2>Pola Jawaban Aman Edisi 2025 (Anti Penalti Human Rater)</h2>
          <p class="helper-text" style="margin-top:6px;">
            Pada edisi terbaru, soal terbuka Speaking &amp; Writing diperiksa oleh kombinasi AI dan Human Rater. Gunakan kerangka berpikir berikut sambil tetap memasukkan detail spesifik dari soal.
          </p>
        </div>
        ${SAFE_FRAMEWORKS_2025.map(
          (fw) => `
          <article class="card" style="display:flex;flex-direction:column;gap:10px;">
            <div class="audio-controls-row">
              <h3>${escapeHtml(fw.title)}</h3>
              <button type="button" class="btn btn-outline btn-sm" data-fw-practice="${fw.code}">Latih ${fw.code}</button>
            </div>
            <p class="muted-note" style="color:var(--amber-text);background:var(--amber-soft);padding:8px 12px;border-radius:6px;">
              ${escapeHtml(fw.warning2025)}
            </p>
            <ol style="margin:0 0 0 18px;">
              ${fw.steps.map((st) => `<li style="margin-bottom:4px;">${escapeHtml(st)}</li>`).join('')}
            </ol>
          </article>
        `
        ).join('')}
      </div>
    `;
  } else if (uiState.materiTab === 'timing') {
    bodyHtml = renderSectionTimePlanHtml();
  } else if (uiState.materiTab === 'collocations') {
    const cats = ['all', ...new Set(ACADEMIC_COLLOCATIONS.map((c) => c.category))];
    const deck = ACADEMIC_COLLOCATIONS.filter(
      (c) => uiState.collocationCat === 'all' || c.category === uiState.collocationCat
    );
    const safeIdx = deck.length ? uiState.flashcardIdx % deck.length : 0;
    const card = deck[safeIdx];

    bodyHtml = `
      <div style="display:flex;flex-direction:column;gap:16px;">
        <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">
          <label for="col-cat-select" class="field-label" style="margin:0;">Kategori:</label>
          <select id="col-cat-select" class="inline-select" style="margin:0;">
            ${cats
              .map((c) => `<option value="${escapeHtml(c)}" ${c === uiState.collocationCat ? 'selected' : ''}>${c === 'all' ? 'Semua Kategori' : escapeHtml(c)}</option>`)
              .join('')}
          </select>
          <span class="muted-note">${deck.length} frasa tersedia</span>
        </div>

        ${
          card
            ? `
          <div class="flashcard-box">
            <div class="audio-controls-row">
              <span class="tag tag-teal">${escapeHtml(card.category)}</span>
              <span class="muted-note">Kartu ${safeIdx + 1} / ${deck.length}</span>
            </div>
            <h2 style="font-size:1.4rem;">${escapeHtml(card.phrase)}</h2>
            ${
              uiState.flashcardFlipped
                ? `
              <div>
                <p><strong>Arti:</strong> ${escapeHtml(card.meaningId)}</p>
                <p class="academic-passage" style="margin-top:8px;padding:10px 12px;">${escapeHtml(card.exampleEn)}</p>
                <p class="helper-text" style="margin-top:8px;"><strong>Tips PTE:</strong> ${escapeHtml(card.tipId)}</p>
              </div>
            `
                : '<p class="helper-text">Klik tombol di bawah untuk membuka arti, contoh kalimat, dan tips pemakaian.</p>'
            }
            <div class="modal-controls-row">
              <button type="button" id="fc-flip" class="btn btn-primary btn-sm">${
                uiState.flashcardFlipped ? 'Tutup Jawaban' : 'Buka Arti &amp; Contoh'
              }</button>
              <button type="button" id="fc-speak" class="btn btn-outline btn-sm">Dengar Pengucapan</button>
              <button type="button" id="fc-prev" class="btn btn-outline btn-sm">Sebelumnya</button>
              <button type="button" id="fc-next" class="btn btn-navy btn-sm">Berikutnya</button>
            </div>
          </div>
        `
            : ''
        }

        <div class="card">
          <h3>Daftar Lengkap (${deck.length} Entri)</h3>
          <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:10px;margin-top:12px;">
            ${deck
              .map(
                (item) => `
                <div class="trait-box">
                  <strong>${escapeHtml(item.phrase)}</strong>
                  <div class="helper-text">${escapeHtml(item.meaningId)}</div>
                  <div class="muted-note" style="font-size:0.8rem;margin-top:4px;">${escapeHtml(item.exampleEn)}</div>
                </div>
              `
              )
              .join('')}
          </div>
        </div>
      </div>
    `;
  } else if (uiState.materiTab === 'glossary') {
    const q = uiState.glossaryQuery.trim().toLowerCase();
    const list = PTE_GLOSSARY.filter(
      (item) =>
        !q ||
        item.term.toLowerCase().includes(q) ||
        item.meaningId.toLowerCase().includes(q) ||
        item.definitionEn.toLowerCase().includes(q)
    );

    bodyHtml = `
      <div class="card" style="display:flex;flex-direction:column;gap:14px;">
        <div>
          <label for="glossary-search" class="field-label">Cari Istilah Resmi PTE Academic (<span id="glossary-count">${list.length}</span> istilah)</label>
          <input id="glossary-search" type="search" class="input-field" value="${escapeHtml(uiState.glossaryQuery)}" placeholder="Ketik kata seperti cohesion, human rater, sense group, negative marking..." />
        </div>
        <div id="glossary-results">${renderGlossaryListHtml(list)}</div>
      </div>
    `;
  } else if (uiState.materiTab === 'checklist') {
    const ratings = uiState.appData.checklistRatings || {};
    bodyHtml = `
      <div style="display:flex;flex-direction:column;gap:16px;">
        <div class="card">
          <h2>Panduan Hari H &amp; Catatan WHV</h2>
          <p class="helper-text" style="margin-top:6px;">${escapeHtml(TEST_DAY_GUIDE.whvNoteId)}</p>
          <div class="guide-detail-grid" style="margin-top:14px;">
            <div class="trait-box">
              <h3>Alur Masuk Ruang Tes</h3>
              <ol style="margin:8px 0 0 18px;">
                ${TEST_DAY_GUIDE.processSteps.map((s) => `<li>${escapeHtml(s)}</li>`).join('')}
              </ol>
            </div>
            <div class="trait-box">
              <h3>Lakukan (Dos) &amp; Hindari (Don'ts)</h3>
              <p class="muted-note" style="margin-top:6px;font-weight:700;color:var(--ok-text);">Lakukan:</p>
              <ul style="margin:4px 0 8px 18px;">
                ${TEST_DAY_GUIDE.dos.map((d) => `<li>${escapeHtml(d)}</li>`).join('')}
              </ul>
              <p class="muted-note" style="font-weight:700;color:var(--err-text);">Hindari:</p>
              <ul style="margin:4px 0 0 18px;">
                ${TEST_DAY_GUIDE.donts.map((d) => `<li>${escapeHtml(d)}</li>`).join('')}
              </ul>
            </div>
          </div>
        </div>

        <div class="card">
          <h2>Effective Skills Checklist (Evaluasi Diri Resmi)</h2>
          <p class="helper-text" style="margin-bottom:12px;">Tandai tingkat kepercayaan dirimu untuk setiap kompetensi inti.</p>
          ${Object.entries(EFFECTIVE_SKILLS_CHECKLISTS)
            .map(
              ([sec, items]) => `
              <div style="margin-bottom:16px;">
                <h3 style="text-transform:capitalize;margin-bottom:8px;">${sec}</h3>
                ${items
                  .map((it) => {
                    const cur = ratings[it.id] || '';
                    return `
                      <div class="checklist-item">
                        <span style="flex:1;min-width:220px;font-size:0.92rem;">${escapeHtml(it.textId)}</span>
                        <div class="rating-group" role="group" aria-label="Status kepercayaan diri">
                          <button type="button" class="rating-btn ${cur === 'confident' ? 'is-active' : ''}" data-chk-id="${it.id}" data-chk-val="confident">Siap</button>
                          <button type="button" class="rating-btn ${cur === 'practice' ? 'is-active' : ''}" data-chk-id="${it.id}" data-chk-val="practice">Perlu Latih</button>
                          <button type="button" class="rating-btn ${cur === 'improve' ? 'is-active' : ''}" data-chk-id="${it.id}" data-chk-val="improve">Prioritas</button>
                        </div>
                      </div>
                    `;
                  })
                  .join('')}
              </div>
            `
            )
            .join('')}
        </div>
      </div>
    `;
  }

  container.innerHTML = `
    <div>
      <h1>Pusat Materi Lengkap PTE Academic 2025</h1>
      <p class="helper-text">Strategi, contoh soal dan jawaban lengkap tiap tipe soal, kerangka jawaban, manajemen waktu, collocations, glossary, dan checklist persiapan PTE Academic edisi 2025 dalam satu tempat.</p>
    </div>

    <div class="subtabs-row" role="tablist" aria-label="Submenu Pusat Materi">
      ${tabs
        .map(
          (t) =>
            `<button type="button" role="tab" aria-selected="${t.id === uiState.materiTab}" class="subtab-btn ${
              t.id === uiState.materiTab ? 'is-active' : ''
            }" data-materi-tab="${t.id}">${escapeHtml(t.label)}</button>`
        )
        .join('')}
    </div>

    ${bodyHtml}
  `;

  container.querySelectorAll('[data-materi-tab]').forEach((btn) => {
    btn.addEventListener('click', () => {
      uiState.materiTab = btn.dataset.materiTab;
      renderStudyCenterView(container);
    });
  });

  wireTablistKeyboard(container, '[data-materi-tab]');

  container.querySelector('#guide-task-select')?.addEventListener('change', (ev) => {
    uiState.materiGuideCode = ev.target.value;
    renderStudyCenterView(container);
  });

  container.querySelector('#guide-go-practice')?.addEventListener('click', () => {
    switchView('latihan', { taskCode: uiState.materiGuideCode });
  });

  container.querySelectorAll('[data-fw-practice]').forEach((btn) => {
    btn.addEventListener('click', () => switchView('latihan', { taskCode: btn.dataset.fwPractice }));
  });

  container.querySelector('#col-cat-select')?.addEventListener('change', (ev) => {
    uiState.collocationCat = ev.target.value;
    uiState.flashcardIdx = 0;
    uiState.flashcardFlipped = false;
    renderStudyCenterView(container);
  });

  container.querySelector('#fc-flip')?.addEventListener('click', () => {
    uiState.flashcardFlipped = !uiState.flashcardFlipped;
    renderStudyCenterView(container);
  });
  container.querySelector('#fc-prev')?.addEventListener('click', () => {
    const deck = ACADEMIC_COLLOCATIONS.filter(
      (c) => uiState.collocationCat === 'all' || c.category === uiState.collocationCat
    );
    uiState.flashcardIdx = (uiState.flashcardIdx - 1 + deck.length) % deck.length;
    uiState.flashcardFlipped = false;
    renderStudyCenterView(container);
  });
  container.querySelector('#fc-next')?.addEventListener('click', () => {
    const deck = ACADEMIC_COLLOCATIONS.filter(
      (c) => uiState.collocationCat === 'all' || c.category === uiState.collocationCat
    );
    uiState.flashcardIdx = (uiState.flashcardIdx + 1) % deck.length;
    uiState.flashcardFlipped = false;
    renderStudyCenterView(container);
  });
  container.querySelector('#fc-speak')?.addEventListener('click', () => {
    const deck = ACADEMIC_COLLOCATIONS.filter(
      (c) => uiState.collocationCat === 'all' || c.category === uiState.collocationCat
    );
    const card = deck[uiState.flashcardIdx % deck.length];
    if (card) {
      audioEngine.speakText(`${card.phrase}. ${card.exampleEn}`, {
        rate: uiState.appData.audioRate,
        accent: uiState.appData.audioAccent
      });
    }
  });

  const gSearch = container.querySelector('#glossary-search');
  if (gSearch) {
    gSearch.addEventListener('input', (ev) => {
      uiState.glossaryQuery = ev.target.value;
      const q = uiState.glossaryQuery.trim().toLowerCase();
      const filtered = PTE_GLOSSARY.filter(
        (item) =>
          !q ||
          item.term.toLowerCase().includes(q) ||
          item.meaningId.toLowerCase().includes(q) ||
          item.definitionEn.toLowerCase().includes(q)
      );
      const resEl = container.querySelector('#glossary-results');
      const countEl = container.querySelector('#glossary-count');
      if (resEl) resEl.innerHTML = renderGlossaryListHtml(filtered);
      if (countEl) countEl.textContent = String(filtered.length);
    });
  }

  container.querySelectorAll('[data-chk-id]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const next = { ...uiState.appData.checklistRatings, [btn.dataset.chkId]: btn.dataset.chkVal };
      persistAppData({ ...uiState.appData, checklistRatings: next });
      renderStudyCenterView(container);
    });
  });
}

/* ============================================================================
 * VIEW 5: CATATAN SALAH & BOOKMARK
 * ============================================================================ */
function renderMistakeBookView(container) {
  const target = Number(uiState.appData.targetScore) || 40;
  const bookmarkSet = new Set(uiState.appData.bookmarks || []);
  const ids = getMistakeQuestionIds().filter((id) => {
    if (uiState.mistakeFilter === 'bookmark') return bookmarkSet.has(id);
    if (uiState.mistakeFilter === 'below') {
      const att = uiState.appData.attempts[id];
      return att && typeof att.lastScore === 'number' && att.lastScore < target;
    }
    return true;
  });

  container.innerHTML = `
    <div class="audio-controls-row">
      <div>
        <h1>Catatan Salah &amp; Bookmark</h1>
        <p class="helper-text">
          Kumpulan soal dengan skor di bawah targetmu (${target}) atau yang kamu tandai untuk diulang.
        </p>
      </div>
      <div style="display:flex;gap:8px;flex-wrap:wrap;">
        <button type="button" class="btn btn-sm ${uiState.mistakeFilter === 'all' ? 'btn-navy' : 'btn-outline'}" data-mfilter="all">Semua</button>
        <button type="button" class="btn btn-sm ${uiState.mistakeFilter === 'below' ? 'btn-navy' : 'btn-outline'}" data-mfilter="below">Skor &lt; ${target}</button>
        <button type="button" class="btn btn-sm ${uiState.mistakeFilter === 'bookmark' ? 'btn-navy' : 'btn-outline'}" data-mfilter="bookmark">Bookmark</button>
      </div>
    </div>

    ${
      ids.length === 0
        ? `<div class="card">
            <h2>Belum Ada Soal di Catatan Salah</h2>
            <p class="helper-text" style="margin-top:6px;">
              Soal yang nilainya di bawah ${target} atau kamu simpan lewat tombol Bookmark akan otomatis muncul di sini.
            </p>
            <button type="button" id="mistake-go-practice" class="btn btn-primary" style="margin-top:12px;">Mulai Latihan Soal</button>
          </div>`
        : `<div class="priority-list">
            ${ids
              .map((id) => {
                const q = QUESTION_MAP.get(id);
                const meta = TASK_META_MAP.get(q.taskCode);
                const att = uiState.appData.attempts[id];
                const isBm = bookmarkSet.has(id);
                return `
                  <div class="card audio-controls-row">
                    <div>
                      <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;">
                        <span class="tag tag-navy">${escapeHtml(meta.code)}</span>
                        <strong>${escapeHtml(q.title)}</strong>
                        ${isBm ? '<span class="tag tag-amber">Bookmark</span>' : ''}
                      </div>
                      <p class="muted-note" style="margin-top:4px;">
                        ${
                          att
                            ? `Skor terakhir: ${att.lastScore}/90 (Terbaik: ${att.bestScore}/90, ${att.attemptsCount}x coba)`
                            : 'Disimpan di bookmark (belum dikerjakan)'
                        }
                      </p>
                    </div>
                    <div style="display:flex;gap:8px;">
                      <button type="button" class="btn btn-primary btn-sm" data-retry-q="${q.id}">Latih Ulang</button>
                      ${
                        isBm
                          ? `<button type="button" class="btn btn-outline btn-sm" data-unbm-q="${q.id}">Hapus Bookmark</button>`
                          : ''
                      }
                    </div>
                  </div>
                `;
              })
              .join('')}
          </div>`
    }
  `;

  container.querySelector('#mistake-go-practice')?.addEventListener('click', () => switchView('latihan'));

  container.querySelectorAll('[data-mfilter]').forEach((btn) => {
    btn.addEventListener('click', () => {
      uiState.mistakeFilter = btn.dataset.mfilter;
      renderMistakeBookView(container);
    });
  });

  container.querySelectorAll('[data-retry-q]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const q = QUESTION_MAP.get(btn.dataset.retryQ);
      if (q) switchView('latihan', { taskCode: q.taskCode, questionId: q.id });
    });
  });

  container.querySelectorAll('[data-unbm-q]').forEach((btn) => {
    btn.addEventListener('click', () => {
      persistAppData(toggleQuestionBookmark(uiState.appData, btn.dataset.unbmQ));
      renderMistakeBookView(container);
    });
  });
}

/* ============================================================================
 * MODALS, HEADER CONTROLS, & BOOTSTRAP
 * ============================================================================ */
function wireTablistKeyboard(container, selector) {
  const tabs = [...container.querySelectorAll(selector)];
  if (tabs.length < 2) return;
  tabs.forEach((tab, idx) => {
    tab.addEventListener('keydown', (ev) => {
      let targetIdx = null;
      if (ev.key === 'ArrowRight') targetIdx = (idx + 1) % tabs.length;
      else if (ev.key === 'ArrowLeft') targetIdx = (idx - 1 + tabs.length) % tabs.length;
      else if (ev.key === 'Home') targetIdx = 0;
      else if (ev.key === 'End') targetIdx = tabs.length - 1;
      if (targetIdx === null) return;
      ev.preventDefault();
      tabs[targetIdx].click();
      const refreshed = [...container.querySelectorAll(selector)];
      refreshed[targetIdx]?.focus();
    });
  });
}

function getActiveOpenModal() {
  const openModals = [...document.querySelectorAll('.modal-backdrop')].filter((el) => !el.hidden);
  return openModals[0] || null;
}

let lastModalTrigger = null;

function openModalDialog(modalId, triggerEl = null) {
  const modal = document.getElementById(modalId);
  if (!modal) return;
  lastModalTrigger = triggerEl || document.activeElement;
  modal.hidden = false;
  const closeBtn = modal.querySelector('.modal-close');
  if (closeBtn) closeBtn.focus();
}

function closeModalDialog(modalId) {
  const modal = document.getElementById(modalId);
  if (!modal || modal.hidden) return;
  modal.hidden = true;
  if (modalId === 'mic-modal' && uiState.stopTestMicFn) {
    uiState.stopTestMicFn().catch(() => {});
    uiState.stopTestMicFn = null;
  }
  if (lastModalTrigger && typeof lastModalTrigger.focus === 'function') {
    lastModalTrigger.focus();
  }
}

function populateSettingsModal() {
  const d = uiState.appData;
  document.getElementById('set-target-score').value = d.targetScore;
  document.getElementById('set-whv-min').value = d.whvMinScore;
  document.getElementById('set-exam-date').value = d.examDate;
  document.getElementById('set-audio-rate').value = String(d.audioRate);
  document.getElementById('set-audio-accent').value = d.audioAccent;
  const micModeEl = document.getElementById('set-mic-mode');
  if (micModeEl) micModeEl.value = getActiveMicCaptureMode();
  document.getElementById('set-strict-mode').checked = Boolean(d.examStrictMode);
  document.getElementById('set-gemini-key').value = d.geminiApiKey || '';
  document.getElementById('set-azure-key').value = d.azureSpeechKey || '';
  document.getElementById('set-azure-region').value = d.azureSpeechRegion || '';
  document.getElementById('settings-save-feedback').textContent = '';

  const badge = document.getElementById('gemini-server-badge');
  if (badge) {
    badge.textContent = uiState.serverGeminiAvailable
      ? 'Server lokal mendeteksi GEMINI_API_KEY di .env.local (otomatis aktif jika kolom ini kosong).'
      : 'Opsional: seluruh fitur belajar & penilaian dasar berjalan 100% gratis tanpa API key.';
  }
}

// After picking a task lower in the sidebar, bring the question itself into view
function scrollToActiveQuestion() {
  const target = document.querySelector('.exam-surface') || document.getElementById('view-container');
  if (!target) return;
  const reduceMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  target.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
}

function triggerJsonBackupDownload() {
  const jsonStr = exportAppStateJson(uiState.appData);
  const blob = new Blob([jsonStr], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `pte-engine-backup-${new Date().toISOString().slice(0, 10)}.json`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

function initApp() {
  applyTheme(uiState.appData.theme);
  const footerDisclaimer = document.getElementById('footer-disclaimer');
  if (footerDisclaimer) footerDisclaimer.textContent = SCORE_DISCLAIMER_ID;
  restorePausedMockFromStorage();
  updateMistakeCounterBadge();

  document.querySelectorAll('.nav-tab').forEach((btn) => {
    btn.addEventListener('click', () => switchView(btn.dataset.view));
  });

  document.querySelector('.brand-link')?.addEventListener('click', (ev) => {
    ev.preventDefault();
    switchView('beranda');
  });

  const mobileBtn = document.getElementById('mobile-menu-btn');
  const navEl = document.getElementById('primary-nav');
  mobileBtn?.addEventListener('click', () => {
    const open = navEl.classList.toggle('is-open');
    mobileBtn.setAttribute('aria-expanded', String(open));
  });

  const openMicCheckModal = (triggerEl) => {
    const micModeSelect = document.getElementById('mic-test-mode');
    if (micModeSelect) {
      micModeSelect.value = getActiveMicCaptureMode();
      micModeSelect.disabled = false;
    }
    const statusEl = document.getElementById('mic-test-status');
    const spInfo = getSpeechSupportInfo();
    if (statusEl) {
      statusEl.textContent = spInfo.supported
        ? 'Siap menguji mikrofon dan pengenalan suara (SpeechRecognition tersedia).'
        : `Peringatan: ${spInfo.reasonId} Level mikrofon tetap bisa diuji, sedangkan transkrip di browser ini perlu diketik manual.`;
    }
    openModalDialog('mic-modal', triggerEl);
  };

  const toggleAppTheme = () => {
    const nextTheme = uiState.appData.theme === 'dark' ? 'light' : 'dark';
    applyTheme(nextTheme);
    persistAppData({ ...uiState.appData, theme: nextTheme });
  };

  const openAppSettingsModal = (triggerEl) => {
    populateSettingsModal();
    openModalDialog('settings-modal', triggerEl);
  };

  const closeMobileMenu = () => {
    if (navEl && navEl.classList.contains('is-open')) {
      navEl.classList.remove('is-open');
      mobileBtn?.setAttribute('aria-expanded', 'false');
    }
  };

  document.getElementById('btn-theme-toggle')?.addEventListener('click', toggleAppTheme);
  document.getElementById('mobile-theme-toggle')?.addEventListener('click', () => {
    toggleAppTheme();
    closeMobileMenu();
  });

  document.getElementById('btn-open-settings')?.addEventListener('click', (ev) => {
    openAppSettingsModal(ev.currentTarget);
  });
  document.getElementById('mobile-open-settings')?.addEventListener('click', (ev) => {
    closeMobileMenu();
    openAppSettingsModal(ev.currentTarget);
  });

  document.getElementById('btn-mic-check')?.addEventListener('click', (ev) => {
    openMicCheckModal(ev.currentTarget);
  });
  document.getElementById('mobile-mic-check')?.addEventListener('click', (ev) => {
    closeMobileMenu();
    openMicCheckModal(ev.currentTarget);
  });

  document.getElementById('btn-footer-export')?.addEventListener('click', triggerJsonBackupDownload);
  document.getElementById('btn-footer-materials')?.addEventListener('click', () => {
    switchView('materi', { materiTab: 'checklist' });
  });

  document.querySelectorAll('[data-close-modal]').forEach((btn) => {
    btn.addEventListener('click', () => closeModalDialog(btn.dataset.closeModal));
  });

  document.querySelectorAll('.modal-backdrop').forEach((backdrop) => {
    backdrop.addEventListener('click', (ev) => {
      if (ev.target === backdrop) closeModalDialog(backdrop.id);
    });
  });

  document.addEventListener('keydown', (ev) => {
    const activeModal = getActiveOpenModal();
    if (ev.key === 'Tab' && activeModal) {
      const focusable = [
        ...activeModal.querySelectorAll(
          'a[href], button:not(:disabled), input:not(:disabled):not([type="hidden"]), select:not(:disabled), textarea:not(:disabled), [tabindex]:not([tabindex="-1"])'
        )
      ].filter((el) => el.offsetParent !== null);
      if (focusable.length > 0) {
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (ev.shiftKey && (document.activeElement === first || !activeModal.contains(document.activeElement))) {
          ev.preventDefault();
          last.focus();
        } else if (!ev.shiftKey && (document.activeElement === last || !activeModal.contains(document.activeElement))) {
          ev.preventDefault();
          first.focus();
        }
      }
      return;
    }

    if (ev.key === 'Escape') {
      closeModalDialog('mic-modal');
      closeModalDialog('settings-modal');
      if (navEl && navEl.classList.contains('is-open')) {
        navEl.classList.remove('is-open');
        mobileBtn?.setAttribute('aria-expanded', 'false');
        mobileBtn?.focus();
      }
    }
  });

  // Settings form save
  document.getElementById('settings-form')?.addEventListener('submit', (ev) => {
    ev.preventDefault();
    const tScore = Math.max(10, Math.min(90, Number(document.getElementById('set-target-score').value) || 40));
    const wScore = Math.max(10, Math.min(90, Number(document.getElementById('set-whv-min').value) || 24));
    const exDate = document.getElementById('set-exam-date').value || uiState.appData.examDate;
    const rate = Number(document.getElementById('set-audio-rate').value) || 1.0;
    const accent = document.getElementById('set-audio-accent').value || 'auto';
    const micMode = document.getElementById('set-mic-mode')?.value || getActiveMicCaptureMode();
    const strict = document.getElementById('set-strict-mode').checked;
    const key = document.getElementById('set-gemini-key').value.trim();
    const azureKey = document.getElementById('set-azure-key').value.trim();
    const azureRegion = document.getElementById('set-azure-region').value.trim().toLowerCase().replace(/\s+/g, '');

    persistAppData({
      ...uiState.appData,
      targetScore: tScore,
      whvMinScore: wScore,
      examDate: exDate,
      audioRate: rate,
      audioAccent: accent,
      micCaptureMode: micMode,
      examStrictMode: strict,
      geminiApiKey: key,
      azureSpeechKey: azureKey,
      azureSpeechRegion: azureRegion
    });

    document.getElementById('settings-save-feedback').textContent = 'Pengaturan tersimpan.';
    renderCurrentView();
  });

  document.getElementById('btn-export-json')?.addEventListener('click', triggerJsonBackupDownload);

  document.getElementById('input-import-json')?.addEventListener('change', async (ev) => {
    const file = ev.target.files?.[0];
    const fb = document.getElementById('import-feedback');
    if (!file) return;
    try {
      const txt = await file.text();
      const parsed = importAppStateJson(txt);
      if (!parsed.ok) {
        fb.textContent = parsed.error;
        return;
      }
      // The API key never travels in a backup file; keep the one saved on this device
      persistAppData({
        ...parsed.state,
        geminiApiKey: uiState.appData.geminiApiKey || '',
        azureSpeechKey: uiState.appData.azureSpeechKey || '',
        azureSpeechRegion: parsed.state.azureSpeechRegion || uiState.appData.azureSpeechRegion || ''
      });
      applyTheme(parsed.state.theme);
      fb.textContent = 'Backup berhasil dipulihkan.';
      renderCurrentView();
    } catch {
      fb.textContent = 'Gagal membaca file backup.';
    }
  });

  // Mic test modal controls
  const startMicBtn = document.getElementById('btn-mic-test-start');
  const stopMicBtn = document.getElementById('btn-mic-test-stop');
  const micStatus = document.getElementById('mic-test-status');
  const micModeEl = document.getElementById('mic-test-mode');
  const micBar = document.getElementById('mic-test-bar');
  const micPlaybackWrap = document.getElementById('mic-test-playback-wrap');
  const micAudioEl = document.getElementById('mic-test-audio');
  const micTransEl = document.getElementById('mic-test-transcript');

  micModeEl?.addEventListener('change', (ev) => {
    persistAppData({ ...uiState.appData, micCaptureMode: ev.target.value });
  });

  startMicBtn?.addEventListener('click', async () => {
    micStatus.textContent = 'Meminta izin mikrofon...';
    micTransEl.textContent = '';
    micPlaybackWrap.hidden = true;
    try {
      const speechLang = uiState.appData.audioAccent === 'auto' ? 'en-US' : uiState.appData.audioAccent;
      const stopFn = await audioEngine.startRecording({
        lang: speechLang,
        mode: getActiveMicCaptureMode(),
        onStatus: (statusMsg) => {
          micStatus.textContent = statusMsg;
        },
        onLevel: (pct) => {
          micBar.style.width = `${pct}%`;
        },
        onTranscript: (txt) => {
          micTransEl.textContent = txt ? `Transkrip terdeteksi: "${txt}"` : '';
        },
        onError: (msg) => {
          micStatus.textContent = msg;
        }
      });
      uiState.stopTestMicFn = stopFn;
      startMicBtn.disabled = true;
      stopMicBtn.disabled = false;
      if (micModeEl) micModeEl.disabled = true;
      micStatus.textContent = 'Mikrofon aktif. Baca kalimat di atas, lalu klik Stop.';
    } catch (err) {
      micStatus.textContent = err.message || 'Gagal membuka mikrofon.';
    }
  });

  stopMicBtn?.addEventListener('click', async () => {
    if (!uiState.stopTestMicFn) return;
    const stopFn = uiState.stopTestMicFn;
    uiState.stopTestMicFn = null;
    stopMicBtn.disabled = true;
    micStatus.textContent = 'Menyelesaikan transkrip akhir...';
    const res = await stopFn();
    startMicBtn.disabled = false;
    stopMicBtn.disabled = true;
    if (micModeEl) micModeEl.disabled = false;
    micBar.style.width = '0%';
    const maxLevel = res.maxLevel || 0;
    const hasSpeech = Boolean(res.transcript && res.transcript.trim());
    if (hasSpeech) {
      micStatus.textContent = `Sukses (${Math.round(res.durationSec)} detik): Mikrofon menangkap suara (level puncak ${maxLevel}%) dan transkrip otomatis berfungsi.`;
    } else if (maxLevel > 4) {
      micStatus.textContent = `Peringatan (${Math.round(res.durationSec)} detik): Level mic bergerak (${maxLevel}%), tetapi pengenalan suara tidak menghasilkan transkrip${
        res.sttError ? ` — ${res.sttError}` : ''
      }. Mode latihan akan memakai transkrip manual.`;
    } else {
      micStatus.textContent = `Peringatan (${Math.round(res.durationSec)} detik): Suara belum terdeteksi (level puncak ${maxLevel}%) dan transkrip kosong. Periksa perangkat input atau izin mikrofon.`;
    }
    if (res.blobUrl) {
      micAudioEl.hidden = false;
      micAudioEl.src = res.blobUrl;
    } else {
      micAudioEl.hidden = true;
      micAudioEl.removeAttribute('src');
    }
    micTransEl.textContent = hasSpeech
      ? `Transkrip terdeteksi: "${res.transcript}"`
      : res.sttError
        ? `Peringatan STT: ${res.sttError}`
        : 'Transkrip otomatis kosong. Di Chrome/Edge desktop online, periksa koneksi & mic; di Firefox/Safari/file offline HTML, gunakan transkrip manual.';
    micPlaybackWrap.hidden = false;
  });

  checkServerGeminiStatus().then((res) => {
    uiState.serverGeminiAvailable = res.available;
  });

  renderCurrentView();
}

if (typeof document !== 'undefined') {
  document.addEventListener('DOMContentLoaded', () => {
    initApp();
  });
}
