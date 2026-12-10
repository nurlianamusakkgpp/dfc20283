import { useCallback, useEffect, useState } from 'react';
import { onAuthStateChanged, signInWithPopup, signOut, type User } from 'firebase/auth';
import { AuthGate } from './components/AuthGate';
import { BlitzArena } from './components/BlitzArena';
import { CampaignHub } from './components/CampaignHub';
import { DbmsMission } from './components/DbmsMission';
import { ErdMission } from './components/ErdMission';
import { FieldGuide } from './components/FieldGuide';
import { LeaderboardView } from './components/LeaderboardView';
import { LecturerBackend } from './components/LecturerBackend';
import { NormalizationMission } from './components/NormalizationMission';
import { SqlMission } from './components/SqlMission';
import { TopBar } from './components/TopBar';
import { CrosswordActivity } from './components/activities/CrosswordActivity';
import { DragDropActivity } from './components/activities/DragDropActivity';
import { FillBlankActivity } from './components/activities/FillBlankActivity';
import { McqQuizActivity } from './components/activities/McqQuizActivity';
import {
  CROSSWORD_S1_1,
  CROSSWORD_S2_1A,
  DRAG_DROP_S2_1B,
  FILL_BLANK_S1_3,
  FILL_BLANK_S2_2,
  FILL_BLANK_S5_1B,
  MCQ_S3_2A,
  MCQ_S5_1A,
  SUBTOPIC_LIST,
} from './data/dfc20283Data';
import { auth, googleProvider, LECTURER_EMAIL } from './firebase';
import {
  ensureLecturerAdminDoc,
  fetchStudentRecord,
  registerOrUpdateStudentProfile,
  saveSubtopicScoresBatch,
} from './services/firestoreService';
import {
  AppView,
  EMPTY_SUBTOPIC_SCORES,
  EMPTY_SUBTOPIC_TIMES,
  StudentRecord,
  SubtopicKey,
} from './types/game';
import { soundFX } from './utils/sound';
import { loadProgress, saveProgress } from './utils/storage';

