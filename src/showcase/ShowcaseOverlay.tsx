import React from 'react';
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  FileBarChart2,
  Gauge,
  MessageSquareText,
  MousePointerClick,
  Pause,
  Play,
  RotateCcw,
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
import { PresenterAvatar } from './PresenterAvatar';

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
  gliding: boolean;
  mode: 'click' | 'focus' | 'none';
  callout: string;
  waitingForPresenter: boolean;
}

export interface ShowcaseOverlayProps {
  lang: 'ar' | 'en';
  themeMode: 'dark' | 'light';
  isActive: boolean;
  isWelcomeOpen: boolean;
  isFinaleOpen: boolean;
  demoMode: ShowcaseDemoMode;
  showCaptions: boolean;
  chapters: ShowcaseChapterSummary[];
  steps: ShowcaseStep[];
  currentStep: ShowcaseStep;
  currentStepIndex: number;
  totalSteps: number;
  playbackStatus: VoicePlaybackStatus;
  isMuted: boolean;
  playbackRate: number;
  totalElapsedSec: number;
  totalDurationSec: number;
  activeSubtitle: string;
  highlightRect: HighlightRect | null;
  pointerState: PointerVisualState;
  viewportWidth: number;
  viewportHeight: number;
  onStartTour: () => void;
  onDismissWelcome: () => void;
  onStopTour: () => void;
  onNextStep: () => void;
  onPrevStep: () => void;
  onGoToStep: (index: number) => void;
  onTogglePlayPause: () => void;
  onToggleMute: () => void;
  onToggleCaptions: () => void;
  onToggleDemoMode: () => void;
  onToggleSpeed: () => void;
  onOpenFullStudy: () => void;
  onReplayTour: () => void;
  onCloseFinale: () => void;
}

