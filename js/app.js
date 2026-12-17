/* Shared shell: header/footer, local progress storage, date helpers. */
(function (root) {
'use strict';
const NAV = [['index.html', 'Dashboard'], ['course.html', 'Course'], ['theory.html', 'Theory'], ['lab.html', 'Scale Lab'], ['practice.html', 'Practice']];

const Store = {
  get(k, d) { try { const v = localStorage.getItem('gl_' + k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem('gl_' + k, JSON.stringify(v)); } catch (e) {} }
};
const pad = n => String(n).padStart(2, '0');
const iso = d => d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
const todayISO = () => iso(new Date());
const parseISO = s => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
const daysBetween = (a, b) => Math.round((parseISO(b) - parseISO(a)) / 86400000);
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

/* Where is the learner in the 52-week course? */
function courseState() {
  const start = Store.get('start', null), total = (root.WEEKS || []).length || 52;
  if (!start) return { started: false, total };
  const day = daysBetween(start, todayISO());
  const week = Math.max(0, Math.min(total - 1, Math.floor(day / 7)));
  return { started: true, start, day, weekIndex: week, week: week + 1, total, finished: day >= total * 7, notYet: day < 0 };
}
function streak() {
  const log = Store.get('log', []), days = new Set(log.map(l => l.date));
  Store.get('sessionsDone', []).forEach(d => days.add(d));
  let n = 0, d = new Date();
  if (!days.has(iso(d))) d.setDate(d.getDate() - 1);          // today not done yet doesn't break a streak
  while (days.has(iso(d))) { n++; d.setDate(d.getDate() - 1); }
  return n;
}

function chrome() {
  const page = document.body.dataset.page;
  const h = document.createElement('header');
  h.innerHTML = `<h1><a href="index.html">LEAD <span>GUITAR</span> LAB</a></h1>
    <button class="menu-btn" aria-label="Menu" aria-expanded="false">☰</button>
    <nav>${NAV.map(([href, t]) => `<a href="${href}" class="${href.startsWith(page) ? 'active' : ''}">${t}</a>`).join('')}</nav>`;
  document.body.prepend(h);
  const btn = h.querySelector('.menu-btn');
  btn.onclick = () => { const o = h.classList.toggle('open'); btn.setAttribute('aria-expanded', o); };
  const f = document.createElement('footer');
  f.innerHTML = `Lead Guitar Lab · a 52-week course in lead guitar for rock &amp; blues. All lessons, diagrams and exercises are original; your progress is saved only in this browser.
    <br><button class="linklike" id="resetAll">Reset all progress</button>`;
  document.body.appendChild(f);
  f.querySelector('#resetAll').onclick = () => {
    if (confirm('Erase ALL progress (course start date, ticked weeks, quiz scores, practice log) from this browser?')) {
      Object.keys(localStorage).filter(k => k.startsWith('gl_')).forEach(k => localStorage.removeItem(k)); location.reload();
    }
  };
}
document.addEventListener('DOMContentLoaded', chrome);

root.App = { Store, todayISO, iso, parseISO, daysBetween, esc, courseState, streak, pad };
})(window);
