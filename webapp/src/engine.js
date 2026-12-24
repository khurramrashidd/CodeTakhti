// Starts, feeds and stops the three run engines.
import { call } from './lib/bridge.js';
import { settings } from './lib/store.js';

const URLS = { py: '/py-worker.js', js: '/js-worker.js', sql: '/sql-worker.js' };
class Engine {
  constructor(kind) { this.kind = kind; this.w = null; this.job = null; this.next = 1; this.warm = false; this.idleTimer = 0; }
  start() {
    if (this.w) return;
    this.warm = false;
    const w = (this.w = new Worker(URLS[this.kind], this.kind === 'py' ? { type: 'module' } : undefined));
    w.onmessage = ({ data }) => { if (this.w === w) this.on(data); };
    w.onerror = (e) => { if (this.w === w) this.on({ type: 'fatal', text: e.message || 'The engine could not start' }); };
  }
  on(m) {
    if (m.type === 'ready') { this.warm = true; this.job && this.job.on.ready && this.job.on.ready(); return; }
    const j = this.job;
    if (m.type === 'fatal') { this.kill(); j && j.reject(new Error(m.text)); return; }
    if (!j) return;
    if (m.type === 'done') {
      if (m.id !== j.id) return;
      this.job = null; clearTimeout(j.timer);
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
  answer(text) {
    const j = this.job;
    if (!j || j.ask === undefined) return false;
    const n = j.ask; j.ask = undefined;
    call('stdin.put', { sid: j.sid, n: String(n), text });
    return true;
  }
  get waiting() { return !!this.job && this.job.ask !== undefined; }
  stop(why = 'stopped') {
    const j = this.job; this.job = null;
    if (j) { clearTimeout(j.timer); call('stdin.cancel', { sid: j.sid }).catch(() => {}); }
    this.kill();
    if (j) j.resolve({ stopped: why });
  }
  kill() { if (this.w) this.w.terminate(); this.w = null; this.warm = false; }
  /** In low-memory mode the engine is released soon after it is no longer used. */
  rest() { if (settings.low) this.idleTimer = setTimeout(() => { if (!this.job) this.kill(); }, 30000); }
}
export const py = new Engine('py');
export const js = new Engine('js');
export const sql = new Engine('sql');
export const engines = { py, js, sql };
export const running = () => [py, js, sql].find((e) => e.job) || null;
