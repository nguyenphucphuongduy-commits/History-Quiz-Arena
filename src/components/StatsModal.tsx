import { X, Award, RotateCcw, Clock } from 'lucide-react';
import { motion } from 'motion/react';
import { LevelInfo, PlayerProfile, GameMode } from '../types/quiz';
import { formatDuration, LEVEL_TITLES } from '../utils/gamification';

interface StatsModalProps {
  profile: PlayerProfile;
  levelInfo: LevelInfo;
  effectsEnabled: boolean;
  onClose: () => void;
  onResetProgress: () => void;
}

const MODE_LABELS: Record<GameMode, string> = {
  mcq: 'Trắc nghiệm 50 câu',
  true_false: 'Đúng / Sai 4 câu',
  essay_cloze: 'Tự luận đục lỗ',
  practice_mcq: 'Luyện tập trắc nghiệm',
  practice_tf: 'Luyện tập Đúng / Sai',
};

export function StatsModal({
  profile,
  levelInfo,
  effectsEnabled,
  onClose,
  onResetProgress,
}: StatsModalProps) {
  const accuracy =
    profile.totalAnswered > 0
      ? Math.round((profile.totalCorrect / profile.totalAnswered) * 100)
      : 0;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-plum-900/40 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="stats-modal-title"
    >
      <motion.div
        initial={effectsEnabled ? { opacity: 0, y: 14, scale: 0.97 } : false}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
        className="arena-card flex max-h-[88vh] w-full max-w-2xl flex-col overflow-hidden rounded-3xl"
      >
        <div className="flex items-center justify-between border-b border-lavender-100 px-6 py-4">
          <div className="flex items-center gap-2.5">
            <Award className="h-5 w-5 text-lavender-600" />
            <h2
              id="stats-modal-title"
              className="font-display text-lg font-bold text-plum-900"
            >
              Thành tích &amp; Danh hiệu
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng"
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl text-plum-500 hover:bg-lavender-100 hover:text-plum-900 cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="overflow-y-auto px-6 py-5 space-y-6">
          {/* Summary metrics */}
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            <div className="rounded-2xl bg-lavender-50 p-4">
              <p className="text-xs text-plum-500">Tổng XP</p>
              <p className="mt-1 font-display text-xl font-bold text-lavender-700 tabular-nums">
                {profile.totalXp.toLocaleString('vi-VN')}
              </p>
            </div>
            <div className="rounded-2xl bg-rose-50 p-4">
              <p className="text-xs text-plum-500">Cấp độ</p>
              <p className="mt-1 font-display text-xl font-bold text-rose-600 tabular-nums">
                Cấp {levelInfo.level}
              </p>
            </div>
            <div className="rounded-2xl bg-lavender-50 p-4">
              <p className="text-xs text-plum-500">Độ chính xác</p>
              <p className="mt-1 font-display text-xl font-bold text-plum-900 tabular-nums">
                {accuracy}%
              </p>
            </div>
            <div className="rounded-2xl bg-lavender-50 p-4">
              <p className="text-xs text-plum-500">Combo cao nhất</p>
              <p className="mt-1 font-display text-xl font-bold text-plum-900 tabular-nums">
                {profile.bestStreakAllTime}
              </p>
            </div>
          </div>

          {/* Titles roadmap */}
          <div className="space-y-2.5">
            <h3 className="font-display text-sm font-bold text-plum-900">
              Mốc danh hiệu
            </h3>
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              {LEVEL_TITLES.map((item) => {
                const unlocked = levelInfo.level >= item.minLevel;
                return (
                  <div
                    key={item.minLevel}
                    className={`flex items-center justify-between rounded-xl border px-3.5 py-2.5 text-sm ${
                      unlocked
                        ? 'border-lavender-200 bg-lavender-50/90 text-plum-900 font-semibold'
                        : 'border-slate-200/80 bg-white/60 text-plum-500'
                    }`}
                  >
                    <span>{item.title}</span>
                    <span className="text-xs tabular-nums">
                      {unlocked ? 'Đã mở' : `Cấp ${item.minLevel}`}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Recent history */}
          <div className="space-y-2.5">
            <h3 className="font-display text-sm font-bold text-plum-900">
              Lịch sử gần đây
            </h3>
            {profile.history.length === 0 ? (
              <p className="rounded-2xl bg-lavender-50/70 px-4 py-6 text-center text-sm text-plum-500">
                Chưa có lượt chơi nào. Hãy nhấn START GAME để bắt đầu!
              </p>
            ) : (
              <div className="divide-y divide-lavender-100 rounded-2xl border border-lavender-100 bg-white">
                {profile.history.slice(0, 8).map((item) => (
                  <div
                    key={item.id}
                    className="flex flex-wrap items-center justify-between gap-2 px-4 py-3 text-sm"
                  >
                    <div>
                      <p className="font-semibold text-plum-900">
                        {MODE_LABELS[item.mode]}
                      </p>
                      <p className="text-xs text-plum-500 tabular-nums">
                        {item.correctCount}/{item.totalItems} đúng · {item.accuracy}% ·{' '}
                        <Clock className="inline h-3 w-3 -mt-0.5 mr-0.5" />
                        {formatDuration(item.durationSeconds)}
                      </p>
                    </div>
                    <span className="font-display font-bold text-lavender-700 tabular-nums">
                      +{item.xpEarned} XP
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="flex items-center justify-between gap-3 border-t border-lavender-100 bg-lavender-50/50 px-6 py-4">
          <button
            type="button"
            onClick={onResetProgress}
            className="inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-semibold text-rose-600 hover:bg-rose-50 cursor-pointer transition-colors"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Đặt lại XP</span>
          </button>

          <button
            type="button"
            onClick={onClose}
            className="rounded-xl bg-lavender-600 px-5 py-2 text-sm font-semibold text-white hover:bg-lavender-700 cursor-pointer transition-colors"
          >
            Đóng
          </button>
        </div>
      </motion.div>
    </div>
  );
}
