import { useRef, useState } from 'react';
import {
  Trophy,
  RotateCcw,
  Home,
  CheckCircle2,
  XCircle,
  Eye,
  Clock,
  Zap,
  Flame,
  RefreshCw,
} from 'lucide-react';
import { motion } from 'motion/react';
import { RunSummary } from '../types/quiz';
import {
  formatDuration,
  getLevelInfo,
  getTitleForLevel,
} from '../utils/gamification';

interface ResultsViewProps {
  summary: RunSummary;
  totalXpAfter: number;
  effectsEnabled: boolean;
  onPlayAgain: () => void;
  onRetryWrong: () => void;
  onGoHome: () => void;
}

export function ResultsView({
  summary,
  totalXpAfter,
  effectsEnabled,
  onPlayAgain,
  onRetryWrong,
  onGoHome,
}: ResultsViewProps) {
  const [showWrongList, setShowWrongList] = useState(summary.wrongCount > 0);
  const wrongSectionRef = useRef<HTMLDivElement | null>(null);

  const levelInfo = getLevelInfo(totalXpAfter);
  const title = getTitleForLevel(levelInfo.level);

  const wrongMcq = summary.mcqRecords.filter((r) => !r.isCorrect);
  const wrongTf = summary.tfRecords.filter((r) => !r.isCorrect);
  const wrongEssay = (summary.essayRecords ?? []).filter((r) => !r.isCorrect);
  const hasWrong =
    wrongMcq.length > 0 || wrongTf.length > 0 || wrongEssay.length > 0;

  const handleScrollToWrong = () => {
    setShowWrongList(true);
    window.setTimeout(() => {
      wrongSectionRef.current?.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
    }, 60);
  };

  return (
    <motion.div
      initial={effectsEnabled ? { opacity: 0, y: 14 } : false}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
      className="mx-auto max-w-4xl px-4 py-8 sm:px-6"
    >
      {/* Hero Summary Card */}
      <div className="arena-card rounded-3xl p-6 sm:p-8 text-center">
        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-lavender-600 to-rose-500 text-white shadow-lg shadow-lavender-500/25">
          <Trophy className="h-8 w-8" />
        </div>

        <p className="text-sm font-semibold text-lavender-700">
          {summary.accuracy >= 90
            ? 'Xuất sắc! Bạn đã làm chủ đề cương!'
            : summary.accuracy >= 70
              ? 'Kết quả rất tốt! Tiếp tục phát huy nhé.'
              : 'Hoàn thành lượt chơi! Hãy ôn lại các câu sai.'}
        </p>

        <h1 className="mt-1 font-display text-3xl font-extrabold text-plum-900 sm:text-4xl tabular-nums">
          {summary.accuracy}% Chính xác
        </h1>

        <p className="mt-1.5 text-sm text-plum-500">
          Cấp độ {levelInfo.level} · {title}
        </p>

        {/* Key Metrics */}
        <div className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          <div className="rounded-2xl bg-emerald-50/90 p-3.5">
            <p className="text-xs font-medium text-emerald-700">Câu đúng</p>
            <p className="mt-1 font-display text-2xl font-extrabold text-emerald-700 tabular-nums">
              {summary.correctCount}
            </p>
          </div>
          <div className="rounded-2xl bg-rose-50/90 p-3.5">
            <p className="text-xs font-medium text-rose-700">Câu sai</p>
            <p className="mt-1 font-display text-2xl font-extrabold text-rose-700 tabular-nums">
              {summary.wrongCount}
            </p>
          </div>
          <div className="rounded-2xl bg-lavender-50 p-3.5">
            <p className="inline-flex items-center gap-1 text-xs font-medium text-lavender-700">
              <Zap className="h-3.5 w-3.5" />
              Tổng XP
            </p>
            <p className="mt-1 font-display text-2xl font-extrabold text-lavender-700 tabular-nums">
              +{summary.totalXpEarned}
            </p>
          </div>
          <div className="rounded-2xl bg-rose-50/70 p-3.5">
            <p className="inline-flex items-center gap-1 text-xs font-medium text-rose-600">
              <Flame className="h-3.5 w-3.5" />
              Combo max
            </p>
            <p className="mt-1 font-display text-2xl font-extrabold text-plum-900 tabular-nums">
              {summary.bestStreak}
            </p>
          </div>
          <div className="rounded-2xl bg-lavender-50/80 p-3.5">
            <p className="inline-flex items-center gap-1 text-xs font-medium text-plum-500">
              <Clock className="h-3.5 w-3.5" />
              Thời gian
            </p>
            <p className="mt-1 font-display text-xl font-extrabold text-plum-900 tabular-nums">
              {formatDuration(summary.durationSeconds)}
            </p>
          </div>
          <div className="rounded-2xl bg-lavender-50/80 p-3.5">
            <p className="text-xs font-medium text-plum-500">Cấp độ</p>
            <p className="mt-1 font-display text-2xl font-extrabold text-plum-900 tabular-nums">
              Cấp {levelInfo.level}
            </p>
          </div>
        </div>

        {/* XP progress bar */}
        <div className="mx-auto mt-6 max-w-md space-y-1.5 text-left">
          <div className="flex items-center justify-between text-xs font-medium text-plum-500">
            <span>Tiến trình lên cấp {levelInfo.level + 1}</span>
            <span className="tabular-nums text-plum-900">
              {levelInfo.xpIntoLevel} / {levelInfo.xpNeededForNext} XP
            </span>
          </div>
          <div className="h-2.5 w-full overflow-hidden rounded-full bg-lavender-100">
            <div
              className="h-full rounded-full bg-gradient-to-r from-lavender-600 via-purple-500 to-rose-400 transition-all duration-300"
              style={{ width: `${Math.max(4, levelInfo.progressPercent)}%` }}
            />
          </div>
        </div>

        {/* Action buttons */}
        <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={onPlayAgain}
            className="cta-gradient inline-flex h-12 items-center justify-center gap-2 rounded-2xl px-6 font-display text-sm font-bold text-white cursor-pointer whitespace-nowrap shrink-0"
          >
            <RotateCcw className="h-4 w-4" />
            <span>Chơi lại</span>
          </button>

          {hasWrong && (
            <>
              <button
                type="button"
                onClick={onRetryWrong}
                className="inline-flex h-12 items-center justify-center gap-2 rounded-2xl border-2 border-rose-300 bg-rose-50 px-5 font-display text-sm font-bold text-rose-700 hover:bg-rose-100 cursor-pointer whitespace-nowrap shrink-0 transition-colors"
              >
                <RefreshCw className="h-4 w-4" />
                <span>Làm lại câu sai ({summary.wrongCount})</span>
              </button>

              <button
                type="button"
                onClick={handleScrollToWrong}
                className="inline-flex h-12 items-center justify-center gap-2 rounded-2xl border border-lavender-200 bg-white px-5 font-display text-sm font-bold text-plum-700 hover:bg-lavender-50 cursor-pointer whitespace-nowrap shrink-0 transition-colors"
              >
                <Eye className="h-4 w-4" />
                <span>Xem lại câu sai</span>
              </button>
            </>
          )}

          <button
            type="button"
            onClick={onGoHome}
            className="inline-flex h-12 items-center justify-center gap-2 rounded-2xl border border-lavender-200 bg-white px-5 font-display text-sm font-bold text-plum-700 hover:bg-lavender-50 cursor-pointer whitespace-nowrap shrink-0 transition-colors"
          >
            <Home className="h-4 w-4" />
            <span>Quay về trang chủ</span>
          </button>
        </div>
      </div>

      {/* Wrong Answers Review Section */}
      <div ref={wrongSectionRef} className="mt-7">
        {!hasWrong ? (
          <div className="arena-surface rounded-3xl p-6 text-center">
            <CheckCircle2 className="mx-auto mb-2 h-8 w-8 text-emerald-600" />
            <h2 className="font-display text-lg font-bold text-plum-900">
              Không có câu sai nào!
            </h2>
            <p className="mt-1 text-sm text-plum-500">
              Bạn đã trả lời chính xác 100% trong lượt chơi này.
            </p>
          </div>
        ) : (
          showWrongList && (
            <div className="space-y-4">
              <h2 className="font-display text-xl font-bold text-plum-900">
                Danh sách câu trả lời sai (
                {wrongMcq.length + wrongTf.length + wrongEssay.length})
              </h2>

              {wrongMcq.map((item) => (
                <div
                  key={`${item.questionId}-${item.correctDisplayIndex}`}
                  className="arena-card rounded-2xl p-5 space-y-3"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-plum-500">
                    <span className="font-semibold text-lavender-700">
                      Câu {item.questionId} · {item.topic}
                    </span>
                    <span className="font-semibold text-rose-600">
                      {item.timedOut ? 'Hết giờ' : 'Trả lời sai'}
                    </span>
                  </div>

                  <p className="font-display text-base font-bold text-plum-900 leading-snug">
                    {item.questionText}
                  </p>

                  <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 text-sm">
                    <div className="flex items-start gap-2 rounded-xl bg-rose-50 px-3.5 py-2.5 text-rose-900">
                      <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-600" />
                      <div>
                        <p className="text-xs font-semibold text-rose-700">
                          Bạn chọn
                        </p>
                        <p>
                          {item.selectedOptionText ?? 'Không kịp chọn (Hết giờ)'}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-2 rounded-xl bg-emerald-50 px-3.5 py-2.5 text-emerald-950">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                      <div>
                        <p className="text-xs font-semibold text-emerald-700">
                          Đáp án đúng
                        </p>
                        <p className="font-medium">{item.correctOptionText}</p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}

              {wrongTf.map((item) => (
                <div
                  key={`${item.questionId}-${item.statementLabel}`}
                  className="arena-card rounded-2xl p-5 space-y-3"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-plum-500">
                    <span className="font-semibold text-lavender-700">
                      Phần II · Câu {item.questionId} · Nhận định{' '}
                      {item.statementLabel.toUpperCase()}
                    </span>
                    <span className="font-semibold text-rose-600">
                      {item.selectedValue === null
                        ? 'Chưa chọn (Hết giờ)'
                        : 'Trả lời sai'}
                    </span>
                  </div>

                  <p className="text-sm font-semibold leading-relaxed text-plum-900">
                    {item.statementText}
                  </p>

                  <div className="flex flex-wrap items-center gap-4 text-sm">
                    <span className="inline-flex items-center gap-1.5 text-rose-700 font-medium">
                      <XCircle className="h-4 w-4" />
                      Bạn chọn:{' '}
                      {item.selectedValue === null
                        ? 'Chưa chọn'
                        : item.selectedValue
                          ? 'ĐÚNG'
                          : 'SAI'}
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-emerald-700 font-semibold">
                      <CheckCircle2 className="h-4 w-4" />
                      Đáp án đúng: {item.correctValue ? 'ĐÚNG' : 'SAI'}
                    </span>
                  </div>
                </div>
              ))}
              {wrongEssay.map((item) => (
                <div
                  key={`${item.questionId}-${item.blankId}`}
                  className="arena-card rounded-2xl p-5 space-y-2.5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-plum-500">
                    <span className="font-semibold text-lavender-700">
                      Phần III · {item.questionTitle}
                    </span>
                    <span className="font-semibold text-rose-600">
                      {item.userInput ? 'Điền chưa đúng' : 'Bỏ trống'}
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center gap-4 text-sm">
                    <span className="inline-flex items-center gap-1.5 text-rose-700 font-medium">
                      <XCircle className="h-4 w-4 shrink-0" />
                      Bạn điền: {item.userInput || '(Bỏ trống)'}
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-emerald-700 font-semibold">
                      <CheckCircle2 className="h-4 w-4 shrink-0" />
                      Đáp án đúng: {item.correctAnswer}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )
        )}
      </div>
    </motion.div>
  );
}
