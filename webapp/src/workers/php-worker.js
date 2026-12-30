// PHP on the phone. Every run is a fresh PHP, like "php main.php" or one request to a web server.
import { runProgram, judge, asker, halt, Halt } from './program.js';
import { flat, tree } from './files.js';
import { written } from '../phpkind.js';
import { doors, usesMysql, withPdo } from './php/doors.js';
import { PhpRecorder } from './php/record.js';

const send = (m, t) => self.postMessage(m, t || []);
let module = null; let wake; const awake = new Promise((r) => { wake = r; }); let sid = ''; let warm = null;
const zone = (() => { try { const z = Intl.DateTimeFormat().resolvedOptions().timeZone; return z === 'Asia/Calcutta' ? 'Asia/Kolkata' : z; } catch { return 'UTC'; } })();
async function boot(keep, early) {
  try {
    if (keep) module = keep; else { const r = await fetch('/php/php.z'); if (!r.ok) throw new Error('PHP is missing from this copy of the app'); module = await WebAssembly.compileStreaming(new Response(r.body.pipeThrough(new DecompressionStream('gzip')), { headers: { 'Content-Type': 'application/wasm' } })); }
    send({ type: 'keep', keep: module }); wake(); send({ type: 'ready' });
    if (early) warm = start('program', { project: tree([{ path: 'main.php', text: '<?php echo json_encode([1]), date("Y");' }]), tmp: new Map() }, 'main.php', { send() {}, line: () => null }).catch(() => {}); // the first run would be slower
  } catch (e) { send({ type: 'fatal', text: /memory/i.test(e.message) ? 'This phone does not have enough free memory for PHP. Close other apps and try again.' : e.message }); }
}
const start = (mode, disk, entry, { env = {}, ...more }) => runProgram(module, { disk, args: ['takhti', mode, '/project/' + entry], env: Object.entries({ CT_ZONE: zone, ...env }).map(([k, v]) => `${k}=${String(v).replace(/\0/g, '')}`), ...more });

// ---- messages ----
const tidy = (s) => s.replaceAll('/project/', '');
const NOTE = /(?:^|\n)(?:PHP )?(Fatal error|Parse error|Warning|Notice|Deprecated): {1,2}([\s\S]*?) in (\/[^\n:]*?)(?:\((\d+)\) : [^\n]*?)?(?: on line (\d+)|:(\d+)(?=\n|$))/g;
/** Every message that PHP wrote: what, where, and for errors that nobody caught, which exception. */
function read(text) {
  const out = []; NOTE.lastIndex = 0;
  for (let m; (m = NOTE.exec(text));) {
    const [, kind, msg, file, , l1, l2] = m; const caught = /^Uncaught (?:([\w\\]+): )?([\s\S]*)$/.exec(msg); const fatal = /error$/.test(kind);
    const it = { type: kind, msg, file: file.startsWith('/project/') ? file.slice(9) : null, line: +(l1 || l2) || null, fatal }; if (caught) { it.thrown = true; it.type = caught[1] || 'Exception'; it.msg = caught[2]; } out.push(it);
    if (fatal) break;
  }
  return out;
}
const crash = (e) => (e instanceof Halt ? e.error : { type: 'Crash', msg: /memory|allocation|stack/i.test(e.message) ? 'PHP ran out of memory' : e.message, line: null, text: 'PHP stopped: ' + (/memory|allocation|stack/i.test(e.message) ? 'out of memory' : e.message) });
/** The person's messages go to the console at once. The one that ended the program becomes its error. */
function listen(show) {
  let all = ''; let held = null;
  return {
    hear(text) { all += text; if (held !== null) { held += text; return; } const at = text.search(/(?:PHP )?(?:Fatal|Parse) error: /); if (at < 0) { show && show('err', tidy(text)); return; } if (at) show && show('err', tidy(text.slice(0, at))); held = text.slice(at); },
    end(trap) { const notes = read(all); const bad = notes.find((n) => n.fatal); const error = trap ? crash(trap) : bad ? { ...bad, text: tidy(held || all).trim() } : null; return { error, warnings: notes.filter((n) => !n.fatal) }; },
  };
}

