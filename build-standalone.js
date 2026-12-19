// Bundles PTE Engine: Belajar PTE Academic into a single offline-ready HTML file at dist/pte-academic-studio.html (or custom path arg)
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const APP_DIR = path.dirname(fileURLToPath(import.meta.url));
const DEFAULT_OUT_FILE = path.join(APP_DIR, 'dist', 'pte-academic-studio.html');

const MODULE_ORDER = [
  'data/exam-blueprint.js',
  'data/questions-speaking.js',
  'data/questions-writing.js',
  'data/questions-reading.js',
  'data/questions-listening.js',
  'data/study-materials.js',
  'lib/scoring.js',
  'lib/chart-renderer.js',
  'lib/audio-engine.js',
  'lib/storage.js',
  'lib/gemini-client.js',
  'lib/pronunciation-ai.js',
  'app.js'
];

function stripModuleSyntax(source) {
  return source
    .replace(/^\s*import\s+[\s\S]*?from\s+['"][^'"]+['"];?\s*\r?\n?/gm, '')
    .replace(/^export\s+\{[^}]*\};?\s*$/gm, '')
    .replace(/^export\s+(?=(const|let|var|function|class|async\s+function)\b)/gm, '');
}

export async function buildStandaloneHtml(outputPath = DEFAULT_OUT_FILE) {
  const targetOut = path.resolve(outputPath);
  const [rawHtml, rawCss, ...rawModules] = await Promise.all([
    fs.readFile(path.join(APP_DIR, 'index.html'), 'utf8'),
    fs.readFile(path.join(APP_DIR, 'styles.css'), 'utf8'),
    ...MODULE_ORDER.map((relPath) => fs.readFile(path.join(APP_DIR, relPath), 'utf8'))
  ]);

  const processedModules = rawModules.map((code, index) => {
    const cleaned = stripModuleSyntax(code);
    return `// Module: ${MODULE_ORDER[index]}\n${cleaned.trim()}`;
  });

  const bundledJs = `(() => {\n'use strict';\n\n${processedModules.join('\n\n')}\n})();`
    .replace(/<\/script>/gi, '<\\/script>');

  let html = rawHtml;
  html = html.replace(
    /<link\s+rel="stylesheet"\s+href="\.\/styles\.css"\s*\/>/,
    () => `<style>\n${rawCss.trim()}\n    </style>`
  );
  html = html.replace(
    /<script\s+type="module"\s+src="\.\/app\.js"><\/script>/,
    () => `<script>\n${bundledJs}\n    </script>`
  );

  await fs.mkdir(path.dirname(targetOut), { recursive: true });
  await fs.writeFile(targetOut, html, 'utf8');
  return {
    outFile: targetOut,
    bytes: Buffer.byteLength(html, 'utf8')
  };
}

const isMain = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (isMain) {
  const customOut = process.argv[2] ? path.resolve(process.argv[2]) : DEFAULT_OUT_FILE;
  buildStandaloneHtml(customOut)
    .then((res) => {
      console.log(`Built standalone file: ${res.outFile} (${res.bytes} bytes)`);
    })
    .catch((err) => {
      console.error(err);
      process.exit(1);
    });
}