function formatTimer(seconds: number): string {
  const safe = Math.max(0, Math.round(seconds));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export const ShowcaseOverlay: React.FC<ShowcaseOverlayProps> = ({
  lang,
  themeMode,
  isActive,
  isWelcomeOpen,
  isFinaleOpen,
  demoMode,
  showCaptions,
  chapters,
  currentStep,
  currentStepIndex,
  totalSteps,
  playbackStatus,
  isMuted,
  playbackRate,
  totalElapsedSec,
  totalDurationSec,
  activeSubtitle,
  highlightRect,
  pointerState,
  viewportWidth,
  viewportHeight,
  onStartTour,
  onDismissWelcome,
  onStopTour,
  onNextStep,
  onPrevStep,
  onGoToStep,
  onTogglePlayPause,
  onToggleMute,
  onToggleCaptions,
  onToggleDemoMode,
  onToggleSpeed,
  onOpenFullStudy,
  onReplayTour,
  onCloseFinale,
}) => {
  const isAr = lang === 'ar';
  const isDark = themeMode === 'dark';

  const durationMinutesLabel = React.useMemo(() => {
    const mins = (totalDurationSec / 60).toFixed(1);
    return isAr ? `${mins} د` : `${mins}m`;
  }, [totalDurationSec, isAr]);

  const shouldFlipToTop = React.useMemo(() => {
    if (!highlightRect || viewportHeight <= 0) return false;
    const targetBottom = highlightRect.top + highlightRect.height;
    return targetBottom > viewportHeight - 190 && highlightRect.top > 180;
  }, [highlightRect, viewportHeight]);

  const hudCenterX = isAr ? viewportWidth - 205 : 205;
  const pointDirection: 'left' | 'right' | 'center' = !pointerState.visible
    ? 'center'
    : pointerState.x < hudCenterX - 50
      ? 'left'
      : pointerState.x > hudCenterX + 50
        ? 'right'
        : 'center';

  // 1. Welcome Gate Modal (first visit)
  if (isWelcomeOpen && !isActive && !isFinaleOpen) {
    return (
      <div
        className="no-print fixed inset-0 z-[120] flex items-center justify-center p-4 bg-slate-950/75 backdrop-blur-md"
        role="dialog"
        aria-modal="true"
        aria-labelledby="showcase-welcome-title"
        dir={isAr ? 'rtl' : 'ltr'}
      >
        <div
          className={`relative w-full max-w-md rounded-3xl border p-6 shadow-2xl transition-all ${
            isDark
              ? 'bg-slate-900/95 border-emerald-500/35 text-white'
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

          <div className="flex items-center gap-4">
            <PresenterAvatar
              chapter={1}
              isSpeaking={false}
              isMuted={false}
              pointerVisible={false}
              pointerClicking={false}
              pointerMode="none"
              pointDirection="center"
              size="lg"
              lang={lang}
            />
            <div className="space-y-1.5 min-w-0">
              <div className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-[11px] font-bold text-emerald-400">
                <Sparkles className="h-3 w-3" />
                <span>
                  {isAr ? `عرض تفاعلي خفيف • ${durationMinutesLabel}` : `Light Live Demo • ${durationMinutesLabel}`}
                </span>
              </div>
              <h2 id="showcase-welcome-title" className="text-xl sm:text-2xl font-bold leading-snug">
                {isAr ? 'شاهد طارق باس™ عملياً خطوة بخطوة' : 'Walk Through Tariq Pass™ Live'}
              </h2>
            </div>
          </div>

          <p
            className={`mt-4 text-sm leading-relaxed ${
              isDark ? 'text-slate-300' : 'text-slate-600'
            }`}
          >
            {isAr
              ? 'جولة سريعة مثل الفيديو المسجل: سهم حي يشير لكل زر خطوة بخطوة، مع أهم ٣ فجوات موثقة وخلاصة الإدارة في أقل من دقيقتين.'
              : 'A fast Loom-style walkthrough: a live pointer guides you button by button alongside 3 verified strategic gaps and executive ROI.'}
          </p>

          <div
            className={`mt-4 grid grid-cols-3 gap-2 rounded-2xl border p-2.5 text-center text-xs ${
              isDark
                ? 'bg-slate-950/60 border-slate-800 text-slate-300'
                : 'bg-slate-50 border-slate-200 text-slate-700'
            }`}
          >
            <div>
              <div className="font-bold text-emerald-400 text-sm">8</div>
              <div className="text-[11px]">{isAr ? 'خطوات سريعة' : 'Quick Steps'}</div>
            </div>
            <div>
              <div className="font-bold text-amber-400 text-sm tabular-nums" dir="ltr">
                {formatTimer(totalDurationSec)}
              </div>
              <div className="text-[11px]">{isAr ? 'المدة الكاملة' : 'Total Time'}</div>
            </div>
            <div>
              <div className="font-bold text-sky-400 text-sm">Esc</div>
              <div className="text-[11px]">{isAr ? 'خروج فوري' : 'Exit Anytime'}</div>
            </div>
          </div>

          <div className="mt-5 flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
            <button
              type="button"
              onClick={onStartTour}
              className="flex-1 inline-flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-emerald-600 to-teal-500 px-5 py-3 text-sm font-bold text-white shadow-lg shadow-emerald-600/25 hover:from-emerald-500 hover:to-teal-400 transition-all cursor-pointer"
            >
              <Volume2 className="h-4 w-4" />
              <span>{isAr ? 'ابدأ العرض بالصوت' : 'Start Live Demo'}</span>
            </button>
            <button
              type="button"
              onClick={onDismissWelcome}
              className={`rounded-2xl border px-4 py-3 text-sm font-semibold transition-colors cursor-pointer ${
                isDark
                  ? 'border-slate-700 text-slate-300 hover:bg-slate-800 hover:text-white'
                  : 'border-slate-300 text-slate-700 hover:bg-slate-100'
              }`}
            >
              {isAr ? 'استكشاف حر' : 'Explore'}
            </button>
          </div>
        </div>
      </div>
    );
  }

  // 2. Executive Closing Finale Card
  if (isFinaleOpen) {
    return (
      <div
        className="no-print fixed inset-0 z-[120] flex items-center justify-center p-4 bg-slate-950/75 backdrop-blur-md"
        role="dialog"
        aria-modal="true"
        data-testid="showcase-finale-card"
        dir={isAr ? 'rtl' : 'ltr'}
      >
        <div
          className={`relative w-full max-w-md rounded-3xl border p-6 shadow-2xl ${
            isDark
              ? 'bg-slate-900/95 border-[#D4AF37]/50 text-white'
              : 'bg-white border-slate-200 text-slate-900'
          }`}
        >
          <button
            type="button"
            onClick={onCloseFinale}
            aria-label={isAr ? 'إغلاق' : 'Close'}
            className={`absolute top-4 ${isAr ? 'left-4' : 'right-4'} rounded-full p-2 transition-colors ${
              isDark
                ? 'text-slate-400 hover:bg-slate-800 hover:text-white'
                : 'text-slate-500 hover:bg-slate-100 hover:text-slate-900'
            }`}
          >
            <X className="h-5 w-5" />
          </button>

          <div className="flex items-center gap-4">
            <PresenterAvatar
              chapter={5}
              isSpeaking={false}
              isMuted={false}
              pointerVisible={false}
              pointerClicking={false}
              pointerMode="none"
              pointDirection="center"
              size="lg"
              lang={lang}
            />
            <div className="space-y-1.5 min-w-0">
              <div className="inline-flex items-center gap-1.5 rounded-full border border-[#D4AF37]/40 bg-[#D4AF37]/15 px-3 py-1 text-[11px] font-bold text-[#D4AF37]">
                <CheckCircle2 className="h-3.5 w-3.5" />
                <span>
                  {isAr ? 'اكتملت الجولة التنفيذية بنجاح' : 'Executive Walkthrough Complete'}
                </span>
              </div>
              <h2 className="text-xl font-extrabold leading-snug">
                {isAr
                  ? 'طارق باس جاهز للانطلاق في 60 يوماً'
                  : 'Tariq Pass Is Ready for a 60-Day Pilot'}
              </h2>
            </div>
          </div>

          <p
            className={`mt-4 text-sm leading-relaxed ${
              isDark ? 'text-slate-300' : 'text-slate-600'
            }`}
          >
            {isAr
              ? 'رأيت عملياً كيف يتنقل العميل في المنصة، وأهم ٣ فجوات موثقة، وخطة التجربة المقترحة في ٣ فروع. يمكنك الآن فتح الدراسة الكاملة ومصفوفة الـ ١٥ فرصة، أو إعادة الجولة في أي وقت.'
              : 'You just saw the buyer flow, 3 documented gaps, and the 3-branch pilot plan live. Open the full 15-opportunity study now, replay, or explore freely.'}
          </p>

          <div className="mt-5 space-y-2.5">
            <button
              type="button"
              onClick={onOpenFullStudy}
              className="w-full inline-flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#D4AF37] to-amber-500 px-5 py-3 text-sm font-extrabold text-[#0B0F17] shadow-lg hover:brightness-105 transition-all cursor-pointer"
            >
              <FileBarChart2 className="h-4 w-4" />
              <span>
                {isAr ? 'فتح الدراسة الكاملة ومصفوفة الـ ١٥ فرصة' : 'Open Full Study & 15-Opportunity Matrix'}
              </span>
            </button>

            <div className="grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={onReplayTour}
                className={`inline-flex items-center justify-center gap-1.5 rounded-2xl border px-4 py-2.5 text-xs font-bold transition-colors cursor-pointer ${
                  isDark
                    ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-300 hover:bg-emerald-500/20'
                    : 'border-emerald-600/30 bg-emerald-50 text-emerald-700 hover:bg-emerald-100'
                }`}
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>{isAr ? 'إعادة الجولة' : 'Replay Demo'}</span>
              </button>

              <button
                type="button"
                onClick={onCloseFinale}
                className={`inline-flex items-center justify-center gap-1.5 rounded-2xl border px-4 py-2.5 text-xs font-bold transition-colors cursor-pointer ${
                  isDark
                    ? 'border-slate-700 text-slate-300 hover:bg-slate-800 hover:text-white'
                    : 'border-slate-300 text-slate-700 hover:bg-slate-100'
                }`}
              >
                <span>{isAr ? 'تصفّح بحرية' : 'Explore Freely'}</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // 3. Permanent Compact Floating Launcher when idle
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
          className={`group flex items-center gap-2 rounded-full border ps-2 pe-3.5 py-1.5 shadow-xl backdrop-blur-md transition-all hover:scale-[1.03] active:scale-[0.98] cursor-pointer ${
            isDark
              ? 'bg-slate-900/92 border-emerald-500/45 text-white hover:border-emerald-400'
              : 'bg-white/95 border-emerald-600/35 text-slate-900 hover:border-emerald-600'
          }`}
        >
          <PresenterAvatar
            chapter={1}
            isSpeaking={false}
            isMuted={false}
            pointerVisible={false}
            pointerClicking={false}
            pointerMode="none"
            pointDirection="center"
            size="sm"
            lang={lang}
          />
          <div className="text-start leading-tight">
            <div className="text-xs font-bold flex items-center gap-1">
              <span>{isAr ? 'شرح تفاعلي' : 'Guided Tour'}</span>
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
            </div>
            <div className="text-[10px] text-emerald-400 font-mono tabular-nums" dir="ltr">
              {formatTimer(totalDurationSec)}
            </div>
          </div>
        </button>
      </div>
    );
  }

  // 4. Active Mode: Spotlight + Zero-Lag Loom Pointer + Sleek Compact Corner Presenter HUD
  const padding = 8;
  const spotTop = highlightRect ? Math.max(4, highlightRect.top - padding) : 0;
  const spotLeft = highlightRect ? Math.max(4, highlightRect.left - padding) : 0;
  const spotWidth = highlightRect ? highlightRect.width + padding * 2 : 0;
  const spotHeight = highlightRect ? highlightRect.height + padding * 2 : 0;

  const isSpeaking = playbackStatus === 'speaking';
  const isEnded = playbackStatus === 'ended';
  const isLastStep = currentStepIndex >= totalSteps - 1;
  const displayTitle = isAr ? currentStep.titleAr : currentStep.titleEn;
  const displaySubtitle =
    activeSubtitle || (isAr ? currentStep.narrationAr : currentStep.narrationEn);

  const PrevIcon = isAr ? ChevronRight : ChevronLeft;
  const NextIcon = isAr ? ChevronLeft : ChevronRight;

  const pointerNearRight = viewportWidth > 0 && pointerState.x > viewportWidth - 220;

  return (
    <div className="no-print" dir={isAr ? 'rtl' : 'ltr'}>
      <style>{`
        @keyframes showcaseClickRipple {
          0% { transform: translate(-50%, -50%) scale(0.4); opacity: 0.95; }
          100% { transform: translate(-50%, -50%) scale(2.8); opacity: 0; }
        }
      `}</style>

      {/* Spotlight Ring */}
      {highlightRect ? (
        <div
          aria-hidden="true"
          className="fixed z-[106] pointer-events-none rounded-2xl border-2 border-emerald-400 transition-all duration-200 ease-out"
          style={{
            top: `${spotTop}px`,
            left: `${spotLeft}px`,
            width: `${spotWidth}px`,
            height: `${spotHeight}px`,
            boxShadow:
              '0 0 0 9999px rgba(2, 6, 23, 0.50), 0 0 0 4px rgba(16, 185, 129, 0.32), 0 0 28px rgba(16, 185, 129, 0.48)',
          }}
        >
          <div className="absolute -inset-1 rounded-2xl border border-amber-400/60 animate-pulse" />
        </div>
      ) : (
        <div
          aria-hidden="true"
          className="fixed inset-0 z-[105] pointer-events-none bg-slate-950/40 transition-opacity duration-200"
        />
      )}

      {/* Loom-Style Animated Pointer (transitions ONLY when gliding between targets; zero scroll lag) */}
      {pointerState.visible && (
        <div
          aria-hidden="true"
          data-testid="showcase-visual-pointer"
          className="fixed top-0 left-0 z-[112] pointer-events-none"
          style={{
            transform: `translate3d(${pointerState.x}px, ${pointerState.y}px, 0)`,
            transition: pointerState.gliding
              ? 'transform 500ms cubic-bezier(0.22, 1, 0.36, 1)'
              : 'none',
          }}
        >
          <span
            className="absolute top-0 left-0 rounded-full border-2 border-amber-400 bg-amber-400/20"
            style={{
              width: '30px',
              height: '30px',
              transform: 'translate(-50%, -50%)',
              animation: pointerState.clicking
                ? 'showcaseClickRipple 550ms ease-out forwards'
                : 'none',
            }}
          />
          {pointerState.waitingForPresenter && (
            <span
              className="absolute top-0 left-0 h-9 w-9 rounded-full border-2 border-emerald-400 animate-ping"
              style={{ transform: 'translate(-50%, -50%)' }}
            />
          )}

          {/* Crisp 34px Pointer Arrow aligned so the tip sits right on (x, y) */}
          <svg
            width="34"
            height="34"
            viewBox="0 0 32 32"
            className={`drop-shadow-[0_6px_12px_rgba(0,0,0,0.75)] transition-transform duration-150 ${
              pointerState.clicking ? 'scale-90' : 'scale-100'
            }`}
            style={{ transform: 'translate(-3px, -2px)', transformOrigin: 'top left' }}
          >
            <path
              d="M3 2 L27 13.5 L16.5 17 L13 28 Z"
              fill="#D4AF37"
              stroke="#0B0F17"
              strokeWidth="2.2"
              strokeLinejoin="round"
            />
          </svg>

          {pointerState.callout && (
            <div
              dir={isAr ? 'rtl' : 'ltr'}
              className={`absolute top-7 whitespace-nowrap rounded-full border border-amber-400/75 bg-slate-950/95 px-3 py-1 text-[11px] font-extrabold text-amber-300 shadow-2xl ${
                pointerNearRight ? 'right-2' : 'left-6'
              }`}
            >
              {pointerState.callout}
            </div>
          )}
        </div>
      )}

      {/* Compact Corner Presenter HUD */}
      <div
        role="region"
        aria-label={isAr ? 'المرشد التفاعلي للعرض' : 'Interactive Presenter HUD'}
        data-testid="showcase-presenter-hud"
        className={`fixed start-3 sm:start-5 z-[115] w-[min(calc(100vw-1.5rem),392px)] transition-all duration-300 ${
          shouldFlipToTop ? 'top-16 sm:top-18' : 'bottom-16 lg:bottom-5'
        }`}
      >
        <div
          className={`rounded-3xl border shadow-2xl backdrop-blur-xl p-3 sm:p-3.5 ${
            isDark
              ? 'bg-slate-900/94 border-emerald-500/40 text-white'
              : 'bg-white/96 border-slate-200 text-slate-900'
          }`}
        >
          <div className="flex items-center gap-3">
            <PresenterAvatar
              chapter={currentStep.chapter}
              isSpeaking={isSpeaking}
              isMuted={isMuted}
              pointerVisible={pointerState.visible}
              pointerClicking={pointerState.clicking}
              pointerMode={pointerState.mode}
              pointDirection={pointDirection}
              size="md"
              lang={lang}
            />

            <div className="flex-1 min-w-0 space-y-1.5">
              <div className="flex items-center justify-between gap-1.5">
                <span className="truncate text-[11px] font-extrabold text-emerald-400">
                  {isAr ? currentStep.badgeAr : currentStep.badgeEn}
                </span>

                <div className="flex items-center gap-1 shrink-0">
                  <span
                    data-testid="showcase-timer"
                    dir="ltr"
                    className={`rounded-full px-2 py-0.5 text-[10px] font-mono font-bold tabular-nums ${
                      isDark ? 'bg-slate-800 text-amber-300' : 'bg-slate-100 text-slate-700'
                    }`}
                  >
                    {formatTimer(totalElapsedSec)} / {formatTimer(totalDurationSec)}
                  </span>

                  <button
                    type="button"
                    onClick={onToggleCaptions}
                    aria-pressed={showCaptions}
                    aria-label={isAr ? 'إظهار أو إخفاء النص' : 'Toggle Captions'}
                    title={isAr ? 'النص المصاحب (CC)' : 'Toggle Captions'}
                    className={`rounded-full p-1 transition-colors cursor-pointer ${
                      showCaptions
                        ? 'bg-emerald-500/20 text-emerald-400'
                        : isDark
                          ? 'text-slate-400 hover:bg-slate-800 hover:text-white'
                          : 'text-slate-500 hover:bg-slate-100'
                    }`}
                  >
                    <MessageSquareText className="h-3.5 w-3.5" />
                  </button>

                  <button
                    type="button"
                    onClick={onStopTour}
                    aria-label={isAr ? 'إنهاء العرض (Esc)' : 'Exit Demo (Esc)'}
                    title={isAr ? 'إنهاء (Esc)' : 'Exit (Esc)'}
                    className={`rounded-full p-1 transition-colors cursor-pointer ${
                      isDark
                        ? 'text-rose-300 hover:bg-rose-500/20'
                        : 'text-rose-600 hover:bg-rose-100'
                    }`}
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>

              <div className="text-xs font-bold leading-snug truncate" title={displayTitle}>
                {displayTitle}
              </div>

              <div
                className="grid grid-cols-5 gap-1"
                role="tablist"
                aria-label={isAr ? 'فصول العرض الخمسة' : 'Five Demo Chapters'}
              >
                {chapters.map((ch) => {
                  const isCurrent = currentStep.chapter === ch.chapter;
                  const isDone = currentStep.chapter > ch.chapter;
                  return (
                    <button
                      key={ch.chapter}
                      type="button"
                      role="tab"
                      aria-selected={isCurrent}
                      aria-label={`${ch.chapter}. ${isAr ? ch.titleAr : ch.titleEn}`}
                      title={`${ch.chapter}. ${isAr ? ch.titleAr : ch.titleEn}`}
                      onClick={() => onGoToStep(ch.firstStepIndex)}
                      className={`h-1.5 rounded-full transition-all cursor-pointer ${
                        isCurrent
                          ? 'bg-emerald-400 ring-1 ring-emerald-400/50'
                          : isDone
                            ? 'bg-emerald-500/55 hover:bg-emerald-400'
                            : isDark
                              ? 'bg-slate-700 hover:bg-slate-500'
                              : 'bg-slate-300 hover:bg-slate-400'
                      }`}
                    />
                  );
                })}
              </div>

              <div className="flex items-center justify-between gap-1 pt-0.5">
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={onPrevStep}
                    disabled={currentStepIndex === 0}
                    aria-label={isAr ? 'المشهد السابق' : 'Previous Scene'}
                    className={`rounded-lg p-1.5 border transition-colors cursor-pointer disabled:opacity-35 disabled:cursor-not-allowed ${
                      isDark
                        ? 'border-slate-700 hover:bg-slate-800 text-slate-200'
                        : 'border-slate-200 hover:bg-slate-100 text-slate-700'
                    }`}
                  >
                    <PrevIcon className="h-3.5 w-3.5" />
                  </button>

                  <button
                    type="button"
                    onClick={onTogglePlayPause}
                    aria-label={
                      isSpeaking ? (isAr ? 'إيقاف مؤقت' : 'Pause') : isAr ? 'تشغيل' : 'Play'
                    }
                    className="inline-flex items-center gap-1 rounded-lg bg-emerald-600 hover:bg-emerald-500 px-2.5 py-1.5 text-[11px] font-bold text-white transition-colors cursor-pointer"
                  >
                    {isSpeaking ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
                    <span>
                      {isSpeaking
                        ? isAr
                          ? 'إيقاف'
                          : 'Pause'
                        : isEnded && isLastStep
                          ? isAr
                            ? 'إعادة'
                            : 'Replay'
                          : isAr
                            ? 'تشغيل'
                            : 'Play'}
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={onNextStep}
                    aria-label={
                      isLastStep
                        ? isAr
                          ? 'إنهاء العرض'
                          : 'Finish Demo'
                        : isAr
                          ? 'المشهد التالي'
                          : 'Next Scene'
                    }
                    className={`rounded-lg px-2 py-1.5 border text-[11px] font-bold transition-colors cursor-pointer ${
                      isLastStep
                        ? 'border-[#D4AF37]/50 bg-[#D4AF37]/15 text-[#D4AF37] hover:bg-[#D4AF37]/25'
                        : isDark
                          ? 'border-slate-700 hover:bg-slate-800 text-slate-200'
                          : 'border-slate-200 hover:bg-slate-100 text-slate-700'
                    }`}
                  >
                    {isLastStep ? (
                      <span>{isAr ? 'إنهاء' : 'Finish'}</span>
                    ) : (
                      <NextIcon className="h-3.5 w-3.5" />
                    )}
                  </button>
                </div>

                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={onToggleDemoMode}
                    title={
                      isAr
                        ? 'التبديل بين التشغيل التلقائي والنقر اليدوي'
                        : 'Toggle Auto vs Presenter Click Mode'
                    }
                    className={`inline-flex items-center gap-1 rounded-lg px-2 py-1 border text-[10px] font-bold transition-colors cursor-pointer ${
                      demoMode === 'presenter'
                        ? 'border-amber-500/50 bg-amber-500/15 text-amber-300'
                        : isDark
                          ? 'border-slate-700 hover:bg-slate-800 text-slate-300'
                          : 'border-slate-200 hover:bg-slate-100 text-slate-700'
                    }`}
                  >
                    <MousePointerClick className="h-3 w-3" />
                    <span>
                      {demoMode === 'presenter'
                        ? isAr
                          ? 'يدوي'
                          : 'Manual'
                        : isAr
                          ? 'تلقائي'
                          : 'Auto'}
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={onToggleMute}
                    aria-label={isMuted ? (isAr ? 'تشغيل الصوت' : 'Unmute') : isAr ? 'كتم الصوت' : 'Mute'}
                    className={`rounded-lg p-1.5 border transition-colors cursor-pointer ${
                      isMuted
                        ? 'border-amber-500/40 bg-amber-500/15 text-amber-400'
                        : isDark
                          ? 'border-slate-700 hover:bg-slate-800 text-slate-200'
                          : 'border-slate-200 hover:bg-slate-100 text-slate-700'
                    }`}
                  >
                    {isMuted ? <VolumeX className="h-3.5 w-3.5" /> : <Volume2 className="h-3.5 w-3.5" />}
                  </button>

                  <button
                    type="button"
                    onClick={onToggleSpeed}
                    aria-label={isAr ? 'سرعة الصوت' : 'Playback Speed'}
                    className={`inline-flex items-center gap-0.5 rounded-lg px-1.5 py-1 border text-[10px] font-bold tabular-nums transition-colors cursor-pointer ${
                      playbackRate > 1
                        ? 'border-emerald-500/40 bg-emerald-500/15 text-emerald-400'
                        : isDark
                          ? 'border-slate-700 hover:bg-slate-800 text-slate-300'
                          : 'border-slate-200 hover:bg-slate-100 text-slate-700'
                    }`}
                  >
                    <Gauge className="h-3 w-3" />
                    <span>{playbackRate}x</span>
                  </button>
                </div>
              </div>
            </div>
          </div>

          {showCaptions && (
            <p
              aria-live="polite"
              data-testid="showcase-captions-box"
              className={`mt-2.5 rounded-2xl border px-3 py-2 text-xs leading-relaxed ${
                isDark
                  ? 'bg-slate-950/75 border-slate-800 text-slate-200'
                  : 'bg-slate-50 border-slate-200 text-slate-800'
              }`}
            >
              {displaySubtitle}
            </p>
          )}
        </div>
      </div>
    </div>
  );
};
