import { useRef, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  XCircle,
  Lightbulb,
  Flame,
  Zap,
  LogOut,
  PenLine,
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import {
  EssayBlank,
  EssayBlankRecord,
  EssayClozeQuestion,
} from '../types/quiz';
import { calculateAnswerXp } from '../utils/gamification';
import {
  playClickSound,
  playCorrectSound,
  playWrongSound,
} from '../utils/audio';

interface EssayClozeViewProps {
  deck: EssayClozeQuestion[];
  isRetryRun: boolean;
  soundEnabled: boolean;
  effectsEnabled: boolean;
  onComplete: (
    records: EssayBlankRecord[],
    bestStreak: number,
    durationSeconds: number,
  ) => void;
  onExit: () => void;
  onXpStep: (xpDelta: number) => void;
}

function normalizeAnswer(raw: string): string {
  return raw
    .trim()
    .toLowerCase()
    .replace(/[“”"'.,;()]/g, '')
    .replace(/\s*[-–—/]\s*/g, '-')
    .replace(/\s+/g, ' ')
    .replace(/hoá/g, 'hóa')
    .replace(/lí/g, 'lý')
    .replace(/kỉ/g, 'kỷ');
}

function isBlankAnswerCorrect(input: string, blank: EssayBlank): boolean {
  const normInput = normalizeAnswer(input);
  if (!normInput) return false;
  return blank.acceptedAnswers.some(
    (candidate) => normalizeAnswer(candidate) === normInput,
  );
}

export function EssayClozeView({
  deck,
  isRetryRun,
  soundEnabled,
  effectsEnabled,
  onComplete,
  onExit,
  onXpStep,
}: EssayClozeViewProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [inputs, setInputs] = useState<Record<string, string>>({});
  const [hintsVisible, setHintsVisible] = useState<Record<string, boolean>>({});
  const [submitted, setSubmitted] = useState(false);
  const [showAllHints, setShowAllHints] = useState(false);
  const [streak, setStreak] = useState(0);
  const [bestStreak, setBestStreak] = useState(0);
  const [runXp, setRunXp] = useState(0);
  const [allRecords, setAllRecords] = useState<EssayBlankRecord[]>([]);
  const [currentResults, setCurrentResults] = useState<
    Record<string, boolean>
  >({});

  const startTimeRef = useRef<number>(Date.now());
  const currentQuestion = deck[currentIndex];
  const totalQuestions = deck.length;

  if (!currentQuestion) return null;

  const blankMap = new Map(currentQuestion.blanks.map((b) => [b.id, b]));
  const filledCount = currentQuestion.blanks.filter(
    (b) => (inputs[b.id] || '').trim().length > 0,
  ).length;

  const handleGrade = () => {
    if (submitted) return;
    playClickSound(soundEnabled);

    let runningStreak = streak;
    let runningBest = bestStreak;
    let questionXp = 0;
    let correctCount = 0;

    const resultsMap: Record<string, boolean> = {};
    const newRecords: EssayBlankRecord[] = currentQuestion.blanks.map((blank) => {
      const userVal = inputs[blank.id] || '';
      const ok = isBlankAnswerCorrect(userVal, blank);
      resultsMap[blank.id] = ok;

      if (ok) {
        correctCount += 1;
        runningStreak += 1;
        runningBest = Math.max(runningBest, runningStreak);
        const xp = calculateAnswerXp(runningStreak);
        questionXp += xp.total;
        return {
          questionId: currentQuestion.id,
          questionTitle: currentQuestion.title,
          blankId: blank.id,
          userInput: userVal.trim(),
          correctAnswer: blank.answer,
          isCorrect: true,
          xpEarned: xp.total,
          comboBonus: xp.comboBonus,
        };
      } else {
        runningStreak = 0;
        return {
          questionId: currentQuestion.id,
          questionTitle: currentQuestion.title,
          blankId: blank.id,
          userInput: userVal.trim(),
          correctAnswer: blank.answer,
          isCorrect: false,
          xpEarned: 0,
          comboBonus: 0,
        };
      }
    });

    setCurrentResults(resultsMap);
    setSubmitted(true);
    setStreak(runningStreak);
    setBestStreak(runningBest);
    setRunXp((prev) => prev + questionXp);
    setAllRecords((prev) => [...prev, ...newRecords]);

    if (questionXp > 0) {
      onXpStep(questionXp);
    }

    if (correctCount >= Math.ceil(currentQuestion.blanks.length / 2)) {
      playCorrectSound(soundEnabled, runningStreak);
    } else {
      playWrongSound(soundEnabled);
    }
  };

  const handleNext = () => {
    playClickSound(soundEnabled);
    if (currentIndex + 1 >= totalQuestions) {
      const elapsedSeconds = Math.max(
        1,
        Math.round((Date.now() - startTimeRef.current) / 1000),
      );
      onComplete(allRecords, bestStreak, elapsedSeconds);
      return;
    }
    setInputs({});
    setHintsVisible({});
    setShowAllHints(false);
    setCurrentResults({});
    setSubmitted(false);
    setCurrentIndex((prev) => prev + 1);
  };

  const toggleAllHints = () => {
    playClickSound(soundEnabled);
    const next = !showAllHints;
    setShowAllHints(next);
    const map: Record<string, boolean> = {};
    if (next) {
      currentQuestion.blanks.forEach((b) => {
        map[b.id] = true;
      });
    }
    setHintsVisible(map);
  };

  const blankOrder = new Map(
    currentQuestion.blanks.map((b, idx) => [b.id, idx + 1]),
  );

  return (
    <div className="mx-auto max-w-4xl px-4 py-6 sm:px-6 sm:py-8">
      {/* Top HUD */}
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-3 text-sm font-semibold text-plum-700">
          <span className="font-display text-base font-extrabold text-plum-900 tabular-nums">
            Câu {currentIndex + 1} / {totalQuestions}
          </span>
          <span aria-hidden="true" className="text-lavender-300">
            ·
          </span>
          <span className="inline-flex items-center gap-1.5">
            <PenLine className="h-4 w-4 text-lavender-600" />
            <span>{isRetryRun ? 'Làm lại tự luận' : 'Tự luận đục lỗ'}</span>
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
          {/* Question Title & Prompt */}
          <div className="space-y-2 border-b border-lavender-100 pb-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-semibold text-lavender-700">
                Phần III · Tự luận · {currentQuestion.topic}
              </span>
              {!submitted && (
                <button
                  type="button"
                  onClick={toggleAllHints}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-amber-200 bg-amber-50 px-3 py-1.5 text-xs font-semibold text-amber-800 hover:bg-amber-100 cursor-pointer transition-colors"
                >
                  <Lightbulb className="h-3.5 w-3.5" />
                  <span>{showAllHints ? 'Ẩn gợi ý' : 'Hiện gợi ý'}</span>
                </button>
              )}
            </div>
            <h2 className="font-display text-lg font-extrabold text-plum-900 sm:text-xl">
              {currentQuestion.title}
            </h2>
            <p className="text-sm leading-relaxed text-plum-600">
              {currentQuestion.prompt}
            </p>
          </div>

          {/* Fill-in-the-blank sections */}
          <div className="mt-6 space-y-5">
            {currentQuestion.sections.map((section, sIdx) => (
              <div
                key={sIdx}
                className="rounded-2xl border border-lavender-100 bg-lavender-50/55 p-4 sm:p-5 space-y-3"
              >
                <h3 className="font-display text-sm font-bold text-lavender-700">
                  {section.heading}
                </h3>

                <div className="text-sm sm:text-[0.98rem] leading-[2.3] text-plum-900">
                  {section.segments.map((seg, segIdx) => {
                    if (seg.type === 'text') {
                      return <span key={segIdx}>{seg.value}</span>;
                    }
                    const blank = blankMap.get(seg.blankId);
                    if (!blank) return null;
                    const idxLabel = blankOrder.get(blank.id) ?? 0;
                    const value = inputs[blank.id] || '';
                    const result = currentResults[blank.id];
                    const showHint = hintsVisible[blank.id] && !submitted;

                    let inputClasses =
                      'border-lavender-300 bg-white text-plum-900 focus:border-lavender-600 focus:ring-2 focus:ring-lavender-200';
                    if (submitted) {
                      inputClasses = result
                        ? 'border-emerald-500 bg-emerald-50 text-emerald-950 font-semibold'
                        : 'border-rose-400 bg-rose-50 text-rose-900 font-semibold';
                    }

                    const estimatedWidth = Math.max(
                      120,
                      Math.min(260, blank.answer.length * 10 + 36),
                    );

                    return (
                      <span
                        key={seg.blankId}
                        className="inline-flex flex-wrap items-center gap-1.5 mx-1 align-baseline"
                      >
                        <input
                          type="text"
                          value={value}
                          disabled={submitted}
                          onChange={(e) =>
                            setInputs((prev) => ({
                              ...prev,
                              [blank.id]: e.target.value,
                            }))
                          }
                          placeholder={`(${idxLabel}) ...`}
                          style={{ width: `${estimatedWidth}px` }}
                          className={`h-8 rounded-lg border-2 px-2.5 text-sm outline-none transition-all ${inputClasses}`}
                          aria-label={`Ô trống số ${idxLabel}`}
                        />

                        {!submitted && (
                          <button
                            type="button"
                            onClick={() =>
                              setHintsVisible((prev) => ({
                                ...prev,
                                [blank.id]: !prev[blank.id],
                              }))
                            }
                            title={`Gợi ý ô (${idxLabel})`}
                            aria-label={`Gợi ý ô số ${idxLabel}`}
                            className="inline-flex h-6 w-6 items-center justify-center rounded-md text-amber-600 hover:bg-amber-100 cursor-pointer"
                          >
                            <Lightbulb className="h-3.5 w-3.5" />
                          </button>
                        )}

                        {submitted &&
                          (result ? (
                            <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
                          ) : (
                            <span className="inline-flex items-center gap-1 rounded-lg bg-emerald-50 border border-emerald-200 px-2 py-0.5 text-xs font-bold text-emerald-800 leading-tight">
                              <XCircle className="h-3.5 w-3.5 text-rose-600 shrink-0" />
                              <span>Đáp án: {blank.answer}</span>
                            </span>
                          ))}

                        {showHint && (
                          <span className="inline-flex items-center rounded-lg bg-amber-50 border border-amber-200 px-2 py-0.5 text-[11px] font-medium text-amber-800 leading-tight">
                            {blank.hint}
                          </span>
                        )}
                      </span>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>

          {/* Footer actions */}
          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-lavender-100 pt-5">
            <p className="text-xs text-plum-500 tabular-nums">
              Đã điền {filledCount} / {currentQuestion.blanks.length} ô trống
              {!submitted && ' · Chấp nhận viết hoa/thường & bỏ dấu câu'}
            </p>

            {!submitted ? (
              <button
                type="button"
                onClick={handleGrade}
                className="cta-gradient inline-flex h-12 items-center justify-center gap-2 rounded-2xl px-6 font-display text-sm font-bold text-white cursor-pointer whitespace-nowrap shrink-0"
              >
                <span>Chấm điểm bài này</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={handleNext}
                className="cta-gradient inline-flex h-12 items-center justify-center gap-2 rounded-2xl px-6 font-display text-sm font-bold text-white cursor-pointer whitespace-nowrap shrink-0"
              >
                <span>
                  {currentIndex + 1 >= totalQuestions
                    ? 'Xem kết quả'
                    : 'Câu tự luận tiếp theo'}
                </span>
                <ArrowRight className="h-4 w-4" />
              </button>
            )}
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
