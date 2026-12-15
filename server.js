// Pure Node.js local server for PTE Engine: Belajar PTE Academic (static files + optional Gemini review proxy).
import http from 'node:http';
import fs from 'node:fs/promises';
import fsSync from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { fileURLToPath } from 'node:url';

const ROOT_DIR = path.dirname(fileURLToPath(import.meta.url));
const PORT = Number(process.env.PORT) || 4175;

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.ico': 'image/x-icon'
};

function readGeminiKeyFromEnv() {
  if (process.env.GEMINI_API_KEY) return process.env.GEMINI_API_KEY.trim();
  const candidates = [
    path.join(ROOT_DIR, '.env.local'),
    path.resolve(ROOT_DIR, '..', '.env.local')
  ];
  for (const filePath of candidates) {
    try {
      if (!fsSync.existsSync(filePath)) continue;
      const content = fsSync.readFileSync(filePath, 'utf8');
      for (const line of content.split(/\r?\n/)) {
        const trimmed = line.trim();
        if (!trimmed || trimmed.startsWith('#')) continue;
        const idx = trimmed.indexOf('=');
        if (idx <= 0) continue;
        const k = trimmed.slice(0, idx).trim();
        const v = trimmed.slice(idx + 1).trim().replace(/^['"]|['"]$/g, '');
        if (k === 'GEMINI_API_KEY' && v) return v;
      }
    } catch {
      // Ignore unreadable env file
    }
  }
  return '';
}

function getLanUrls(port) {
  const interfaces = os.networkInterfaces();
  const urls = [];
  for (const entries of Object.values(interfaces)) {
    if (!entries) continue;
    for (const info of entries) {
      if (info.family === 'IPv4' && !info.internal) {
        urls.push(`http://${info.address}:${port}`);
      }
    }
  }
  return urls;
}

function readJsonBody(req, limitBytes = 64 * 1024) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    let total = 0;
    req.on('data', (chunk) => {
      total += chunk.length;
      if (total > limitBytes) {
        reject(new Error('Body too large'));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });
    req.on('end', () => {
      try {
        const raw = Buffer.concat(chunks).toString('utf8');
        resolve(raw ? JSON.parse(raw) : {});
      } catch {
        reject(new Error('Invalid JSON'));
      }
    });
    req.on('error', reject);
  });
}

const server = http.createServer(async (req, res) => {
  try {
    const rawPath = (req.url || '/').split('?')[0];

    if (req.method === 'GET' && rawPath === '/api/health') {
      const hasKey = Boolean(readGeminiKeyFromEnv());
      res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
      res.end(JSON.stringify({ ok: true, geminiConfigured: hasKey }));
      return;
    }

    if (req.method === 'POST' && rawPath === '/api/gemini-review') {
      const apiKey = readGeminiKeyFromEnv();
      if (!apiKey) {
        res.writeHead(400, { 'Content-Type': 'application/json; charset=utf-8' });
        res.end(JSON.stringify({ ok: false, error: 'GEMINI_API_KEY tidak tersedia di server.' }));
        return;
      }
      const body = await readJsonBody(req);
      const model = String(body.model || 'gemini-2.5-flash');
      const prompt = String(body.prompt || '').slice(0, 5000);
      if (!prompt) {
        res.writeHead(400, { 'Content-Type': 'application/json; charset=utf-8' });
        res.end(JSON.stringify({ ok: false, error: 'Prompt kosong.' }));
        return;
      }

      const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(
        model
      )}:generateContent?key=${encodeURIComponent(apiKey)}`;

      const apiRes = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
          generationConfig: { temperature: 0.35, maxOutputTokens: 500 }
        })
      });
      const data = await apiRes.json();
      if (!apiRes.ok) {
        res.writeHead(apiRes.status, { 'Content-Type': 'application/json; charset=utf-8' });
        res.end(JSON.stringify({ ok: false, error: data?.error?.message || 'Gemini API error' }));
        return;
      }
      const text = data?.candidates?.[0]?.content?.parts?.[0]?.text || '';
      res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
      res.end(JSON.stringify({ ok: true, text: text.trim() }));
      return;
    }

    if (req.method === 'POST' && rawPath === '/api/gemini-transcribe') {
      const apiKey = readGeminiKeyFromEnv();
      if (!apiKey) {
        res.writeHead(400, { 'Content-Type': 'application/json; charset=utf-8' });
        res.end(JSON.stringify({ ok: false, error: 'GEMINI_API_KEY tidak tersedia di server.' }));
        return;
      }
      const body = await readJsonBody(req, 6 * 1024 * 1024);
      const model = String(body.model || 'gemini-2.5-flash');
      const mimeType = String(body.mimeType || 'audio/webm');
      const audioBase64 = String(body.audioBase64 || '');
      if (!audioBase64) {
        res.writeHead(400, { 'Content-Type': 'application/json; charset=utf-8' });
        res.end(JSON.stringify({ ok: false, error: 'Data audio kosong.' }));
        return;
      }

      const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(
        model
      )}:generateContent?key=${encodeURIComponent(apiKey)}`;

      const apiRes = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [
            {
              parts: [
                {
                  text: 'Transcribe the spoken English audio verbatim into plain English text only. Do not add commentary or timestamps. If no English speech is audible, return an empty string.'
                },
                {
                  inline_data: {
                    mime_type: mimeType,
                    data: audioBase64
                  }
                }
              ]
            }
          ],
          generationConfig: { temperature: 0, maxOutputTokens: 400 }
        })
      });
      const data = await apiRes.json();
      if (!apiRes.ok) {
        res.writeHead(apiRes.status, { 'Content-Type': 'application/json; charset=utf-8' });
        res.end(JSON.stringify({ ok: false, error: data?.error?.message || 'Gemini transcription error' }));
        return;
      }
      const transcript = String(data?.candidates?.[0]?.content?.parts?.[0]?.text || '').trim();
      res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
      res.end(JSON.stringify({ ok: true, transcript }));
      return;
    }

    const requestedPath = rawPath === '/' ? 'index.html' : rawPath.replace(/^\/+/, '');
    const safePath = path.normalize(requestedPath);
    const fullPath = path.resolve(ROOT_DIR, safePath);

    if (!fullPath.startsWith(ROOT_DIR + path.sep) && fullPath !== ROOT_DIR) {
      res.writeHead(403, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('Forbidden');
      return;
    }

    const stat = await fs.stat(fullPath).catch(() => null);
    if (!stat || !stat.isFile()) {
      res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('Not found');
      return;
    }

    const ext = path.extname(fullPath).toLowerCase();
    const contentType = MIME_TYPES[ext] || 'application/octet-stream';
    const body = await fs.readFile(fullPath);

    res.writeHead(200, {
      'Content-Type': contentType,
      'Cache-Control': 'no-cache'
    });
    res.end(body);
  } catch {
    res.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Server error');
  }
});

server.listen(PORT, '0.0.0.0', () => {
  console.log('PTE Engine: Belajar PTE Academic berjalan di:');
  console.log(`  Lokal : http://localhost:${PORT}`);
  for (const url of getLanUrls(PORT)) {
    console.log(`  HP/WiFi: ${url}`);
  }
});
