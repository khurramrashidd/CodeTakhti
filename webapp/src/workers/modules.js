// Runs the modules that TypeScript wrote. Imports stay connected, and files may import each other.
/** mods: { name: { code, deps } or { json } }. evaluate(code, name) gives [names of imports, declare]. */
export function runModules(mods, entry, evaluate) {
  const all = {};
  const link = (name) => {
    if (all[name]) return all[name];
    const m = (all[name] = { name, space: Object.create(null, { [Symbol.toStringTag]: { value: 'Module' } }), users: [], deps: [], state: 0, wait: null }); const src = mods[name];
    if (!src) throw new Error(`Cannot find the file ${name}`);
    if (src.json !== undefined) { const v = JSON.parse(src.json); if (v && typeof v === 'object' && !Array.isArray(v)) Object.assign(m.space, v); m.space.default = v; m.execute = () => {}; return m; }
    const [wants, declare] = evaluate(src.code, name); const find = (id) => { const to = (src.deps || {})[id]; if (!to) throw new Error(`Cannot find module '${id}'. Only files in this project can be used; npm packages are not available.`); return link(to); };
    const share = (key, value) => { if (typeof key === 'object') Object.assign(m.space, key); else m.space[key] = value; for (const f of m.users) f(m.space); return typeof key === 'object' ? key : value; };
    const { setters, execute } = declare(share, { id: name, meta: { url: 'file:///' + name }, import: async (id) => { const x = find(id); await start(x); return x.space; } }); m.execute = execute;
    wants.forEach((id, i) => { const x = find(id); m.deps.push(x); if (setters[i]) { x.users.push(setters[i]); setters[i](x.space); } });
    return m;
  };
  /** Gives back a promise only if something in the way uses await. */
  const start = (m) => {
    if (m.state) return m.wait; m.state = 1; let wait = null;
    for (const d of m.deps) { if (wait) wait = wait.then(() => start(d)); else wait = start(d) || null; }
    if (wait) return (m.wait = wait.then(() => m.execute()));
    const r = m.execute(); return (m.wait = r && typeof r.then === 'function' ? r : null);
  };
  const first = link(entry); return { wait: start(first), space: first.space };
}
