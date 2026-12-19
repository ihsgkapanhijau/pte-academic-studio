// Optional bring-your-own-key pronunciation scoring with Azure AI Speech Pronunciation Assessment.
// The key stays in this browser (localStorage) and is sent only to Azure's Speech endpoint for the
// region the user picks. Without a key, or on any error, the app falls back to its free rule-based
// scoring. Docs: https://learn.microsoft.com/azure/ai-services/speech-service/how-to-pronunciation-assessment

const AZURE_SPEECH_SDK_URL =
  'https://cdn.jsdelivr.net/npm/microsoft-cognitiveservices-speech-sdk@1.53.0/distrib/browser/microsoft.cognitiveservices.speech.sdk.bundle-min.js';

const AI_ASSESSMENT_TIMEOUT_MS = 90000;

let azureSdkPromise = null;

export function isAiPronunciationConfigured(appData) {
  return Boolean(
    appData &&
      typeof appData.azureSpeechKey === 'string' &&
      appData.azureSpeechKey.trim() &&
      typeof appData.azureSpeechRegion === 'string' &&
      /^[a-z0-9]+$/.test(appData.azureSpeechRegion.trim())
  );
}

function loadAzureSpeechSdk() {
  if (typeof window === 'undefined') return Promise.reject(new Error('browser saja'));
  if (window.SpeechSDK) return Promise.resolve(window.SpeechSDK);
  if (!azureSdkPromise) {
    azureSdkPromise = new Promise((resolve, reject) => {
      const script = document.createElement('script');
      script.src = AZURE_SPEECH_SDK_URL;
      script.async = true;
      script.onload = () => (window.SpeechSDK ? resolve(window.SpeechSDK) : reject(new Error('SDK tidak termuat')));
      script.onerror = () => {
        azureSdkPromise = null;
        reject(new Error('SDK Azure gagal dimuat'));
      };
      document.head.appendChild(script);
    });
  }
  return azureSdkPromise;
}

// Azure's SDK reads WAV files; browsers record WebM/Opus, so convert to 16 kHz mono 16-bit PCM WAV
export async function convertBlobToWav16k(blob) {
  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  const OfflineCtx = window.OfflineAudioContext || window.webkitOfflineAudioContext;
  if (!AudioCtx || !OfflineCtx) throw new Error('browser tidak bisa mengonversi audio');
  const arrayBuf = await blob.arrayBuffer();
  const decodeCtx = new AudioCtx();
  let decoded;
  try {
    decoded = await decodeCtx.decodeAudioData(arrayBuf);
  } finally {
    if (typeof decodeCtx.close === 'function') decodeCtx.close();
  }
  const targetRate = 16000;
  const frames = Math.max(1, Math.ceil(decoded.duration * targetRate));
  const offline = new OfflineCtx(1, frames, targetRate);
  const src = offline.createBufferSource();
  src.buffer = decoded;
  src.connect(offline.destination);
  src.start(0);
  const rendered = await offline.startRendering();
  const samples = rendered.getChannelData(0);

  const buffer = new ArrayBuffer(44 + samples.length * 2);
  const view = new DataView(buffer);
  const writeStr = (offset, str) => {
    for (let i = 0; i < str.length; i++) view.setUint8(offset + i, str.charCodeAt(i));
  };
  writeStr(0, 'RIFF');
  view.setUint32(4, 36 + samples.length * 2, true);
  writeStr(8, 'WAVE');
  writeStr(12, 'fmt ');
  view.setUint32(16, 16, true);
  view.setUint16(20, 1, true);
  view.setUint16(22, 1, true);
  view.setUint32(24, targetRate, true);
  view.setUint32(28, targetRate * 2, true);
  view.setUint16(32, 2, true);
  view.setUint16(34, 16, true);
  writeStr(36, 'data');
  view.setUint32(40, samples.length * 2, true);
  for (let i = 0; i < samples.length; i++) {
    const v = Math.max(-1, Math.min(1, samples[i]));
    view.setInt16(44 + i * 2, v < 0 ? v * 0x8000 : v * 0x7fff, true);
  }
  return new File([buffer], 'answer.wav', { type: 'audio/wav' });
}

