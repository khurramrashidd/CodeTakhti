// Draws the memory of a program at one step: the running functions on the left, everything they point to on the right.
//   val:  a text such as "5", or a link [id] / [id, place in the list]
//   node: { k: 'seq' | 'map' | 'obj' | 'set' | 'val', t: type, n: length, it: [...] }
//   frame: [name, [[variable, type, val, own id]]]
import { s, sheet, box, text, arrow, cut, wide, CH } from './draw.js';

const ROW = 24; const HEAD = 22; const PAD = 8; const MAX = 22;
const show = (v) => (Array.isArray(v) ? v[2] || '' : cut(v, MAX)); const more = (v) => (Array.isArray(v) && v[2] ? 16 : 0); const link = Array.isArray;
/** Works out how large a node is and where its rows and cells are. */
function shape(node) {
  const title = `${node.t}${node.n !== undefined && node.n !== node.it.length ? ` (${node.n})` : ''}${node.cap > node.it.length && node.chan === undefined ? `, room for ${node.cap}` : ''}${node.closed ? ', closed' : ''}`; const out = { node, title, rows: [], cells: [], w: 0, h: 0 };
  if ((node.k === 'seq' || node.k === 'set') && !node.it.some(link)) { // values side by side, with their number above
    const w = Math.max(26, ...node.it.map((v) => wide(show(v)) + 12)); const per = Math.max(1, Math.min(10, Math.floor(330 / w))); let i = 0;
    for (const v of node.it) { const c = i % per; const r = Math.floor(i / per); out.cells.push({ x: PAD + c * w, y: HEAD + 14 + r * (ROW + 16), w, v: show(v), i }); i++; }
    const rows = Math.ceil(node.it.length / per); out.w = Math.max(wide(title) + 16, PAD * 2 + Math.min(per, node.it.length) * w); out.h = HEAD + (rows ? 6 + rows * (ROW + 16) : 12); out.numbers = node.k === 'seq';
  } else {
    const rows = node.k === 'map' || node.k === 'obj' ? node.it.map(([a, b]) => [link(a) ? '(object)' : cut(a, MAX), b]) : node.it.map((v, i) => [node.k === 'seq' ? String(i) : '', v]);
    const left = Math.max(0, ...rows.map((r) => wide(r[0]))); const right = Math.max(18, ...rows.map((r) => wide(show(r[1])) + more(r[1]))); out.w = Math.max(wide(title) + 16, PAD * 3 + left + right); out.split = PAD + left + PAD / 2;
    rows.forEach(([a, b], i) => out.rows.push({ y: HEAD + i * ROW, a, b })); out.h = HEAD + Math.max(1, rows.length) * ROW + 2;
  }
  return out;
}
export function memory(step, nodes, prev) {
  const heap = step.heap || {}; const at = (id) => (heap[id] === undefined ? null : nodes[heap[id]]); const before = prev && prev.heap ? prev.heap : heap; const shapes = new Map(); const depth = new Map(); const targets = new Map();
  const frames = (step.frames || []).map(([name, vars], fi) => { const old = prev && prev.frames && prev.frames[fi] && prev.frames[fi][0] === name ? new Map(prev.frames[fi][1].map((v) => [v[0], JSON.stringify(v[2])])) : null; return { name, rows: vars.map((v) => ({ name: v[0], val: v[2], id: v[3], changed: old && old.get(v[0]) !== JSON.stringify(v[2]) })) }; });
  // the running functions
  const left = Math.max(...frames.flatMap((f) => [wide(cut(f.name, 24)) - 40, ...(f.rows.length ? f.rows.map((r) => wide(cut(r.name, 18))) : [wide('no variables') - 48])]), 20); const right = Math.max(24, ...frames.flatMap((f) => f.rows.map((r) => wide(show(r.val)) + more(r.val)))); const fw = PAD * 3 + left + right; let y = 10; const out = []; const lines = [];
  for (const f of frames) {
    const hh = HEAD + Math.max(1, f.rows.length) * ROW + 2; f.y = y; out.push(box(8, y, fw, hh, f === frames[frames.length - 1] ? 'now' : 'fn'), text(16, y + 15, cut(f.name, 24), 'head'));
    f.rows.forEach((r, i) => { const ry = y + HEAD + i * ROW; r.y = ry + ROW / 2; if (r.changed) out.push(box(10, ry + 1, fw - 4, ROW - 2, 'fresh', 2)); out.push(text(16, ry + 16, cut(r.name, 18), 'key')); if (link(r.val)) out.push(s('circle', { cx: 8 + fw - 14, cy: r.y, r: 3.5, class: 'ddot' })); if (!link(r.val) || r.val[2]) out.push(text(8 + PAD * 1.5 + left + 8, ry + 16, show(r.val))); if (r.id !== undefined) targets.set(r.id, { x: 8, y: r.y, right: 8 + fw }); });
    if (!f.rows.length) out.push(text(16, y + HEAD + 15, 'no variables', 'dim')); y += hh + 12;
  }
  // everything that can be reached, column by column
  let level = frames.flatMap((f) => f.rows).filter((r) => link(r.val)).map((r) => r.val[0]); const cols = []; let d = 0;
  while (level.length && d < 40) { const next = []; const col = []; for (const id of level) if (!depth.has(id) && !targets.has(id) && at(id)) { depth.set(id, d); col.push(id); const sh = shape(at(id)); shapes.set(id, sh); for (const v of at(id).k === 'map' || at(id).k === 'obj' ? at(id).it.flat() : at(id).it) if (link(v)) next.push(v[0]); } if (col.length) cols.push(col); level = next; d++; }
  let x = 8 + fw + 46; let bottom = y; const want = new Map(); const wish = (id, yy) => { if (!want.has(id)) want.set(id, yy); };
  for (const f of frames) for (const r of f.rows) if (link(r.val)) wish(r.val[0], r.y - HEAD / 2);
  for (const col of cols) {
    let free = 10; let w = 0; for (const id of col) { const sh = shapes.get(id); sh.x = x; sh.y = Math.max(free, want.get(id) || 10); free = sh.y + sh.h + 14; w = Math.max(w, sh.w); targets.set(id, { x: sh.x, y: sh.y + HEAD / 2, right: sh.x + sh.w, cells: sh.cells.length ? sh.cells.map((c) => ({ x: sh.x + c.x + c.w / 2, y: sh.y + c.y - 12 })) : null }); sh.rows.forEach((r) => { if (link(r.b)) wish(r.b[0], sh.y + r.y); }); }
    bottom = Math.max(bottom, free); x += w + 46;
  }
  for (const [id, sh] of shapes) {
    const fresh = prev && before[id] !== heap[id]; out.push(box(sh.x, sh.y, sh.w, sh.h, fresh ? 'node fresh' : 'node'), text(sh.x + 8, sh.y + 15, sh.title, 'type'));
    for (const c of sh.cells) { out.push(s('rect', { x: sh.x + c.x, y: sh.y + c.y, width: c.w, height: ROW, class: 'dcell' }), text(sh.x + c.x + c.w / 2, sh.y + c.y + 16, c.v, 'mid')); if (sh.numbers) out.push(text(sh.x + c.x + c.w / 2, sh.y + c.y - 3, c.i, 'dim mid tiny')); }
    for (const r of sh.rows) { out.push(s('path', { d: `M${sh.x} ${sh.y + r.y}h${sh.w}`, class: 'drule' }), text(sh.x + 8, sh.y + r.y + 16, r.a, 'key')); if (link(r.b)) { const cx = sh.x + sh.w - 12; const cy = sh.y + r.y + ROW / 2; out.push(s('circle', { cx, cy, r: 3.5, class: 'ddot' })); lines.push([cx, cy, r.b]); } if (!link(r.b) || r.b[2]) out.push(text(sh.x + sh.split + 4, sh.y + r.y + 16, show(r.b))); }
    if (!sh.cells.length && !sh.rows.length) out.push(text(sh.x + 8, sh.y + HEAD + 6, 'empty', 'dim'));
  }
  for (const f of frames) for (const r of f.rows) if (link(r.val)) lines.push([8 + fw - 14, r.y, r.val]);
  for (const [x1, y1, v] of lines) { const to = targets.get(v[0]); if (!to) { out.push(text(x1 + 8, y1 + 4, '?', 'dim')); continue; } const cell = v[1] !== undefined && to.cells && to.cells[v[1]]; if (cell) out.push(s('path', { d: `M${x1} ${y1}C${x1 + 30} ${y1} ${cell.x} ${cell.y - 26} ${cell.x} ${cell.y}`, class: 'da', 'marker-end': 'url(#ct-tip)' })); else if (to.x <= 8 + fw && to.right) out.push(s('path', { d: `M${x1} ${y1}C${x1 + 40} ${y1} ${to.right + 30} ${to.y} ${to.right + 2} ${to.y}`, class: 'da', 'marker-end': 'url(#ct-tip)' })); else out.push(arrow(x1, y1, to.x, to.y)); }
  return sheet(Math.max(x - 30, 8 + fw + 30), bottom + 4, 'Memory of the program', out);
}
export { CH };
