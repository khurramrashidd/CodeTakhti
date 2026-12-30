// Packs Go's library and tools for the app. Called by build.sh.
// usage: node engines/go/pack.mjs <exports.txt> <packages.txt> <tools.wasm> <names.txt> <output folder>
import { readFileSync, writeFileSync } from 'node:fs';
import zlib from 'node:zlib';
import { KEYS, split, opener, archive } from '../../src/workers/go/objects.js';

const [, , exportsFile, listFile, toolsFile, namesFile, out] = process.argv; const c = zlib.constants;
const pack = (b) => zlib.zstdCompressSync(b, { params: { [c.ZSTD_c_compressionLevel]: 22, [c.ZSTD_c_windowLog]: 27, [c.ZSTD_c_enableLongDistanceMatching]: 1, [c.ZSTD_c_contentSizeFlag]: 1 }, pledgedSrcSize: b.length });
// 0: what almost every program needs. 2: web servers. 1: everything else.
const COMMON = 'fmt strings strconv sort errors time math bufio os unicode unicode/utf8 bytes slices maps cmp math/rand math/rand/v2 math/bits sync sync/atomic context io reflect iter container/list container/heap codetakhti/check codetakhti/trace'.split(' '); const WEB = ['net/http', 'net/http/httptest', 'net/mail', 'mime/multipart'];
const all = new Map(readFileSync(exportsFile, 'utf8').trim().split('\n').map((l) => { const [path, file, imports] = l.split(' '); return [path, { path, file, imports: (imports || '').split(',').filter(Boolean) }]; })); const real = (p, from) => (all.has(p) ? p : all.has('vendor/' + p) ? 'vendor/' + p : (() => { throw new Error(`${p} from ${from}`); })());
for (const p of all.values()) p.imports = p.imports.filter((x) => x !== 'unsafe').map((x) => real(x, p.path)); all.delete('unsafe');
const reach = (roots, set = new Set()) => { const go = (p) => { if (set.has(p) || p === 'unsafe') return; set.add(p); all.get(p).imports.forEach(go); }; roots.forEach(go); return set; };
const wanted = readFileSync(listFile, 'utf8').split(/\s+/).filter((p) => p && p !== 'unsafe'); const base = reach([...COMMON, 'runtime']); const rest = reach(wanted.filter((p) => !WEB.includes(p) && !p.startsWith('net/http')), new Set()); const group = (p) => (base.has(p) ? 0 : rest.has(p) ? 1 : 2);
const text = (b) => Buffer.from(b).toString('latin1'); let head = ''; const plan = { head: '', groups: [0, 1, 2].map(() => ({ sizes: [], packages: [] })), imports: {}, std: wanted.filter((p) => !p.startsWith('codetakhti/')).sort() }; const cols = [0, 1, 2].map(() => KEYS.map(() => []));
for (const p of [...all.values()].sort((a, b) => (a.path < b.path ? -1 : 1))) {
  const g = group(p.path); const file = new Uint8Array(readFileSync(p.file)); const use = KEYS.map(() => 0); const put = (k, b) => { const i = KEYS.indexOf(k); cols[g][i].push(b.slice()); use[i] += b.length; }; const objects = []; const lines = []; const e = { path: p.path, use, objects, lines };
  for (let at = 8; at < file.length;) {
    const name = text(file.subarray(at, at + 16)).trim(); const size = +text(file.subarray(at + 48, at + 58)); const b = file.slice(at + 60, at + 60 + size); at += 60 + size + (size & 1);
    if (name === '__.PKGDEF') { const first = text(b.subarray(0, b.indexOf(10))); if (head && first !== head) throw new Error('other head: ' + p.path); head = first; if (wanted.includes(p.path)) { e.export = b.length; put('export', b); } continue; }
    const sign = Buffer.from(b).indexOf('\0go120ld'); if (sign < 0) throw new Error(`${p.path}: ${name}`); const pre = text(b.subarray(0, sign)).split('\n').slice(1).filter((l) => !l.startsWith('build id ')).join('\n'); lines.push(pre === '\n!\n' ? null : pre); objects.push(split(b.subarray(sign), put));
  }
  if (!e.lines.some(Boolean)) e.lines = []; plan.groups[g].packages.push(e); plan.imports[p.path] = p.imports;
}
plan.head = head; let sum = 0; const save = (name, b) => { const z = pack(b); sum += z.length; writeFileSync(`${out}/${name}`, z); console.log(name.padEnd(12), b.length, z.length); };
plan.groups.forEach((g, i) => { g.head = head; g.sizes = cols[i].map((l) => l.reduce((n, b) => n + b.length, 0)); const data = Buffer.concat(cols[i].flat()); save(`lib${i}.zst`, data); const get = opener(g, new Uint8Array(data)); for (const p of g.packages) get(p.path); });
plan.names = readFileSync(namesFile, 'utf8').split('\n').filter((l) => l.startsWith('P ')).map((l) => l.slice(2)); save('plan.zst', Buffer.from(JSON.stringify(plan))); save('tools.zst', readFileSync(toolsFile)); writeFileSync(`${out}/names.txt`, readFileSync(namesFile)); console.log('packed', sum);
export { archive };
