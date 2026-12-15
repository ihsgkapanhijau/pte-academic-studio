# Contributing to PTE Engine: Belajar PTE Academic

Thank you for helping improve this open-source PTE Academic 2025 study tool!

## Prerequisites

- **Node.js 18+** (no third-party dependencies required).

## Quick Workflow

1. Fork this repository and clone your fork.
2. Start the local server to preview changes:
   ```bash
   node server.js
   ```
3. Make focused, minimal edits in `data/`, `lib/`, `app.js`, or `styles.css`.
4. Run the test suite and standalone build check before committing:
   ```bash
   node --test tests/core.test.js
   node build-standalone.js
   ```

## Adding or Editing Practice Questions

When adding new items in `data/questions-*.js`, make sure:

1. **100% Original Content**: Never copy copyrighted passages, prompts, audio scripts, or images from official textbooks or commercial prep platforms. Write original academic texts and scenarios.
2. **Unique Global IDs**: Every item must have a unique `id` across all four question files.
3. **Top-Level Identifier Uniqueness**: Because `build-standalone.js` bundles ES modules into a single IIFE for offline HTML usage, exported symbols across `data/`, `lib/`, and `app.js` must not collide.
4. **Schema Validation**:
   - `FIB-DD`: `template` placeholders `{{0}}`, `{{1}}`, ... must match `blanks` length, and each `blanks[i].answer` must exist in `blanks[i].options`.
   - `FIB-DND`: every `answers[i]` must exist in `wordBank` and have a matching `{{i}}` placeholder in `template`.
   - `HIW`: `spokenText` and `displayText` must have the exact same whitespace-separated word count, and `incorrectWordIndices` must match every differing word index 1-to-1.
   - `SMW`: `missingPhrase` must equal `options[correctIndex]`.
   - `DI`: `chartSpec` must render valid SVG via `lib/chart-renderer.js`.

All of the structural checks above are verified automatically by `node --test tests/core.test.js`.
