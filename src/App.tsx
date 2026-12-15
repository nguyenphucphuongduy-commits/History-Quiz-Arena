import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ESSAY_CLOZE_QUESTIONS,
  MCQ_QUESTIONS,
  TRUE_FALSE_QUESTIONS,
} from './data/questions';
import {
  EssayBlankRecord,
  EssayClozeQuestion,
  GameMode,
  McqAnswerRecord,
  PlayerProfile,
  RunSummary,
  Screen,
  ShuffledMcqQuestion,
  TfStatementRecord,
  TimerOption,
  TrueFalseQuestion,
} from './types/quiz';
import {
  DEFAULT_PROFILE,
  getLevelInfo,
  loadProfile,
  saveProfile,
} from './utils/gamification';
import { buildShuffledMcqDeck, fisherYatesShuffle } from './utils/shuffle';
import {
  playClickSound,
  playFinishSound,
  playLevelUpSound,
} from './utils/audio';
import { onAuthStateChanged } from 'firebase/auth';
import {
  auth,
  signInWithGoogle,
  signOutUser,
  testFirestoreConnection,
  type User,
} from './firebase';
import {
  fetchPlayerCloudEntry,
  syncPlayerToLeaderboard,
} from './utils/leaderboard';
import { Header } from './components/Header';
import { HomeView } from './components/HomeView';
import { McqArenaView } from './components/McqArenaView';
import { TrueFalseArenaView } from './components/TrueFalseArenaView';
import { EssayClozeView } from './components/EssayClozeView';
import { ResultsView } from './components/ResultsView';
import { LevelUpModal } from './components/LevelUpModal';
import { StatsModal } from './components/StatsModal';
import { LeaderboardModal } from './components/LeaderboardModal';
import { LofiBar } from './components/LofiBar';

