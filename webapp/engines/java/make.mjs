// Prepares the Java engine for the app: javac, the part of the OpenJDK library that programs use,
// and its declarations for the compiler. Needed only after a new version of either.
// Needs JDK 21 on the PATH. Run from webapp: node engines/java/make.mjs
import { execFileSync } from 'node:child_process';
import { gzipSync } from 'node:zlib';
import { mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, statSync, writeFileSync } from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const out = path.resolve('../android/app/src/main/assets/www/java'); const here = path.resolve('engines/java'); mkdirSync(out, { recursive: true });
const tmp = mkdtempSync(path.join(os.tmpdir(), 'ct-java-')); const run = (cmd, ...args) => execFileSync(cmd, args, { stdio: ['ignore', 'pipe', 'pipe'], encoding: 'utf8' });
const home = run('java', path.join(here, 'Home.java')).trim();
const jmod = path.join(home, 'jmods/java.base.jmod'); const release = /JAVA_VERSION="([^"]+)"/.exec(readFileSync(path.join(home, 'release'), 'utf8'))[1]; if (!release.startsWith('21')) throw new Error(`JDK 21 is needed, this is ${release}`);
run('jmod', 'extract', '--dir', path.join(tmp, 'base'), jmod);
run('javac', '-Xlint:none', '--patch-module', `java.base=${path.join(here, 'src')}`, '-d', path.join(tmp, 'own'), path.join(here, 'src/java/lang/IO.java'));
const asm = 'java.base/jdk.internal.org.objectweb.asm=ALL-UNNAMED'; run('javac', '-Xlint:none', '--add-exports', asm, '-d', path.join(tmp, 'tool'), path.join(here, 'Pack.java'));
process.stdout.write(run('java', '--add-exports', asm, '-cp', path.join(tmp, 'tool'), 'Pack', path.join(tmp, 'base/classes'), path.join(tmp, 'own'), out, path.join(tmp, 'base/lib/tzdb.dat')));
writeFileSync(path.join(out, 'javac.z'), gzipSync(readFileSync('node_modules/@live-codes/java-wasm/dist/teavm/compiler.wasm'), { level: 9 }));
const legal = path.join(tmp, 'base/legal'); for (const f of ['LICENSE', 'ADDITIONAL_LICENSE_INFO', 'ASSEMBLY_EXCEPTION']) writeFileSync(path.join(out, f + '.txt'), readFileSync(path.join(legal, f)));
writeFileSync(path.join(out, 'NOTICES.txt'), readdirSync(legal).filter((f) => f.endsWith('.md')).map((f) => readFileSync(path.join(legal, f), 'utf8')).join('\n\n'));
writeFileSync(path.join(out, 'release.txt'), `OpenJDK ${release}\n`); rmSync(tmp, { recursive: true, force: true });
for (const f of ['javac.z', 'api.z', 'lib.z']) console.log(f, (statSync(path.join(out, f)).size / 1e6).toFixed(2), 'MB');
