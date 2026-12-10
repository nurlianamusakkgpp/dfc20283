import React, { useState } from 'react';
import { ArrowLeft, CheckCircle2, Clock, RotateCcw, Server, Star, XCircle, Zap } from 'lucide-react';
import { DBMS_ROUNDS, SUBTOPIC_ACTIVITIES } from '../data/dfc20283Data';
import {
  ActivityScoreBreakdown,
  computeActivityScore,
  formatElapsedTime,
  useActivityTimer,
} from '../utils/scoring';
import { soundFX } from '../utils/sound';
import { computeStars } from '../utils/storage';

interface DbmsMissionProps {
  onComplete: (pointsEarned: number) => void;
  onExit: () => void;
}

export const DbmsMission: React.FC<DbmsMissionProps> = ({ onComplete, onExit }) => {
  const [roundIdx, setRoundIdx] = useState(0);
  const [selectedSystemType, setSelectedSystemType] = useState<
    'file-pitfall' | 'dbms-advantage' | null
  >(null);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [triageCorrect, setTriageCorrect] = useState(0);
  const [componentCorrect, setComponentCorrect] = useState(0);
  const [streak, setStreak] = useState(0);
  const [finished, setFinished] = useState(false);
  const [finalScore, setFinalScore] = useState<ActivityScoreBreakdown | null>(null);
  const { elapsedSeconds, getElapsedSeconds, resetTimer } = useActivityTimer(finished);
  const estimatedMinutes = SUBTOPIC_ACTIVITIES.s1_2?.estimatedMinutes || 6;

  const round = DBMS_ROUNDS[roundIdx];
  const isTriage = round.type === 'triage';
  const correctCount = triageCorrect + componentCorrect;
  const ptsPerRound = 10;
  const totalPts = Math.min(100, correctCount * ptsPerRound);

  const canSubmit = isTriage
    ? selectedSystemType !== null && selectedCategory !== null
    : selectedCategory !== null;

  const isRoundCorrect = isTriage
    ? selectedSystemType === round.correctSystemType &&
      selectedCategory === round.correctCategory
    : selectedCategory === round.correctCategory;

  const handleSubmit = () => {
    if (!canSubmit || submitted) return;
    setSubmitted(true);
    if (isRoundCorrect) {
      soundFX.playCorrect();
      if (isTriage) {
        setTriageCorrect((prev) => prev + 1);
      } else {
        setComponentCorrect((prev) => prev + 1);
      }
      setStreak((prev) => prev + 1);
    } else {
      soundFX.playError();
      setStreak(0);
    }
  };

  const handleNext = () => {
    soundFX.playClick();
    if (roundIdx + 1 < DBMS_ROUNDS.length) {
      setRoundIdx((prev) => prev + 1);
      setSelectedSystemType(null);
      setSelectedCategory(null);
      setSubmitted(false);
    } else {
      const breakdown = computeActivityScore(totalPts, getElapsedSeconds(), estimatedMinutes);
      setFinalScore(breakdown);
      soundFX.playVictory();
      setFinished(true);
      onComplete(breakdown.totalPoints);
    }
  };

  const handleRestart = () => {
    soundFX.playClick();
    setRoundIdx(0);
    setSelectedSystemType(null);
    setSelectedCategory(null);
    setSubmitted(false);
    setTriageCorrect(0);
    setComponentCorrect(0);
    setStreak(0);
    setFinished(false);
    setFinalScore(null);
    resetTimer();
  };

  if (finished) {
    const displayScore = finalScore || {
      accuracyPoints: totalPts,
      speedBonus: 0,
      totalPoints: totalPts,
      elapsedSeconds,
    };
    const stars = computeStars(displayScore.totalPoints, 125);
    return (
      <div className="max-w-2xl mx-auto px-4 py-12">
        <div className="bg-white border border-slate-200 rounded-2xl p-8 text-center space-y-6">
          <div className="flex justify-center gap-2">
            {[1, 2, 3].map((i) => (
              <Star
                key={i}
                className={`w-10 h-10 ${
                  i <= stars ? 'fill-amber-400 text-amber-400' : 'text-slate-200'
                }`}
              />
            ))}
          </div>
          <div className="space-y-2">
            <p className="text-xs font-medium text-slate-500">Subtopic 1.2 Recorded</p>
            <h2 className="font-display text-3xl font-bold text-slate-900">
              Topic 1.2 DBMS Concept
            </h2>
            <p className="text-slate-600 text-sm">
              You diagnosed {correctCount} out of {DBMS_ROUNDS.length} scenarios in{' '}
              <strong className="font-mono text-slate-900">{formatElapsedTime(displayScore.elapsedSeconds)}</strong>{' '}
              and earned {displayScore.totalPoints} assessment points.
            </p>
          </div>

          <div className="grid grid-cols-3 gap-3 bg-slate-50 border border-slate-200 rounded-xl p-4">
            <div>
              <p className="text-xs text-slate-500">Accuracy ({correctCount}/{DBMS_ROUNDS.length})</p>
              <p className="font-mono text-xl font-bold text-slate-900 tabular-nums">
                {displayScore.accuracyPoints}/100
              </p>
            </div>
            <div>
              <p className="text-xs text-slate-500">Speed Bonus</p>
              <p className="font-mono text-xl font-bold text-amber-600 tabular-nums">
                +{displayScore.speedBonus}/25
              </p>
            </div>
            <div>
              <p className="text-xs text-slate-500">Total Saved</p>
              <p className="font-mono text-xl font-bold text-emerald-600 tabular-nums">
                {displayScore.totalPoints}/125
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <button
              type="button"
              onClick={handleRestart}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Retry Activity</span>
            </button>
            <button
              type="button"
              onClick={() => {
                soundFX.playClick();
                onExit();
              }}
              className="px-5 py-2.5 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-lg cursor-pointer"
            >
              Back to Activities
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <button
          type="button"
          onClick={() => {
            soundFX.playClick();
            onExit();
          }}
          className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-slate-900 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Activities</span>
        </button>

        <div className="flex items-center gap-5 text-sm tabular-nums">
          <span className="inline-flex items-center gap-1.5 text-slate-600 font-mono">
            <Clock className="w-4 h-4 text-blue-600" />
            <span>{formatElapsedTime(elapsedSeconds)}</span>
          </span>
          <span className="text-slate-600">
            Scenario{' '}
            <strong className="font-mono text-slate-900">
              {roundIdx + 1}/{DBMS_ROUNDS.length}
            </strong>
          </span>
          <span className="text-slate-600">
            Accuracy <strong className="font-mono text-emerald-700">{totalPts}/100</strong>
          </span>
          <span className="text-slate-600">
            Streak <strong className="font-mono text-amber-600">{streak}x</strong>
          </span>
        </div>
      </div>

      <div className="h-2 bg-slate-200 rounded-full overflow-hidden">
        <div
          className="h-full bg-blue-600 transition-all duration-300"
          style={{ width: `${((roundIdx + (submitted ? 1 : 0)) / DBMS_ROUNDS.length) * 100}%` }}
        />
      </div>

      <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-medium text-slate-500">
          <div className="flex items-center gap-2">
            <Server className="w-4 h-4 text-blue-600" />
            <span>
              {isTriage
                ? 'Subtopic 1.2 · File System vs. DBMS Triage (10 pts each)'
                : 'Subtopic 1.2 · DBMS Component Routing (10 pts each)'}
            </span>
          </div>
          <span className="inline-flex items-center gap-1 font-mono text-amber-700">
            <Zap className="w-3.5 h-3.5" />
            <span>Up to +25 speed bonus</span>
          </span>
        </div>

        <div className="bg-slate-900 text-slate-100 rounded-xl p-6 space-y-2">
          <p className="text-xs text-slate-400">Campus Incident Report</p>
          <p className="text-lg sm:text-xl font-medium leading-relaxed text-white">
            {round.scenario}
          </p>
        </div>

        <p className="text-sm font-semibold text-slate-800">{round.prompt}</p>

        {isTriage && (
          <div className="space-y-2">
            <p className="text-xs font-medium text-slate-500">Step 1: System Classification</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {(
                [
                  { id: 'file-pitfall', label: 'Traditional File-Based Pitfall' },
                  { id: 'dbms-advantage', label: 'DBMS Strength / Capability' },
                ] as const
              ).map((choice) => {
                const selected = selectedSystemType === choice.id;
                const showCorrect = submitted && round.correctSystemType === choice.id;
                const showWrong =
                  submitted && selected && round.correctSystemType !== choice.id;
                return (
                  <button
                    key={choice.id}
                    type="button"
                    disabled={submitted}
                    onClick={() => {
                      soundFX.playClick();
                      setSelectedSystemType(choice.id);
                    }}
                    className={`px-4 py-3 text-left text-sm font-semibold rounded-xl border transition-all cursor-pointer ${
                      showCorrect
                        ? 'bg-emerald-50 border-emerald-500 text-emerald-900'
                        : showWrong
                          ? 'bg-red-50 border-red-500 text-red-900'
                          : selected
                            ? 'bg-blue-50 border-blue-600 text-blue-900'
                            : 'bg-white border-slate-200 text-slate-800 hover:border-slate-300'
                    }`}
                  >
                    {choice.label}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        <div className="space-y-2">
          <p className="text-xs font-medium text-slate-500">
            {isTriage ? 'Step 2: Select Root Concept' : 'Select Responsible DBMS Component'}
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {round.categories.map((cat) => {
              const selected = selectedCategory === cat;
              const showCorrect = submitted && round.correctCategory === cat;
              const showWrong = submitted && selected && round.correctCategory !== cat;
              return (
                <button
                  key={cat}
                  type="button"
                  disabled={submitted}
                  onClick={() => {
                    soundFX.playClick();
                    setSelectedCategory(cat);
                  }}
                  className={`px-4 py-3 text-left text-sm font-medium rounded-xl border transition-all cursor-pointer ${
                    showCorrect
                      ? 'bg-emerald-50 border-emerald-500 text-emerald-900 font-semibold'
                      : showWrong
                        ? 'bg-red-50 border-red-500 text-red-900 font-semibold'
                        : selected
                          ? 'bg-blue-50 border-blue-600 text-blue-900 font-semibold'
                          : 'bg-white border-slate-200 text-slate-700 hover:border-slate-300'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {submitted && (
          <div
            className={`rounded-xl p-4 border flex items-start gap-3 ${
              isRoundCorrect
                ? 'bg-emerald-50 border-emerald-200 text-emerald-950'
                : 'bg-red-50 border-red-200 text-red-950'
            }`}
          >
            {isRoundCorrect ? (
              <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
            ) : (
              <XCircle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
            )}
            <div className="space-y-1 text-sm">
              <p className="font-semibold">
                {isRoundCorrect ? 'Correct (+10 pts)' : 'Review Concept (0 pts)'}
              </p>
              <p className="leading-relaxed opacity-90">{round.explanation}</p>
            </div>
          </div>
        )}

        <div className="flex justify-end pt-2">
          {!submitted ? (
            <button
              type="button"
              disabled={!canSubmit}
              onClick={handleSubmit}
              className="px-6 py-2.5 text-sm font-semibold text-white bg-blue-600 rounded-lg hover:bg-blue-700 disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
            >
              Submit Diagnosis
            </button>
          ) : (
            <button
              type="button"
              onClick={handleNext}
              className="px-6 py-2.5 text-sm font-semibold text-white bg-slate-900 rounded-lg hover:bg-slate-800 transition-colors cursor-pointer"
            >
              {roundIdx + 1 < DBMS_ROUNDS.length ? 'Next Scenario' : 'Finish Activity'}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
