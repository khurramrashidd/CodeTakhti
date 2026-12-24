import { zipSync, unzipSync } from 'fflate';
import { fs, fromB64, toB64 } from './lib/bridge.js';
import { dirOf, createProject, badName } from './lib/store.js';

export async function zipProject(p) {
  const data = {};
  for (const f of await fs.list(dirOf(p.id))) if (f.dir) data[f.path + '/'] = new Uint8Array(0); else data[f.path] = fromB64(await fs.readB64(`${dirOf(p.id)}/${f.path}`));
  return toB64(zipSync(data, { level: 6 }));
}
export async function importZip(name, b64) {
  let total = 0;
  const raw = unzipSync(fromB64(b64), { filter: (f) => { if (f.name.endsWith('/') || f.name.startsWith('__MACOSX/') || /(^|\/)(\.git|node_modules|__pycache__)\//.test(f.name)) return false; total += f.originalSize; if (total > 150e6) throw new Error('zip-large'); return true; } });
  let names = Object.keys(raw);
  if (!names.length) throw new Error('zip-empty');
  const top = names[0].split('/')[0] + '/';
  const cut = names.every((n) => n.startsWith(top) && n.length > top.length) ? top.length : 0; // one outer folder: remove it
  const files = {};
  for (const n of names) { const p = n.slice(cut).replaceAll('\\', '/'); if (!badName(p)) files[p] = { b64: toB64(raw[n]) }; }
  if (!Object.keys(files).length) throw new Error('zip-empty');
  return createProject(name.replace(/\.zip$/i, '') || 'Project', files['index.html'] ? 'web' : 'code', files);
}
