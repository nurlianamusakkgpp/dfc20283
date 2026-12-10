import {
  collection,
  doc,
  getDoc,
  getDocs,
  limit,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  writeBatch,
  type Unsubscribe,
} from 'firebase/firestore';
import {
  auth,
  db,
  handleFirestoreError,
  LECTURER_EMAIL,
  OperationType,
} from '../firebase';
import {
  EMPTY_SUBTOPIC_SCORES,
  EMPTY_SUBTOPIC_TIMES,
  LeaderboardEntry,
  MAX_SUBTOPIC_POINTS,
  SUBTOPIC_KEYS,
  StudentRecord,
  SubtopicKey,
  SubtopicScores,
  SubtopicTimes,
} from '../types/game';

const MAX_SUBTOPIC_TIME_SECONDS = 86400;

export function normalizeSubtopicScores(raw?: Partial<Record<string, unknown>>): SubtopicScores {
  const normalized: SubtopicScores = { ...EMPTY_SUBTOPIC_SCORES };
  if (!raw) return normalized;
  for (const key of SUBTOPIC_KEYS) {
    const val = raw[key];
    if (typeof val === 'number' && Number.isFinite(val)) {
      normalized[key] = Math.max(0, Math.min(MAX_SUBTOPIC_POINTS[key], Math.round(val)));
    }
  }
  return normalized;
}

export function normalizeSubtopicTimes(raw?: Partial<Record<string, unknown>>): SubtopicTimes {
  const normalized: SubtopicTimes = { ...EMPTY_SUBTOPIC_TIMES };
  if (!raw) return normalized;
  for (const key of SUBTOPIC_KEYS) {
    const val = raw[key];
    if (typeof val === 'number' && Number.isFinite(val)) {
      normalized[key] = Math.max(0, Math.min(MAX_SUBTOPIC_TIME_SECONDS, Math.round(val)));
    }
  }
  return normalized;
}

export function computeTotalPoints(scores: SubtopicScores): number {
  return SUBTOPIC_KEYS.reduce((sum, key) => sum + (scores[key] || 0), 0);
}

export function computeTotalTimeSeconds(times: SubtopicTimes): number {
  return SUBTOPIC_KEYS.reduce((sum, key) => sum + (times[key] || 0), 0);
}

export function countCompletedSubtopics(scores: SubtopicScores): number {
  return SUBTOPIC_KEYS.filter((key) => (scores[key] || 0) > 0).length;
}

export function sanitizeRegNumber(raw: string): string {
  return raw.trim().toUpperCase().replace(/[^A-Z0-9\-]/g, '').slice(0, 24);
}

export function sanitizeNickname(raw: string): string {
  return raw.trim().slice(0, 24);
}

export function isValidRegNumber(reg: string): boolean {
  return /^[A-Z0-9\-]{4,24}$/.test(reg);
}

export function isValidNickname(nick: string): boolean {
  return nick.trim().length >= 2 && nick.trim().length <= 24;
}

export function compareLeaderboardRank(
  a: { totalPoints: number; totalTimeSeconds: number; subtopicsCompleted?: number; nickname: string },
  b: { totalPoints: number; totalTimeSeconds: number; subtopicsCompleted?: number; nickname: string }
): number {
  if (b.totalPoints !== a.totalPoints) {
    return b.totalPoints - a.totalPoints;
  }
  const timeA = a.totalPoints > 0 && a.totalTimeSeconds <= 0 ? Number.MAX_SAFE_INTEGER : a.totalTimeSeconds;
  const timeB = b.totalPoints > 0 && b.totalTimeSeconds <= 0 ? Number.MAX_SAFE_INTEGER : b.totalTimeSeconds;
  if (timeA !== timeB) {
    return timeA - timeB;
  }
  const compA = a.subtopicsCompleted ?? 0;
  const compB = b.subtopicsCompleted ?? 0;
  if (compB !== compA) {
    return compB - compA;
  }
  return a.nickname.localeCompare(b.nickname);
}

export async function ensureLecturerAdminDoc(uid: string, email: string): Promise<void> {
  if (email !== LECTURER_EMAIL) return;
  const adminRef = doc(db, 'admins', uid);
  try {
    const snap = await getDoc(adminRef);
    if (!snap.exists()) {
      await setDoc(adminRef, {
        email,
        createdAt: serverTimestamp(),
      });
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, `admins/${uid}`);
  }
}

