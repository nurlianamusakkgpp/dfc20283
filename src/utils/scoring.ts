import { useEffect, useRef, useState } from 'react';
import { SPEED_BONUS_MAX } from '../types/game';

export interface ActivityScoreBreakdown {
  accuracyPoints: number;
  speedBonus: number;
  totalPoints: number;
  elapsedSeconds: number;
}

/**
 * Computes an additional speed bonus (0..25 pts) based on completion time and accuracy.
 * Requires at least 40% accuracy so rushing with blind guesses cannot farm speed points.
 */
export function computeSpeedBonus(
  accuracyPoints: number,
  elapsedSeconds: number,
  estimatedMinutes: number
): number {
  const clampedAcc = Math.max(0, Math.min(100, Math.round(accuracyPoints)));
  if (clampedAcc < 40) return 0;

  const targetSeconds = Math.max(60, estimatedMinutes * 60);
  const fastThreshold = targetSeconds * 0.35;
  const cutoffSeconds = targetSeconds * 1.5;

  let timeFactor = 0;
  if (elapsedSeconds <= fastThreshold) {
    timeFactor = 1;
  } else if (elapsedSeconds < cutoffSeconds) {
    timeFactor = Math.max(
      0,
      1 - (elapsedSeconds - fastThreshold) / (cutoffSeconds - fastThreshold)
    );
  }

  return Math.min(
    SPEED_BONUS_MAX,
    Math.max(0, Math.round(SPEED_BONUS_MAX * timeFactor * (clampedAcc / 100)))
  );
}

export function computeActivityScore(
  accuracyPoints: number,
  elapsedSeconds: number,
  estimatedMinutes: number
): ActivityScoreBreakdown {
  const cleanAcc = Math.max(0, Math.min(100, Math.round(accuracyPoints)));
  const speedBonus = computeSpeedBonus(cleanAcc, elapsedSeconds, estimatedMinutes);
  return {
    accuracyPoints: cleanAcc,
    speedBonus,
    totalPoints: Math.min(100 + SPEED_BONUS_MAX, cleanAcc + speedBonus),
    elapsedSeconds,
  };
}

export function formatElapsedTime(totalSeconds: number): string {
  const safe = Math.max(0, Math.floor(totalSeconds));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export function useActivityTimer(paused: boolean) {
  const startTimeRef = useRef<number>(Date.now());
  const frozenSecondsRef = useRef<number | null>(null);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);

  useEffect(() => {
    if (paused) {
      if (frozenSecondsRef.current === null) {
        const finalSec = Math.max(
          1,
          Math.floor((Date.now() - startTimeRef.current) / 1000)
        );
        frozenSecondsRef.current = finalSec;
        setElapsedSeconds(finalSec);
      }
      return;
    }

    frozenSecondsRef.current = null;
    const id = window.setInterval(() => {
      const next = Math.max(0, Math.floor((Date.now() - startTimeRef.current) / 1000));
      setElapsedSeconds(next);
    }, 1000);

    return () => window.clearInterval(id);
  }, [paused]);

  const getElapsedSeconds = (): number => {
    if (frozenSecondsRef.current !== null) return frozenSecondsRef.current;
    return Math.max(1, Math.floor((Date.now() - startTimeRef.current) / 1000));
  };

  const resetTimer = () => {
    startTimeRef.current = Date.now();
    frozenSecondsRef.current = null;
    setElapsedSeconds(0);
  };

  return {
    elapsedSeconds,
    getElapsedSeconds,
    resetTimer,
  };
}
