// Helpers that translated Java code calls: checks, arrays, exceptions, locks and threads.
import { parseDesc, kindOf } from './classfile.js';
import { Halt, TYPED, drive } from './vm.js';

const WRAP = { I: 'Integer', J: 'Long', F: 'Float', D: 'Double', Z: 'Boolean', B: 'Byte', C: 'Character', S: 'Short' };
const UNWRAP = { I: 'intValue', J: 'longValue', F: 'floatValue', D: 'doubleValue', Z: 'booleanValue', B: 'byteValue', C: 'charValue', S: 'shortValue' };
const FRAME = /j:(\d+):(\d+):\d+/;

/** The shortest text for a double, in Java's format. */
export function doubleText(x) {
  if (Number.isNaN(x)) return 'NaN'; if (x === Infinity) return 'Infinity'; if (x === -Infinity) return '-Infinity'; if (x === 0) return Object.is(x, -0) ? '-0.0' : '0.0';
  let s = x.toExponential(); if (!s.includes('.')) { const t = x.toExponential(1); if (Number(t) === x) s = t; } return layout(x, s);
}
export function floatText(x) {
  if (Number.isNaN(x)) return 'NaN'; if (x === Infinity) return 'Infinity'; if (x === -Infinity) return '-Infinity'; if (x === 0) return Object.is(x, -0) ? '-0.0' : '0.0';
  for (let p = 1; p < 9; p++) {
    let s = x.toExponential(p); if (Math.fround(Number(s)) !== x) continue;
    if (/^50*$/.test(x.toExponential(60).split('e')[0].replace(/[-.]/g, '').slice(p + 1))) { const [m, e] = s.split('e'); const last = m[m.length - 1]; if (Number(last) & 1) { const t = `${m.slice(0, -1)}${last - 1}e${e}`; if (Math.fround(Number(t)) === x) s = t; } } // exactly in the middle: Java takes the even digit
    return layout(x, s);
  } return layout(x, x.toExponential());
}
function layout(x, exp) {
  const [m, e] = exp.replace('-', x < 0 ? '' : '-').split('e'); let digits = m.replace('.', '').replace('-', '').replace(/0+$/, '') || '0'; const n = Number(e); const sign = x < 0 ? '-' : '';
  if (n >= -3 && n < 7) { if (n < 0) return `${sign}0.${'0'.repeat(-n - 1)}${digits}`; digits = digits.padEnd(n + 1, '0'); return `${sign}${digits.slice(0, n + 1)}.${digits.slice(n + 1) || '0'}`; }
  return `${sign}${digits[0]}.${digits.slice(1) || '0'}E${n}`;
}