export default function App() {
  const [profile, setProfile] = useState<PlayerProfile>(() => loadProfile());
  const [screen, setScreen] = useState<Screen>('home');
  const [selectedMode, setSelectedMode] = useState<GameMode>('mcq');
  const [selectedTimer, setSelectedTimer] = useState<TimerOption>(
    () => loadProfile().settings.defaultTimer,
  );

  // Unique run ID forces fresh remount of active quiz components on every replay
  const [runId, setRunId] = useState(0);
  const [activeMode, setActiveMode] = useState<GameMode>('mcq');
  const [isRetryRun, setIsRetryRun] = useState(false);
  const [mcqDeck, setMcqDeck] = useState<ShuffledMcqQuestion[]>([]);
  const [tfDeck, setTfDeck] = useState<TrueFalseQuestion[]>([]);
  const [essayDeck, setEssayDeck] = useState<EssayClozeQuestion[]>([]);
  const [lastSummary, setLastSummary] = useState<RunSummary | null>(null);

  const [showStatsModal, setShowStatsModal] = useState(false);
  const [showLeaderboardModal, setShowLeaderboardModal] = useState(false);
  const [levelUpToShow, setLevelUpToShow] = useState<number | null>(null);

  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [authToast, setAuthToast] = useState<string | null>(null);

  const levelBeforeRunRef = useRef<number>(getLevelInfo(profile.totalXp).level);
  const earnedXpDuringRunRef = useRef<number>(0);
  const profileRef = useRef<PlayerProfile>(profile);
  profileRef.current = profile;

  const levelInfo = useMemo(
    () => getLevelInfo(profile.totalXp),
    [profile.totalXp],
  );

  const soundEnabled = profile.settings.soundEnabled;
  const effectsEnabled = profile.settings.effectsEnabled;

  useEffect(() => {
    saveProfile(profile);
  }, [profile]);

  // Verify Firestore connection on startup and observe Google auth state
  useEffect(() => {
    void testFirestoreConnection();
    const unsub = onAuthStateChanged(auth, (user) => {
      setCurrentUser(user);
      setAuthReady(true);
      if (user && user.emailVerified) {
        void (async () => {
          try {
            const cloud = await fetchPlayerCloudEntry(user.uid);
            const local = profileRef.current;
            const mergedProfile: PlayerProfile = cloud
              ? {
                  ...local,
                  totalXp: Math.max(local.totalXp, cloud.totalXp),
                  totalGamesPlayed: Math.max(
                    local.totalGamesPlayed,
                    cloud.totalGamesPlayed,
                  ),
                  totalCorrect: Math.max(local.totalCorrect, cloud.totalCorrect),
                  totalAnswered: Math.max(
                    local.totalAnswered,
                    cloud.totalAnswered,
                  ),
                  bestStreakAllTime: Math.max(
                    local.bestStreakAllTime,
                    cloud.bestStreakAllTime,
                  ),
                }
              : local;

            if (cloud) {
              setProfile((prev) => ({
                ...prev,
                totalXp: Math.max(prev.totalXp, cloud.totalXp),
                totalGamesPlayed: Math.max(
                  prev.totalGamesPlayed,
                  cloud.totalGamesPlayed,
                ),
                totalCorrect: Math.max(prev.totalCorrect, cloud.totalCorrect),
                totalAnswered: Math.max(
                  prev.totalAnswered,
                  cloud.totalAnswered,
                ),
                bestStreakAllTime: Math.max(
                  prev.bestStreakAllTime,
                  cloud.bestStreakAllTime,
                ),
              }));
            }

            await syncPlayerToLeaderboard(user, mergedProfile, cloud);
          } catch {
            // Silently ignore initial sync errors; logged by handleFirestoreError
          }
        })();
      }
    });
    return unsub;
  }, []);

  const showToast = useCallback((msg: string) => {
    setAuthToast(msg);
    window.setTimeout(() => {
      setAuthToast((prev) => (prev === msg ? null : prev));
    }, 3200);
  }, []);

  const handleSignIn = useCallback(async () => {
    playClickSound(soundEnabled);
    try {
      const user = await signInWithGoogle();
      if (user) {
        showToast(`Xin chào, ${user.displayName || 'bạn'}!`);
      }
    } catch {
      showToast('Không thể đăng nhập lúc này. Vui lòng thử lại.');
    }
  }, [showToast, soundEnabled]);

  const handleSignOut = useCallback(async () => {
    playClickSound(soundEnabled);
    try {
      await signOutUser();
      showToast('Đã đăng xuất tài khoản.');
    } catch {
      showToast('Đăng xuất chưa thành công. Vui lòng thử lại.');
    }
  }, [showToast, soundEnabled]);

  const handleToggleSound = useCallback(() => {
    setProfile((prev) => {
      const next = !prev.settings.soundEnabled;
      if (next) playClickSound(true);
      return {
        ...prev,
        settings: { ...prev.settings, soundEnabled: next },
      };
    });
  }, []);

  const handleToggleEffects = useCallback(() => {
    playClickSound(soundEnabled);
    setProfile((prev) => ({
      ...prev,
      settings: {
        ...prev.settings,
        effectsEnabled: !prev.settings.effectsEnabled,
      },
    }));
  }, [soundEnabled]);

  const handleSelectTimer = useCallback(
    (timer: TimerOption) => {
      playClickSound(soundEnabled);
      setSelectedTimer(timer);
      setProfile((prev) => ({
        ...prev,
        settings: { ...prev.settings, defaultTimer: timer },
      }));
    },
    [soundEnabled],
  );

  const handleSelectMode = useCallback(
    (mode: GameMode) => {
      playClickSound(soundEnabled);
      setSelectedMode(mode);
    },
    [soundEnabled],
  );

  const startFreshRun = useCallback(
    (
      mode: GameMode,
      options?: {
        retryMcqIds?: number[];
        retryTfIds?: number[];
        retryEssayIds?: number[];
      },
    ) => {
      playClickSound(soundEnabled);
      levelBeforeRunRef.current = getLevelInfo(profile.totalXp).level;
      earnedXpDuringRunRef.current = 0;
      setActiveMode(mode);
      setRunId((id) => id + 1);
      setLastSummary(null);

      const retryRun = Boolean(
        (options?.retryMcqIds && options.retryMcqIds.length > 0) ||
          (options?.retryTfIds && options.retryTfIds.length > 0) ||
          (options?.retryEssayIds && options.retryEssayIds.length > 0),
      );
      setIsRetryRun(retryRun);

      if (mode === 'mcq' || mode === 'practice_mcq') {
        const sourceQuestions =
          options?.retryMcqIds && options.retryMcqIds.length > 0
            ? MCQ_QUESTIONS.filter((q) => options.retryMcqIds!.includes(q.id))
            : MCQ_QUESTIONS;
        setMcqDeck(buildShuffledMcqDeck(sourceQuestions));
        setScreen('playing_mcq');
      } else if (mode === 'essay_cloze') {
        const sourceEssay =
          options?.retryEssayIds && options.retryEssayIds.length > 0
            ? ESSAY_CLOZE_QUESTIONS.filter((q) =>
                options.retryEssayIds!.includes(q.id),
              )
            : ESSAY_CLOZE_QUESTIONS;
        setEssayDeck(sourceEssay);
        setScreen('playing_essay');
      } else {
        const sourceTf =
          options?.retryTfIds && options.retryTfIds.length > 0
            ? TRUE_FALSE_QUESTIONS.filter((q) =>
                options.retryTfIds!.includes(q.id),
              )
            : TRUE_FALSE_QUESTIONS;
        setTfDeck(fisherYatesShuffle(sourceTf));
        setScreen('playing_tf');
      }

      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [profile.totalXp, soundEnabled],
  );

  const handleStartGame = useCallback(() => {
    startFreshRun(selectedMode);
  }, [selectedMode, startFreshRun]);

  // Increment XP live as the student answers correctly
  const handleXpStep = useCallback(
    (xpDelta: number) => {
      if (xpDelta <= 0) return;
      earnedXpDuringRunRef.current += xpDelta;
      setProfile((prev) => {
        const oldLevel = getLevelInfo(prev.totalXp).level;
        const nextTotalXp = prev.totalXp + xpDelta;
        const newLevel = getLevelInfo(nextTotalXp).level;
        if (newLevel > oldLevel) {
          setLevelUpToShow(newLevel);
          playLevelUpSound(prev.settings.soundEnabled);
        }
        return {
          ...prev,
          totalXp: nextTotalXp,
        };
      });
    },
    [],
  );

  const finalizeMcqRun = useCallback(
    (
      records: McqAnswerRecord[],
      bestStreak: number,
      durationSeconds: number,
    ) => {
      const correctCount = records.filter((r) => r.isCorrect).length;
      const totalItems = records.length;
      const wrongCount = totalItems - correctCount;
      const accuracy =
        totalItems > 0 ? Math.round((correctCount / totalItems) * 100) : 0;
      const totalXpEarned = records.reduce((sum, r) => sum + r.xpEarned, 0);
      const comboBonusTotal = records.reduce((sum, r) => sum + r.comboBonus, 0);

      const levelBefore = levelBeforeRunRef.current;
      const levelAfter = getLevelInfo(profile.totalXp).level;

      const summary: RunSummary = {
        mode: activeMode,
        isRetryRun,
        totalItems,
        correctCount,
        wrongCount,
        accuracy,
        totalXpEarned,
        comboBonusTotal,
        bestStreak,
        durationSeconds,
        levelBefore,
        levelAfter,
        mcqRecords: records,
        tfRecords: [],
        finishedAt: Date.now(),
      };

      setProfile((prev) => {
        const updated: PlayerProfile = {
          ...prev,
          totalGamesPlayed: prev.totalGamesPlayed + 1,
          totalCorrect: prev.totalCorrect + correctCount,
          totalAnswered: prev.totalAnswered + totalItems,
          bestStreakAllTime: Math.max(prev.bestStreakAllTime, bestStreak),
          history: [
            {
              id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
              mode: activeMode,
              accuracy,
              correctCount,
              totalItems,
              xpEarned: totalXpEarned,
              durationSeconds,
              finishedAt: Date.now(),
            },
            ...prev.history,
          ].slice(0, 15),
        };
        if (currentUser && currentUser.emailVerified) {
          void syncPlayerToLeaderboard(currentUser, updated).catch(() => {});
        }
        return updated;
      });

      playFinishSound(soundEnabled);
      setLastSummary(summary);
      setScreen('results');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [activeMode, currentUser, isRetryRun, profile.totalXp, soundEnabled],
  );

  const finalizeTfRun = useCallback(
    (
      records: TfStatementRecord[],
      bestStreak: number,
      durationSeconds: number,
    ) => {
      const correctCount = records.filter((r) => r.isCorrect).length;
      const totalItems = records.length;
      const wrongCount = totalItems - correctCount;
      const accuracy =
        totalItems > 0 ? Math.round((correctCount / totalItems) * 100) : 0;
      const totalXpEarned = records.reduce((sum, r) => sum + r.xpEarned, 0);
      const comboBonusTotal = records.reduce((sum, r) => sum + r.comboBonus, 0);

      const levelBefore = levelBeforeRunRef.current;
      const levelAfter = getLevelInfo(profile.totalXp).level;

      const summary: RunSummary = {
        mode: activeMode,
        isRetryRun,
        totalItems,
        correctCount,
        wrongCount,
        accuracy,
        totalXpEarned,
        comboBonusTotal,
        bestStreak,
        durationSeconds,
        levelBefore,
        levelAfter,
        mcqRecords: [],
        tfRecords: records,
        finishedAt: Date.now(),
      };

      setProfile((prev) => {
        const updated: PlayerProfile = {
          ...prev,
          totalGamesPlayed: prev.totalGamesPlayed + 1,
          totalCorrect: prev.totalCorrect + correctCount,
          totalAnswered: prev.totalAnswered + totalItems,
          bestStreakAllTime: Math.max(prev.bestStreakAllTime, bestStreak),
          history: [
            {
              id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
              mode: activeMode,
              accuracy,
              correctCount,
              totalItems,
              xpEarned: totalXpEarned,
              durationSeconds,
              finishedAt: Date.now(),
            },
            ...prev.history,
          ].slice(0, 15),
        };
        if (currentUser && currentUser.emailVerified) {
          void syncPlayerToLeaderboard(currentUser, updated).catch(() => {});
        }
        return updated;
      });

      playFinishSound(soundEnabled);
      setLastSummary(summary);
      setScreen('results');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [activeMode, currentUser, isRetryRun, profile.totalXp, soundEnabled],
  );

  const finalizeEssayRun = useCallback(
    (
      records: EssayBlankRecord[],
      bestStreak: number,
      durationSeconds: number,
    ) => {
      const correctCount = records.filter((r) => r.isCorrect).length;
      const totalItems = records.length;
      const wrongCount = totalItems - correctCount;
      const accuracy =
        totalItems > 0 ? Math.round((correctCount / totalItems) * 100) : 0;
      const totalXpEarned = records.reduce((sum, r) => sum + r.xpEarned, 0);
      const comboBonusTotal = records.reduce((sum, r) => sum + r.comboBonus, 0);

      const levelBefore = levelBeforeRunRef.current;
      const levelAfter = getLevelInfo(profile.totalXp).level;

      const summary: RunSummary = {
        mode: activeMode,
        isRetryRun,
        totalItems,
        correctCount,
        wrongCount,
        accuracy,
        totalXpEarned,
        comboBonusTotal,
        bestStreak,
        durationSeconds,
        levelBefore,
        levelAfter,
        mcqRecords: [],
        tfRecords: [],
        essayRecords: records,
        finishedAt: Date.now(),
      };

      setProfile((prev) => {
        const updated: PlayerProfile = {
          ...prev,
          totalGamesPlayed: prev.totalGamesPlayed + 1,
          totalCorrect: prev.totalCorrect + correctCount,
          totalAnswered: prev.totalAnswered + totalItems,
          bestStreakAllTime: Math.max(prev.bestStreakAllTime, bestStreak),
          history: [
            {
              id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
              mode: activeMode,
              accuracy,
              correctCount,
              totalItems,
              xpEarned: totalXpEarned,
              durationSeconds,
              finishedAt: Date.now(),
            },
            ...prev.history,
          ].slice(0, 15),
        };
        if (currentUser && currentUser.emailVerified) {
          void syncPlayerToLeaderboard(currentUser, updated).catch(() => {});
        }
        return updated;
      });

      playFinishSound(soundEnabled);
      setLastSummary(summary);
      setScreen('results');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [activeMode, currentUser, isRetryRun, profile.totalXp, soundEnabled],
  );

  const handleRetryWrong = useCallback(() => {
    if (!lastSummary) return;
    if (lastSummary.mcqRecords.length > 0) {
      const wrongIds = Array.from(
        new Set(
          lastSummary.mcqRecords
            .filter((r) => !r.isCorrect)
            .map((r) => r.questionId),
        ),
      );
      if (wrongIds.length > 0) {
        startFreshRun('practice_mcq', { retryMcqIds: wrongIds });
      }
    } else if (lastSummary.tfRecords.length > 0) {
      const wrongQuestionIds = Array.from(
        new Set(
          lastSummary.tfRecords
            .filter((r) => !r.isCorrect)
            .map((r) => r.questionId),
        ),
      );
      if (wrongQuestionIds.length > 0) {
        startFreshRun('practice_tf', { retryTfIds: wrongQuestionIds });
      }
    } else if (lastSummary.essayRecords && lastSummary.essayRecords.length > 0) {
      const wrongQuestionIds = Array.from(
        new Set(
          lastSummary.essayRecords
            .filter((r) => !r.isCorrect)
            .map((r) => r.questionId),
        ),
      );
      if (wrongQuestionIds.length > 0) {
        startFreshRun('essay_cloze', { retryEssayIds: wrongQuestionIds });
      }
    }
  }, [lastSummary, startFreshRun]);

  const handleGoHome = useCallback(() => {
    playClickSound(soundEnabled);
    setScreen('home');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [soundEnabled]);

  const handleResetProgress = useCallback(() => {
    playClickSound(soundEnabled);
    setProfile((prev) => ({
      ...DEFAULT_PROFILE,
      settings: prev.settings,
    }));
    setShowStatsModal(false);
  }, [soundEnabled]);

  return (
    <div className="flex min-h-screen flex-col">
      <Header
        screen={screen}
        levelInfo={levelInfo}
        soundEnabled={soundEnabled}
        effectsEnabled={effectsEnabled}
        currentUser={currentUser}
        authReady={authReady}
        onToggleSound={handleToggleSound}
        onToggleEffects={handleToggleEffects}
        onOpenStats={() => {
          playClickSound(soundEnabled);
          setShowStatsModal(true);
        }}
        onOpenLeaderboard={() => {
          playClickSound(soundEnabled);
          setShowLeaderboardModal(true);
        }}
        onSignIn={() => void handleSignIn()}
        onSignOut={() => void handleSignOut()}
        onGoHome={handleGoHome}
      />

      {authToast && (
        <div className="fixed left-1/2 top-20 z-50 -translate-x-1/2 rounded-2xl border border-lavender-200 bg-white/95 px-4 py-2.5 text-sm font-semibold text-plum-900 shadow-lg backdrop-blur-md">
          {authToast}
        </div>
      )}

      <main className="flex-1">
        {screen === 'home' && (
          <HomeView
            profile={profile}
            levelInfo={levelInfo}
            selectedMode={selectedMode}
            selectedTimer={selectedTimer}
            effectsEnabled={effectsEnabled}
            onSelectMode={handleSelectMode}
            onSelectTimer={handleSelectTimer}
            onStartGame={handleStartGame}
            onOpenStats={() => {
              playClickSound(soundEnabled);
              setShowStatsModal(true);
            }}
          />
        )}

        {screen === 'playing_mcq' && (
          <McqArenaView
            key={`mcq-${runId}`}
            deck={mcqDeck}
            isPractice={activeMode === 'practice_mcq'}
            isRetryRun={isRetryRun}
            timerSeconds={selectedTimer}
            soundEnabled={soundEnabled}
            effectsEnabled={effectsEnabled}
            onComplete={finalizeMcqRun}
            onExit={handleGoHome}
            onXpStep={handleXpStep}
          />
        )}

        {screen === 'playing_tf' && (
          <TrueFalseArenaView
            key={`tf-${runId}`}
            deck={tfDeck}
            isPractice={activeMode === 'practice_tf'}
            isRetryRun={isRetryRun}
            timerSeconds={selectedTimer}
            soundEnabled={soundEnabled}
            effectsEnabled={effectsEnabled}
            onComplete={finalizeTfRun}
            onExit={handleGoHome}
            onXpStep={handleXpStep}
          />
        )}

        {screen === 'playing_essay' && (
          <EssayClozeView
            key={`essay-${runId}`}
            deck={essayDeck}
            isRetryRun={isRetryRun}
            soundEnabled={soundEnabled}
            effectsEnabled={effectsEnabled}
            onComplete={finalizeEssayRun}
            onExit={handleGoHome}
            onXpStep={handleXpStep}
          />
        )}

        {screen === 'results' && lastSummary && (
          <ResultsView
            summary={lastSummary}
            totalXpAfter={profile.totalXp}
            effectsEnabled={effectsEnabled}
            onPlayAgain={() => startFreshRun(activeMode)}
            onRetryWrong={handleRetryWrong}
            onGoHome={handleGoHome}
          />
        )}
      </main>

      <footer className="mt-auto border-t border-lavender-200/60 py-5 text-center text-xs text-plum-500">
        History Quiz Arena – Lịch Sử 11 · Học kỳ I (2026–2027) · Lưu tiến trình
        tự động trên trình duyệt
      </footer>

      {levelUpToShow !== null && (
        <LevelUpModal
          level={levelUpToShow}
          effectsEnabled={effectsEnabled}
          onClose={() => setLevelUpToShow(null)}
        />
      )}

      {showStatsModal && (
        <StatsModal
          profile={profile}
          levelInfo={levelInfo}
          effectsEnabled={effectsEnabled}
          onClose={() => setShowStatsModal(false)}
          onResetProgress={handleResetProgress}
        />
      )}

      {showLeaderboardModal && (
        <LeaderboardModal
          currentUser={currentUser}
          effectsEnabled={effectsEnabled}
          onClose={() => setShowLeaderboardModal(false)}
          onSignIn={() => void handleSignIn()}
        />
      )}

      <LofiBar />
    </div>
  );
}
