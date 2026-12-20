import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import {
  CEFR_BANDS,
  PTE_TASK_TYPES,
  SCORE_PRESETS,
  TASK_WEIGHTS,
  TRAIT_MAXIMA
} from '../data/exam-blueprint.js';
import { SPEAKING_QUESTIONS } from '../data/questions-speaking.js';
import { WRITING_QUESTIONS } from '../data/questions-writing.js';
import { READING_QUESTIONS } from '../data/questions-reading.js';
import { LISTENING_QUESTIONS } from '../data/questions-listening.js';
import {
  ACADEMIC_COLLOCATIONS,
  MODEL_WALKTHROUGHS,
  PTE_GLOSSARY,
  SECTION_TIME_PLAN,
  WHV_30DAY_PLAN
} from '../data/study-materials.js';
import {
  areSpellingEquivalent,
  computeIntegratedScoreReport,
  computeWordDiff,
  analyzeFluencyMarkers,
  rateOralFluencyBand,
  ratePronunciationFromConfidence,
  bandsFromAiAssessment,
  getCefrForScore,
  scoreObjectiveQuestion,
  scoreSpeakingQuestion,
  scoreWritingQuestion
} from '../lib/scoring.js';
import { renderDescribeImageSvg } from '../lib/chart-renderer.js';
import { createInitialAppState, exportAppStateJson, importAppStateJson } from '../lib/storage.js';
import {
  describeSpeechError,
  getSpeechSupportInfo,
  isMobileDevice,
  mergeTranscriptSegments,
  PteAudioEngine
} from '../lib/audio-engine.js';
import { buildStandaloneHtml } from '../build-standalone.js';

const APP_ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const ALL_QUESTIONS = [
  ...SPEAKING_QUESTIONS,
  ...WRITING_QUESTIONS,
  ...READING_QUESTIONS,
  ...LISTENING_QUESTIONS
];

test('blueprint covers all 23 tasks and every task has valid unique questions', () => {
  assert.equal(PTE_TASK_TYPES.length, 23);
  assert.equal(SPEAKING_QUESTIONS.length, 121);
  assert.equal(WRITING_QUESTIONS.length, 28);
  assert.equal(READING_QUESTIONS.length, 58);
  assert.equal(LISTENING_QUESTIONS.length, 108);
  assert.equal(ALL_QUESTIONS.length, 315);

  const ids = new Set(ALL_QUESTIONS.map((q) => q.id));
  assert.equal(ids.size, ALL_QUESTIONS.length, 'Every question ID must be globally unique');

  for (const taskMeta of PTE_TASK_TYPES) {
    const count = ALL_QUESTIONS.filter((q) => q.taskCode === taskMeta.code).length;
    assert.ok(count >= 2, `Task ${taskMeta.code} should have at least 2 practice items, found ${count}`);
  }
});

test('structural integrity of FIB-DD, FIB-DND, RO, FIB-L, HIW, SMW, SGD, and DI SVG charts', () => {
  for (const q of READING_QUESTIONS) {
    if (q.taskCode === 'FIB-DD') {
      for (let i = 0; i < q.blanks.length; i++) {
        assert.ok(q.template.includes(`{{${i}}}`), `${q.id} missing {{${i}}}`);
        assert.ok(q.blanks[i].options.includes(q.blanks[i].answer), `${q.id} answer not in options`);
      }
    }
    if (q.taskCode === 'FIB-DND') {
      for (let i = 0; i < q.answers.length; i++) {
        assert.ok(q.template.includes(`{{${i}}}`), `${q.id} missing {{${i}}}`);
        assert.ok(q.wordBank.includes(q.answers[i]), `${q.id} answer ${q.answers[i]} missing from wordBank`);
      }
    }
    if (q.taskCode === 'RO') {
      const sentIds = new Set(q.sentences.map((s) => s.id));
      assert.equal(sentIds.size, q.correctOrder.length, `${q.id} correctOrder length mismatch`);
      for (const id of q.correctOrder) {
        assert.ok(sentIds.has(id), `${q.id} unknown sentence id ${id}`);
      }
    }
  }

  for (const q of LISTENING_QUESTIONS) {
    if (q.taskCode === 'FIB-L') {
      for (let i = 0; i < q.answers.length; i++) {
        assert.ok(q.displayTemplate.includes(`{{${i}}}`), `${q.id} missing {{${i}}}`);
      }
    }
    if (q.taskCode === 'HIW') {
      const spokenWords = q.spokenText.trim().split(/\s+/);
      const displayWords = q.displayText.trim().split(/\s+/);
      assert.equal(spokenWords.length, displayWords.length, `${q.id} spoken vs display word count mismatch`);
      const actualDiffIndices = [];
      for (let i = 0; i < spokenWords.length; i++) {
        if (spokenWords[i] !== displayWords[i]) actualDiffIndices.push(i);
      }
      assert.deepEqual(q.incorrectWordIndices, actualDiffIndices, `${q.id} incorrectWordIndices must match exact diffs`);
    }
    if (q.taskCode === 'SMW') {
      assert.ok(q.missingPhrase && q.options.includes(q.missingPhrase), `${q.id} missingPhrase should be in options`);
      assert.equal(q.options[q.correctIndex], q.missingPhrase, `${q.id} correctIndex mismatch`);
    }
  }

  for (const q of SPEAKING_QUESTIONS) {
    if (q.taskCode === 'SGD') {
      const speakers = new Set(q.dialogue.map((t) => t.speaker));
      assert.ok(speakers.size >= 3, `${q.id} must have 3 speakers`);
    }
    if (q.taskCode === 'DI') {
      const svg = renderDescribeImageSvg(q.chartSpec);
      assert.ok(svg.includes('<svg') && svg.includes('</svg>'), `${q.id} invalid SVG`);
    }
  }

  assert.ok(ACADEMIC_COLLOCATIONS.length >= 35);
  assert.ok(PTE_GLOSSARY.length >= 35);
  assert.equal(WHV_30DAY_PLAN.length, 4);
});

