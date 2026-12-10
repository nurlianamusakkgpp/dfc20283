import React, { useState } from 'react';
import {
  CheckCircle2,
  Clock,
  Database,
  Grid3X3,
  Layers,
  ListChecks,
  LogOut,
  PenLine,
  Play,
  Server,
  Shield,
  Star,
  Terminal,
  Trophy,
  Volume2,
  VolumeX,
  Zap,
} from 'lucide-react';
import {
  SUBTOPIC_ACTIVITIES,
  SUBTOPIC_LIST,
  TOPICS_CURRICULUM,
} from '../data/dfc20283Data';
import {
  ActivityFormat,
  StudentRecord,
  SubtopicKey,
  TOTAL_MAX_COURSE_POINTS,
} from '../types/game';
import { formatElapsedTime } from '../utils/scoring';
import { soundFX } from '../utils/sound';
import { computeStars } from '../utils/storage';

interface CampaignHubProps {
  studentRecord: StudentRecord;
  isLecturer: boolean;
  soundEnabled: boolean;
  blitzHighScore: number;
  onStartSubtopic: (subtopicKey: SubtopicKey) => void;
  onStartBlitz: () => void;
  onOpenSqlSandbox: () => void;
  onOpenLeaderboard: () => void;
  onOpenLecturerBackend: () => void;
  onUpdateProfile: (regNumber: string, nickname: string) => Promise<void>;
  onToggleSound: () => void;
  onSignOut: () => Promise<void>;
}

const FORMAT_ICON: Record<ActivityFormat, React.ReactNode> = {
  'drag-drop': <Layers className="w-4 h-4 text-blue-600" />,
  triage: <Server className="w-4 h-4 text-emerald-600" />,
  'fill-blank': <PenLine className="w-4 h-4 text-amber-600" />,
  crossword: <Grid3X3 className="w-4 h-4 text-indigo-600" />,
  mcq: <ListChecks className="w-4 h-4 text-blue-600" />,
  erd: <Database className="w-4 h-4 text-emerald-600" />,
  normalization: <Layers className="w-4 h-4 text-indigo-600" />,
  sql: <Terminal className="w-4 h-4 text-slate-700" />,
};

