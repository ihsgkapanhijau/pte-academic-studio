// Audio Engine: SpeechSynthesis multi-accent/multi-speaker TTS, Web Audio Beep, Mic Recorder, RMS Pause Analysis, and hardened SpeechRecognition.

export function isMobileDevice() {
  if (typeof navigator === 'undefined') return false;
  return /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent || '');
}

export function getSpeechSupportInfo() {
  if (typeof window === 'undefined') {
    return {
      supported: false,
      hasSpeechRecognition: false,
      secureContext: false,
      isFileProtocol: false,
      reasonId: 'Lingkungan browser tidak terdeteksi untuk pengenalan suara otomatis.'
    };
  }
  const hasSpeechRecognition = Boolean(window.SpeechRecognition || window.webkitSpeechRecognition);
  const isFileProtocol = window.location?.protocol === 'file:';
  const secureContext = window.isSecureContext !== false && !isFileProtocol;
  const supported = hasSpeechRecognition && secureContext;

  let reasonId = '';
  if (isFileProtocol) {
    reasonId =
      'File standalone offline (file://) tidak diizinkan browser menjalankan transkrip otomatis live. Buka lewat localhost/GitHub Pages di Chrome/Edge desktop + internet, atau pakai Transkrip Manual / Self-Check 0-5.';
  } else if (!secureContext) {
    reasonId =
      'Transkrip otomatis membutuhkan origin HTTPS atau http://localhost. Saat dibuka dari IP HTTP lokal, gunakan Transkrip Manual atau Self-Check 0-5.';
  } else if (!hasSpeechRecognition) {
    reasonId =
      'Browser ini (misalnya Firefox/Safari) belum mendukung live SpeechRecognition Web API. Transkrip otomatis membutuhkan Chrome/Edge desktop + internet.';
  }

  return { supported, hasSpeechRecognition, secureContext, isFileProtocol, reasonId };
}

