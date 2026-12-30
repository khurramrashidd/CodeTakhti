// Loaded first inside every web preview. Sends console output to the workspace
// and stops loops that would freeze the phone.
import { show } from './workers/show.js';
(() => {
  const post = (m) => parent.postMessage({ takhti: 1, ...m }, '*');
  const me = document.currentScript ? document.currentScript.dataset : {}; const { php } = me;
  if (php) {
    // ---- pages of a PHP site: this side of the small server in phpsite.js ----
    const open = new Map(); let next = 0; let keeps = false; try { document.cookie = '__ct=1'; keeps = /(^|; )__ct=1/.test(document.cookie); document.cookie = '__ct=; Max-Age=0'; } catch { /* no cookies here */ }
    addEventListener('message', (e) => { if (e.source !== parent || !e.data || e.data.takhti !== 1 || e.data.type !== 'php') return; const f = open.get(e.data.id); open.delete(e.data.id); if (f) f(e.data); });
    const ask = async (m) => { const a = await new Promise((r) => { const id = `${++next}-${Math.random()}`; open.set(id, r); post({ type: 'php', id, referrer: m.referrer || location.href, cookie: keeps ? document.cookie : null, ...m }); }); if (keeps) for (const c of a.cookies || []) document.cookie = c; return a; };
    const go = (url) => { const u = new URL(url, location.href); if (u.href.split('#')[0] === location.href.split('#')[0]) { if (u.hash !== location.hash) history.replaceState(null, '', u.href); location.reload(); } else location.href = u.href; };
    if (php === 'open') { // an empty page that waits for its content
      setTimeout(() => { if (document.body && !document.body.firstChild) document.body.textContent = 'Starting...'; }, 900);
      ask({ method: 'GET', url: location.href, referrer: document.referrer }).then((a) => { if (a.go) { location.replace(a.go); return; } if (a.stay) { history.back(); return; } document.open(); document.write(a.html); document.close(); }); return;
    }
    const bytes = async (body) => { const r = new Response(body); return { kind: r.headers.get('content-type') || '', body: await r.arrayBuffer() }; };
    const send = (form, by) => {
      const at = (n) => (by && by.getAttribute('form' + n)) || form.getAttribute(n); if ((at('method') || 'get').toLowerCase() !== 'post') return false; const url = new URL(at('action') || location.href, location.href); if (url.origin !== location.origin) return false;
      const data = new FormData(form); if (by && by.name) data.append(by.name, by.value); const crlf = (s) => s.replace(/\r?\n/g, '\r\n'); let body;
      if ((at('enctype') || '').toLowerCase() === 'multipart/form-data') { body = new FormData(); for (const [k, v] of data) if (typeof v === 'string') body.append(k, crlf(v)); else body.append(k, v, v.name); } else body = new URLSearchParams([...data].map(([k, v]) => [k, typeof v === 'string' ? crlf(v) : v.name]));
      bytes(body).then((b) => ask({ method: 'POST', url: url.href, ...b })).then((a) => { if (a.go) go(a.go); }); return true;
    };
    addEventListener('submit', (e) => { if (!e.defaultPrevented && send(e.target, e.submitter)) e.preventDefault(); });
    const plain = HTMLFormElement.prototype.submit; HTMLFormElement.prototype.submit = function () { if (!send(this)) plain.call(this); };
    const ours = (url, method) => url.origin === location.origin && (php === 'all' ? !url.pathname.startsWith('/__') : /\.php($|\/)/i.test(url.pathname) || url.pathname.endsWith('/') || !/^(get|head)$/i.test(method));
    const real = window.fetch.bind(window); window.fetch = async (input, init) => {
      const q = new Request(input, init); const url = new URL(q.url); if (!ours(url, q.method)) return real(input, init); const body = /^(GET|HEAD)$/.test(q.method) ? null : await q.arrayBuffer(); const headers = Object.fromEntries(q.headers);
      const a = await ask({ ajax: 'fetch', method: q.method, url: url.href, body, kind: headers['content-type'] || '', headers }); if (a.go) return real(a.go); return new Response([204, 205, 304].includes(a.status) ? null : a.body, { status: a.status, headers: a.headers });
    };
    const X = XMLHttpRequest.prototype; const xOpen = X.open; const xSend = X.send; const xHead = X.setRequestHeader; const mark = new WeakMap();
    X.open = function (method, url, async = true, ...rest) { const u = new URL(url, location.href); if (async !== false && ours(u, method)) mark.set(this, { method: method.toUpperCase(), url: u.href, headers: {} }); else mark.delete(this); return xOpen.call(this, method, url, async, ...rest); };
    X.setRequestHeader = function (k, v) { const m = mark.get(this); if (m) m.headers[k] = v; return xHead.call(this, k, v); };
    X.send = function (body) {
      const m = mark.get(this); if (!m) { xSend.call(this, body); return; } mark.delete(this); const kind = this.responseType; const late = this.timeout;
      const b = body === undefined || body === null || m.method === 'GET' ? Promise.resolve({ kind: '', body: null }) : bytes(body); const own = Object.entries(m.headers).find(([k]) => /^content-type$/i.test(k));
      b.then((x) => ask({ ajax: 'xhr', method: m.method, url: m.url, body: x.body, kind: own ? own[1] : x.kind, headers: m.headers })).then((a) => { // the answer waits in a file, so all events of the request are real
        xOpen.call(this, 'GET', a.go || a.file || '/__out/none', true); this.responseType = kind; this.timeout = late; if (a.status && a.status !== 200) for (const [k, v] of [['status', a.status], ['statusText', String(a.status)]]) Object.defineProperty(this, k, { configurable: true, get: () => (this.readyState < 2 ? 0 : v) }); xSend.call(this);
      });
    };
  }
  if (me.net) { // every request, for the network list of the tools
    let n = 0; const head = (h) => { try { return [...h].slice(0, 30); } catch { return []; } }; const isText = (k) => /json|text|xml|javascript|urlencoded/i.test(k || ''); const cut = (s) => (typeof s === 'string' ? s.slice(0, 20000) : s ? `[${s.constructor ? s.constructor.name : 'data'}]` : '');
    const before = window.fetch.bind(window); window.fetch = async (input, init) => {
      const id = `n${++n}`; const t = performance.now(); let q; try { q = new Request(input, init); } catch { return before(input, init); } post({ type: 'net', id, method: q.method, url: q.url, sent: cut(init && init.body), at: Date.now() });
      try { const r = await before(input, init); const kind = r.headers.get('content-type') || ''; const c = isText(kind) ? r.clone() : null; const ms = Math.round(performance.now() - t); post({ type: 'net', id, status: r.status, ms, kind, headers: head(r.headers) }); if (c) c.text().then((s) => post({ type: 'net', id, body: s.slice(0, 20000), size: s.length }), () => {}); return r; } catch (e) { post({ type: 'net', id, status: 0, ms: Math.round(performance.now() - t), error: e.message }); throw e; }
    };
    const O = XMLHttpRequest.prototype; const open0 = O.open; const send0 = O.send; const info = new WeakMap(); O.open = function (m, u, ...r) { info.set(this, { method: String(m).toUpperCase(), url: new URL(u, location.href).href }); return open0.call(this, m, u, ...r); };
    O.send = function (b) { const i = info.get(this); if (i && !i.id) { i.id = `x${++n}`; const t = performance.now(); post({ type: 'net', id: i.id, method: i.method, url: i.url, sent: cut(b), at: Date.now() }); this.addEventListener('loadend', () => { let s = ''; try { s = this.responseType === '' || this.responseType === 'text' ? this.responseText : this.responseType === 'json' ? JSON.stringify(this.response, null, 1) : ''; } catch { /* no text */ } post({ type: 'net', id: i.id, status: this.status, ms: Math.round(performance.now() - t), kind: this.getResponseHeader('content-type') || '', headers: (this.getAllResponseHeaders() || '').trim().split(/\r?\n/).filter(Boolean).map((l) => l.split(/:\s*(.*)/).slice(0, 2)), body: s.slice(0, 20000), size: s.length, error: this.status ? undefined : 'The request failed' }); }); } return send0.call(this, b); };
  }
  const wrap = (kind, level) => { const old = console[kind].bind(console); console[kind] = (...a) => { if (window.__ctSteps) window.__ctSteps.print(a.map((x) => show(x)).join(' ') + '\n'); post({ type: 'log', level, text: a.map((x) => show(x)).join(' ') }); old(...a); }; };
  wrap('log', 'out'); wrap('info', 'out'); wrap('debug', 'out'); wrap('warn', 'warn'); wrap('error', 'err');
  console.table = (d) => console.log(d); console.clear = () => post({ type: 'clear' });
  const file = (u) => { try { return decodeURIComponent(new URL(u).pathname.slice(1)) || 'index.html'; } catch { return ''; } };
  addEventListener('error', (e) => {
    if (e.target && e.target !== window && (e.target.src || e.target.href)) {
      post({ type: 'error', error: { type: 'MissingFile', msg: file(e.target.src || e.target.href), text: `Could not load ${file(e.target.src || e.target.href)}`, line: null, file: null } });
      return;
    }
    if (e.error && e.error.name === 'StepLimit') return; post({ type: 'error', error: { type: (e.error && e.error.name) || 'Error', msg: (e.error && e.error.message) || e.message, text: e.message, line: e.lineno || null, file: file(e.filename) } });
  }, true);
  addEventListener('unhandledrejection', (e) => (e.reason && e.reason.name === 'StepLimit') || post({ type: 'error', error: { type: (e.reason && e.reason.name) || 'Error', msg: String((e.reason && e.reason.message) || e.reason), text: 'Uncaught (in promise) ' + show(e.reason), line: null, file: null } }));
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
