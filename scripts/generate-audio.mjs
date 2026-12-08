import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const OUT_DIR = path.resolve(__dirname, '../public/audio');
fs.mkdirSync(OUT_DIR, { recursive: true });

const SAMPLE_RATE = 48000;

function writeWav(filename, left, right) {
  const numSamples = left.length;
  const buffer = Buffer.alloc(44 + numSamples * 4);

  buffer.write('RIFF', 0);
  buffer.writeUInt32LE(36 + numSamples * 4, 4);
  buffer.write('WAVE', 8);
  buffer.write('fmt ', 12);
  buffer.writeUInt32LE(16, 16); // PCM
  buffer.writeUInt16LE(1, 20); // Linear PCM
  buffer.writeUInt16LE(2, 22); // Stereo
  buffer.writeUInt32LE(SAMPLE_RATE, 24);
  buffer.writeUInt32LE(SAMPLE_RATE * 4, 28);
  buffer.writeUInt16LE(4, 32);
  buffer.writeUInt16LE(16, 34);
  buffer.write('data', 36);
  buffer.writeUInt32LE(numSamples * 4, 40);

  for (let i = 0; i < numSamples; i++) {
    const l = Math.max(-0.98, Math.min(0.98, left[i]));
    const r = Math.max(-0.98, Math.min(0.98, right[i]));
    buffer.writeInt16LE(Math.round(l * 32767), 44 + i * 4);
    buffer.writeInt16LE(Math.round(r * 32767), 44 + i * 4 + 2);
  }

  const outPath = path.join(OUT_DIR, filename);
  fs.writeFileSync(outPath, buffer);
  return outPath;
}

function midiToFreq(midi) {
  return 440 * Math.pow(2, (midi - 69) / 12);
}

// Soft low-passed saw/triangle hybrid without harsh aliasing
function warmOsc(phase, harmonics = 4) {
  let v = 0;
  for (let k = 1; k <= harmonics; k++) {
    v += Math.sin(2 * Math.PI * k * phase) / (k * k);
  }
  return v * 0.72;
}

function applyDelay(left, right, delaySec = 0.25, feedback = 0.28, wet = 0.22) {
  const dSamples = Math.floor(delaySec * SAMPLE_RATE);
  const dSamplesR = Math.floor((delaySec * 1.15) * SAMPLE_RATE);
  const outL = new Float32Array(left.length);
  const outR = new Float32Array(right.length);
  for (let i = 0; i < left.length; i++) {
    const dryL = left[i];
    const dryR = right[i];
    const fbL = i >= dSamples ? outR[i - dSamples] * feedback : 0;
    const fbR = i >= dSamplesR ? outL[i - dSamplesR] * feedback : 0;
    outL[i] = dryL + fbL * wet;
    outR[i] = dryR + fbR * wet;
  }
  return [outL, outR];
}

