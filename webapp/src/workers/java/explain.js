// Says what was null, in the words Java uses: Cannot invoke "String.length()" because "name" is null
import { parseDesc } from './classfile.js';

// Stack slots taken and given by the simple instructions, from aconst_null (1) to monitorexit (195).
const fx = {}; const set = (range, pop, push) => { for (const r of range.split(' ')) { const [a, b] = r.split('-').map(Number); for (let i = a; i <= (b || a); i++) fx[i] = [pop, push]; } };
set('0 116-119 132 134 139 145-147 177 167 200', 0, 0); set('1-8 11-13 16-19 21 23 25 26-29 34-37 42-45', 0, 1); set('9-10 14-15 20 22 24 30-33 38-41', 0, 2); set('46 48 50-53', 2, 1); set('47 49', 2, 2); set('54 56 58 59-62 67-70 75-78 87', 1, 0); set('55 57 63-66 71-74 88', 2, 0); set('79 81 83-86', 3, 0); set('80 82', 4, 0);
set('96 98 100 102 104 106 108 110 112 114 120 122 124 126 128 130', 2, 1); set('97 99 101 103 105 107 109 111 113 115 127 129 131', 4, 2); set('121 123 125', 3, 2); set('133 135 140 141', 1, 2); set('136 137 142 144', 2, 1); set('138 143', 2, 2); set('148 151 152', 4, 1); set('149 150', 2, 1); set('153-158 170-172 174 176 191 194 195 198 199', 1, 0); set('159-166 173 175', 2, 0); set('188 189 190 192 193', 1, 1); set('187', 0, 1);
const ARR = ['int', 'long', 'float', 'double', 'object', 'byte/boolean', 'char', 'short'];
const slots = (d) => (d === 'V' ? 0 : d === 'J' || d === 'D' ? 2 : 1);
const NAMES = { Z: 'boolean', B: 'byte', C: 'char', S: 'short', I: 'int', J: 'long', F: 'float', D: 'double' };
const short = (n) => n.replace(/\//g, '.').replace(/^java\.lang\.(Object|String)$/, '$1');
const type = (d) => { let n = 0; while (d[n] === '[') n++; const e = d.slice(n); return (e[0] === 'L' ? short(e.slice(1, -1)) : NAMES[e]) + '[]'.repeat(n); };

export function explainNull(vm, x, nameLocal) {
  const f = vm.rt.trace(x)[0]; if (!f || !x.$n) return null; const { m, line } = f; const { cf } = m.cls; const { b, v } = cf; const code = cf.code(m.raw); const at = (pc) => code.start + pc;
  // Which instruction failed? The browser's own message names the property that was read.
  let pc = f.pc; const hint = x.$e instanceof TypeError ? (/'([^']*)'\)?$/.exec(x.$e.message) || [])[1] : null;
  if (hint) { const fits = (p) => { const op = b[at(p)]; if (op === 180 || op === 181) { const g = vm.field(...cf.ref(v.getUint16(at(p) + 1))); return g && g.key === hint; } if (op >= 182 && op <= 185) { const r = cf.ref(v.getUint16(at(p) + 1)); return vm.key(r[1], r[2]) === hint; } return hint === 'length'; }; const before = m.map[f.js - 1] ?? -1; const near = m.derefs.filter((p) => fits(p)); const same = near.filter((p) => p <= pc && p > before).sort((p, q) => p - q); near.sort((p, q) => Math.abs(p - pc) - Math.abs(q - pc)); if (same.length) [pc] = same; else if (near.length) [pc] = near; }
  const stacks = flow(cf, code); const op = b[at(pc)]; const st = stacks.get(pc) || []; const ref = () => cf.ref(v.getUint16(at(pc) + 1)); let what; let depth = 0; let member = null;
  if (op >= 46 && op <= 53) { what = `Cannot load from ${ARR[op - 46]} array`; depth = 1; member = '['; } else if (op >= 79 && op <= 86) { what = `Cannot store to ${ARR[op - 79]} array`; depth = op === 80 || op === 82 ? 3 : 2; member = '['; } else if (op === 190) { what = 'Cannot read the array length'; member = '.length'; } else if (op === 191) what = 'Cannot throw exception'; else if (op === 194) what = 'Cannot enter synchronized block'; else if (op === 195) what = 'Cannot exit synchronized block';
  else if (op === 180) { what = `Cannot read field "${ref()[1]}"`; member = '.' + ref()[1]; } else if (op === 181) { const r = ref(); what = `Cannot assign field "${r[1]}"`; depth = slots(r[2]); member = '.' + r[1]; } else if (op >= 182 && op <= 185) { const r = ref(); const d = parseDesc(r[2]); what = `Cannot invoke "${short(r[0])}.${r[1]}(${d.args.map(type).join(', ')})"`; depth = d.args.reduce((s, a) => s + slots(a), 0); member = `.${r[1]}(`; } else return null;
  const src = st[st.length - 1 - depth]; const why = src === undefined || src < 0 ? null : source(src, 0); return what + (why ? ` because ${why.call ? 'the return value of ' : ''}"${why.t}" is null` : '');
  function source(p, level) {
    if (p === undefined || p < 0 || level > 4) return null; const o = b[at(p)]; const s = stacks.get(p) || []; const top = (n) => s[s.length - 1 - n];
    if (o === 1) return { t: 'null' }; if (o === 25 || (o >= 42 && o <= 45)) return { t: local(o === 25 ? b[at(p) + 1] : o - 42) };
    if (o >= 2 && o <= 8) return { t: String(o - 3) }; if (o === 16) return { t: String(v.getInt8(at(p) + 1)) }; if (o === 17) return { t: String(v.getInt16(at(p) + 1)) }; if (o === 21 || (o >= 26 && o <= 29)) return { t: local(o === 21 ? b[at(p) + 1] : o - 26) };
    if (o === 178) { const r = cf.ref(v.getUint16(at(p) + 1)); return { t: `${short(r[0])}.${r[1]}` }; } if (o === 180) { const r = cf.ref(v.getUint16(at(p) + 1)); const q = source(top(0), level + 1); return { t: (q && !q.call ? q.t + '.' : q ? q.t + '.' : '') + r[1] }; }
    if (o >= 182 && o <= 185) { const r = cf.ref(v.getUint16(at(p) + 1)); return { t: `${short(r[0])}.${r[1]}(${parseDesc(r[2]).args.map(type).join(', ')})`, call: true }; } if (o === 50) { const a = source(top(1), level + 1); const i = source(top(0), level + 1); return a ? { t: `${a.t}[${i ? i.t : '...'}]` } : null; } return null;
  }
  function local(n) {
    if (!(m.access & 8)) { if (n === 0) return 'this'; } const known = nameLocal && m.cls.user && nameLocal(m.cls.source || cf.source, line, member, n); if (known) return known;
    let s = m.access & 8 ? 0 : 1; const d = parseDesc(m.desc).args; for (let i = 0; i < d.length; i++) { if (s === n) return `<parameter${i + 1}>`; s += slots(d[i]); } return `<local${n}>`;
  }
}
/** For every instruction, which instruction put each value on the stack. */
function flow(cf, code) {
  const { b, v } = cf; const out = new Map(); const work = [[0, []], ...code.table.map((h) => [h.target, [-1]])]; const at = (pc) => code.start + pc;
  while (work.length) {
    let [pc, st] = work.pop();
    while (pc < code.len && !out.has(pc)) {
      out.set(pc, st); const p = at(pc); const op = b[p]; st = st.slice(); const pop = (n) => { if (n) st.splice(st.length - n, n); }; const push = (n) => { for (let i = 0; i < n; i++) st.push(pc); }; let len = 1; const jump = [];
      if ((op >= 89 && op <= 95)) { const t = st.splice(st.length - (op === 89 ? 1 : op === 90 || op === 92 || op === 95 ? 2 : op === 91 || op === 93 ? 3 : 4)); st.push(...(op === 89 ? [t[0], t[0]] : op === 90 ? [t[1], t[0], t[1]] : op === 91 ? [t[2], t[0], t[1], t[2]] : op === 92 ? [...t, ...t] : op === 93 ? [t[1], t[2], ...t] : op === 94 ? [t[2], t[3], ...t] : [t[1], t[0]])); } else if (op >= 178 && op <= 181) { const n = slots(cf.ref(v.getUint16(p + 1))[2]); if (op === 178) push(n); else if (op === 179) pop(n); else if (op === 180) { pop(1); push(n); } else pop(n + 1); len = 3; } else if (op >= 182 && op <= 186) { const d = parseDesc(op === 186 ? cf.dyn(v.getUint16(p + 1)).desc : cf.ref(v.getUint16(p + 1))[2]); pop(d.args.reduce((s, a) => s + slots(a), 0) + (op === 184 || op === 186 ? 0 : 1)); push(slots(d.ret)); len = op >= 185 ? 5 : 3; } else if (op === 197) { pop(b[p + 3]); push(1); len = 4; } else if (op === 196) { const w = b[p + 1]; if (w === 132) len = 6; else { len = 4; const [a, c] = fx[w]; pop(a); push(c); } } else {
        const [a, c] = fx[op] || [0, 0]; if (op === 18 || op === 19) { push(1); len = op === 18 ? 2 : 3; } else { pop(a); push(c); if ([16, 21, 22, 23, 24, 25, 54, 55, 56, 57, 58, 188].includes(op)) len = 2; else if ([17, 20, 132, 187, 189, 192, 193].includes(op) || (op >= 153 && op <= 168) || op === 198 || op === 199) len = 3; else if (op >= 200) len = 5; }
        if (op === 167 || op === 200) { work.push([pc + (op === 167 ? v.getInt16(p + 1) : v.getInt32(p + 1)), st]); break; } if ((op >= 153 && op <= 166) || op === 198 || op === 199) jump.push(pc + v.getInt16(p + 1));
        if (op === 170 || op === 171) { const q = at((pc + 4) & ~3); work.push([pc + v.getInt32(q), st]); if (op === 170) { const n = v.getInt32(q + 8) - v.getInt32(q + 4) + 1; for (let i = 0; i < n; i++) work.push([pc + v.getInt32(q + 12 + i * 4), st]); } else { const n = v.getInt32(q + 4); for (let i = 0; i < n; i++) work.push([pc + v.getInt32(q + 12 + i * 8), st]); } break; }
        if ((op >= 172 && op <= 177) || op === 191) break;
      }
      for (const j of jump) work.push([j, st]); pc += len;
    }
  }
  return out;
}