// ---- programs ----
async function program(disk, entry, { line, send: out, door = {} }) { const ear = listen(out); const r = await start('program', disk, entry, { ...door, line, send: (k, t) => (k === 'err' ? ear.hear(t) : out(k, t)) }); return { ...ear.end(r.trap), exit: r.exit, files: r.files }; }
// ---- answers to practice problems ----
const RUN = '<?php\n$ct = json_decode(file_get_contents("/tmp/ct.json"), true);\nob_start();\nrequire "/project/solution.php";\n$ok = function_exists($ct["fn"]);\n$r = $ok ? $ct["fn"](...$ct["args"]) : 0;\nwhile (ob_get_level()) ob_end_clean();\necho $ok ? "\\0yes" : "\\0no", json_encode($r, JSON_PRESERVE_ZERO_FRACTION | JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES | JSON_PARTIAL_OUTPUT_ON_ERROR);\n';
const empty = (x) => typeof x === 'object' && x !== null && !Object.keys(x).length;
const same = (a, b) => {
  if (typeof a === 'number' && typeof b === 'number') return a === b || Math.abs(a - b) < 1e-6; if (a === null || b === null || typeof a !== 'object' || typeof b !== 'object') return a === b; if (empty(a) && empty(b)) return true;
  if (Array.isArray(a) !== Array.isArray(b)) return false; const k = Object.keys(a); return k.length === Object.keys(b).length && k.every((x) => x in b && same(a[x], b[x]));
};
async function ask(code, t) {
  const disk = { project: tree([{ path: 'solution.php', text: code }, { path: 'ct_run.php', text: RUN }]), tmp: tree([{ path: 'ct.json', text: JSON.stringify({ fn: t.fn, args: t.args }) }]) };
  let out = ''; const r = await program(disk, 'ct_run.php', { line: () => null, send: (k, x) => { if (k === 'out') out += x; } }); if (r.error) return { ok: false, got: '', error: r.error };
  const at = out.indexOf('\0'); if (out.slice(at + 1, at + 3) === 'no') return { missing: true }; const got = JSON.parse(out.slice(at + 4) || 'null'); return { ok: same(got, t.want), got: written(got).slice(0, 600), error: null };
}

// ---- web pages ----
let site = null; // the project as a disk that stays between requests, with /tmp for sessions
const findEnd = (b) => { for (let i = 0; i + 3 < b.length; i++) if (b[i] === 13 && b[i + 1] === 10 && b[i + 2] === 13 && b[i + 3] === 10) return i; return -1; };
const join = (list) => { const all = new Uint8Array(list.reduce((n, x) => n + x.length, 0)); let at = 0; for (const x of list) { all.set(x, at); at += x.length; } return all; };