test('objective scoring rules: partial credit, RO adjacent pairs, negative marking, UK/US spelling', () => {
  // RO adjacent pairs: correctOrder = ['D','A','C','B'] -> 3 pairs (D->A, A->C, C->B)
  const roQ = READING_QUESTIONS.find((q) => q.id === 'ro-01');
  const roFull = scoreObjectiveQuestion(roQ, ['D', 'A', 'C', 'B']);
  assert.equal(roFull.rawScore, 3);
  assert.equal(roFull.gseScore, 90);

  const roPartial = scoreObjectiveQuestion(roQ, ['A', 'C', 'D', 'B']); // only A->C matches (1/3)
  assert.equal(roPartial.rawScore, 1);
  assert.equal(roPartial.maxScore, 3);

  // MCMA negative marking + floor 0
  const mcmaQ = READING_QUESTIONS.find((q) => q.id === 'mcmar-01'); // correctIndices: [1, 2, 4]
  const mcmaMixed = scoreObjectiveQuestion(mcmaQ, [1, 0]); // 1 hit, 1 miss -> 0
  assert.equal(mcmaMixed.rawScore, 0);
  const mcmaTwo = scoreObjectiveQuestion(mcmaQ, [1, 2]); // 2 hits, 0 miss -> 2/3
  assert.equal(mcmaTwo.rawScore, 2);

  // HIW negative marking (2 hits + 1 false click = net 1 hit out of incorrectWordIndices.length)
  const hiwQ = LISTENING_QUESTIONS.find((q) => q.id === 'hiw-01');
  const displayWordCount = hiwQ.displayText.trim().split(/\s+/).length;
  let falseIndex = 0;
  while (hiwQ.incorrectWordIndices.includes(falseIndex) && falseIndex < displayWordCount) {
    falseIndex++;
  }
  const hiwRes = scoreObjectiveQuestion(hiwQ, [
    hiwQ.incorrectWordIndices[0],
    hiwQ.incorrectWordIndices[1],
    falseIndex
  ]);
  assert.equal(hiwRes.rawScore, 1);
  assert.equal(hiwRes.maxScore, hiwQ.incorrectWordIndices.length);

  // UK/US equivalence in WFD & FIB-L
  assert.equal(areSpellingEquivalent('colour', 'color'), true);
  assert.equal(areSpellingEquivalent('analyse', 'analyze'), true);
  const wfdQ = LISTENING_QUESTIONS.find((q) => q.id === 'wfd-01');
  const wfdExact = scoreObjectiveQuestion(wfdQ, wfdQ.audioText);
  assert.equal(wfdExact.gseScore, 90);
});

test('writing & speaking scoring enforce PTE zero-score traps and word diff', () => {
  const swtQ = WRITING_QUESTIONS.find((q) => q.id === 'swt-01');
  const swtTwoSentences = scoreWritingQuestion(
    swtQ,
    'Urban trees absorb excess rainwater during storms. Neighbourhood parks also lower summer street temperatures.'
  );
  assert.equal(swtTwoSentences.gseScore, 10);
  assert.ok(swtTwoSentences.warnings.some((w) => w.includes('SATU kalimat')));

  for (const wq of WRITING_QUESTIONS) {
    const modelRes = scoreWritingQuestion(wq, wq.modelAnswer);
    assert.ok(modelRes.gseScore >= 60, `Expected >=60 GSE for model ${wq.id}, got ${modelRes.gseScore} (warnings: ${modelRes.warnings?.join('; ')})`);
  }

  const raQ = SPEAKING_QUESTIONS.find((q) => q.id === 'ra-01');
  const raGood = scoreSpeakingQuestion(raQ, {
    transcript: raQ.prompt,
    durationSec: 18,
    pauseCount: 0,
    longestPauseMs: 0,
    activeSpeechMs: 15000,
    avgConfidence: 0.92
  });
  assert.ok(raGood.gseScore >= 75, `Expected high RA score, got ${raGood.gseScore}`);

  const raAudioWithoutStt = scoreSpeakingQuestion(raQ, {
    transcript: '',
    durationSec: 16,
    pauseCount: 0,
    longestPauseMs: 0,
    activeSpeechMs: 12000
  });
  assert.equal(raAudioWithoutStt.sttMissing, true);
  assert.equal(raAudioWithoutStt.traits.content, null);
  assert.equal(raAudioWithoutStt.traits.pronunciation, null);
  assert.ok(raAudioWithoutStt.traits.oralFluency >= 50);
  assert.ok(raAudioWithoutStt.gseScore >= 40);
  assert.ok(Array.isArray(raAudioWithoutStt.warnings) && raAudioWithoutStt.warnings.length >= 1);

  const raSilent = scoreSpeakingQuestion(raQ, {
    transcript: '',
    durationSec: 5,
    pauseCount: 0,
    longestPauseMs: 0,
    activeSpeechMs: 0
  });
  assert.equal(raSilent.gseScore, 10);

  const diff = computeWordDiff('all students must renew library cards', 'all students renew library cards');
  assert.equal(diff.matchedCount, 5);
  assert.equal(diff.totalExpected, 6);
});

test('integrated score report and storage backup round-trip work', () => {
  const attempts = {
    'ra-01': { lastScore: 55 },
    'wfd-01': { lastScore: 70 },
    'fibdd-01': { lastScore: 60 },
    'we-01': { lastScore: 50 }
  };
  const report = computeIntegratedScoreReport(attempts, ALL_QUESTIONS, PTE_TASK_TYPES);
  assert.ok(report.overall >= 50 && report.overall <= 75);
  assert.equal(getCefrForScore(24).code, 'A2+');
  assert.equal(getCefrForScore(40).code, 'B1');

  const init = createInitialAppState();
  assert.equal(init.targetScore, 40);
  assert.equal(init.whvMinScore, 24);
  assert.equal(init.micCaptureMode, 'auto');
  const modified = { ...init, micCaptureMode: 'stt-only' };
  const exported = exportAppStateJson(modified);
  const imported = importAppStateJson(exported);
  assert.equal(imported.ok, true);
  assert.equal(imported.state.targetScore, 40);
  assert.equal(imported.state.micCaptureMode, 'stt-only');
  assert.equal(importAppStateJson('{bad json').ok, false);
});

