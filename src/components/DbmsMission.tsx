import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Clock,
  Eye,
  EyeOff,
  GripVertical,
  Layers,
  RotateCcw,
  Star,
  XCircle,
  Zap,
} from 'lucide-react';
import { DBMS_S1_2_CONFIG, SUBTOPIC_ACTIVITIES } from '../data/dfc20283Data';
import { FillBlankQuestion } from '../types/game';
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

function normalizeAnswer(raw: string): string {
  return raw.trim().toLowerCase().replace(/\s+/g, ' ');
}

function isBlankCorrect(q: FillBlankQuestion, value: string): boolean {
  const clean = normalizeAnswer(value);
  if (!clean) return false;
  return q.acceptedAnswers.some((ans) => normalizeAnswer(ans) === clean);
}

export const DbmsMission: React.FC<DbmsMissionProps> = ({ onComplete, onExit }) => {
  const config = DBMS_S1_2_CONFIG;
  const totalItems = config.round1Questions.length + config.round2Pairs.length;

  const [round, setRound] = useState<1 | 2>(1);

  // Round 1: Fill in the Blanks state
  const [showWordBank, setShowWordBank] = useState(true);
  const [blankAnswers, setBlankAnswers] = useState<Record<string, string>>({});
  const [activeBlankId, setActiveBlankId] = useState<string>(config.round1Questions[0].id);
  const [round1Checked, setRound1Checked] = useState(false);

  // Round 2: Drag and Drop Matching state (targetPairId -> termPairId)
  const [matches, setMatches] = useState<Record<string, string>>({});
  const [selectedTermId, setSelectedTermId] = useState<string | null>(null);
  const [draggedTermId, setDraggedTermId] = useState<string | null>(null);
  const [dragOverTargetId, setDragOverTargetId] = useState<string | null>(null);
  const [round2Checked, setRound2Checked] = useState(false);

  // Overall completion & score state
  const [showSummary, setShowSummary] = useState(false);
  const [finalScore, setFinalScore] = useState<ActivityScoreBreakdown | null>(null);

  const { elapsedSeconds, getElapsedSeconds, resetTimer } = useActivityTimer(round2Checked);
  const estimatedMinutes = SUBTOPIC_ACTIVITIES.s1_2?.estimatedMinutes || 6;

  const pairById = useMemo(
    () => Object.fromEntries(config.round2Pairs.map((p) => [p.id, p])),
    [config.round2Pairs]
  );

  const orderedTargets = useMemo(
    () => config.round2DescriptionOrder.map((id) => pairById[id]).filter(Boolean),
    [config.round2DescriptionOrder, pairById]
  );

  // Map termPairId -> targetPairId where it is currently placed
  const termPlacementMap = useMemo(() => {
    const map: Record<string, string> = {};
    for (const [targetId, termId] of Object.entries(matches)) {
      map[termId] = targetId;
    }
    return map;
  }, [matches]);

  const round1FilledCount = config.round1Questions.filter(
    (q) => (blankAnswers[q.id] || '').trim().length > 0
  ).length;

  const round1CorrectCount = config.round1Questions.filter((q) =>
    isBlankCorrect(q, blankAnswers[q.id] || '')
  ).length;

  const round2MatchedCount = Object.keys(matches).length;
  const round2CorrectCount = orderedTargets.filter(
    (target) => matches[target.id] === target.id
  ).length;

  const totalCorrectCount = round1CorrectCount + round2CorrectCount;
  const combinedAccuracyPts = Math.min(
    100,
    Math.round((totalCorrectCount / totalItems) * 100)
  );

  const handleWordBankClick = (word: string) => {
    if (round1Checked) return;
    soundFX.playClick();
    const targetId = activeBlankId || config.round1Questions[0].id;
    const nextAnswers = { ...blankAnswers, [targetId]: word };
    setBlankAnswers(nextAnswers);

    const currentIdx = config.round1Questions.findIndex((q) => q.id === targetId);
    const nextEmpty = config.round1Questions.find(
      (q, idx) => idx > currentIdx && !(nextAnswers[q.id] || '').trim()
    );
    if (nextEmpty) {
      setActiveBlankId(nextEmpty.id);
    } else if (currentIdx >= 0 && currentIdx + 1 < config.round1Questions.length) {
      setActiveBlankId(config.round1Questions[currentIdx + 1].id);
    }
  };

  const handleCheckBlanks = () => {
    if (round1Checked) return;
    setRound1Checked(true);
    if (round1CorrectCount >= 7) {
      soundFX.playCorrect();
    } else {
      soundFX.playError();
    }
  };

  const handleProceedToRound2 = () => {
    soundFX.playClick();
    setRound(2);
  };

  const assignTermToTarget = (termId: string, targetId: string) => {
    if (round2Checked) return;
    soundFX.playClick();
    setMatches((prev) => {
      const next = { ...prev };
      // Remove this term from any previous target
      for (const [existingTarget, existingTerm] of Object.entries(next)) {
        if (existingTerm === termId) {
          delete next[existingTarget];
        }
      }
      next[targetId] = termId;
      return next;
    });
    setSelectedTermId(null);
    setDraggedTermId(null);
    setDragOverTargetId(null);
  };

  const clearTargetMatch = (targetId: string) => {
    if (round2Checked) return;
    if (!matches[targetId]) return;
    soundFX.playClick();
    setMatches((prev) => {
      const next = { ...prev };
      delete next[targetId];
      return next;
    });
  };

  const handleCheckMatches = () => {
    if (round2Checked || round2MatchedCount < config.round2Pairs.length) return;
    const elapsed = getElapsedSeconds();
    const breakdown = computeActivityScore(combinedAccuracyPts, elapsed, estimatedMinutes);
    setFinalScore(breakdown);
    setRound2Checked(true);
    if (breakdown.accuracyPoints >= 70) {
      soundFX.playVictory();
    } else {
      soundFX.playCorrect();
    }
    onComplete(breakdown.totalPoints);
  };

  const handleRestart = () => {
    soundFX.playClick();
    setRound(1);
    setBlankAnswers({});
    setActiveBlankId(config.round1Questions[0].id);
    setRound1Checked(false);
    setMatches({});
    setSelectedTermId(null);
    setDraggedTermId(null);
    setDragOverTargetId(null);
    setRound2Checked(false);
    setShowSummary(false);
    setFinalScore(null);
    resetTimer();
  };

  const displayScore = finalScore || {
    accuracyPoints: combinedAccuracyPts,
    speedBonus: 0,
    totalPoints: combinedAccuracyPts,
    elapsedSeconds,
  };

  if (showSummary) {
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
            <p className="text-xs font-medium text-slate-500">Subtopic {config.code} Recorded</p>
            <h2 className="font-display text-3xl font-bold text-slate-900">{config.title}</h2>
            <p className="text-slate-600 text-sm">
              You scored {round1CorrectCount}/{config.round1Questions.length} in Round 1 and{' '}
              {round2CorrectCount}/{config.round2Pairs.length} in Round 2 in{' '}
              <strong className="font-mono text-slate-900">
                {formatElapsedTime(displayScore.elapsedSeconds)}
              </strong>
              , earning {displayScore.totalPoints} assessment points.
            </p>
          </div>

          <div className="grid grid-cols-3 gap-3 bg-slate-50 border border-slate-200 rounded-xl p-4">
            <div>
              <p className="text-xs text-slate-500">
                Accuracy ({totalCorrectCount}/{totalItems})
              </p>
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
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 space-y-6">
      {/* Top Bar */}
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
            Round <strong className="font-mono text-slate-900">{round}/2</strong>
          </span>
          {round2Checked && (
            <span className="text-slate-600">
              Score <strong className="font-mono text-emerald-700">{displayScore.totalPoints}/125</strong>
            </span>
          )}
        </div>
      </div>

      {/* Header Card */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-3 text-xs font-mono">
              <span className="inline-flex items-center gap-1.5 font-semibold text-blue-700">
                <Layers className="w-4 h-4" />
                <span>{config.subtitle}</span>
              </span>
              <span className="inline-flex items-center gap-1 text-amber-700">
                <Zap className="w-3.5 h-3.5" />
                <span>Up to +25 speed bonus</span>
              </span>
            </div>
            <h1 className="font-display text-2xl font-bold text-slate-900">{config.title}</h1>
          </div>

          {/* Round Switcher */}
          <div className="inline-flex items-center gap-1 p-1 bg-slate-100 rounded-lg">
            <button
              type="button"
              onClick={() => {
                soundFX.playClick();
                setRound(1);
              }}
              className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                round === 1
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Round 1 · Blanks {round1Checked ? `(${round1CorrectCount}/10)` : ''}
            </button>
            <button
              type="button"
              disabled={!round1Checked}
              onClick={() => {
                soundFX.playClick();
                setRound(2);
              }}
              className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 ${
                round === 2
                  ? 'bg-white text-slate-900 shadow-sm cursor-pointer'
                  : round1Checked
                    ? 'text-slate-600 hover:text-slate-900 cursor-pointer'
                    : 'text-slate-400 cursor-not-allowed'
              }`}
            >
              Round 2 · Matching {round2Checked ? `(${round2CorrectCount}/8)` : ''}
            </button>
          </div>
        </div>
      </div>

      {/* Round 2 Graded Banner */}
      {round2Checked && (
        <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-5 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <CheckCircle2 className="w-6 h-6 text-emerald-600 shrink-0" />
            <div>
              <p className="font-semibold text-emerald-950 text-sm">
                Activity Completed in {formatElapsedTime(displayScore.elapsedSeconds)}: {displayScore.accuracyPoints}/100 + {displayScore.speedBonus} speed bonus = {displayScore.totalPoints}/125 pts saved
              </p>
              <p className="text-xs text-emerald-800">
                Round 1: {round1CorrectCount}/10 · Round 2: {round2CorrectCount}/8. Review feedback below or open your score card.
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleRestart}
              className="px-4 py-2 text-xs font-semibold text-slate-700 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 cursor-pointer"
            >
              Retry
            </button>
            <button
              type="button"
              onClick={() => setShowSummary(true)}
              className="px-4 py-2 text-xs font-semibold text-white bg-slate-900 rounded-lg hover:bg-slate-800 cursor-pointer"
            >
              View Score Card
            </button>
          </div>
        </div>
      )}

      {/* ROUND 1 · FILL IN THE BLANKS */}
      {round === 1 && (
        <section className="bg-slate-900 text-slate-100 border border-slate-800 rounded-2xl p-6 sm:p-8 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="font-display text-xl font-bold text-cyan-300">
                Round 1 · Fill in the Blanks
              </h2>
              <p className="text-xs text-slate-400 mt-1">
                Click a word bank chip to fill the selected blank, or type your answer directly.
              </p>
            </div>
            <span className="font-mono text-xs text-slate-400 tabular-nums">
              {round1FilledCount}/{config.round1Questions.length} filled
            </span>
          </div>

          {/* Toggle & Word Bank */}
          <div className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <button
                type="button"
                onClick={() => {
                  soundFX.playClick();
                  setShowWordBank((prev) => !prev);
                }}
                className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-semibold text-slate-200 bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded-lg cursor-pointer"
              >
                {showWordBank ? (
                  <>
                    <EyeOff className="w-3.5 h-3.5 text-cyan-300" />
                    <span>Hide word bank</span>
                  </>
                ) : (
                  <>
                    <Eye className="w-3.5 h-3.5 text-cyan-300" />
                    <span>Show word bank</span>
                  </>
                )}
              </button>

              {!round1Checked && round1FilledCount > 0 && (
                <button
                  type="button"
                  onClick={() => {
                    soundFX.playClick();
                    setBlankAnswers({});
                    setActiveBlankId(config.round1Questions[0].id);
                  }}
                  className="text-xs text-slate-400 hover:text-white cursor-pointer"
                >
                  Clear Blanks
                </button>
              )}
            </div>

            {showWordBank && (
              <div className="flex flex-wrap gap-2 pt-1">
                {config.wordBank.map((word) => {
                  const isUsed = Object.values(blankAnswers).some(
                    (v) => normalizeAnswer(v) === normalizeAnswer(word)
                  );
                  return (
                    <button
                      key={word}
                      type="button"
                      disabled={round1Checked}
                      onClick={() => handleWordBankClick(word)}
                      className={`px-3 py-1.5 text-xs font-mono font-medium rounded-lg border transition-colors ${
                        round1Checked
                          ? 'bg-slate-800/60 border-slate-800 text-slate-500 cursor-default'
                          : isUsed
                            ? 'bg-slate-800/70 border-slate-700 text-slate-400 hover:border-cyan-400 hover:text-amber-200 cursor-pointer'
                            : 'bg-slate-800 border-slate-700 text-amber-200 hover:border-cyan-400 hover:bg-slate-700 cursor-pointer'
                      }`}
                    >
                      {word}
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* 10 Questions */}
          <div className="divide-y divide-slate-800">
            {config.round1Questions.map((q) => {
              const val = blankAnswers[q.id] || '';
              const right = round1Checked && isBlankCorrect(q, val);
              const wrong = round1Checked && !right;
              const isActive = !round1Checked && activeBlankId === q.id;

              return (
                <div
                  key={q.id}
                  onClick={() => !round1Checked && setActiveBlankId(q.id)}
                  className="py-4 space-y-2.5"
                >
                  <label
                    htmlFor={q.id}
                    className="block text-sm font-medium text-slate-100 leading-relaxed"
                  >
                    {q.promptBefore}
                  </label>

                  <div className="flex flex-wrap items-center gap-3">
                    <input
                      id={q.id}
                      type="text"
                      readOnly={round1Checked}
                      value={val}
                      onFocus={() => setActiveBlankId(q.id)}
                      onChange={(e) =>
                        setBlankAnswers((prev) => ({ ...prev, [q.id]: e.target.value }))
                      }
                      placeholder="Type or click word bank…"
                      className={`w-full sm:w-72 px-3.5 py-2 rounded-lg border font-mono text-sm focus:outline-none transition-colors ${
                        right
                          ? 'bg-emerald-950/60 border-emerald-500 text-emerald-200'
                          : wrong
                            ? 'bg-red-950/60 border-red-500 text-red-200'
                            : isActive
                              ? 'bg-slate-950 border-cyan-400 text-white ring-2 ring-cyan-500/20'
                              : 'bg-slate-950 border-slate-700 text-slate-100 focus:border-cyan-400'
                      }`}
                    />
                  </div>

                  {round1Checked && (
                    <div className="flex items-start gap-2 text-xs pt-0.5">
                      {right ? (
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      ) : (
                        <XCircle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
                      )}
                      <div className="space-y-0.5">
                        <p className={`font-semibold ${right ? 'text-emerald-300' : 'text-red-300'}`}>
                          {right ? 'Correct' : `Expected Answer: ${q.displayAnswer}`}
                        </p>
                        <p className="text-slate-400 leading-relaxed">{q.explanation}</p>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Round 1 Action Footer */}
          <div className="pt-2 flex flex-wrap items-center justify-between gap-4 border-t border-slate-800">
            {!round1Checked ? (
              <>
                <span className="text-xs text-slate-400">
                  Fill in the blanks above, then check your answers to unlock Round 2.
                </span>
                <button
                  type="button"
                  disabled={round1FilledCount === 0}
                  onClick={handleCheckBlanks}
                  className="px-5 py-2.5 text-sm font-semibold text-slate-950 bg-cyan-300 hover:bg-cyan-200 disabled:opacity-40 disabled:cursor-not-allowed rounded-lg cursor-pointer"
                >
                  Check blanks
                </button>
              </>
            ) : (
              <>
                <span className="text-sm font-medium text-emerald-300 tabular-nums">
                  Round 1 Graded: {round1CorrectCount}/{config.round1Questions.length} blanks correct
                </span>
                <button
                  type="button"
                  onClick={handleProceedToRound2}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-slate-950 bg-cyan-300 hover:bg-cyan-200 rounded-lg cursor-pointer"
                >
                  <span>Continue to Round 2 · Drag &amp; Drop Matching</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </>
            )}
          </div>
        </section>
      )}

      {/* ROUND 2 · DRAG AND DROP MATCHING */}
      {round === 2 && (
        <section className="bg-slate-900 text-slate-100 border border-slate-800 rounded-2xl p-6 sm:p-8 space-y-6">
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="font-display text-xl font-bold text-cyan-300">
                Round 2 · Drag and Drop Matching
              </h2>
              <span className="font-mono text-xs text-slate-400 tabular-nums">
                {round2MatchedCount}/{config.round2Pairs.length} matched
              </span>
            </div>
            <p className="text-sm text-slate-300 leading-relaxed">
              Drag a term onto its description, or select a term with a click, Enter, or Space and then select a target. Touch users can tap both.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
            {/* Left Column: Term cards */}
            <div className="space-y-3">
              <h3 className="font-display text-base font-bold text-cyan-300">Term cards</h3>
              <div className="space-y-2.5">
                {config.round2Pairs.map((pair) => {
                  const isPlaced = Boolean(termPlacementMap[pair.id]);
                  const isSelected = selectedTermId === pair.id;
                  return (
                    <div
                      key={pair.id}
                      role="button"
                      tabIndex={round2Checked ? -1 : 0}
                      aria-pressed={isSelected}
                      draggable={!round2Checked}
                      onDragStart={() => setDraggedTermId(pair.id)}
                      onDragEnd={() => {
                        setDraggedTermId(null);
                        setDragOverTargetId(null);
                      }}
                      onClick={() => {
                        if (round2Checked) return;
                        soundFX.playClick();
                        setSelectedTermId((prev) => (prev === pair.id ? null : pair.id));
                      }}
                      onKeyDown={(e) => {
                        if (round2Checked) return;
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          soundFX.playClick();
                          setSelectedTermId((prev) => (prev === pair.id ? null : pair.id));
                        } else if (e.key === 'Escape') {
                          setSelectedTermId(null);
                        }
                      }}
                      className={`w-full px-4 py-3.5 rounded-xl border text-sm font-medium flex items-center justify-between gap-3 transition-colors select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 ${
                        round2Checked
                          ? 'bg-slate-950/60 border-slate-800 text-slate-400 cursor-default'
                          : isSelected
                            ? 'bg-cyan-950/60 border-cyan-400 text-white ring-2 ring-cyan-400/30 cursor-pointer'
                            : isPlaced
                              ? 'bg-slate-950/40 border-slate-800 text-slate-400 hover:border-slate-600 cursor-grab active:cursor-grabbing'
                              : 'bg-slate-950 border-slate-700 text-slate-100 hover:border-cyan-400 cursor-grab active:cursor-grabbing'
                      }`}
                    >
                      <span className="flex items-center gap-2.5">
                        {!round2Checked && (
                          <GripVertical className="w-4 h-4 text-slate-500 shrink-0" />
                        )}
                        <span>{pair.term}</span>
                      </span>
                      {isPlaced && (
                        <span className="text-xs font-mono text-cyan-300">Matched</span>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Right Column: Description targets */}
            <div className="space-y-3">
              <h3 className="font-display text-base font-bold text-cyan-300">
                Description targets
              </h3>
              <div className="space-y-2.5">
                {orderedTargets.map((target) => {
                  const placedTermId = matches[target.id];
                  const placedPair = placedTermId ? pairById[placedTermId] : null;
                  const isCorrectMatch = round2Checked && placedTermId === target.id;
                  const isWrongMatch = round2Checked && placedTermId !== target.id;
                  const isDragOver = dragOverTargetId === target.id;

                  return (
                    <div
                      key={target.id}
                      role="button"
                      tabIndex={round2Checked ? -1 : 0}
                      onDragOver={(e) => {
                        if (round2Checked) return;
                        e.preventDefault();
                        if (dragOverTargetId !== target.id) setDragOverTargetId(target.id);
                      }}
                      onDragLeave={() => {
                        if (dragOverTargetId === target.id) setDragOverTargetId(null);
                      }}
                      onDrop={(e) => {
                        e.preventDefault();
                        if (round2Checked) return;
                        if (draggedTermId) {
                          assignTermToTarget(draggedTermId, target.id);
                        }
                      }}
                      onClick={() => {
                        if (round2Checked) return;
                        if (selectedTermId) {
                          assignTermToTarget(selectedTermId, target.id);
                        } else if (placedTermId) {
                          clearTargetMatch(target.id);
                        }
                      }}
                      onKeyDown={(e) => {
                        if (round2Checked) return;
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          if (selectedTermId) {
                            assignTermToTarget(selectedTermId, target.id);
                          } else if (placedTermId) {
                            clearTargetMatch(target.id);
                          }
                        }
                      }}
                      className={`w-full px-4 py-3.5 rounded-xl border text-sm transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 space-y-2 ${
                        isCorrectMatch
                          ? 'bg-emerald-950/50 border-emerald-500 text-emerald-100'
                          : isWrongMatch
                            ? 'bg-red-950/50 border-red-500 text-red-100'
                            : isDragOver
                              ? 'bg-cyan-950/50 border-cyan-400 text-white'
                              : selectedTermId
                                ? 'bg-slate-950 border-cyan-500/70 hover:border-cyan-300 text-slate-100 cursor-pointer'
                                : 'bg-slate-950 border-slate-700 text-slate-100'
                      }`}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <p className="leading-snug">{target.description}</p>
                        {placedPair && (
                          <span
                            className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-mono font-semibold shrink-0 ${
                              isCorrectMatch
                                ? 'bg-emerald-500/20 text-emerald-200'
                                : isWrongMatch
                                  ? 'bg-red-500/20 text-red-200'
                                  : 'bg-cyan-400/15 text-cyan-200'
                            }`}
                          >
                            <span>{placedPair.term}</span>
                            {!round2Checked && (
                              <span className="text-[11px] text-slate-400 ml-1">×</span>
                            )}
                          </span>
                        )}
                      </div>

                      {round2Checked && (
                        <div className="flex items-start gap-2 text-xs pt-1 border-t border-white/10">
                          {isCorrectMatch ? (
                            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                          ) : (
                            <XCircle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
                          )}
                          <div>
                            <p className="font-semibold">
                              {isCorrectMatch
                                ? 'Correct match'
                                : `Expected Term: ${target.term}`}
                            </p>
                            <p className="text-slate-300/90 mt-0.5">{target.explanation}</p>
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Round 2 Action Footer */}
          <div className="pt-2 flex flex-wrap items-center justify-between gap-4 border-t border-slate-800">
            {!round2Checked ? (
              <>
                <button
                  type="button"
                  onClick={() => {
                    soundFX.playClick();
                    setMatches({});
                    setSelectedTermId(null);
                  }}
                  className="text-xs text-slate-400 hover:text-white cursor-pointer"
                >
                  Clear Matches
                </button>
                <button
                  type="button"
                  disabled={round2MatchedCount < config.round2Pairs.length}
                  onClick={handleCheckMatches}
                  className="px-5 py-2.5 text-sm font-semibold text-slate-950 bg-cyan-300 hover:bg-cyan-200 disabled:opacity-40 disabled:cursor-not-allowed rounded-lg cursor-pointer"
                >
                  Check matches ({round2MatchedCount}/{config.round2Pairs.length})
                </button>
              </>
            ) : (
              <>
                <span className="text-sm font-medium text-emerald-300 tabular-nums">
                  Round 2 Graded: {round2CorrectCount}/{config.round2Pairs.length} matches correct
                </span>
                <button
                  type="button"
                  onClick={() => setShowSummary(true)}
                  className="px-5 py-2.5 text-sm font-semibold text-slate-950 bg-cyan-300 hover:bg-cyan-200 rounded-lg cursor-pointer"
                >
                  Finish Activity
                </button>
              </>
            )}
          </div>
        </section>
      )}
    </div>
  );
};
