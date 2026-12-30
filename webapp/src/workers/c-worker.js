// Compiles C and C++ with Clang and runs the program, all on the phone.
import { runLLVM } from '@yowasp/clang';
import { runProgram, judge, asker, Halt, halt } from './program.js';
import { C_FLAGS, CPP_FLAGS } from './clang-flags.js';
import { missingHeaders } from './cpp-headers.js';
import { TRACE_C, TRACE_LINK } from './native/ctrace.js';
import { prepare, Recorder } from './native/trace.js';
import { HEADER, DOS, Drawing } from './native/graphics.js';
const send = (m, t) => self.postMessage(m, t || []);
const text = (b) => new TextDecoder().decode(b);
const EXTRA = ['clear', 'key']; const CHECKS = ['out_of_bounds_abort', 'type_mismatch_v1_abort', 'divrem_overflow', 'divrem_overflow_abort', 'add_overflow', 'sub_overflow', 'mul_overflow', 'negate_overflow', 'shift_out_of_bounds', 'vla_bound_not_positive_abort', 'missing_return'];

// ---- load the compiler ----
const unzip = async (name) => { const r = await fetch('/c/' + name); if (!r.ok) throw new Error('The C compiler is missing from this copy of the app'); return new Response(r.body.pipeThrough(new DecompressionStream('gzip')), { headers: { 'Content-Type': 'application/wasm' } }); };
async function load() {
  const [files, ...mods] = await Promise.all([unzip('files.z').then((r) => r.arrayBuffer()), ...['core', 'core2', 'core3', 'core4'].map((n) => unzip(`llvm.${n}.z`).then((r) => WebAssembly.compileStreaming(r)))]);
  return { files, modules: Object.fromEntries(['core', 'core2', 'core3', 'core4'].map((n, i) => [`llvm.${n}.wasm`, mods[i]])) };
}
function unpack(buf, root = {}) {
  const n = new DataView(buf).getUint32(0, true);
  for (const [name, at, size] of JSON.parse(text(new Uint8Array(buf, 4, n)))) { let d = root; const parts = name.split('/'); const last = parts.pop(); for (const p of parts) d = d[p] = d[p] || {}; d[last] = new Uint8Array(buf, 4 + n + at, size); }
  return root;
}
let wake; const awake = new Promise((r) => { wake = r; }); let kit = null; let quick = false;
const noMemory = (e) => (/memory|allocation/i.test(e.message) ? 'This phone does not have enough free memory for the compiler. Close other apps and try again.' : String(e.message || e));
let busy = null;
async function boot(keep, cpp, warm) {
  try {
    kit = keep || await load();
    globalThis.__ctEngine = { modules: kit.modules, filesystem: unpack(kit.files) };
    if (kit.cpp) unpackCpp(); else if (cpp) await loadCpp();
    send({ type: 'keep', keep: kit }); // the page keeps the compiled engine, so Stop costs no reload
    wake(); send({ type: 'ready' });
    if (warm) busy = object(cpp ? 'warm.cpp' : 'warm.c', { [cpp ? 'warm.cpp' : 'warm.c']: cpp ? '#include <iostream>\nint main() { std::cout << 1; }\n' : '#include <stdio.h>\nint main(void) { return 0; }\n' }).catch(() => {}); // the first real program is then quicker
  } catch (e) { send({ type: 'fatal', text: noMemory(e) }); }
}
/** C++ needs its own library, and headers that were read in advance so that programs compile quickly. */
async function loadCpp() {
  const [lib, pch] = await Promise.all([unzip('cpp.z').then((r) => r.arrayBuffer()), unzip('cpp-ready.z').then((r) => r.arrayBuffer()).catch(() => null)]);
  kit = { ...kit, cpp: { lib, pch } }; unpackCpp(); send({ type: 'keep', keep: kit });
}
function unpackCpp() { unpack(kit.cpp.lib, globalThis.__ctEngine.filesystem); quick = !!kit.cpp.pch; if (quick) unpack(kit.cpp.pch, globalThis.__ctEngine.filesystem); }
async function llvm(args, files) {
  let log = ''; const add = (b) => { if (b) log += text(b); }; const opt = { fetchProgress() {}, stdout: add, stderr: add, decodeASCII: false };
  try { return { files: await runLLVM(args, files, opt), log }; } catch (e) { if (e && e.code !== undefined) return { files: null, log }; throw e; }
}

