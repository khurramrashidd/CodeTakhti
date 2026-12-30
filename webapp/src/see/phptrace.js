// Puts reports into a copy of PHP files. Everything goes onto the lines that are there, so line numbers stay right.
import { phpLanguage } from '@codemirror/lang-php';

const STATEMENT = /^(Expression|Echo|If|For|Foreach|While|Do|Switch|Return|Break|Continue|Try|Throw|Unset|Global|Goto)Statement$|^(GlobalDeclaration|StaticDeclaration|ReturnStatement)$/; const LOOP = /^(For|Foreach|While|Do)Statement$/; const LIST = /^(Template|Program|Block|ColonBlock|CaseStatement|DefaultStatement|NamespaceDefinition)$/; const BODY = /^(If|For|Foreach|While|Do)Statement$/;
const parse = (code) => phpLanguage.parser.parse(code); const kids = (n) => { const out = []; for (let c = n.firstChild; c; c = c.nextSibling) out.push(c); return out; };
/** Before a statement that prints with <?= ... ?>. */
const short = (code, at) => /<\?=\s*$/.test(code.slice(Math.max(0, at - 40), at));
const apply = (code, edits) => { let out = ''; let last = 0; for (const [at, , text] of edits.map((e, i) => [e[0], i, e[1]]).sort((a, b) => a[0] - b[0] || a[1] - b[1])) { out += code.slice(last, at) + text; last = at; } return out + code.slice(last); };
const lines = (code) => { const starts = [0]; for (let i = 0; i < code.length; i++) if (code[i] === '\n') starts.push(i + 1); return (at) => { let a = 0; let b = starts.length - 1; while (a < b) { const m = (a + b + 1) >> 1; if (starts[m] <= at) a = m; else b = m - 1; } return a + 1; }; };

