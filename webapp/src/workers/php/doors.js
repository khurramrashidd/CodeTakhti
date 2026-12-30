// The ways out of PHP that the app listens at: steps, values, and SQL that has to be translated.
import { File } from '../files.js';
import { mysql } from '../../see/mysql.js';
import STEPS from './steps.php';
import DB from './db.php';
const enc = new TextEncoder(); const dec = new TextDecoder(); const file = (t = '') => new File(enc.encode(t));
/** Does the project speak to MySQL? */
export const usesMysql = (texts) => texts.some((t) => /\bmysqli\b|\bmysqli_\w|['"](?:mysql|mariadb):/i.test(t));
/** PHP has no driver for MySQL here, so "new PDO" gets one that keeps the data in a file. */
export const withPdo = (t) => (/['"](?:mysql|mariadb):/i.test(t) || /\bMYSQL_ATTR_/.test(t) || /\bnew\s+\\?PDO\b/.test(t) ? t.replace(/\bnew(\s+)\\?PDO(?=\s*\()/g, 'new$1\\ct\\PDO').replace(/\\?\bPDO::MYSQL_ATTR_\w+/g, '1002').replace(/\bextends(\s+)\\?PDO\b/g, 'extends$1\\ct\\PDO') : t);
/** Puts the helpers on the disk. Gives the setting that loads them, and what listens. */
export function doors(tmp, { db, rec, look }) {
  const load = []; if (db) { tmp.set('ct.db.php', file(DB)); tmp.set('ct.ask', file()); tmp.set('ct.answer', file('[]')); load.push('/tmp/ct.db.php'); } else for (const n of ['ct.db.php', 'ct.ask', 'ct.answer']) tmp.delete(n); if (rec || look) { tmp.set('ct.steps.php', file(STEPS)); tmp.set('ct.steps', file()); load.push('/tmp/ct.steps.php'); } else { tmp.delete('ct.steps.php'); tmp.delete('ct.steps'); } if (load.length > 1) tmp.set('ct.all.php', file(`<?php ${load.map((f) => `require '${f}';`).join(' ')}`)); else tmp.delete('ct.all.php');
  return { env: { ...(load.length ? { CT_INI: `auto_prepend_file=${load.length > 1 ? '/tmp/ct.all.php' : load[0]}\n` } : {}), ...(look ? { CT_LOOK: '1' } : {}) }, tune: !load.length ? null : (w) => {
    const sys = w.wasiImport; const write = sys.fd_write; const out = new TextDecoder(); let printed = 0; let read = 0; sys.fd_write = (fd, p, n, count) => { const f = w.fds[fd] && w.fds[fd].file; const steps = tmp.get('ct.steps'); const ask = tmp.get('ct.ask'); const r = write(fd, p, n, count); if (f && f === ask) { let list; try { list = mysql(dec.decode(f.data)); } catch { list = [dec.decode(f.data)]; } const a = tmp.get('ct.answer'); a.data = enc.encode(JSON.stringify(list)); a.room = null; } else if (f && f === steps) { const all = dec.decode(f.data.subarray(read)); const end = all.lastIndexOf('\n'); if (end >= 0) { read += enc.encode(all.slice(0, end + 1)).length; for (const l of all.slice(0, end).split('\n')) (rec || look)(l, printed); } } return r; };
    const old = w.fds[1].fd_write.bind(w.fds[1]); w.fds[1].fd_write = (b) => { if (rec) printed += out.decode(b, { stream: true }).length; return old(b); };
  } };
}
