// Turns what a recorded Go program reports (engines/go/trace.go) into the steps that all languages share.
const isLink = Array.isArray; const RUN = 1; const WAIT = 2; const READY = 3; const GONE = 4; const PASS = 5; const PUT = 6; const TAKE = 7;
// Why a goroutine waits: the numbers of waitReason in Go 1.27 (runtime2.go).
const WHY = { 14: 'sleep', 15: 'a nil channel', 16: 'a nil channel', 17: 'select', 18: 'select', 19: 'receive', 20: 'send', 21: 'Cond.Wait', 22: 'Lock', 23: 'RLock', 24: 'Lock', 25: 'Wait' };
export class Recorder {
  constructor(table) { this.t = table; this.steps = []; this.nodes = []; this.index = new Map(); this.rows = new Map(); this.links = []; this.tick = 0; this.over = false; this.names = new Map(); this.uses = new Map(); this.moves = []; this.covered = new Set(); }
  intern(n) { const k = JSON.stringify(n); let i = this.index.get(k); if (i === undefined) { i = this.nodes.length; this.nodes.push(n); this.index.set(k, i); } return i; }
  who(g) { return this.names.get(g) || (g === 1 ? 'main' : `goroutine ${g}`); }
  name(g, fn) { if (this.names.has(g)) return; const base = g === 1 ? 'main' : fn.replace(/^main\.(?=func)/, ''); const n = (this.uses.get(base) || 0) + 1; this.uses.set(base, n); this.names.set(g, n === 1 ? base : `${base} (${n})`); }
  row(g) { let r = this.rows.get(g); if (!r) { r = { g, parts: [], state: '', why: '', from: 0, real: false }; this.rows.set(g, r); } return r; }
  state(g, now, why = '') { const r = this.row(g); if (r.state === now && r.why === why) return; if (r.state && this.tick > r.from) r.parts.push({ from: r.from, to: this.tick, kind: r.state, why: r.why }); Object.assign(r, { state: now, why, from: this.tick }); }
  event([what, a, b, on, v]) {
    if (what === RUN) { this.tick++; this.state(a, 'run'); } else if (what === WAIT) { const w = WHY[b] || ''; if (!w && a !== 1 && !this.row(a).real) return; this.tick++; this.state(a, w === 'sleep' ? 'sleep' : 'wait', w === 'sleep' ? '' : w); } else if (what === READY) this.state(a, 'ready'); else if (what === GONE) this.state(a, '');
    else if (what === PASS) { this.links.push({ at: this.tick, a, b, text: v || '' }); this.moves.push({ kind: 'pass', a, b, on, v }); } else if (what === PUT || what === TAKE) this.moves.push({ kind: what === PUT ? 'put' : 'take', a, on, v });
  }
  /** One line of the program. printed: how many letters it has printed so far. Gives true when there were too many steps. */
  line(text, printed) {
    const m = JSON.parse(text); if (m.c !== undefined) { this.covered.add(m.c); return false; } if (m.over) { this.over = true; return true; }
    for (const e of m.e) this.event(e); const { t } = this; const top = m.f[m.f.length - 1]; const at = t.at[top[1]]; const first = m.f[0]; const known = this.names.has(m.g); this.name(m.g, t.fns[first[0]].n); const r = this.row(m.g); r.real = true; if (!r.state) { r.state = 'run'; r.from = this.tick; } if (!known && m.g !== 1) this.links.push({ at: r.parts.length ? r.parts[0].from : r.from, a: m.p, b: m.g, text: 'go' });
    this.tick++; const used = new Set(); const see = (v) => { if (isLink(v)) used.add(v[0]); return v; }; for (const n of Object.values(m.n)) for (const x of n.it) if (n.k === 'map' || n.k === 'obj') see(x[1]); else see(x);
    const list = (names, vals) => { for (const v of vals) see(v[1]); return vals.map(([ty, v, own], i) => [names[i], ty, v, own]); }; let frames = m.f.map(([fn, p, vals]) => [t.fns[fn].n, list(t.at[p].v || [], vals)]); const globals = m.a.filter(([, v]) => v.length).map(([p, vals]) => [t.packs[p].p === 'main' ? 'global' : t.packs[p].p, list(t.packs[p].v, vals)]); frames = [...globals, ...frames].map(([n, vars]) => [n, vars.map(([a, b, v, own]) => (own !== undefined && used.has(own) ? [a, b, v, own] : [a, b, v]))]);
    const heap = {}; for (const [id, n] of Object.entries(m.n)) { if (n.chan !== undefined) { n.in = n.in.map((g) => this.who(g)); n.out = n.out.map((g) => this.who(g)); } heap[id] = this.intern(n); }
    const show = (v, d = 0) => { if (!isLink(v)) return v; const n = m.n[v[0]]; if (!n) return '...'; if (d > 2) return '...'; if (n.chan !== undefined) return `channel, ${n.n} inside${n.closed ? ', closed' : ''}`; if (n.k === 'obj') return `{${n.it.map(([, x]) => show(x, d + 1)).join(' ')}}`; if (n.k === 'map') return `map[${n.it.map(([k, x]) => `${k}:${show(x, d + 1)}`).join(' ')}]`; if (n.k === 'val') return show(n.it[0], d + 1); const len = v[2] ? +/len (\d+)/.exec(v[2])[1] : n.it.length; const from = v[1] || 0; const it = n.it.slice(from, from + len); return `[${it.map((x) => show(x, d + 1)).join(' ')}${len > it.length ? ' ...' : ''}]`; };
    const mine = frames[frames.length - 1][1]; const moves = this.moves.splice(0).map((x) => ({ ...x, a: this.who(x.a), b: x.b === undefined ? undefined : x.b ? this.who(x.b) : 'a timer' })); const step = { line: at.l, file: t.files[at.f], ev: m.k === 'r' ? 'return' : m.k === 'c' ? 'call' : 'line', stack: m.f.map((f) => t.fns[f[0]].n), vars: mine.map(([n, ty, v]) => [n, ty, (/^\*/.test(ty) && isLink(v) ? '&' : '') + show(v)]), ret: m.r && m.r.length ? m.r.join(', ') : null, o: printed, frames, heap, at: this.tick, on: this.who(m.g), moves };
    this.steps.push(step); return false;
  }
  lanes() {
    const rows = [...this.rows.values()].filter((r) => r.real); if (rows.length < 2) return undefined; for (const r of rows) if (r.state && this.tick > r.from) r.parts.push({ from: r.from, to: this.tick, kind: r.state, why: r.why }); const at = (g) => rows.findIndex((r) => r.g === g);
    return { rows: rows.map((r) => ({ name: this.who(r.g), parts: r.parts })), links: this.links.map((l) => ({ at: l.at, a: at(l.a), b: at(l.b), text: l.text })).filter((l) => l.a >= 0 && l.b >= 0), end: this.tick, scale: 14 };
  }
}
