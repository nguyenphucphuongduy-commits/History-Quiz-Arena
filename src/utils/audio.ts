// Gentle Web Audio API sound effects (no external audio files required)

let audioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const AudioContextClass =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext })
      .webkitAudioContext;
  if (!AudioContextClass) return null;
  if (!audioCtx) {
    audioCtx = new AudioContextClass();
  }
  if (audioCtx.state === 'suspended') {
    void audioCtx.resume();
  }
  return audioCtx;
}

function playTone(
  frequency: number,
  duration: number,
  type: OscillatorType = 'sine',
  volume = 0.06,
  startOffset = 0,
  endFrequency?: number,
) {
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime + startOffset;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = type;
  osc.frequency.setValueAtTime(frequency, now);
  if (endFrequency !== undefined) {
    osc.frequency.exponentialRampToValueAtTime(endFrequency, now + duration);
  }

  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.linearRampToValueAtTime(volume, now + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

  osc.connect(gain);
  gain.connect(ctx.destination);

  osc.start(now);
  osc.stop(now + duration + 0.02);
}

export function playClickSound(enabled: boolean) {
  if (!enabled) return;
  playTone(520, 0.055, 'triangle', 0.035);
}

export function playCorrectSound(enabled: boolean, streak = 1) {
  if (!enabled) return;
  const pitchBoost = Math.min((streak - 1) * 18, 120);
  playTone(523.25 + pitchBoost, 0.14, 'sine', 0.06, 0);
  playTone(659.25 + pitchBoost, 0.2, 'sine', 0.065, 0.07);
}

export function playWrongSound(enabled: boolean) {
  if (!enabled) return;
  playTone(280, 0.16, 'triangle', 0.05, 0, 220);
  playTone(220, 0.22, 'triangle', 0.045, 0.1, 185);
}

export function playTickSound(enabled: boolean) {
  if (!enabled) return;
  playTone(760, 0.045, 'sine', 0.028, 0);
}

export function playLevelUpSound(enabled: boolean) {
  if (!enabled) return;
  const notes = [523.25, 659.25, 783.99, 1046.5];
  notes.forEach((note, idx) => {
    playTone(note, 0.24, 'sine', 0.06, idx * 0.09);
  });
}

export function playFinishSound(enabled: boolean) {
  if (!enabled) return;
  playTone(440, 0.16, 'sine', 0.05, 0);
  playTone(554.37, 0.16, 'sine', 0.05, 0.09);
  playTone(659.25, 0.28, 'sine', 0.06, 0.18);
}
