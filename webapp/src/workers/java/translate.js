// Turns the bytecode of one Java method into a JavaScript function.
// Loops and branches become real JavaScript loops and blocks (dominator tree, "Beyond Relooper"),
// so the browser can optimise them. With threads the same code is written as a generator.
import { parseDesc, kindOf } from './classfile.js';
import { plan } from './trace.js';

const wide = (t) => t === 'J' || t === 'D';
const CMP = ['===', '!==', '<', '>=', '>', '<='];
const NOT = { '===': '!==', '!==': '===', '<': '>=', '>=': '<', '>': '<=', '<=': '>' };
const ATYPE = { 4: 'Z', 5: 'C', 6: 'F', 7: 'D', 8: 'B', 9: 'S', 10: 'I', 11: 'J' };
const LEN = (() => { // instruction lengths; 0 = special
  const a = new Uint8Array(202).fill(1);
  for (const [n, list] of [[2, [16, 18, 21, 22, 23, 24, 25, 54, 55, 56, 57, 58, 169, 188]], [3, [17, 19, 20, 132, 187, 189, 192, 193, 198, 199]], [4, [197]], [5, [185, 186, 200, 201]], [0, [170, 171, 196]]]) for (const x of list) a[x] = n;
  for (let i = 153; i <= 168; i++) a[i] = 3; for (let i = 178; i <= 184; i++) a[i] = 3; return a;
})();
/** A value on the operand stack that has not been computed yet. heap: it reads memory, so it must happen before the next change. */
class Val { constructor(e, t, deps, heap = false) { this.e = e; this.t = t; this.deps = deps; this.heap = heap; } get simple() { return /^(?:[\w$]+|-?[\d.]+n?|\(-[\d.]+n?\))$/.test(this.e); } }
const NONE = [];
const join = (...v) => { let d = NONE; for (const x of v) if (x.deps.length) d = d.length ? d.concat(x.deps) : x.deps; return d; };
const num = (x) => (Object.is(x, -0) ? '(-0)' : x < 0 ? `(${x})` : String(x));

export class Translator {
  constructor(vm, m, gen) {
    Object.assign(this, { vm, m, cf: m.cls.cf, gen }); this.names = ['$']; this.values = [vm.rt]; this.have = new Map(); this.out = []; this.map = []; this.temps = 0; this.maxS = 0;
    this.code = this.cf.code(m.raw); this.b = this.cf.b; this.v = this.cf.v; this.base = this.code.start;
  }
  use(key, name, value) { let n = this.have.get(key); if (!n) { n = name; this.have.set(key, n); this.names.push(n); this.values.push(value); } return n; }
  str(s) { return this.use('"' + s, 'x' + this.names.length, this.vm.intern(s)); }
  cls(c, part) { return this.use(part + c.id, part + c.id, part === 'c' ? c : part === 'k' ? c.K : part === 's' ? c.S : part === 'p' ? c.P : c.M); }
  mirror(name) { const c = this.vm.load(name); return this.use('o' + c.id, 'o' + c.id, this.vm.mirror(c)); }

