// Suggestions for PHP: its functions with their inputs, and the names from your own file.
import { syntaxTree } from '@codemirror/language';
import { startCompletion } from '@codemirror/autocomplete';
import { FUNCS, METHODS, CLASSES } from './content/php-names.js';

const SUPER = ['_GET', '_POST', '_SERVER', '_SESSION', '_COOKIE', '_FILES', '_REQUEST', '_ENV', 'GLOBALS'];
const WORDS = 'echo print if else elseif while do for foreach as switch case default break continue function fn return match class interface trait enum extends implements abstract final readonly public private protected static const new clone instanceof try catch finally throw use namespace require require_once include include_once isset unset empty array list int float string bool void null true false mixed iterable object self parent yield declare strict_types and or global'.split(' ');
/** Puts a call with its brackets, unless they are there already. */
const call = (name, inputs) => (view, c, from, to) => {
  const next = view.state.sliceDoc(to, to + 1) === '('; const at = from + name.length + (next ? 0 : inputs ? 1 : 2);
  view.dispatch({ changes: { from, to, insert: next ? name : name + '()' }, selection: { anchor: at }, userEvent: 'input.complete', scrollIntoView: true });
};
const lines = (s, type) => s.split('\n').map((l) => { const m = /^(->|::)?(\w+)\((.*)\)(?::(.*))?$/.exec(l); return { label: (m[1] === '::' ? '::' : '') + m[2], name: m[2], detail: `(${m[3]})`, info: m[4] ? `gives ${m[4]}` : undefined, type, apply: call(m[2], m[3]), static: m[1] === '::' }; });
let funcs; let methods; let classes;
const uniq = (list) => [...new Set(list)];
const own = (doc) => ({
  funcs: [...doc.matchAll(/^[ \t]*function\s+&?(\w+)\s*\(([^)]*)\)/gm)].map((m) => ({ label: m[1], detail: `(${m[2].replace(/\s+/g, ' ').replace(/\$/g, '')})`, type: 'function', boost: 30, apply: call(m[1], m[2].trim()) })),
  classes: uniq([...doc.matchAll(/\b(?:class|interface|trait|enum)\s+([A-Z]\w*)/g)].map((m) => m[1])),
  members: [...new Map([...doc.matchAll(/(?:public|private|protected)(?:\s+(?:static|readonly|final|abstract))*\s+(?:(function)\s+&?(\w+)\s*\(([^)]*)|(?:\??[\w\\|]+\s+)?\$(\w+))|\$this->(\w+)/g)].map((m) => { const n = m[2] || m[4] || m[5]; return [n, { label: n, detail: m[1] ? `(${m[3].replace(/\s+/g, ' ').replace(/\$/g, '')})` : '', type: m[1] ? 'method' : 'property', boost: 40, apply: m[1] ? call(n, m[3].trim()) : undefined }]; }).filter(([n]) => n && !n.startsWith('__'))).values()],
});
export function phpWords(c) {
  const node = syntaxTree(c.state).resolveInner(c.pos, -1).name; if (/Comment/.test(node)) return null; const text = /^(String|EscapeSequence|Heredoc|Interpolation)$/.test(node); const doc = c.state.doc.toString();
  const v = c.matchBefore(/\$\w*/); if (v) return { from: v.from, validFor: /^\$\w*$/, options: [...uniq([...(doc.slice(0, v.from) + ' ' + doc.slice(c.pos)).matchAll(/\$([a-zA-Z_]\w*)/g)].map((m) => m[1])).filter((n) => !SUPER.includes(n)).map((n) => ({ label: '$' + n, type: 'variable', boost: 20 })), ...(text ? [] : SUPER).map((n) => ({ label: '$' + n, type: 'variable' }))] };
  if (text) return null; const o = own(doc);
  const m = c.matchBefore(/(->|::)\w*/); if (m) { methods ||= lines(METHODS, 'method'); const st = m.text[0] === ':'; return { from: m.from + 2, validFor: /^\w*$/, options: [...o.members, ...(st ? [{ label: 'class', type: 'keyword' }] : []), ...methods.filter((x) => x.static === st).map((x) => ({ ...x, label: x.name }))] }; }
  const w = c.matchBefore(/[a-zA-Z_]\w*/); if (!w || (w.text.length < 2 && !c.explicit)) return null; if (/[$\w\\]/.test(c.state.sliceDoc(Math.max(0, w.from - 1), w.from))) return null;
  funcs ||= lines(FUNCS, 'function'); classes ||= CLASSES.split(' ').map((label) => ({ label, type: 'class' })); const words = WORDS.map((label) => ({ label, type: 'keyword', boost: 10 }));
  return { from: w.from, validFor: /^\w*$/, options: [...o.funcs, ...o.classes.map((label) => ({ label, type: 'class', boost: 30 })), ...words, ...funcs, ...classes] };
}
/** After "->" or "$" the list opens by itself. */
export const opensList = (u) => { if (u.docChanged && u.transactions.some((t) => t.isUserEvent('input.type')) && /(->|::|\$)$/.test(u.state.sliceDoc(Math.max(0, u.state.selection.main.head - 2), u.state.selection.main.head))) setTimeout(() => u.view.dom.isConnected && startCompletion(u.view), 0); };
