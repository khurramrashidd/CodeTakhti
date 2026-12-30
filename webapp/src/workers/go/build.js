// Builds Go programs, as "go build" and "go test" do: reads the imports, compiles the packages
// in the right order with the real compiler and links them.
import { Directory, File, tree } from '../files.js';
import { runProgram } from '../program.js';
import { opener } from './objects.js';
import { readSource } from './source.js';

const enc = new TextEncoder(); const dirOf = (p) => (p.includes('/') ? p.slice(0, p.lastIndexOf('/')) : ''); const base = (p) => p.slice(p.lastIndexOf('/') + 1);
// Parts of the standard library that need a network, another program or a database driver.
const LEFT_OUT = /^(archive\/tar|crypto\/(tls|x509|rsa|ecdsa|ed25519|elliptic|ecdh|dsa|des|rc4|sha3|hkdf|pbkdf2|mlkem|x509\/pkix)|database\/sql(\/driver)?|debug\/.*|encoding\/(gob|asn1|pem|ascii85)|expvar|go\/.*|log\/syslog|net|net\/(http\/(cgi|cookiejar|fcgi|httptrace|httputil|pprof)|rpc.*|smtp|netip|textproto)|os\/(exec|user)|plugin|runtime\/.*|syscall(\/js)?|testing\/.*|time\/tzdata|compress\/(bzip2|lzw)|hash\/.*|text\/.*|image\/.*|simd.*|mime\/.*)$/;
/** The version that go.mod asks for. Older versions do not know newer parts of the language. */
const version = (files) => { const mod = files.find((f) => f.path === 'go.mod') || files.find((f) => f.path.endsWith('/go.mod')); const m = mod && /^\s*go\s+1\.(\d+)/m.exec(mod.text || ''); return m ? `1.${Math.min(27, Math.max(1, +m[1]))}` : '1.27'; };
export class BuildError extends Error { constructor(text, at = {}) { super(text); this.at = at; } }

