// Talks to TakhtiActivity.java. Every call carries the pass that Android gives
// only to this page, so code in a web preview cannot use the bridge.
let nextId = 1;
const waiting = new Map();
const hooks = { back: () => false, flush: () => {}, visit: () => {} };
let started;
const ready = new Promise((r) => { started = r; });

window.__ct = {
  reply(id, ok, value) {
    const w = waiting.get(id);
    if (!w) return;
    waiting.delete(id);
    if (ok) w.resolve(value); else w.reject(new Error(value || 'Something went wrong'));
  },
  back: () => { try { return !!hooks.back(); } catch { return false; } },
  flush: () => { try { hooks.flush(); } catch { /* closing */ } },
  /** The browser of the phone asks for a page of a PHP or Go site. */
  visit: (m) => { hooks.visit(m); },
};
let pass = '';
window.__ctStart = () => {
  if (pass || !window.__ctPass) return;
  pass = window.__ctPass;
  delete window.__ctPass;
  started();
};
window.__ctStart();

export async function call(method, args = {}) {
  await ready;
  return new Promise((resolve, reject) => {
    const id = nextId++;
    waiting.set(id, { resolve, reject });
    window.CTNative.post(pass, id, method, JSON.stringify(args));
  });
}
export const onBack = (f) => { hooks.back = f; };
export const onFlush = (f) => { hooks.flush = f; };
export const onVisit = (f) => { hooks.visit = f; };

export const fs = {
  list: (path) => call('fs.list', { path }),
  read: (path) => call('fs.read', { path }),
  readB64: (path) => call('fs.read', { path, enc: 'base64' }),
  write: (path, data) => call('fs.write', { path, data }),
  writeB64: (path, data) => call('fs.write', { path, data, enc: 'base64' }),
  exists: (path) => call('fs.exists', { path }),
  mkdir: (path) => call('fs.mkdir', { path }),
  remove: (path) => call('fs.delete', { path }),
  move: (from, to) => call('fs.move', { from, to }),
  copy: (from, to) => call('fs.copy', { from, to }),
};
export async function http(url, { method = 'GET', headers = {}, json, binary } = {}) {
  const r = await call('http', { url, method, headers: json === undefined ? headers : { 'Content-Type': 'application/json', ...headers }, body: json === undefined ? null : JSON.stringify(json), binary: !!binary });
  if (!binary || r.status >= 400) { try { r.data = r.body ? JSON.parse(r.body) : null; } catch { r.data = null; } }
  return r;
}

export function toB64(bytes) {
  let s = '';
  for (let i = 0; i < bytes.length; i += 0x8000) s += String.fromCharCode.apply(null, bytes.subarray(i, i + 0x8000));
  return btoa(s);
}
export function fromB64(b64) {
  const s = atob(b64.replace(/\s/g, ''));
  const out = new Uint8Array(s.length);
  for (let i = 0; i < s.length; i++) out[i] = s.charCodeAt(i);
  return out;
}
export const textToB64 = (t) => toB64(new TextEncoder().encode(t));
export const b64ToText = (b) => new TextDecoder().decode(fromB64(b));
const safeName = (n) => n.replace(/[^\p{L}\p{M}\p{N}._ -]+/gu, '_').trim() || 'file';
export const saveFile = (name, mime, b64) => call('file.save', { name: safeName(name), mime, data: b64 });
export const shareFile = (name, mime, b64) => call('file.share', { name: safeName(name), mime, data: b64 });
export const pickFile = () => call('file.pick');
export const openUrl = (url) => call('app.openUrl', { url });
export const copyText = (text) => call('clip.set', { text });
export const printHtml = (name, html, margin = 0) => call('print', { name: safeName(name), html, margin });
