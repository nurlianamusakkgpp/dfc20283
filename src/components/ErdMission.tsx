import React, { useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  Clock,
  KeyRound,
  Link2,
  RotateCcw,
  Star,
  XCircle,
  Zap,
} from 'lucide-react';
import { ERD_SCENARIOS, SUBTOPIC_ACTIVITIES } from '../data/dfc20283Data';
import { CardinalityType, ErdEntity, KeyRole } from '../types/game';
import {
  ActivityScoreBreakdown,
  computeActivityScore,
  formatElapsedTime,
  useActivityTimer,
} from '../utils/scoring';
import { soundFX } from '../utils/sound';
import { computeStars } from '../utils/storage';

interface ErdMissionProps {
  onComplete: (pointsEarned: number) => void;
  onExit: () => void;
}

function nextRole(current: KeyRole): KeyRole {
  if (current === 'none') return 'PK';
  if (current === 'PK') return 'FK';
  return 'none';
}

export const ErdMission: React.FC<ErdMissionProps> = ({ onComplete, onExit }) => {
  const [scenarioIdx, setScenarioIdx] = useState(0);
  const [rolesA, setRolesA] = useState<Record<string, KeyRole>>({});
  const [rolesB, setRolesB] = useState<Record<string, KeyRole>>({});
  const [cardinality, setCardinality] = useState<CardinalityType>('1:M');
  const [selectedVerb, setSelectedVerb] = useState<string>('');
  const [submitted, setSubmitted] = useState(false);
  const [correctCount, setCorrectCount] = useState(0);
  const [finished, setFinished] = useState(false);
  const [finalScore, setFinalScore] = useState<ActivityScoreBreakdown | null>(null);
  const { elapsedSeconds, getElapsedSeconds, resetTimer } = useActivityTimer(finished);
  const estimatedMinutes = SUBTOPIC_ACTIVITIES.s3_2b?.estimatedMinutes || 7;

  const scenario = ERD_SCENARIOS[scenarioIdx];

  const getRole = (map: Record<string, KeyRole>, attr: string): KeyRole => map[attr] || 'none';

  const checkEntitiesMatch = (entity: ErdEntity, map: Record<string, KeyRole>): boolean => {
    return entity.attributes.every((attr) => getRole(map, attr.name) === attr.expectedRole);
  };

  const isScenarioCorrect =
    checkEntitiesMatch(scenario.entityA, rolesA) &&
    checkEntitiesMatch(scenario.entityB, rolesB) &&
    cardinality === scenario.correctCardinality &&
    selectedVerb === scenario.relationshipVerb;

  const handleVerify = () => {
    if (submitted) return;
    setSubmitted(true);
    if (isScenarioCorrect) {
      soundFX.playCorrect();
      setCorrectCount((prev) => prev + 1);
    } else {
      soundFX.playError();
    }
  };

  const handleNext = () => {
    soundFX.playClick();
    if (scenarioIdx + 1 < ERD_SCENARIOS.length) {
      setScenarioIdx((prev) => prev + 1);
      setRolesA({});
      setRolesB({});
      setCardinality('1:M');
      setSelectedVerb('');
      setSubmitted(false);
    } else {
      const accuracyPts = Math.min(100, Math.round((correctCount / ERD_SCENARIOS.length) * 100));
      const breakdown = computeActivityScore(accuracyPts, getElapsedSeconds(), estimatedMinutes);
      setFinalScore(breakdown);
      soundFX.playVictory();
      setFinished(true);
      onComplete(breakdown.totalPoints);
    }
  };

  const handleRestart = () => {
    soundFX.playClick();
    setScenarioIdx(0);
    setRolesA({});
    setRolesB({});
    setCardinality('1:M');
    setSelectedVerb('');
    setSubmitted(false);
    setCorrectCount(0);
    setFinished(false);
    setFinalScore(null);
    resetTimer();
  };

  if (finished) {
    const accuracyPts = Math.min(100, Math.round((correctCount / ERD_SCENARIOS.length) * 100));
    const displayScore = finalScore || {
      accuracyPoints: accuracyPts,
      speedBonus: 0,
      totalPoints: accuracyPts,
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
            <p className="text-xs font-medium text-slate-500">
              Subtopic 3.2 (Cardinality) Recorded
            </p>
            <h2 className="font-display text-3xl font-bold text-slate-900">
              Topic 3.2 ERD Cardinality Studio
            </h2>
            <p className="text-slate-600 text-sm">
              You modeled {correctCount} out of {ERD_SCENARIOS.length} Entity-Relationship Diagrams accurately in{' '}
              <strong className="font-mono text-slate-900">{formatElapsedTime(displayScore.elapsedSeconds)}</strong>{' '}
              and earned {displayScore.totalPoints} assessment points.
            </p>
          </div>
          <div className="grid grid-cols-3 gap-3 bg-slate-50 border border-slate-200 rounded-xl p-4">
            <div>
              <p className="text-xs text-slate-500">Accuracy ({correctCount}/{ERD_SCENARIOS.length})</p>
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
              <span>Play Again</span>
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

  const renderEntityCard = (
    entity: ErdEntity,
    roleMap: Record<string, KeyRole>,
    setRoleMap: React.Dispatch<React.SetStateAction<Record<string, KeyRole>>>
  ) => (
    <div className="bg-slate-800 border border-slate-700 rounded-xl overflow-hidden shadow-sm">
      <div className="bg-slate-950 px-4 py-3 border-b border-slate-700 flex items-center justify-between">
        <span className="font-mono text-sm font-bold text-white tracking-wide">
          {entity.name}
        </span>
        <span className="text-xs text-slate-400">Click attribute to set PK / FK</span>
      </div>
      <div className="divide-y divide-slate-700/70">
        {entity.attributes.map((attr) => {
          const current = getRole(roleMap, attr.name);
          const isMismatch = submitted && current !== attr.expectedRole;
          return (
            <button
              key={attr.name}
              type="button"
              disabled={submitted}
              onClick={() => {
                soundFX.playClick();
                setRoleMap((prev) => ({
                  ...prev,
                  [attr.name]: nextRole(getRole(prev, attr.name)),
                }));
              }}
              className={`w-full px-4 py-3 flex items-center justify-between gap-3 text-left transition-colors cursor-pointer ${
                isMismatch
                  ? 'bg-red-950/60'
                  : 'hover:bg-slate-700/50'
              }`}
            >
              <div>
                <p className="font-mono text-sm text-white font-medium">{attr.name}</p>
                <p className="text-xs text-slate-400">e.g. {attr.sample}</p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <span
                  className={`inline-flex items-center gap-1 px-2.5 py-1 rounded text-xs font-mono font-semibold ${
                    current === 'PK'
                      ? 'bg-blue-600 text-white'
                      : current === 'FK'
                        ? 'bg-amber-500 text-slate-950'
                        : 'bg-slate-700 text-slate-300'
                  }`}
                >
                  {current === 'PK' && <KeyRound className="w-3 h-3" />}
                  {current === 'FK' && <Link2 className="w-3 h-3" />}
                  {current === 'none' ? 'Attr' : current}
                </span>
                {submitted && isMismatch && (
                  <span className="text-xs font-mono text-red-300">
                    Need: {attr.expectedRole === 'none' ? 'Attr' : attr.expectedRole}
                  </span>
                )}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 space-y-6">
      {/* Header */}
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
            Blueprint <strong className="font-mono text-slate-900">{scenarioIdx + 1}/{ERD_SCENARIOS.length}</strong>
          </span>
          <span className="text-slate-600">
            Correct <strong className="font-mono text-emerald-700">{correctCount}</strong>
          </span>
        </div>
      </div>

      {/* Business Rule Prompt */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-2">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-xs font-medium text-slate-500">
            {scenario.title} · Business Rule Specification
          </p>
          <span className="inline-flex items-center gap-1 text-xs font-mono text-amber-700">
            <Zap className="w-3.5 h-3.5" />
            <span>Up to +25 speed bonus</span>
          </span>
        </div>
        <p className="text-lg font-medium text-slate-900 leading-relaxed">
          “{scenario.businessRule}”
        </p>
      </div>

      {/* Interactive Blueprint Canvas */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 sm:p-8 space-y-6">
        {/* Controls Toolbar */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-slate-800">
          <div className="space-y-1.5">
            <span className="text-xs font-medium text-slate-400 block">
              Select Cardinality (Crow’s Foot)
            </span>
            <div className="inline-flex bg-slate-800 p-1 rounded-lg gap-1">
              {(['1:1', '1:M', 'M:N'] as CardinalityType[]).map((card) => (
                <button
                  key={card}
                  type="button"
                  disabled={submitted}
                  onClick={() => {
                    soundFX.playClick();
                    setCardinality(card);
                  }}
                  className={`px-3.5 py-1.5 text-xs font-mono font-semibold rounded-md transition-colors cursor-pointer ${
                    cardinality === card
                      ? 'bg-blue-600 text-white'
                      : 'text-slate-300 hover:text-white'
                  }`}
                >
                  {card}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-1.5">
            <span className="text-xs font-medium text-slate-400 block">
              Relationship Verb
            </span>
            <div className="inline-flex bg-slate-800 p-1 rounded-lg gap-1">
              {scenario.verbOptions.map((verb) => (
                <button
                  key={verb}
                  type="button"
                  disabled={submitted}
                  onClick={() => {
                    soundFX.playClick();
                    setSelectedVerb(verb);
                  }}
                  className={`px-3.5 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer ${
                    selectedVerb === verb
                      ? 'bg-emerald-600 text-white'
                      : 'text-slate-300 hover:text-white'
                  }`}
                >
                  {verb}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Live Entity + Crow's Foot SVG Diagram */}
        <div className="grid grid-cols-1 lg:grid-cols-11 gap-4 items-center">
          <div className="lg:col-span-4">
            {renderEntityCard(scenario.entityA, rolesA, setRolesA)}
          </div>

          {/* Crow's Foot SVG Connector */}
          <div className="lg:col-span-3 flex flex-col items-center justify-center py-4">
            <div className="text-xs font-mono text-slate-300 mb-2">
              {scenario.entityA.name}{' '}
              <span className="text-emerald-400 font-semibold">
                [{selectedVerb || 'choose verb'}]
              </span>{' '}
              {scenario.entityB.name}
            </div>

            <svg
              viewBox="0 0 240 60"
              className="w-full max-w-[240px] h-14 overflow-visible"
              aria-label={`Crow's foot cardinality ${cardinality}`}
            >
              {/* Main line */}
              <line x1="20" y1="30" x2="220" y2="30" stroke="#60A5FA" strokeWidth="3" />

              {/* Left end notation */}
              {cardinality === 'M:N' ? (
                <>
                  <line x1="20" y1="30" x2="4" y2="16" stroke="#F59E0B" strokeWidth="3" />
                  <line x1="20" y1="30" x2="4" y2="44" stroke="#F59E0B" strokeWidth="3" />
                  <line x1="26" y1="18" x2="26" y2="42" stroke="#60A5FA" strokeWidth="2.5" />
                </>
              ) : (
                <>
                  <line x1="16" y1="16" x2="16" y2="44" stroke="#60A5FA" strokeWidth="3" />
                  <line x1="24" y1="16" x2="24" y2="44" stroke="#60A5FA" strokeWidth="2.5" />
                </>
              )}

              {/* Center Diamond / Label */}
              <rect
                x="96"
                y="14"
                width="48"
                height="32"
                rx="6"
                fill="#0F172A"
                stroke="#3B82F6"
                strokeWidth="2"
              />
              <text
                x="120"
                y="35"
                textAnchor="middle"
                fill="#F8FAFC"
                fontSize="13"
                fontFamily="JetBrains Mono, monospace"
                fontWeight="700"
              >
                {cardinality}
              </text>

              {/* Right end notation */}
              {cardinality === '1:1' ? (
                <>
                  <line x1="216" y1="16" x2="216" y2="44" stroke="#60A5FA" strokeWidth="2.5" />
                  <line x1="224" y1="16" x2="224" y2="44" stroke="#60A5FA" strokeWidth="3" />
                </>
              ) : (
                <>
                  <line x1="220" y1="30" x2="236" y2="16" stroke="#F59E0B" strokeWidth="3" />
                  <line x1="220" y1="30" x2="236" y2="44" stroke="#F59E0B" strokeWidth="3" />
                  <line x1="214" y1="18" x2="214" y2="42" stroke="#60A5FA" strokeWidth="2.5" />
                </>
              )}
            </svg>

            {cardinality === 'M:N' && (
              <p className="text-xs text-amber-300 text-center mt-2 max-w-[220px]">
                M:N requires an associative bridge entity when converted to tables.
              </p>
            )}
          </div>

          <div className="lg:col-span-4">
            {renderEntityCard(scenario.entityB, rolesB, setRolesB)}
          </div>
        </div>

        {/* Verification Feedback */}
        {submitted && (
          <div
            className={`rounded-xl p-4 border flex items-start gap-3 ${
              isScenarioCorrect
                ? 'bg-emerald-950/60 border-emerald-700 text-emerald-100'
                : 'bg-red-950/60 border-red-700 text-red-100'
            }`}
          >
            {isScenarioCorrect ? (
              <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
            ) : (
              <XCircle className="w-5 h-5 text-red-400 shrink-0 mt-0.5" />
            )}
            <div className="text-sm space-y-1">
              <p className="font-semibold">
                {isScenarioCorrect
                  ? 'Blueprint Verified'
                  : `Expected ${scenario.correctCardinality} ("${scenario.relationshipVerb}")`}
              </p>
              <p className="opacity-90 leading-relaxed">{scenario.explanation}</p>
              <p className="text-xs font-mono text-slate-300 pt-1">
                {scenario.mnResolutionNote}
              </p>
            </div>
          </div>
        )}

        <div className="flex items-center justify-between pt-2">
          <p className="text-xs text-slate-400">
            Tip: Click any attribute row to cycle Attr → PK → FK.
          </p>
          {!submitted ? (
            <button
              type="button"
              disabled={!selectedVerb}
              onClick={handleVerify}
              className="px-6 py-2.5 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-500 disabled:opacity-40 disabled:cursor-not-allowed rounded-lg cursor-pointer"
            >
              Verify Blueprint
            </button>
          ) : (
            <button
              type="button"
              onClick={handleNext}
              className="px-6 py-2.5 text-sm font-semibold text-slate-900 bg-white hover:bg-slate-100 rounded-lg cursor-pointer"
            >
              {scenarioIdx + 1 < ERD_SCENARIOS.length ? 'Next Blueprint' : 'Finish Mission'}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
