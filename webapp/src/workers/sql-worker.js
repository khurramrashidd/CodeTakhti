import initSqlJs from 'sql.js/dist/sql-wasm-browser.js';
const boot = initSqlJs({ locateFile: () => '/sql-wasm.wasm' });
boot.then(() => self.postMessage({ type: 'ready' }), (e) => self.postMessage({ type: 'fatal', text: String(e.message || e) }));
const cell = (v) => (v === null ? null : v instanceof Uint8Array ? `(${v.length} bytes)` : v);
self.onmessage = async ({ data }) => {
  const SQL = await boot;
  const db = new SQL.Database(data.db || undefined);
  const tables = []; let error = null; let ran = 0; let changedRows = 0;
  try {
    db.run('PRAGMA foreign_keys = ON');
    for (const st of db.iterateStatements(data.code)) {
      const sql = st.getSQL().trim(); const cols = st.getColumnNames(); const rows = []; let count = 0;
      while (st.step()) { count++; if (rows.length < 200) rows.push(st.get().map(cell)); }
      ran++;
      if (cols.length) tables.push({ cols, rows, count, sql: sql.slice(0, 120) });
      else if (/^(insert|update|delete|replace)/i.test(sql.replace(/^(\s*--.*\n|\s*\/\*[\s\S]*?\*\/)*\s*/, ''))) { const n = db.getRowsModified(); changedRows += n; }
    }
  } catch (e) {
    const pos = String(e.message);
    error = { type: 'SQLError', msg: pos, text: `SQL error: ${pos}`, line: null };
  }
  let schema = [];
  try { const r = db.exec("SELECT name, sql FROM sqlite_master WHERE type='table' AND name NOT LIKE 'sqlite_%' ORDER BY name"); schema = r.length ? r[0].values.map(([name]) => ({ name, cols: db.exec(`PRAGMA table_info("${name.replaceAll('"', '""')}")`)[0].values.map((c) => `${c[1]} ${c[2]}`.trim()), rows: db.exec(`SELECT count(*) FROM "${name.replaceAll('"', '""')}"`)[0].values[0][0] })) : []; } catch { /* broken db */ }
  const bytes = db.export(); db.close();
  self.postMessage({ type: 'done', id: data.id, value: { tables, error, ran, changedRows, schema, bytes } }, [bytes.buffer]);
};