function createBgm({ durationSec, bpm, rootMidi, chordProg, arpPattern, bassEnergy, padEnergy }) {
  const totalSamples = Math.floor(durationSec * SAMPLE_RATE);
  const left = new Float32Array(totalSamples);
  const right = new Float32Array(totalSamples);

  const beatSec = 60 / bpm;
  const stepSec = beatSec / 2; // 8th notes
  const totalSteps = Math.ceil(durationSec / stepSec);

  // Deterministic pseudo-random for soft shaker
  let rng = 1234567;
  const nextRand = () => {
    rng = (rng * 1664525 + 1013904223) >>> 0;
    return rng / 0xffffffff;
  };

  // Precompute pad chord intervals
  const chordLenSteps = 8; // 1 bar (4 beats = 8 eighth-notes)
  let padPhases = [0, 0, 0, 0];

  for (let s = 0; s < totalSteps; s++) {
    const startSec = s * stepSec;
    const startIdx = Math.floor(startSec * SAMPLE_RATE);
    const barIdx = Math.floor(s / chordLenSteps) % chordProg.length;
    const chord = chordProg[barIdx];

    // 1. Pluck arpeggio
    const arpInterval = arpPattern[s % arpPattern.length];
    if (arpInterval !== null) {
      const noteMidi = rootMidi + chord[0] + arpInterval;
      const freq = midiToFreq(noteMidi);
      const pan = (s % 2 === 0 ? -0.25 : 0.25);
      const dur = Math.min(0.48, stepSec * 1.6);
      const len = Math.floor(dur * SAMPLE_RATE);
      for (let i = 0; i < len && startIdx + i < totalSamples; i++) {
        const t = i / SAMPLE_RATE;
        const env = Math.min(1, t / 0.008) * Math.exp(-t * 8.5);
        const sig = (Math.sin(2 * Math.PI * freq * t) * 0.65 + warmOsc(freq * t, 3) * 0.35) * env * 0.095;
        left[startIdx + i] += sig * (1 - pan);
        right[startIdx + i] += sig * (1 + pan);
      }
    }

    // 2. Warm bass on beat 0 and 4 (and syncopated 6)
    const stepInBar = s % chordLenSteps;
    if (stepInBar === 0 || stepInBar === 3 || stepInBar === 6) {
      const bassMidi = rootMidi - 24 + chord[0];
      const freq = midiToFreq(bassMidi);
      const dur = stepInBar === 0 ? stepSec * 2.5 : stepSec * 1.4;
      const len = Math.floor(dur * SAMPLE_RATE);
      for (let i = 0; i < len && startIdx + i < totalSamples; i++) {
        const t = i / SAMPLE_RATE;
        const env = Math.min(1, t / 0.012) * Math.exp(-t * 4.2);
        const sig = (Math.sin(2 * Math.PI * freq * t) * 0.78 + Math.sin(4 * Math.PI * freq * t) * 0.22) * env * bassEnergy;
        left[startIdx + i] += sig;
        right[startIdx + i] += sig;
      }
    }

    // 3. Soft kick on beats 0, 2, 4, 6
    if (stepInBar % 2 === 0) {
      const kickLen = Math.floor(0.14 * SAMPLE_RATE);
      for (let i = 0; i < kickLen && startIdx + i < totalSamples; i++) {
        const t = i / SAMPLE_RATE;
        const f = 48 + 90 * Math.exp(-t * 36);
        const env = Math.min(1, t / 0.003) * Math.exp(-t * 22);
        const sig = Math.sin(2 * Math.PI * f * t) * env * 0.14;
        left[startIdx + i] += sig;
        right[startIdx + i] += sig;
      }
    }

    // 4. Crisp subtle hi-hat tick on off-beats
    if (stepInBar % 2 === 1) {
      const hatLen = Math.floor(0.045 * SAMPLE_RATE);
      let prev = 0;
      for (let i = 0; i < hatLen && startIdx + i < totalSamples; i++) {
        const t = i / SAMPLE_RATE;
        const n = nextRand() * 2 - 1;
        const hp = n - prev; // high-pass
        prev = n * 0.85;
        const env = Math.exp(-t * 95);
        const sig = hp * env * 0.028;
        left[startIdx + i] += sig * 0.9;
        right[startIdx + i] += sig * 1.1;
      }
    }
  }

  // 5. Lush background chord pad
  for (let i = 0; i < totalSamples; i++) {
    const t = i / SAMPLE_RATE;
    const barIdx = Math.floor(t / (stepSec * chordLenSteps)) % chordProg.length;
    const chord = chordProg[barIdx];
    const barPos = (t % (stepSec * chordLenSteps)) / (stepSec * chordLenSteps);
    const barEnv = Math.sin(Math.PI * Math.min(1, barPos * 1.15));

    let pL = 0;
    let pR = 0;
    for (let c = 0; c < chord.length; c++) {
      const freq = midiToFreq(rootMidi - 12 + chord[c]);
      padPhases[c] = (padPhases[c] + freq / SAMPLE_RATE) % 1;
      const wave = Math.sin(2 * Math.PI * padPhases[c]) * 0.7 + Math.sin(4 * Math.PI * padPhases[c]) * 0.15;
      const pan = c % 2 === 0 ? -0.3 : 0.3;
      pL += wave * (1 - pan);
      pR += wave * (1 + pan);
    }
    left[i] += pL * padEnergy * (0.55 + 0.45 * barEnv);
    right[i] += pR * padEnergy * (0.55 + 0.45 * barEnv);
  }

  const [delL, delR] = applyDelay(left, right, stepSec * 0.75, 0.28, 0.24);

  // Master fade in / fade out & soft limiting
  const fadeInSamples = Math.floor(0.8 * SAMPLE_RATE);
  const fadeOutSamples = Math.floor(1.5 * SAMPLE_RATE);
  for (let i = 0; i < totalSamples; i++) {
    let gain = 0.88;
    if (i < fadeInSamples) gain *= i / fadeInSamples;
    if (i > totalSamples - fadeOutSamples) gain *= (totalSamples - i) / fadeOutSamples;
    delL[i] = Math.tanh(delL[i] * gain);
    delR[i] = Math.tanh(delR[i] * gain);
  }

  return [delL, delR];
}

