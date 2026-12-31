// Every sound is made here from oscillators and noise: the breeze and birds,
// the fire, an unhurried tune of plucked notes, crickets at dusk, and the small
// sounds of brushes, water, footsteps and a squirrel with an acorn.
import type { Kit } from '../platform/kit/types';

export type SoundName = 'dip' | 'pick' | 'rinse' | 'shake' | 'set' | 'big' | 'chirp' | 'crunch' | 'nut' | 'step' | 'grass' | 'creak' | 'voice' | 'hang' | 'gather' | 'plant' | 'aim' | 'drop';

export interface SoundState {
  /** 0 morning to 1 sunset. */
  day: number;
  /** 0 indoors by the fire, 1 out in the valley. */
  outside: number;
  /** 0 to 1: how close the fire is. */
  fire: number;
  /** 0 to 1: how hard the brush is moving on the canvas. */
  brush: number;
  /** 0 to 1: how hard it is raining. */
  rain?: number;
  /** 0 to 1: how much has been painted. The tune fills out as the valley does. */
  painted?: number;
}

export interface Sound { update(dt: number, state: SoundState): void; play(name: SoundName, colour?: number): void }

const D = 146.83;
const note = (n: number): number => D * Math.pow(2, n / 12);
// Four gentle chords, and the scale the painting sounds are taken from.
const CHORDS: number[][] = [[0, 7, 12, 16, 19], [-3, 4, 9, 12, 16], [-7, 0, 5, 9, 14], [-5, 2, 7, 11, 14]];
const SCALE = [12, 14, 16, 19, 21, 24, 26, 28];
const REST = -99;
// The tune, a bar of twelve beats at a time: a question, an answer, a climb and a coming home.
const PHRASES: number[][] = [
  [16, REST, 14, 12, REST, REST, 7, REST, 9, 12, REST, REST],
  [9, REST, 12, 14, REST, 16, REST, REST, 14, REST, 12, REST],
  [19, REST, 16, 14, REST, 12, 14, REST, REST, 9, REST, REST],
  [14, REST, 16, REST, 12, REST, 9, 7, REST, REST, REST, REST],
  [12, 14, 16, REST, 19, REST, 21, REST, 19, 16, REST, REST],
  [21, REST, 19, REST, 16, 14, REST, REST, 12, REST, 14, REST],
  [16, REST, REST, 19, REST, 16, 14, REST, 12, REST, 9, REST],
  [7, REST, 9, 12, REST, REST, 14, REST, 12, REST, REST, REST],
];
const BEAT = 0.6;

