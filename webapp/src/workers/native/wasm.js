// Adds calls to a compiled program: at the start of lines, before a function returns, and around reads and writes of memory.
import { Reader, sections } from './dwarf.js';
export const leb = (n) => { const o = []; do { let b = n % 128; n = Math.floor(n / 128); if (n) b |= 128; o.push(b); } while (n); return o; };
export const sleb = (n) => { const o = []; for (;;) { const b = n & 127; n >>= 7; if ((n === 0 && !(b & 64)) || (n === -1 && (b & 64))) { o.push(b); return o; } o.push(b | 128); } };
const SIZE = { 0x28: 4, 0x29: 8, 0x2a: 4, 0x2b: 8, 0x2c: 1, 0x2d: 1, 0x2e: 2, 0x2f: 2, 0x30: 1, 0x31: 1, 0x32: 2, 0x33: 2, 0x34: 4, 0x35: 4, 0x36: 4, 0x37: 8, 0x38: 4, 0x39: 8, 0x3a: 1, 0x3b: 2, 0x3c: 1, 0x3d: 2, 0x3e: 4 };
const VAL = { 0x36: 0x7f, 0x3a: 0x7f, 0x3b: 0x7f, 0x37: 0x7e, 0x3c: 0x7e, 0x3d: 0x7e, 0x3e: 0x7e, 0x38: 0x7d, 0x39: 0x7c };
/** Goes over one instruction and says what it is: { op, off, k } (k: a constant). */
function step(r) {
  const op = r.b[r.p++]; let off; let k; switch (op) {
    case 0x02: case 0x03: case 0x04: case 0x06: r.sleb(); break; case 0x0c: case 0x0d: case 0x07: case 0x08: case 0x09: case 0x18: case 0x10: case 0xd2: r.uleb(); break; case 0x20: case 0x21: case 0x22: case 0x23: case 0x24: case 0x25: case 0x26: k = r.uleb(); break;
    case 0x0e: { let n = r.uleb(); while (n-- >= 0) r.uleb(); break; } case 0x11: r.uleb(); r.uleb(); break; case 0x1c: { let n = r.uleb(); while (n--) r.uleb(); break; } case 0x3f: case 0x40: r.uleb(); break; case 0x41: k = r.sleb(); break; case 0x42: while (r.b[r.p++] & 128); break; case 0x43: r.p += 4; break; case 0x44: r.p += 8; break; case 0xd0: r.p++; break;
    case 0xfc: { const s = r.uleb(); if (s >= 8) { if (s === 8 || s === 10 || s === 12 || s === 14) { r.uleb(); r.uleb(); } else r.uleb(); } break; }
    default: if (op >= 0x28 && op <= 0x3e) { r.uleb(); off = r.uleb(); } }
  return { op, off, k };
}
/** What is needed to change the code: imports by name, the type of every function, names. */
export function outline(w) {
  const secs = sections(w); const types = []; const kinds = []; const imports = {}; const names = {}; let r; const at = (id) => secs.find((x) => x.id === id);
  const t = at(1); r = new Reader(w, t.from); for (let n = r.uleb(); n > 0; n--) { r.p++; const p = [...r.take(r.uleb())]; const q = [...r.take(r.uleb())]; types.push({ p, r: q }); } const im = at(2); r = new Reader(w, im.from);
  for (let n = r.uleb(); n > 0; n--) { const m = new TextDecoder().decode(r.take(r.uleb())); const f = new TextDecoder().decode(r.take(r.uleb())); const k = r.p++; if (w[k] === 0) { imports[`${m}.${f}`] = kinds.length; kinds.push(types[r.uleb()]); } else if (w[k] === 1) { r.p++; const g = r.uleb(); r.uleb(); if (g & 1) r.uleb(); } else if (w[k] === 2) { const g = r.uleb(); r.uleb(); if (g & 1) r.uleb(); } else if (w[k] === 3) r.p += 2; else { r.p++; r.uleb(); } }
  const before = kinds.length; const fn = at(3); r = new Reader(w, fn.from); for (let n = r.uleb(); n > 0; n--) kinds.push(types[r.uleb()]); const nm = secs.find((x) => x.name === 'name'); if (nm) { r = new Reader(w, nm.body); while (r.p < nm.to) { const id = r.u8(); const end = r.uleb() + r.p; if (id === 1) for (let n = r.uleb(); n > 0; n--) { const i = r.uleb(); names[i] = new TextDecoder().decode(r.take(r.uleb())); } r.p = end; } }
  const code = at(10); const bodies = []; r = new Reader(w, code.from); const count = r.uleb(); for (let i = 0; i < count; i++) { const start = r.p; const n = r.uleb(); bodies.push({ start, from: r.p, to: r.p + n, index: before + i, type: kinds[before + i], name: names[before + i] || '' }); r.p += n; } const debug = {}; for (const x of secs) if (x.name.startsWith('.debug')) debug[x.name] = w.subarray(x.body, x.to); return { secs, imports, bodies, code, debug, names };
}
/**
 * plan(body): null to leave a function as it is, or { lines: Map(address -> bytes to add), leave, mem }.
 * leave: also tell when the function returns. mem(op, size, write): bytes that check an address on the stack.
 */
