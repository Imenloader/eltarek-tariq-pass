import { describe, it } from 'node:test';
import assert from 'node:assert/strict';

import {
  AudioFileVoiceAdapter,
  createVoiceEngine,
  ExternalTtsVoiceAdapter,
  resolveStepAudioUrl,
  selectBestVoice,
  SHOWCASE_VOICE_CONFIG,
  splitTextIntoSpeechChunks,
  WebSpeechVoiceAdapter,
} from './voiceEngine';
import { SHOWCASE_LOCAL_STORAGE_KEY, SHOWCASE_STEPS } from './showcaseScript';
import { ShowcaseStep, VoicePlaybackStatus } from './types';

function createMockAudioElement() {
  const state = {
    src: '',
    muted: false,
    playbackRate: 1,
    currentTime: 0,
    duration: 10,
    played: false,
    paused: false,
    onended: null as null | (() => void),
    onerror: null as null | (() => void),
    ontimeupdate: null as null | (() => void),
    play: async () => {
      state.played = true;
      state.paused = false;
    },
    pause: () => {
      state.paused = true;
    },
  };
  return state;
}

describe('splitTextIntoSpeechChunks', () => {
  it('returns empty array for empty or whitespace text', () => {
    assert.deepEqual(splitTextIntoSpeechChunks('   \n\t  '), []);
  });

  it('keeps short Arabic and English text as a single chunk', () => {
    const ar = 'مرحباً بكم في منصة طارق باس التنفيذية.';
    const en = 'Welcome to the Tariq Pass executive showcase.';
    assert.deepEqual(splitTextIntoSpeechChunks(ar, 165), [ar]);
    assert.deepEqual(splitTextIntoSpeechChunks(en, 165), [en]);
  });

  it('splits long Arabic narration cleanly along punctuation without exceeding maxChars', () => {
    const sampleAr = SHOWCASE_STEPS[0].narrationAr;
    const chunks = splitTextIntoSpeechChunks(sampleAr, 165);
    assert.ok(chunks.length >= 2, 'Expected Arabic narration to split into multiple chunks');
    for (const chunk of chunks) {
      assert.ok(chunk.length <= 165, `Chunk exceeded 165 chars: ${chunk.length}`);
      assert.ok(chunk.trim().length > 0);
    }
  });

  it('splits long English narration cleanly along punctuation without exceeding maxChars', () => {
    const sampleEn = SHOWCASE_STEPS[4].narrationEn;
    const chunks = splitTextIntoSpeechChunks(sampleEn, 165);
    assert.ok(chunks.length >= 2, 'Expected English narration to split into multiple chunks');
    for (const chunk of chunks) {
      assert.ok(chunk.length <= 165, `Chunk exceeded 165 chars: ${chunk.length}`);
    }
  });
});

describe('selectBestVoice', () => {
  it('prefers ar-EG over ar-SA and generic ar voices', () => {
    const voices = [
      { lang: 'ar-SA', name: 'Saudi Voice', localService: true } as SpeechSynthesisVoice,
      { lang: 'ar-EG', name: 'Microsoft Salma Online (Natural)', localService: false } as SpeechSynthesisVoice,
      { lang: 'en-US', name: 'Google US English', localService: false } as SpeechSynthesisVoice,
    ];
    const pickedAr = selectBestVoice(voices, 'ar');
    assert.equal(pickedAr?.lang, 'ar-EG');

    const pickedEn = selectBestVoice(voices, 'en');
    assert.equal(pickedEn?.lang, 'en-US');
  });
});

describe('WebSpeechVoiceAdapter non-browser fallback', () => {
  it('gracefully falls back to timed captions in Node (no window.speechSynthesis) and cleans up on stop', async () => {
    const adapter = new WebSpeechVoiceAdapter(SHOWCASE_VOICE_CONFIG);
    const statuses: VoicePlaybackStatus[] = [];
    const seenChunks: string[] = [];

    await adapter.speak({
      step: SHOWCASE_STEPS[0],
      lang: 'en',
      rateMultiplier: 1,
      muted: false,
      callbacks: {
        onStatusChange: (s) => statuses.push(s),
        onChunkChange: (c) => seenChunks.push(c),
      },
    });

    assert.equal(statuses[0], 'speaking');
    assert.ok(seenChunks.length >= 1, 'Expected initial caption chunk immediately');

    adapter.pause();
    assert.equal(statuses[statuses.length - 1], 'paused');

    adapter.resume();
    assert.equal(statuses[statuses.length - 1], 'speaking');

    adapter.destroy();
  });
});

