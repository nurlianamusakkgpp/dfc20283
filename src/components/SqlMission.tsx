import React, { useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  Clock,
  Database,
  HelpCircle,
  Play,
  RotateCcw,
  Star,
  Table2,
  XCircle,
  Zap,
} from 'lucide-react';
import { INITIAL_SQL_DATABASE, SQL_CHALLENGES, SUBTOPIC_ACTIVITIES } from '../data/dfc20283Data';
import { SqlExecutionResult, SqlTable } from '../types/game';
import {
  ActivityScoreBreakdown,
  computeActivityScore,
  formatElapsedTime,
  useActivityTimer,
} from '../utils/scoring';
import { soundFX } from '../utils/sound';
import { cloneDatabase, executeSql } from '../utils/sqlEngine';
import { computeStars } from '../utils/storage';

interface SqlMissionProps {
  mode: 'mission' | 'sandbox';
  completedSqlIds: string[];
  onSolveChallenge: (
    challengeId: string,
    scores: { s4_1: number }
  ) => void;
  onExit: () => void;
}

export const SqlMission: React.FC<SqlMissionProps> = ({
  mode,
  completedSqlIds,
  onSolveChallenge,
  onExit,
}) => {
  const [db, setDb] = useState<Record<string, SqlTable>>(() =>
    cloneDatabase(INITIAL_SQL_DATABASE)
  );
  const [activeTableName, setActiveTableName] = useState<string>('STUDENTS');
  const [challengeIdx, setChallengeIdx] = useState(0);
  const [sqlInput, setSqlInput] = useState<string>(
    mode === 'mission'
      ? SQL_CHALLENGES[0].starterSql
      : 'SELECT StudentID, Name, Programme, CGPA\nFROM STUDENTS\nWHERE CGPA >= 3.50\nORDER BY CGPA DESC;'
  );
  const [result, setResult] = useState<SqlExecutionResult | null>(null);
  const [challengeStatus, setChallengeStatus] = useState<'idle' | 'passed' | 'failed'>('idle');
  const [statusMessage, setStatusMessage] = useState<string>('');
  const [showHint, setShowHint] = useState(false);
  const [solvedInRun, setSolvedInRun] = useState<string[]>([]);
  const [finished, setFinished] = useState(false);
  const [lastSavedBreakdown, setLastSavedBreakdown] = useState<ActivityScoreBreakdown | null>(null);
  const { elapsedSeconds, getElapsedSeconds, resetTimer } = useActivityTimer(
    finished || mode === 'sandbox'
  );
  const estimatedMinutes = SUBTOPIC_ACTIVITIES.s4_1?.estimatedMinutes || 10;

  const challenge = SQL_CHALLENGES[challengeIdx];
  const tableNames = Object.keys(db);
  const activeTable = db[activeTableName] || db[tableNames[0]];

  const handleSelectChallenge = (idx: number) => {
    soundFX.playClick();
    setChallengeIdx(idx);
    setSqlInput(SQL_CHALLENGES[idx].starterSql);
    setResult(null);
    setChallengeStatus('idle');
    setStatusMessage('');
    setShowHint(false);
  };

  const handleAppendToken = (token: string) => {
    soundFX.playClick();
    setSqlInput((prev) => {
      const needsSpace = prev.length > 0 && !/\s$/.test(prev);
      return `${prev}${needsSpace ? ' ' : ''}${token}`;
    });
  };

  const handleResetDb = () => {
    soundFX.playClick();
    setDb(cloneDatabase(INITIAL_SQL_DATABASE));
    setActiveTableName('STUDENTS');
    setResult(null);
    setChallengeStatus('idle');
    setStatusMessage('Database restored to initial Polytechnic dataset.');
  };

  const handleRunSql = () => {
    const workingDb = cloneDatabase(db);
    const execRes = executeSql(sqlInput, workingDb);
    setResult(execRes);

    if (!execRes.success) {
      soundFX.playError();
      if (mode === 'mission') {
        setChallengeStatus('failed');
        setStatusMessage(execRes.message);
      }
      return;
    }

    // Persist state mutations (INSERT/UPDATE/DELETE/CREATE/ALTER)
    setDb(workingDb);
    if (execRes.createdTable) {
      setActiveTableName(execRes.createdTable.name);
    }

    if (mode === 'sandbox') {
      soundFX.playCorrect();
      return;
    }

    // Verify mission objective
    const check = challenge.expectedCheck;
    let passed = false;

    if (check.type === 'select-match' && check.referenceSql) {
      const refDb = cloneDatabase(INITIAL_SQL_DATABASE);
      const refRes = executeSql(check.referenceSql, refDb);
      if (refRes.success) {
        const sameCols =
          JSON.stringify(execRes.columns.map((c) => c.toLowerCase())) ===
          JSON.stringify(refRes.columns.map((c) => c.toLowerCase()));
        const normalizeRows = (rows: typeof execRes.rows) =>
          rows.map((r) =>
            Object.entries(r).map(([k, v]) => `${k.toLowerCase()}:${String(v)}`).join('|')
          );
        const sameRows =
          JSON.stringify(normalizeRows(execRes.rows)) ===
          JSON.stringify(normalizeRows(refRes.rows));
        passed = sameCols && sameRows;
      }
      if (!passed) {
        setStatusMessage(
          'Query executed, but the columns, rows, or sort order do not match the mission brief.'
        );
      }
    } else if (check.type === 'row-count-change') {
      const upper = sqlInput.toUpperCase();
      const hasKeywords = (check.requiredKeywords || []).every((kw) => upper.includes(kw));
      const enrollRow = workingDb.ENROLLMENTS?.rows.find(
        (r) => String(r.StudentID) === '01DDT24F006' && String(r.CourseCode) === 'DFC20283'
      );
      passed = hasKeywords && enrollRow?.Grade === 'A-' && (execRes.affectedRows || 0) >= 1;
      if (!passed) {
        setStatusMessage(
          'Make sure StudentID 01DDT24F006 in DFC20283 is updated to Grade "A-" using WHERE.'
        );
      }
    } else if (check.type === 'ddl-create') {
      const created = workingDb[check.expectedTableName || ''];
      const hasCols = (check.requiredColumns || []).every((col) =>
        created?.columns.some((c) => c.name.toLowerCase() === col.toLowerCase())
      );
      passed = Boolean(created && hasCols && created.primaryKey.length > 0);
      if (!passed) {
        setStatusMessage(
          'Create table CLUBS with ClubID (PRIMARY KEY), ClubName, and AdvisorID columns.'
        );
      }
    } else if (check.type === 'ddl-fk') {
      const targetTable = workingDb[check.expectedTableName || ''];
      const hasFk = targetTable?.foreignKeys?.some(
        (fk) =>
          fk.column.toLowerCase() === 'advisorid' &&
          fk.referencesTable.toUpperCase() === 'LECTURERS'
      );
      passed = Boolean(hasFk);
      if (!passed) {
        setStatusMessage(
          'Ensure CLUBS exists (run Challenge 5 first if reset) and add FOREIGN KEY (AdvisorID) REFERENCES LECTURERS(LecturerID).'
        );
      }
    }

    if (passed) {
      soundFX.playCorrect();
      setChallengeStatus('passed');
      setStatusMessage(challenge.explanation);
      const nextSolved = Array.from(
        new Set([...completedSqlIds, ...solvedInRun, challenge.id])
      );
      if (!solvedInRun.includes(challenge.id)) {
        setSolvedInRun((prev) => [...prev, challenge.id]);
      }
      const solvedTotal = SQL_CHALLENGES.filter((c) => nextSolved.includes(c.id)).length;
      const s4Pts = Math.min(100, Math.round((solvedTotal / SQL_CHALLENGES.length) * 100));
      const breakdown = computeActivityScore(s4Pts, getElapsedSeconds(), estimatedMinutes);
      setLastSavedBreakdown(breakdown);
      onSolveChallenge(challenge.id, {
        s4_1: breakdown.totalPoints,
      });
    } else {
      soundFX.playError();
      setChallengeStatus('failed');
    }
  };

  const handleNextChallenge = () => {
    soundFX.playClick();
    if (challengeIdx + 1 < SQL_CHALLENGES.length) {
      handleSelectChallenge(challengeIdx + 1);
    } else {
      soundFX.playVictory();
      setFinished(true);
    }
  };

  if (finished && mode === 'mission') {
    const totalUnique = new Set([...completedSqlIds, ...solvedInRun]).size;
    const accuracyPts = Math.min(100, Math.round((totalUnique / SQL_CHALLENGES.length) * 100));
    const displayScore = lastSavedBreakdown || {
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
              Subtopic 4.1 Recorded
            </p>
            <h2 className="font-display text-3xl font-bold text-slate-900">
              Topic 4.1 SQL Command
            </h2>
            <p className="text-slate-600 text-sm">
              You completed {totalUnique} out of {SQL_CHALLENGES.length} SQL challenges in{' '}
              <strong className="font-mono text-slate-900">{formatElapsedTime(displayScore.elapsedSeconds)}</strong>{' '}
              and earned {displayScore.totalPoints} assessment points.
            </p>
          </div>
          <div className="grid grid-cols-3 gap-3 bg-slate-50 border border-slate-200 rounded-xl p-4">
            <div>
              <p className="text-xs text-slate-500">Accuracy ({totalUnique}/{SQL_CHALLENGES.length})</p>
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
              onClick={() => {
                setFinished(false);
                setLastSavedBreakdown(null);
                resetTimer();
                handleSelectChallenge(0);
              }}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Replay Forge</span>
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
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-6">
      {/* Top Controls */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-4">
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
          <span className="text-slate-300" aria-hidden="true">|</span>
          <h1 className="font-display text-lg font-bold text-slate-900">
            {mode === 'mission' ? 'SQL Query Forge (CLO 2 & 3)' : 'Open SQL Sandbox'}
          </h1>
        </div>

        <div className="flex items-center gap-4">
          {mode === 'mission' && (
            <>
              <span className="inline-flex items-center gap-1.5 text-sm font-mono text-slate-600 tabular-nums">
                <Clock className="w-4 h-4 text-blue-600" />
                <span>{formatElapsedTime(elapsedSeconds)}</span>
              </span>
              <span className="hidden sm:inline-flex items-center gap-1 text-xs font-mono text-amber-700">
                <Zap className="w-3.5 h-3.5" />
                <span>Up to +25 speed bonus</span>
              </span>
            </>
          )}
          <button
            type="button"
            onClick={handleResetDb}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-700 bg-white border border-slate-200 hover:bg-slate-50 rounded-lg cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset Tables</span>
          </button>
        </div>
      </div>

      {/* Mission Selector Tabs */}
      {mode === 'mission' && (
        <div className="flex items-center gap-2 overflow-x-auto pb-1">
          {SQL_CHALLENGES.map((item, idx) => {
            const isSolved =
              completedSqlIds.includes(item.id) || solvedInRun.includes(item.id);
            const active = idx === challengeIdx;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelectChallenge(idx)}
                className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-medium whitespace-nowrap shrink-0 border transition-colors cursor-pointer ${
                  active
                    ? 'bg-slate-900 text-white border-slate-900'
                    : isSolved
                      ? 'bg-emerald-50 text-emerald-900 border-emerald-200 hover:bg-emerald-100'
                      : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                }`}
              >
                <span className="font-mono font-semibold">0{idx + 1}</span>
                <span>{item.title}</span>
                {isSolved && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />}
              </button>
            );
          })}
        </div>
      )}

      {/* Main Split Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Live Schema Inspector */}
        <aside className="lg:col-span-4 bg-white border border-slate-200 rounded-2xl overflow-hidden">
          <div className="px-4 py-3 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
            <span className="inline-flex items-center gap-2 text-xs font-semibold text-slate-700">
              <Database className="w-4 h-4 text-blue-600" />
              <span>Polytechnic Database</span>
            </span>
            <span className="text-xs text-slate-500 tabular-nums">
              {tableNames.length} tables
            </span>
          </div>

          <div className="p-3 flex flex-wrap gap-1.5 border-b border-slate-200">
            {tableNames.map((tName) => (
              <button
                key={tName}
                type="button"
                onClick={() => {
                  soundFX.playClick();
                  setActiveTableName(tName);
                }}
                className={`px-2.5 py-1 text-xs font-mono font-semibold rounded-md cursor-pointer ${
                  activeTable?.name === tName
                    ? 'bg-blue-600 text-white'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                {tName}
              </button>
            ))}
          </div>

          {activeTable && (
            <div className="p-4 space-y-4">
              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-mono font-bold text-slate-900">
                    {activeTable.name}
                  </span>
                  <span className="text-slate-500 tabular-nums">
                    {activeTable.rows.length} rows
                  </span>
                </div>
                <div className="border border-slate-200 rounded-lg divide-y divide-slate-100">
                  {activeTable.columns.map((col) => {
                    const isPk = activeTable.primaryKey.includes(col.name);
                    const fk = activeTable.foreignKeys?.find(
                      (f) => f.column.toLowerCase() === col.name.toLowerCase()
                    );
                    return (
                      <div
                        key={col.name}
                        className="px-3 py-1.5 flex items-center justify-between text-xs font-mono"
                      >
                        <span className="text-slate-800 font-medium">
                          {col.name}{' '}
                          {isPk && <span className="text-blue-600 font-semibold">[PK]</span>}
                          {fk && (
                            <span className="text-amber-600 font-semibold">
                              [FK→{fk.referencesTable}]
                            </span>
                          )}
                        </span>
                        <span className="text-slate-400">{col.type}</span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Preview first rows */}
              <div className="space-y-1.5">
                <p className="text-xs font-medium text-slate-500 flex items-center gap-1.5">
                  <Table2 className="w-3.5 h-3.5" />
                  <span>Current Rows Preview</span>
                </p>
                <div className="overflow-x-auto border border-slate-200 rounded-lg">
                  {activeTable.rows.length === 0 ? (
                    <p className="p-3 text-xs text-slate-400 text-center">
                      Table is currently empty (0 rows)
                    </p>
                  ) : (
                    <table className="w-full text-left text-[11px] font-mono tabular-nums">
                      <thead className="bg-slate-50 text-slate-600">
                        <tr>
                          {activeTable.columns.map((c) => (
                            <th key={c.name} className="px-2.5 py-1.5 border-b border-slate-200 whitespace-nowrap">
                              {c.name}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100 text-slate-700">
                        {activeTable.rows.slice(0, 6).map((row, rIdx) => (
                          <tr key={rIdx}>
                            {activeTable.columns.map((c) => (
                              <td key={c.name} className="px-2.5 py-1.5 whitespace-nowrap">
                                {String(row[c.name] ?? 'NULL')}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  )}
                </div>
              </div>
            </div>
          )}
        </aside>

        {/* Right: Challenge Brief + SQL Forge Editor + Results */}
        <div className="lg:col-span-8 space-y-5">
          {mode === 'mission' ? (
            <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-mono font-semibold text-blue-700">
                  {challenge.category} · {challenge.clo}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    soundFX.playClick();
                    setShowHint(!showHint);
                  }}
                  className="inline-flex items-center gap-1 text-xs font-medium text-slate-600 hover:text-slate-900 cursor-pointer"
                >
                  <HelpCircle className="w-3.5 h-3.5" />
                  <span>{showHint ? 'Hide Hint' : 'Show Hint'}</span>
                </button>
              </div>
              <h2 className="font-display text-xl font-bold text-slate-900">
                {challenge.title}
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">{challenge.brief}</p>
              {showHint && (
                <pre className="bg-slate-50 border border-slate-200 rounded-lg p-3 text-xs font-mono text-slate-700 overflow-x-auto">
                  {challenge.hint}
                </pre>
              )}
            </div>
          ) : (
            <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-2">
              <p className="text-sm font-medium text-slate-800">
                Practice any DFC20283 SQL command: <code className="font-mono text-blue-700">SELECT</code>, <code className="font-mono text-blue-700">JOIN</code>, <code className="font-mono text-blue-700">GROUP BY</code>, <code className="font-mono text-blue-700">INSERT</code>, <code className="font-mono text-blue-700">UPDATE</code>, <code className="font-mono text-blue-700">DELETE</code>, <code className="font-mono text-blue-700">CREATE TABLE</code>, or <code className="font-mono text-blue-700">ALTER TABLE</code>.
              </p>
              <div className="flex flex-wrap gap-2 pt-1">
                {[
                  {
                    label: 'Sample JOIN',
                    sql: 'SELECT STUDENTS.Name, COURSES.CourseName, ENROLLMENTS.Grade\nFROM STUDENTS\nJOIN ENROLLMENTS ON STUDENTS.StudentID = ENROLLMENTS.StudentID;',
                  },
                  {
                    label: 'Sample GROUP BY',
                    sql: 'SELECT Programme, COUNT(*) AS Total, AVG(CGPA) AS AvgCGPA\nFROM STUDENTS\nGROUP BY Programme;',
                  },
                  {
                    label: 'Sample CREATE TABLE',
                    sql: 'CREATE TABLE PROJECTS (\n  ProjectID INT PRIMARY KEY,\n  Title VARCHAR(80),\n  SupervisorID VARCHAR(8)\n);',
                  },
                ].map((preset) => (
                  <button
                    key={preset.label}
                    type="button"
                    onClick={() => {
                      soundFX.playClick();
                      setSqlInput(preset.sql);
                    }}
                    className="px-3 py-1 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-md cursor-pointer"
                  >
                    {preset.label}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* SQL Console */}
          <div className="bg-slate-900 text-slate-100 rounded-2xl p-5 space-y-4">
            {mode === 'mission' && (
              <div className="space-y-1.5">
                <span className="text-xs text-slate-400 block">
                  Quick Token Chips (click to append)
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {challenge.tokenBank.map((token, idx) => (
                    <button
                      key={`${token}-${idx}`}
                      type="button"
                      onClick={() => handleAppendToken(token)}
                      className="px-2.5 py-1 text-xs font-mono bg-slate-800 hover:bg-slate-700 text-blue-300 border border-slate-700 rounded cursor-pointer"
                    >
                      {token}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <textarea
              value={sqlInput}
              onChange={(e) => setSqlInput(e.target.value)}
              onKeyDown={(e) => {
                if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
                  e.preventDefault();
                  handleRunSql();
                }
              }}
              rows={5}
              spellCheck={false}
              aria-label="SQL query editor"
              className="w-full bg-slate-950 border border-slate-800 rounded-xl p-4 font-mono text-sm text-emerald-300 focus:outline-none focus:border-blue-500 leading-relaxed"
            />

            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    soundFX.playClick();
                    setSqlInput('');
                  }}
                  className="px-3 py-2 text-xs font-medium text-slate-400 hover:text-white cursor-pointer"
                >
                  Clear Editor
                </button>
                <span className="text-xs text-slate-500 hidden sm:inline">
                  Ctrl/Cmd + Enter to execute
                </span>
              </div>

              <button
                type="button"
                onClick={handleRunSql}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-500 rounded-lg cursor-pointer"
              >
                <Play className="w-4 h-4" />
                <span>Run SQL</span>
              </button>
            </div>
          </div>

          {/* Challenge Feedback */}
          {mode === 'mission' && challengeStatus !== 'idle' && (
            <div
              className={`rounded-xl p-4 border flex items-start justify-between gap-4 ${
                challengeStatus === 'passed'
                  ? 'bg-emerald-50 border-emerald-200 text-emerald-950'
                  : 'bg-red-50 border-red-200 text-red-950'
              }`}
            >
              <div className="flex items-start gap-3">
                {challengeStatus === 'passed' ? (
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                ) : (
                  <XCircle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
                )}
                <div className="text-sm space-y-1">
                  <p className="font-semibold">
                    {challengeStatus === 'passed' ? 'Challenge Passed' : 'Check Query'}
                  </p>
                  <p className="leading-relaxed">{statusMessage}</p>
                </div>
              </div>

              {challengeStatus === 'passed' && (
                <button
                  type="button"
                  onClick={handleNextChallenge}
                  className="px-4 py-2 text-xs font-semibold text-white bg-slate-900 hover:bg-slate-800 rounded-lg whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {challengeIdx + 1 < SQL_CHALLENGES.length ? 'Next Challenge' : 'Finish Mission'}
                </button>
              )}
            </div>
          )}

          {/* Execution Output Grid */}
          {result && (
            <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden">
              <div className="px-5 py-3 bg-slate-50 border-b border-slate-200 flex items-center justify-between text-xs">
                <span
                  className={`font-semibold ${
                    result.success ? 'text-emerald-700' : 'text-red-600'
                  }`}
                >
                  {result.message}
                </span>
                {result.success && (
                  <span className="font-mono text-slate-500 tabular-nums">
                    {result.rows.length} row{result.rows.length === 1 ? '' : 's'}
                  </span>
                )}
              </div>

              {result.success && result.columns.length > 0 && (
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs font-mono tabular-nums">
                    <thead className="bg-slate-100 text-slate-700">
                      <tr>
                        {result.columns.map((col) => (
                          <th key={col} className="px-4 py-2.5 border-b border-slate-200 whitespace-nowrap">
                            {col}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200 text-slate-800">
                      {result.rows.length === 0 ? (
                        <tr>
                          <td
                            colSpan={result.columns.length}
                            className="px-4 py-4 text-center text-slate-400"
                          >
                            0 rows matched
                          </td>
                        </tr>
                      ) : (
                        result.rows.map((row, idx) => (
                          <tr key={idx}>
                            {result.columns.map((col) => (
                              <td key={col} className="px-4 py-2.5 whitespace-nowrap">
                                {String(row[col] ?? 'NULL')}
                              </td>
                            ))}
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