test('PteAudioEngine flushes delayed SpeechRecognition transcript on stop and handles premature onend restart', async () => {
  const prevWindow = globalThis.window;
  const prevNavDescriptor = Object.getOwnPropertyDescriptor(globalThis, 'navigator');
  const prevMediaRecorder = globalThis.MediaRecorder;

  let startCount = 0;
  class MockSpeechRecognition {
    start() {
      startCount += 1;
      if (startCount === 1) {
        // Simulate Chrome firing no-speech/onend mid-recording before user stops
        setTimeout(() => {
          this.onend?.();
        }, 40);
      }
    }
    stop() {
      // Simulate Chrome emitting final onresult 180ms AFTER stop() is called, followed by onend
      setTimeout(() => {
        this.onresult?.({
          results: [
            {
              isFinal: true,
              0: {
                transcript: 'Effective supply chain coordination connects manufacturers',
                confidence: 0.93
              }
            }
          ]
        });
        setTimeout(() => {
          this.onend?.();
        }, 30);
      }, 180);
    }
  }

  class MockMediaRecorder {
    constructor() {
      this.state = 'inactive';
      this.mimeType = 'audio/webm';
    }
    start() {
      this.state = 'recording';
    }
    stop() {
      this.state = 'inactive';
      this.ondataavailable?.({ data: new Blob(['audio-bytes']) });
      this.onstop?.();
    }
  }

  try {
    globalThis.window = {
      SpeechRecognition: MockSpeechRecognition,
      webkitSpeechRecognition: MockSpeechRecognition
    };
    Object.defineProperty(globalThis, 'navigator', {
      configurable: true,
      value: {
        mediaDevices: {
          getUserMedia: async () => ({
            getTracks: () => [{ stop: () => {} }]
          })
        }
      }
    });
    globalThis.MediaRecorder = MockMediaRecorder;

    const engine = new PteAudioEngine();
    const liveUpdates = [];
    const stopFn = await engine.startRecording({
      lang: 'en-US',
      onTranscript: (txt) => liveUpdates.push(txt)
    });

    // Wait long enough for premature onend + 120ms auto-restart to happen
    await new Promise((r) => setTimeout(r, 220));
    const res = await stopFn();

    assert.ok(startCount >= 2, `Expected SpeechRecognition to auto-restart after premature onend, got ${startCount}`);
    assert.equal(res.transcript, 'Effective supply chain coordination connects manufacturers');
    assert.ok(liveUpdates.some((t) => t.includes('Effective supply chain')));
    assert.equal(res.sttSupported, true);
    assert.equal(res.sttError, null);
    if (res.blobUrl) URL.revokeObjectURL(res.blobUrl);
  } finally {
    globalThis.window = prevWindow;
    if (prevNavDescriptor) {
      Object.defineProperty(globalThis, 'navigator', prevNavDescriptor);
    } else {
      delete globalThis.navigator;
    }
    globalThis.MediaRecorder = prevMediaRecorder;
  }
});

test('PteAudioEngine stt-only mode skips getUserMedia mic lock, deduplicates overlaps, and scores RA high', async () => {
  const prevWindow = globalThis.window;
  const prevNavDescriptor = Object.getOwnPropertyDescriptor(globalThis, 'navigator');
  const prevMediaRecorder = globalThis.MediaRecorder;

  assert.equal(
    mergeTranscriptSegments('Effective supply chain coordination', 'chain coordination connects manufacturers'),
    'Effective supply chain coordination connects manufacturers'
  );

  const raQ = SPEAKING_QUESTIONS.find((q) => q.id === 'ra-01');
  const raWords = raQ.prompt.split(/\s+/);
  const half1 = raWords.slice(0, 14).join(' ');
  const half2 = raWords.slice(11).join(' ');

  let getUserMediaCalls = 0;
  let recStarts = 0;

  class MockMobileSR {
    start() {
      recStarts += 1;
      this.onstart?.();
      if (recStarts === 1) {
        setTimeout(() => {
          this.onspeechstart?.();
          this.onresult?.({
            results: [{ isFinal: true, 0: { transcript: half1, confidence: 0.92 } }]
          });
          this.onspeechend?.();
          this.onend?.();
        }, 25);
      } else {
        setTimeout(() => {
          this.onspeechstart?.();
          this.onresult?.({
            results: [{ isFinal: true, 0: { transcript: half2, confidence: 0.94 } }]
          });
        }, 25);
      }
    }
    stop() {
      setTimeout(() => {
        this.onspeechend?.();
        this.onend?.();
      }, 25);
    }
  }

  try {
    globalThis.window = {
      SpeechRecognition: MockMobileSR,
      webkitSpeechRecognition: MockMobileSR
    };
    Object.defineProperty(globalThis, 'navigator', {
      configurable: true,
      value: {
        userAgent: 'Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 Chrome/126.0 Mobile Safari/537.36',
        mediaDevices: {
          getUserMedia: async () => {
            getUserMediaCalls += 1;
            throw new Error('Should not open getUserMedia in stt-only mode');
          }
        }
      }
    });
    assert.equal(isMobileDevice(), true);
    globalThis.MediaRecorder = class {};

    const engine = new PteAudioEngine();
    const stopFn = await engine.startRecording({ mode: 'stt-only', lang: 'en-US' });
    // Verify SpeechRecognition starts synchronously without opening MediaRecorder / getUserMedia
    assert.equal(recStarts, 1);
    assert.equal(getUserMediaCalls, 0);

    await new Promise((r) => setTimeout(r, 250));
    const res = await stopFn();

    assert.equal(getUserMediaCalls, 0);
    assert.equal(res.captureMode, 'stt-only');
    assert.equal(res.blobUrl, null);
    assert.ok(res.activeSpeechMs >= 800, `Expected activeSpeechMs >= 800, got ${res.activeSpeechMs}`);
    assert.equal(res.transcript, raQ.prompt);

    const raScore = scoreSpeakingQuestion(raQ, {
      ...res,
      durationSec: 16
    });
    assert.ok(raScore.gseScore >= 65, `Expected mobile stt-only RA score >= 65, got ${raScore.gseScore}`);
  } finally {
    globalThis.window = prevWindow;
    if (prevNavDescriptor) {
      Object.defineProperty(globalThis, 'navigator', prevNavDescriptor);
    } else {
      delete globalThis.navigator;
    }
    globalThis.MediaRecorder = prevMediaRecorder;
  }
});

test('standalone HTML bundle builds cleanly with zero JS syntax errors', async () => {
  const res = await buildStandaloneHtml();
  assert.ok(res.outFile.endsWith(path.join('dist', 'pte-academic-studio.html')));
  assert.ok(res.bytes > 100000, 'Standalone HTML should bundle all data and code');
  const html = await fs.readFile(res.outFile, 'utf8');
  assert.ok(html.includes('<style>') && html.includes('<script>'));

  const match = html.match(/<script>\s*([\s\S]*?)\s*<\/script>\s*<\/body>/i);
  assert.ok(match && match[1], 'Bundled script block must exist');
  // Parse JS inside standalone build without executing DOM hooks
  assert.doesNotThrow(() => new Function(match[1]));
  const hasAppDir = await fs.stat(path.join(APP_ROOT, 'index.html'));
  assert.ok(hasAppDir.isFile());
});

