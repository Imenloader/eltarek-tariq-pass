import {
  ShowcaseStep,
  VoiceEngineConfig,
  VoicePlaybackStatus,
} from './types';
import { withBase } from '../utils/assetUrl';

/**
 * Central Voice Engine configuration for Tariq Pass Interactive Showcase Mode.
 *
 * SWITCHING VOICE PROVIDERS (ONE-LINE CHANGE):
 * - 'web-speech'   : Built-in browser SpeechSynthesis (zero-cost, offline-capable, auto ar-EG/en-US voice selection).
 * - 'audio-file'   : Pre-recorded human studio MP3/WAV narration files from `step.audioUrlAr`/`step.audioUrlEn`
 *                    or convention path `/audio/showcase/${lang}/${step.id}.mp3`.
 * - 'external-tts' : High-fidelity cloud neural TTS (e.g. ElevenLabs / OpenAI TTS proxy endpoint).
 *                    Configure `externalTts.endpointUrl`, `apiKeyHeader`, `voiceIdAr`, `voiceIdEn` below.
 */
export const SHOWCASE_VOICE_CONFIG: VoiceEngineConfig = {
  provider: 'audio-file', // <-- Change ONLY this line to 'web-speech' or 'external-tts'
  rateAr: 1.0,
  rateEn: 1.0,
  pitch: 1.0,
  externalTts: {
    endpointUrl: '/api/showcase/tts',
    apiKeyHeader: undefined,
    voiceIdAr: 'ar-eg-executive-01',
    voiceIdEn: 'en-us-executive-01',
  },
};

export interface VoiceCallbacks {
  onStatusChange?: (status: VoicePlaybackStatus) => void;
  onChunkChange?: (chunkText: string, chunkIndex: number, totalChunks: number) => void;
  onAudioLevel?: (level: number, lowRatio: number) => void;
  onComplete?: () => void;
  onError?: (error: Error) => void;
}

export interface VoiceSpeakParams {
  step: ShowcaseStep;
  lang: 'ar' | 'en';
  rateMultiplier: number;
  muted: boolean;
  callbacks?: VoiceCallbacks;
}

export interface VoiceAdapter {
  readonly name: string;
  speak(params: VoiceSpeakParams): Promise<void>;
  pause(): void;
  resume(): void;
  stop(): void;
  setMuted(muted: boolean): void;
  setPlaybackRate(rateMultiplier: number): void;
  prime?(): void;
  destroy(): void;
}

export interface VoiceController {
  readonly provider: VoiceEngineConfig['provider'];
  speakStep(
    step: ShowcaseStep,
    lang: 'ar' | 'en',
    callbacks?: VoiceCallbacks
  ): Promise<void>;
  pause(): void;
  resume(): void;
  stop(): void;
  setMuted(muted: boolean): void;
  setPlaybackRate(rateMultiplier: number): void;
  prime?(): void;
  destroy(): void;
}

/**
 * Splits Arabic or English narration text into natural speech chunks <= maxChars.
 * Prevents Chrome's ~15s SpeechSynthesis stall bug and enables chunk-by-chunk subtitle sync.
 */
export function splitTextIntoSpeechChunks(text: string, maxChars = 165): string[] {
  const normalized = text.replace(/\s+/g, ' ').trim();
  if (!normalized) return [];

  const limit = Math.max(24, maxChars);
  if (normalized.length <= limit) return [normalized];

  // Primary split on sentence-ending punctuation (Arabic + English)
  const sentenceRegex = /[^.!?؟؛]+[.!?؟؛]*/g;
  const rawSentences = (normalized.match(sentenceRegex) || [normalized])
    .map((s) => s.trim())
    .filter(Boolean);

  const chunks: string[] = [];

  const pushClauseSegments = (segment: string) => {
    if (segment.length <= limit) {
      chunks.push(segment);
      return;
    }

    // Secondary split on Arabic/English commas & colons
    const clauseParts = segment
      .split(/(?<=[،,:;])\s+/)
      .map((s) => s.trim())
      .filter(Boolean);

    let buffer = '';
    for (const part of clauseParts) {
      if (part.length > limit) {
        if (buffer) {
          chunks.push(buffer);
          buffer = '';
        }
        // Final fallback: split by words so we never exceed limit unless a single word is longer
        const words = part.split(/\s+/);
        let wordBuf = '';
        for (const word of words) {
          const candidate = wordBuf ? `${wordBuf} ${word}` : word;
          if (candidate.length <= limit) {
            wordBuf = candidate;
          } else {
            if (wordBuf) chunks.push(wordBuf);
            wordBuf = word;
          }
        }
        if (wordBuf) chunks.push(wordBuf);
      } else {
        const candidate = buffer ? `${buffer} ${part}` : part;
        if (candidate.length <= limit) {
          buffer = candidate;
        } else {
          if (buffer) chunks.push(buffer);
          buffer = part;
        }
      }
    }
    if (buffer) chunks.push(buffer);
  };

  let current = '';
  for (const sentence of rawSentences) {
    if (sentence.length > limit) {
      if (current) {
        chunks.push(current);
        current = '';
      }
      pushClauseSegments(sentence);
      continue;
    }

    const candidate = current ? `${current} ${sentence}` : sentence;
    if (candidate.length <= limit) {
      current = candidate;
    } else {
      if (current) chunks.push(current);
      current = sentence;
    }
  }

  if (current) chunks.push(current);
  return chunks;
}

