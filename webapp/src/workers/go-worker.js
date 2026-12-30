// Go on the phone: the real compiler and linker of Go build the program, which then runs here.
import { ZSTDDecoder } from 'zstddec';
import { runProgram, judge, asker, halt, Halt } from './program.js';
import { flat, tree } from './files.js';
import { Builder } from './go/build.js';
import { goSystem } from './go/host.js';
import { Recorder } from './go/trace.js';

const send = (m, t) => self.postMessage(m, t || []);
let builder = null; let wake; const awake = new Promise((r) => { wake = r; }); let sid = ''; let zip = null; let warm = null; const usr = new Map();
const zone = (() => { try { const z = Intl.DateTimeFormat().resolvedOptions().timeZone; return z === 'Asia/Calcutta' ? 'Asia/Kolkata' : z; } catch { return 'UTC'; } })();
async function unpack(name) { const r = await fetch('/go/' + name); if (!r.ok) throw new Error('Go is missing from this copy of the app'); const b = new Uint8Array(await r.arrayBuffer()); zip ||= (async () => { const z = new ZSTDDecoder(); await z.init(); return z; })(); const z = await zip; const v = new DataView(b.buffer); const kind = b[4] >> 6; const at = 5 + (b[4] & 32 ? 0 : 1); const size = kind === 3 ? Number(v.getBigUint64(at, true)) : kind === 2 ? v.getUint32(at, true) : kind === 1 ? v.getUint16(at, true) + 256 : b[at]; return z.decode(b, size); }
async function boot(keep, early) {
  try {
    let first = keep && keep.first; let tools = keep && keep.tools; const plan = keep ? keep.plan : JSON.parse(new TextDecoder().decode(await unpack('plan.zst'))); if (!tools) tools = await WebAssembly.compile(await unpack('tools.zst'));
    builder = new Builder(tools, plan, async (n) => { if (n === 0 && first) return first; const b = await unpack(`lib${n}.zst`); if (n === 0) { first = b; send({ type: 'keep', keep: { tools, plan, first } }); } return b; }); send({ type: 'keep', keep: { tools, plan, first } }); // the common packages stay unpacked for the next start
    wake(); send({ type: 'ready' });
    if (early) warm = builder.build({ entry: 'main.go', files: [{ path: 'main.go', text: 'package main\n\nimport (\n\t"fmt"\n\t"os"\n\t"sort"\n\t"strings"\n)\n\ntype p struct{ n string }\n\nfunc (x p) String() string { return strings.ToUpper(x.n) }\n\nfunc main() {\n\ta := []p{{"b"}, {"a"}}\n\tsort.Slice(a, func(i, j int) bool { return a[i].n < a[j].n })\n\tm := map[string]int{"x": 1}\n\tfmt.Fprintf(os.Stdout, "%v %v\\n", a, m)\n}\n' }] }).then((r) => r.module && run(r.module, { project: tree([]), tmp: new Map() }, { line: () => null, send() {} })).catch(() => {}); // the first build would be slower
  } catch (e) { send({ type: 'fatal', text: /memory/i.test(e.message) ? 'This phone does not have enough free memory for Go. Close other apps and try again.' : e.message }); }
}

