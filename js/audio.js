/* Web Audio: plucked notes, metronome click, and a simple band (drums + bass + chords) for jamming. */
(function (root) {
'use strict';
const AC = root.AudioContext || root.webkitAudioContext;
let ctx = null, master = null;
function get() {
  if (!ctx) { ctx = new AC(); master = ctx.createGain(); master.gain.value = 0.9; master.connect(ctx.destination); }
  if (ctx.state === 'suspended') ctx.resume();
  return ctx;
}
const freq = m => 440 * Math.pow(2, (m - 69) / 12);

function pluck(midi, when, dur, vel, dest) {
  const c = get(), t = when == null ? c.currentTime : when; dur = dur || 1.4; vel = vel == null ? 0.35 : vel;
  const f = freq(midi);
  const o1 = c.createOscillator(), o2 = c.createOscillator(), flt = c.createBiquadFilter(), g = c.createGain();
  o1.type = 'sawtooth'; o2.type = 'triangle'; o1.frequency.value = f; o2.frequency.value = f; o2.detune.value = 6;
  flt.type = 'lowpass'; flt.Q.value = 1;
  flt.frequency.setValueAtTime(Math.min(9000, f * 9), t);
  flt.frequency.exponentialRampToValueAtTime(Math.max(300, f * 1.6), t + 0.35);
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(vel, t + 0.004);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o1.connect(flt); o2.connect(flt); flt.connect(g); g.connect(dest || master);
  o1.start(t); o2.start(t); o1.stop(t + dur + 0.05); o2.stop(t + dur + 0.05);
}
function click(when, accent, dest, vol) {
  const c = get(), o = c.createOscillator(), g = c.createGain(); vol = vol == null ? 1 : vol;
  o.frequency.value = accent ? 1000 : 700;
  g.gain.setValueAtTime(0.0001, when);
  g.gain.exponentialRampToValueAtTime((accent ? 0.45 : 0.28) * vol, when + 0.002);
  g.gain.exponentialRampToValueAtTime(0.0001, when + 0.05);
  o.connect(g); g.connect(dest || master); o.start(when); o.stop(when + 0.06);
}
function noiseBuf() {
  const c = get(); if (noiseBuf.b) return noiseBuf.b;
  const b = c.createBuffer(1, c.sampleRate * 0.5, c.sampleRate), d = b.getChannelData(0);
  for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  return (noiseBuf.b = b);
}
function drum(kind, t, dest) {
  const c = get(), g = c.createGain(); g.connect(dest || master);
  if (kind === 'kick') {
    const o = c.createOscillator(); o.frequency.setValueAtTime(150, t); o.frequency.exponentialRampToValueAtTime(45, t + 0.12);
    g.gain.setValueAtTime(0.9, t); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.22);
    o.connect(g); o.start(t); o.stop(t + 0.25);
  } else {
    const s = c.createBufferSource(); s.buffer = noiseBuf();
    const f = c.createBiquadFilter();
    if (kind === 'snare') { f.type = 'bandpass'; f.frequency.value = 1800; g.gain.setValueAtTime(0.5, t); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.16); }
    else { f.type = 'highpass'; f.frequency.value = 7000; g.gain.setValueAtTime(0.16, t); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.05); }
    s.connect(f); f.connect(g); s.start(t); s.stop(t + 0.2);
  }
}

/* ---------- Backing band ---------- */
// chord = [semitones above key root, quality]; quality tones in semitones
const Q = { M: [0, 4, 7], m: [0, 3, 7], '7': [0, 4, 7, 10], m7: [0, 3, 7, 10], maj7: [0, 4, 7, 11], '5': [0, 7, 12] };
const WALK = { M: [0, 4, 7, 9], m: [0, 3, 7, 10], '7': [0, 4, 7, 9], m7: [0, 3, 7, 10], maj7: [0, 4, 7, 11], '5': [0, 7, 7, 0] };
const PROGS = {
  blues12:   { name: '12-bar blues (shuffle)', feel: 'shuffle', bpm: 100, mode: 'dom',
    bars: [[0,'7'],[0,'7'],[0,'7'],[0,'7'],[5,'7'],[5,'7'],[0,'7'],[0,'7'],[7,'7'],[5,'7'],[0,'7'],[7,'7']],
    use: 'Minor pentatonic + blue note, mixed with major pentatonic. Target the chord root each time the chord changes.' },
  minorBlues:{ name: 'Slow minor blues', feel: 'shuffle', bpm: 70, mode: 'min',
    bars: [[0,'m7'],[0,'m7'],[0,'m7'],[0,'m7'],[5,'m7'],[5,'m7'],[0,'m7'],[0,'m7'],[8,'7'],[7,'7'],[0,'m7'],[7,'7']],
    use: 'Minor pentatonic + blue note over the whole thing. Over the V7 (bar 10 and 12) aim for the major 3rd of that chord (try harmonic minor).' },
  minorRock: { name: 'Minor rock vamp  i - bVII - bVI - bVII', feel: 'straight', bpm: 110, mode: 'min',
    bars: [[0,'m'],[10,'M'],[8,'M'],[10,'M']], use: 'Minor pentatonic or natural minor. Land on the root when the chord is the key chord.' },
  epic:      { name: 'Epic minor  i - bVII - bVI - V', feel: 'straight', bpm: 100, mode: 'min',
    bars: [[0,'m'],[10,'M'],[8,'M'],[7,'M']], use: 'Natural minor; over the last bar (V major) try harmonic minor to hear the leading note.' },
  majorRock: { name: 'Major rock  I - IV - V - IV', feel: 'straight', bpm: 120, mode: 'maj',
    bars: [[0,'M'],[5,'M'],[7,'M'],[5,'M']], use: 'Major pentatonic is the safe choice. Mixolydian adds a rock edge.' },
  dorian:    { name: 'Dorian vamp  i7 - IV7', feel: 'straight', bpm: 96, mode: 'min',
    bars: [[0,'m7'],[0,'m7'],[5,'7'],[5,'7']], use: 'Dorian (natural minor with a raised 6th). The IV7 chord contains that raised 6th.' },
  mixo:      { name: 'Mixolydian vamp  I - bVII - IV', feel: 'straight', bpm: 104, mode: 'maj',
    bars: [[0,'M'],[0,'M'],[10,'M'],[5,'M']], use: 'Mixolydian (major scale with a flat 7th). The bVII chord is built from the flat 7th.' },
  pop:       { name: 'Pop  I - V - vi - IV', feel: 'straight', bpm: 100, mode: 'maj',
    bars: [[0,'M'],[7,'M'],[9,'m'],[5,'M']], use: 'Major pentatonic and the major scale. Pick out chord tones: the 3rd of each chord is the sweetest target.' }
};
const CHORD_NAME = (key, ch) => {
  const M = root.Music; const rn = M ? M.spell(key, ({0:'1',2:'2',3:'b3',4:'3',5:'4',6:'b5',7:'5',8:'b6',9:'6',10:'b7',11:'7'})[ch[0]], ch[0]) : '';
  return rn + ({ M: '', m: 'm', '7': '7', m7: 'm7', maj7: 'maj7', '5': '5' })[ch[1]];
};

