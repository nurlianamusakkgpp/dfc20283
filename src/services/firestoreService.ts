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
  LeaderboardEntry,
  MAX_SUBTOPIC_POINTS,
  SUBTOPIC_KEYS,
  StudentRecord,
  SubtopicKey,
  SubtopicScores,
} from '../types/game';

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

export function computeTotalPoints(scores: SubtopicScores): number {
  return SUBTOPIC_KEYS.reduce((sum, key) => sum + (scores[key] || 0), 0);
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
    const data = snap.data() as StudentRecord;
    const subtopicScores = normalizeSubtopicScores(data.subtopicScores as Record<string, unknown>);
    return {
      ...data,
      uid: snap.id,
      subtopicScores,
      totalPoints: computeTotalPoints(subtopicScores),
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
  const completedSqlIds = existingRecord?.completedSqlIds?.slice(0, 12) || [];
  const totalPoints = computeTotalPoints(subtopicScores);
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
    totalPoints,
    completedSqlIds,
    updatedAt: serverTimestamp(),
  });

  batch.set(leaderboardRef, {
    nickname: cleanNick,
    totalPoints,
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
    totalPoints,
    completedSqlIds,
  };
}

export async function saveSubtopicScoresBatch(
  current: StudentRecord,
  updates: Partial<Record<SubtopicKey, number>>,
  newCompletedSqlIds?: string[]
): Promise<StudentRecord> {
  const nextScores: SubtopicScores = normalizeSubtopicScores(
    current.subtopicScores as Record<string, unknown>
  );
  let changed = false;

  (Object.keys(updates) as SubtopicKey[]).forEach((key) => {
    if (!SUBTOPIC_KEYS.includes(key)) return;
    const rawVal = updates[key];
    if (typeof rawVal !== 'number') return;
    const bounded = Math.max(0, Math.min(MAX_SUBTOPIC_POINTS[key], Math.round(rawVal)));
    if (bounded > nextScores[key]) {
      nextScores[key] = bounded;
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
  const subtopicsCompleted = countCompletedSubtopics(nextScores);

  const batch = writeBatch(db);
  batch.update(doc(db, 'studentRecords', current.uid), {
    subtopicScores: nextScores,
    totalPoints,
    completedSqlIds: mergedSqlIds,
    updatedAt: serverTimestamp(),
  });

  batch.update(doc(db, 'leaderboard', current.uid), {
    nickname: current.nickname,
    totalPoints,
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
    totalPoints,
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
    limit(50)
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
          subtopicsCompleted: Number(data.subtopicsCompleted || 0),
          updatedAt: data.updatedAt,
        };
      });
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
    return snap.docs.map((d) => {
      const data = d.data() as StudentRecord;
      const subtopicScores = normalizeSubtopicScores(data.subtopicScores as Record<string, unknown>);
      return {
        ...data,
        uid: d.id,
        subtopicScores,
        totalPoints: computeTotalPoints(subtopicScores),
        completedSqlIds: Array.isArray(data.completedSqlIds) ? data.completedSqlIds.slice(0, 12) : [],
      };
    });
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
