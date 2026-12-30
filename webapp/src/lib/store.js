import { fs } from './bridge.js';

const DEFAULTS = {
  theme: 'light', lang: 'en', lastLang: 'py', fontSize: 14, uiScale: 1, wrap: true, tabSize: 4,
  dyslexic: false, contrast: false, calm: false, low: false, suggest: true, live: true, split: true,
  student: { name: '', roll: '', cls: '', college: '', subject: '' },
  ai: { provider: 'gemini', model: 'gemini-flash-latest' }, aiAgreed: false, clientId: '', welcomed: false,
};
export const settings = structuredClone(DEFAULTS);
export const progress = { lessons: {}, problems: {}, days: {}, daily: {}, certs: [] };
export const projects = [];

const listeners = new Set();
export const onChange = (f) => { listeners.add(f); return () => listeners.delete(f); };
const changed = (what) => listeners.forEach((f) => f(what));

// Saves are queued per file, so a slow older save can never overwrite a newer one.
const chains = new Map();
export function queued(key, job) {
  const next = (chains.get(key) || Promise.resolve()).catch(() => {}).then(job);
  chains.set(key, next);
  return next;
}
async function readJson(path, fallback) {
  try { return (await fs.exists(path)) ? JSON.parse(await fs.read(path)) : fallback; } catch { return fallback; }
}
const saveJson = (path, value) => { const text = JSON.stringify(value); return queued(path, () => fs.write(path, text)); };

export async function loadAll(info) {
  const s = await readJson('meta/settings.json', null);
  if (s) { Object.assign(settings, s); settings.student = { ...DEFAULTS.student, ...s.student }; settings.ai = { ...DEFAULTS.ai, ...s.ai }; }
  else if (info && (info.lowRam || (info.ramMb && info.ramMb < 3200))) { settings.low = true; settings.live = false; }
  Object.assign(progress, await readJson('meta/progress.json', {}));
  projects.push(...await readJson('meta/projects.json', []));
}
export function setSetting(key, value) {
  settings[key] = value;
  changed('settings');
  return saveJson('meta/settings.json', settings);
}
export const saveProgress = () => { changed('progress'); return saveJson('meta/progress.json', progress); };
export const saveProjects = () => { changed('projects'); return saveJson('meta/projects.json', projects); };

export const dayKey = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
export function markActive(points = 1) {
  const k = dayKey();
  progress.days[k] = (progress.days[k] || 0) + points;
  return saveProgress();
}
export function streak() {
  const d = new Date(); let n = 0;
  if (!progress.days[dayKey(d)]) d.setDate(d.getDate() - 1); // today is still open
  while (progress.days[dayKey(d)]) { n++; d.setDate(d.getDate() - 1); }
  return n;
}

// ---- projects ----
export const newId = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
export const dirOf = (id) => `projects/${id}`;
export function badName(name) {
  if (!name) return 'name-empty';
  if (name.length > 120) return 'name-long';
  if (/[\\:*?"<>|\u0000-\u001f]/.test(name) || name.split('/').some((p) => !p || p === '.' || p === '..' || p.trim() !== p)) return 'name-bad';
  if (name === '.git' || name.startsWith('.git/')) return 'name-bad';
  return '';
}
export async function createProject(name, kind, files, extra = {}) {
  const p = { id: newId(), name, kind, created: Date.now(), updated: Date.now(), ...extra };
  for (const [path, data] of Object.entries(files)) {
    if (typeof data === 'string') await fs.write(`${dirOf(p.id)}/${path}`, data);
    else await fs.writeB64(`${dirOf(p.id)}/${path}`, data.b64);
  }
  if (!Object.keys(files).length) await fs.mkdir(dirOf(p.id));
  projects.unshift(p);
  await saveProjects();
  return p;
}
export async function deleteProject(p) {
  const i = projects.indexOf(p);
  if (i >= 0) projects.splice(i, 1);
  await saveProjects();
  for (const dir of [dirOf(p.id), `history/${p.id}`, `preview/${p.id}`, `chrome/${p.id}`]) if (await fs.exists(dir)) await fs.remove(dir);
}
export function touchProject(p) {
  p.updated = Date.now();
  const i = projects.indexOf(p);
  if (i > 0) { projects.splice(i, 1); projects.unshift(p); }
  return saveProjects();
}

// ---- version history: one snapshot file per saved version ----
export async function historyList(pid) { return readJson(`history/${pid}/index.json`, []); }
export function snapshot(pid, path, text, why) {
  return queued(`history/${pid}`, async () => {
    const list = await historyList(pid);
    const last = list.find((x) => x.path === path);
    if (last && (await fs.read(`history/${pid}/${last.id}.txt`).catch(() => null)) === text) return false;
    const item = { id: newId(), path, at: Date.now(), why, size: text.length };
    await fs.write(`history/${pid}/${item.id}.txt`, text);
    list.unshift(item);
    const max = settings.low ? 10 : 30; let seen = 0;
    const keep = [];
    for (const x of list) {
      if (x.path === path && ++seen > max) await fs.remove(`history/${pid}/${x.id}.txt`).catch(() => {});
      else keep.push(x);
    }
    await fs.write(`history/${pid}/index.json`, JSON.stringify(keep));
    return true;
  });
}
export const historyText = (pid, id) => fs.read(`history/${pid}/${id}.txt`);

export const TEXT_EXT = /\.(py|php|go|mod|sum|tmpl|gohtml|js|mjs|cjs|mts|cts|html?|css|json|md|txt|csv|tsv|xml|svg|sql|yml|yaml|toml|ini|cfg|sh|bat|java|c|cpp|cc|cxx|hpp|h|ts|tsx|jsx|dart|kt|gitignore|env|log|ipynb)$/i;
export const isText = (p) => TEXT_EXT.test(p) || !/\.[a-z0-9]+$/i.test(p.split('/').pop()) || p.split('/').pop().startsWith('.');