// ---- running ----
const tidy = (s) => s.replaceAll('/project/', ''); const BAD = /^(?:panic: |fatal error: |runtime: goroutine stack exceeds|runtime: out of memory)/m;
/** What Go wrote when it stopped: the reason, and the place in the person's own files. Functions of the library are left out. */
function crash(text, own) {
  const lines = tidy(text).split('\n'); const kept = []; for (let i = 0; i < lines.length; i++) { const f = /^\t([^\s:]+\.(?:go|s)):\d+/.exec(lines[i + 1] || ''); if (f && !own.has(f[1])) { i++; continue; } kept.push(lines[i].replace(/ fp=0x\S+.*$/, '')); } const t = kept.join('\n').replace(/^goroutine \d+ .*:\n(?=\n|$|goroutine)/gm, '').replace(/\n{3,}/g, '\n\n'); const over = /goroutine stack exceeds/.test(t); const m = over ? ['', 'fatal error', 'stack overflow: a function calls itself without end'] : /^(panic|fatal error): ([^\n]*(?:\n(?!\s*(?:goroutine|\[signal|panic:))[^\n]+)*)/m.exec(t); const err = /^panic: (.*) \[recovered.*\]/m.exec(t);
  const at = /^\t([^\s/][^\s:]*\.go):(\d+)/gm; let place = null; for (let x; (x = at.exec(t));) if (!/^ct_/.test(x[1])) { place = x; break; }
  const frames = t.split('\n'); let short = t.trim(); if (frames.length > 26) short = [...frames.slice(0, 18), '...', '(' + (frames.length - 18) + ' more lines)'].join('\n'); const msg = (m ? m[2] : t.split('\n')[0]).replace(/^runtime error: /, '').replace(/ \[recovered.*\]$/, '');
  return { type: m && m[1] === 'fatal error' ? 'Fatal' : 'Panic', msg: err ? err[1].replace(/^runtime error: /, '') : msg, file: place ? place[1] : null, line: place ? +place[2] : null, text: short };
}
/** Calls that go too deep end the program from outside. The names of the functions are still known. */
function deep(e, own) { const f = /\bmain\.([\w.()*]+)/.exec(e.stack || ''); const name = f ? f[1].replace(/^_+(\w+?)_+\./, '$1.') : ''; const last = name.split('.').pop(); let place = null; for (const [path, text] of own) { const i = last ? text.search(new RegExp(`^func\\s+(\\([^)]*\\)\\s*)?${last}\\s*[([]`, 'm')) : -1; if (i >= 0) { place = { file: path, line: text.slice(0, i).split('\n').length }; break; } } return { type: 'Fatal', msg: 'stack overflow', file: null, line: null, ...place, text: `fatal error: stack overflow${name ? `: ${name} calls itself too often` : ''}` }; }
async function run(module, disk, { line, send: out, env = [], args = [], server, wait, reply, saved, extra, rec }) {
  const own = new Map([...flat(disk.project)].filter(([n]) => n.endsWith('.go')).map(([n, b]) => [n, new TextDecoder().decode(b)])); for (const f of extra || []) own.set(f.path, f.text); let held = ''; let bad = false; let tail = '';
  const r = await runProgram(module, {
    disk, line, args: ['program', ...args], env: ['PWD=/project', 'TZ=' + zone, 'HOME=/project', 'TMPDIR=/tmp', ...env],
    send: (k, t) => { if (k !== 'err') { tail = (tail + t).slice(-4000); out(k, t); return; } if (bad) { held += t; return; } const at = t.search(BAD); if (at < 0) { out('err', tidy(t)); return; } if (at) out('err', tidy(t.slice(0, at))); bad = true; held = t.slice(at); },
    tune: (w, io) => goSystem(w, { ...io, server, usr, wait: wait || ((ms) => { if (ms > 0) nap(ms); return null; }), reply: reply || (() => {}), saved: saved || (() => {}), told: rec ? (text, printed) => { if (rec.line(text, printed)) { io.flush(); halt({ type: 'StepLimit', msg: 'only the first 2000 steps were recorded', text: '', line: null }); } } : null }),
  });
  const files = (r.files || []); let error = null; if (r.trap) error = r.trap instanceof Halt ? r.trap.error : /call stack/i.test(r.trap.message) ? deep(r.trap, own) : { type: 'Crash', msg: r.trap.message, line: null, text: 'the program stopped: ' + r.trap.message }; else if (bad && r.exit) error = crash(held, own); else if (held) out('err', tidy(held));
  const odd = /%!(?:[a-zA-Z%]?\([^)\n]*\)?|\(EXTRA[^\n]*)/.exec(tail); return { error, exit: r.exit, files, warnings: odd ? [{ type: 'Printf', msg: odd[0].slice(0, 120), line: null, file: null }] : [] };
}
/** Sleeps without using the processor, if the app can hold a request for that time. */
function nap(ms) { if (sid) { try { const x = new XMLHttpRequest(); x.open('GET', `/__stdin?sid=${sid}-nap&n=0&w=${Math.round(ms)}&t=${Math.random()}`, false); x.send(); if (x.responseText[0] === 'W') return; } catch { /* wait below */ } } const end = performance.now() + ms; while (performance.now() < end) { /* wait */ } }
const fromB64 = (s) => Uint8Array.from(atob(s), (c) => c.charCodeAt(0));

// ---- answers to practice problems ----
const HEAD = 'package main\n\n';
async function answer(module, t, extra) {
  const tmp = new Map(); const r = await run(module, { project: new Map(), tmp }, { line: () => null, send() {}, env: ['CT_ARGS=' + JSON.stringify(t.args)], extra }); const read = (n) => (tmp.has(n) ? new TextDecoder().decode(tmp.get(n).data) : null); if (r.error) return { ok: false, got: '', error: r.error };
  const wrongType = read('ct.bad'); if (wrongType) return { ok: false, got: '', error: { type: 'Signature', msg: `${t.fn}: ${wrongType}`, line: null, file: null, text: `${t.fn}: ${wrongType}` } }; const out = read('ct.out'); if (out === null) return { ok: false, got: '', error: { type: 'Exit', msg: 'the program ended before your function was finished', line: null, text: 'the program ended before your function was finished' } };
  const cut = out.indexOf('\n'); return { ok: same(JSON.parse(out.slice(0, cut)), t.want), got: out.slice(cut + 1).slice(0, 600), error: null };
}
const none = (x) => x === null || (typeof x === 'object' && !Object.keys(x).length);
const same = (a, b) => {
  if (typeof a === 'number' && typeof b === 'number') return a === b || Math.abs(a - b) < 1e-6; if (none(a) && none(b)) return true; if (a === null || b === null || typeof a !== 'object' || typeof b !== 'object') return a === b;
  if (Array.isArray(a) !== Array.isArray(b)) return false; const k = Object.keys(a); return k.length === Object.keys(b).length && k.every((x) => x in b && same(a[x], b[x]));
};

const JOBS = {
  async run({ files, entry, code, stdin, server, trace }) {
    send({ type: 'status', text: 'compiling' }); const all = [...(files || []).filter((f) => f.path !== entry), { path: entry, text: code }]; const made = await builder.build({ entry, files: all, record: trace ? 'steps' : undefined }); if (made.error) return { error: made.error, warnings: [], files: [] };
    send({ type: 'status', text: 'running' }); let shown = ''; const preset = stdin ? [...stdin] : []; const line = asker(send, sid); const test = /_test\.go$/.test(entry); let n = 0; const net = sid + '-net';
    const rec = trace ? new Recorder(made.table) : null; const wait = !server ? null : (ms) => { if (!sid) { if (ms > 0) nap(ms); return null; } const x = new XMLHttpRequest(); x.open('GET', `/__stdin?sid=${net}&n=${n}&w=${ms}&t=${Math.random()}`, false); x.send(); const c = x.responseText[0]; if (c !== 'D') return null; n++; const m = JSON.parse(x.responseText.slice(1)); return { id: m.id, bytes: fromB64(m.data) }; };
    const r = await run(made.module, { project: tree(all), tmp: new Map() }, { server, wait, rec, reply: (a) => send({ type: 'reply', ...a }), saved: (list) => send({ type: 'files', files: list }), args: test ? ['-test.v=true'] : [], line: () => { if (preset.length) { const l = preset.shift(); send({ type: 'echo', text: l }); return l; } return line(); }, send: (type, text) => { if (rec && type === 'out') shown += text; send({ type, text }); } }); if (test && !r.error && r.exit) r.failed = true; return rec ? { ...r, steps: rec.steps, nodes: rec.nodes, lanes: rec.lanes(), text: shown } : r;
  },
  /** Runs the tests and says which statements were reached. */
  async cover({ files, entry, code }) {
    const all = [...(files || []).filter((f) => f.path !== entry), { path: entry, text: code }]; const made = await builder.build({ entry, files: all, record: 'cover' }); if (made.error) return { error: made.error }; const rec = new Recorder(made.table); let out = ''; const r = await run(made.module, { project: tree(all), tmp: new Map() }, { rec, args: ['-test.v=true'], line: () => null, send: (k, t) => { out += t; } }); return { error: r.error, failed: !!r.exit, out, files: made.table.files, places: made.table.at.map((p, i) => ({ f: p.f, l: p.l, to: p.to, ok: rec.covered.has(i) })) };
  },
  /** Runs the benchmarks of a file. */
  async bench({ files, entry, code, time }) {
    const all = [...(files || []).filter((f) => f.path !== entry), { path: entry, text: code }]; const made = await builder.build({ entry, files: all, bench: true }); if (made.error) return { error: made.error }; let out = ''; const r = await run(made.module, { project: tree(all), tmp: new Map() }, { args: ['-test.bench=.', '-test.run=^$', `-test.benchtime=${time || '300ms'}`, '-test.benchmem'], line: () => null, send: (k, t) => { out += t; send({ type: 'out', text: t }); } }); return { error: r.error, failed: !!r.exit, out };
  },
  async tests({ code, tests }) {
    let text = code; let more = 0; if (!/^\s*(?:\/\/[^\n]*\n\s*|\/\*[\s\S]*?\*\/\s*)*package\s/.test(text)) { text = HEAD + text; more = 2; } const back = (e) => (e && more && e.line ? { ...e, line: Math.max(1, e.line - more) } : e); const fn = (tests.find((t) => t.fn) || {}).fn; const files = [{ path: 'solution.go', text }]; let extra;
    if (fn) { if (!new RegExp(`^func\\s+${fn}\\s*[([]`, 'm').test(text)) return { error: { type: 'NotFound', msg: `${fn} is not defined`, file: null, line: null, text: `error: your answer has no function with the name ${fn}` }, results: [] }; extra = [{ path: 'ct_check.go', text: `package main\n\nimport "codetakhti/check"\n\nfunc init() { check.Run(${fn}) }\n${/^func\s+main\s*\(/m.test(text) ? '' : '\nfunc main() {}\n'}` }]; }
    const made = await builder.build({ entry: 'solution.go', files, extra }); if (made.error) return { error: back(made.error), results: [] }; const results = [];
    for (const t of tests) { let r; if (t.fn) r = await answer(made.module, t, files); else [r] = await judge([t], async (io) => (await run(made.module, { project: new Map(), tmp: new Map() }, { ...io, extra: files })).error); r.error = back(r.error); results.push(r); } return { error: null, results };
  },
  async format({ files, path }) { return builder.format(files, path); },
};
self.onmessage = async ({ data }) => {
  if (data.job === 'boot') { boot(data.keep, data.warm); return; }
  await awake; await warm; warm = null; sid = data.sid || '';
  try { send({ type: 'done', id: data.id, value: await JOBS[data.job](data) }); } catch (e) { send({ type: 'done', id: data.id, error: String((e && e.message) || e) }); }
};
