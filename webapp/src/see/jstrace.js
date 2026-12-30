// Adds a call before every statement of a JavaScript program, so that it can be recorded step by step.
// The calls go to workers/steps.js. No line is added, so all line numbers stay as they are.
import { parseJs } from '../preview.js';

const F = '$ct'; const S = '__ctSteps';
const isFn = (n) => /^(FunctionDeclaration|FunctionExpression|ArrowFunctionExpression)$/.test(n.type);
/** All names that a pattern such as { a, b: [c] } makes. */
function names(p, out = []) { if (!p) return out; if (p.type === 'Identifier') out.push(p.name); else if (p.type === 'ObjectPattern') p.properties.forEach((x) => names(x.type === 'RestElement' ? x.argument : x.value, out)); else if (p.type === 'ArrayPattern') p.elements.forEach((x) => names(x, out)); else if (p.type === 'AssignmentPattern') names(p.left, out); else if (p.type === 'RestElement') names(p.argument, out); return out; }
const children = (n) => { const out = []; for (const k in n) { if (k === 'type' || k === 'start' || k === 'end' || k === 'loc') continue; const v = n[k]; if (Array.isArray(v)) { for (const x of v) if (x && x.type) out.push(x); } else if (v && v.type) out.push(v); } return out; };
/** var goes to the whole function, let, const and class only to their block. */
const hoisted = (n, out = []) => { for (const c of children(n)) { if (c.type === 'VariableDeclaration' && c.kind === 'var') c.declarations.forEach((d) => names(d.id, out)); if (!isFn(c) && c.type !== 'ClassBody') hoisted(c, out); } return out; };
const local = (list) => { const out = []; for (const s of list) { const d = /^Export/.test(s.type) && s.declaration ? s.declaration : s; if (d.type === 'VariableDeclaration' && d.kind !== 'var') d.declarations.forEach((x) => names(x.id, out)); } return out; };
const used = (n, out = new Set()) => { if (n.type === 'Identifier') out.add(n.name); for (const c of children(n)) used(c, out); return out; };

