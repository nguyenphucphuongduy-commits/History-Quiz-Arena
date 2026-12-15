import {
  Trophy,
  Volume2,
  VolumeX,
  Sparkles,
  LogIn,
  LogOut,
  BarChart3,
} from 'lucide-react';
import { type User } from '../firebase';
import { LevelInfo, Screen } from '../types/quiz';

interface HeaderProps {
  screen: Screen;
  levelInfo: LevelInfo;
  soundEnabled: boolean;
  effectsEnabled: boolean;
  currentUser: User | null;
  authReady: boolean;
  onToggleSound: () => void;
  onToggleEffects: () => void;
  onOpenStats: () => void;
  onOpenLeaderboard: () => void;
  onSignIn: () => void;
  onSignOut: () => void;
  onGoHome: () => void;
}

export function Header({
  levelInfo,
  soundEnabled,
  effectsEnabled,
  currentUser,
  authReady,
  onToggleSound,
  onToggleEffects,
  onOpenStats,
  onOpenLeaderboard,
  onSignIn,
  onSignOut,
  onGoHome,
}: HeaderProps) {
  return (
    <header className="sticky top-0 z-30 border-b border-lavender-200/70 bg-white/75 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        <button
          type="button"
          onClick={onGoHome}
          className="inline-flex items-center gap-2.5 font-display text-base sm:text-lg font-extrabold tracking-tight text-plum-900 whitespace-nowrap shrink-0 cursor-pointer transition-colors hover:text-lavender-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lavender-500 rounded-md"
        >
          <img
            src="/src/assets/images/history_quiz_logo_1797249178509.jpg"
            alt="History Quiz Arena Logo"
            referrerPolicy="no-referrer"
            className="h-9 w-9 rounded-full object-cover ring-2 ring-lavender-200 shadow-sm shrink-0"
          />
          <span>History Quiz Arena</span>
        </button>

        <nav className="flex items-center gap-1.5 sm:gap-3">
          <button
            type="button"
            onClick={onOpenLeaderboard}
            className="inline-flex items-center gap-1.5 rounded-xl px-2.5 py-2 text-xs sm:text-sm font-semibold text-plum-700 hover:bg-lavender-100/80 hover:text-lavender-700 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lavender-500"
            title="Bảng xếp hạng"
          >
            <Trophy className="h-4 w-4 text-amber-500" />
            <span className="hidden sm:inline">Xếp hạng</span>
          </button>

          <button
            type="button"
            onClick={onOpenStats}
            className="inline-flex items-center gap-1.5 rounded-xl px-2.5 py-2 text-xs sm:text-sm font-semibold text-plum-700 hover:bg-lavender-100/80 hover:text-lavender-700 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lavender-500"
            title="Cấp độ & Lịch sử"
          >
            <BarChart3 className="h-4 w-4 text-lavender-600" />
            <span className="tabular-nums">Cấp {levelInfo.level}</span>
          </button>

          <button
            type="button"
            onClick={onToggleSound}
            aria-label={soundEnabled ? 'Tắt âm thanh' : 'Bật âm thanh'}
            title={soundEnabled ? 'Tắt âm thanh' : 'Bật âm thanh'}
            className={`inline-flex h-9 w-9 items-center justify-center rounded-xl border transition-all cursor-pointer shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lavender-500 ${
              soundEnabled
                ? 'border-lavender-200 bg-lavender-100/80 text-lavender-700 hover:bg-lavender-200/70'
                : 'border-slate-200 bg-white/80 text-plum-500 hover:text-plum-900'
            }`}
          >
            {soundEnabled ? (
              <Volume2 className="h-4 w-4" />
            ) : (
              <VolumeX className="h-4 w-4" />
            )}
          </button>

          <button
            type="button"
            onClick={onToggleEffects}
            aria-label={effectsEnabled ? 'Tắt hiệu ứng' : 'Bật hiệu ứng'}
            title={effectsEnabled ? 'Tắt hiệu ứng' : 'Bật hiệu ứng'}
            className={`inline-flex h-9 w-9 items-center justify-center rounded-xl border transition-all cursor-pointer shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lavender-500 ${
              effectsEnabled
                ? 'border-rose-200 bg-rose-50 text-rose-600 hover:bg-rose-100/80'
                : 'border-slate-200 bg-white/80 text-plum-500 hover:text-plum-900'
            }`}
          >
            <Sparkles className="h-4 w-4" />
          </button>

          {authReady && (
            currentUser ? (
              <div className="flex items-center gap-1.5 pl-1">
                {currentUser.photoURL ? (
                  <img
                    src={currentUser.photoURL}
                    alt={currentUser.displayName || 'Tài khoản'}
                    referrerPolicy="no-referrer"
                    className="h-8 w-8 rounded-full object-cover ring-2 ring-lavender-200 shrink-0"
                  />
                ) : (
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-lavender-600 text-xs font-bold text-white shrink-0">
                    {(currentUser.displayName || 'U')[0].toUpperCase()}
                  </div>
                )}
                <button
                  type="button"
                  onClick={onSignOut}
                  aria-label="Đăng xuất"
                  title={`Đăng xuất (${currentUser.displayName || currentUser.email || ''})`}
                  className="inline-flex h-9 items-center gap-1 rounded-xl border border-lavender-200 bg-white px-2.5 text-xs font-semibold text-plum-700 hover:bg-rose-50 hover:border-rose-200 hover:text-rose-600 cursor-pointer whitespace-nowrap shrink-0 transition-colors"
                >
                  <LogOut className="h-3.5 w-3.5" />
                  <span className="hidden md:inline">Đăng xuất</span>
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={onSignIn}
                className="inline-flex h-9 items-center gap-1.5 rounded-xl bg-lavender-600 px-3.5 text-xs font-bold text-white hover:bg-lavender-700 cursor-pointer whitespace-nowrap shrink-0 transition-colors"
              >
                <LogIn className="h-3.5 w-3.5" />
                <span>Đăng nhập</span>
              </button>
            )
          )}
        </nav>
      </div>
    </header>
  );
}
