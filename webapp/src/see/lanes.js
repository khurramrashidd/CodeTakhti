// Two pictures of programs that do several things at once: the event loop of JavaScript, and the threads and goroutines of Java and Go.
import { h } from '../lib/dom.js';
import { s, sheet, box, text, cut, wide } from './draw.js';

export function loopPicture(st, out) {
  const L = st.loop; const col = (title, list, hint) => h('div', { class: 'loop-col' }, h('b', null, title), list.length ? list.map((x) => h('span', { class: 'loop-item' + (x.now ? ' now' : '') }, x.text || x)) : h('small', { class: 'muted' }, hint));
  return h('div', { class: 'loop' }, h('p', { class: 'loop-say' }, L.say), h('div', { class: 'loop-grid' }, col('Call stack', [...st.stack].reverse(), 'empty'), col('Promises waiting', L.micro, 'none'), col('Timers waiting', L.timers, 'none')), out ? h('pre', { class: 'step-out' }, out.slice(-600)) : null, h('p', { class: 'muted small' }, 'JavaScript does one thing at a time. When the call stack is empty, all waiting promises run first, and then the next timer.'));
}
const KIND = { run: ['works', 'run'], wait: ['waits', 'wait'], sleep: ['sleeps', 'sleep'], ready: ['could work', 'ready2'] };
/** lanes: { rows: [{ name, parts: [{ from, to, kind, why }], links }], links: [{ at, a, b, text }], end } with times counted in events. */
export function lanePicture(lanes, st) {
  const names = Math.max(60, ...lanes.rows.map((r) => wide(cut(r.name, 26)) + 16)); const end = Math.max(1, lanes.end); const W = Math.max(300, Math.min(2600, end * (lanes.scale || 12))); const X = (v) => names + 10 + (v / end) * W; const H = 40; const out = [];
  lanes.rows.forEach((r, i) => { const y = 30 + i * H; r.y = y + 11; out.push(text(8, y + 15, cut(r.name, 26), 'key'), s('path', { d: `M${names + 10} ${y + 11}h${W}`, class: 'drule' })); for (const p of r.parts) { const w = Math.max(2, X(p.to) - X(p.from)); const k = KIND[p.kind] || KIND.run; out.push(s('g', null, s('title', null, `${r.name} ${k[0]}${p.why ? ': ' + p.why : ''}`), box(X(p.from), y, w, 22, 'lane-' + k[1], 3), p.why && w > wide(p.why) + 6 ? text(X(p.from) + w / 2, y + 15, p.why, 'mid tiny') : null)); } });
  for (const l of lanes.links || []) { const a = lanes.rows[l.a]; const b = lanes.rows[l.b]; if (!a || !b) continue; const x = X(l.at); const down = b.y > a.y ? 1 : -1; out.push(s('path', { d: `M${x} ${a.y + 11 * down}L${x} ${b.y - 11 * down}`, class: 'da', 'marker-end': 'url(#ct-tip)' }), l.text ? text(x + 5, b.y - 14 * down + (down > 0 ? 0 : 6), cut(l.text, 18), 'tiny') : null); }
  if (st && st.at !== undefined) out.push(s('path', { d: `M${X(st.at)} 14V${30 + lanes.rows.length * H}`, class: 'dnow' }));
  const y = 40 + lanes.rows.length * H; let x = names + 10; for (const [k, [l, c]] of Object.entries(KIND)) { if (!lanes.rows.some((r) => r.parts.some((p) => p.kind === k))) continue; out.push(box(x, y, 14, 14, 'lane-' + c, 3), text(x + 20, y + 11, l, 'dim')); x += wide(l) + 44; }
  return sheet(names + W + 30, y + 24, 'Timeline', out);
}