test('task-weighted overall differs from 4-skill arithmetic mean and enforces DI+MCSA-R math', () => {
  const diQ = SPEAKING_QUESTIONS.find((q) => q.taskCode === 'DI');
  const mcsarQ = READING_QUESTIONS.find((q) => q.taskCode === 'MCSA-R');
  const exactReport = computeIntegratedScoreReport(
    {
      [diQ.id]: { lastRatio: 1, lastScore: 90 },
      [mcsarQ.id]: { lastRatio: 0, lastScore: 10 }
    },
    ALL_QUESTIONS,
    PTE_TASK_TYPES
  );
  // DI overall=15 (ratio 1.0), MCSA-R overall=0.5 (ratio 0.0) => 15/15.5 => round(10 + (15/15.5)*80) = 87
  assert.equal(exactReport.overall, 87);
  assert.equal(exactReport.coveragePercent, 15.5);
  assert.equal(exactReport.isPartialEstimate, true);
  assert.equal(exactReport.skills.speaking, 90);
  assert.equal(exactReport.skills.reading, 10);

  // Set across 4 skills where task-weighted overall diverges from arithmetic average of 4 skills
  const swtQ = WRITING_QUESTIONS.find((q) => q.taskCode === 'SWT');
  const wfdQ = LISTENING_QUESTIONS.find((q) => q.taskCode === 'WFD');
  const fibddQ = READING_QUESTIONS.find((q) => q.taskCode === 'FIB-DD');
  const mcsalQ = LISTENING_QUESTIONS.find((q) => q.taskCode === 'MCSA-L');
  const multiReport = computeIntegratedScoreReport(
    {
      [diQ.id]: { lastRatio: 1.0 },     // Speaking 31, Overall 15
      [swtQ.id]: { lastRatio: 0.2 },    // Reading 23, Writing 28, Overall 7
      [fibddQ.id]: { lastRatio: 0.2 },  // Reading 25, Overall 7
      [wfdQ.id]: { lastRatio: 0.4 },    // Listening 13, Writing 23, Overall 5
      [mcsalQ.id]: { lastRatio: 1.0 }   // Listening 2, Overall 0.5
    },
    ALL_QUESTIONS,
    PTE_TASK_TYPES
  );
  const fourSkillMean = Math.round(
    (multiReport.skills.speaking + multiReport.skills.writing + multiReport.skills.reading + multiReport.skills.listening) / 4
  );
  assert.notEqual(multiReport.overall, fourSkillMean);
  // Multiple RS items should still be averaged into one RS task ratio, not over-weighted by count
  const rsItems = SPEAKING_QUESTIONS.filter((q) => q.taskCode === 'RS').slice(0, 6);
  const groupedAttempts = { [diQ.id]: { lastRatio: 1.0 } };
  for (const rs of rsItems) groupedAttempts[rs.id] = { lastRatio: 0.0 };
  const groupedReport = computeIntegratedScoreReport(groupedAttempts, ALL_QUESTIONS, PTE_TASK_TYPES);
  // DI (15)*1 + RS (7)*0 over (15+7)=22 => round(10 + 80 * 15 / 22) = 65
  assert.equal(groupedReport.overall, 65);
});

test('content gate and missing keyPoints rules prevent unearned credit across speaking & writing', () => {
  // Off-topic fluent Write Essay (220+ words, <15% content coverage) -> GSE 10
  const weQ = WRITING_QUESTIONS.find((q) => q.taskCode === 'WE');
  const fillerSentence = 'Fresh bananas and tropical mangoes grow in sunny coastal orchards throughout warm summer months every year.';
  const offTopicEssay = `${Array.from({ length: 5 }, () => fillerSentence).join(' ')}\n\n${Array.from({ length: 5 }, () => fillerSentence).join(' ')}\n\n${Array.from({ length: 4 }, () => fillerSentence).join(' ')}`;
  const weGated = scoreWritingQuestion(weQ, offTopicEssay);
  assert.equal(weGated.ratio, 0);
  assert.equal(weGated.gseScore, 10);
  assert.equal(weGated.contentGateTriggered, true);
  assert.ok(weGated.traitScores.find((t) => t.key === 'grammar').counted === false);

  // Off-topic Describe Image -> GSE 10
  const diQ = SPEAKING_QUESTIONS.find((q) => q.taskCode === 'DI');
  const diGated = scoreSpeakingQuestion(diQ, {
    transcript: fillerSentence,
    durationSec: 18,
    activeSpeechMs: 12000,
    avgConfidence: 0.95
  });
  assert.equal(diGated.gseScore, 10);
  assert.equal(diGated.contentGateTriggered, true);

  // Off-topic RA & RS (<10% word accuracy) -> GSE 10
  const raQ = SPEAKING_QUESTIONS.find((q) => q.taskCode === 'RA');
  const raGated = scoreSpeakingQuestion(raQ, {
    transcript: fillerSentence,
    durationSec: 15,
    activeSpeechMs: 11000,
    avgConfidence: 0.95
  });
  assert.equal(raGated.gseScore, 10);
  assert.equal(raGated.contentGateTriggered, true);

  const rsQ = SPEAKING_QUESTIONS.find((q) => q.taskCode === 'RS');
  const rsGated = scoreSpeakingQuestion(rsQ, {
    transcript: 'bananas mangoes pineapple coconut papaya',
    durationSec: 6,
    activeSpeechMs: 4000,
    avgConfidence: 0.92
  });
  assert.equal(rsGated.gseScore, 10);
  assert.equal(rsGated.contentGateTriggered, true);

  // Question with empty keyPoints -> content is notEvaluated and lowConfidence is true (no free 0.7 credit)
  const weNoKeys = { ...weQ, keyPoints: [] };
  const weNoKeysRes = scoreWritingQuestion(weNoKeys, weQ.modelAnswer);
  assert.equal(weNoKeysRes.lowConfidence, true);
  const contentTrait = weNoKeysRes.traitScores.find((t) => t.key === 'content');
  assert.equal(contentTrait.notEvaluated, true);
  assert.equal(contentTrait.ratio, null);

  const diNoKeys = { ...diQ, keyPoints: [] };
  const diNoKeysRes = scoreSpeakingQuestion(diNoKeys, {
    transcript: 'The chart illustrates clear trends across categories.',
    durationSec: 16,
    activeSpeechMs: 10000,
    avgConfidence: 0.9
  });
  assert.equal(diNoKeysRes.lowConfidence, true);
  assert.equal(diNoKeysRes.traitScores.find((t) => t.key === 'content').notEvaluated, true);
});

