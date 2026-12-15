import { useCallback, useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  XCircle,
  Clock,
  Flame,
  Zap,
  AlertTriangle,
  LogOut,
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { OPTION_LETTERS } from '../data/questions';
import {
  McqAnswerRecord,
  ShuffledMcqQuestion,
  TimerOption,
} from '../types/quiz';
import { calculateAnswerXp } from '../utils/gamification';
import {
  playCorrectSound,
  playWrongSound,
  playTickSound,
  playClickSound,
} from '../utils/audio';

interface McqArenaViewProps {
  deck: ShuffledMcqQuestion[];
  isPractice: boolean;
  isRetryRun: boolean;
  timerSeconds: TimerOption;
  soundEnabled: boolean;
  effectsEnabled: boolean;
  onComplete: (
    records: McqAnswerRecord[],
    bestStreak: number,
    durationSeconds: number,
  ) => void;
  onExit: () => void;
  onXpStep: (xpDelta: number) => void;
}

export function McqArenaView({
  deck,
  isPractice,
  isRetryRun,
  timerSeconds,
  soundEnabled,
  effectsEnabled,
  onComplete,
  onExit,
  onXpStep,
}: McqArenaViewProps) {
  const effectiveTimer = isPractice ? 0 : timerSeconds;
  const totalQuestions = deck.length;

  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedDisplayIdx, setSelectedDisplayIdx] = useState<number | null>(
    null,
  );
  const [isLocked, setIsLocked] = useState(false);
  const [timedOut, setTimedOut] = useState(false);
  const [remaining, setRemaining] = useState<number>(effectiveTimer);
  const [streak, setStreak] = useState(0);
  const [bestStreak, setBestStreak] = useState(0);
  const [runXp, setRunXp] = useState(0);
  const [lastXpToast, setLastXpToast] = useState<{
    base: number;
    combo: number;
  } | null>(null);
  const [records, setRecords] = useState<McqAnswerRecord[]>([]);

  const startTimeRef = useRef<number>(Date.now());
  const lockedRef = useRef<boolean>(false);
  const advanceTimeoutRef = useRef<number | null>(null);
  const intervalRef = useRef<number | null>(null);
  const lastTickRef = useRef<number | null>(null);
  const completedRef = useRef<boolean>(false);

  const currentQuestion = deck[currentIndex];

  const clearAllTimers = useCallback(() => {
    if (intervalRef.current !== null) {
      window.clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
    if (advanceTimeoutRef.current !== null) {
      window.clearTimeout(advanceTimeoutRef.current);
      advanceTimeoutRef.current = null;
    }
  }, []);

  useEffect(() => {
    return () => clearAllTimers();
  }, [clearAllTimers]);

  const finishRun = useCallback(
    (finalRecords: McqAnswerRecord[], finalBestStreak: number) => {
      if (completedRef.current) return;
      completedRef.current = true;
      clearAllTimers();
      const elapsedSeconds = Math.max(
        1,
        Math.round((Date.now() - startTimeRef.current) / 1000),
      );
      onComplete(finalRecords, finalBestStreak, elapsedSeconds);
    },
    [clearAllTimers, onComplete],
  );

  const goToNext = useCallback(
    (latestRecords: McqAnswerRecord[], latestBestStreak: number) => {
      clearAllTimers();
      if (currentIndex + 1 >= totalQuestions) {
        finishRun(latestRecords, latestBestStreak);
        return;
      }
      lockedRef.current = false;
      lastTickRef.current = null;
      setSelectedDisplayIdx(null);
      setIsLocked(false);
      setTimedOut(false);
      setLastXpToast(null);
      setRemaining(effectiveTimer);
      setCurrentIndex((prev) => prev + 1);
    },
    [clearAllTimers, currentIndex, effectiveTimer, finishRun, totalQuestions],
  );

  const handleAnswer = useCallback(
    (displayIdx: number | null, isTimeout = false) => {
      if (lockedRef.current || !currentQuestion) return;
      lockedRef.current = true;
      clearAllTimers();

      const chosenOption =
        displayIdx !== null ? currentQuestion.options[displayIdx] : null;
      const isCorrect = !isTimeout && Boolean(chosenOption?.isCorrect);
      const correctOption =
        currentQuestion.options[currentQuestion.correctDisplayIndex];

      const newStreak = isCorrect ? streak + 1 : 0;
      const newBestStreak = Math.max(bestStreak, newStreak);
      const xpResult = isCorrect
        ? calculateAnswerXp(newStreak)
        : { baseXp: 0, comboBonus: 0, total: 0 };

      setSelectedDisplayIdx(displayIdx);
      setIsLocked(true);
      setTimedOut(isTimeout);
      setStreak(newStreak);
      setBestStreak(newBestStreak);
      setRunXp((prev) => prev + xpResult.total);

      if (isCorrect) {
        setLastXpToast({ base: xpResult.baseXp, combo: xpResult.comboBonus });
        playCorrectSound(soundEnabled, newStreak);
        onXpStep(xpResult.total);
      } else {
        setLastXpToast(null);
        playWrongSound(soundEnabled);
      }

      const record: McqAnswerRecord = {
        questionId: currentQuestion.id,
        questionText: currentQuestion.question,
        topic: currentQuestion.topic,
        selectedOptionText: chosenOption ? chosenOption.text : null,
        selectedDisplayIndex: displayIdx,
        correctOptionText: correctOption.text,
        correctDisplayIndex: currentQuestion.correctDisplayIndex,
        isCorrect,
        timedOut: isTimeout,
        xpEarned: xpResult.total,
        comboBonus: xpResult.comboBonus,
        shuffledOptions: currentQuestion.options,
      };

      const nextRecords = [...records, record];
      setRecords(nextRecords);

      // In timed quiz mode, auto-advance cleanly after feedback beat.
      // In Practice mode, let user inspect the answer and click "Câu tiếp theo".
      if (!isPractice) {
        const delayMs = isTimeout ? 1100 : isCorrect ? 850 : 1450;
        advanceTimeoutRef.current = window.setTimeout(() => {
          goToNext(nextRecords, newBestStreak);
        }, delayMs);
      }
    },
    [
      bestStreak,
      clearAllTimers,
      currentQuestion,
      goToNext,
      isPractice,
      onXpStep,
      records,
      soundEnabled,
      streak,
    ],
  );

  // Per-question countdown timer effect
  useEffect(() => {
    if (effectiveTimer <= 0 || isLocked) return;

    const deadline = Date.now() + effectiveTimer * 1000;
    setRemaining(effectiveTimer);
    lastTickRef.current = effectiveTimer;

    intervalRef.current = window.setInterval(() => {
      const leftMs = deadline - Date.now();
      const leftSec = Math.max(0, Math.ceil(leftMs / 1000));
      setRemaining(leftSec);

      if (leftSec > 0 && leftSec <= 5 && lastTickRef.current !== leftSec) {
        lastTickRef.current = leftSec;
        playTickSound(soundEnabled);
      }

      if (leftMs <= 0) {
        if (intervalRef.current !== null) {
          window.clearInterval(intervalRef.current);
          intervalRef.current = null;
        }
        handleAnswer(null, true);
      }
    }, 150);

    return () => {
      if (intervalRef.current !== null) {
        window.clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    };
  }, [currentIndex, effectiveTimer, isLocked, handleAnswer, soundEnabled]);

  // Keyboard shortcuts: A/B/C/D or 1/2/3/4, and Enter for next in Practice mode
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (
        event.target instanceof HTMLInputElement ||
        event.target instanceof HTMLTextAreaElement
      ) {
        return;
      }
      const key = event.key.toLowerCase();
      if (!isLocked) {
        const keyMap: Record<string, number> = {
          a: 0,
          '1': 0,
          b: 1,
          '2': 1,
          c: 2,
          '3': 2,
          d: 3,
          '4': 3,
        };
        if (key in keyMap && keyMap[key] < currentQuestion.options.length) {
          event.preventDefault();
          handleAnswer(keyMap[key], false);
        }
      } else if (isPractice && (key === 'enter' || key === ' ')) {
        event.preventDefault();
        playClickSound(soundEnabled);
        goToNext(records, bestStreak);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [
    bestStreak,
    currentQuestion.options.length,
    goToNext,
    handleAnswer,
    isLocked,
    isPractice,
    records,
    soundEnabled,
  ]);

  if (!currentQuestion) return null;

  const progressPct = Math.round(((currentIndex + 1) / totalQuestions) * 100);
  const timerPct =
    effectiveTimer > 0 ? Math.max(0, (remaining / effectiveTimer) * 100) : 100;
  const isWarning = effectiveTimer > 0 && remaining <= 5 && !isLocked;

  return (
    <div className="mx-auto max-w-4xl px-4 py-6 sm:px-6 sm:py-8">
      {/* Top Quiz HUD */}
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-3 text-sm font-semibold text-plum-700">
          <span className="font-display text-base font-extrabold text-plum-900 tabular-nums">
            Câu {currentIndex + 1} / {totalQuestions}
          </span>
          <span aria-hidden="true" className="text-lavender-300">
            ·
          </span>
          <span>
            {isRetryRun
              ? 'Làm lại câu sai'
              : isPractice
                ? 'Luyện tập'
                : 'Trắc nghiệm'}
          </span>
          <span aria-hidden="true" className="hidden sm:inline text-lavender-300">
            ·
          </span>
          <span className="hidden sm:inline text-plum-500 font-medium">
            {currentQuestion.topic}
          </span>
        </div>

        <div className="flex items-center gap-3">
          {streak > 0 && (
            <span className="inline-flex items-center gap-1 text-sm font-bold text-rose-600 tabular-nums">
              <Flame className="h-4 w-4 fill-rose-500 text-rose-500" />
              <span>Combo x{streak}</span>
            </span>
          )}
          <span className="inline-flex items-center gap-1 text-sm font-bold text-lavender-700 tabular-nums">
            <Zap className="h-4 w-4 fill-lavender-600 text-lavender-600" />
            <span>+{runXp} XP</span>
          </span>
          <button
            type="button"
            onClick={onExit}
            className="inline-flex items-center gap-1.5 rounded-xl border border-lavender-200 bg-white/80 px-3 py-1.5 text-xs font-semibold text-plum-700 hover:bg-lavender-50 hover:text-plum-900 cursor-pointer whitespace-nowrap shrink-0"
          >
            <LogOut className="h-3.5 w-3.5" />
            <span>Thoát</span>
          </button>
        </div>
      </div>

      {/* Overall progress bar */}
      <div className="mb-5 h-2 w-full overflow-hidden rounded-full bg-lavender-200/60">
        <div
          className="h-full rounded-full bg-gradient-to-r from-lavender-600 to-rose-400 transition-all duration-300"
          style={{ width: `${progressPct}%` }}
        />
      </div>

      {/* Main Question Card */}
      <AnimatePresence mode="wait">
        <motion.div
          key={`${currentQuestion.id}-${currentIndex}`}
          initial={effectsEnabled ? { opacity: 0, y: 14 } : false}
          animate={{ opacity: 1, y: 0 }}
          exit={effectsEnabled ? { opacity: 0, y: -10 } : undefined}
          transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
          className="arena-card rounded-3xl p-5 sm:p-8"
        >
          {/* Timer row */}
          <div className="mb-5 space-y-2">
            <div className="flex items-center justify-between gap-2 text-sm">
              <span className="text-xs font-medium text-plum-500">
                Đề cương gốc · Câu số {currentQuestion.id}
              </span>

              {effectiveTimer > 0 ? (
                <div
                  className={`inline-flex items-center gap-1.5 font-display text-sm font-extrabold tabular-nums ${
                    isWarning
                      ? `text-rose-600 ${effectsEnabled ? 'animate-timer-warn' : ''}`
                      : 'text-lavender-700'
                  }`}
                >
                  {isWarning ? (
                    <AlertTriangle className="h-4 w-4" />
                  ) : (
                    <Clock className="h-4 w-4" />
                  )}
                  <span>{remaining}s</span>
                </div>
              ) : (
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-plum-500">
                  <Clock className="h-3.5 w-3.5" />
                  <span>Không giới hạn giờ</span>
                </span>
              )}
            </div>

            {effectiveTimer > 0 && (
              <div className="h-2.5 w-full overflow-hidden rounded-full bg-lavender-100">
                <div
                  className={`h-full rounded-full transition-[width] duration-150 ease-linear ${
                    isWarning
                      ? 'bg-gradient-to-r from-rose-500 to-red-500'
                      : 'bg-gradient-to-r from-lavender-500 to-purple-500'
                  }`}
                  style={{ width: `${timerPct}%` }}
                />
              </div>
            )}
          </div>

          {/* Question Stem */}
          <h2 className="font-display text-lg font-bold leading-snug text-plum-900 sm:text-xl md:text-[1.35rem]">
            {currentQuestion.question}
          </h2>

          {/* Shuffled Options A, B, C, D */}
          <div className="mt-6 grid grid-cols-1 gap-3">
            {currentQuestion.options.map((option, displayIdx) => {
              const isSelected = selectedDisplayIdx === displayIdx;
              const isRightOption = option.isCorrect;

              let stateClasses =
                'border-lavender-200/80 bg-white/90 text-plum-900 hover:border-lavender-400 hover:bg-lavender-50/70';
              let badgeClasses =
                'bg-lavender-100 text-lavender-700 group-hover:bg-lavender-600 group-hover:text-white';
              let animClass = '';

              if (isLocked) {
                if (isRightOption) {
                  stateClasses =
                    'border-emerald-400 bg-emerald-50 text-emerald-950';
                  badgeClasses = 'bg-emerald-600 text-white';
                  if (effectsEnabled && isSelected) animClass = 'animate-pop';
                } else if (isSelected && !isRightOption) {
                  stateClasses = 'border-rose-400 bg-rose-50 text-rose-950';
                  badgeClasses = 'bg-rose-600 text-white';
                  if (effectsEnabled) animClass = 'animate-shake';
                } else {
                  stateClasses =
                    'border-slate-200/70 bg-white/55 text-plum-500 opacity-70';
                  badgeClasses = 'bg-slate-100 text-slate-500';
                }
              }

              return (
                <button
                  key={`${currentQuestion.id}-${option.originalIndex}`}
                  type="button"
                  disabled={isLocked}
                  onClick={() => handleAnswer(displayIdx, false)}
                  className={`group flex min-h-[58px] w-full items-center justify-between gap-3 rounded-2xl border-2 px-4 py-3.5 text-left transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lavender-500 ${stateClasses} ${animClass} ${
                    isLocked ? 'cursor-default' : 'cursor-pointer active:scale-[0.99]'
                  }`}
                >
                  <div className="flex items-start gap-3.5">
                    <span
                      className={`mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl font-display text-sm font-extrabold transition-colors ${badgeClasses}`}
                    >
                      {OPTION_LETTERS[displayIdx]}
                    </span>
                    <span className="pt-0.5 text-sm font-medium leading-relaxed sm:text-[0.98rem]">
                      {option.text}
                    </span>
                  </div>

                  {isLocked && isRightOption && (
                    <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-600" />
                  )}
                  {isLocked && isSelected && !isRightOption && (
                    <XCircle className="h-5 w-5 shrink-0 text-rose-600" />
                  )}
                </button>
              );
            })}
          </div>

          {/* Feedback banner */}
          {isLocked && (
            <div className="mt-5 flex flex-col gap-3 rounded-2xl border border-lavender-100 bg-lavender-50/75 p-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="space-y-0.5">
                {timedOut ? (
                  <p className="inline-flex items-center gap-1.5 text-sm font-bold text-rose-600">
                    <XCircle className="h-4 w-4" />
                    <span>Hết giờ! Đáp án đúng là:</span>
                  </p>
                ) : selectedDisplayIdx !== null &&
                  currentQuestion.options[selectedDisplayIdx].isCorrect ? (
                  <p className="inline-flex flex-wrap items-center gap-1.5 text-sm font-bold text-emerald-700">
                    <CheckCircle2 className="h-4 w-4" />
                    <span>Chính xác!</span>
                    {lastXpToast && (
                      <span className="ml-1 text-lavender-700 tabular-nums">
                        +{lastXpToast.base} XP
                        {lastXpToast.combo > 0
                          ? ` (+${lastXpToast.combo} combo)`
                          : ''}
                      </span>
                    )}
                  </p>
                ) : (
                  <p className="inline-flex items-center gap-1.5 text-sm font-bold text-rose-600">
                    <XCircle className="h-4 w-4" />
                    <span>Chưa đúng. Đáp án đúng là:</span>
                  </p>
                )}

                <p className="text-sm font-medium text-plum-900">
                  <span className="font-display font-bold text-emerald-700">
                    {OPTION_LETTERS[currentQuestion.correctDisplayIndex]}.
                  </span>{' '}
                  {
                    currentQuestion.options[currentQuestion.correctDisplayIndex]
                      .text
                  }
                </p>
              </div>

              {isPractice && (
                <button
                  type="button"
                  onClick={() => {
                    playClickSound(soundEnabled);
                    goToNext(records, bestStreak);
                  }}
                  className="cta-gradient inline-flex h-11 items-center justify-center gap-2 rounded-xl px-5 font-display text-sm font-bold text-white cursor-pointer whitespace-nowrap shrink-0"
                >
                  <span>
                    {currentIndex + 1 >= totalQuestions
                      ? 'Xem kết quả'
                      : 'Câu tiếp theo'}
                  </span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              )}
            </div>
          )}

          {!isLocked && (
            <p className="mt-4 text-xs text-plum-500">
              Mẹo: Nhấn phím A, B, C, D (hoặc 1–4) để chọn đáp án nhanh.
            </p>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
