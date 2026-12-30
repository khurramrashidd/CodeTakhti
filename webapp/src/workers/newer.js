// Newer functions of the language that an older Android System WebView does not have yet.
const add = (o, all) => { for (const [k, f] of Object.entries(all)) if (!o[k]) Object.defineProperty(o, k, { value: f, writable: true, configurable: true }); };
add(Array.prototype, {
  findLast(f, me) { for (let i = this.length - 1; i >= 0; i--) if (f.call(me, this[i], i, this)) return this[i]; return undefined; },
  findLastIndex(f, me) { for (let i = this.length - 1; i >= 0; i--) if (f.call(me, this[i], i, this)) return i; return -1; },
  toSorted(f) { return [...this].sort(f); }, toReversed() { return [...this].reverse(); }, toSpliced(...a) { const c = [...this]; c.splice(...a); return c; },
  with(i, v) { const c = [...this]; const at = i < 0 ? c.length + i : i; if (at < 0 || at >= c.length) throw new RangeError('Invalid index : ' + i); c[at] = v; return c; },
});
add(Object, { groupBy(items, f) { const out = Object.create(null); let i = 0; for (const x of items) { const k = f(x, i++); (out[k] ||= []).push(x); } return out; } });
add(Map, { groupBy(items, f) { const out = new Map(); let i = 0; for (const x of items) { const k = f(x, i++); if (out.has(k)) out.get(k).push(x); else out.set(k, [x]); } return out; } });
add(Promise, { withResolvers() { let resolve; let reject; const promise = new Promise((a, b) => { resolve = a; reject = b; }); return { promise, resolve, reject }; } });
if (!self.structuredClone) self.structuredClone = (v) => { const seen = new Map(); const go = (x) => { if (x === null || typeof x !== 'object') { if (typeof x === 'function' || typeof x === 'symbol') throw new Error('This value could not be cloned.'); return x; } if (seen.has(x)) return seen.get(x); let c; if (Array.isArray(x)) { c = []; seen.set(x, c); x.forEach((y, i) => { c[i] = go(y); }); } else if (x instanceof Date) c = new Date(x); else if (x instanceof Map) { c = new Map(); seen.set(x, c); x.forEach((y, k) => c.set(go(k), go(y))); } else if (x instanceof Set) { c = new Set(); seen.set(x, c); x.forEach((y) => c.add(go(y))); } else { c = {}; seen.set(x, c); for (const k of Object.keys(x)) c[k] = go(x[k]); } return c; }; return go(v); };
