// What the builder has to know about a Go file: its package, imports and a few names.
/** The text with comments (and, if asked, strings) blanked out. Places stay the same. */
export function blank(s, strings) {
  let out = ''; let i = 0; const hide = (to) => { out += s.slice(i, to).replace(/[^\n]/g, ' '); i = to; }; const upTo = (x) => (x < 0 ? s.length : x);
  while (i < s.length) {
    const c = s[i]; const d = s[i + 1];
    if (c === '/' && d === '/') hide(upTo(s.indexOf('\n', i))); else if (c === '/' && d === '*') { const e = s.indexOf('*/', i + 2); hide(e < 0 ? s.length : e + 2); } else if (c === '`' || c === '"' || c === "'") {
      let e = i + 1; if (c === '`') { e = s.indexOf('`', e); e = e < 0 ? s.length : e + 1; } else { while (e < s.length && s[e] !== c && s[e] !== '\n') e += s[e] === '\\' ? 2 : 1; e = Math.min(s.length, s[e] === c ? e + 1 : e); }
      if (strings) hide(e); else { out += s.slice(i, e); i = e; }
    } else { out += c; i++; }
  }
  return out;
}
export function readSource(path, text) {
  const s = blank(text); const pkg = /^\s*package\s+(\w+)/.exec(s); const imports = []; const place = (at) => { const before = s.slice(0, at); return { line: before.split('\n').length, col: at - before.lastIndexOf('\n') }; };
  if (pkg) {
    let at = pkg[0].length; const spec = /\s*;?\s*(?:([\w.]+)\s+)?("[^"\n]*"|`[^`]*`)/y; const add = (m, end) => { const p = m[2].slice(1, -1); imports.push({ path: p, name: m[1] || '', ...place(end - m[2].length) }); };
    for (;;) {
      const m = /\s*;?\s*import\b\s*(\()?/y; m.lastIndex = at; const x = m.exec(s); if (!x) break; at = m.lastIndex;
      if (!x[1]) { spec.lastIndex = at; const y = spec.exec(s); if (!y) break; at = spec.lastIndex; add(y, at); continue; }
      for (;;) { spec.lastIndex = at; const y = spec.exec(s); if (!y) break; at = spec.lastIndex; add(y, at); }
      const e = s.indexOf(')', at); if (e < 0) break; at = e + 1;
    }
  }
  const bare = blank(text, true); const top = [...bare.matchAll(/^func\s+(\w+)\s*\(/gm)].map((m) => m[1]);
  const embeds = [...text.matchAll(/^\/\/go:embed\s+(.+)$/gm)].flatMap((m) => m[1].match(/"[^"]*"|`[^`]*`|\S+/g).map((x) => ({ pattern: x.replace(/^["`]|["`]$/g, ''), line: text.slice(0, m.index).split('\n').length })));
  return { path, text, pkg: pkg ? pkg[1] : '', imports, embeds, main: top.includes('main'), funcs: top, skip: /^\/\/go:build\s+ignore\b/m.test(text.slice(0, 2000)), test: /_test\.go$/.test(path) };
}
/** Does the program wait for visitors of a website? */
export const isServer = (text) => /\bListenAndServe(?:TLS)?\s*\(|\bhttp\.Serve\s*\(|\bnet\.Listen\s*\(\s*"tcp/.test(blank(text)) && /"net\/http"|"net"/.test(text);
/** texts: Map of all Go files. The file to start for the one that is open, and whether the program is a web server. */
export function goEntry(texts, file) {
  const test = (f) => /_test\.go$/.test(f); const dir = (f) => f.slice(0, f.lastIndexOf('/') + 1); const isMain = (f) => !test(f) && /^\s*package\s+main\b/m.test(blank(texts.get(f) || '')); const starts = (f) => isMain(f) && /^func\s+main\s*\(/m.test(texts.get(f));
  if (!test(file) && !isMain(file)) { const main = [...texts.keys()].filter(starts).sort((x, y) => (y === 'main.go') - (x === 'main.go') || x.split('/').length - y.split('/').length || x.localeCompare(y))[0]; if (main) file = main; }
  return { file, server: !test(file) && [...texts].some(([f, s]) => !test(f) && (starts(f) ? f === file || (!starts(file) && dir(f) === dir(file)) : true) && isServer(s)) };
}
