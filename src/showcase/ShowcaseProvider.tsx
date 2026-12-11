import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import {
  ShowcaseProviderProps,
  ShowcaseUiSnapshot,
  VoicePlaybackStatus,
} from './types';
import { SHOWCASE_LOCAL_STORAGE_KEY, SHOWCASE_STEPS } from './showcaseScript';
import { createVoiceEngine, VoiceController } from './voiceEngine';
import { HighlightRect, ShowcaseOverlay } from './ShowcaseOverlay';

export interface ShowcaseContextValue {
  isActive: boolean;
  isWelcomeOpen: boolean;
  startTour: (startIndex?: number) => void;
  stopTour: () => void;
  dismissWelcome: () => void;
  nextStep: () => void;
  prevStep: () => void;
  togglePlayPause: () => void;
  toggleMute: () => void;
  setSpeed: (rate: number) => void;
  goToStep: (index: number) => void;
  currentStepIndex: number;
  totalSteps: number;
  playbackStatus: VoicePlaybackStatus;
  isMuted: boolean;
  playbackRate: number;
}

const ShowcaseContext = createContext<ShowcaseContextValue | null>(null);

function safeReadSeenFlag(): boolean {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return true;
    return window.localStorage.getItem(SHOWCASE_LOCAL_STORAGE_KEY) === 'true';
  } catch {
    return true;
  }
}

function safeMarkSeenFlag(): void {
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      window.localStorage.setItem(SHOWCASE_LOCAL_STORAGE_KEY, 'true');
    }
  } catch {
    // ignore storage errors in private browsing
  }
}

