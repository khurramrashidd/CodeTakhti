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
  if (name !== 'py') await rm(path.join(out, name), { recursive: true, force: true });
}
const common = { bundle: true, minify: true, target: 'chrome95', legalComments: 'none', logLevel: 'warning' };
await build({ ...common, entryPoints: ['src/main.js'], format: 'esm', splitting: true, outdir: out, entryNames: 'app', chunkNames: 'part-[hash]' });
await build({ ...common, entryPoints: ['src/workers/js-worker.js', 'src/workers/sql-worker.js'], format: 'iife', outdir: out, entryNames: '[name]', external: ['fs', 'path', 'crypto'] });
await build({ ...common, entryPoints: ['src/workers/py-worker.js'], format: 'esm', outdir: out, external: ['./py/pyodide.mjs'] });
await build({ ...common, entryPoints: ['src/preview-hook.js'], format: 'iife', outdir: out });
await cp('static', out, { recursive: true });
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
const pkg = JSON.parse(await readFile('package.json', 'utf8'));
await writeFile(path.join(out, 'build.json'), JSON.stringify({ version: pkg.version }));
console.log('Built', out);
