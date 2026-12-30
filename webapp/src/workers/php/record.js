// Turns the reports of steps.php into the steps that all languages share.
export class PhpRecorder {
  constructor(table) { this.table = table; this.steps = []; this.nodes = []; this.index = new Map(); }
  intern(n) { const k = JSON.stringify(n); let i = this.index.get(k); if (i === undefined) { i = this.nodes.length; this.nodes.push(n); this.index.set(k, i); } return i; }
  /** Gives true when there were too many steps. */
  line(text, printed) {
    const m = JSON.parse(text); if (m.over) return true; if (m.look) return false; const at = this.table[m.l] || { file: '', line: 0 }; const n = m.n || {}; const heap = {}; for (const [id, x] of Object.entries(n)) { if (x.n === null) delete x.n; heap[id] = this.intern(x); }
    const show = (v, d = 0) => { if (!Array.isArray(v)) return v; const x = n[v[0]]; if (!x || d > 2) return '...'; if (x.k === 'val') return show(x.it[0], d); const more = x.n > x.it.length ? ', ...' : ''; if (x.k === 'seq') return `[${x.it.map((y) => show(y, d + 1)).join(', ')}${more}]`; if (x.k === 'map') return `[${x.it.map(([k, y]) => `${k} => ${show(y, d + 1)}`).join(', ')}${more}]`; return `${x.t}(${x.it.map(([k, y]) => `${k}: ${show(y, d + 1)}`).join(', ')})`; };
    const frames = m.f.map(([fn, vars]) => [fn, vars.map(([k, t, v]) => [k === 'this' ? '$this' : `$${k}`, t, v])]); const top = frames[frames.length - 1]; this.steps.push({ line: at.line, file: at.file, ev: m.k === 'r' ? 'return' : m.k === 'c' ? 'call' : 'line', stack: frames.map((f) => f[0]), vars: top[1].map(([k, t, v]) => [k, t, show(v)]), ret: m.r, o: printed, frames, heap }); return false;
  }
}
