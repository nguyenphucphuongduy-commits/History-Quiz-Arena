import { useState } from 'react';
import {
  Music,
  Play,
  Pause,
  SkipForward,
  Volume2,
  VolumeX,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';
import { LOFI_TRACKS, lofiEngine } from '../utils/lofiPlayer';

const LOFI_PREF_KEY = 'history_quiz_lofi_pref_v1';

function loadLofiVolume(): number {
  try {
    const raw = window.localStorage.getItem(LOFI_PREF_KEY);
    if (!raw) return 0.35;
    const parsed = JSON.parse(raw) as { volume?: number };
    return typeof parsed.volume === 'number'
      ? Math.max(0, Math.min(1, parsed.volume))
      : 0.35;
  } catch {
    return 0.35;
  }
}

export function LofiBar() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [trackIndex, setTrackIndex] = useState(0);
  const [volume, setVolume] = useState<number>(() => {
    const v = loadLofiVolume();
    lofiEngine.setVolume(v);
    return v;
  });
  const [expanded, setExpanded] = useState(false);

  const currentTrack = LOFI_TRACKS[trackIndex];

  const togglePlay = () => {
    if (isPlaying) {
      lofiEngine.stop();
      setIsPlaying(false);
    } else {
      lofiEngine.setVolume(volume);
      lofiEngine.start(trackIndex);
      setIsPlaying(true);
    }
  };

  const handleNextTrack = () => {
    const nextIdx = (trackIndex + 1) % LOFI_TRACKS.length;
    setTrackIndex(nextIdx);
    lofiEngine.setTrack(nextIdx);
    if (!isPlaying) {
      lofiEngine.setVolume(volume);
      lofiEngine.start(nextIdx);
      setIsPlaying(true);
    }
  };

  const handleVolumeChange = (nextVol: number) => {
    setVolume(nextVol);
    lofiEngine.setVolume(nextVol);
    try {
      window.localStorage.setItem(
        LOFI_PREF_KEY,
        JSON.stringify({ volume: nextVol }),
      );
    } catch {
      // Ignore storage error
    }
  };

  const toggleMute = () => {
    handleVolumeChange(volume > 0 ? 0 : 0.35);
  };

  return (
    <div className="fixed bottom-4 right-4 z-40">
      <div className="arena-card flex flex-col gap-2.5 rounded-2xl px-3 py-2.5 shadow-lg shadow-lavender-500/15">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={togglePlay}
            aria-label={isPlaying ? 'Tạm dừng nhạc lo-fi' : 'Phát nhạc lo-fi'}
            className={`inline-flex h-9 w-9 items-center justify-center rounded-xl transition-all cursor-pointer shrink-0 ${
              isPlaying
                ? 'bg-gradient-to-br from-lavender-600 to-rose-500 text-white shadow-sm'
                : 'bg-lavender-100 text-lavender-700 hover:bg-lavender-200'
            }`}
          >
            {isPlaying ? (
              <Pause className="h-4 w-4 fill-current" />
            ) : (
              <Play className="h-4 w-4 fill-current ml-0.5" />
            )}
          </button>

          <button
            type="button"
            onClick={() => setExpanded((prev) => !prev)}
            className="flex min-w-0 flex-col items-start text-left cursor-pointer pr-1"
            title="Mở điều khiển nhạc Lo-Fi"
          >
            <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-lavender-700 leading-none">
              <Music className="h-3 w-3" />
              <span>Lo-Fi Chill</span>
            </span>
            <span className="mt-1 max-w-[115px] truncate text-xs font-bold text-plum-900 leading-none">
              {currentTrack.name}
            </span>
          </button>

          <button
            type="button"
            onClick={handleNextTrack}
            aria-label="Đổi bài lo-fi khác"
            title="Đổi bài"
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-plum-700 hover:bg-lavender-100 cursor-pointer shrink-0"
          >
            <SkipForward className="h-3.5 w-3.5" />
          </button>

          <button
            type="button"
            onClick={() => setExpanded((prev) => !prev)}
            aria-label={expanded ? 'Thu gọn trình phát' : 'Mở rộng trình phát'}
            className="inline-flex h-8 w-7 items-center justify-center rounded-lg text-plum-500 hover:bg-lavender-100 cursor-pointer shrink-0"
          >
            {expanded ? (
              <ChevronDown className="h-3.5 w-3.5" />
            ) : (
              <ChevronUp className="h-3.5 w-3.5" />
            )}
          </button>
        </div>

        {expanded && (
          <div className="space-y-2 border-t border-lavender-100 pt-2">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={toggleMute}
                aria-label={volume === 0 ? 'Bật tiếng nhạc' : 'Tắt tiếng nhạc'}
                className="text-plum-600 hover:text-lavender-700 cursor-pointer"
              >
                {volume === 0 ? (
                  <VolumeX className="h-3.5 w-3.5" />
                ) : (
                  <Volume2 className="h-3.5 w-3.5" />
                )}
              </button>
              <input
                type="range"
                min={0}
                max={1}
                step={0.05}
                value={volume}
                onChange={(e) => handleVolumeChange(Number(e.target.value))}
                aria-label="Âm lượng nhạc lo-fi"
                className="h-1.5 w-full cursor-pointer accent-lavender-600"
              />
              <span className="w-8 text-right text-[11px] font-medium text-plum-500 tabular-nums">
                {Math.round(volume * 100)}%
              </span>
            </div>

            <div className="flex flex-wrap gap-1">
              {LOFI_TRACKS.map((track, idx) => (
                <button
                  key={track.id}
                  type="button"
                  onClick={() => {
                    setTrackIndex(idx);
                    lofiEngine.setTrack(idx);
                    if (!isPlaying) {
                      lofiEngine.setVolume(volume);
                      lofiEngine.start(idx);
                      setIsPlaying(true);
                    }
                  }}
                  className={`rounded-lg px-2 py-1 text-[11px] font-semibold transition-colors cursor-pointer ${
                    idx === trackIndex
                      ? 'bg-lavender-600 text-white'
                      : 'bg-lavender-50 text-plum-700 hover:bg-lavender-100'
                  }`}
                >
                  {track.name}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
