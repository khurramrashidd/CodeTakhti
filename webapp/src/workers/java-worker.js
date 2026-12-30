// Java on the phone: javac makes class files, and our own small Java machine runs them.
import { load as start } from '@live-codes/java-wasm/dist/teavm/compiler.wasm-runtime.js';
import { VM } from './java/vm.js';
import { Halt, describe, execute, makeIO, usesThreads } from './java/main.js';
import { Output, judge, asker } from './program.js';
import { Tracer } from './java/trace.js';
import { bind, database, sqlDoor, windowDoor } from './java/doors.js';
import { runner } from './java/junit.js';

const send = (m, t) => self.postMessage(m, t || []);
const gz = async (name, type) => { const r = await fetch('/java/' + name); if (!r.ok) throw new Error('The Java engine is missing from this copy of the app'); return new Response(r.body.pipeThrough(new DecompressionStream('gzip')), { headers: { 'Content-Type': type } }); };
const noMemory = (e) => (/memory|allocation/i.test(e.message) ? 'This phone does not have enough free memory for Java. Close other apps and try again.' : String(e.message || e));

// ---- start ----
let wake; const awake = new Promise((r) => { wake = r; }); let javac = null; let lib = null; const system = new Map(); const said = []; let sid = ''; let low = false; let busy = null;
async function boot(keep, warm) {
  try {
    if (!hasGc()) throw new Error('Java needs a newer Android System WebView. Update it in the Play Store, then open CodeTakhti again.');
    const kit = keep || await (async () => { const [module, api, all] = await Promise.all([gz('javac.z', 'application/wasm').then((r) => WebAssembly.compileStreaming(r, { builtins: ['js-string'] })), fetch('/java/api.z').then((r) => r.arrayBuffer()), gz('lib.z', 'application/octet-stream').then((r) => r.arrayBuffer())]); return { module, api, all }; })();
    open(kit.all); tool = await start(kit.module); api = new Int8Array(kit.api); fresh();
    send({ type: 'keep', keep: kit }); wake(); send({ type: 'ready' });
    if (warm) busy = (async () => { const c = compile('Main.java', { 'Main.java': 'public class Main { public static void main(String[] a) { System.out.printf("%d%n", a.length); } }' }); if (c.user) await play(c, { line: () => null, send() {} }); })().catch(() => {}); // the first real program is then quicker
  } catch (e) { send({ type: 'fatal', text: noMemory(e) }); }
}
let tool = null; let api = null; let extra = null; let given = null;
/** JUnit, JDBC and Swing are our own small versions. They are loaded when a program uses them. */
async function extras(sources) {
  if (!Object.values(sources).some((s) => /\b(?:java\.(?:sql|awt)|javax\.swing|org\.junit)\b/.test(s))) return; if (Object.values(sources).some((s) => /\bjava\.sql\b/.test(s))) await database(); if (extra) { give(); return; } const buf = await gz('extra.z', 'application/octet-stream').then((r) => r.arrayBuffer()); const v = new DataView(buf); const n = v.getInt32(0); let p = 4; const list = []; for (let i = 0; i < n; i++) { const k = v.getUint16(p); list.push([new TextDecoder().decode(new Uint8Array(buf, p + 2, k)), v.getInt32(p + 2 + k)]); p += 6 + k; } extra = new Map(); for (const [name, size] of list) { extra.set(name, new Uint8Array(buf, p, size)); p += size; } last = null; give();
}
function give() { if (given === javac || !extra) return; given = javac; for (const [n, b] of extra) javac.addClassFile(n + '.class', new Int8Array(b.buffer, b.byteOffset, b.byteLength).slice()); }
function fresh() { javac = tool.exports.createCompiler(); javac.setSdk(api); if (extra) give(); javac.onDiagnostic((d) => said.push({ kind: String(d.severity), file: d.fileName === null ? null : String(d.fileName).replace(/^\//, ''), line: d.lineNumber || null, col: d.columnNumber || 0, msg: short(String(d.message)) })); }
/** javac itself writes String, not java.lang.String. */
const short = (s) => (/^package /.test(s) ? s : s.replace(/\b(?:[a-z_]\w*\.)+([A-Z]\w*)/g, '$1'));
const hasGc = () => WebAssembly.validate(new Uint8Array([0, 97, 115, 109, 1, 0, 0, 0, 1, 5, 1, 95, 1, 120, 0]));
/** lib.z: the number of classes, their names and sizes, then all bytes. */
function open(buf) {
  const v = new DataView(buf); const n = v.getInt32(0); let p = 4; const list = []; const dec = new TextDecoder();
  for (let i = 0; i < n; i++) { const k = v.getUint16(p); list.push([dec.decode(new Uint8Array(buf, p + 2, k)), v.getInt32(p + 2 + k)]); p += 6 + k; }
  lib = new Map(); for (const [name, size] of list) { const b = new Uint8Array(buf, p, size); if (name[0] === '/') system.set(name, b.slice()); else lib.set(name, b); p += size; }
}
const vms = {};
const machine = (gen) => { if (low) delete vms[!gen]; return (vms[gen] ||= new VM({ find: (n) => lib.get(n) || (extra && extra.get(n)) || null, gen })); };

// ---- compile ----
const bare = (s) => s.replace(/\/\*[\s\S]*?\*\/|\/\/.*|"""[\s\S]*?"""|"(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*'/g, (x) => x.replace(/[^\n]/g, ' ')); // code without comments and texts, on the same lines
const TYPE = /\b(?:class|interface|enum|record|@interface)\s+([A-Za-z_$][\w$]*)/g;
const base = (f) => f.split('/').pop().replace(/\.java$/i, '');
/** The files that the started one needs, so a mistake in another program of the project does not matter. */
function needed(entry, sources) {
  const info = Object.fromEntries(Object.keys(sources).map((f) => { const b = bare(sources[f]); return [f, { b, types: [...b.matchAll(TYPE)].map((m) => m[1]) }]; })); const use = [entry]; const known = new Set(info[entry].types);
  for (let i = 0; i < use.length; i++) { const words = new Set(info[use[i]].b.match(/[A-Za-z_$][\w$]*/g) || []); for (const f of Object.keys(sources)) if (!use.includes(f) && info[f].types.some((t) => words.has(t) && !known.has(t))) { use.push(f); info[f].types.forEach((t) => known.add(t)); } }
  return { use, info };
}
/** One try. null: the compiler itself broke off, so a new one is made. */
function attempt(names, all) {
  said.length = 0; javac.clearSourceFiles(); javac.clearOutputFiles(); for (const [n, f] of Object.entries(names)) javac.addSourceFile(n, all[f]);
  try { return javac.compile(); } catch (e) { fresh(); if (/divide|remainder|zero/i.test(e.message)) return null; if (said.length) return false; throw e; }
}
const zeros = (src) => { const b = bare(src); return src.replace(/([/%]\s*)0(?![\w.])/g, (x, a, at) => (/[/%]/.test(b[at]) ? `${a}"".length()` : x)); };
let last = null; let door = null;
function compile(entry, all) {
  const key = JSON.stringify([entry, all]); if (last && last.key === key) return last.value;
  const { use, info } = needed(entry, all); const names = {}; const notes = [];
  for (const f of use) { // a public class may have another name than its file, as with "java File.java"
    const pub = (/\bpublic\s+(?:(?:abstract|final|sealed|non-sealed|strictfp|static)\s+)*(?:class|interface|enum|record)\s+([A-Za-z_$][\w$]*)/.exec(info[f].b) || [])[1]; let n = base(f) + '.java'; // javac only looks at the last part of the name
    if (pub && pub !== base(f) && !all[f.replace(/[^/]*$/, pub + '.java')]) { n = pub + '.java'; const line = info[f].b.slice(0, info[f].b.search(new RegExp(`\\bpublic\\b[^;{]*\\b${pub.replace(/\$/g, '\\$')}\\b`))).split('\n').length; notes.push({ kind: 'warning', file: f, line, msg: `the public class ${pub} belongs in a file named ${pub}.java` }); } if (names[n]) n = f; names[n] = f;
  }
  let ok = attempt(names, all);
  if (ok === null) ok = attempt(names, Object.fromEntries(use.map((f) => [f, zeros(all[f])]))); // 5 / 0 written with plain numbers
  if (ok === null) { ok = false; if (!said.length) said.push({ kind: 'error', file: null, line: null, col: 0, msg: 'a division by zero in a constant' }); }
  const list = said.map((d) => ({ ...d, file: names[d.file] || d.file })); const bad = list.filter((d) => d.kind === 'error');
  const show = (d) => { const src = d.file && all[d.file] && d.line ? all[d.file].split('\n')[d.line - 1] : null; return `${d.file || entry}${d.line ? ':' + d.line : ''}: ${d.kind}: ${d.msg}${src ? `\n${src}${d.col ? `\n${src.slice(0, d.col - 1).replace(/[^\t]/g, ' ')}^` : ''}` : ''}`; };
  let value; if (!ok || bad.length) { const e = bad[0] || { msg: 'the program could not be compiled' }; value = { error: { type: 'CompileError', msg: e.msg.split('\n').join(' '), file: e.file || entry, line: e.line, text: `${bad.slice(0, 8).map(show).join('\n')}\n${bad.length} error${bad.length === 1 ? '' : 's'}` } }; } else {
    const user = new Map(); for (const n of javac.listOutputFiles()) { const b = javac.getOutputFile(n); user.set(n.replace(/^\//, '').replace(/\.class$/, ''), new Uint8Array(b.buffer, b.byteOffset, b.byteLength).slice()); }
    const warnings = [...notes, ...list.filter((d) => /warning/.test(d.kind) && d.file && d.line).map((d) => ({ ...d, kind: 'warning' })), ...use.flatMap((f) => habits(f, all[f], info[f].b))];
    value = { user, sources: all, names, warnings, log: warnings.map(show).join('\n'), wanted: starters(entry, names, info, user), gen: usesThreads(user) };
  }
  last = { key, value }; return value;
}
/** Mistakes that javac says nothing about, although nearly every beginner makes them. */
function habits(file, src, b) {
  const out = []; const lines = src.split('\n'); const clean = b.split('\n');
  clean.forEach((l, i) => { const raw = lines[i]; const m = /([=!]=)\s*$/.exec(l.slice(0, Math.max(0, raw.search(/[=!]=\s*"/) + 2))); if ((m && /[=!]=\s*"/.test(raw)) || /"\s*[=!]=(?!=)/.test(raw.replace(/\/\/.*/, '')) && /[=!]=/.test(l)) out.push({ kind: 'warning', file, line: i + 1, msg: 'texts are compared with ==, which asks whether they are the same object' }); });
  for (const m of b.matchAll(/^([ \t]*)(for|while|if)\s*\([^{};]*(?:;[^{};]*;[^{};]*)?\)\s*;[ \t]*\n?\s*\{/gm)) { const line = b.slice(0, m.index).split('\n').length; if (!(m[2] === 'while' && /\}\s*$/.test(b.slice(0, m.index)))) out.push({ kind: 'warning', file, line, msg: `the ; after ${m[2]} (...) ends it at once` }); }
  return out;
}
/** Classes of the started file first, the one with the name of the file before the others. */
function starters(entry, names, info, user) { const path = Object.keys(names).find((n) => names[n] === entry); const pack = (/\bpackage\s+([\w.]+)\s*;/.exec(info[entry].b) || [])[1]; const pre = pack ? pack.replace(/\./g, '/') + '/' : ''; return [pre + base(path), pre + base(entry), ...info[entry].types.map((t) => pre + t), ...[...user.keys()].filter((n) => !n.includes('$'))]; }

// ---- run ----
const zone = () => { try { const z = Intl.DateTimeFormat().resolvedOptions().timeZone; return z === 'Asia/Calcutta' ? 'Asia/Kolkata' : z; } catch { return 'UTC'; } };
async function play(c, { line, send: out, files = [], trace, door: more }) {
  const vm = machine(c.gen); if (more) more(vm); const o = new Output(out, () => { throw new Halt('limit'); }); vm.nameLocal = (f, n, member) => nameOf(c, f, n, member);
  const io = makeIO({ out: o, line: () => { o.flush(); return line(); }, files, system, zone: zone() }); let r; const file = (k) => { const n = Object.keys(c.names).find((x) => x.split('/').pop() === k.cf.source); return n ? c.names[n] : null; }; const tracer = trace ? new Tracer(vm, file, Object.values(c.sources).some((s) => /\bstatic\s*\{/.test(s))) : null; if (tracer) { const add = io.bytes; const text = io.text; io.bytes = (k, b) => { if (k === 'out') tracer.text += new TextDecoder().decode(b); add(k, b); }; io.text = (k, s) => { if (k === 'out') tracer.text += s; text(k, s); }; }
  const names = [...c.user.keys()].length ? c.sources : {}; const uses = (re) => extra && Object.values(names).some((s) => re.test(s)); const base2 = uses(/\bjava\.sql\b/) ? sqlDoor(vm, io) : null; if (uses(/\b(?:java\.awt|javax\.swing)\b/)) vm.door = door = windowDoor(vm, io, send);
  try { r = await execute(vm, { user: c.user, wanted: c.wanted, io, tracer }); } catch (e) { delete vms[c.gen]; throw e; } finally { vm.tracer = null; vm.door = null; door = null; } if (base2) base2.end(); try { o.flush(); } catch { /* the limit was already reported */ }
  const changed = [...io.touched].filter((p) => p.startsWith('/project/') && io.files.has(p)).map((p) => ({ path: p.slice(9), bytes: io.files.get(p) })); return { exit: r.exit, error: problem(c, r.error), files: changed, ...(tracer ? { steps: tracer.steps, nodes: tracer.nodes, lanes: tracer.lanes(), text: tracer.text } : {}) };
}
/** The name of the variable that was null: the word before .name( in that line, if there is only one. */
function nameOf(c, file, line, member) {
  if (!member || !line) return null; const f = Object.keys(c.names).find((n) => n.split('/').pop() === file); if (!f) return null; const l = bare(c.sources[c.names[f]]).split('\n')[line - 1] || ''; const m = member === '[' ? /([A-Za-z_$][\w$]*)\s*\[/g : new RegExp(`(?<![\\w$.)\\]]\\s*)([A-Za-z_$][\\w$]*)\\s*${member.replace(/[.($]/g, '\\$&').replace('\\.', '\\.\\s*').replace('\\(', '\\s*\\(')}${/\($/.test(member) ? '' : '\\b'}`, 'g');
  const found = new Set([...l.matchAll(m)].map((x) => x[1])); return found.size === 1 ? [...found][0] : null;
}
function problem(c, e) {
  if (!e) return null; const file = (f) => { const n = Object.keys(c.names).find((x) => x.split('/').pop() === f); return n ? c.names[n] : null; };
  if (e.kind === 'limit') return { type: 'OutputLimit', msg: 'the program printed too much', text: '... stopped here: the program printed too much ...', line: null };
  if (e.kind === 'steps') return { type: 'StepLimit', msg: 'only the first 2000 steps were recorded', text: '', line: null };
  if (e.kind === 'deadlock') return { type: 'Deadlock', msg: `these threads wait for each other: ${e.names.join(', ')}`, text: `stopped: these threads wait for each other and none can go on: ${e.names.join(', ')}`, line: null };
  if (e.kind === 'nomain') return { type: 'NoMain', msg: 'there is no main method', text: 'error: there is no method public static void main(String[] args) in this file', line: null };
  return { type: e.type, msg: e.msg, file: file(e.file), line: file(e.file) ? e.line : null, text: e.trace };
}
const JOBS = {
  /** Runs the @Test methods of one file. */
  async junit({ files, entry, code }) {
    const all = (files || []).filter((f) => f.path !== entry); const sources = { [entry]: code }; for (const f of all) if (/\.java$/i.test(f.path) && f.text !== undefined) sources[f.path] = f.text; await extras(sources); const first = compile(entry, sources); if (first.error) return first; const own = new Set([...bare(code).matchAll(TYPE)].map((m) => m[1])); const run = runner(new Map([...first.user].filter(([n]) => own.has(n.split('/').pop().split('$')[0])))); if (!run) return { error: null, results: [] };
    const file = entry.replace(/[^/]*$/, 'CtTests.java'); const c = compile(file, { ...sources, [file]: run.code }); if (c.error) return c; const results = []; let now = null; let out = '';
    const door = (vm) => bind(vm, 'org/junit/Ct', { 'begin(Ljava/lang/String;)V': (n) => { const [group, name] = vm.js(n).split(/[\u0001\u0002]/); now = { group, name, at: performance.now() }; out = ''; }, 'end(ILjava/lang/Throwable;)V': (state, t) => { const p = t === null ? null : problem(c, describe(vm, t)); if (!now.name && !p) return; results.push({ group: now.group, name: now.name || 'preparing', ok: state === 0, skip: state === 2, ms: Math.round(performance.now() - now.at), out: out.slice(0, 2000), error: p ? { type: p.type.split('.').pop(), msg: p.msg, file: p.file, line: p.line } : null }); } });
    const r = await play(c, { files: [{ path: entry, text: code }, ...all], line: () => null, send: (k, t) => { out += t; }, door }); return { error: r.error, results };
  },
  async run({ files, entry, code, stdin, trace }) {
    const all = (files || []).filter((f) => f.path !== entry); const sources = { [entry]: code }; for (const f of all) if (/\.java$/i.test(f.path) && f.text !== undefined) sources[f.path] = f.text;
    await extras(sources); const c = compile(entry, sources); if (c.error) return c; if (c.warnings.length) send({ type: 'warn', text: c.log + '\n' }); send({ type: 'status', text: 'running' });
    const preset = stdin ? [...stdin] : []; const ask = asker(send, sid);
    const r = await play(c, { trace, files: [{ path: entry, text: code }, ...all], line: () => { if (preset.length) { const l = preset.shift(); send({ type: 'echo', text: l }); return l; } return ask(); }, send: (type, t) => send({ type, text: t }) });
    return { ...r, warnings: c.warnings.map((n) => ({ type: 'Warning', msg: n.msg, file: n.file, line: n.line })) };
  },
  async tests({ code, tests }) { await extras({ code }); const c = compile('Main.java', { 'Main.java': code }); if (c.error) return { error: c.error, results: [] }; return { error: null, results: await judge(tests, async (io) => (await play(c, io)).error) }; },
};
self.onmessage = async ({ data }) => {
  if (data.job === 'event') { if (door) door.push(data); return; }
  if (data.job === 'boot') { low = !!data.low; boot(data.keep, data.warm); return; }
  await awake; await busy; sid = data.sid || '';
  try { send({ type: 'done', id: data.id, value: await JOBS[data.job](data) }); } catch (e) { send({ type: 'done', id: data.id, error: e instanceof Halt ? `Java stopped unexpectedly: ${e.value}` : noMemory(e) }); }
};
