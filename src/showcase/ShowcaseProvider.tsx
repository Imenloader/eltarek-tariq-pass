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
  ShowcaseDemoMode,
  ShowcaseProviderProps,
  ShowcaseStep,
  ShowcaseUiSnapshot,
  VoicePlaybackStatus,
} from './types';
import {
  SHOWCASE_CHAPTERS,
  SHOWCASE_LOCAL_STORAGE_KEY,
  SHOWCASE_STEPS,
} from './showcaseScript';
import { createVoiceEngine, VoiceController } from './voiceEngine';
import { HighlightRect, PointerVisualState, ShowcaseOverlay } from './ShowcaseOverlay';

export interface ShowcaseContextValue {
  isActive: boolean;
  isWelcomeOpen: boolean;
  demoMode: ShowcaseDemoMode;
  startTour: (startIndex?: number) => void;
  stopTour: () => void;
  dismissWelcome: () => void;
  nextStep: () => void;
  prevStep: () => void;
  togglePlayPause: () => void;
  toggleMute: () => void;
  toggleDemoMode: () => void;
  setSpeed: (rate: number) => void;
  goToStep: (index: number) => void;
  currentStepIndex: number;
  totalSteps: number;
  playbackStatus: VoicePlaybackStatus;
  isMuted: boolean;
  playbackRate: number;
}

const ShowcaseContext = createContext<ShowcaseContextValue | null>(null);

const HIDDEN_POINTER: PointerVisualState = {
  visible: false,
  x: 0,
  y: 0,
  clicking: false,
  callout: '',
  waitingForPresenter: false,
};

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