export const ShowcaseProvider: React.FC<ShowcaseProviderProps> = ({
  lang,
  themeMode,
  getUiSnapshot,
  applyTarget,
  restoreSnapshot,
  children,
}) => {
  const [isActive, setIsActive] = useState(false);
  const [isWelcomeOpen, setIsWelcomeOpen] = useState<boolean>(() => !safeReadSeenFlag());
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [playbackStatus, setPlaybackStatus] = useState<VoicePlaybackStatus>('idle');
  const [isMuted, setIsMuted] = useState(false);
  const [playbackRate, setPlaybackRate] = useState<number>(1);
  const [activeSubtitle, setActiveSubtitle] = useState('');
  const [highlightRect, setHighlightRect] = useState<HighlightRect | null>(null);
  const [viewportHeight, setViewportHeight] = useState<number>(() =>
    typeof window !== 'undefined' ? window.innerHeight : 800
  );

  const voiceRef = useRef<VoiceController | null>(null);
  const savedSnapshotRef = useRef<ShowcaseUiSnapshot | null>(null);
  const autoAdvanceTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const acquireCleanupRef = useRef<(() => void) | null>(null);
  const isActiveRef = useRef(isActive);
  const currentStepIndexRef = useRef(currentStepIndex);
  const langRef = useRef(lang);

  // Keep latest callbacks in refs so effects never re-trigger unnecessarily
  const getUiSnapshotRef = useRef(getUiSnapshot);
  const applyTargetRef = useRef(applyTarget);
  const restoreSnapshotRef = useRef(restoreSnapshot);

  getUiSnapshotRef.current = getUiSnapshot;
  applyTargetRef.current = applyTarget;
  restoreSnapshotRef.current = restoreSnapshot;
  isActiveRef.current = isActive;
  currentStepIndexRef.current = currentStepIndex;
  langRef.current = lang;

  const getVoiceController = useCallback((): VoiceController => {
    if (!voiceRef.current) {
      voiceRef.current = createVoiceEngine();
    }
    return voiceRef.current;
  }, []);

  const clearAutoAdvance = useCallback(() => {
    if (autoAdvanceTimerRef.current) {
      clearTimeout(autoAdvanceTimerRef.current);
      autoAdvanceTimerRef.current = null;
    }
  }, []);

  const clearTargetAcquisition = useCallback(() => {
    if (acquireCleanupRef.current) {
      acquireCleanupRef.current();
      acquireCleanupRef.current = null;
    }
  }, []);

  const acquireTargetElement = useCallback(
    (tourId: string) => {
      clearTargetAcquisition();
      setHighlightRect(null);

      if (typeof document === 'undefined' || typeof window === 'undefined') {
        return;
      }

      const selector = `[data-tour-id="${tourId}"]`;
      let disposed = false;
      let observer: MutationObserver | null = null;
      let resizeObserver: ResizeObserver | null = null;
      let rafId: number | null = null;
      let deadlineTimer: ReturnType<typeof setTimeout> | null = null;
      let activeEl: HTMLElement | null = null;
      let hasScrolledToEl = false;

      const measure = () => {
        if (disposed || !activeEl) return;
        const rect = activeEl.getBoundingClientRect();
        if (rect.width > 0 && rect.height > 0) {
          setHighlightRect({
            top: rect.top,
            left: rect.left,
            width: rect.width,
            height: rect.height,
          });
        }
        setViewportHeight(window.innerHeight);
      };

      const scheduleMeasure = () => {
        if (disposed) return;
        if (rafId !== null) cancelAnimationFrame(rafId);
        rafId = requestAnimationFrame(() => {
          rafId = null;
          measure();
        });
      };

      const bindElement = (el: HTMLElement) => {
        if (disposed) return;
        activeEl = el;
        if (observer) {
          observer.disconnect();
          observer = null;
        }
        if (deadlineTimer) {
          clearTimeout(deadlineTimer);
          deadlineTimer = null;
        }

        if (!hasScrolledToEl) {
          hasScrolledToEl = true;
          try {
            el.scrollIntoView({ behavior: 'smooth', block: 'center', inline: 'nearest' });
          } catch {
            el.scrollIntoView();
          }
        }

        measure();
        // Re-measure after smooth scroll settles
        setTimeout(measure, 350);
        setTimeout(measure, 750);

        window.addEventListener('scroll', scheduleMeasure, { passive: true, capture: true });
        window.addEventListener('resize', scheduleMeasure, { passive: true });

        if (typeof ResizeObserver !== 'undefined') {
          resizeObserver = new ResizeObserver(scheduleMeasure);
          resizeObserver.observe(el);
        }
      };

      const tryFind = (): boolean => {
        const found = document.querySelector<HTMLElement>(selector);
        if (found) {
          bindElement(found);
          return true;
        }
        return false;
      };

      if (!tryFind()) {
        if (typeof MutationObserver !== 'undefined') {
          observer = new MutationObserver(() => {
            tryFind();
          });
          observer.observe(document.body, {
            childList: true,
            subtree: true,
            attributes: true,
            attributeFilter: ['data-tour-id'],
          });
        }

        const pollUntil = Date.now() + 2500;
        const pollTick = () => {
          if (disposed || activeEl) return;
          if (tryFind()) return;
          if (Date.now() < pollUntil) {
            rafId = requestAnimationFrame(pollTick);
          }
        };
        rafId = requestAnimationFrame(pollTick);

        deadlineTimer = setTimeout(() => {
          if (observer) {
            observer.disconnect();
            observer = null;
          }
        }, 2500);
      }

      acquireCleanupRef.current = () => {
        disposed = true;
        if (observer) observer.disconnect();
        if (resizeObserver) resizeObserver.disconnect();
        if (rafId !== null) cancelAnimationFrame(rafId);
        if (deadlineTimer) clearTimeout(deadlineTimer);
        window.removeEventListener('scroll', scheduleMeasure, true);
        window.removeEventListener('resize', scheduleMeasure);
      };
    },
    [clearTargetAcquisition]
  );

  const runStep = useCallback(
    (index: number, activeLang: 'ar' | 'en') => {
      const clamped = Math.max(0, Math.min(SHOWCASE_STEPS.length - 1, index));
      const step = SHOWCASE_STEPS[clamped];

      clearAutoAdvance();
      setCurrentStepIndex(clamped);
      currentStepIndexRef.current = clamped;
      setActiveSubtitle(activeLang === 'ar' ? step.narrationAr : step.narrationEn);

      // Apply UI target & acquire highlight element
      applyTargetRef.current(step.target);
      acquireTargetElement(step.target.tourId);

      // Trigger voice narration synchronously so browser gesture policy is honored
      const controller = getVoiceController();
      void controller.speakStep(step, activeLang, {
        onStatusChange: (status) => {
          setPlaybackStatus(status);
        },
        onChunkChange: (chunkText) => {
          setActiveSubtitle(chunkText);
        },
        onComplete: () => {
          if (!isActiveRef.current) return;
          if (clamped < SHOWCASE_STEPS.length - 1) {
            clearAutoAdvance();
            autoAdvanceTimerRef.current = setTimeout(() => {
              if (isActiveRef.current) {
                runStep(clamped + 1, langRef.current);
              }
            }, 900);
          }
        },
      });
    },
    [acquireTargetElement, clearAutoAdvance, getVoiceController]
  );

  const stopTour = useCallback(() => {
    clearAutoAdvance();
    clearTargetAcquisition();
    voiceRef.current?.stop();
    setIsActive(false);
    isActiveRef.current = false;
    setPlaybackStatus('idle');
    setHighlightRect(null);
    setActiveSubtitle('');

    if (savedSnapshotRef.current) {
      const snapshot = savedSnapshotRef.current;
      savedSnapshotRef.current = null;
      restoreSnapshotRef.current(snapshot);
    }
  }, [clearAutoAdvance, clearTargetAcquisition]);

  const dismissWelcome = useCallback(() => {
    safeMarkSeenFlag();
    setIsWelcomeOpen(false);
  }, []);

  const startTour = useCallback(
    (startIndex = 0) => {
      safeMarkSeenFlag();
      setIsWelcomeOpen(false);

      if (!isActiveRef.current) {
        savedSnapshotRef.current = getUiSnapshotRef.current();
      }
      setIsActive(true);
      isActiveRef.current = true;
      runStep(startIndex, langRef.current);
    },
    [runStep]
  );

  const nextStep = useCallback(() => {
    if (!isActiveRef.current) return;
    if (currentStepIndexRef.current < SHOWCASE_STEPS.length - 1) {
      runStep(currentStepIndexRef.current + 1, langRef.current);
    } else {
      stopTour();
    }
  }, [runStep, stopTour]);

  const prevStep = useCallback(() => {
    if (!isActiveRef.current) return;
    if (currentStepIndexRef.current > 0) {
      runStep(currentStepIndexRef.current - 1, langRef.current);
    }
  }, [runStep]);

  const goToStep = useCallback(
    (index: number) => {
      if (!isActiveRef.current) {
        startTour(index);
        return;
      }
      runStep(index, langRef.current);
    },
    [runStep, startTour]
  );

  const togglePlayPause = useCallback(() => {
    if (!isActiveRef.current) return;
    const controller = getVoiceController();
    if (playbackStatus === 'speaking') {
      clearAutoAdvance();
      controller.pause();
      setPlaybackStatus('paused');
    } else if (playbackStatus === 'paused') {
      controller.resume();
      setPlaybackStatus('speaking');
    } else {
      // Ended or idle -> replay current step
      runStep(currentStepIndexRef.current, langRef.current);
    }
  }, [clearAutoAdvance, getVoiceController, playbackStatus, runStep]);

  const toggleMute = useCallback(() => {
    const nextMuted = !isMuted;
    setIsMuted(nextMuted);
    const controller = getVoiceController();
    controller.setMuted(nextMuted);
    // Restart current station cleanly so mute/unmute takes immediate effect on Web Speech
    if (isActiveRef.current) {
      runStep(currentStepIndexRef.current, langRef.current);
    }
  }, [getVoiceController, isMuted, runStep]);

  const setSpeed = useCallback(
    (rate: number) => {
      const safeRate = rate === 1.2 ? 1.2 : 1;
      setPlaybackRate(safeRate);
      const controller = getVoiceController();
      controller.setPlaybackRate(safeRate);
      if (isActiveRef.current) {
        runStep(currentStepIndexRef.current, langRef.current);
      }
    },
    [getVoiceController, runStep]
  );

  const handleToggleSpeed = useCallback(() => {
    setSpeed(playbackRate === 1 ? 1.2 : 1);
  }, [playbackRate, setSpeed]);

  // Re-narrate active station if the user switches language mid-tour
  const prevLangRef = useRef(lang);
  useEffect(() => {
    if (prevLangRef.current !== lang) {
      prevLangRef.current = lang;
      if (isActiveRef.current) {
        runStep(currentStepIndexRef.current, lang);
      }
    }
  }, [lang, runStep]);

  // Global Esc handler for both Welcome Gate and Active Tour
  useEffect(() => {
    if (!isActive && !isWelcomeOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        if (isActiveRef.current) {
          stopTour();
        } else {
          dismissWelcome();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isActive, isWelcomeOpen, stopTour, dismissWelcome]);

  // Full cleanup on unmount
  useEffect(() => {
    return () => {
      clearAutoAdvance();
      clearTargetAcquisition();
      voiceRef.current?.destroy();
      voiceRef.current = null;
      if (isActiveRef.current && savedSnapshotRef.current) {
        const snapshot = savedSnapshotRef.current;
        savedSnapshotRef.current = null;
        restoreSnapshotRef.current(snapshot);
      }
    };
  }, [clearAutoAdvance, clearTargetAcquisition]);

  const contextValue = useMemo<ShowcaseContextValue>(
    () => ({
      isActive,
      isWelcomeOpen,
      startTour,
      stopTour,
      dismissWelcome,
      nextStep,
      prevStep,
      togglePlayPause,
      toggleMute,
      setSpeed,
      goToStep,
      currentStepIndex,
      totalSteps: SHOWCASE_STEPS.length,
      playbackStatus,
      isMuted,
      playbackRate,
    }),
    [
      isActive,
      isWelcomeOpen,
      startTour,
      stopTour,
      dismissWelcome,
      nextStep,
      prevStep,
      togglePlayPause,
      toggleMute,
      setSpeed,
      goToStep,
      currentStepIndex,
      playbackStatus,
      isMuted,
      playbackRate,
    ]
  );

  const currentStep = SHOWCASE_STEPS[currentStepIndex] || SHOWCASE_STEPS[0];

  return (
    <ShowcaseContext.Provider value={contextValue}>
      {children}
      <ShowcaseOverlay
        lang={lang}
        themeMode={themeMode}
        isActive={isActive}
        isWelcomeOpen={isWelcomeOpen}
        currentStep={currentStep}
        currentStepIndex={currentStepIndex}
        totalSteps={SHOWCASE_STEPS.length}
        playbackStatus={playbackStatus}
        isMuted={isMuted}
        playbackRate={playbackRate}
        activeSubtitle={activeSubtitle}
        highlightRect={highlightRect}
        viewportHeight={viewportHeight}
        onStartTour={() => startTour(0)}
        onDismissWelcome={dismissWelcome}
        onStopTour={stopTour}
        onNextStep={nextStep}
        onPrevStep={prevStep}
        onGoToStep={goToStep}
        onTogglePlayPause={togglePlayPause}
        onToggleMute={toggleMute}
        onToggleSpeed={handleToggleSpeed}
      />
    </ShowcaseContext.Provider>
  );
};

export function useShowcase(): ShowcaseContextValue {
  const ctx = useContext(ShowcaseContext);
  if (!ctx) {
    throw new Error('useShowcase must be used within a ShowcaseProvider');
  }
  return ctx;
}
