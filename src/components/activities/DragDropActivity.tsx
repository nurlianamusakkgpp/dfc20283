import React, { useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  Clock,
  GripVertical,
  Layers,
  RotateCcw,
  Star,
  XCircle,
  Zap,
} from 'lucide-react';
import { SUBTOPIC_ACTIVITIES } from '../../data/dfc20283Data';
import { DragDropDeck } from '../../types/game';
import { ActivityScoreBreakdown, computeActivityScore, formatElapsedTime, useActivityTimer } from '../../utils/scoring';
import { soundFX } from '../../utils/sound';
import { computeStars } from '../../utils/storage';

interface DragDropActivityProps {
  deck: DragDropDeck;
  onComplete: (pointsEarned: number) => void;
  onExit: () => void;
}

export const DragDropActivity: React.FC<DragDropActivityProps> = ({
  deck,
  onComplete,
  onExit,
}) => {
  const [placements, setPlacements] = useState<Record<string, string>>({});
  const [selectedItemId, setSelectedItemId] = useState<string | null>(null);
  const [draggedItemId, setDraggedItemId] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [showSummary, setShowSummary] = useState(false);
  const [finalScore, setFinalScore] = useState<ActivityScoreBreakdown | null>(null);
  const { elapsedSeconds, getElapsedSeconds, resetTimer } = useActivityTimer(submitted);
  const estimatedMinutes = SUBTOPIC_ACTIVITIES[deck.subtopicKey]?.estimatedMinutes || 6;

  const unplacedItems = deck.items.filter((item) => !placements[item.id]);
  const placedCount = Object.keys(placements).length;
  const correctCount = deck.items.filter(
    (item) => placements[item.id] === item.correctBucketId
  ).length;
  const earnedPoints = Math.min(100, Math.round((correctCount / deck.items.length) * 100));

  const assignToBucket = (itemId: string, bucketId: string) => {
    if (submitted) return;
    soundFX.playClick();
    setPlacements((prev) => ({ ...prev, [itemId]: bucketId }));
    setSelectedItemId(null);
    setDraggedItemId(null);
  };

  const unassignItem = (itemId: string) => {
    if (submitted) return;
    soundFX.playClick();
    setPlacements((prev) => {
      const next = { ...prev };
      delete next[itemId];
      return next;
    });
  };

  const handleSubmit = () => {
    if (placedCount < deck.items.length || submitted) return;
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
    setPlacements({});
    setSelectedItemId(null);
    setDraggedItemId(null);
    setSubmitted(false);
    setShowSummary(false);
    setFinalScore(null);
    resetTimer();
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
              Subtopic {deck.code} Recorded
            </p>
            <h2 className="font-display text-3xl font-bold text-slate-900">{deck.title}</h2>
            <p className="text-slate-600 text-sm">
              You sorted {correctCount} out of {deck.items.length} cards in{' '}
              <strong className="font-mono text-slate-900">{formatElapsedTime(displayScore.elapsedSeconds)}</strong>{' '}
              and earned {displayScore.totalPoints} assessment points.
            </p>
          </div>
          <div className="grid grid-cols-3 gap-3 bg-slate-50 border border-slate-200 rounded-xl p-4">
            <div>
              <p className="text-xs text-slate-500">Accuracy ({correctCount}/{deck.items.length})</p>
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
              <span>Retry Sorting</span>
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
            Sorted <strong className="font-mono text-slate-900">{placedCount}/{deck.items.length}</strong>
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
            <Layers className="w-4 h-4" />
            <span>{deck.subtitle}</span>
          </div>
          <span className="inline-flex items-center gap-1 text-xs font-mono text-amber-700">
            <Zap className="w-3.5 h-3.5" />
            <span>Up to +25 speed bonus</span>
          </span>
        </div>
        <h1 className="font-display text-2xl font-bold text-slate-900">{deck.title}</h1>
        <p className="text-sm text-slate-600">{deck.instructions}</p>
      </div>

      {submitted && (
        <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-5 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <CheckCircle2 className="w-6 h-6 text-emerald-600 shrink-0" />
            <div>
              <p className="font-semibold text-emerald-950 text-sm">
                Sorting Graded in {formatElapsedTime(displayScore.elapsedSeconds)}: {displayScore.accuracyPoints}/100 + {displayScore.speedBonus} speed bonus = {displayScore.totalPoints}/125 pts saved
              </p>
              <p className="text-xs text-emerald-800">
                Inspect each bucket below for concept explanations, then view your score card.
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

      {/* Unplaced Concept Deck */}
      {!submitted && (
        <div className="bg-slate-900 text-slate-100 rounded-2xl p-5 space-y-3">
          <div className="flex items-center justify-between gap-2 text-xs text-slate-400">
            <span>
              Concept Cards Remaining ({unplacedItems.length})
              {selectedItemId && ' · Click any category bucket below to place selected card'}
            </span>
            <button
              type="button"
              onClick={handleRestart}
              className="text-slate-300 hover:text-white cursor-pointer"
            >
              Reset Cards
            </button>
          </div>

          {unplacedItems.length === 0 ? (
            <p className="text-sm text-emerald-300 py-2">
              All cards placed! Click “Check All Placements” below to grade your sorting.
            </p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {unplacedItems.map((item) => {
                const isSelected = selectedItemId === item.id;
                return (
                  <div
                    key={item.id}
                    draggable
                    onDragStart={() => setDraggedItemId(item.id)}
                    onDragEnd={() => setDraggedItemId(null)}
                    onClick={() => {
                      soundFX.playClick();
                      setSelectedItemId((prev) => (prev === item.id ? null : item.id));
                    }}
                    className={`rounded-xl p-3.5 border text-left transition-all cursor-grab active:cursor-grabbing flex items-start gap-3 ${
                      isSelected
                        ? 'bg-blue-600/20 border-blue-400 ring-2 ring-blue-400/40'
                        : 'bg-slate-800 border-slate-700 hover:border-slate-500'
                    }`}
                  >
                    <GripVertical className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
                    <div>
                      <p className="text-sm font-semibold text-white leading-snug">{item.text}</p>
                      {item.detail && (
                        <p className="text-xs text-slate-400 mt-1">{item.detail}</p>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* Category Buckets */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {deck.buckets.map((bucket) => {
          const bucketItems = deck.items.filter((i) => placements[i.id] === bucket.id);
          return (
            <div
              key={bucket.id}
              onDragOver={(e) => e.preventDefault()}
              onDrop={(e) => {
                e.preventDefault();
                if (draggedItemId) assignToBucket(draggedItemId, bucket.id);
              }}
              onClick={() => {
                if (selectedItemId) assignToBucket(selectedItemId, bucket.id);
              }}
              className={`bg-white border-2 rounded-2xl p-5 space-y-3 min-h-[210px] transition-colors ${
                selectedItemId || draggedItemId
                  ? 'border-blue-300 hover:border-blue-500 cursor-pointer'
                  : 'border-slate-200'
              }`}
            >
              <div className="border-b border-slate-100 pb-3">
                <div className="flex items-center justify-between gap-2">
                  <h2 className="font-display text-base font-bold text-slate-900">
                    {bucket.label}
                  </h2>
                  <span className="font-mono text-xs text-slate-500 tabular-nums">
                    {bucketItems.length} cards
                  </span>
                </div>
                <p className="text-xs text-slate-500 mt-0.5">{bucket.hint}</p>
              </div>

              {bucketItems.length === 0 ? (
                <div className="py-8 text-center text-xs text-slate-400 border border-dashed border-slate-200 rounded-xl">
                  Drop concept cards here
                </div>
              ) : (
                <div className="space-y-2.5">
                  {bucketItems.map((item) => {
                    const isRight = item.correctBucketId === bucket.id;
                    const expectedBucket = deck.buckets.find((b) => b.id === item.correctBucketId);
                    return (
                      <div
                        key={item.id}
                        onClick={(e) => {
                          e.stopPropagation();
                          if (!submitted) unassignItem(item.id);
                        }}
                        className={`rounded-xl p-3 border text-xs space-y-1.5 ${
                          submitted
                            ? isRight
                              ? 'bg-emerald-50 border-emerald-200 text-emerald-950'
                              : 'bg-red-50 border-red-200 text-red-950'
                            : 'bg-slate-50 border-slate-200 text-slate-800 hover:bg-slate-100 cursor-pointer'
                        }`}
                      >
                        <div className="flex items-start justify-between gap-2">
                          <span className="font-semibold text-sm leading-snug">{item.text}</span>
                          {submitted ? (
                            isRight ? (
                              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                            ) : (
                              <XCircle className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
                            )
                          ) : (
                            <span className="text-[11px] text-slate-400 shrink-0">Remove</span>
                          )}
                        </div>
                        {submitted && (
                          <div className="space-y-0.5 opacity-90">
                            {!isRight && expectedBucket && (
                              <p className="font-semibold text-red-700">
                                Correct Bucket: {expectedBucket.label}
                              </p>
                            )}
                            <p className="leading-relaxed">{item.explanation}</p>
                          </div>
                        )}
                      </div>
                    );
                  })}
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
            disabled={placedCount < deck.items.length}
            onClick={handleSubmit}
            className="px-6 py-2.5 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 disabled:opacity-40 disabled:cursor-not-allowed rounded-lg cursor-pointer"
          >
            Check All Placements ({placedCount}/{deck.items.length})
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
