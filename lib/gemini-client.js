// Optional Gemini API client for deeper Speaking/Writing feedback (runs either via local server proxy or BYOK in browser).

function isLocalServerHost(hostname) {
  const h = String(hostname || '').toLowerCase();
  if (!h) return false;
  if (h === 'localhost' || h === '127.0.0.1' || h === '[::1]') return true;
  if (/^192\.168\.\d+\.\d+$/.test(h) || /^10\.\d+\.\d+\.\d+$/.test(h)) return true;
  return /^172\.(1[6-9]|2\d|3[01])\.\d+\.\d+$/.test(h);
}

export async function checkServerGeminiStatus() {
  if (
    typeof window === 'undefined' ||
    window.location.protocol === 'file:' ||
    !isLocalServerHost(window.location.hostname)
  ) {
    return { available: false };
  }
  try {
    const res = await fetch('/api/health', { method: 'GET' });
    if (!res.ok) return { available: false };
    const json = await res.json();
    return { available: Boolean(json && json.geminiConfigured) };
  } catch {
    return { available: false };
  }
}

export function buildGeminiReviewPrompt({ question, taskMeta, userResponse, localScore, targetScore }) {
  const reference =
    question.modelAnswer || question.audioText || question.prompt || question.situationText || '';
  return [
    'Kamu adalah tutor resmi PTE Academic (Edisi 2025).',
    `Tipe soal: ${taskMeta.name} (${taskMeta.code}), mode penilaian resmi: ${taskMeta.scoringMode}.`,
    `Target skor user: ${targetScore}/90 (minimal WHV: 24).`,
    `Skor estimasi lokal saat ini: ${localScore}/90.`,
    '',
    'Soal / Referensi:',
    reference.slice(0, 1400),
    '',
    'Jawaban User:',
    String(userResponse || '').slice(0, 2200),
    '',
    'Berikan evaluasi singkat dan terstruktur dalam Bahasa Indonesia (maksimal 180 kata):',
    '1. Kelebihan jawaban (1-2 poin).',
    '2. Koreksi paling penting (grammar, ejaan, cakupan ide, atau register).',
    '3. Contoh perbaikan 1-2 kalimat agar aman menembus skor target.'
  ].join('\n');
}

export async function requestGeminiReview({
  question,
  taskMeta,
  userResponse,
  localScore,
  targetScore = 40,
  apiKey = '',
  model = 'gemini-2.5-flash',
  serverProxyAvailable = false
}) {
  const trimmedResponse = String(userResponse || '').trim();
  if (!trimmedResponse) {
    return { ok: false, error: 'Tulis atau rekam jawaban terlebih dahulu sebelum meminta review Gemini.' };
  }

  const promptText = buildGeminiReviewPrompt({
    question,
    taskMeta,
    userResponse: trimmedResponse,
    localScore,
    targetScore
  });

  // Prefer server proxy if no custom client key overrides it and server is configured
  const cleanKey = String(apiKey || '').trim();
  if (!cleanKey && serverProxyAvailable && typeof window !== 'undefined' && window.location.protocol !== 'file:') {
    try {
      const res = await fetch('/api/gemini-review', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt: promptText, model })
      });
      const json = await res.json();
      if (!res.ok || !json.ok) {
        return { ok: false, error: json.error || 'Server gagal memanggil Gemini API.' };
      }
      return { ok: true, feedbackText: json.text };
    } catch {
      return { ok: false, error: 'Gagal terhubung ke server lokal untuk review Gemini.' };
    }
  }

  if (!cleanKey) {
    return {
      ok: false,
      error: 'API key Gemini belum diisi. Buka Pengaturan untuk memasukkan key opsional, atau cukup pakai skor lokal gratis.'
    };
  }

  const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(
    model || 'gemini-2.5-flash'
  )}:generateContent?key=${encodeURIComponent(cleanKey)}`;

  try {
    const res = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{ parts: [{ text: promptText }] }],
        generationConfig: { temperature: 0.35, maxOutputTokens: 500 }
      })
    });
    const data = await res.json();
    if (!res.ok) {
      const msg = data?.error?.message || `HTTP ${res.status}`;
      return { ok: false, error: `Gemini API menolak permintaan: ${msg}` };
    }
    const text = data?.candidates?.[0]?.content?.parts?.[0]?.text || '';
    if (!text) {
      return { ok: false, error: 'Respons Gemini kosong. Coba lagi beberapa saat lagi.' };
    }
    return { ok: true, feedbackText: text.trim() };
  } catch {
    return { ok: false, error: 'Koneksi internet tidak tersedia atau diblokir saat menghubungi Gemini API.' };
  }
}
