// The web servers behind the preview: PHP pages, and programs in Go that listen on a port.
// For PHP this file is the server itself. The page asks (see preview-hook.js), PHP answers:
// links, forms, uploads, redirects, cookies and sessions work as on a real server, without internet.
import { engines } from './engine.js';
import { fs, saveFile, toB64 } from './lib/bridge.js';
import { t } from './lib/i18n.js';
import { prepareHtml } from './preview.js';
import { recordPage } from './phplog.js';

export const isPhp = (f) => /\.php$/i.test(f);
export const hasPhp = (names) => [...names].some(isPhp);
const esc = (s) => s.replace(/[&<>]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]));
const simple = (title, text) => `<!DOCTYPE html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${esc(title)}</title></head><body style="font:1rem system-ui,sans-serif;padding:1.5rem"><h1 style="font-size:1.25rem">${esc(title)}</h1><p>${esc(text)}</p></body></html>`;
const EXT = { 'application/json': 'json', 'text/html': 'html', 'text/xml': 'xml', 'application/xml': 'xml', 'text/css': 'css', 'text/javascript': 'js', 'application/javascript': 'js', 'image/svg+xml': 'svg', 'image/png': 'png' };

let served = null; // the site whose files PHP has at the moment
export class PhpSite {
  /** files(): the project as [{ path, text or bytes }]. saved(list): files that PHP wrote. note(error): for the console. */
  constructor({ pid, files, saved, note }) { Object.assign(this, { pid, files, saved, note }); this.jar = new Map(); this.held = null; this.line = Promise.resolve(); this.loaded = null; this.out = 0; this.names = new Set(); this.at = ''; this.sessions = []; }
  async load() {
    let all = await this.files(); this.marks = null; if (this.hooks && this.hooks.stamp) { const { markPhp } = await import('./see/phptrace.js'); const m = markPhp(all.filter((f) => isPhp(f.path) && f.text !== undefined).map((f) => [f.path, f.text])); this.marks = m.names; all = all.map((f) => (m.files.has(f.path) ? { path: f.path, text: m.files.get(f.path) } : f)); } // the page then knows which line made each part
    this.names = new Set(all.map((f) => f.path));
    const r = await engines.php.run({ job: 'site', files: all, tmp: this.sessions }); if (r && r.stopped) throw new Error(t('PHP was stopped.')); this.loaded = engines.php.w; served = this;
  }
  /** What an address means: a PHP file, a ready file, a folder or nothing. */
  find(pathname) {
    let p; try { p = decodeURIComponent(pathname).replace(/^\/+/, ''); } catch { return null; }
    if (p === '' || p.endsWith('/')) { for (const n of ['index.php', 'index.html']) if (this.names.has(p + n)) return isPhp(n) ? { script: p + n } : { ready: p + n }; }
    if (this.names.has(p)) return isPhp(p) ? { script: p } : { ready: p };
    const m = /^(.*?\.php)(\/.*)$/i.exec(p); if (m && this.names.has(m[1])) return { script: m[1], info: m[2] };
    if ([...this.names].some((n) => n.startsWith(p + '/'))) return { folder: true }; return null;
  }
  /** A request from the browser of the phone (see/chrome.js). It gets the answer as a real server gives it: redirects, cookies and files are the browser's work. */
  visit(m) {
    const r = this.line.then(async () => {
      if (this.files && (served !== this || !this.loaded || engines.php.w !== this.loaded)) await this.load(); const url = new URL(m.url); const hit = this.find(url.pathname); if (!hit || !hit.script) return { status: 404, headers: [['Content-Type', 'text/html; charset=utf-8']], body: new TextEncoder().encode(simple(t('Not found'), t('"{name}" is not in this project. Check the file name and folder.', { name: url.pathname.slice(1) }))) };
      const headers = Object.fromEntries(m.headers.map(([k, v]) => [k.toLowerCase(), v])); return this.php(hit, url, m.method, m.body.byteLength ? m.body : null, headers['content-type'] || '', { real: true, headers, referrer: headers.referer, own: headers.cookie || '' });
    }); this.line = r.catch(() => {}); return r;
  }
  /** Requests are answered one after the other. */
  answer(m) { const r = this.line.then(async () => { if (served !== this || !this.loaded || engines.php.w !== this.loaded) await this.load(); if (!m.ajax) this.at = m.url; return this.serve(m); }).catch((e) => ({ html: simple(t('The page could not be made'), e.message), status: 500, body: null })); this.line = r.then(() => {}); return r; }
  async serve(m) {
    if (!m.ajax && m.method === 'GET' && this.held && this.held.url === m.url.split('#')[0]) { const r = this.held.reply; this.held = null; return r; } this.held = null;
    let url = new URL(m.url); let { method, body, kind: type } = m; const cookies = [];
    for (let hop = 0; hop < 12; hop++) {
      const hit = this.find(url.pathname); if (!hit) return this.plain(m, 404, simple(t('Not found'), t('"{name}" is not in this project. Check the file name and folder.', { name: decodeURIComponent(url.pathname.slice(1)) })));
      if (hit.folder) return { go: url.pathname + '/' + url.search };
      if (hit.ready) return { go: new URL('/' + hit.ready + url.search, url).href, cookies };
      const r = await this.php(hit, url, method, body, type, m); if (r.stopped) return this.plain(m, 500, simple(t('Stopped.'), r.stopped === 'timeout' ? t('The page did not finish in 30 seconds. A loop may never end.') : r.stopped === 'gone' ? t('The program is not running. Tap Run to start it again.') : t('PHP was stopped.')));
      const head = (n) => { const h = r.headers.find(([k]) => k.toLowerCase() === n); return h ? h[1] : null; }; for (const [k, v] of r.headers) if (k.toLowerCase() === 'set-cookie') { this.keep(v); if (!/;\s*httponly/i.test(v)) cookies.push(v); }
      const to = head('location');
      if (to && (r.status >= 300 && r.status < 400 || r.status === 201)) { const next = new URL(to, url); if (!m.ajax || next.origin !== url.origin) return { go: next.href, cookies }; url = next; if (r.status !== 307 && r.status !== 308) { method = 'GET'; body = null; type = ''; } continue; }
      return this.reply(m, url, r, head, hit.script, cookies);
    }
    return this.plain(m, 508, simple(t('Too many redirects'), t('The pages send the visitor in a circle.')));
  }
  plain(m, status, html) { return m.ajax ? { status, headers: [['Content-Type', 'text/html; charset=UTF-8']], body: new TextEncoder().encode(html).buffer } : { html, status }; }
  dress(html, file, place) { return prepareHtml(html, file, [], true, place ? { ...this.hooks, place } : this.hooks); }
  async php({ script, info = '' }, url, method, body, type, m) {
    const env = {
      GATEWAY_INTERFACE: 'CGI/1.1', SERVER_SOFTWARE: 'CodeTakhti', SERVER_PROTOCOL: 'HTTP/1.1', SERVER_NAME: url.hostname, SERVER_PORT: '443', HTTPS: 'on', REQUEST_SCHEME: 'https', HTTP_HOST: url.host, SERVER_ADDR: '127.0.0.1', REMOTE_ADDR: '127.0.0.1', REMOTE_PORT: '50000', DOCUMENT_ROOT: '/project',
      REQUEST_METHOD: method, REQUEST_URI: url.pathname + url.search, QUERY_STRING: url.search.slice(1), SCRIPT_NAME: '/' + script, SCRIPT_FILENAME: '/project/' + script, PHP_SELF: '/' + script + info, HTTP_USER_AGENT: navigator.userAgent, HTTP_ACCEPT_LANGUAGE: navigator.language, HTTP_ACCEPT: m.ajax ? '*/*' : 'text/html,*/*;q=0.8',
    };
    if (info) env.PATH_INFO = info; if (m.referrer) env.HTTP_REFERER = m.referrer; const c = m.real ? m.own : this.cookies(m.cookie); if (c) env.HTTP_COOKIE = c; if (m.real) { delete env.HTTPS; env.SERVER_PORT = url.port || '80'; env.REQUEST_SCHEME = 'http'; }
    for (const [k, v] of Object.entries(m.headers || {})) if (/^[\w-]+$/.test(k) && !/^(cookie|host|content-length|content-type)$/i.test(k)) env['HTTP_' + k.toUpperCase().replace(/-/g, '_')] = v;
    if (body && body.byteLength) { env.CONTENT_LENGTH = body.byteLength; if (type) env.CONTENT_TYPE = type; }
    const began = performance.now(); const r = await engines.php.run({ job: 'page', script, env, body }, {}, this.limit || 30000); if (r.stopped) return r; this.sessions = r.sessions; if (this.marks) { const { unmarkBytes } = await import('./see/phptrace.js'); if (m.ajax || m.real || !/html/i.test((r.headers.find(([k]) => /^content-type$/i.test(k)) || ['', 'text/html'])[1])) r.body = unmarkBytes(r.body); }
    this.log = this.log || []; this.log.unshift(recordPage({ script, env, body, r, ms: performance.now() - began, ajax: !!m.ajax })); this.log.length = Math.min(this.log.length, 40); if (this.onLog) this.onLog();
    if (r.error) this.note(r.error); for (const w of r.warnings) this.note({ ...w, text: `${w.type}: ${w.msg}`, soft: true }); if (r.files && r.files.length) { for (const f of r.files) if (f.gone) this.names.delete(f.path); else this.names.add(f.path); await this.saved(r.files); } return r;
  }
  async reply(m, url, r, head, script, cookies) {
    const full = head('content-type') || 'text/html; charset=UTF-8'; const kind = full.split(';')[0].trim().toLowerCase(); let out;
    if (m.ajax) {
      out = { status: r.status, headers: r.headers.filter(([k]) => !/^(set-cookie|content-length)$/i.test(k)), body: r.body.buffer, cookies };
      if (m.ajax === 'xhr') { const file = `__out/${++this.out}.${EXT[kind] || 'txt'}`; await fs.writeB64(`preview/${this.pid}/${file}`, toB64(r.body)); out = { ...out, body: null, file: '/' + file }; } return out;
    }
    const disposition = head('content-disposition') || '';
    if (/attachment/i.test(disposition) || !/^(text\/|application\/(json|xml|javascript)|image\/)/.test(kind)) { const name = (/filename\*?=(?:UTF-8'')?"?([^";]+)/i.exec(disposition) || [])[1] || script.replace(/^.*\//, '').replace(/\.php$/i, ''); saveFile(name, kind, toB64(r.body)).catch(() => {}); return { stay: true, cookies }; }
    const text = () => new TextDecoder(/charset=([\w-]+)/i.test(full) ? /charset=([\w-]+)/i.exec(full)[1] : 'utf-8').decode(r.body);
    if (kind === 'text/html') { const again = head('refresh'); const lead = again ? `<meta http-equiv="refresh" content="${again.replace(/"/g, '&quot;')}">` : ''; if (this.marks) { const { unmark } = await import('./see/phptrace.js'); const u = unmark(lead + (await this.withParts(text(), url, m)), this.marks); out = this.dress(u.html, script, u.at); } else out = this.dress(lead + (await this.withParts(text(), url, m)), script); } else if (/^image\//.test(kind)) out = this.dress(`<img src="data:${kind};base64,${toB64(r.body)}">`, script); else out = this.dress(`<pre style="white-space:pre-wrap;overflow-wrap:anywhere">${esc(text())}</pre>`, script);
    const reply = { html: out, status: r.status, cookies }; if (m.method === 'GET') return reply; this.held = { url: url.href.split('#')[0], reply }; return { go: url.href, cookies }; // a new, clean page asks for it
  }
  /** Which addresses in a page need the program. */
  get made() { return /<(?:img|script|link|source|audio|video)\b[^>]*?\s(?:src|href)\s*=\s*(["'])([^"']*?\.php(?:[?#][^"']*)?)\1/gi; }
  /** Pictures, styles and scripts that PHP makes are fetched before the page is shown. */
  async withParts(html, base, m) {
    const spots = []; for (const x of html.matchAll(this.made)) { try { const u = new URL(x[2].replace(/&amp;/g, '&'), base); if (u.origin === base.origin && !(this.has && this.has(decodeURIComponent(u.pathname.slice(1))))) spots.push([x.index + x[0].length - 1 - x[2].length, x[2], u.href]); } catch { /* not an address */ } }
    let out = html; const made = new Map(); for (const [, , href] of spots.slice(0, 40)) if (!made.has(href)) { const r = await this.serve({ ajax: 'xhr', method: 'GET', url: href, referrer: base.href, cookie: m.cookie }); made.set(href, r.go || r.file); }
    for (const [at, old, href] of spots.reverse()) if (made.get(href)) out = out.slice(0, at) + made.get(href) + out.slice(at + old.length); return out;
  }
  // ---- cookies ----
  keep(line) {
    const [pair, ...rest] = line.split(';'); const eq = pair.indexOf('='); if (eq < 1) return; const name = pair.slice(0, eq).trim(); const o = Object.fromEntries(rest.map((x) => { const i = x.indexOf('='); return i < 0 ? [x.trim().toLowerCase(), true] : [x.slice(0, i).trim().toLowerCase(), x.slice(i + 1).trim()]; }));
    const until = o['max-age'] !== undefined ? Date.now() + o['max-age'] * 1000 : o.expires ? Date.parse(o.expires) : Infinity; if (until <= Date.now()) this.jar.delete(name); else this.jar.set(name, { value: pair.slice(eq + 1).trim(), until, hidden: !!o.httponly });
  }
  /** seen: document.cookie, or null if the page cannot keep cookies. Scripts may have changed them. */
  cookies(seen) {
    const all = new Map(); for (const [n, c] of this.jar) if (c.until > Date.now() && (c.hidden || seen === null || seen === undefined)) all.set(n, c.value);
    if (seen) for (const p of seen.split('; ')) { const i = p.indexOf('='); if (i > 0) all.set(p.slice(0, i), p.slice(i + 1)); } return [...all].map(([n, v]) => `${n}=${v}`).join('; ');
  }
}

