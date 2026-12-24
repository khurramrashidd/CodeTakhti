// GitHub through its web API: clone, pull, commit + push, and Pages.
import { unzipSync } from 'fflate';
import { call, http, fs, fromB64, toB64 } from './lib/bridge.js';
import { createProject, dirOf, saveProjects, settings, isText, badName } from './lib/store.js';
import { t } from './lib/i18n.js';
import { CONFIG } from './config.js';

const API = 'https://api.github.com';
const H = { Accept: 'application/vnd.github+json', 'X-GitHub-Api-Version': '2022-11-28' };
export const clientId = () => settings.clientId || CONFIG.githubClientId;
export const signedIn = () => call('secret.has', { name: 'github' });

class GitError extends Error { constructor(m, status) { super(m); this.status = status; } }
async function api(path, opts = {}) {
  let r;
  try { r = await http(path.startsWith('http') ? path : API + path, { ...opts, headers: H }); } catch (e) { throw new GitError(/allowed|large/.test(e.message) ? e.message : t('No connection to GitHub. Check your internet.'), 0); }
  if (r.status < 400) return r.data !== undefined ? r.data : r;
  if (opts.maybe && opts.maybe.includes(r.status)) return null;
  if (r.status === 401) { await call('secret.clear', { name: 'github' }); throw new GitError(t('Your GitHub sign-in has ended. Sign in again.'), 401); }
  if ((r.status === 403 || r.status === 429) && r.headers['x-ratelimit-remaining'] === '0') throw new GitError(t('GitHub limit reached. Sign in, or wait an hour and try again.'), r.status);
  if (r.status === 404) throw new GitError(t('Not found on GitHub. Check the name, or sign in if it is private.'), 404);
  const d = r.data || {};
  throw new GitError(`GitHub: ${[d.message, ...(d.errors || []).map((x) => x.message || x.code)].filter(Boolean).join('. ') || r.status}`, r.status);
}

// ---- sign in with a code ----
export async function signIn(onCode, isCancelled) {
  const id = clientId();
  const d = await call('github.start', { clientId: id });
  if (!d.device_code) {
    if (d.error === 'device_flow_disabled') throw new GitError(t('Device Flow is switched off for this GitHub app.'));
    throw new GitError(d.error === 'http_404' || d.error === 'incorrect_client_credentials' ? t('The GitHub Client ID is not correct.') : `GitHub: ${d.error_description || d.error || 'no answer'}`);
  }
  onCode(d.user_code, d.verification_uri);
  let wait = (d.interval || 5) * 1000; const end = Date.now() + (d.expires_in || 900) * 1000;
  while (Date.now() < end) {
    await new Promise((r) => { setTimeout(r, wait); });
    if (isCancelled()) return null;
    let r;
    try { r = await call('github.poll', { clientId: id, deviceCode: d.device_code }); } catch { continue; } // offline for a moment
    if (r.status === 'ok') return me();
    if (r.status === 'slow_down') wait = Math.max(wait + 5000, (r.interval || 0) * 1000);
    else if (r.status === 'access_denied') throw new GitError(t('You cancelled the sign-in on GitHub.'));
    else if (r.status === 'expired_token') break;
    else if (r.status !== 'authorization_pending') throw new GitError(`GitHub: ${r.status}`);
  }
  throw new GitError(t('The code has expired. Start again.'));
}
export const me = () => api('/user');
export const signOut = () => call('secret.clear', { name: 'github' });
export const myRepos = () => api('/user/repos?per_page=100&sort=pushed');

