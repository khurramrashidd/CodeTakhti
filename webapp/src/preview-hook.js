// Loaded first inside every web preview. Sends console output to the workspace
// and stops loops that would freeze the phone.
import { show } from './workers/show.js';
(() => {
  const post = (m) => parent.postMessage({ takhti: 1, ...m }, '*');
  const wrap = (kind, level) => { const old = console[kind].bind(console); console[kind] = (...a) => { post({ type: 'log', level, text: a.map((x) => show(x)).join(' ') }); old(...a); }; };
  wrap('log', 'out'); wrap('info', 'out'); wrap('debug', 'out'); wrap('warn', 'warn'); wrap('error', 'err');
  console.table = (d) => console.log(d); console.clear = () => post({ type: 'clear' });
  const file = (u) => { try { return decodeURIComponent(new URL(u).pathname.slice(1)) || 'index.html'; } catch { return ''; } };
  addEventListener('error', (e) => {
    if (e.target && e.target !== window && (e.target.src || e.target.href)) {
      post({ type: 'error', error: { type: 'MissingFile', msg: file(e.target.src || e.target.href), text: `Could not load ${file(e.target.src || e.target.href)}`, line: null, file: null } });
      return;
    }
    post({ type: 'error', error: { type: (e.error && e.error.name) || 'Error', msg: (e.error && e.error.message) || e.message, text: e.message, line: e.lineno || null, file: file(e.filename) } });
  }, true);
  addEventListener('unhandledrejection', (e) => post({ type: 'error', error: { type: (e.reason && e.reason.name) || 'Error', msg: String((e.reason && e.reason.message) || e.reason), text: 'Uncaught (in promise) ' + show(e.reason), line: null, file: null } }));
  let since = 0; let n = 0; const LIMIT = 4000;
  window.__takhtiLoop = () => {
    if (++n & 255) return;
    const now = performance.now();
    if (!since) { since = now; setTimeout(() => { since = 0; }, 0); return; }
    if (now - since > LIMIT) throw new RangeError('CodeTakhti stopped a loop that ran for more than 4 seconds without finishing');
  };
  for (const k of ['alert', 'confirm', 'prompt']) { const old = window[k].bind(window); window[k] = (...a) => { const r = old(...a); since = 0; return r; }; }
  addEventListener('message', (e) => {
    if (e.source !== parent || !e.data || e.data.takhti !== 1) return;
    if (e.data.type === 'eval') {
      try { const v = (0, eval)(e.data.code); if (v !== undefined) post({ type: 'log', level: 'out', text: show(v, typeof v === 'string' ? 1 : 0) }); } catch (x) { post({ type: 'log', level: 'err', text: `${x.name}: ${x.message}` }); }
    }
  });
  addEventListener('DOMContentLoaded', () => post({ type: 'loaded', title: document.title, page: file(location.href) }));
})();
