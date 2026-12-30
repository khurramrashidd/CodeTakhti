// Runs a single JavaScript file: console, prompt(), timers and require() of project files.
import './newer.js';
import { show as display } from './show.js';
import { runModules } from './modules.js';
import { original } from '../lib/srcmap.js';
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
  total += line.length;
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
const JOBS = {
  modules: ({ mods, entry, stdin }) => new Promise((resolve) => {
    preset = stdin || []; finished = () => resolve({ error: failure }); maps = Object.fromEntries(Object.entries(mods).filter(([, m]) => m.map).map(([k, m]) => [k, m.map]));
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
  run: ({ files, entry, code, stdin }) => new Promise((resolve) => {
    preset = stdin || [];
    finished = () => resolve({ error: failure });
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
