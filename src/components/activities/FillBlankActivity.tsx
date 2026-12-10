import React, { useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  Clock,
  HelpCircle,
  PenLine,
  RotateCcw,
  Star,
  Table2,
  XCircle,
  Zap,
} from 'lucide-react';
import { SUBTOPIC_ACTIVITIES } from '../../data/dfc20283Data';
import { FillBlankQuestion, FillBlankQuiz } from '../../types/game';
import {
  ActivityScoreBreakdown,
  computeActivityScore,
  formatElapsedTime,
  useActivityTimer,
} from '../../utils/scoring';
import { soundFX } from '../../utils/sound';
import { computeStars } from '../../utils/storage';

interface FillBlankActivityProps {
  quiz: FillBlankQuiz;
  onComplete: (pointsEarned: number) => void;
  onExit: () => void;
}

function normalizeAnswer(raw: string): string {
  return raw.trim().toLowerCase().replace(/\s+/g, ' ');
}

function isQuestionCorrect(q: FillBlankQuestion, value: string): boolean {
  const clean = normalizeAnswer(value);
  if (!clean) return false;
  return q.acceptedAnswers.some((ans) => normalizeAnswer(ans) === clean);
}

const CrashTimelineExhibit: React.FC = () => (
  <div className="bg-slate-900 text-slate-100 border border-slate-800 rounded-2xl p-5 space-y-3">
    <div className="flex flex-wrap items-center justify-between gap-2">
      <p className="text-xs font-mono font-semibold text-blue-400">
        Crash Recovery Timeline · Transactions T1–T5
      </p>
      <span className="text-xs text-slate-400">
        Analyze each transaction relative to Last Checkpoint & System Failure
      </span>
    </div>
    <div className="overflow-x-auto">
      <svg
        viewBox="0 0 760 220"
        className="w-full min-w-[600px] h-auto"
        role="img"
        aria-label="Database crash recovery timeline showing transactions T1 through T5, Last Checkpoint, and System Failure"
      >
        <rect x="0" y="0" width="760" height="220" rx="10" fill="#0F172A" />

        {/* Vertical Timeline Markers */}
        <line x1="340" y1="22" x2="340" y2="185" stroke="#38BDF8" strokeWidth="2.5" strokeDasharray="5 4" />
        <text x="340" y="205" textAnchor="middle" fill="#38BDF8" fontSize="12" fontFamily="JetBrains Mono, monospace" fontWeight="700">
          Last Checkpoint
        </text>

        <line x1="650" y1="22" x2="650" y2="185" stroke="#F87171" strokeWidth="2.5" />
        <text x="650" y="205" textAnchor="middle" fill="#F87171" fontSize="12" fontFamily="JetBrains Mono, monospace" fontWeight="700">
          System Failure (Crash)
        </text>

        {/* T1: Started & Committed before Checkpoint */}
        <text x="28" y="45" fill="#E2E8F0" fontSize="13" fontFamily="JetBrains Mono, monospace" fontWeight="700">T1</text>
        <line x1="90" y1="40" x2="275" y2="40" stroke="#94A3B8" strokeWidth="4" />
        <circle cx="90" cy="40" r="4" fill="#94A3B8" />
        <circle cx="275" cy="40" r="5" fill="#34D399" />
        <text x="285" y="44" fill="#34D399" fontSize="11" fontFamily="JetBrains Mono, monospace">COMMIT</text>

        {/* T2: Started before Checkpoint, Committed after Checkpoint */}
        <text x="28" y="78" fill="#E2E8F0" fontSize="13" fontFamily="JetBrains Mono, monospace" fontWeight="700">T2</text>
        <line x1="150" y1="73" x2="495" y2="73" stroke="#60A5FA" strokeWidth="4" />
        <circle cx="150" cy="73" r="4" fill="#60A5FA" />
        <circle cx="495" cy="73" r="5" fill="#34D399" />
        <text x="505" y="77" fill="#34D399" fontSize="11" fontFamily="JetBrains Mono, monospace">COMMIT</text>

        {/* T3: Started before Checkpoint, Still active at Failure */}
        <text x="28" y="111" fill="#E2E8F0" fontSize="13" fontFamily="JetBrains Mono, monospace" fontWeight="700">T3</text>
        <line x1="210" y1="106" x2="650" y2="106" stroke="#FBBF24" strokeWidth="4" />
        <circle cx="210" cy="106" r="4" fill="#FBBF24" />
        <text x="660" y="110" fill="#FBBF24" fontSize="11" fontFamily="JetBrains Mono, monospace">ACTIVE</text>

        {/* T4: Started after Checkpoint, Committed before Failure */}
        <text x="28" y="144" fill="#E2E8F0" fontSize="13" fontFamily="JetBrains Mono, monospace" fontWeight="700">T4</text>
        <line x1="400" y1="139" x2="560" y2="139" stroke="#60A5FA" strokeWidth="4" />
        <circle cx="400" cy="139" r="4" fill="#60A5FA" />
        <circle cx="560" cy="139" r="5" fill="#34D399" />
        <text x="570" y="143" fill="#34D399" fontSize="11" fontFamily="JetBrains Mono, monospace">COMMIT</text>

        {/* T5: Started after Checkpoint, Still active at Failure */}
        <text x="28" y="177" fill="#E2E8F0" fontSize="13" fontFamily="JetBrains Mono, monospace" fontWeight="700">T5</text>
        <line x1="450" y1="172" x2="650" y2="172" stroke="#FBBF24" strokeWidth="4" />
        <circle cx="450" cy="172" r="4" fill="#FBBF24" />
        <text x="660" y="176" fill="#FBBF24" fontSize="11" fontFamily="JetBrains Mono, monospace">ACTIVE</text>
      </svg>
    </div>
  </div>
);

