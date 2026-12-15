import { Trophy, Sparkles, X } from 'lucide-react';
import { motion } from 'motion/react';
import { getTitleForLevel } from '../utils/gamification';

interface LevelUpModalProps {
  level: number;
  effectsEnabled: boolean;
  onClose: () => void;
}

const CONFETTI_COLORS = [
  '#8b5cf6',
  '#ec4899',
  '#c4b5fd',
  '#f9a8d4',
  '#818cf8',
  '#fbbf24',
];

export function LevelUpModal({
  level,
  effectsEnabled,
  onClose,
}: LevelUpModalProps) {
  const title = getTitleForLevel(level);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-plum-900/40 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="level-up-title"
    >
      {effectsEnabled && (
        <div className="pointer-events-none fixed inset-0 overflow-hidden">
          {Array.from({ length: 28 }).map((_, idx) => {
            const left = `${(idx * 3.7) % 100}%`;
            const delay = `${(idx % 7) * 0.12}s`;
            const duration = `${2.2 + (idx % 5) * 0.35}s`;
            const color = CONFETTI_COLORS[idx % CONFETTI_COLORS.length];
            const size = 7 + (idx % 4) * 3;
            return (
              <span
                key={idx}
                style={{
                  left,
                  top: '-16px',
                  width: `${size}px`,
                  height: `${size * 0.6}px`,
                  backgroundColor: color,
                  borderRadius: idx % 2 === 0 ? '999px' : '2px',
                  animation: `confettiFall ${duration} linear ${delay} infinite`,
                }}
                className="absolute opacity-90"
              />
            );
          })}
        </div>
      )}

      <motion.div
        initial={effectsEnabled ? { opacity: 0, scale: 0.9 } : false}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
        className="arena-card relative w-full max-w-md rounded-3xl p-7 text-center"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Đóng thông báo lên cấp"
          className="absolute right-4 top-4 inline-flex h-9 w-9 items-center justify-center rounded-xl text-plum-500 hover:bg-lavender-100 hover:text-plum-900 cursor-pointer"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-lavender-600 to-rose-500 text-white shadow-lg shadow-lavender-500/30">
          <Trophy className="h-8 w-8" />
        </div>

        <p className="inline-flex items-center gap-1.5 text-sm font-semibold text-rose-500">
          <Sparkles className="h-4 w-4" />
          <span>Chúc mừng lên cấp!</span>
        </p>

        <h2
          id="level-up-title"
          className="mt-1 font-display text-3xl font-extrabold text-plum-900 tabular-nums"
        >
          Cấp độ {level}
        </h2>

        <p className="mt-2 text-base font-semibold text-lavender-700">
          Danh hiệu: {title}
        </p>

        <p className="mt-2 text-sm text-plum-500">
          Bạn đang ôn tập rất tốt. Tiếp tục giữ vững phong độ nhé!
        </p>

        <button
          type="button"
          onClick={onClose}
          className="cta-gradient mt-6 inline-flex h-12 w-full items-center justify-center rounded-2xl font-display text-sm font-bold text-white cursor-pointer"
        >
          Tiếp tục chinh phục
        </button>
      </motion.div>
    </div>
  );
}
