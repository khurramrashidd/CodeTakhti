import initSqlJs from 'sql.js/dist/sql-wasm-browser.js';
import { FUNCTIONS } from '../see/mysql.js';
const boot = initSqlJs({ locateFile: () => '/sql-wasm.wasm' });
boot.then(() => self.postMessage({ type: 'ready' }), (e) => self.postMessage({ type: 'fatal', text: String(e.message || e) }));
const cell = (v) => (v === null ? null : v instanceof Uint8Array ? `(${v.length} bytes)` : v);
const q = (n) => `"${n.replaceAll('"', '""')}"`; const rowsOf = (db, sql) => { const r = db.exec(sql); return r.length ? r[0].values : []; };
const tablesOf = (db) => rowsOf(db, "SELECT name, sql FROM sqlite_master WHERE type='table' AND name NOT LIKE 'sqlite_%' ORDER BY name");
const JOBS = {
  run(db, data) {
    const tables = []; let error = null; let ran = 0; let changedRows = 0; let commands = 0;
    try {
      db.run('PRAGMA foreign_keys = ON');
      for (const st of db.iterateStatements(data.code)) {
        const sql = st.getSQL().trim(); const cols = st.getColumnNames(); const rows = []; let count = 0; const bare = sql.replace(/^(\s*--.*\n|\s*\/\*[\s\S]*?\*\/)*\s*/, ''); if (!/^(select|with|values|explain|pragma)/i.test(bare)) commands++;
        while (st.step()) { count++; if (rows.length < (data.max || 200)) rows.push(st.get().map(cell)); }
        ran++;
        if (cols.length) tables.push({ cols, rows, count, sql: sql.slice(0, 120), full: sql });
        else if (/^(insert|update|delete|replace)/i.test(bare)) { const n = db.getRowsModified(); changedRows += n; }
      }
    } catch (e) {
      const pos = String(e.message);
      error = { type: 'SQLError', msg: pos, text: `SQL error: ${pos}`, line: null };
    }
    let schema = [];
    try { schema = tablesOf(db).map(([name]) => ({ name, cols: rowsOf(db, `PRAGMA table_info(${q(name)})`).map((c) => `${c[1]} ${c[2]}`.trim()), rows: rowsOf(db, `SELECT count(*) FROM ${q(name)}`)[0][0] })); } catch { /* broken db */ }
    return { tables, error, ran, changedRows, commands, schema };
  },
  /** Several questions on the same data: [{ cols, rows, count, error, ms }]. With `keep` the changed database comes back too. */
  ask(db, data) {
    const out = []; if (!data.loose) db.run('PRAGMA foreign_keys = ON'); if (data.together) db.run('BEGIN');
    for (const one of data.list) {
      const r = { cols: [], rows: [], count: 0, error: null }; const began = performance.now(); try { for (const st of db.iterateStatements(one)) { r.cols = st.getColumnNames(); r.rows = []; r.count = 0; while (st.step()) { r.count++; if (r.rows.length < (data.max || 200)) r.rows.push(st.get().map(cell)); } } } catch (e) { r.error = String(e.message); } r.ms = +(performance.now() - began).toFixed(1); out.push(r); if (r.error && data.together) { db.run('ROLLBACK'); return { out, error: r.error }; }
    } if (data.together) db.run('COMMIT'); return { out, error: null };
  },
  /** Tables with columns, keys, connections and indexes. */
  shape(db, data) {
    let error = null; if (data.code) try { db.exec(data.code); } catch (e) { error = String(e.message); }
    return { error, tables: tablesOf(db).map(([name, sql]) => ({ name, sql, cols: rowsOf(db, `PRAGMA table_xinfo(${q(name)})`).filter((c) => c[6] !== 1).map((c) => ({ name: c[1], type: c[2], need: !!c[3], dflt: c[4], pk: c[5] })), links: rowsOf(db, `PRAGMA foreign_key_list(${q(name)})`).map((f) => ({ id: f[0], from: f[3], table: f[2], to: f[4] })), index: rowsOf(db, `PRAGMA index_list(${q(name)})`).map((x) => ({ name: x[1], unique: !!x[2], made: x[3], cols: rowsOf(db, `PRAGMA index_info(${q(x[1])})`).map((c) => c[2]) })), rows: rowsOf(db, `SELECT count(*) FROM ${q(name)}`)[0][0] })), views: rowsOf(db, "SELECT name, sql FROM sqlite_master WHERE type='view' ORDER BY name").map(([name, sql]) => ({ name, sql })) };
  },
};
self.onmessage = async ({ data }) => {
  const SQL = await boot; const db = new SQL.Database(data.db || undefined); for (const [n, f] of Object.entries(FUNCTIONS)) db.create_function(n, f); let value;
  try { value = JOBS[data.job || 'run'](db, data); } catch (e) { value = { error: String(e.message), out: [], tables: [], views: [] }; }
  let bytes = null; if ((data.job || 'run') === 'run' || data.keep) bytes = db.export(); db.close();
  self.postMessage({ type: 'done', id: data.id, value: bytes ? { ...value, bytes } : value }, bytes ? [bytes.buffer] : []);
};