/**
 * Estimates a comfortable reading/speaking duration (ms) for timed caption fallback.
 */
function estimateChunkDurationMs(chunk: string, lang: 'ar' | 'en', rate: number): number {
  const safeRate = Math.max(0.5, rate || 1);
  // Arabic reads slightly denser per character than English
  const charsPerSec = lang === 'ar' ? 14.5 : 16.5;
  const rawMs = (chunk.length / charsPerSec) * 1000;
  return Math.max(1800, Math.min(8500, Math.round(rawMs / safeRate)));
}

/**
 * Helper class for timed caption playback when audio/speechSynthesis is unavailable or muted.
 */
class TimedCaptionRunner {
  private timer: ReturnType<typeof setTimeout> | null = null;
  private chunks: string[] = [];
  private index = 0;
  private lang: 'ar' | 'en' = 'ar';
  private rate = 1;
  private callbacks?: VoiceCallbacks;
  private paused = false;
  private remainingMs = 0;
  private startedAt = 0;
  private active = false;

  start(
    chunks: string[],
    lang: 'ar' | 'en',
    rate: number,
    callbacks?: VoiceCallbacks
  ): void {
    this.stop();
    this.chunks = chunks;
    this.index = 0;
    this.lang = lang;
    this.rate = rate;
    this.callbacks = callbacks;
    this.paused = false;
    this.active = true;

    if (chunks.length === 0) {
      this.active = false;
      callbacks?.onStatusChange?.('ended');
      callbacks?.onComplete?.();
      return;
    }

    callbacks?.onStatusChange?.('speaking');
    this.playCurrent();
  }

  private playCurrent(): void {
    if (!this.active || this.paused) return;
    if (this.index >= this.chunks.length) {
      this.active = false;
      this.callbacks?.onStatusChange?.('ended');
      this.callbacks?.onComplete?.();
      return;
    }

    const chunk = this.chunks[this.index];
    this.callbacks?.onChunkChange?.(chunk, this.index, this.chunks.length);
    const duration = estimateChunkDurationMs(chunk, this.lang, this.rate);
    this.remainingMs = duration;
    this.startedAt = Date.now();
    this.timer = setTimeout(() => {
      this.timer = null;
      this.index += 1;
      this.playCurrent();
    }, duration);
  }

  pause(): void {
    if (!this.active || this.paused) return;
    this.paused = true;
    if (this.timer) {
      clearTimeout(this.timer);
      this.timer = null;
    }
    const elapsed = Date.now() - this.startedAt;
    this.remainingMs = Math.max(300, this.remainingMs - elapsed);
    this.callbacks?.onStatusChange?.('paused');
  }

  resume(): void {
    if (!this.active || !this.paused) return;
    this.paused = false;
    this.callbacks?.onStatusChange?.('speaking');
    this.startedAt = Date.now();
    this.timer = setTimeout(() => {
      this.timer = null;
      this.index += 1;
      this.playCurrent();
    }, this.remainingMs);
  }

  setRate(rate: number): void {
    this.rate = Math.max(0.5, rate || 1);
  }

  stop(): void {
    this.active = false;
    this.paused = false;
    if (this.timer) {
      clearTimeout(this.timer);
      this.timer = null;
    }
  }
}

