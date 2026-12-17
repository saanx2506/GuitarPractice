/* Music engine: note spelling, scales, fretboard positions, tab generation, SVG diagrams.
   Works in the browser and in Node (for tests). */
(function (root) {
'use strict';

const LETTERS = ['C', 'D', 'E', 'F', 'G', 'A', 'B'];
const LETTER_PC = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
const OPEN = [40, 45, 50, 55, 59, 64];              // E2 A2 D3 G3 B3 E4 (MIDI), low -> high
const STRING_NAMES = ['E', 'A', 'D', 'G', 'B', 'e'];
const ROOTS = ['C', 'C#', 'Db', 'D', 'Eb', 'E', 'F', 'F#', 'Gb', 'G', 'Ab', 'A', 'Bb', 'B'];

function accStr(n) { return n > 0 ? '#'.repeat(n) : 'b'.repeat(-n); }
function parseNote(name) {
  const L = name[0]; let acc = 0;
  for (const ch of name.slice(1)) acc += ch === '#' ? 1 : -1;
  return { L, pc: (LETTER_PC[L] + acc + 120) % 12 };
}
// Spell the note "degree" above root (degree like "b3", "#4", "5") using proper letter names.
function spell(rootName, degree, semis) {
  const r = parseNote(rootName);
  const num = parseInt(degree.replace(/[#b]/g, ''), 10);
  const letter = LETTERS[(LETTERS.indexOf(r.L) + num - 1) % 7];
  const target = (r.pc + semis) % 12;
  let diff = (target - LETTER_PC[letter] + 12) % 12;
  if (diff > 6) diff -= 12;
  return letter + accStr(diff);
}

const G_PENT = 'Pentatonic & Blues', G_7 = 'Seven-note scales', G_MODE = 'Modes', G_ARP = 'Arpeggios (chord tones)';
const SCALES = {
  minorPent:  { name: 'Minor Pentatonic', group: G_PENT, nps: 2, n: [[0,'1'],[3,'b3'],[5,'4'],[7,'5'],[10,'b7']] },
  majorPent:  { name: 'Major Pentatonic', group: G_PENT, nps: 2, n: [[0,'1'],[2,'2'],[4,'3'],[7,'5'],[9,'6']] },
  minorBlues: { name: 'Minor Blues',      group: G_PENT, base: 'minorPent', n: [[0,'1'],[3,'b3'],[5,'4'],[6,'b5'],[7,'5'],[10,'b7']] },
  majorBlues: { name: 'Major Blues',      group: G_PENT, base: 'majorPent', n: [[0,'1'],[2,'2'],[3,'b3'],[4,'3'],[7,'5'],[9,'6']] },
  major:      { name: 'Major (Ionian)',   group: G_7, nps: 3, n: [[0,'1'],[2,'2'],[4,'3'],[5,'4'],[7,'5'],[9,'6'],[11,'7']] },
  naturalMinor:{ name: 'Natural Minor (Aeolian)', group: G_7, nps: 3, n: [[0,'1'],[2,'2'],[3,'b3'],[5,'4'],[7,'5'],[8,'b6'],[10,'b7']] },
  harmonicMinor:{ name: 'Harmonic Minor', group: G_7, nps: 3, n: [[0,'1'],[2,'2'],[3,'b3'],[5,'4'],[7,'5'],[8,'b6'],[11,'7']] },
  melodicMinor:{ name: 'Melodic Minor (jazz minor)', group: G_7, nps: 3, n: [[0,'1'],[2,'2'],[3,'b3'],[5,'4'],[7,'5'],[9,'6'],[11,'7']] },
  dorian:     { name: 'Dorian',     group: G_MODE, nps: 3, n: [[0,'1'],[2,'2'],[3,'b3'],[5,'4'],[7,'5'],[9,'6'],[10,'b7']] },
  phrygian:   { name: 'Phrygian',   group: G_MODE, nps: 3, n: [[0,'1'],[1,'b2'],[3,'b3'],[5,'4'],[7,'5'],[8,'b6'],[10,'b7']] },
  lydian:     { name: 'Lydian',     group: G_MODE, nps: 3, n: [[0,'1'],[2,'2'],[4,'3'],[6,'#4'],[7,'5'],[9,'6'],[11,'7']] },
  mixolydian: { name: 'Mixolydian', group: G_MODE, nps: 3, n: [[0,'1'],[2,'2'],[4,'3'],[5,'4'],[7,'5'],[9,'6'],[10,'b7']] },
  locrian:    { name: 'Locrian',    group: G_MODE, nps: 3, n: [[0,'1'],[1,'b2'],[3,'b3'],[5,'4'],[6,'b5'],[8,'b6'],[10,'b7']] },
  majTriad:   { name: 'Major triad',        group: G_ARP, arp: true, n: [[0,'1'],[4,'3'],[7,'5']] },
  minTriad:   { name: 'Minor triad',        group: G_ARP, arp: true, n: [[0,'1'],[3,'b3'],[7,'5']] },
  dom7:       { name: 'Dominant 7th (7)',   group: G_ARP, arp: true, n: [[0,'1'],[4,'3'],[7,'5'],[10,'b7']] },
  maj7:       { name: 'Major 7th',          group: G_ARP, arp: true, n: [[0,'1'],[4,'3'],[7,'5'],[11,'7']] },
  min7:       { name: 'Minor 7th',          group: G_ARP, arp: true, n: [[0,'1'],[3,'b3'],[7,'5'],[10,'b7']] }
};

function scaleNotes(rootName, id) {
  const r = parseNote(rootName);
  return SCALES[id].n.map(([semi, deg]) => ({ semi, deg, name: spell(rootName, deg, semi), pc: (r.pc + semi) % 12 }));
}
function hasPositions(id) { const s = SCALES[id]; return !s.arp; }
function posLabel(id, i) { const b = SCALES[SCALES[id].base || id]; return (b.nps === 2 ? 'Box ' : 'Position ') + (i + 1); }

/* Positions: "N notes per string" system. Position k starts on scale degree k on the low E string,
   then takes the next scale notes in pitch order, nps per string. */
function getPositions(rootName, id) {
  const sc = SCALES[id];
  if (sc.arp) return [];
  const baseId = sc.base || id, base = SCALES[baseId];
  const baseNotes = scaleNotes(rootName, baseId);
  const all = scaleNotes(rootName, id);
  const byPc = {}; all.forEach(n => { byPc[n.pc] = n; });
  const basePcs = new Set(baseNotes.map(n => n.pc));
  const rootPc = parseNote(rootName).pc;
  const rFret = (rootPc - 4 + 12) % 12;
  const P = []; for (let p = 40; p <= 100; p++) if (basePcs.has(p % 12)) P.push(p);
  const out = [];
  baseNotes.forEach((bn, k) => {
    let s = rFret + bn.semi; if (s >= 17) s -= 12;
    let notes = null;
    for (let attempt = 0; attempt < 3 && !notes; attempt++, s += 12) {
      let idx = P.indexOf(40 + s), ok = idx >= 0, tmp = [];
      for (let j = 0; ok && j < 6; j++) {
        for (let n = 0; n < base.nps; n++) {
          const p = P[idx + n], fret = p - OPEN[j];
          if (fret < 0 || fret > 24) { ok = false; break; }
          const info = byPc[p % 12];
          tmp.push({ s: j, fret, pitch: p, pc: p % 12, deg: info.deg, name: info.name, kind: p % 12 === rootPc ? 'root' : 'scale' });
        }
        idx += base.nps;
      }
      if (ok) notes = tmp;
    }
    const frets = notes.map(n => n.fret);
    const min = Math.min(...frets), max = Math.max(...frets);
    if (sc.base) {            // overlay the extra (blue) notes that fall inside this box
      all.filter(n => !basePcs.has(n.pc)).forEach(n => {
        for (let j = 0; j < 6; j++) for (let f = min; f <= max; f++)
          if ((OPEN[j] + f) % 12 === n.pc) notes.push({ s: j, fret: f, pitch: OPEN[j] + f, pc: n.pc, deg: n.deg, name: n.name, kind: 'blue' });
      });
    }
    notes.sort((a, b) => a.pitch - b.pitch || a.s - b.s);
    out.push({ i: k, label: posLabel(id, k), min, max, notes, startDeg: bn.deg });
  });
  return out;
}

function fullNeck(rootName, id, lo, hi) {
  const sc = SCALES[id], rootPc = parseNote(rootName).pc;
  const all = scaleNotes(rootName, id), byPc = {}; all.forEach(n => { byPc[n.pc] = n; });
  const basePcs = sc.base ? new Set(scaleNotes(rootName, sc.base).map(n => n.pc)) : null;
  const notes = [];
  for (let j = 0; j < 6; j++) for (let f = lo; f <= hi; f++) {
    const pc = (OPEN[j] + f) % 12, info = byPc[pc]; if (!info) continue;
    notes.push({ s: j, fret: f, pitch: OPEN[j] + f, pc, deg: info.deg, name: info.name,
      kind: pc === rootPc ? 'root' : (basePcs && !basePcs.has(pc) ? 'blue' : 'scale') });
  }
  return notes;
}

/* ---------- Tab ---------- */
const ROW_ORDER = [5, 4, 3, 2, 1, 0];      // top line = high e
// DSL: "e8 B5 G7h9p7 D7+G7 | A5/7~" (string letter + text; '+' stacks notes; '|' bar; '-' rest)
function parseLick(str) {
  return str.trim().split(/\s+/).filter(Boolean).map(tok => {
    if (tok === '|') return { t: 'bar' };
    if (tok === '-') return { t: 'rest' };
    const parts = tok.split('+').map(p => {
      const m = /^([eBGDAE])(.+)$/.exec(p);
      if (!m) throw new Error('Bad tab token: ' + p);
      return { s: STRING_NAMES.indexOf(m[1]), text: m[2] };
    });
    return { t: 'note', parts };
  });
}
function lickPitches(str) {   // every fret number mentioned (incl. bend targets) as {s, fret, pitch}
  const out = [];
  parseLick(str).forEach(e => e.parts && e.parts.forEach(p => {
    (p.text.match(/\d+/g) || []).forEach(d => out.push({ s: p.s, fret: +d, pitch: OPEN[p.s] + +d }));
  }));
  return out;
}
function renderTab(str, maxWidth) {
  maxWidth = maxWidth || 64;
  const ev = typeof str === 'string' ? parseLick(str) : str;
  const slots = ev.map(e => {
    if (e.t === 'bar') return { w: 1, cells: ROW_ORDER.map(() => '|') };
    if (e.t === 'rest') return { w: 3, cells: ROW_ORDER.map(() => '---') };
    const w = Math.max(...e.parts.map(p => p.text.length)) + 2;
    return { w, cells: ROW_ORDER.map(j => {
      const p = e.parts.find(q => q.s === j);
      return p ? '-' + p.text.padEnd(w - 1, '-') : '-'.repeat(w);
    }) };
  });
  const blocks = []; let cur = [], curW = 0;
  slots.forEach(sl => {
    if (curW + sl.w > maxWidth && cur.length) { blocks.push(cur); cur = []; curW = 0; }
    cur.push(sl); curW += sl.w;
  });
  if (cur.length) blocks.push(cur);
  return blocks.map(b => ROW_ORDER.map((j, r) =>
    STRING_NAMES[j] + '|' + b.map(sl => sl.cells[r]).join('') + '-|').join('\n')).join('\n\n');
}
function noteTok(n) { return STRING_NAMES[n.s] + n.fret; }
function positionLick(pos, dir) {
  const asc = pos.notes.map(noteTok);
  const down = pos.notes.slice().reverse().map(noteTok);
  return dir === 'down' ? down.join(' ') : dir === 'up' ? asc.join(' ') : asc.join(' ') + ' | ' + down.slice(1).join(' ');
}
// pattern like [0,1,2] -> 1-2-3, 2-3-4, ... through the position
function sequenceLick(pos, pattern, dir) {
  const run = arr => {
    const mx = Math.max(...pattern), toks = [];
    for (let i = 0; i + mx < arr.length; i++) pattern.forEach(p => toks.push(noteTok(arr[i + p])));
    return toks;
  };
  const notes = pos.notes.filter(n => n.kind !== 'blue');
  const up = run(notes), dn = run(notes.slice().reverse());
  return dir === 'down' ? dn.join(' ') : dir === 'up' ? up.join(' ') : up.join(' ') + ' | ' + dn.join(' ');
}

/* ---------- SVG fretboard ---------- */
const NS = 'http://www.w3.org/2000/svg';
function el(tag, attrs, text) {
  const e = document.createElementNS(NS, tag);
  for (const k in attrs) e.setAttribute(k, attrs[k]);
  if (text != null) e.textContent = text;
  return e;
}
const KIND_FILL = { root: '#f5a623', scale: '#4cc9f0', blue: '#c792ea', hit: '#3ddc97', miss: '#ff6b6b', ghost: 'none' };
function drawBoard(opts) {
  const notes = opts.notes || [], lo = opts.lo == null ? 0 : opts.lo, hi = opts.hi == null ? 12 : opts.hi;
  const labelMode = opts.label || 'name';
  const hasOpen = lo === 0, first = Math.max(lo, 1), cells = hi - first + 1;
  const cw = Math.max(30, Math.min(54, Math.floor(820 / cells)));
  const padL = 30, openW = hasOpen ? 30 : 0, top = 26, sp = 26;
  const x0 = padL + openW, W = x0 + cells * cw + 14, H = top + 5 * sp + 30;
  const svg = el('svg', { viewBox: `0 0 ${W} ${H}`, class: 'fretboard', role: 'img', width: '100%' });
  svg.style.maxWidth = W + 'px';
  if (opts.title) svg.appendChild(el('title', {}, opts.title));
  svg.appendChild(el('rect', { x: x0 - (hasOpen ? 0 : 0), y: top - 4, width: cells * cw, height: 5 * sp + 8, fill: '#10161e', rx: 3 }));
  // inlays
  for (let f = first; f <= hi; f++) {
    const cx = x0 + (f - first) * cw + cw / 2, m = f % 12;
    if ([3, 5, 7, 9].includes(m)) svg.appendChild(el('circle', { cx, cy: top + 2.5 * sp, r: 5, fill: '#22303f' }));
    if (m === 0) { svg.appendChild(el('circle', { cx, cy: top + 1.5 * sp, r: 5, fill: '#22303f' }));
                   svg.appendChild(el('circle', { cx, cy: top + 3.5 * sp, r: 5, fill: '#22303f' })); }
    svg.appendChild(el('text', { x: cx, y: top - 11, 'text-anchor': 'middle', 'font-size': 11, fill: '#8b98a9' }, f));
  }
  // frets
  for (let i = 0; i <= cells; i++) {
    const x = x0 + i * cw, nut = hasOpen && i === 0;
    svg.appendChild(el('line', { x1: x, x2: x, y1: top, y2: top + 5 * sp, stroke: nut ? '#e6edf3' : '#3a4757', 'stroke-width': nut ? 4 : 1.5 }));
  }
  // strings
  const thick = [1, 1.3, 1.7, 2.2, 2.8, 3.4];
  for (let r = 0; r < 6; r++) {
    const j = 5 - r, y = top + r * sp;
    svg.appendChild(el('line', { x1: padL, x2: W - 14, y1: y, y2: y, stroke: '#9aa7b5', 'stroke-width': thick[r], opacity: .75 }));
    svg.appendChild(el('text', { x: padL - 11, y: y + 4, 'text-anchor': 'middle', 'font-size': 11, fill: '#8b98a9' }, STRING_NAMES[j]));
  }
  const xOf = f => f === 0 ? padL + openW / 2 : x0 + (f - first) * cw + cw / 2;
  const yOf = j => top + (5 - j) * sp;
  if (opts.onCell) {
    for (let j = 0; j < 6; j++) for (let f = lo; f <= hi; f++) {
      const w = f === 0 ? openW : cw;
      const rc = el('rect', { x: f === 0 ? padL : x0 + (f - first) * cw, y: yOf(j) - sp / 2, width: w, height: sp, fill: 'transparent', style: 'cursor:pointer' });
      rc.addEventListener('click', () => opts.onCell(j, f));
      svg.appendChild(rc);
    }
  }
  const rad = Math.min(11, cw / 2 - 3);
  notes.forEach(n => {
    if (n.fret < lo || n.fret > hi) return;
    const g = el('g', { class: 'note', style: opts.onNote ? 'cursor:pointer' : '' });
    const ghost = n.kind === 'ghost';
    g.appendChild(el('circle', { cx: xOf(n.fret), cy: yOf(n.s), r: rad, fill: KIND_FILL[n.kind] || KIND_FILL.scale,
      stroke: ghost ? '#5b6b7d' : 'none', 'stroke-dasharray': ghost ? '3 2' : '' }));
    let t = n.label != null ? n.label : labelMode === 'degree' ? n.deg : labelMode === 'fret' ? n.fret : labelMode === 'none' ? '' : n.name;
    if (t !== '') g.appendChild(el('text', { x: xOf(n.fret), y: yOf(n.s) + 4, 'text-anchor': 'middle', 'font-size': String(t).length > 2 ? 9 : 11,
      'font-weight': 700, fill: ghost ? '#8b98a9' : '#0b0f14', 'pointer-events': 'none' }, t));
    if (opts.onNote) g.addEventListener('click', () => opts.onNote(n));
    svg.appendChild(g);
  });
  return svg;
}

function circleOfFifths() {
  const size = 380, c = size / 2;
  const maj = ['C','G','D','A','E','B','F#/Gb','Db','Ab','Eb','Bb','F'];
  const min = ['Am','Em','Bm','F#m','C#m','G#m','D#m','Bbm','Fm','Cm','Gm','Dm'];
  const sig = ['0','1#','2#','3#','4#','5#','6#/6b','5b','4b','3b','2b','1b'];
  const svg = el('svg', { viewBox: `0 0 ${size} ${size}`, class: 'circle5', width: '100%' });
  svg.style.maxWidth = '380px';
  [[170, '#141a22'], [118, '#1c242f'], [68, '#0b0f14']].forEach(([r, f]) => svg.appendChild(el('circle', { cx: c, cy: c, r, fill: f, stroke: '#2a3542' })));
  for (let i = 0; i < 12; i++) {
    const a = (i * 30 - 90) * Math.PI / 180, p = r => [c + r * Math.cos(a), c + r * Math.sin(a)];
    const [x1, y1] = p(144), [x2, y2] = p(93), [x3, y3] = p(180 - 0), [x4, y4] = p(52);
    svg.appendChild(el('text', { x: x1, y: y1 + 5, 'text-anchor': 'middle', 'font-size': 17, 'font-weight': 700, fill: '#f5a623' }, maj[i]));
    svg.appendChild(el('text', { x: x2, y: y2 + 4, 'text-anchor': 'middle', 'font-size': 13, fill: '#4cc9f0' }, min[i]));
    svg.appendChild(el('text', { x: p(60)[0], y: p(60)[1] + 4, 'text-anchor': 'middle', 'font-size': 10, fill: '#8b98a9' }, sig[i]));
  }
  svg.appendChild(el('text', { x: c, y: c - 4, 'text-anchor': 'middle', 'font-size': 11, fill: '#8b98a9' }, 'sharps / flats'));
  svg.appendChild(el('text', { x: c, y: c + 12, 'text-anchor': 'middle', 'font-size': 10, fill: '#8b98a9' }, 'gold = major, blue = relative minor'));
  return svg;
}

const midiToFreq = m => 440 * Math.pow(2, (m - 69) / 12);
const api = { LETTERS, OPEN, STRING_NAMES, ROOTS, SCALES, parseNote, spell, scaleNotes, hasPositions, getPositions, fullNeck,
  parseLick, lickPitches, renderTab, positionLick, sequenceLick, drawBoard, circleOfFifths, midiToFreq, noteTok };
if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.Music = api;
})(typeof window !== 'undefined' ? window : globalThis);