test('official trait maxima weights, WE 7 traits (GLR + Spelling), and SST Spelling heuristic', () => {
  const rsQ = SPEAKING_QUESTIONS.find((q) => q.taskCode === 'RS');
  const rsRes = scoreSpeakingQuestion(rsQ, {
    transcript: rsQ.audioText,
    durationSec: 1,
    pauseCount: 5,
    longestPauseMs: 3000,
    activeSpeechMs: 0,
    avgConfidence: 0
  });
  // RS Content 3 + Fluency 5 (0 here); Pronunciation has no confidence data, so it is not evaluated => 3/8
  assert.ok(Math.abs(rsRes.ratio - 3 / 8) < 1e-6, `Expected 3/8, got ${rsRes.ratio}`);
  assert.equal(rsRes.gseScore, Math.round(10 + (3 / 8) * 80));
  assert.equal(rsRes.traits.pronunciation, null);

  const raQ = SPEAKING_QUESTIONS.find((q) => q.taskCode === 'RA');
  const raRes = scoreSpeakingQuestion(raQ, {
    transcript: raQ.prompt,
    durationSec: 18,
    activeSpeechMs: 14000,
    avgConfidence: 0.9
  });
  assert.equal(raRes.traitScores.find((t) => t.key === 'content').max, null);
  assert.equal(raRes.traitScores.find((t) => t.key === 'pronunciation').max, TRAIT_MAXIMA.RA.pronunciation);
  assert.equal(raRes.traitScores.find((t) => t.key === 'oralFluency').max, TRAIT_MAXIMA.RA.oralFluency);

  const weQ = WRITING_QUESTIONS.find((q) => q.taskCode === 'WE');
  const weRes = scoreWritingQuestion(weQ, weQ.modelAnswer);
  assert.deepEqual(
    weRes.traitScores.map((t) => [t.key, t.max]),
    [
      ['content', 6],
      ['form', 2],
      ['dsc', 6],
      ['grammar', 2],
      ['glr', 6],
      ['vocabulary', 2],
      ['spelling', 2]
    ]
  );

  // SST Spelling catches common misspellings / unnatural repeated letters
  const sstQ = LISTENING_QUESTIONS.find((q) => q.taskCode === 'SST');
  const cleanSst = scoreWritingQuestion(sstQ, sstQ.modelAnswer);
  const typoSst = scoreWritingQuestion(
    sstQ,
    `${sstQ.modelAnswer.replace(/\bthe\b/gi, 'teh').replace(/\band\b/gi, 'nad')} recieve accomodate boooook`
  );
  const cleanSp = cleanSst.traitScores.find((t) => t.key === 'spelling');
  const typoSp = typoSst.traitScores.find((t) => t.key === 'spelling');
  assert.equal(typoSp.max, 2);
  assert.ok(typoSp.ratio < cleanSp.ratio);
});

test('form band boundaries for WE, SST, and SWT match Pearson limits', () => {
  const mkWords = (n) =>
    Array.from({ length: n }, (_, i) => (i === 0 ? 'Although' : `word${i}`)).join(' ') + '.';

  const weQ = { ...WRITING_QUESTIONS.find((q) => q.taskCode === 'WE'), keyPoints: [] };
  assert.equal(scoreWritingQuestion(weQ, mkWords(119)).traitScores.find((t) => t.key === 'form').ratio, 0);
  assert.equal(scoreWritingQuestion(weQ, mkWords(120)).traitScores.find((t) => t.key === 'form').ratio, 0.5);
  assert.equal(scoreWritingQuestion(weQ, mkWords(200)).traitScores.find((t) => t.key === 'form').ratio, 1);
  assert.equal(scoreWritingQuestion(weQ, mkWords(300)).traitScores.find((t) => t.key === 'form').ratio, 1);
  assert.equal(scoreWritingQuestion(weQ, mkWords(380)).traitScores.find((t) => t.key === 'form').ratio, 0.5);
  assert.equal(scoreWritingQuestion(weQ, mkWords(381)).traitScores.find((t) => t.key === 'form').ratio, 0);

  const sstQ = { ...LISTENING_QUESTIONS.find((q) => q.taskCode === 'SST'), keyPoints: [] };
  assert.equal(scoreWritingQuestion(sstQ, mkWords(39)).traitScores.find((t) => t.key === 'form').ratio, 0);
  assert.equal(scoreWritingQuestion(sstQ, mkWords(40)).traitScores.find((t) => t.key === 'form').ratio, 0.5);
  assert.equal(scoreWritingQuestion(sstQ, mkWords(50)).traitScores.find((t) => t.key === 'form').ratio, 1);
  assert.equal(scoreWritingQuestion(sstQ, mkWords(70)).traitScores.find((t) => t.key === 'form').ratio, 1);
  assert.equal(scoreWritingQuestion(sstQ, mkWords(100)).traitScores.find((t) => t.key === 'form').ratio, 0.5);
  assert.equal(scoreWritingQuestion(sstQ, mkWords(101)).traitScores.find((t) => t.key === 'form').ratio, 0);

  // SWT needs a real sentence (verb + function words), so pad with natural sentence words
  const sentenceWords = ['although', 'the', 'study', 'shows', 'that', 'people', 'adapt', 'to', 'new', 'routines'];
  const mkSentence = (n) =>
    Array.from({ length: n }, (_, i) => (i === 0 ? 'Although' : sentenceWords[i % sentenceWords.length])).join(' ') + '.';
  const swtQ = { ...WRITING_QUESTIONS.find((q) => q.taskCode === 'SWT'), keyPoints: [] };
  assert.equal(scoreWritingQuestion(swtQ, mkSentence(4)).traitScores.find((t) => t.key === 'form').ratio, 0);
  assert.equal(scoreWritingQuestion(swtQ, mkSentence(5)).traitScores.find((t) => t.key === 'form').ratio, 1);
  assert.equal(scoreWritingQuestion(swtQ, mkSentence(75)).traitScores.find((t) => t.key === 'form').ratio, 1);
  assert.equal(scoreWritingQuestion(swtQ, mkSentence(76)).traitScores.find((t) => t.key === 'form').ratio, 0);
  // A pile of keywords with no verb is not a sentence
  assert.equal(scoreWritingQuestion(swtQ, mkWords(20)).traitScores.find((t) => t.key === 'form').ratio, 0);
  assert.equal(
    scoreWritingQuestion(swtQ, 'First complete sentence here. Second complete sentence here.')
      .traitScores.find((t) => t.key === 'form').ratio,
    0
  );
});