/**
 * Picks the highest-quality natural voice available for the requested language.
 * Arabic priority: ar-EG > ar-SA > ar* (preferring Neural/Natural/Google/Microsoft voices).
 * English priority: en-US / en-GB > en* (preferring Neural/Natural/Google/Microsoft voices).
 */
export function selectBestVoice(
  voices: SpeechSynthesisVoice[],
  lang: 'ar' | 'en'
): SpeechSynthesisVoice | null {
  if (!voices || voices.length === 0) return null;

  const scoreVoice = (voice: SpeechSynthesisVoice): number => {
    const vLang = (voice.lang || '').toLowerCase().replace('_', '-');
    const vName = (voice.name || '').toLowerCase();
    let score = 0;

    if (lang === 'ar') {
      if (vLang === 'ar-eg') score += 100;
      else if (vLang === 'ar-sa') score += 85;
      else if (vLang.startsWith('ar')) score += 65;
      else return -1;
    } else {
      if (vLang === 'en-us') score += 100;
      else if (vLang === 'en-gb') score += 95;
      else if (vLang.startsWith('en')) score += 70;
      else return -1;
    }

    if (vName.includes('natural') || vName.includes('neural')) score += 25;
    if (vName.includes('google')) score += 18;
    if (vName.includes('microsoft') || vName.includes('online')) score += 14;
    if (voice.localService) score += 4;
    return score;
  };

  let best: SpeechSynthesisVoice | null = null;
  let bestScore = -1;

  for (const voice of voices) {
    const s = scoreVoice(voice);
    if (s > bestScore) {
      bestScore = s;
      best = voice;
    }
  }

  return best;
}

/**
 * Adapter 1: Browser Web Speech API (SpeechSynthesis) with automatic chunking
 * and seamless timed-caption fallback when speechSynthesis is unavailable, muted, or has 0 voices.
 */
export class WebSpeechVoiceAdapter implements VoiceAdapter {
  readonly name = 'web-speech';
  private config: VoiceEngineConfig;
  private runId = 0;
  private muted = false;
  private rateMultiplier = 1;
  private isPaused = false;
  private captionFallback = new TimedCaptionRunner();
  private usingFallback = false;
  private cachedVoices: SpeechSynthesisVoice[] = [];
  private voicesListenerAttached = false;
  private handleVoicesChangedBound: (() => void) | null = null;
  private stallTimer: ReturnType<typeof setTimeout> | null = null;

  constructor(config: VoiceEngineConfig) {
    this.config = config;
    this.initVoices();
  }

