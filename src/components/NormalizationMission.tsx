import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Clock,
  KeyRound,
  Layers,
  RotateCcw,
  Star,
  XCircle,
  Zap,
} from 'lucide-react';
import { NORMALIZATION_SCENARIOS, SUBTOPIC_ACTIVITIES } from '../data/dfc20283Data';
import {
  ActivityScoreBreakdown,
  computeActivityScore,
  formatElapsedTime,
  useActivityTimer,
} from '../utils/scoring';
import { soundFX } from '../utils/sound';
import { computeStars } from '../utils/storage';

interface NormalizationMissionProps {
  onComplete: (pointsEarned: number) => void;
  onExit: () => void;
}

type NormStage = '1NF' | '2NF' | '3NF' | 'REVIEW';
type BucketTarget = 'partial-a' | 'partial-b' | 'fact';

export const NormalizationMission: React.FC<NormalizationMissionProps> = ({
  onComplete,
  onExit,
}) => {
  const [scenarioIdx, setScenarioIdx] = useState(0);
  const [stage, setStage] = useState<NormStage>('1NF');

  // 1NF state: selected composite key columns
  const [selectedKeys, setSelectedKeys] = useState<string[]>([]);
  // 2NF state: assign non-key columns to partial-a, partial-b, or fact
  const [assignments2NF, setAssignments2NF] = useState<Record<string, BucketTarget>>({});
  // 3NF state: select transitive dependency column
  const [selectedTransitive, setSelectedTransitive] = useState<string[]>([]);

  const [feedback, setFeedback] = useState<{ ok: boolean; text: string } | null>(null);
  const [totalChecks, setTotalChecks] = useState(0);
  const [passedChecks, setPassedChecks] = useState(0);
  const [finished, setFinished] = useState(false);
  const [finalScore, setFinalScore] = useState<ActivityScoreBreakdown | null>(null);
  const { elapsedSeconds, getElapsedSeconds, resetTimer } = useActivityTimer(finished);
  const estimatedMinutes = SUBTOPIC_ACTIVITIES.s3_1?.estimatedMinutes || 8;

  const scenario = NORMALIZATION_SCENARIOS[scenarioIdx];

  const nonKeyColsFor2NF = scenario.columns.filter(
    (c) => !scenario.compositeKeyCols.includes(c.name)
  );

  // Columns placed in partial-b (where transitive dependency lives before 3NF)
  const colsInPartialB = scenario.columns.filter(
    (c) => c.stageTarget === 'partial-b' || c.stageTarget === 'transitive'
  );

  const toggleKeyCol = (colName: string) => {
    soundFX.playClick();
    setFeedback(null);
    setSelectedKeys((prev) =>
      prev.includes(colName) ? prev.filter((c) => c !== colName) : [...prev, colName]
    );
  };

  const handleCheck1NF = () => {
    setTotalChecks((prev) => prev + 1);
    const expected = [...scenario.compositeKeyCols].sort().join(',');
    const actual = [...selectedKeys].sort().join(',');

    if (expected === actual) {
      soundFX.playCorrect();
      setPassedChecks((prev) => prev + 1);
      setFeedback({ ok: true, text: scenario.explanation1NF });
      setStage('2NF');
    } else {
      soundFX.playError();
      setFeedback({
        ok: false,
        text: `Not quite. Select the two columns that together uniquely identify each flattened row (${scenario.compositeKeyCols.join(' + ')}).`,
      });
    }
  };

  const assignCol2NF = (colName: string, target: BucketTarget) => {
    soundFX.playClick();
    setFeedback(null);
    setAssignments2NF((prev) => ({ ...prev, [colName]: target }));
  };

  const handleCheck2NF = () => {
    setTotalChecks((prev) => prev + 1);
    const allCorrect = nonKeyColsFor2NF.every((col) => {
      const expectedTarget: BucketTarget =
        col.stageTarget === 'transitive' ? 'partial-b' : (col.stageTarget as BucketTarget);
      return assignments2NF[col.name] === expectedTarget;
    });

    if (allCorrect) {
      soundFX.playCorrect();
      setPassedChecks((prev) => prev + 1);
      setFeedback({ ok: true, text: scenario.explanation2NF });
      setStage('3NF');
    } else {
      soundFX.playError();
      setFeedback({
        ok: false,
        text: `Check partial dependencies: attributes describing only ${scenario.compositeKeyCols[0]} belong in ${scenario.partialGroupAName}; attributes describing only ${scenario.compositeKeyCols[1]} belong in ${scenario.partialGroupBName}.`,
      });
    }
  };

  const toggleTransitiveCol = (colName: string) => {
    soundFX.playClick();
    setFeedback(null);
    setSelectedTransitive((prev) =>
      prev.includes(colName) ? prev.filter((c) => c !== colName) : [...prev, colName]
    );
  };

  const handleCheck3NF = () => {
    setTotalChecks((prev) => prev + 1);
    const expectedTransitive = scenario.columns
      .filter((c) => c.stageTarget === 'transitive')
      .map((c) => c.name);

    const match =
      expectedTransitive.length === selectedTransitive.length &&
      expectedTransitive.every((c) => selectedTransitive.includes(c));

    if (match) {
      soundFX.playCorrect();
      setPassedChecks((prev) => prev + 1);
      setFeedback({ ok: true, text: scenario.explanation3NF });
      setStage('REVIEW');
    } else {
      soundFX.playError();
      setFeedback({
        ok: false,
        text: `Look for the attribute inside ${scenario.partialGroupBName} that depends on the non-key determinant "${scenario.transitiveDeterminant}" instead of the primary key.`,
      });
    }
  };

  const handleNextScenario = () => {
    soundFX.playClick();
    if (scenarioIdx + 1 < NORMALIZATION_SCENARIOS.length) {
      setScenarioIdx((prev) => prev + 1);
      setStage('1NF');
      setSelectedKeys([]);
      setAssignments2NF({});
      setSelectedTransitive([]);
      setFeedback(null);
    } else {
      const maxSteps = NORMALIZATION_SCENARIOS.length * 3;
      const pct = Math.min(100, Math.round((maxSteps / Math.max(maxSteps, totalChecks)) * 100));
      const breakdown = computeActivityScore(pct, getElapsedSeconds(), estimatedMinutes);
      setFinalScore(breakdown);
      soundFX.playVictory();
      setFinished(true);
      onComplete(breakdown.totalPoints);
    }
  };

  const handleRestart = () => {
    soundFX.playClick();
    setScenarioIdx(0);
    setStage('1NF');
    setSelectedKeys([]);
    setAssignments2NF({});
    setSelectedTransitive([]);
    setFeedback(null);
    setTotalChecks(0);
    setPassedChecks(0);
    setFinished(false);
    setFinalScore(null);
    resetTimer();
  };

  if (finished) {
    const maxSteps = NORMALIZATION_SCENARIOS.length * 3;
    const pct = Math.min(100, Math.round((maxSteps / Math.max(maxSteps, totalChecks)) * 100));
    const displayScore = finalScore || {
      accuracyPoints: pct,
      speedBonus: 0,
      totalPoints: pct,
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
            <p className="text-xs font-medium text-slate-500">Subtopic 3.1 Recorded</p>
            <h2 className="font-display text-3xl font-bold text-slate-900">
              Topic 3.1 Normalization Concept
            </h2>
            <p className="text-slate-600 text-sm">
              You decomposed all {NORMALIZATION_SCENARIOS.length} unnormalized tables into clean 3NF relational schemas in{' '}
              <strong className="font-mono text-slate-900">{formatElapsedTime(displayScore.elapsedSeconds)}</strong>{' '}
              and earned {displayScore.totalPoints} assessment points.
            </p>
          </div>
          <div className="grid grid-cols-3 gap-3 bg-slate-50 border border-slate-200 rounded-xl p-4">
            <div>
              <p className="text-xs text-slate-500">Efficiency</p>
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
            Dataset <strong className="font-mono text-slate-900">{scenarioIdx + 1}/{NORMALIZATION_SCENARIOS.length}</strong>
          </span>
          <span className="text-slate-600">
            Stage <strong className="font-mono text-blue-700">{stage}</strong>
          </span>
        </div>
      </div>

      {/* Stage Stepper */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="flex flex-wrap items-center gap-3">
              <p className="text-xs font-medium text-slate-500">{scenario.unnormalizedTableName}</p>
              <span className="inline-flex items-center gap-1 text-xs font-mono text-amber-700">
                <Zap className="w-3.5 h-3.5" />
                <span>Up to +25 speed bonus</span>
              </span>
            </div>
            <h2 className="font-display text-xl font-bold text-slate-900">{scenario.title}</h2>
          </div>
          <div className="flex items-center gap-2 text-xs font-mono">
            {(['1NF', '2NF', '3NF', 'REVIEW'] as NormStage[]).map((step, i) => {
              const active = stage === step;
              const done =
                (['1NF', '2NF', '3NF', 'REVIEW'] as NormStage[]).indexOf(stage) > i;
              return (
                <span
                  key={step}
                  className={`px-3 py-1 rounded-md font-semibold ${
                    active
                      ? 'bg-blue-600 text-white'
                      : done
                        ? 'bg-emerald-100 text-emerald-800'
                        : 'bg-slate-100 text-slate-500'
                  }`}
                >
                  {step === 'REVIEW' ? '3NF Schema' : step}
                </span>
              );
            })}
          </div>
        </div>
        <p className="text-sm text-slate-600">{scenario.context}</p>
      </div>

      {/* Raw Sample Data Table */}
      <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden">
        <div className="px-6 py-3 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
          <span className="text-xs font-mono font-semibold text-slate-700">
            Sample Records ({stage === '1NF' ? 'UNF Anomaly Detected' : 'Flattened 1NF Rows'})
          </span>
          {stage === '1NF' && (
            <span className="text-xs text-amber-700 font-medium">
              {scenario.repeatingGroupHint}
            </span>
          )}
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-100 text-slate-700 font-mono text-xs">
              <tr>
                {scenario.columns.map((col) => {
                  const isPK = scenario.compositeKeyCols.includes(col.name) && stage !== '1NF';
                  return (
                    <th key={col.name} className="px-4 py-2.5 border-b border-slate-200 whitespace-nowrap">
                      {col.name} {isPK ? '(PK)' : ''}
                    </th>
                  );
                })}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 font-mono text-xs text-slate-700 tabular-nums">
              {[0, 1, 2].map((rowIdx) => (
                <tr key={rowIdx}>
                  {scenario.columns.map((col) => (
                    <td key={col.name} className="px-4 py-2.5 whitespace-nowrap">
                      {col.sampleValues[rowIdx]}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Stage Interactive Workspace */}
      {stage === '1NF' && (
        <div className="bg-slate-900 text-slate-100 rounded-2xl p-6 space-y-5">
          <div className="space-y-1">
            <h3 className="font-display text-lg font-semibold text-white">
              Step 1 · First Normal Form (1NF): Select the Composite Primary Key
            </h3>
            <p className="text-sm text-slate-300">
              After splitting repeating groups into atomic rows, click the two columns that together uniquely identify every row.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            {scenario.columns.map((col) => {
              const selected = selectedKeys.includes(col.name);
              return (
                <button
                  key={col.name}
                  type="button"
                  onClick={() => toggleKeyCol(col.name)}
                  className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-lg font-mono text-sm font-medium border transition-colors cursor-pointer ${
                    selected
                      ? 'bg-blue-600 border-blue-500 text-white'
                      : 'bg-slate-800 border-slate-700 text-slate-200 hover:border-slate-500'
                  }`}
                >
                  <KeyRound className="w-4 h-4" />
                  <span>{col.name}</span>
                </button>
              );
            })}
          </div>

          <div className="flex justify-end">
            <button
              type="button"
              disabled={selectedKeys.length === 0}
              onClick={handleCheck1NF}
              className="px-5 py-2.5 text-sm font-semibold text-white bg-emerald-600 hover:bg-emerald-500 disabled:opacity-40 rounded-lg cursor-pointer"
            >
              Apply 1NF & Verify Key
            </button>
          </div>
        </div>
      )}

      {stage === '2NF' && (
        <div className="bg-slate-900 text-slate-100 rounded-2xl p-6 space-y-5">
          <div className="space-y-1">
            <h3 className="font-display text-lg font-semibold text-white">
              Step 2 · Second Normal Form (2NF): Eliminate Partial Dependencies
            </h3>
            <p className="text-sm text-slate-300">
              Assign each non-key attribute to the table whose Primary Key determines it:{' '}
              <span className="font-mono text-blue-300">{scenario.partialGroupAName}</span> (depends on{' '}
              {scenario.compositeKeyCols[0]}),{' '}
              <span className="font-mono text-amber-300">{scenario.partialGroupBName}</span> (depends on{' '}
              {scenario.compositeKeyCols[1]}), or{' '}
              <span className="font-mono text-emerald-300">{scenario.factTableName}</span> (depends on both).
            </p>
          </div>

          <div className="space-y-3">
            {nonKeyColsFor2NF.map((col) => {
              const current = assignments2NF[col.name];
              return (
                <div
                  key={col.name}
                  className="bg-slate-800 border border-slate-700 rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <div>
                    <p className="font-mono text-sm font-semibold text-white">{col.name}</p>
                    <p className="text-xs text-slate-400">Sample: {col.sampleValues[0]}</p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {(
                      [
                        { id: 'partial-a', label: `${scenario.partialGroupAName} (${scenario.compositeKeyCols[0]})` },
                        { id: 'partial-b', label: `${scenario.partialGroupBName} (${scenario.compositeKeyCols[1]})` },
                        { id: 'fact', label: `${scenario.factTableName} (Full Key)` },
                      ] as const
                    ).map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => assignCol2NF(col.name, opt.id)}
                        className={`px-3 py-1.5 text-xs font-mono font-medium rounded-md transition-colors cursor-pointer ${
                          current === opt.id
                            ? 'bg-blue-600 text-white'
                            : 'bg-slate-900 text-slate-300 hover:bg-slate-700'
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>

          <div className="flex justify-end">
            <button
              type="button"
              disabled={Object.keys(assignments2NF).length < nonKeyColsFor2NF.length}
              onClick={handleCheck2NF}
              className="px-5 py-2.5 text-sm font-semibold text-white bg-emerald-600 hover:bg-emerald-500 disabled:opacity-40 rounded-lg cursor-pointer"
            >
              Decompose to 2NF
            </button>
          </div>
        </div>
      )}

      {stage === '3NF' && (
        <div className="bg-slate-900 text-slate-100 rounded-2xl p-6 space-y-5">
          <div className="space-y-1">
            <h3 className="font-display text-lg font-semibold text-white">
              Step 3 · Third Normal Form (3NF): Isolate Transitive Dependency
            </h3>
            <p className="text-sm text-slate-300">
              Inside <span className="font-mono text-amber-300">{scenario.partialGroupBName}</span>, one column actually depends on non-key attribute{' '}
              <span className="font-mono text-white font-semibold">{scenario.transitiveDeterminant}</span> instead of{' '}
              {scenario.compositeKeyCols[1]}. Click that column to move it into{' '}
              <span className="font-mono text-emerald-300">{scenario.transitiveTableName}</span>.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            {colsInPartialB.map((col) => {
              const selected = selectedTransitive.includes(col.name);
              return (
                <button
                  key={col.name}
                  type="button"
                  onClick={() => toggleTransitiveCol(col.name)}
                  className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-lg font-mono text-sm font-medium border transition-colors cursor-pointer ${
                    selected
                      ? 'bg-emerald-600 border-emerald-500 text-white'
                      : 'bg-slate-800 border-slate-700 text-slate-200 hover:border-slate-500'
                  }`}
                >
                  <Layers className="w-4 h-4" />
                  <span>{col.name}</span>
                </button>
              );
            })}
          </div>

          <div className="flex justify-end">
            <button
              type="button"
              disabled={selectedTransitive.length === 0}
              onClick={handleCheck3NF}
              className="px-5 py-2.5 text-sm font-semibold text-white bg-emerald-600 hover:bg-emerald-500 disabled:opacity-40 rounded-lg cursor-pointer"
            >
              Extract to 3NF
            </button>
          </div>
        </div>
      )}

      {stage === 'REVIEW' && (
        <div className="bg-slate-900 text-slate-100 rounded-2xl p-6 space-y-6">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-xs font-mono text-emerald-400">3NF Relational Schema Verified</p>
              <h3 className="font-display text-xl font-bold text-white mt-0.5">
                Resulting Normalized Tables
              </h3>
            </div>
            <button
              type="button"
              onClick={handleNextScenario}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-slate-900 bg-white hover:bg-slate-100 rounded-lg cursor-pointer"
            >
              <span>
                {scenarioIdx + 1 < NORMALIZATION_SCENARIOS.length
                  ? 'Next Dataset'
                  : 'Complete Mission'}
              </span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              {
                name: scenario.partialGroupAName,
                cols: scenario.partialGroupACols.map((c, i) => ({
                  col: c,
                  role: i === 0 ? 'PK' : '',
                })),
              },
              {
                name: scenario.partialGroupBName,
                cols: scenario.partialGroupBCols.map((c, i) => ({
                  col: c,
                  role: i === 0 ? 'PK' : c === scenario.transitiveDeterminant ? 'FK' : '',
                })),
              },
              {
                name: scenario.transitiveTableName,
                cols: scenario.transitiveCols.map((c, i) => ({
                  col: c,
                  role: i === 0 ? 'PK' : '',
                })),
              },
              {
                name: scenario.factTableName,
                cols: [
                  ...scenario.compositeKeyCols.map((c) => ({ col: c, role: 'PK/FK' })),
                  ...scenario.columns
                    .filter((c) => c.stageTarget === 'fact')
                    .map((c) => ({ col: c.name, role: '' })),
                ],
              },
            ].map((tbl) => (
              <div
                key={tbl.name}
                className="bg-slate-800 border border-slate-700 rounded-xl overflow-hidden"
              >
                <div className="bg-slate-950 px-4 py-2.5 border-b border-slate-700 font-mono text-xs font-bold text-white">
                  {tbl.name}
                </div>
                <ul className="divide-y divide-slate-700/60 text-xs font-mono">
                  {tbl.cols.map((item) => (
                    <li
                      key={item.col}
                      className="px-4 py-2 flex items-center justify-between text-slate-200"
                    >
                      <span>{item.col}</span>
                      {item.role && (
                        <span className="text-blue-400 font-semibold">{item.role}</span>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Contextual Feedback */}
      {feedback && (
        <div
          className={`rounded-xl p-4 border flex items-start gap-3 ${
            feedback.ok
              ? 'bg-emerald-50 border-emerald-200 text-emerald-950'
              : 'bg-red-50 border-red-200 text-red-950'
          }`}
        >
          {feedback.ok ? (
            <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
          ) : (
            <XCircle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
          )}
          <p className="text-sm leading-relaxed">{feedback.text}</p>
        </div>
      )}
    </div>
  );
};
