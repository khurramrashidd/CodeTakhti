import { zipSync, strToU8 } from 'fflate';
import { createHash } from 'node:crypto';
const sha = (b) => createHash('sha1').update(b).digest('hex'); const blob = (b) => sha(Buffer.concat([Buffer.from(`blob ${b.length}\0`), Buffer.from(b)]));
/** Just enough of api.github.com to test clone, push, pull, create and Pages. */
export function fakeGitHub() {
  const G = { repos: {}, signed: false, polls: 0, commits: {}, trees: {}, blobs: {}, requests: [] }; let n = 0;
  const commit = (files) => { const tree = sha('t' + n++); G.trees[tree] = { ...files }; const c = sha('c' + n++); G.commits[c] = { tree }; return c; };
  G.add = (owner, name, files) => { G.repos[`${owner}/${name}`] = { owner, name, head: commit(files), pages: null }; }; G.change = (full, f) => { const r = G.repos[full]; const files = { ...G.trees[G.commits[r.head].tree] }; f(files); r.head = commit(files); }; G.files = (full) => G.trees[G.commits[G.repos[full].head].tree];
  const ok = (d, status = 200) => ({ status, headers: {}, body: JSON.stringify(d) });
  G.http = (method, a) => {
    if (method === 'github.start') return { device_code: 'dev', user_code: 'WXYZ-1234', verification_uri: 'https://github.com/login/device', interval: 0.05, expires_in: 60 };
    if (method === 'github.poll') { if (++G.polls < 3) return { status: 'authorization_pending', interval: 0 }; G.signed = true; return { status: 'ok' }; }
    if (method === 'secret.has' && a.name === 'github') return { yes: 1 } && (G.signed ? true : undefined);
    if (method === 'secret.clear' && a.name === 'github') { G.signed = false; return true; }
    if (method !== 'http' || !a.url.includes('github.com')) return undefined;
    const u = new URL(a.url); const p = u.pathname; const m = a.method || 'GET'; const j = a.body ? JSON.parse(a.body) : null; G.requests.push(`${m} ${p}`); let x;
    if (p === '/user') return ok({ login: 'asha' }); if (p === '/user/repos' && m === 'GET') return ok(Object.values(G.repos).map((r) => ({ name: r.name, full_name: `${r.owner}/${r.name}`, owner: { login: r.owner }, private: false })));
    if (p === '/user/repos') { if (G.repos[`asha/${j.name}`]) return ok({ message: 'Repository creation failed.', errors: [{ message: 'name already exists on this account' }] }, 422); G.add('asha', j.name, { 'README.md': strToU8('# ' + j.name) }); return ok({ name: j.name, owner: { login: 'asha' }, default_branch: 'main', html_url: `https://github.com/asha/${j.name}` }, 201); }
    x = p.match(/^\/repos\/([^/]+\/[^/]+)(\/.*)?$/); const r = x && G.repos[x[1]]; if (!r) return ok({ message: 'Not Found' }, 404); const rest = x[2] || '';
    if (!rest) return ok({ name: r.name, owner: { login: r.owner }, default_branch: 'main', size: 10, html_url: `https://github.com/${x[1]}`, permissions: { push: G.signed } });
    if (rest === '/git/ref/heads/main') return ok({ object: { sha: r.head } });
    if (rest.startsWith('/zipball/')) { const files = G.trees[G.commits[rest.slice(9)].tree]; return { status: 200, headers: {}, body: Buffer.from(zipSync(Object.fromEntries(Object.entries(files).map(([k, v]) => [`x-abc/${k}`, v])))).toString('base64') }; }
    if (rest.startsWith('/git/trees/')) { const t = rest.slice(11); const files = G.trees[t] || G.trees[G.commits[t].tree]; return ok({ tree: Object.entries(files).map(([path, b]) => ({ path, type: 'blob', mode: '100644', sha: blob(b), size: b.length })) }); }
    if (!G.signed) return ok({ message: 'Requires authentication' }, 401);
    if (rest === '/git/blobs') { const b = new Uint8Array(Buffer.from(j.content, 'base64')); const s = blob(b); G.blobs[s] = b; return ok({ sha: s }, 201); }
    if (rest.startsWith('/git/commits/')) return ok({ tree: { sha: G.commits[rest.slice(13)].tree } });
    if (rest === '/git/trees') { const files = { ...G.trees[j.base_tree] }; for (const e of j.tree) if (e.sha === null) delete files[e.path]; else files[e.path] = G.blobs[e.sha]; const t = sha('t' + n++); G.trees[t] = files; return ok({ sha: t }, 201); }
    if (rest === '/git/commits') { const c = sha('c' + n++); G.commits[c] = { tree: j.tree, message: j.message }; return ok({ sha: c }, 201); }
    if (rest === '/git/refs/heads/main') { r.head = j.sha; return ok({}); }
    if (rest === '/pages') { if (m === 'POST') r.pages = `https://${r.owner}.github.io/${r.name}/`; return r.pages ? ok({ html_url: r.pages }) : ok({ message: 'Not Found' }, 404); }
    return ok({ message: 'unexpected ' + rest }, 500);
  };
  return G;
}
