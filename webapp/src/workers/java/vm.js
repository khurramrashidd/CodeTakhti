// A small Java virtual machine: loads classes, links them and calls the translator for each method
// the first time it runs. Library classes are the real OpenJDK ones (engines/java/make.mjs packs them).
import { ClassFile, parseDesc, kindOf } from './classfile.js';
import { Translator } from './translate.js';
import { natives, overrides } from './natives.js';
import { runtime } from './runtime.js';

export class Halt extends Error { constructor(kind, value) { super(kind); this.kind = kind; this.value = value; } }
const PRIM = { Z: 'boolean', B: 'byte', C: 'char', S: 'short', I: 'int', J: 'long', F: 'float', D: 'double', V: 'void' };
export const TYPED = { Z: Uint8Array, B: Int8Array, C: Uint16Array, S: Int16Array, I: Int32Array, J: BigInt64Array, F: Float32Array, D: Float64Array };
const installed = [];
const zero = (d) => { const k = kindOf(d); return k === 'A' ? null : k === 'J' ? 0n : 0; };
const show = (v) => (typeof v === 'bigint' ? v + 'n' : Object.is(v, -0) ? '-0' : String(v));

export class VM {
  /** find(name): bytes of a library class or null. gen: write code that can switch threads. */
  constructor({ find, gen = false }) {
    this.find = find; this.gen = gen; this.classes = new Map(); this.keys = new Map(); this.strings = new Map(); this.methods = []; this.count = 0; this.user = new Map(); this.offs = [];
    this.rt = runtime(this); this.io = null; this.synthetic = 0;
    this.Object = this.load('java/lang/Object'); this.Class = this.load('java/lang/Class'); this.String = this.load('java/lang/String');
    this.natives = natives(this); this.overrides = overrides(this);
  }
  /** Arrays are plain JavaScript arrays, so they get the methods of Object from this machine. Only one machine can be active. */
  activate() {
    if (VM.active === this) return; VM.active = this; for (const [o, k] of installed.splice(0)) delete o[k];
    const put = (o, k, value) => { Object.defineProperty(o, k, { value, configurable: true, writable: true }); installed.push([o, k]); };
    const all = [Array, ...Object.values(TYPED)]; const marks = [this.Object, this.load('java/lang/Cloneable'), this.load('java/io/Serializable')];
    for (const { prototype: P } of all) { for (const c of marks) put(P, '$i' + c.id, true); for (const m of this.Object.own.values()) if (!(m.access & 8)) { put(P, m.key, this.Object.P[m.key]); m.sites = m.sites.filter(([o]) => o !== P); m.sites.push([P, m.key]); } }
    for (const [d, A] of Object.entries(TYPED)) put(A.prototype, '$c', this.load('[' + d));
  }
  key(name, desc) { const k = name + desc; let v = this.keys.get(k); if (!v) { v = 'm' + this.keys.size; this.keys.set(k, v); } return v; }
  keyName(k) { if (!this.back || this.back.size !== this.keys.size) this.back = new Map([...this.keys].map(([a, b]) => [b, a])); return this.back.get(k); }

