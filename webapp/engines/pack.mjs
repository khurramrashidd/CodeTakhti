// Small helpers for the scripts that prepare the C and C++ engine.
import { readFileSync } from 'node:fs';
import { gzipSync } from 'node:zlib';
import path from 'node:path';
import { runLLVM } from '@yowasp/clang';
export const gen = path.resolve('node_modules/@yowasp/clang/gen');
/** All files of the toolchain, by name. */
export function resources() {
  const tar = readFileSync(path.join(gen, 'llvm-resources.tar')); const files = {};
  const str = (o, n) => { const b = tar.subarray(o, o + n); const z = b.indexOf(0); return b.subarray(0, z < 0 ? n : z).toString(); };
  for (let o = 0; o + 512 <= tar.length;) {
    const name = str(o, 100); if (!name) break; const pre = str(o + 345, 155); const size = parseInt(str(o + 124, 12), 8) || 0;
    if (tar[o + 156] === 48 || tar[o + 156] === 0) files[(pre && tar.subarray(o + 257, o + 262).toString() === 'ustar' ? pre + '/' : '') + name] = tar.subarray(o + 512, o + 512 + size);
    o += 512 + Math.ceil(size / 512) * 512;
  }
  return files;
}
/** One simple pack: a JSON index, then the bytes. */
export function pack(keep) {
  let at = 0; const index = []; const parts = [];
  for (const [name, data] of Object.entries(keep).sort()) { index.push([name, at, data.length]); parts.push(data); at += data.length; }
  const head = Buffer.from(JSON.stringify(index)); const size = Buffer.alloc(4); size.writeUInt32LE(head.length);
  return gzipSync(Buffer.concat([size, head, ...parts]), { level: 9 });
}
export async function llvm(args, files) { let log = ''; const add = (b) => { if (b) log += Buffer.from(b).toString(); }; try { return await runLLVM(args, files, { fetchProgress() {}, stdout: add, stderr: add, decodeASCII: false }); } catch (e) { throw new Error(log || String(e)); } }