export const FillBlankActivity: React.FC<FillBlankActivityProps> = ({
  quiz,
  onComplete,
  onExit,
}) => {
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [activeQuestionId, setActiveQuestionId] = useState<string>(quiz.questions[0].id);
  const [openHints, setOpenHints] = useState<Record<string, boolean>>({});
  const [submitted, setSubmitted] = useState(false);
  const [showSummary, setShowSummary] = useState(false);
  const [finalScore, setFinalScore] = useState<ActivityScoreBreakdown | null>(null);
  const { elapsedSeconds, getElapsedSeconds, resetTimer } = useActivityTimer(submitted);
  const estimatedMinutes = SUBTOPIC_ACTIVITIES[quiz.subtopicKey]?.estimatedMinutes || 6;

  const filledCount = quiz.questions.filter((q) => (answers[q.id] || '').trim().length > 0).length;
  const correctCount = quiz.questions.filter((q) =>
    isQuestionCorrect(q, answers[q.id] || '')
  ).length;
  const earnedPoints = Math.min(100, Math.round((correctCount / quiz.questions.length) * 100));

  const handleChipClick = (chip: string) => {
    if (submitted) return;
    soundFX.playClick();
    const targetId = activeQuestionId || quiz.questions[0].id;
    setAnswers((prev) => ({ ...prev, [targetId]: chip }));
    const idx = quiz.questions.findIndex((q) => q.id === targetId);
    if (idx >= 0 && idx + 1 < quiz.questions.length) {
      setActiveQuestionId(quiz.questions[idx + 1].id);
    }
  };

  const handleSubmit = () => {
    if (submitted) return;
    const elapsed = getElapsedSeconds();
    const breakdown = computeActivityScore(earnedPoints, elapsed, estimatedMinutes);
    setFinalScore(breakdown);
    setSubmitted(true);
    if (breakdown.accuracyPoints >= 70) {
      soundFX.playVictory();
    } else {
      soundFX.playCorrect();
    }
    onComplete(breakdown.totalPoints);
  };

  const handleRestart = () => {
    soundFX.playClick();
    setAnswers({});
    setOpenHints({});
    setSubmitted(false);
    setShowSummary(false);
    setFinalScore(null);
    resetTimer();
    setActiveQuestionId(quiz.questions[0].id);
  };

  const displayScore = finalScore || {
    accuracyPoints: earnedPoints,
    speedBonus: 0,
    totalPoints: earnedPoints,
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
            <p className="text-xs font-medium text-slate-500">Subtopic {quiz.code} Recorded</p>
            <h2 className="font-display text-3xl font-bold text-slate-900">{quiz.title}</h2>
            <p className="text-slate-600 text-sm">
              You answered {correctCount} out of {quiz.questions.length} items accurately in{' '}
              <strong className="font-mono text-slate-900">{formatElapsedTime(displayScore.elapsedSeconds)}</strong>{' '}
              and earned {displayScore.totalPoints} assessment points.
            </p>
          </div>
          <div className="grid grid-cols-3 gap-3 bg-slate-50 border border-slate-200 rounded-xl p-4">
            <div>
              <p className="text-xs text-slate-500">Accuracy ({correctCount}/{quiz.questions.length})</p>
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
            Answered <strong className="font-mono text-slate-900">{filledCount}/{quiz.questions.length}</strong>
          </span>
          {submitted && (
            <span className="text-slate-600">
              Score <strong className="font-mono text-emerald-700">{displayScore.totalPoints}/125</strong>
            </span>
          )}
        </div>
      </div>

      <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-2">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-xs font-mono font-semibold text-blue-700">
            <PenLine className="w-4 h-4" />
            <span>{quiz.subtitle}</span>
          </div>
          <span className="inline-flex items-center gap-1 text-xs font-mono text-amber-700">
            <Zap className="w-3.5 h-3.5" />
            <span>Up to +25 speed bonus</span>
          </span>
        </div>
        <h1 className="font-display text-2xl font-bold text-slate-900">{quiz.title}</h1>
        <p className="text-sm text-slate-600">{quiz.instructions}</p>
      </div>

      {submitted && (
        <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-5 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <CheckCircle2 className="w-6 h-6 text-emerald-600 shrink-0" />
            <div>
              <p className="font-semibold text-emerald-950 text-sm">
                Activity Graded: {correctCount}/{quiz.questions.length} correct · {displayScore.accuracyPoints} accuracy + {displayScore.speedBonus} speed = {displayScore.totalPoints}/125 pts saved
              </p>
              <p className="text-xs text-emerald-800">
                Completed in {formatElapsedTime(displayScore.elapsedSeconds)}. Review each explanation below or open your score card.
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

      {/* Optional Reference Tables (e.g. Sailors S1/S2/R1) */}
      {quiz.exhibitTables && quiz.exhibitTables.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {quiz.exhibitTables.map((tbl) => (
            <div key={tbl.title} className="bg-white border border-slate-200 rounded-2xl overflow-hidden">
              <div className="px-4 py-2.5 bg-slate-50 border-b border-slate-200 flex items-center gap-2 text-xs font-semibold text-slate-800">
                <Table2 className="w-3.5 h-3.5 text-blue-600" />
                <span>{tbl.title}</span>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-[11px] font-mono tabular-nums">
                  <thead className="bg-slate-100 text-slate-700">
                    <tr>
                      {tbl.columns.map((c) => (
                        <th key={c} className="px-2.5 py-1.5 border-b border-slate-200">
                          {c}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-slate-700">
                    {tbl.rows.map((row, idx) => (
                      <tr key={idx}>
                        {row.map((cell, cIdx) => (
                          <td key={cIdx} className="px-2.5 py-1.5">
                            {String(cell)}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Optional Crash Recovery Timeline Diagram */}
      {quiz.exhibitKind === 'recovery-timeline' && <CrashTimelineExhibit />}

      {/* Clickable Word / Symbol Bank */}
      {!submitted && (
        <div className="bg-slate-900 text-slate-100 rounded-2xl p-4 sm:p-5 space-y-2.5 sticky top-16 z-20 border border-slate-800">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-400">
            <span>
              Word / Symbol Bank (click a chip to insert into active blank #{quiz.questions.findIndex((q) => q.id === activeQuestionId) + 1})
            </span>
            <button
              type="button"
              onClick={handleRestart}
              className="text-slate-300 hover:text-white cursor-pointer"
            >
              Clear All
            </button>
          </div>
          <div className="flex flex-wrap gap-2">
            {quiz.wordBank.map((chip) => (
              <button
                key={chip}
                type="button"
                onClick={() => handleChipClick(chip)}
                className="px-3 py-1.5 text-xs font-mono font-semibold bg-slate-800 hover:bg-blue-600 text-blue-200 hover:text-white border border-slate-700 rounded-lg transition-colors cursor-pointer"
              >
                {chip}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Questions List */}
      <div className="space-y-4">
        {quiz.questions.map((q, idx) => {
          const val = answers[q.id] || '';
          const right = submitted && isQuestionCorrect(q, val);
          const wrong = submitted && !right;
          const isActive = !submitted && activeQuestionId === q.id;
          const showHint = Boolean(openHints[q.id]);

          return (
            <div
              key={q.id}
              onClick={() => !submitted && setActiveQuestionId(q.id)}
              className={`bg-white border rounded-2xl p-5 space-y-3 transition-colors ${
                right
                  ? 'border-emerald-300 bg-emerald-50/40'
                  : wrong
                    ? 'border-red-300 bg-red-50/40'
                    : isActive
                      ? 'border-blue-500 ring-2 ring-blue-100'
                      : 'border-slate-200'
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
                <span className="font-mono font-semibold text-slate-700">
                  Item {idx + 1}/{quiz.questions.length}
                  {q.sectionLabel ? ` · ${q.sectionLabel}` : ''}
                </span>
                {!submitted && (
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      soundFX.playClick();
                      setOpenHints((prev) => ({ ...prev, [q.id]: !prev[q.id] }));
                    }}
                    className="inline-flex items-center gap-1 text-slate-500 hover:text-slate-900 cursor-pointer"
                  >
                    <HelpCircle className="w-3.5 h-3.5" />
                    <span>{showHint ? 'Hide Hint' : 'Hint'}</span>
                  </button>
                )}
              </div>

              <div className="text-sm sm:text-base text-slate-900 leading-relaxed flex flex-wrap items-center gap-2">
                <span>{q.promptBefore}</span>
                <input
                  type="text"
                  readOnly={submitted}
                  value={val}
                  onFocus={() => setActiveQuestionId(q.id)}
                  onChange={(e) => setAnswers((prev) => ({ ...prev, [q.id]: e.target.value }))}
                  placeholder="Type or click bank…"
                  aria-label={`Blank ${idx + 1}`}
                  className={`px-3 py-1.5 min-w-[140px] max-w-[220px] font-mono text-sm font-semibold rounded-lg border focus:outline-none ${
                    right
                      ? 'bg-emerald-100 border-emerald-500 text-emerald-950'
                      : wrong
                        ? 'bg-red-100 border-red-500 text-red-950'
                        : 'bg-slate-50 border-slate-300 text-blue-700 focus:border-blue-600 focus:bg-white'
                  }`}
                />
                <span>{q.promptAfter}</span>
              </div>

              {showHint && !submitted && (
                <p className="text-xs text-slate-600 bg-slate-50 border border-slate-200 rounded-lg px-3 py-2">
                  Hint: {q.hint}
                </p>
              )}

              {submitted && (
                <div className="pt-1 flex items-start gap-2.5 text-xs">
                  {right ? (
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  ) : (
                    <XCircle className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
                  )}
                  <div className="space-y-1">
                    <p className={`font-semibold ${right ? 'text-emerald-900' : 'text-red-900'}`}>
                      {right ? 'Correct (+10 pts)' : `Expected Answer: ${q.displayAnswer}`}
                    </p>
                    <p className="text-slate-700 leading-relaxed">{q.explanation}</p>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div className="flex justify-end pt-2">
        {!submitted ? (
          <button
            type="button"
            disabled={filledCount === 0}
            onClick={handleSubmit}
            className="px-6 py-2.5 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 disabled:opacity-40 disabled:cursor-not-allowed rounded-lg cursor-pointer"
          >
            Submit All Answers ({filledCount}/{quiz.questions.length})
          </button>
        ) : (
          <button
            type="button"
            onClick={() => setShowSummary(true)}
            className="px-6 py-2.5 text-sm font-semibold text-white bg-slate-900 hover:bg-slate-800 rounded-lg cursor-pointer"
          >
            Finish Activity
          </button>
        )}
      </div>
    </div>
  );
};
