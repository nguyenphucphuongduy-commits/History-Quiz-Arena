import { useEffect, useState } from 'react';
import {
  X,
  Trophy,
  RefreshCw,
  LogIn,
  Flame,
  Loader2,
  Crown,
} from 'lucide-react';
import { motion } from 'motion/react';
import { type User } from '../firebase';
import {
  fetchLeaderboard,
  type LeaderboardEntry,
} from '../utils/leaderboard';

interface LeaderboardModalProps {
  currentUser: User | null;
  effectsEnabled: boolean;
  onClose: () => void;
  onSignIn: () => void;
}

function AvatarBubble({
  name,
  photoURL,
  size = 'md',
}: {
  name: string;
  photoURL?: string;
  size?: 'md' | 'lg';
}) {
  const [imgError, setImgError] = useState(false);
  const dim = size === 'lg' ? 'h-12 w-12 text-base' : 'h-9 w-9 text-sm';
  const initial = (name.trim()[0] || '?').toUpperCase();

  if (photoURL && !imgError) {
    return (
      <img
        src={photoURL}
        alt={name}
        referrerPolicy="no-referrer"
        onError={() => setImgError(true)}
        className={`${dim} rounded-full object-cover ring-2 ring-white shadow-sm shrink-0`}
      />
    );
  }

  return (
    <div
      className={`${dim} flex items-center justify-center rounded-full bg-gradient-to-br from-lavender-500 to-rose-400 font-display font-bold text-white ring-2 ring-white shadow-sm shrink-0`}
    >
      {initial}
    </div>
  );
}