export class Builder {
  /** load(n): the bytes of group n, unpacked. */
  constructor(tools, plan, load) { this.tools = tools; this.plan = plan; this.load = load; this.open = []; this.std = new Map(); this.where = new Map(plan.groups.flatMap((g, i) => g.packages.map((p) => [p.path, i]))); this.known = plan.names.join('\n') + '\n'; this.last = null; }
  /** The archive of a library package. */
  async file(path) {
    if (this.std.has(path)) return this.std.get(path); const g = this.where.get(path); if (g === undefined) throw new Error('no package ' + path);
    if (!this.open[g]) this.open[g] = this.load(g).then((b) => opener(this.plan.groups[g], b)); const f = new File((await this.open[g])(path)); f.readonly = true; this.std.set(path, f); return f;
  }
  async tool(args, project, tmp) {
    let out = ''; const r = await runProgram(this.tools, { disk: { project, tmp }, args: ['go', ...args], env: ['GOOS=wasip1', 'GOARCH=wasm', 'PWD=/project', 'GOGC=400'], line: () => null, send: (k, x) => { out += x; } }); if (r.trap) throw r.trap; return { out: out.replaceAll('/project/', ''), raw: out, code: r.exit };
  }
  /** Finds all packages of the program. entry: the file with func main, or a test file. */
  plan_(what) {
    const { files, entry, extra } = what;
    const sources = new Map(files.filter((f) => f.path.endsWith('.go')).map((f) => [f.path, readSource(f.path, f.text)])); const mod = files.find((f) => f.path === 'go.mod' || (dirOf(entry) + '/go.mod').endsWith('/' + f.path)); const root = mod ? dirOf(mod.path) : '';
    const module = mod ? (/^\s*module\s+"?([^\s"]+)/m.exec(mod.text) || [])[1] || '' : ''; const dirs = new Set([...sources.keys()].map(dirOf)); const at = (d) => [...sources.values()].filter((s) => dirOf(s.path) === d); const done = new Map(); const order = []; const need = new Set(); const wants = []; const first = sources.get(entry);
    const locate = (imp, from) => {
      const p = imp.path; const place = { file: from.path, line: imp.line, col: imp.col }; if (p === 'unsafe' || this.plan.std.includes(p) || p.startsWith('codetakhti/')) return null; if (p === 'C') throw new BuildError('import "C" needs a C compiler and does not work here', place); if (/^\.\.?(\/|$)/.test(p)) throw new BuildError(`"${p}" is relative, but import paths must be absolute`, place);
      if (module && (p === module || p.startsWith(module + '/'))) { const d = [root, p.slice(module.length + 1)].filter(Boolean).join('/'); if (dirs.has(d)) return d; throw new BuildError(`package ${p} is not in this project`, place); }
      if (!module) { const s = p.split('/'); for (let i = 0; i < s.length; i++) { const d = s.slice(i).join('/'); if (dirs.has(d)) return d; } }
      if (LEFT_OUT.test(p)) throw new BuildError(`package ${p} is not in this app`, place); if (/^(internal|vendor)\/|\/internal(\/|$)/.test(p)) throw new BuildError(`use of internal package ${p} not allowed`, place); if (/^[^/]*\./.test(p)) throw new BuildError(`package ${p} must be downloaded, and this app works without internet`, place); throw new BuildError(`package ${p} is not in std`, place);
    };
    const visit = (dir, list, name, chain) => {
      const deps = new Set(); const names = [...new Set(list.map((s) => s.pkg))];
      for (const s of list) for (const imp of s.imports) {
        const d = locate(imp, s); if (d === null) { if (imp.path !== 'unsafe') { deps.add(imp.path); need.add(imp.path); } continue; }
        const place = { file: s.path, line: imp.line, col: imp.col }; if (chain.includes(d)) throw new BuildError(`import cycle not allowed: ${[...chain, d].map((x) => x || 'main').join(' -> ')}`, place); deps.add(imp.path);
        if (!done.has(imp.path)) { const l = at(d).filter((x) => !x.test && !x.skip); if (!l.length) throw new BuildError(`no Go files in ${d}`, place); if (l.some((x) => x.pkg === 'main')) throw new BuildError(`import "${imp.path}" is a program, not an importable package`, place); done.set(imp.path, true); visit(d, l, imp.path, [...chain, d]); }
      }
      if (names.length > 1) { const [a, b] = names.map((n) => list.find((s) => s.pkg === n)); throw new BuildError(`found packages ${a.pkg || '?'} (${base(a.path)}) and ${b.pkg || '?'} (${base(b.path)}) in one folder`, { file: b.path, line: 1 }); }
      order.push({ path: name, dir, list, deps });
    };
    const dir = dirOf(entry); const here = at(dir).filter((s) => !s.skip || s.path === entry); let list;
    if (first.test) {
      const mains = here.filter((s) => !s.test && s.main); list = here.filter((s) => s.pkg === first.pkg.replace(/_test$/, '') && (!s.main || s.test || s === (mains.find((x) => base(x.path) === 'main.go') || mains[0]))); const outer = here.filter((s) => s.test && s.pkg.endsWith('_test')); const name = module && list[0] && list[0].pkg !== 'main' ? [module, dir.slice(root ? root.length + 1 : 0)].filter(Boolean).join('/') : dir || 'app'; done.set(name, true); if (list.length) visit(dir, list, name, [dir]); if (outer.length) { const n = name + '_test'; visit(dir, outer, n, [dir + '_test']); wants.push([outer, n, '_xtest']); } if (list.some((s) => s.test)) wants.unshift([list, name, '_test']);
      const t = []; const b = []; const e = []; let own = 'nil'; for (const [l, , as] of wants) for (const s of l.filter((x) => x.test)) { const bare = s.text; for (const f of s.funcs) { if (f === 'TestMain') own = `${as}.TestMain`; else if (/^Test([^a-z]|$)/.test(f)) t.push(`{"${f}", ${as}.${f}}`); else if (/^Benchmark([^a-z]|$)/.test(f)) b.push(`{"${f}", ${as}.${f}}`); else if (/^Example([^a-z]|$)/.test(f)) { const x = new RegExp(`^func\\s+${f}\\s*\\([^)]*\\)\\s*\\{([\\s\\S]*?)^\\}`, 'm').exec(bare); const o = x && /\/\/\s*(Unordered )?[oO]utput:([\s\S]*)$/.exec(x[1]); if (o) e.push(`{"${f}", ${as}.${f}, ${JSON.stringify(o[2].split('\n').map((l2) => l2.replace(/^\s*\/\/ ?/, '')).join('\n').trim() + '\n')}, ${!!o[1]}}`); } } }
      const code = `package main\n\nimport (\n\t"codetakhti/testmain"\n\t"testing"\n${wants.map(([, n, as]) => `\t${as} "${n}"\n`).join('')})\n\nfunc main() {\n\ttestmain.Main([]testing.InternalTest{${t.join(', ')}}, ${what.bench ? `[]testing.InternalBenchmark{${b.join(', ')}}` : 'nil'}, []testing.InternalExample{${e.join(', ')}}, ${own})\n}\n`; if (what.bench && !b.length) throw new BuildError('no benchmarks: a benchmark is a function such as func BenchmarkAdd(b *testing.B)', { file: entry, line: 1 }); if (!what.bench && !t.length && !e.length) throw new BuildError('no tests to run: a test is a function such as func TestAdd(t *testing.T)', { file: entry, line: 1 });
      need.add('testing').add('codetakhti/testmain'); order.push({ path: 'main', dir: '', list: [{ path: 'ct_testmain.go', text: code, embeds: [] }], deps: new Set(['testing', 'codetakhti/testmain', ...wants.map(([, n]) => n)]) });
    } else {
      const plain = here.filter((s) => !s.test); const start = first.main || first.pkg !== 'main' ? first : plain.find((s) => s.main && base(s.path) === 'main.go') || plain.find((s) => s.main) || first;
      if (start.pkg !== 'main') { if (!start.pkg) list = [start]; else throw new BuildError(`package ${start.pkg} is not a main package`, { file: start.path, line: 1 }); } else list = plain.filter((s) => s === start || (!s.main && (s.pkg === 'main' || s.pkg !== 'main'))); if (extra) list = [...list, ...extra.map((f) => readSource(f.path, f.text))]; visit(dir, list, 'main', [dir]);
    }
    return { order, need, module };
  }
  /** Gives { module } with the program ready to run, or { error }. */
  async build(what) {
    const key = JSON.stringify([what.entry, what.extra, what.record, what.bench, what.files.map((f) => [f.path, f.text ?? (f.bytes || '').length])]); if (this.last && this.last.key === key) return this.last;
    let p; try { p = this.plan_(what); } catch (e) { if (!(e instanceof BuildError)) throw e; const { file = what.entry, line = 1, col } = e.at; return { error: { type: 'Build', msg: e.message, file, line, text: `${file}:${line}${col ? ':' + col : ''}: ${e.message}` } }; }
    if (what.record) p.need.add('codetakhti/trace'); const all = new Set(); const deep = (x) => { if (all.has(x) || x === 'unsafe') return; all.add(x); (this.plan.imports[x] || []).forEach(deep); }; [...p.need, 'runtime'].forEach(deep); const groups = new Set([...all].map((x) => this.where.get(x))); await Promise.all([...groups].map((g) => this.file(this.plan.groups[g].packages[0].path)));
    const names = [...all]; const lib = new Map(); for (let i = 0; i < names.length; i++) lib.set(`l${i}.a`, await this.file(names[i])); const listed = names.map((n, i) => `packagefile ${n}=/tmp/l${i}.a`); let project = tree(what.files); const made = []; const lang = version(what.files); const put = (tmp, n, t) => tmp.set(n, new File(enc.encode(t)));
    const compile = async () => { for (const [i, pkg] of p.order.entries()) {
      const tmp = new Map(lib); for (const [n, , f] of made) tmp.set(n, f); put(tmp, 'cfg', [...listed, ...made.map(([n, path]) => `packagefile ${path}=/tmp/${n}`)].join('\n') + '\n'); const flags = []; for (const s of pkg.list) if (!what.files.some((f) => f.path === s.path)) tree([{ path: s.path, text: s.text }], project);
      const embeds = pkg.list.flatMap((s) => s.embeds.map((e) => ({ ...e, file: s.path }))); if (embeds.length) { const c = this.embed(embeds, pkg.dir, what.files); if (c.error) return c; put(tmp, 'embed', JSON.stringify(c)); flags.push('-embedcfg', '/tmp/embed'); }
      const r = await this.tool(['compile', '-o', '/tmp/out.a', '-p', pkg.path, '-complete', '-dwarf=false', '-pack', '-c=1', `-lang=go${lang}`, '-importcfg', '/tmp/cfg', ...flags, ...pkg.list.map((s) => '/project/' + s.path).sort()], project, tmp); if (r.code || !tmp.has('out.a')) return { error: wrong(r.out, what.entry) }; made.push([`m${i}.a`, pkg.path, tmp.get('out.a')]);
    } return null; };
    let bad = await compile(); if (bad) return bad; let table;
    if (what.record) { // the same files again, with a report in front of every statement
      const cover = what.record === 'cover'; const mine = p.order.flatMap((pkg) => pkg.list.filter((s) => s.path !== 'ct_testmain.go' && !(cover && s.test)).map((s) => [s, pkg])); const tmp = new Map([['rec', new Directory(new Map())]]); const r = await this.tool([what.record, '/tmp/rec', ...mine.flatMap(([s, pkg]) => ['/project/' + s.path, pkg.path])], project, tmp); if (r.code) return { error: wrong(r.out, what.entry) }; table = JSON.parse(r.raw); const dec = new TextDecoder(); const text = new Map(mine.map(([s], i) => [s.path, dec.decode(tmp.get('rec').contents.get(`${i}.go`).data)])); for (const pkg of p.order) pkg.list = pkg.list.map((s) => (text.has(s.path) ? { ...s, text: text.get(s.path) } : s)); project = tree([...what.files.map((f) => (text.has(f.path) ? { path: f.path, text: text.get(f.path) } : f))]); made.length = 0; bad = await compile(); if (bad) return bad;
    }
    const tmp = new Map(lib); for (const [n, , f] of made) tmp.set(n, f); put(tmp, 'cfg', [...listed, ...made.map(([n, path]) => `packagefile ${path}=/tmp/${n}`)].join('\n') + '\n');
    const r = await this.tool(['link', '-o', '/tmp/a.wasm', '-importcfg', '/tmp/cfg', '-buildmode=exe', '-w', `/tmp/${made.at(-1)[0]}`], new Map(), tmp); if (r.code || !tmp.has('a.wasm')) return { error: wrong(r.out, what.entry) }; const module = await WebAssembly.compile(tmp.get('a.wasm').data.slice()); this.last = { key, module, table }; return this.last;
  }
  embed(list, dir, files) {
    const c = { Patterns: {}, Files: {} }; const inside = files.map((f) => f.path).filter((p) => !dir || p.startsWith(dir + '/')).map((p) => (dir ? p.slice(dir.length + 1) : p));
    for (const e of list) {
      const all = e.pattern.startsWith('all:'); const pat = all ? e.pattern.slice(4) : e.pattern; const re = new RegExp('^' + pat.replace(/[.+^${}()|\\]/g, '\\$&').replace(/\*/g, '[^/]*').replace(/\?/g, '[^/]') + '(/.*)?$'); const hits = inside.filter((p) => { const m = re.exec(p); return m && (all || !m[1] || !/\/[._]/.test(m[1])); }).sort();
      if (!hits.length) return { error: { type: 'Build', msg: `pattern ${e.pattern}: no matching files found`, file: e.file, line: e.line, text: `${e.file}:${e.line}: pattern ${e.pattern}: no matching files found` } }; c.Patterns[e.pattern] = hits; for (const h of hits) c.Files[h] = '/project/' + (dir ? dir + '/' : '') + h;
    }
    return c;
  }
  /** The usual form, with missing packages added. */
  async format(files, path) { const tmp = new Map([['known', new File(enc.encode(this.known))]]); const r = await this.tool(['format', '/project/' + path, '/tmp/known'], tree(files), tmp); if (r.code) return { error: wrong(r.out.replace(/^(\d+:\d+: )/, `${path}:$1`), path) }; return { code: r.out }; }
}
/** The first message of the compiler or linker, with all of them as text. */
export function wrong(text, entry) {
  const t = text.trim().replace(/^# .*\n/gm, '').replace(/^<autogenerated>/gm, entry); const m = /^(?:\.\/)?([^\s:]+\.go):(\d+)(?::(\d+))?: ([^\n]*(?:\n\t[^\n]*)*)/m.exec(t); if (m) return { type: 'Compile', msg: m[4], file: m[1], line: +m[2], col: +m[3] || null, text: t };
  if (/function main is undeclared/.test(t)) return { type: 'Compile', msg: 'function main is undeclared in the main package', file: entry, line: 1, text: `${entry}: function main is undeclared in the main package` }; return { type: 'Compile', msg: t.split('\n')[0] || 'the program could not be built', file: entry, line: null, text: t };
}
