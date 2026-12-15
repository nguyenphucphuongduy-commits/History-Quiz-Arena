// Cozy Web Audio API synthesized Lo-Fi Hip-Hop / Study Beats Engine
// Zero external URLs, zero copyright issues, smooth warm sound.

export interface LofiTrack {
  id: string;
  name: string;
  bpm: number;
  chords: number[][]; // Each chord is an array of MIDI note numbers
  melodyNotes: number[];
}

export const LOFI_TRACKS: LofiTrack[] = [
  {
    id: 'lavender_night',
    name: 'Đêm Lavender',
    bpm: 72,
    // Fmaj7 - Em7 - Dm7 - Cmaj7
    chords: [
      [53, 57, 60, 64, 67],
      [52, 55, 59, 62, 64],
      [50, 53, 57, 60, 64],
      [48, 52, 55, 59, 62],
    ],
    melodyNotes: [72, 74, 76, 79, 76, 74, 72, 69, 67, 72, 74, 76],
  },
  {
    id: 'morning_tea',
    name: 'Cà phê Sáng',
    bpm: 78,
    // Cmaj9 - Am9 - Fmaj7 - G6
    chords: [
      [48, 52, 55, 59, 62],
      [45, 52, 55, 59, 60],
      [53, 57, 60, 64, 67],
      [43, 50, 55, 59, 64],
    ],
    melodyNotes: [76, 74, 72, 69, 72, 74, 76, 79, 81, 79, 76, 74],
  },
  {
    id: 'study_corner',
    name: 'Góc Học Tập',
    bpm: 66,
    // Ebmaj7 - Cm7 - Fm7 - Bb9
    chords: [
      [51, 55, 58, 62, 65],
      [48, 55, 58, 62, 63],
      [53, 56, 60, 63, 67],
      [46, 53, 56, 60, 62],
    ],
    melodyNotes: [70, 72, 74, 75, 74, 72, 70, 67, 70, 72, 74, 77],
  },
];

function midiToFreq(midi: number): number {
  return 440 * Math.pow(2, (midi - 69) / 12);
}

class LofiMusicEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private filterNode: BiquadFilterNode | null = null;
  private vinylNode: AudioBufferSourceNode | null = null;
  private schedulerId: number | null = null;
  private playing = false;
  private stepIndex = 0;
  private trackIndex = 0;
  private volume = 0.35;

  private ensureContext(): boolean {
    if (typeof window === 'undefined') return false;
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;
    if (!AudioCtx) return false;

    if (!this.ctx) {
      this.ctx = new AudioCtx();
      this.filterNode = this.ctx.createBiquadFilter();
      this.filterNode.type = 'lowpass';
      this.filterNode.frequency.value = 1350;
      this.filterNode.Q.value = 0.7;

      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = this.volume;

      this.filterNode.connect(this.masterGain);
      this.masterGain.connect(this.ctx.destination);
    }

    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }
    return true;
  }

  private startVinylCrackle() {
    if (!this.ctx || !this.masterGain || this.vinylNode) return;
    const bufferSize = this.ctx.sampleRate * 3;
    const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);

    let lastOut = 0;
    for (let i = 0; i < bufferSize; i += 1) {
      const white = Math.random() * 2 - 1;
      // Soft pink/brown noise
      data[i] = (lastOut + 0.02 * white) / 1.02;
      lastOut = data[i];
      // Occasional tiny dust pop
      if (Math.random() < 0.00075) {
        data[i] += (Math.random() * 2 - 1) * 0.28;
      }
      data[i] *= 0.22;
    }

    const source = this.ctx.createBufferSource();
    source.buffer = buffer;
    source.loop = true;

    const hp = this.ctx.createBiquadFilter();
    hp.type = 'highpass';
    hp.frequency.value = 1400;

    const gain = this.ctx.createGain();
    gain.gain.value = 0.055;

    source.connect(hp);
    hp.connect(gain);
    gain.connect(this.masterGain);
    source.start();
    this.vinylNode = source;
  }

  private stopVinylCrackle() {
    if (this.vinylNode) {
      try {
        this.vinylNode.stop();
        this.vinylNode.disconnect();
      } catch {
        // Ignore already stopped source
      }
      this.vinylNode = null;
    }
  }

  private playChord(notes: number[], time: number, duration: number) {
    if (!this.ctx || !this.filterNode) return;

    notes.forEach((midi, idx) => {
      if (!this.ctx || !this.filterNode) return;
      const osc = this.ctx.createOscillator();
      const subGain = this.ctx.createGain();

      // Warm electric piano blend
      osc.type = idx % 2 === 0 ? 'triangle' : 'sine';
      // Subtle lo-fi detune warmth
      osc.detune.value = (idx % 2 === 0 ? -1 : 1) * 3.5;
      osc.frequency.setValueAtTime(midiToFreq(midi), time);

      const peak = idx === 0 ? 0.085 : 0.042;
      subGain.gain.setValueAtTime(0.0001, time);
      subGain.gain.linearRampToValueAtTime(peak, time + 0.08);
      subGain.gain.exponentialRampToValueAtTime(peak * 0.65, time + duration * 0.45);
      subGain.gain.exponentialRampToValueAtTime(0.0001, time + duration);

      osc.connect(subGain);
      subGain.connect(this.filterNode);

      osc.start(time);
      osc.stop(time + duration + 0.06);
    });
  }

  private playMelodyPluck(midi: number, time: number, duration: number) {
    if (!this.ctx || !this.filterNode) return;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(midiToFreq(midi), time);
    osc.detune.value = (Math.random() - 0.5) * 6;

    gain.gain.setValueAtTime(0.0001, time);
    gain.gain.linearRampToValueAtTime(0.048, time + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, time + duration);

    osc.connect(gain);
    gain.connect(this.filterNode);

    osc.start(time);
    osc.stop(time + duration + 0.05);
  }

  private playKick(time: number) {
    if (!this.ctx || !this.masterGain) return;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(118, time);
    osc.frequency.exponentialRampToValueAtTime(42, time + 0.12);

    gain.gain.setValueAtTime(0.16, time);
    gain.gain.exponentialRampToValueAtTime(0.0001, time + 0.18);

    osc.connect(gain);
    gain.connect(this.masterGain);

    osc.start(time);
    osc.stop(time + 0.2);
  }

  private playSnare(time: number) {
    if (!this.ctx || !this.masterGain) return;
    const bufferSize = Math.floor(this.ctx.sampleRate * 0.12);
    const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i += 1) {
      data[i] = (Math.random() * 2 - 1) * (1 - i / bufferSize);
    }

    const noise = this.ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.value = 1100;
    filter.Q.value = 0.8;

    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0.065, time);
    gain.gain.exponentialRampToValueAtTime(0.0001, time + 0.11);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(this.masterGain);

    noise.start(time);
  }

  private playHat(time: number) {
    if (!this.ctx || !this.masterGain) return;
    const bufferSize = Math.floor(this.ctx.sampleRate * 0.045);
    const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i += 1) {
      data[i] = (Math.random() * 2 - 1) * (1 - i / bufferSize);
    }

    const noise = this.ctx.createBufferSource();
    noise.buffer = buffer;

    const hp = this.ctx.createBiquadFilter();
    hp.type = 'highpass';
    hp.frequency.value = 5500;

    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0.022, time);
    gain.gain.exponentialRampToValueAtTime(0.0001, time + 0.04);

    noise.connect(hp);
    hp.connect(gain);
    gain.connect(this.masterGain);

    noise.start(time);
  }

  private scheduleTick() {
    if (!this.playing || !this.ctx) return;

    const track = LOFI_TRACKS[this.trackIndex];
    const beatSec = 60 / track.bpm;
    const eighthSec = beatSec / 2;
    const step = this.stepIndex % 32; // 4 bars of 8 eighth-notes
    const now = this.ctx.currentTime + 0.02;

    // Gentle swing on off-beats
    const swingOffset = step % 2 === 1 ? eighthSec * 0.16 : 0;
    const hitTime = now + swingOffset;

    // Chord at the start of every bar (steps 0, 8, 16, 24)
    if (step % 8 === 0) {
      const chordIdx = Math.floor(step / 8) % track.chords.length;
      this.playChord(track.chords[chordIdx], now, beatSec * 3.9);
    }

    // Soft boom-bap groove
    const barStep = step % 8;
    if (barStep === 0 || barStep === 5) {
      this.playKick(hitTime);
    }
    if (barStep === 2 || barStep === 6) {
      this.playSnare(hitTime);
    }
    if (barStep % 2 === 0 || Math.random() < 0.55) {
      this.playHat(hitTime);
    }

    // Sparse cozy Rhodes melody
    if ((barStep === 1 || barStep === 4 || barStep === 7) && Math.random() < 0.65) {
      const note =
        track.melodyNotes[
          (Math.floor(this.stepIndex / 2) + barStep) % track.melodyNotes.length
        ];
      this.playMelodyPluck(note, hitTime, beatSec * 1.15);
    }

    this.stepIndex += 1;

    this.schedulerId = window.setTimeout(() => {
      this.scheduleTick();
    }, eighthSec * 1000);
  }

  public start(trackIdx?: number) {
    if (trackIdx !== undefined) {
      this.trackIndex = Math.max(0, trackIdx % LOFI_TRACKS.length);
    }
    if (!this.ensureContext()) return;
    if (this.playing) return;

    this.playing = true;
    this.startVinylCrackle();
    this.scheduleTick();
  }

  public stop() {
    this.playing = false;
    if (this.schedulerId !== null) {
      window.clearTimeout(this.schedulerId);
      this.schedulerId = null;
    }
    this.stopVinylCrackle();
  }

  public setTrack(trackIdx: number) {
    this.trackIndex = Math.max(0, trackIdx % LOFI_TRACKS.length);
    this.stepIndex = 0;
  }

  public setVolume(vol: number) {
    this.volume = Math.max(0, Math.min(1, vol));
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(
        this.volume,
        this.ctx.currentTime,
        0.04,
      );
    }
  }

  public isPlaying(): boolean {
    return this.playing;
  }

  public getVolume(): number {
    return this.volume;
  }

  public getTrackIndex(): number {
    return this.trackIndex;
  }
}

export const lofiEngine = new LofiMusicEngine();