test('objective refinements: MCMA-L/HIW negative floor, RO dedup, WFD raw match, ASQ boundaries, FIB UK/US, CEFR presets', () => {
  // MCMA-L floor at 0
  const mcmalQ = LISTENING_QUESTIONS.find((q) => q.taskCode === 'MCMA-L');
  const wrongIdx = mcmalQ.options.findIndex((_, i) => !mcmalQ.correctIndices.includes(i));
  const mcmalZero = scoreObjectiveQuestion(mcmalQ, [mcmalQ.correctIndices[0], wrongIdx]);
  assert.equal(mcmalZero.rawScore, 0);

  // HIW floor at 0
  const hiwQ = LISTENING_QUESTIONS.find((q) => q.taskCode === 'HIW');
  const displayLen = hiwQ.displayText.trim().split(/\s+/).length;
  const wrongHiwIndices = [];
  for (let i = 0; i < displayLen && wrongHiwIndices.length < 3; i++) {
    if (!hiwQ.incorrectWordIndices.includes(i)) wrongHiwIndices.push(i);
  }
  const hiwFloored = scoreObjectiveQuestion(hiwQ, [hiwQ.incorrectWordIndices[0], ...wrongHiwIndices]);
  assert.equal(hiwFloored.rawScore, 0);

  // RO duplicate adjacent pairs cannot exceed maxScore (n - 1)
  const roQ = READING_QUESTIONS.find((q) => q.id === 'ro-01'); // correctOrder: ['D','A','C','B'] -> max 3
  const roDup = scoreObjectiveQuestion(roQ, ['D', 'A', 'D', 'A', 'C', 'B']);
  assert.ok(roDup.rawScore <= roDup.maxScore);
  assert.equal(roDup.rawScore, 3);

  // WFD extra words lower displayed rawScore in sync with ratio
  const wfdQ = LISTENING_QUESTIONS.find((q) => q.id === 'wfd-01');
  const wfdExtra = scoreObjectiveQuestion(wfdQ, `${wfdQ.audioText} extra bogus trailing words`);
  assert.ok(wfdExtra.rawScore < wfdExtra.maxScore);
  assert.equal(wfdExtra.ratio, Number(Math.pow(wfdExtra.rawScore / wfdExtra.maxScore, 1.6).toFixed(4)));

  // ASQ whole-word/phrase boundary (rejects substring trap) & UK/US spelling
  const asqBoundaryQ = { id: 'asq-test-1', taskCode: 'ASQ', acceptedAnswers: ['cat'] };
  assert.equal(scoreObjectiveQuestion(asqBoundaryQ, 'scatter catalog').rawScore, 0);
  assert.equal(scoreObjectiveQuestion(asqBoundaryQ, 'A small cat').rawScore, 1);

  const asqSpellingQ = { id: 'asq-test-2', taskCode: 'ASQ', acceptedAnswers: ['colour'] };
  assert.equal(scoreObjectiveQuestion(asqSpellingQ, 'color').rawScore, 1);

  // FIB-DD and FIB-DND accept case difference & UK/US spelling
  const synthFibDd = {
    id: 'fibdd-ukus',
    taskCode: 'FIB-DD',
    blanks: [{ answer: 'colour', explanationId: '' }]
  };
  assert.equal(scoreObjectiveQuestion(synthFibDd, ['Color']).rawScore, 1);
  const synthFibDnd = {
    id: 'fibdnd-ukus',
    taskCode: 'FIB-DND',
    answers: ['analyse', 'Centre']
  };
  assert.equal(scoreObjectiveQuestion(synthFibDnd, ['Analyze', 'center']).rawScore, 2);

  // Practice targets map to CEFR reference bands without borrowing visa tier names
  assert.equal(getCefrForScore(50).code, 'B2');
  assert.equal(getCefrForScore(79).code, 'C1');
  for (const preset of SCORE_PRESETS) {
    const band = CEFR_BANDS.find((b) => preset.score >= b.min && preset.score <= b.max);
    assert.ok(band, `Preset ${preset.score} must map to a CEFR band`);
    assert.doesNotMatch(preset.label, /Competent|Proficient|Superior|Functional/);
  }
});

test('PI and unknown IDs are excluded from scoring/coverage and legacy v1 storage loads safely', () => {
  const piQ = SPEAKING_QUESTIONS.find((q) => q.taskCode === 'PI');
  const piRes = scoreSpeakingQuestion(piQ, { durationSec: 20, activeSpeechMs: 12000 });
  assert.equal(piRes.isScored, false);
  assert.equal(piRes.gseScore, null);

  const reportPiOnly = computeIntegratedScoreReport(
    {
      [piQ.id]: { lastScore: 90, lastRatio: 1 },
      'unknown-legacy-q-99': { lastScore: 85 }
    },
    ALL_QUESTIONS,
    PTE_TASK_TYPES
  );
  assert.equal(reportPiOnly.overall, null);
  assert.equal(reportPiOnly.totalAttemptedScored, 0);
  assert.equal(reportPiOnly.coveragePercent, 0);

  // Legacy v1 state without version: 2 or lastRatio or mockHistory coverage must import & report without crashing
  const legacyV1Json = JSON.stringify({
    targetScore: 50,
    attempts: {
      'fibdd-01': { taskCode: 'FIB-DD', lastScore: 74, count: 1 }
    },
    mockHistory: [
      { id: 'mock-old', mode: 'mini', finishedAt: '2025-01-01T00:00:00Z', overall: 62, skills: { speaking: 60 } }
    ]
  });
  const importedV1 = importAppStateJson(legacyV1Json);
  assert.equal(importedV1.ok, true);
  assert.equal(importedV1.state.version, 2);
  const v1Report = computeIntegratedScoreReport(importedV1.state.attempts, ALL_QUESTIONS, PTE_TASK_TYPES);
  assert.equal(v1Report.overall, 74);
  assert.equal(v1Report.isPartialEstimate, true);
});

