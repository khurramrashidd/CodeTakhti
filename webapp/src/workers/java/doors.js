// What JDBC and Swing need from outside: SQLite for java.sql, and the page for java.awt.
import initSqlJs from 'sql.js/dist/sql-wasm-browser.js';
import { FUNCTIONS, mysql } from '../../see/mysql.js';
let SQL = null; export async function database() { SQL ||= await initSqlJs({ locateFile: () => '/sql-wasm.wasm' }); }

const Gen = Object.getPrototypeOf(function* () { /* only its kind matters */ }).constructor;
/** Code that was translated keeps the native method it found first, so that one passes the call on. */
export function bind(vm, cls, table) { vm.hands ||= {}; for (const [m, f] of Object.entries(table)) { const k = `${cls}.${m}`; vm.hands[k] = f; vm.natives[k] ||= f instanceof Gen ? function* (...a) { return yield* vm.hands[k](...a); } : (...a) => vm.hands[k](...a); } }

const teach = (db) => { for (const [n, f] of Object.entries(FUNCTIONS)) db.create_function(n, f); }; // an export of the database forgets them
/** java.sql.Ct */
export function sqlDoor(vm, io) {
  const dbs = new Map(); const results = new Map(); let next = 1; let error = null; const arr = (list) => { const r = vm.rt.oa(vm.load('[Ljava/lang/String;'), list.length); list.forEach((x, i) => { r[i] = x === null ? null : vm.str(x); }); return r; }; const S = 'Ljava/lang/String;';
  const save = (d) => { if (!d.dirty || !d.file) return; d.dirty = false; const p = '/project/' + d.file; io.files.set(p, d.db.export()); io.touched.add(p); d.db.run('PRAGMA foreign_keys = ON'); teach(d.db); }; const end = () => { for (const d of dbs.values()) { try { if (!d.closed) save(d); d.db.close(); } catch { /* it was closed */ } } dbs.clear(); };
  const N = {
    [`open(${S})I`]: (f) => { const file = vm.js(f).replace(/^\.?\/+/, ''); const old = [...dbs.entries()].find(([, d]) => file && d.file === file); if (old) { old[1].users++; return old[0]; } const bytes = file && io.files.get('/project/' + file); const db = new SQL.Database(bytes || undefined); db.run('PRAGMA foreign_keys = ON'); teach(db); const id = next++; dbs.set(id, { db, file, users: 1, dirty: !!file && !bytes }); return id; },
    'close(I)V': (id) => { const d = dbs.get(id); if (d && --d.users <= 0) { save(d); d.db.close(); dbs.delete(id); } },
    [`run(I${S}[${S})I`]: (id, sql, vals) => {
      error = null; const d = dbs.get(id); let st = null; try { const list = mysql(vm.js(sql)); if (!list.length) { d.changed = 0; return -1; } const code = list.pop(); for (const x of list) d.db.run(x); st = d.db.prepare(code); if (vals) st.bind(Array.from(vals, (v) => { if (v === null) return null; const s = vm.js(v); return s[0] === 't' ? s.slice(1) : Number(s.slice(1)); })); const cols = st.getColumnNames(); if (!cols.length) { st.step(); d.dirty = true; d.changed = d.db.getRowsModified(); return -1; } const rows = []; while (st.step()) { rows.push(st.get()); if (rows.length > 200000) break; } if (/^\s*(insert|update|delete|create)/i.test(code)) d.dirty = true; const r = next++; results.set(r, { cols, rows }); return r; } catch (e) { error = String(e.message); return -1; } finally { if (st) try { st.free(); } catch { /* already gone */ } }
    },
    [`error()${S}`]: () => (error === null ? null : vm.str(error)), 'changes(I)I': (id) => (dbs.get(id) ? dbs.get(id).changed || 0 : 0), 'lastId(I)J': (id) => BigInt(dbs.get(id).db.exec('SELECT last_insert_rowid()')[0].values[0][0]), [`columns(I)[${S}`]: (r) => arr(results.get(r).cols), 'count(I)I': (r) => results.get(r).rows.length, 'drop(I)V': (r) => { results.delete(r); },
    [`types(I)[${S}`]: (r) => { const { cols, rows } = results.get(r); return arr(cols.map((_, i) => { const v = rows.map((x) => x[i]).find((x) => x !== null); return typeof v === 'number' ? (Number.isInteger(v) ? 'INTEGER' : 'REAL') : 'TEXT'; })); },
    [`cell(III)${S}`]: (r, row, col) => { const v = results.get(r).rows[row][col]; return v === null ? null : vm.str(typeof v === 'number' ? (Number.isInteger(v) ? 'i' : 'r') + v : v instanceof Uint8Array ? `t(${v.length} bytes)` : 't' + v); },
  }; bind(vm, 'java/sql/Ct', N); return { end };
}
/** Width and height of a PNG, GIF or JPEG, as width * 65536 + height. */
function measure(b) {
  if (!b || b.length < 24) return -1; const v = new DataView(b.buffer, b.byteOffset, b.byteLength); if (v.getUint32(0) === 0x89504e47) return v.getUint32(16) * 65536 + v.getUint32(20); if (v.getUint32(0) === 0x47494638) return v.getUint16(6, true) * 65536 + v.getUint16(8, true);
  if (v.getUint16(0) === 0xffd8) for (let p = 2; p + 9 < b.length;) { if (b[p] !== 0xff) { p++; continue; } const k = b[p + 1]; if (k >= 0xc0 && k <= 0xcf && k !== 0xc4 && k !== 0xc8 && k !== 0xcc) return v.getUint16(p + 7) * 65536 + v.getUint16(p + 5); p += k === 0xff ? 1 : 2 + v.getUint16(p + 2); } return -1;
}
/** java.awt.Ct: descriptions of windows go out, events of the person come in. */
export function windowDoor(vm, io, send) {
  const queue = []; let woken = false; let signal = null; const answers = new Map(); let asked = 0; const S = 'Ljava/lang/String;'; const ring = () => { if (signal) { signal(); signal = null; } };
  function* wait(test) { const t = vm.rt.cur; t.state = 'WAITING'; t.outside = true; t.test = test; if (!test()) yield; t.test = null; t.outside = false; t.state = 'RUNNABLE'; }
  const N = { [`send(${S})V`]: (j) => { io.flush(); send({ type: 'window', json: vm.js(j) }); }, 'wake()V': () => { woken = true; ring(); }, [`poll()${S}`]: () => { const e = queue.shift(); return e === undefined ? null : vm.str(e); }, [`size(${S})I`]: (f) => measure(io.files.get('/project/' + vm.js(f).replace(/^(?:\.?\/)*(?:project\/)?/, ''))), * [`next()${S}`]() { yield* wait(() => queue.length > 0 || woken); woken = false; const e = queue.shift(); return e === undefined ? null : vm.str(e); }, * [`ask(${S})${S}`](j) { const n = ++asked; io.flush(); send({ type: 'dialog', n, json: vm.js(j) }); yield* wait(() => answers.has(n)); const a = answers.get(n); answers.delete(n); return a === null ? null : vm.str(a); } };
  bind(vm, 'java/awt/Ct', N); return { push(e) { if (e.what === 'answer') answers.set(e.id, e.v); else { const s = `${e.id}\t${e.what}\t${e.v ?? ''}`; const last = queue[queue.length - 1]; const head = `${e.id}\t${e.what}\t`; if (/^(drag|move|size|text|value)$/.test(e.what) && last && last.startsWith(head)) queue[queue.length - 1] = s; else queue.push(s); } ring(); }, wait: () => new Promise((r) => { signal = r; }) };
}