describe('AudioFileVoiceAdapter', () => {
  it('resolves explicit audioUrl or falls back to /audio/showcase/${lang}/${id}.mp3', () => {
    const baseStep: ShowcaseStep = SHOWCASE_STEPS[0];
    assert.equal(resolveStepAudioUrl(baseStep, 'ar'), '/audio/showcase/ar/hero.mp3');
    assert.equal(resolveStepAudioUrl(baseStep, 'en'), '/audio/showcase/en/hero.mp3');

    const customStep: ShowcaseStep = {
      ...baseStep,
      audioUrlAr: 'https://cdn.example.com/custom-ar.mp3',
      audioUrlEn: 'https://cdn.example.com/custom-en.mp3',
    };
    assert.equal(resolveStepAudioUrl(customStep, 'ar'), 'https://cdn.example.com/custom-ar.mp3');
    assert.equal(resolveStepAudioUrl(customStep, 'en'), 'https://cdn.example.com/custom-en.mp3');
  });

  it('plays HTMLAudioElement, applies mute/rate, and triggers completion on audio.onended', async () => {
    let createdUrl = '';
    const mockAudio = createMockAudioElement();
    const adapter = new AudioFileVoiceAdapter((url) => {
      createdUrl = url;
      mockAudio.src = url;
      return mockAudio as unknown as HTMLAudioElement;
    });

    let completed = false;
    const statuses: VoicePlaybackStatus[] = [];

    await adapter.speak({
      step: SHOWCASE_STEPS[1],
      lang: 'ar',
      rateMultiplier: 1.2,
      muted: false,
      callbacks: {
        onStatusChange: (s) => statuses.push(s),
        onComplete: () => {
          completed = true;
        },
      },
    });

    assert.equal(createdUrl, '/audio/showcase/ar/catalog.mp3');
    assert.equal(mockAudio.played, true);
    assert.equal(mockAudio.playbackRate, 1.2);
    assert.equal(statuses[0], 'speaking');

    adapter.setMuted(true);
    assert.equal(mockAudio.muted, true);

    mockAudio.onended?.();
    assert.equal(completed, true);
    assert.equal(statuses[statuses.length - 1], 'ended');

    adapter.destroy();
  });
});

describe('ExternalTtsVoiceAdapter', () => {
  it('POSTs { text, lang, voiceId }, caches ObjectURLs, and revokes all URLs on destroy()', async () => {
    let fetchCalls = 0;
    let lastBody: Record<string, unknown> | null = null;
    const revokedUrls: string[] = [];
    const mockAudio = createMockAudioElement();

    const mockFetch = (async (_url: unknown, init?: RequestInit) => {
      fetchCalls += 1;
      lastBody = JSON.parse(String(init?.body || '{}'));
      return {
        ok: true,
        status: 200,
        blob: async () => new Blob(['fake-audio'], { type: 'audio/mpeg' }),
      } as unknown as Response;
    }) as typeof fetch;

    const adapter = new ExternalTtsVoiceAdapter(
      {
        ...SHOWCASE_VOICE_CONFIG,
        provider: 'external-tts',
        externalTts: {
          endpointUrl: 'https://tts.example.com/synthesize',
          apiKeyHeader: 'Bearer test-key',
          voiceIdAr: 'ar-voice-1',
          voiceIdEn: 'en-voice-1',
        },
      },
      {
        fetchImpl: mockFetch,
        audioFactory: () => mockAudio as unknown as HTMLAudioElement,
        createObjectUrlImpl: () => `blob:mock-audio-${fetchCalls}`,
        revokeObjectUrlImpl: (url) => revokedUrls.push(url),
      }
    );

    await adapter.speak({
      step: SHOWCASE_STEPS[2],
      lang: 'en',
      rateMultiplier: 1.0,
      muted: false,
    });

    assert.equal(fetchCalls, 1);
    assert.deepEqual(lastBody, {
      text: SHOWCASE_STEPS[2].narrationEn,
      lang: 'en',
      voiceId: 'en-voice-1',
    });
    assert.equal(adapter.getCacheSize(), 1);

    // Second call for the same step/lang must hit cache (no second fetch)
    await adapter.speak({
      step: SHOWCASE_STEPS[2],
      lang: 'en',
      rateMultiplier: 1.0,
      muted: false,
    });
    assert.equal(fetchCalls, 1);

    adapter.destroy();
    assert.equal(adapter.getCacheSize(), 0);
    assert.deepEqual(revokedUrls, ['blob:mock-audio-1']);
  });
});