export function weave(w, o, plan) {
  const parts = []; const { code, imports: im } = o; const call = (n) => [0x10, ...leb(im['ct.' + n])]; const base = code.from; const back = { 0x7f: 'ret_i', 0x7e: 'ret_l', 0x7d: 'ret_f', 0x7c: 'ret_d' };
  for (const b of o.bodies) {
    const p = plan(b); if (!p) { parts.push(w.subarray(b.start, b.to)); continue; } const r = new Reader(w, b.from); const groups = []; let locals = b.type.p.length; for (let n = r.uleb(); n > 0; n--) { const c = r.uleb(); const t = r.u8(); locals += c; groups.push([c, t]); } const first = r.p; const extra = {}; const tmp = (t) => { if (extra[t] === undefined) { extra[t] = locals++; groups.push([1, t]); } return leb(extra[t]); };
    const out = []; let from = first; const put = (at, bytes) => { if (at > from) out.push(w.subarray(from, at)); out.push(Uint8Array.from(bytes)); from = at; }; const leave = p.leave ? (b.type.r.length ? (back[b.type.r[0]] ? call(back[b.type.r[0]]) : []) : call('ret_v')) : []; const notes = p.note ? [] : null;
    while (r.p < b.to) { const at = r.p; const add = p.lines && p.lines.get(at - base); if (add) put(at, add); const i = step(r); if (notes) notes.push([at - base, i.op, i.off, i.k]);
      if (p.leave && (i.op === 0x0f || r.p === b.to)) put(at, leave); if (p.mem && SIZE[i.op]) { const write = VAL[i.op]; const c = p.mem(i.off, SIZE[i.op], !!write); if (write) { const l = tmp(write); put(at, [0x21, ...l, ...c, 0x20, ...l]); } else put(at, c); } }
    if (b.to > from) out.push(w.subarray(from, b.to)); const head = [...leb(groups.length), ...groups.flatMap(([c, t]) => [...leb(c), t])]; const size = head.length + out.reduce((a, x) => a + x.length, 0); parts.push(Uint8Array.from(leb(size)), Uint8Array.from(head), ...out); if (notes) p.note(notes);
  }
  const head = Uint8Array.from(leb(o.bodies.length)); const size = head.length + parts.reduce((a, x) => a + x.length, 0); const pre = w.subarray(0, code.start); const mark = Uint8Array.from([10, ...leb(size)]); const post = o.secs.filter((x) => x.from > code.from && !x.name.startsWith('.debug')).map((x) => w.subarray(x.start, x.to)); const all = [pre, mark, head, ...parts, ...post]; const made = new Uint8Array(all.reduce((a, x) => a + x.length, 0)); let n = 0; for (const x of all) { made.set(x, n); n += x.length; } return made;
}