test('audio-engine error mapping, secure-context support checks, and stop timeout preserve interim transcript', async () => {
  for (const code of [
    'unsupported',
    'insecure-context',
    'not-allowed',
    'service-not-allowed',
    'no-speech',
    'network',
    'audio-capture',
    'language-not-supported',
    'aborted'
  ]) {
    const msg = describeSpeechError(code);
    assert.ok(msg.includes(`kode: ${code}`), `Missing explicit error code suffix for ${code}`);
  }

  const prevWin = globalThis.window;
  const prevNav = Object.getOwnPropertyDescriptor(globalThis, 'navigator');
  const prevMR = globalThis.MediaRecorder;
  try {
    globalThis.window = {
      location: { protocol: 'file:' },
      isSecureContext: true,
      SpeechRecognition: class {}
    };
    const fileSupport = getSpeechSupportInfo();
    assert.equal(fileSupport.isFileProtocol, true);
    assert.equal(fileSupport.supported, false);

    globalThis.window = {
      location: { protocol: 'http:' },
      isSecureContext: false,
      SpeechRecognition: class {}
    };
    const insecureSupport = getSpeechSupportInfo();
    assert.equal(insecureSupport.supported, false);

    // Finalize timeout test when onend hangs after stop(), preserving interim transcript
    class HangingSpeechRec {
      start() {
        setTimeout(() => {
          this.onresult?.({
            results: [{ isFinal: false, 0: { transcript: 'interim preserved sentence', confidence: 0.85 } }]
          });
        }, 15);
      }
      stop() {
        // Deliberately never call onend so finalizeTimeoutMs triggers
      }
    }
    globalThis.window = {
      location: { protocol: 'https:' },
      isSecureContext: true,
      SpeechRecognition: HangingSpeechRec,
      webkitSpeechRecognition: HangingSpeechRec
    };
    Object.defineProperty(globalThis, 'navigator', {
      configurable: true,
      value: { userAgent: 'ChromeDesktop', mediaDevices: { getUserMedia: async () => ({ getTracks: () => [{ stop() {} }] }) } }
    });
    globalThis.MediaRecorder = class {
      constructor() { this.state = 'inactive'; }
      start() { this.state = 'recording'; }
      stop() { this.state = 'inactive'; this.onstop?.(); }
    };

    const engine = new PteAudioEngine();
    const stopFn = await engine.startRecording({ finalizeTimeoutMs: 120 });
    await new Promise((r) => setTimeout(r, 40));
    const stopped = await stopFn();
    assert.equal(stopped.transcript, 'interim preserved sentence');
  } finally {
    globalThis.window = prevWin;
    if (prevNav) Object.defineProperty(globalThis, 'navigator', prevNav);
    else delete globalThis.navigator;
    globalThis.MediaRecorder = prevMR;
  }
});

test('scoring cannot be gamed: typed speaking, SWT keyword lists, partial WFD', () => {
  const raQ = SPEAKING_QUESTIONS.find((q) => q.id === 'ra-01');
  const typed = scoreSpeakingQuestion(raQ, {
    transcript: raQ.prompt,
    durationSec: 0,
    activeSpeechMs: 0,
    audioCaptured: false
  });
  assert.equal(typed.gseScore, null);
  assert.equal(typed.traits.pronunciation, null);
  assert.equal(typed.traits.oralFluency, null);
  // An unscored typed attempt must not count toward the estimate
  const typedReport = computeIntegratedScoreReport({ [raQ.id]: { lastScore: 0, lastRatio: null } }, ALL_QUESTIONS, PTE_TASK_TYPES);
  assert.equal(typedReport.overall, null);

  const swtQ = WRITING_QUESTIONS.find((q) => q.id === 'swt-01');
  const salad = scoreWritingQuestion(
    swtQ,
    'Adjustment relocating excitement frustration communication routines clubs newcomers psychologists habits friends confidence culture workplace language barriers.'
  );
  assert.equal(salad.gseScore, 10);
  const andChain = scoreWritingQuestion(
    swtQ,
    'Relocating and excitement and frustration and adjustment and communication and routines and clubs.'
  );
  assert.equal(andChain.gseScore, 10);
  assert.ok(scoreWritingQuestion(swtQ, swtQ.modelAnswer).gseScore >= 80);

  const wfdQ = LISTENING_QUESTIONS.find((q) => q.taskCode === 'WFD');
  const words = wfdQ.audioText.split(/\s+/);
  assert.equal(scoreObjectiveQuestion(wfdQ, wfdQ.audioText).gseScore, 90);
  assert.ok(scoreObjectiveQuestion(wfdQ, words.slice(0, 3).join(' ')).gseScore <= 25);
});

test('backup JSON never carries the Gemini API key', () => {
  const state = { ...createInitialAppState(), geminiApiKey: 'secret-key-123' };
  const exported = exportAppStateJson(state);
  assert.equal(exported.includes('secret-key-123'), false);
  const withKey = JSON.stringify({ data: { ...state } });
  assert.equal(importAppStateJson(withKey).state.geminiApiKey, '');
});

test('Self-Check is a note only and SWT Content rewards paraphrase', () => {
  const raQ = SPEAKING_QUESTIONS.find((q) => q.id === 'ra-01');
  const selfOnly = scoreSpeakingQuestion(raQ, { transcript: '', durationSec: 0, activeSpeechMs: 0, selfCheckScore: 5 });
  assert.equal(selfOnly.gseScore, null);
  assert.equal(selfOnly.ratio, null);
  // Legacy saved Self-Check scores no longer feed the estimate
  const legacy = computeIntegratedScoreReport(
    { [raQ.id]: { lastScore: 90, lastRatio: 1, lastSummary: 'Dinilai berdasarkan Self-Check (0-5).' } },
    ALL_QUESTIONS,
    PTE_TASK_TYPES
  );
  assert.equal(legacy.overall, null);

  const swtQ = WRITING_QUESTIONS.find((q) => q.id === 'swt-01');
  const paraphrase = scoreWritingQuestion(
    swtQ,
    'Moving abroad usually begins with enthusiasm that turns into homesickness as cultural misunderstandings grow, but most people settle in within months once they understand that local customs simply follow different rules, especially if they exercise, keep in touch with friends and join community groups.'
  );
  assert.ok(paraphrase.gseScore >= 75, `paraphrase got ${paraphrase.gseScore}`);
  assert.equal(paraphrase.traitScores.find((t) => t.key === 'content').score, 4);
  const offTopic = scoreWritingQuestion(
    swtQ,
    'Electric cars are becoming cheaper because battery prices have fallen and governments offer generous tax incentives to buyers.'
  );
  assert.equal(offTopic.gseScore, 10);
  // When Form is 0 every trait shows 0, so the panel matches the total
  const salad = scoreWritingQuestion(swtQ, 'Adjustment relocating excitement frustration communication routines clubs newcomers.');
  assert.ok(salad.traitScores.every((t) => t.score === 0));
});