  // ---- blocks ----
  scan() {
    const { b, v, base, code } = this; const end = code.len; const lead = new Set([0]); this.next = new Int32Array(end);
    const jump = (pc) => { const t = b[base + pc] === 200 ? pc + v.getInt32(base + pc + 1) : pc + v.getInt16(base + pc + 1); return t; };
    let table = [];
    for (const h of code.table) { let { to } = h; if (h.target >= h.from && h.target < h.to) to = h.target; if (to > h.from) table.push({ from: h.from, to, target: h.target, type: h.type }); }
    this.table = table;
    for (const h of table) { lead.add(h.from); lead.add(h.to); lead.add(h.target); }
    this.ends = new Map(); // pc of the last instruction in a block -> targets
    for (let pc = 0; pc < end;) {
      const op = b[base + pc]; let n = LEN[op]; let to = null;
      if (op === 196) n = b[base + pc + 1] === 132 ? 6 : 4;
      else if (op === 170 || op === 171) {
        const p = (pc + 4) & ~3; to = [pc + v.getInt32(base + p)]; let q;
        if (op === 170) { const lo = v.getInt32(base + p + 4); const hi = v.getInt32(base + p + 8); q = p + 12; for (let i = lo; i <= hi; i++, q += 4) to.push(pc + v.getInt32(base + q)); } else { const k = v.getInt32(base + p + 4); q = p + 8; for (let i = 0; i < k; i++, q += 8) to.push(pc + v.getInt32(base + q + 4)); }
        n = q - pc;
      } else if ((op >= 153 && op <= 166) || op === 198 || op === 199) to = [jump(pc), pc + 3]; else if (op === 167 || op === 200) to = [jump(pc)]; else if ((op >= 172 && op <= 177) || op === 191) to = [];
      else if (op === 168 || op === 169 || op === 201) throw new Error('jsr');
      this.next[pc] = pc + n; if (to) { this.ends.set(pc, to); for (const t of to) lead.add(t); lead.add(pc + n); }
      pc += n;
    }
    const starts = [...lead].filter((x) => x < end).sort((x, y) => x - y); const at = new Map(); const regions = [[]]; const regionKey = new Map([['', 0]]);
    this.blocks = starts.map((s, i) => {
      const e = starts[i + 1] ?? end; const hs = []; table.forEach((h, k) => { if (h.from <= s && s < h.to) hs.push(k); }); const key = hs.join();
      if (!regionKey.has(key)) { regionKey.set(key, regions.length); regions.push(hs); }
      const o = { start: s, end: e, region: regionKey.get(key), succ: null, hsucc: null, preds: [], rpo: -1, idom: null, kids: [], merge: false, loop: false, handler: false, entry: null, forward: 0 }; at.set(s, o); return o;
    });
    this.regions = regions; this.blockAt = at;
    for (const o of this.blocks) { let last = o.start; for (let pc = o.start; pc < o.end; pc = this.next[pc]) last = pc; o.last = last; const t = this.ends.get(last); o.succ = (t || (o.end < end ? [o.end] : [])).map((x) => at.get(x)); o.hsucc = [...new Set(regions[o.region].map((k) => at.get(table[k].target)))]; }
    for (const h of table) at.get(h.target).handler = true;
  }
  shape() {
    // Reverse postorder, without recursion because methods can be long.
    const order = []; const first = this.blocks[0]; const mark = new Set([first]); const work = [[first, 0, [...first.hsucc, ...first.succ]]];
    while (work.length) { const w = work[work.length - 1]; if (w[1] < w[2].length) { const s = w[2][w[1]++]; if (!mark.has(s)) { mark.add(s); work.push([s, 0, [...s.hsucc, ...s.succ]]); } } else { order.push(w[0]); work.pop(); } }
    order.reverse(); order.forEach((b, i) => { b.rpo = i; });
    for (const b of order) for (const s of new Set([...b.succ, ...b.hsucc])) s.preds.push(b);
    first.idom = first;
    for (let changed = true; changed;) {
      changed = false;
      for (const b of order) { if (b === first) continue; let d = null; for (const p of b.preds) if (p.idom) { if (!d) d = p; else { let x = p; let y = d; while (x !== y) { while (x.rpo > y.rpo) x = x.idom; while (y.rpo > x.rpo) y = y.idom; } d = x; } } if (d !== b.idom) { b.idom = d; changed = true; } }
    }
    const dominates = (a, b) => { while (b.rpo > a.rpo) b = b.idom; return a === b; };
    for (const b of order) {
      if (b !== first) b.idom.kids.push(b);
      let forward = 0; for (const p of b.preds) { if (p.rpo < b.rpo) { forward += p.succ.filter((x) => x === b).length || 1; } else { if (!dominates(b, p)) throw new Error('irreducible'); b.loop = true; } }
      b.merge = b !== first && (forward > 1 || b.handler);
      b.after = b.loop && b.handler && b.preds.some((p) => p.rpo >= b.rpo && p.hsucc.includes(b)); // an exception jumps back to the start of this loop
    }
    this.order = order;
  }

  // ---- text ----
  line(text, pc = this.pc) { this.out.push(text); this.map.push(pc); }
  temp() { const used = new Set(); for (const x of this.stack) for (const d of x.deps) if (d[0] === 't') used.add(d); for (const d of this.hold) used.add(d); let i = 0; while (used.has('t' + i)) i++; if (i >= this.temps) this.temps = i + 1; return 't' + i; }
  push(e, t, deps = NONE, heap = false) { this.stack.push(new Val(e, t, deps, heap)); }
  pop() { return this.stack.pop(); }
  /** Computes a waiting value now and keeps it in a temporary variable. */
  fix(i) { const x = this.stack[i]; const t = this.temp(); this.line(`${t}=${x.e};`, x.pc ?? this.pc); this.stack[i] = new Val(t, x.t, [t]); }
  settle() { for (let i = 0; i < this.stack.length; i++) if (this.stack[i].heap) this.fix(i); }
  /** Something is about to change memory: everything that still has to be read is read first. */
  effect(...args) { this.hold = args.flatMap((a) => a.deps); this.settle(); this.hold = NONE; }
  result(e, t, ...args) { this.effect(...args); if (t === 'V') { this.line(e + ';'); return; } const n = this.temp(); this.line(`${n}=${e};`); this.push(n, t, [n]); }
  store(i, x) { const n = 'l' + i; for (let k = 0; k < this.stack.length; k++) if (this.stack[k].deps.includes(n)) this.fix2(k, x); this.line(`${n}=${x.e};`); if (i >= this.maxL) this.maxL = i + 1; }
  fix2(k, x) { this.hold = x.deps; this.fix(k); this.hold = NONE; }
  /** Makes sure that a value can be written down twice. */
  twice(x, ...others) { if (x.simple) return x; this.hold = others.flatMap((o) => o.deps).concat(x.deps); const t = this.temp(); this.hold = NONE; this.line(`${t}=${x.e};`); return new Val(t, x.t, [t]); }

