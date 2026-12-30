// Reads the debug information (DWARF 4) that Clang writes into a program: lines, functions, variables and types.
const text = (b) => new TextDecoder().decode(b);
export class Reader {
  constructor(bytes, at = 0) { this.b = bytes; this.v = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength); this.p = at; }
  u8() { return this.b[this.p++]; } u16() { const x = this.v.getUint16(this.p, true); this.p += 2; return x; } u32() { const x = this.v.getUint32(this.p, true); this.p += 4; return x; } u64() { const x = this.v.getBigUint64(this.p, true); this.p += 8; return x; }
  uleb() { let r = 0; let s = 1; let b; do { b = this.b[this.p++]; r += (b & 127) * s; s *= 128; } while (b & 128); return r; }
  sleb() { let r = 0n; let s = 0n; let b; do { b = this.b[this.p++]; r |= BigInt(b & 127) << s; s += 7n; } while (b & 128); if (b & 64) r -= 1n << s; return Number(r); }
  str() { const a = this.p; while (this.b[this.p]) this.p++; return text(this.b.subarray(a, this.p++)); }
  take(n) { const x = this.b.subarray(this.p, this.p + n); this.p += n; return x; }
}
/** The parts of a program file: { id, from, to, name }. */
export function sections(w) { const r = new Reader(w, 8); const out = []; while (r.p < w.length) { const start = r.p; const id = r.u8(); const n = r.uleb(); const from = r.p; const to = from + n; let name = ''; let body = from; if (id === 0) { const k = r.uleb(); name = text(r.take(k)); body = r.p; } out.push({ id, name, start, from, body, to }); r.p = to; } return out; }

