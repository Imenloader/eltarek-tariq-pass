import React from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Gauge,
  MousePointerClick,
  Pause,
  Play,
  Sparkles,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import {
  ShowcaseChapterSummary,
  ShowcaseDemoMode,
  ShowcaseStep,
  VoicePlaybackStatus,
} from './types';

export interface HighlightRect {
  top: number;
  left: number;
  width: number;
  height: number;
}

export interface PointerVisualState {
  visible: boolean;
  x: number;
  y: number;
  clicking: boolean;
  callout: string;
  waitingForPresenter: boolean;
}

export interface ShowcaseOverlayProps {
  lang: 'ar' | 'en';
  themeMode: 'dark' | 'light';
  isActive: boolean;
  isWelcomeOpen: boolean;
  demoMode: ShowcaseDemoMode;
  chapters: ShowcaseChapterSummary[];
  steps: ShowcaseStep[];
  currentStep: ShowcaseStep;
  currentStepIndex: number;
  totalSteps: number;
  playbackStatus: VoicePlaybackStatus;
  isMuted: boolean;
  playbackRate: number;
  activeSubtitle: string;
  highlightRect: HighlightRect | null;
  pointerState: PointerVisualState;
  viewportHeight: number;
  onStartTour: () => void;
  onDismissWelcome: () => void;
  onStopTour: () => void;
  onNextStep: () => void;
  onPrevStep: () => void;
  onGoToStep: (index: number) => void;
  onTogglePlayPause: () => void;
  onToggleMute: () => void;
  onToggleDemoMode: () => void;
  onToggleSpeed: () => void;
}

const WAVEFORM_BARS = [0.45, 0.9, 0.65, 1.0, 0.55];

