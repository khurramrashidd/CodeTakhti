import { EditorState, Compartment, StateEffect, StateField, Prec, RangeSet } from '@codemirror/state';
import { EditorView, keymap, lineNumbers, highlightActiveLine, highlightActiveLineGutter, drawSelection, dropCursor, highlightSpecialChars, rectangularSelection, Decoration, GutterMarker, lineNumberMarkers } from '@codemirror/view';
import { defaultKeymap, history, historyKeymap, indentWithTab, undo, redo, indentMore, indentLess, toggleComment } from '@codemirror/commands';
import { indentUnit, bracketMatching, foldGutter, foldKeymap, indentOnInput, syntaxHighlighting, HighlightStyle } from '@codemirror/language';
import { autocompletion, closeBrackets, closeBracketsKeymap, completionKeymap, snippetCompletion, acceptCompletion, startCompletion, completeFromList } from '@codemirror/autocomplete';
import { search, searchKeymap, openSearchPanel, highlightSelectionMatches, closeSearchPanel, searchPanelOpen } from '@codemirror/search';
import { python, pythonLanguage } from '@codemirror/lang-python';
import { javascript, javascriptLanguage, typescriptLanguage, tsxLanguage } from '@codemirror/lang-javascript';
import { html, htmlLanguage } from '@codemirror/lang-html';
import { css, cssLanguage } from '@codemirror/lang-css';
import { json } from '@codemirror/lang-json';
import { markdown } from '@codemirror/lang-markdown';
import { sql, SQLite } from '@codemirror/lang-sql';
import { cpp, cppLanguage } from '@codemirror/lang-cpp';
import { java, javaLanguage } from '@codemirror/lang-java';
import { php, phpLanguage } from '@codemirror/lang-php';
import { goLanguage, localCompletionSource } from '@codemirror/lang-go';
import { unifiedMergeView } from '@codemirror/merge';
import { tags as T } from '@lezer/highlight';
import { settings } from './lib/store.js';
import { SNIPPETS } from './content/snippets.js';
import { LANGS } from './langs.js';
import { typedTools } from './typed.js';
import { phpWords, opensList } from './phpwords.js';
import { goWords, opensGo } from './gowords.js';

const colors = syntaxHighlighting(HighlightStyle.define([
  { tag: [T.keyword, T.modifier, T.operatorKeyword, T.controlKeyword], color: 'var(--c-key)', fontWeight: '700' },
  { tag: [T.string, T.special(T.string), T.regexp, T.attributeValue], color: 'var(--c-str)' },
  { tag: [T.number, T.bool, T.null, T.atom, T.unit], color: 'var(--c-num)' },
  { tag: [T.comment, T.docString, T.meta], color: 'var(--c-com)' },
  { tag: [T.function(T.variableName), T.function(T.propertyName), T.definition(T.function(T.variableName))], color: 'var(--c-fun)' },
  { tag: [T.className, T.typeName, T.tagName, T.namespace, T.heading], color: 'var(--c-typ)', fontWeight: '600' },
  { tag: [T.propertyName, T.attributeName, T.labelName], color: 'var(--c-pro)' },
  { tag: [T.operator, T.punctuation, T.bracket], color: 'var(--c-pun)' },
  { tag: T.invalid, color: 'var(--err)' }, { tag: T.link, textDecoration: 'underline' }, { tag: T.strong, fontWeight: '700' }, { tag: T.emphasis, fontStyle: 'italic' },
]));
const theme = EditorView.theme({
  '&': { height: '100%', fontSize: 'var(--code-size)', backgroundColor: 'var(--code-bg)', color: 'var(--code-fg)' },
  '.cm-scroller': { fontFamily: 'var(--mono)', fontVariantLigatures: 'none', lineHeight: '1.6', overflow: 'auto' },
  '.cm-content': { caretColor: 'var(--caret)', padding: '8px 0 40vh' }, '&.cm-focused': { outline: 'none' },
  '.cm-gutters': { backgroundColor: 'var(--code-bg)', color: 'var(--code-dim)', border: 'none' },
  '.cm-activeLine, .cm-activeLineGutter': { backgroundColor: 'var(--code-line)' },
  '.cm-cursor': { borderLeftColor: 'var(--caret)', borderLeftWidth: '2px' },
  '&.cm-focused .cm-selectionBackground, .cm-selectionBackground, .cm-content ::selection': { backgroundColor: 'var(--code-sel) !important' },
  '.cm-matchingBracket, &.cm-focused .cm-matchingBracket': { backgroundColor: 'var(--code-sel)', outline: '1px solid var(--code-dim)' },
  '.cm-tooltip': { backgroundColor: 'var(--panel)', color: 'var(--ink)', border: '1px solid var(--line)', borderRadius: '6px', overflow: 'hidden' },
  '.cm-tooltip-autocomplete > ul > li': { padding: '7px 10px !important', fontFamily: 'var(--mono)', fontVariantLigatures: 'none', fontSize: '14px' },
  '.cm-tooltip-autocomplete > ul > li[aria-selected]': { backgroundColor: 'var(--blue) !important', color: '#fff !important' },
  '.cm-panels': { backgroundColor: 'var(--panel)', color: 'var(--ink)', borderColor: 'var(--line) !important' },
  '.cm-searchMatch': { backgroundColor: 'rgba(217,161,43,.35)' }, '.cm-searchMatch-selected': { backgroundColor: 'rgba(217,161,43,.7)' },
  '.cm-foldGutter .cm-gutterElement': { padding: '0 4px', cursor: 'pointer' }, '.ct-err-line': { backgroundColor: 'var(--err-bg)' }, '.ct-step-line': { backgroundColor: 'var(--step-bg)' }, '.ct-ran': { boxShadow: 'inset 4px 0 0 var(--ok)', backgroundColor: 'color-mix(in srgb, var(--ok) 12%, transparent)' }, '.ct-not': { boxShadow: 'inset 4px 0 0 var(--err)', backgroundColor: 'color-mix(in srgb, var(--err) 12%, transparent)' },
});

