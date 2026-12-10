import React, { useState } from 'react';
import { User } from 'firebase/auth';
import { Award, CheckCircle2, Lock, LogIn, ShieldCheck } from 'lucide-react';
import { LECTURER_EMAIL } from '../firebase';
import { soundFX } from '../utils/sound';

interface AuthGateProps {
  user: User | null;
  authLoading: boolean;
  needsProfile: boolean;
  onGoogleSignIn: () => Promise<void>;
  onSaveProfile: (regNumber: string, nickname: string) => Promise<void>;
  onEnterLecturerDirect?: () => void;
  onSignOut: () => Promise<void>;
  errorText: string | null;
}

export const AuthGate: React.FC<AuthGateProps> = ({
  user,
  authLoading,
  needsProfile,
  onGoogleSignIn,
  onSaveProfile,
  onEnterLecturerDirect,
  onSignOut,
  errorText,
}) => {
  const [regNumber, setRegNumber] = useState('');
  const [nickname, setNickname] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [localError, setLocalError] = useState<string | null>(null);

  const isLecturer = user?.email === LECTURER_EMAIL;

  const handleSubmitProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setLocalError(null);
    const cleanedReg = regNumber.trim().toUpperCase().replace(/[^A-Z0-9\-]/g, '');
    const cleanedNick = nickname.trim();

    if (!/^[A-Z0-9\-]{4,24}$/.test(cleanedReg)) {
      setLocalError(
        'Enter a valid registration number (4–24 letters, numbers, or hyphens, E.G. 01DIT26F0000).'
      );
      return;
    }
    if (cleanedNick.length < 2 || cleanedNick.length > 24) {
      setLocalError('Nickname must be between 2 and 24 characters.');
      return;
    }

    setSubmitting(true);
    try {
      soundFX.playCorrect();
      await onSaveProfile(cleanedReg, cleanedNick);
    } catch (err) {
      soundFX.playError();
      setLocalError(err instanceof Error ? err.message : 'Unable to save registration.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F6F7F9] blueprint-grid flex items-center justify-center p-4 sm:p-6">
      <div className="max-w-4xl w-full grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Left: Course Context */}
        <div className="lg:col-span-6 bg-slate-900 text-slate-100 rounded-2xl p-8 flex flex-col justify-between">
          <div className="space-y-4">
            <p className="text-xs font-mono text-blue-400">
              DFC20283 · Database Fundamentals
            </p>
            <h1 className="font-display text-3xl font-bold text-white leading-tight text-balance">
              Database Quest Classroom Arena
            </h1>
            <p className="text-sm text-slate-300 leading-relaxed">
              Complete interactive activities across every DFC20283 subtopic, accumulate points for end-of-class assessment, and track your nickname on the live class leaderboard.
            </p>
          </div>

          <div className="space-y-3 pt-8 border-t border-slate-800 text-xs text-slate-300">
            <div className="flex items-start gap-2.5">
              <Award className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
              <span>
                <strong className="text-white">12 Subtopic Activities:</strong> Earn up to 1,200 accumulated points (100 points per subtopic) across all 5 DFC20283 syllabus topics, with tied scores ranked by lowest total completion time.
              </span>
            </div>
            <div className="flex items-start gap-2.5">
              <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
              <span>
                <strong className="text-white">Privacy Protected:</strong> The class leaderboard displays only nicknames and total points. Registration numbers and subtopic scores are restricted to the course lecturer.
              </span>
            </div>
          </div>
        </div>

        {/* Right: Sign-In / Registration Card */}
        <div className="lg:col-span-6 bg-white border border-slate-200 rounded-2xl p-8 flex flex-col justify-center space-y-6">
          {authLoading ? (
            <div className="py-12 text-center space-y-2">
              <p className="text-sm font-medium text-slate-700">Checking session…</p>
            </div>
          ) : !user ? (
            <div className="space-y-6">
              <div className="space-y-2">
                <p className="text-xs font-medium text-slate-500">Step 1 of 2 · Verify Account</p>
                <h2 className="font-display text-2xl font-bold text-slate-900">
                  Join DFC20283 Session
                </h2>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Sign in with your Google account first. Students will then enter their Polytechnic registration number and leaderboard nickname; the course lecturer unlocks the assessment backend automatically.
                </p>
              </div>

              {errorText && (
                <div className="p-3 bg-red-50 border border-red-200 rounded-lg text-xs text-red-800">
                  {errorText}
                </div>
              )}

              <button
                type="button"
                onClick={() => {
                  soundFX.playClick();
                  void onGoogleSignIn();
                }}
                className="w-full py-3 px-4 bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold rounded-xl inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <LogIn className="w-4 h-4" />
                <span>Continue with Google</span>
              </button>

              <p className="text-xs text-slate-500 flex items-center gap-1.5">
                <Lock className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                <span>Authenticated via Firebase so scores cannot be tampered with.</span>
              </p>
            </div>
          ) : needsProfile ? (
            <form onSubmit={handleSubmitProfile} className="space-y-5">
              <div className="space-y-1.5">
                <p className="text-xs font-medium text-emerald-700 inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Signed in as {user.email}</span>
                </p>
                <h2 className="font-display text-2xl font-bold text-slate-900">
                  {isLecturer ? 'Lecturer Session Setup' : 'Enter Student Details'}
                </h2>
                <p className="text-sm text-slate-600">
                  {isLecturer
                    ? 'Enter a display nickname if you want to test activities alongside your class, or continue to the Lecturer Backend.'
                    : 'Your registration number is used by your lecturer for end-of-class grading. Only your nickname appears on the leaderboard.'}
                </p>
              </div>

              {(localError || errorText) && (
                <div className="p-3 bg-red-50 border border-red-200 rounded-lg text-xs text-red-800">
                  {localError || errorText}
                </div>
              )}

              <div className="space-y-4">
                <label className="block text-xs font-semibold text-slate-700">
                  Registration Number (Private to Lecturer)
                  <input
                    type="text"
                    required
                    value={regNumber}
                    onChange={(e) => setRegNumber(e.target.value.toUpperCase())}
                    placeholder="E.G. 01DIT26F0000"
                    maxLength={24}
                    className="mt-1.5 w-full px-3.5 py-2.5 text-sm font-mono bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-blue-600 uppercase"
                  />
                </label>

                <label className="block text-xs font-semibold text-slate-700">
                  Leaderboard Nickname (Visible to Class)
                  <input
                    type="text"
                    required
                    value={nickname}
                    onChange={(e) => setNickname(e.target.value)}
                    placeholder="e.g. QueryWizard"
                    maxLength={24}
                    className="mt-1.5 w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-blue-600"
                  />
                </label>
              </div>

              {isLecturer && onEnterLecturerDirect && (
                <button
                  type="button"
                  onClick={() => {
                    soundFX.playClick();
                    onEnterLecturerDirect();
                  }}
                  className="w-full py-2.5 px-4 bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold rounded-xl cursor-pointer"
                >
                  Open Lecturer Assessment Backend Directly
                </button>
              )}

              <div className="flex items-center justify-between gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => void onSignOut()}
                  className="text-xs font-medium text-slate-500 hover:text-slate-800 cursor-pointer"
                >
                  Switch Google Account
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="px-5 py-2.5 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 disabled:opacity-50 rounded-lg cursor-pointer"
                >
                  {submitting ? 'Saving…' : 'Enter Arena'}
                </button>
              </div>
            </form>
          ) : null}
        </div>
      </div>
    </div>
  );
};