export function runtime(vm) {
  const rt = {
    q: 1 << 30, cur: null, threads: [], since: 0,
    // ---- checks ----
    t(type, msg) { throw vm.make(type, msg); },
    dz() { throw vm.make('java/lang/ArithmeticException', '/ by zero'); },
    b(a, i) { if (a === null) throw rt.npe(); throw vm.make('java/lang/ArrayIndexOutOfBoundsException', `Index ${i} out of bounds for length ${a.length}`); },
    npe() { const o = vm.make('java/lang/NullPointerException'); o.$n = true; return o; },
    nn(o) { if (o === null) throw rt.npe(); },
    th(o) { if (o === null) throw rt.npe(); return o; },
    d2i(x) { return x > -2147483649 && x < 2147483648 ? x | 0 : x > 0 ? 2147483647 : x < 0 ? -2147483648 : 0; },
    d2l(x) { if (Number.isNaN(x)) return 0n; if (x >= 9223372036854775807) return 9223372036854775807n; if (x <= -9223372036854775808) return -9223372036854775808n; return BigInt(Math.trunc(x)); },
    // ---- types ----
    io(o, c) { // instanceof for any class
      if (!c.array) return o['$i' + c.id] === true; const k = o.$c; return !!(k && k.array) && rt.sub(k, c);
    },
    sub(a, b) { // can a value of class a be stored where b is expected?
      if (a === b) return true; if (b.array) return !!a.array && (a.elem.prim || b.elem.prim ? a.elem === b.elem : rt.sub(a.elem, b.elem));
      if (a.array) return b === vm.Object || a.ifaces.includes(b); return !!a.all && a.all.has(b);
    },
    nameOf(c) { if (c.prim) return c.name; if (!c.array) return c.name.replace(/\//g, '.'); let e = c; let d = ''; while (e.array) { e = e.elem; d += '[]'; } return rt.nameOf(e) + d; },
    where(c) { while (c.array) c = c.elem; return c.user ? "is in unnamed module of loader 'app'" : 'is in module java.base of loader \'bootstrap\''; },
    binary(c) { return c.array ? c.name.replace(/\//g, '.') : rt.nameOf(c); },
    cc(o, c) {
      const a = o.$c; const [x, y] = [rt.binary(a), rt.binary(c)]; const base = (k) => { while (k.array) k = k.elem; return k; }; const u = !!base(a).user; const w = !!base(c).user;
      const tail = u === w ? `${x} and ${y} are in ${u ? "unnamed module of loader 'app'" : "module java.base of loader 'bootstrap'"}` : `${x} ${rt.where(a)}; ${y} ${rt.where(c)}`; throw vm.make('java/lang/ClassCastException', `class ${x} cannot be cast to class ${y} (${tail})`);
    },
    // ---- arrays ----
    na(t, n) { if (n < 0) throw vm.make('java/lang/NegativeArraySizeException', String(n)); if (n * TYPED[t].BYTES_PER_ELEMENT > 1073741824) rt.full(); return new TYPED[t](n); },
    full() { throw vm.make('java/lang/OutOfMemoryError', 'Java heap space'); },
    oa(c, n) { if (n < 0) throw vm.make('java/lang/NegativeArraySizeException', String(n)); if (n > 268435456) rt.full(); const a = n < 50000 ? new Array(n) : []; if (n < 50000) a.fill(null); else for (let i = 0; i < n; i++) a.push(null); a.$c = c; return a; },
    arr(c, n) { return c.elem.prim ? rt.na(c.elem.prim, n) : rt.oa(c, n); },
    ma(c, d) { for (const n of d) if (n < 0) throw vm.make('java/lang/NegativeArraySizeException', String(n)); const go = (k, i) => { const a = rt.arr(k, d[i]); if (i + 1 < d.length) for (let j = 0; j < d[i]; j++) a[j] = go(k.elem, i + 1); return a; }; return go(c, 0); },
    an(a, o) { const e = a.$c.elem; return e !== vm.Object && !(e.array ? rt.io(o, e) : o['$i' + e.id] === true); },
    as(o) { throw vm.make('java/lang/ArrayStoreException', rt.binary(o.$c)); },
    copy(a, i, b, j, n) {
      if (a === null || b === null) throw rt.npe(); if (!a.$c || !a.$c.array || !b.$c || !b.$c.array) throw vm.make('java/lang/ArrayStoreException', 'arraycopy: not an array');
      if (i < 0 || j < 0 || n < 0 || i + n > a.length || j + n > b.length) { const bad = i < 0 ? `source index ${i}` : j < 0 ? `destination index ${j}` : n < 0 ? `length ${n} is negative` : i + n > a.length ? `last source index ${i + n}` : `last destination index ${j + n}`; const [k, len] = i + n > a.length || i < 0 ? ['', a.length] : ['', b.length]; const ty = (x) => (x.$c.elem.prim ? x.$c.elem.name : 'object array'); throw vm.make('java/lang/ArrayIndexOutOfBoundsException', n < 0 ? `arraycopy: ${bad}` : `arraycopy: ${bad} out of bounds for ${ty(i + n > a.length || i < 0 ? a : b)}[${len}]${k}`); }
      if (ArrayBuffer.isView(a) || ArrayBuffer.isView(b)) { if (a.constructor !== b.constructor) throw vm.make('java/lang/ArrayStoreException', 'arraycopy: type mismatch'); if (n < 24) { if (a === b && i < j) for (let k = n - 1; k >= 0; k--) b[j + k] = a[i + k]; else for (let k = 0; k < n; k++) b[j + k] = a[i + k]; } else b.set(a.subarray(i, i + n), j); return; }
      if (b.$c !== a.$c && b.$c.elem !== vm.Object && !rt.sub(a.$c, b.$c)) for (let k = 0; k < n; k++) if (a[i + k] !== null && rt.an(b, a[i + k])) throw vm.make('java/lang/ArrayStoreException', `arraycopy: element type mismatch: can not cast one of the elements of ${rt.nameOf(a.$c)} to the type of the destination array, ${rt.nameOf(b.$c.elem)}`);
      if (a === b && i < j) for (let k = n - 1; k >= 0; k--) b[j + k] = a[i + k]; else for (let k = 0; k < n; k++) b[j + k] = a[i + k];
    },
    // ---- exceptions ----
    /** Any thrown thing as a Java exception. Orders to end the program pass through. */
    w(e) {
      if (e !== null && typeof e === 'object' && e.$c) return e; if (e instanceof Halt) throw e;
      let o; if (e instanceof RangeError) { if (/call stack/i.test(e.message)) { o = vm.make('java/lang/StackOverflowError'); o.$e = e; } else { o = vm.make('java/lang/OutOfMemoryError', 'Java heap space'); o.$e = e; } } else if (e instanceof TypeError && /(of null|null \()/.test(e.message)) { o = rt.npe(); o.$e = e; } else { if (!e || !e.bug) { const x = new Halt('bug', `${e && e.message && e.message.slice(0, 300)}\n${e && e.stack ? rt.frames(e).slice(0, 8).map((f) => `${f.m.cls.name}.${f.m.name}${f.m.desc}:${f.line}`).join('\n') : ''}\n${String(e && e.stack).split('\n').filter((l) => /^\s+at/.test(l)).slice(0, 6).join('\n')}`); x.bug = true; throw x; } throw e; } return o;
    },
    h(H, x, e) { for (const k of H.regions[x]) { const t = H.table[k]; if (t.any || (t.cls && e['$i' + t.cls.id] === true)) return t.target; } return -1; },
    /** Java frames of a JavaScript error, newest first: { m, pc, line }. */
    frames(e) {
      const out = []; for (const l of String(e.stack).split('\n')) { const r = FRAME.exec(l); if (!r) continue; const m = vm.methods[r[1]]; if (!m) continue; const js = Number(r[2]) - 4; const pc = m.map[js] ?? 0; const cf = m.cls.cf; m.info ||= cf.code(m.raw); out.push({ m, pc, js, line: cf.lineAt(m.info, pc) }); } return out;
    },
    trace(o) { // without the frames that only build the exception
      if (o.$f) return o.$f; const f = o.$e ? rt.frames(o.$e) : []; let i = 0; if (!(o.$e instanceof TypeError || o.$e instanceof RangeError)) { while (i < f.length && f[i].m.name === 'fillInStackTrace') i++; while (i < f.length && f[i].m.name === '<init>' && o.$c.all.has(f[i].m.cls)) i++; } return (o.$f = f.slice(i));
    },
    // ---- initialising classes ----
    begin(c) { c.i = 1; const s = []; if (!c.iface && c.super && !c.super.i) s.push(c.super); if (!c.iface) for (const x of c.all) if (x.iface && !x.i && x.defaultsInit) s.push(x); return s; },
    failed(c, e) { e = rt.w(e); c.i = 0; if (!c.bad) c.bad = true; if (e['$i' + vm.load('java/lang/Error').id]) return e; const x = vm.create('java/lang/ExceptionInInitializerError', '(Ljava/lang/Throwable;)V', e); x.$e = e.$e; return x; },
    i(c) { if (c.i) return; if (c.bad) throw vm.make('java/lang/NoClassDefFoundError', `Could not initialize class ${rt.nameOf(c)}`); for (const s of rt.begin(c)) rt.i(s); if (c.clinit) try { vm.link(c.clinit).call(null); } catch (e) { throw rt.failed(c, e); } },
    * ig(c) { if (c.i) return; if (c.bad) throw vm.make('java/lang/NoClassDefFoundError', `Could not initialize class ${rt.nameOf(c)}`); for (const s of rt.begin(c)) yield* rt.ig(s); if (c.clinit) try { yield* vm.link(c.clinit).call(null); } catch (e) { throw rt.failed(c, e); } },
    // ---- step by step ----
    T0: (k) => vm.tracer.enter(k), T1: (f, l, n, v) => vm.tracer.line(f, l, n, v), T2: (f, v, d) => vm.tracer.leave(f, v, d),
    // ---- locks and threads ----
    lock(o) { if (o === null) throw rt.npe(); let m = o.$m; if (!m) { m = { owner: null, count: 0, wait: [] }; Object.defineProperty(o, '$m', { value: m, configurable: true, writable: true }); } return m; },
    * me(o) { const m = rt.lock(o); const t = rt.cur; if (m.owner !== t && m.owner !== null) { t.state = 'BLOCKED'; t.on = m; t.test = () => m.owner === null; do yield; while (m.owner !== null); t.on = null; t.state = 'RUNNABLE'; } m.owner = t; m.count++; },
    mx(o) { const m = o.$m; if (m && --m.count === 0) m.owner = null; },
    * sl() { rt.q = 4000; if (performance.now() - rt.since > 8 && rt.threads.length > 1) yield; },
    owns(o) { const m = o.$m; if (vm.gen && (!m || m.owner !== rt.cur)) throw vm.make('java/lang/IllegalMonitorStateException', 'current thread is not owner'); return m; },
    * wait(o, ms) {
      const m = rt.owns(o); const t = rt.cur; if (t.interrupted) { rt.clear(t); throw vm.make('java/lang/InterruptedException'); }
      const n = m.count; m.count = 0; m.owner = null; const w = { t, go: false }; m.wait.push(w); t.until = ms > 0 ? performance.now() + ms : Infinity; t.state = ms > 0 ? 'TIMED_WAITING' : 'WAITING'; t.test = () => w.go || t.interrupted || performance.now() >= t.until; yield;
      const at = m.wait.indexOf(w); if (at >= 0) m.wait.splice(at, 1); t.until = Infinity; while (m.owner !== null) { t.state = 'BLOCKED'; t.test = () => m.owner === null; yield; } m.owner = t; m.count = n; t.state = 'RUNNABLE'; if (t.interrupted && !w.go) { rt.clear(t); throw vm.make('java/lang/InterruptedException'); }
    },
    notify(o, all) { const m = rt.owns(o); if (!m) return; while (m.wait.length) { m.wait.shift().go = true; if (!all) break; } },
    * sleep(ms) { const t = rt.cur; if (t.interrupted) { rt.clear(t); throw vm.make('java/lang/InterruptedException', 'sleep interrupted'); } t.until = performance.now() + ms; t.state = 'TIMED_WAITING'; t.test = () => t.interrupted || performance.now() >= t.until; yield; t.until = Infinity; t.state = 'RUNNABLE'; if (t.interrupted) { rt.clear(t); throw vm.make('java/lang/InterruptedException', 'sleep interrupted'); } },
    * park(abs, n) { const t = rt.cur; if (t.permit) { t.permit = false; return; } if (t.interrupted) return; t.until = n > 0 ? (abs ? performance.now() + n - Date.now() : performance.now() + n / 1e6) : Infinity; t.state = n > 0 ? 'TIMED_WAITING' : 'WAITING'; t.test = () => t.permit || t.interrupted || performance.now() >= t.until; yield; t.permit = false; t.until = Infinity; t.state = 'RUNNABLE'; },
    clear(t) { t.interrupted = false; t.obj._interrupted = 0; },
    thread(obj, gen) { const t = { obj, gen, test: null, until: Infinity, permit: false, interrupted: false, state: 'RUNNABLE', on: null }; Object.defineProperty(obj, '$t', { value: t, writable: true, configurable: true }); return t; },
    start(obj) { const run = vm.lookup(obj.$c, vm.key('run', '()V')); const t = rt.thread(obj, null); obj._eetop = 1n; obj._holder._threadStatus = 5; t.gen = rt.life(t, run); rt.threads.push(t); if (vm.tracer) vm.tracer.born(rt.cur, t); },
    * life(t, run) {
      const { obj } = t; try { yield* vm.callG(run, obj); } catch (e) { const x = rt.w(e); yield* vm.callG(vm.lookup(obj.$c, vm.key('dispatchUncaughtException', '(Ljava/lang/Throwable;)V')), obj, [x]); }
      yield* rt.finish(t);
    },
    * finish(t) { const { obj } = t; yield* vm.callG(vm.method('java/lang/Thread', 'exit', '()V'), obj); yield* rt.me(obj); obj._eetop = 0n; obj._holder._threadStatus = 2; rt.notify(obj, true); rt.mx(obj); },
    /** Runs all threads until only daemons are left. */
    async loop() {
      let at = 0;
      for (;;) {
        const live = rt.threads; if (!live.some((t) => !t.obj._holder._daemon)) return;
        let pick = null; for (let i = 0; i < live.length; i++) { const t = live[(at + i) % live.length]; if (!t.test || t.test()) { pick = t; at = (at + i) % live.length; break; } }
        if (!pick) { const next = Math.min(...live.map((t) => t.until)); const out = live.some((t) => t.outside); if (next === Infinity && !out) throw new Halt('deadlock', live.filter((t) => !t.obj._holder._daemon)); vm.io.flush(); if (vm.tracer) vm.tracer.idle(); await Promise.race([...(next === Infinity ? [] : [new Promise((r) => { setTimeout(r, Math.max(0, next - performance.now())); })]), ...(out && vm.door ? [vm.door.wait()] : [])]); continue; }
        if (vm.door && performance.now() - (rt.rested || 0) > 30) { rt.rested = performance.now(); await new Promise((r) => { setTimeout(r, 0); }); } // lets clicks come in
        pick.test = null; rt.cur = pick; rt.since = performance.now(); rt.q = 4000; if (vm.tracer) vm.tracer.begin(pick); const r = pick.gen.next(); if (vm.tracer) vm.tracer.end(pick, r.done);
        if (r.done) { rt.threads.splice(rt.threads.indexOf(pick), 1); } else at++;
      }
    },
    // ---- strings and special methods ----
    * text(o) { if (o === null) return 'null'; if (o.$c === vm.String) return vm.js(o); const s = o[vm.key('toString', '()Ljava/lang/String;')](); const r = vm.gen ? yield* s : s; return r === null ? 'null' : vm.js(r); },
    ds: doubleText, fs: floatText,
    /** Joins texts: Java strings are copied as bytes, which keeps `s += x` in a loop quick. */
    cat(parts) {
      let n = 0; let wide = false; for (const p of parts) if (typeof p === 'string') n += p.length; else if (p._coder) { wide = true; n += p._value.length >> 1; } else n += p._value.length;
      const o = new vm.String.K();
      if (!wide) { const a = new Int8Array(n); let at = 0; for (const p of parts) { if (typeof p === 'string') { for (let i = 0; i < p.length; i++) { const c = p.charCodeAt(i); if (c > 255) wide = true; a[at++] = c; } } else { const v = p._value; if (v.length > 40) a.set(v, at); else for (let i = 0; i < v.length; i++) a[at + i] = v[i]; at += v.length; } } if (!wide) { o._value = a; return o; } }
      const a = new Uint16Array(n); let at = 0; for (const p of parts) { if (typeof p === 'string') for (let i = 0; i < p.length; i++) a[at++] = p.charCodeAt(i); else { const v = p._value; if (p._coder) { const w = new Uint16Array(v.buffer, v.byteOffset, v.length >> 1); a.set(w, at); at += w.length; } else for (let i = 0; i < v.length; i++) a[at++] = v[i] & 255; } }
      o._value = new Int8Array(a.buffer); o._coder = 1; return o;
    },
    * piece(o) { if (o === null) return 'null'; if (o.$c === vm.String) return o; const r = yield* o[vm.key('toString', '()Ljava/lang/String;')](); return r === null ? 'null' : r; },
    pieceNow(o) { if (o === null) return 'null'; if (o.$c === vm.String) return o; const r = o[vm.key('toString', '()Ljava/lang/String;')](); return r === null ? 'null' : r; },
    concat(recipe, consts, types) {
      const Y = vm.gen ? 'yield* $.piece' : '$.pieceNow'; const parts = []; let a = 0; let k = 0; let lit = ''; const flush = () => { if (lit) { parts.push(JSON.stringify(lit)); lit = ''; } };
      for (const ch of recipe) {
        if (ch === '\u0001') { flush(); const t = types[a]; const n = 'a' + a++; parts.push(t === 'Z' ? `${n}?"true":"false"` : t === 'C' ? `String.fromCharCode(${n})` : t === 'D' ? `$.ds(${n})` : t === 'F' ? `$.fs(${n})` : kindOf(t) === 'A' ? `${Y}(${n})` : `""+${n}`); } else if (ch === '\u0002') { const c = consts[k++]; lit += c.t === 'S' ? c.v : String(c.v); } else lit += ch;
      }
      flush(); // eslint-disable-next-line no-new-func
      return new Function('$', `return function${vm.gen ? '*' : ''}(${types.map((_, i) => 'a' + i).join(',')}){return $.cat([${parts.join(',')}]);}`)(rt);
    },
    /** Box and unbox text for generated functions. */
    conv(from, to, e, use) {
      const Y = (x) => (vm.gen ? `(yield* ${x})` : x); const a = kindOf(from); const b = kindOf(to);
      if (a === 'A' && b === 'A') return e; if (a === 'A') { let w = Object.keys(WRAP).find((k) => from === `Ljava/lang/${WRAP[k]};`) || to; if (!WRAP[w]) w = to; return rt.widen(w, to, Y(`${e}.${vm.key(UNWRAP[w], '()' + w)}()`)); }
      if (b === 'A') { let w = Object.keys(WRAP).find((k) => to === `Ljava/lang/${WRAP[k]};`) || from; if (kindOf(from) !== kindOf(w)) w = from; const c = vm.load('java/lang/' + WRAP[w]); return Y(`${use(c.M)}.${vm.key('valueOf', `(${w})Ljava/lang/${WRAP[w]};`)}(${rt.widen(from, w, e)})`); }
      return rt.widen(from, to, e);
    },
    widen(from, to, e) { const a = kindOf(from); const b = kindOf(to); if (a === b) return e; if (b === 'J') return `BigInt(${e})`; if (a === 'J') return b === 'F' ? `Math.fround(Number(${e}))` : `Number(${e})`; return b === 'F' ? `Math.fround(${e})` : e; },
    adapt(impl, inst, caps, host) {
      const [cn, name, desc] = impl.ref; const d = parseDesc(desc); const names = ['$']; const vals = [rt]; const use = (v) => { let i = vals.indexOf(v); if (i < 0) { i = vals.length; vals.push(v); names.push('v' + i); } return names[i]; };
      const have = [...caps.map((t, i) => [t, `this.$a[${i}]`]), ...inst.args.map((t, i) => [t, 'a' + i])]; const { kind } = impl; const obj = kind === 5 || kind === 7 || kind === 9; const want = obj ? [cn[0] === '[' ? cn : `L${cn};`, ...d.args] : d.args;
      const args = want.map((t, i) => rt.conv(have[i][0], t, have[i][1], use)); const Y = (x) => (vm.gen ? `(yield* ${x})` : x); let e; let pre = ''; let ret = d.ret; const m = vm.method(cn, name, desc); const init = (c) => (c.needsInit && c !== host ? `if(!${use(c)}.i)${vm.gen ? 'yield* $.ig' : '$.i'}(${use(c)});` : '');
      if (kind === 6) { pre = init(m.cls); e = Y(`${use(m.cls.M)}.${m.key}(${args.join(',')})`); } else if (kind === 8) { const c = vm.load(cn); pre = `${init(c)}const o=new ${use(c.K)}();${m.empty ? '' : Y(`${use(c.P)}.${m.key}.call(${['o', ...args].join(',')})`) + ';'}`; e = 'o'; ret = `L${cn};`; } else if (kind === 7 || (m && m.access & 2)) e = Y(`${use(m.cls.P)}.${m.key}.call(${args.join(',')})`); else e = Y(`${args[0]}.${vm.key(name, desc)}(${args.slice(1).join(',')})`);
      const out = inst.ret === 'V' ? `${e};` : `return ${rt.conv(ret, inst.ret, e, use)};`; // eslint-disable-next-line no-new-func
      return new Function(...names, `return function${vm.gen ? '*' : ''} lambda(${inst.args.map((_, i) => 'a' + i).join(',')}){${pre}${out}}`)(...vals);
    },
    hash: (t, v) => { switch (t) { case 'Z': return v ? 1231 : 1237; case 'J': return Number(BigInt.asIntN(32, v ^ BigInt.asIntN(64, BigInt.asUintN(64, v) >> 32n))); case 'F': case 'D': return vm.static(`java/lang/${WRAP[t]}`, 'hashCode', `(${t})I`, v); default: return v; } },
    record(kind, rec, names, fields) {
      const both = (g) => (vm.gen ? g : (...a) => drive(g(...a))); const short = rec.name.split('/').pop().split('$').pop();
      if (kind === 'toString') return both(function* (o) { let s = short + '['; for (let i = 0; i < names.length; i++) { const t = fields[i].desc; const v = o[fields[i].key]; s += (i ? ', ' : '') + names[i] + '=' + (t === 'Z' ? !!v : t === 'C' ? String.fromCharCode(v) : t === 'D' ? doubleText(v) : t === 'F' ? floatText(v) : kindOf(t) === 'A' ? yield* rt.text(v) : v); } return vm.str(s + ']'); });
      if (kind === 'hashCode') return both(function* (o) { let h = 0; for (const f of fields) { const v = o[f.key]; let x; if (kindOf(f.desc) !== 'A') x = rt.hash(f.desc, v); else if (v === null) x = 0; else { const r = v[vm.key('hashCode', '()I')](); x = vm.gen ? yield* r : r; } h = (Math.imul(h, 31) + x) | 0; } return h; });
      return both(function* (o, p) { if (o === p) return 1; if (p === null || p.$c !== rec) return 0; for (const f of fields) { const a = o[f.key]; const b = p[f.key]; if (kindOf(f.desc) !== 'A') { if (!(f.desc === 'D' || f.desc === 'F' ? Object.is(a, b) : a === b)) return 0; } else if (a !== b) { if (a === null || b === null) return 0; const r = a[vm.key('equals', '(Ljava/lang/Object;)Z')](b); if (!(vm.gen ? yield* r : r)) return 0; } } return 1; });
    },
    typeSwitch(isEnum, labels) {
      const Int = vm.load('java/lang/Integer'); const Chr = vm.load('java/lang/Character');
      return (o, from) => { if (o === null) return -1; for (let i = from; i < labels.length; i++) { const l = labels[i]; if (l.t === 'C') { l.c ||= vm.load(l.v); if (rt.io(o, l.c)) return i; } else if (l.t === 'S') { if (isEnum ? vm.js(o._name) === l.v : o.$c === vm.String && vm.js(o) === l.v) return i; } else if (l.t === 'Y') { let v = l.v(); if (v && v.enumOf) { const n = typeof v.enumOf === 'string' ? v.enumOf : vm.js(v.enumOf); v = vm.enumValue(vm.load(n.replace(/\./g, '/')), v.name); } if (v === o) return i; } else if ((o.$c === Int || o.$c === Chr) && o._value === Number(l.v)) return i; } return labels.length; };
    },
  };
  return rt;
}