export async function fetchStudentRecord(uid: string): Promise<StudentRecord | null> {
  const path = `studentRecords/${uid}`;
  try {
    const snap = await getDoc(doc(db, 'studentRecords', uid));
    if (!snap.exists()) return null;
    const data = snap.data() as StudentRecord & { subtopicTimes?: Record<string, unknown> };
    const subtopicScores = normalizeSubtopicScores(data.subtopicScores as Record<string, unknown>);
    const subtopicTimes = normalizeSubtopicTimes(data.subtopicTimes as Record<string, unknown>);
    return {
      ...data,
      uid: snap.id,
      subtopicScores,
      subtopicTimes,
      totalPoints: computeTotalPoints(subtopicScores),
      totalTimeSeconds: computeTotalTimeSeconds(subtopicTimes),
      completedSqlIds: Array.isArray(data.completedSqlIds) ? data.completedSqlIds.slice(0, 12) : [],
    };
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, path);
  }
}

export async function registerOrUpdateStudentProfile(
  uid: string,
  email: string,
  registrationNumber: string,
  nickname: string,
  existingRecord?: StudentRecord | null
): Promise<StudentRecord> {
  const cleanReg = sanitizeRegNumber(registrationNumber);
  const cleanNick = sanitizeNickname(nickname);

  if (!isValidRegNumber(cleanReg)) {
    throw new Error('Registration number must be 4–24 characters (letters, numbers, hyphens).');
  }
  if (!isValidNickname(cleanNick)) {
    throw new Error('Nickname must be 2–24 characters.');
  }

  const subtopicScores: SubtopicScores = existingRecord
    ? normalizeSubtopicScores(existingRecord.subtopicScores as Record<string, unknown>)
    : { ...EMPTY_SUBTOPIC_SCORES };
  const subtopicTimes: SubtopicTimes = existingRecord
    ? normalizeSubtopicTimes(existingRecord.subtopicTimes as Record<string, unknown>)
    : { ...EMPTY_SUBTOPIC_TIMES };
  const completedSqlIds = existingRecord?.completedSqlIds?.slice(0, 12) || [];
  const totalPoints = computeTotalPoints(subtopicScores);
  const totalTimeSeconds = computeTotalTimeSeconds(subtopicTimes);
  const subtopicsCompleted = countCompletedSubtopics(subtopicScores);

  const batch = writeBatch(db);
  const recordRef = doc(db, 'studentRecords', uid);
  const leaderboardRef = doc(db, 'leaderboard', uid);

  batch.set(recordRef, {
    uid,
    registrationNumber: cleanReg,
    nickname: cleanNick,
    email,
    subtopicScores,
    subtopicTimes,
    totalPoints,
    totalTimeSeconds,
    completedSqlIds,
    updatedAt: serverTimestamp(),
  });

  batch.set(leaderboardRef, {
    nickname: cleanNick,
    totalPoints,
    totalTimeSeconds,
    subtopicsCompleted,
    updatedAt: serverTimestamp(),
  });

  try {
    await batch.commit();
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, `studentRecords/${uid}`);
  }

  return {
    uid,
    registrationNumber: cleanReg,
    nickname: cleanNick,
    email,
    subtopicScores,
    subtopicTimes,
    totalPoints,
    totalTimeSeconds,
    completedSqlIds,
  };
}