// --- SFX Generators ---

function createKeySfx() {
  const dur = 0.12;
  const n = Math.floor(dur * SAMPLE_RATE);
  const l = new Float32Array(n);
  const r = new Float32Array(n);
  let rng = 98765;
  for (let i = 0; i < n; i++) {
    const t = i / SAMPLE_RATE;
    rng = (rng * 1664525 + 1013904223) >>> 0;
    const noise = (rng / 0xffffffff) * 2 - 1;
    // Crisp tactile switch transient + low body thock
    const click = noise * Math.exp(-t * 160) * 0.35;
    const thock = Math.sin(2 * Math.PI * (190 * Math.exp(-t * 35) + 95) * t) * Math.exp(-t * 48) * 0.45;
    const snap = Math.sin(2 * Math.PI * 1650 * t) * Math.exp(-t * 120) * 0.18;
    const sig = (click + thock + snap) * 0.85;
    l[i] = sig;
    r[i] = sig;
  }
  return [l, r];
}

function createClickSfx() {
  const dur = 0.08;
  const n = Math.floor(dur * SAMPLE_RATE);
  const l = new Float32Array(n);
  const r = new Float32Array(n);
  for (let i = 0; i < n; i++) {
    const t = i / SAMPLE_RATE;
    const sig =
      (Math.sin(2 * Math.PI * 1150 * t) * Math.exp(-t * 140) * 0.28 +
        Math.sin(2 * Math.PI * 320 * t) * Math.exp(-t * 85) * 0.25) *
      0.8;
    l[i] = sig;
    r[i] = sig;
  }
  return [l, r];
}

function createThudSfx() {
  const dur = 0.14;
  const n = Math.floor(dur * SAMPLE_RATE);
  const l = new Float32Array(n);
  const r = new Float32Array(n);
  for (let i = 0; i < n; i++) {
    const t = i / SAMPLE_RATE;
    const freq = 140 * Math.exp(-t * 14) + 65;
    const sig = Math.sin(2 * Math.PI * freq * t) * Math.exp(-t * 32) * 0.36;
    l[i] = sig;
    r[i] = sig;
  }
  return [l, r];
}

function createWarpSfx() {
  const dur = 0.42;
  const n = Math.floor(dur * SAMPLE_RATE);
  const l = new Float32Array(n);
  const r = new Float32Array(n);
  let phase1 = 0;
  let phase2 = 0;
  for (let i = 0; i < n; i++) {
    const t = i / SAMPLE_RATE;
    const p = t / dur;
    const env = Math.sin(Math.PI * Math.pow(p, 0.55)) * Math.exp(-t * 2.8);
    const f1 = 280 + 760 * Math.pow(p, 1.3);
    const f2 = f1 * 1.5;
    phase1 += f1 / SAMPLE_RATE;
    phase2 += f2 / SAMPLE_RATE;
    const sig = (Math.sin(2 * Math.PI * phase1) * 0.65 + Math.sin(2 * Math.PI * phase2) * 0.35) * env * 0.42;
    l[i] = sig * (0.85 + 0.15 * Math.cos(p * Math.PI));
    r[i] = sig * (0.85 + 0.15 * Math.sin(p * Math.PI));
  }
  return [l, r];
}

