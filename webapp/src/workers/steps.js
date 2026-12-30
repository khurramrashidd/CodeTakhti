// Records a JavaScript program that see/jstrace.js has prepared. Runs in the worker or in the page.
import { show } from './show.js';

export class Limit extends Error { constructor() { super('step limit'); this.name = 'StepLimit'; } }
export function recorder({ limit = 2000, types } = {}) {
  const steps = []; const nodes = []; const known = new Map(); const ids = new WeakMap(); let nextId = 1; let frames = []; let main = null; let micro = []; const timers = []; let say = 'The program runs from top to bottom.'; let text = ''; let nextFrame = 1; let task = 0;
  const plain = (v) => v === null || (typeof v !== 'object' && typeof v !== 'function'); const short = (v, n = 160) => { let r; try { r = plain(v) || !Object.keys(v).length ? show(v, 1) : show(v, 1); } catch { r = '?'; } return r.length > n ? r.slice(0, n - 3) + '...' : r; }; const kind = (v) => (v === null ? 'null' : Array.isArray(v) ? 'array' : typeof v !== 'object' ? typeof v : (v.constructor && v.constructor.name) || 'object');
  const link = (v, heap) => {
    if (plain(v)) return short(v, 46); if (typeof v === 'function') return `${v.name || 'function'}()`; if (v instanceof Date || v instanceof RegExp || v instanceof Error || v instanceof Promise) return short(v, 46); if (typeof Node !== 'undefined' && v instanceof Node) return `<${String(v.nodeName).toLowerCase()}>`; let id = ids.get(v); if (!id) { id = 'o' + nextId++; ids.set(v, id); } if (heap[id] !== undefined) return [id]; if (Object.keys(heap).length > 80) return '...'; heap[id] = 0; let node;
    try { if (Array.isArray(v) || ArrayBuffer.isView(v)) node = { k: 'seq', t: Array.isArray(v) ? 'Array' : v.constructor.name, n: v.length, it: Array.from(v).slice(0, 30).map((x) => link(x, heap)) }; else if (v instanceof Map) node = { k: 'map', t: 'Map', n: v.size, it: [...v].slice(0, 24).map(([a, b]) => [plain(a) ? short(a, 40) : link(a, heap), link(b, heap)]) }; else if (v instanceof Set) node = { k: 'set', t: 'Set', n: v.size, it: [...v].slice(0, 30).map((x) => link(x, heap)) }; else { const keys = Object.keys(v); node = { k: 'obj', t: kind(v), n: keys.length, it: keys.slice(0, 24).map((k) => [k, link(v[k], heap)]) }; } } catch { node = { k: 'obj', t: 'object', it: [] }; }
    const s = JSON.stringify(node); if (!known.has(s)) { known.set(s, nodes.length); nodes.push(node); } heap[id] = known.get(s); return [id];
  };
  const read = (get) => { const out = []; let l; try { l = get(); } catch { return out; } for (const [n, f] of l) { let v; try { v = f(); } catch { continue; } if (typeof v === 'function') continue; out.push([n, v]); } return out; };
  let busy = false; // while values are read, a getter of the program may run
  const snap = (...a) => { busy = true; try { take(...a); } finally { busy = false; } };
  const take = (line, file, ev, ret) => {
    if (steps.length >= limit) throw new Limit(); const heap = {}; const pics = frames.slice(-9).map((f) => [f.name, read(f.vars).map(([n, v]) => [n, kind(v), link(v, heap)])]); const top = frames[frames.length - 1]; const vars = top ? read(top.vars).slice(0, 40).map(([n, v]) => [n, (types && types(file, n)) || kind(v), short(v)]) : [];
    steps.push({ line, file, ev, stack: frames.map((f) => f.name).slice(-12), vars, frames: pics, heap, ret: ret === undefined ? null : ret, args: ev === 'line' && top ? top.args : undefined, o: text.length, loop: { say, micro: micro.map((m) => ({ text: m.text })), timers: timers.map((x) => ({ text: x.text })) } });
  };
  const S = {
    steps, nodes, used: () => task > 0, print(s) { if (text.length < 60000) text += s; }, text: () => text, reset() { frames = []; }, line: 0,
    at(f, line, vars, file) { if (busy) return; S.line = line; S.file = file; if (f === 0) { if (!main || frames[0] !== main) { main = main || { name: 'main', id: 0 }; frames = [main]; } main.vars = vars; frames.length = 1; } else { const i = frames.indexOf(f); if (i >= 0) frames.length = i + 1; else frames.push(f); f.vars = vars; } snap(line, file, 'line'); },
    in(name, line, file, vars) { const f = { name, vars, id: nextFrame++, args: '' }; if (busy) return f; f.args = read(vars).map(([n, v]) => `${n}=${short(v, 30)}`).join(', '); frames.push(f); return f; },
    ret(f, line, v) { if (busy) return v; const i = frames.indexOf(f); if (i >= 0) frames.length = i + 1; snap(line, S.file, 'return', short(v)); return v; },
    out(f) { if (busy) return; const i = frames.indexOf(f); if (i >= 0) frames.length = i; },
    gone(f, line, what, v) { if (what === 'await') { task++; micro.push({ f, text: `after await, line ${line}` }); } if (f) S.out(f); return v; },
    back(f, v, what) { if (what === 'await') { micro = micro.filter((m) => m.f !== f); say = `The function ${f ? f.name : 'main'} goes on after await.`; } if (f && !frames.includes(f)) frames.push(f); return v; },
    /** Timers and then() are watched, so that the waiting things can be shown. */
    watch(self) {
      const st = self.setTimeout; const ct = self.clearTimeout; const si = self.setInterval; const ci = self.clearInterval; const name = (f) => (f && f.name ? f.name : 'function'); const wrap = (real, clear, word) => (f, ms, ...a) => { task++; const t = { text: `${name(f)}, ${word} ${ms || 0} ms (line ${S.line})` }; timers.push(t); const id = real(typeof f !== 'function' ? f : (...x) => { if (word === 'after') timers.splice(timers.indexOf(t), 1); say = `A timer is over. ${name(f)} runs.`; frames = []; return f(...x); }, ms, ...a); t.id = id; return id; }; const stop = (clear) => (id) => { const i = timers.findIndex((t) => t.id === id); if (i >= 0) timers.splice(i, 1); clear(id); };
      self.setTimeout = wrap(st, ct, 'after'); self.setInterval = wrap(si, ci, 'every'); self.clearTimeout = stop(ct); self.clearInterval = stop(ci); const then = Promise.prototype.then; const own = (f, word) => { if (typeof f !== 'function' || !S.line) return f; const m = { text: `${name(f) === 'function' ? word : name(f)}, from line ${S.line}` }; micro.push(m); task++; return [m, (v) => { micro = micro.filter((x) => x !== m && x.pair !== m.pair); say = `A promise is ready. ${word === 'catch' ? 'catch' : 'then'} runs.`; frames = []; return f(v); }]; }; let inside = false;
      // eslint-disable-next-line no-extend-native
      Promise.prototype.then = function (a, b) { if (inside) return then.call(this, a, b); inside = true; try { const x = typeof a === 'function' ? own(a, 'then') : a; const y = typeof b === 'function' ? own(b, typeof a === 'function' ? 'then' : 'catch') : b; const pair = {}; if (Array.isArray(x)) x[0].pair = pair; if (Array.isArray(y)) { y[0].pair = pair; if (Array.isArray(x)) micro = micro.filter((m) => m !== y[0]); } return then.call(this, Array.isArray(x) ? x[1] : x, Array.isArray(y) ? y[1] : y); } finally { inside = false; } };
      return () => { self.setTimeout = st; self.clearTimeout = ct; self.setInterval = si; self.clearInterval = ci; Promise.prototype.then = then; };
    },
  }; return S;
}
