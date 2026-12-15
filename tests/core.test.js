import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { PTE_TASK_TYPES } from '../data/exam-blueprint.js';
import { SPEAKING_QUESTIONS } from '../data/questions-speaking.js';
import { WRITING_QUESTIONS } from '../data/questions-writing.js';
import { READING_QUESTIONS } from '../data/questions-reading.js';
import { LISTENING_QUESTIONS } from '../data/questions-listening.js';
import { ACADEMIC_COLLOCATIONS, PTE_GLOSSARY, WHV_30DAY_PLAN } from '../data/study-materials.js';
import {
  areSpellingEquivalent,
  computeIntegratedScoreReport,
  computeWordDiff,
  getCefrForScore,
  scoreObjectiveQuestion,
  scoreSpeakingQuestion,
  scoreWritingQuestion
} from '../lib/scoring.js';
import { renderDescribeImageSvg } from '../lib/chart-renderer.js';
import { createInitialAppState, exportAppStateJson, importAppStateJson } from '../lib/storage.js';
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
  assert.equal(SPEAKING_QUESTIONS.length, 53);
  assert.equal(WRITING_QUESTIONS.length, 12);
  assert.equal(READING_QUESTIONS.length, 29);
  assert.equal(LISTENING_QUESTIONS.length, 49);
  assert.equal(ALL_QUESTIONS.length, 143);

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

  const swtGood = scoreWritingQuestion(swtQ, swtQ.modelAnswer);
  assert.ok(swtGood.gseScore >= 65, `Expected high score for model SWT, got ${swtGood.gseScore}`);

  const weQ = WRITING_QUESTIONS.find((q) => q.id === 'we-01');
  const weGood = scoreWritingQuestion(weQ, weQ.modelAnswer);
  assert.ok(weGood.gseScore >= 65, `Expected high score for model WE, got ${weGood.gseScore}`);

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
  const exported = exportAppStateJson(init);
  const imported = importAppStateJson(exported);
  assert.equal(imported.ok, true);
  assert.equal(imported.state.targetScore, 40);
  assert.equal(importAppStateJson('{bad json').ok, false);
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
