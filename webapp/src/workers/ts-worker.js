// TypeScript on the phone. This worker keeps the compiler: it checks types, suggests, formats and
// turns TypeScript into JavaScript. The JavaScript worker runs the result, so Stop never ends the compiler.
import ts from 'typescript';
import GLOBALS from './ts/globals.d.ts';

const send = (m) => self.postMessage(m);
const libs = new Map([['/lib/globals.d.ts', GLOBALS]]); const loading = {};
/** es: the language. dom: the browser, only needed for web pages. */
const load = (name) => (loading[name] ||= fetch(`/ts/${name}.json`).then((r) => { if (!r.ok) throw new Error('The TypeScript library is missing from this copy of the app'); return r.json(); }).then((all) => { for (const [f, text] of Object.entries(all)) libs.set('/lib/' + f, text); }).catch((e) => { delete loading[name]; throw e; }));

// ---- one project at a time ----
const P = '/p/'; const files = new Map(); let count = 1; // name -> { text, v }
const textOf = (f) => (files.has(f) ? files.get(f).text : libs.get(f));
const CHECKS = ['strict', 'noImplicitAny', 'strictNullChecks', 'strictFunctionTypes', 'strictBindCallApply', 'strictPropertyInitialization', 'strictBuiltinIteratorReturn', 'noImplicitThis', 'useUnknownInCatchVariables', 'alwaysStrict', 'noUnusedLocals', 'noUnusedParameters', 'exactOptionalPropertyTypes', 'noImplicitReturns', 'noFallthroughCasesInSwitch', 'noUncheckedIndexedAccess', 'noImplicitOverride', 'noPropertyAccessFromIndexSignature', 'allowUnusedLabels', 'allowUnreachableCode', 'checkJs', 'experimentalDecorators', 'emitDecoratorMetadata', 'useDefineForClassFields'];
const BASE = { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.ESNext, moduleResolution: ts.ModuleResolutionKind.Bundler, strict: true, noEmit: true, skipLibCheck: true, allowJs: true, resolveJsonModule: true, allowImportingTsExtensions: true, esModuleInterop: true, types: [], jsx: ts.JsxEmit.React };
/** The project's own tsconfig.json decides how strict the check is. How the code runs is up to the app. */
function wishes() {
  const own = files.get(P + 'tsconfig.json'); const out = {}; if (!own) return out;
  const { config } = ts.parseConfigFileTextToJson('tsconfig.json', own.text); const o = (config && config.compilerOptions) || {};
  for (const k of CHECKS) if (typeof o[k] === 'boolean') out[k] = o[k];
  return out;
}
class Mind {
  constructor(web) {
    this.web = web; this.roots = []; this.options = {}; this.key = '';
    this.service = ts.createLanguageService({
      getCompilationSettings: () => this.options, getScriptFileNames: () => this.roots, getScriptVersion: (f) => (files.has(f) ? String(files.get(f).v) : '0'),
      getScriptSnapshot: (f) => { const s = textOf(f); return s === undefined ? undefined : ts.ScriptSnapshot.fromString(s); }, getCurrentDirectory: () => P.slice(0, -1), getDefaultLibFileName: () => '/lib/lib.d.ts',
      fileExists: (f) => textOf(f) !== undefined, readFile: textOf, readDirectory: () => [], getDirectories: () => [], directoryExists: (d) => { const s = d.replace(/\/?$/, '/'); return s === P || s === '/lib/' || [...files.keys()].some((f) => f.startsWith(s)); }, useCaseSensitiveFileNames: () => true, getNewLine: () => '\n',
    }, registry);
  }
  /** roots: the files to look at. Files that they import are found from there. */
  aim(roots) {
    const extra = [...files.keys()].filter((f) => /\.d\.[cm]?ts$/.test(f)); this.options = { ...BASE, ...wishes(), lib: this.web ? ['lib.es2024.d.ts', 'lib.dom.d.ts', 'lib.dom.iterable.d.ts'] : ['lib.es2024.d.ts'], moduleDetection: this.web ? ts.ModuleDetectionKind.Auto : ts.ModuleDetectionKind.Force };
    this.roots = [...new Set([...roots.map((r) => P + r), ...extra, ...(this.web ? [] : ['/lib/globals.d.ts'])])]; return this.service;
  }
}
const registry = ts.createDocumentRegistry(true, P.slice(0, -1)); const minds = {};
const mind = (web) => (minds[web ? 'web' : 'con'] ||= new Mind(!!web));
/** all: { name: text }. Only what changed gets a new version, so the rest is not read again. */
async function take({ files: all, web }) {
  await Promise.all([load('es'), web ? load('dom') : null]);
  for (const f of files.keys()) if (!(f.slice(P.length) in all)) files.delete(f);
  for (const [n, text] of Object.entries(all)) { const f = P + n; const have = files.get(f); if (!have || have.text !== text) files.set(f, { text, v: count++ }); }
  return mind(web);
}

