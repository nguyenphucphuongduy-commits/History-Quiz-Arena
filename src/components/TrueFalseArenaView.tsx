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
  BookOpen,
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import {
  TfStatementRecord,
  TimerOption,
  TrueFalseQuestion,
} from '../types/quiz';
import { calculateAnswerXp } from '../utils/gamification';
import {
  playClickSound,
  playCorrectSound,
  playTickSound,
  playWrongSound,
} from '../utils/audio';

interface TrueFalseArenaViewProps {
  deck: TrueFalseQuestion[];
  isPractice: boolean;
  isRetryRun: boolean;
  timerSeconds: TimerOption;
  soundEnabled: boolean;
  effectsEnabled: boolean;
  onComplete: (
    records: TfStatementRecord[],
    bestStreak: number,
    durationSeconds: number,
  ) => void;
  onExit: () => void;
  onXpStep: (xpDelta: number) => void;
}

export function TrueFalseArenaView({
  deck,
  isPractice,
  isRetryRun,
  timerSeconds,
  soundEnabled,
  effectsEnabled,
  onComplete,
  onExit,
  onXpStep,
}: TrueFalseArenaViewProps) {
  // For Đúng/Sai timed mode, give comfortable reading time per question
  const effectiveTimer = isPractice ? 0 : timerSeconds;
  const totalQuestions = deck.length;

  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, boolean | null>>({});
  const [submitted, setSubmitted] = useState(false);
  const [remaining, setRemaining] = useState<number>(effectiveTimer);
  const [streak, setStreak] = useState(0);
  const [bestStreak, setBestStreak] = useState(0);
  const [runXp, setRunXp] = useState(0);
  const [allRecords, setAllRecords] = useState<TfStatementRecord[]>([]);

  const startTimeRef = useRef<number>(Date.now());
  const answersRef = useRef<Record<string, boolean | null>>({});
  const submittedRef = useRef<boolean>(false);
  const intervalRef = useRef<number | null>(null);
  const lastTickRef = useRef<number | null>(null);
  const completedRef = useRef<boolean>(false);

  const currentQuestion = deck[currentIndex];

  const clearTimer = useCallback(() => {
    if (intervalRef.current !== null) {
      window.clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  }, []);

  useEffect(() => {
    return () => clearTimer();
  }, [clearTimer]);

  const gradeCurrentQuestion = useCallback(
    (selectedMap: Record<string, boolean | null>, isTimeout = false) => {
      if (submittedRef.current || !currentQuestion) return;
      submittedRef.current = true;
      clearTimer();

      let runningStreak = streak;
      let runningBest = bestStreak;
      let questionXp = 0;
      let correctInQuestion = 0;

      const questionRecords: TfStatementRecord[] =
        currentQuestion.statements.map((stmt) => {
          const picked = selectedMap[stmt.label] ?? null;
          const isCorrect = picked !== null && picked === stmt.isTrue;
          if (isCorrect) {
            correctInQuestion += 1;
            runningStreak += 1;
            runningBest = Math.max(runningBest, runningStreak);
            const xp = calculateAnswerXp(runningStreak);
            questionXp += xp.total;
            return {
              questionId: currentQuestion.id,
              statementLabel: stmt.label,
              statementText: stmt.text,
              selectedValue: picked,
              correctValue: stmt.isTrue,
              isCorrect: true,
              xpEarned: xp.total,
              comboBonus: xp.comboBonus,
            };
          } else {
            runningStreak = 0;
            return {
              questionId: currentQuestion.id,
              statementLabel: stmt.label,
              statementText: stmt.text,
              selectedValue: picked,
              correctValue: stmt.isTrue,
              isCorrect: false,
              xpEarned: 0,
              comboBonus: 0,
            };
          }
        });

      setSubmitted(true);
      setStreak(runningStreak);
      setBestStreak(runningBest);
      setRunXp((prev) => prev + questionXp);
      setAllRecords((prev) => [...prev, ...questionRecords]);

      if (questionXp > 0) {
        onXpStep(questionXp);
      }

      if (!isTimeout && correctInQuestion >= 3) {
        playCorrectSound(soundEnabled, runningStreak);
      } else {
        playWrongSound(soundEnabled);
      }
    },
    [
      bestStreak,
      clearTimer,
      currentQuestion,
      onXpStep,
      soundEnabled,
      streak,
    ],
  );

  // Instant grading per statement in Practice mode
  const handleSelectStatement = (label: 'a' | 'b' | 'c' | 'd', val: boolean) => {
    if (submitted) return;
    playClickSound(soundEnabled);

    if (isPractice && answers[label] !== undefined && answers[label] !== null) {
      return;
    }

    const nextAnswers = { ...answers, [label]: val };
    answersRef.current = nextAnswers;
    setAnswers(nextAnswers);

    if (isPractice) {
      const stmt = currentQuestion.statements.find((s) => s.label === label);
      if (stmt) {
        const isCorrect = stmt.isTrue === val;
        const newStreak = isCorrect ? streak + 1 : 0;
        const newBest = Math.max(bestStreak, newStreak);
        const xp = isCorrect
          ? calculateAnswerXp(newStreak)
          : { baseXp: 0, comboBonus: 0, total: 0 };

        setStreak(newStreak);
        setBestStreak(newBest);
        setRunXp((prev) => prev + xp.total);

        if (isCorrect) {
          playCorrectSound(soundEnabled, newStreak);
          onXpStep(xp.total);
        } else {
          playWrongSound(soundEnabled);
        }

        const record: TfStatementRecord = {
          questionId: currentQuestion.id,
          statementLabel: stmt.label,
          statementText: stmt.text,
          selectedValue: val,
          correctValue: stmt.isTrue,
          isCorrect,
          xpEarned: xp.total,
          comboBonus: xp.comboBonus,
        };

        setAllRecords((prev) => [...prev, record]);

        // If all 4 statements answered in practice mode, mark question submitted
        const answeredCount = currentQuestion.statements.filter(
          (s) => nextAnswers[s.label] === true || nextAnswers[s.label] === false,
        ).length;
        if (answeredCount === currentQuestion.statements.length) {
          submittedRef.current = true;
          setSubmitted(true);
        }
      }
    }
  };

  // Timer effect for timed Đúng/Sai mode
  useEffect(() => {
    if (effectiveTimer <= 0 || submitted) return;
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
        clearTimer();
        gradeCurrentQuestion(answersRef.current, true);
      }
    }, 180);

    return () => clearTimer();
  }, [
    clearTimer,
    currentIndex,
    effectiveTimer,
    gradeCurrentQuestion,
    soundEnabled,
    submitted,
  ]);

  const handleNext = () => {
    playClickSound(soundEnabled);
    clearTimer();

    if (currentIndex + 1 >= totalQuestions) {
      if (completedRef.current) return;
      completedRef.current = true;
      const elapsedSeconds = Math.max(
        1,
        Math.round((Date.now() - startTimeRef.current) / 1000),
      );
      onComplete(allRecords, bestStreak, elapsedSeconds);
      return;
    }

    submittedRef.current = false;
    answersRef.current = {};
    lastTickRef.current = null;
    setAnswers({});
    setSubmitted(false);
    setRemaining(effectiveTimer);
    setCurrentIndex((prev) => prev + 1);
  };

  if (!currentQuestion) return null;

  const answeredCount = currentQuestion.statements.filter(
    (s) => answers[s.label] === true || answers[s.label] === false,
  ).length;
  const allAnswered = answeredCount === currentQuestion.statements.length;
  const isWarning = effectiveTimer > 0 && remaining <= 5 && !submitted;
  const timerPct =
    effectiveTimer > 0 ? Math.max(0, (remaining / effectiveTimer) * 100) : 100;

  return (
    <div className="mx-auto max-w-4xl px-4 py-6 sm:px-6 sm:py-8">
      {/* HUD */}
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
              ? 'Làm lại Đúng / Sai'
              : isPractice
                ? 'Luyện tập Đúng / Sai'
                : 'Đúng / Sai'}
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

      {/* Progress bar */}
      <div className="mb-5 h-2 w-full overflow-hidden rounded-full bg-lavender-200/60">
        <div
          className="h-full rounded-full bg-gradient-to-r from-lavender-600 to-rose-400 transition-all duration-300"
          style={{
            width: `${Math.round(((currentIndex + 1) / totalQuestions) * 100)}%`,
          }}
        />
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={currentQuestion.id}
          initial={effectsEnabled ? { opacity: 0, y: 14 } : false}
          animate={{ opacity: 1, y: 0 }}
          exit={effectsEnabled ? { opacity: 0, y: -10 } : undefined}
          transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
          className="arena-card rounded-3xl p-5 sm:p-8"
        >
          {/* Timer row */}
          <div className="mb-5 space-y-2">
            <div className="flex items-center justify-between gap-2 text-sm">
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-plum-500">
                <BookOpen className="h-3.5 w-3.5 text-lavender-600" />
                <span>
                  Phần II · Câu {currentQuestion.id} · {currentQuestion.topic}
                </span>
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

          {/* Reading passage */}
          <div className="rounded-2xl border border-lavender-200/70 bg-lavender-50/75 p-4 sm:p-5">
            <p className="text-xs font-semibold text-lavender-700 mb-2">
              Đọc đoạn tư liệu sau đây:
            </p>
            <p className="text-sm sm:text-[0.98rem] leading-relaxed text-plum-900">
              {currentQuestion.sourceText}
            </p>
            <p className="mt-2.5 text-xs italic text-plum-500">
              ({currentQuestion.sourceRef})
            </p>
          </div>

          {/* Statements a, b, c, d */}
          <div className="mt-6 space-y-3">
            {currentQuestion.statements.map((stmt) => {
              const picked = answers[stmt.label] ?? null;
              const showFeedback =
                submitted || (isPractice && picked !== null);
              const isRight = picked !== null && picked === stmt.isTrue;

              let rowStyle = 'border-lavender-200/80 bg-white';
              if (showFeedback) {
                rowStyle = isRight
                  ? 'border-emerald-300 bg-emerald-50/70'
                  : 'border-rose-300 bg-rose-50/70';
              }

              return (
                <div
                  key={stmt.label}
                  className={`rounded-2xl border p-4 transition-colors ${rowStyle}`}
                >
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex items-start gap-2.5">
                      <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-lavender-100 font-display text-xs font-extrabold text-lavender-700 uppercase">
                        {stmt.label}
                      </span>
                      <p className="text-sm leading-relaxed text-plum-900">
                        {stmt.text}
                      </p>
                    </div>

                    <div className="flex items-center gap-2 shrink-0 sm:pl-3">
                      <button
                        type="button"
                        disabled={showFeedback}
                        onClick={() => handleSelectStatement(stmt.label, true)}
                        className={`min-w-[78px] rounded-xl border px-3.5 py-2 text-xs font-bold transition-all whitespace-nowrap cursor-pointer ${
                          picked === true
                            ? showFeedback
                              ? stmt.isTrue
                                ? 'border-emerald-600 bg-emerald-600 text-white'
                                : 'border-rose-600 bg-rose-600 text-white'
                              : 'border-lavender-600 bg-lavender-600 text-white'
                            : 'border-lavender-200 bg-white text-plum-700 hover:bg-lavender-50'
                        } ${showFeedback ? 'cursor-default' : ''}`}
                      >
                        ĐÚNG
                      </button>

                      <button
                        type="button"
                        disabled={showFeedback}
                        onClick={() => handleSelectStatement(stmt.label, false)}
                        className={`min-w-[78px] rounded-xl border px-3.5 py-2 text-xs font-bold transition-all whitespace-nowrap cursor-pointer ${
                          picked === false
                            ? showFeedback
                              ? !stmt.isTrue
                                ? 'border-emerald-600 bg-emerald-600 text-white'
                                : 'border-rose-600 bg-rose-600 text-white'
                              : 'border-lavender-600 bg-lavender-600 text-white'
                            : 'border-lavender-200 bg-white text-plum-700 hover:bg-lavender-50'
                        } ${showFeedback ? 'cursor-default' : ''}`}
                      >
                        SAI
                      </button>
                    </div>
                  </div>

                  {showFeedback && (
                    <div className="mt-2.5 flex items-center gap-1.5 text-xs font-semibold">
                      {isRight ? (
                        <>
                          <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                          <span className="text-emerald-700">
                            Chính xác! Đáp án là {stmt.isTrue ? 'ĐÚNG' : 'SAI'}.
                          </span>
                        </>
                      ) : (
                        <>
                          <XCircle className="h-4 w-4 text-rose-600" />
                          <span className="text-rose-700">
                            {picked === null ? 'Chưa chọn.' : 'Chưa đúng.'} Đáp
                            án đúng là {stmt.isTrue ? 'ĐÚNG' : 'SAI'}.
                          </span>
                        </>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Actions */}
          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-lavender-100 pt-5">
            <p className="text-xs text-plum-500 tabular-nums">
              Đã chọn {answeredCount} / {currentQuestion.statements.length} nhận
              định
            </p>

            {!submitted && !isPractice ? (
              <button
                type="button"
                disabled={!allAnswered}
                onClick={() => gradeCurrentQuestion(answers, false)}
                className={`inline-flex h-12 items-center justify-center gap-2 rounded-2xl px-6 font-display text-sm font-bold text-white transition-all whitespace-nowrap shrink-0 ${
                  allAnswered
                    ? 'cta-gradient cursor-pointer'
                    : 'bg-lavender-300 cursor-not-allowed'
                }`}
              >
                <span>Chấm điểm câu này</span>
              </button>
            ) : (
              submitted && (
                <button
                  type="button"
                  onClick={handleNext}
                  className="cta-gradient inline-flex h-12 items-center justify-center gap-2 rounded-2xl px-6 font-display text-sm font-bold text-white cursor-pointer whitespace-nowrap shrink-0"
                >
                  <span>
                    {currentIndex + 1 >= totalQuestions
                      ? 'Xem kết quả'
                      : 'Câu tiếp theo'}
                  </span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              )
            )}
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
