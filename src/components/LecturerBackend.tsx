import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  Download,
  RefreshCw,
  Search,
  Shield,
  Trash2,
  Users,
} from 'lucide-react';
import { SUBTOPIC_LIST } from '../data/dfc20283Data';
import {
  compareLeaderboardRank,
  countCompletedSubtopics,
  deleteStudentAssessmentEntry,
  fetchAllStudentRecordsForLecturer,
} from '../services/firestoreService';
import {
  StudentRecord,
  TOTAL_MAX_COURSE_POINTS,
} from '../types/game';
import { formatElapsedTime } from '../utils/scoring';
import { soundFX } from '../utils/sound';

interface LecturerBackendProps {
  onBack: () => void;
}

export const LecturerBackend: React.FC<LecturerBackendProps> = ({ onBack }) => {
  const [records, setRecords] = useState<StudentRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<'total' | 'time' | 'reg'>('total');
  const [confirmDeleteUid, setConfirmDeleteUid] = useState<string | null>(null);

  const loadRecords = async () => {
    setLoading(true);
    setErrorMsg(null);
    try {
      const list = await fetchAllStudentRecordsForLecturer();
      setRecords(list);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Unable to fetch student records.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void loadRecords();
  }, []);

  const filteredRecords = records
    .filter((r) => {
      const q = searchQuery.trim().toLowerCase();
      if (!q) return true;
      return (
        r.registrationNumber.toLowerCase().includes(q) ||
        r.nickname.toLowerCase().includes(q)
      );
    })
    .sort((a, b) => {
      if (sortBy === 'reg') {
        return a.registrationNumber.localeCompare(b.registrationNumber);
      }
      if (sortBy === 'time') {
        const timeA = a.totalTimeSeconds > 0 ? a.totalTimeSeconds : Number.MAX_SAFE_INTEGER;
        const timeB = b.totalTimeSeconds > 0 ? b.totalTimeSeconds : Number.MAX_SAFE_INTEGER;
        if (timeA !== timeB) return timeA - timeB;
        return b.totalPoints - a.totalPoints;
      }
      return compareLeaderboardRank(
        {
          totalPoints: a.totalPoints,
          totalTimeSeconds: a.totalTimeSeconds,
          subtopicsCompleted: countCompletedSubtopics(a.subtopicScores),
          nickname: a.nickname,
        },
        {
          totalPoints: b.totalPoints,
          totalTimeSeconds: b.totalTimeSeconds,
          subtopicsCompleted: countCompletedSubtopics(b.subtopicScores),
          nickname: b.nickname,
        }
      );
    });

  const avgPoints =
    records.length > 0
      ? Math.round(records.reduce((s, r) => s + r.totalPoints, 0) / records.length)
      : 0;

  const timedRecords = records.filter((r) => r.totalTimeSeconds > 0);
  const avgTimeSeconds =
    timedRecords.length > 0
      ? Math.round(
          timedRecords.reduce((s, r) => s + r.totalTimeSeconds, 0) / timedRecords.length
        )
      : 0;

  const avgPct = Math.round((avgPoints / TOTAL_MAX_COURSE_POINTS) * 100);

  const handleExportCsv = () => {
    soundFX.playClick();
    const headers = [
      'RegistrationNumber',
      'Nickname',
      'Email',
      ...SUBTOPIC_LIST.map(
        (s) => `${s.code}_${s.shortLabel.replace(/[^A-Za-z0-9]/g, '')}_${s.maxPoints}`
      ),
      ...SUBTOPIC_LIST.map(
        (s) => `${s.code}_${s.shortLabel.replace(/[^A-Za-z0-9]/g, '')}_TimeSec`
      ),
      `TotalPoints_${TOTAL_MAX_COURSE_POINTS}`,
      'TotalTimeSeconds',
      'TotalTime',
      'Percentage',
    ];
    const escapeCsv = (val: string | number) => {
      const str = String(val).replace(/"/g, '""');
      return `"${str}"`;
    };
    const rows = filteredRecords.map((r) => {
      const pct = Math.round((r.totalPoints / TOTAL_MAX_COURSE_POINTS) * 100);
      return [
        r.registrationNumber,
        r.nickname,
        r.email,
        ...SUBTOPIC_LIST.map((s) => r.subtopicScores[s.key] || 0),
        ...SUBTOPIC_LIST.map((s) => r.subtopicTimes?.[s.key] || 0),
        r.totalPoints,
        r.totalTimeSeconds || 0,
        r.totalTimeSeconds > 0 ? formatElapsedTime(r.totalTimeSeconds) : '00:00',
        `${pct}%`,
      ]
        .map(escapeCsv)
        .join(',');
    });

    const csv = [headers.join(','), ...rows].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `DFC20283_Assessment_${new Date().toISOString().slice(0, 10)}.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handleDelete = async (uid: string) => {
    try {
      await deleteStudentAssessmentEntry(uid);
      setRecords((prev) => prev.filter((r) => r.uid !== uid));
      setConfirmDeleteUid(null);
      soundFX.playClick();
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Delete failed.');
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-6">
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

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => void loadRecords()}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-slate-700 bg-white border border-slate-200 hover:bg-slate-50 rounded-lg cursor-pointer"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Refresh Roster</span>
          </button>
          <button
            type="button"
            disabled={filteredRecords.length === 0}
            onClick={handleExportCsv}
            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-slate-900 hover:bg-blue-600 disabled:opacity-40 rounded-lg cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Export CSV</span>
          </button>
        </div>
      </div>

      {/* Lecturer Header & KPI Strip */}
      <div className="bg-slate-900 text-white rounded-2xl p-6 sm:p-8 space-y-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-1">
            <p className="text-xs font-mono text-emerald-400 inline-flex items-center gap-1.5">
              <Shield className="w-3.5 h-3.5" />
              <span>Lecturer-Only Backend · End-of-Class Assessment</span>
            </p>
            <h1 className="font-display text-2xl sm:text-3xl font-bold">
              DFC20283 Subtopic Scoreboard
            </h1>
            <p className="text-sm text-slate-300">
              View student registration numbers, itemized subtopic scores (100 pts max per subtopic · 1,200 pts total), and separate total completion times. Ties in total points rank by lowest total time.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-6 tabular-nums">
            <div>
              <p className="text-xs text-slate-400">Students</p>
              <p className="font-mono text-2xl font-bold text-white inline-flex items-center gap-1.5">
                <Users className="w-5 h-5 text-blue-400" />
                {records.length}
              </p>
            </div>
            <div>
              <p className="text-xs text-slate-400">Class Avg Points</p>
              <p className="font-mono text-2xl font-bold text-emerald-400">
                {avgPoints} <span className="text-xs font-normal text-slate-400">({avgPct}%)</span>
              </p>
            </div>
            <div>
              <p className="text-xs text-slate-400">Class Avg Time</p>
              <p className="font-mono text-2xl font-bold text-amber-300">
                {avgTimeSeconds > 0 ? formatElapsedTime(avgTimeSeconds) : '—'}
              </p>
            </div>
          </div>
        </div>

        {/* 12 Subtopic Class Averages */}
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-3 pt-4 border-t border-slate-800">
          {SUBTOPIC_LIST.map((col) => {
            const subAvg =
              records.length > 0
                ? Math.round(
                    records.reduce((s, r) => s + (r.subtopicScores[col.key] || 0), 0) /
                      records.length
                  )
                : 0;
            return (
              <div key={col.key} className="bg-slate-800/80 rounded-xl p-3">
                <p className="text-[11px] text-slate-400 truncate" title={col.title}>
                  {col.shortLabel}
                </p>
                <p className="font-mono text-base font-bold text-white tabular-nums mt-0.5">
                  {subAvg}
                  <span className="text-xs font-normal text-slate-400">/{col.maxPoints}</span>
                </p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Filter & Sort Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="relative flex-1 min-w-[240px] max-w-md">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search registration number or nickname…"
            className="w-full pl-10 pr-4 py-2 text-sm bg-white border border-slate-200 rounded-lg focus:outline-none focus:border-blue-600"
          />
        </div>

        <div className="inline-flex bg-white border border-slate-200 p-1 rounded-lg gap-1">
          <button
            type="button"
            onClick={() => setSortBy('total')}
            className={`px-3 py-1.5 text-xs font-medium rounded-md whitespace-nowrap cursor-pointer ${
              sortBy === 'total'
                ? 'bg-slate-900 text-white'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Sort by Rank (Pts / Time)
          </button>
          <button
            type="button"
            onClick={() => setSortBy('time')}
            className={`px-3 py-1.5 text-xs font-medium rounded-md whitespace-nowrap cursor-pointer ${
              sortBy === 'time'
                ? 'bg-slate-900 text-white'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Sort by Lowest Time
          </button>
          <button
            type="button"
            onClick={() => setSortBy('reg')}
            className={`px-3 py-1.5 text-xs font-medium rounded-md whitespace-nowrap cursor-pointer ${
              sortBy === 'reg'
                ? 'bg-slate-900 text-white'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Sort by Reg. Number
          </button>
        </div>
      </div>

      {/* Assessment Table */}
      <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden">
        {loading ? (
          <div className="p-10 text-center text-sm text-slate-500">
            Loading student assessment records…
          </div>
        ) : errorMsg ? (
          <div className="p-8 text-center text-sm text-red-600">{errorMsg}</div>
        ) : filteredRecords.length === 0 ? (
          <div className="p-10 text-center text-sm text-slate-500">
            No matching student records found.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 border-b border-slate-200 text-slate-600 font-semibold">
                <tr>
                  <th className="px-4 py-3 whitespace-nowrap">Reg. Number</th>
                  <th className="px-4 py-3 whitespace-nowrap">Nickname</th>
                  {SUBTOPIC_LIST.map((col) => (
                    <th
                      key={col.key}
                      title={col.title}
                      className="px-2.5 py-3 text-right whitespace-nowrap"
                    >
                      {col.code}
                    </th>
                  ))}
                  <th className="px-4 py-3 text-right whitespace-nowrap">Total Pts</th>
                  <th className="px-4 py-3 text-right whitespace-nowrap">Total Time</th>
                  <th className="px-3 py-3 text-right whitespace-nowrap">%</th>
                  <th className="px-3 py-3 text-right whitespace-nowrap">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 tabular-nums font-mono">
                {filteredRecords.map((rec) => {
                  const pct = Math.round((rec.totalPoints / TOTAL_MAX_COURSE_POINTS) * 100);
                  return (
                    <tr key={rec.uid} className="hover:bg-slate-50">
                      <td className="px-4 py-3 font-semibold text-slate-900 whitespace-nowrap">
                        {rec.registrationNumber}
                      </td>
                      <td className="px-4 py-3 font-sans text-slate-700 whitespace-nowrap">
                        {rec.nickname}
                      </td>
                      {SUBTOPIC_LIST.map((col) => {
                        const val = rec.subtopicScores[col.key] || 0;
                        const tSec = rec.subtopicTimes?.[col.key] || 0;
                        return (
                          <td
                            key={col.key}
                            title={
                              tSec > 0
                                ? `${col.title}: ${val}/${col.maxPoints} pts in ${formatElapsedTime(tSec)}`
                                : `${col.title}: ${val}/${col.maxPoints} pts`
                            }
                            className={`px-2.5 py-3 text-right whitespace-nowrap ${
                              val > 0 ? 'text-slate-900' : 'text-slate-300'
                            }`}
                          >
                            {val}
                          </td>
                        );
                      })}
                      <td className="px-4 py-3 text-right font-bold text-blue-700 whitespace-nowrap">
                        {rec.totalPoints}
                      </td>
                      <td className="px-4 py-3 text-right text-slate-700 whitespace-nowrap">
                        {rec.totalTimeSeconds > 0
                          ? formatElapsedTime(rec.totalTimeSeconds)
                          : '—'}
                      </td>
                      <td className="px-3 py-3 text-right text-emerald-700 font-semibold whitespace-nowrap">
                        {pct}%
                      </td>
                      <td className="px-3 py-3 text-right whitespace-nowrap font-sans">
                        {confirmDeleteUid === rec.uid ? (
                          <span className="inline-flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() => void handleDelete(rec.uid)}
                              className="text-red-600 font-semibold hover:underline cursor-pointer"
                            >
                              Confirm
                            </button>
                            <button
                              type="button"
                              onClick={() => setConfirmDeleteUid(null)}
                              className="text-slate-500 hover:text-slate-800 cursor-pointer"
                            >
                              Cancel
                            </button>
                          </span>
                        ) : (
                          <button
                            type="button"
                            onClick={() => setConfirmDeleteUid(rec.uid)}
                            aria-label={`Delete record for ${rec.registrationNumber}`}
                            className="p-1.5 text-slate-400 hover:text-red-600 rounded cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        )}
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
