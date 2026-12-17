(function () {
'use strict';
const { Store, esc, todayISO } = App;
const st = App.courseState();
const weekIdx = !st.started ? 0 : st.notYet ? 0 : st.weekIndex;
const w = WEEKS[weekIdx], month = w.month ? MONTHS[w.month - 1] : null;
const log = Store.get('log', []);
const today = new Date(), dow = (today.getDay() + 6) % 7;      // Mon=0..Sun=6
const WARM = ['exWarm1', 'exWarm2', 'exWarm4', 'exWarm3', 'exWarm1'];
const pick = (arr, i) => arr && arr.length ? arr[i % arr.length] : '';
const THEORY_TITLES = { 1: 'Rhythm & Time', 2: 'Fretboard & the 12 Notes', 3: 'Reading Tab', 4: 'Intervals', 5: 'The Major Scale', 6: 'Keys & Minor Scales', 7: 'Pentatonic Scales', 8: 'The Blues', 9: 'Expression Techniques', 10: 'Chords for Lead Players', 11: 'Phrasing & Melody', 12: 'Mapping the Neck', 13: 'Modes', 14: 'Arpeggios & Changes', 15: 'Advanced Scales', 16: 'Ear Training', 17: 'Tone & Smart Practice', 18: 'Solo Construction' };

/* ----- hero ----- */
const hero = document.getElementById('hero');
if (!st.started) {
  hero.innerHTML = `<h2>Become a lead guitarist in 52 weeks</h2>
    <p class="sub" style="max-width:640px">A step-by-step course in rock and blues lead guitar: daily practice sessions, clear theory, interactive fretboard diagrams, backing bands and a practice log. Start with the very first week below, or choose a start date so that the site always shows you the right session.</p>
    <div class="row"><input type="date" id="sd" value="${todayISO()}"><button class="btn primary" id="go">Start the course</button><a class="btn" href="course.html">See the full plan</a></div>`;
  document.getElementById('go').onclick = () => { Store.set('start', document.getElementById('sd').value || todayISO()); location.reload(); };
} else {
  const label = st.finished ? 'You finished the course 🎉' : st.notYet ? 'Your course starts on ' + st.start : `Week ${st.week} of ${st.total}`;
  hero.innerHTML = `<span class="tag gold">${label}</span>${month ? `<span class="tag">Month ${month.n}: ${esc(month.title)}</span>` : `<span class="tag violet">${esc(w.title)}</span>`}
    <h2 style="margin-top:6px">${esc(w.title)}</h2><p class="sub" style="margin-bottom:12px">${esc(w.goal)}</p>
    <div class="bar"><span style="width:${Math.min(100, 100 * (st.day / (st.total * 7)))}%"></span></div>`;
}

/* ----- stats ----- */
const days = new Set(log.map(l => l.date)); Store.get('sessionsDone', []).forEach(d => days.add(d));
const weekAgo = App.iso(new Date(Date.now() - 6 * 86400000));
const minsWeek = log.filter(l => l.date >= weekAgo).reduce((a, l) => a + (+l.min || 0), 0);
const doneW = Object.values(Store.get('weeksDone', {})).filter(Boolean).length, doneT = Object.values(Store.get('theoryDone', {})).filter(Boolean).length;
document.getElementById('stats').innerHTML = [[App.streak(), 'day streak'], [minsWeek, 'minutes in the last 7 days'], [doneW + ' / 52', 'weeks completed'], [doneT + ' / 18', 'theory chapters']]
  .map(([a, b]) => `<div class="card stat"><b>${a}</b><span>${b}</span></div>`).join('');

/* ----- today's session ----- */
const lenSel = document.getElementById('len'); lenSel.value = Store.get('len', '45');
function renderSession() {
  const len = lenSel.value, box = document.getElementById('session'), acts = document.getElementById('sessionActions');
  document.getElementById('todayTitle').textContent = today.toLocaleDateString(undefined, { weekday: 'long', month: 'short', day: 'numeric' });
  if (dow > 4) {
    document.getElementById('todaySub').textContent = 'Weekend: optional play day';
    box.innerHTML = `<h3>Rest or free play</h3><p>Weekends are for fun. If you feel like playing, try one of these (20 minutes is plenty):</p>
      <ul style="color:#c9d6e3;font-size:14px"><li>Jam over a backing track and record your best chorus.</li><li>Learn a riff or solo from a song you love, by ear.</li><li>Replay a lick from this week and change it.</li><li>Or rest: your fingers and brain improve while you sleep.</li></ul>
      <div class="row"><a class="btn" href="practice.html#band">Open the backing band</a><a class="btn" href="lab.html">Open the Scale Lab</a></div>`;
    acts.innerHTML = ''; return;
  }
  const f = DAY_FOCUS[dow], tasks = Store.get('tasks', {}), key = todayISO(), tk = tasks[key] || {};
  document.getElementById('todaySub').textContent = `${f.name}: ${f.tip}`;
  const wex = id => EXERCISES[id] ? `<a class="tag green" href="practice.html?ex=${id}">🎯 ${esc(EXERCISES[id].title)}</a>` : '';
  const detail = {
    warm: `Tune up, then play <b>${esc(EXERCISES[WARM[dow]].title)}</b> slowly. ${wex(WARM[dow])}`,
    tech: `<b>${esc(pick(w.tech, dow))}</b>` + (w.tech.length > 1 ? `<br><span class="small">Also this week: ${w.tech.filter((_, i) => i !== dow % w.tech.length).map(esc).join(' · ')}</span>` : ''),
    scale: `<b>${esc(pick(w.scale, dow))}</b>${w.scale.length > 1 ? `<br><span class="small">Also this week: ${w.scale.filter((_, i) => i !== dow % w.scale.length).map(esc).join(' · ')}</span>` : ''}<br><a class="tag" href="lab.html">Open the Scale Lab</a>`,
    apply: (dow === 2 ? 'Jam day. Spend most of the time on:<ul>' + w.apply.map(a => `<li>${esc(a)}</li>`).join('') + '</ul>' : `<b>${esc(pick(w.apply, dow))}</b>`) + `<br>${(w.ex || []).slice(0, 3).map(wex).join('')}<a class="tag gold" href="practice.html#band">🥁 Backing band</a>`,
    ear: `<b>${esc(pick(w.ear, dow))}</b><br><span class="small">Then log: date, minutes, best tempo. ` + ((w.theory || []).length ? `Theory: ${(w.theory).map(id => `<a href="theory.html#ch${id}">Ch ${id} ${THEORY_TITLES[id]}</a>`).join(', ')}` : '') + '</span>'
  };
  box.innerHTML = SESSION_BLOCKS.map(b => `<div class="session-block ${tk[b.k] ? 'done' : ''}" data-k="${b.k}"><input type="checkbox" ${tk[b.k] ? 'checked' : ''} aria-label="${b.name} done">
      <span class="mins">${b.m[len]}'</span><div><h4>${b.name}</h4><p>${detail[b.k]}</p></div></div>`).join('');
  box.querySelectorAll('.session-block input').forEach(cb => cb.onchange = () => {
    const t = Store.get('tasks', {}); t[key] = t[key] || {}; t[key][cb.closest('.session-block').dataset.k] = cb.checked; Store.set('tasks', t);
    cb.closest('.session-block').classList.toggle('done', cb.checked); finishUI();
  });
  finishUI();
}
function finishUI() {
  const acts = document.getElementById('sessionActions'); if (dow > 4) return;
  const t = (Store.get('tasks', {})[todayISO()]) || {}, n = SESSION_BLOCKS.filter(b => t[b.k]).length, logged = Store.get('sessionsDone', []).includes(todayISO());
  acts.innerHTML = logged ? `<span class="tag green">✓ Session logged for today. Well done!</span>` :
    `<button class="btn primary" id="logIt" ${n === 0 ? 'disabled' : ''}>Log today's session (${n}/${SESSION_BLOCKS.length} blocks)</button><span class="small">Adds ${SESSION_BLOCKS.filter(b => t[b.k]).reduce((a, b) => a + b.m[lenSel.value], 0)} minutes to your practice log.</span>`;
  const btn = document.getElementById('logIt');
  if (btn) btn.onclick = () => {
    const mins = SESSION_BLOCKS.filter(b => t[b.k]).reduce((a, b) => a + b.m[lenSel.value], 0), L = Store.get('log', []);
    L.push({ id: Date.now(), date: todayISO(), min: mins, what: `Week ${w.n}: ${w.title}`, bpm: '', note: 'Logged from the dashboard' }); Store.set('log', L);
    const s = Store.get('sessionsDone', []); s.push(todayISO()); Store.set('sessionsDone', s); location.reload();
  };
}
lenSel.onchange = () => { Store.set('len', lenSel.value); renderSession(); };
renderSession();

/* ----- this week card ----- */
document.getElementById('weekCard').innerHTML = `<h3>This week's goal</h3><p style="color:#c9d6e3">${esc(w.goal)}</p>
  <div class="ready"><b>Ready when:</b> ${esc(w.ready)}</div>
  <div style="margin-top:8px">${(w.theory || []).map(id => `<a class="tag" href="theory.html#ch${id}">📖 Ch ${id}: ${THEORY_TITLES[id]}</a>`).join('')}</div>
  <div class="row" style="margin-top:8px"><a class="btn small" href="course.html#w${w.n}">Open this week in the course</a></div>`;

/* ----- calendar (28 days) ----- */
let cal = '';
for (let i = 27; i >= 0; i--) { const d = new Date(Date.now() - i * 86400000), k = App.iso(d); cal += `<div class="dot ${days.has(k) ? 'on' : ''} ${i === 0 ? 'today' : ''}" title="${k}"></div>`; }
document.getElementById('cal').innerHTML = cal;
document.getElementById('contTheory').href = 'theory.html#ch' + (Store.get('lastCh', (w.theory && w.theory[0]) || 1));
if (innerWidth < 800) document.getElementById('cols').style.gridTemplateColumns = '1fr';
})();
