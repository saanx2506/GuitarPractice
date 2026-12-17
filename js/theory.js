(function () {
'use strict';
const { Store, esc } = App;
const wrap = document.getElementById('chapters'), tocList = document.getElementById('tocList');
let current = 1;

function done() { return Store.get('theoryDone', {}); }
function plain(ch) { return (ch.title + ' ' + ch.lead + ' ' + ch.body.replace(/<[^>]+>/g, ' ')).toLowerCase(); }
const index = CHAPTERS.map(plain);

function buildToc(filter) {
  const d = done(), f = (filter || '').trim().toLowerCase();
  tocList.innerHTML = CHAPTERS.map((c, i) => (!f || index[i].includes(f)) ?
    `<a href="#ch${c.id}" data-id="${c.id}" class="${d[c.id] ? 'done' : ''} ${c.id === current ? 'active' : ''}"><span class="n">${d[c.id] ? '✓' : c.id}</span>${esc(c.title)}</a>` : '').join('')
    || '<p class="small" style="padding:6px">No chapter matches.</p>';
  const n = CHAPTERS.filter(c => d[c.id]).length;
  document.getElementById('overall').textContent = `${n} of ${CHAPTERS.length} chapters done`;
  document.getElementById('overallBar').style.width = (100 * n / CHAPTERS.length) + '%';
}

function quizHTML(ch) {
  const saved = Store.get('quiz', {})[ch.id];
  return `<section class="quiz" data-ch="${ch.id}"><h3>Check yourself</h3>
    <p class="small">Three quick questions.${saved != null ? ' Your best score: <span class="score">' + saved + '/' + ch.quiz.length + '</span>' : ''}</p>
    ${ch.quiz.map((q, qi) => `<div class="q" data-a="${q.a}"><p>${qi + 1}. ${esc(q.q)}</p><div class="opts">${q.o.map((o, oi) => `<button data-o="${oi}">${esc(o)}</button>`).join('')}</div><p class="why hidden">${esc(q.why)}</p></div>`).join('')}
    <p class="score" id="qres"></p></section>`;
}
function wireQuiz(ch) {
  const box = wrap.querySelector('.quiz'); let answered = 0, right = 0;
  box.querySelectorAll('.q').forEach(q => {
    const ans = +q.dataset.a;
    q.querySelectorAll('button').forEach(b => b.onclick = () => {
      if (q.dataset.done) return; q.dataset.done = 1; answered++;
      const ok = +b.dataset.o === ans; if (ok) right++;
      b.classList.add(ok ? 'right' : 'wrong');
      q.querySelectorAll('button')[ans].classList.add('right');
      q.querySelectorAll('button').forEach(x => x.disabled = true);
      q.querySelector('.why').classList.remove('hidden');
      if (answered === ch.quiz.length) {
        const all = Store.get('quiz', {});
        if (all[ch.id] == null || right > all[ch.id]) { all[ch.id] = right; Store.set('quiz', all); }
        box.querySelector('#qres').textContent = `You scored ${right} / ${ch.quiz.length}` + (right === ch.quiz.length ? ' — perfect!' : ' — re-read the highlighted answers and try again later.');
      }
    });
  });
}

function show(id, scroll) {
  const ch = CHAPTERS.find(c => c.id === id) || CHAPTERS[0]; current = ch.id;
  const d = done(), i = CHAPTERS.indexOf(ch), prev = CHAPTERS[i - 1], next = CHAPTERS[i + 1];
  wrap.innerHTML = `<div class="chapter show">
    <span class="tag gold">Chapter ${ch.id} of ${CHAPTERS.length}</span><span class="tag">⏱ ~${ch.mins} min</span>
    <h2>${ch.icon} ${esc(ch.title)}</h2>
    <p class="lead">${ch.lead}</p>
    <div class="callout key"><b>By the end you can</b><ul>${ch.goals.map(g => `<li>${esc(g)}</li>`).join('')}</ul></div>
    ${ch.body}
    <p>${ch.yt.map(q => `<a class="vid" target="_blank" rel="noopener" href="https://www.youtube.com/results?search_query=${encodeURIComponent(q)}">▶ Watch: ${esc(q)}</a>`).join('')}</p>
    ${quizHTML(ch)}
    <div class="ch-nav">
      ${prev ? `<a class="btn" href="#ch${prev.id}">← ${esc(prev.title)}</a>` : '<span></span>'}
      <button class="btn ${d[ch.id] ? '' : 'primary'}" id="markDone">${d[ch.id] ? '✓ Completed (click to undo)' : 'Mark chapter complete'}</button>
      ${next ? `<a class="btn" href="#ch${next.id}">${esc(next.title)} →</a>` : '<span></span>'}
    </div></div>`;
  Figures.renderAll(wrap); wireQuiz(ch);
  document.getElementById('markDone').onclick = () => { const dd = done(); dd[ch.id] = !dd[ch.id]; Store.set('theoryDone', dd); show(ch.id); buildToc(document.getElementById('tocSearch').value); };
  buildToc(document.getElementById('tocSearch').value);
  document.title = ch.title + ' — Theory — Lead Guitar Lab';
  if (scroll !== false) window.scrollTo({ top: 0 });
}
function fromHash(scroll) { const m = /^#ch(\d+)$/.exec(location.hash); show(m ? +m[1] : (Store.get('lastCh', 1)), scroll); }
window.addEventListener('hashchange', () => { fromHash(); Store.set('lastCh', current); });
document.getElementById('tocSearch').addEventListener('input', e => buildToc(e.target.value));
fromHash(false);
})();
