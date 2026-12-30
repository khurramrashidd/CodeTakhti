// Help while you write TypeScript: mistakes under the text, suggestions that know the types,
// and one line below the code that tells what the name at the cursor is.
import { linter, forEachDiagnostic } from '@codemirror/lint';
import { EditorView } from '@codemirror/view';
import { h, icon, clear } from './lib/dom.js';
import { t } from './lib/i18n.js';
import { settings } from './lib/store.js';
import { engines } from './engine.js';
import { original } from './lib/srcmap.js';

export const isTs = (f) => /\.[cm]?tsx?$/i.test(f) && !/\.d\.[cm]?ts$/i.test(f);
/** Files that the compiler may need for the rest of the project. */
export const isCode = (f) => /\.([cm]?[jt]sx?|json)$/i.test(f);
const ask = async (job, data) => { try { return await engines.ts.mind.ask(job, data); } catch { return null; } };
const all = async (cx, view) => ({ files: { ...(await cx.files()), [cx.path]: view.state.doc.toString() }, file: cx.path, web: cx.web() });
const boost = { 10: 9, 11: 6, 12: 5, 14: 4, 15: 0, 16: -6 };

/** Suggestions in strings are the texts that are allowed there. */
const suggest = (cx) => async (c) => {
  const word = c.matchBefore(/[\w$]*/); const before = c.state.sliceDoc(Math.max(0, word.from - 1), word.from); const quote = /["'`]/.test(before);
  if (!c.explicit && before !== '.' && !quote && (word.from === word.to || /[0-9]/.test(word.text[0]))) return null;
  const view = c.view; if (!view) return null; const at = await all(cx, view); const r = await ask('complete', { ...at, pos: c.pos }); if (!r || c.aborted || !r.items.length) return null;
  if (quote && !r.items.every((x) => x.kind === 'text')) return null;
  const options = r.items.map((x) => ({
    label: x.label, type: x.kind, detail: x.source ? t('from {file}', { file: x.source.replace(/^\/p\//, './') }) : ['text', 'keyword'].includes(x.kind) ? '' : x.kind, boost: x.sort[0] === 'z' ? -40 : boost[x.sort] || 0,
    apply: x.source || x.span || x.text ? async (v, o, from, to) => {
      const text = x.text || x.label; const start = x.span ? Math.min(x.span[0], from) : from; const extra = x.source ? ((await ask('bring', { ...at, pos: c.pos, name: x.label, source: x.source })) || []).filter((e) => e.to <= start) : []; // the import line
      const shift = extra.reduce((n, e) => n + e.insert.length - (e.to - e.from), 0); v.dispatch({ changes: [...extra, { from: start, to, insert: text }], selection: { anchor: start + shift + text.length }, userEvent: 'input.complete', scrollIntoView: true });
    } : undefined,
  }));
  return { from: word.from, options, validFor: quote ? undefined : /^[\w$]*$/ };
};

/** The line below the code. */
export class Tip {
  constructor() { this.badge = h('button', { type: 'button', class: 'tip-badge', hidden: true, onpointerdown: (e) => e.preventDefault(), onclick: () => this.next() }); this.text = h('button', { type: 'button', class: 'tip-text', dir: 'ltr', onpointerdown: (e) => e.preventDefault(), onclick: () => this.el.classList.toggle('open') }); this.el = h('div', { class: 'tip', hidden: true, role: 'status' }, this.text, this.badge); this.timer = 0; this.turn = 0; this.put('quiet', t('Checking the types...')); }
  show(on) { this.el.hidden = !on; if (!on) { clearTimeout(this.timer); this.view = null; } }
  mistakes() { const list = []; if (this.view) forEachDiagnostic(this.view.state, (d, from, to) => list.push({ from, to, message: d.message })); return list; }
  next() { const list = this.mistakes(); if (!list.length) return; const at = this.view.state.selection.main.head; const n = list.find((d) => d.from > at) || list[0]; this.view.dispatch({ selection: { anchor: n.from }, effects: EditorView.scrollIntoView(n.from, { y: 'center' }) }); this.view.focus(); this.draw(); }
  /** cx: which file and project. Waits a moment, so nothing happens while the cursor still moves. */
  later(view, cx) { this.view = view; this.cx = cx; clearTimeout(this.timer); this.timer = setTimeout(() => this.draw(), 180); }
  put(kind, ...given) { const parts = given.filter(Boolean); if (this.text.textContent !== parts.map((p) => (typeof p === 'string' ? p : p.textContent)).join('') || this.kind !== kind) { this.kind = kind; this.el.classList.remove('open'); clear(this.text, ...parts); } this.el.classList.toggle('bad', kind === 'bad'); }
  async draw() {
    const v = this.view; if (!v || this.el.hidden || !v.dom.isConnected) return; const turn = ++this.turn; const list = this.mistakes(); const pos = v.state.selection.main.head; const line = v.state.doc.lineAt(pos);
    this.badge.hidden = !list.length; if (list.length) { const s = String(list.length); clear(this.badge, s); this.badge.setAttribute('aria-label', t('{n} mistakes. Go to the next one', { n: s })); }
    const here = list.find((d) => d.from <= pos && d.to >= pos) || list.find((d) => d.from <= line.to && d.to >= line.from); if (here) { this.put('bad', here.message); return; }
    const w = v.state.wordAt(pos); if (w) { const r = await ask('info', { ...(await all(this.cx, v)), pos: w.from }); if (turn !== this.turn || v !== this.view) return; if (r) { this.put('info', h('code', null, r.text.replace(/^\((local )?(var|const|let|function)\) /, '')), r.doc ? h('span', null, ' ' + r.doc) : null); return; } }
    if (turn === this.turn) this.put('quiet', list.length ? t('Tap the number to see the next mistake.') : t('No type mistakes.'));
  }
}
/** Editor extensions for one file. cx: { path, files(), web(), tip } */
export function typedTools(cx) {
  if (settings.low) return { source: null, extensions: [] };
  const check = async (view) => { if (cx.tip.el.hidden) return []; const r = await ask('check', await all(cx, view)); const max = view.state.doc.length; const list = (r || []).filter((d) => d.from <= max).map((d) => ({ from: d.from, to: Math.min(max, Math.max(d.to, d.from)), severity: 'error', message: d.msg, source: 'TS' + d.code })); setTimeout(() => cx.tip.view === view && cx.tip.draw(), 0); return list; };
  return { source: suggest(cx), extensions: [linter(check, { delay: 650, tooltipFilter: () => [] }), EditorView.updateListener.of((u) => { if (u.docChanged || u.selectionSet) cx.tip.later(u.view, cx); })] };
}

/** Turns the TypeScript of a web project into JavaScript for the preview. files: [{ path, text }] */
export async function buildSite(files) {
  if (!files.some((f) => isTs(f.path))) return { files, problems: [], place: (f, line) => ({ file: f, line }) };
  const r = await engines.ts.mind.ask('site', { files: Object.fromEntries(files.filter((f) => isCode(f.path)).map((f) => [f.path, f.text])) });
  const made = Object.entries(r.out).map(([path, x]) => ({ path, text: x.code }));
  return { files: [...files.filter((f) => !r.out[f.path]), ...made], problems: r.bad, place: (f, line) => (r.out[f] && line ? { file: r.out[f].from, line: original(r.out[f].map, line).line } : { file: f, line }) };
}