// ---- mistakes ----
const own = (f) => f.startsWith(P); const bare = (f) => f.slice(P.length);
const flat = (m) => ts.flattenDiagnosticMessageText(m, '\n').replaceAll(P, '');
function mistake(d) {
  const f = d.file; const at = f ? ts.getLineAndCharacterOfPosition(f, d.start || 0) : null; const src = f && own(f.fileName) ? f.text.split('\n')[at.line] : null;
  return { code: d.code, msg: flat(d.messageText), file: f && own(f.fileName) ? bare(f.fileName) : null, line: at ? at.line + 1 : null, col: at ? at.character + 1 : null, from: d.start || 0, to: (d.start || 0) + (d.length || 0), src };
}
const look = (s, f) => [...s.getSyntacticDiagnostics(f), ...s.getSemanticDiagnostics(f)].filter((d) => d.category === ts.DiagnosticCategory.Error);
/** Files of the project that take part, without type files. */
const parts = (s) => s.getProgram().getSourceFiles().filter((f) => own(f.fileName));
function findAll(s) {
  const list = parts(s).filter((f) => !/\.json$/.test(f.fileName)).flatMap((f) => look(s, f.fileName)); const bad = list.map(mistake);
  // A missing bracket makes many more messages. The first one of that kind is the real one.
  const syntax = bad.filter((d) => d.code < 2000); return (syntax.length ? syntax : bad).slice(0, 50);
}
function print(d) {
  const head = `${d.file ? `${d.file}:${d.line}:${d.col} - ` : ''}error TS${d.code}: ${d.msg}`; if (!d.src) return head;
  const len = Math.max(1, Math.min(d.to - d.from, d.src.length - d.col + 1)); return `${head}\n${d.src}\n${d.src.slice(0, d.col - 1).replace(/[^\t]/g, ' ')}${'~'.repeat(len)}`;
}
const asError = (bad) => ({ type: 'TS' + bad[0].code, msg: bad[0].msg, file: bad[0].file, line: bad[0].line, text: bad.slice(0, 6).map(print).join('\n\n') + (bad.length > 6 ? `\n\n... and ${bad.length - 6} more` : '') });