export function mergeTranscriptSegments(committed, nextChunk) {
  const prevText = String(committed || '').trim().replace(/\s+/g, ' ');
  const nextText = String(nextChunk || '').trim().replace(/\s+/g, ' ');
  if (!nextText) return prevText;
  if (!prevText) return nextText;

  const prevWords = prevText.split(' ');
  const nextWords = nextText.split(' ');
  const maxOverlap = Math.min(prevWords.length, nextWords.length);
  let overlap = 0;

  for (let k = maxOverlap; k >= 1; k--) {
    let allMatch = true;
    for (let i = 0; i < k; i++) {
      const a = prevWords[prevWords.length - k + i].toLowerCase().replace(/[^a-z0-9']/g, '');
      const b = nextWords[i].toLowerCase().replace(/[^a-z0-9']/g, '');
      if (a !== b) {
        allMatch = false;
        break;
      }
    }
    if (allMatch) {
      overlap = k;
      break;
    }
  }

  const remaining = nextWords.slice(overlap).join(' ');
  return remaining ? `${prevText} ${remaining}`.trim() : prevText;
}

export function describeSpeechError(errorCode) {
  const code = String(errorCode || '').trim() || 'unknown';
  switch (code) {
    case 'unsupported':
      return 'Transkrip otomatis membutuhkan Chrome/Edge desktop online. Browser ini hanya merekam audio; gunakan kotak transkrip manual atau Self-Check 0-5 (kode: unsupported).';
    case 'insecure-context':
      return 'Transkrip otomatis butuh HTTPS atau http://localhost (non-HTTPS lokal seperti IP WiFi diblokir browser). Gunakan transkrip manual atau Self-Check (kode: insecure-context).';
    case 'not-allowed':
    case 'service-not-allowed':
      return `Izin mikrofon atau layanan suara ditolak. Klik ikon gembok di address bar -> izinkan Mikrofon, lalu muat ulang halaman (kode: ${code}).`;
    case 'no-speech':
      return 'Tidak terdengar suara dari mikrofon. Mendengarkan ulang otomatis; pastikan mic tidak mute dan dekatkan 2 jari dari mulut (kode: no-speech).';
    case 'network':
      return 'Transkrip otomatis browser gagal terhubung ke layanan Speech-to-Text. Periksa koneksi internet Chrome/Edge atau pakai transkrip manual (kode: network).';
    case 'audio-capture':
      return 'Perangkat mikrofon tidak mengirimkan sinyal ke SpeechRecognition atau bentrok dengan aplikasi lain. Cek mic default OS atau pakai Mode Transkrip Langsung (kode: audio-capture).';
    case 'language-not-supported':
      return 'Aksen bahasa Inggris pilihan belum tersedia di browser; beralih ke en-US (kode: language-not-supported).';
    case 'aborted':
      return 'Sesi pengenalan suara dihentikan oleh browser atau perangkat audio (kode: aborted).';
    default:
      return `Kendala pengenalan suara otomatis; lanjutkan dengan transkrip manual atau Self-Check (kode: ${code}).`;
  }
}

export class PteAudioEngine {
  constructor() {
    this.mediaStream = null;
    this.mediaRecorder = null;
    this.recordedChunks = [];
    this.audioContext = null;
    this.analyserNode = null;
    this.rafId = null;
    this.recognition = null;
    this.recognitionRestartTimer = null;
    this.isSpeakingTts = false;
    this.ttsCancelled = false;
    this.lastBlobUrl = null;
  }

  isTtsSupported() {
    return typeof window !== 'undefined' && 'speechSynthesis' in window && typeof SpeechSynthesisUtterance !== 'undefined';
  }

  isMicSupported() {
    return (
      typeof navigator !== 'undefined' &&
      Boolean(navigator.mediaDevices && navigator.mediaDevices.getUserMedia) &&
      typeof MediaRecorder !== 'undefined'
    );
  }

  isSpeechRecognitionSupported() {
    return getSpeechSupportInfo().supported;
  }

  pickEnglishVoice(accentPref = 'auto', speakerIndex = 0) {
    if (!this.isTtsSupported()) return null;
    const voices = window.speechSynthesis.getVoices() || [];
    const english = voices.filter((v) => v.lang && v.lang.toLowerCase().startsWith('en'));
    if (english.length === 0) return voices[0] || null;

    if (accentPref !== 'auto') {
      const matched = english.filter((v) => v.lang.toLowerCase().startsWith(accentPref.toLowerCase()));
      if (matched.length > 0) {
        return matched[speakerIndex % matched.length];
      }
    }
    return english[speakerIndex % english.length];
  }

  playBeep(durationMs = 280, frequency = 880) {
    return new Promise((resolve) => {
      if (typeof window === 'undefined') {
        resolve();
        return;
      }
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) {
        resolve();
        return;
      }
      try {
        const ctx = new Ctx();
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.value = frequency;
        gain.gain.setValueAtTime(0.001, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.18, ctx.currentTime + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + durationMs / 1000);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();
        osc.stop(ctx.currentTime + durationMs / 1000 + 0.03);
        setTimeout(() => {
          ctx.close().catch(() => {});
          resolve();
        }, durationMs + 50);
      } catch {
        resolve();
      }
    });
  }

  stopTts() {
    this.ttsCancelled = true;
    this.isSpeakingTts = false;
    if (this.isTtsSupported()) {
      try {
        window.speechSynthesis.cancel();
      } catch {
        // Ignore browser cancel quirk
      }
    }
  }

  speakText(text, { rate = 1.0, accent = 'auto', trailingBeep = false, onEnd = null, onError = null } = {}) {
    if (!this.isTtsSupported()) {
      if (onError) onError('Browser ini tidak mendukung Text-to-Speech. Gunakan transkrip teks di mode latihan.');
      return;
    }

    this.stopTts();
    this.ttsCancelled = false;
    this.isSpeakingTts = true;

    const utter = new SpeechSynthesisUtterance(String(text || ''));
    const voice = this.pickEnglishVoice(accent, 0);
    if (voice) {
      utter.voice = voice;
      utter.lang = voice.lang;
    } else {
      utter.lang = accent === 'auto' ? 'en-AU' : accent;
    }
    utter.rate = rate;
    utter.pitch = 1.0;

    utter.onend = async () => {
      this.isSpeakingTts = false;
      if (this.ttsCancelled) return;
      if (trailingBeep) {
        await this.playBeep(320, 880);
      }
      if (!this.ttsCancelled && onEnd) onEnd();
    };

    utter.onerror = () => {
      this.isSpeakingTts = false;
      if (!this.ttsCancelled && onError) {
        onError('Gagal memutar audio TTS. Coba ulangi atau aktifkan suara sistem.');
      }
    };

    try {
      window.speechSynthesis.speak(utter);
    } catch {
      this.isSpeakingTts = false;
      if (onError) onError('Gagal memulai pemutaran TTS.');
    }
  }

  speakDialogue(
    turns,
    { rate = 1.0, accent = 'auto', trailingBeep = true, onTurnStart = null, onEnd = null, onError = null } = {}
  ) {
    if (!this.isTtsSupported()) {
      if (onError) onError('Browser ini tidak mendukung Text-to-Speech.');
      return;
    }
    this.stopTts();
    this.ttsCancelled = false;
    this.isSpeakingTts = true;

    const list = Array.isArray(turns) ? turns : [];
    const speakerPitch = {
      'Speaker 1': 1.08,
      'Speaker 2': 0.9,
      'Speaker 3': 1.02
    };
    const speakerVoiceIdx = {
      'Speaker 1': 0,
      'Speaker 2': 1,
      'Speaker 3': 2
    };

    let idx = 0;
    const playNext = async () => {
      if (this.ttsCancelled) return;
      if (idx >= list.length) {
        this.isSpeakingTts = false;
        if (trailingBeep) await this.playBeep(320, 880);
        if (!this.ttsCancelled && onEnd) onEnd();
        return;
      }

      const turn = list[idx];
      if (onTurnStart) onTurnStart(idx, turn);

      const utter = new SpeechSynthesisUtterance(turn.text);
      const vIdx = speakerVoiceIdx[turn.speaker] ?? idx;
      const voice = this.pickEnglishVoice(accent, vIdx);
      if (voice) {
        utter.voice = voice;
        utter.lang = voice.lang;
      } else {
        utter.lang = 'en-AU';
      }
      utter.rate = rate;
      utter.pitch = speakerPitch[turn.speaker] ?? 1.0;

      utter.onend = () => {
        idx += 1;
        setTimeout(playNext, 220);
      };
      utter.onerror = () => {
        this.isSpeakingTts = false;
        if (!this.ttsCancelled && onError) onError('Pemutaran dialog terhenti.');
      };

      window.speechSynthesis.speak(utter);
    };

    playNext();
  }

  async startRecording({
    onLevel = null,
    onTranscript = null,
    onError = null,
    onFallbackManual = null,
    onStatus = null,
    lang = 'en-US',
    mode = 'auto',
    maxRestarts = 20,
    finalizeTimeoutMs = 1500
  } = {}) {
    const supportInfo = getSpeechSupportInfo();
    const sttSupported = supportInfo.supported;
    const micSupported = this.isMicSupported();
    let effectiveMode =
      mode === 'stt-only' || mode === 'both'
        ? mode
        : isMobileDevice() && sttSupported
          ? 'stt-only'
          : 'both';

    if (effectiveMode === 'stt-only' && !sttSupported) {
      if (micSupported) {
        effectiveMode = 'both';
      } else {
        throw new Error(describeSpeechError(supportInfo.secureContext ? 'unsupported' : 'insecure-context'));
      }
    }
    if (effectiveMode === 'both' && !micSupported && !sttSupported) {
      throw new Error(describeSpeechError(supportInfo.secureContext ? 'unsupported' : 'insecure-context'));
    }
    if (effectiveMode === 'both' && !micSupported && sttSupported) {
      effectiveMode = 'stt-only';
    }

    this.stopRecordingOnlySync();
    if (this.lastBlobUrl) {
      URL.revokeObjectURL(this.lastBlobUrl);
      this.lastBlobUrl = null;
    }

    this.recordedChunks = [];
    let recorder = null;

    const startedAt = Date.now();
    let pauseCount = 0;
    let longestPauseMs = 0;
    let activeSpeechMs = 0;
    let silenceStart = null;
    let speechSegmentStart = null;
    let lastTick = Date.now();
    let lastSpeechTick = Date.now();
    let hasSpokenOnce = false;
    let maxLevel = 0;

    let wantRecording = true;
    let committedTranscript = '';
    let sessionFinal = '';
    let sessionInterim = '';
    let restartCount = 0;
    let sttError = null;
    let sttFailedHard = false;
    let audioCaptureFailures = 0;
    let langFallbackTried = false;
    let recognitionActive = false;
    let resolveRecognitionEnd = null;
    const confidences = [];

    const getCombinedTranscript = () => {
      const activeChunk = sessionFinal || sessionInterim ? mergeTranscriptSegments(sessionFinal, sessionInterim) : '';
      return mergeTranscriptSegments(committedTranscript, activeChunk);
    };

    const releaseMicHardware = () => {
      if (this.rafId) {
        cancelAnimationFrame(this.rafId);
        this.rafId = null;
      }
      if (recorder && recorder.state !== 'inactive') {
        try {
          recorder.stop();
        } catch {
          // Ignore
        }
      }
      recorder = null;
      this.mediaRecorder = null;
      this.recordedChunks = [];
      if (this.mediaStream) {
        for (const tr of this.mediaStream.getTracks()) tr.stop();
        this.mediaStream = null;
      }
      if (this.audioContext) {
        this.audioContext.close().catch(() => {});
        this.audioContext = null;
        this.analyserNode = null;
      }
    };

    if (!sttSupported) {
      sttError = !supportInfo.secureContext || supportInfo.isFileProtocol ? 'insecure-context' : 'unsupported';
      sttFailedHard = true;
      if (onError) onError(describeSpeechError(sttError));
    } else {
      try {
        const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
        const rec = new SR();
        rec.lang = lang && lang !== 'auto' ? lang : 'en-US';
        rec.continuous = !isMobileDevice();
        rec.interimResults = true;
        rec.maxAlternatives = 1;

        rec.onstart = () => {
          if (onStatus) onStatus('Current Status: Recording (STT Active)...');
        };

        rec.onspeechstart = () => {
          const now = Date.now();
          speechSegmentStart = now;
          if (silenceStart !== null) {
            const gap = now - silenceStart;
            if (gap >= 1500) {
              pauseCount += 1;
              longestPauseMs = Math.max(longestPauseMs, gap);
            }
            silenceStart = null;
          }
          maxLevel = Math.max(maxLevel, 58);
          if (effectiveMode === 'stt-only' && onLevel) onLevel(58);
        };

        rec.onspeechend = () => {
          const now = Date.now();
          if (effectiveMode === 'stt-only' && speechSegmentStart !== null) {
            activeSpeechMs += Math.max(300, now - speechSegmentStart);
          }
          speechSegmentStart = null;
          silenceStart = now;
          if (effectiveMode === 'stt-only' && onLevel) onLevel(10);
        };

        rec.onresult = (event) => {
          let fin = '';
          let intr = '';
          for (let i = 0; i < event.results.length; i++) {
            const res = event.results[i];
            const text = res && res[0] ? res[0].transcript || '' : '';
            if (res.isFinal) {
              fin += `${text} `;
              if (typeof res[0]?.confidence === 'number' && res[0].confidence > 0) {
                confidences.push(res[0].confidence);
              }
            } else {
              intr += `${text} `;
            }
          }
          sessionFinal = fin.trim();
          sessionInterim = intr.trim();
          if (sessionFinal || sessionInterim) {
            sttError = null;
          }
          maxLevel = Math.max(maxLevel, 65);
          if (effectiveMode === 'stt-only' && onLevel) onLevel(65);
          if (onTranscript) {
            onTranscript(getCombinedTranscript());
          }
        };

        rec.onerror = (ev) => {
          const code = ev?.error || 'unknown';

          if (code === 'no-speech') {
            sttError = 'no-speech';
            if (onStatus) onStatus('Tidak terdengar suara (kode: no-speech). Mendengarkan ulang...');
            if (onError) onError(describeSpeechError('no-speech'));
            return;
          }

          if (code === 'aborted') {
            if (wantRecording) {
              sttError = 'aborted';
              if (onError) onError(describeSpeechError('aborted'));
            }
            return;
          }

          if (code === 'language-not-supported' && !langFallbackTried && rec.lang !== 'en-US') {
            langFallbackTried = true;
            rec.lang = 'en-US';
            sttError = null;
            if (onError) onError(describeSpeechError('language-not-supported'));
            return;
          }

          if (code === 'audio-capture') {
            audioCaptureFailures += 1;
            if (audioCaptureFailures === 1) {
              if (effectiveMode === 'both' && (this.mediaStream || recorder)) {
                releaseMicHardware();
                effectiveMode = 'stt-only';
                if (onError) {
                  onError('Konflik dual-capture mikrofon; beralih otomatis ke Mode Transkrip Langsung dan mencoba ulang (kode: audio-capture).');
                }
              } else if (onError) {
                onError('Kendala perangkat mikrofon (kode: audio-capture). Mencoba ulang 1 kali...');
              }
              sttError = null;
              return;
            }
            sttError = 'audio-capture';
            sttFailedHard = true;
            const fallbackMsg =
              'Transkrip otomatis gagal 2x (kode: audio-capture). Perekaman tetap disimpan; lanjutkan dengan transkrip manual atau Self-Check 0-5.';
            if (onError) {
              onError(fallbackMsg);
            }
            if (onFallbackManual) {
              onFallbackManual(fallbackMsg);
            }
            return;
          }

          sttError = code;
          sttFailedHard = true;
          if (onError) {
            onError(describeSpeechError(sttError));
          }
        };

        rec.onend = () => {
          const sessionChunk = mergeTranscriptSegments(sessionFinal, sessionInterim).trim();
          if (sessionChunk) {
            committedTranscript = mergeTranscriptSegments(committedTranscript, sessionChunk);
          }
          sessionFinal = '';
          sessionInterim = '';
          if (onTranscript && committedTranscript) {
            onTranscript(getCombinedTranscript());
          }

          const nonFatalRestart = !sttFailedHard && (!sttError || sttError === 'no-speech' || sttError === 'aborted');
          if (wantRecording && nonFatalRestart && restartCount < maxRestarts) {
            restartCount += 1;
            clearTimeout(this.recognitionRestartTimer);
            const backoffMs = Math.min(450, 120 + restartCount * 20);
            this.recognitionRestartTimer = setTimeout(() => {
              this.recognitionRestartTimer = null;
              if (!wantRecording || !this.recognition) return;
              try {
                rec.start();
              } catch {
                recognitionActive = false;
                if (resolveRecognitionEnd) {
                  const done = resolveRecognitionEnd;
                  resolveRecognitionEnd = null;
                  done();
                }
              }
            }, backoffMs);
            return;
          }

          recognitionActive = false;
          if (resolveRecognitionEnd) {
            const done = resolveRecognitionEnd;
            resolveRecognitionEnd = null;
            done();
          }
        };

        recognitionActive = true;
        rec.start();
        this.recognition = rec;
      } catch {
        recognitionActive = false;
        this.recognition = null;
        sttError = 'speech-start-failed';
        sttFailedHard = true;
        if (onError) onError(describeSpeechError(sttError));
      }
    }

    if (effectiveMode === 'both' && micSupported) {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({
          audio: {
            echoCancellation: true,
            noiseSuppression: true,
            autoGainControl: true
          }
        });
        if (!wantRecording) {
          for (const tr of stream.getTracks()) tr.stop();
        } else {
          this.mediaStream = stream;
          recorder = new MediaRecorder(stream);
          this.mediaRecorder = recorder;
          recorder.ondataavailable = (ev) => {
            if (ev.data && ev.data.size > 0) this.recordedChunks.push(ev.data);
          };

          const Ctx = window.AudioContext || window.webkitAudioContext;
          if (Ctx) {
            try {
              this.audioContext = new Ctx();
              const source = this.audioContext.createMediaStreamSource(stream);
              this.analyserNode = this.audioContext.createAnalyser();
              this.analyserNode.fftSize = 512;
              source.connect(this.analyserNode);
              const buffer = new Uint8Array(this.analyserNode.fftSize);

              const sample = () => {
                if (!this.analyserNode) return;
                const now = Date.now();
                const dt = now - lastTick;
                lastTick = now;

                this.analyserNode.getByteTimeDomainData(buffer);
                let sumSq = 0;
                for (let i = 0; i < buffer.length; i++) {
                  const norm = (buffer[i] - 128) / 128;
                  sumSq += norm * norm;
                }
                const rms = Math.sqrt(sumSq / buffer.length);
                const pct = Math.min(100, Math.round(rms * 360));
                maxLevel = Math.max(maxLevel, pct);
                if (onLevel) onLevel(pct);

                if (rms > 0.025) {
                  hasSpokenOnce = true;
                  activeSpeechMs += dt;
                  lastSpeechTick = now;
                  if (silenceStart !== null) {
                    const gap = now - silenceStart;
                    if (gap >= 1500) {
                      pauseCount += 1;
                      longestPauseMs = Math.max(longestPauseMs, gap);
                    }
                    silenceStart = null;
                  }
                } else if (hasSpokenOnce && silenceStart === null && now - lastSpeechTick > 250) {
                  silenceStart = now;
                }

                this.rafId = requestAnimationFrame(sample);
              };
              this.rafId = requestAnimationFrame(sample);
            } catch {
              // AudioContext optional
            }
          }

          recorder.start(250);
        }
      } catch (err) {
        if (sttSupported && this.recognition) {
          effectiveMode = 'stt-only';
          if (onError) {
            onError(`Rekam audio gagal/bentrok (${err?.name || 'mic-error'}); dialihkan otomatis ke Mode Transkrip Langsung.`);
          }
        } else {
          this.stopRecordingOnlySync();
          throw err;
        }
      }
    }

    return () =>
      new Promise((resolve) => {
        wantRecording = false;
        if (this.recognitionRestartTimer) {
          clearTimeout(this.recognitionRestartTimer);
          this.recognitionRestartTimer = null;
        }

        if (this.rafId) {
          cancelAnimationFrame(this.rafId);
          this.rafId = null;
        }
        if (this.audioContext) {
          this.audioContext.close().catch(() => {});
          this.audioContext = null;
          this.analyserNode = null;
        }

        const recStopPromise =
          this.recognition && recognitionActive
            ? new Promise((recDone) => {
                let settled = false;
                const finishRec = () => {
                  if (settled) return;
                  settled = true;
                  recDone();
                };
                resolveRecognitionEnd = finishRec;
                setTimeout(finishRec, finalizeTimeoutMs);
                try {
                  this.recognition.stop();
                } catch {
                  finishRec();
                }
              })
            : Promise.resolve();

        const activeRecorder = recorder;
        const recorderStopPromise =
          activeRecorder && activeRecorder.state !== 'inactive'
            ? new Promise((mediaDone) => {
                activeRecorder.onstop = () => mediaDone();
                try {
                  activeRecorder.stop();
                } catch {
                  mediaDone();
                }
              })
            : Promise.resolve();

        Promise.all([recStopPromise, recorderStopPromise]).then(() => {
          this.recognition = null;
          this.mediaRecorder = null;
          if (this.mediaStream) {
            for (const tr of this.mediaStream.getTracks()) tr.stop();
            this.mediaStream = null;
          }
          const durationSec = Math.max(1, (Date.now() - startedAt) / 1000);
          const avgConfidence = confidences.length
            ? confidences.reduce((a, b) => a + b, 0) / confidences.length
            : 0.78;
          // Interim text stays preserved as floor via getCombinedTranscript
          const combinedTranscript = getCombinedTranscript();
          const spokenWordsCount = combinedTranscript ? combinedTranscript.split(/\s+/).filter(Boolean).length : 0;
          if (effectiveMode === 'stt-only' && spokenWordsCount > 0 && activeSpeechMs < 800) {
            activeSpeechMs = Math.max(activeSpeechMs, Math.min(durationSec * 1000, spokenWordsCount * 380));
          }

          let blob = null;
          let blobUrl = null;
          if (this.recordedChunks.length > 0) {
            blob = new Blob(this.recordedChunks, { type: activeRecorder?.mimeType || 'audio/webm' });
            blobUrl = URL.createObjectURL(blob);
            this.lastBlobUrl = blobUrl;
          }

          resolve({
            blob,
            blobUrl,
            durationSec,
            transcript: combinedTranscript,
            pauseCount,
            longestPauseMs,
            activeSpeechMs,
            maxLevel,
            avgConfidence,
            sttSupported,
            sttError: combinedTranscript ? null : sttError,
            sttFailedHard,
            captureMode: effectiveMode
          });
        });
      });
  }

  stopRecordingOnlySync() {
    if (this.recognitionRestartTimer) {
      clearTimeout(this.recognitionRestartTimer);
      this.recognitionRestartTimer = null;
    }
    if (this.rafId) {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
    if (this.recognition) {
      try {
        this.recognition.stop();
      } catch {
        // Ignore
      }
      this.recognition = null;
    }
    if (this.mediaRecorder && this.mediaRecorder.state !== 'inactive') {
      try {
        this.mediaRecorder.stop();
      } catch {
        // Ignore
      }
    }
    this.mediaRecorder = null;
    if (this.mediaStream) {
      for (const tr of this.mediaStream.getTracks()) tr.stop();
      this.mediaStream = null;
    }
    if (this.audioContext) {
      this.audioContext.close().catch(() => {});
      this.audioContext = null;
      this.analyserNode = null;
    }
  }

  async stopRecordingOnly() {
    this.stopRecordingOnlySync();
  }

  stopAll() {
    this.stopTts();
    this.stopRecordingOnlySync();
  }
}
