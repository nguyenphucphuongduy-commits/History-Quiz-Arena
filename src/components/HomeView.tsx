import {
  Play,
  ListChecks,
  Scale,
  BookOpen,
  Clock,
  Award,
  Flame,
  Target,
  Shuffle,
  Check,
  PenLine,
} from 'lucide-react';
import { motion } from 'motion/react';
import {
  GameMode,
  LevelInfo,
  PlayerProfile,
  TimerOption,
} from '../types/quiz';

interface HomeViewProps {
  profile: PlayerProfile;
  levelInfo: LevelInfo;
  selectedMode: GameMode;
  selectedTimer: TimerOption;
  effectsEnabled: boolean;
  onSelectMode: (mode: GameMode) => void;
  onSelectTimer: (timer: TimerOption) => void;
  onStartGame: () => void;
  onOpenStats: () => void;
}

const MODE_OPTIONS: Array<{
  id: GameMode;
  title: string;
  meta: string;
  description: string;
  icon: typeof ListChecks;
}> = [
  {
    id: 'mcq',
    title: 'Trắc nghiệm',
    meta: '50 câu · 4 đáp án A–D',
    description:
      'Xáo trộn cả thứ tự câu hỏi lẫn vị trí đáp án A, B, C, D sau mỗi lượt chơi.',
    icon: ListChecks,
  },
  {
    id: 'true_false',
    title: 'Đúng / Sai',
    meta: '4 câu · 16 nhận định',
    description:
      'Đọc tư liệu lịch sử và chọn Đúng hoặc Sai cho từng nhận định a, b, c, d.',
    icon: Scale,
  },
  {
    id: 'practice_mcq',
    title: 'Luyện tập trắc nghiệm',
    meta: '50 câu · Không giới hạn giờ',
    description:
      'Hiện đáp án đúng ngay sau khi chọn, không áp lực thời gian và cho làm lại câu sai.',
    icon: BookOpen,
  },
  {
    id: 'practice_tf',
    title: 'Luyện tập Đúng / Sai',
    meta: '4 câu · Không giới hạn giờ',
    description:
      'Chấm từng nhận định tức thì kèm đáp án đối chiếu để ghi nhớ tư liệu chắc hơn.',
    icon: Target,
  },
  {
    id: 'essay_cloze',
    title: 'Tự luận đục lỗ',
    meta: '3 câu · 21 ô trống từ khoá',
    description:
      'Điền từ khoá còn thiếu vào 3 câu tự luận Phần III kèm gợi ý và chấm điểm tự động.',
    icon: PenLine,
  },
];

const TIMER_OPTIONS: Array<{ value: TimerOption; label: string }> = [
  { value: 15, label: '15 giây' },
  { value: 20, label: '20 giây' },
  { value: 30, label: '30 giây' },
  { value: 45, label: '45 giây' },
  { value: 0, label: 'Không giới hạn' },
];

