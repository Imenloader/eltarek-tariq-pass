import React from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Gauge,
  Pause,
  Play,
  Sparkles,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { ShowcaseStep, VoicePlaybackStatus } from './types';
import { SHOWCASE_STEPS } from './showcaseScript';

export interface HighlightRect {
  top: number;
  left: number;
  width: number;
  height: number;
}

export interface ShowcaseOverlayProps {
  lang: 'ar' | 'en';
  themeMode: 'dark' | 'light';
  isActive: boolean;
  isWelcomeOpen: boolean;
  currentStep: ShowcaseStep;
  currentStepIndex: number;
  totalSteps: number;
  playbackStatus: VoicePlaybackStatus;
  isMuted: boolean;
  playbackRate: number;
  activeSubtitle: string;
  highlightRect: HighlightRect | null;
  viewportHeight: number;
  onStartTour: () => void;
  onDismissWelcome: () => void;
  onStopTour: () => void;
  onNextStep: () => void;
  onPrevStep: () => void;
  onGoToStep: (index: number) => void;
  onTogglePlayPause: () => void;
  onToggleMute: () => void;
  onToggleSpeed: () => void;
}

const WAVEFORM_BARS = [0.45, 0.9, 0.65, 1.0, 0.55];

export const ShowcaseOverlay: React.FC<ShowcaseOverlayProps> = ({
  lang,
  themeMode,
  isActive,
  isWelcomeOpen,
  currentStep,
  currentStepIndex,
  totalSteps,
  playbackStatus,
  isMuted,
  playbackRate,
  activeSubtitle,
  highlightRect,
  viewportHeight,
  onStartTour,
  onDismissWelcome,
  onStopTour,
  onNextStep,
  onPrevStep,
  onGoToStep,
  onTogglePlayPause,
  onToggleMute,
  onToggleSpeed,
}) => {
  const isAr = lang === 'ar';
  const isDark = themeMode === 'dark';

  // Auto-flip dock to top if the highlighted element sits in the bottom 38% of the viewport
  const shouldFlipToTop = React.useMemo(() => {
    if (!highlightRect || viewportHeight <= 0) return false;
    const targetCenterY = highlightRect.top + highlightRect.height / 2;
    const targetBottomY = highlightRect.top + highlightRect.height;
    return targetCenterY > viewportHeight * 0.62 || targetBottomY > viewportHeight * 0.78;
  }, [highlightRect, viewportHeight]);

  // 1. Welcome Gate Modal (first visit)
  if (isWelcomeOpen && !isActive) {
    return (
      <div
        className="no-print fixed inset-0 z-[120] flex items-center justify-center p-4 bg-slate-950/75 backdrop-blur-md"
        role="dialog"
        aria-modal="true"
        aria-labelledby="showcase-welcome-title"
        dir={isAr ? 'rtl' : 'ltr'}
      >
        <div
          className={`relative w-full max-w-lg rounded-3xl border p-6 sm:p-8 shadow-2xl transition-all ${
            isDark
              ? 'bg-slate-900/95 border-emerald-500/30 text-white'
              : 'bg-white border-slate-200 text-slate-900'
          }`}
        >
          <button
            type="button"
            onClick={onDismissWelcome}
            aria-label={isAr ? 'إغلاق' : 'Close'}
            className={`absolute top-4 ${isAr ? 'left-4' : 'right-4'} rounded-full p-2 transition-colors ${
              isDark
                ? 'text-slate-400 hover:bg-slate-800 hover:text-white'
                : 'text-slate-500 hover:bg-slate-100 hover:text-slate-900'
            }`}
          >
            <X className="h-5 w-5" />
          </button>

          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1.5 text-xs font-semibold text-emerald-500">
            <Sparkles className="h-3.5 w-3.5" />
            <span>
              {isAr ? 'عرض تنفيذي تفاعلي بالصوت • ١١ محطة' : 'Interactive Voice Pitch • 11 Stations'}
            </span>
          </div>

          <h2
            id="showcase-welcome-title"
            className="text-2xl sm:text-3xl font-bold tracking-tight leading-snug"
          >
            {isAr
              ? 'مرحباً بك في جولة طارق باس™ التنفيذية'
              : 'Welcome to the Tariq Pass™ Executive Tour'}
          </h2>

          <p
            className={`mt-3 text-sm sm:text-base leading-relaxed ${
              isDark ? 'text-slate-300' : 'text-slate-600'
            }`}
          >
            {isAr
              ? 'اكتشف في دقائق كيف تحل المنصة فجوة تسعير السوق، وتطبق ضوابط البنك المركزي ٥٠٪، وتربط صالة العرض بغرفة عمليات نيكسس ومصفوفة ٧٣ دليلاً موثقاً — بشرح صوتي حي وترجمة نصية متزامنة.'
              : 'Experience in minutes how Tariq Pass solves market price conflicts, enforces CBE 50% DBR rules, and connects the digital showroom to Nexus Operations and 73 verified evidences—with live voice narration and synced captions.'}
          </p>

          <div
            className={`mt-5 grid grid-cols-3 gap-2.5 rounded-2xl border p-3 text-center text-xs ${
              isDark
                ? 'bg-slate-950/60 border-slate-800 text-slate-300'
                : 'bg-slate-50 border-slate-200 text-slate-700'
            }`}
          >
            <div>
              <div className="font-bold text-emerald-500 text-base">11</div>
              <div>{isAr ? 'محطة موجهة' : 'Guided Stops'}</div>
            </div>
            <div>
              <div className="font-bold text-amber-500 text-base">AR / EN</div>
              <div>{isAr ? 'سرد صوتي حي' : 'Live Voice'}</div>
            </div>
            <div>
              <div className="font-bold text-sky-500 text-base">Esc</div>
              <div>{isAr ? 'إيقاف بأي وقت' : 'Exit Anytime'}</div>
            </div>
          </div>

          <div className="mt-6 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <button
              type="button"
              onClick={onStartTour}
              className="flex-1 inline-flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-emerald-600 to-teal-500 px-5 py-3.5 text-sm font-bold text-white shadow-lg shadow-emerald-600/25 hover:from-emerald-500 hover:to-teal-400 active:scale-[0.99] transition-all cursor-pointer"
            >
              <Volume2 className="h-4 w-4" />
              <span>
                {isAr ? 'ابدأ الجولة بالصوت' : 'Start Guided Voice Tour'}
              </span>
            </button>
            <button
              type="button"
              onClick={onDismissWelcome}
              className={`rounded-2xl border px-4 py-3.5 text-sm font-semibold transition-colors cursor-pointer ${
                isDark
                  ? 'border-slate-700 text-slate-300 hover:bg-slate-800 hover:text-white'
                  : 'border-slate-300 text-slate-700 hover:bg-slate-100'
              }`}
            >
              {isAr ? 'استكشاف حر' : 'Explore Freely'}
            </button>
          </div>
        </div>
      </div>
    );
  }

  // 2. Permanent Floating Action Button when idle & Welcome Gate is closed
  if (!isActive) {
    return (
      <div
        className="no-print fixed bottom-20 lg:bottom-6 start-4 z-[95]"
        dir={isAr ? 'rtl' : 'ltr'}
      >
        <button
          type="button"
          onClick={onStartTour}
          aria-label={isAr ? 'ابدأ الجولة الصوتية التفاعلية' : 'Start Interactive Voice Tour'}
          className={`group flex items-center gap-2.5 rounded-full border px-4 py-2.5 shadow-xl backdrop-blur-md transition-all hover:scale-[1.03] active:scale-[0.98] cursor-pointer ${
            isDark
              ? 'bg-slate-900/90 border-emerald-500/40 text-white hover:border-emerald-400'
              : 'bg-white/95 border-emerald-600/30 text-slate-900 hover:border-emerald-600'
          }`}
        >
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500" />
          </span>
          <Sparkles className="h-4 w-4 text-emerald-500" />
          <span className="text-xs sm:text-sm font-bold">
            {isAr ? 'الجولة الصوتية' : 'Voice Tour'}
          </span>
        </button>
      </div>
    );
  }

  // 3. Active Interactive Showcase Mode: Smart Spotlight + Floating Control Dock
  const padding = 10;
  const spotTop = highlightRect ? Math.max(4, highlightRect.top - padding) : 0;
  const spotLeft = highlightRect ? Math.max(4, highlightRect.left - padding) : 0;
  const spotWidth = highlightRect ? highlightRect.width + padding * 2 : 0;
  const spotHeight = highlightRect ? highlightRect.height + padding * 2 : 0;

  const isSpeaking = playbackStatus === 'speaking';
  const isEnded = playbackStatus === 'ended';
  const isLastStep = currentStepIndex >= totalSteps - 1;
  const displayBadge = isAr ? currentStep.badgeAr : currentStep.badgeEn;
  const displayTitle = isAr ? currentStep.titleAr : currentStep.titleEn;
  const displaySubtitle =
    activeSubtitle || (isAr ? currentStep.narrationAr : currentStep.narrationEn);

  const PrevIcon = isAr ? ChevronRight : ChevronLeft;
  const NextIcon = isAr ? ChevronLeft : ChevronRight;

  return (
    <div className="no-print" dir={isAr ? 'rtl' : 'ltr'}>
      {/* Local keyframes for narrator waveform bars */}
      <style>{`
        @keyframes showcaseWave {
          0%, 100% { transform: scaleY(0.32); }
          50% { transform: scaleY(1); }
        }
      `}</style>

      {/* Spotlight Backdrop & Animated Highlight Ring */}
      {highlightRect ? (
        <>
          <div
            aria-hidden="true"
            className="fixed inset-0 z-[105] pointer-events-none transition-all duration-300"
            style={{
              boxShadow: 'inset 0 0 0 9999px rgba(2, 6, 23, 0.0)',
            }}
          />
          <div
            aria-hidden="true"
            className="fixed z-[106] pointer-events-none rounded-2xl border-2 border-emerald-400 transition-all duration-300 ease-out"
            style={{
              top: `${spotTop}px`,
              left: `${spotLeft}px`,
              width: `${spotWidth}px`,
              height: `${spotHeight}px`,
              boxShadow:
                '0 0 0 9999px rgba(2, 6, 23, 0.62), 0 0 0 4px rgba(16, 185, 129, 0.28), 0 0 32px rgba(16, 185, 129, 0.45)',
            }}
          >
            <div className="absolute -inset-1 rounded-2xl border border-amber-400/50 animate-pulse" />
          </div>
        </>
      ) : (
        <div
          aria-hidden="true"
          className="fixed inset-0 z-[105] pointer-events-none bg-slate-950/55 backdrop-blur-[1px] transition-opacity duration-300"
        />
      )}

      {/* Floating Control Dock + Live Synchronized Subtitles */}
      <div
        role="region"
        aria-label={isAr ? 'لوحة تحكم الجولة التفاعلية' : 'Interactive Showcase Controls'}
        className={`fixed inset-x-3 sm:inset-x-auto sm:left-1/2 sm:-translate-x-1/2 z-[115] w-auto sm:w-[min(92vw,760px)] transition-all duration-300 ${
          shouldFlipToTop ? 'top-4 sm:top-5' : 'bottom-20 lg:bottom-6'
        }`}
      >
        <div
          className={`rounded-3xl border shadow-2xl backdrop-blur-xl px-4 py-3.5 sm:px-5 sm:py-4 ${
            isDark
              ? 'bg-slate-900/92 border-emerald-500/35 text-white'
              : 'bg-white/95 border-slate-200 text-slate-900'
          }`}
        >
          {/* Header row: badge, waveform, progress X/11, Exit */}
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2.5 min-w-0">
              {/* Animated Narrator Waveform */}
              <div
                aria-hidden="true"
                className="flex items-center gap-[3px] h-5 px-2 rounded-full bg-emerald-500/15 border border-emerald-500/30 shrink-0"
              >
                {WAVEFORM_BARS.map((scale, idx) => (
                  <span
                    key={idx}
                    className="w-[3px] rounded-full bg-emerald-400 origin-center"
                    style={{
                      height: `${Math.round(scale * 14)}px`,
                      animation:
                        isSpeaking && !isMuted
                          ? `showcaseWave ${0.55 + idx * 0.12}s ease-in-out ${idx * 0.08}s infinite`
                          : 'none',
                      opacity: isSpeaking && !isMuted ? 1 : 0.4,
                    }}
                  />
                ))}
              </div>
              <span className="truncate text-xs font-bold text-emerald-500">
                {displayBadge}
              </span>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <span
                className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold tabular-nums ${
                  isDark ? 'bg-slate-800 text-slate-200' : 'bg-slate-100 text-slate-700'
                }`}
              >
                {currentStepIndex + 1} / {totalSteps}
              </span>
              <button
                type="button"
                onClick={onStopTour}
                title={isAr ? 'إنهاء الجولة (Esc)' : 'Exit Tour (Esc)'}
                className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold transition-colors cursor-pointer ${
                  isDark
                    ? 'bg-rose-500/15 text-rose-300 hover:bg-rose-500/25'
                    : 'bg-rose-50 text-rose-600 hover:bg-rose-100'
                }`}
              >
                <X className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">{isAr ? 'إنهاء' : 'Exit'}</span>
              </button>
            </div>
          </div>

          {/* Step Title */}
          <h3 className="mt-1.5 text-sm sm:text-base font-bold leading-snug">
            {displayTitle}
          </h3>

          {/* Live Synchronized Subtitle Box */}
          <p
            aria-live="polite"
            className={`mt-2 rounded-2xl border px-3.5 py-2.5 text-xs sm:text-sm leading-relaxed ${
              isDark
                ? 'bg-slate-950/70 border-slate-800 text-slate-100'
                : 'bg-slate-50 border-slate-200 text-slate-800'
            }`}
          >
            {displaySubtitle}
          </p>

          {/* Controls & Clickable Progress Dots */}
          <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
            {/* Transport controls */}
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={onPrevStep}
                disabled={currentStepIndex === 0}
                aria-label={isAr ? 'المحطة السابقة' : 'Previous Station'}
                className={`rounded-xl p-2 border transition-colors cursor-pointer disabled:opacity-35 disabled:cursor-not-allowed ${
                  isDark
                    ? 'border-slate-700 hover:bg-slate-800 text-slate-200'
                    : 'border-slate-200 hover:bg-slate-100 text-slate-700'
                }`}
              >
                <PrevIcon className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={onTogglePlayPause}
                aria-label={
                  isSpeaking
                    ? isAr
                      ? 'إيقاف مؤقت'
                      : 'Pause'
                    : isAr
                      ? 'تشغيل'
                      : 'Play'
                }
                className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 px-3.5 py-2 text-xs font-bold text-white shadow-md shadow-emerald-600/25 transition-colors cursor-pointer"
              >
                {isSpeaking ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                <span>
                  {isSpeaking
                    ? isAr
                      ? 'إيقاف مؤقت'
                      : 'Pause'
                    : isEnded && isLastStep
                      ? isAr
                        ? 'إعادة'
                        : 'Replay'
                      : isAr
                        ? 'متابعة'
                        : 'Play'}
                </span>
              </button>

              <button
                type="button"
                onClick={isLastStep ? onStopTour : onNextStep}
                aria-label={
                  isLastStep
                    ? isAr
                      ? 'إنهاء الجولة'
                      : 'Finish Tour'
                    : isAr
                      ? 'المحطة التالية'
                      : 'Next Station'
                }
                className={`inline-flex items-center gap-1 rounded-xl px-2.5 py-2 border text-xs font-semibold transition-colors cursor-pointer ${
                  isDark
                    ? 'border-slate-700 hover:bg-slate-800 text-slate-200'
                    : 'border-slate-200 hover:bg-slate-100 text-slate-700'
                }`}
              >
                {isLastStep ? (
                  <span>{isAr ? 'إنهاء' : 'Finish'}</span>
                ) : (
                  <NextIcon className="h-4 w-4" />
                )}
              </button>
            </div>

            {/* Clickable Progress Dots */}
            <div
              className="flex items-center gap-1.5 order-last sm:order-none w-full sm:w-auto justify-center pt-1 sm:pt-0"
              role="tablist"
              aria-label={isAr ? 'محطات الجولة' : 'Tour Stations'}
            >
              {SHOWCASE_STEPS.map((step, idx) => {
                const isCurrent = idx === currentStepIndex;
                const isVisited = idx < currentStepIndex;
                return (
                  <button
                    key={step.id}
                    type="button"
                    role="tab"
                    aria-selected={isCurrent}
                    aria-label={`${idx + 1}. ${isAr ? step.titleAr : step.titleEn}`}
                    title={`${idx + 1}. ${isAr ? step.titleAr : step.titleEn}`}
                    onClick={() => onGoToStep(idx)}
                    className={`h-2 rounded-full transition-all cursor-pointer ${
                      isCurrent
                        ? 'w-6 bg-emerald-500'
                        : isVisited
                          ? 'w-2 bg-emerald-500/50 hover:bg-emerald-400'
                          : isDark
                            ? 'w-2 bg-slate-700 hover:bg-slate-500'
                            : 'w-2 bg-slate-300 hover:bg-slate-400'
                    }`}
                  />
                );
              })}
            </div>

            {/* Mute & Speed Controls */}
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={onToggleMute}
                aria-label={isMuted ? (isAr ? 'تشغيل الصوت' : 'Unmute') : isAr ? 'كتم الصوت' : 'Mute'}
                className={`rounded-xl p-2 border transition-colors cursor-pointer ${
                  isMuted
                    ? 'border-amber-500/40 bg-amber-500/15 text-amber-500'
                    : isDark
                      ? 'border-slate-700 hover:bg-slate-800 text-slate-200'
                      : 'border-slate-200 hover:bg-slate-100 text-slate-700'
                }`}
              >
                {isMuted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
              </button>

              <button
                type="button"
                onClick={onToggleSpeed}
                aria-label={isAr ? 'سرعة الصوت' : 'Playback Speed'}
                className={`inline-flex items-center gap-1 rounded-xl px-2.5 py-2 border text-xs font-bold tabular-nums transition-colors cursor-pointer ${
                  playbackRate > 1
                    ? 'border-emerald-500/40 bg-emerald-500/15 text-emerald-500'
                    : isDark
                      ? 'border-slate-700 hover:bg-slate-800 text-slate-200'
                      : 'border-slate-200 hover:bg-slate-100 text-slate-700'
                }`}
              >
                <Gauge className="h-3.5 w-3.5" />
                <span>{playbackRate}x</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
