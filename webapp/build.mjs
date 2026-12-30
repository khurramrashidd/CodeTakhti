// Builds the workspace into android/app/src/main/assets/www.
// Needed only when files in webapp/src change: npm install && npm run build
import { build } from 'esbuild';
import { cp, mkdir, rm, readdir, copyFile, readFile, writeFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import path from 'node:path';

const out = path.resolve('../android/app/src/main/assets/www');
const engine = path.resolve('engine'); // Pyodide + wheels, kept between builds
await mkdir(out, { recursive: true });
for (const name of await readdir(out)) {
  if (!['py', 'c', 'java', 'php', 'go'].includes(name)) await rm(path.join(out, name), { recursive: true, force: true });
}
// The Clang package loads its files by itself; the app hands them over instead (see c-worker.js).
const clang = { name: 'clang', setup(b) { b.onLoad({ filter: /@yowasp[\\/]clang[\\/]gen[\\/]bundle\.js$/ }, async ({ path: file }) => {
  let s = await readFile(file, 'utf8'); const swap = (re, to) => { if (!re.test(s)) throw new Error('The clang package changed: ' + re); s = s.replace(re, to); };
  swap(/var modules = async \(fetch3\) => \(\{[\s\S]*?\n\}\);/, 'var modules = async () => globalThis.__ctEngine.modules;');
  swap(/var filesystem = async \(fetch3\) => \(\{[\s\S]*?\n\}\);/, 'var filesystem = async () => globalThis.__ctEngine.filesystem;');
  return { contents: s.replaceAll('import.meta.url', 'self.location.href'), loader: 'js' };
}); } };
// The Java compiler's loader also has to accept a compiler that was loaded before (after Stop).
const javac = { name: 'javac', setup(b) { b.onLoad({ filter: /java-wasm[\\/]dist[\\/]teavm[\\/]compiler\.wasm-runtime\.js$/ }, async ({ path: file }) => { const s = await readFile(file, 'utf8'); const at = 'if(typeof e!=="string"){return await WebAssembly.compile('; const list = 'if(n!==null){r.register(e,{ref:t,queue:n})}'; /* this list kept every compile in memory for good */ if (!s.includes(at) || !s.includes(list)) throw new Error('The Java compiler package changed'); return { contents: s.replace(at, 'if(e instanceof WebAssembly.Module){return e}' + at).replace(list, ''), loader: 'js' }; }); } };
const common = { bundle: true, minify: true, target: 'chrome95', legalComments: 'none', logLevel: 'warning' };
await build({ ...common, entryPoints: ['src/main.js'], format: 'esm', splitting: true, outdir: out, entryNames: 'app', chunkNames: 'part-[hash]', alias: { fs: './src/nothing.js', path: './src/nothing.js' } });
await build({ ...common, entryPoints: ['src/workers/js-worker.js', 'src/workers/sql-worker.js'], format: 'iife', outdir: out, entryNames: '[name]', external: ['fs', 'path', 'crypto'] });
await build({ ...common, entryPoints: ['src/workers/py-worker.js'], format: 'esm', outdir: out, external: ['./py/pyodide.mjs'] });
await build({ ...common, entryPoints: ['src/workers/c-worker.js'], format: 'iife', outdir: out, plugins: [clang], external: ['node:*'], logOverride: { 'unsupported-dynamic-import': 'silent' } });
await build({ ...common, entryPoints: ['src/workers/java-worker.js'], format: 'iife', outdir: out, plugins: [javac], external: ['node:*'], logOverride: { 'unsupported-dynamic-import': 'silent' } });
await build({ ...common, entryPoints: ['src/workers/php-worker.js', 'src/workers/go-worker.js'], format: 'iife', outdir: out, loader: { '.php': 'text' } });
await build({ ...common, entryPoints: ['src/workers/ts-worker.js'], format: 'iife', outdir: out, loader: { '.d.ts': 'text' }, external: ['node:*', 'fs', 'path', 'os', 'crypto', 'inspector', 'perf_hooks', 'source-map-support'] });
// The types of the language and of the browser. The licence stands once in LICENSE.txt, not in every file.
const tsLib = 'node_modules/typescript/lib'; const libs = {}; await mkdir(path.join(out, 'ts'), { recursive: true });
const addLib = async (box, name, plain) => { if (libs[name]) return; let s = await readFile(`${tsLib}/lib.${name}.d.ts`, 'utf8'); const next = [...s.matchAll(/^\/\/\/ <reference lib="(.+?)"/gm)].map((m) => m[1]); s = s.replace(/\/\*![\s\S]*?\*\//, ''); if (plain) s = s.replace(/^\s*\/\*[\s\S]*?\*\/\s*\n/gm, ''); libs[name] = true; box[`lib.${name}.d.ts`] = s.trim() + '\n'; for (const n of next) await addLib(box, n, plain); };
const es = {}; await addLib(es, 'es2024'); const dom = {}; await addLib(dom, 'dom', true); await addLib(dom, 'dom.iterable', true);
await writeFile(path.join(out, 'ts/es.json'), JSON.stringify(es)); await writeFile(path.join(out, 'ts/dom.json'), JSON.stringify(dom));
await copyFile('node_modules/typescript/LICENSE.txt', path.join(out, 'ts/LICENSE.txt')); await copyFile('node_modules/typescript/ThirdPartyNoticeText.txt', path.join(out, 'ts/NOTICES.txt'));
await build({ ...common, entryPoints: ['src/preview-hook.js', 'src/see/page-tools.js', 'src/see/page-steps.js'], format: 'iife', outdir: out, entryNames: '[name]' });
if (existsSync('static')) await cp('static', out, { recursive: true }); // Git does not keep empty folders
await copyFile('src/index.html', path.join(out, 'index.html'));
await build({ ...common, entryPoints: ['src/app.css'], outdir: out, external: ['/fonts/*'] });
await copyFile('node_modules/sql.js/dist/sql-wasm-browser.wasm', path.join(out, 'sql-wasm.wasm'));
await mkdir(path.join(out, 'fonts'), { recursive: true });
const fonts = {
  'source-serif-4': ['latin-600-normal'],
  'source-sans-3': ['latin-400-normal', 'latin-600-normal'],
  'jetbrains-mono': ['latin-400-normal', 'latin-700-normal'],
  'opendyslexic': ['latin-400-normal', 'latin-700-normal'],
};
for (const [family, faces] of Object.entries(fonts)) {
  for (const face of faces) {
    await copyFile(`node_modules/@fontsource/${family}/files/${family}-${face}.woff2`, path.join(out, 'fonts', `${family}-${face}.woff2`));
  }
}
if (existsSync(engine)) {
  await rm(path.join(out, 'py'), { recursive: true, force: true });
  await cp(engine, path.join(out, 'py'), { recursive: true });
}
if (!existsSync(path.join(out, 'c/llvm.core.z'))) console.warn('The C compiler is missing. Run: node engines/c/make.mjs');
if (!existsSync(path.join(out, 'java/lib.z'))) console.warn('The Java engine is missing. Run: node engines/java/make.mjs');
if (!existsSync(path.join(out, 'go/tools.zst'))) console.warn('Go is missing. Run on Linux: bash engines/go/build.sh');
if (!existsSync(path.join(out, 'php/php.z'))) console.warn('PHP is missing. Run on Linux: bash engines/php/build.sh');
const pkg = JSON.parse(await readFile('package.json', 'utf8'));
await writeFile(path.join(out, 'build.json'), JSON.stringify({ version: pkg.version }));
console.log('Built', out);
