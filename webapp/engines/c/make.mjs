// Prepares the C compiler for the app: node engines/c/make.mjs (run from webapp).
// Takes the YoWASP build of Clang, keeps only what C needs, and packs it with gzip.
import { readFileSync, writeFileSync, mkdirSync, statSync, readdirSync } from 'node:fs';
import { gzipSync } from 'node:zlib';
import path from 'node:path';
import { gen, resources, pack, llvm } from '../pack.mjs';

const out = path.resolve('../android/app/src/main/assets/www/c'); mkdirSync(out, { recursive: true });
const files = resources();
const CLANG = /^include\/(__std[a-z_0-9]*|std[a-z]+|float|limits|inttypes|iso646|tgmath|varargs|unwind|__float_[a-z_]*)\.h$/;
const LIBS = /^lib\/wasm32-(unknown-)?wasip1\/(crt1-command\.o|libc\.a|libm\.a|libc-printscan-long-double\.a|libwasi-emulated-(signal|process-clocks|mman|getpid)\.a|libclang_rt\.builtins\.a|libsetjmp\.a)$/;
const keep = {};
for (const [name, data] of Object.entries(files)) if (CLANG.test(name) || LIBS.test(name) || name.startsWith('include/wasm32-wasip1/') && !name.includes('/c++/')) keep['usr/' + name] = data;
for (const f of readdirSync('engines/c/include')) keep['usr/include/' + f] = readFileSync('engines/c/include/' + f);
// ---- the small helper object ----
const done = await llvm(['clang', '-cc1', '-triple', 'wasm32-unknown-wasip1', '-O2', '-emit-obj', '-mrelocation-model', 'static', '-mconstructor-aliases', '-target-cpu', 'generic', '-fvisibility=hidden', '-resource-dir', '/usr', '-isysroot', '/usr', '-internal-isystem', '/usr/include', '-internal-isystem', '/usr/include/wasm32-wasip1', '-o', 'ct.o', '-x', 'c', 'ct.c'], { 'ct.c': readFileSync('engines/c/ct.c', 'utf8') });
keep['usr/lib/ct.o'] = Buffer.from(done['ct.o']);
writeFileSync(path.join(out, 'files.z'), pack(keep));
for (const n of ['core', 'core2', 'core3', 'core4']) writeFileSync(path.join(out, `llvm.${n}.z`), gzipSync(readFileSync(path.join(gen, `llvm.${n}.wasm`)), { level: 9 }));
writeFileSync(path.join(out, 'LICENSE.txt'), ['Apache-2.0-LLVM', 'wasi-libc-MIT', 'musl-COPYRIGHT'].map((f) => readFileSync(`../docs/licenses/${f}.txt`, 'utf8')).join('\n\n' + '='.repeat(70) + '\n\n'));
for (const f of readdirSync(out)) console.log(f, (statSync(path.join(out, f)).size / 1e6).toFixed(2), 'MB');
