// Runs a compiled program (WebAssembly with WASI): text in and out, project files, exit codes.
// Shared by every language that compiles to such a program.
import { ConsoleStdout, Fd, wasi as W } from '@bjorn3/browser_wasi_shim';
import { Directory, PreopenDirectory, system, tree, watch } from './files.js';

const LIMIT = 400000; // characters of output before a program is stopped
export class Halt extends Error { constructor(error) { super(error.msg); this.error = error; } }
// Ends the running program at once. An ordinary JavaScript error could be caught by catch (...) in
// a C++ program, but a trap cannot, so the reason is noted and then a tiny program traps.
const TRAP = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([0, 97, 115, 109, 1, 0, 0, 0, 1, 4, 1, 96, 0, 0, 3, 2, 1, 0, 7, 5, 1, 1, 116, 0, 0, 10, 5, 1, 3, 0, 0, 11]))).exports.t;
let ended = null;
export function halt(error) { ended = ended || { error }; TRAP(); }

/** Collects output and sends it in small groups, so a busy loop cannot flood the screen. */
export class Output {
  constructor(send, full) { this.full = full; this.send = send; this.total = 0; this.sent = 0; this.buf = ''; this.kind = 'out'; this.at = 0; this.dec = { out: new TextDecoder(), err: new TextDecoder() }; }
  add(kind, bytes) {
    const text = typeof bytes === 'string' ? bytes : this.dec[kind].decode(bytes, { stream: true }); if (!text) return;
    if (kind !== this.kind) { this.flush(); this.kind = kind; }
    this.buf += text; this.total += text.length;
    // The first pieces go out at once; later ones wait a moment for more text.
    if (this.sent < 200 || this.buf.length > 4000 || performance.now() - this.at > 40) this.flush();
    if (this.total > LIMIT) { this.flush(); (this.full || halt)({ type: 'OutputLimit', msg: 'the program printed too much', text: '... stopped here: the program printed too much ...', line: null }); }
  }
  flush() { if (this.buf) { this.send(this.kind, this.buf); this.sent++; this.at = performance.now(); this.buf = ''; } }
}
class Input extends Fd {
  constructor(line) { super(); this.line = line; this.rest = new Uint8Array(); this.over = false; }
  fd_fdstat_get() { const s = new W.Fdstat(W.FILETYPE_CHARACTER_DEVICE, 0); s.fs_rights_base = BigInt(W.RIGHTS_FD_READ); return { ret: 0, fdstat: s }; }
  fd_filestat_get() { return { ret: 0, filestat: new W.Filestat(0n, W.FILETYPE_CHARACTER_DEVICE, 0n) }; }
  fill() { if (this.over) return false; const l = this.line(); if (l === null) { this.over = true; return false; } this.rest = new TextEncoder().encode(l + '\n'); return true; }
  fd_read(size) { if (!this.rest.length && !this.fill()) return { ret: 0, data: new Uint8Array() }; const data = this.rest.slice(0, size); this.rest = this.rest.slice(size); return { ret: 0, data }; }
  /** One key for getch(): the first letter of the next line. An empty line counts as Enter. */
  key() { if (!this.rest.length && !this.fill()) return -1; const c = this.rest[0]; this.rest = this.rest.length > 2 ? this.rest.slice(1) : new Uint8Array(); return c === 10 ? 13 : c; }
}

/**
 * module: the compiled program. line(): next line of input or null at the end. send(kind, text): output.
 * imports(io): extra functions the language needs. Returns { exit, files, trap }.
 * args, env: for the program. disk: { project, tmp } makes a whole disk with these folders, which
 * stays between runs. tune(system, io): changes to the system calls. body: bytes on the input instead of typed lines. raw: collect the output as bytes.
 */
