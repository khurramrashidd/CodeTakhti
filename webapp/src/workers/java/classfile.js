// Reads Java class files. Nothing here knows about running them.
const utf = new TextDecoder('utf-8');
const F = new DataView(new ArrayBuffer(8));

export class ClassFile {
  constructor(bytes) {
    this.b = bytes; this.v = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength); this.p = 8;
    const n = this.u2(); this.at = new Int32Array(n); this.tag = new Uint8Array(n); this.cache = new Array(n);
    for (let i = 1; i < n; i++) {
      const t = (this.tag[i] = this.b[this.p++]); this.at[i] = this.p;
      if (t === 1) this.p += 2 + this.v.getUint16(this.p); else if (t === 3 || t === 4 || (t >= 9 && t <= 12) || t === 17 || t === 18) this.p += 4; else if (t === 5 || t === 6) { this.p += 8; i++; } else if (t === 15) this.p += 3; else this.p += 2;
    }
    this.access = this.u2(); this.name = this.cls(this.u2()); const s = this.u2(); this.superName = s ? this.cls(s) : null;
    this.interfaces = this.list(() => this.cls(this.u2()));
    this.fields = this.list(() => this.member()); this.methods = this.list(() => this.member());
    this.attrs = this.attributes(); this.source = this.attrs.SourceFile ? this.utf(this.v.getUint16(this.attrs.SourceFile[0])) : null;
  }
  u2() { const x = this.v.getUint16(this.p); this.p += 2; return x; }
  u4() { const x = this.v.getUint32(this.p); this.p += 4; return x; }
  list(f) { const n = this.u2(); const out = new Array(n); for (let i = 0; i < n; i++) out[i] = f(); return out; }
  attributes() { const n = this.u2(); const out = {}; for (let i = 0; i < n; i++) { const name = this.utf(this.u2()); const len = this.u4(); out[name] = [this.p, len]; this.p += len; } return out; }
  member() { return { access: this.u2(), name: this.utf(this.u2()), desc: this.utf(this.u2()), attrs: this.attributes() }; }
  utf(i) {
    let c = this.cache[i]; if (c !== undefined) return c;
    const p = this.at[i]; const n = this.v.getUint16(p); let plain = true;
    for (let k = p + 2; k < p + 2 + n; k++) if (this.b[k] > 127) { plain = false; break; }
    if (plain) c = n < 24 ? String.fromCharCode.apply(null, this.b.subarray(p + 2, p + 2 + n)) : utf.decode(this.b.subarray(p + 2, p + 2 + n));
    else { // "modified UTF-8": every UTF-16 unit is written by itself
      c = ''; for (let k = p + 2, e = k + n; k < e;) { const x = this.b[k++]; if (x < 128) c += String.fromCharCode(x); else if (x < 224) c += String.fromCharCode(((x & 31) << 6) | (this.b[k++] & 63)); else { const y = this.b[k++]; c += String.fromCharCode(((x & 15) << 12) | ((y & 63) << 6) | (this.b[k++] & 63)); } }
    }
    return (this.cache[i] = c);
  }
  cls(i) { return this.utf(this.v.getUint16(this.at[i])); }
  nt(i) { const p = this.at[i]; return [this.utf(this.v.getUint16(p)), this.utf(this.v.getUint16(p + 2))]; }
  /** [class, name, descriptor] of a field or method. */
  ref(i) { let c = this.cache[i]; if (!c) { const p = this.at[i]; const [n, d] = this.nt(this.v.getUint16(p + 2)); c = this.cache[i] = [this.cls(this.v.getUint16(p)), n, d]; } return c; }
  handle(i) { const p = this.at[i]; const r = this.v.getUint16(p + 1); return { kind: this.b[p], iface: this.tag[r] === 11, ref: this.ref(r) }; }
  dyn(i) { const p = this.at[i]; const [name, desc] = this.nt(this.v.getUint16(p + 2)); const b = this.boot(this.v.getUint16(p)); return { name, desc, handle: b.handle, args: b.args }; }
  boot(k) { let p = this.attrs.BootstrapMethods[0] + 2; for (; k; k--) p += 4 + 2 * this.v.getUint16(p + 2); const n = this.v.getUint16(p + 2); return { handle: this.handle(this.v.getUint16(p)), args: Array.from({ length: n }, (_, j) => this.v.getUint16(p + 4 + 2 * j)) }; }
  /** A constant: { t: I J F D S C M H Y, v }. */
  konst(i) {
    const p = this.at[i];
    switch (this.tag[i]) {
      case 3: return { t: 'I', v: this.v.getInt32(p) }; case 4: return { t: 'F', v: this.v.getFloat32(p) };
      case 5: return { t: 'J', v: this.v.getBigInt64(p) }; case 6: return { t: 'D', v: this.v.getFloat64(p) };
      case 8: return { t: 'S', v: this.utf(this.v.getUint16(p)) }; case 7: return { t: 'C', v: this.cls(i) };
      case 16: return { t: 'M', v: this.utf(this.v.getUint16(p)) }; case 15: return { t: 'H', v: this.handle(i) }; case 17: return { t: 'Y', v: this.dyn(i) };
      default: throw new Error('constant ' + this.tag[i]);
    }
  }
  code(m) {
    const a = m.attrs.Code; if (!a) return null;
    const keep = this.p; this.p = a[0]; const stack = this.u2(); const locals = this.u2(); const len = this.u4(); const start = this.p; this.p += len;
    const table = this.list(() => ({ from: this.u2(), to: this.u2(), target: this.u2(), type: this.u2() })); const attrs = this.attributes(); this.p = keep;
    let lines = null; if (attrs.LineNumberTable) { const q = attrs.LineNumberTable[0]; const n = this.v.getUint16(q); lines = []; for (let i = 0; i < n; i++) lines.push([this.v.getUint16(q + 2 + i * 4), this.v.getUint16(q + 4 + i * 4)]); lines.sort((x, y) => x[0] - y[0]); }
    return { stack, locals, start, len, table, lines };
  }
  lineAt(code, pc) { let r = null; if (code.lines) for (const [p, l] of code.lines) { if (p > pc) break; r = l; } return r; }
}

/** '(ILjava/lang/String;[J)V' gives { args: ['I', 'Ljava/lang/String;', '[J'], ret: 'V' }. */
const seen = new Map();
export function parseDesc(d) {
  let r = seen.get(d); if (r) return r;
  const args = []; let i = 1;
  while (d[i] !== ')') { const s = i; while (d[i] === '[') i++; if (d[i] === 'L') i = d.indexOf(';', i); i++; args.push(d.slice(s, i)); }
  r = { args, ret: d.slice(i + 1) }; seen.set(d, r); return r;
}
/** The kind of value on the stack: I (also boolean, byte, char, short), J, F, D, A or V. */
export const kindOf = (d) => { const c = d[0]; return c === 'L' || c === '[' ? 'A' : c === 'Z' || c === 'B' || c === 'C' || c === 'S' ? 'I' : c; };
export const float = { d: (x) => { F.setFloat64(0, x); return F.getBigInt64(0); }, fd: (x) => { F.setBigInt64(0, x); return F.getFloat64(0); }, i: (x) => { F.setFloat32(0, x); return F.getInt32(0); }, fi: (x) => { F.setInt32(0, x); return F.getFloat32(0); } };