describe('createVoiceEngine factory', () => {
  it('creates controller matching requested provider', () => {
    const defaultEngine = createVoiceEngine();
    assert.equal(defaultEngine.provider, SHOWCASE_VOICE_CONFIG.provider);
    defaultEngine.destroy();

    const webEngine = createVoiceEngine({ provider: 'web-speech' });
    assert.equal(webEngine.provider, 'web-speech');
    webEngine.destroy();

    const fileEngine = createVoiceEngine({ provider: 'audio-file' });
    assert.equal(fileEngine.provider, 'audio-file');
    fileEngine.destroy();
  });
});

describe('SHOWCASE_STEPS integrity (11 choreographed stations)', () => {
  const expectedTourIds = [
    'tour-hero',
    'tour-catalog',
    'tour-comparator',
    'tour-reev-calc',
    'tour-finance-rails',
    'tour-passport-pdi',
    'tour-maps-hub',
    'tour-aua-b2b',
    'tour-aftersales-3s',
    'tour-nexus-ops',
    'tour-strategy-roi',
  ];

  it('has exact localStorage key and 11 ordered stations with unique ids and exact tourIds', () => {
    assert.equal(SHOWCASE_LOCAL_STORAGE_KEY, 'eltarek_tariq_pass_showcase_seen_v1');
    assert.equal(SHOWCASE_STEPS.length, 11);

    const ids = new Set<string>();
    const tourIds = SHOWCASE_STEPS.map((s) => s.target.tourId);
    assert.deepEqual(tourIds, expectedTourIds);

    SHOWCASE_STEPS.forEach((step, idx) => {
      assert.equal(step.order, idx + 1);
      assert.ok(!ids.has(step.id), `Duplicate step id: ${step.id}`);
      ids.add(step.id);

      assert.ok(step.badgeAr.trim().length > 0, `Empty badgeAr on ${step.id}`);
      assert.ok(step.badgeEn.trim().length > 0, `Empty badgeEn on ${step.id}`);
      assert.ok(step.titleAr.trim().length > 0, `Empty titleAr on ${step.id}`);
      assert.ok(step.titleEn.trim().length > 0, `Empty titleEn on ${step.id}`);
      assert.ok(step.narrationAr.trim().length >= 80, `Short narrationAr on ${step.id}`);
      assert.ok(step.narrationEn.trim().length >= 80, `Short narrationEn on ${step.id}`);
    });
  });

  it('configures management mode flags on Nexus and Strategy stations', () => {
    const nexusStep = SHOWCASE_STEPS.find((s) => s.id === 'nexus_ops');
    const strategyStep = SHOWCASE_STEPS.find((s) => s.id === 'strategy_roi');
    assert.equal(nexusStep?.target.requiresManagementMode, true);
    assert.equal(nexusStep?.target.nexusSubTab, 'command');
    assert.equal(strategyStep?.target.requiresManagementMode, true);
    assert.equal(strategyStep?.target.strategySubTab, 'pitch_value');
  });

  it('enforces Evidence Governance on AUA/Leader #71 and 72-source transparency', () => {
    const auaStep = SHOWCASE_STEPS.find((s) => s.id === 'aua_b2b');
    const heroStep = SHOWCASE_STEPS.find((s) => s.id === 'hero');
    const strategyStep = SHOWCASE_STEPS.find((s) => s.id === 'strategy_roi');

    assert.ok(auaStep, 'aua_b2b station must exist');
    assert.ok(!auaStep.narrationEn.includes('ranked #71'), 'Must not claim #71 is a regional dealer rank');
    assert.ok(!auaStep.narrationAr.includes('بترتيب ٧١'), 'Must not claim ٧١ is a dealer rank');
    assert.ok(auaStep.narrationEn.includes('FRA Registration #71'), 'Must cite Leader FRA Registration #71');
    assert.ok(auaStep.narrationEn.includes('Incolease'), 'Must cite Incolease B2B');
    assert.ok(auaStep.narrationEn.includes('AUA Used Cars'), 'Must describe AUA Used Cars & Trade-In');

    assert.ok(heroStep && !heroStep.narrationEn.includes('16% market share'), 'Must not claim unverified 16% market share');
    assert.ok(strategyStep?.narrationEn.includes('72 verified sources'), 'Must cite 72 verified sources (S-001–S-072)');
  });
});