  // ---- structure ----
  tree(b, entry) {
    const inner = b.kids.filter((k) => k.merge).sort((x, y) => y.rpo - x.rpo);
    if (b.loop) {
      this.line(`B${b.rpo}:for(;;){`, b.start); if (b.after) this.line('try{', b.start);
      this.within(b, inner, entry);
      if (b.after) this.line(`}catch(e){e=$.w(e);if($.h(H,$x,e)!==${b.start})throw e;s0=e;continue B${b.rpo};}`, b.start);
      this.line('}', b.start);
    } else this.within(b, inner, entry);
  }
  within(b, kids, entry) {
    if (!kids.length) { this.body(b, entry); return; }
    const [k, ...rest] = kids; const forward = k.handler;
    this.line(`L${k.rpo}:{${forward ? 'try{' : ''}`, b.start); this.within(b, rest, entry);
    this.line(forward ? `}catch(e){e=$.w(e);if($.h(H,$x,e)!==${k.start})throw e;s0=e;break L${k.rpo};}}` : '}', b.start);
    this.tree(k, null);
  }
  /** Leaves the block for another one. The stack has already been put in place for joins. */
  go(from, to, stack) {
    if (to.rpo <= from.rpo) { this.place(stack); this.line(`continue B${to.rpo};`); } else if (to.merge) { this.place(stack); this.line(`break L${to.rpo};`); } else if (to.loop) { this.place(stack); this.tree(to, null); } else this.tree(to, stack);
  }
  place(stack) {
    this.stack = stack.slice();
    for (let i = 0; i < this.stack.length; i++) { const n = 's' + i; for (let k = i + 1; k < this.stack.length; k++) if (this.stack[k].deps.includes(n)) this.fix(k); if (this.stack[i].e !== n) { this.line(`${n}=${this.stack[i].e};`); this.stack[i] = new Val(n, this.stack[i].t, [n]); } }
    if (this.stack.length > this.maxS) this.maxS = this.stack.length;
  }
  body(b, entry) {
    if (b.handler) { this.stack = [new Val('s0', 'A', ['s0'])]; if (this.maxS < 1) this.maxS = 1; } else if (entry) this.stack = entry.slice(); else this.stack = (b.types || []).map((t, i) => new Val('s' + i, t, ['s' + i]));
    this.pc = b.start; if (this.regions.length > 1) this.line(`$x=${b.region};`);
    if (b.loop && this.slice) this.line('if(--$.q<0)yield* $.sl();');
    let pc = b.start;
    for (; pc !== b.last; pc = this.next[pc]) { this.pc = pc; if (this.told) this.tell(pc); this.step(pc); }
    this.pc = pc; if (this.told) this.tell(pc); if (!this.ends.has(pc)) { this.step(pc); this.pc = pc; this.settle(); this.leave(b, b.succ[0]); return; }
    this.finish(b, pc);
  }
  types(to) { if (!to.types) to.types = this.stack.map((x) => x.t); }
  leave(b, to) { this.types(to); this.go(b, to, this.stack); }
  finish(b, pc) {
    const op = this.b[this.base + pc];
    if (op === 167 || op === 200) { this.settle(); this.leave(b, b.succ[0]); return; }
    if (op === 177) { this.settle(); this.line(this.told ? '$.T2($f);return;' : 'return;'); return; }
    if (op >= 172 && op <= 176) { const x = this.pop(); const ret = this.desc.ret; const e = ret === 'B' ? `${x.e}<<24>>24` : ret === 'S' ? `${x.e}<<16>>16` : ret === 'C' ? `${x.e}&65535` : ret === 'Z' ? `${x.e}&1` : x.e; this.line(this.told ? `return $.T2($f,${e},${JSON.stringify(ret)});` : `return ${e};`); return; }
    if (op === 191) { const x = this.pop(); this.line(`throw $.th(${x.e});`); return; }
    if (op === 170 || op === 171) {
      const x = this.pop(); this.hold = x.deps; this.settle(); this.hold = NONE; const p = (pc + 4) & ~3; const { v, base } = this; const keep = this.stack; const groups = new Map(); const def = b.succ[0];
      for (let i = 1; i < b.succ.length; i++) { const val = op === 170 ? v.getInt32(base + p + 4) + i - 1 : v.getInt32(base + p + 8 + (i - 1) * 8); if (b.succ[i] === def) continue; if (!groups.has(b.succ[i])) groups.set(b.succ[i], []); groups.get(b.succ[i]).push(val); }
      for (const t of b.succ) this.types(t);
      this.line(`switch(${x.e}){`); for (const [t, vals] of groups) { this.line(vals.map((n) => `case ${n}:`).join('') + '{'); this.pc = pc; this.go(b, t, keep); this.line('}'); } this.line('default:{'); this.pc = pc; this.go(b, def, keep); this.line('}}'); return;
    }
    // Conditions. A comparison of long, float or double just before is written directly.
    let cond;
    if (op >= 153 && op <= 158) {
      const x = this.pop(); const c = CMP[op - 153];
      if (x.cmp) { const [a, d, nan] = x.cmp; if (nan === 0) cond = `${a.e}${c}${d.e}`; else { const safe = c === '===' || c === '!==' || (nan < 0 ? c === '>' || c === '>=' : c === '<' || c === '<='); cond = safe ? `${a.e}${c}${d.e}` : `!(${a.e}${NOT[c]}${d.e})`; } } else cond = `${x.e}${c}0`;
      this.hold = x.deps;
    } else if (op <= 164) { const d = this.pop(); const a = this.pop(); cond = `${a.e}${CMP[op - 159]}${d.e}`; this.hold = a.deps.concat(d.deps); } else if (op <= 166) { const d = this.pop(); const a = this.pop(); cond = `${a.e}${op === 165 ? '===' : '!=='}${d.e}`; this.hold = a.deps.concat(d.deps); } else { const a = this.pop(); cond = `${a.e}${op === 198 ? '===' : '!=='}null`; this.hold = a.deps; }
    this.settle(); this.hold = NONE; const keep = this.stack; const [yes, no] = b.succ; this.types(yes); this.types(no);
    if (yes === no) { this.go(b, yes, keep); return; }
    this.line(`if(${cond}){`); this.go(b, yes, keep); this.line('}'); this.pc = pc; this.go(b, no, keep);
  }

