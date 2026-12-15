import { LevelInfo, PlayerProfile } from '../types/quiz';

export const BASE_XP_CORRECT = 100;
export const COMBO_STEP_XP = 20;
export const COMBO_MAX_BONUS = 100;

const STORAGE_KEY = 'history_quiz_arena_11_v1';

export const LEVEL_TITLES: Array<{ minLevel: number; title: string; badge: string }> = [
  { minLevel: 1, title: 'Tân binh Lịch sử', badge: 'Khởi đầu' },
  { minLevel: 2, title: 'Người tìm Dấu ấn', badge: 'Cấp 2+' },
  { minLevel: 3, title: 'Học giả Khởi động', badge: 'Cấp 3+' },
  { minLevel: 4, title: 'Nhà Nghiên cứu Trẻ', badge: 'Cấp 4+' },
  { minLevel: 5, title: 'Chuyên gia Thế kỉ XX', badge: 'Cấp 5+' },
  { minLevel: 7, title: 'Cố vấn Đề cương', badge: 'Cấp 7+' },
  { minLevel: 9, title: 'Bậc thầy Sử học', badge: 'Cấp 9+' },
  { minLevel: 12, title: 'Huyền thoại Quiz Arena', badge: 'Cấp 12+' },
];

export const DEFAULT_PROFILE: PlayerProfile = {
  totalXp: 0,
  totalGamesPlayed: 0,
  totalCorrect: 0,
  totalAnswered: 0,
  bestStreakAllTime: 0,
  history: [],
  settings: {
    soundEnabled: true,
    effectsEnabled: true,
    defaultTimer: 20,
  },
};

/**
 * Total cumulative XP required to reach a given level (level >= 1).
 * L1: 0, L2: 500, L3: 1100, L4: 1800, L5: 2600, ...
 */
export function xpForLevel(level: number): number {
  if (level <= 1) return 0;
  let total = 0;
  for (let l = 1; l < level; l += 1) {
    total += 400 + l * 100;
  }
  return total;
}

export function getTitleForLevel(level: number): string {
  let matched = LEVEL_TITLES[0].title;
  for (const item of LEVEL_TITLES) {
    if (level >= item.minLevel) {
      matched = item.title;
    }
  }
  return matched;
}

export function getLevelInfo(totalXp: number): LevelInfo {
  const safeXp = Math.max(0, Math.floor(totalXp));
  let level = 1;
  while (safeXp >= xpForLevel(level + 1)) {
    level += 1;
  }
  const currentLevelXp = xpForLevel(level);
  const nextLevelXp = xpForLevel(level + 1);
  const xpIntoLevel = safeXp - currentLevelXp;
  const xpNeededForNext = nextLevelXp - currentLevelXp;
  const progressPercent = Math.min(
    100,
    Math.round((xpIntoLevel / Math.max(1, xpNeededForNext)) * 100),
  );

  return {
    level,
    title: getTitleForLevel(level),
    currentLevelXp,
    nextLevelXp,
    xpIntoLevel,
    xpNeededForNext,
    progressPercent,
  };
}

/**
 * Calculates XP awarded for a correct answer given the new streak count.
 * Streak 1 => 100 XP (0 bonus)
 * Streak 2 => 120 XP (+20 combo)
 * Streak 3 => 140 XP (+40 combo)
 * ... capped at +100 combo bonus.
 */
export function calculateAnswerXp(newStreak: number): {
  baseXp: number;
  comboBonus: number;
  total: number;
} {
  if (newStreak <= 0) {
    return { baseXp: 0, comboBonus: 0, total: 0 };
  }
  const comboBonus = Math.min(
    Math.max(0, newStreak - 1) * COMBO_STEP_XP,
    COMBO_MAX_BONUS,
  );
  return {
    baseXp: BASE_XP_CORRECT,
    comboBonus,
    total: BASE_XP_CORRECT + comboBonus,
  };
}

export function formatDuration(seconds: number): string {
  const safe = Math.max(0, Math.floor(seconds));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  if (mins === 0) return `${secs}s`;
  return `${mins}p ${secs.toString().padStart(2, '0')}s`;
}

export function formatClock(seconds: number): string {
  const safe = Math.max(0, Math.floor(seconds));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
}

export function loadProfile(): PlayerProfile {
  if (typeof window === 'undefined') return DEFAULT_PROFILE;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PROFILE;
    const parsed = JSON.parse(raw) as Partial<PlayerProfile>;
    return {
      totalXp: typeof parsed.totalXp === 'number' ? parsed.totalXp : 0,
      totalGamesPlayed:
        typeof parsed.totalGamesPlayed === 'number' ? parsed.totalGamesPlayed : 0,
      totalCorrect:
        typeof parsed.totalCorrect === 'number' ? parsed.totalCorrect : 0,
      totalAnswered:
        typeof parsed.totalAnswered === 'number' ? parsed.totalAnswered : 0,
      bestStreakAllTime:
        typeof parsed.bestStreakAllTime === 'number'
          ? parsed.bestStreakAllTime
          : 0,
      history: Array.isArray(parsed.history) ? parsed.history.slice(0, 15) : [],
      settings: {
        soundEnabled: parsed.settings?.soundEnabled ?? true,
        effectsEnabled: parsed.settings?.effectsEnabled ?? true,
        defaultTimer:
          parsed.settings?.defaultTimer !== undefined
            ? parsed.settings.defaultTimer
            : 20,
      },
    };
  } catch {
    return DEFAULT_PROFILE;
  }
}

export function saveProfile(profile: PlayerProfile): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(profile));
  } catch {
    // Ignore storage quota errors gracefully
  }
}
