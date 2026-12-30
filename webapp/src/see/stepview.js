// The step view: goes through a recorded program forwards and backwards, in all languages.
import { h, icon, clear, inView } from '../lib/dom.js';
import { t } from '../lib/i18n.js';
import { s, sheet, box, text, arrow, cut, wide, board } from './draw.js';
import { memory } from './picture.js';
import { dryRun, calls } from './trace.js';
import { loopPicture, lanePicture } from './lanes.js';
import { chansView, cellsView, barsView, listsView, ownersView, lifeView, selfFields } from './cells.js';

export class StepView {
  /** trace: { steps, nodes, lanes, lang }; stops(): the marked lines { file: Set }; onStep(step): shows the line in the editor. */
  constructor({ trace, stops, onStep, name = 'program', view = 'vars', code = '' }) {
    this.code = code; this.first = view;
    this.trace = trace; this.steps = trace.steps; this.nodes = trace.nodes || []; this.stops = stops || (() => ({})); this.onStep = onStep || (() => {}); this.name = name; this.at = 0; this.timer = 0; this.view = view;
    const btn = (label, ic, f, cls = '', after) => h('button', { type: 'button', class: 'btn small ' + cls, onclick: f }, after ? null : icon(ic, 18), label, after ? icon(ic, 18) : null);
    this.range = h('input', { type: 'range', min: '0', max: String(this.steps.length - 1), 'aria-label': t('Step'), oninput: (e) => { this.pause(); this.go(+e.target.value); } });
    this.info = h('div', { class: 'step-info' }); this.tabs = h('div', { class: 'step-tabs', role: 'tablist' }); this.playBtn = h('button', { type: 'button', class: 'icon-btn', onclick: () => (this.timer ? this.pause() : this.play()) }); this.stopBtn = btn('To next stop', 'target', () => { this.pause(); this.toStop(); });
    this.el = h('div', { class: 'steps' }, h('div', { class: 'step-bar' }, btn(t('Back'), 'back', () => { this.pause(); this.go(this.at - 1); }), this.range, btn(t('Next'), 'next', () => { this.pause(); this.go(this.at + 1); }, 'primary', true)), h('div', { class: 'step-bar two' }, this.playBtn, this.stopBtn, this.tabs), this.info);
    this.drawPlay(); const first = this.findStop(-1); this.go(first < 0 ? this.begin(view) : first);
  }
  /** The first step where the wanted picture shows something. A table or tree of calls is shown whole. */
  begin(view) {
    const last = this.steps.length - 1; if (view === 'table') { const fns = [...new Set(this.steps.map((x) => x.stack[x.stack.length - 1]))]; this.fn = fns.find((f) => dryRun(this.steps, f).cols.length); return last; } if (view === 'calls') return last; if (view === 'memory') return Math.max(0, this.steps.findIndex((st) => (st.frames || []).some((f) => f[1].length))); if (!/^(cells|lists|owners|chans)$/.test(view)) return 0;
    const jump = Math.ceil(this.steps.length / 400); for (let i = 0; i <= last; i += jump) { const x = this[`draw_${view}`](this.steps[i], this.steps[i - 1]); const el = Array.isArray(x) ? x.find(Boolean) : x; if (el && !(el.matches && el.matches('p.muted'))) return i; } return 0;
  }
  printed(st) { return this.trace.text !== undefined && this.trace.text !== null ? this.trace.text.slice(0, st.o) : st.out; }
  views() { if (this.list) return this.list; const x = (this.list = [['vars', 'Values']]); const has = (f) => this.nodes.some(f); const op = (k) => this.first === k; if (this.steps.some((st) => st.frames)) x.push(['memory', 'Memory']); if (this.steps.some((st) => st.loop)) x.push(['loop', 'Event loop']); if (this.trace.lanes) x.push(['lanes', 'Timeline']); if (op('chans') || has((n) => n.chan !== undefined)) x.push(['chans', 'Channels']); if (op('cells') || has((n) => n.k === 'seq' || n.k === 'map' || n.k === 'set')) x.push(['cells', 'Arrays']); if (op('lists') || (this.steps.some((st) => st.frames) && selfFields(this.trace).size)) x.push(['lists', 'Lists']); if (op('bars')) x.push(['bars', 'Bars']); if (op('owners')) x.push(['owners', 'Owners']); if (op('life') || (this.trace.life && this.trace.life.length)) x.push(['life', 'Objects']); x.push(['table', 'Dry run']); if (this.steps.some((st) => st.stack.length > 1)) x.push(['calls', 'Calls']); return x; }
  show(view) { this.view = view; this.draw(); }
  play() { this.timer = setInterval(() => { if (this.at >= this.steps.length - 1 || !this.el.isConnected) this.pause(); else this.go(this.at + 1); }, this.view === 'bars' ? 260 : 900); this.drawPlay(); if (this.at >= this.steps.length - 1) this.go(0); }
  pause() { clearInterval(this.timer); this.timer = 0; this.drawPlay(); }
  drawPlay() { clear(this.playBtn, icon(this.timer ? 'stop' : 'play', 20)); const l = this.timer ? 'Pause' : 'Play the steps'; this.playBtn.setAttribute('aria-label', l); this.playBtn.title = l; }
  isStop(st) { const x = this.stops()[st.file]; return !!x && x.has(st.line) && st.ev !== 'return'; }
  findStop(from) { for (let i = from + 1; i < this.steps.length; i++) if (this.isStop(this.steps[i])) return i; return -1; }
  toStop() { const i = this.findStop(this.at); this.go(i < 0 ? this.steps.length - 1 : i); }
  go(i) { this.at = Math.max(0, Math.min(this.steps.length - 1, i)); this.draw(); this.onStep(this.steps[this.at]); }
  draw() {
    const st = this.steps[this.at]; const prev = this.steps[this.at - 1]; const n = this.steps.length; this.range.value = String(this.at); this.stopBtn.hidden = !Object.values(this.stops()).some((x) => x.size); const views = this.views(); if (!views.some(([k]) => k === this.view)) this.view = 'vars';
    clear(this.tabs, views.map(([k, l]) => h('button', { type: 'button', role: 'tab', class: 'step-tab' + (k === this.view ? ' on' : ''), 'aria-selected': String(k === this.view), onclick: () => this.show(k) }, l))); inView(this.tabs, '.on');
    const head = [h('p', null, h('b', null, t('Step {i} of {n}', { i: this.at + 1, n })), `, ${t('line')} ${st.line}`, st.on && this.trace.lanes && this.trace.lanes.rows.length > 1 ? h('span', { class: 'muted' }, `, ${st.on}`) : null, st.ev === 'return' && st.ret !== null && st.ret !== undefined ? h('span', null, `, ${t('returns')} `, h('code', null, st.ret)) : null), st.stack.length > 1 ? h('p', { class: 'muted', dir: 'ltr' }, st.stack.join(' > ')) : null];
    const keep = this.shown === this.view ? [this.info.scrollTop, (this.info.querySelector('.board-area') || {}).scrollLeft, (this.info.querySelector('.board-area') || {}).scrollTop] : null; this.shown = this.view;
    clear(this.info, head, this[`draw_${this.view}`](st, prev)); if (keep) { this.info.scrollTop = keep[0]; const a = this.info.querySelector('.board-area'); if (a && this.view !== 'calls') { a.scrollLeft = keep[1] || 0; a.scrollTop = keep[2] || 0; } }
    const now = this.info.querySelector('.now-row'); if (now) now.scrollIntoView({ block: 'nearest' });
  }
  draw_vars(st, prev) {
    const old = new Map(prev && prev.stack.join() === st.stack.join() ? prev.vars.map(([k, , v]) => [k, v]) : []);
    return [st.vars.length ? h('table', { class: 'data vars', dir: 'ltr' }, h('thead', null, h('tr', null, h('th', null, t('Name')), h('th', null, t('Value')), h('th', null, t('Type')))), h('tbody', null, st.vars.map(([k, ty, v]) => h('tr', { class: old.get(k) !== v ? 'changed' : '' }, h('td', null, k), h('td', null, v), h('td', { class: 'muted' }, ty))))) : h('p', { class: 'muted' }, t('No variables yet. Tap Next.')), this.printed(st) ? h('pre', { class: 'step-out', 'aria-label': 'Printed so far' }, this.printed(st).slice(-600)) : null];
  }
  draw_memory(st, prev) { return board(memory(st, this.nodes, prev), `${this.name}-memory`); }
  draw_cells(st, prev) { return cellsView(this.trace, st, prev, this.code); }
  draw_chans(st, prev) { return chansView(this.trace, st, prev); }
  draw_bars(st, prev) { return barsView(this.trace, st, prev, this.code); }
  draw_lists(st, prev) { return listsView(this.trace, st, prev, this.name); }
  draw_owners(st, prev) { return ownersView(this.trace, st, prev, this.name); }
  draw_life(st, prev) { return lifeView(this.trace, st, prev, this.name, this.at, (i) => { this.pause(); this.go(i); }); }
  draw_loop(st) { return loopPicture(st, this.printed(st)); }
  draw_lanes(st) { return board(lanePicture(this.trace.lanes, st), `${this.name}-timeline`); }
  draw_table(st) {
    const fns = [...new Set(this.steps.map((x) => x.stack[x.stack.length - 1]))]; if (!fns.includes(this.fn)) this.fn = undefined; const { cols, rows } = dryRun(this.steps.slice(0, this.at + 1), this.fn || st.stack[st.stack.length - 1]); const last = rows.slice(-60);
    const csv = () => [['Line', ...cols], ...rows.map((r) => [r.line, ...cols.map((c) => r.now[c] ?? '')])].map((r) => r.map((v) => (/[",\n]/.test(v) ? `"${String(v).replace(/"/g, '""')}"` : v)).join(',')).join('\n');
    return [fns.length > 1 ? h('div', { class: 'chips' }, fns.slice(0, 8).map((f) => h('button', { type: 'button', class: 'chip' + (f === (this.fn || st.stack[st.stack.length - 1]) ? ' on' : ''), onclick: () => { this.fn = f; this.draw(); } }, f))) : null, cols.length ? h('div', { class: 'table-wrap' }, h('table', { class: 'data vars dry' }, h('thead', null, h('tr', null, h('th', null, 'Line'), cols.map((c) => h('th', null, c)))), h('tbody', null, last.map((r, i) => h('tr', { class: i === last.length - 1 ? 'now-row' : '' }, h('td', { class: 'muted' }, r.line), cols.map((c) => { const v = r.now[c]; const was = i ? last[i - 1].now[c] : undefined; return h('td', { class: v !== undefined && v !== was ? 'changed' : '' }, v === undefined ? '' : v); })))))) : h('p', { class: 'muted' }, 'No variables so far. Go some steps further.'),
      cols.length ? h('div', { class: 'row' }, h('button', { type: 'button', class: 'btn small', onclick: async () => { const { copyText } = await import('../lib/bridge.js'); const { toast } = await import('../lib/dom.js'); copyText(csv()); toast('Copied as a table'); } }, icon('copy', 18), 'Copy table'), h('button', { type: 'button', class: 'btn small', onclick: async () => { const { saveFile, textToB64 } = await import('../lib/bridge.js'); saveFile(`${this.name}-dry-run.csv`, 'text/csv', textToB64('\ufeff' + csv())); } }, icon('save', 18), 'Save as CSV')) : null];
  }
  draw_calls() { const root = (this.tree = this.tree || calls(this.steps)); return board(callTree(root, this.at, (i) => { this.pause(); this.go(i); }), `${this.name}-calls`); }
}
/** Each call is a box, the calls that it makes stand below it. */
export function callTree(root, at, onPick) {
  const W = (n) => Math.max(54, wide(label(n)) + 18, n.ret !== null && n.ret !== undefined ? wide('= ' + cut(n.ret, 16)) + 18 : 0); const label = (n) => (n === root ? 'main' : `${n.name}(${cut(n.args.replace(/\b\w+=/g, ''), 18)})`); const out = []; let count = 0; let deep = 0;
  const place = (n, x, d) => { count++; deep = Math.max(deep, d); n.w = W(n); n.d = d; const kids = count > 260 ? [] : n.kids; n.more = n.kids.length - kids.length; let cx = x; for (const k of kids) cx = place(k, cx, d + 1) + 14; const span = kids.length ? cx - 14 - x : n.w; if (span < n.w) { const shift = (n.w - span) / 2; const move = (m) => { m.x += shift; if (m.placed) m.placed.forEach(move); }; kids.forEach(move); } n.x = x + Math.max(0, (span - n.w) / 2); n.placed = kids; return x + Math.max(span, n.w); };
  const total = place(root, 10, 0); const H = 66;
  const draw = (n) => { const y = 10 + n.d * H; const begun = n.from <= at; const over = n.ret !== null && n.ret !== undefined && n.to <= at + 1 && n.from <= at && at >= n.to - 1; for (const k of n.placed) { out.push(s('path', { d: `M${n.x + n.w / 2} ${y + 40}C${n.x + n.w / 2} ${y + 54} ${k.x + k.w / 2} ${y + 52} ${k.x + k.w / 2} ${y + H}`, class: 'da' + (k.from <= at ? '' : ' later') })); draw(k); } const g = s('g', { class: 'pick' + (begun ? '' : ' later'), onclick: () => onPick(n.from) }, box(n.x, y, n.w, 40, n.from <= at && n.to >= at ? 'now' : over ? 'ready' : 'node'), text(n.x + n.w / 2, y + 16, label(n), 'mid'), text(n.x + n.w / 2, y + 32, n.ret !== null && n.ret !== undefined && begun ? '= ' + cut(n.ret, 16) : '', 'mid key')); out.push(g); if (n.more) out.push(text(n.x + n.w / 2, y + 54, `${n.more} more calls`, 'mid dim')); };
  draw(root); return sheet(total + 10, (deep + 1) * H + 10, 'Tree of the calls', out);
}
