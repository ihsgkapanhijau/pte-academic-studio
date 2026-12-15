# PTE Engine: Belajar PTE Academic

[![CI](https://github.com/ihsgkapanhijau/pte-academic-studio/actions/workflows/ci.yml/badge.svg)](https://github.com/ihsgkapanhijau/pte-academic-studio/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

**PTE Engine: Belajar PTE Academic** is a free, zero-dependency web trainer and full mock simulator for the **PTE Academic (2025 Format)**, built with vanilla HTML, CSS, and ES Modules. Designed for focused 30-day preparation toward Australian WHV / academic GSE score targets, with all practice data stored locally in `localStorage`.

**[Open Live Demo](https://ihsgkapanhijau.github.io/pte-academic-studio/)**

---

## Features

- **All 23 PTE Academic 2025 task types covered (143 original practice items)**:
  - **Speaking**: Personal Introduction, Read Aloud (`RA`), Repeat Sentence (`RS`), Describe Image (`DI` with SVG chart generation), Re-tell Lecture (`RL`), Answer Short Question (`ASQ`), Summarize Group Discussion (`SGD`), and Respond to a Situation (`RTS`).
  - **Writing**: Summarize Written Text (`SWT`) and Write Essay (`WE`), including length and single-sentence guardrails.
  - **Reading**: Fill in the Blanks Dropdown (`FIB-DD`), Multiple Choice Multiple Answers (`MCMA-R`), Re-order Paragraphs (`RO` with adjacent-pair scoring), Fill in the Blanks Drag and Drop (`FIB-DND`), and Multiple Choice Single Answer (`MCSA-R`).
  - **Listening**: Summarize Spoken Text (`SST`), Multiple Choice Multiple Answers (`MCMA-L`), Fill in the Blanks (`FIB-L` with UK/US spelling equivalence), Highlight Correct Summary (`HCS`), Multiple Choice Single Answer (`MCSA-L`), Select Missing Word (`SMW`), Highlight Incorrect Words (`HIW`), and Write From Dictation (`WFD`).
- **Full & Mini Mock Exam Simulator + Answer Key Review**: Timed module simulation, saved mock results, and question-by-question answer key & explanation review after submission.
- **Integrated 10-90 GSE Scoring Engine**: Models cross-skill score contributions, partial credit, adjacent pairs (`RO`), and negative marking (`MCMA`, `HIW`), with no backend required.
- **Browser Audio & Speech Tools**: Built-in Web Speech API playback, Web Audio recording/level monitoring, and microphone self-check.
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
│   ├── questions-speaking.js   # 53 speaking practice items
│   ├── questions-writing.js    # 12 writing practice items
│   ├── questions-reading.js    # 29 reading practice items
│   ├── questions-listening.js  # 49 listening practice items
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

### Optional Local AI Scoring (Gemini)

By default, all scoring runs 100% offline in the browser. When running locally via `node server.js`, you can optionally connect a Gemini API key through the in-app **Settings** modal or a local `.env.local` file (`GEMINI_API_KEY=...`). GitHub Pages and static deployments automatically run in browser-only mode without calling any backend API.

---

## Contributing

Contributions (original practice questions, bug fixes, scoring improvements, and accessibility refinements) are welcome! Please read [CONTRIBUTING.md](CONTRIBUTING.md) first to make sure new items follow the schema and originality rules.

---

## License & Disclaimer

Released under the [MIT License](LICENSE).

*Disclaimer: This is an independent, community educational project and is not affiliated with, endorsed by, or sponsored by Pearson PLC. "PTE Academic" is a registered trademark of Pearson PLC. All practice prompts, passages, and audio transcripts in this repository are original study materials.*
