// Starts, feeds and stops the run engines, one for each language.
import { call } from './lib/bridge.js';
import { settings } from './lib/store.js';
import { LANGS } from './langs.js';

/** Visitors that still wait when a program ends. */
const leave = (j) => { if (j.visits) { const all = [...j.visits.values()]; j.visits.clear(); for (const f of all) f(null); } };
class Engine {
  constructor(kind, { worker, module, compiler }) { Object.assign(this, { kind, url: worker, module, compiler }); this.keep = null; this.w = null; this.job = null; this.next = 1; this.warm = false; this.idleTimer = 0; }
  start() {
    if (this.w) return;
    makeRoom(this.kind);
    this.warm = false;
    const w = (this.w = new Worker(this.url, this.module ? { type: 'module' } : undefined));
    w.onmessage = ({ data }) => { if (this.w === w) this.on(data); };
    if (this.compiler) w.postMessage({ job: 'boot', keep: this.keep, cpp: settings.lastLang === 'cpp', warm: !this.keep && !settings.low, low: settings.low });
    w.onerror = (e) => { if (this.w === w) this.on({ type: 'fatal', text: e.message || 'The engine could not start' }); };
  }
  on(m) {
    if (m.type === 'keep') { if (!settings.low) this.keep = m.keep; return; } // a loaded compiler, handed to the next worker after Stop
    if (m.type === 'ready') { this.warm = true; this.job && this.job.on.ready && this.job.on.ready(); return; }
    const j = this.job;
    if (m.type === 'fatal') { this.kill(); j && j.reject(new Error(m.text)); return; }
    if (!j) return;
    if (m.type === 'reply') { const f = j.visits && j.visits.get(m.id); if (f) { j.visits.delete(m.id); f(m.bytes); } return; }
    if (m.type === 'done') {
      if (m.id !== j.id) return;
      this.job = null; clearTimeout(j.timer); leave(j);
      if (m.error) j.reject(new Error(m.error)); else j.resolve(m.value);
      this.rest();
    } else if (m.type === 'ask') { j.ask = m.n; j.on.ask && j.on.ask(); } else if (j.on[m.type]) j.on[m.type](m);
  }
  /** limit: milliseconds after the engine is ready before the job counts as stuck. */
  run(data, on = {}, limit = 0, transfer) {
    if (this.job) this.stop();
    clearTimeout(this.idleTimer);
    this.start();
    const sid = Math.random().toString(36).slice(2);
    return new Promise((resolve, reject) => {
      const j = (this.job = { id: this.next++, sid, on, resolve, reject });
      if (limit) {
        const arm = () => { j.timer = setTimeout(() => { if (this.job === j) this.stop('timeout'); }, limit); };
        if (this.warm) arm(); else { const old = on.ready; on.ready = () => { old && old(); arm(); }; }
      }
      this.w.postMessage({ ...data, id: j.id, sid }, transfer || []);
    });
  }
  /** A request for a program that is a web server. Gives the bytes of its answer, or null when it is not running. */
  visit(data) {
    const j = this.job; if (!j) return Promise.resolve(null); j.visits = j.visits || new Map(); j.net = j.net || 0; const id = `v${this.next++}`;
    return new Promise((r) => { const timer = setTimeout(() => { if (j.visits.delete(id)) r('timeout'); }, 30000); j.visits.set(id, (b) => { clearTimeout(timer); r(b); }); call('stdin.put', { sid: j.sid + '-net', n: String(j.net++), text: JSON.stringify({ id, data }) }); });
  }
  answer(text) {
    const j = this.job;
    if (!j || j.ask === undefined) return false;
    const n = j.ask; j.ask = undefined;
    call('stdin.put', { sid: j.sid, n: String(n), text });
    return true;
  }
  /** Tells a program that reads until the end that nothing more will be typed. */
  endInput() { const j = this.job; if (!j || j.ask === undefined) return; j.ask = undefined; call('stdin.cancel', { sid: j.sid }).catch(() => {}); }
  get waiting() { return !!this.job && this.job.ask !== undefined; }
  stop(why = 'stopped') {
    const j = this.job; this.job = null;
    if (j) { clearTimeout(j.timer); for (const s of j.visits ? ['', '-net'] : ['']) call('stdin.cancel', { sid: j.sid + s }).catch(() => {}); }
    this.end();
    if (j) { leave(j); j.resolve({ stopped: why }); }
  }
  /** A message for the program that is running, such as a click in its window. */
  tell(m) { if (this.job && this.w) this.w.postMessage(m); }
  /** After Stop only the program has to go. */
  end() { this.kill(); }
  kill() { if (this.w) this.w.terminate(); this.w = null; this.warm = false; }
  /** In low-memory mode the engine is released soon after it is no longer used. */
  rest() { if (settings.low) this.idleTimer = setTimeout(() => { if (!this.job) { this.kill(); this.keep = null; } }, 30000); }
}
/** The TypeScript compiler, in a worker of its own. It also helps while you type. */
class Mind {
  constructor() { this.w = null; this.asked = new Map(); this.next = 1; this.ready = false; this.late = []; }
  start() {
    if (this.w) return; makeRoom('ts'); const w = (this.w = new Worker('/ts-worker.js'));
    const gone = (text) => { if (this.w === w) { this.kill(text); } };
    w.onmessage = ({ data }) => { const a = this.asked.get(data.n); if (!a) return; this.asked.delete(data.n); if (data.error !== undefined) a[1](new Error(data.error)); else a[0](data.value); };
    w.onerror = (e) => gone(e.message || 'TypeScript could not start'); this.ask('boot').then(() => { if (this.w !== w) return; this.ready = true; for (const f of this.late.splice(0)) f(); }, (e) => gone(e.message));
  }
  ask(job, data) { this.start(); const n = this.next++; return new Promise((ok, no) => { this.asked.set(n, [ok, no]); this.w.postMessage({ ...data, job, n }); }).finally(() => { clearTimeout(this.idle); if (settings.low) this.idle = setTimeout(() => { if (!this.asked.size && !engines.ts.job) this.kill(); }, 30000); }); }
  kill(why = 'stopped') { if (this.w) this.w.terminate(); this.w = null; this.ready = false; this.late = []; const open = [...this.asked.values()]; this.asked.clear(); for (const a of open) a[1](new Error(why)); }
}
/** Checks and converts the program first, then runs it as JavaScript. */
class TypedEngine extends Engine {
  constructor(kind, l) { super(kind, l); this.mind = new Mind(); }
  get warm() { return !!this.mind && this.mind.ready; } set warm(v) { /* the compiler decides */ }
  start() { super.start(); this.mind.start(); }
  on(m) { if (m.type !== 'ready') super.on(m); } // here only the compiler takes time to start
  run(data, on = {}, limit = 0) {
    if (this.job) this.stop(); clearTimeout(this.idleTimer); this.start(); if (!this.warm && on.ready) this.mind.late.push(on.ready);
    return new Promise((resolve, reject) => {
      const j = (this.job = { id: 0, sid: '', on, resolve, reject, compiling: true }); const tests = data.job === 'tests';
      const files = Object.fromEntries((data.files || []).filter((f) => f.text !== undefined && /\.([cm]?[jt]sx?|json)$/i.test(f.path)).map((f) => [f.path, f.text])); if (data.entry) files[data.entry] = data.code;
      this.mind.ask(tests ? 'tests' : 'compile', { files, entry: data.entry, code: data.code, tests: data.tests, trace: !!data.trace }).then(async (made) => {
        if (this.job !== j) return; if (data.trace && made.mods) { const { instrument } = await import('./see/jstrace.js'); const { original } = await import('./lib/srcmap.js'); for (const [f, m] of Object.entries(made.mods)) if (m.code) m.code = instrument(m.code, { file: f, system: true, line: (l, c) => original(m.map, l, c).line, hide: (n) => /^(exports|context)_\d+$|^__moduleName$|_\d+$/.test(n) }).code; if (this.job !== j) return; } this.job = null; if (made.error) { this.rest(); resolve(made); return; }
        super.run(tests ? { job: 'moduleTests', ...made, tests: data.tests } : { job: 'modules', ...made, stdin: data.stdin, trace: data.trace }, on, limit).then(resolve, reject);
      }, (e) => { if (this.job === j) { this.job = null; reject(e); } });
    });
  }
  end() { if (this.w) this.w.terminate(); this.w = null; }
  stop(why) { const slow = this.job && this.job.compiling; super.stop(why); if (slow) this.mind.kill(); }
  kill() { this.end(); if (this.mind) this.mind.kill(); }
}
export const engines = {};
for (const [k, l] of Object.entries(LANGS)) engines[k] = l.shares ? engines[l.shares] : new (l.typed ? TypedEngine : Engine)(k, l); // C and C++ share one compiler
engines.sql = new Engine('sql', { worker: '/sql-worker.js' });
const all = [...new Set(Object.values(engines))];
export const running = () => all.find((e) => e.job) || null;
/** Two big engines at once are too much for many phones, so an idle one makes room for the next. */
let ram = 0; export const setRam = (mb) => { ram = mb || 0; };
function makeRoom(kind) {
  if (!LANGS[kind] || kind === 'js' || !(settings.low || (ram && ram < 4500))) return;
  for (const k of Object.keys(LANGS)) if (engines[k] !== engines[kind] && k !== 'js' && !engines[k].job) { engines[k].kill(); engines[k].keep = null; }
}
