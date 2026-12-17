/* Helpers used by the theory chapter files (theory-a/b/c.js). Needs js/music.js. */
const CHAPTERS = [];
const T = (word, def) => `<span class="term" tabindex="0" data-def="${def.replace(/"/g, '&quot;')}">${word}</span>`;
const callout = (cls, title, html) => `<div class="callout ${cls}"><b>${title}</b>${html}</div>`;
const TRY  = h => callout('try', 'Try it', h);
const WHY  = h => callout('why', 'Why this matters for lead guitar', h);
const KEY  = h => callout('key', 'Remember', h);
const WARN = h => callout('warn', 'Watch out', h);
const FB = (cfg, cap) => `<figure class="fig"><div class="fb" data-cfg='${JSON.stringify(cfg)}'></div><figcaption>${cap || ''}</figcaption></figure>`;
const TAB = (lick, cap) => `<pre class="tab">${Music.renderTab(lick, 62)}</pre>` + (cap ? `<p class="small">${cap}</p>` : '');
const EX = text => `<div class="example">${text}</div>`;
const TABLE = (head, rows) => `<div class="table-wrap"><table class="table"><thead><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
const NOTES = (root, scale) => Music.scaleNotes(root, scale).map(n => n.name).join(' ');
