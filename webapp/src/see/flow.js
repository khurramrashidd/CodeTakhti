// Flowcharts, drawn from the syntax tree that the editor has anyway.
import { s, sheet, text, cut, wide } from './draw.js';
import { parserOf } from '../editor.js';

const kids = (n) => { const out = []; for (let c = n.firstChild; c; c = c.nextSibling) out.push(c); return out; };
const BODY = /^(Body|CompoundStatement|Block|ConstructorBody|MatchBody|StatementBlock)$/;
const ASK = /^(ParenthesizedExpression|ConditionClause)$/;
const IO = { py: /^(print|input|\w+\s*=\s*(int|float|str)?\(?input)\s*\(/, c: /^(printf|scanf|puts|gets|fgets|getchar|putchar)\s*\(/, cpp: /^((std::)?(cout|cin|cerr)\b|printf|scanf|getline)/, java: /^(System\.out\.|.*\b(sc|scanner|in|input)\.next\w*\()/i, js: /^(console\.|alert\(|.*prompt\()/, ts: /^(console\.|alert\(|.*prompt\()/, go: /^(fmt\.|.*fmt\.Scan)/, php: /^(echo|print|printf|.*readline)\b/ };

/** All functions of a file: [{ name, line, items }]. The program itself comes first. */
export function functions(code, lang) {
  const tree = parserOf(lang).parse(code); const line = (n) => code.slice(0, n.from).split('\n').length; const src = (n) => code.slice(n.from, n.to); const flat = (x) => x.replace(/\s+/g, ' ').trim();
  const cond = (n) => { const x = flat(src(n)); return ASK.test(n.name) && x[0] === '(' && x.endsWith(')') ? x.slice(1, -1).trim() : x; };
  const list = (n) => (!n ? [] : BODY.test(n.name) ? kids(n).filter((c) => !/^[^A-Za-z]/.test(c.name)).flatMap(one) : one(n));
  const simple = (n) => { const x = flat(src(n)).replace(/;$/, ''); if (!x || (lang === 'py' && n.name === 'ExpressionStatement' && /^[rRuU]?["']/.test(x))) return []; return [{ k: (IO[lang] || IO.js).test(x) ? 'io' : 'do', text: x, line: line(n) }]; };
  function one(n) {
    const c = kids(n); const real = c.filter((x) => !/^(LineComment|BlockComment|Comment)$/.test(x.name));
    switch (n.name) {
      case 'Comment': case 'LineComment': case 'BlockComment': case ';': case 'PassStatement': case 'EmptyStatement': case 'FunctionDefinition': case 'FunctionDeclaration': case 'ClassDefinition': case 'ClassDeclaration': case 'ClassSpecifier': case 'StructSpecifier': case 'PreprocDirective': case 'ImportStatement': case 'DecoratedStatement': case 'MethodDeclaration': case 'TemplateDeclaration': case 'UsingDeclaration': case 'ImportDeclaration': case 'PackageDeclaration': case 'TypeDefinition': return [];
      case 'StatementGroup': return real.filter((x) => x.name !== ';').flatMap(one);
      case 'Body': case 'CompoundStatement': case 'Block': return list(n);
      case 'IfStatement': {
        if (lang === 'py') { const parts = []; let q = null; for (const x of real) { if (/^(if|elif|else)$/.test(x.name)) q = { word: x.name }; else if (x.name === 'Body') { q.body = list(x); parts.push(q); } else if (q && !q.cond && x.name !== ':') q.cond = cond(x); } const build = (i) => (i >= parts.length ? [] : parts[i].word === 'else' ? parts[i].body : [{ k: 'if', cond: parts[i].cond, yes: parts[i].body, no: build(i + 1), line: line(n) }]); return build(0); }
        const at = real.findIndex((x) => x.name === 'else'); const body = (at < 0 ? real : real.slice(0, at)).slice(-1)[0]; const before = real.slice(1, real.indexOf(body)); return [{ k: 'if', cond: before.map(cond).filter((x) => x && x !== ';').join('; ') || '?', yes: list(body), no: at < 0 ? [] : list(real[at + 1]), line: line(n) }];
      }
      case 'WhileStatement': { const b = real.filter((x) => x.name !== 'while'); const body = lang === 'py' ? b.find((x) => x.name === 'Body') : b[b.length - 1]; return [{ k: 'loop', cond: cond(b[0]), body: body === b[0] ? [] : list(body), line: line(n) }]; }
      case 'DoStatement': { const at = real.findIndex((x) => x.name === 'while'); return [{ k: 'until', cond: cond(real[at + 1]), body: list(real[1]), line: line(n) }]; }
      case 'EnhancedForStatement': case 'ForStatement': {
        const body = lang === 'py' ? real.find((x) => x.name === 'Body') : real[real.length - 1]; let head = flat(code.slice(n.from, body.from)).replace(/^for\s*(await\s*)?/, '').replace(/:$/, '').trim(); if (/^\(.*\)$/.test(head)) head = head.slice(1, -1).trim(); const three = lang === 'py' ? [] : split(head);
        if (three.length === 3) return [...(three[0] ? [{ k: 'do', text: three[0], line: line(n) }] : []), { k: 'loop', cond: three[1] || 'always', body: [...list(body), ...(three[2] ? [{ k: 'do', text: three[2], line: line(n) }] : [])], line: line(n) }];
        if (lang === 'go' && !/\brange\b/.test(head)) return [{ k: 'loop', cond: head || 'always', body: list(body), line: line(n) }];
        return [{ k: 'loop', cond: `next ${head.replace(/^(const|let|var|auto|final)\s+/, '')} ?`, body: list(body), line: line(n) }];
      }
      case 'ForRangeLoop': case 'RangeForStatement': { const body = real[real.length - 1]; return [{ k: 'loop', cond: `next ${flat(code.slice(n.from, body.from)).replace(/^for\s*\(?/, '').replace(/\)$/, '')} ?`, body: list(body), line: line(n) }]; }
      case 'SwitchStatement': case 'SwitchExpression': case 'MatchStatement': {
        const at = real.find((x) => /^(switch|match)$/.test(x.name)); const q = real[real.indexOf(at) + 1]; const block = real[real.length - 1]; const cases = []; const put = (label) => cases.push({ label, body: [], open: false }); const last = () => cases[cases.length - 1];
        for (const x of kids(block)) { if (x.name === 'CaseStatement' || x.name === 'MatchClause' || x.name === 'ExpressionCase' || x.name === 'Case' || x.name === 'DefaultCase') { const colon = code.slice(x.from, x.to).search(/:(?!:)/); put(flat(code.slice(x.from, x.from + Math.max(0, colon))).replace(/^case\s+/, '')); for (const y of kids(x)) if (y.from > x.from + colon) last().body.push(...one(y)); } else if (x.name === 'SwitchLabel' || x.name === 'CaseLabel' || x.name === 'DefaultLabel') put(flat(src(x)).replace(/^case\s+/, '').replace(/[:]$/, '')); else if (cases.length && /^[A-Z]/.test(x.name) && !/Comment/.test(x.name)) last().body.push(...one(x)); }
        for (const x of cases) { const b = x.body[x.body.length - 1]; if (b && b.k === 'break') x.body.pop(); } return [{ k: 'switch', cond: cond(q), cases, line: line(n) }];
      }
      case 'TryStatement': {
        const out = []; let word = 'try'; let name = '';
        for (const x of real) { if (x.name === 'CatchClause') { const c2 = kids(x); out.push({ k: 'if', cond: `error: ${flat(code.slice(x.from + 5, c2[c2.length - 1].from)).replace(/^\(|\)$/g, '')} ?`, yes: list(c2[c2.length - 1]), no: [], line: line(x) }); } else if (x.name === 'FinallyClause') out.push(...list(kids(x).slice(-1)[0])); else if (/^(except|finally|else|catch)$/.test(x.name)) { word = x.name; name = ''; } else if (BODY.test(x.name)) { const b = list(x); if (word === 'try' || word === 'finally' || word === 'else') out.push(...b); else out.push({ k: 'if', cond: `error${name ? ': ' + name : ''} ?`, yes: b, no: [], line: line(x) }); } else if (word === 'except' && /^[A-Z]/.test(x.name)) name = name ? name : flat(src(x)); }
        return out;
      }
      case 'WithStatement': { const b = real.find((x) => x.name === 'Body'); return [{ k: 'do', text: flat(code.slice(n.from, b.from)).replace(/:$/, ''), line: line(n) }, ...list(b)]; }
      case 'ReturnStatement': case 'ThrowStatement': case 'RaiseStatement': return [{ k: 'return', text: flat(src(n)).replace(/;$/, ''), line: line(n) }];
      case 'BreakStatement': return [{ k: 'break', text: 'break', line: line(n) }]; case 'ContinueStatement': return [{ k: 'break', text: 'continue', line: line(n) }];
      case 'LabeledStatement': return real.slice(1).flatMap(one);
      default: return simple(n);
    }
  }
  const out = []; const top = kids(tree.topNode); const main = [];
  const walk = (n, cls) => {
    if (/^(FunctionDefinition|FunctionDeclaration|MethodDeclaration|ConstructorDeclaration|FunctionDecl|MethodDecl)$/.test(n.name)) {
      const c = kids(n); const body = [...c].reverse().find((x) => BODY.test(x.name)); const dec = c.find((x) => /Declarator$/.test(x.name)) || n; const find = (x) => { if (/^(VariableName|Identifier|Definition|VariableDefinition|FieldIdentifier|DefName|FieldName|Name|PropertyDefinition|DestructorName|ScopedIdentifier)$/.test(x.name)) return x; for (const y of kids(x)) { if (BODY.test(y.name) || /Param|Modifiers|Type/.test(y.name)) continue; const r = find(y); if (r) return r; } return null; };
      if (body) { const id = find(dec); out.push({ name: (cls && !/^ConstructorDecl/.test(n.name) ? cls + '.' : '') + (id ? src(id) : 'function'), line: line(n), items: list(body) }); for (const x of kids(body)) walk(x, ''); } return;
    }
    const name = /^(ClassDefinition|ClassDeclaration|ClassSpecifier|StructSpecifier|EnumDeclaration|InterfaceDeclaration|RecordDeclaration)$/.test(n.name) ? kids(n).find((x) => /^(VariableName|Definition|VariableDefinition|TypeIdentifier|ClassName)$/.test(x.name)) : null; for (const x of kids(n)) if (/^[A-Z]/.test(x.name)) walk(x, name ? src(name) : cls);
  };
  for (const n of top) { walk(n, ''); if (['py', 'js', 'ts', 'php'].includes(lang) && !/^(ImportStatement|ImportDeclaration|ExportDeclaration)$/.test(n.name)) main.push(...one(n)); }
  if (main.length) out.unshift({ name: 'program', line: 1, items: main }); return out.filter((f) => f.items.length);
}
/** The three parts of for (a; b; c), without mistaking a sign inside of quotes. */
function split(x) { const out = ['']; let q = ''; let d = 0; for (const c of x) { if (q) { if (c === q) q = ''; } else if (/["'`]/.test(c)) q = c; else if (/[([{]/.test(c)) d++; else if (/[)\]}]/.test(c)) d--; if (c === ';' && !q && !d) out.push(''); else out[out.length - 1] += c; } return out.map((v) => v.trim()); }

// ---- layout: every part knows how far it reaches to the left and right of the middle line ----
const GAP = 24; const LINE = 17;
function wrap(x, n, max = 3) { const out = []; let rest = x; while (rest.length > n && out.length < max - 1) { let i = rest.lastIndexOf(' ', n); if (i < n * 0.5) i = n; out.push(rest.slice(0, i)); rest = rest.slice(i).trim(); } out.push(cut(rest, n)); return out; }
function merge(items) { const out = []; for (const x of items) { const l = out[out.length - 1]; if (x.k === 'do' && l && l.k === 'do' && l.lines.length < 4) l.lines.push(...wrap(x.text, 34, 2)); else out.push(x.k === 'do' || x.k === 'io' || x.k === 'return' || x.k === 'break' ? { ...x, lines: wrap(x.text, 34) } : x); } return out; }
function seq(items) { const parts = merge(items).map(part); return { l: Math.max(0, ...parts.map((p) => p.l)), r: Math.max(0, ...parts.map((p) => p.r)), h: parts.reduce((a, p) => a + p.h, 0), draw(o, x, y) { let on = true; for (const p of parts) { on = p.draw(o, x, y); y += p.h; if (!on) break; } return on; } }; }
const down = (o, x, y1, y2, tip = true) => { if (y2 > y1) o.push(s('path', { d: `M${x} ${y1}V${y2}`, class: 'da', 'marker-end': tip ? 'url(#ct-tip)' : null })); };
const bend = (o, d, tip) => o.push(s('path', { d, class: 'da', 'marker-end': tip ? 'url(#ct-tip)' : null }));
function ask(cond) { const lines = wrap(cond, 24); const w = Math.max(90, Math.max(...lines.map(wide)) * 1.35 + 44); const h = 36 + lines.length * LINE; return { w, h, draw(o, x, y, line) { o.push(s('path', { d: `M${x} ${y}L${x + w / 2} ${y + h / 2}L${x} ${y + h}L${x - w / 2} ${y + h / 2}z`, class: 'db now', 'data-line': line }), lines.map((t, i) => text(x, y + h / 2 + 4 + (i - (lines.length - 1) / 2) * LINE, t, 'mid'))); } }; }
function part(x) {
  if (x.lines) {
    const w = Math.max(56, Math.max(...x.lines.map(wide)) + 28); const h = x.lines.length * LINE + 14; const round = x.k === 'return' || x.k === 'break';
    return { l: w / 2, r: w / 2, h: h + GAP, draw(o, cx, y) { down(o, cx, y, y + GAP); const a = cx - w / 2; const t = y + GAP; o.push(x.k === 'io' ? s('path', { d: `M${a + 9} ${t}H${a + w + 3}L${a + w - 9} ${t + h}H${a - 3}z`, class: 'db ready', 'data-line': x.line }) : s('rect', { x: a, y: t, width: w, height: h, rx: round ? h / 2 : 3, class: 'db ' + (round ? 'fn' : 'node'), 'data-line': x.line }), x.lines.map((v, i) => text(cx, t + 18 + i * LINE, v, 'mid'))); return !round; } };
  }
  const q = ask(x.cond); const half = q.w / 2;
  if (x.k === 'if') {
    const a = seq(x.yes); const b = seq(x.no); const none = !x.no.length; const ya = Math.max(a.r + 16, half + 14); const nb = Math.max(b.l + 16, half + 14); const body = Math.max(a.h, b.h) + 18;
    return { l: ya + Math.max(a.l, 6), r: nb + Math.max(b.r, 6), h: GAP + q.h + body + 12, draw(o, cx, y) { down(o, cx, y, y + GAP); const t = y + GAP; q.draw(o, cx, t, x.line); const m = t + q.h / 2; const start = t + q.h - 8; const end = y + this.h; bend(o, `M${cx - half} ${m}H${cx - ya}V${start}`); bend(o, `M${cx + half} ${m}H${cx + nb}V${start}`); o.push(text(cx - half - 4, m - 6, 'yes', 'end dim'), text(cx + half + 4, m - 6, 'no', 'dim')); const l = x.yes.length ? a.draw(o, cx - ya, start) : true; const r = none ? true : b.draw(o, cx + nb, start); if (l) bend(o, `M${cx - ya} ${start + a.h}V${end - 6}H${cx}V${end}`); if (r) bend(o, `M${cx + nb} ${start + b.h}V${end - 6}H${cx}V${end}`); return l || r; } };
  }
  if (x.k === 'loop') {
    const b = seq(x.body); const left = Math.max(b.l, half) + 20; const right = Math.max(b.r, half) + 20;
    return { l: left, r: right, h: GAP + q.h + b.h + 34, draw(o, cx, y) { down(o, cx, y, y + GAP); const t = y + GAP; q.draw(o, cx, t, x.line); const m = t + q.h / 2; const start = t + q.h; o.push(text(cx + 6, start + 13, 'yes', 'dim'), text(cx + half + 4, m - 6, 'no', 'dim')); const on = x.body.length ? b.draw(o, cx, start) : true; const end = start + b.h + 14; if (on) bend(o, `M${cx} ${start + b.h}V${end}H${cx - left + 6}V${m}H${cx - half - 1}`, true); bend(o, `M${cx + half} ${m}H${cx + right - 6}V${end + 12}H${cx}V${y + this.h}`); return true; } };
  }
  if (x.k === 'until') {
    const b = seq(x.body); const left = Math.max(b.l, half) + 20; return { l: left, r: Math.max(b.r, half) + 8, h: 14 + b.h + GAP + q.h + 16, draw(o, cx, y) { const t = y + 14; down(o, cx, y, t, false); b.draw(o, cx, t); const d = t + b.h; down(o, cx, d, d + GAP); q.draw(o, cx, d + GAP, x.line); const m = d + GAP + q.h / 2; bend(o, `M${cx - half} ${m}H${cx - left + 6}V${t}H${cx - 1}`, true); o.push(text(cx - half - 4, m - 6, 'yes', 'end dim'), text(cx + 6, d + GAP + q.h + 12, 'no', 'dim')); down(o, cx, d + GAP + q.h, y + this.h, false); return true; } };
  }
  const cs = x.cases.map((c) => ({ ...c, b: seq(c.body), lw: wide(cut(c.label, 16)) / 2 + 10 })); const wd = cs.map((c) => ({ l: Math.max(c.b.l, c.lw) + 10, r: Math.max(c.b.r, c.lw) + 10 })); const total = Math.max(q.w, wd.reduce((a, c) => a + c.l + c.r, 0)); const tall = Math.max(0, ...cs.map((c) => c.b.h)) + 24;
  return { l: total / 2, r: total / 2, h: GAP + q.h + 22 + tall + 20, draw(o, cx, y) { down(o, cx, y, y + GAP); const t = y + GAP; q.draw(o, cx, t, x.line); const bar = t + q.h + 12; const end = y + this.h; down(o, cx, t + q.h, bar, false); let at = cx - total / 2; const xs = []; cs.forEach((c, i) => { const m = at + wd[i].l; xs.push(m); at += wd[i].l + wd[i].r; o.push(text(m, bar + 16, cut(c.label, 16), 'mid key')); const on = c.body.length ? c.b.draw(o, m, bar + 22) : true; if (on) down(o, m, bar + 22 + (c.body.length ? c.b.h : 0), end - 8, false); }); if (xs.length) { bend(o, `M${Math.min(cx, xs[0])} ${bar}H${Math.max(cx, xs[xs.length - 1])}`); bend(o, `M${Math.min(cx, xs[0])} ${end - 8}H${Math.max(cx, xs[xs.length - 1])}`); } down(o, cx, end - 8, end, false); return true; } };
}
export function flowchart(fn, onPick) {
  const b = seq(fn.items); const name = cut(fn.name === 'program' ? 'Start' : fn.name, 30); const w0 = Math.max(80, wide(name) + 40); const l = Math.max(b.l, w0 / 2) + 14; const r = Math.max(b.r, w0 / 2) + 14; const o = [];
  o.push(s('rect', { x: l - w0 / 2, y: 10, width: w0, height: 32, rx: 16, class: 'db fn' }), text(l, 30, name, 'mid head')); const on = b.draw(o, l, 42); const y = 42 + b.h; if (on) { down(o, l, y, y + GAP); o.push(s('rect', { x: l - 34, y: y + GAP, width: 68, height: 30, rx: 15, class: 'db fn' }), text(l, y + GAP + 19, 'End', 'mid head')); }
  const svg = sheet(l + r, y + (on ? GAP + 42 : 14), `Flowchart of ${fn.name}`, o); if (onPick) for (const e of svg.querySelectorAll('[data-line]')) { e.classList.add('pick'); e.addEventListener('click', () => onPick(+e.dataset.line)); } return svg;
}