const b64 = (bytes) => toB64(bytes); const latin = new TextDecoder('latin1');
/** Splits an HTTP answer into its parts. */
export function readAnswer(b) {
  let end = -1; for (let i = 0; i + 3 < b.length; i++) if (b[i] === 13 && b[i + 1] === 10 && b[i + 2] === 13 && b[i + 3] === 10) { end = i; break; }
  if (end < 0) return null; const [first, ...lines] = latin.decode(b.subarray(0, end)).split('\r\n'); const status = +(/^HTTP\/\d\.\d (\d{3})/.exec(first) || [])[1] || 502; const headers = lines.map((l) => [l.slice(0, l.indexOf(':')).trim(), l.slice(l.indexOf(':') + 1).trim()]).filter(([k]) => /^[\w-]+$/.test(k)); let body = b.slice(end + 4);
  if (headers.some(([k, v]) => /^transfer-encoding$/i.test(k) && /chunked/i.test(v))) { const parts = []; let at = 0; for (;;) { let e = at; while (e < body.length && body[e] !== 10) e++; const n = parseInt(latin.decode(body.subarray(at, e)), 16); if (!n) break; parts.push(body.subarray(e + 1, e + 1 + n)); at = e + 1 + n + 2; } const all = new Uint8Array(parts.reduce((n, p) => n + p.length, 0)); let to = 0; for (const p of parts) { all.set(p, to); to += p.length; } body = all; }
  return { status, headers: headers.filter(([k]) => !/^(transfer-encoding|connection|content-length)$/i.test(k)), body };
}
/** A program that is its own web server, such as http.ListenAndServe in Go. It gets every address of the site. */
export class GoSite extends PhpSite {
  /** has(path): is it a ready file of the project? moved(url): another page is shown. */
  constructor({ pid, engine, has, moved }) { super({ pid, files: null, saved: null, note: () => {} }); this.engine = engine; this.has = has; this.moved = moved || (() => {}); }
  dress(html, file) { return prepareHtml(html, file, [], 'all'); }
  get made() { return /<(?:img|script|link|source|audio|video)\b[^>]*?\s(?:src|href)\s*=\s*(["'])(?!data:|blob:|#|\/?__)([^"']+)\1/gi; }
  answer(m) { const r = this.line.then(() => { if (!m.ajax) { this.moved(m.url); if (m.method === 'GET') this.at = m.url; } return this.serve(m); }).catch((e) => ({ html: simple(t('The page could not be made'), e.message), status: 500, body: null })); this.line = r.then(() => {}); return r; }
  find() { return { script: 'page' }; }
  async php(_, url, method, body, type, m) {
    const head = { Host: url.host, 'User-Agent': navigator.userAgent, Accept: m.ajax ? '*/*' : 'text/html,*/*;q=0.8', 'Accept-Language': navigator.language, Connection: 'close' }; if (m.referrer) head.Referer = m.referrer; const c = m.real ? m.own : this.cookies(m.cookie); if (c) head.Cookie = c;
    for (const [k, v] of Object.entries(m.headers || {})) if (/^[\w-]+$/.test(k) && !/^(cookie|host|content-length|content-type|connection|user-agent)$/i.test(k)) { const same = Object.keys(head).find((x) => x.toLowerCase() === k.toLowerCase()); head[same || k] = v; }
    const size = body ? body.byteLength : 0; if (size || !/^(GET|HEAD)$/.test(method)) head['Content-Length'] = size; if (size && type) head['Content-Type'] = type; const text = `${method} ${url.pathname}${url.search} HTTP/1.1\r\n${Object.entries(head).map(([k, v]) => `${k}: ${String(v).replace(/[\r\n]/g, ' ')}\r\n`).join('')}\r\n`; const top = new TextEncoder().encode(text); const all = new Uint8Array(top.length + size); all.set(top); if (size) all.set(new Uint8Array(body), top.length);
    const r = await this.engine.visit(b64(all)); if (r === 'timeout') return { stopped: 'timeout' }; if (r === null) return { stopped: 'gone' }; const a = readAnswer(r); if (!a) return { status: 502, headers: [['Content-Type', 'text/plain; charset=utf-8']], body: new TextEncoder().encode(t('The program closed the connection without an answer.')) }; return a;
  }
}