export function HomeView({
  profile,
  levelInfo,
  selectedMode,
  selectedTimer,
  effectsEnabled,
  onSelectMode,
  onSelectTimer,
  onStartGame,
  onOpenStats,
}: HomeViewProps) {
  const isPractice =
    selectedMode === 'practice_mcq' ||
    selectedMode === 'practice_tf' ||
    selectedMode === 'essay_cloze';
  const overallAccuracy =
    profile.totalAnswered > 0
      ? Math.round((profile.totalCorrect / profile.totalAnswered) * 100)
      : 0;

  return (
    <motion.div
      initial={effectsEnabled ? { opacity: 0, y: 12 } : false}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
      className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8"
    >
      {/* Hero section: clean 2-column split */}
      <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-7 flex flex-col justify-between gap-6">
          <div className="space-y-4">
            <div className="space-y-1">
              <p className="text-xs sm:text-sm font-semibold text-lavender-700">
                Ôn tập Lịch sử 11 · Học kỳ I · Năm học 2026–2027
              </p>
              <h1
                className="font-display text-4xl font-extrabold tracking-tight text-plum-900 sm:text-5xl lg:text-[3.25rem] lg:leading-[1.08]"
                style={{ textWrap: 'balance' }}
              >
                HISTORY QUIZ ARENA
                <span className="block bg-gradient-to-r from-lavender-700 via-purple-600 to-rose-500 bg-clip-text text-transparent">
                  Lịch Sử 11
                </span>
              </h1>
            </div>
            <p className="max-w-xl text-base leading-relaxed text-plum-700 sm:text-[1.05rem]">
              Học lịch sử không phải để thuộc lòng từng con số khô khan, mà để
              hiểu cách thế giới vận hành và vững vàng bước tới tương lai.
            </p>
          </div>

          <div className="flex flex-col gap-4 pt-1 sm:flex-row sm:items-center">
            <button
              type="button"
              onClick={onStartGame}
              className="cta-gradient inline-flex h-14 items-center justify-center gap-2.5 rounded-2xl px-8 font-display text-base font-bold tracking-wide text-white transition-transform duration-150 hover:-translate-y-0.5 active:translate-y-0 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lavender-500 focus-visible:ring-offset-2"
            >
              <Play className="h-5 w-5 fill-current" />
              <span>START GAME</span>
            </button>

            <div className="flex items-center gap-2 text-sm text-plum-500">
              <Shuffle className="h-4 w-4 text-lavender-600 shrink-0" />
              <span>Tự động xáo trộn câu hỏi &amp; đáp án A–D</span>
            </div>
          </div>
        </div>

        {/* Player Progress Card */}
        <div className="lg:col-span-5">
          <div className="arena-card flex h-full flex-col justify-between gap-5 rounded-3xl p-6">
            <div className="flex items-start justify-between gap-4">
              <div className="space-y-1">
                <p className="text-xs font-medium text-plum-500">
                  Hồ sơ người chơi
                </p>
                <h2 className="font-display text-xl font-bold text-plum-900">
                  {levelInfo.title}
                </h2>
                <p className="text-sm text-lavender-700 font-semibold tabular-nums">
                  Cấp độ {levelInfo.level} · {profile.totalXp.toLocaleString('vi-VN')} XP
                </p>
              </div>
              <button
                type="button"
                onClick={onOpenStats}
                className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-lavender-100 to-rose-100 text-lavender-700 transition-transform hover:scale-105 cursor-pointer shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lavender-500"
                title="Xem chi tiết thành tích"
                aria-label="Xem chi tiết thành tích"
              >
                <Award className="h-5 w-5" />
              </button>
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs font-medium text-plum-500">
                <span>Tiến trình lên cấp {levelInfo.level + 1}</span>
                <span className="tabular-nums text-plum-900">
                  {levelInfo.xpIntoLevel} / {levelInfo.xpNeededForNext} XP
                </span>
              </div>
              <div className="h-3 w-full overflow-hidden rounded-full bg-lavender-100">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-lavender-600 via-purple-500 to-rose-400 transition-all duration-300"
                  style={{ width: `${Math.max(4, levelInfo.progressPercent)}%` }}
                />
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3 border-t border-lavender-100 pt-4">
              <div>
                <p className="text-xs text-plum-500">Lượt chơi</p>
                <p className="mt-0.5 font-display text-lg font-bold text-plum-900 tabular-nums">
                  {profile.totalGamesPlayed}
                </p>
              </div>
              <div>
                <p className="text-xs text-plum-500">Chính xác</p>
                <p className="mt-0.5 font-display text-lg font-bold text-plum-900 tabular-nums">
                  {overallAccuracy}%
                </p>
              </div>
              <div>
                <p className="inline-flex items-center gap-1 text-xs text-plum-500">
                  <Flame className="h-3.5 w-3.5 text-rose-500" />
                  Combo cao nhất
                </p>
                <p className="mt-0.5 font-display text-lg font-bold text-plum-900 tabular-nums">
                  {profile.bestStreakAllTime}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Mode Selection */}
      <section className="mt-10 space-y-4">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 className="font-display text-xl font-bold text-plum-900">
            1. Chọn chế độ chơi
          </h2>
          <p className="text-sm text-plum-500">
            Giữ nguyên 100% nội dung đề cương HKI Lịch sử 11
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {MODE_OPTIONS.map((mode) => {
            const Icon = mode.icon;
            const active = selectedMode === mode.id;
            return (
              <button
                key={mode.id}
                type="button"
                onClick={() => onSelectMode(mode.id)}
                className={`group relative flex flex-col items-start gap-3 rounded-2xl p-5 text-left transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lavender-500 ${
                  active
                    ? 'arena-card ring-2 ring-lavender-600 -translate-y-0.5'
                    : 'arena-surface hover:-translate-y-0.5 hover:bg-white'
                }`}
              >
                <div className="flex w-full items-center justify-between gap-2">
                  <span
                    className={`inline-flex h-10 w-10 items-center justify-center rounded-xl transition-colors ${
                      active
                        ? 'bg-gradient-to-br from-lavender-600 to-rose-500 text-white'
                        : 'bg-lavender-100 text-lavender-700 group-hover:bg-lavender-200'
                    }`}
                  >
                    <Icon className="h-5 w-5" />
                  </span>
                  {active && (
                    <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-lavender-600 text-white">
                      <Check className="h-3.5 w-3.5" />
                    </span>
                  )}
                </div>

                <div className="space-y-1">
                  <h3 className="font-display text-base font-bold text-plum-900">
                    {mode.title}
                  </h3>
                  <p className="text-xs font-medium text-lavender-700">
                    {mode.meta}
                  </p>
                </div>

                <p className="text-xs leading-relaxed text-plum-500">
                  {mode.description}
                </p>
              </button>
            );
          })}
        </div>
      </section>

      {/* Timer Selection */}
      <section className="mt-8 arena-surface rounded-3xl p-5 sm:p-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="space-y-1">
            <h2 className="inline-flex items-center gap-2 font-display text-lg font-bold text-plum-900">
              <Clock className="h-5 w-5 text-lavender-600" />
              <span>2. Thời gian cho mỗi câu</span>
            </h2>
            <p className="text-sm text-plum-500">
              {isPractice
                ? 'Chế độ Luyện tập mặc định không giới hạn thời gian để bạn ôn tập thoải mái.'
                : selectedMode === 'true_false'
                  ? 'Thời gian áp dụng cho mỗi câu hỏi Đúng/Sai (gồm 4 nhận định a–d).'
                  : 'Cảnh báo khi còn 5 giây và tự động chuyển câu khi hết giờ.'}
            </p>
          </div>

          <div
            className={`flex flex-wrap items-center gap-2 ${
              isPractice ? 'opacity-55' : ''
            }`}
          >
            {TIMER_OPTIONS.map((option) => {
              const active = !isPractice && selectedTimer === option.value;
              const isUnlimitedPractice = isPractice && option.value === 0;
              return (
                <button
                  key={option.value}
                  type="button"
                  onClick={() => onSelectTimer(option.value)}
                  disabled={isPractice}
                  className={`rounded-xl px-4 py-2.5 text-sm font-semibold transition-all whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lavender-500 ${
                    isPractice
                      ? isUnlimitedPractice
                        ? 'bg-lavender-600 text-white cursor-not-allowed'
                        : 'bg-lavender-50 text-plum-500 cursor-not-allowed'
                      : active
                        ? 'bg-lavender-600 text-white shadow-sm cursor-pointer'
                        : 'bg-white text-plum-700 border border-lavender-200 hover:bg-lavender-50 cursor-pointer'
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        </div>
      </section>
    </motion.div>
  );
}