  private getSynth(): SpeechSynthesis | null {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      return null;
    }
    return window.speechSynthesis;
  }

  private initVoices(): void {
    const synth = this.getSynth();
    if (!synth) return;
    try {
      this.cachedVoices = synth.getVoices() || [];
      if (!this.voicesListenerAttached && typeof synth.addEventListener === 'function') {
        this.handleVoicesChangedBound = () => {
          this.cachedVoices = synth.getVoices() || [];
        };
        synth.addEventListener('voiceschanged', this.handleVoicesChangedBound);
        this.voicesListenerAttached = true;
      }
    } catch {
      this.cachedVoices = [];
    }
  }

  private clearStallTimer(): void {
    if (this.stallTimer) {
      clearTimeout(this.stallTimer);
      this.stallTimer = null;
    }
  }

  private getEffectiveRate(lang: 'ar' | 'en', rateMultiplier: number): number {
    const base = lang === 'ar' ? this.config.rateAr : this.config.rateEn;
    return Math.max(0.5, Math.min(2.0, base * (rateMultiplier || 1)));
  }

  async speak(params: VoiceSpeakParams): Promise<void> {
    this.stop();
    const myRunId = ++this.runId;
    this.muted = params.muted;
    this.rateMultiplier = params.rateMultiplier;
    this.isPaused = false;

    const text = params.lang === 'ar' ? params.step.narrationAr : params.step.narrationEn;
    const chunks = splitTextIntoSpeechChunks(text, 165);
    const effectiveRate = this.getEffectiveRate(params.lang, params.rateMultiplier);

    if (chunks.length === 0) {
      params.callbacks?.onStatusChange?.('ended');
      params.callbacks?.onComplete?.();
      return;
    }

    const synth = this.getSynth();
    const hasUtterance = typeof SpeechSynthesisUtterance !== 'undefined';

    if (synth && this.cachedVoices.length === 0) {
      try {
        this.cachedVoices = synth.getVoices() || [];
      } catch {
        this.cachedVoices = [];
      }
    }

    const selectedVoice = selectBestVoice(this.cachedVoices, params.lang);

    // Graceful fallback when muted, unsupported, or no voices available
    if (
      this.muted ||
      !synth ||
      !hasUtterance ||
      (this.cachedVoices.length === 0 && !selectedVoice)
    ) {
      this.usingFallback = true;
      this.captionFallback.start(chunks, params.lang, effectiveRate, params.callbacks);
      return;
    }

    this.usingFallback = false;
    params.callbacks?.onStatusChange?.('speaking');

    const speakChunkAt = (index: number) => {
      if (myRunId !== this.runId) return;

      if (index >= chunks.length) {
        this.clearStallTimer();
        params.callbacks?.onStatusChange?.('ended');
        params.callbacks?.onComplete?.();
        return;
      }

      const chunk = chunks[index];
      params.callbacks?.onChunkChange?.(chunk, index, chunks.length);

      try {
        const utterance = new SpeechSynthesisUtterance(chunk);
        utterance.lang = params.lang === 'ar' ? 'ar-EG' : 'en-US';
        utterance.rate = this.getEffectiveRate(params.lang, this.rateMultiplier);
        utterance.pitch = this.config.pitch;
        utterance.volume = this.muted ? 0 : 1;
        if (selectedVoice) {
          utterance.voice = selectedVoice;
          utterance.lang = selectedVoice.lang || utterance.lang;
        }

        let settled = false;
        const finishChunk = () => {
          if (settled || myRunId !== this.runId) return;
          settled = true;
          this.clearStallTimer();
          speakChunkAt(index + 1);
        };

        utterance.onend = finishChunk;
        utterance.onerror = (ev) => {
          if (settled || myRunId !== this.runId) return;
          settled = true;
          this.clearStallTimer();
          const errCode = (ev as SpeechSynthesisErrorEvent)?.error;
          if (errCode === 'canceled' || errCode === 'interrupted') {
            return;
          }
          // Fall back to timed captions for remaining chunks so tour never stalls
          this.usingFallback = true;
          const remaining = chunks.slice(index);
          this.captionFallback.start(
            remaining,
            params.lang,
            this.getEffectiveRate(params.lang, this.rateMultiplier),
            {
              onStatusChange: params.callbacks?.onStatusChange,
              onChunkChange: (c, relIdx) => {
                params.callbacks?.onChunkChange?.(c, index + relIdx, chunks.length);
              },
              onComplete: params.callbacks?.onComplete,
              onError: params.callbacks?.onError,
            }
          );
        };

        // Guard against Chrome silent stall where neither onend nor onerror fires
        const maxGuardMs = Math.max(
          9000,
          estimateChunkDurationMs(chunk, params.lang, utterance.rate) * 2.4
        );
        this.clearStallTimer();
        this.stallTimer = setTimeout(() => {
          if (!settled && myRunId === this.runId && !this.isPaused) {
            try {
              synth.cancel();
            } catch {
              // ignore
            }
            finishChunk();
          }
        }, maxGuardMs);

        synth.speak(utterance);
      } catch {
        // Immediate fallback to timed captions
        this.usingFallback = true;
        this.captionFallback.start(chunks.slice(index), params.lang, effectiveRate, params.callbacks);
      }
    };

    speakChunkAt(0);
  }

  pause(): void {
    this.isPaused = true;
    if (this.usingFallback) {
      this.captionFallback.pause();
      return;
    }
    const synth = this.getSynth();
    try {
      synth?.pause();
    } catch {
      // ignore
    }
  }

  resume(): void {
    this.isPaused = false;
    if (this.usingFallback) {
      this.captionFallback.resume();
      return;
    }
    const synth = this.getSynth();
    try {
      synth?.resume();
    } catch {
      // ignore
    }
  }

  stop(): void {
    this.runId += 1;
    this.isPaused = false;
    this.clearStallTimer();
    this.captionFallback.stop();
    const synth = this.getSynth();
    try {
      synth?.cancel();
    } catch {
      // ignore
    }
  }

  setMuted(muted: boolean): void {
    this.muted = muted;
  }

  setPlaybackRate(rateMultiplier: number): void {
    this.rateMultiplier = Math.max(0.5, Math.min(2.0, rateMultiplier || 1));
    this.captionFallback.setRate(this.rateMultiplier);
  }

  destroy(): void {
    this.stop();
    const synth = this.getSynth();
    if (
      synth &&
      this.voicesListenerAttached &&
      this.handleVoicesChangedBound &&
      typeof synth.removeEventListener === 'function'
    ) {
      synth.removeEventListener('voiceschanged', this.handleVoicesChangedBound);
      this.voicesListenerAttached = false;
      this.handleVoicesChangedBound = null;
    }
  }
}

