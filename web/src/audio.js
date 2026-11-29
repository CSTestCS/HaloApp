// Synthesized UI sounds and an original ambient menu drone (no audio files).
let ctx = null, master = null, musicGain = null, musicOn = true, sfxOn = true, musicNodes = null;

export function initAudio(settings) {
  sfxOn = settings.sound; musicOn = settings.music;
  if (ctx) return;
  try {
    ctx = new (window.AudioContext || window.webkitAudioContext)();
  } catch (e) { return; }
  master = ctx.createGain(); master.gain.value = 0.5; master.connect(ctx.destination);
  musicGain = ctx.createGain(); musicGain.gain.value = 0; musicGain.connect(master);
  startMusic();
  setMusic(musicOn);
}

export function resumeAudio() { if (ctx && ctx.state === 'suspended') ctx.resume(); }
export function suspendAudio() { if (ctx && ctx.state === 'running') ctx.suspend(); }

function tone(freq, dur, { type = 'sine', vol = 0.18, at = 0, slide = 0, attack = 0.004 } = {}) {
  if (!ctx || !sfxOn) return;
  const t = ctx.currentTime + at;
  const o = ctx.createOscillator(); const g = ctx.createGain();
  o.type = type; o.frequency.setValueAtTime(freq, t);
  if (slide) o.frequency.exponentialRampToValueAtTime(Math.max(30, freq + slide), t + dur);
  g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + attack);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g); g.connect(master); o.start(t); o.stop(t + dur + 0.02);
}

export const sfx = {
  move() { tone(1850, 0.045, { vol: 0.06, type: 'triangle' }); },
  select() { tone(1200, 0.06, { vol: 0.12, type: 'triangle' }); tone(1800, 0.09, { vol: 0.1, type: 'triangle', at: 0.05 }); },
  back() { tone(900, 0.08, { vol: 0.1, type: 'triangle', slide: -400 }); },
  error() { tone(160, 0.18, { vol: 0.16, type: 'square' }); tone(120, 0.2, { vol: 0.12, type: 'square', at: 0.09 }); },
  buy() { [880, 1108, 1318, 1760].forEach((f, i) => tone(f, 0.25, { vol: 0.1, at: i * 0.07, type: 'sine' })); },
  save() { [523, 659, 784, 1046, 1318].forEach((f, i) => tone(f, 0.35, { vol: 0.09, at: i * 0.08, type: 'triangle' })); },
  start() { tone(220, 0.9, { vol: 0.12, type: 'sawtooth', slide: 440, attack: 0.2 }); tone(1760, 0.4, { vol: 0.06, at: 0.5 }); },
};

function startMusic() {
  // slow-evolving pad: stacked detuned oscillators through a moving low-pass filter
  const filter = ctx.createBiquadFilter(); filter.type = 'lowpass'; filter.frequency.value = 700; filter.Q.value = 2;
  filter.connect(musicGain);
  const lfo = ctx.createOscillator(); lfo.frequency.value = 0.05;
  const lfoGain = ctx.createGain(); lfoGain.gain.value = 380; lfo.connect(lfoGain); lfoGain.connect(filter.frequency); lfo.start();
  const voices = [];
  const chord = [[55, 82.41, 110, 164.81], [49, 73.42, 98, 146.83], [43.65, 65.41, 87.31, 130.81], [51.91, 77.78, 103.83, 155.56]];
  for (let v = 0; v < 4; v++) {
    for (const det of [-6, 5]) {
      const o = ctx.createOscillator(); o.type = v === 0 ? 'triangle' : 'sawtooth'; o.detune.value = det;
      const g = ctx.createGain(); g.gain.value = v === 0 ? 0.12 : 0.035;
      o.connect(g); g.connect(filter); o.start();
      voices.push({ o, v });
    }
  }
  let step = 0;
  const change = () => {
    const c = chord[step % chord.length]; step++;
    voices.forEach(({ o, v }) => o.frequency.setTargetAtTime(c[v], ctx.currentTime, 2.5));
  };
  change();
  const id = setInterval(change, 9000);
  // airy high shimmer
  const sh = ctx.createOscillator(); sh.type = 'sine'; sh.frequency.value = 880;
  const shg = ctx.createGain(); shg.gain.value = 0.0;
  const shl = ctx.createOscillator(); shl.frequency.value = 0.11; const shlg = ctx.createGain(); shlg.gain.value = 0.012;
  shl.connect(shlg); shlg.connect(shg.gain); sh.connect(shg); shg.connect(musicGain); sh.start(); shl.start();
  musicNodes = { id };
}

export function setMusic(on) {
  musicOn = on;
  if (!ctx) return;
  musicGain.gain.setTargetAtTime(on ? 0.35 : 0, ctx.currentTime, 0.6);
}
export function setSfx(on) { sfxOn = on; }