// Weighted average of one score across recognized segments (weight = words in the segment)
export function aggregateAzureSegments(segments) {
  const pick = (key) => {
    let num = 0;
    let den = 0;
    for (const seg of segments) {
      const pa = seg?.NBest?.[0]?.PronunciationAssessment;
      const words = seg?.NBest?.[0]?.Words?.length || 1;
      if (pa && typeof pa[key] === 'number') {
        num += pa[key] * words;
        den += words;
      }
    }
    return den > 0 ? num / den : null;
  };
  const accuracy = pick('AccuracyScore');
  if (accuracy === null) return null;
  return {
    accuracy,
    fluency: pick('FluencyScore'),
    prosody: pick('ProsodyScore'),
    pronScore: pick('PronScore'),
    provider: 'azure'
  };
}

/*
 * Runs Azure Pronunciation Assessment on a recorded answer. referenceText is the passage for Read
 * Aloud / Repeat Sentence, and the browser transcript for open answers (Microsoft recommends
 * recognized text as the reference for unscripted speech). Returns 0-100 scores or throws.
 */
export async function assessPronunciationWithAzure({ key, region, audioBlob, referenceText = '' }) {
  if (!audioBlob) throw new Error('tidak ada rekaman audio');
  const sdk = await loadAzureSpeechSdk();
  const wavFile = await convertBlobToWav16k(audioBlob);

  const speechConfig = sdk.SpeechConfig.fromSubscription(key.trim(), region.trim());
  speechConfig.speechRecognitionLanguage = 'en-US';
  const audioConfig = sdk.AudioConfig.fromWavFileInput(wavFile);
  const recognizer = new sdk.SpeechRecognizer(speechConfig, audioConfig);
  const paConfig = new sdk.PronunciationAssessmentConfig(
    String(referenceText || ''),
    sdk.PronunciationAssessmentGradingSystem.HundredMark,
    sdk.PronunciationAssessmentGranularity.Phoneme,
    false
  );
  paConfig.enableProsodyAssessment = true;
  paConfig.applyTo(recognizer);

  const segments = [];
  return new Promise((resolve, reject) => {
    let settled = false;
    const finish = (fn, val) => {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      recognizer.stopContinuousRecognitionAsync(
        () => recognizer.close(),
        () => recognizer.close()
      );
      fn(val);
    };
    const timer = setTimeout(() => finish(reject, new Error('waktu habis')), AI_ASSESSMENT_TIMEOUT_MS);

    recognizer.recognized = (_s, e) => {
      if (e.result && e.result.reason === sdk.ResultReason.RecognizedSpeech) {
        const raw = e.result.properties.getProperty(sdk.PropertyId.SpeechServiceResponse_JsonResult);
        try {
          segments.push(JSON.parse(raw));
        } catch {
          // skip malformed segment
        }
      }
    };
    recognizer.canceled = (_s, e) => {
      if (e.reason === sdk.CancellationReason.Error) {
        const detail = /401|403|auth/i.test(String(e.errorDetails)) ? 'key atau region ditolak' : 'layanan Azure error';
        finish(reject, new Error(detail));
      } else {
        const result = aggregateAzureSegments(segments);
        result ? finish(resolve, result) : finish(reject, new Error('ucapan tidak terdeteksi'));
      }
    };
    recognizer.sessionStopped = () => {
      const result = aggregateAzureSegments(segments);
      result ? finish(resolve, result) : finish(reject, new Error('ucapan tidak terdeteksi'));
    };
    recognizer.startContinuousRecognitionAsync(
      () => {},
      (err) => finish(reject, new Error(String(err || 'gagal mulai'))))
  });
}