export const ShowcaseOverlay: React.FC<ShowcaseOverlayProps> = ({
  lang,
  themeMode,
  isActive,
  isWelcomeOpen,
  demoMode,
  chapters,
  currentStep,
  currentStepIndex,
  totalSteps,
  playbackStatus,
  isMuted,
  playbackRate,
  activeSubtitle,
  highlightRect,
  pointerState,
  viewportHeight,
  onStartTour,
  onDismissWelcome,
  onStopTour,
  onNextStep,
  onPrevStep,
  onGoToStep,
  onTogglePlayPause,
  onToggleMute,
  onToggleDemoMode,
  onToggleSpeed,
}) => {
  const isAr = lang === 'ar';
  const isDark = themeMode === 'dark';

  // Keep dock out of the way when spotlighted control/section sits in the lower viewport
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

          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1.5 text-xs font-semibold text-emerald-400">
            <Sparkles className="h-3.5 w-3.5" />
            <span>
              {isAr ? 'عرض عملي تفاعلي • ٥ فصول (~٤ دقائق)' : 'Live Guided Product Demo • 5 Chapters (~4 min)'}
            </span>
          </div>

          <h2
            id="showcase-welcome-title"
            className="text-2xl sm:text-3xl font-bold tracking-tight leading-snug"
          >
            {isAr
              ? 'شاهد منصة طارق باس™ وهي تعمل خطوة بخطوة'
              : 'Experience Tariq Pass™ Live, Step-by-Step'}
          </h2>

          <p
            className={`mt-3 text-sm sm:text-base leading-relaxed ${
              isDark ? 'text-slate-300' : 'text-slate-600'
            }`}
          >
            {isAr
              ? 'جولة تفاعلية سريعة بمؤشر مرئي ونقر فعلي على الأزرار: من تصفية السيارات والمقارنة والتمويل، إلى أهم ٣ فجوات موثّقة وقيمة الإدارة — مع الحفاظ على كامل الدراسة والملفات.'
              : 'An interactive walkthrough with live pointer guidance: watch vehicle selection, comparison, and financing happen live alongside 3 verified strategic gaps and executive ROI.'}
          </p>

          <div
            className={`mt-5 grid grid-cols-3 gap-2.5 rounded-2xl border p-3 text-center text-xs ${
              isDark
                ? 'bg-slate-950/60 border-slate-800 text-slate-300'
                : 'bg-slate-50 border-slate-200 text-slate-700'
            }`}
          >
            <div>
              <div className="font-bold text-emerald-400 text-base">5</div>
              <div>{isAr ? 'فصول مركزة' : 'Focused Chapters'}</div>
            </div>
            <div>
              <div className="font-bold text-amber-400 text-base">~4m</div>
              <div>{isAr ? 'تفاعل وصوت حي' : 'Live Demo'}</div>
            </div>
            <div>
              <div className="font-bold text-sky-400 text-base">Esc</div>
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
                {isAr ? 'ابدأ العرض التفاعلي بالصوت' : 'Start Interactive Voice Demo'}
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
          aria-label={isAr ? 'ابدأ العرض التفاعلي الموجه' : 'Start Interactive Guided Demo'}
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
          <MousePointerClick className="h-4 w-4 text-emerald-500" />
          <span className="text-xs sm:text-sm font-bold">
            {isAr ? 'العرض التفاعلي' : 'Guided Demo'}
          </span>
        </button>
      </div>
    );
  }

  // 3. Active Interactive Showcase Mode: Spotlight + Animated Visual Pointer + Sleek Dock
  const padding = 8;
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

  // Flip pointer callout side if near right edge of viewport
  const pointerNearRight =
    typeof window !== 'undefined' && pointerState.x > window.innerWidth - 220;

  return (
    <div className="no-print" dir={isAr ? 'rtl' : 'ltr'}>
      <style>{`
        @keyframes showcaseWave {
          0%, 100% { transform: scaleY(0.32); }
          50% { transform: scaleY(1); }
        }
        @keyframes showcaseClickRipple {
          0% { transform: translate(-50%, -50%) scale(0.35); opacity: 0.95; }
          100% { transform: translate(-50%, -50%) scale(2.6); opacity: 0; }
        }
      `}</style>

      {/* Spotlight Ring Overlay */}
      {highlightRect ? (
        <div
          aria-hidden="true"
          className="fixed z-[106] pointer-events-none rounded-2xl border-2 border-emerald-400 transition-all duration-300 ease-out"
          style={{
            top: `${spotTop}px`,
            left: `${spotLeft}px`,
            width: `${spotWidth}px`,
            height: `${spotHeight}px`,
            boxShadow:
              '0 0 0 9999px rgba(2, 6, 23, 0.56), 0 0 0 4px rgba(16, 185, 129, 0.32), 0 0 28px rgba(16, 185, 129, 0.45)',
          }}
        >
          <div className="absolute -inset-1 rounded-2xl border border-amber-400/60 animate-pulse" />
        </div>
      ) : (
        <div
          aria-hidden="true"
          className="fixed inset-0 z-[105] pointer-events-none bg-slate-950/45 transition-opacity duration-300"
        />
      )}

      {/* Animated Visual Cursor & Click Ripple + Action Callout Pill */}
      {pointerState.visible && (
        <div
          aria-hidden="true"
          data-testid="showcase-visual-pointer"
          className="fixed top-0 left-0 z-[112] pointer-events-none"
          style={{
            transform: `translate3d(${pointerState.x}px, ${pointerState.y}px, 0)`,
            transition: 'transform 620ms cubic-bezier(0.22, 1, 0.36, 1)',
          }}
        >
          {/* Target Beacon / Click Ripple */}
          <span
            className="absolute top-0 left-0 rounded-full border-2 border-amber-400 bg-amber-400/20"
            style={{
              width: '28px',
              height: '28px',
              transform: 'translate(-50%, -50%)',
              animation: pointerState.clicking
                ? 'showcaseClickRipple 550ms ease-out forwards'
                : 'none',
            }}
          />
          {pointerState.waitingForPresenter && (
            <span
              className="absolute top-0 left-0 h-8 w-8 rounded-full border-2 border-emerald-400 animate-ping"
              style={{ transform: 'translate(-50%, -50%)' }}
            />
          )}

          {/* Crisp SVG Cursor Arrow */}
          <svg
            width="28"
            height="28"
            viewBox="0 0 28 28"
            className={`drop-shadow-[0_4px_10px_rgba(0,0,0,0.65)] transition-transform duration-150 ${
              pointerState.clicking ? 'scale-90' : 'scale-100'
            }`}
            style={{ transformOrigin: 'top left' }}
          >
            <path
              d="M3 2 L24 12 L15 15 L12 24 Z"
              fill="#D4AF37"
              stroke="#0B0F17"
              strokeWidth="2"
              strokeLinejoin="round"
            />
          </svg>

          {/* High-Contrast Callout Pill */}
          {pointerState.callout && (
            <div
              dir={isAr ? 'rtl' : 'ltr'}
              className={`absolute top-6 whitespace-nowrap rounded-full border border-amber-400/70 bg-slate-950/95 px-3 py-1 text-[11px] font-extrabold text-amber-300 shadow-xl ${
                pointerNearRight ? 'right-2' : 'left-5'
              }`}
            >
              {pointerState.callout}
            </div>
          )}
        </div>
      )}

      {/* Sleek Low-Density Control Dock + Synced Subtitles */}
      <div
        role="region"
        aria-label={isAr ? 'لوحة تحكم العرض التفاعلي' : 'Interactive Guided Demo Controls'}
        className={`fixed inset-x-3 sm:inset-x-auto sm:left-1/2 sm:-translate-x-1/2 z-[115] w-auto sm:w-[min(94vw,760px)] transition-all duration-300 ${
          shouldFlipToTop ? 'top-3 sm:top-4' : 'bottom-20 lg:bottom-5'
        }`}
      >
        <div
          className={`rounded-3xl border shadow-2xl backdrop-blur-xl px-4 py-3 sm:px-5 sm:py-3.5 ${
            isDark
              ? 'bg-slate-900/92 border-emerald-500/35 text-white'
              : 'bg-white/95 border-slate-200 text-slate-900'
          }`}
        >
          {/* Row 1: Waveform, Chapter Badge, Demo Mode Badge & Exit */}
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 min-w-0">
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
              <span className="truncate text-xs font-bold text-emerald-400">
                {displayBadge}
              </span>
            </div>

            <div className="flex items-center gap-1.5 shrink-0">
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
                title={isAr ? 'إنهاء العرض (Esc)' : 'Exit Demo (Esc)'}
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

          {/* Scene Title */}
          <h3 className="mt-1 text-sm sm:text-base font-bold leading-snug">
            {displayTitle}
          </h3>

          {/* Synced Concise Subtitle */}
          <p
            aria-live="polite"
            className={`mt-1.5 rounded-2xl border px-3.5 py-2 text-xs sm:text-sm leading-relaxed ${
              isDark
                ? 'bg-slate-950/75 border-slate-800 text-slate-100'
                : 'bg-slate-50 border-slate-200 text-slate-800'
            }`}
          >
            {displaySubtitle}
          </p>

          {/* 5 Clickable Chapter Pills */}
          <div
            className="mt-2.5 grid grid-cols-5 gap-1.5"
            role="tablist"
            aria-label={isAr ? 'فصول العرض الخمسة' : 'Five Demo Chapters'}
          >
            {chapters.map((ch) => {
              const isCurrentChapter = currentStep.chapter === ch.chapter;
              const isVisitedChapter = currentStep.chapter > ch.chapter;
              return (
                <button
                  key={ch.chapter}
                  type="button"
                  role="tab"
                  aria-selected={isCurrentChapter}
                  onClick={() => onGoToStep(ch.firstStepIndex)}
                  title={`${ch.chapter}. ${isAr ? ch.titleAr : ch.titleEn}`}
                  className={`rounded-xl px-2 py-1 text-[10px] sm:text-[11px] font-bold truncate transition-all cursor-pointer border ${
                    isCurrentChapter
                      ? 'bg-emerald-500/20 border-emerald-400 text-emerald-300'
                      : isVisitedChapter
                        ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400/80 hover:border-emerald-400'
                        : isDark
                          ? 'bg-slate-950/60 border-slate-800 text-slate-400 hover:text-white'
                          : 'bg-slate-100 border-slate-200 text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {ch.chapter}. {isAr ? ch.titleAr : ch.titleEn}
                </button>
              );
            })}
          </div>

          {/* Transport, Mode, Mute & Speed Row */}
          <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={onPrevStep}
                disabled={currentStepIndex === 0}
                aria-label={isAr ? 'المشهد السابق' : 'Previous Scene'}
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
                      ? 'إنهاء العرض'
                      : 'Finish Demo'
                    : isAr
                      ? 'المشهد التالي'
                      : 'Next Scene'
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

            <div className="flex items-center gap-1.5">
              {/* Auto vs Live Presenter Toggle */}
              <button
                type="button"
                onClick={onToggleDemoMode}
                title={
                  isAr
                    ? 'التبديل بين التشغيل التلقائي والعرض التفاعلي بالضغط اليدوي'
                    : 'Toggle between Auto Demo and Live Presenter Click Mode'
                }
                className={`inline-flex items-center gap-1 rounded-xl px-2.5 py-2 border text-xs font-bold transition-colors cursor-pointer ${
                  demoMode === 'presenter'
                    ? 'border-amber-500/50 bg-amber-500/15 text-amber-300'
                    : isDark
                      ? 'border-slate-700 hover:bg-slate-800 text-slate-200'
                      : 'border-slate-200 hover:bg-slate-100 text-slate-700'
                }`}
              >
                <MousePointerClick className="h-3.5 w-3.5" />
                <span>
                  {demoMode === 'presenter'
                    ? isAr
                      ? 'نقر يدوي'
                      : 'Presenter'
                    : isAr
                      ? 'تلقائي'
                      : 'Auto'}
                </span>
              </button>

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
                    ? 'border-emerald-500/40 bg-emerald-500/15 text-emerald-400'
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
