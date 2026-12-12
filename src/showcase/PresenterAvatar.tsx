import React, { useEffect, useState } from 'react';
import { UserRound } from 'lucide-react';
import { withBase } from '../utils/assetUrl';

export interface PresenterAvatarProps {
  chapter: 1 | 2 | 3 | 4 | 5;
  isSpeaking: boolean;
  isMuted: boolean;
  /** Real-time normalized voice RMS amplitude (0..1) from Web Audio AnalyserNode. */
  audioLevel?: number;
  /** Low-to-mid vocal frequency balance (0..1) to distinguish rounded O/U vs open vowels. */
  audioLowRatio?: number;
  pointerClicking?: boolean;
  size?: 'sm' | 'md' | 'lg';
  lang: 'ar' | 'en';
}

/**
 * Photorealistic Loom-Style Executive Camera Bubble backed by a pixel-locked 4x2 viseme sheet:
 * - Frame 0: Neutral closed lips (natural silences between words)
 * - Frame 1: Natural eye blink (randomized 3.2s-5.4s cadence)
 * - Frame 2: Soft lips parted (low speech energy)
 * - Frame 3: Conversational open speech
 * - Frame 4: Emphatic open vowel + subtle brow lift
 * - Frame 5: Rounded O/U vowel
 * - Frame 6: Explaining smile
 * - Frame 7: Warm executive closed-mouth smile (idle / finale)
 */
