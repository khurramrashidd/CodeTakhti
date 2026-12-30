// Suggestions for Go: packages with everything they offer, and the names from your own file.
// Choosing something from a package also adds its import.
import { syntaxTree } from '@codemirror/language';
import { startCompletion } from '@codemirror/autocomplete';

const KEYWORDS = 'break case chan const continue default defer else fallthrough for func go goto if import interface map package range return select struct switch type var nil true false iota'.split(' ');
const TYPES = 'any bool byte comparable complex128 error float32 float64 int int8 int16 int32 int64 rune string uint uint8 uint16 uint32 uint64 uintptr'.split(' ');
const BUILTIN = { append: '(list []T, more ...T) []T', cap: '(v) int', clear: '(m)', close: '(c chan T)', copy: '(to, from []T) int', delete: '(m map[K]V, key K)', len: '(v) int', make: '(T, size ...int) T', max: '(x, y ...) T', min: '(x, y ...) T', new: '(T) *T', panic: '(v any)', print: '(args ...)', println: '(args ...)', recover: '() any' };
let library = null; let asked = null; // package path: { name, items }, and the members of all types
function load() {
  asked ||= fetch('/go/names.txt').then((r) => r.text()).then((s) => {
    const paths = new Map(); const members = new Map(); let here = null;
    for (const l of s.split('\n')) { const [k, n, ...rest] = l.split(' '); const d = rest.join(' '); if (k === 'P') { here = { name: n, items: [] }; paths.set(d, here); } else if (k === 'f' || k === 'm') { if (!members.has(n)) members.set(n, { label: n, detail: d, type: k === 'm' ? 'method' : 'property', call: k === 'm' }); } else if (n) here.items.push({ label: n, detail: d, type: { F: 'function', C: 'constant', V: 'variable', T: 'type' }[k], call: k === 'F' }); }
    library = { paths, members: [...members.values()] };
  }).catch(() => { asked = null; });
  return asked;
}
/** Where a missing import goes, or null when it is there. */
export function importChange(doc, path) {
  const list = /^import\s*\(([^)]*)\)/m.exec(doc); const single = /^import\s+(?:\w+\s+)?"([^"]+)".*$/m.exec(doc); if (new RegExp(`^(?:import\\s+|\\s+)(?:[\\w.]+\\s+)?"${path.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}"`, 'm').test(doc)) return null;
  if (list) return { from: list.index + list[0].indexOf('(') + 1, insert: `\n\t"${path}"` }; if (single) return { from: single.index, to: single.index + single[0].length, insert: `import (\n\t${single[0].replace(/^import\s+/, '')}\n\t"${path}"\n)` }; const pkg = /^package\s+\w+.*$/m.exec(doc); return pkg ? { from: pkg.index + pkg[0].length, insert: `\n\nimport "${path}"` } : null;
}
const put = (name, { call, empty, path, dot }) => (view, c, from, to) => {
  const doc = view.state.doc.toString(); const next = view.state.sliceDoc(to, to + 1); const text = name + (dot ? (next === '.' ? '' : '.') : call && next !== '(' ? '()' : ''); const add = path ? importChange(doc, path) : null; const shift = add ? add.insert.length - ((add.to || add.from) - add.from) : 0;
  view.dispatch({ changes: add ? [add, { from, to, insert: text }] : { from, to, insert: text }, selection: { anchor: from + shift + text.length - (call && next !== '(' && !empty ? 1 : 0) }, userEvent: 'input.complete', scrollIntoView: true }); if (dot) startCompletion(view);
};
const option = (x, path) => ({ label: x.label, detail: x.detail && x.type !== 'type' ? x.detail.slice(0, 90) : undefined, type: x.type, boost: x.boost, apply: x.call ? put(x.label, { call: true, empty: /^\(\)/.test(x.detail), path }) : path ? put(x.label, { path }) : undefined });
/** Fields, methods, functions and types that the file declares. */
function own(doc) {
  const members = new Map(); const top = [];
  for (const m of doc.matchAll(/^func\s+(\(([^)]*)\)\s*)?(\w+)\s*(\[[^\]]*\])?(\([^\n]*?)\s*\{?\s*$/gm)) if (m[1]) members.set(m[3], { label: m[3], detail: m[5], type: 'method', call: true, boost: 40 }); else if (m[3] !== 'main' && m[3] !== 'init') top.push({ label: m[3], detail: m[5], type: 'function', call: true, boost: 30 });
  for (const m of doc.matchAll(/^type\s+(\w+)\b/gm)) top.push({ label: m[1], type: 'type', boost: 30 }); for (const m of doc.matchAll(/\bstruct\s*\{([^}]*)\}/g)) for (const l of m[1].split('\n')) { const f = /^\s*((?:\w+\s*,\s*)*\w+)\s+([^`/]+)/.exec(l); if (f) for (const n of f[1].split(',')) members.set(n.trim(), { label: n.trim(), detail: f[2].trim(), type: 'property', boost: 45 }); }
  return { members: [...members.values()], top };
}
export async function goWords(c) {
  const node = syntaxTree(c.state).resolveInner(c.pos, -1).name; if (/Comment|String|Rune/.test(node)) return null; if (!library) await load(); const doc = c.state.doc.toString(); const lib = library || { paths: new Map(), members: [] };
  const m = c.matchBefore(/\b\w+\.\w*/); if (m || c.matchBefore(/[)\]]\.\w*/)) {
    const x = m || c.matchBefore(/[)\]]\.\w*/); const from = x.from + x.text.indexOf('.') + 1; const name = x.text.slice(0, x.text.indexOf('.')); let path = null;
    for (const i of doc.matchAll(/^(?:import\s+|\s+)(?:(\w+)\s+)?"([^"]+)"/gm)) if (i[1] === name || (!i[1] && (lib.paths.get(i[2]) || {}).name === name)) path = i[2]; const known = path && lib.paths.has(path); const declared = new RegExp(`\\b${name}\\b\\s*(?::=|,[^\\n;]*:=)|\\b(?:var|const)\\s+${name}\\b|[(,]\\s*${name}\\s+[\\w*\\[]`).test(doc);
    if (!known && !declared) for (const [p, v] of lib.paths) if (v.name === name) { path = p; break; } if (path && lib.paths.has(path)) return { from, validFor: /^\w*$/, options: lib.paths.get(path).items.map((i) => option(i, path)) }; if (/^\d+$/.test(name)) return null;
    const mine = own(doc).members; const seen = new Set(mine.map((i) => i.label)); return { from, validFor: /^\w*$/, options: [...mine, ...lib.members.filter((i) => !seen.has(i.label))].map((i) => option(i)) };
  }
  const w = c.matchBefore(/[a-zA-Z_]\w*/); if (!w || (w.text.length < 2 && !c.explicit)) return null; const packs = new Map(); for (const [p, v] of lib.paths) if (!packs.has(v.name)) packs.set(v.name, { label: v.name, detail: p === v.name ? 'package' : p, type: 'namespace', boost: 15, apply: put(v.name, { dot: true, path: p }) });
  return { from: w.from, validFor: /^\w*$/, options: [...own(doc).top.map((i) => option(i)), ...KEYWORDS.map((label) => ({ label, type: 'keyword', boost: 10 })), ...TYPES.map((label) => ({ label, type: 'type', boost: 5 })), ...Object.entries(BUILTIN).map(([label, detail]) => option({ label, detail, type: 'function', call: true, boost: 12 })), ...packs.values()] };
}
/** After "." the list opens by itself. */
export const opensGo = (u) => { if (u.docChanged && u.transactions.some((t) => t.isUserEvent('input.type')) && /[\w)\]]\.$/.test(u.state.sliceDoc(Math.max(0, u.state.selection.main.head - 2), u.state.selection.main.head))) setTimeout(() => u.view.dom.isConnected && startCompletion(u.view), 0); };