  // ---- calls ----
  call(e) { return this.gen ? `(yield* ${e})` : e; }
  init(c) { // Text that makes sure that a class has been initialised
    if (!c.needsInit || this.vm.isSuper(c, this.m.cls)) return '';
    const n = this.cls(c, 'c'); return this.gen ? `if(!${n}.i)yield* $.ig(${n});` : `if(!${n}.i)$.i(${n});`;
  }
  fail(type, msg) { this.effect(); this.line(`$.t(${JSON.stringify(type)},${JSON.stringify(msg)});`); }
  /** A class that is not in the library only matters if the program really gets there. */
  has(cn) { let n = cn; while (n[0] === '[') n = n.slice(1); if (cn[0] === '[') { if (n[0] !== 'L') return true; n = n.slice(1, -1); } return !!this.vm.load(n, true); }
  gone(cn) { if (this.has(cn)) return false; this.fail('java/lang/NoClassDefFoundError', cn); return true; }
  field(i, isStatic) { const [c, n, d] = this.cf.ref(i); const f = this.vm.field(c, n, d); if (!f) throw new Error(`no field ${c}.${n}`); if (f.static !== isStatic) throw new Error(`static mismatch ${c}.${n}`); return f; }
  zero(t) { return t === 'A' ? 'null' : t === 'J' ? '0n' : '0'; }
  invoke(op, i) {
    const [cn, name, desc] = this.cf.ref(i); const d = parseDesc(desc); const n = d.args.length; const args = this.stack.splice(this.stack.length - n, n); const t = kindOf(d.ret); const { vm } = this;
    let rcv = op === 184 ? null : this.pop(); const list = args.map((a) => a.e).join(',');
    const all = rcv ? [rcv, ...args] : args;
    if ((op === 183 || op === 184) && this.gone(cn)) { if (t !== 'V') this.push(this.zero(t), t); return; }
    if (op === 184) {
      const quick = INLINE[`${cn}.${name}${desc}`]; if (quick) { this.push(quick(...args.map((a) => a.e)), t, join(...args), args.some((a) => a.heap)); return; }
      const m = vm.method(cn, name, desc); if (!m) { this.fail('java/lang/NoSuchMethodError', `${cn.replace(/\//g, '.')}.${name}`); if (t !== 'V') this.push(this.zero(t), t); return; }
      this.effect(...all); const pre = this.init(m.cls); if (pre) this.line(pre); this.result(this.call(`${this.cls(m.cls, 'm')}.${m.key}(${list})`), t, ...all); return;
    }
    const key = vm.key(name, desc);
    if (op === 183) {
      const m = vm.method(cn, name, desc); if (!m) { this.fail('java/lang/NoSuchMethodError', `${cn.replace(/\//g, '.')}.${name}`); if (t !== 'V') this.push(this.zero(t), t); return; }
      if (name === '<init>' && m.empty) { if (rcv.e !== 'l0' && !/^t/.test(rcv.e)) this.line(rcv.e + ';'); return; }
      this.result(this.call(`${this.cls(m.cls, 'p')}.${key}.call(${rcv.e}${list ? ',' + list : ''})`), t, ...all); return;
    }
    if (op === 182 && (cn === 'java/lang/invoke/VarHandle' || cn === 'java/lang/invoke/MethodHandle') && vm.poly(cn, name)) { this.result(cn.endsWith('VarHandle') ? `${rcv.e}.vh_${name}([${list}])` : `$.t("java/lang/UnsupportedOperationException","MethodHandle is not available in CodeTakhti")`, t, ...all); return; }
    if (!rcv.simple) { rcv = this.twice(rcv, ...args); }
    if (cn.split('$')[0] === this.m.cls.name.split('$')[0]) { // private methods are not overridden
      const m = vm.method(cn, name, desc); if (m && m.access & 2) { this.effect(rcv, ...args); if (rcv.e !== 'l0') this.line(`if(${rcv.e}===null)$.nn(null);`); this.result(this.call(`${this.cls(m.cls, 'p')}.${key}.call(${rcv.e}${list ? ',' + list : ''})`), t, rcv, ...args); return; }
    }
    this.result(this.call(`${rcv.e}.${key}(${list})`), t, rcv, ...args); if (this.derefs) this.derefs.push(this.pc);
  }
  dynamic(i) {
    const site = this.cf.dyn(i); const d = parseDesc(site.desc); const n = d.args.length; const args = this.stack.splice(this.stack.length - n, n);
    const f = this.vm.bootstrap(this, site, d); // { e: function name, gen }
    this.result(f.expr ? f.expr(args) : f.gen ? this.call(`${f.e}(${args.map((a) => a.e).join(',')})`) : `${f.e}(${args.map((a) => a.e).join(',')})`, kindOf(d.ret), ...args);
  }
  konst(i) {
    const k = this.cf.konst(i);
    switch (k.t) {
      case 'I': this.push(num(k.v), 'I'); break; case 'F': case 'D': this.push(Number.isNaN(k.v) ? 'NaN' : k.v === Infinity ? 'Infinity' : k.v === -Infinity ? '(-Infinity)' : num(k.v), k.t); break;
      case 'J': this.push(k.v < 0n ? `(${k.v}n)` : k.v + 'n', 'J'); break; case 'S': this.push(this.str(k.v), 'A'); break;
      case 'C': if (this.gone(k.v)) this.push('null', 'A'); else this.push(this.mirror(k.v), 'A'); break;
      case 'Y': { const f = this.vm.condy(this, k.v); this.result(f.gen ? this.call(`${f.e}()`) : `${f.e}()`, kindOf(k.v.desc)); break; }
      default: this.fail('java/lang/UnsupportedOperationException', 'method handle constant'); this.push('null', 'A');
    }
  }