export const CampaignHub: React.FC<CampaignHubProps> = ({
  studentRecord,
  isLecturer,
  soundEnabled,
  blitzHighScore,
  onStartSubtopic,
  onStartBlitz,
  onOpenSqlSandbox,
  onOpenLeaderboard,
  onOpenLecturerBackend,
  onUpdateProfile,
  onToggleSound,
  onSignOut,
}) => {
  const [editingProfile, setEditingProfile] = useState(false);
  const [regInput, setRegInput] = useState(studentRecord.registrationNumber);
  const [nickInput, setNickInput] = useState(studentRecord.nickname);
  const [profileErr, setProfileErr] = useState<string | null>(null);
  const [savingProfile, setSavingProfile] = useState(false);
  const [selectedTopicId, setSelectedTopicId] = useState<string>('all');

  const scores = studentRecord.subtopicScores;
  const completedCount = SUBTOPIC_LIST.filter((s) => (scores[s.key] || 0) > 0).length;
  const overallPct = Math.round((studentRecord.totalPoints / TOTAL_MAX_COURSE_POINTS) * 100);

  const nextPendingKey: SubtopicKey =
    SUBTOPIC_LIST.find((s) => (scores[s.key] || 0) < s.maxPoints)?.key || 's1_1';

  const visibleTopics =
    selectedTopicId === 'all'
      ? TOPICS_CURRICULUM
      : TOPICS_CURRICULUM.filter((t) => t.id === selectedTopicId);

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setProfileErr(null);
    setSavingProfile(true);
    try {
      soundFX.playClick();
      await onUpdateProfile(regInput, nickInput);
      setEditingProfile(false);
    } catch (err) {
      setProfileErr(err instanceof Error ? err.message : 'Invalid profile input.');
    } finally {
      setSavingProfile(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-10">
      {/* Hero Split */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        <div className="lg:col-span-7 bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 flex flex-col justify-between">
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500">
              <span>DFC20283</span>
              <span aria-hidden="true">·</span>
              <span>Database Fundamentals</span>
              <span aria-hidden="true">·</span>
              <span>5 Topics · 12 Subtopic Activities</span>
            </div>

            <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 text-balance leading-tight">
              Complete all 12 subtopic activities and climb the class leaderboard
            </h1>

            <p className="text-slate-600 text-base leading-relaxed max-w-2xl">
              Each subtopic in DFC20283 features its own hands-on game — from crossword puzzles and drag-and-drop sorting to ERD modeling, normalization, SQL queries, and crash recovery. Your best points per subtopic (0–100) and completion time are tracked separately for end-of-class assessment and leaderboard tie-breakers.
            </p>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => {
                soundFX.playClick();
                onStartSubtopic(nextPendingKey);
              }}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-blue-600 rounded-lg hover:bg-blue-700 active:scale-[0.98] transition-all whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Play className="w-4 h-4" />
              <span>Start {SUBTOPIC_ACTIVITIES[nextPendingKey].code} Activity</span>
            </button>

            <button
              type="button"
              onClick={() => {
                soundFX.playClick();
                onOpenLeaderboard();
              }}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-slate-800 bg-slate-100 rounded-lg hover:bg-slate-200 active:scale-[0.98] transition-all whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Trophy className="w-4 h-4 text-amber-600" />
              <span>View Leaderboard</span>
            </button>

            <button
              type="button"
              onClick={() => {
                soundFX.playClick();
                onStartBlitz();
              }}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-slate-700 border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Zap className="w-4 h-4 text-amber-600" />
              <span>Practice Blitz</span>
            </button>

            {isLecturer && (
              <button
                type="button"
                onClick={() => {
                  soundFX.playClick();
                  onOpenLecturerBackend();
                }}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-emerald-800 bg-emerald-50 border border-emerald-200 rounded-lg hover:bg-emerald-100 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Shield className="w-4 h-4 text-emerald-600" />
                <span>Lecturer Backend</span>
              </button>
            )}
          </div>
        </div>

        {/* Right: Student Assessment Card */}
        <aside className="lg:col-span-5 bg-slate-900 text-slate-100 rounded-2xl p-6 sm:p-8 flex flex-col justify-between">
          <div className="space-y-5">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-mono text-slate-400">
                  Reg. No: {studentRecord.registrationNumber}
                </p>
                <h2 className="font-display text-xl font-semibold text-white mt-0.5">
                  {studentRecord.nickname}
                </h2>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    soundFX.playClick();
                    setRegInput(studentRecord.registrationNumber);
                    setNickInput(studentRecord.nickname);
                    setEditingProfile(!editingProfile);
                  }}
                  className="px-3 py-1.5 text-xs font-medium text-slate-200 bg-slate-800 hover:bg-slate-700 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {editingProfile ? 'Cancel' : 'Edit'}
                </button>
                <button
                  type="button"
                  onClick={onToggleSound}
                  aria-label={soundEnabled ? 'Mute sound effects' : 'Enable sound effects'}
                  className="p-2 text-slate-300 bg-slate-800 hover:bg-slate-700 rounded-md transition-colors cursor-pointer"
                >
                  {soundEnabled ? (
                    <Volume2 className="w-4 h-4" />
                  ) : (
                    <VolumeX className="w-4 h-4 text-slate-500" />
                  )}
                </button>
              </div>
            </div>

            {editingProfile && (
              <form
                onSubmit={handleSaveProfile}
                className="bg-slate-800/80 border border-slate-700 rounded-xl p-4 space-y-3"
              >
                {profileErr && <p className="text-xs text-red-300">{profileErr}</p>}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <label className="block text-xs text-slate-300">
                    Registration Number
                    <input
                      type="text"
                      value={regInput}
                      onChange={(e) => setRegInput(e.target.value.toUpperCase())}
                      placeholder="E.G. 01DIT26F0000"
                      maxLength={24}
                      className="mt-1 w-full px-3 py-1.5 text-sm bg-slate-900 border border-slate-700 rounded-md text-white font-mono focus:outline-none focus:border-blue-500 uppercase"
                    />
                  </label>
                  <label className="block text-xs text-slate-300">
                    Leaderboard Nickname
                    <input
                      type="text"
                      value={nickInput}
                      onChange={(e) => setNickInput(e.target.value)}
                      maxLength={24}
                      className="mt-1 w-full px-3 py-1.5 text-sm bg-slate-900 border border-slate-700 rounded-md text-white focus:outline-none focus:border-blue-500"
                    />
                  </label>
                </div>
                <button
                  type="submit"
                  disabled={savingProfile}
                  className="px-4 py-1.5 text-xs font-semibold bg-blue-600 hover:bg-blue-500 text-white rounded-md cursor-pointer"
                >
                  {savingProfile ? 'Saving…' : 'Update Details'}
                </button>
              </form>
            )}

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-2 border-t border-slate-800">
              <div>
                <p className="text-xs text-slate-400">Total Points</p>
                <p className="font-mono text-2xl font-semibold text-white tabular-nums mt-0.5">
                  {studentRecord.totalPoints}
                </p>
              </div>
              <div>
                <p className="text-xs text-slate-400">Total Time</p>
                <p className="font-mono text-2xl font-semibold text-amber-300 tabular-nums mt-0.5">
                  {studentRecord.totalTimeSeconds > 0
                    ? formatElapsedTime(studentRecord.totalTimeSeconds)
                    : '00:00'}
                </p>
              </div>
              <div>
                <p className="text-xs text-slate-400">Subtopics</p>
                <p className="font-mono text-2xl font-semibold text-emerald-400 tabular-nums mt-0.5">
                  {completedCount}/12
                </p>
              </div>
              <div>
                <p className="text-xs text-slate-400">Mastery</p>
                <p className="font-mono text-2xl font-semibold text-blue-400 tabular-nums mt-0.5">
                  {overallPct}%
                </p>
              </div>
            </div>

            {/* 5 Topic Progress Bars */}
            <div className="space-y-2.5 pt-2">
              {TOPICS_CURRICULUM.map((topic) => {
                const earned = topic.subtopicKeys.reduce(
                  (sum, k) => sum + (scores[k] || 0),
                  0
                );
                const maxTopicPts = topic.subtopicKeys.reduce(
                  (sum, k) => sum + SUBTOPIC_ACTIVITIES[k].maxPoints,
                  0
                );
                const pct = Math.round((earned / maxTopicPts) * 100);
                return (
                  <div key={topic.id}>
                    <div className="flex items-center justify-between text-xs mb-1 gap-2">
                      <span className="text-slate-300 truncate">
                        {topic.numberLabel} · {topic.title}
                      </span>
                      <span className="font-mono text-slate-300 tabular-nums shrink-0">
                        {earned}/{maxTopicPts}
                      </span>
                    </div>
                    <div className="h-1.5 bg-slate-800 rounded-sm overflow-hidden">
                      <div
                        className="h-full bg-blue-500 transition-all duration-300"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-slate-800 flex items-center justify-between text-xs text-slate-400">
            <span className="tabular-nums">
              Max Course Assessment: {TOTAL_MAX_COURSE_POINTS} pts
            </span>

            <button
              type="button"
              onClick={() => void onSignOut()}
              className="inline-flex items-center gap-1.5 text-slate-400 hover:text-white cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Sign Out</span>
            </button>
          </div>
        </aside>
      </section>

      {/* Curriculum Filter Header */}
      <section className="space-y-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <h2 className="font-display text-2xl font-bold text-slate-900">
              DFC20283 Subtopic Activities
            </h2>
            <p className="text-sm text-slate-600 mt-1">
              Each subtopic awards up to 100 points toward your course total of {TOTAL_MAX_COURSE_POINTS.toLocaleString()} points. Completion time is recorded separately and used to rank tied scores.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-1.5 bg-white border border-slate-200 p-1 rounded-xl">
            <button
              type="button"
              onClick={() => {
                soundFX.playClick();
                setSelectedTopicId('all');
              }}
              className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
                selectedTopicId === 'all'
                  ? 'bg-slate-900 text-white'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              All 5 Topics
            </button>
            {TOPICS_CURRICULUM.map((topic) => (
              <button
                key={topic.id}
                type="button"
                onClick={() => {
                  soundFX.playClick();
                  setSelectedTopicId(topic.id);
                }}
                className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
                  selectedTopicId === topic.id
                    ? 'bg-slate-900 text-white'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {topic.numberLabel}
              </button>
            ))}
          </div>
        </div>

        {/* Topics Grouped */}
        <div className="space-y-8">
          {visibleTopics.map((topic) => {
            const topicEarned = topic.subtopicKeys.reduce(
              (sum, k) => sum + (scores[k] || 0),
              0
            );
            const topicMax = topic.subtopicKeys.reduce(
              (sum, k) => sum + SUBTOPIC_ACTIVITIES[k].maxPoints,
              0
            );

            return (
              <div key={topic.id} className="space-y-4">
                <div className="flex flex-wrap items-baseline justify-between gap-2 pb-2 border-b border-slate-200">
                  <div>
                    <div className="flex items-center gap-2 text-xs font-mono text-blue-700 font-semibold">
                      <span>{topic.numberLabel}</span>
                      <span aria-hidden="true">·</span>
                      <span>{topic.clo}</span>
                    </div>
                    <h3 className="font-display text-xl font-bold text-slate-900 mt-0.5">
                      {topic.title}
                    </h3>
                    <p className="text-sm text-slate-600 mt-0.5">{topic.description}</p>
                  </div>

                  <span className="font-mono text-sm font-semibold text-slate-700 tabular-nums">
                    {topicEarned} / {topicMax} pts
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                  {topic.subtopicKeys.map((key) => {
                    const meta = SUBTOPIC_ACTIVITIES[key];
                    const pts = scores[key] || 0;
                    const timeSecs = studentRecord.subtopicTimes?.[key] || 0;
                    const stars = computeStars(pts, meta.maxPoints);

                    return (
                      <article
                        key={meta.key}
                        className="bg-white border border-slate-200 rounded-2xl p-5 flex flex-col justify-between transition-transform duration-150 hover:-translate-y-0.5"
                      >
                        <div className="space-y-3">
                          <div className="flex items-center justify-between gap-2">
                            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-700 bg-slate-100 px-2.5 py-1 rounded-md">
                              {FORMAT_ICON[meta.format]}
                              <span>{meta.formatLabel}</span>
                            </span>

                            <div
                              className="flex items-center gap-0.5 shrink-0"
                              aria-label={`${stars} out of 3 stars earned`}
                            >
                              {[1, 2, 3].map((idx) => (
                                <Star
                                  key={idx}
                                  className={`w-4 h-4 ${
                                    idx <= stars
                                      ? 'fill-amber-400 text-amber-400'
                                      : 'text-slate-200'
                                  }`}
                                />
                              ))}
                            </div>
                          </div>

                          <div>
                            <p className="text-xs font-mono font-semibold text-blue-700">
                              Subtopic {meta.code}
                            </p>
                            <h4 className="font-display text-base font-bold text-slate-900 mt-0.5 leading-snug">
                              {meta.title}
                            </h4>
                          </div>

                          <p className="text-xs text-slate-600 leading-relaxed">
                            {meta.summary}
                          </p>
                        </div>

                        <div className="pt-4 mt-4 border-t border-slate-100 flex items-center justify-between gap-3">
                          <div className="space-y-0.5">
                            <span className="text-xs font-mono font-semibold text-slate-800 tabular-nums inline-flex items-center gap-1">
                              {pts > 0 ? (
                                <>
                                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                                  <span>
                                    {pts} / {meta.maxPoints} pts
                                  </span>
                                </>
                              ) : (
                                <span className="text-slate-500">0 / {meta.maxPoints} pts</span>
                              )}
                            </span>
                            <p className="text-[11px] text-slate-500 flex items-center gap-1 tabular-nums font-mono">
                              <Clock className="w-3 h-3" />
                              <span>
                                {timeSecs > 0
                                  ? `Time: ${formatElapsedTime(timeSecs)}`
                                  : `Est. ~${meta.estimatedMinutes} min`}
                              </span>
                            </p>
                          </div>

                          <button
                            type="button"
                            onClick={() => {
                              soundFX.playClick();
                              onStartSubtopic(meta.key);
                            }}
                            className="px-3.5 py-2 text-xs font-semibold text-white bg-slate-900 hover:bg-blue-600 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                          >
                            {pts > 0 ? 'Improve Score' : 'Start Activity'}
                          </button>
                        </div>
                      </article>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>

        {/* Ungraded Revision Tools */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-2">
          <div className="bg-white border border-slate-200 rounded-2xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <p className="text-xs font-mono text-amber-700 font-semibold">
                Ungraded Warm-Up · All 5 Topics
              </p>
              <h3 className="font-display text-lg font-bold text-slate-900">
                90-Second Blitz Practice Arena
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Rapid-fire revision across DBMS, Relational Algebra, ERD, SQL, and Transactions. Best practice score: {blitzHighScore} pts.
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                soundFX.playClick();
                onStartBlitz();
              }}
              className="px-4 py-2 text-xs font-semibold text-white bg-amber-600 hover:bg-amber-700 rounded-lg whitespace-nowrap shrink-0 cursor-pointer"
            >
              Launch Blitz
            </button>
          </div>

          <div className="bg-white border border-slate-200 rounded-2xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <p className="text-xs font-mono text-blue-700 font-semibold">
                Ungraded Practice Lab · Topic 4
              </p>
              <h3 className="font-display text-lg font-bold text-slate-900">
                Open SQL Query Sandbox
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Experiment freely with SELECT, JOIN, CREATE TABLE, and ALTER TABLE statements against sample college tables.
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                soundFX.playClick();
                onOpenSqlSandbox();
              }}
              className="px-4 py-2 text-xs font-semibold text-slate-800 bg-slate-100 hover:bg-slate-200 rounded-lg whitespace-nowrap shrink-0 cursor-pointer"
            >
              Open Sandbox
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