test('Speaking Oral Fluency and Pronunciation follow Pearson-style 0-5 bands', () => {
  const m = analyzeFluencyMarkers('the the city um builds new uh parks in the in the centre');
  assert.equal(m.fillers, 2);
  assert.ok(m.repetitions >= 2);
  // Smooth, normal speed, no pauses => band 5
  assert.equal(rateOralFluencyBand({ words: 40, durationSec: 18, pauseCount: 0 }).band, 5);
  // Hesitations, pauses and a 3-second silence pull the band down
  const rough = rateOralFluencyBand({ words: 40, durationSec: 30, pauseCount: 3, longestPauseMs: 3200, fillers: 3, repetitions: 1 });
  assert.ok(rough.band <= 1, `expected <=1, got ${rough.band}`);
  // Very slow speech is capped at 1
  assert.ok(rateOralFluencyBand({ words: 10, durationSec: 20 }).band <= 1);
  // Browser-only pronunciation never claims band 5, and has no score without confidence data
  assert.equal(ratePronunciationFromConfidence(0.99).band, 4);
  assert.equal(ratePronunciationFromConfidence(null), null);
  // AI assessment maps 0-100 scores to bands and drives the traits
  const ai = bandsFromAiAssessment({ accuracy: 95, fluency: 90, prosody: 85 });
  assert.equal(ai.pronunciation.band, 5);
  assert.equal(ai.fluency.band, 4);
  const raQ = SPEAKING_QUESTIONS.find((q) => q.id === 'ra-01');
  const withAi = scoreSpeakingQuestion(raQ, {
    transcript: raQ.prompt,
    durationSec: 20,
    activeSpeechMs: 18000,
    avgConfidence: 0.8,
    aiPronunciation: { accuracy: 40, fluency: 60, prosody: 50 }
  });
  assert.equal(withAi.pronunciationSource, 'ai');
  assert.equal(withAi.traitScores.find((t) => t.key === 'pronunciation').score, 2);
});

test('backup JSON never carries the Azure Speech key either', () => {
  const state = { ...createInitialAppState(), azureSpeechKey: 'azure-secret-999', azureSpeechRegion: 'southeastasia' };
  const exported = exportAppStateJson(state);
  assert.equal(exported.includes('azure-secret-999'), false);
  assert.equal(importAppStateJson(JSON.stringify({ data: state })).state.azureSpeechKey, '');
});

test('Pusat Materi has one full worked example per task type and a time plan per part', () => {
  const codes = MODEL_WALKTHROUGHS.map((w) => w.code);
  assert.equal(new Set(codes).size, codes.length);
  assert.deepEqual([...codes].sort(), PTE_TASK_TYPES.map((t) => t.code).sort());
  for (const w of MODEL_WALKTHROUGHS) {
    assert.ok(w.prompt && w.answer && w.timingId, `${w.code} incomplete`);
    assert.ok(Array.isArray(w.whyId) && w.whyId.length >= 2, `${w.code} needs reasons`);
  }
  const words = (t) => t.trim().split(/\s+/).length;
  const get = (c) => MODEL_WALKTHROUGHS.find((w) => w.code === c);
  const swt = get('SWT').answer;
  assert.equal((swt.match(/[.!?]/g) || []).length, 1, 'SWT model answer must be one sentence');
  assert.ok(words(swt) >= 5 && words(swt) <= 75);
  assert.ok(words(get('WE').answer) >= 200 && words(get('WE').answer) <= 300);
  assert.ok(words(get('SST').answer) >= 50 && words(get('SST').answer) <= 70);
  assert.ok(words(get('RA').prompt) <= 60);
  const hiw = get('HIW').prompt.split('\n\n').map((p) => p.replace(/^[^:]+:\s*/, ''));
  assert.equal(words(hiw[0]), words(hiw[1]), 'HIW spoken and shown text must have the same word count');
  assert.ok(renderDescribeImageSvg(get('DI').chartSpec).includes('<svg'));
  assert.equal(SECTION_TIME_PLAN.parts.length, 3);
  for (const part of SECTION_TIME_PLAN.parts) assert.ok(part.rows.length >= 5);
});

test('dashboard evidence rejects one high score and accepts broad 4-skill coverage', () => {
  const single = computeIntegratedScoreReport({ 'swt-01': { lastScore: 85 } }, ALL_QUESTIONS);
  assert.equal(single.coveragePercent, 7);
  assert.equal(single.enoughEvidence, false);
  assert.equal(single.skillEvidence.reading.taskTypes, 1);
  assert.equal(single.skillEvidence.writing.enoughEvidence, false);
  assert.equal(single.skillEvidence.listening.taskTypes, 0);
  const writingOnly = Object.fromEntries(WRITING_QUESTIONS.map((q) => [q.id, { lastScore: 85 }]));
  assert.equal(computeIntegratedScoreReport(writingOnly, ALL_QUESTIONS).enoughEvidence, false);
  const full = Object.fromEntries(ALL_QUESTIONS.map((q) => [q.id, { lastScore: 50 }]));
  const balanced = computeIntegratedScoreReport(full, ALL_QUESTIONS);
  assert.equal(balanced.enoughEvidence, true);
  assert.equal(balanced.overall, 50);
  for (const evidence of Object.values(balanced.skillEvidence)) {
    assert.equal(evidence.coveragePercent, 100);
    assert.equal(evidence.enoughEvidence, true);
  }
});

test('SWT feedback and full Content marks cannot contradict each other', () => {
  const question = WRITING_QUESTIONS[0];
  const sample = 'People moving abroad often progress from early enthusiasm through frustration to growing confidence as they learn unfamiliar social rules and build routines, while exercise, contact with friends, and participation in local groups can make that adjustment easier.';
  const result = scoreWritingQuestion(question, sample);
  assert.deepEqual(result.swtIdeaSignals, [
    { paragraph: 1, detected: true }, { paragraph: 2, detected: false }, { paragraph: 3, detected: true }
  ]);
  assert.equal(result.traitScores.find((trait) => trait.key === 'content').score, 3);
});
