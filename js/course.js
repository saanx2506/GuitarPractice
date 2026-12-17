(function () {
'use strict';
const { Store, esc } = App;
const plan = document.getElementById('plan');

function weekHTML(w, st) {
  const done = Store.get('weeksDone', {})[w.n], cur = st.started && st.weekIndex + 1 === w.n;
  const list = (t, arr) => arr && arr.length ? `<div><h5>${t}</h5><ul>${arr.map(x => `<li>${esc(x)}</li>`).join('')}</ul></div>` : '';
  const th = (w.theory || []).map(id => { const c = CHAPTERS_META[id]; return `<a class="tag" href="theory.html#ch${id}">📖 Ch ${id}: ${esc(c)}</a>`; }).join('');
  const ex = (w.ex || []).map(id => `<a class="tag green" href="practice.html?ex=${id}">🎯 ${esc(EXERCISES[id] ? EXERCISES[id].title : id)}</a>`).join('');
  const label = w.kind === 'review' ? 'Review week' : w.kind === 'capstone' ? 'Capstone' : 'Week ' + w.n;
  return `<div class="week ${cur ? 'current' : ''} ${w.kind === 'review' ? 'review' : ''}" id="w${w.n}">
    <h4><span class="tag gold">${label}</span>${esc(w.title)} ${cur ? '<span class="tag green">you are here</span>' : ''}
      <label class="wkdone no-print"><input type="checkbox" data-w="${w.n}" ${done ? 'checked' : ''}> done</label></h4>
    <p class="goal"><b>Goal:</b> ${esc(w.goal)}</p>
    <div class="cols">${list('Technique', w.tech)}${list('Scales & fretboard', w.scale)}${list('Licks & improvisation', w.apply)}${list('Ear & theory', w.ear)}</div>
    <div style="margin-top:8px">${th}${ex}</div>
    <div class="ready"><b>Ready when:</b> ${esc(w.ready)}</div>
  </div>`;
}

// short chapter titles for tags (chapter files are not loaded on this page)
const CHAPTERS_META = { 1: 'Rhythm & Time', 2: 'Fretboard & the 12 Notes', 3: 'Reading Tab', 4: 'Intervals', 5: 'The Major Scale', 6: 'Keys & Minor Scales',
  7: 'Pentatonic Scales', 8: 'The Blues', 9: 'Expression Techniques', 10: 'Chords for Lead Players', 11: 'Phrasing & Melody', 12: 'Mapping the Neck',
  13: 'Modes', 14: 'Arpeggios & Changes', 15: 'Advanced Scales', 16: 'Ear Training', 17: 'Tone & Smart Practice', 18: 'Solo Construction' };

function render() {
  const st = App.courseState(), doneMap = Store.get('weeksDone', {});
  let html = '';
  QUARTERS.forEach(q => {
    html += `<div class="quarter"><h3>${esc(q.title)}</h3><p class="small" style="margin:2px 0 0">${esc(q.blurb)}</p></div>`;
    MONTHS.filter(m => m.q === q.n).forEach(m => {
      const wk = WEEKS.filter(w => w.month === m.n), nDone = wk.filter(w => doneMap[w.n]).length;
      const open = st.started && wk.some(w => w.n === st.weekIndex + 1);
      html += `<details class="month" ${open ? 'open' : ''} id="m${m.n}"><summary><span class="mnum">${m.n}</span>
        <span style="flex:1"><span class="mtitle">Month ${m.n}: ${esc(m.title)}</span><br><span class="mmeta">${esc(m.theme)}</span></span>
        <span class="mmeta" style="text-align:right">Weeks ${wk[0].n}-${wk[wk.length - 1].n}<br>${nDone}/${wk.length} done</span></summary>
        <div class="mbody"><div class="row" style="margin-bottom:6px">${m.theory.map(id => `<a class="tag" href="theory.html#ch${id}">📖 Theory ch ${id}: ${esc(CHAPTERS_META[id])}</a>`).join('')}</div>
        ${wk.map(w => weekHTML(w, st)).join('')}
        <div class="milestone"><b>🏁 Month ${m.n} milestone:</b> ${esc(m.milestone)}</div></div></details>`;
    });
    WEEKS.filter(w => w.kind === 'review' && w.q === q.n).forEach(w => { html += weekHTML(w, st); });
  });
  plan.innerHTML = html;
  // the capstone week lives inside month 12's list, make sure it is shown as a week card as well
  plan.querySelectorAll('input[data-w]').forEach(cb => cb.onchange = () => {
    const d = Store.get('weeksDone', {}); d[cb.dataset.w] = cb.checked; Store.set('weeksDone', d); renderStart(); updateMonthCounts();
  });
}
function updateMonthCounts() {
  const d = Store.get('weeksDone', {});
  MONTHS.forEach(m => { const wk = WEEKS.filter(w => w.month === m.n), n = wk.filter(w => d[w.n]).length;
    const el = document.querySelector('#m' + m.n + ' > summary > .mmeta'); if (el) el.innerHTML = `Weeks ${wk[0].n}-${wk[wk.length - 1].n}<br>${n}/${wk.length} done`; });
}

function renderStart() {
  const st = App.courseState(), d = Store.get('weeksDone', {}), nDone = Object.values(d).filter(Boolean).length, el = document.getElementById('startCard');
  if (!st.started) {
    el.innerHTML = `<h3>Start your year</h3><p>Choose the day you begin. The site will then show the right week and today's session on your dashboard.</p>
      <div class="row"><input type="date" id="startDate" value="${App.todayISO()}"><button class="btn primary" id="startBtn">Start the course</button></div>
      <p class="small" style="margin-top:8px">Not ready to commit to a date? You can still follow the weeks in order by ticking them off.</p>`;
    document.getElementById('startBtn').onclick = () => { const v = document.getElementById('startDate').value; if (v) { Store.set('start', v); location.reload(); } };
  } else {
    const week = st.notYet ? 'starts ' + st.start : st.finished ? 'Course complete 🎉' : `Week ${st.week} of ${st.total}`;
    el.innerHTML = `<h3>${week}</h3><p>Started on ${st.start}. ${nDone} of ${st.total} weeks ticked off.</p>
      <div class="bar"><span style="width:${100 * nDone / st.total}%"></span></div>
      <div class="row" style="margin-top:10px"><a class="btn small" href="#w${st.weekIndex + 1}">Jump to this week</a><a class="btn small" href="index.html">Today's session</a>
      <button class="btn small ghost" id="chStart">Change start date</button></div>`;
    document.getElementById('chStart').onclick = () => { const v = prompt('New start date (YYYY-MM-DD):', st.start); if (v && /^\d{4}-\d{2}-\d{2}$/.test(v)) { Store.set('start', v); location.reload(); } };
  }
}

document.getElementById('sessionTable').innerHTML = `<table class="table"><thead><tr><th>Block</th><th>30</th><th>45</th><th>60</th></tr></thead><tbody>` +
  SESSION_BLOCKS.map(b => `<tr><td><b>${b.name}</b><br><span class="small">${esc(b.how)}</span></td><td>${b.m[30]}</td><td>${b.m[45]}</td><td>${b.m[60]}</td></tr>`).join('') +
  `<tr><td><b>Total (minutes)</b></td><td>30</td><td>45</td><td>60</td></tr></tbody></table>`;
document.getElementById('dayList').innerHTML = DAY_FOCUS.map((d, i) => `<li><b>${['Mon', 'Tue', 'Wed', 'Thu', 'Fri'][i]}: ${d.name}.</b> ${esc(d.tip)}</li>`).join('');
document.getElementById('skills').innerHTML = SKILLS_CHECKLIST.map(s => `<li>${esc(s)}</li>`).join('');
document.getElementById('expandAll').onclick = e => { const ds = plan.querySelectorAll('details'); const open = [...ds].some(d => !d.open); ds.forEach(d => d.open = open); e.target.textContent = open ? 'Collapse all' : 'Expand all'; };
document.getElementById('printBtn').onclick = () => { plan.querySelectorAll('details').forEach(d => d.open = true); window.print(); };
render(); renderStart();
if (location.hash) { const t = document.querySelector(location.hash); if (t) { const d = t.closest('details'); if (d) d.open = true; t.scrollIntoView(); } }
})();