/**
 * Resolves the studio audio URL for a step when using AudioFileVoiceAdapter.
 */
export function resolveStepAudioUrl(step: ShowcaseStep, lang: 'ar' | 'en'): string {
  if (lang === 'ar' && step.audioUrlAr) return withBase(step.audioUrlAr);
  if (lang === 'en' && step.audioUrlEn) return withBase(step.audioUrlEn);
  return withBase(`/audio/showcase/${lang}/${step.id}.mp3`);
}

/**
 * Adapter 2: Pre-recorded studio MP3/WAV audio narration via HTMLAudioElement.
 */
export class AudioFileVoiceAdapter implements VoiceAdapter {
  readonly name = 'audio-file';
  private audio: HTMLAudioElement | null = null;
  private sharedAudio: HTMLAudioElement | null = null;
  private audioCtx: AudioContext | null = null;
  private analyserNode: AnalyserNode | null = null;
  private freqBins: Uint8Array<ArrayBuffer> | null = null;
  private meterRafId: number | null = null;
  private activeLevelCallback: ((level: number, lowRatio: number) => void) | undefined = undefined;
  private captionRunner = new TimedCaptionRunner();
  private muted = false;
  private rateMultiplier = 1;
  private runId = 0;
  private audioFactory: (url: string) => HTMLAudioElement;

  constructor(audioFactory?: (url: string) => HTMLAudioElement) {
    this.audioFactory =
      audioFactory ||
      ((url: string) => {
        if (typeof Audio === 'undefined') {
          throw new Error('HTMLAudioElement is not available in this environment.');
        }
        // Reuse a single persistent HTMLAudioElement so browser autoplay unlock
        // stays valid across asynchronous cursor glides & clicks between chapters.
        if (!this.sharedAudio) {
          this.sharedAudio = new Audio(url);
        } else {
          this.sharedAudio.src = url;
        }
        return this.sharedAudio;
      });
  }

