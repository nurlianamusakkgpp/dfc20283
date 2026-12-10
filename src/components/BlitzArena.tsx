import React, { useEffect, useState } from 'react';
import { ArrowLeft, Heart, RotateCcw, Trophy, Zap } from 'lucide-react';
import { BLITZ_QUESTIONS } from '../data/dfc20283Data';
import { BlitzQuestion } from '../types/game';
import { soundFX } from '../utils/sound';

interface BlitzArenaProps {
  highScore: number;
  bestStreak: number;
  onFinishBlitz: (score: number, maxStreak: number) => void;
  onExit: () => void;
}

function shuffleQuestions(list: BlitzQuestion[]): BlitzQuestion[] {
  const copy = [...list];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export const BlitzArena: React.FC<BlitzArenaProps> = ({
  highScore,
  bestStreak,
  onFinishBlitz,
  onExit,
}) => {
  const [phase, setPhase] = useState<'ready' | 'playing' | 'over'>('ready');
  const [deck, setDeck] = useState<BlitzQuestion[]>(() => shuffleQuestions(BLITZ_QUESTIONS));
  const [qIdx, setQIdx] = useState(0);
  const [timeLeft, setTimeLeft] = useState(90);
  const [lives, setLives] = useState(3);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [maxStreak, setMaxStreak] = useState(0);
  const [answeredState, setAnsweredState] = useState<{
    chosen: number;
    correct: boolean;
  } | null>(null);

  const currentQuestion = deck[qIdx % deck.length];
  const multiplier = streak >= 6 ? 3 : streak >= 3 ? 2 : 1;

  useEffect(() => {
    if (phase !== 'playing') return;
    const timer = window.setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          window.clearInterval(timer);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [phase]);

  useEffect(() => {
    if (phase === 'playing' && (timeLeft === 0 || lives <= 0)) {
      soundFX.playVictory();
      setPhase('over');
      onFinishBlitz(score, maxStreak);
    }
  }, [phase, timeLeft, lives, score, maxStreak, onFinishBlitz]);

  const startBlitz = () => {
    soundFX.playClick();
    setDeck(shuffleQuestions(BLITZ_QUESTIONS));
    setQIdx(0);
    setTimeLeft(90);
    setLives(3);
    setScore(0);
    setStreak(0);
    setMaxStreak(0);
    setAnsweredState(null);
    setPhase('playing');
  };

  const handleAnswer = (idx: number) => {
    if (answeredState || phase !== 'playing') return;
    const isCorrect = idx === currentQuestion.correctIndex;
    setAnsweredState({ chosen: idx, correct: isCorrect });

    if (isCorrect) {
      soundFX.playCorrect();
      const nextStreak = streak + 1;
      const mult = nextStreak >= 6 ? 3 : nextStreak >= 3 ? 2 : 1;
      setScore((prev) => prev + 100 * mult);
      setStreak(nextStreak);
      setMaxStreak((prev) => Math.max(prev, nextStreak));
    } else {
      soundFX.playError();
      setStreak(0);
      setLives((prev) => prev - 1);
    }

    window.setTimeout(() => {
      setAnsweredState(null);
      setQIdx((prev) => prev + 1);
    }, 650);
  };

  if (phase === 'ready') {
    return (
      <div className="max-w-2xl mx-auto px-4 py-12">
        <div className="bg-white border border-slate-200 rounded-2xl p-8 space-y-6">
          <button
            type="button"
            onClick={() => {
              soundFX.playClick();
              onExit();
            }}
            className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-slate-900 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Missions</span>
          </button>

          <div className="space-y-2">
            <p className="text-xs font-medium text-amber-700">90-Second Rapid Fire Mode</p>
            <h1 className="font-display text-3xl font-bold text-slate-900">
              DFC20283 Blitz Arena
            </h1>
            <p className="text-sm text-slate-600 leading-relaxed">
              Answer mixed questions across DBMS, ERD, Normalization, and SQL before the 90-second timer runs out. Build 3x and 6x streaks for bonus multipliers—three wrong answers end the run.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4 bg-slate-50 border border-slate-200 rounded-xl p-4">
            <div>
              <p className="text-xs text-slate-500">Personal High Score</p>
              <p className="font-mono text-2xl font-bold text-slate-900 tabular-nums">
                {highScore}
              </p>
            </div>
            <div>
              <p className="text-xs text-slate-500">Best Combo Streak</p>
              <p className="font-mono text-2xl font-bold text-amber-600 tabular-nums">
                {bestStreak}x
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={startBlitz}
            className="w-full py-3 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-xl inline-flex items-center justify-center gap-2 cursor-pointer"
          >
            <Zap className="w-4 h-4" />
            <span>Start 90s Blitz</span>
          </button>
        </div>
      </div>
    );
  }

  if (phase === 'over') {
    return (
      <div className="max-w-2xl mx-auto px-4 py-12">
        <div className="bg-white border border-slate-200 rounded-2xl p-8 text-center space-y-6">
          <div className="w-14 h-14 mx-auto rounded-2xl bg-amber-50 border border-amber-200 flex items-center justify-center">
            <Trophy className="w-7 h-7 text-amber-600" />
          </div>
          <div className="space-y-2">
            <p className="text-xs font-medium text-slate-500">
              {lives <= 0 ? 'Out of Lives' : 'Time Up'} · Practice Blitz Complete
            </p>
            <h2 className="font-display text-3xl font-bold text-slate-900">
              Final Score: <span className="font-mono tabular-nums">{score}</span>
            </h2>
            <p className="text-sm text-slate-600">
              Best combo streak: <strong className="font-mono text-amber-700">{maxStreak}x</strong> · Complete the 12 subtopic activities to record assessment points.
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <button
              type="button"
              onClick={startBlitz}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-lg cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Play Again</span>
            </button>
            <button
              type="button"
              onClick={() => {
                soundFX.playClick();
                onExit();
              }}
              className="px-5 py-2.5 text-sm font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg cursor-pointer"
            >
              Back to Activities
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-8 space-y-6">
      {/* Live Blitz HUD */}
      <div className="bg-slate-900 text-white rounded-2xl px-6 py-4 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-2" aria-label={`${lives} lives remaining`}>
          {[1, 2, 3].map((i) => (
            <Heart
              key={i}
              className={`w-5 h-5 ${
                i <= lives ? 'fill-red-500 text-red-500' : 'text-slate-700'
              }`}
            />
          ))}
        </div>

        <div className="flex items-center gap-6 font-mono text-sm tabular-nums">
          <span>
            Score <strong className="text-emerald-400 text-base">{score}</strong>
          </span>
          <span>
            Combo <strong className="text-amber-400 text-base">{multiplier}x</strong>
          </span>
          <span
            className={`px-3 py-1 rounded-md font-bold ${
              timeLeft <= 15 ? 'bg-red-600 text-white' : 'bg-slate-800 text-slate-100'
            }`}
          >
            {timeLeft}s
          </span>
        </div>
      </div>

      {/* Question Card */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-6">
        <div className="flex items-center justify-between text-xs text-slate-500">
          <span>Topic · {currentQuestion.topic}</span>
          <span className="font-mono tabular-nums">Q#{qIdx + 1}</span>
        </div>

        <h2 className="font-display text-xl sm:text-2xl font-bold text-slate-900 leading-snug">
          {currentQuestion.question}
        </h2>

        <div className="grid grid-cols-1 gap-3">
          {currentQuestion.options.map((opt, idx) => {
            const isChosen = answeredState?.chosen === idx;
            const isCorrectOpt = idx === currentQuestion.correctIndex;
            const showCorrect = answeredState && isCorrectOpt;
            const showWrong = answeredState && isChosen && !isCorrectOpt;

            return (
              <button
                key={opt}
                type="button"
                disabled={Boolean(answeredState)}
                onClick={() => handleAnswer(idx)}
                className={`px-5 py-3.5 text-left text-sm font-medium rounded-xl border transition-all cursor-pointer ${
                  showCorrect
                    ? 'bg-emerald-50 border-emerald-500 text-emerald-900 font-semibold'
                    : showWrong
                      ? 'bg-red-50 border-red-500 text-red-900 font-semibold'
                      : 'bg-white border-slate-200 text-slate-800 hover:border-blue-500 hover:bg-blue-50/40'
                }`}
              >
                <span className="font-mono text-xs text-slate-400 mr-3">
                  {String.fromCharCode(65 + idx)}.
                </span>
                {opt}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