/** options.line(line, col): the line that the person wrote, for compiled TypeScript. hide: names that are not the person's. */
export function instrument(code, { module = false, file = 'main.js', line = (l) => l, hide, system } = {}) {
  let tree; try { tree = parseJs(code, module); } catch (e) { if (module) return { code, error: e }; try { tree = parseJs(code, true); } catch { return { code, error: e }; } }
  const add = []; const put = (at, text, after = 0) => add.push([at, text, after, add.length]); const starts = [0]; for (let i = 0; i < code.length; i++) if (code[i] === '\n') starts.push(i + 1); const lineOf = (i) => { let a = 0; let b = starts.length - 1; while (a < b) { const m = (a + b + 1) >> 1; if (starts[m] <= i) a = m; else b = m - 1; } return line(a + 1, i - starts[a] + 1); };
  const skip = hide || (() => false); const list = (scopes) => [...new Set(scopes.flat())].filter((n) => !skip(n)).slice(0, 40); const thunk = (scopes) => `()=>[${list(scopes).map((n) => `[${JSON.stringify(n)},()=>${n}]`).join(',')}]`; const at = (n, cx) => { const l = lineOf(n.start); return l ? `${S}.at(${cx.f},${l},${thunk(cx.scopes)},${JSON.stringify(file)});` : ''; };
  const quiet = /^(FunctionDeclaration|EmptyStatement|ImportDeclaration|ExportAllDeclaration|ClassDeclaration)$/;
  function block(stmts, cx, extra = []) { // a list of statements with a scope of its own
    const inner = { ...cx, scopes: [...cx.scopes, [...extra, ...local(stmts)]] }; let first = true;
    for (const s of stmts) { if (first && s.type === 'ExpressionStatement' && s.directive) continue; first = false; const loop = /^(For|While|DoWhile|ForIn|ForOf)Statement$/.test(s.type); if (!quiet.test(s.type) && !loop && !(s.type === 'ExportNamedDeclaration' && (!s.declaration || quiet.test(s.declaration.type)))) put(s.start, at(s, inner)); statement(s, inner); } return inner;
  }
  function body(b, cx, before = '') { if (b.type === 'BlockStatement') { if (before) put(b.start + 1, before); block(b.body, cx); } else { put(b.start, '{' + before + (quiet.test(b.type) || /^(For|While|DoWhile|ForIn|ForOf)Statement$/.test(b.type) ? '' : at(b, cx))); statement(b, cx); put(b.end, '}', 1); } }
  function statement(s, cx) {
    switch (s.type) {
      case 'BlockStatement': block(s.body, cx); return;
      case 'IfStatement': expression(s.test, cx); body(s.consequent, cx); if (s.alternate) { if (s.alternate.type === 'IfStatement') { put(s.alternate.start, '{' + at(s.alternate, cx)); statement(s.alternate, cx); put(s.alternate.end, '}', 1); } else body(s.alternate, cx); } return;
      case 'ForStatement': { const c = { ...cx, scopes: [...cx.scopes, s.init && s.init.type === 'VariableDeclaration' ? s.init.declarations.flatMap((d) => names(d.id)) : []] }; if (s.init) expression(s.init, c); const note = at(s, c).replace(/;$/, ''); if (s.test) { put(s.test.start, `(${note},`); expression(s.test, c); put(s.test.end, ')', 1); } if (s.update) expression(s.update, c); body(s.body, c, s.test ? '' : note + ';'); return; }
      case 'WhileStatement': put(s.test.start, `(${at(s, cx).replace(/;$/, '')},`); expression(s.test, cx); put(s.test.end, ')', 1); body(s.body, cx); return;
      case 'DoWhileStatement': body(s.body, cx); put(s.test.start, `(${S}.at(${cx.f},${lineOf(s.test.start)},${thunk(cx.scopes)},${JSON.stringify(file)}),`); expression(s.test, cx); put(s.test.end, ')', 1); return;
      case 'ForInStatement': case 'ForOfStatement': { const c = { ...cx, scopes: [...cx.scopes, s.left.type === 'VariableDeclaration' ? s.left.declarations.flatMap((d) => names(d.id)) : []] }; expression(s.right, cx); body(s.body, c, at(s, c)); return; }
      case 'SwitchStatement': { expression(s.discriminant, cx); const c = { ...cx, scopes: [...cx.scopes, local(s.cases.flatMap((x) => x.consequent))] }; for (const k of s.cases) { if (k.test) expression(k.test, c); for (const x of k.consequent) { if (!quiet.test(x.type) && !/^(For|While|DoWhile|ForIn|ForOf)Statement$/.test(x.type)) put(x.start, at(x, c)); statement(x, c); } } return; }
      case 'TryStatement': block(s.block.body, cx); if (s.handler) block(s.handler.body.body, cx, names(s.handler.param)); if (s.finalizer) block(s.finalizer.body, cx); return;
      case 'LabeledStatement': if (/^(For|While|DoWhile|ForIn|ForOf)Statement$/.test(s.body.type)) statement(s.body, cx); else body(s.body, cx); return;
      case 'ReturnStatement': if (s.argument) { put(s.argument.start, `${S}.ret(${cx.f},${lineOf(s.start)},(`); expression(s.argument, cx); put(s.argument.end, '))', 1); } return;
      case 'FunctionDeclaration': fn(s, cx, s.id ? s.id.name : 'default'); return;
      default: for (const c of children(s)) expression(c, cx);
    }
  }
  function expression(n, cx, name) {
    if (isFn(n)) { fn(n, cx, n.id ? n.id.name : name); return; }
    if (n.type === 'ClassDeclaration' || n.type === 'ClassExpression') { if (n.superClass) expression(n.superClass, cx); const cls = n.id ? n.id.name : 'class'; for (const m of n.body.body) { if (m.computed) expression(m.key, cx); const key = m.key && (m.key.name || m.key.value); if (m.type === 'MethodDefinition') fn(m.value, { ...cx, f: null }, m.kind === 'constructor' ? cls : `${cls}.${key}`); else if (m.type === 'PropertyDefinition' && m.value) { if (isFn(m.value)) fn(m.value, { ...cx, f: null }, `${cls}.${key}`); } } return; }
    if (n.type === 'AwaitExpression' || (n.type === 'YieldExpression' && !n.delegate)) { const kind = n.type === 'AwaitExpression' ? 'await' : 'yield'; put(n.start, `${S}.back(${cx.f},(`); if (n.argument) { put(n.argument.start, `${S}.gone(${cx.f},${lineOf(n.start)},'${kind}',(`); expression(n.argument, cx); put(n.argument.end, '))', 1); } put(n.end, `),'${kind}')`, 1); return; }
    if (n.type === 'VariableDeclarator') { if (n.init) expression(n.init, cx, n.id.type === 'Identifier' ? n.id.name : undefined); if (n.id.type !== 'Identifier') expression(n.id, cx); return; } if (n.type === 'Property' || n.type === 'AssignmentExpression') { const label = n.type === 'Property' ? !n.computed && n.key && (n.key.name || n.key.value) : n.left.name || (n.left.property && n.left.property.name); if (n.type === 'Property') { if (n.computed) expression(n.key, cx); if (n.value) expression(n.value, cx, label || undefined); } else { expression(n.left, cx); expression(n.right, cx, label); } return; }
    if (n.type === 'VariableDeclaration' || n.type === 'ExportNamedDeclaration' || n.type === 'ExportDefaultDeclaration') { const d = n.type === 'VariableDeclaration' ? null : n.declaration; if (d) { if (isFn(d) || /^Class/.test(d.type)) expression(d, cx, 'default'); else if (d.type === 'VariableDeclaration') expression(d, cx); else expression(d, cx); return; } if (n.type === 'VariableDeclaration') { n.declarations.forEach((x) => expression(x, cx)); } return; }
    if (n.type === 'BlockStatement' || /Statement$/.test(n.type)) { statement(n, cx); return; } for (const c of children(n)) expression(c, cx);
  }
  function fn(n, cx, name = 'function') {
    const params = n.params.flatMap((p) => names(p)); n.params.forEach((p) => { if (p.type !== 'Identifier') expression(p, cx); }); const inside = used(n.body); const caught = (cx.fn ? [...(cx.caught || []), ...cx.scopes.flat()] : []).filter((v) => inside.has(v)); const c = { f: F, fn: true, caught, scopes: [caught, [...params, ...hoisted(n.body)]] }; const into = `const ${F}=${S}.in(${JSON.stringify(String(name))},${lineOf(n.start)},${JSON.stringify(file)},${thunk([params])});try{`; const out = `}finally{${S}.out(${F})}`;
    if (n.body.type === 'BlockStatement') { const d = n.body.body.filter((s, i, a) => s.directive && a.slice(0, i).every((x) => x.directive)).pop(); put(d ? d.end : n.body.start + 1, (d ? ';' : '') + into); block(n.body.body, c); put(n.body.end - 1, out, 1); } else { const arrow = code.lastIndexOf('=>', n.body.start) + 2; put(arrow, `{${into}${at(n.body, c)}return ${S}.ret(${F},${lineOf(n.body.start)},(`); expression(n.body, c); put(n.end, `))${out}}`, 1); }
  }
  const sys = system && tree.body[0] && tree.body[0].expression && tree.body[0].expression.arguments && tree.body[0].expression.arguments.find(isFn);
  if (sys) { // System.register([...], function () { var a; function f() {} return { setters, execute: function () { the program } }; })
    const outer = sys.body.body; const cx = { f: '0', scopes: [[...new Set([...hoisted(sys.body), ...local(outer)])]] }; for (const s of outer) { if (quiet.test(s.type)) { if (/^(Function|Class)Declaration$/.test(s.type)) expression(s, cx); } else if (s.type === 'ReturnStatement') { const ex = s.argument.properties.find((p) => (p.key.name || p.key.value) === 'execute'); if (ex) block(ex.value.body.body, cx); } }
  } else block(tree.body, { f: '0', scopes: [hoisted(tree)] });
   add.sort((a, b) => a[0] - b[0] || (a[2] !== b[2] ? b[2] - a[2] : a[3] - b[3])); let out = ''; let last = 0; for (const [i, text] of add) { out += code.slice(last, i) + text; last = i; } return { code: out + code.slice(last) };
}
