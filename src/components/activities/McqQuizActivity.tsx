import React, { useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  Clock,
  ListChecks,
  RotateCcw,
  Star,
  XCircle,
} from 'lucide-react';
import { ErdExhibitDiagramType, McqQuiz } from '../../types/game';
import {
  ActivityCompletionOutcome,
  formatElapsedTime,
  useActivityTimer,
} from '../../utils/scoring';
import { soundFX } from '../../utils/sound';
import { computeStars } from '../../utils/storage';

interface McqQuizActivityProps {
  quiz: McqQuiz;
  onComplete: (pointsEarned: number, elapsedSeconds: number) => void;
  onExit: () => void;
}

const ErdExhibitSvg: React.FC<{ type: ErdExhibitDiagramType }> = ({ type }) => {
  if (type === 'none') return null;

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 flex justify-center">
      {type === 'entity-rect' && (
        <svg viewBox="0 0 360 110" className="w-full max-w-sm h-auto" aria-label="Peter Chen Entity and Relationship exhibit">
          <rect x="20" y="34" width="100" height="42" rx="4" fill="#1E293B" stroke="#60A5FA" strokeWidth="2.5" />
          <text x="70" y="60" textAnchor="middle" fill="#F8FAFC" fontSize="13" fontFamily="JetBrains Mono, monospace" fontWeight="700">STUDENT</text>
          <line x1="120" y1="55" x2="155" y2="55" stroke="#94A3B8" strokeWidth="2" />
          <polygon points="180,30 215,55 180,80 145,55" fill="#1E293B" stroke="#34D399" strokeWidth="2" />
          <text x="180" y="59" textAnchor="middle" fill="#E2E8F0" fontSize="11" fontFamily="JetBrains Mono, monospace">Takes</text>
          <line x1="215" y1="55" x2="245" y2="55" stroke="#94A3B8" strokeWidth="2" />
          <rect x="245" y="34" width="95" height="42" rx="4" fill="#1E293B" stroke="#60A5FA" strokeWidth="2.5" />
          <text x="292" y="60" textAnchor="middle" fill="#F8FAFC" fontSize="13" fontFamily="JetBrains Mono, monospace" fontWeight="700">COURSE</text>
        </svg>
      )}

      {type === 'weak-entity' && (
        <svg viewBox="0 0 380 140" className="w-full max-w-sm h-auto" aria-label="Weak entity double rectangle ROOM connected to HOUSE">
          <ellipse cx="68" cy="20" rx="44" ry="14" fill="#0F172A" stroke="#60A5FA" strokeWidth="1.5" />
          <text x="68" y="24" textAnchor="middle" fill="#E2E8F0" fontSize="10" fontFamily="JetBrains Mono, monospace" textDecoration="underline">HouseID</text>
          <line x1="68" y1="34" x2="68" y2="60" stroke="#94A3B8" strokeWidth="1.5" />
          <rect x="20" y="60" width="96" height="42" rx="4" fill="#1E293B" stroke="#60A5FA" strokeWidth="2.5" />
          <text x="68" y="86" textAnchor="middle" fill="#F8FAFC" fontSize="13" fontFamily="JetBrains Mono, monospace" fontWeight="700">HOUSE</text>
          <line x1="116" y1="81" x2="150" y2="81" stroke="#94A3B8" strokeWidth="2" />
          <polygon points="182,55 218,81 182,107 146,81" fill="#1E293B" stroke="#34D399" strokeWidth="2" />
          <text x="182" y="85" textAnchor="middle" fill="#E2E8F0" fontSize="11" fontFamily="JetBrains Mono, monospace">Has</text>
          <line x1="218" y1="81" x2="250" y2="81" stroke="#94A3B8" strokeWidth="2" />
          <ellipse cx="305" cy="20" rx="44" ry="14" fill="#0F172A" stroke="#FBBF24" strokeWidth="1.5" />
          <text x="305" y="24" textAnchor="middle" fill="#FDE68A" fontSize="10" fontFamily="JetBrains Mono, monospace" strokeDasharray="3 2">RoomNo</text>
          <line x1="305" y1="34" x2="305" y2="56" stroke="#94A3B8" strokeWidth="1.5" />
          <rect x="250" y="56" width="110" height="50" rx="4" fill="#1E293B" stroke="#FBBF24" strokeWidth="2.5" />
          <rect x="256" y="62" width="98" height="38" rx="2" fill="none" stroke="#FBBF24" strokeWidth="2" />
          <text x="305" y="86" textAnchor="middle" fill="#FDE68A" fontSize="13" fontFamily="JetBrains Mono, monospace" fontWeight="700">ROOM</text>
        </svg>
      )}

      {type === 'composite-attr' && (
        <svg viewBox="0 0 380 140" className="w-full max-w-sm h-auto" aria-label="Composite attribute StudentName branching into FirstName and LastName">
          <rect x="130" y="90" width="120" height="36" rx="4" fill="#1E293B" stroke="#60A5FA" strokeWidth="2" />
          <text x="190" y="113" textAnchor="middle" fill="#F8FAFC" fontSize="12" fontFamily="JetBrains Mono, monospace" fontWeight="700">STUDENT</text>
          <line x1="190" y1="90" x2="190" y2="72" stroke="#94A3B8" strokeWidth="2" />
          <ellipse cx="190" cy="54" rx="58" ry="18" fill="#1E293B" stroke="#34D399" strokeWidth="2" />
          <text x="190" y="58" textAnchor="middle" fill="#E2E8F0" fontSize="11" fontFamily="JetBrains Mono, monospace">StudentName</text>
          <line x1="150" y1="40" x2="95" y2="26" stroke="#94A3B8" strokeWidth="1.5" />
          <line x1="230" y1="40" x2="285" y2="26" stroke="#94A3B8" strokeWidth="1.5" />
          <ellipse cx="75" cy="20" rx="50" ry="15" fill="#0F172A" stroke="#94A3B8" strokeWidth="1.5" />
          <text x="75" y="24" textAnchor="middle" fill="#CBD5E1" fontSize="10" fontFamily="JetBrains Mono, monospace">FirstName</text>
          <ellipse cx="305" cy="20" rx="50" ry="15" fill="#0F172A" stroke="#94A3B8" strokeWidth="1.5" />
          <text x="305" y="24" textAnchor="middle" fill="#CBD5E1" fontSize="10" fontFamily="JetBrains Mono, monospace">LastName</text>
        </svg>
      )}

      {type === 'derived-attr' && (
        <svg viewBox="0 0 360 115" className="w-full max-w-sm h-auto" aria-label="Derived attribute Age rendered as dashed oval">
          <rect x="125" y="64" width="110" height="38" rx="4" fill="#1E293B" stroke="#60A5FA" strokeWidth="2" />
          <text x="180" y="88" textAnchor="middle" fill="#F8FAFC" fontSize="12" fontFamily="JetBrains Mono, monospace" fontWeight="700">STUDENT</text>
          <line x1="150" y1="64" x2="96" y2="38" stroke="#94A3B8" strokeWidth="1.5" />
          <line x1="210" y1="64" x2="264" y2="38" stroke="#94A3B8" strokeWidth="1.5" />
          <ellipse cx="82" cy="26" rx="52" ry="17" fill="#1E293B" stroke="#94A3B8" strokeWidth="2" />
          <text x="82" y="30" textAnchor="middle" fill="#E2E8F0" fontSize="11" fontFamily="JetBrains Mono, monospace">BirthDate</text>
          <ellipse cx="278" cy="26" rx="46" ry="17" fill="#1E293B" stroke="#FBBF24" strokeWidth="2" strokeDasharray="5 4" />
          <text x="278" y="30" textAnchor="middle" fill="#FDE68A" fontSize="11" fontFamily="JetBrains Mono, monospace">Age</text>
        </svg>
      )}

      {type === 'multivalue-attr' && (
        <svg viewBox="0 0 340 115" className="w-full max-w-sm h-auto" aria-label="Multi-valued attribute RArea rendered as double oval on Scientist">
          <rect x="110" y="66" width="120" height="36" rx="4" fill="#1E293B" stroke="#60A5FA" strokeWidth="2" />
          <text x="170" y="89" textAnchor="middle" fill="#F8FAFC" fontSize="12" fontFamily="JetBrains Mono, monospace" fontWeight="700">SCIENTIST</text>
          <line x1="170" y1="66" x2="170" y2="48" stroke="#94A3B8" strokeWidth="2" />
          <ellipse cx="170" cy="28" rx="64" ry="20" fill="#1E293B" stroke="#34D399" strokeWidth="2" />
          <ellipse cx="170" cy="28" rx="58" ry="15" fill="none" stroke="#34D399" strokeWidth="1.5" />
          <text x="170" y="32" textAnchor="middle" fill="#A7F3D0" fontSize="11" fontFamily="JetBrains Mono, monospace">RArea</text>
        </svg>
      )}

      {type === 'relationship-attr' && (
        <svg viewBox="0 0 380 120" className="w-full max-w-sm h-auto" aria-label="Descriptive attributes Enroll_ID and Date attached to Enrolls diamond">
          <rect x="18" y="64" width="96" height="38" rx="4" fill="#1E293B" stroke="#60A5FA" strokeWidth="2" />
          <text x="66" y="88" textAnchor="middle" fill="#F8FAFC" fontSize="12" fontFamily="JetBrains Mono, monospace" fontWeight="700">STUDENT</text>
          <line x1="114" y1="83" x2="152" y2="83" stroke="#94A3B8" strokeWidth="2" />
          <polygon points="190,57 228,83 190,109 152,83" fill="#1E293B" stroke="#34D399" strokeWidth="2" />
          <text x="190" y="87" textAnchor="middle" fill="#E2E8F0" fontSize="11" fontFamily="JetBrains Mono, monospace">Enrolls</text>
          <line x1="190" y1="57" x2="138" y2="36" stroke="#94A3B8" strokeWidth="1.5" />
          <line x1="190" y1="57" x2="242" y2="36" stroke="#94A3B8" strokeWidth="1.5" />
          <ellipse cx="132" cy="22" rx="48" ry="15" fill="#0F172A" stroke="#FBBF24" strokeWidth="2" />
          <text x="132" y="26" textAnchor="middle" fill="#FDE68A" fontSize="10.5" fontFamily="JetBrains Mono, monospace" textDecoration="underline">Enroll_ID</text>
          <ellipse cx="248" cy="22" rx="40" ry="15" fill="#0F172A" stroke="#FBBF24" strokeWidth="2" />
          <text x="248" y="26" textAnchor="middle" fill="#FDE68A" fontSize="10.5" fontFamily="JetBrains Mono, monospace">Date</text>
          <line x1="228" y1="83" x2="266" y2="83" stroke="#94A3B8" strokeWidth="2" />
          <rect x="266" y="64" width="96" height="38" rx="4" fill="#1E293B" stroke="#60A5FA" strokeWidth="2" />
          <text x="314" y="88" textAnchor="middle" fill="#F8FAFC" fontSize="12" fontFamily="JetBrains Mono, monospace" fontWeight="700">COURSE</text>
        </svg>
      )}

      {type === 'diagram-student-study-course' && (
        <svg viewBox="0 0 380 120" className="w-full max-w-sm h-auto" aria-label="Student Study Course ERD Diagram">
          <ellipse cx="66" cy="22" rx="44" ry="15" fill="#0F172A" stroke="#60A5FA" strokeWidth="1.5" />
          <text x="66" y="26" textAnchor="middle" fill="#E2E8F0" fontSize="10" fontFamily="JetBrains Mono, monospace" textDecoration="underline">Stu_Id</text>
          <line x1="66" y1="37" x2="66" y2="62" stroke="#94A3B8" strokeWidth="1.5" />
          <rect x="18" y="62" width="96" height="38" rx="4" fill="#1E293B" stroke="#60A5FA" strokeWidth="2" />
          <text x="66" y="86" textAnchor="middle" fill="#F8FAFC" fontSize="12" fontFamily="JetBrains Mono, monospace" fontWeight="700">Student</text>
          <line x1="114" y1="81" x2="152" y2="81" stroke="#94A3B8" strokeWidth="2" />
          <polygon points="190,55 228,81 190,107 152,81" fill="#1E293B" stroke="#34D399" strokeWidth="2" />
          <text x="190" y="85" textAnchor="middle" fill="#A7F3D0" fontSize="12" fontFamily="JetBrains Mono, monospace" fontWeight="700">Study</text>
          <line x1="228" y1="81" x2="266" y2="81" stroke="#94A3B8" strokeWidth="2" />
          <rect x="266" y="62" width="96" height="38" rx="4" fill="#1E293B" stroke="#60A5FA" strokeWidth="2" />
          <text x="314" y="86" textAnchor="middle" fill="#F8FAFC" fontSize="12" fontFamily="JetBrains Mono, monospace" fontWeight="700">Course</text>
        </svg>
      )}

      {type === 'diagram-scientist-invention' && (
        <svg viewBox="0 0 420 140" className="w-full max-w-md h-auto" aria-label="Scientist Invents Invention ERD Diagram 4">
          {/* Scientist composite SNam + SID */}
          <ellipse cx="48" cy="20" rx="34" ry="13" fill="#0F172A" stroke="#60A5FA" strokeWidth="1.5" />
          <text x="48" y="24" textAnchor="middle" fill="#E2E8F0" fontSize="10" fontFamily="JetBrains Mono, monospace" textDecoration="underline">SID</text>
          <line x1="56" y1="33" x2="68" y2="66" stroke="#94A3B8" strokeWidth="1.5" />

          <ellipse cx="122" cy="40" rx="36" ry="14" fill="#0F172A" stroke="#34D399" strokeWidth="1.5" />
          <text x="122" y="44" textAnchor="middle" fill="#A7F3D0" fontSize="10" fontFamily="JetBrains Mono, monospace">SNam</text>
          <line x1="108" y1="53" x2="88" y2="66" stroke="#94A3B8" strokeWidth="1.5" />
          <line x1="108" y1="27" x2="96" y2="18" stroke="#94A3B8" strokeWidth="1.2" />
          <line x1="138" y1="27" x2="150" y2="18" stroke="#94A3B8" strokeWidth="1.2" />
          <ellipse cx="90" cy="14" rx="28" ry="10" fill="#0F172A" stroke="#94A3B8" strokeWidth="1" />
          <text x="90" y="17" textAnchor="middle" fill="#CBD5E1" fontSize="8.5" fontFamily="JetBrains Mono, monospace">FName</text>
          <ellipse cx="154" cy="14" rx="28" ry="10" fill="#0F172A" stroke="#94A3B8" strokeWidth="1" />
          <text x="154" y="17" textAnchor="middle" fill="#CBD5E1" fontSize="8.5" fontFamily="JetBrains Mono, monospace">LName</text>

          <rect x="24" y="66" width="108" height="38" rx="4" fill="#1E293B" stroke="#60A5FA" strokeWidth="2" />
          <text x="78" y="90" textAnchor="middle" fill="#F8FAFC" fontSize="12" fontFamily="JetBrains Mono, monospace" fontWeight="700">Scientist</text>

          <line x1="132" y1="85" x2="170" y2="85" stroke="#94A3B8" strokeWidth="2" />
          <polygon points="210,59 250,85 210,111 170,85" fill="#1E293B" stroke="#34D399" strokeWidth="2" />
          <text x="210" y="89" textAnchor="middle" fill="#A7F3D0" fontSize="11.5" fontFamily="JetBrains Mono, monospace" fontWeight="700">Invents</text>
          <line x1="250" y1="85" x2="288" y2="85" stroke="#94A3B8" strokeWidth="2" />

          <rect x="288" y="66" width="108" height="38" rx="4" fill="#1E293B" stroke="#60A5FA" strokeWidth="2" />
          <text x="342" y="90" textAnchor="middle" fill="#F8FAFC" fontSize="12" fontFamily="JetBrains Mono, monospace" fontWeight="700">Invention</text>

          <ellipse cx="316" cy="24" rx="34" ry="13" fill="#0F172A" stroke="#60A5FA" strokeWidth="1.5" />
          <text x="316" y="28" textAnchor="middle" fill="#E2E8F0" fontSize="10" fontFamily="JetBrains Mono, monospace" textDecoration="underline">IID</text>
          <line x1="322" y1="37" x2="332" y2="66" stroke="#94A3B8" strokeWidth="1.5" />

          <ellipse cx="384" cy="24" rx="32" ry="13" fill="#0F172A" stroke="#94A3B8" strokeWidth="1.5" />
          <text x="384" y="28" textAnchor="middle" fill="#CBD5E1" fontSize="10" fontFamily="JetBrains Mono, monospace">IName</text>
          <line x1="376" y1="37" x2="356" y2="66" stroke="#94A3B8" strokeWidth="1.5" />
        </svg>
      )}
    </div>
  );
};