/** Copies of files that report every step. files: [[path, code]]. Gives { files: Map, table: [{ file, line }] }. */
export function recordPhp(files) {
  const table = []; const out = new Map(); for (const [file, code] of files) {
    const edits = []; const line = lines(code); const id = (at) => { table.push({ file, line: line(at) }); return table.length - 1; }; const step = (at) => `\\ct\\at(${id(at)}, \\get_defined_vars()); `; const text = (n) => code.slice(n.from, n.to); const tree = parse(code); let broken = false; tree.iterate({ enter(n) { if (n.type.isError && n.from < n.to) broken = true; } }); if (broken) { out.set(file, code); continue; }
    const go = (n, fn) => {
      const name = n.type.name; const up = n.parent;
      if (STATEMENT.test(name) && n.from < n.to) { if (short(code, n.from)) edits.push([n.from, `\\ct\\at(${id(n.from)}, \\get_defined_vars()), `]); else if (up && LIST.test(up.type.name)) edits.push([n.from, step(n.from)]); else if (up && BODY.test(up.type.name) && !(name === 'IfStatement' && code.slice(0, n.from).match(/else$/))) { edits.push([n.from, `{ ${step(n.from)}`]); edits.push([n.to, ' }']); } }
      if (LOOP.test(name) && name !== 'DoStatement') { const b = kids(n).find((k) => k.type.name === 'Block' || k.type.name === 'ColonBlock'); if (b) edits.push([b.from + 1, ` ${step(n.from)}`]); }
      if (/^(FunctionDefinition|MethodDeclaration|FunctionExpression)$/.test(name)) { const all = kids(n); const b = all.find((k) => k.type.name === 'Block'); if (b) { let label = 'function'; const nm = all.find((k) => k.type.name === 'Name'); if (nm && name !== 'FunctionExpression') label = text(nm); if (name === 'MethodDeclaration') { let c = n.parent; while (c && !/^(Class|Interface|Trait|Enum)Declaration$|^NewExpression$/.test(c.type.name)) c = c.parent; const cn = c && kids(c).find((k) => k.type.name === 'Name'); if (cn) label = `${text(cn)}::${label}`; } edits.push([b.from + 1, ` $__ct = \\ct\\enter('${label.replace(/['\\]/g, '')}', \\get_defined_vars(), isset($this) ? $this : null); `]); const ref = /^function\s*&/.test(code.slice(all.find((k) => k.type.name === 'function').from)); for (const k of all) go(k, { ref }); if (!kids(b).some((k) => STATEMENT.test(k.type.name))) edits.push([b.to - 1, step(b.to - 1)]); return; } }
      if (name === 'ReturnStatement' && fn && !fn.ref) { const e = kids(n).filter((k) => !/^(return|;)$/.test(k.type.name) && !/Comment/.test(k.type.name)); if (e.length) { edits.push([e[0].from, '\\ct\\out(']); edits.push([e[e.length - 1].to, ')']); } }
      if (name === 'ClassDeclaration' || name === 'ArrowFunction' || name === 'AttributeList') { for (const k of kids(n)) if (name === 'ClassDeclaration') go(k, null); return; }
      for (const k of kids(n)) go(k, fn);
    }; go(tree.topNode, null); out.set(file, apply(code, edits));
  } return { files: out, table };
}
/** Copies in which var_dump and print_r also hand their values to the array viewer. */
export function lookPhp(files) {
  const table = []; const out = new Map(); for (const [file, code] of files) { const edits = []; const line = lines(code); parse(code).iterate({ enter(n) { if (n.name !== 'CallExpression') return; const f = n.node.firstChild; const a = n.node.getChild('ArgList'); if (!f || !a || !/^\\?(var_dump|print_r)$/i.test(code.slice(f.from, f.to))) return; const inside = code.slice(a.from + 1, a.to - 1); if (!inside.trim() || /\.\.\.\s*$/.test(inside)) return; table.push({ file, line: line(n.from), args: inside.trim() }); edits.push([f.from, `\\ct\\show(${table.length - 1}, '`]); edits.push([f.to, "', "]); edits.push([a.from + 1, '\u0000']); } }); out.set(file, apply(code, edits).replace(/', \(\u0000/g, "', ").replace(/\\ct\\show\((\d+), '\\?/g, "\\ct\\show($1, '")); } return { files: out, table };
}
/** Copies that leave marks in the page: which place of which file printed what follows. */
export function markPhp(files) {
  const names = []; const out = new Map(); for (const [file, code] of files) {
    const nr = names.push(file) - 1; const edits = []; const mark = (at, t = '') => `\u0001${nr}:${at}${t}\u0002`; const tree = parse(code); const texts = []; tree.iterate({ enter(n) { if (n.name === 'Text' && n.from < n.to) texts.push([n.from, n.to]); else if (n.name === 'EchoStatement') { const e = kids(n.node).find((k) => k.type.name !== 'echo' && !/Comment/.test(k.type.name)); if (e) edits.push([e.from, `"${mark(n.from)}", `]); } else if (n.name === 'ExpressionStatement' && short(code, n.from)) edits.push([n.from, `"${mark(n.from)}", `]); else if (n.name === 'PrintIntrinsic' || n.name === 'PrintExpression') { const e = kids(n.node).find((k) => k.type.name !== 'print'); if (e) edits.push([e.from, `"${mark(n.from)}" . `]); } } });
    if (!tree.topNode.firstChild || !/<\?/.test(code)) texts.splice(0, texts.length, [0, code.length]); for (const [a] of texts) { let at = a; if (a > 0 && code[at] === '\r') at++; if (a > 0 && code[at] === '\n') at++; if (at < code.length) edits.push([at, mark(at, 't')]); } out.set(file, apply(code, edits));
  } return { files: out, names };
}
/** The same for anything that is not a page, byte by byte. */
export function unmarkBytes(b) { let hit = false; for (let i = 0; i < b.length; i++) if (b[i] === 1) { hit = true; break; } if (!hit) return b; const s = new TextDecoder('latin1').decode(b); let last = 0; const parts = []; for (const m of s.matchAll(/\u0001\d+:\d+t?\u0002/g)) { parts.push(b.subarray(last, m.index)); last = m.index + m[0].length; } if (!last) return b; parts.push(b.subarray(last)); const out = new Uint8Array(parts.reduce((n, p) => n + p.length, 0)); let at = 0; for (const p of parts) { out.set(p, at); at += p.length; } return out; }
/** Takes the marks out again. at(place in the page) gives { file, from } or null. */
export function unmark(html, names) {
  let out = ''; let last = 0; const spots = []; for (const m of html.matchAll(/\u0001(\d+):(\d+)(t?)\u0002/g)) { out += html.slice(last, m.index); last = m.index + m[0].length; spots.push([out.length, +m[1], +m[2], !!m[3]]); } out += html.slice(last); return { html: out, at(i) { let a = -1; let lo = 0; let hi = spots.length - 1; while (lo <= hi) { const m = (lo + hi) >> 1; if (spots[m][0] <= i) { a = m; lo = m + 1; } else hi = m - 1; } if (a < 0) return null; return { file: names[spots[a][1]], from: spots[a][2] + (spots[a][3] ? i - spots[a][0] : 0), php: !spots[a][3] }; } };
}
