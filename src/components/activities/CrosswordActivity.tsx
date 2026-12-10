import React, { useMemo, useRef, useState } from 'react';
import { ArrowLeft, CheckCircle2, Clock, Grid3X3, RotateCcw, Star, Table2, XCircle, Zap } from 'lucide-react';
import { SUBTOPIC_ACTIVITIES } from '../../data/dfc20283Data';
import { CrosswordClue, CrosswordPuzzleConfig } from '../../types/game';
import { ActivityScoreBreakdown, computeActivityScore, formatElapsedTime, useActivityTimer } from '../../utils/scoring';
import { soundFX } from '../../utils/sound';
import { computeStars } from '../../utils/storage';

interface CrosswordActivityProps {
  config: CrosswordPuzzleConfig;
  onComplete: (pointsEarned: number) => void;
  onExit: () => void;
}

interface CellMeta {
  row: number;
  col: number;
  solution: string;
  clueIds: string[];
  startNumbers: number[];
}

export const CrosswordActivity: React.FC<CrosswordActivityProps> = ({
  config,
  onComplete,
  onExit,
}) => {
  const [entries, setEntries] = useState<Record<string, string>>({});
  const [selectedCell, setSelectedCell] = useState<{ row: number; col: number }>(() => ({
    row: config.clues[0].row,
    col: config.clues[0].col,
  }));
  const [direction, setDirection] = useState<'across' | 'down'>(config.clues[0].direction);
  const [submitted, setSubmitted] = useState(false);
  const [showSummary, setShowSummary] = useState(false);
  const [finalScore, setFinalScore] = useState<ActivityScoreBreakdown | null>(null);
  const inputRefs = useRef<Record<string, HTMLInputElement | null>>({});
  const wasSelectedBeforeClickRef = useRef(false);
  const { elapsedSeconds, getElapsedSeconds, resetTimer } = useActivityTimer(submitted);
  const estimatedMinutes = SUBTOPIC_ACTIVITIES[config.subtopicKey]?.estimatedMinutes || 6;

  const gridMap = useMemo(() => {
    const map: Record<string, CellMeta> = {};
    for (const clue of config.clues) {
      for (let i = 0; i < clue.answer.length; i++) {
        const r = clue.direction === 'across' ? clue.row : clue.row + i;
        const c = clue.direction === 'across' ? clue.col + i : clue.col;
        const key = `${r}-${c}`;
        if (!map[key]) {
          map[key] = {
            row: r,
            col: c,
            solution: clue.answer[i].toUpperCase(),
            clueIds: [clue.id],
            startNumbers: i === 0 ? [clue.number] : [],
          };
        } else {
          map[key].clueIds.push(clue.id);
          if (i === 0 && !map[key].startNumbers.includes(clue.number)) {
            map[key].startNumbers.push(clue.number);
          }
        }
      }
    }
    return map;
  }, [config]);

  const activeClue: CrosswordClue | undefined = useMemo(() => {
    const cell = gridMap[`${selectedCell.row}-${selectedCell.col}`];
    if (!cell) return config.clues[0];
    const matchingDir = config.clues.find(
      (c) => cell.clueIds.includes(c.id) && c.direction === direction
    );
    return matchingDir || config.clues.find((c) => cell.clueIds.includes(c.id));
  }, [config.clues, direction, gridMap, selectedCell]);

  const activeWordKeys = useMemo(() => {
    const set = new Set<string>();
    if (!activeClue) return set;
    for (let i = 0; i < activeClue.answer.length; i++) {
      const r = activeClue.direction === 'across' ? activeClue.row : activeClue.row + i;
      const c = activeClue.direction === 'across' ? activeClue.col + i : activeClue.col;
      set.add(`${r}-${c}`);
    }
    return set;
  }, [activeClue]);

  const isClueSolved = (clue: CrosswordClue): boolean => {
    for (let i = 0; i < clue.answer.length; i++) {
      const r = clue.direction === 'across' ? clue.row : clue.row + i;
      const c = clue.direction === 'across' ? clue.col + i : clue.col;
      if ((entries[`${r}-${c}`] || '') !== clue.answer[i].toUpperCase()) {
        return false;
      }
    }
    return true;
  };

  const solvedClueCount = useMemo(
    () => config.clues.filter((c) => isClueSolved(c)).length,
    [config.clues, entries]
  );

  const earnedPoints = Math.min(100, Math.round((solvedClueCount / config.clues.length) * 100));

  const syncDirectionForCell = (r: number, c: number) => {
    const meta = gridMap[`${r}-${c}`];
    if (!meta) return;
    const hasAcross = config.clues.some((cl) => meta.clueIds.includes(cl.id) && cl.direction === 'across');
    const hasDown = config.clues.some((cl) => meta.clueIds.includes(cl.id) && cl.direction === 'down');
    if (hasAcross && !hasDown) {
      setDirection('across');
    } else if (hasDown && !hasAcross) {
      setDirection('down');
    }
  };

  const focusCell = (r: number, c: number) => {
    setSelectedCell({ row: r, col: c });
    const el = inputRefs.current[`${r}-${c}`];
    if (el) el.focus();
  };

  const handleCellClick = (r: number, c: number) => {
    const meta = gridMap[`${r}-${c}`];
    if (!meta) return;
    soundFX.playClick();
    const hasAcross = config.clues.some((cl) => meta.clueIds.includes(cl.id) && cl.direction === 'across');
    const hasDown = config.clues.some((cl) => meta.clueIds.includes(cl.id) && cl.direction === 'down');
    if (wasSelectedBeforeClickRef.current && hasAcross && hasDown) {
      setDirection((prev) => (prev === 'across' ? 'down' : 'across'));
    } else if (hasAcross && !hasDown) {
      setDirection('across');
    } else if (hasDown && !hasAcross) {
      setDirection('down');
    }
    wasSelectedBeforeClickRef.current = true;
    focusCell(r, c);
  };

  const moveStep = (r: number, c: number, dr: number, dc: number) => {
    const nr = r + dr;
    const nc = c + dc;
    if (gridMap[`${nr}-${nc}`]) {
      focusCell(nr, nc);
    }
  };

  const handleLetterChange = (r: number, c: number, raw: string) => {
    if (submitted) return;
    const clean = raw.replace(/[^a-zA-Z]/g, '').slice(-1).toUpperCase();
    const key = `${r}-${c}`;
    setEntries((prev) => ({ ...prev, [key]: clean }));
    if (clean) {
      const moveDir = activeClue?.direction || direction;
      if (moveDir === 'across') moveStep(r, c, 0, 1);
      else moveStep(r, c, 1, 0);
    }
  };

  const handleKeyDown = (r: number, c: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    const moveDir = activeClue?.direction || direction;
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      moveStep(r, c, 0, 1);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      moveStep(r, c, 0, -1);
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      moveStep(r, c, 1, 0);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      moveStep(r, c, -1, 0);
    } else if (e.key === 'Backspace' && !entries[`${r}-${c}`]) {
      e.preventDefault();
      if (moveDir === 'across') moveStep(r, c, 0, -1);
      else moveStep(r, c, -1, 0);
    }
  };

  const handleSelectClue = (clue: CrosswordClue) => {
    soundFX.playClick();
    setDirection(clue.direction);
    focusCell(clue.row, clue.col);
  };

  const handleCheckPuzzle = () => {
    const accuracyPts = earnedPoints;
    const elapsed = getElapsedSeconds();
    const breakdown = computeActivityScore(accuracyPts, elapsed, estimatedMinutes);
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
    setEntries({});
    setSubmitted(false);
    setShowSummary(false);
    setFinalScore(null);
    resetTimer();
    setDirection(config.clues[0].direction);
    focusCell(config.clues[0].row, config.clues[0].col);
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
            <p className="text-xs font-medium text-slate-500">
              Subtopic {config.code} Recorded
            </p>
            <h2 className="font-display text-3xl font-bold text-slate-900">{config.title}</h2>
            <p className="text-slate-600 text-sm">
              You solved {solvedClueCount} out of {config.clues.length} crossword clues in{' '}
              <strong className="font-mono text-slate-900">{formatElapsedTime(displayScore.elapsedSeconds)}</strong>{' '}
              and earned {displayScore.totalPoints} assessment points.
            </p>
          </div>
          <div className="grid grid-cols-3 gap-3 bg-slate-50 border border-slate-200 rounded-xl p-4">
            <div>
              <p className="text-xs text-slate-500">Accuracy ({solvedClueCount}/{config.clues.length})</p>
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
              <span>Retry Crossword</span>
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

  const acrossClues = config.clues.filter((c) => c.direction === 'across').sort((a, b) => a.number - b.number);
  const downClues = config.clues.filter((c) => c.direction === 'down').sort((a, b) => a.number - b.number);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-6">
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
            Subtopic <strong className="font-mono text-slate-900">{config.code}</strong>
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
            <Grid3X3 className="w-4 h-4" />
            <span>{config.subtitle}</span>
          </div>
          <span className="inline-flex items-center gap-1 text-xs font-mono text-amber-700">
            <Zap className="w-3.5 h-3.5" />
            <span>Up to +25 speed bonus</span>
          </span>
        </div>
        <h1 className="font-display text-2xl font-bold text-slate-900">{config.title}</h1>
        <p className="text-sm text-slate-600">{config.instructions}</p>
      </div>

      {submitted && (
        <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-5 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <CheckCircle2 className="w-6 h-6 text-emerald-600 shrink-0" />
            <div>
              <p className="font-semibold text-emerald-950 text-sm">
                Crossword Graded in {formatElapsedTime(displayScore.elapsedSeconds)}: {displayScore.accuracyPoints}/100 + {displayScore.speedBonus} speed bonus = {displayScore.totalPoints}/125 pts saved
              </p>
              <p className="text-xs text-emerald-800">
                Review each letter cell below or view the full summary.
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleRestart}
              className="px-4 py-2 text-xs font-semibold text-slate-700 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 cursor-pointer"
            >
              Reset Grid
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

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
        {/* Left: Crossword Grid */}
        <div className="xl:col-span-7 bg-slate-900 border border-slate-800 rounded-2xl p-4 sm:p-6 space-y-4">
          {activeClue && (
            <div className="bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-sm text-slate-100 flex items-start justify-between gap-4">
              <div>
                <span className="font-mono text-xs font-bold text-blue-400 uppercase">
                  {activeClue.number} {activeClue.direction} ({activeClue.answer.length} letters)
                </span>
                <p className="mt-0.5 text-slate-200">{activeClue.clue}</p>
              </div>
              <span className="font-mono text-xs text-slate-400 shrink-0">
                {direction.toUpperCase()}
              </span>
            </div>
          )}

          <div className="overflow-x-auto pb-1">
            <div
              className="grid gap-1 mx-auto"
              style={{
                gridTemplateColumns: `repeat(${config.cols}, minmax(28px, 38px))`,
                width: 'fit-content',
              }}
            >
              {Array.from({ length: config.rows }).map((_, r) =>
                Array.from({ length: config.cols }).map((__, c) => {
                  const key = `${r}-${c}`;
                  const meta = gridMap[key];
                  if (!meta) {
                    return <div key={key} className="w-8 h-8 sm:w-9 sm:h-9" aria-hidden="true" />;
                  }

                  const val = entries[key] || '';
                  const isFocused = selectedCell.row === r && selectedCell.col === c;
                  const isInWord = activeWordKeys.has(key);
                  const isCorrectCell = submitted && val === meta.solution;
                  const isWrongCell = submitted && val !== meta.solution;

                  return (
                    <div
                      key={key}
                      onMouseDown={() => {
                        wasSelectedBeforeClickRef.current =
                          selectedCell.row === r && selectedCell.col === c;
                      }}
                      onClick={() => handleCellClick(r, c)}
                      className={`relative w-8 h-8 sm:w-9 sm:h-9 rounded border transition-colors ${
                        isCorrectCell
                          ? 'bg-emerald-100 border-emerald-500 text-emerald-950'
                          : isWrongCell
                            ? 'bg-red-100 border-red-500 text-red-950'
                            : isFocused
                              ? 'bg-amber-200 border-amber-400 ring-2 ring-amber-300 text-slate-950'
                              : isInWord
                                ? 'bg-cyan-100 border-cyan-300 text-slate-950'
                                : 'bg-white border-slate-300 text-slate-900'
                      }`}
                    >
                      {meta.startNumbers.length > 0 && (
                        <span className="absolute top-0.5 left-1 text-[9px] font-mono font-bold text-slate-500 leading-none pointer-events-none">
                          {meta.startNumbers.join('/')}
                        </span>
                      )}
                      <input
                        ref={(el) => {
                          inputRefs.current[key] = el;
                        }}
                        type="text"
                        inputMode="text"
                        maxLength={2}
                        readOnly={submitted}
                        value={val}
                        onFocus={() => {
                          setSelectedCell({ row: r, col: c });
                          syncDirectionForCell(r, c);
                        }}
                        onChange={(e) => handleLetterChange(r, c, e.target.value)}
                        onKeyDown={(e) => handleKeyDown(r, c, e)}
                        aria-label={`Row ${r + 1} Column ${c + 1}`}
                        className="w-full h-full bg-transparent text-center font-mono text-sm sm:text-base font-bold uppercase focus:outline-none pt-1 cursor-pointer"
                      />
                    </div>
                  );
                })
              )}
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-800">
            <button
              type="button"
              onClick={handleRestart}
              className="px-4 py-2 text-xs font-medium text-slate-300 hover:text-white cursor-pointer"
            >
              Clear Grid
            </button>
            {!submitted ? (
              <button
                type="button"
                onClick={handleCheckPuzzle}
                className="px-6 py-2.5 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-500 rounded-lg cursor-pointer"
              >
                Check Crossword
              </button>
            ) : (
              <button
                type="button"
                onClick={() => setShowSummary(true)}
                className="px-6 py-2.5 text-sm font-semibold text-slate-900 bg-white hover:bg-slate-100 rounded-lg cursor-pointer"
              >
                Finish Activity
              </button>
            )}
          </div>
        </div>

        {/* Right: Reference Figure 1 + Clues */}
        <div className="xl:col-span-5 space-y-5">
          {config.exhibitTable && (
            <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden">
              <div className="px-4 py-3 bg-slate-50 border-b border-slate-200 flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-2 text-xs font-semibold text-slate-800">
                  <Table2 className="w-4 h-4 text-blue-600" />
                  <span>{config.exhibitTable.title}</span>
                </span>
                {config.exhibitTable.caption && (
                  <span className="text-[11px] font-mono text-slate-500">
                    {config.exhibitTable.caption}
                  </span>
                )}
              </div>
              <div className="overflow-x-auto max-h-60">
                <table className="w-full text-left text-[11px] font-mono tabular-nums">
                  <thead className="bg-slate-100 text-slate-700 sticky top-0">
                    <tr>
                      {config.exhibitTable.columns.map((col) => (
                        <th key={col} className="px-2.5 py-1.5 border-b border-slate-200 whitespace-nowrap">
                          {col}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-slate-700">
                    {config.exhibitTable.rows.map((row, idx) => (
                      <tr key={idx}>
                        {row.map((cell, cIdx) => (
                          <td key={cIdx} className="px-2.5 py-1.5 whitespace-nowrap">
                            {String(cell)}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-5">
            <div className="space-y-2.5">
              <h2 className="font-display text-sm font-bold text-slate-900 uppercase tracking-wide">
                Across
              </h2>
              <div className="space-y-1.5">
                {acrossClues.map((clue) => {
                  const solved = isClueSolved(clue);
                  const isActive = activeClue?.id === clue.id;
                  return (
                    <button
                      key={clue.id}
                      type="button"
                      onClick={() => handleSelectClue(clue)}
                      className={`w-full text-left px-3 py-2 rounded-lg text-xs border transition-colors cursor-pointer ${
                        submitted
                          ? solved
                            ? 'bg-emerald-50 border-emerald-200 text-emerald-950'
                            : 'bg-red-50 border-red-200 text-red-950'
                          : isActive
                            ? 'bg-blue-50 border-blue-400 text-blue-950'
                            : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <span>
                          <strong className="font-mono">{clue.number}.</strong> {clue.clue}{' '}
                          <span className="font-mono text-slate-400">({clue.answer.length})</span>
                        </span>
                        {submitted &&
                          (solved ? (
                            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                          ) : (
                            <XCircle className="w-4 h-4 text-red-600 shrink-0" />
                          ))}
                      </div>
                      {submitted && !solved && (
                        <p className="mt-1 font-mono text-[11px] font-semibold text-red-700">
                          Answer: {clue.answer}
                        </p>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="space-y-2.5">
              <h2 className="font-display text-sm font-bold text-slate-900 uppercase tracking-wide">
                Down
              </h2>
              <div className="space-y-1.5">
                {downClues.map((clue) => {
                  const solved = isClueSolved(clue);
                  const isActive = activeClue?.id === clue.id;
                  return (
                    <button
                      key={clue.id}
                      type="button"
                      onClick={() => handleSelectClue(clue)}
                      className={`w-full text-left px-3 py-2 rounded-lg text-xs border transition-colors cursor-pointer ${
                        submitted
                          ? solved
                            ? 'bg-emerald-50 border-emerald-200 text-emerald-950'
                            : 'bg-red-50 border-red-200 text-red-950'
                          : isActive
                            ? 'bg-blue-50 border-blue-400 text-blue-950'
                            : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <span>
                          <strong className="font-mono">{clue.number}.</strong> {clue.clue}{' '}
                          <span className="font-mono text-slate-400">({clue.answer.length})</span>
                        </span>
                        {submitted &&
                          (solved ? (
                            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                          ) : (
                            <XCircle className="w-4 h-4 text-red-600 shrink-0" />
                          ))}
                      </div>
                      {submitted && !solved && (
                        <p className="mt-1 font-mono text-[11px] font-semibold text-red-700">
                          Answer: {clue.answer}
                        </p>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