const AT = { 1: 'sibling', 2: 'location', 3: 'name', 0x0b: 'size', 0x0d: 'bitSize', 0x10: 'lines', 0x11: 'low', 0x12: 'high', 0x1c: 'value', 0x22: 'upper', 0x31: 'origin', 0x34: 'artificial', 0x37: 'count', 0x38: 'at', 0x3a: 'file', 0x3b: 'line', 0x3c: 'decl', 0x3e: 'enc', 0x3f: 'external', 0x40: 'frame', 0x47: 'spec', 0x49: 'type', 0x4c: 'virtual', 0x55: 'ranges', 0x64: 'object', 0x6b: 'bitAt', 0x6e: 'link', 0x0c: 'bitOff', 0x18: 'import' };
const TAG = { 0x01: 'arr', 0x02: 'struct', 0x04: 'enum', 0x05: 'param', 0x0b: 'block', 0x0d: 'member', 0x0f: 'ptr', 0x10: 'ref', 0x11: 'cu', 0x13: 'struct', 0x15: 'func', 0x16: 'typedef', 0x17: 'union', 0x1c: 'base1', 0x1d: 'inline', 0x1f: 'memptr', 0x21: 'range', 0x24: 'base', 0x26: 'const', 0x28: 'enumVal', 0x2e: 'sub', 0x2f: 'targ', 0x34: 'var', 0x35: 'volatile', 0x37: 'restrict', 0x39: 'ns', 0x3b: 'unspec', 0x42: 'rref', 0x08: 'imported', 0x3a: 'using', 0x47: 'atomic' };
/** All units of the program as trees of entries { off, tag, name, type, ..., kids, up }. want(name): which units to read. */
export function units(sec, want) {
  const I = sec['.debug_info']; const A = sec['.debug_abbrev']; const S = sec['.debug_str']; if (!I || !A) return []; const out = []; const r = new Reader(I); const abbrevs = new Map(); const str = (p) => { const x = new Reader(S || new Uint8Array(1), p); return x.str(); };
  const table = (at) => { if (abbrevs.has(at)) return abbrevs.get(at); const m = new Map(); const a = new Reader(A, at); for (;;) { const code = a.uleb(); if (!code) break; const tag = a.uleb(); const kids = a.u8(); const list = []; for (;;) { const n = a.uleb(); const f = a.uleb(); if (!n && !f) break; list.push(AT[n] || '', f); } m.set(code, { tag: TAG[tag] || 't' + tag, kids, list }); } abbrevs.set(at, m); return m; };
  while (r.p < I.length) {
    const start = r.p; const len = r.u32(); const end = r.p + len; const version = r.u16(); if (version !== 4) { r.p = end; continue; } const ab = table(r.u32()); r.u8(); const byOff = new Map(); let top = null; const stack = [];
    const form = (f) => { switch (f) { case 0x01: return r.u32(); case 0x03: return r.take(r.u16()); case 0x04: return r.take(r.u32()); case 0x05: return r.u16(); case 0x06: return r.u32(); case 0x07: return Number(r.u64()); case 0x08: return r.str(); case 0x09: return r.take(r.uleb()); case 0x0a: return r.take(r.u8()); case 0x0b: return r.u8(); case 0x0c: return r.u8() !== 0; case 0x0d: return r.sleb(); case 0x0e: return str(r.u32()); case 0x0f: return r.uleb(); case 0x10: return r.u32(); case 0x11: return start + r.u8(); case 0x12: return start + r.u16(); case 0x13: return start + r.u32(); case 0x15: return start + r.uleb(); case 0x17: return r.u32(); case 0x18: return r.take(r.uleb()); case 0x19: return true; case 0x20: return r.u64(); default: throw new Error('form ' + f); } };
    let skip = false;
    while (r.p < end) {
      const off = r.p; const code = r.uleb(); if (!code) { stack.pop(); if (!stack.length) break; continue; } const a = ab.get(code); const d = { off, tag: a.tag, kids: [] }; for (let i = 0; i < a.list.length; i += 2) { const F = a.list[i + 1]; const v = form(F); if (a.list[i]) { d[a.list[i]] = (a.list[i] === 'count' || a.list[i] === 'upper') && F >= 0x10 && F <= 0x15 ? { ref: v } : a.list[i] === 'location' && F === 0x17 ? { list: v } : v; if (a.list[i] === 'high') d.highRel = a.list[i + 1] !== 0x01; } } byOff.set(off, d);
      if (stack.length) { d.up = stack[stack.length - 1]; d.up.kids.push(d); } else { top = d; if (want && !want(d.name || '')) { skip = true; break; } } if (a.kids) stack.push(d); else if (!stack.length) break;
    }
    if (!skip && top) out.push({ top, byOff }); r.p = end;
  } return out;
}
/** Places of a unit in the code: [{ pc, file, line, col, stmt, pro, end }], in the order of the address. */
export function lineRows(sec, at) {
  const r = new Reader(sec['.debug_line'], at); const len = r.u32(); const end = r.p + len; const version = r.u16(); if (version > 4) return { files: [], rows: [] }; const hl = r.u32(); const prog = r.p + hl; const minInst = r.u8(); if (version >= 4) r.u8(); const defStmt = r.u8() !== 0; const base = r.v.getInt8(r.p++); const range = r.u8(); const opBase = r.u8(); const lens = [0]; for (let i = 1; i < opBase; i++) lens.push(r.u8()); const dirs = ['']; while (r.b[r.p]) dirs.push(r.str()); r.p++; const files = ['']; while (r.b[r.p]) { const n = r.str(); const d = r.uleb(); r.uleb(); r.uleb(); files.push(d ? `${dirs[d]}/${n}` : n); } r.p = prog; const rows = []; let s;
  const reset = () => { s = { pc: 0, file: 1, line: 1, col: 0, stmt: defStmt, pro: false }; }; const push = (fin) => { rows.push({ ...s, end: !!fin }); s.pro = false; }; reset();
  while (r.p < end) { const op = r.u8(); if (op >= opBase) { const x = op - opBase; s.pc += Math.floor(x / range) * minInst; s.line += base + (x % range); push(); continue; } switch (op) { case 0: { const n = r.uleb(); const to = r.p + n; const sub = r.u8(); if (sub === 1) { push(true); reset(); } else if (sub === 2) s.pc = r.u32(); r.p = to; break; } case 1: push(); break; case 2: s.pc += r.uleb() * minInst; break; case 3: s.line += r.sleb(); break; case 4: s.file = r.uleb(); break; case 5: s.col = r.uleb(); break; case 6: s.stmt = !s.stmt; break; case 8: s.pc += Math.floor((255 - opBase) / range) * minInst; break; case 9: s.pc += r.u16(); break; case 10: s.pro = true; break; default: for (let i = 0; i < lens[op]; i++) r.uleb(); } }
  return { files, rows };
}
/** A place that holds only for a part of the code: [{ from, to, loc }]. */
export const listOf = (sec, at, low = 0) => { const r = new Reader(sec['.debug_loc'], at); const out = []; let base = low; for (;;) { const a = r.u32(); const b = r.u32(); if (!a && !b) break; if (a === 0xffffffff) { base = b; continue; } const loc = r.take(r.u16()); out.push({ from: base + a, to: base + b, loc }); } return out; };
export const rangesOf = (sec, at, low = 0) => { const r = new Reader(sec['.debug_ranges'], at); const out = []; let base = low; for (;;) { const a = r.u32(); const b = r.u32(); if (!a && !b) break; if (a === 0xffffffff) base = b; else if (a !== b) out.push([base + a, base + b]); } return out; };