// ---- to JavaScript ----
const made = new Map();
const isPath = (s) => /^\.{0,2}\//.test(s) || s === '.' || s === '..';
/** What each import of a file means: { './util': 'util.ts' }. */
function links(program, f) {
  const out = {}; for (const x of f.imports || []) { const r = program.getResolvedModule ? program.getResolvedModule(f, x.text, ts.getModeForUsageLocation(f, x, program.getCompilerOptions())) : null; const to = r && r.resolvedModule && r.resolvedModule.resolvedFileName; if (to && own(to)) out[x.text] = bare(to); } return out;
}
const toJs = (f) => f.replace(/\.tsx?$/, '.js').replace(/\.mts$/, '.mjs').replace(/\.cts$/, '.js');
/** Browsers need the full file name in an import, so './util' becomes './util.js'. */
const fullNames = (deps, from) => (cx) => (sf) => {
  const fix = (n) => { const to = n && ts.isStringLiteral(n) && isPath(n.text) && deps[n.text]; if (!to) return n; const up = from.split('/').slice(0, -1); const down = toJs(to).split('/'); while (up.length && down.length > 1 && up[0] === down[0]) { up.shift(); down.shift(); } return ts.factory.createStringLiteral((up.length ? '../'.repeat(up.length) : './') + down.join('/')); };
  const go = (n) => {
    if (ts.isImportDeclaration(n)) return ts.factory.updateImportDeclaration(n, n.modifiers, n.importClause, fix(n.moduleSpecifier), n.attributes);
    if (ts.isExportDeclaration(n) && n.moduleSpecifier) return ts.factory.updateExportDeclaration(n, n.modifiers, n.isTypeOnly, n.exportClause, fix(n.moduleSpecifier), n.attributes);
    if (ts.isCallExpression(n) && n.expression.kind === ts.SyntaxKind.ImportKeyword && n.arguments.length) return ts.factory.updateCallExpression(n, n.expression, n.typeArguments, [fix(n.arguments[0]), ...n.arguments.slice(1)]);
    return ts.visitEachChild(n, go, cx);
  };
  return ts.visitNode(sf, go);
};
function convert(f, module, more, transformers) {
  const key = `${f.fileName} ${module} ${JSON.stringify(more)}`; const have = made.get(key); if (have && have.text === f.text) return have.out;
  const r = ts.transpileModule(f.text, { fileName: f.fileName, transformers, compilerOptions: { target: BASE.target, module, moduleDetection: more.web ? ts.ModuleDetectionKind.Auto : ts.ModuleDetectionKind.Force, sourceMap: true, jsx: BASE.jsx, allowJs: true, esModuleInterop: true, experimentalDecorators: !!more.old, emitDecoratorMetadata: !!more.meta, ...(more.fields === undefined ? {} : { useDefineForClassFields: more.fields }) } });
  const out = { code: r.outputText.replace(/\n?\/\/# sourceMappingURL=.*\s*$/, '\n'), map: JSON.parse(r.sourceMapText).mappings }; if (made.size > 200) made.clear(); made.set(key, { text: f.text, out }); return out;
}
const extras = (o) => ({ old: o.experimentalDecorators, meta: o.emitDecoratorMetadata, fields: o.useDefineForClassFields });
function program(s, options) {
  const p = s.getProgram(); const mods = {};
  for (const f of parts(s)) {
    if (f.isDeclarationFile) continue; const name = bare(f.fileName);
    mods[name] = /\.json$/.test(name) ? { json: f.text } : { ...convert(f, ts.ModuleKind.System, extras(options)), deps: links(p, f) };
  }
  return mods;
}
/** The function that a practice problem asks for. */
const hasTop = (f, name) => f.statements.some((st) => ((ts.isFunctionDeclaration(st) || ts.isClassDeclaration(st) || ts.isEnumDeclaration(st)) && st.name && st.name.text === name) || (ts.isVariableStatement(st) && st.declarationList.declarations.some((d) => ts.isIdentifier(d.name) && d.name.text === name)));

// ---- suggestions ----
const KIND = { method: 'method', 'local function': 'function', function: 'function', property: 'property', getter: 'property', setter: 'property', var: 'variable', let: 'variable', const: 'variable', 'local var': 'variable', parameter: 'variable', alias: 'import', class: 'class', interface: 'interface', type: 'type', 'type parameter': 'type', enum: 'enum', 'enum member': 'value', keyword: 'keyword', string: 'text', module: 'module', script: 'file', directory: 'folder', 'primitive type': 'type' };
const ASK = { includeCompletionsWithInsertText: true, includeCompletionsForModuleExports: true, includeCompletionsWithSnippetText: false, includeAutomaticOptionalChainCompletions: true, allowIncompleteCompletions: false, importModuleSpecifierPreference: 'relative', quotePreference: 'double' };

/** Other files of the project may have something worth suggesting. */
const everyFile = (d) => [d.file, ...Object.keys(d.files).filter((f) => f !== d.file && /\.[cm]?[jt]sx?$/.test(f))];

const JOBS = {
  boot: async () => { await load('es'); const m = await take({ files: { 'main.ts': 'console.log([1].map((x) => x));\n' } }); findAll(m.aim(['main.ts'])); return true; },
  /** Checks the program and hands back JavaScript, or the first mistake. */
  async compile(d) {
    const m = await take(d); const s = m.aim([d.entry]); const bad = findAll(s); if (bad.length) return { error: asError(bad) };
    return { mods: program(s, m.options), entry: d.entry };
  },
  /** tests: [{ fn } or { stdin } or { types, say }]. Types are tested by a second file that uses the answer. */
  async tests({ code, tests }) {
    const names = [...new Set(tests.flatMap((t) => (t.fn ? [t.fn] : t.use || [])))]; const main = 'solution.ts'; const all = { [main]: code };
    let m = await take({ files: all }); let s = m.aim([main]); const src = s.getProgram().getSourceFile(P + main); const syntax = s.getSyntacticDiagnostics(P + main); const lost = syntax.length ? null : names.find((n) => !hasTop(src, n));
    if (lost) return { error: { type: 'NotFound', msg: `${lost} is not defined`, file: null, line: null, text: `error: your answer has no function with the name ${lost}` }, results: [] };
    let bad = findAll(s); if (bad.length) return { error: asError(bad), results: [] };
    if (names.length) all[main] = `${code}\nexport { ${names.map((n) => `${n} as __${n}`).join(', ')} };`;
    const kinds = []; tests.forEach((t, i) => { if (t.types) { const f = `types${i}.ts`; const use = t.use || []; all[f] = `import { ${use.map((n) => `__${n} as ${n}`).join(', ')} } from "./solution";\n${t.types}\n`; kinds.push([i, f]); } });
    m = await take({ files: all }); s = m.aim([main, ...kinds.map((k) => k[1])]); s.getProgram(); const types = {};
    for (const [i, f] of kinds) { const x = look(s, P + f).map(mistake)[0]; types[i] = x ? { type: 'TS' + x.code, msg: x.code === 2578 ? 'Your types allow a use that must be a mistake.' : x.msg, line: null, text: x.msg } : null; }
    s = m.aim([main]); bad = findAll(s); if (bad.length) return { error: asError(bad), results: [] };
    return { mods: program(s, m.options), entry: main, types };
  },
  /** For a web page: every .ts file becomes a .js file with the same name. */
  async site(d) {
    const m = await take({ ...d, web: true }); const roots = Object.keys(d.files).filter((f) => /\.[cm]?tsx?$/.test(f) && !/\.d\.[cm]?ts$/.test(f)); const s = m.aim(roots); const bad = findAll(s); const out = {}; const p = s.getProgram();
    for (const f of parts(s)) { const name = bare(f.fileName); if (f.isDeclarationFile || !/\.[cm]?tsx?$/.test(name)) continue; const deps = links(p, f); out[toJs(name)] = { ...convert(f, ts.ModuleKind.ESNext, { ...extras(m.options), web: true, deps }, { after: [fullNames(deps, name)] }), from: name }; }
    return { out, bad: bad.map((x) => ({ type: 'TS' + x.code, msg: x.msg, file: x.file, line: x.line, text: print(x) })) };
  },
  async check(d) { const s = (await take(d)).aim([d.file]); return look(s, P + d.file).slice(0, 100).map(mistake).map(({ src, ...x }) => x); },
  async complete(d) {
    const s = (await take(d)).aim(everyFile(d)); const r = s.getCompletionsAtPosition(P + d.file, d.pos, { ...ASK, triggerCharacter: undefined }); if (!r) return null; const span = r.optionalReplacementSpan;
    const items = []; for (const e of r.entries) { if (e.kind === 'warning' || (e.source && !/^\.{0,2}\//.test(e.source) && !e.source.startsWith(P))) continue; items.push({ label: e.name, kind: KIND[e.kind] || e.kind, sort: e.sortText, text: e.insertText, span: e.replacementSpan ? [e.replacementSpan.start, e.replacementSpan.start + e.replacementSpan.length] : null, source: e.source }); }
    return { member: r.isMemberCompletion, from: span ? span.start : null, items: items.length > 1500 ? items.slice(0, 1500) : items };
  },
  /** The import line that a suggestion from another file needs. */
  async bring(d) {
    const s = (await take(d)).aim(everyFile(d)); const now = s.getCompletionsAtPosition(P + d.file, d.pos, ASK); const e = now && now.entries.find((y) => y.name === d.name && y.source === d.source); if (!e) return []; // looked up again, because a check in between makes the old one useless
    const x = s.getCompletionEntryDetails(P + d.file, d.pos, d.name, ts.getDefaultFormatCodeSettings('\n'), d.source, ASK, e.data);
    return ((x && x.codeActions) || []).flatMap((a) => a.changes).filter((c) => c.fileName === P + d.file).flatMap((c) => c.textChanges).map((c) => ({ from: c.span.start, to: c.span.start + c.span.length, insert: c.newText }));
  },
  /** What the name at this place is. */
  async info(d) {
    const s = (await take(d)).aim([d.file]); const x = s.getQuickInfoAtPosition(P + d.file, d.pos); if (!x) return null;
    return { text: ts.displayPartsToString(x.displayParts).replaceAll(P, ''), doc: ts.displayPartsToString(x.documentation).split('\n')[0] };
  },
  async format(d) {
    const s = (await take({ files: { 'x.ts': d.code } })).aim(['x.ts']); const bad = s.getSyntacticDiagnostics(P + 'x.ts')[0]; if (bad) { const m = mistake(bad); return { ok: false, error: `${m.line}: ${m.msg}` }; }
    const edits = s.getFormattingEditsForDocument(P + 'x.ts', { ...ts.getDefaultFormatCodeSettings('\n'), indentSize: d.size, tabSize: d.size, convertTabsToSpaces: true });
    let out = d.code; for (const e of [...edits].reverse().sort((a, b) => b.span.start - a.span.start)) out = out.slice(0, e.span.start) + e.newText + out.slice(e.span.start + e.span.length); return { ok: true, code: out.replace(/\s*$/, '\n') };
  },
};
// One after the other, in the order they came.
let line = Promise.resolve();
self.onmessage = ({ data }) => { line = line.then(async () => { try { send({ n: data.n, value: await JOBS[data.job](data) }); } catch (e) { send({ n: data.n, error: String((e && e.message) || e) }); } }); };