  private ensureAnalyserConnected(audio: HTMLAudioElement): void {
    if (audio !== this.sharedAudio || typeof window === 'undefined') return;
    if (this.analyserNode) {
      if (this.audioCtx && this.audioCtx.state === 'suspended') {
        void this.audioCtx.resume().catch(() => {});
      }
      return;
    }
    try {
      const AudioCtxCtor =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtxCtor) return;
      const ctx = new AudioCtxCtor();
      const source = ctx.createMediaElementSource(audio);
      const analyser = ctx.createAnalyser();
      analyser.fftSize = 256;
      analyser.smoothingTimeConstant = 0.48;
      source.connect(analyser);
      analyser.connect(ctx.destination);
      this.audioCtx = ctx;
      this.analyserNode = analyser;
      this.freqBins = new Uint8Array(new ArrayBuffer(analyser.frequencyBinCount));
      if (ctx.state === 'suspended') {
        void ctx.resume().catch(() => {});
      }
    } catch {
      // Non-critical: playback continues normally even if Web Audio is restricted
    }
  }

  private stopMeter(): void {
    if (this.meterRafId !== null && typeof cancelAnimationFrame === 'function') {
      cancelAnimationFrame(this.meterRafId);
    }
    this.meterRafId = null;
    this.activeLevelCallback?.(0, 0);
  }

  private startMeter(myRunId: number): void {
    this.stopMeter();
    if (typeof requestAnimationFrame !== 'function' || !this.activeLevelCallback) return;

    const tick = () => {
      if (myRunId !== this.runId || !this.audio || this.audio.paused || this.audio.ended) {
        this.meterRafId = null;
        this.activeLevelCallback?.(0, 0);
        return;
      }

      if (this.muted) {
        this.activeLevelCallback?.(0, 0);
      } else if (this.analyserNode && this.freqBins) {
        this.analyserNode.getByteFrequencyData(this.freqBins);
        let lowSum = 0;
        for (let i = 1; i <= 4 && i < this.freqBins.length; i += 1) {
          lowSum += this.freqBins[i];
        }
        let midSum = 0;
        for (let i = 5; i <= 16 && i < this.freqBins.length; i += 1) {
          midSum += this.freqBins[i];
        }
        const lowAvg = lowSum / 4;
        const midAvg = midSum / 12;
        const norm = (lowAvg * 0.55 + midAvg * 0.45) / 255;
        const level = Math.min(1, Math.max(0, (norm - 0.05) * 2.25));
        const denom = lowAvg + midAvg;
        const lowRatio = denom > 8 ? lowAvg / denom : 0.5;
        this.activeLevelCallback?.(level, lowRatio);
      }

      this.meterRafId = requestAnimationFrame(tick);
    };

    this.meterRafId = requestAnimationFrame(tick);
  }

  async speak(params: VoiceSpeakParams): Promise<void> {
    this.stop();
    const myRunId = ++this.runId;
    this.muted = params.muted;
    this.rateMultiplier = params.rateMultiplier;
    this.activeLevelCallback = params.callbacks?.onAudioLevel;

    const text = params.lang === 'ar' ? params.step.narrationAr : params.step.narrationEn;
    const chunks = splitTextIntoSpeechChunks(text, 165);
    const url = resolveStepAudioUrl(params.step, params.lang);

    try {
      const audio = this.audioFactory(url);
      this.audio = audio;
      this.ensureAnalyserConnected(audio);
      audio.muted = this.muted;
      audio.playbackRate = Math.max(0.5, Math.min(2.0, this.rateMultiplier));

      // Sync caption chunks alongside audio playback
      if (chunks.length > 0) {
        params.callbacks?.onChunkChange?.(chunks[0], 0, chunks.length);
      }

      audio.ontimeupdate = () => {
        if (myRunId !== this.runId || chunks.length <= 1) return;
        const duration = audio.duration;
        if (!duration || !Number.isFinite(duration) || duration <= 0) return;
        const ratio = Math.min(0.999, Math.max(0, audio.currentTime / duration));
        const idx = Math.floor(ratio * chunks.length);
        params.callbacks?.onChunkChange?.(chunks[idx], idx, chunks.length);
      };

      audio.onended = () => {
        if (myRunId !== this.runId) return;
        this.stopMeter();
        params.callbacks?.onStatusChange?.('ended');
        params.callbacks?.onComplete?.();
      };

      audio.onerror = () => {
        if (myRunId !== this.runId) return;
        this.stopMeter();
        // Graceful fallback to timed captions if MP3 is missing
        this.captionRunner.start(chunks, params.lang, this.rateMultiplier, params.callbacks);
      };

      params.callbacks?.onStatusChange?.('speaking');
      await audio.play();
      if (myRunId === this.runId) {
        this.startMeter(myRunId);
      }
    } catch {
      if (myRunId !== this.runId) return;
      this.stopMeter();
      this.captionRunner.start(chunks, params.lang, this.rateMultiplier, params.callbacks);
    }
  }

  pause(): void {
    this.stopMeter();
    this.captionRunner.pause();
    try {
      this.audio?.pause();
    } catch {
      // ignore
    }
  }

  resume(): void {
    const resumeRunId = this.runId;
    this.captionRunner.resume();
    try {
      const p = this.audio?.play();
      if (p && typeof p.then === 'function') {
        void p.then(() => {
          if (resumeRunId === this.runId) {
            this.startMeter(resumeRunId);
          }
        }).catch(() => {});
      }
    } catch {
      // ignore
    }
  }

  stop(): void {
    this.runId += 1;
    this.stopMeter();
    this.captionRunner.stop();
    if (this.audio) {
      try {
        this.audio.pause();
        this.audio.currentTime = 0;
        this.audio.onended = null;
        this.audio.onerror = null;
        this.audio.ontimeupdate = null;
      } catch {
        // ignore
      }
      this.audio = null;
    }
  }

  setMuted(muted: boolean): void {
    this.muted = muted;
    if (muted) {
      this.activeLevelCallback?.(0, 0);
    }
    if (this.audio) {
      this.audio.muted = muted;
    }
  }

  prime(): void {
    if (typeof window === 'undefined' || typeof Audio === 'undefined') return;
    if (!this.sharedAudio) {
      this.sharedAudio = new Audio();
    }
    this.ensureAnalyserConnected(this.sharedAudio);
    if (this.audioCtx && this.audioCtx.state === 'suspended') {
      void this.audioCtx.resume().catch(() => {});
    }
  }

  setPlaybackRate(rateMultiplier: number): void {
    this.rateMultiplier = Math.max(0.5, Math.min(2.0, rateMultiplier || 1));
    this.captionRunner.setRate(this.rateMultiplier);
    if (this.audio) {
      this.audio.playbackRate = this.rateMultiplier;
    }
  }

  destroy(): void {
    this.stop();
    this.activeLevelCallback = undefined;
    if (this.audioCtx) {
      try {
        void this.audioCtx.close();
      } catch {
        // ignore
      }
      this.audioCtx = null;
      this.analyserNode = null;
      this.freqBins = null;
    }
    if (this.sharedAudio) {
      try {
        this.sharedAudio.pause();
        this.sharedAudio.removeAttribute('src');
        this.sharedAudio.load();
      } catch {
        // ignore
      }
      this.sharedAudio = null;
    }
  }
}

