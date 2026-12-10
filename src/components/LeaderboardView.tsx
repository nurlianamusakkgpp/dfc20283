import React, { useEffect, useState } from 'react';
import { ArrowLeft, Medal, ShieldCheck, Trophy } from 'lucide-react';
import { subscribeToLeaderboard } from '../services/firestoreService';
import { LeaderboardEntry, TOTAL_MAX_COURSE_POINTS } from '../types/game';
import { formatElapsedTime } from '../utils/scoring';
import { soundFX } from '../utils/sound';

interface LeaderboardViewProps {
  currentUid: string;
  onBack: () => void;
}

export const LeaderboardView: React.FC<LeaderboardViewProps> = ({
  currentUid,
  onBack,
}) => {
  const [entries, setEntries] = useState<LeaderboardEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    setLoading(true);
    const unsubscribe = subscribeToLeaderboard(
      (rows) => {
        setEntries(rows);
        setLoading(false);
        setErrorMsg(null);
      },
      (err) => {
        setErrorMsg(err.message);
        setLoading(false);
      }
    );
    return () => unsubscribe();
  }, []);

  const myRankIndex = entries.findIndex((e) => e.uid === currentUid);

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <button
          type="button"
          onClick={() => {
            soundFX.playClick();
            onBack();
          }}
          className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-slate-900 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Activities</span>
        </button>

        <span className="inline-flex items-center gap-1.5 text-xs text-slate-500">
          <ShieldCheck className="w-4 h-4 text-emerald-600" />
          <span>Nicknames, total points &amp; total time only</span>
        </span>
      </div>

      <div className="bg-slate-900 text-white rounded-2xl p-6 sm:p-8 flex flex-wrap items-center justify-between gap-6">
        <div className="space-y-1.5">
          <p className="text-xs font-mono text-amber-400">DFC20283 Live Class Ranking</p>
          <h1 className="font-display text-2xl sm:text-3xl font-bold">
            Course Leaderboard
          </h1>
          <p className="text-sm text-slate-300">
            Ranked by highest total points; students with tied points are ranked by lowest total time taken.
          </p>
        </div>

        <div className="flex items-center gap-4">
          {myRankIndex >= 0 && (
            <div className="bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-right">
              <p className="text-xs text-slate-400">Your Total Time</p>
              <p className="font-mono text-xl font-bold text-slate-100 tabular-nums">
                {entries[myRankIndex].totalTimeSeconds > 0
                  ? formatElapsedTime(entries[myRankIndex].totalTimeSeconds)
                  : '—'}
              </p>
            </div>
          )}
          <div className="bg-slate-800 border border-slate-700 rounded-xl px-5 py-3 text-right">
            <p className="text-xs text-slate-400">Your Current Rank</p>
            <p className="font-mono text-2xl font-bold text-amber-400 tabular-nums">
              {myRankIndex >= 0 ? `#${myRankIndex + 1}` : '-'}
            </p>
          </div>
        </div>
      </div>

      <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden">
        {loading ? (
          <div className="p-10 text-center text-sm text-slate-500">
            Loading live class rankings…
          </div>
        ) : errorMsg ? (
          <div className="p-8 text-center text-sm text-red-600">{errorMsg}</div>
        ) : entries.length === 0 ? (
          <div className="p-10 text-center space-y-2">
            <Trophy className="w-8 h-8 text-slate-300 mx-auto" />
            <p className="text-sm font-medium text-slate-700">No scores recorded yet</p>
            <p className="text-xs text-slate-500">
              Complete any subtopic activity to place your nickname on the leaderboard.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-600">
                <tr>
                  <th className="px-5 py-3.5 w-20">Rank</th>
                  <th className="px-5 py-3.5">Nickname</th>
                  <th className="px-5 py-3.5 text-right">Subtopics</th>
                  <th className="px-5 py-3.5 text-right">Total Time</th>
                  <th className="px-5 py-3.5 text-right">Total Points</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 tabular-nums">
                {entries.map((entry, idx) => {
                  const isMe = entry.uid === currentUid;
                  const rank = idx + 1;
                  return (
                    <tr
                      key={entry.uid}
                      className={isMe ? 'bg-blue-50/70 font-semibold' : 'hover:bg-slate-50'}
                    >
                      <td className="px-5 py-3.5 font-mono text-slate-700">
                        <span className="inline-flex items-center gap-1.5">
                          {rank <= 3 && (
                            <Medal
                              className={`w-4 h-4 ${
                                rank === 1
                                  ? 'text-amber-500'
                                  : rank === 2
                                    ? 'text-slate-400'
                                    : 'text-amber-700'
                              }`}
                            />
                          )}
                          #{rank}
                        </span>
                      </td>
                      <td className="px-5 py-3.5 text-slate-900">
                        {entry.nickname}{' '}
                        {isMe && (
                          <span className="ml-2 text-xs font-mono text-blue-700">(You)</span>
                        )}
                      </td>
                      <td className="px-5 py-3.5 text-right font-mono text-slate-600">
                        {entry.subtopicsCompleted} / 12
                      </td>
                      <td className="px-5 py-3.5 text-right font-mono text-slate-700">
                        {entry.totalTimeSeconds > 0
                          ? formatElapsedTime(entry.totalTimeSeconds)
                          : '—'}
                      </td>
                      <td className="px-5 py-3.5 text-right font-mono font-bold text-slate-900">
                        {entry.totalPoints}{' '}
                        <span className="text-xs font-normal text-slate-400">
                          / {TOTAL_MAX_COURSE_POINTS}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};
