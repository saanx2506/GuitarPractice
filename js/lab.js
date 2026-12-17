(function () {
'use strict';
const M = Music, $ = id => document.getElementById(id);
const INFO = {
  minorPent:  ['The workhorse of rock and blues: five notes, no half steps, almost no wrong notes.', 'Over minor chords, and over dominant 7th chords in the blues.'],
  majorPent:  ['Bright, sweet and open. The minor pentatonic of the relative minor, with a different home note.', 'Over major chords, country, southern rock and the major bars of a blues.'],
  minorBlues: ['Minor pentatonic plus the flat 5th (the blue note). Pass through the purple notes, do not park on them.', 'The 12-bar blues in a minor sound, and rock solos.'],
  majorBlues: ['Major pentatonic plus the flat 3rd. A sweeter, soulful blues sound.', 'Over major and dominant-7 chords in a blues with a gospel flavour.'],
  major:      ['The do-re-mi scale. W W H W W W H.', 'Over major chords; the parent of the modes.'],
  naturalMinor:['The seven-note minor scale: sad, serious, powerful. The minor pentatonic plus the 2nd and b6.', 'Over minor key progressions such as Am - G - F - G.'],
  harmonicMinor:['Natural minor with a raised 7th: dramatic, classical, Eastern.', 'Over the V chord of a minor key (E7 in A minor) and in neoclassical metal.'],
  melodicMinor:['Major with a flat 3rd: smooth and sophisticated.', 'Jazz and fusion; over minor-major chords.'],
  dorian:     ['Minor with a natural 6th: cool, funky, soulful.', 'Over minor 7 chords, especially Am7 - D7 vamps.'],
  phrygian:   ['Minor with a flat 2nd: dark, Spanish, metal.', 'Over Em - F type vamps and metal riffs.'],
  lydian:     ['Major with a sharp 4th: dreamy and floating.', 'Over major 7 chords and film-style progressions.'],
  mixolydian: ['Major with a flat 7th: bluesy classic rock.', 'Over dominant chords and I - bVII - IV vamps.'],
  locrian:    ['Minor with a flat 2nd and flat 5th: unstable and tense. Rarely used on its own.', 'Over minor 7 flat 5 chords.'],
  majTriad:   ['The three notes of a major chord (1 3 5).', 'Chord-tone targeting over major chords.'],
  minTriad:   ['The three notes of a minor chord (1 b3 5).', 'Chord-tone targeting over minor chords.'],
  dom7:       ['The four notes of a dominant 7th chord (1 3 5 b7).', 'Targeting the 3rd and b7 in a blues.'],
  maj7:       ['The four notes of a major 7th chord (1 3 5 7).', 'Smooth, jazzy major chords.'],
  min7:       ['The four notes of a minor 7th chord (1 b3 5 b7).', 'Soulful minor chords and Dorian vamps.']
};
const st = { root: 'A', scale: 'minorPent', view: 0, label: 'name', lo: 0, hi: 17 };

// ----- selectors -----
$('root').innerHTML = M.ROOTS.map(r => `<option ${r === 'A' ? 'selected' : ''}>${r}</option>`).join('');
const groups = {}; Object.entries(M.SCALES).forEach(([id, s]) => (groups[s.group] = groups[s.group] || []).push([id, s.name]));
$('scale').innerHTML = Object.entries(groups).map(([g, a]) => `<optgroup label="${g}">${a.map(([id, n]) => `<option value="${id}">${n}</option>`).join('')}</optgroup>`).join('');
$('scale').value = st.scale;

function rootPitch(rootName) { const pc = M.parseNote(rootName).pc; let f = (pc - 4 + 12) % 12; return 40 + f; }
function scalePitches() {
  const base = rootPitch(st.root), notes = M.scaleNotes(st.root, st.scale);
  return notes.map(n => base + n.semi).concat([base + 12]);
}
function relative() {
  const s = st.scale;
  if (s === 'minorPent' || s === 'naturalMinor' || s === 'minorBlues') { const r = M.spell(st.root, 'b3', 3); return `Relative major: <b>${r}</b>. ${st.root} ${s === 'naturalMinor' ? 'minor and ' + r + ' major' : 'minor pentatonic and ' + r + ' major pentatonic'} share the same notes (and the same frets).`; }
  if (s === 'majorPent' || s === 'major' || s === 'majorBlues') { const r = M.spell(st.root, '6', 9); return `Relative minor: <b>${r}m</b>. Same notes as the ${r} ${s === 'major' ? 'natural minor' : 'minor pentatonic'}.`; }
  return '';
}

function render() {
  const sc = M.SCALES[st.scale], notes = M.scaleNotes(st.root, st.scale), hasPos = M.hasPositions(st.scale);
  const positions = hasPos ? M.getPositions(st.root, st.scale) : [];
  if (!hasPos) st.view = 'neck';
  $('posbtns').innerHTML = (hasPos ? positions.map((p, i) => `<button data-v="${i}" class="${st.view === i ? 'on' : ''}">${p.label} <span class="small">(${p.min}-${p.max})</span></button>`).join('') : '') +
    `<button data-v="neck" class="${st.view === 'neck' ? 'on' : ''}">Whole neck</button>`;
  $('posbtns').querySelectorAll('button').forEach(b => b.onclick = () => { st.view = b.dataset.v === 'neck' ? 'neck' : +b.dataset.v; render(); });

  const board = $('board'); board.innerHTML = '';
  let tab = '', tabNote = '';
  if (st.view === 'neck') {
    board.appendChild(M.drawBoard({ notes: M.fullNeck(st.root, st.scale, st.lo, st.hi), lo: st.lo, hi: st.hi, label: st.label, onNote: n => GAudio.pluck(n.pitch), title: st.root + ' ' + sc.name }));
    tabNote = hasPos ? 'Choose a position above to see its tab.' : 'Arpeggios have no box positions: play the highlighted notes anywhere on the neck.';
  } else {
    const p = positions[st.view];
    board.appendChild(M.drawBoard({ notes: p.notes, lo: Math.max(0, p.min - 1), hi: p.max + 1, label: st.label, onNote: n => GAudio.pluck(n.pitch), title: st.root + ' ' + sc.name + ' ' + p.label }));
    const lick = M.positionLick(p, 'both').split(' | ');
    tab = 'Ascending\n' + M.renderTab(lick[0], 60) + '\n\nDescending\n' + M.renderTab(lick[1], 60);
    tabNote = 'Top line is the thinnest string. Played from the lowest note of the position to the highest, then back.' + (p.notes.some(n => n.kind === 'blue') ? ' The blue note is included.' : '');
  }
  board.insertAdjacentHTML('beforeend', `<div class="legend"><span class="lg r"></span>root<span class="lg s"></span>scale note${st.scale.includes('Blues') ? '<span class="lg b"></span>blue note' : ''}</div>`);
  $('tabout').textContent = tab || '(Select a position to see its tab)'; $('tabnote').textContent = tabNote;
  $('infoTitle').textContent = `${st.root} ${sc.name}`;
  $('chips').innerHTML = notes.map((n, i) => `<span class="chip ${i === 0 ? 'root' : (sc.base && !M.SCALES[sc.base].n.some(b => b[0] === n.semi) ? 'blue' : '')}" title="${n.deg}">${n.name}</span>`).join('');
  $('formula').innerHTML = '<b>Formula:</b> ' + sc.n.map(n => n[1]).join(' ') + ' &nbsp; <b>Semitones:</b> ' + sc.n.map(n => n[0]).join(' ');
  $('about').innerHTML = (INFO[st.scale] ? INFO[st.scale][0] + '<br><b>Use it:</b> ' + INFO[st.scale][1] : '');
  $('related').innerHTML = relative();
}

$('root').onchange = e => { st.root = e.target.value; render(); };
$('scale').onchange = e => { st.scale = e.target.value; st.view = M.hasPositions(st.scale) ? 0 : 'neck'; render(); };
$('label').onchange = e => { st.label = e.target.value; render(); };
$('range').onchange = e => { [st.lo, st.hi] = e.target.value.split('-').map(Number); render(); };
$('playBtn').onclick = () => {
  let seq;
  if (st.view === 'neck') seq = scalePitches();
  else { const p = M.getPositions(st.root, st.scale)[st.view]; seq = p.notes.map(n => n.pitch); }
  seq = seq.concat(seq.slice(0, -1).reverse());
  const d = GAudio.playSequence(seq, +$('spd').value); $('status').textContent = 'Playing…'; setTimeout(() => $('status').textContent = '', d * 1000);
};

// ----- tabs -----
document.querySelectorAll('#tabs button').forEach(b => b.onclick = () => {
  document.querySelectorAll('#tabs button').forEach(x => x.classList.toggle('on', x === b));
  ['explorer', 'trainer', 'keys'].forEach(t => $('p-' + t).classList.toggle('hidden', t !== b.dataset.t));
  if (b.dataset.t === 'keys') buildKeys();
  if (b.dataset.t === 'trainer') drawTrainer();
});

// ----- Note trainer -----
const NAT = { 0: 'C', 2: 'D', 4: 'E', 5: 'F', 7: 'G', 9: 'A', 11: 'B' };
const SHARP = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'], FLAT = ['C', 'Db', 'D', 'Eb', 'E', 'F', 'Gb', 'G', 'Ab', 'A', 'Bb', 'B'];
const G = { running: false, right: 0, total: 0, streak: 0, target: null, marks: [] };
const strSets = { all: [0, 1, 2, 3, 4, 5], EA: [0, 1], DG: [2, 3], Be: [4, 5], E: [0], A: [1] };
const pcName = pc => NAT[pc] || (SHARP[pc] + '/' + FLAT[pc]);
function drawTrainer() {
  const hi = +$('gfrets').value, notes = G.marks.slice();
  const box = $('gboard'); box.innerHTML = '';
  box.appendChild(M.drawBoard({ notes, lo: 0, hi, label: 'name', onCell: G.running && $('gmode').value === 'find' ? onCell : null, title: 'Note trainer' }));
}
function pickNote() { const all = $('gnotes').value === 'all'; const pcs = all ? [...Array(12).keys()] : Object.keys(NAT).map(Number); return pcs[Math.floor(Math.random() * pcs.length)]; }
function next() {
  G.marks = []; const strs = strSets[$('gstr').value], hi = +$('gfrets').value, mode = $('gmode').value;
  const s = strs[Math.floor(Math.random() * strs.length)];
  if (mode === 'find') {
    const pc = pickNote(); G.target = { s, pc };
    $('prompt').innerHTML = `Find <b style="color:#f5a623">${pcName(pc)}</b> on the <b style="color:#4cc9f0">${M.STRING_NAMES[s] === 'e' ? 'high e' : M.STRING_NAMES[s]}</b> string`;
    $('answers').classList.add('hidden');
  } else {
    let f, tries = 0, all = $('gnotes').value === 'all';
    do { f = Math.floor(Math.random() * (hi + 1)); tries++; } while (!all && !NAT[(M.OPEN[s] + f) % 12] && tries < 50);
    G.target = { s, fret: f, pc: (M.OPEN[s] + f) % 12 };
    G.marks = [{ s, fret: f, kind: 'root', label: '?', pitch: M.OPEN[s] + f }];
    $('prompt').textContent = 'Which note is the orange dot?';
    const pcs = all ? [...Array(12).keys()] : Object.keys(NAT).map(Number);
    $('answers').classList.remove('hidden');
    $('answers').innerHTML = pcs.map(pc => `<button class="btn small" data-pc="${pc}">${pcName(pc)}</button>`).join('');
    $('answers').querySelectorAll('button').forEach(b => b.onclick = () => answer(+b.dataset.pc === G.target.pc, b));
    GAudio.pluck(M.OPEN[s] + f, null, 1, 0.25);
  }
  drawTrainer();
}
function score(ok) { G.total++; if (ok) { G.right++; G.streak++; } else G.streak = 0; $('sc').textContent = G.right + ' / ' + G.total; $('stk').textContent = G.streak; }
function answer(ok, btn) {
  score(ok);
  const t = G.target; G.marks = [{ s: t.s, fret: t.fret, kind: ok ? 'hit' : 'miss', label: pcName(t.pc).split('/')[0], pitch: M.OPEN[t.s] + t.fret }]; drawTrainer();
  $('prompt').innerHTML = ok ? '✅ Correct!' : `❌ It was <b>${pcName(t.pc)}</b>`;
  setTimeout(next, ok ? 600 : 1500);
}
function onCell(s, f) {
  if (!G.target || s !== G.target.s) { return; }
  const pitch = M.OPEN[s] + f, ok = pitch % 12 === G.target.pc;
  G.marks = [{ s, fret: f, kind: ok ? 'hit' : 'miss', label: SHARP[pitch % 12], pitch }]; GAudio.pluck(pitch, null, 1, 0.25);
  score(ok); drawTrainer(); $('prompt').innerHTML = ok ? '✅ Correct!' : `❌ That is ${pcName(pitch % 12)}`;
  G.target = null; setTimeout(next, ok ? 600 : 1500);
}
$('gstart').onclick = () => { G.running = !G.running; G.right = G.total = G.streak = 0; $('sc').textContent = '0 / 0'; $('stk').textContent = '0';
  $('gstart').textContent = G.running ? 'Stop' : 'Start'; if (G.running) next(); else { $('prompt').textContent = 'Press Start'; G.marks = []; drawTrainer(); $('answers').classList.add('hidden'); } };
['gmode', 'gstr', 'gnotes', 'gfrets'].forEach(id => $(id).onchange = () => { if (G.running) next(); else drawTrainer(); });

// ----- Key cheat-sheet -----
let keysBuilt = false;
function buildKeys() {
  if (keysBuilt) return; keysBuilt = true;
  $('circleBox').appendChild(M.circleOfFifths());
  const keys = ['C', 'G', 'D', 'A', 'E', 'B', 'F#', 'Db', 'Ab', 'Eb', 'Bb', 'F'], acc = ['none', '1 #', '2 #', '3 #', '4 #', '5 #', '6 #', '5 b', '4 b', '3 b', '2 b', '1 b'];
  $('keytable').innerHTML = '<thead><tr><th>Key</th><th>Sharps / flats</th><th>Major scale</th><th>Relative minor</th><th>Minor pentatonic</th><th>Box 1 fret</th></tr></thead><tbody>' +
    keys.map((k, i) => { const rel = M.spell(k, '6', 9), pc = M.parseNote(rel).pc, f = (pc - 4 + 12) % 12;
      return `<tr><td><b>${k}</b></td><td>${acc[i]}</td><td>${M.scaleNotes(k, 'major').map(n => n.name).join(' ')}</td><td>${rel}m</td><td>${M.scaleNotes(rel, 'minorPent').map(n => n.name).join(' ')}</td><td>${f === 0 ? '0 (or 12)' : f}</td></tr>`; }).join('') + '</tbody>';
}
// allow links like lab.html?root=A&scale=minorPent&pos=1
(function () {
  const q = new URLSearchParams(location.search);
  if (q.get('root') && M.ROOTS.includes(q.get('root'))) { st.root = q.get('root'); $('root').value = st.root; }
  if (q.get('scale') && M.SCALES[q.get('scale')]) { st.scale = q.get('scale'); $('scale').value = st.scale; st.view = M.hasPositions(st.scale) ? 0 : 'neck'; }
  if (q.get('pos') !== null && M.hasPositions(st.scale) && !isNaN(+q.get('pos'))) st.view = Math.max(0, +q.get('pos'));
})();
render();
})();