/** The files as PHP gets them. Programs for MySQL work on a file of the project. */
function prepare(files) { const texts = files.filter((f) => f.text !== undefined && /\.(php|inc|phtml)$/i.test(f.path)); const db = usesMysql(texts.map((f) => f.text)); return { db, files: db ? files.map((f) => (texts.includes(f) ? { path: f.path, text: withPdo(f.text) } : f)) : files }; }
/** trace: the table of places, for the steps. look: the values of the array viewer. */
function listener({ trace, look }) {
  const o = { text: '', end: () => ({}) }; if (trace) { const rec = new PhpRecorder(trace); o.rec = (l, n) => { if (rec.line(l, n)) halt({ type: 'StepLimit', msg: 'only the first 2000 steps were recorded', text: '', line: null }); }; o.end = () => ({ steps: rec.steps, nodes: rec.nodes, text: o.text }); }
  if (look) { const seen = []; o.look = (l) => { const m = JSON.parse(l); if (m.look) seen.push(m); }; o.end = () => ({ seen }); } return o;
}
const LINT = '<?php try { token_get_all(file_get_contents("/tmp/code.php"), TOKEN_PARSE); echo 1; } catch (Error $e) { echo 0; }';
const JOBS = {
  /** Can PHP read this file? */
  async check({ code }) { let out = ''; await program({ project: tree([{ path: 'lint.php', text: LINT }]), tmp: tree([{ path: 'code.php', text: code }]) }, 'lint.php', { line: () => null, send: (k, x) => { if (k === 'out') out += x; } }); return { ok: out === '1' }; },
  async run({ files, entry, code, stdin, trace, look }) {
    send({ type: 'status', text: 'running' }); const preset = stdin ? [...stdin] : []; const line = asker(send, sid); const all = [...(files || []).filter((f) => f.path !== entry), { path: entry, text: code }]; const ready = prepare(all); const disk = { project: tree(ready.files), tmp: new Map() }; const ear = listener({ trace, look }); const door = doors(disk.tmp, { db: ready.db, ...ear });
    const r = await program(disk, entry, { door, line: () => { if (preset.length) { const l = preset.shift(); send({ type: 'echo', text: l }); return l; } return line(); }, send: (type, text) => { if (trace && type === 'out') ear.text += text; send({ type, text }); } });
    return { ...r, ...ear.end() };
  },
  async tests({ code, tests }) {
    const results = []; let text = code; if (!/<\?(php|=)/i.test(text)) text = '<?php\n' + text;
    for (const t of tests) {
      if (t.fn) { const r = await ask(text, t); if (r.missing) return { error: { type: 'NotFound', msg: `${t.fn} is not defined`, file: null, line: null, text: `error: your answer has no function with the name ${t.fn}` }, results: [] }; if (r.error && /^Parse error|^Compile/.test(r.error.type)) return { error: r.error, results: [] }; results.push(r); continue; }
      const [r] = await judge([t], async (io) => (await program({ project: tree([{ path: 'solution.php', text }]), tmp: new Map() }, 'solution.php', io)).error); if (r.error && r.error.type === 'Parse error') return { error: r.error, results: [] }; results.push(r);
    }
    return { error: null, results };
  },
  /** Puts the project on the disk of the little web server. tmp: the sessions so far. */
  site({ files, tmp }) { const ready = prepare(files); site = { project: tree(ready.files), tmp: tree(tmp || []), db: ready.db }; return true; },
  /** One request. env: as CGI gives it to a program. */
  async page({ script, env, body, trace, look }) {
    const rec = listener({ trace, look }); const door = doors(site.tmp, { db: site.db, ...rec }); const ear = listen(null); const r = await start('page', site, script, { tune: door.tune, env: { ...env, ...door.env }, body: body ? new Uint8Array(body) : new Uint8Array(), raw: true, line: () => null, send: (k, t) => ear.hear(t) }); const { error, warnings } = ear.end(r.trap);
    const all = join(r.raw || []); const at = findEnd(all); const headers = at < 0 ? [] : new TextDecoder().decode(all.subarray(0, at)).split('\r\n').map((l) => { const c = l.indexOf(':'); return [l.slice(0, Math.max(0, c)).trim(), l.slice(c + 1).trim()]; }).filter(([k]) => /^[\w-]+$/.test(k));
    const content = (at < 0 ? all : all.subarray(at + 4)).slice(); const status = +(headers.find(([k]) => k === 'Status') || [0, 200])[1]; return { ...rec.end(), status, headers: headers.filter(([k]) => k !== 'Status'), body: content, error, warnings, files: r.files, sessions: [...flat(site.tmp)].filter(([n, b]) => n.startsWith('sess_') && b.length < 2e5).slice(-30).map(([path, b]) => ({ path, bytes: b.slice() })) };
  },
};
self.onmessage = async ({ data }) => {
  if (data.job === 'boot') { boot(data.keep, data.warm); return; }
  await awake; await warm; warm = null; sid = data.sid || '';
  try { send({ type: 'done', id: data.id, value: await JOBS[data.job](data) }); } catch (e) { send({ type: 'done', id: data.id, error: String((e && e.message) || e) }); }
};