function createChimeSfx() {
  const dur = 0.65;
  const n = Math.floor(dur * SAMPLE_RATE);
  const l = new Float32Array(n);
  const r = new Float32Array(n);
  const freqs = [midiToFreq(72), midiToFreq(76), midiToFreq(79), midiToFreq(84)];
  for (let i = 0; i < n; i++) {
    const t = i / SAMPLE_RATE;
    let sigL = 0;
    let sigR = 0;
    for (let k = 0; k < freqs.length; k++) {
      const onset = k * 0.025;
      if (t >= onset) {
        const dt = t - onset;
        const env = Math.min(1, dt / 0.008) * Math.exp(-dt * 7.2);
        const w = Math.sin(2 * Math.PI * freqs[k] * dt) * env * 0.14;
        const pan = (k - 1.5) * 0.18;
        sigL += w * (1 - pan);
        sigR += w * (1 + pan);
      }
    }
    l[i] = sigL;
    r[i] = sigR;
  }
  return [l, r];
}

function createWhooshSfx() {
  const dur = 0.32;
  const n = Math.floor(dur * SAMPLE_RATE);
  const l = new Float32Array(n);
  const r = new Float32Array(n);
  let rng = 54321;
  let lp = 0;
  for (let i = 0; i < n; i++) {
    const t = i / SAMPLE_RATE;
    const p = t / dur;
    rng = (rng * 1664525 + 1013904223) >>> 0;
    const noise = (rng / 0xffffffff) * 2 - 1;
    const cutoff = 0.05 + 0.25 * Math.sin(Math.PI * p);
    lp = lp + cutoff * (noise - lp);
    const env = Math.sin(Math.PI * p) * 0.28;
    l[i] = lp * env * 0.9;
    r[i] = lp * env * 1.1;
  }
  return [l, r];
}

console.log('Generating FolderHop audio assets into', OUT_DIR);

// 1. Hero BGM (40.5s, 118 BPM, warm uplifting minor-major progression)
const [hL, hR] = createBgm({
  durationSec: 40.5,
  bpm: 118,
  rootMidi: 60, // C4
  chordProg: [
    [0, 4, 7, 11], // Cmaj7
    [9, 12, 16, 19], // Am7
    [5, 9, 12, 16], // Fmaj7
    [7, 11, 14, 17], // G6
  ],
  arpPattern: [0, 7, 12, 16, 19, 16, 12, 7],
  bassEnergy: 0.15,
  padEnergy: 0.042,
});
writeWav('bgm-hero.wav', hL, hR);

// 2. Terminal BGM (24.5s, 126 BPM, crisp tech pulse)
const [tL, tR] = createBgm({
  durationSec: 24.5,
  bpm: 126,
  rootMidi: 62, // D4
  chordProg: [
    [0, 3, 7, 10], // Dm7
    [8, 12, 15, 19], // Bbmaj7
    [5, 8, 12, 15], // Gm7
    [7, 10, 14, 17], // Am7
  ],
  arpPattern: [0, 7, 10, 14, null, 10, 12, 19],
  bassEnergy: 0.16,
  padEnergy: 0.036,
});
writeWav('bgm-terminal.wav', tL, tR);

// 3. CrossPlatform BGM (30.5s, 114 BPM, spacious architectural pulse)
const [cL, cR] = createBgm({
  durationSec: 30.5,
  bpm: 114,
  rootMidi: 59, // B3
  chordProg: [
    [0, 4, 7, 11], // Bmaj7
    [4, 7, 11, 14], // Ebm7
    [9, 12, 16, 19], // Abm7
    [7, 11, 14, 18], // F#sus
  ],
  arpPattern: [0, 4, 7, 11, 14, 11, 7, 4],
  bassEnergy: 0.14,
  padEnergy: 0.046,
});
writeWav('bgm-crossplatform.wav', cL, cR);

writeWav('sfx-key.wav', ...createKeySfx());
writeWav('sfx-click.wav', ...createClickSfx());
writeWav('sfx-thud.wav', ...createThudSfx());
writeWav('sfx-warp.wav', ...createWarpSfx());
writeWav('sfx-chime.wav', ...createChimeSfx());
writeWav('sfx-whoosh.wav', ...createWhooshSfx());

console.log('Generated all audio WAV files successfully.');