  // ---- classes ----
  load(name, soft) {
    let c = this.classes.get(name); if (c) return c;
    if (name[0] === '[') return this.arrayClass(name);
    if (name.length === 1 && PRIM[name]) { c = { id: this.count++, name: PRIM[name], prim: name, access: 0x411, i: 2, ifaces: [], own: new Map(), fields: new Map(), all: new Set() }; this.classes.set(name, c); return c; }
    const bytes = this.user.get(name) || this.find(name);
    if (!bytes) { if (soft) return null; throw this.make('java/lang/NoClassDefFoundError', name); }
    return this.define(new ClassFile(bytes), this.user.has(name));
  }
  arrayClass(name) {
    const e = name.slice(1); const elem = this.load(e[0] === 'L' ? e.slice(1, -1) : e);
    const c = { id: this.count++, name, array: true, elem, access: (elem.access & 1) | 0x410, i: 2, super: this.Object, user: elem.user, ifaces: [this.load('java/lang/Cloneable'), this.load('java/io/Serializable')], own: new Map(), fields: new Map(), P: null }; this.classes.set(name, c); return c;
  }
  define(cf, user) {
    const sup = cf.superName ? this.load(cf.superName) : null; const ifaces = cf.interfaces.map((n) => this.load(n));
    const again = this.classes.get(cf.name); if (again) return again;
    const c = { id: this.count++, name: cf.name, cf, super: sup, ifaces, access: cf.access, user, own: new Map(), fields: new Map(), i: 0, iface: !!(cf.access & 0x200), M: {}, all: new Set() };
    this.classes.set(cf.name, c); c.all.add(c); if (sup && !c.iface) for (const x of sup.all) c.all.add(x); for (const i of ifaces) for (const x of i.all) c.all.add(x); if (c.iface) c.all.add(this.Object);
    // Fields
    c.used = new Map(sup && !c.iface ? sup.used : []); c.inst = sup && !c.iface ? sup.inst.slice() : []; const statics = [];
    for (const f of cf.fields) {
      const st = !!(f.access & 8); let key = '_' + f.name.replace(/[^\w$]/g, '_'); if (!st) { if (c.used.has(key)) key += '$' + c.id; c.used.set(key, f); } else while (statics.some((s) => s[0] === key)) key += '$';
      const r = { cls: c, name: f.name, desc: f.desc, access: f.access, static: st, key, raw: f }; c.fields.set(f.name + ':' + f.desc, r);
      if (st) { let v = zero(f.desc); if (f.attrs.ConstantValue) { const k = cf.konst(cf.v.getUint16(f.attrs.ConstantValue[0])); v = k.t === 'S' ? this.intern(k.v) : k.v; } statics.push([key, v]); } else c.inst.push([key, zero(f.desc)]);
    }
    c.statics = statics; const S = (c.S = {}); for (const [k, v] of statics) S[k] = v;
    // eslint-disable-next-line no-new-func
    c.K = new Function(`return function ${cf.name.split('/').pop().replace(/[^\w$]/g, '_').replace(/^\d/, '_$&')}(){${c.inst.map(([k, v]) => `this.${k}=${show(v)};`).join('')}}`)();
    c.P = c.iface ? {} : Object.create(sup ? sup.P : Object.prototype); c.K.prototype = c.P; Object.defineProperty(c.P, 'constructor', { value: c.K }); Object.defineProperty(c.P, '$c', { value: c });
    for (const x of c.all) if (!sup || c.iface || !sup.all.has(x)) Object.defineProperty(c.P, '$i' + x.id, { value: true });
    // Methods
    for (const raw of cf.methods) {
      const m = { id: this.methods.length, cls: c, name: raw.name, desc: raw.desc, access: raw.access, raw, key: this.key(raw.name, raw.desc), sites: [], fn: null }; this.methods.push(m); c.own.set(m.key, m);
      if (raw.name === '<init>' && c.name === 'java/lang/Object') m.empty = true;
      this.place(m, raw.access & 8 ? c.M : c.P);
    }
    c.clinit = c.own.get(this.key('<clinit>', '()V')) || null; c.needsInit = !!c.clinit || !!(sup && !c.iface && sup.needsInit) || (!c.iface && ifaces.some((i) => i.defaultsInit)); if (!c.needsInit) c.i = 2;
    c.defaultsInit = c.iface && c.needsInit && cf.methods.some((m) => !(m.access & 0x408));
    if (!c.iface) this.defaults(c);
    return c;
  }
  place(m, where) { m.sites.push([where, m.key]); Object.defineProperty(where, m.key, { value: this.stub(m), writable: true, configurable: true, enumerable: false }); }
  stub(m) { const vm = this; return (m.first ||= function (...a) { return vm.link(m).apply(this, a); }); }
  /** Gives a class the default methods of its interfaces. */
  defaults(c) {
    const sup = c.super; const cand = new Map();
    for (const i of c.all) { if (!i.iface || (sup && sup.all.has(i))) continue; for (const [k, m] of i.own) { if (m.access & 0x40a) continue; const o = cand.get(k); if (!o || i.all.has(o.cls)) cand.set(k, m); } }
    for (const [k, m] of cand) { const have = this.lookup(c, k); if (have && (!have.cls.iface || (have !== m && !m.cls.all.has(have.cls)))) continue; (c.given ||= new Map()).set(k, m); this.place(m, c.P); if (m.fn) c.P[k] = m.fn; }
  }
  lookup(c, key) { for (; c; c = c.super) { const m = c.own.get(key) || (c.given && c.given.get(key)); if (m && !(m.access & 8)) return m; } return null; }
  /** Finds a method the way the class file means it: the class, its parents, then interfaces. */
  method(cn, name, desc) {
    const start = this.load(cn[0] === '[' ? 'java/lang/Object' : cn); const k = this.key(name, desc);
    for (let c = start; c; c = c.super) { const m = c.own.get(k); if (m) return m; } let best = null;
    for (const i of start.all) { const m = i.own.get(k); if (m && i.iface && (!best || i.all.has(best.cls)) && (!(m.access & 0x400) || !best)) best = m; } return best;
  }
  field(cn, name, desc) { const k = name + ':' + desc; const go = (c) => { if (!c) return null; const f = c.fields.get(k); if (f) return f; for (const i of c.ifaces) { const g = go(i); if (g) return g; } return go(c.super); }; return go(this.load(cn)); }
  isSuper(c, of) { return of.all.has(c) && !c.iface; }
  /** Makes the JavaScript function of a method, once. */
  link(m) {
    if (m.fn) return m.fn; const full = `${m.cls.name}.${m.name}${m.desc}`; const { gen } = this; let fn;
    const translate = () => new Translator(this, m, gen).build(); const over = !m.cls.user && this.overrides[full];
    if (over) fn = over(translate); else if (m.access & 0x100) { fn = this.natives[full]; if (!fn) { const vm = this; fn = function () { throw vm.make('java/lang/UnsatisfiedLinkError', full); }; } } else if (m.access & 0x400) { const vm = this; fn = function () { throw vm.make('java/lang/AbstractMethodError', full.replace(/\//g, '.')); }; } else fn = translate();
    const isGen = fn.constructor.name === 'GeneratorFunction';
    if (gen && !isGen) { const f = fn; fn = function* (...a) { return f.apply(this, a); }; } else if (!gen && isGen) { const f = fn; fn = function (...a) { return drive(f.apply(this, a)); }; }
    m.fn = fn; for (const [o, k] of m.sites) Object.defineProperty(o, k, { value: fn, writable: true, configurable: true, enumerable: false }); return fn;
  }
  poly(cn, name) { const c = this.load(cn); for (const m of c.own.values()) if (m.name === name) return (m.access & 0x180) === 0x180; return false; }

  // ---- running code from JavaScript ----
  /** Runs a method and waits for it. For short library code that never waits for another thread. */
  call(m, self, args = []) { const r = this.link(m).apply(self, args); return this.gen ? drive(r) : r; }
  * callG(m, self, args = []) { const r = this.link(m).apply(self, args); return this.gen ? yield* r : r; }
  virtual(o, name, desc, ...args) { const m = this.lookup(o.$c, this.key(name, desc)) || this.lookup(this.Object, this.key(name, desc)); return this.call(m, o, args); }
  static(cn, name, desc, ...args) { const m = this.method(cn, name, desc); this.ready(m.cls); return this.call(m, null, args); }
  ready(c) { if (!c.i) { const r = this.rt[this.gen ? 'ig' : 'i'](c); if (this.gen) drive(r); } }
  create(cn, desc = '()V', ...args) { const c = this.load(cn); this.ready(c); const o = new c.K(); this.call(c.own.get(this.key('<init>', desc)), o, args); return o; }
  /** A Java exception, ready to be thrown. */
  make(type, msg) { return msg === undefined || msg === null ? this.create(type) : this.create(type, '(Ljava/lang/String;)V', this.str(String(msg))); }
  mirror(c) {
    if (c.mirror) return c.mirror; const o = (c.mirror = new this.Class.K()); Object.defineProperty(o, '$of', { value: c, writable: true }); this.dress(c); return o;
  }
  dress(c) { const o = c.mirror; if (c.array) o._componentType = this.mirror(c.elem); o._module = this.module || null; }
  fromMirror(o) { return o.$of; }

  // ---- strings ----
  str(s) {
    const o = new this.String.K(); const n = s.length; let wide = false; for (let i = 0; i < n; i++) if (s.charCodeAt(i) > 255) { wide = true; break; }
    if (wide) { const a = new Uint16Array(n); for (let i = 0; i < n; i++) a[i] = s.charCodeAt(i); o._value = new Int8Array(a.buffer); o._coder = 1; } else { const a = new Int8Array(n); for (let i = 0; i < n; i++) a[i] = s.charCodeAt(i); o._value = a; }
    return o;
  }
  js(o) {
    const v = o._value; if (o._coder) { const a = v.byteOffset & 1 ? new Uint16Array(v.slice().buffer) : new Uint16Array(v.buffer, v.byteOffset, v.length >> 1); return chars(a); }
    return chars(new Uint8Array(v.buffer, v.byteOffset, v.length));
  }
  intern(s) { let o = this.strings.get(s); if (!o) { o = this.str(s); this.strings.set(s, o); } return o; }

  // ---- invokedynamic ----
  bootstrap(tr, site, d) {
    const h = site.handle.ref; const at = h[0] + '.' + h[1]; const { cf } = tr; const K = site.args.map((i) => cf.konst(i)); const n = tr.names.length;
    const give = (fn, gen) => { const name = 'd' + n; tr.names.push(name); tr.values.push(fn); return { e: name, gen }; };
    if (at === 'java/lang/invoke/StringConcatFactory.makeConcatWithConstants' || at === 'java/lang/invoke/StringConcatFactory.makeConcat') return give(this.rt.concat(at.endsWith('makeConcat') ? '\u0001'.repeat(d.args.length) : K[0].v, K.slice(1), d.args), this.gen);
    if (at.startsWith('java/lang/invoke/LambdaMetafactory.')) {
      const alt = at.endsWith('altMetafactory'); const flags = alt ? K[3].v : 0; const ifs = [parseDesc('()' + d.ret).ret.slice(1, -1)]; const bridges = []; let p = 4;
      if (flags & 1) ifs.push('java/io/Serializable'); if (flags & 2) { const c = K[p++].v; for (let i = 0; i < c; i++) ifs.push(K[p++].v); } if (flags & 4) { const c = K[p++].v; for (let i = 0; i < c; i++) bridges.push(K[p++].v); }
      const L = this.lambda(tr.m.cls, ifs, site.name, [K[0].v, ...bridges], K[1].v, K[2].v, d.args);
      if (!d.args.length) { const o = new L.K([]); return give(() => o); } return give((...a) => new L.K(a));
    }
    if (at === 'java/lang/runtime/ObjectMethods.bootstrap') { const rec = this.load(K[0].v); const names = K[1] ? K[1].v.split(';').filter(Boolean) : []; return give(this.rt.record(site.name, rec, names, K.slice(2).map((x) => this.field(...x.v.ref))), this.gen); }
    if (at.startsWith('java/lang/runtime/SwitchBootstraps.')) return give(this.rt.typeSwitch(at.endsWith('enumSwitch'), K.map((k) => (k.t === 'Y' ? { t: 'Y', v: this.condy(tr, k.v, true) } : k)), d.args[0]));
    const msg = at.replace(/\//g, '.'); return give(() => { throw this.make('java/lang/UnsupportedOperationException', msg); });
  }
  /** Constants computed once. Only the ones that javac writes are known. */
  condy(tr, y, raw) {
    const at = y.handle.ref[0] + '.' + y.handle.ref[1]; const K = y.args.map((i) => { const k = tr.cf.konst(i); return k.t === 'Y' ? { t: 'Y', v: this.condy(tr, k.v, true) } : k; }); let f;
    if (at === 'java/lang/invoke/ConstantBootstraps.invoke') { const h = K[0].v.ref; const val = (k) => (k.t === 'Y' ? k.v() : k.t === 'S' ? this.intern(k.v) : k.t === 'C' ? this.mirror(this.load(k.v)) : k.v); f = () => (h[0] === 'java/lang/Enum$EnumDesc' ? { enumOf: K[1].v(), name: K[2].v } : h[0] === 'java/lang/constant/ClassDesc' ? K[1].v : this.static(h[0], h[1], h[2], ...K.slice(1).map(val))); } else if (at === 'java/lang/invoke/ConstantBootstraps.primitiveClass') f = () => this.mirror(this.load(y.name)); else if (at === 'java/lang/invoke/ConstantBootstraps.nullConstant') f = () => null; else if (at === 'java/lang/invoke/ConstantBootstraps.enumConstant') f = () => this.enumValue(this.load(y.desc.slice(1, -1)), y.name); else f = () => { throw this.make('java/lang/UnsupportedOperationException', at); };
    if (raw) return f; const name = 'd' + tr.names.length; tr.names.push(name); tr.values.push(f); return { e: name, gen: false };
  }
  enumValue(c, name) { this.ready(c); const f = c.fields.get(`${name}:L${c.name};`); return f ? c.S[f.key] : null; }
  /** A class for one lambda expression or method reference. */
  lambda(host, ifs, name, sams, impl, inst, caps) {
    const c = { id: this.count++, name: `${host.name}$$Lambda/${(0x1000 + this.synthetic++).toString(16)}`, super: this.Object, ifaces: ifs.map((i) => this.load(i)), access: 0x1010, own: new Map(), fields: new Map(), i: 2, all: new Set(), M: {}, S: {}, inst: [], used: new Map(), user: host.user, lambda: true, host };
    c.all.add(c); c.all.add(this.Object); for (const i of c.ifaces) for (const x of i.all) c.all.add(x);
    c.K = function Lambda(a) { this.$a = a; }; c.P = Object.create(this.Object.P); c.K.prototype = c.P; Object.defineProperty(c.P, '$c', { value: c }); for (const x of c.all) Object.defineProperty(c.P, '$i' + x.id, { value: true, configurable: true });
    const fn = this.rt.adapt(impl, parseDesc(inst), caps, host);
    for (const desc of new Set([...sams, inst])) { const k = this.key(name, desc); Object.defineProperty(c.P, k, { value: fn, writable: true, configurable: true }); c.own.set(k, { cls: c, name, desc, key: k, access: 1, fn, sites: [], id: -1 }); }
    this.defaults(c); return c;
  }

  // ---- a fresh start for the next program ----
  reset(user) {
    for (const [n, c] of [...this.classes]) if (c.user) { this.classes.delete(n); if (c.name[0] !== '[') for (const m of c.own.values()) if (m.id >= 0) this.methods[m.id] = null; }
    for (const m of this.methods) if (m && m.sites.length > 1) m.sites = m.sites.filter(([o]) => !(o.$c && o.$c.user));
    for (const c of this.classes.values()) { if (c.clinit || c.statics) { if (c.needsInit) c.i = 0; c.bad = false; for (const [k, v] of c.statics || []) c.S[k] = v; } if (c.mirror) { Object.assign(c.mirror, new this.Class.K()); delete c.mirror.$m; this.dress(c); } }
    this.module = null; this.user = user;
  }
}
/** Runs a generator to its end at once. */
export function drive(g) { for (let n = 0; ; n++) { const r = g.next(); if (r.done) return r.value; if (n > 1e5) throw new Error('waiting inside library code'); } }
function chars(a) { const n = a.length; if (n < 8192) return String.fromCharCode.apply(null, a); let s = ''; for (let i = 0; i < n; i += 8192) s += String.fromCharCode.apply(null, a.subarray(i, i + 8192)); return s; }
