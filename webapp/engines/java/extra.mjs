// Packs JUnit, JDBC and Swing for the phone: our own small versions in engines/java/extra, compiled with JDK 21.
// Run from webapp: node engines/java/extra.mjs
import { execFileSync } from 'node:child_process';
import { gzipSync } from 'node:zlib';
import { mkdtempSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs';
import os from 'node:os';
import path from 'node:path';
const src = 'engines/java/extra'; const tmp = mkdtempSync(path.join(os.tmpdir(), 'ct-extra-')); const all = (d, end) => readdirSync(d, { recursive: true }).map(String).filter((f) => f.endsWith(end)).sort();
execFileSync('javac', ['--limit-modules', 'java.base', '-Xlint:none', '-g:none', '-d', tmp, ...all(src, '.java').map((f) => path.join(src, f))], { stdio: ['ignore', 'inherit', 'inherit'] });
const parts = []; const list = all(tmp, '.class'); const head = Buffer.alloc(4); head.writeInt32BE(list.length); const index = [head]; for (const f of list) { const n = Buffer.from(f.replace(/\\/g, '/').replace(/\.class$/, '')); const b = readFileSync(path.join(tmp, f)); const h = Buffer.alloc(6 + n.length); h.writeUInt16BE(n.length); n.copy(h, 2); h.writeInt32BE(b.length, 2 + n.length); index.push(h); parts.push(b); }
const out = '../android/app/src/main/assets/www/java/extra.z'; writeFileSync(out, gzipSync(Buffer.concat([...index, ...parts]), { level: 9 })); rmSync(tmp, { recursive: true, force: true }); console.log('extra.z', list.length, 'classes', (statSync(out).size / 1e3).toFixed(0), 'kB');
