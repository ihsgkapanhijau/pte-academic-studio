# PTE Engine: Belajar PTE Academic

[![CI](https://github.com/ihsgkapanhijau/pte-academic-studio/actions/workflows/ci.yml/badge.svg)](https://github.com/ihsgkapanhijau/pte-academic-studio/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

**PTE Engine: Belajar PTE Academic** is a free, zero-dependency web trainer and full mock simulator for the **PTE Academic (2025 Format)**, built with vanilla HTML, CSS, and ES Modules. Designed for focused 30-day preparation toward Australian WHV / academic GSE score targets, with all practice data stored locally in `localStorage`.

**[Open Live Demo](https://ihsgkapanhijau.github.io/pte-academic-studio/)**

---

## Features

- **All 23 PTE Academic 2025 task types covered (22 scored tasks + unscored Personal Introduction, 315 original practice items)**:
  - **Speaking**: Personal Introduction (unscored, excluded from overall/skill estimates), Read Aloud (`RA`), Repeat Sentence (`RS`), Describe Image (`DI` with SVG chart generation), Re-tell Lecture (`RL`), Answer Short Question (`ASQ`), Summarize Group Discussion (`SGD`), and Respond to a Situation (`RTS`).
  - **Writing**: Summarize Written Text (`SWT`) and Write Essay (`WE`), including length bands, single-sentence guardrails, and all 7 official WE traits (including offline heuristic proxies for General Linguistic Range and Spelling).
  - **Reading**: Fill in the Blanks Dropdown (`FIB-DD`), Multiple Choice Multiple Answers (`MCMA-R`), Re-order Paragraphs (`RO` with deduplicated adjacent-pair scoring), Fill in the Blanks Drag and Drop (`FIB-DND`), and Multiple Choice Single Answer (`MCSA-R`).
  - **Listening**: Summarize Spoken Text (`SST`), Multiple Choice Multiple Answers (`MCMA-L`), Fill in the Blanks (`FIB-L` with UK/US spelling equivalence), Highlight Correct Summary (`HCS`), Multiple Choice Single Answer (`MCSA-L`), Select Missing Word (`SMW`), Highlight Incorrect Words (`HIW`), and Write From Dictation (`WFD`).
- **Full & Mini Mock Exam Simulator + Answer Key Review**: Timed module simulation, saved mock results with coverage-based feedback, and question-by-question answer key & explanation review after submission.
- **Indicative Task-Weighted Practice Scoring Engine**: Aggregates item ratios per task type using indicative Pearson task weightings (`TASK_WEIGHTS`) and Score Guide trait maxima (`TRAIT_MAXIMA`) with content-coverage gates and negative marking (`MCMA`, `HIW`), with no backend required.
- **Browser Audio & Speech Tools**: Built-in Web Speech API playback, Web Audio recording/level monitoring, and microphone self-check. **Important browser requirement**: automatic speech-to-text transcription requires **desktop Chrome or Edge with an internet connection** over a secure origin (`localhost` or `https://`); Firefox, Safari, and offline `file://` standalone HTML do not support live SpeechRecognition and fall back to audio playback + manual transcript input or the `0-5` Self-Check scale (plus optional Gemini audio transcription when running `node server.js` locally with `GEMINI_API_KEY`).
- **100% Static & Portable**: Runs directly on GitHub Pages, via the zero-dependency Node static server, or as a single self-contained offline HTML file built with `build-standalone.js`.

---

## Project Structure

```text
pte-academic-studio/
├── index.html                  # App shell and modal dialogs
├── styles.css                  # Light/Dark WCAG AA design system
├── app.js                      # SPA router, practice workspaces, mock simulator
├── server.js                   # Zero-dependency Node dev server + optional Gemini proxy
├── build-standalone.js         # Single-file offline HTML bundler (outputs to dist/)
├── data/
│   ├── exam-blueprint.js       # 23 task definitions and GSE scoring rules
│   ├── questions-speaking.js   # 121 speaking practice items
│   ├── questions-writing.js    # 28 writing practice items
│   ├── questions-reading.js    # 58 reading practice items
│   ├── questions-listening.js  # 108 listening practice items
│   └── study-materials.js      # Templates, collocations, glossary, 30-day plan
├── lib/
│   ├── scoring.js              # Objective, writing, speaking, and GSE engine
│   ├── chart-renderer.js       # Deterministic SVG charts for Describe Image
│   ├── audio-engine.js         # Speech synthesis, mic meter, SpeechRecognition
│   ├── storage.js              # localStorage persistence and JSON import/export
│   └── gemini-client.js        # Optional local AI feedback bridge
├── tests/
│   └── core.test.js            # Node built-in test runner suite (node:test)
└── .github/workflows/ci.yml    # Automated tests and standalone build verification
```

---

## Running Locally

Requires **Node.js 18 or later** (no `npm install` needed; zero external dependencies).

```bash
# Start local development server (default: http://127.0.0.1:4175)
node server.js

# Run the unit and bundle test suite
node --test tests/core.test.js

# Build a single-file offline HTML bundle into dist/pte-academic-studio.html
node build-standalone.js
```

### Reading estimates
- Overall practice estimates require at least 70% of the indicative test weighting, with at least 70% weighting and two distinct scored task types in every skill. These are app display guardrails, not Pearson readiness criteria.
- A partial mock still shows item-level feedback. Pre-existing mock reports without skill evidence keep their item reviews, but don't display an overall readiness estimate.
- The target menu sets practice goals; the independent WHV reference applies to an official test, not this app.
- SWT displays paragraph-level signals from a word/synonym heuristic. A missing signal is not proof that the idea is missing.

### Optional Local AI Scoring (Gemini)

By default, all scoring runs 100% offline in the browser. When running locally via `node server.js`, you can optionally connect a Gemini API key through the in-app **Settings** modal or a local `.env.local` file (`GEMINI_API_KEY=...`). GitHub Pages and static deployments automatically run in browser-only mode without calling any backend API.

---

## Contributing

Contributions (original practice questions, bug fixes, scoring improvements, and accessibility refinements) are welcome! Please read [CONTRIBUTING.md](CONTRIBUTING.md) first to make sure new items follow the schema and originality rules.

---

## License & Disclaimer

Released under the [MIT License](LICENSE).

*Estimation Disclaimer:* Scores in this app are practice estimates based on indicative Pearson task weightings. They are not official Pearson PTE scores and do not predict your test result. / *Skor di aplikasi ini adalah estimasi latihan berdasarkan bobot task indikatif Pearson. Skor ini bukan skor resmi Pearson PTE dan tidak memprediksi hasil tes kamu.*

*Project Disclaimer: This is an independent, community educational project and is not affiliated with, endorsed by, or sponsored by Pearson PLC. "PTE Academic" is a registered trademark of Pearson PLC. All practice prompts, passages, and audio transcripts in this repository are original study materials.*