const setMark = StateEffect.define(); const setPaint = StateEffect.define();
const painted = StateField.define({ create: () => Decoration.none, update(v, tr) { if (tr.docChanged) v = v.map(tr.changes); for (const e of tr.effects) if (e.is(setPaint)) v = Decoration.set(e.value.filter(([l]) => l >= 1 && l <= tr.state.doc.lines).sort((a, b) => a[0] - b[0]).map(([l, cls]) => Decoration.line({ class: cls }).range(tr.state.doc.line(l).from))); return v; }, provide: (f) => EditorView.decorations.from(f) });
/** Colours lines: [[line, class], ...]. An empty list takes the colours away. */
export const paint = (view, list) => view.dispatch({ effects: setPaint.of(list) });
const marks = StateField.define({
  create: () => Decoration.none,
  update(v, tr) {
    if (tr.docChanged) v = v.map(tr.changes);
    for (const e of tr.effects) if (e.is(setMark)) v = e.value && e.value.line >= 1 && e.value.line <= tr.state.doc.lines ? Decoration.set([Decoration.line({ class: e.value.cls }).range(tr.state.doc.line(e.value.line).from)]) : Decoration.none;
    return v;
  },
  provide: (f) => EditorView.decorations.from(f),
});

// ---- marked lines, where the step view stops ----
const stopMark = new (class extends GutterMarker { constructor() { super(); this.elementClass = 'ct-stop'; } })();
const setStop = StateEffect.define();
const stops = StateField.define({
  create: () => RangeSet.empty,
  update(v, tr) { if (tr.docChanged) v = v.map(tr.changes); for (const e of tr.effects) if (e.is(setStop)) { let on = false; v.between(e.value, e.value, () => { on = true; }); v = on ? v.update({ filter: (from) => from !== e.value }) : v.update({ add: [stopMark.range(e.value)], sort: true }); } return v; },
  provide: (f) => lineNumberMarkers.from(f),
});
const numbers = (path) => (LANGS[langOf(path)] ? [stops, lineNumbers({ domEventHandlers: { click(view, line) { view.dispatch({ effects: setStop.of(line.from) }); return true; } } })] : lineNumbers());
/** The numbers of the marked lines. */
export function stopsOf(state) { const f = state.field(stops, false); const out = new Set(); if (f) f.between(0, state.doc.length, (from) => { out.add(state.doc.lineAt(from).number); }); return out; }

