// Audio Engine: SpeechSynthesis multi-accent/multi-speaker TTS, Web Audio Beep, Mic Recorder, RMS Pause Analysis, and SpeechRecognition.

export class PteAudioEngine {
  constructor() {
    this.mediaStream = null;
    this.mediaRecorder = null;
    this.recordedChunks = [];
    this.audioContext = null;
    this.analyserNode = null;
    this.rafId = null;
    this.recognition = null;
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
    if (typeof window === 'undefined') return false;
    return Boolean(window.SpeechRecognition || window.webkitSpeechRecognition);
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

  async startRecording({ onLevel = null, onTranscript = null, onError = null } = {}) {
    if (!this.isMicSupported()) {
      throw new Error('Perekaman mikrofon tidak tersedia di konteks browser ini. Buka lewat http://localhost:4175 di Chrome/Edge.');
    }

    await this.stopRecordingOnly();
    if (this.lastBlobUrl) {
      URL.revokeObjectURL(this.lastBlobUrl);
      this.lastBlobUrl = null;
    }

    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    this.mediaStream = stream;
    this.recordedChunks = [];

    const recorder = new MediaRecorder(stream);
    this.mediaRecorder = recorder;
    recorder.ondataavailable = (ev) => {
      if (ev.data && ev.data.size > 0) this.recordedChunks.push(ev.data);
    };

    const startedAt = Date.now();
    let pauseCount = 0;
    let longestPauseMs = 0;
    let activeSpeechMs = 0;
    let silenceStart = null;
    let lastTick = Date.now();
    let lastSpeechTick = Date.now();
    let hasSpokenOnce = false;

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

    let finalTranscript = '';
    let interimTranscript = '';
    const confidences = [];

    if (this.isSpeechRecognitionSupported()) {
      try {
        const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
        const rec = new SR();
        rec.lang = 'en-US';
        rec.continuous = true;
        rec.interimResults = true;
        rec.onresult = (event) => {
          let fin = '';
          let intr = '';
          for (let i = 0; i < event.results.length; i++) {
            const res = event.results[i];
            if (res.isFinal) {
              fin += `${res[0].transcript} `;
              if (typeof res[0].confidence === 'number' && res[0].confidence > 0) {
                confidences.push(res[0].confidence);
              }
            } else {
              intr += res[0].transcript;
            }
          }
          finalTranscript = fin.trim();
          interimTranscript = intr.trim();
          if (onTranscript) {
            onTranscript(`${finalTranscript} ${interimTranscript}`.trim());
          }
        };
        rec.onerror = (ev) => {
          if (ev.error !== 'no-speech' && ev.error !== 'aborted' && onError) {
            onError(`SpeechRecognition: ${ev.error}`);
          }
        };
        rec.start();
        this.recognition = rec;
      } catch {
        this.recognition = null;
      }
    }

    recorder.start(250);

    return () =>
      new Promise((resolve) => {
        const finalize = () => {
          const durationSec = Math.max(1, (Date.now() - startedAt) / 1000);
          const avgConfidence = confidences.length
            ? confidences.reduce((a, b) => a + b, 0) / confidences.length
            : 0.78;
          const combinedTranscript = `${finalTranscript} ${interimTranscript}`.trim();
          const blob = new Blob(this.recordedChunks, { type: recorder.mimeType || 'audio/webm' });
          const blobUrl = URL.createObjectURL(blob);
          this.lastBlobUrl = blobUrl;

          resolve({
            blobUrl,
            durationSec,
            transcript: combinedTranscript,
            pauseCount,
            longestPauseMs,
            activeSpeechMs,
            avgConfidence
          });
        };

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
        if (this.audioContext) {
          this.audioContext.close().catch(() => {});
          this.audioContext = null;
          this.analyserNode = null;
        }

        if (recorder.state !== 'inactive') {
          recorder.onstop = () => {
            if (this.mediaStream) {
              for (const tr of this.mediaStream.getTracks()) tr.stop();
              this.mediaStream = null;
            }
            finalize();
          };
          try {
            recorder.stop();
          } catch {
            finalize();
          }
        } else {
          if (this.mediaStream) {
            for (const tr of this.mediaStream.getTracks()) tr.stop();
            this.mediaStream = null;
          }
          finalize();
        }
      });
  }

  async stopRecordingOnly() {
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

  stopAll() {
    this.stopTts();
    this.stopRecordingOnly();
  }
}