export function parseRepo(text) {
  const m = text.trim().replace(/\.git$/, '').match(/^(?:https?:\/\/)?(?:www\.)?(?:github\.com\/)?([A-Za-z0-9-]+)\/([\w.-]+)(?:\/tree\/([^?#]+))?\/?(?:[?#].*)?$/);
  return m ? { owner: m[1], repo: m[2], branch: m[3] } : null;
}

const MAX_FILE = 5e6; const MAX_FILES = 3000;
const enc = (s) => s.split('/').map(encodeURIComponent).join('/');
async function treeOf(o, r, sha) {
  const d = await api(`/repos/${o}/${r}/git/trees/${sha}?recursive=1`);
  const map = {};
  for (const x of d.tree) if (x.type === 'blob') map[x.path] = { sha: x.sha, mode: x.mode, size: x.size };
  return map;
}
export async function blobSha(bytes) {
  const head = new TextEncoder().encode(`blob ${bytes.length}\0`);
  const all = new Uint8Array(head.length + bytes.length); all.set(head); all.set(bytes, head.length);
  return [...new Uint8Array(await crypto.subtle.digest('SHA-1', all))].map((b) => b.toString(16).padStart(2, '0')).join('');
}
async function unpackHead(o, r, commit) {
  const z = await http(`${API}/repos/${o}/${r}/zipball/${commit}`, { headers: H, binary: true });
  if (z.status !== 200) throw new GitError(`GitHub: ${z.status}`, z.status);
  const files = unzipSync(fromB64(z.body), { filter: (f) => !f.name.endsWith('/') && f.originalSize <= MAX_FILE });
  const out = {}; let n = 0;
  for (const [name, bytes] of Object.entries(files)) {
    const path = name.slice(name.indexOf('/') + 1);
    if (!path || badName(path)) continue;
    if (++n > MAX_FILES) throw new GitError(t('This repository has too many files for a phone.'));
    out[path] = bytes;
  }
  return out;
}
export async function clone({ owner, repo, branch }, onStep = () => {}) {
  onStep(t('Reading repository...'));
  const info = await api(`/repos/${owner}/${repo}`);
  if (info.size > 120000) throw new GitError(t('This repository is larger than 120 MB. Use a computer for it.'));
  const b = branch || info.default_branch;
  const ref = await api(`/repos/${owner}/${repo}/git/ref/heads/${enc(b)}`, { maybe: [404, 409] });
  if (!ref) throw new GitError(t('This repository or branch is empty.'));
  const commit = ref.object.sha;
  onStep(t('Downloading files...'));
  const files = await unpackHead(info.owner.login, info.name, commit);
  const tree = await treeOf(info.owner.login, info.name, commit);
  onStep(t('Saving files...'));
  const base = {}; const data = {}; const modes = {}; const alt = {};
  for (const [p, bytes] of Object.entries(files)) {
    data[p] = { b64: toB64(bytes) };
    if (!tree[p]) continue;
    base[p] = tree[p].sha;
    if (tree[p].mode !== '100644') modes[p] = tree[p].mode;
    // .gitattributes can change line endings in the download; that is not an edit.
    if (files['.gitattributes']) { const sha = await blobSha(bytes); if (sha !== tree[p].sha) alt[p] = sha; }
  }
  return createProject(info.name, files['index.html'] ? 'web' : 'code', data, { git: { owner: info.owner.login, repo: info.name, branch: b, commit, base, modes, alt, canPush: !!(info.permissions && info.permissions.push), url: info.html_url } });
}
async function localFiles(p) {
  const out = {};
  for (const f of await fs.list(dirOf(p.id))) if (!f.dir) out[f.path] = f;
  return out;
}
export async function status(p) {
  const local = await localFiles(p); const base = p.git.base; const changes = [];
  for (const path of Object.keys(local)) {
    const sha = await blobSha(fromB64(await fs.readB64(`${dirOf(p.id)}/${path}`)));
    if (!base[path]) changes.push({ path, kind: 'added', sha }); else if (base[path] !== sha && (p.git.alt || {})[path] !== sha) changes.push({ path, kind: 'changed', sha });
  }
  for (const path of Object.keys(base)) if (!local[path]) changes.push({ path, kind: 'deleted' });
  return changes.sort((a, b) => a.path.localeCompare(b.path));
}
const headOf = async (g) => (await api(`/repos/${g.owner}/${g.repo}/git/ref/heads/${enc(g.branch)}`)).object.sha;

export async function push(p, message, changes, onStep = () => {}) {
  const g = p.git; const R = `/repos/${g.owner}/${g.repo}`;
  const head = await headOf(g);
  if (head !== g.commit) throw new GitError('behind', 409);
  const tree = []; let i = 0;
  for (const c of changes) {
    onStep(t('Uploading {i} of {n}...', { i: ++i, n: changes.length }));
    if (c.kind === 'deleted') tree.push({ path: c.path, mode: '100644', type: 'blob', sha: null });
    else {
      const blob = await api(`${R}/git/blobs`, { method: 'POST', json: { content: await fs.readB64(`${dirOf(p.id)}/${c.path}`), encoding: 'base64' } });
      c.sha = blob.sha;
      tree.push({ path: c.path, mode: (g.modes || {})[c.path] || '100644', type: 'blob', sha: blob.sha });
    }
  }
  const parent = await api(`${R}/git/commits/${head}`);
  const made = await api(`${R}/git/trees`, { method: 'POST', json: { base_tree: parent.tree.sha, tree } });
  const commit = await api(`${R}/git/commits`, { method: 'POST', json: { message, tree: made.sha, parents: [head] } });
  await api(`${R}/git/refs/heads/${enc(g.branch)}`, { method: 'PATCH', json: { sha: commit.sha } });
  for (const c of changes) if (c.kind === 'deleted') delete g.base[c.path]; else g.base[c.path] = c.sha;
  g.commit = commit.sha;
  await saveProjects();
  return commit;
}
/** Brings remote changes in. A file changed on both sides is kept twice, never lost. */
export async function pull(p, onStep = () => {}) {
  const g = p.git; const head = await headOf(g);
  if (head === g.commit) return { updated: 0, conflicts: [] };
  onStep(t('Checking for changes...'));
  const remote = await treeOf(g.owner, g.repo, head);
  const mine = new Map((await status(p)).map((c) => [c.path, c]));
  const files = await unpackHead(g.owner, g.repo, head);
  const conflicts = []; let updated = 0; const dir = dirOf(p.id);
  for (const [path, bytes] of Object.entries(files)) {
    const r = remote[path];
    if (!r || g.base[path] === r.sha) continue;
    const c = mine.get(path);
    if (c && c.kind === 'deleted') { g.base[path] = r.sha; continue; }
    if (c && c.sha !== r.sha) {
      const dot = path.lastIndexOf('.'); const cut = dot > path.lastIndexOf('/') + 1 ? dot : path.length;
      const copy = `${path.slice(0, cut)}.github${path.slice(cut)}`;
      await fs.writeB64(`${dir}/${copy}`, toB64(bytes)); conflicts.push({ path, copy });
    } else if (!c) { await fs.writeB64(`${dir}/${path}`, toB64(bytes)); updated++; }
    g.base[path] = r.sha;
  }
  for (const path of Object.keys(g.base)) {
    if (remote[path]) continue;
    if (!mine.has(path)) { await fs.remove(`${dir}/${path}`); updated++; }
    delete g.base[path];
  }
  g.commit = head;
  await saveProjects();
  return { updated, conflicts };
}
export async function publishNew(p, name, isPrivate, onStep = () => {}) {
  onStep(t('Creating repository...'));
  const r = await api('/user/repos', { method: 'POST', json: { name, private: isPrivate, auto_init: true, description: 'Made with CodeTakhti' } });
  let commit;
  for (let i = 0; i < 6 && !commit; i++) { // the first commit can take a moment
    const ref = await api(`/repos/${r.owner.login}/${r.name}/git/ref/heads/${enc(r.default_branch)}`, { maybe: [404, 409] });
    if (ref) commit = ref.object.sha; else await new Promise((x) => { setTimeout(x, 800); });
  }
  if (!commit) throw new GitError(t('GitHub is still creating the repository. Clone it in a minute.'));
  p.git = { owner: r.owner.login, repo: r.name, branch: r.default_branch, commit, base: {}, canPush: true, url: r.html_url };
  await saveProjects();
  const tree = await treeOf(r.owner.login, r.name, commit);
  const local = await localFiles(p);
  for (const path of Object.keys(tree)) if (local[path]) p.git.base[path] = tree[path].sha; // replace the starter README with ours
  const changes = await status(p);
  await push(p, 'First version from CodeTakhti', changes, onStep);
  return p.git;
}
export async function pages(p) {
  const g = p.git; const R = `/repos/${g.owner}/${g.repo}/pages`;
  let site = await api(R, { maybe: [404] });
  if (!site) site = await api(R, { method: 'POST', json: { source: { branch: g.branch, path: '/' } } });
  g.site = site.html_url || `https://${g.owner.toLowerCase()}.github.io/${g.repo}/`;
  await saveProjects();
  return g.site;
}
export { isText };