// ---- compile ----
const LINK = ['wasm-ld', '-m', 'wasm32', '-L/usr/lib/wasm32-unknown-wasip1', '-L/usr/lib/wasm32-wasip1', '--stack-first', '-z', 'stack-size=8388608', '--allow-undefined-file=/ok.txt', '/usr/lib/wasm32-wasip1/crt1-command.o', '/usr/lib/ct.o'];
const LINK_CPP = ['--wrap=__main_void', '--wrap=__cxa_throw', '/usr/lib/ctpp.o', '/usr/lib/cpptag.o']; const LIBS_CPP = ['/usr/lib/libc++.a', '/usr/lib/libc++abi.a'];
const isCpp = (f) => /\.(cpp|cc|cxx)$/i.test(f); const isHead = (f) => /\.(h|hpp)$/i.test(f);
const LIBS = ['-lwasi-emulated-signal', '-lwasi-emulated-process-clocks', '-lwasi-emulated-getpid', '-lc', '-lm', '/usr/lib/wasm32-unknown-wasip1/libclang_rt.builtins.a'];
const LINE = /^([^\s:][^:\n]*):(\d+):(\d+): (fatal error|error|warning): (.*?)(?: \[-W[^\]]*\])?$/;
function read(log) { const out = []; for (const l of log.split('\n')) { const m = l.match(LINE); if (m) out.push({ kind: m[4] === 'warning' ? 'warning' : 'error', file: m[1], line: +m[2], col: +m[3], msg: m[5] }); } return out; }
const tidy = (log) => log.replace(/^\d+ (warnings?|errors?)( and \d+ errors?)? generated\.\n?/gm, '').replace(/^fatal error: too many errors.*\n?/gm, '').trimEnd();
const hasMain = (s) => /(^|[;}\s])main\s*\(/.test(s.replace(/\/\*[\s\S]*?\*\/|\/\/.*|"(?:\\.|[^"\\])*"/g, ' '));
const cache = new Map(); // compiled files, so an unchanged one is not compiled again
/** how: { std } another standard; { trace } with everything the step view needs to find the variables. */
function settings(cpp, how) {
  const f = [...(cpp ? CPP_FLAGS : C_FLAGS)]; const swap = (a, b) => { const i = f.findIndex((x) => x.startsWith(a)); if (i >= 0) f[i] = b; }; if (how.std) swap('-std=', '-std=' + how.std); if (how.trace) { swap('-debug-info-kind=', '-debug-info-kind=standalone');  } return f;
}
async function object(path, sources, how = {}) {
  const key = JSON.stringify(how) + path + '\0' + sources[path] + '\0' + Object.keys(sources).filter(isHead).map((f) => sources[f]).join('\0');
  if (cache.has(path) && cache.get(path).key === key) return cache.get(path).value;
  const cpp = isCpp(path); const flags = ['-emit-obj', '-include', 'ct_extra.h', '-main-file-name', path.split('/').pop(), '-I.', '-o', 'out.o', path];
  const all = how.trace && cpp ? { ...sources, [path]: `#pragma clang optimize off\n#line 1 "${path}"\n${sources[path]}` } : sources; const own = settings(cpp, how); const quick0 = quick && (!how.std || how.std === 'gnu++17'); if (cpp && quick0) flags.splice(1, 2, '-include-pch', '/usr/lib/std.pch'); else if (cpp) flags.splice(1, 0, '-include', 'ct_quiet.h');
  let r = await llvm([...own, ...flags], all);
  if (cpp && quick0 && !r.files && /PCH|precompiled|AST file|modified since/i.test(r.log)) { quick = false; flags.splice(1, 2, '-include', 'ct_quiet.h', '-include', 'ct_extra.h'); r = await llvm([...own, ...flags], all); } // without the prepared headers it is only slower
  const value = { obj: r.files ? r.files['out.o'] : null, notes: read(r.log), log: tidy(r.log) };
  if (!value.obj && !value.notes.some((n) => n.kind === 'error')) value.notes.push({ kind: 'error', file: path, line: null, msg: 'the compiler stopped: ' + (value.log.split('\n')[0] || 'no reason given') });
  if (cpp && value.obj) for (const n of missingHeaders(path, sources)) { value.notes.push(n); if (n.kind === 'error') value.obj = null; value.log += `${value.log ? '\n' : ''}${n.file}:${n.line}:1: ${n.kind}: ${n.msg}`; }
  cache.set(path, { key, value }); if (cache.size > 40) cache.delete(cache.keys().next().value);
  return value;
}
/** The mistake to explain: an open quote is the real reason for the errors after it. */
function worst(o, sources) {
  const n = o.notes.find((x) => /missing terminating/.test(x.msg)) || o.notes.find((x) => x.kind === 'error');
  if (!/^expected expression$|^expected identifier or '\('$/.test(n.msg) || !n.line) return n;
  const m = (((sources[n.file] || '').split('\n')[n.line - 1] || '').slice(n.col - 1).match(/^(\w+|\S)/) || [])[1]; if (!m) return n;
  const macro = new RegExp(`^\\s*#\\s*define\\s+${m.replace(/\W/g, '\\$&')}\\s*=`, 'm').test(sources[n.file]); return { ...n, msg: `${n.msg} (found ${macro ? '=' : m})` };
}
const fail = (type, n, log) => ({ error: { type, msg: n.msg, file: n.file, line: n.line || null, text: log } });
const noMain = (file) => ({ error: { type: 'LinkError', msg: 'there is no main function', file, line: null, text: `${file}: error: there is no main function` } });
/** Returns { module, wasm, warnings } or { error }. */
async function compile(entry, sources, how = {}) {
  const cpp = isCpp(entry); if (cpp && !kit.cpp) await loadCpp(); const mine = (f) => (cpp ? isCpp(f) || f.endsWith('.c') : f.endsWith('.c'));
  // Books for Turbo C write void main(). It means the same here.
  for (const f of Object.keys(sources)) sources[f] = sources[f].replace(/\bvoid(\s+main\s*\()/g, 'int $1');
  for (const [f, text] of [['graphics.h', HEADER], ['dos.h', DOS]]) if (!sources[f] && Object.values(sources).some((s) => new RegExp(`#\\s*include\\s*[<"]${f.replace('.', '\\.')}[>"]`).test(s))) sources[f] = text; // the headers of Turbo C
  const main = await object(entry, sources, how); if (!main.obj) return fail('CompileError', worst(main, sources), main.log);
  const parts = [[entry, main]]; const local = /^\s*#\s*include\s*"/m.test(sources[entry]);
  const link = async () => { const files = { 'ok.txt': [...CHECKS.map((c) => '__ubsan_handle_' + c)].join('\n') + '\n' }; parts.forEach(([, o], i) => { files[`p${i}.o`] = o.obj; }); const big = /long\s+double|%\.?\d*L/.test(sources[entry]) ? ['-lc-printscan-long-double'] : []; if (how.trace) files['trace.o'] = (await object('__trace.c', { '__trace.c': TRACE_C })).obj; return llvm([...LINK, ...(how.trace ? [...TRACE_LINK, 'trace.o'] : []), ...(cpp ? LINK_CPP : []), ...parts.map((_, i) => `p${i}.o`), ...big, ...(cpp ? LIBS_CPP : []), ...LIBS, '-o', 'a.wasm'], files); };
  const more = async () => { for (const f of Object.keys(sources)) if (mine(f) && f !== entry && !hasMain(sources[f])) { const o = await object(f, sources, isCpp(f) === cpp ? how : { ...how, std: undefined }); if (!o.obj) return fail('CompileError', worst(o, sources), o.log); parts.push([f, o]); } return null; };
  let bad = local ? await more() : null; if (bad) return bad;
  if (!parts.some(([f]) => hasMain(sources[f]))) return noMain(entry);
  let r = await link();
  if (!r.files && !local && /undefined symbol/.test(r.log)) { bad = await more(); if (bad) return bad; if (parts.length > 1) r = await link(); }
  if (!r.files) {
    const m = r.log.match(/(undefined|duplicate) symbol: (.+)/); const full = m ? m[2].trim() : ''; const table = /^(vtable|typeinfo) for /.test(full); const name = full.replace(/^(vtable|typeinfo) for /, '').replace(/\(.*$/, ''); const last = name.split('::').pop().replace(/^~/, ''); let file = entry; let line = null;
    if (m) for (const [f] of parts) { const i = sources[f].split('\n').findIndex((l) => new RegExp(`\\b${last.replace(/\W/g, '\\$&')}\\b`).test(l.replace(/\/\/.*/, ''))); if (i >= 0) { file = f; line = i + 1; break; } }
    const msg = !m ? r.log.split('\n')[0] : m[1] === 'duplicate' ? `${name} is written more than once` : table ? `a virtual function of ${name} has no body` : `${name}() is used but never written`;
    return { error: { type: 'LinkError', msg, file, line, text: `${file}${line ? ':' + line : ''}: error: ${msg}` } };
  }
  const wasm = r.files['a.wasm']; const warnings = parts.flatMap(([, o]) => o.notes); return { module: await WebAssembly.compile(wasm), wasm, warnings, log: parts.map(([, o]) => o.log).filter(Boolean).join('\n') };
}

// ---- checks inside the running program ----
function hooks(io) {
  const pic = (io.pic = new Drawing(send, io.memory));
  let thrown = '';
  const said = new Set(); const v = () => new DataView(io.memory());
  const str = (p) => { const m = new Uint8Array(io.memory()); let e = p; while (m[e]) e++; return text(m.slice(p, e)); };
  const at = (d) => { const x = v(); return { file: str(x.getUint32(d, true)).replace(/^\.\//, ''), line: x.getUint32(d + 4, true) }; };
  const type = (p) => { const x = v(); return { signed: x.getUint16(p, true) === 0 && (x.getUint16(p + 2, true) & 1) === 1, name: str(p + 4) }; };
  const stop = (d, kind, msg) => { const w = at(d); halt({ type: kind, msg, ...w, text: `${w.file}:${w.line}: error while running: ${msg}` }); };
  const once = (d, msg) => { const w = at(d); const k = w.file + w.line + msg; if (!said.has(k)) { said.add(k); io.warn(`${w.file}:${w.line}: warning while running: ${msg}\n`); } };
  const big = (d) => once(d, `the result is too big for ${type(v().getUint32(d + 12, true)).name.replace(/^'|'$/g, '')}, so it wrapped around`);
  return {
    ct: {
      clear: () => { if (pic.on) pic.run(3); else io.clear(); }, key: (e) => { pic.show(true); return io.key(e && !pic.on); }, draw: (...a) => pic.run(...a),
      throwing: () => { Error.stackTraceLimit = 40; thrown = new Error('thrown').stack; },
      uncaught: (t, w) => { const kind = str(t).replace('std::__2::', 'std::').replace('std::__ct::', 'std::'); const what = str(w); halt({ type: 'UncaughtException', msg: `${kind}${what ? ': ' + what : ''}`, stack: thrown, line: null, text: `the program ended because nothing caught this exception: ${kind}${what ? ` ("${what}")` : ''}` }); },
      check: (m) => { Error.stackTraceLimit = 40; const why = str(m).replace(/^[\s\S]*?failed: /, '').trim(); halt({ type: 'LibraryCheck', msg: why, stack: new Error('check').stack, line: null, text: `error while running: ${why}` }); },
    },
    env: {
      __ubsan_handle_out_of_bounds_abort: (d, i) => { const t = type(v().getUint32(d + 16, true)); stop(d, 'BoundsError', `index ${t.signed ? i | 0 : i >>> 0} is outside the array ${type(v().getUint32(d + 12, true)).name}`); },
      __ubsan_handle_type_mismatch_v1_abort: (d, p) => stop(d, 'NullPointer', p ? 'the pointer does not point to a valid place' : 'the pointer is NULL'),
      __ubsan_handle_divrem_overflow_abort: (d, a, b) => stop(d, 'DivisionByZero', b ? 'the result of this division does not fit' : 'division by zero'),
      __ubsan_handle_divrem_overflow: (d, a, b) => (b ? big(d) : stop(d, 'DivisionByZero', 'division by zero')),
      __ubsan_handle_missing_return: (d) => stop(d, 'MissingReturn', 'the function ended without returning a value'),
      __ubsan_handle_vla_bound_not_positive_abort: (d, n) => stop(d, 'BoundsError', `the size of the array is ${n | 0}`),
      __ubsan_handle_add_overflow: big, __ubsan_handle_sub_overflow: big, __ubsan_handle_mul_overflow: big, __ubsan_handle_negate_overflow: big,
      __ubsan_handle_shift_out_of_bounds: (d) => once(d, 'shifting by this many bits is not allowed'),
    },
  };
}
/** Crash addresses count from the start of the file, but the line tables count from the code part. */
function codeStart(w) { let p = 8; const u = () => { let n = 0; let s = 0; let b; do { b = w[p++]; n |= (b & 127) << s; s += 7; } while (b & 128); return n; }; while (p < w.length) { const id = w[p++]; const n = u(); if (id === 10) return p; p += n; } return 0; }
/** Turns a crash into a plain error with the line where it happened. */
async function crash(e, wasm, sources) {
  if (e instanceof Halt && !e.error.stack) return e.error;
  const s = e instanceof Halt ? e.error.stack : String(e && e.stack); const names = [...s.matchAll(/at (\S+) \(wasm:/g)].map((m) => m[1]); const from = wasm ? codeStart(wasm) : 0;
  const spots = [...s.matchAll(/:0x([0-9a-f]+)\)?/g)].slice(0, 40).map((m) => '0x' + Math.max(0, parseInt(m[1], 16) - from).toString(16));
  // The first place that belongs to the person's own files; the frames of the library are skipped.
  let file = null; let line = null;
  if (wasm && spots.length) { const r = await llvm(['symbolizer', '--obj=a.wasm', '--output-style=GNU', '--no-demangle', ...spots], { 'a.wasm': wasm }); for (const m of r.log.matchAll(/^\s*(\/?[^\s:?]+\.[a-z]+):([1-9]\d*)/gim)) { const f = Object.keys(sources).find((p) => m[1].replace(/^\/?(\.\/)?/, '') === p); if (f) { file = f; line = +m[2]; break; } } }
  if (e instanceof Halt) { const { stack, ...x } = e.error; return { ...x, file, line, text: `${file ? `${file}:${line}: ` : ''}${x.text}` }; }
  const deep = /call stack/i.test(e.message) || (names.length > 8 && new Set(names.slice(0, 8)).size <= 3 && /memory access/.test(e.message));
  const [type, msg] = deep ? ['StackOverflow', 'a function kept calling itself until the memory for calls was full'] : /memory access|out of bounds/.test(e.message) ? ['BadMemory', 'the program used memory that does not belong to it'] : /divide by zero|remainder by zero/.test(e.message) ? ['DivisionByZero', 'division by zero'] : /unreachable/.test(e.message) ? ['Abort', 'the program ended itself with abort() or a failed assert()'] : /signature|table index|null function/.test(e.message) ? ['BadCall', 'a function was called through a wrong pointer or with the wrong arguments'] : ['Crash', String(e.message)];
  return { type, msg, file, line, text: `${file ? `${file}:${line}: ` : ''}error while running: ${msg}` };
}

/** In a recorded program the line is known already. */
async function stepped(e, watch, sources) { const w = watch.where(); if (e instanceof Halt && !e.error.stack) return e.error.line === null && e.error.type !== 'StepLimit' ? { ...e.error, ...w } : e.error; const x = await crash(e, null, sources); const plain = x.text.replace(/^[^:\n]+:\d+: /, ''); return { ...x, ...w, text: w.line ? `${w.file}:${w.line}: ${plain}` : plain }; }
const SRC = /\.(c|h|cpp|cc|cxx|hpp)$/i;
const JOBS = {
  async run({ files, entry, code, stdin, trace, std }) {
    const all = (files || []).filter((f) => f.path !== entry); const sources = { [entry]: code }; for (const f of all) if (SRC.test(f.path) && f.text !== undefined) sources[f.path] = f.text;
    const yours = { ...sources }; const c = await compile(entry, sources, { std: std || undefined , trace: !!trace }); if (c.error) return c;
    const warn = c.warnings.filter((n) => n.kind === 'warning'); if (warn.length) send({ type: 'warn', text: c.log + '\n' });
    send({ type: 'status', text: 'running' });
    let shown = null; let watch = null; if (trace) { const p = prepare(c.wasm, yours, { steps: trace !== 'check', mem: trace === 'check' }); p.cpp = isCpp(entry); watch = new Recorder(p, { steps: trace !== 'check', mem: trace === 'check' }); c.module = await WebAssembly.compile(p.wasm); }
    const preset = stdin ? [...stdin] : []; const ask = asker(send, sid);
    const r = await runProgram(c.module, { files: [{ path: entry, text: code }, ...all], name: entry, line: () => { if (shown && shown.pic) shown.pic.show(true); if (preset.length) { const l = preset.shift(); send({ type: 'echo', text: l }); return l; } return ask(); }, send: (type, t) => { if (watch && type === 'out') watch.text += t; send({ type, text: t }); }, imports: (io) => { const x = hooks(io); shown = io; if (watch) { watch.start(io); Object.assign(x.ct, watch.imports()); } return x; }, clear: () => send({ type: 'clear' }) });
    if (shown && shown.pic) shown.pic.show(true); const error = r.trap ? (watch ? await stepped(r.trap, watch, sources) : await crash(r.trap, c.wasm, sources)) : null; const seen = !watch ? {} : trace === 'check' ? { memory: watch.report() } : { steps: watch.steps, nodes: watch.nodes, text: watch.text, life: watch.life };
    return { error, exit: r.exit, files: r.files, warnings: warn.map((n) => ({ type: 'Warning', msg: n.msg, file: n.file, line: n.line })), ...seen };
  },
  /** Only compiles, to see if a standard accepts the program. */
  async check({ files, entry, code, std }) { const sources = { [entry]: code }; for (const f of files || []) if (f.path !== entry && SRC.test(f.path) && f.text !== undefined) sources[f.path] = f.text; const o = await object(entry, sources, { std }); return { error: o.obj ? null : worst(o, sources), warnings: o.notes.filter((n) => n.kind === 'warning').length }; },
  /** One program with many inputs: time and memory for each. */
  async contest({ files, entry, code, tests, std }) {
    const sources = { [entry]: code }; for (const f of files || []) if (f.path !== entry && SRC.test(f.path) && f.text !== undefined) sources[f.path] = f.text; const began = performance.now(); const c = await compile(entry, sources, { std: std || undefined }); if (c.error) return { error: c.error, results: [] }; const compiled = performance.now() - began; const results = [];
    for (const t of tests) { const lines = t.stdin.replace(/\n$/, '').split('\n'); let out = ''; let most = 0; const at = performance.now(); const r = await runProgram(c.module, { files: (files || []).filter((f) => f.path !== entry), name: entry, line: () => (lines.length ? lines.shift() : null), send: (k, x) => { if (k === 'out') out += x; }, imports: (io) => { most = 0; const get = io.memory; io.end = () => get().byteLength; hooks.last = io; return hooks(io); } }); const ms = performance.now() - at; try { most = hooks.last.end(); } catch { /* no memory */ } const error = r.trap ? await crash(r.trap, c.wasm, sources) : null; results.push({ out: out.slice(0, 20000), ms: +ms.toFixed(1), mem: most, exit: r.exit, error }); send({ type: 'status', text: `test ${results.length}` }); }
    return { error: null, results, compiled: Math.round(compiled) };
  },
  async tests({ code, tests, lang }) {
    const entry = 'solution.' + lang; const sources = { [entry]: code }; const c = await compile(entry, sources); if (c.error) return { error: c.error, results: [] };
    const results = await judge(tests, async ({ line, send: out }) => { const r = await runProgram(c.module, { name: entry, line, send: out, imports: hooks }); return r.trap ? crash(r.trap, c.wasm, sources) : null; });
    return { error: null, results };
  },
};
let sid = '';
self.onmessage = async ({ data }) => {
  if (data.job === 'boot') { boot(data.keep, data.cpp, data.warm); return; }
  await awake; await busy; sid = data.sid || '';
  try { send({ type: 'done', id: data.id, value: await JOBS[data.job](data) }); } catch (e) { send({ type: 'done', id: data.id, error: noMemory(e) }); }
};