export function LeaderboardModal({
  currentUser,
  effectsEnabled,
  onClose,
  onSignIn,
}: LeaderboardModalProps) {
  const [entries, setEntries] = useState<LeaderboardEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const loadBoard = async () => {
    setLoading(true);
    setErrorMsg(null);
    try {
      const data = await fetchLeaderboard(50);
      setEntries(data);
    } catch {
      setErrorMsg('Không thể tải bảng xếp hạng lúc này. Vui lòng thử lại.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void loadBoard();
  }, []);

  const top3 = entries.slice(0, 3);
  const myIndex = currentUser
    ? entries.findIndex((e) => e.userId === currentUser.uid)
    : -1;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-plum-900/40 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="leaderboard-title"
    >
      <motion.div
        initial={effectsEnabled ? { opacity: 0, y: 14, scale: 0.97 } : false}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
        className="arena-card flex max-h-[88vh] w-full max-w-2xl flex-col overflow-hidden rounded-3xl"
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-lavender-100 px-6 py-4">
          <div className="flex items-center gap-2.5">
            <Trophy className="h-5 w-5 text-amber-500" />
            <h2
              id="leaderboard-title"
              className="font-display text-lg font-bold text-plum-900"
            >
              Bảng xếp hạng người chơi
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => void loadBoard()}
              disabled={loading}
              aria-label="Làm mới bảng xếp hạng"
              title="Làm mới"
              className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-lavender-200 bg-white text-plum-700 hover:bg-lavender-50 cursor-pointer disabled:opacity-50"
            >
              <RefreshCw
                className={`h-4 w-4 ${loading ? 'animate-spin' : ''}`}
              />
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Đóng"
              className="inline-flex h-9 w-9 items-center justify-center rounded-xl text-plum-500 hover:bg-lavender-100 hover:text-plum-900 cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="overflow-y-auto px-6 py-5 space-y-5">
          {!currentUser && (
            <div className="flex flex-col gap-3 rounded-2xl border border-lavender-200 bg-lavender-50/80 p-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="text-sm">
                <p className="font-bold text-plum-900">
                  Đăng nhập để ghi danh lên bảng xếp hạng
                </p>
                <p className="text-xs text-plum-500">
                  Điểm XP và cấp độ hiện tại của bạn sẽ tự động đồng bộ.
                </p>
              </div>
              <button
                type="button"
                onClick={onSignIn}
                className="cta-gradient inline-flex h-10 items-center justify-center gap-2 rounded-xl px-4 font-display text-xs font-bold text-white cursor-pointer whitespace-nowrap shrink-0"
              >
                <LogIn className="h-3.5 w-3.5" />
                <span>Đăng nhập Google</span>
              </button>
            </div>
          )}

          {loading ? (
            <div className="flex flex-col items-center justify-center gap-2 py-12 text-sm text-plum-500">
              <Loader2 className="h-6 w-6 animate-spin text-lavender-600" />
              <span>Đang tải bảng xếp hạng...</span>
            </div>
          ) : errorMsg ? (
            <div className="rounded-2xl bg-rose-50 px-4 py-8 text-center text-sm text-rose-700">
              {errorMsg}
            </div>
          ) : entries.length === 0 ? (
            <div className="rounded-2xl bg-lavender-50/70 px-4 py-10 text-center space-y-2">
              <Trophy className="mx-auto h-8 w-8 text-lavender-400" />
              <p className="font-display text-base font-bold text-plum-900">
                Chưa có ai trên bảng xếp hạng
              </p>
              <p className="text-sm text-plum-500">
                Đăng nhập Google và hoàn thành một lượt chơi để trở thành người
                dẫn đầu!
              </p>
            </div>
          ) : (
            <>
              {/* Top 3 Podium */}
              {top3.length > 0 && (
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                  {top3.map((entry, idx) => {
                    const rank = idx + 1;
                    const podiumStyle =
                      rank === 1
                        ? 'bg-gradient-to-br from-amber-50 to-rose-50 border-amber-200'
                        : rank === 2
                          ? 'bg-gradient-to-br from-lavender-50 to-slate-50 border-lavender-200'
                          : 'bg-gradient-to-br from-rose-50/70 to-lavender-50/60 border-rose-200';
                    const isMe = currentUser?.uid === entry.userId;

                    return (
                      <div
                        key={entry.userId}
                        className={`relative flex flex-col items-center gap-2 rounded-2xl border p-4 text-center ${podiumStyle} ${
                          isMe ? 'ring-2 ring-lavender-600' : ''
                        }`}
                      >
                        <div className="inline-flex items-center gap-1 text-xs font-extrabold text-plum-700">
                          {rank === 1 && (
                            <Crown className="h-3.5 w-3.5 text-amber-500" />
                          )}
                          <span>Hạng #{rank}</span>
                        </div>
                        <AvatarBubble
                          name={entry.displayName}
                          photoURL={entry.photoURL}
                          size="lg"
                        />
                        <div className="w-full min-w-0">
                          <p className="truncate font-display text-sm font-bold text-plum-900">
                            {entry.displayName}
                            {isMe ? ' (Bạn)' : ''}
                          </p>
                          <p className="truncate text-xs text-plum-500">
                            Cấp {entry.level} · {entry.title}
                          </p>
                        </div>
                        <p className="font-display text-base font-extrabold text-lavender-700 tabular-nums">
                          {entry.totalXp.toLocaleString('vi-VN')} XP
                        </p>
                      </div>
                    );
                  })}
                </div>
              )}

              {/* Full Ranked List */}
              <div className="divide-y divide-lavender-100 rounded-2xl border border-lavender-100 bg-white">
                {entries.map((entry, idx) => {
                  const rank = idx + 1;
                  const isMe = currentUser?.uid === entry.userId;
                  return (
                    <div
                      key={entry.userId}
                      className={`flex items-center justify-between gap-3 px-4 py-3 text-sm transition-colors ${
                        isMe ? 'bg-lavender-50/90' : 'hover:bg-lavender-50/40'
                      }`}
                    >
                      <div className="flex min-w-0 items-center gap-3">
                        <span
                          className={`w-7 text-center font-display text-sm font-extrabold tabular-nums shrink-0 ${
                            rank === 1
                              ? 'text-amber-600'
                              : rank === 2
                                ? 'text-slate-600'
                                : rank === 3
                                  ? 'text-rose-500'
                                  : 'text-plum-500'
                          }`}
                        >
                          #{rank}
                        </span>
                        <AvatarBubble
                          name={entry.displayName}
                          photoURL={entry.photoURL}
                        />
                        <div className="min-w-0">
                          <p className="truncate font-semibold text-plum-900">
                            {entry.displayName}
                            {isMe ? ' (Bạn)' : ''}
                          </p>
                          <p className="truncate text-xs text-plum-500 tabular-nums">
                            Cấp {entry.level} · {entry.accuracy}% chính xác ·{' '}
                            <Flame className="inline h-3 w-3 -mt-0.5 mr-0.5 text-rose-500" />
                            {entry.bestStreakAllTime}
                          </p>
                        </div>
                      </div>

                      <div className="text-right shrink-0">
                        <p className="font-display text-sm font-extrabold text-lavender-700 tabular-nums">
                          {entry.totalXp.toLocaleString('vi-VN')} XP
                        </p>
                        <p className="text-[11px] text-plum-500 tabular-nums">
                          {entry.totalGamesPlayed} lượt
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </>
          )}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between gap-3 border-t border-lavender-100 bg-lavender-50/50 px-6 py-3.5 text-xs text-plum-500">
          <span>
            {myIndex >= 0
              ? `Vị trí của bạn: Hạng #${myIndex + 1} / ${entries.length}`
              : `${entries.length} người chơi đang tham gia`}
          </span>
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl bg-lavender-600 px-4 py-2 text-xs font-semibold text-white hover:bg-lavender-700 cursor-pointer"
          >
            Đóng
          </button>
        </div>
      </motion.div>
    </div>
  );
}