  // ---- one instruction ----
  bin(t, f) { const y = this.pop(); const x = this.pop(); this.push(f(x.e, y.e), t, join(x, y), x.heap || y.heap); }
  un(t, f) { const x = this.pop(); this.push(f(x.e), t, x.deps, x.heap); }
  load(t) {
    let i = this.pop(); let a = this.pop(); if (!a.simple) a = this.twice(a, i); if (!i.simple) i = this.twice(i, a);
    this.push(/^\d+$/.test(i.e) ? `(${i.e}<${a.e}.length?${a.e}[${i.e}]:$.b(${a.e},${i.e}))` : `(${i.e}>>>0<${a.e}.length?${a.e}[${i.e}]:$.b(${a.e},${i.e}))`, t, join(a, i), true); this.derefs.push(this.pc);
  }
  save(t) {
    let x = this.pop(); let i = this.pop(); let a = this.pop(); if (!a.simple) a = this.twice(a, i, x); if (!i.simple) i = this.twice(i, a, x); if (x.heap) x = this.twice(x, a, i); this.effect(a, i, x);
    if (t === 'A' && this.m.cls.user && x.e !== 'null') { x = this.twice(x, a, i); this.line(`if(${i.e}>>>0>=${a.e}.length)$.b(${a.e},${i.e});if(${x.e}!==null&&a_($,${a.e},${x.e}))$.as(${x.e});${a.e}[${i.e}]=${x.e};`.replace('a_($,', '$.an(')); } else this.line(`if(${i.e}>>>0>=${a.e}.length)$.b(${a.e},${i.e});${a.e}[${i.e}]=${x.e};`);
    this.derefs.push(this.pc);
  }
  /** In a recorded program: tells which line comes now, with all variables that have a value. */
  tell(pc) { const l = this.told && this.told.lines.get(pc); if (l === undefined) return; this.settle(); const vs = this.told.vars.filter((x) => x.from <= pc && pc < x.to); const n = this.use('v' + vs.map((x) => this.told.vars.indexOf(x)).join(), 'v' + this.names.length, vs); this.line(`$.T1($f,${l},${n},[${vs.map((x) => 'l' + x.i).join(',')}]);`, pc); for (const x of vs) if (x.i >= this.maxL) this.maxL = x.i + 1; }
  step(pc) {
    const { b, v } = this; const p = this.base + pc; const op = b[p];
    if (op <= 20) {
      if (op === 0) return; if (op === 1) { this.push('null', 'A'); return; } if (op <= 8) { this.push(num(op - 3), 'I'); return; } if (op <= 10) { this.push(op - 9 + 'n', 'J'); return; } if (op <= 13) { this.push(String(op - 11), 'F'); return; } if (op <= 15) { this.push(String(op - 14), 'D'); return; }
      if (op === 16) this.push(num(v.getInt8(p + 1)), 'I'); else if (op === 17) this.push(num(v.getInt16(p + 1)), 'I'); else if (op === 18) this.konst(b[p + 1]); else this.konst(v.getUint16(p + 1)); return;
    }
    if (op <= 45) { let t; let n; if (op <= 25) { t = 'IJFDA'[op - 21]; n = b[p + 1]; } else { t = 'IJFDA'[(op - 26) >> 2]; n = (op - 26) & 3; } if (n >= this.maxL) this.maxL = n + 1; this.push('l' + n, t, ['l' + n]); return; }
    if (op <= 53) { this.load('IJFDAIII'[op - 46]); return; }
    if (op <= 78) { const n = op <= 58 ? b[p + 1] : (op - 59) & 3; const x = this.pop(); this.store(n, x); return; }
    if (op <= 86) { this.save('IJFDAIII'[op - 79]); return; }
    const S = this.stack;
    switch (op) {
      case 87: { const x = this.pop(); if (x.heap) this.line(x.e + ';'); break; }
      case 88: { const x = this.pop(); if (x.heap) this.line(x.e + ';'); if (!wide(x.t)) { const y = this.pop(); if (y.heap) this.line(y.e + ';'); } break; }
      case 89: this.dup(1, 0); break; case 90: this.dup(1, 1); break; case 91: this.dup(1, wide(S[S.length - 2].t) ? 1 : 2); break;
      case 92: this.dup(wide(S[S.length - 1].t) ? 1 : 2, 0); break;
      case 93: { const w = wide(S[S.length - 1].t) ? 1 : 2; this.dup(w, 1); break; }
      case 94: { const w = wide(S[S.length - 1].t) ? 1 : 2; this.dup(w, wide(S[S.length - 1 - w].t) ? 1 : 2); break; }
      case 95: { const y = S.pop(); const x = S.pop(); S.push(y, x); break; }
      case 96: this.bin('I', (x, y) => `(${x}+${y}|0)`); break; case 97: this.bin('J', (x, y) => `BigInt.asIntN(64,${x}+${y})`); break; case 98: this.bin('F', (x, y) => `Math.fround(${x}+${y})`); break; case 99: this.bin('D', (x, y) => `(${x}+${y})`); break;
      case 100: this.bin('I', (x, y) => `(${x}-${y}|0)`); break; case 101: this.bin('J', (x, y) => `BigInt.asIntN(64,${x}-${y})`); break; case 102: this.bin('F', (x, y) => `Math.fround(${x}-${y})`); break; case 103: this.bin('D', (x, y) => `(${x}-${y})`); break;
      case 104: this.bin('I', (x, y) => `Math.imul(${x},${y})`); break; case 105: this.bin('J', (x, y) => `BigInt.asIntN(64,${x}*${y})`); break; case 106: this.bin('F', (x, y) => `Math.fround(${x}*${y})`); break; case 107: this.bin('D', (x, y) => `(${x}*${y})`); break;
      case 108: this.div('I', '/'); break; case 109: this.div('J', '/'); break; case 110: this.bin('F', (x, y) => `Math.fround(${x}/${y})`); break; case 111: this.bin('D', (x, y) => `(${x}/${y})`); break;
      case 112: this.div('I', '%'); break; case 113: this.div('J', '%'); break; case 114: this.bin('F', (x, y) => `Math.fround(${x}%${y})`); break; case 115: this.bin('D', (x, y) => `(${x}%${y})`); break;
      case 116: this.un('I', (x) => `(-${x}|0)`); break; case 117: this.un('J', (x) => `BigInt.asIntN(64,-${x})`); break; case 118: this.un('F', (x) => `(-${x})`); break; case 119: this.un('D', (x) => `(-${x})`); break;
      case 120: this.bin('I', (x, y) => `(${x}<<${y})`); break; case 122: this.bin('I', (x, y) => `(${x}>>${y})`); break; case 124: this.bin('I', (x, y) => `(${x}>>>${y}|0)`); break;
      case 121: this.bin('J', (x, y) => `BigInt.asIntN(64,${x}<<BigInt(${y}&63))`); break; case 123: this.bin('J', (x, y) => `(${x}>>BigInt(${y}&63))`); break; case 125: this.bin('J', (x, y) => `BigInt.asIntN(64,BigInt.asUintN(64,${x})>>BigInt(${y}&63))`); break;
      case 126: this.bin('I', (x, y) => `(${x}&${y})`); break; case 127: this.bin('J', (x, y) => `(${x}&${y})`); break; case 128: this.bin('I', (x, y) => `(${x}|${y})`); break; case 129: this.bin('J', (x, y) => `(${x}|${y})`); break; case 130: this.bin('I', (x, y) => `(${x}^${y})`); break; case 131: this.bin('J', (x, y) => `(${x}^${y})`); break;
      case 132: this.inc(b[p + 1], v.getInt8(p + 2)); break;
      case 133: this.un('J', (x) => `BigInt(${x})`); break; case 134: this.un('F', (x) => `Math.fround(${x})`); break; case 135: this.un('D', (x) => x); break;
      case 136: this.un('I', (x) => `Number(BigInt.asIntN(32,${x}))`); break; case 137: this.un('F', (x) => `Math.fround(Number(${x}))`); break; case 138: this.un('D', (x) => `Number(${x})`); break;
      case 139: case 142: this.un('I', (x) => `$.d2i(${x})`); break; case 140: case 143: this.un('J', (x) => `$.d2l(${x})`); break; case 141: this.un('D', (x) => x); break; case 144: this.un('F', (x) => `Math.fround(${x})`); break;
      case 145: this.un('I', (x) => `(${x}<<24>>24)`); break; case 146: this.un('I', (x) => `(${x}&65535)`); break; case 147: this.un('I', (x) => `(${x}<<16>>16)`); break;
      case 148: this.compare(0); break; case 149: case 151: this.compare(-1); break; case 150: case 152: this.compare(1); break;
      case 178: { const [cn, , d] = this.cf.ref(v.getUint16(p + 1)); if (this.gone(cn)) { this.push(this.zero(kindOf(d)), kindOf(d)); break; } const f = this.field(v.getUint16(p + 1), true); const pre = this.init(f.cls); if (pre) { this.effect(); this.line(pre); } this.push(`${this.cls(f.cls, 's')}.${f.key}`, kindOf(f.desc), NONE, true); break; }
      case 179: { if (this.gone(this.cf.ref(v.getUint16(p + 1))[0])) { this.pop(); break; } const f = this.field(v.getUint16(p + 1), true); const x = this.pop(); this.effect(x); const pre = this.init(f.cls); this.line(`${pre}${this.cls(f.cls, 's')}.${f.key}=${this.fit(f.desc, x.e)};`); break; }
      case 180: { const [cn, , d] = this.cf.ref(v.getUint16(p + 1)); if (this.gone(cn)) { this.pop(); this.push(this.zero(kindOf(d)), kindOf(d)); break; } const f = this.field(v.getUint16(p + 1), false); const o = this.pop(); this.push(`${o.e}.${f.key}`, kindOf(f.desc), o.deps, true); this.derefs.push(pc); break; }
      case 181: { if (this.gone(this.cf.ref(v.getUint16(p + 1))[0])) { this.pop(); this.pop(); break; } const f = this.field(v.getUint16(p + 1), false); const x = this.pop(); const o = this.pop(); this.effect(x, o); this.line(`${o.e}.${f.key}=${this.fit(f.desc, x.e)};`); this.derefs.push(pc); break; }
      case 182: case 183: case 184: case 185: this.invoke(op, v.getUint16(p + 1)); break;
      case 186: this.dynamic(v.getUint16(p + 1)); break;
      case 187: { const cn = this.cf.cls(v.getUint16(p + 1)); if (this.gone(cn)) { this.push('null', 'A'); break; } const c = this.vm.load(cn); if (c.access & 0x600) { this.fail('java/lang/InstantiationError', c.name); this.push('null', 'A'); break; } this.effect(); const pre = this.init(c); if (pre) this.line(pre); this.result(`new ${this.cls(c, 'k')}()`, 'A'); break; }
      case 188: { const x = this.pop(); this.result(`$.na(${JSON.stringify(ATYPE[b[p + 1]])},${x.e})`, 'A', x); break; }
      case 189: { const n = this.cf.cls(v.getUint16(p + 1)); if (this.gone(n)) { this.pop(); this.push('null', 'A'); break; } const c = this.vm.load(n[0] === '[' ? '[' + n : `[L${n};`); const x = this.pop(); this.result(`$.oa(${this.cls(c, 'c')},${x.e})`, 'A', x); break; }
      case 190: { const a = this.pop(); this.push(`${a.e}.length`, 'I', a.deps, true); this.derefs.push(pc); break; }
      case 192: this.cast(this.cf.cls(v.getUint16(p + 1))); break;
      case 193: this.instance(this.cf.cls(v.getUint16(p + 1))); break;
      case 194: { const x = this.pop(); this.effect(x); this.line(this.gen ? `yield* $.me(${x.e});` : `$.nn(${x.e});`); break; }
      case 195: { const x = this.pop(); this.effect(x); if (this.gen) this.line(`$.mx(${x.e});`); break; }
      case 196: { const w = b[p + 1]; const n = v.getUint16(p + 2); if (n >= this.maxL) this.maxL = n + 1; if (w === 132) this.inc(n, v.getInt16(p + 4)); else if (w <= 25) this.push('l' + n, 'IJFDA'[w - 21], ['l' + n]); else this.store(n, this.pop()); break; }
      case 197: { const c = this.vm.load(this.cf.cls(v.getUint16(p + 1))); const n = b[p + 3]; const d = this.stack.splice(this.stack.length - n, n); this.result(`$.ma(${this.cls(c, 'c')},[${d.map((x) => x.e).join(',')}])`, 'A', ...d); break; }
      default: throw new Error('opcode ' + op);
    }
  }
  fit(d, e) { return d === 'Z' ? `${e}&1` : d === 'B' ? `${e}<<24>>24` : d === 'S' ? `${e}<<16>>16` : d === 'C' ? `${e}&65535` : e; }
  dup(n, skip) { // copies the top n values below the next `skip` values
    const S = this.stack; for (let i = S.length - n; i < S.length; i++) if (!S[i].simple || S[i].heap) this.fix(i); const top = S.slice(S.length - n); S.splice(S.length - n - skip, 0, ...top);
  }
  div(t, sign) {
    let y = this.pop(); const x = this.pop(); const one = (a, b) => (t === 'J' ? `BigInt.asIntN(64,${a}${sign}${b})` : `(${a}${sign}${b}|0)`);
    if (/^\(?-?[1-9]\d*n?\)?$/.test(y.e)) { this.push(one(x.e, y.e), t, join(x, y), x.heap); return; }
    if (!y.simple) y = this.twice(y, x); this.push(`(${y.e}===${t === 'J' ? '0n' : '0'}?$.dz():${one(x.e, y.e)})`, t, join(x, y), true);
  }
  compare(nan) {
    let y = this.pop(); let x = this.pop(); const next = this.b[this.base + this.next[this.pc]]; const fused = next >= 153 && next <= 158;
    if (fused && this.next[this.pc] <= (this.blockEnd ?? Infinity)) { const r = new Val('', 'I', join(x, y), false); r.cmp = [x, y, nan]; r.pc = this.pc; if (!this.blockAt.has(this.next[this.pc])) { this.stack.push(r); return; } }
    x = this.twice(x, y); y = this.twice(y, x);
    this.push(nan ? `(${x.e}>${y.e}?1:${x.e}===${y.e}?0:${x.e}<${y.e}?-1:${nan})` : `(${x.e}<${y.e}?-1:${x.e}>${y.e}?1:0)`, 'I', join(x, y), false);
  }
  inc(n, by) { const l = 'l' + n; for (let k = 0; k < this.stack.length; k++) if (this.stack[k].deps.includes(l)) this.fix(k); this.line(`${l}=${l}${by < 0 ? by : '+' + by}|0;`); }
  cast(name) {
    if (name === 'java/lang/Object') return; if (!this.has(name)) { const y = this.twice(this.pop()); this.effect(y); this.line(`if(${y.e}!==null)$.t("java/lang/NoClassDefFoundError",${JSON.stringify(name)});`); this.stack.push(y); return; } const c = this.vm.load(name);
    let x = this.pop(); if (x.e === 'null') { this.stack.push(x); return; } x = this.twice(x);
    this.effect(x); this.line(c.array ? `if(${x.e}!==null&&!$.io(${x.e},${this.cls(c, 'c')}))$.cc(${x.e},${this.cls(c, 'c')});` : `if(${x.e}!==null&&${x.e}.$i${c.id}!==true)$.cc(${x.e},${this.cls(c, 'c')});`); this.stack.push(new Val(x.e, 'A', x.deps));
  }
  instance(name) {
    let x = this.pop(); if (name === 'java/lang/Object') { this.push(`(${x.e}!==null?1:0)`, 'I', x.deps, x.heap); return; }
    const c = this.has(name) && this.vm.load(name); if (!c) { if (x.heap) this.line(x.e + ';'); this.push('0', 'I'); return; } x = this.twice(x);
    this.push(c.array ? `(${x.e}!==null&&$.io(${x.e},${this.cls(c, 'c')})?1:0)` : `(${x.e}!==null&&${x.e}.$i${c.id}===true?1:0)`, 'I', x.deps, x.heap);
  }