/**
 * Adapter 3: Cloud Neural TTS proxy (ElevenLabs / OpenAI TTS) with in-memory ObjectURL cache
 * and automatic `URL.revokeObjectURL` cleanup on destroy.
 */
export class ExternalTtsVoiceAdapter implements VoiceAdapter {
  readonly name = 'external-tts';
  private config: VoiceEngineConfig;
  private cache = new Map<string, string>();
  private audio: HTMLAudioElement | null = null;
  private captionRunner = new TimedCaptionRunner();
  private muted = false;
  private rateMultiplier = 1;
  private runId = 0;
  private fetchImpl: typeof fetch;
  private audioFactory: (url: string) => HTMLAudioElement;
  private createObjectUrlImpl: (blob: Blob) => string;
  private revokeObjectUrlImpl: (url: string) => void;

  constructor(
    config: VoiceEngineConfig,
    deps?: {
      fetchImpl?: typeof fetch;
      audioFactory?: (url: string) => HTMLAudioElement;
      createObjectUrlImpl?: (blob: Blob) => string;
      revokeObjectUrlImpl?: (url: string) => void;
    }
  ) {
    this.config = config;
    this.fetchImpl = deps?.fetchImpl || globalThis.fetch.bind(globalThis);
    this.audioFactory =
      deps?.audioFactory ||
      ((url: string) => {
        if (typeof Audio === 'undefined') {
          throw new Error('HTMLAudioElement is not available in this environment.');
        }
        return new Audio(url);
      });
    this.createObjectUrlImpl = deps?.createObjectUrlImpl || URL.createObjectURL.bind(URL);
    this.revokeObjectUrlImpl = deps?.revokeObjectUrlImpl || URL.revokeObjectURL.bind(URL);
  }

  async speak(params: VoiceSpeakParams): Promise<void> {
    this.stop();
    const myRunId = ++this.runId;
    this.muted = params.muted;
    this.rateMultiplier = params.rateMultiplier;

    const text = params.lang === 'ar' ? params.step.narrationAr : params.step.narrationEn;
    const chunks = splitTextIntoSpeechChunks(text, 165);
    const ttsCfg = this.config.externalTts;

    if (!ttsCfg?.endpointUrl) {
      this.captionRunner.start(chunks, params.lang, this.rateMultiplier, params.callbacks);
      return;
    }

    const voiceId = params.lang === 'ar' ? ttsCfg.voiceIdAr : ttsCfg.voiceIdEn;
    const cacheKey = `${params.lang}:${voiceId || 'default'}:${params.step.id}:${text}`;

    try {
      let objectUrl = this.cache.get(cacheKey);
      if (!objectUrl) {
        const headers: Record<string, string> = {
          'Content-Type': 'application/json',
        };
        if (ttsCfg.apiKeyHeader) {
          headers['Authorization'] = ttsCfg.apiKeyHeader;
        }

        const response = await this.fetchImpl(ttsCfg.endpointUrl, {
          method: 'POST',
          headers,
          body: JSON.stringify({
            text,
            lang: params.lang,
            voiceId,
          }),
        });

        if (!response.ok) {
          throw new Error(`External TTS request failed with status ${response.status}`);
        }

        const blob = await response.blob();
        objectUrl = this.createObjectUrlImpl(blob);
        this.cache.set(cacheKey, objectUrl);
      }

      if (myRunId !== this.runId) return;

      const audio = this.audioFactory(objectUrl);
      this.audio = audio;
      audio.muted = this.muted;
      audio.playbackRate = Math.max(0.5, Math.min(2.0, this.rateMultiplier));

      if (chunks.length > 0) {
        params.callbacks?.onChunkChange?.(chunks[0], 0, chunks.length);
      }

      audio.ontimeupdate = () => {
        if (myRunId !== this.runId || chunks.length <= 1) return;
        const duration = audio.duration;
        if (!duration || !Number.isFinite(duration) || duration <= 0) return;
        const ratio = Math.min(0.999, Math.max(0, audio.currentTime / duration));
        const idx = Math.floor(ratio * chunks.length);
        params.callbacks?.onChunkChange?.(chunks[idx], idx, chunks.length);
      };

      audio.onended = () => {
        if (myRunId !== this.runId) return;
        params.callbacks?.onStatusChange?.('ended');
        params.callbacks?.onComplete?.();
      };

      audio.onerror = () => {
        if (myRunId !== this.runId) return;
        this.captionRunner.start(chunks, params.lang, this.rateMultiplier, params.callbacks);
      };

      params.callbacks?.onStatusChange?.('speaking');
      await audio.play();
    } catch (err) {
      if (myRunId !== this.runId) return;
      params.callbacks?.onError?.(err instanceof Error ? err : new Error(String(err)));
      this.captionRunner.start(chunks, params.lang, this.rateMultiplier, params.callbacks);
    }
  }

