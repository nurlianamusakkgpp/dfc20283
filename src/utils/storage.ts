import { PlayerProgress } from '../types/game';

const STORAGE_KEY = 'database_quest_dfc20283_prefs_v2';

export const DEFAULT_PROGRESS: PlayerProgress = {
  soundEnabled: true,
  blitzHighScore: 0,
  blitzBestStreak: 0,
};

export function loadProgress(): PlayerProgress {
  if (typeof window === 'undefined') {
    return DEFAULT_PROGRESS;
  }
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PROGRESS;
    const parsed = JSON.parse(raw) as Partial<PlayerProgress>;
    return {
      soundEnabled:
        typeof parsed.soundEnabled === 'boolean' ? parsed.soundEnabled : DEFAULT_PROGRESS.soundEnabled,
      blitzHighScore:
        typeof parsed.blitzHighScore === 'number' && Number.isFinite(parsed.blitzHighScore)
          ? Math.max(0, Math.round(parsed.blitzHighScore))
          : 0,
      blitzBestStreak:
        typeof parsed.blitzBestStreak === 'number' && Number.isFinite(parsed.blitzBestStreak)
          ? Math.max(0, Math.round(parsed.blitzBestStreak))
          : 0,
    };
  } catch {
    return DEFAULT_PROGRESS;
  }
}

export function saveProgress(progress: PlayerProgress): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // Ignore storage quota errors
  }
}

export function computeStars(score: number, maxScore: number): number {
  if (maxScore <= 0) return 0;
  const ratio = score / maxScore;
  if (ratio >= 0.9) return 3;
  if (ratio >= 0.7) return 2;
  if (ratio >= 0.4) return 1;
  return 0;
}