function isElementVisible(el: HTMLElement | null): el is HTMLElement {
  if (!el) return false;
  const rect = el.getBoundingClientRect();
  return rect.width > 0 && rect.height > 0;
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
  const [demoMode, setDemoMode] = useState<ShowcaseDemoMode>('auto');
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [playbackStatus, setPlaybackStatus] = useState<VoicePlaybackStatus>('idle');
  const [isMuted, setIsMuted] = useState(false);
  const [playbackRate, setPlaybackRate] = useState<number>(1);
  const [activeSubtitle, setActiveSubtitle] = useState('');
  const [highlightRect, setHighlightRect] = useState<HighlightRect | null>(null);
  const [pointerState, setPointerState] = useState<PointerVisualState>(HIDDEN_POINTER);
  const [viewportHeight, setViewportHeight] = useState<number>(() =>
    typeof window !== 'undefined' ? window.innerHeight : 800
  );

  const voiceRef = useRef<VoiceController | null>(null);
  const savedSnapshotRef = useRef<ShowcaseUiSnapshot | null>(null);
  const autoAdvanceTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const acquireCleanupRef = useRef<(() => void) | null>(null);
  const choreographyCleanupsRef = useRef<Array<() => void>>([]);
  const stepRunIdRef = useRef(0);

  const isActiveRef = useRef(isActive);
  const currentStepIndexRef = useRef(currentStepIndex);
  const langRef = useRef(lang);
  const demoModeRef = useRef(demoMode);

  const getUiSnapshotRef = useRef(getUiSnapshot);
  const applyTargetRef = useRef(applyTarget);
  const restoreSnapshotRef = useRef(restoreSnapshot);

  getUiSnapshotRef.current = getUiSnapshot;
  applyTargetRef.current = applyTarget;
  restoreSnapshotRef.current = restoreSnapshot;
  isActiveRef.current = isActive;
  currentStepIndexRef.current = currentStepIndex;
  langRef.current = lang;
  demoModeRef.current = demoMode;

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

  const clearChoreography = useCallback(() => {
    stepRunIdRef.current += 1;
    for (const fn of choreographyCleanupsRef.current) {
      try {
        fn();
      } catch {
        // ignore cleanup errors
      }
    }
    choreographyCleanupsRef.current = [];
    setPointerState(HIDDEN_POINTER);
  }, []);

  const addChoreographyTimer = useCallback((fn: () => void, ms: number) => {
    const id = setTimeout(fn, ms);
    choreographyCleanupsRef.current.push(() => clearTimeout(id));
    return id;
  }, []);

  /**
   * Locks Spotlight onto `[data-tour-id="<tourId>"]`, scrolls smoothly to center it,
   * keeps rect updated across scroll/resize/animations, and optionally syncs the animated pointer.
   */
  const acquireTargetElement = useCallback(
    (
      tourId: string,
      options?: {
        followPointer?: boolean;
        callout?: string;
        waitingForPresenter?: boolean;
        onFound?: (el: HTMLElement) => void;
      }
    ) => {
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
      let settleT1: ReturnType<typeof setTimeout> | null = null;
      let settleT2: ReturnType<typeof setTimeout> | null = null;
      let activeEl: HTMLElement | null = null;
      let hasScrolledToEl = false;
      let notifiedFound = false;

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
          if (options?.followPointer) {
            setPointerState((prev) => ({
              ...prev,
              visible: true,
              x: Math.round(rect.left + rect.width * 0.5),
              y: Math.round(rect.top + rect.height * 0.5),
              callout: options.callout || prev.callout,
              waitingForPresenter: Boolean(options.waitingForPresenter),
            }));
          }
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
        settleT1 = setTimeout(measure, 320);
        settleT2 = setTimeout(measure, 680);

        window.addEventListener('scroll', scheduleMeasure, { passive: true, capture: true });
        window.addEventListener('resize', scheduleMeasure, { passive: true });

        if (typeof ResizeObserver !== 'undefined') {
          resizeObserver = new ResizeObserver(scheduleMeasure);
          resizeObserver.observe(el);
        }

        if (!notifiedFound) {
          notifiedFound = true;
          options?.onFound?.(el);
        }
      };

      const tryFind = (): boolean => {
        const found = document.querySelector<HTMLElement>(selector);
        if (found && isElementVisible(found)) {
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
            attributeFilter: ['data-tour-id', 'class'],
          });
        }

        const pollUntil = Date.now() + 2600;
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
        }, 2600);
      }

      acquireCleanupRef.current = () => {
        disposed = true;
        if (observer) observer.disconnect();
        if (resizeObserver) resizeObserver.disconnect();
        if (rafId !== null) cancelAnimationFrame(rafId);
        if (deadlineTimer) clearTimeout(deadlineTimer);
        if (settleT1) clearTimeout(settleT1);
        if (settleT2) clearTimeout(settleT2);
        window.removeEventListener('scroll', scheduleMeasure, true);
        window.removeEventListener('resize', scheduleMeasure);
      };
    },
    [clearTargetAcquisition]
  );

  /**
   * Waits briefly for a visible DOM element matching `[data-tour-id="..."]`
   * (supporting lazy-loaded tabs). Calls `onResolved(el | null)` once settled.
   */
  const waitForVisibleElement = useCallback(
    (tourId: string, timeoutMs: number, myRunId: number, onResolved: (el: HTMLElement | null) => void) => {
      if (typeof document === 'undefined') {
        onResolved(null);
        return;
      }

      const selector = `[data-tour-id="${tourId}"]`;
      const immediate = document.querySelector<HTMLElement>(selector);
      if (isElementVisible(immediate)) {
        onResolved(immediate);
        return;
      }

      let finished = false;
      let observer: MutationObserver | null = null;
      let rafId: number | null = null;
      let timerId: ReturnType<typeof setTimeout> | null = null;

      const cleanup = () => {
        finished = true;
        if (observer) observer.disconnect();
        if (rafId !== null) cancelAnimationFrame(rafId);
        if (timerId !== null) clearTimeout(timerId);
      };
      choreographyCleanupsRef.current.push(cleanup);

      const check = () => {
        if (finished || stepRunIdRef.current !== myRunId) return;
        const candidate = document.querySelector<HTMLElement>(selector);
        if (isElementVisible(candidate)) {
          cleanup();
          onResolved(candidate);
        }
      };

      if (typeof MutationObserver !== 'undefined') {
        observer = new MutationObserver(check);
        observer.observe(document.body, {
          childList: true,
          subtree: true,
          attributes: true,
          attributeFilter: ['data-tour-id'],
        });
      }

      const tick = () => {
        if (finished || stepRunIdRef.current !== myRunId) return;
        check();
        if (!finished) rafId = requestAnimationFrame(tick);
      };
      rafId = requestAnimationFrame(tick);

      timerId = setTimeout(() => {
        if (finished || stepRunIdRef.current !== myRunId) return;
        cleanup();
        onResolved(null);
      }, timeoutMs);
    },
    []
  );

  const speakCurrentStep = useCallback(
    (
      step: ShowcaseStep,
      clampedIndex: number,
      activeLang: 'ar' | 'en',
      myRunId: number,
      onNarrationFinished?: () => void
    ) => {
      if (!isActiveRef.current || stepRunIdRef.current !== myRunId) return;
      const controller = getVoiceController();
      void controller.speakStep(step, activeLang, {
        onStatusChange: (status) => {
          if (stepRunIdRef.current !== myRunId) return;
          setPlaybackStatus(status);
        },
        onChunkChange: (chunkText) => {
          if (stepRunIdRef.current !== myRunId) return;
          setActiveSubtitle(chunkText);
        },
        onComplete: () => {
          if (!isActiveRef.current || stepRunIdRef.current !== myRunId) return;
          if (onNarrationFinished) {
            onNarrationFinished();
            return;
          }
          if (clampedIndex < SHOWCASE_STEPS.length - 1) {
            clearAutoAdvance();
            autoAdvanceTimerRef.current = setTimeout(() => {
              if (isActiveRef.current && stepRunIdRef.current === myRunId) {
                runStepRef.current(clampedIndex + 1, langRef.current);
              }
            }, 750);
          }
        },
      });
    },
    [clearAutoAdvance, getVoiceController]
  );

  const runStep = useCallback(
    (index: number, activeLang: 'ar' | 'en') => {
      const clamped = Math.max(0, Math.min(SHOWCASE_STEPS.length - 1, index));
      const step = SHOWCASE_STEPS[clamped];

      clearAutoAdvance();
      clearTargetAcquisition();
      clearChoreography();
      voiceRef.current?.stop();

      const myRunId = ++stepRunIdRef.current;
      const mode = demoModeRef.current;

      setCurrentStepIndex(clamped);
      currentStepIndexRef.current = clamped;
      setActiveSubtitle(activeLang === 'ar' ? step.narrationAr : step.narrationEn);

      const interaction = step.interaction;

      // Case A: Scene without click interaction -> apply target, spotlight & narrate cleanly.
      if (!interaction) {
        applyTargetRef.current(step.target);
        acquireTargetElement(step.target.tourId);
        speakCurrentStep(step, clamped, activeLang, myRunId);
        return;
      }

      const callout = activeLang === 'ar' ? interaction.calloutAr : interaction.calloutEn;
      const glideMs = interaction.glideMs ?? 650;
      const settleMs = interaction.settleMs ?? 650;

      // Case B: 'after-narration' -> spotlight the real control, glide cursor onto it,
      // narrate short instruction ("اضغط هنا"), then click & reveal the result in next scene!
      if (interaction.timing === 'after-narration') {
        applyTargetRef.current(step.target);

        let clickedTargetEl: HTMLElement | null = null;
        let waitingListenerCleanup: (() => void) | null = null;

        acquireTargetElement(interaction.clickTourId, {
          followPointer: true,
          callout,
          waitingForPresenter: mode === 'presenter',
          onFound: (el) => {
            clickedTargetEl = el;
          },
        });

        speakCurrentStep(step, clamped, activeLang, myRunId, () => {
          if (stepRunIdRef.current !== myRunId || !isActiveRef.current) return;

          const liveEl =
            clickedTargetEl ||
            (typeof document !== 'undefined'
              ? document.querySelector<HTMLElement>(`[data-tour-id="${interaction.clickTourId}"]`)
              : null);

          if (demoModeRef.current === 'presenter' && isElementVisible(liveEl)) {
            const promptCallout =
              activeLang === 'ar' ? `انقر الآن · ${callout}` : `Click Now · ${callout}`;
            setPointerState((prev) => ({
              ...prev,
              waitingForPresenter: true,
              callout: promptCallout,
            }));

            const onPresenterClick = () => {
              waitingListenerCleanup?.();
              if (stepRunIdRef.current !== myRunId || !isActiveRef.current) return;
              setPointerState((prev) => ({ ...prev, clicking: true, waitingForPresenter: false }));
              addChoreographyTimer(() => {
                if (stepRunIdRef.current !== myRunId || !isActiveRef.current) return;
                setPointerState(HIDDEN_POINTER);
                if (clamped < SHOWCASE_STEPS.length - 1) {
                  runStepRef.current(clamped + 1, langRef.current);
                }
              }, Math.min(450, settleMs));
            };

            liveEl.addEventListener('click', onPresenterClick, { once: true });
            waitingListenerCleanup = () =>
              liveEl.removeEventListener('click', onPresenterClick);
            choreographyCleanupsRef.current.push(waitingListenerCleanup);
            return;
          }

          // Auto Demo Mode: visible click ripple + genuine DOM click + brief settle
          setPointerState((prev) => ({ ...prev, clicking: true }));
          if (isElementVisible(liveEl)) {
            try {
              liveEl.click();
            } catch {
              // ignore click error; next step target also ensures state consistency
            }
          }

          addChoreographyTimer(() => {
            if (stepRunIdRef.current !== myRunId || !isActiveRef.current) return;
            setPointerState(HIDDEN_POINTER);
            if (clamped < SHOWCASE_STEPS.length - 1) {
              runStepRef.current(clamped + 1, langRef.current);
            }
          }, settleMs);
        });
        return;
      }

      // Case C: 'before-narration' -> glide to control (or navigate first if click target is inside
      // another tab like Mall of Arabia in Maps), click it, settle onto resulting UI, then narrate.
      const triggerResultAndNarrate = () => {
        if (stepRunIdRef.current !== myRunId || !isActiveRef.current) return;
        applyTargetRef.current(step.target);
        setPointerState(HIDDEN_POINTER);
        acquireTargetElement(interaction.resultTourId || step.target.tourId);
        speakCurrentStep(step, clamped, activeLang, myRunId);
      };

      const performGlideAndClick = (el: HTMLElement) => {
        if (stepRunIdRef.current !== myRunId || !isActiveRef.current) return;

        // Avoid accidentally toggling Management Mode OFF if already enabled
        const skipClick =
          interaction.clickTourId === 'tour-nav-management' &&
          getUiSnapshotRef.current().managementMode;

        if (skipClick) {
          triggerResultAndNarrate();
          return;
        }

        acquireTargetElement(interaction.clickTourId, {
          followPointer: true,
          callout,
          waitingForPresenter: mode === 'presenter',
        });

        if (mode === 'presenter') {
          setActiveSubtitle(
            activeLang === 'ar'
              ? `اضغط على «${callout}» للانتقال ثم عرض النتيجة.`
              : `Click "${callout}" to perform this step live.`
          );
          const onPresenterClick = () => {
            if (stepRunIdRef.current !== myRunId || !isActiveRef.current) return;
            setPointerState((prev) => ({ ...prev, clicking: true, waitingForPresenter: false }));
            addChoreographyTimer(triggerResultAndNarrate, settleMs);
          };
          el.addEventListener('click', onPresenterClick, { once: true });
          choreographyCleanupsRef.current.push(() =>
            el.removeEventListener('click', onPresenterClick)
          );
          return;
        }

        // Auto mode: glide -> click ripple -> real click -> settle -> narrate
        addChoreographyTimer(() => {
          if (stepRunIdRef.current !== myRunId || !isActiveRef.current) return;
          setPointerState((prev) => ({ ...prev, clicking: true }));
          try {
            el.click();
          } catch {
            // fallback to applyTarget below
          }
          addChoreographyTimer(triggerResultAndNarrate, settleMs);
        }, glideMs);
      };

      // Check if the click control is already visible on the current screen (e.g. Stepper 2/3, Top Nav)
      const immediateEl =
        typeof document !== 'undefined'
          ? document.querySelector<HTMLElement>(`[data-tour-id="${interaction.clickTourId}"]`)
          : null;

      if (isElementVisible(immediateEl)) {
        performGlideAndClick(immediateEl);
        return;
      }

      // Otherwise apply target first (e.g. lazy Maps tab or mobile viewport where desktop nav is hidden),
      // then wait briefly to see if click target mounts inside the target tab (like BR-12 Mall of Arabia).
      applyTargetRef.current(step.target);

      const isTopNavTarget = interaction.clickTourId.startsWith('tour-nav-');
      if (isTopNavTarget) {
        // Hidden on mobile (<1024px) or not yet mounted -> go straight to result & narrate
        acquireTargetElement(interaction.resultTourId || step.target.tourId);
        speakCurrentStep(step, clamped, activeLang, myRunId);
        return;
      }

      waitForVisibleElement(interaction.clickTourId, 2400, myRunId, (mountedEl) => {
        if (mountedEl) {
          performGlideAndClick(mountedEl);
        } else {
          triggerResultAndNarrate();
        }
      });
    },
    [
      acquireTargetElement,
      addChoreographyTimer,
      clearAutoAdvance,
      clearChoreography,
      clearTargetAcquisition,
      speakCurrentStep,
      waitForVisibleElement,
    ]
  );

  const runStepRef = useRef(runStep);
  runStepRef.current = runStep;

  const stopTour = useCallback(() => {
    clearAutoAdvance();
    clearTargetAcquisition();
    clearChoreography();
    voiceRef.current?.stop();
    setIsActive(false);
    isActiveRef.current = false;
    setPlaybackStatus('idle');
    setHighlightRect(null);
    setPointerState(HIDDEN_POINTER);
    setActiveSubtitle('');

    if (savedSnapshotRef.current) {
      const snapshot = savedSnapshotRef.current;
      savedSnapshotRef.current = null;
      restoreSnapshotRef.current(snapshot);
    }
  }, [clearAutoAdvance, clearChoreography, clearTargetAcquisition]);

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
      runStep(currentStepIndexRef.current, langRef.current);
    }
  }, [clearAutoAdvance, getVoiceController, playbackStatus, runStep]);

  const toggleMute = useCallback(() => {
    const nextMuted = !isMuted;
    setIsMuted(nextMuted);
    const controller = getVoiceController();
    controller.setMuted(nextMuted);
    if (isActiveRef.current) {
      runStep(currentStepIndexRef.current, langRef.current);
    }
  }, [getVoiceController, isMuted, runStep]);

  const toggleDemoMode = useCallback(() => {
    const nextMode: ShowcaseDemoMode = demoModeRef.current === 'auto' ? 'presenter' : 'auto';
    demoModeRef.current = nextMode;
    setDemoMode(nextMode);
    if (isActiveRef.current) {
      runStep(currentStepIndexRef.current, langRef.current);
    }
  }, [runStep]);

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

  // Re-narrate active scene if user switches AR/EN mid-tour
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
      clearChoreography();
      voiceRef.current?.destroy();
      voiceRef.current = null;
      if (isActiveRef.current && savedSnapshotRef.current) {
        const snapshot = savedSnapshotRef.current;
        savedSnapshotRef.current = null;
        restoreSnapshotRef.current(snapshot);
      }
    };
  }, [clearAutoAdvance, clearChoreography, clearTargetAcquisition]);

  const contextValue = useMemo<ShowcaseContextValue>(
    () => ({
      isActive,
      isWelcomeOpen,
      demoMode,
      startTour,
      stopTour,
      dismissWelcome,
      nextStep,
      prevStep,
      togglePlayPause,
      toggleMute,
      toggleDemoMode,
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
      demoMode,
      startTour,
      stopTour,
      dismissWelcome,
      nextStep,
      prevStep,
      togglePlayPause,
      toggleMute,
      toggleDemoMode,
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
        demoMode={demoMode}
        chapters={SHOWCASE_CHAPTERS}
        steps={SHOWCASE_STEPS}
        currentStep={currentStep}
        currentStepIndex={currentStepIndex}
        totalSteps={SHOWCASE_STEPS.length}
        playbackStatus={playbackStatus}
        isMuted={isMuted}
        playbackRate={playbackRate}
        activeSubtitle={activeSubtitle}
        highlightRect={highlightRect}
        pointerState={pointerState}
        viewportHeight={viewportHeight}
        onStartTour={() => startTour(0)}
        onDismissWelcome={dismissWelcome}
        onStopTour={stopTour}
        onNextStep={nextStep}
        onPrevStep={prevStep}
        onGoToStep={goToStep}
        onTogglePlayPause={togglePlayPause}
        onToggleMute={toggleMute}
        onToggleDemoMode={toggleDemoMode}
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