export const McqQuizActivity: React.FC<McqQuizActivityProps> = ({
  quiz,
  onComplete,
  onExit,
}) => {
  const [qIdx, setQIdx] = useState(0);
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [correctCount, setCorrectCount] = useState(0);
  const [finished, setFinished] = useState(false);
  const [finalOutcome, setFinalOutcome] = useState<ActivityCompletionOutcome | null>(null);
  const { elapsedSeconds, getElapsedSeconds, resetTimer } = useActivityTimer(finished);

  const q = quiz.questions[qIdx];
  const isRight = submitted && selectedIdx === q.correctIndex;
  const ptsPerQuestion = Math.round(100 / quiz.questions.length);

  const handleSubmit = () => {
    if (selectedIdx === null || submitted) return;
    setSubmitted(true);
    if (selectedIdx === q.correctIndex) {
      soundFX.playCorrect();
      setCorrectCount((prev) => prev + 1);
    } else {
      soundFX.playError();
    }
  };

  const handleNext = () => {
    soundFX.playClick();
    if (qIdx + 1 < quiz.questions.length) {
      setQIdx((prev) => prev + 1);
      setSelectedIdx(null);
      setSubmitted(false);
    } else {
      const points = Math.min(100, Math.round((correctCount / quiz.questions.length) * 100));
      const elapsed = getElapsedSeconds();
      setFinalOutcome({ points, elapsedSeconds: elapsed });
      soundFX.playVictory();
      setFinished(true);
      onComplete(points, elapsed);
    }
  };

  const handleRestart = () => {
    soundFX.playClick();
    setQIdx(0);
    setSelectedIdx(null);
    setSubmitted(false);
    setCorrectCount(0);
    setFinished(false);
    setFinalOutcome(null);
    resetTimer();
  };

  if (finished) {
    const accuracyPts = Math.min(100, Math.round((correctCount / quiz.questions.length) * 100));
    const displayOutcome = finalOutcome || {
      points: accuracyPts,
      elapsedSeconds,
    };
    const stars = computeStars(displayOutcome.points, 100);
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
              You answered {correctCount} out of {quiz.questions.length} questions accurately, scoring{' '}
              <strong className="font-mono text-slate-900">{displayOutcome.points}/100 points</strong> in{' '}
              <strong className="font-mono text-slate-900">{formatElapsedTime(displayOutcome.elapsedSeconds)}</strong>.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-3 bg-slate-50 border border-slate-200 rounded-xl p-4">
            <div>
              <p className="text-xs text-slate-500">Points Scored ({correctCount}/{quiz.questions.length})</p>
              <p className="font-mono text-xl font-bold text-emerald-600 tabular-nums">
                {displayOutcome.points}/100
              </p>
            </div>
            <div>
              <p className="text-xs text-slate-500">Time Taken</p>
              <p className="font-mono text-xl font-bold text-slate-900 tabular-nums">
                {formatElapsedTime(displayOutcome.elapsedSeconds)}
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
              <span>Retry Quiz</span>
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
            Question <strong className="font-mono text-slate-900">{qIdx + 1}/{quiz.questions.length}</strong>
          </span>
          <span className="text-slate-600">
            Points <strong className="font-mono text-emerald-700">{correctCount * ptsPerQuestion}</strong>
          </span>
        </div>
      </div>

      <div className="h-2 bg-slate-200 rounded-full overflow-hidden">
        <div
          className="h-full bg-blue-600 transition-all duration-300"
          style={{ width: `${((qIdx + (submitted ? 1 : 0)) / quiz.questions.length) * 100}%` }}
        />
      </div>

      <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-slate-500">
          <span className="inline-flex items-center gap-2 font-semibold text-blue-700">
            <ListChecks className="w-4 h-4" />
            <span>
              Subtopic {quiz.code} · {q.tag}
            </span>
          </span>
          <span>{ptsPerQuestion} pts</span>
        </div>

        {q.diagramType && q.diagramType !== 'none' && <ErdExhibitSvg type={q.diagramType} />}

        {q.scenarioBox && (
          <div className="bg-slate-900 text-slate-100 rounded-xl p-5 space-y-1.5">
            <p className="text-xs font-mono text-amber-400">Schedule / Execution Trace</p>
            <p className="text-sm sm:text-base leading-relaxed font-mono">{q.scenarioBox}</p>
          </div>
        )}

        <h2 className="font-display text-xl sm:text-2xl font-bold text-slate-900 leading-snug">
          {q.question}
        </h2>

        <div className="grid grid-cols-1 gap-3">
          {q.options.map((opt, idx) => {
            const isChosen = selectedIdx === idx;
            const showCorrect = submitted && idx === q.correctIndex;
            const showWrong = submitted && isChosen && idx !== q.correctIndex;

            return (
              <button
                key={opt}
                type="button"
                disabled={submitted}
                onClick={() => {
                  soundFX.playClick();
                  setSelectedIdx(idx);
                }}
                className={`px-5 py-3.5 text-left text-sm font-medium rounded-xl border transition-all cursor-pointer ${
                  showCorrect
                    ? 'bg-emerald-50 border-emerald-500 text-emerald-950 font-semibold'
                    : showWrong
                      ? 'bg-red-50 border-red-500 text-red-950 font-semibold'
                      : isChosen
                        ? 'bg-blue-50 border-blue-600 text-blue-950 font-semibold'
                        : 'bg-white border-slate-200 text-slate-800 hover:border-slate-300'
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

        {submitted && (
          <div
            className={`rounded-xl p-4 border flex items-start gap-3 ${
              isRight
                ? 'bg-emerald-50 border-emerald-200 text-emerald-950'
                : 'bg-red-50 border-red-200 text-red-950'
            }`}
          >
            {isRight ? (
              <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
            ) : (
              <XCircle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
            )}
            <div className="space-y-1 text-sm">
              <p className="font-semibold">
                {isRight ? `Correct (+${ptsPerQuestion} pts)` : 'Review Concept (0 pts)'}
              </p>
              <p className="leading-relaxed opacity-90">{q.explanation}</p>
            </div>
          </div>
        )}

        <div className="flex justify-end pt-2">
          {!submitted ? (
            <button
              type="button"
              disabled={selectedIdx === null}
              onClick={handleSubmit}
              className="px-6 py-2.5 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 disabled:opacity-40 disabled:cursor-not-allowed rounded-lg cursor-pointer"
            >
              Check Answer
            </button>
          ) : (
            <button
              type="button"
              onClick={handleNext}
              className="px-6 py-2.5 text-sm font-semibold text-white bg-slate-900 hover:bg-slate-800 rounded-lg cursor-pointer"
            >
              {qIdx + 1 < quiz.questions.length ? 'Next Question' : 'Finish Quiz'}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
