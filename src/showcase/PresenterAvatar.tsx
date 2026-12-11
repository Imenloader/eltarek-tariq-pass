import React, { useEffect, useState } from 'react';
import { UserRound } from 'lucide-react';
import { withBase } from '../utils/assetUrl';

export interface PresenterAvatarProps {
  chapter: 1 | 2 | 3 | 4 | 5;
  isSpeaking: boolean;
  isMuted: boolean;
  pointerVisible: boolean;
  pointerClicking: boolean;
  pointerMode?: 'click' | 'focus' | 'none';
  /** Direction from the presenter avatar toward the active screen target. */
  pointDirection: 'left' | 'right' | 'center';
  size?: 'sm' | 'md' | 'lg';
  lang: 'ar' | 'en';
}

const SPRITE_FRAMES_STRATEGIC = [7, 1, 2, 7, 1, 3];
const SPRITE_FRAMES_INTERACTIVE = [1, 2, 1, 3, 2, 1];

/**
 * Renders the custom 4x2 executive presenter spritesheet with calm, crisp pose transitions
 * (instant snap with zero CSS sliding across frames):
 * - Frame 0: Calm confident smile (Idle / Finale)
 * - Frames 1, 2, 3: Measured natural speaking & explaining gestures
 * - Frame 4 / 5: Steady Left/Right pointing toward active interactive targets
 * - Frame 6: Click action cue
 * - Frame 7: Strategic insight raised-finger cue (Chapters 4 & 5)
 */
export const PresenterAvatar: React.FC<PresenterAvatarProps> = ({
  chapter,
  isSpeaking,
  isMuted,
  pointerVisible,
  pointerClicking,
  pointerMode = 'none',
  pointDirection,
  size = 'md',
  lang,
}) => {
  const [speakTick, setSpeakTick] = useState(0);
  const [imgFailed, setImgFailed] = useState(false);

  const spriteUrl = withBase('/images/showcase/presenter-spritesheet.png');

  useEffect(() => {
    if (!isSpeaking || isMuted || pointerClicking) return;
    const interval = setInterval(() => {
      setSpeakTick((t) => (t + 1) % 24);
    }, 460);
    return () => clearInterval(interval);
  }, [isSpeaking, isMuted, pointerClicking]);

  let frameIndex = 0;
  if (pointerClicking) {
    frameIndex = 6; // Forward click action cue
  } else if (pointerVisible && pointerMode === 'click' && pointDirection === 'left') {
    frameIndex = 4; // Steady Point Left toward real click target
  } else if (pointerVisible && pointerMode === 'click' && pointDirection === 'right') {
    frameIndex = 5; // Steady Point Right toward real click target
  } else if (isSpeaking && !isMuted) {
    const seq = chapter >= 4 ? SPRITE_FRAMES_STRATEGIC : SPRITE_FRAMES_INTERACTIVE;
    frameIndex = seq[speakTick % seq.length];
  } else {
    frameIndex = 0; // Calm smiling idle
  }

  const col = frameIndex % 4;
  const row = Math.floor(frameIndex / 4);
  const bgPosX = `${(col / 3) * 100}%`;
  const bgPosY = `${row * 100}%`;

  const sizeClasses =
    size === 'sm'
      ? 'w-14 h-14'
      : size === 'lg'
        ? 'w-24 h-24'
        : 'w-[72px] h-[72px] sm:w-[88px] sm:h-[88px]';

  const activePulse = isSpeaking && !isMuted;

  return (
    <div
      className={`relative shrink-0 rounded-2xl overflow-hidden border transition-colors duration-300 ${sizeClasses} ${
        pointerClicking
          ? 'border-amber-400 shadow-[0_0_20px_rgba(212,175,55,0.45)]'
          : activePulse
            ? 'border-emerald-400/80 shadow-[0_0_16px_rgba(16,185,129,0.30)]'
            : 'border-white/20 shadow-md'
      } bg-gradient-to-b from-slate-800 via-slate-900 to-[#0B0F17]`}
      aria-label={lang === 'ar' ? 'المستشار التفاعلي طارق باس' : 'Tariq Pass Executive Presenter'}
    >
      <img
        src={spriteUrl}
        alt=""
        className="sr-only"
        onError={() => setImgFailed(true)}
      />

      {!imgFailed ? (
        <div
          role="img"
          data-testid="showcase-presenter-sprite"
          data-frame={frameIndex}
          aria-label={lang === 'ar' ? 'المرشد التنفيذي التفاعلي' : 'Interactive Executive Guide'}
          className="w-full h-full bg-no-repeat transition-none"
          style={{
            backgroundImage: `url("${spriteUrl}")`,
            backgroundSize: '400% 200%',
            backgroundPosition: `${bgPosX} ${bgPosY}`,
          }}
        />
      ) : (
        <div className="w-full h-full flex items-center justify-center text-emerald-400">
          <UserRound className="w-9 h-9" />
        </div>
      )}

      <span
        aria-hidden="true"
        className={`absolute bottom-1.5 end-1.5 h-2.5 w-2.5 rounded-full ring-2 ring-slate-950 transition-colors ${
          pointerClicking
            ? 'bg-amber-400'
            : activePulse
              ? 'bg-emerald-400 animate-pulse'
              : 'bg-slate-500'
        }`}
      />
    </div>
  );
};