  pause(): void {
    this.captionRunner.pause();
    try {
      this.audio?.pause();
    } catch {
      // ignore
    }
  }

  resume(): void {
    this.captionRunner.resume();
    try {
      void this.audio?.play();
    } catch {
      // ignore
    }
  }

  stop(): void {
    this.runId += 1;
    this.captionRunner.stop();
    if (this.audio) {
      try {
        this.audio.pause();
        this.audio.currentTime = 0;
        this.audio.onended = null;
        this.audio.onerror = null;
        this.audio.ontimeupdate = null;
      } catch {
        // ignore
      }
      this.audio = null;
    }
  }

  setMuted(muted: boolean): void {
    this.muted = muted;
    if (this.audio) {
      this.audio.muted = muted;
    }
  }

  setPlaybackRate(rateMultiplier: number): void {
    this.rateMultiplier = Math.max(0.5, Math.min(2.0, rateMultiplier || 1));
    this.captionRunner.setRate(this.rateMultiplier);
    if (this.audio) {
      this.audio.playbackRate = this.rateMultiplier;
    }
  }

  getCacheSize(): number {
    return this.cache.size;
  }

  destroy(): void {
    this.stop();
    for (const url of this.cache.values()) {
      try {
        this.revokeObjectUrlImpl(url);
      } catch {
        // ignore
      }
    }
    this.cache.clear();
  }
}

/**
 * Factory creating a unified VoiceController backed by the configured VoiceAdapter.
 */
export function createVoiceEngine(config?: Partial<VoiceEngineConfig>): VoiceController {
  const merged: VoiceEngineConfig = {
    ...SHOWCASE_VOICE_CONFIG,
    ...config,
    externalTts: {
      ...SHOWCASE_VOICE_CONFIG.externalTts,
      ...config?.externalTts,
    } as VoiceEngineConfig['externalTts'],
  };

  let adapter: VoiceAdapter;
  switch (merged.provider) {
    case 'audio-file':
      adapter = new AudioFileVoiceAdapter();
      break;
    case 'external-tts':
      adapter = new ExternalTtsVoiceAdapter(merged);
      break;
    case 'web-speech':
    default:
      adapter = new WebSpeechVoiceAdapter(merged);
      break;
  }

  let muted = false;
  let rateMultiplier = 1;

  return {
    provider: merged.provider,
    speakStep(step, lang, callbacks) {
      return adapter.speak({
        step,
        lang,
        rateMultiplier,
        muted,
        callbacks,
      });
    },
    pause() {
      adapter.pause();
    },
    resume() {
      adapter.resume();
    },
    stop() {
      adapter.stop();
    },
    setMuted(nextMuted) {
      muted = nextMuted;
      adapter.setMuted(nextMuted);
    },
    setPlaybackRate(nextRate) {
      rateMultiplier = Math.max(0.5, Math.min(2.0, nextRate || 1));
      adapter.setPlaybackRate(rateMultiplier);
    },
    prime() {
      adapter.prime?.();
    },
    destroy() {
      adapter.destroy();
    },
  };
}