export const PresenterAvatar: React.FC<PresenterAvatarProps> = ({
  chapter,
  isSpeaking,
  isMuted,
  audioLevel = 0,
  audioLowRatio = 0.5,
  pointerClicking = false,
  size = 'md',
  lang,
}) => {
  const [isBlinking, setIsBlinking] = useState(false);
  const [fallbackPulse, setFallbackPulse] = useState(0);
  const [imgFailed, setImgFailed] = useState(false);

  const spriteUrl = withBase('/images/showcase/presenter-spritesheet.png');

  // Natural randomized eye blinking (~130ms blink every 3.2s - 5.4s)
  useEffect(() => {
    let blinkTimeout: ReturnType<typeof setTimeout> | null = null;
    let openTimeout: ReturnType<typeof setTimeout> | null = null;

    const scheduleNextBlink = () => {
      const delay = 3200 + Math.round(Math.random() * 2200);
      blinkTimeout = setTimeout(() => {
        setIsBlinking(true);
        openTimeout = setTimeout(() => {
          setIsBlinking(false);
          scheduleNextBlink();
        }, 130);
      }, delay);
    };

    scheduleNextBlink();
    return () => {
      if (blinkTimeout) clearTimeout(blinkTimeout);
      if (openTimeout) clearTimeout(openTimeout);
    };
  }, []);

  // Gentle organic speech cadence fallback if browser blocks Web Audio AnalyserNode
  useEffect(() => {
    if (!isSpeaking || isMuted) {
      setFallbackPulse(0);
      return;
    }
    const id = setInterval(() => {
      setFallbackPulse((p) => (p + 1) % 6);
    }, 190);
    return () => clearInterval(id);
  }, [isSpeaking, isMuted]);

  const activeVoice = isSpeaking && !isMuted;
  let targetFrame = 7; // Warm executive smile when idle / paused

  if (!activeVoice) {
    targetFrame = isBlinking ? 1 : 7;
  } else if (isBlinking && audioLevel < 0.28) {
    targetFrame = 1; // Real blink during softer syllables
  } else if (pointerClicking) {
    targetFrame = 6; // Confident explaining smile during click cue
  } else if (audioLevel > 0.01) {
    // True Web Audio API frequency/amplitude lip-sync
    if (audioLevel < 0.055) {
      targetFrame = 0; // Mouth closes cleanly on pauses between words
    } else if (audioLevel < 0.18) {
      targetFrame = 2; // Soft mouth parted
    } else if (audioLevel < 0.35) {
      targetFrame = audioLowRatio > 0.56 ? 5 : 3; // Rounded O/U vs conversational speech
    } else if (chapter >= 4 && audioLevel > 0.52) {
      targetFrame = 4; // Emphatic open vowel + subtle eyebrow raise
    } else {
      targetFrame = audioLowRatio > 0.58 ? 5 : audioLevel > 0.48 ? 4 : 6;
    }
  } else {
    // Graceful fallback when analyser has 0 signal (e.g. non-WebAudio / synthetic captions)
    const fallbackSeq = [2, 3, 0, 5, 3, 6];
    targetFrame = fallbackSeq[fallbackPulse % fallbackSeq.length];
  }

  // Dual-layer 55ms opacity cross-dissolve for zero-jitter video-like smoothness
  const [layerState, setLayerState] = useState<{
    back: number;
    front: number;
    frontOpacity: number;
  }>({
    back: targetFrame,
    front: targetFrame,
    frontOpacity: 1,
  });

  useEffect(() => {
    if (targetFrame === layerState.front) return;
    setLayerState((prev) => ({
      back: prev.front,
      front: targetFrame,
      frontOpacity: 0,
    }));
    const raf = requestAnimationFrame(() => {
      setLayerState((prev) => ({ ...prev, frontOpacity: 1 }));
    });
    return () => cancelAnimationFrame(raf);
  }, [targetFrame, layerState.front]);

  const getSpriteStyle = (frame: number): React.CSSProperties => {
    const col = frame % 4;
    const row = Math.floor(frame / 4);
    return {
      backgroundImage: `url("${spriteUrl}")`,
      backgroundSize: '400% 200%',
      backgroundPosition: `${(col / 3) * 100}% ${row * 100}%`,
    };
  };

  const sizeClasses =
    size === 'sm'
      ? 'w-12 h-12'
      : size === 'lg'
        ? 'w-24 h-24'
        : 'w-[74px] h-[74px] sm:w-[86px] sm:h-[86px]';

  const glowStrength = activeVoice ? Math.min(0.55, 0.2 + audioLevel * 0.45) : 0;

  return (
    <div
      className={`relative shrink-0 rounded-full p-[2.5px] transition-shadow duration-150 ${sizeClasses}`}
      style={{
        background: pointerClicking
          ? 'linear-gradient(135deg, #D4AF37, #10B981)'
          : activeVoice
            ? 'linear-gradient(135deg, #10B981, #D4AF37)'
            : 'linear-gradient(135deg, rgba(255,255,255,0.28), rgba(148,163,184,0.18))',
        boxShadow:
          glowStrength > 0
            ? `0 0 ${Math.round(12 + audioLevel * 14)}px rgba(16, 185, 129, ${glowStrength.toFixed(2)})`
            : '0 4px 14px rgba(0,0,0,0.45)',
      }}
      aria-label={lang === 'ar' ? 'المستشار التفاعلي طارق باس' : 'Tariq Pass Live Presenter'}
    >
      <style>{`
        @keyframes presenterLiveCamSway {
          0%, 100% { transform: scale(1.03) translate3d(0px, 0px, 0px); }
          50% { transform: scale(1.045) translate3d(0px, -1px, 0px); }
        }
      `}</style>

      <div className="relative w-full h-full rounded-full overflow-hidden bg-slate-900">
        <img
          src={spriteUrl}
          alt=""
          className="sr-only"
          onError={() => setImgFailed(true)}
        />

        {!imgFailed ? (
          <div
            className="relative w-full h-full"
            style={{
              animation: activeVoice ? 'presenterLiveCamSway 5s ease-in-out infinite' : 'none',
              transform: activeVoice ? undefined : 'scale(1.03)',
            }}
          >
            {/* Back locked layer */}
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-no-repeat transition-none"
              style={getSpriteStyle(layerState.back)}
            />
            {/* Front cross-dissolve viseme layer */}
            <div
              role="img"
              data-testid="showcase-presenter-sprite"
              data-frame={layerState.front}
              aria-label={lang === 'ar' ? 'المرشد التنفيذي التفاعلي' : 'Live Executive Guide'}
              className="absolute inset-0 bg-no-repeat transition-opacity duration-75"
              style={{
                ...getSpriteStyle(layerState.front),
                opacity: layerState.frontOpacity,
              }}
            />
          </div>
        ) : (
          <div className="w-full h-full flex items-center justify-center text-emerald-400">
            <UserRound className="w-8 h-8" />
          </div>
        )}
      </div>

      {/* Live Camera Mic Status Indicator */}
      <span
        aria-hidden="true"
        className={`absolute bottom-0.5 end-0.5 h-3 w-3 rounded-full ring-2 ring-slate-950 transition-colors ${
          pointerClicking
            ? 'bg-amber-400'
            : activeVoice
              ? 'bg-emerald-400 animate-pulse'
              : 'bg-slate-500'
        }`}
      />
    </div>
  );
};