export function createSound(kit: Kit): Sound {
  const { ctx } = kit.audio;
  // Everything meets here first: brought up to a comfortable level, with the loudest moments held gently.
  const out = ctx.createGain();
  out.gain.value = 2.3;
  const hold = ctx.createDynamicsCompressor();
  hold.threshold.value = -16;
  hold.knee.value = 14;
  hold.ratio.value = 3;
  hold.attack.value = 0.008;
  hold.release.value = 0.3;
  out.connect(hold).connect(kit.audio.out);
  const impulse = ctx.createBuffer(2, Math.floor(ctx.sampleRate * 2.4), ctx.sampleRate);
  for (let channel = 0; channel < 2; channel += 1) {
    const data = impulse.getChannelData(channel);
    for (let i = 0; i < data.length; i += 1) data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / data.length, 3.4);
  }
  const room = ctx.createConvolver();
  room.buffer = impulse;
  const roomGain = ctx.createGain();
  roomGain.gain.value = 0.26;
  room.connect(roomGain).connect(out);

  const noise = ctx.createBuffer(1, ctx.sampleRate * 3, ctx.sampleRate);
  const values = noise.getChannelData(0);
  for (let i = 0; i < values.length; i += 1) values[i] = Math.random() * 2 - 1;
  /** Endless noise through a filter, with a volume that can be moved. */
  const bed = (type: BiquadFilterType, frequency: number, q: number): { gain: GainNode; filter: BiquadFilterNode } => {
    const source = ctx.createBufferSource();
    source.buffer = noise;
    source.loop = true;
    const filter = ctx.createBiquadFilter();
    filter.type = type;
    filter.frequency.value = frequency;
    filter.Q.value = q;
    const gain = ctx.createGain();
    gain.gain.value = 0;
    source.connect(filter).connect(gain).connect(out);
    source.start();
    return { gain, filter };
  };
  const wind = bed('lowpass', 420, 0.4);
  const leaves = bed('bandpass', 2400, 0.5);
  const fire = bed('lowpass', 240, 0.6);
  // Rain: a hiss out in the open, a soft patter on the roof from inside.
  const hiss = bed('bandpass', 3200, 0.35);
  const roof = bed('lowpass', 900, 0.5);
  const bristle = bed('bandpass', 3100, 0.8);

  const tone = (frequency: number, at: number, length: number, volume: number, type: OscillatorType = 'triangle', wet = 0.6, bend = 1, side = 0): void => {
    const osc = ctx.createOscillator();
    osc.type = type;
    osc.frequency.setValueAtTime(frequency, at);
    if (bend !== 1) osc.frequency.exponentialRampToValueAtTime(frequency * bend, at + length * 0.8);
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, at);
    gain.gain.exponentialRampToValueAtTime(volume, at + Math.min(0.012, length * 0.2));
    gain.gain.exponentialRampToValueAtTime(0.0001, at + length);
    osc.connect(gain);
    if (side !== 0) {
      const pan = ctx.createStereoPanner();
      pan.pan.value = side;
      gain.connect(pan).connect(out);
    } else gain.connect(out);
    if (wet > 0) {
      const send = ctx.createGain();
      send.gain.value = wet;
      gain.connect(send).connect(room);
    }
    osc.start(at);
    osc.stop(at + length + 0.05);
  };
  /** A plucked string: a warm note with a quieter one above it that fades sooner. */
  const pluck = (n: number, at: number, volume: number): void => {
    tone(note(n), at, 2.6, volume, 'triangle', 0.8);
    tone(note(n) * 2.001, at, 1.1, volume * 0.32, 'sine', 0.6);
    tone(note(n) * 3, at, 0.35, volume * 0.13, 'sine', 0.4);
  };
  /** A long soft chord note that breathes in and out: two voices a hair apart, with the top taken off. */
  const pad = (n: number, at: number, volume: number): void => {
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(320, at);
    filter.frequency.linearRampToValueAtTime(760, at + 3.4);
    filter.frequency.linearRampToValueAtTime(300, at + 8.2);
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, at);
    gain.gain.linearRampToValueAtTime(volume, at + 2.4);
    gain.gain.linearRampToValueAtTime(0.0001, at + 8.4);
    filter.connect(gain).connect(out);
    gain.connect(room);
    for (const detune of [-5, 6]) {
      const osc = ctx.createOscillator();
      osc.type = 'sawtooth';
      osc.frequency.value = note(n);
      osc.detune.value = detune;
      osc.connect(filter);
      osc.start(at);
      osc.stop(at + 8.5);
    }
  };
  const puff = (at: number, length: number, frequency: number, q: number, volume: number, type: BiquadFilterType = 'bandpass', bend = 1): void => {
    const source = ctx.createBufferSource();
    source.buffer = noise;
    const filter = ctx.createBiquadFilter();
    filter.type = type;
    filter.frequency.setValueAtTime(frequency, at);
    if (bend !== 1) filter.frequency.exponentialRampToValueAtTime(frequency * bend, at + length);
    filter.Q.value = q;
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, at);
    gain.gain.exponentialRampToValueAtTime(volume, at + length * 0.15);
    gain.gain.exponentialRampToValueAtTime(0.0001, at + length);
    source.connect(filter).connect(gain);
    gain.connect(out);
    source.start(at, Math.random() * 2, length + 0.05);
  };

  let chord = 0;
  let chordIn = 1.5;
  let bar = 0;
  let dropIn = 0;
  let birdIn = 3;
  let cricketIn = 1;
  let crackleIn = 0.4;
  let clock = 0;
  let foot = 0;
  return {
    update(dt, state) {
      clock += dt;
      const now = ctx.currentTime;
      const gust = 0.6 + 0.4 * Math.sin(clock * 0.23) * Math.sin(clock * 0.071 + 1);
      wind.gain.gain.setTargetAtTime((0.02 + state.outside * 0.07) * gust, now, 0.4);
      leaves.gain.gain.setTargetAtTime((0.002 + state.outside * 0.012) * gust, now, 0.5);
      fire.gain.gain.setTargetAtTime(0.012 + state.fire * 0.075, now, 0.3);
      const rain = state.rain ?? 0;
      hiss.gain.gain.setTargetAtTime(rain * (0.012 + state.outside * 0.05), now, 0.6);
      roof.gain.gain.setTargetAtTime(rain * 0.05 * (1 - state.outside * 0.7), now, 0.6);
      bristle.gain.gain.setTargetAtTime(state.brush * (0.03 + 0.02 * Math.sin(clock * 21)), now, 0.04);
      crackleIn -= dt;
      if (crackleIn <= 0) {
        crackleIn = 0.06 + Math.random() * 0.5;
        if (state.fire > 0.05) puff(now, 0.03 + Math.random() * 0.03, 1600 + Math.random() * 2600, 2, 0.05 * state.fire * Math.random());
      }

      // The tune: a slow chord underneath, and notes that wander over it.
      // A whole bar is set out ahead of time, so a slow frame never makes it stumble.
      chordIn -= dt;
      if (chordIn <= 0) {
        chordIn += BEAT * 12;
        if (chordIn <= 0) chordIn = BEAT * 12;
        chord = (chord + 1) % CHORDS.length;
        const notes = CHORDS[chord];
        const full = state.painted ?? 0;
        const late = Math.max(0, (state.day - 0.78) / 0.22);
        notes.slice(0, 3).forEach((n, i) => {
          pad(n, now + i * 0.05, 0.009 + full * 0.003);
          pluck(n, now + i * 0.16, 0.034);
        });
        // Fingers rolling through the chord, more of them as the picture fills.
        for (let i = 2; i < 12; i += 1) if (Math.random() < 0.18 + full * 0.5) pluck(notes[(i * 2 + bar) % notes.length], now + (i + (i % 2) * 0.04) * BEAT, 0.013 + full * 0.008);
        // The tune itself rests one bar in four, or more while it rains; in the evening it drops an octave.
        const quiet = rain > 0.15 ? 0.55 : 0.25;
        if (Math.random() > quiet) {
          PHRASES[(chord + (Math.floor(bar / 4) % 2) * 4) % PHRASES.length].forEach((n, i) => {
            if (n !== REST) pluck(n + (late > 0.4 ? 0 : 12), now + i * BEAT + Math.random() * 0.025, 0.03 + (i === 0 ? 0.01 : 0) + Math.random() * 0.006);
          });
        }
        bar += 1;
      }
      // Rain on the sill and the leaves: single drops, high and light.
      dropIn -= dt;
      if (rain > 0.06 && dropIn <= 0) {
        dropIn = 0.05 + Math.random() * (0.5 - rain * 0.35);
        tone(1100 + Math.random() * 1500, now, 0.045, 0.006 + Math.random() * 0.008, 'sine', 0.35, 1.5, Math.random() * 1.6 - 0.8);
      }

      const dusk = Math.max(0, (state.day - 0.78) / 0.22);
      birdIn -= dt;
      if (birdIn <= 0) {
        birdIn = 1.6 + Math.random() * 6;
        if (Math.random() > dusk) {
          const pitch = 2300 + Math.random() * 1700;
          const calls = 2 + Math.floor(Math.random() * 4);
          const side = Math.random() * 1.6 - 0.8;
          for (let i = 0; i < calls; i += 1) tone(pitch * (1 + Math.random() * 0.12), now + i * (0.11 + Math.random() * 0.05), 0.09, 0.007 + state.outside * 0.012, 'sine', 0.5, 0.8 + Math.random() * 0.5, side);
        }
      }
      cricketIn -= dt;
      if (cricketIn <= 0) {
        cricketIn = 0.75 + Math.random() * 0.4;
        if (dusk > 0.1) for (let i = 0; i < 3; i += 1) tone(4350, now + i * 0.055, 0.04, 0.006 * dusk * (0.5 + state.outside), 'sine', 0.2);
      }
    },
    play(name, colour = 0) {
      const now = ctx.currentTime;
      if (name === 'dip') { puff(now, 0.16, 900, 1.4, 0.12, 'lowpass', 0.5); pluck(SCALE[colour % SCALE.length], now, 0.05); }
      else if (name === 'pick') { puff(now, 0.05, 2200, 2, 0.1); tone(620, now, 0.08, 0.05, 'triangle', 0.3); }
      else if (name === 'rinse') for (let i = 0; i < 6; i += 1) { puff(now + i * 0.13, 0.16, 700 + (i % 2) * 500, 1.5, 0.12, 'bandpass', 1.6); tone(500 + Math.random() * 500, now + i * 0.13, 0.07, 0.025, 'sine', 0.3, 1.8); }
      else if (name === 'shake') for (let i = 0; i < 9; i += 1) { puff(now + i * 0.085, 0.05, 1300, 1.2, 0.17); tone(170, now + i * 0.085, 0.05, 0.08, 'triangle', 0.2, 0.7); }
      else if (name === 'set') [0, 2, 4].forEach((n, i) => pluck(SCALE[(colour + n) % SCALE.length], now + i * 0.085, 0.05));
      else if (name === 'big') { tone(note(-12), now, 2.6, 0.13, 'sine', 0.8); puff(now, 1.8, 180, 0.6, 0.12, 'lowpass', 0.5); [0, 7, 12, 16].forEach((n, i) => pluck(n, now + 0.2 + i * 0.12, 0.05)); }
      else if (name === 'chirp') for (let i = 0; i < 3; i += 1) tone(1500 + i * 130, now + i * 0.1, 0.07, 0.04, 'triangle', 0.4, 1.35);
      else if (name === 'crunch') for (let i = 0; i < 16; i += 1) puff(now + i * 0.26 + Math.random() * 0.05, 0.04, 2700, 1.6, 0.075);
      else if (name === 'nut') { tone(880, now, 0.05, 0.06, 'triangle', 0.3); tone(1180, now + 0.05, 0.05, 0.05, 'triangle', 0.3); }
      else if (name === 'step') { foot = 1 - foot; puff(now, 0.09, 210 + foot * 45, 1, 0.16, 'lowpass', 0.6); }
      else if (name === 'grass') puff(now, 0.15, 1500 + Math.random() * 700, 0.7, 0.028);
      else if (name === 'creak') { tone(150, now, 0.5, 0.02, 'sawtooth', 0.4, 1.3); tone(96, now, 0.3, 0.06, 'sine', 0.3); }
      else if (name === 'voice') [0, 1, 2].forEach((i) => tone(note(-9 + [0, 2, -1][(i + colour) % 3]), now + i * 0.17, 0.2, 0.028, 'sine', 0.5, 0.94));
      else if (name === 'gather') { puff(now, 0.12, 1800, 0.8, 0.05); [0, 4, 7].forEach((n, i) => pluck(SCALE[(colour + n) % SCALE.length] + 12, now + i * 0.06, 0.04)); }
      else if (name === 'drop') { tone(700, now, 0.04, 0.025, 'triangle', 0.3); tone(520, now + 0.14, 0.04, 0.018, 'triangle', 0.3); }
      else if (name === 'plant') { puff(now, 0.35, 260, 0.8, 0.08, 'lowpass', 0.5); [0, 5, 9, 12, 17].forEach((n, i) => pluck(n, now + 0.15 + i * 0.1, 0.05)); }
      else if (name === 'aim') { [12, 16, 19, 24].forEach((n, i) => pluck(n, now + i * 0.11, 0.06)); tone(note(24), now + 0.44, 1.4, 0.02, 'sine', 0.5); }
      else { puff(now, 0.1, 500, 1, 0.2, 'lowpass'); [0, 4, 7, 12, 16, 19, 24].forEach((n, i) => pluck(n, now + 0.25 + i * 0.16, 0.06)); }
    },
  };
}