const Band = {
  playing: false, key: 'A', prog: 'blues12', bpm: 100, vol: 0.8, onBar: null,
  _timer: null, _step: 0, _bar: 0, _next: 0, _gain: null,
  chordNames(key) { return PROGS[this.prog].bars.map(b => CHORD_NAME(key || this.key, b)); },
  start() {
    if (this.playing) return;
    const c = get(); this.playing = true;
    this._gain = c.createGain(); this._gain.gain.value = this.vol; this._gain.connect(master);
    this._step = 0; this._bar = 0; this._next = c.currentTime + 0.15;
    this._timer = setInterval(() => this._tick(), 25);
    if (this.onBar) this.onBar(0);
  },
  stop() {
    this.playing = false; clearInterval(this._timer); this._timer = null;
    if (this._gain) { const g = this._gain; g.gain.setTargetAtTime(0, get().currentTime, 0.05); setTimeout(() => g.disconnect(), 400); }
    if (this.onBar) this.onBar(-1);
  },
  setVol(v) { this.vol = v; if (this._gain) this._gain.gain.value = v; },
  _tick() {
    const c = get(), P = PROGS[this.prog], spb = 60 / this.bpm;
    const shuffle = P.feel === 'shuffle', steps = shuffle ? 12 : 8, stepDur = shuffle ? spb / 3 : spb / 2;
    while (this._next < c.currentTime + 0.12) {
      this._play(P, this._bar, this._step, this._next, shuffle, stepDur);
      this._next += stepDur; this._step++;
      if (this._step >= steps) {
        this._step = 0; this._bar = (this._bar + 1) % P.bars.length;
        if (this.onBar) { const b = this._bar, d = Math.max(0, (this._next - c.currentTime) * 1000); setTimeout(() => this.playing && this.onBar(b), d); }
      }
    }
  },
  _play(P, bar, step, t, shuffle, stepDur) {
    const [semi, q] = P.bars[bar], rootPc = root.Music.parseNote(this.key).pc;
    const rootMidi = 36 + ((rootPc + semi) % 12), d = this._gain;
    // drums
    if (shuffle) {
      if (step % 3 !== 1) drum('hat', t, d);
      if (step === 0 || step === 6) drum('kick', t, d);
      if (step === 3 || step === 9) drum('snare', t, d);
    } else {
      drum('hat', t, d);
      if (step === 0 || step === 3 || step === 4) drum('kick', t, d);
      if (step === 2 || step === 6) drum('snare', t, d);
    }
    // bass
    if (shuffle) {
      if (step % 3 === 0) pluckBass(rootMidi + WALK[q][(step / 3) | 0], t, stepDur * 2.6, d);
    } else {
      pluckBass(rootMidi, t, stepDur * 0.95, d);
    }
    // chords
    const tones = Q[q].map(s => 48 + ((rootPc + semi) % 12) + s);
    const stab = shuffle ? (step === 0 || step === 6) : (step === 0 || step === 3);
    if (stab) tones.forEach((m, i) => pluck(m, t + i * 0.012, stepDur * (shuffle ? 5 : 3.2), 0.07, d));
  }
};
function pluckBass(m, t, dur, dest) {
  const c = get(), o = c.createOscillator(), g = c.createGain(), f = c.createBiquadFilter();
  o.type = 'triangle'; o.frequency.value = freq(m); f.type = 'lowpass'; f.frequency.value = 600;
  g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.5, t + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(f); f.connect(g); g.connect(dest); o.start(t); o.stop(t + dur + 0.05);
}

// Play a list of midi notes one after another (scale preview)
function playSequence(midis, bpm, onStep) {
  const c = get(), step = 60 / (bpm || 120) / 2; let t = c.currentTime + 0.05;
  midis.forEach((m, i) => { pluck(m, t, 0.9, 0.35); if (onStep) setTimeout(() => onStep(i), Math.max(0, (t - c.currentTime) * 1000)); t += step; });
  return midis.length * step;
}

root.GAudio = { get, pluck, click, drum, Band, PROGS, playSequence, freq };
})(typeof window !== 'undefined' ? window : globalThis);
