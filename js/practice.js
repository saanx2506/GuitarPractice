(function () {
'use strict';
const M = Music, { Store, esc, todayISO } = App, $ = id => document.getElementById(id);

/* ---------- tabs ---------- */
function showTab(t) {
  document.querySelectorAll('#tabs button').forEach(x => x.classList.toggle('on', x.dataset.t === t));
  ['library', 'band', 'timer', 'log'].forEach(n => $('p-' + n).classList.toggle('hidden', n !== t));
  if (t === 'log') renderLog();
}
document.querySelectorAll('#tabs button').forEach(b => b.onclick = () => { try { history.replaceState(null, '', '#' + b.dataset.t); } catch (e) {} showTab(b.dataset.t); });
function fromHash() {
  const h = location.hash.slice(1);
  showTab(h === 'band' ? 'band' : h === 'timer' ? 'timer' : h === 'log' ? 'log' : 'library');
  if (h === 'metronome') setTimeout(() => $('metronome').scrollIntoView({ behavior: 'smooth' }), 100);
}

/* ---------- exercise library ---------- */
$('fcat').innerHTML += CATEGORIES.map(c => `<option>${c}</option>`).join('');
$('fmonth').innerHTML += MONTHS.map(m => `<option value="${m.n}">Month ${m.n}: ${esc(m.title)}</option>`).join('');
function renderLib() {
  const q = $('q').value.trim().toLowerCase(), c = $('fcat').value, mo = +$('fmonth').value;
  const list = Object.values(EXERCISES).filter(e => (!c || e.cat === c) && (!mo || e.months.includes(mo)) &&
    (!q || (e.title + ' ' + e.description + ' ' + e.technique + ' ' + e.cat).toLowerCase().includes(q)));
  $('lib').innerHTML = list.map(e => `<div class="lib-card ${e.id === currentEx ? 'active' : ''}" data-id="${e.id}">
      <span class="tag green">${e.cat}</span><span class="tag">${esc(e.technique)}</span>${e.months.length ? `<span class="tag gold">Month ${e.months[0]}${e.months.length > 1 ? '+' : ''}</span>` : ''}
      <h4>${esc(e.title)}</h4><p>${esc(e.description)}</p></div>`).join('') || '<p class="small">No exercise matches. Clear the filters.</p>';
  $('lib').querySelectorAll('.lib-card').forEach(card => card.onclick = () => { loadExercise(card.dataset.id); $('metronome').scrollIntoView({ behavior: 'smooth' }); });
}
['q', 'fcat', 'fmonth'].forEach(id => $(id).addEventListener('input', renderLib));

let currentEx = null;
function loadExercise(id) {
  const ex = EXERCISES[id]; if (!ex) return; currentEx = id;
  $('exTitle').textContent = ex.title;
  $('exMeta').innerHTML = `<span class="tag green">${ex.cat}</span><span class="tag">${esc(ex.technique)}</span><span class="tag gold">${esc(ex.genre)}</span>${ex.theoryCh ? `<a class="tag violet" href="theory.html#ch${ex.theoryCh}">📖 Theory chapter ${ex.theoryCh}</a>` : ''}`;
  $('exName').textContent = ex.title; $('exDesc').textContent = ex.description; $('exTip').textContent = '💡 ' + ex.tip;
  const tab = exerciseTab(ex), pre = $('exTab'); pre.style.display = tab ? '' : 'none'; pre.textContent = tab;
  $('exNotes').textContent = exerciseNotes(ex);
  let links = '';
  if (ex.pos) links += `<a class="vid" style="color:var(--accent2);border-color:var(--accent2)" href="lab.html?root=${encodeURIComponent(ex.pos.root)}&scale=${ex.pos.scale}&pos=${ex.pos.i}">🎸 See it on the neck</a>`;
  if (ex.videoQuery) links += `<a class="vid" target="_blank" rel="noopener" href="https://www.youtube.com/results?search_query=${encodeURIComponent(ex.videoQuery)}">▶ YouTube: ${esc(ex.videoQuery)}</a>`;
  if (ex.cat === 'Play-along') links += `<a class="vid" style="color:var(--accent);border-color:var(--accent)" href="#band">🥁 Open the backing band</a>`;
  $('exLinks').innerHTML = links;
  $('ladderSel').value = ex.bpmKey; setLadder(0);
  if (!$('lw').value) $('lw').value = ex.title;
  try { history.replaceState(null, '', '?ex=' + id); } catch (e) {}
  document.querySelectorAll('.lib-card').forEach(c => c.classList.toggle('active', c.dataset.id === id));
}

/* ---------- metronome ---------- */
const Mt = { bpm: 60, beats: 4, sub: 1, playing: false, timer: null, next: 0, beat: 0, subTick: 0, bars: 0, idx: 0 };
$('ladderSel').innerHTML = Object.keys(GENRE_LADDERS).map(k => `<option value="${k}">${BPM_KEY_LABELS[k]}</option>`).join('');
$('ladderSel').value = 'slow';
function ladder() { return GENRE_LADDERS[$('ladderSel').value]; }
function dots() { $('beats').innerHTML = ''; for (let i = 0; i < Mt.beats; i++) { const d = document.createElement('span'); d.className = 'beat' + (i === 0 ? ' accent' : ''); $('beats').appendChild(d); } }
function drawBeat(b) { [...$('beats').children].forEach((e, i) => e.classList.toggle('on', i === b)); }
function setBpm(v) { Mt.bpm = Math.max(30, Math.min(300, Math.round(v))); $('bpm').textContent = Mt.bpm; $('bpmRange').value = Math.min(220, Mt.bpm); markSets(); }
function renderSets() { $('sets').innerHTML = ladder().map((b, i) => `<div class="set" data-i="${i}">${b}</div>`).join('');
  $('sets').querySelectorAll('.set').forEach(s => s.onclick = () => setLadder(+s.dataset.i)); markSets(); }
function markSets() { [...$('sets').children].forEach((el, i) => el.classList.toggle('current', ladder()[i] === Mt.bpm)); }
function setLadder(i) { Mt.idx = i; renderSets(); setBpm(ladder()[i]); }
function sched() {
  const ctx = GAudio.get();
  while (Mt.next < ctx.currentTime + 0.1) {
    const accent = Mt.beat === 0 && Mt.subTick === 0, t = Mt.next, b = Mt.beat, st = Mt.subTick;
    GAudio.click(t, accent, null, st === 0 ? 1 : 0.4);
    if (st === 0) setTimeout(() => Mt.playing && drawBeat(b), Math.max(0, (t - ctx.currentTime) * 1000));
    Mt.next += 60 / Mt.bpm / Mt.sub; Mt.subTick++;
    if (Mt.subTick >= Mt.sub) { Mt.subTick = 0; Mt.beat++;
      if (Mt.beat >= Mt.beats) { Mt.beat = 0; Mt.bars++;
        if ($('ladderOn').checked && Mt.bars % +$('ladderBars').value === 0 && Mt.idx < ladder().length - 1) { Mt.idx++; setBpm(ladder()[Mt.idx]); } } }
  }
}
function mstart() { if (Mt.playing) return; const ctx = GAudio.get(); Mt.playing = true; Mt.beat = 0; Mt.subTick = 0; Mt.bars = 0; Mt.next = ctx.currentTime + 0.1; Mt.timer = setInterval(sched, 25);
  $('play').textContent = '■ Stop'; $('play').classList.remove('primary'); }
function mstop() { Mt.playing = false; clearInterval(Mt.timer); drawBeat(-1); $('play').textContent = '▶ Play'; $('play').classList.add('primary'); }
$('play').onclick = () => Mt.playing ? mstop() : mstart();
$('minus10').onclick = () => setBpm(Mt.bpm - 10); $('minus1').onclick = () => setBpm(Mt.bpm - 1);
$('plus1').onclick = () => setBpm(Mt.bpm + 1); $('plus10').onclick = () => setBpm(Mt.bpm + 10);
$('bpmRange').oninput = e => setBpm(+e.target.value);
$('beatsSelect').onchange = e => { Mt.beats = +e.target.value; Mt.beat = 0; dots(); };
$('subdivSelect').onchange = e => { Mt.sub = +e.target.value; Mt.subTick = 0; };
$('ladderSel').onchange = () => setLadder(0);
let taps = [];
$('tapBtn').onclick = () => { const now = performance.now(); if (taps.length && now - taps[taps.length - 1] > 2000) taps = []; taps.push(now); if (taps.length > 6) taps.shift();
  if (taps.length >= 2) setBpm(60000 / ((taps[taps.length - 1] - taps[0]) / (taps.length - 1))); };

/* ---------- backing band ---------- */
const Band = GAudio.Band;
const KEYS = ['A', 'Bb', 'B', 'C', 'Db', 'D', 'Eb', 'E', 'F', 'F#', 'G', 'Ab'];
const PROG_SCALE = { blues12: ['minorBlues', 'minor pentatonic + the blue note (and major pentatonic for a sweeter sound)'], minorBlues: ['minorBlues', 'minor pentatonic + the blue note'],
  minorRock: ['minorPent', 'minor pentatonic or natural minor'], epic: ['naturalMinor', 'natural minor (try harmonic minor over the last chord)'],
  majorRock: ['majorPent', 'major pentatonic, or Mixolydian for a rock edge'], dorian: ['dorian', 'Dorian'], mixo: ['mixolydian', 'Mixolydian'], pop: ['majorPent', 'major pentatonic or the major scale'] };
$('bkey').innerHTML = KEYS.map(k => `<option>${k}</option>`).join('');
$('bprog').innerHTML = Object.entries(GAudio.PROGS).map(([k, p]) => `<option value="${k}">${esc(p.name)}</option>`).join('');
function bandInfo() {
  const p = GAudio.PROGS[Band.prog], [sid, desc] = PROG_SCALE[Band.prog], key = Band.key;
  $('buse').textContent = p.use;
  $('bscale').innerHTML = `Suggested scale: <b>${key} ${M.SCALES[sid].name}</b> (${M.scaleNotes(key, sid).map(n => n.name).join(' ')}), i.e. ${desc}. <a href="lab.html?root=${encodeURIComponent(key)}&scale=${sid}">Open it in the Scale Lab →</a>`;
  const names = Band.chordNames(key);
  $('chart').innerHTML = names.map((n, i) => `<div class="card" id="bar${i}" style="padding:8px 14px;min-width:70px;text-align:center"><span class="small">bar ${i + 1}</span><br><b style="font-size:18px">${n}</b></div>`).join('');
}
function bandChange() { Band.key = $('bkey').value; Band.prog = $('bprog').value; bandInfo(); }
$('bkey').onchange = bandChange;
$('bprog').onchange = () => { bandChange(); Band.bpm = GAudio.PROGS[Band.prog].bpm; $('bbpm').value = Band.bpm; $('bbpmv').textContent = Band.bpm; };
$('bbpm').oninput = e => { Band.bpm = +e.target.value; $('bbpmv').textContent = Band.bpm; };
$('bvol').oninput = e => Band.setVol(e.target.value / 100);
Band.onBar = i => document.querySelectorAll('#chart .card').forEach((c, k) => { c.style.borderColor = k === i ? 'var(--accent)' : ''; c.style.background = k === i ? '#2a2210' : ''; });
$('bplay').onclick = () => { if (Band.playing) { Band.stop(); $('bplay').textContent = '▶ Start band'; $('bplay').classList.add('primary'); }
  else { Band.start(); $('bplay').textContent = '■ Stop band'; $('bplay').classList.remove('primary'); } };
Band.bpm = GAudio.PROGS.blues12.bpm; $('bbpm').value = Band.bpm; $('bbpmv').textContent = Band.bpm; bandChange();

/* ---------- session timer ---------- */
const T = { running: false, i: 0, left: 0, end: 0, tick: null };
function blocks() { const len = $('tlen').value; return SESSION_BLOCKS.map(b => ({ name: b.name, how: b.how, sec: b.m[len] * 60 })); }
const fmt = s => String(Math.floor(s / 60)).padStart(2, '0') + ':' + String(Math.floor(s % 60)).padStart(2, '0');
function tdraw() {
  const bl = blocks(), total = bl.reduce((a, b) => a + b.sec, 0);
  $('tlist').innerHTML = bl.map((b, i) => `<div class="session-block ${T.running && i < T.i ? 'done' : ''}" style="${i === T.i && T.running ? 'background:#2a2210;border-radius:8px' : ''}"><span class="mins">${b.sec / 60}'</span><div><h4>${b.name}</h4><p>${esc(b.how)}</p></div></div>`).join('');
  if (!T.running) { $('tclock').textContent = fmt(total); $('tblock').textContent = 'Ready'; $('thow').textContent = ''; $('tbar').style.width = '0'; }
}
function tbeep(n) { const c = GAudio.get(); for (let k = 0; k < n; k++) GAudio.click(c.currentTime + k * 0.18, true); }
function tgo(i) { const bl = blocks(); if (i >= bl.length) { tfinish(); return; } T.i = i; T.end = Date.now() + bl[i].sec * 1000; $('tblock').textContent = `${i + 1}/${bl.length}: ${bl[i].name}`; $('thow').textContent = bl[i].how; tdraw(); }
function tfinish() { clearInterval(T.tick); T.running = false; $('tstart').textContent = '▶ Start'; $('tblock').textContent = 'Session complete! 🎸'; $('thow').textContent = 'Now log it on the Practice log tab.'; $('tclock').textContent = '00:00'; $('tbar').style.width = '100%'; tbeep(3); }
$('tstart').onclick = () => {
  if (T.running) { clearInterval(T.tick); T.running = false; T.left = Math.max(0, Math.round((T.end - Date.now()) / 1000)); $('tstart').textContent = '▶ Resume'; return; }
  GAudio.get(); T.running = true; $('tstart').textContent = '❚❚ Pause';
  if (T.left > 0) { T.end = Date.now() + T.left * 1000; T.left = 0; tdraw(); } else tgo(0);
  T.tick = setInterval(() => { const bl = blocks(), left = Math.max(0, Math.round((T.end - Date.now()) / 1000)); $('tclock').textContent = fmt(left); $('tbar').style.width = (100 * (1 - left / bl[T.i].sec)) + '%'; if (left <= 0) { tbeep(2); tgo(T.i + 1); } }, 250);
};
$('tskip').onclick = () => { if (T.running) tgo(T.i + 1); };
$('treset').onclick = () => { clearInterval(T.tick); T.running = false; T.left = 0; T.i = 0; $('tstart').textContent = '▶ Start'; tdraw(); };
$('tlen').onchange = () => { if (!T.running) tdraw(); };
tdraw();

/* ---------- practice log ---------- */
$('ld').value = todayISO();
$('lsave').onclick = () => {
  const min = +$('lm').value; if (!min) { alert('Enter the minutes you practised.'); return; }
  const L = Store.get('log', []);
  L.push({ id: Date.now(), date: $('ld').value || todayISO(), min, what: $('lw').value.trim(), bpm: $('lb').value, note: $('ln').value.trim() }); Store.set('log', L);
  $('lw').value = ''; $('ln').value = ''; $('lb').value = ''; renderLog();
};
function renderLog() {
  const L = Store.get('log', []).slice().sort((a, b) => (b.date + b.id).localeCompare(a.date + a.id));
  $('logtable').innerHTML = '<thead><tr><th>Date</th><th>Min</th><th>Practised</th><th>BPM</th><th>Notes</th><th></th></tr></thead><tbody>' +
    (L.slice(0, 25).map(l => `<tr><td>${l.date}</td><td>${l.min}</td><td>${esc(l.what || '')}</td><td>${l.bpm || ''}</td><td>${esc(l.note || '')}</td><td><button class="linklike" data-d="${l.id}">delete</button></td></tr>`).join('') || '<tr><td colspan="6" class="small">No sessions logged yet.</td></tr>') + '</tbody>';
  $('logtable').querySelectorAll('button[data-d]').forEach(b => b.onclick = () => { Store.set('log', Store.get('log', []).filter(x => String(x.id) !== b.dataset.d)); renderLog(); });
  // 8 week chart
  const weeks = [], now = new Date(); now.setHours(0, 0, 0, 0);
  for (let i = 7; i >= 0; i--) { const end = new Date(now.getTime() - i * 7 * 86400000), start = new Date(end.getTime() - 6 * 86400000);
    weeks.push({ label: App.iso(start).slice(5), min: L.filter(l => l.date >= App.iso(start) && l.date <= App.iso(end)).reduce((a, l) => a + (+l.min || 0), 0) }); }
  const mx = Math.max(60, ...weeks.map(w => w.min));
  $('chart8').innerHTML = weeks.map(w => `<div style="height:${Math.max(2, 100 * w.min / mx)}%" title="${w.min} min"><span>${w.label}</span></div>`).join('');
  const total = L.reduce((a, l) => a + (+l.min || 0), 0), best = Math.max(0, ...L.map(l => +l.bpm || 0));
  $('logsum').textContent = `${L.length} sessions, ${total} minutes in total` + (best ? `, best clean tempo logged: ${best} BPM.` : '.');
}
$('lexport').onclick = () => {
  const L = Store.get('log', []), q = s => '"' + String(s || '').replace(/"/g, '""') + '"';
  const csv = 'date,minutes,practised,bpm,notes\n' + L.map(l => [l.date, l.min, q(l.what), l.bpm || '', q(l.note)].join(',')).join('\n');
  const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv' })); a.download = 'practice-log.csv'; a.click();
};

/* ---------- boot ---------- */
dots(); renderLib(); setLadder(0);
window.addEventListener('hashchange', fromHash);
fromHash();
const p = new URLSearchParams(location.search).get('ex'); if (p) { loadExercise(p); setTimeout(() => $('metronome').scrollIntoView({ behavior: 'smooth' }), 150); }
})();
