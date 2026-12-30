// The system calls of Go programs that the shared host does not have: waiting for several things
// at once, time zones, and a socket on which the preview's requests arrive.
import { Fd, OpenFile, wasi as W } from '@bjorn3/browser_wasi_shim';
import { Directory, File, tree } from '../files.js';
import { zoneFile } from './zone.js';

const AGAIN = 6; const SOCKET = 6; const NONBLOCK = 4; const enc = new TextEncoder();
const stat = (type) => { const s = new W.Fdstat(type, NONBLOCK); s.fs_rights_base = s.fs_rights_inherited = 0x1fffffffn; return { ret: 0, fdstat: s }; };
class Listener extends Fd { constructor() { super(); this.queue = []; } fd_prestat_get() { return { ret: W.ERRNO_BADF, prestat: null }; } fd_fdstat_get() { return stat(SOCKET); } fd_fdstat_set_flags() { return 0; } get ready() { return this.queue.length > 0; } }
class Conn extends Fd {
  constructor({ id, bytes }, send) { super(); Object.assign(this, { id, rest: bytes, send, sent: [], over: false }); }
  fd_fdstat_get() { return stat(SOCKET); } fd_fdstat_set_flags() { return 0; } get ready() { return true; }
  fd_read(n) { const data = this.rest.slice(0, n); this.rest = this.rest.slice(n); return { ret: 0, data }; }
  fd_write(data) { this.sent.push(data.slice()); return { ret: 0, nwritten: data.length }; }
  fd_close() { this.end(); return 0; }
  end() { if (this.over) return; this.over = true; const all = new Uint8Array(this.sent.reduce((n, b) => n + b.length, 0)); let at = 0; for (const b of this.sent) { all.set(b, at); at += b.length; } this.send({ id: this.id, bytes: all }); }
}
/**
 * w: the program's system, memory(): its memory, flush(): shows the output so far.
 * wait(ms): sleeps, and gives the next request of the preview if one comes. reply(answer): to the preview.
 * saved(files): a server never ends by itself, so its files are handed over whenever it has nothing to do.
 */
export function goSystem(w, { memory, flush, changes, wait, reply, saved, server, usr, told }) {
  const sys = w.wasiImport; if (told) { const write = sys.fd_write; const dec = new TextDecoder(); let printed = 0; sys.fd_write = (fd, p, n, count) => { if (fd !== 99 && fd !== 1) return write(fd, p, n, count); const v = new DataView(memory()); let all = 0; for (let i = 0; i < n; i++) { const at = v.getUint32(p + 8 * i, true); const len = v.getUint32(p + 8 * i + 4, true); all += len; const b = new Uint8Array(memory(), at, len); if (fd === 99) told(new TextDecoder().decode(b.slice()), printed); else printed += dec.decode(b.slice(), { stream: true }).length; } if (fd === 1) return write(fd, p, n, count); v.setUint32(count, all, true); return 0; }; }
  const fds = w.fds; const listener = server ? new Listener() : null; if (server) fds[4] = listener; let looked = 0; let touched = false;
  if (server) for (const n of ['path_open', 'path_unlink_file', 'path_remove_directory', 'path_rename', 'fd_write', 'fd_pwrite', 'fd_filestat_set_size']) { const f = sys[n]; sys[n] = (...x) => { if (n[0] === 'p' ? n !== 'path_open' || x[4] & 9 : fds[x[0]] instanceof OpenFile) touched = true; return f(...x); }; }
  const keep = () => { touched = false; const list = changes(); if (list.length) saved(list); };
  const take = (ms) => { if (touched && ms > 0) keep(); const r = wait(ms); looked = performance.now(); if (r && listener) listener.queue.push(r); };
  sys.sock_accept = (fd, flags, p) => { const l = fds[fd]; if (!(l instanceof Listener)) return W.ERRNO_BADF; if (!l.queue.length) return AGAIN; fds.push(new Conn(l.queue.shift(), reply)); new DataView(memory()).setUint32(p, fds.length - 1, true); return 0; };
  sys.sock_shutdown = (fd) => { if (fds[fd] instanceof Conn) fds[fd].end(); return 0; }; sys.sock_recv = sys.sock_send = () => W.ERRNO_NOTSUP; const flags = sys.fd_fdstat_set_flags; sys.fd_fdstat_set_flags = (fd, f) => (fds[fd] instanceof Listener || fds[fd] instanceof Conn ? 0 : flags(fd, f));
  sys.poll_oneoff = (subs, events, n, count) => {
    flush(); let until = Infinity; let clock = -1; const now = performance.now(); const fdsIn = []; const v = new DataView(memory());
    for (let i = 0; i < n; i++) { const p = subs + 48 * i; const tag = v.getUint8(p + 8); if (tag === 0) { const t = Number(v.getBigUint64(p + 24, true)) / 1e6; const abs = v.getUint16(p + 40, true) & 1; const end = abs ? (v.getUint32(p + 16, true) === 0 ? t - Date.now() + now : t) : now + t; if (end < until) { until = end; clock = i; } } else fdsIn.push([i, tag, v.getUint32(p + 16, true)]); }
    const ready = () => fdsIn.filter(([, tag, fd]) => tag === 2 || !fds[fd] || fds[fd].ready !== false); let hits = ready(); const listens = listener && fdsIn.some(([, , fd]) => fds[fd] === listener);
    if (!hits.length && listens && until <= now && now - looked > 25) { take(0); hits = ready(); }
    while (!hits.length) { const left = until - performance.now(); if (left <= 0) break; if (left > 4) take(Math.min(15000, Math.floor(left - 1))); hits = ready(); }
    const d = new DataView(memory()); const out = hits.map(([i, tag]) => [i, tag]); if (!out.length && clock >= 0) out.push([clock, 0]); out.forEach(([i, tag], k) => { const e = events + 32 * k; d.setBigUint64(e, d.getBigUint64(subs + 48 * i, true), true); d.setUint16(e + 8, 0, true); d.setUint8(e + 10, tag); d.setBigUint64(e + 16, 1n, true); d.setUint16(e + 24, 0, true); }); d.setUint32(count, out.length, true); return 0;
  };
  // Zone files appear when a program asks for them.
  const read = (p, n) => new TextDecoder().decode(new Uint8Array(memory(), p, n).slice()); const open = sys.path_open; sys.path_open = (fd, look, p, n, ...more) => { const m = /^\/?usr\/share\/zoneinfo\/([\w+\-/]+)$/.exec(read(p, n)); if (m && !usr.has(m[1])) { const b = zoneFile(m[1]); if (b) { usr.set(m[1], b); const d = fds[3].dir; if (!d.contents.has('usr')) d.contents.set('usr', new Directory(new Map())); tree([{ path: 'share/zoneinfo/' + m[1], bytes: b }], d.contents.get('usr').contents); } } return open(fd, look, p, n, ...more); };
}
export { File, enc };
