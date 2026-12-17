/* Turns <div class="fb" data-cfg='{...}'> placeholders into interactive fretboard diagrams. */
(function (root) {
'use strict';
const NAT = { 0: 'C', 2: 'D', 4: 'E', 5: 'F', 7: 'G', 9: 'A', 11: 'B' };
const legend = (blue) => `<div class="legend"><span class="lg r"></span>root<span class="lg s"></span>scale note${blue ? '<span class="lg b"></span>blue note' : ''} &middot; click a note to hear it</div>`;

function hear(n) { try { GAudio.pluck(n.pitch); } catch (e) {} }

function render(div) {
  const c = JSON.parse(div.dataset.cfg), M = root.Music;
  div.innerHTML = '';
  if (c.t === 'circle') { div.appendChild(M.circleOfFifths()); return; }
  let notes = [], lo = c.lo, hi = c.hi, blue = false, playable = null, title = '';
  if (c.t === 'pos') {
    const pos = M.getPositions(c.root, c.scale)[c.i];
    notes = pos.notes; lo = Math.max(0, pos.min - 1); hi = pos.max + 1; blue = notes.some(n => n.kind === 'blue');
    if (lo < 1 && pos.min === 1) lo = 0;
    playable = pos.notes.map(n => n.pitch);
    title = c.root + ' ' + M.SCALES[c.scale].name + ' ' + pos.label;
  } else if (c.t === 'neck') {
    notes = M.fullNeck(c.root, c.scale, lo, hi); blue = notes.some(n => n.kind === 'blue');
    title = c.root + ' ' + M.SCALES[c.scale].name;
  } else if (c.t === 'naturals') {
    for (let j = 0; j < 6; j++) for (let f = lo; f <= hi; f++) {
      const pc = (M.OPEN[j] + f) % 12;
      if (NAT[pc]) notes.push({ s: j, fret: f, pitch: M.OPEN[j] + f, name: NAT[pc], kind: pc === 9 || pc === 0 ? 'root' : 'scale' });
    }
    title = 'Natural notes';
  } else if (c.t === 'note') {
    const pc = M.parseNote(c.name).pc;
    for (let j = 0; j < 6; j++) for (let f = lo; f <= hi; f++) if ((M.OPEN[j] + f) % 12 === pc) notes.push({ s: j, fret: f, pitch: M.OPEN[j] + f, name: c.name, kind: 'root' });
    title = 'All ' + c.name + ' notes';
  } else if (c.t === 'pts') {
    notes = c.pts.map(([s, fret, label, kind]) => ({ s, fret, label, kind, pitch: M.OPEN[s] + fret }));
    title = 'Notes';
  }
  div.appendChild(M.drawBoard({ notes, lo, hi, label: c.label || 'name', onNote: hear, title }));
  if (c.t === 'pos' || c.t === 'neck') div.insertAdjacentHTML('beforeend', legend(blue));
  if (c.t === 'naturals') div.insertAdjacentHTML('beforeend', '<div class="legend"><span class="lg r"></span>A and C (landmarks) &middot; click a note to hear it</div>');
  if (playable) {
    const b = document.createElement('button'); b.className = 'btn small'; b.style.marginTop = '8px'; b.textContent = '▶ Play it';
    b.onclick = () => GAudio.playSequence(playable.concat(playable.slice(0, -1).reverse()), 150);
    div.appendChild(b);
  }
}
function renderAll(scope) { (scope || document).querySelectorAll('.fb').forEach(render); }
root.Figures = { render, renderAll };
})(window);