const list = (kind) => completeFromList(SNIPPETS[kind].map(([label, body, detail]) => snippetCompletion(body, { label, detail, type: 'keyword', boost: 2 })));
const sources = (lang) => [pythonLanguage.data.of({ autocomplete: list('py') }), lang === 'ts' ? [] : javascriptLanguage.data.of({ autocomplete: list('js') }), htmlLanguage.data.of({ autocomplete: list('html') }), cssLanguage.data.of({ autocomplete: list('css') })];
const cLike = (kind) => [cpp(), cppLanguage.data.of({ autocomplete: list(kind) })];
export function langOf(path) {
  const e = (path.split('.').pop() || '').toLowerCase();
  for (const k in LANGS) if (LANGS[k].ext.includes(e)) return k;
  if (e === 'html' || e === 'htm' || e === 'xml' || e === 'svg' || e === 'tmpl' || e === 'gohtml') return 'html';
  return { css: 'css', json: 'json', md: 'md', sql: 'sql' }[e] || 'txt';
}
/** The parsers behind the colours. They also feed the flowcharts, diagrams and version checks. */
export const parserOf = (lang) => ({ py: pythonLanguage, js: javascriptLanguage, ts: typescriptLanguage, tsx: tsxLanguage, c: cppLanguage, cpp: cppLanguage, java: javaLanguage, go: goLanguage, php: phpLanguage, css: cssLanguage, html: htmlLanguage }[lang].parser);
export const LANG_NAME = { ...Object.fromEntries(Object.entries(LANGS).map(([k, l]) => [k, l.name])), html: 'HTML', css: 'CSS', json: 'JSON', md: 'Markdown', sql: 'SQL', txt: 'Text' };
/** TypeScript and JavaScript share their language data, so this also reaches both. cx: see typed.js */
function typed(path, cx) {
  const jsx = /x$/i.test(path); const own = typescriptLanguage.data.of({ autocomplete: list('ts') }); const help = cx && typedTools(cx);
  return help && help.source ? [jsx ? tsxLanguage : typescriptLanguage, own, typescriptLanguage.data.of({ autocomplete: help.source }), help.extensions] : [javascript({ jsx, typescript: true }), own];
}
const MODES = { py: () => python(), c: () => cLike('c'), cpp: () => cLike('cpp'), java: () => [java(), javaLanguage.data.of({ autocomplete: list('java') })], go: () => [goLanguage, goLanguage.data.of({ autocomplete: list('go') }), goLanguage.data.of({ autocomplete: goWords }), goLanguage.data.of({ autocomplete: localCompletionSource }), EditorView.updateListener.of(opensGo)], php: () => [php(), phpLanguage.data.of({ autocomplete: list('php') }), phpLanguage.data.of({ autocomplete: phpWords }), EditorView.updateListener.of(opensList)], js: (p) => javascript({ jsx: /x$/i.test(p) }), ts: (p, cx) => typed(p, cx), html: () => html(), css: () => css(), json: () => json(), md: () => markdown(), sql: () => sql({ dialect: SQLite, upperCaseKeywords: true }), txt: () => [] };

const words = new Compartment(); const wrapC = new Compartment(); const tabs = new Compartment(); const only = new Compartment(); const diff = new Compartment();
const suggestion = () => (settings.suggest ? autocompletion({ activateOnTyping: !settings.low, icons: false, maxRenderedOptions: 30 }) : autocompletion({ activateOnTyping: false, icons: false }));
const unit = (lang) => (lang === 'go' ? '\t' : ' '.repeat(['html', 'css', 'js', 'ts', 'json'].includes(lang) ? Math.min(settings.tabSize, 2) : settings.tabSize)); // Go is always written with tabs