  // ---- all together ----
  build() {
    const { m } = this; this.desc = parseDesc(m.desc); this.maxL = this.code.locals; this.derefs = []; this.stack = []; this.hold = NONE; this.pc = 0;
    const tracer = m.cls.user && this.vm.tracer; this.told = tracer ? plan(this.cf, m, this.code, this.vm.tracer.blocks) : null; const locks = this.gen && (m.access & 0x20); this.slice = this.gen && m.cls.user;
    this.scan(); this.shape(); this.blocks[0].types = [];
    if (this.blocks[0].loop || this.blocks[0].handler) this.tree(this.blocks[0], null); else this.tree(this.blocks[0], []);
    const params = []; let s = 0; const vars = []; if (!(m.access & 8)) { vars.push('l0=this'); s = 1; } const isParam = new Set([0]);
    for (const a of this.desc.args) { params.push('l' + s); isParam.add(s); s += wide(a) ? 2 : 1; }
    for (let i = m.access & 8 ? 0 : 1; i < this.maxL; i++) if (!params.includes('l' + i)) vars.push('l' + i);
    for (let i = 0; i < this.maxS; i++) vars.push('s' + i); for (let i = 0; i < this.temps; i++) vars.push('t' + i); if (this.regions.length > 1) vars.push('$x=0');
    let head = `"use strict";return function${this.gen ? '*' : ''} ${/^[\w$]+$/.test(m.name) ? '_' + m.name : '_x'}(${params.join(',')}){${vars.length ? `var ${vars.join(',')};` : ''}`; let tail = '}';
    if (locks) { const o = m.access & 8 ? this.use('o' + m.cls.id, 'o' + m.cls.id, this.vm.mirror(m.cls)) : 'this'; head += `const $l=${o};yield* $.me($l);try{`; tail = '}finally{$.mx($l);}}'; } if (this.told) head += `const $f=$.T0(${tracer.register(m, this.told)});`;
    if (this.regions.length > 1) { const H = { regions: this.regions, table: this.table.map((h) => ({ target: h.target, cls: h.type ? this.vm.load(this.cf.cls(h.type), true) : null, any: !h.type })) }; this.names.push('H'); this.values.push(H); }
    const text = `${head}\n${this.out.join('\n')}\n${tail}\n//# sourceURL=j:${m.id}`;
    m.map = this.map; m.derefs = this.derefs; if (this.vm.keepText) m.text = text;
    try { return new Function(...this.names, text)(...this.values); } catch (e) { if (e instanceof SyntaxError) { e.message += ` in ${m.cls.name}.${m.name}${m.desc}\n${text}`; } throw e; }
  }
}
/** Calls that JavaScript has a direct equivalent for. */
const D1 = (f) => (x) => `Math.${f}(${x})`;
const INLINE = {
  'java/lang/Math.sqrt(D)D': D1('sqrt'), 'java/lang/StrictMath.sqrt(D)D': D1('sqrt'), 'java/lang/Math.floor(D)D': D1('floor'), 'java/lang/Math.ceil(D)D': D1('ceil'), 'java/lang/StrictMath.floor(D)D': D1('floor'), 'java/lang/StrictMath.ceil(D)D': D1('ceil'),
  'java/lang/Math.sin(D)D': D1('sin'), 'java/lang/Math.cos(D)D': D1('cos'), 'java/lang/Math.tan(D)D': D1('tan'), 'java/lang/Math.asin(D)D': D1('asin'), 'java/lang/Math.acos(D)D': D1('acos'), 'java/lang/Math.atan(D)D': D1('atan'), 'java/lang/Math.exp(D)D': D1('exp'), 'java/lang/Math.log(D)D': D1('log'), 'java/lang/Math.log10(D)D': D1('log10'), 'java/lang/Math.cbrt(D)D': D1('cbrt'),
  'java/lang/Math.atan2(DD)D': (y, x) => `Math.atan2(${y},${x})`, 'java/lang/Math.abs(D)D': D1('abs'),
};
