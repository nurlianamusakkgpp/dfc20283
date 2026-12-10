import { useEffect, useRef, useState } from 'react';

export interface ActivityCompletionOutcome {
  points: number;
  elapsedSeconds: number;
}

export function formatElapsedTime(totalSeconds: number): string {
  const safe = Math.max(0, Math.floor(totalSeconds));
  const hrs = Math.floor(safe / 3600);
  const mins = Math.floor((safe % 3600) / 60);
  const secs = safe % 60;
  if (hrs > 0) {
    return `${String(hrs).padStart(2, '0')}:${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  }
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
