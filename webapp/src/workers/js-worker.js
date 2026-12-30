// Runs a single JavaScript file: console, prompt(), timers and require() of project files.
import './newer.js';
import { show as display } from './show.js';
import { runModules } from './modules.js';
import { original } from '../lib/srcmap.js';
import { recorder, Limit } from './steps.js';
const show = (v, d) => display(v, d, undefined, cleanStack);
let sid = ''; let lineNo = 0; let preset = []; let total = 0;
const send = (m) => self.postMessage(m);
const post = self.postMessage.bind(self);

const FILE = 'takhti-file:';
let maps = {}; // compiled TypeScript: where each line came from
const PLACE = new RegExp(FILE + '([^:\\s)]+):(\\d+):(\\d+)', 'g');
const source = (text) => text.replace(PLACE, (m, f, l, c) => { if (!maps[f]) return m; const o = original(maps[f], +l, +c); return `${FILE}${f}:${o.line}:${o.col}`; });
function cleanStack(e) {
  const lines = source(String(e.stack)).split('\n');
  const head = `${e.name}: ${e.message}`;
  const at = lines.filter((l) => l.includes(FILE)).map((l) => '    ' + l.trim().replaceAll(FILE, '').replace(/^at eval \(/, 'at (').replace(/^at (async )?Module\./, 'at $1').replace(/^at (async )?(?:Object\.)?execute \((.*)\)$/, 'at $1$2'));
  return [head, ...at.slice(0, 6)].join('\n');
}
function where(e) {
  const m = source(String(e && e.stack)).match(new RegExp(FILE + '([^:\\s)]+):(\\d+)'));
  return m ? { file: m[1], line: +m[2] } : { file: null, line: null };
}
function format(args) {
  if (typeof args[0] === 'string' && /%[sdifoOj]/.test(args[0])) {
    let i = 1;
    const s = args[0].replace(/%([sdifoOj%])/g, (m, c) => (c === '%' ? '%' : i < args.length ? (c === 'd' || c === 'i' ? parseInt(args[i++], 10) : c === 'f' ? parseFloat(args[i++]) : show(args[i++])) : m));
    return [s, ...args.slice(i).map((x) => show(x))].join(' ');
  }
  return args.map((x) => show(x)).join(' ');
}
let indent = ''; const counts = {}; const timers = {};
function out(kind, text) {
  if (total > 400000) return;
  const line = indent + text.replaceAll('\n', '\n' + indent) + '\n';
  total += line.length; if (self.__ctSteps) self.__ctSteps.print(line);
  send({ type: kind, text: line });
  if (total > 400000) send({ type: 'err', text: '... output cut here: the program printed too much ...\n' });
}
self.console = {
  log: (...a) => out('out', format(a)), info: (...a) => out('out', format(a)), debug: (...a) => out('out', format(a)),
  warn: (...a) => out('warn', format(a)), error: (...a) => out('err', format(a)), dir: (v) => out('out', show(v)),
  table: (d) => {
    if (!d || typeof d !== 'object') return out('out', show(d));
    const rows = Array.isArray(d) ? d.map((x, i) => [i, x]) : Object.entries(d);
    const cols = [...new Set(rows.flatMap(([, x]) => (x && typeof x === 'object' ? Object.keys(x) : ['value'])))];
    const cells = [['#', ...cols], ...rows.map(([i, x]) => [i, ...cols.map((c) => (x && typeof x === 'object' ? (c in x ? show(x[c], 1) : '') : show(x, 1)))])].map((r) => r.map(String));
    const w = cells[0].map((_, i) => Math.max(...cells.map((r) => r[i].length)));
    return out('out', cells.map((r) => r.map((c, i) => c.padEnd(w[i])).join(' | ')).join('\n'));
  },
  group: (...a) => { if (a.length) out('out', format(a)); indent += '  '; }, groupCollapsed: (...a) => self.console.group(...a), groupEnd: () => { indent = indent.slice(2); },
  assert: (ok, ...a) => { if (!ok) out('err', 'Assertion failed' + (a.length ? ': ' + format(a) : '')); },
  count: (k = 'default') => { counts[k] = (counts[k] || 0) + 1; out('out', `${k}: ${counts[k]}`); }, countReset: (k = 'default') => { counts[k] = 0; },
  time: (k = 'default') => { timers[k] = performance.now(); }, timeEnd: (k = 'default') => { out('out', `${k}: ${(performance.now() - (timers[k] || 0)).toFixed(2)} ms`); },
  clear: () => send({ type: 'clear' }), trace: (...a) => out('out', 'Trace: ' + format(a)),
};
self.prompt = (text = '') => {
  if (text) { total += text.length; send({ type: 'out', text: String(text) + ' ' }); }
  if (preset.length) { const l = preset.shift(); send({ type: 'echo', text: l }); return l; }
  if (!sid) return null;
  const n = lineNo++;
  send({ type: 'ask', n });
  for (;;) {
    const x = new XMLHttpRequest();
    x.open('GET', `/__stdin?sid=${sid}&n=${n}&t=${Date.now()}`, false);
    x.send();
    if (x.responseText[0] === 'D') return x.responseText.slice(1);
    if (x.responseText[0] === 'C') return null;
    if (x.responseText[0] !== 'W') throw new Error('Typing input is not available'); // W: still waiting, ask again
  }
};
self.alert = (t = '') => out('out', String(t));
self.confirm = (t = '') => /^(y|yes|ok|true|1)?$/i.test((self.prompt(`${t} (yes/no)`) || 'no').trim());

// The program is over when no timers or requests are left.
let pending = 0; let finished = null; let idle;
const settle = () => { clearT(idle); if (!pending && finished) idle = setT(() => { if (!pending && finished) { const f = finished; finished = null; f(); } }, 0); };
const setT = self.setTimeout.bind(self); const clearT = self.clearTimeout.bind(self);
const setI = self.setInterval.bind(self); const clearI = self.clearInterval.bind(self);
const live = new Set();
self.setTimeout = (f, ms, ...a) => { pending++; const id = setT(() => { live.delete(id); pending--; try { typeof f === 'function' ? f(...a) : (0, eval)(f); } catch (e) { fail(e); } settle(); }, ms); live.add(id); return id; };
self.clearTimeout = (id) => { if (live.delete(id)) { clearT(id); pending--; settle(); } };
self.setInterval = (f, ms, ...a) => { pending++; const id = setI(() => { try { f(...a); } catch (e) { fail(e); } }, ms); live.add(id); return id; };
self.clearInterval = (id) => { if (live.delete(id)) { clearI(id); pending--; settle(); } };
const realFetch = self.fetch.bind(self);
self.fetch = (...a) => { pending++; return realFetch(...a).finally(() => { pending--; setT(settle, 30); }); };

let failure = null;
function fail(e) {
  if (failure) return;
  if (e instanceof Limit) { failure = { type: 'StepLimit', msg: '', line: null, file: null, text: '' }; for (const id of live) { clearT(id); clearI(id); } live.clear(); pending = 0; settle(); return; }
  const isErr = e instanceof Error;
  failure = { type: isErr ? e.name : 'Error', msg: isErr ? e.message : show(e), ...where(e), text: isErr ? cleanStack(e) : 'Uncaught ' + show(e) };
  for (const id of live) { clearT(id); clearI(id); }
  live.clear(); pending = 0; settle();
}
self.addEventListener('unhandledrejection', (ev) => { ev.preventDefault(); fail(ev.reason); });
self.addEventListener('error', (ev) => { ev.preventDefault(); fail(ev.error || new Error(ev.message)); });

function evaluate(code, name, names, values) {
  // Parameters go on one line before the code, so reported line numbers stay right.
  const make = (kind) => (0, eval)(`(${kind} (${names.join(',')}){${code}\n})\n//# sourceURL=${FILE}${name}`);
  let f;
  try { f = make('function'); } catch (e) {
    if (!(e instanceof SyntaxError) || !/\bawait\b/.test(code)) throw e;
    try { f = make('async function'); } catch { throw e; } // await outside a function
  }
  return f(...values);
}
function loader(files) {
  const cache = {};
  const resolve = (from, id) => {
    const parts = id.startsWith('.') ? [...from.split('/').slice(0, -1), ...id.split('/')] : id.split('/');
    const st = []; for (const p of parts) { if (p === '..') st.pop(); else if (p && p !== '.') st.push(p); }
    const base = st.join('/');
    return [base, base + '.js', base + '.json', base + '/index.js'].find((p) => p in files);
  };
  const make = (from) => (id) => {
    const path = resolve(from, id);
    if (!path) throw new Error(`Cannot find module '${id}'. Only files in this project can be used; npm packages are not available.`);
    if (cache[path]) return cache[path].exports;
    const m = (cache[path] = { exports: {} });
    if (path.endsWith('.json')) m.exports = JSON.parse(files[path]);
    else evaluate(files[path], path, ['module', 'exports', 'require'], [m, m.exports, make(path)]);
    return m.exports;
  };
  return make;
}
/** TypeScript writes its modules as System.register([imports], declare). */
function moduleOf(code, name) { let got; (0, eval)(`(function(System){${code}\n})\n//# sourceURL=${FILE}${name}`)({ register: (wants, declare) => { got = [wants, declare]; } }); return got; }
const same = (a, b) => {
  if (typeof a === 'number' && typeof b === 'number') return a === b || Math.abs(a - b) < 1e-6 || (Number.isNaN(a) && Number.isNaN(b));
  if (a === null || b === null || typeof a !== 'object' || typeof b !== 'object') return a === b;
  if (Array.isArray(a) !== Array.isArray(b)) return false;
  const ka = Object.keys(a); const kb = Object.keys(b);
  return ka.length === kb.length && ka.every((k) => k in b && same(a[k], b[k]));
};
const tidy = (s) => s.trim().split('\n').map((l) => l.trimEnd()).join('\n');
const problem = (e) => ({ type: e && e.name || 'Error', msg: e && e.message || String(e), ...where(e), text: e instanceof Error ? cleanStack(e) : show(e) });
/** Step by step: gives a function that ends the recording and hands over its result. */
function record(trace, types) {
  if (!trace) { self.__ctSteps = null; return () => ({}); } const S = (self.__ctSteps = recorder({ types: types ? (f, n) => types[`${f}:${n}`] : null })); const off = S.watch(self);
  return () => { off(); self.__ctSteps = null; const loop = trace === 'loop' || S.used(); if (!loop) for (const s of S.steps) delete s.loop; return { steps: S.steps, nodes: S.nodes, text: S.text() }; };
}
/** import and export as require(), on the same lines, so that test files may use both. */
function plainImports(s) {
  if (!/^\s*(import|export)\s/m.test(s)) return s; const after = []; const out = s.replace(/^(\s*)import\s+(?:([\w$]+)\s*,?\s*)?(?:\*\s*as\s+([\w$]+)|\{([^}]*)\})?\s*from\s*(["'][^"']+["'])/gm, (m, sp, def, all, some, from) => { const x = []; if (def) x.push(`${def} = require(${from}).default`); if (all) x.push(`${all} = require(${from})`); if (some) x.push(`{${some.replace(/\s+as\s+/g, ': ')}} = require(${from})`); return `${sp}const ${x.join(', ')}`; }).replace(/^(\s*)import\s*(["'][^"']+["'])/gm, '$1require($2)').replace(/^(\s*)export\s+default\s+(?:(async\s+)?function\s*\*?\s*([\w$]+)|class\s+([\w$]+))/gm, (m, sp, a, f, c) => { after.push(`exports.default = ${f || c}`); return m.replace(/export\s+default\s+/, ''); }).replace(/^(\s*)export\s+default\s+/gm, '$1exports.default = ').replace(/^(\s*)export\s+(?=(async\s+)?function\s*\*?\s*([\w$]+)|class\s+([\w$]+))/gm, (m, sp, a, f, c) => { after.push(`exports.${f || c} = ${f || c}`); return sp; }).replace(/^(\s*)export\s+(const|let|var)\s+([\w$]+)/gm, (m, sp, k, n) => { after.push(`exports.${n} = ${n}`); return `${sp}${k} ${n}`; }).replace(/^(\s*)export\s*\{([^}]*)\}(?!\s*from)/gm, (m, sp, l) => { for (const p of l.split(',').map((x) => x.trim()).filter(Boolean)) { const [a, b] = p.split(/\s+as\s+/); after.push(`exports.${b || a} = ${a}`); } return sp; }); return `${out}\n;${after.join(';')}`;
}
const looked = [];
const JOBS = {
  /** Runs test files with describe, test and expect. */
  async spec({ files, entries }) {
    const results = []; const G = ['describe', 'test', 'it', 'expect', 'beforeEach', 'afterEach', 'beforeAll', 'afterAll', 'jest']; const old = Object.fromEntries(G.map((k) => [k, self[k]])); const real = self.console;
    const say = (v) => show(v, 1); const equal = (a, b, loose) => { if (Object.is(a, b)) return true; if (b && b.__any) return b.__any(a); if (typeof a !== 'object' || typeof b !== 'object' || !a || !b) return false; if (!loose && a.constructor !== b.constructor) return false; if (a instanceof Date) return +a === +b; if (a instanceof RegExp) return String(a) === String(b); if (a instanceof Map || a instanceof Set) return a.size === b.size && equal([...a], [...b], loose); if (Array.isArray(a) !== Array.isArray(b)) return false; if (a instanceof Error) return a.message === b.message; const ka = Object.keys(a).filter((k) => !loose || a[k] !== undefined); const kb = Object.keys(b).filter((k) => !loose || b[k] !== undefined); return ka.length === kb.length && ka.every((k) => k in b && equal(a[k], b[k], loose)); };
    const M = (got, no, extra = {}) => { const check = (ok, want, word) => { if (ok === no) { const e = new Error(`expected ${say(got)} ${no ? 'not ' : ''}${word}${want === undefined ? '' : ' ' + want}`); e.name = 'AssertionError'; throw e; } }; const size = (v) => (v && (v.length ?? v.size)); const m = {
      toBe: (w) => check(Object.is(got, w), say(w), 'to be'), toEqual: (w) => check(equal(got, w, true), say(w), 'to equal'), toStrictEqual: (w) => check(equal(got, w), say(w), 'to equal'), toBeTruthy: () => check(!!got, undefined, 'to be true'), toBeFalsy: () => check(!got, undefined, 'to be false'), toBeNull: () => check(got === null, undefined, 'to be null'), toBeUndefined: () => check(got === undefined, undefined, 'to be undefined'), toBeDefined: () => check(got !== undefined, undefined, 'to be defined'), toBeNaN: () => check(Number.isNaN(got), undefined, 'to be NaN'),
      toBeGreaterThan: (w) => check(got > w, say(w), 'to be greater than'), toBeGreaterThanOrEqual: (w) => check(got >= w, say(w), 'to be at least'), toBeLessThan: (w) => check(got < w, say(w), 'to be less than'), toBeLessThanOrEqual: (w) => check(got <= w, say(w), 'to be at most'), toBeCloseTo: (w, d = 2) => check(Math.abs(got - w) < 10 ** -d / 2, say(w), 'to be close to'), toContain: (w) => check(typeof got === 'string' ? got.includes(w) : [...got].includes(w), say(w), 'to contain'), toContainEqual: (w) => check([...got].some((x) => equal(x, w, true)), say(w), 'to contain'), toHaveLength: (w) => check(size(got) === w, say(w), `(length ${size(got)}) to have the length`), toMatch: (w) => check(w instanceof RegExp ? w.test(got) : String(got).includes(w), say(w), 'to match'), toMatchObject: (w) => check(Object.keys(w).every((k) => got && equal(got[k], w[k], true)), say(w), 'to match'), toHaveProperty: (p, w) => { let v = got; let ok = true; for (const k of Array.isArray(p) ? p : String(p).split('.')) { if (v === null || v === undefined || !(k in Object(v))) { ok = false; break; } v = v[k]; } check(ok && (w === undefined || equal(v, w, true)), say(p), 'to have the property'); }, toBeInstanceOf: (w) => check(got instanceof w, w.name, 'to be a'),
      toThrow: (w) => { let e; let threw = false; if (extra.error !== undefined) { e = extra.error; threw = true; } else try { got(); } catch (x) { e = x; threw = true; } const ok = threw && (w === undefined || (typeof w === 'function' ? e instanceof w : w instanceof RegExp ? w.test(e.message) : String(e && e.message).includes(w.message || w))); if (ok === no) { const x = new Error(no ? `expected no error, but got ${say(e)}` : threw ? `expected the error ${say(w)}, but got ${say(e)}` : 'expected an error, but there was none'); x.name = 'AssertionError'; throw x; } }, toHaveBeenCalled: () => check(got.mock.calls.length > 0, undefined, 'to have been called'), toHaveBeenCalledTimes: (w) => check(got.mock.calls.length === w, say(w), `(${got.mock.calls.length} calls) to have been called this often:`), toHaveBeenCalledWith: (...w) => check(got.mock.calls.some((c) => equal(c, w, true)), say(w), 'to have been called with') }; m.toThrowError = m.toThrow; return m; };
    const expect = (got) => ({ ...M(got, false), not: M(got, true), resolves: new Proxy({}, { get: (_, k) => async (...a) => M(await got, false)[k](...a) }), rejects: new Proxy({}, { get: (_, k) => async (...a) => { let e; let bad = false; try { await got; } catch (x) { e = x; bad = true; } if (!bad) throw new Error('expected the promise to fail'); return M(e, false, { error: e })[k](...a); } }) }); expect.anything = () => ({ __any: (v) => v !== null && v !== undefined }); expect.any = (C) => ({ __any: (v) => v instanceof C || (typeof v === C.name.toLowerCase()) }); expect.objectContaining = (w) => ({ __any: (v) => v && Object.keys(w).every((k) => equal(v[k], w[k], true)) }); expect.arrayContaining = (w) => ({ __any: (v) => Array.isArray(v) && w.every((x) => v.some((y) => equal(y, x, true))) }); expect.stringContaining = (w) => ({ __any: (v) => String(v).includes(w) });
    const fn = (f = () => undefined) => { const g = (...a) => { g.mock.calls.push(a); return f(...a); }; g.mock = { calls: [] }; g.mockReturnValue = (v) => { f = () => v; return g; }; g.mockImplementation = (x) => { f = x; return g; }; return g; };
    for (const file of entries) {
      const root = { name: [], tests: [], kids: [], before: [], after: [], first: [], last: [] }; let cur = root; const add = (name, run, skip, only) => cur.tests.push({ name, run, skip, only }); const describe = (name, f, skip) => { const g = { name: [...cur.name, name], tests: [], kids: [], before: [], after: [], first: [], last: [], up: cur, skip: skip || cur.skip }; cur.kids.push(g); const keep = cur; cur = g; try { f(); } finally { cur = keep; } };
      describe.skip = (n, f) => describe(n, f, true); describe.only = describe; const test = (n, f) => add(n, f); test.skip = (n, f) => add(n, f, true); test.only = (n, f) => add(n, f, false, true); test.todo = (n) => add(n, null, true); test.each = (rows) => (name, f) => rows.forEach((r, i) => { const a = Array.isArray(r) ? r : [r]; let k = 0; add(name.replace(/%[sdifjo#p]/g, (x) => (x === '%#' ? i : show(a[k++]))), () => f(...a)); }); Object.assign(self, { describe, test, it: test, expect, beforeEach: (f) => cur.before.push(f), afterEach: (f) => cur.after.push(f), beforeAll: (f) => cur.first.push(f), afterAll: (f) => cur.last.push(f), jest: { fn } }); const lines = []; const note = (...a) => { lines.push(format(a)); }; self.console = { ...real, log: note, info: note, debug: note, warn: note, error: note };
      try { const m = { exports: {} }; const r = evaluate(plainImports(files[file]), file, ['module', 'exports', 'require'], [m, m.exports, loader(Object.fromEntries(Object.entries(files).map(([k, v]) => [k, /\.json$/.test(k) ? v : plainImports(v)])))(file)]); if (r instanceof Promise) await r; } catch (e) { results.push({ file, group: [], name: 'The file could not be read', ok: false, ms: 0, error: problem(e) }); continue; }
      const chain = (g, k) => (g ? [...(k === 'before' ? chain(g.up, k) : []), ...g[k], ...(k === 'after' ? chain(g.up, k) : [])] : []); const has = (g) => g.tests.some((x) => x.only) || g.kids.some(has); const only = has(root); const go = async (g) => { for (const f of g.first) await f(); for (const x of g.tests) { const r = { file, group: g.name, name: x.name, ok: false, ms: 0 }; results.push(r); if (x.skip || g.skip || (only && !x.only)) { r.skip = true; continue; } lines.length = 0; const t = performance.now(); try { for (const f of chain(g, 'before')) await f(); await (x.run.length ? new Promise((ok, no) => { x.run((e) => (e ? no(e) : ok())); }) : x.run()); r.ok = true; } catch (e) { r.error = e && e.name === 'AssertionError' ? { ...where(e), text: e.message } : problem(e); } try { for (const f of chain(g, 'after')) await f(); } catch (e) { r.ok = false; r.error = problem(e); } r.ms = Math.round(performance.now() - t); r.out = lines.join('\n').slice(0, 2000); } for (const k of g.kids) await go(k); for (const f of g.last) await f(); }; await go(root);
    } self.console = real; Object.assign(self, old); return { results };
  },
  /** Opens a value for the object explorer. path: the way from the value to the part that is wanted. */
  look({ expr, path, more = 0 }) {
    let v; try { if (typeof expr === 'number') v = looked[expr]; else { v = (0, eval)(expr); looked.push(v); expr = looked.length - 1; } for (const k of path || []) v = k[0] === 'm' ? [...v][k[1]] : v[k[1]]; } catch (e) { return { error: `${e.name}: ${e.message}` }; }
    const kind = (x) => (x === null ? 'null' : Array.isArray(x) ? 'array' : x instanceof Date ? 'date' : typeof x); const tiny = (x) => { const s = x && typeof x === 'object' && Array.isArray(x) ? `Array(${x.length})` : x instanceof Map || x instanceof Set ? `${x.constructor.name}(${x.size})` : x && typeof x === 'object' && !(x instanceof Date || x instanceof RegExp || x instanceof Error) ? (x.constructor && x.constructor.name) || 'Object' : show(x, 1); return s.length > 90 ? s.slice(0, 90) + '…' : s; }; const r = { ref: expr, kind: kind(v), text: tiny(v), kids: [] };
    if (v && (typeof v === 'object' || typeof v === 'function')) { if (v instanceof Map) [...v].slice(more, more + 100).forEach(([k, x], i) => r.kids.push([tiny(k), kind(x), tiny(x), ['m', more + i, 1]])); else if (v instanceof Set) [...v].slice(more, more + 100).forEach((x, i) => r.kids.push([String(more + i), kind(x), tiny(x), ['m', more + i]])); else { const keys = Reflect.ownKeys(v).filter((k) => !(k === 'length' && Array.isArray(v))); r.count = keys.length; for (const k of keys.slice(more, more + 100)) { let x; try { x = v[k]; } catch (e) { x = e; } r.kids.push([String(k), kind(x), tiny(x), typeof k === 'symbol' ? null : ['k', k]]); } const p = Object.getPrototypeOf(v); if (p && p !== Object.prototype && p !== Array.prototype && p.constructor) r.proto = Object.getOwnPropertyNames(p).filter((k) => k !== 'constructor').slice(0, 40).join(', '); } } return r;
  },
  /** Keeps the variables of a program for the object explorer. */
  keep({ code, entry, files, names, stdin }) { preset = stdin || []; const m = { exports: {} }; try { const got = evaluate(`${code}\nreturn {${names.map((n) => `get ${n}(){try{return ${n}}catch{return undefined}}`).join(',')}};`, entry, ['module', 'exports', 'require'], [m, m.exports, loader(files)(entry)]); if (got instanceof Promise) return got.then((g) => { self.__ctVars = g; return { ok: true }; }, (e) => ({ error: problem(e) })); self.__ctVars = got; return { ok: true }; } catch (e) { return { error: problem(e) }; } },
  modules: ({ mods, entry, stdin, trace, types }) => new Promise((resolve) => {
    preset = stdin || []; const done = record(trace, types); finished = () => resolve({ error: failure, ...done() }); maps = Object.fromEntries(Object.entries(mods).filter(([, m]) => m.map).map(([k, m]) => [k, m.map]));
    try { const { wait } = runModules(mods, entry, moduleOf); if (wait) { pending++; wait.catch(fail).finally(() => { if (pending) pending--; settle(); }); } } catch (e) { fail(e); }
    settle();
  }),
  async moduleTests({ mods, entry, tests, types }) {
    maps = Object.fromEntries(Object.entries(mods).filter(([, m]) => m.map).map(([k, m]) => [k, m.map])); const results = [];
    for (let i = 0; i < tests.length; i++) {
      const t = tests[i]; const r = { ok: false, got: '', error: null }; results.push(r); if (t.types) { r.error = types[i]; r.ok = !r.error; continue; }
      const lines = []; const old = self.console; const real = self.prompt; const note = (...a) => { lines.push(format(a)); };
      self.console = { ...old, log: note, info: note, debug: note }; preset = t.stdin ? t.stdin.split('\n') : []; self.prompt = () => (preset.length ? preset.shift() : null);
      try {
        const m = runModules(mods, entry, moduleOf); await m.wait;
        if (t.fn) { const given = structuredClone(t.args); const got = await m.space['__' + t.fn](...given); if (t.keep && !same(given, t.args)) { r.error = { type: 'Changed', msg: 'your function changed the value it was given', file: null, line: null, text: 'your function changed the value it was given' }; continue; } r.got = show(got, 1); r.ok = same(got, t.want); } else { r.got = lines.join('\n').slice(0, 600); r.ok = tidy(lines.join('\n')) === tidy(t.want); }
      } catch (e) { r.error = problem(e); } finally { self.console = old; self.prompt = real; }
    }
    return { error: null, results };
  },
  run: ({ files, entry, code, stdin, trace }) => new Promise((resolve) => {
    preset = stdin || []; const done = record(trace);
    finished = () => resolve({ error: failure, ...done() });
    const m = { exports: {} };
    try {
      const r = evaluate(code, entry, ['module', 'exports', 'require'], [m, m.exports, loader(files)(entry)]);
      if (r instanceof Promise) { pending++; r.catch(fail).finally(() => { if (pending) pending--; settle(); }); }
    } catch (e) { fail(e); }
    settle();
  }),
  repl: ({ code }) => {
    let error = null;
    try { const v = (0, eval)(code); if (v !== undefined) out('out', show(v, typeof v === 'string' ? 1 : 0)); } catch (e) { error = { type: e.name, msg: e.message, text: `${e.name}: ${e.message}`, line: null }; }
    return { error };
  },
  tests: ({ code, tests }) => {
    const results = [];
    for (const t of tests) {
      const r = { ok: false, got: '', error: null };
      const lines = []; const old = self.console;
      self.console = { ...old, log: (...a) => lines.push(format(a)), info: (...a) => lines.push(format(a)) };
      try {
        if (t.fn) {
          const f = evaluate(`${code}\nreturn typeof ${t.fn}==='undefined'?undefined:${t.fn};`, 'solution.js', [], []);
          if (typeof f !== 'function') throw new ReferenceError(`${t.fn} is not defined`);
          const got = f(...structuredClone(t.args)); r.got = show(got, 1); r.ok = same(got, t.want);
        } else {
          preset = t.stdin ? t.stdin.split('\n') : []; const real = self.prompt; self.prompt = () => (preset.length ? preset.shift() : null);
          try { evaluate(code, 'solution.js', [], []); } finally { self.prompt = real; }
          const norm = (s) => s.trim().split('\n').map((l) => l.trimEnd()).join('\n');
          r.got = lines.join('\n').slice(0, 600); r.ok = norm(lines.join('\n')) === norm(t.want);
        }
      } catch (e) { r.error = { type: e.name || 'Error', msg: e.message || String(e), ...where(e), text: e instanceof Error ? cleanStack(e) : show(e) }; } finally { self.console = old; }
      results.push(r);
    }
    return { error: null, results };
  },
};
self.onmessage = async ({ data }) => {
  sid = data.sid || ''; lineNo = 0; total = 0; failure = null; indent = ''; maps = {};
  try { post({ type: 'done', id: data.id, value: await JOBS[data.job](data) }); } catch (e) { post({ type: 'done', id: data.id, error: String(e && e.message || e) }); }
};
post({ type: 'ready' });
