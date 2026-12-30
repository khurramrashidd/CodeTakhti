// Go's compiled packages. Object files hold long tables that a packer cannot see through, so
// engines/go/pack.mjs sorts them by column first. This file has both directions.
const WIDTH = { 3: 21, 4: 21, 5: 21, 6: 21, 7: 21, 11: 4, 12: 4, 13: 4, 14: 23, 15: 9 }; // block number: bytes for each entry
const FIELDS = { 21: [4, 4, 2, 1, 1, 1, 4, 4], 23: [4, 1, 2, 8, 4, 4], 9: [1, 4, 4], 4: [4] }; const PLAIN = { 21: [0, 6, 7], 23: [4], 9: [1], 4: [] };
const BLOCKS = 17; // the 18th, names for other tools, is left out
export const KEYS = ['strings', 'export', ...Object.entries(FIELDS).flatMap(([n, f]) => f.flatMap((w, i) => Array.from({ length: w }, (_, k) => `${n}.${i}.${k}`))), ...Array.from({ length: BLOCKS }, (_, k) => k).filter((k) => !WIDTH[k]).map((k) => 'b' + k)];

/** One object file, from its sign on, into columns. put(key, bytes) collects them. */
export function split(o, put) {
  const v = new DataView(o.buffer, o.byteOffset); const off = Array.from({ length: BLOCKS + 1 }, (_, k) => v.getUint32(20 + 4 * k, true)); const head = o.slice(0, off[0]); new DataView(head.buffer).setUint32(20 + 4 * 18, off[BLOCKS], true); put('strings', head);
  for (let k = 0; k < BLOCKS; k++) {
    const b = o.subarray(off[k], Math.max(off[k], off[k + 1])); const w = WIDTH[k]; if (!w) { put('b' + k, b); continue; } const n = b.length / w; if (n % 1) throw new Error('block ' + k);
    const bv = new DataView(b.buffer, b.byteOffset, b.length); let at = 0;
    FIELDS[w].forEach((size, f) => {
      const cols = Array.from({ length: size }, () => new Uint8Array(n)); let last = 0;
      for (let i = 0; i < n; i++) {
        if (size !== 4) { for (let c = 0; c < size; c++) cols[c][i] = b[i * w + at + c]; continue; }
        const x = bv.getUint32(i * w + at, true); const d = (PLAIN[w].includes(f) ? x : x - last) >>> 0; last = w === 21 && f === 1 ? (x + bv.getUint32(i * w, true)) >>> 0 : x; for (let c = 0; c < 4; c++) cols[c][i] = d >>> (8 * c);
      }
      cols.forEach((c, i) => put(`${w}.${f}.${i}`, c)); at += size;
    });
  }
  return off[0];
}
/** The way back. take(key, n) gives the next n bytes of a column. */
export function join(headSize, take) {
  const head = take('strings', headSize); const v = new DataView(head.buffer, head.byteOffset); const off = Array.from({ length: BLOCKS + 1 }, (_, k) => v.getUint32(20 + 4 * k, true)); const o = new Uint8Array(off[BLOCKS]); o.set(head);
  for (let k = 0; k < BLOCKS; k++) {
    const len = Math.max(0, off[k + 1] - off[k]); const w = WIDTH[k]; if (!w) { o.set(take('b' + k, len), off[k]); continue; } const n = len / w; const from = off[k]; let at = 0; let lens = null;
    FIELDS[w].forEach((size, f) => {
      if (size !== 4) { for (let c = 0; c < size; c++) { const col = take(`${w}.${f}.${c}`, n); for (let i = 0, p = from + at + c; i < n; i++, p += w) o[p] = col[i]; } at += size; return; }
      const [a, b, c, d] = [0, 1, 2, 3].map((i) => take(`${w}.${f}.${i}`, n)); const plain = PLAIN[w].includes(f); const names = w === 21 && f === 1; let last = 0; const mine = w === 21 && f === 0 ? new Uint32Array(n) : null;
      for (let i = 0, p = from + at; i < n; i++, p += w) { let x = (a[i] | (b[i] << 8) | (c[i] << 16) | (d[i] << 24)) >>> 0; if (!plain) { x = (x + last) >>> 0; last = names ? (x + lens[i]) >>> 0 : x; } if (mine) mine[i] = x; o[p] = x; o[p + 1] = x >>> 8; o[p + 2] = x >>> 16; o[p + 3] = x >>> 24; }
      if (mine) lens = mine; at += 4;
    });
  }
  return o;
}
const enc = new TextEncoder();
/** An archive as the Go tools expect it. parts: [[name, bytes], ...] */
export function archive(parts) {
  const out = new Uint8Array(8 + parts.reduce((n, [, b]) => n + 60 + b.length + (b.length & 1), 0)); out.set(enc.encode('!<arch>\n')); let at = 8;
  for (const [name, b] of parts) { out.set(enc.encode(name.padEnd(16) + '0'.padEnd(12) + '0'.padEnd(6) + '0'.padEnd(6) + '644'.padEnd(8) + String(b.length).padEnd(10) + '`\n'), at); at += 60; out.set(b, at); at += b.length; if (b.length & 1) out[at++] = 10; }
  return out;
}
/** Gives packages of a group as archives. list: the entry for the group in the plan, data: its bytes. */
export function opener(list, data) {
  const base = {}; let at = 0; KEYS.forEach((k, i) => { base[k] = at; at += list.sizes[i]; });
  const where = new Map(); const run = KEYS.map(() => 0); for (const p of list.packages) { where.set(p.path, [p, run.slice()]); p.use.forEach((n, i) => { run[i] += n; }); }
  return (path) => {
    const hit = where.get(path); if (!hit) return null; const [p, begin] = hit; const pos = {}; KEYS.forEach((k, i) => { pos[k] = base[k] + begin[i]; }); const take = (k, n) => { const b = data.subarray(pos[k], pos[k] + n); pos[k] += n; return b; };
    return archive([['__.PKGDEF', p.export ? take('export', p.export) : enc.encode(list.head + '\n')], ...p.objects.map((size, i) => { const body = join(size, take); const head = enc.encode(list.head + '\n' + (p.lines[i] ?? '\n!\n')); const b = new Uint8Array(head.length + body.length); b.set(head); b.set(body, head.length); return [i ? `o${i}.o` : '_go_.o', b]; })]);
  };
}
