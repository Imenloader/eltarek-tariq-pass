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
import {
  SHOWCASE_CHAPTERS,
  SHOWCASE_LOCAL_STORAGE_KEY,
  SHOWCASE_STEPS,
} from './showcaseScript';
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
    const sampleAr = SHOWCASE_STEPS[8].narrationAr;
    const chunks = splitTextIntoSpeechChunks(sampleAr, 140);
    assert.ok(chunks.length >= 2, 'Expected Arabic narration to split into multiple chunks');
    for (const chunk of chunks) {
      assert.ok(chunk.length <= 140, `Chunk exceeded 140 chars: ${chunk.length}`);
      assert.ok(chunk.trim().length > 0);
    }
  });

  it('splits long English narration cleanly along punctuation without exceeding maxChars', () => {
    const sampleEn = SHOWCASE_STEPS[8].narrationEn;
    const chunks = splitTextIntoSpeechChunks(sampleEn, 140);
    assert.ok(chunks.length >= 2, 'Expected English narration to split into multiple chunks');
    for (const chunk of chunks) {
      assert.ok(chunk.length <= 140, `Chunk exceeded 140 chars: ${chunk.length}`);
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
    assert.equal(resolveStepAudioUrl(baseStep, 'ar'), '/audio/showcase/ar/ch1_entry_filter.mp3');
    assert.equal(resolveStepAudioUrl(baseStep, 'en'), '/audio/showcase/en/ch1_entry_filter.mp3');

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

    assert.equal(createdUrl, '/audio/showcase/ar/ch1_catalog_clarity.mp3');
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

describe('SHOWCASE_STEPS integrity (5 chapters · 12 interactive scenes)', () => {
  const expectedTourIds = [
    'tour-hero',
    'tour-catalog-grid',
    'tour-btn-select-dfsk-e5-plus-2027',
    'tour-btn-compare-dfsk-e5-plus-2027',
    'tour-comparator',
    'tour-finance-rails',
    'tour-pdi-preview',
    'tour-passport-card',
    'tour-branch-BR-12',
    'tour-aua-syndication',
    'tour-nexus-radar',
    'tour-strategy-roi',
  ];

  it('has exact localStorage key, 5 chapters, and 12 ordered interactive scenes', () => {
    assert.equal(SHOWCASE_LOCAL_STORAGE_KEY, 'eltarek_tariq_pass_showcase_seen_v1');
    assert.equal(SHOWCASE_CHAPTERS.length, 5);
    assert.deepEqual(
      SHOWCASE_CHAPTERS.map((c) => c.chapter),
      [1, 2, 3, 4, 5]
    );
    assert.equal(SHOWCASE_STEPS.length, 12);

    const ids = new Set<string>();
    const tourIds = SHOWCASE_STEPS.map((s) => s.target.tourId);
    assert.deepEqual(tourIds, expectedTourIds);

    SHOWCASE_STEPS.forEach((step, idx) => {
      assert.equal(step.order, idx + 1);
      assert.ok(step.chapter >= 1 && step.chapter <= 5);
      assert.ok(!ids.has(step.id), `Duplicate step id: ${step.id}`);
      ids.add(step.id);

      assert.ok(step.badgeAr.trim().length > 0, `Empty badgeAr on ${step.id}`);
      assert.ok(step.badgeEn.trim().length > 0, `Empty badgeEn on ${step.id}`);
      assert.ok(step.titleAr.trim().length > 0, `Empty titleAr on ${step.id}`);
      assert.ok(step.titleEn.trim().length > 0, `Empty titleEn on ${step.id}`);
      assert.ok(step.narrationAr.trim().length >= 40, `Too short narrationAr on ${step.id}`);
      assert.ok(step.narrationAr.trim().length <= 260, `Too dense narrationAr on ${step.id}: ${step.narrationAr.length}`);
      assert.ok(step.narrationEn.trim().length >= 40, `Too short narrationEn on ${step.id}`);
      assert.ok(step.narrationEn.trim().length <= 260, `Too dense narrationEn on ${step.id}: ${step.narrationEn.length}`);

      // Verify full Arabic Tashkeel vocalization on spokenAr for 100% accurate TTS pronunciation
      assert.ok(step.spokenAr && step.spokenAr.trim().length > 0, `Missing spokenAr on ${step.id}`);
      const tashkeelCount = (step.spokenAr.match(/[\u064B-\u0652]/g) || []).length;
      assert.ok(tashkeelCount >= 15, `Expected full Arabic Tashkeel on ${step.id}, got ${tashkeelCount}`);

      // Guardrail: interactive clicks must NEVER trigger live bookings, vouchers, or CRM submissions
      if (step.interaction) {
        assert.ok(!step.interaction.clickTourId.includes('submit'));
        assert.ok(!step.interaction.clickTourId.includes('issue'));
        assert.ok(!step.interaction.clickTourId.includes('book'));
      }
    });

    const totalEstimatedSeconds = SHOWCASE_STEPS.reduce((acc, s) => acc + s.estimatedSeconds, 0);
    assert.ok(
      totalEstimatedSeconds >= 120 && totalEstimatedSeconds <= 240,
      `Expected concise light walkthrough runtime (<= 4 min), got ${totalEstimatedSeconds}s`
    );
  });

  it('configures management mode flags on Chapter 5 Executive scenes', () => {
    const nexusStep = SHOWCASE_STEPS.find((s) => s.id === 'ch5_nexus_ops');
    const strategyStep = SHOWCASE_STEPS.find((s) => s.id === 'ch5_pilot_study');
    assert.equal(nexusStep?.target.requiresManagementMode, true);
    assert.equal(nexusStep?.target.nexusSubTab, 'command');
    assert.equal(strategyStep?.target.requiresManagementMode, true);
    assert.equal(strategyStep?.target.strategySubTab, 'pitch_value');
  });

  it('enforces Evidence Governance across pricing, Maps, AUA/Leader #71, and Baseline disclosures', () => {
    const pricingStep = SHOWCASE_STEPS.find((s) => s.id === 'ch4_gap_pricing');
    const mapsStep = SHOWCASE_STEPS.find((s) => s.id === 'ch4_gap_maps');
    const auaStep = SHOWCASE_STEPS.find((s) => s.id === 'ch4_gap_aua');
    const strategyStep = SHOWCASE_STEPS.find((s) => s.id === 'ch5_pilot_study');

    assert.ok(pricingStep, 'ch4_gap_pricing must exist');
    assert.ok(pricingStep.narrationEn.includes('S-024') && pricingStep.narrationEn.includes('S-072'));
    assert.ok(!pricingStep.narrationEn.toLowerCase().includes('lacks prices'));

    assert.ok(mapsStep, 'ch4_gap_maps must exist');
    assert.ok(mapsStep.narrationEn.includes('17 listings') && mapsStep.narrationEn.includes('14 physical sites'));
    assert.ok(mapsStep.narrationEn.includes('3.1 stars'));

    assert.ok(auaStep, 'ch4_gap_aua scene must exist');
    assert.ok(!auaStep.narrationEn.includes('ranked #71'));
    assert.ok(auaStep.narrationEn.includes('FRA #71'));
    assert.ok(auaStep.narrationEn.includes('Incolease'));

    assert.ok(strategyStep, 'ch5_pilot_study must exist');
    assert.ok(strategyStep.narrationEn.includes('Baseline: Not Available'));
    assert.ok(strategyStep.narrationEn.includes('60-day pilot'));
  });
});