export default function App() {
  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [studentRecord, setStudentRecord] = useState<StudentRecord | null>(null);
  const [profileLoading, setProfileLoading] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);

  const [currentView, setCurrentView] = useState<AppView>('hub');
  const [activeSubtopic, setActiveSubtopic] = useState<SubtopicKey>('s1_1');
  const [lecturerDirectMode, setLecturerDirectMode] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState<boolean>(() => loadProgress().soundEnabled);
  const [blitzHighScore, setBlitzHighScore] = useState<number>(() => loadProgress().blitzHighScore);
  const [blitzBestStreak, setBlitzBestStreak] = useState<number>(() => loadProgress().blitzBestStreak);

  const isLecturer = Boolean(user?.email && user.email === LECTURER_EMAIL);

  useEffect(() => {
    soundFX.setEnabled(soundEnabled);
    saveProgress({ soundEnabled, blitzHighScore, blitzBestStreak });
  }, [soundEnabled, blitzHighScore, blitzBestStreak]);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (nextUser) => {
      setUser(nextUser);
      setAuthError(null);

      if (!nextUser) {
        setStudentRecord(null);
        setLecturerDirectMode(false);
        setAuthReady(true);
        return;
      }

      setProfileLoading(true);
      try {
        if (nextUser.email === LECTURER_EMAIL) {
          await ensureLecturerAdminDoc(nextUser.uid, nextUser.email);
        }
        const existing = await fetchStudentRecord(nextUser.uid);
        setStudentRecord(existing);
      } catch (err) {
        setAuthError(err instanceof Error ? err.message : 'Unable to load student profile.');
      } finally {
        setProfileLoading(false);
        setAuthReady(true);
      }
    });

    return () => unsubscribe();
  }, []);

  const handleGoogleSignIn = async () => {
    setAuthError(null);
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (err) {
      setAuthError(err instanceof Error ? err.message : 'Google sign-in failed.');
    }
  };

  const handleSaveInitialProfile = async (regNumber: string, nickname: string) => {
    if (!user || !user.email) return;
    const saved = await registerOrUpdateStudentProfile(
      user.uid,
      user.email,
      regNumber,
      nickname,
      studentRecord
    );
    setStudentRecord(saved);
    setLecturerDirectMode(false);
    if (user.email === LECTURER_EMAIL) {
      setCurrentView('lecturer');
    } else {
      setCurrentView('hub');
    }
  };

  const handleUpdateProfile = async (regNumber: string, nickname: string) => {
    if (!user || !user.email || !studentRecord) return;
    const saved = await registerOrUpdateStudentProfile(
      user.uid,
      user.email,
      regNumber,
      nickname,
      studentRecord
    );
    setStudentRecord(saved);
  };

  const handleSignOut = async () => {
    soundFX.playClick();
    await signOut(auth);
    setStudentRecord(null);
    setLecturerDirectMode(false);
    setCurrentView('hub');
  };

  const handleRecordSubtopics = useCallback(
    async (
      updates: Partial<Record<SubtopicKey, { points: number; timeSeconds: number }>>,
      newSqlIds?: string[]
    ) => {
      if (!studentRecord) return;
      try {
        const updated = await saveSubtopicScoresBatch(studentRecord, updates, newSqlIds);
        setStudentRecord(updated);
      } catch (err) {
        setAuthError(err instanceof Error ? err.message : 'Failed to save assessment score.');
      }
    },
    [studentRecord]
  );

  const handleStartSubtopic = (subtopicKey: SubtopicKey) => {
    setActiveSubtopic(subtopicKey);
    setCurrentView('activity');
  };

  const handleStartNextActivity = () => {
    if (!studentRecord) {
      handleStartSubtopic('s1_1');
      return;
    }
    const scores = studentRecord.subtopicScores;
    const next =
      SUBTOPIC_LIST.find((s) => (scores[s.key] || 0) < s.maxPoints)?.key || 's1_1';
    handleStartSubtopic(next);
  };

  const handleToggleSound = () => {
    setSoundEnabled((prev) => {
      const next = !prev;
      soundFX.setEnabled(next);
      if (next) soundFX.playClick();
      return next;
    });
  };

  const canEnterApp = Boolean(user && (studentRecord || (isLecturer && lecturerDirectMode)));

  if (!authReady || profileLoading || !canEnterApp) {
    return (
      <AuthGate
        user={user}
        authLoading={!authReady || profileLoading}
        needsProfile={Boolean(user && !studentRecord && !profileLoading)}
        onGoogleSignIn={handleGoogleSignIn}
        onSaveProfile={handleSaveInitialProfile}
        onEnterLecturerDirect={
          isLecturer
            ? () => {
                setLecturerDirectMode(true);
                setCurrentView('lecturer');
              }
            : undefined
        }
        onSignOut={handleSignOut}
        errorText={authError}
      />
    );
  }

  const effectiveRecord: StudentRecord = studentRecord || {
    uid: user!.uid,
    registrationNumber: 'LECTURER',
    nickname: 'Lecturer Preview',
    email: user?.email || LECTURER_EMAIL,
    subtopicScores: { ...EMPTY_SUBTOPIC_SCORES },
    subtopicTimes: { ...EMPTY_SUBTOPIC_TIMES },
    totalPoints: 0,
    totalTimeSeconds: 0,
    completedSqlIds: [],
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F6F7F9] blueprint-grid text-slate-900">
      <TopBar
        currentView={currentView}
        isLecturer={isLecturer}
        onNavigate={(view) => {
          if (view === 'lecturer' && !isLecturer) return;
          setCurrentView(view);
        }}
        onStartNextMission={handleStartNextActivity}
      />

      {authError && (
        <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 pt-4">
          <div className="bg-red-50 border border-red-200 text-red-900 text-xs rounded-xl px-4 py-3 flex items-center justify-between gap-4">
            <span>{authError}</span>
            <button
              type="button"
              onClick={() => setAuthError(null)}
              className="font-semibold hover:underline cursor-pointer"
            >
              Dismiss
            </button>
          </div>
        </div>
      )}

      <main className="flex-1">
        {currentView === 'hub' && (
          <CampaignHub
            studentRecord={effectiveRecord}
            isLecturer={isLecturer}
            soundEnabled={soundEnabled}
            blitzHighScore={blitzHighScore}
            onStartSubtopic={handleStartSubtopic}
            onStartBlitz={() => setCurrentView('blitz')}
            onOpenSqlSandbox={() => setCurrentView('sql-sandbox')}
            onOpenLeaderboard={() => setCurrentView('leaderboard')}
            onOpenLecturerBackend={() => {
              if (isLecturer) setCurrentView('lecturer');
            }}
            onUpdateProfile={handleUpdateProfile}
            onToggleSound={handleToggleSound}
            onSignOut={handleSignOut}
          />
        )}

        {currentView === 'activity' && activeSubtopic === 's1_1' && (
          <CrosswordActivity
            config={CROSSWORD_S1_1}
            onComplete={(pts, secs) =>
              void handleRecordSubtopics({ s1_1: { points: pts, timeSeconds: secs } })
            }
            onExit={() => setCurrentView('hub')}
          />
        )}

        {currentView === 'activity' && activeSubtopic === 's1_2' && (
          <DbmsMission
            onComplete={(pts, secs) =>
              void handleRecordSubtopics({ s1_2: { points: pts, timeSeconds: secs } })
            }
            onExit={() => setCurrentView('hub')}
          />
        )}

        {currentView === 'activity' && activeSubtopic === 's1_3' && (
          <FillBlankActivity
            quiz={FILL_BLANK_S1_3}
            onComplete={(pts, secs) =>
              void handleRecordSubtopics({ s1_3: { points: pts, timeSeconds: secs } })
            }
            onExit={() => setCurrentView('hub')}
          />
        )}

        {currentView === 'activity' && activeSubtopic === 's2_1a' && (
          <CrosswordActivity
            config={CROSSWORD_S2_1A}
            onComplete={(pts, secs) =>
              void handleRecordSubtopics({ s2_1a: { points: pts, timeSeconds: secs } })
            }
            onExit={() => setCurrentView('hub')}
          />
        )}

        {currentView === 'activity' && activeSubtopic === 's2_1b' && (
          <DragDropActivity
            deck={DRAG_DROP_S2_1B}
            onComplete={(pts, secs) =>
              void handleRecordSubtopics({ s2_1b: { points: pts, timeSeconds: secs } })
            }
            onExit={() => setCurrentView('hub')}
          />
        )}

        {currentView === 'activity' && activeSubtopic === 's2_2' && (
          <FillBlankActivity
            quiz={FILL_BLANK_S2_2}
            onComplete={(pts, secs) =>
              void handleRecordSubtopics({ s2_2: { points: pts, timeSeconds: secs } })
            }
            onExit={() => setCurrentView('hub')}
          />
        )}

        {currentView === 'activity' && activeSubtopic === 's3_1' && (
          <NormalizationMission
            onComplete={(pts, secs) =>
              void handleRecordSubtopics({ s3_1: { points: pts, timeSeconds: secs } })
            }
            onExit={() => setCurrentView('hub')}
          />
        )}

        {currentView === 'activity' && activeSubtopic === 's3_2a' && (
          <McqQuizActivity
            quiz={MCQ_S3_2A}
            onComplete={(pts, secs) =>
              void handleRecordSubtopics({ s3_2a: { points: pts, timeSeconds: secs } })
            }
            onExit={() => setCurrentView('hub')}
          />
        )}

        {currentView === 'activity' && activeSubtopic === 's3_2b' && (
          <ErdMission
            onComplete={(pts, secs) =>
              void handleRecordSubtopics({ s3_2b: { points: pts, timeSeconds: secs } })
            }
            onExit={() => setCurrentView('hub')}
          />
        )}

        {currentView === 'activity' && activeSubtopic === 's4_1' && (
          <SqlMission
            mode="mission"
            completedSqlIds={effectiveRecord.completedSqlIds}
            onSolveChallenge={(challengeId, sqlUpdates) => {
              void handleRecordSubtopics(sqlUpdates, [challengeId]);
            }}
            onExit={() => setCurrentView('hub')}
          />
        )}

        {currentView === 'activity' && activeSubtopic === 's5_1a' && (
          <McqQuizActivity
            quiz={MCQ_S5_1A}
            onComplete={(pts, secs) =>
              void handleRecordSubtopics({ s5_1a: { points: pts, timeSeconds: secs } })
            }
            onExit={() => setCurrentView('hub')}
          />
        )}

        {currentView === 'activity' && activeSubtopic === 's5_1b' && (
          <FillBlankActivity
            quiz={FILL_BLANK_S5_1B}
            onComplete={(pts, secs) =>
              void handleRecordSubtopics({ s5_1b: { points: pts, timeSeconds: secs } })
            }
            onExit={() => setCurrentView('hub')}
          />
        )}

        {currentView === 'sql-sandbox' && (
          <SqlMission
            mode="sandbox"
            completedSqlIds={effectiveRecord.completedSqlIds}
            onSolveChallenge={() => {}}
            onExit={() => setCurrentView('hub')}
          />
        )}

        {currentView === 'blitz' && (
          <BlitzArena
            highScore={blitzHighScore}
            bestStreak={blitzBestStreak}
            onFinishBlitz={(score, maxStreak) => {
              setBlitzHighScore((prev) => Math.max(prev, score));
              setBlitzBestStreak((prev) => Math.max(prev, maxStreak));
            }}
            onExit={() => setCurrentView('hub')}
          />
        )}

        {currentView === 'leaderboard' && (
          <LeaderboardView
            currentUid={effectiveRecord.uid}
            onBack={() => setCurrentView('hub')}
          />
        )}

        {currentView === 'lecturer' && isLecturer && (
          <LecturerBackend onBack={() => setCurrentView('hub')} />
        )}

        {currentView === 'guide' && <FieldGuide onBack={() => setCurrentView('hub')} />}
      </main>

      <footer className="border-t border-slate-200 bg-white/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
          <span>Database Quest · DFC20283 Database Fundamentals</span>
          <span>Politeknik JTMK Interactive Assessment Arena</span>
        </div>
      </footer>
    </div>
  );
}
