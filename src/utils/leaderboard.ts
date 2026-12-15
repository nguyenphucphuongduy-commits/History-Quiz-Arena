import {
  collection,
  doc,
  getDoc,
  getDocs,
  limit,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
  type Timestamp,
} from 'firebase/firestore';
import {
  db,
  handleFirestoreError,
  OperationType,
  type User,
} from '../firebase';
import { PlayerProfile } from '../types/quiz';
import { getLevelInfo } from './gamification';

export interface LeaderboardEntry {
  userId: string;
  displayName: string;
  photoURL: string;
  totalXp: number;
  level: number;
  title: string;
  totalGamesPlayed: number;
  totalCorrect: number;
  totalAnswered: number;
  accuracy: number;
  bestStreakAllTime: number;
  isPublic: boolean;
  updatedAt?: Timestamp | null;
}

const LEADERBOARD_COLLECTION = 'leaderboard';

function sanitizeDisplayName(name: string | null | undefined): string {
  const cleaned = (name || 'Học sinh ẩn danh').trim().replace(/\s+/g, ' ');
  return cleaned.slice(0, 60) || 'Học sinh ẩn danh';
}

function sanitizePhotoUrl(url: string | null | undefined): string {
  if (!url) return '';
  return url.trim().slice(0, 500);
}

function clamp(n: number, min: number, max: number): number {
  if (!Number.isFinite(n)) return min;
  return Math.max(min, Math.min(max, Math.floor(n)));
}

/**
 * Fetches top players from the public leaderboard (bounded by limit(50)).
 */
export async function fetchLeaderboard(
  maxRows = 50,
): Promise<LeaderboardEntry[]> {
  try {
    const q = query(
      collection(db, LEADERBOARD_COLLECTION),
      where('isPublic', '==', true),
      orderBy('totalXp', 'desc'),
      limit(clamp(maxRows, 1, 50)),
    );
    const snapshot = await getDocs(q);
    return snapshot.docs.map((d) => d.data() as LeaderboardEntry);
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, LEADERBOARD_COLLECTION);
  }
}

/**
 * Fetches a single signed-in player's cloud record (for merging local + cloud XP).
 */
export async function fetchPlayerCloudEntry(
  userId: string,
): Promise<LeaderboardEntry | null> {
  const path = `${LEADERBOARD_COLLECTION}/${userId}`;
  try {
    const snap = await getDoc(doc(db, LEADERBOARD_COLLECTION, userId));
    if (!snap.exists()) return null;
    return snap.data() as LeaderboardEntry;
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, path);
  }
}

/**
 * Creates or updates the signed-in user's leaderboard entry.
 * Uses strict blueprint-aligned validation and never decreases totalXp.
 */
export async function syncPlayerToLeaderboard(
  user: User,
  profile: PlayerProfile,
  existingCloud?: LeaderboardEntry | null,
): Promise<void> {
  if (!user.emailVerified) return;

  const userId = user.uid;
  const path = `${LEADERBOARD_COLLECTION}/${userId}`;

  const mergedXp = clamp(
    Math.max(profile.totalXp, existingCloud?.totalXp ?? 0),
    0,
    10000000,
  );
  const levelInfo = getLevelInfo(mergedXp);
  const mergedAnswered = clamp(
    Math.max(profile.totalAnswered, existingCloud?.totalAnswered ?? 0),
    0,
    1000000,
  );
  const mergedCorrect = clamp(
    Math.min(
      mergedAnswered,
      Math.max(profile.totalCorrect, existingCloud?.totalCorrect ?? 0),
    ),
    0,
    1000000,
  );
  const accuracy =
    mergedAnswered > 0
      ? clamp(Math.round((mergedCorrect / mergedAnswered) * 100), 0, 100)
      : 0;
  const mergedGames = clamp(
    Math.max(profile.totalGamesPlayed, existingCloud?.totalGamesPlayed ?? 0),
    0,
    100000,
  );
  const mergedStreak = clamp(
    Math.max(profile.bestStreakAllTime, existingCloud?.bestStreakAllTime ?? 0),
    0,
    10000,
  );

  const payloadBase = {
    displayName: sanitizeDisplayName(
      user.displayName || existingCloud?.displayName || 'Người chơi',
    ),
    photoURL: sanitizePhotoUrl(user.photoURL || existingCloud?.photoURL || ''),
    totalXp: mergedXp,
    level: clamp(levelInfo.level, 1, 500),
    title: levelInfo.title.slice(0, 50),
    totalGamesPlayed: mergedGames,
    totalCorrect: mergedCorrect,
    totalAnswered: mergedAnswered,
    accuracy,
    bestStreakAllTime: mergedStreak,
    isPublic: true,
    updatedAt: serverTimestamp(),
  };

  try {
    const docRef = doc(db, LEADERBOARD_COLLECTION, userId);
    const snap = existingCloud !== undefined ? null : await getDoc(docRef);
    const exists = existingCloud !== undefined ? existingCloud !== null : Boolean(snap?.exists());

    if (!exists) {
      await setDoc(docRef, {
        userId,
        ...payloadBase,
      });
    } else {
      await updateDoc(docRef, payloadBase);
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}