export async function runProgram(module, { files = [], name = 'program', args, env = [], disk, body, raw, line, send, imports, clear, tune }) {
  const out = new Output(send); const root = disk ? disk.project : tree(files); const changes = watch(root); const kept = []; let room = 24e6;
  const input = new Input(() => { out.flush(); return line(); }); if (body) { input.rest = body; input.over = true; }
  const w = system({ args: args || [name], env: [...(env.some((e) => e.startsWith('TZ=')) ? [] : ['TZ=UTC']), ...env], at: () => instance.exports.memory.buffer, nap: () => out.flush(), fds: [input, new ConsoleStdout(raw ? (b) => { kept.push(b); room -= b.length; if (room < 0) halt({ type: 'OutputLimit', msg: 'the page became too large', text: 'the page became too large', line: null }); } : (b) => out.add('out', b)), new ConsoleStdout((b) => out.add('err', b)), disk ? new PreopenDirectory('/', new Map([['project', new Directory(disk.project)], ['tmp', new Directory(disk.tmp)]])) : new PreopenDirectory('.', root)] });
  const io = { memory: () => instance.exports.memory.buffer, key: (echo) => { out.flush(); const k = input.key(); if (echo && k > 31) out.add('out', new Uint8Array([k])); return k; }, clear: () => { out.flush(); clear && clear(); }, warn: (text) => { out.flush(); send('warn', text); } };
  const sys = w.wasiImport; ended = null; sys.proc_exit = (code) => { ended = ended || { code }; TRAP(); };
  tune && tune(w, { memory: io.memory, flush: () => out.flush(), changes });
  // Time spent by the program itself, for clock().
  const born = performance.now(); const clock = sys.clock_time_get; sys.clock_time_get = (id, p, ptr) => { if (id < 2) return clock(id, p, ptr); new DataView(io.memory()).setBigUint64(ptr, BigInt(Math.round((performance.now() - born) * 1e6)), true); return 0; };
  const instance = await WebAssembly.instantiate(module, { wasi_snapshot_preview1: sys, ...(imports ? imports(io) : {}) });
  let exit = 0; let trap = null;
  try { exit = w.start(instance) || 0; } catch (e) { if (ended) { if (ended.error) trap = new Halt(ended.error); else exit = ended.code; } else trap = e; }
  try { out.flush(); } catch { /* the limit was already reported */ }
  return { exit, trap, files: changes(), raw: kept };
}
/** Compares what was printed with what was expected, forgiving spaces at the end of lines. */
export const sameText = (a, b) => { const n = (s) => s.trim().split('\n').map((l) => l.trimEnd()).join('\n'); return n(a) === n(b); };
const plain = (s) => s.split('\n').map((l) => l.replace(/^(?:[^:?\n]*[A-Za-z][^:?\n]*[:?=][ \t]*)+/, '')).join('\n'); // "Sum: 5" counts as 5
/**
 * Runs a program once for each test. run({ line, send }) gives its error or null.
 * Questions such as "Enter a number: " are not counted as output: nothing printed before the
 * first input can be the answer, and later a question is the unfinished line before reading.
 */
export async function judge(tests, run) {
  const results = [];
  for (const t of tests) {
    const lines = t.stdin ? t.stdin.split('\n') : []; let all = ''; let bare = ''; let asked = false;
    const error = await run({ line: () => { bare = asked ? bare.slice(0, bare.lastIndexOf('\n') + 1) : ''; asked = true; return lines.length ? lines.shift() : null; }, send: (k, x) => { if (k === 'out') { all += x; bare += x; } } });
    results.push({ ok: !error && [all, bare, plain(bare)].some((x) => sameText(x, t.want)), got: bare.slice(0, 600), error });
  }
  return results;
}
/** Waits for a line typed by the person. null means that there is no more input. */
export function asker(send, sid) {
  let n = 0;
  return () => {
    if (!sid) return null;
    const i = n++; send({ type: 'ask', n: i });
    for (;;) {
      const x = new XMLHttpRequest(); x.open('GET', `/__stdin?sid=${sid}&n=${i}&t=${Date.now()}`, false); x.send();
      const c = x.responseText[0]; if (c === 'D') return x.responseText.slice(1); if (c === 'C') return null; if (c !== 'W') throw new Error('Typing input is not available');
    }
  };
}