export async function saveSubtopicScoresBatch(
  current: StudentRecord,
  updates: Partial<Record<SubtopicKey, { points: number; timeSeconds: number }>>,
  newCompletedSqlIds?: string[]
): Promise<StudentRecord> {
  const nextScores: SubtopicScores = normalizeSubtopicScores(
    current.subtopicScores as Record<string, unknown>
  );
  const nextTimes: SubtopicTimes = normalizeSubtopicTimes(
    current.subtopicTimes as Record<string, unknown>
  );
  let changed = false;

  (Object.keys(updates) as SubtopicKey[]).forEach((key) => {
    if (!SUBTOPIC_KEYS.includes(key)) return;
    const rawUpdate = updates[key];
    if (!rawUpdate || typeof rawUpdate.points !== 'number') return;

    const boundedPts = Math.max(
      0,
      Math.min(MAX_SUBTOPIC_POINTS[key], Math.round(rawUpdate.points))
    );
    const boundedTime = Math.max(
      1,
      Math.min(MAX_SUBTOPIC_TIME_SECONDS, Math.round(rawUpdate.timeSeconds || 1))
    );

    if (boundedPts > nextScores[key]) {
      nextScores[key] = boundedPts;
      nextTimes[key] = boundedTime;
      changed = true;
    } else if (
      boundedPts === nextScores[key] &&
      boundedPts > 0 &&
      (nextTimes[key] === 0 || boundedTime < nextTimes[key])
    ) {
      nextTimes[key] = boundedTime;
      changed = true;
    }
  });

  const mergedSqlIds = Array.from(
    new Set([...(current.completedSqlIds || []), ...(newCompletedSqlIds || [])])
  ).slice(0, 12);

  if (!changed && mergedSqlIds.length === (current.completedSqlIds || []).length) {
    return current;
  }

  const totalPoints = computeTotalPoints(nextScores);
  const totalTimeSeconds = computeTotalTimeSeconds(nextTimes);
  const subtopicsCompleted = countCompletedSubtopics(nextScores);

  const batch = writeBatch(db);
  batch.update(doc(db, 'studentRecords', current.uid), {
    subtopicScores: nextScores,
    subtopicTimes: nextTimes,
    totalPoints,
    totalTimeSeconds,
    completedSqlIds: mergedSqlIds,
    updatedAt: serverTimestamp(),
  });

  batch.update(doc(db, 'leaderboard', current.uid), {
    nickname: current.nickname,
    totalPoints,
    totalTimeSeconds,
    subtopicsCompleted,
    updatedAt: serverTimestamp(),
  });

  try {
    await batch.commit();
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, `studentRecords/${current.uid}`);
  }

  return {
    ...current,
    subtopicScores: nextScores,
    subtopicTimes: nextTimes,
    totalPoints,
    totalTimeSeconds,
    completedSqlIds: mergedSqlIds,
  };
}

export function subscribeToLeaderboard(
  onData: (entries: LeaderboardEntry[]) => void,
  onError: (err: Error) => void
): Unsubscribe {
  const path = 'leaderboard';
  const q = query(
    collection(db, path),
    orderBy('totalPoints', 'desc'),
    limit(100)
  );

  return onSnapshot(
    q,
    (snapshot) => {
      const rows: LeaderboardEntry[] = snapshot.docs.map((d) => {
        const data = d.data();
        return {
          uid: d.id,
          nickname: String(data.nickname || 'Player'),
          totalPoints: Number(data.totalPoints || 0),
          totalTimeSeconds: Number(data.totalTimeSeconds || 0),
          subtopicsCompleted: Number(data.subtopicsCompleted || 0),
          updatedAt: data.updatedAt,
        };
      });
      rows.sort(compareLeaderboardRank);
      onData(rows);
    },
    (error) => {
      try {
        handleFirestoreError(error, OperationType.LIST, path);
      } catch (wrapped) {
        onError(wrapped instanceof Error ? wrapped : new Error(String(wrapped)));
      }
    }
  );
}

export async function fetchAllStudentRecordsForLecturer(): Promise<StudentRecord[]> {
  if (auth.currentUser?.email !== LECTURER_EMAIL) {
    throw new Error('Only the course lecturer can access student assessment records.');
  }
  const path = 'studentRecords';
  try {
    const q = query(collection(db, path), orderBy('totalPoints', 'desc'), limit(100));
    const snap = await getDocs(q);
    const rows = snap.docs.map((d) => {
      const data = d.data() as StudentRecord & { subtopicTimes?: Record<string, unknown> };
      const subtopicScores = normalizeSubtopicScores(data.subtopicScores as Record<string, unknown>);
      const subtopicTimes = normalizeSubtopicTimes(data.subtopicTimes as Record<string, unknown>);
      return {
        ...data,
        uid: d.id,
        subtopicScores,
        subtopicTimes,
        totalPoints: computeTotalPoints(subtopicScores),
        totalTimeSeconds: computeTotalTimeSeconds(subtopicTimes),
        completedSqlIds: Array.isArray(data.completedSqlIds) ? data.completedSqlIds.slice(0, 12) : [],
      };
    });
    rows.sort((a, b) =>
      compareLeaderboardRank(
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
      )
    );
    return rows;
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function deleteStudentAssessmentEntry(targetUid: string): Promise<void> {
  if (auth.currentUser?.email !== LECTURER_EMAIL) {
    throw new Error('Unauthorized.');
  }
  const batch = writeBatch(db);
  batch.delete(doc(db, 'studentRecords', targetUid));
  batch.delete(doc(db, 'leaderboard', targetUid));
  try {
    await batch.commit();
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, `studentRecords/${targetUid}`);
  }
}