export function makeState(text, path, { onEdit, onMove, readOnly, keys = [], label, typed: cx } = {}) {
  const lang = langOf(path);
  return EditorState.create({
    doc: text,
    extensions: [
      Prec.highest(keymap.of(keys)),
      numbers(path), highlightActiveLineGutter(), highlightSpecialChars(), history(), foldGutter({ openText: '▾', closedText: '▸' }), drawSelection(), dropCursor(),
      EditorState.allowMultipleSelections.of(true), indentOnInput(), bracketMatching(), closeBrackets(), rectangularSelection(), highlightActiveLine(), highlightSelectionMatches(),
      words.of(suggestion()), wrapC.of(settings.wrap ? EditorView.lineWrapping : []), tabs.of([indentUnit.of(unit(lang)), EditorState.tabSize.of(settings.tabSize)]), only.of(EditorState.readOnly.of(!!readOnly)), diff.of([]),
      search({ top: true }), MODES[lang](path, cx), sources(lang), colors, theme, marks, painted,
      keymap.of([{ key: 'Tab', run: acceptCompletion }, ...closeBracketsKeymap, ...defaultKeymap, ...searchKeymap, ...historyKeymap, ...foldKeymap, ...completionKeymap, indentWithTab]),
      EditorView.contentAttributes.of({ 'aria-label': label || path, autocapitalize: 'off', autocorrect: 'off', spellcheck: 'false', 'data-gramm': 'false' }),
      EditorView.updateListener.of((u) => { if (u.docChanged && onEdit) onEdit(u); else if (u.selectionSet && onMove) onMove(); }),
    ],
  });
}
export const createEditor = (parent, state) => new EditorView({ parent, state });
export const applySettings = (view, path) => view.dispatch({ effects: [words.reconfigure(suggestion()), wrapC.reconfigure(settings.wrap ? EditorView.lineWrapping : []), tabs.reconfigure([indentUnit.of(unit(langOf(path))), EditorState.tabSize.of(settings.tabSize)])] });
export function mark(view, line, cls, scroll = true) {
  view.dispatch({ effects: setMark.of(line ? { line, cls } : null) });
  if (line && scroll && line <= view.state.doc.lines) view.dispatch({ effects: EditorView.scrollIntoView(view.state.doc.line(line).from, { y: 'center' }) });
}
export function goTo(view, line, focus = true) {
  const l = view.state.doc.line(Math.max(1, Math.min(line, view.state.doc.lines)));
  view.dispatch({ selection: { anchor: l.from }, effects: EditorView.scrollIntoView(l.from, { y: 'center' }) });
  if (focus) view.focus();
}
/** Replaces the text but keeps the undo history and roughly the cursor. */
export function setText(view, text) {
  if (view.state.doc.toString() === text) return;
  const pos = Math.min(view.state.selection.main.head, text.length);
  view.dispatch({ changes: { from: 0, to: view.state.doc.length, insert: text }, selection: { anchor: pos } });
}
export function diffView(parent, now, then, path) {

  return new EditorView({ parent, state: EditorState.create({ doc: then, extensions: [lineNumbers(), EditorView.lineWrapping, EditorState.readOnly.of(true), MODES[langOf(path)](path), colors, theme, unifiedMergeView({ original: now, mergeControls: false, collapseUnchanged: { margin: 2, minSize: 4 } })] }) });
}
const PAIRS = { '(': ')', '[': ']', '{': '}', '"': '"', "'": "'", '`': '`' };
export function keyTap(view, k) {
  const s = view.state; const r = s.selection.main;
  const move = (d) => view.dispatch({ selection: { anchor: Math.max(0, Math.min(s.doc.length, r.head + d)) }, scrollIntoView: true });
  if (k === 'Tab') { if (!acceptCompletion(view)) { if (r.empty) view.dispatch(s.replaceSelection(s.facet(indentUnit)), { scrollIntoView: true }); else indentMore(view); } } else if (k === 'Untab') indentLess(view);
  else if (k === 'Left') move(-1); else if (k === 'Right') move(1);
  else if (k === 'Up' || k === 'Down') { const n = view.moveVertically(r, k === 'Down'); view.dispatch({ selection: { anchor: n.head }, scrollIntoView: true }); } else if (k === 'Undo') undo(view); else if (k === 'Redo') redo(view);
  else if (k === 'Comment') toggleComment(view); else if (k === 'Suggest') startCompletion(view);
  else if (PAIRS[k] && (k.length === 1)) { const sel = s.sliceDoc(r.from, r.to); view.dispatch({ changes: { from: r.from, to: r.to, insert: k + sel + PAIRS[k] }, selection: { anchor: r.from + 1, head: r.from + 1 + sel.length }, userEvent: 'input.type', scrollIntoView: true }); } else view.dispatch(s.replaceSelection(k), { userEvent: 'input.type', scrollIntoView: true });
  view.focus();
}
export { openSearchPanel, closeSearchPanel, searchPanelOpen, undo, redo };
