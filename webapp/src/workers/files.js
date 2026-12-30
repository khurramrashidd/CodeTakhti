// The small computer that compiled programs see: files in memory, a clock and random numbers.
// It builds on browser_wasi_shim and corrects what the package leaves out or gets wrong:
// file times (written to the wrong places), appending, slow growth of files, and closing.
import { WASI, File, Directory, OpenFile, OpenDirectory, PreopenDirectory, wasi as W } from '@bjorn3/browser_wasi_shim';

const now = () => BigInt(Date.now()) * 1000000n;
W.Filestat.prototype.write_bytes = function (v, p) {
  v.setBigUint64(p, this.dev, true); v.setBigUint64(p + 8, this.ino, true); v.setUint8(p + 16, this.filetype); v.setBigUint64(p + 24, this.nlink || 1n, true);
  v.setBigUint64(p + 32, this.size, true); v.setBigUint64(p + 40, this.atim, true); v.setBigUint64(p + 48, this.mtim, true); v.setBigUint64(p + 56, this.ctim, true);
};
for (const K of [File, Directory]) { const stat = K.prototype.stat; K.prototype.stat = function () { const s = stat.call(this); this.mtime ??= now(); s.mtim = s.ctim = this.mtime; s.atim = this.atime ?? this.mtime; return s; }; }
const open = File.prototype.path_open;
File.prototype.path_open = function (o, rights, flags) { const r = open.call(this, o, rights, flags); if (r.fd_obj) { r.fd_obj.reads = !!(rights & BigInt(W.RIGHTS_FD_READ)); r.fd_obj.writes = !!(rights & BigInt(W.RIGHTS_FD_WRITE)); if (flags & W.FDFLAGS_APPEND) { r.fd_obj.append = true; r.fd_obj.file_pos = 0n; } if (o & W.OFLAGS_TRUNC) this.mtime = now(); } return r; };
/** Writes at a place. The room behind the file grows in steps, so many small writes stay quick. */
function put(file, data, at) {
  const end = at + data.byteLength; file.mtime = now();
  if (end > file.data.byteLength) {
    if (!(file.room && file.data.buffer === file.room.buffer && file.room.byteLength >= end)) { const room = new Uint8Array(Math.max(end, 256, Math.min(file.data.byteLength * 2, file.data.byteLength + 8e6))); room.set(file.data); file.room = room; }
    file.data = file.room.subarray(0, end);
  }
  file.data.set(data, at); return data.byteLength;
}
const read = OpenFile.prototype.fd_read; OpenFile.prototype.fd_read = function (n) { return this.reads === false ? { ret: W.ERRNO_BADF, data: new Uint8Array() } : read.call(this, n); };
const ALL = 0x1fffffffn; const facts = (kind, flags, base, deeper) => { const s = new W.Fdstat(kind, flags); s.fs_rights_base = base; s.fs_rights_inherited = deeper; return { ret: 0, fdstat: s }; };
OpenDirectory.prototype.fd_fdstat_get = () => facts(W.FILETYPE_DIRECTORY, 0, ALL, ALL);
OpenFile.prototype.fd_fdstat_get = function () { return facts(W.FILETYPE_REGULAR_FILE, this.append ? W.FDFLAGS_APPEND : 0, ALL & ~(this.reads === false ? BigInt(W.RIGHTS_FD_READ) : 0n) & ~(this.writes === false ? BigInt(W.RIGHTS_FD_WRITE) : 0n), 0n); };
OpenDirectory.prototype.fd_read = () => ({ ret: W.ERRNO_ISDIR, data: new Uint8Array() });
OpenFile.prototype.fd_write = function (data) { if (this.file.readonly || this.writes === false) return { ret: W.ERRNO_BADF, nwritten: 0 }; if (this.append) this.file_pos = this.file.size; const n = put(this.file, data, Number(this.file_pos)); this.file_pos += BigInt(n); return { ret: 0, nwritten: n }; };
OpenFile.prototype.fd_pwrite = function (data, at) { if (this.file.readonly) return { ret: W.ERRNO_BADF, nwritten: 0 }; return { ret: 0, nwritten: put(this.file, data, Number(at)) }; };
OpenFile.prototype.fd_filestat_set_size = function (size) { if (this.file.readonly || this.writes === false) return W.ERRNO_INVAL; const d = new Uint8Array(Number(size)); d.set(this.file.data.subarray(0, d.length)); this.file.data = d; this.file.room = null; this.file.mtime = now(); return 0; };

/** A program's system calls. at: gives its memory once it runs. nap(): called before it sleeps. */
export function system({ args, env, fds, at, nap }) {
  const w = new WASI(args, env, fds, { debug: false }); const sys = w.wasiImport; const text = (p, n) => new TextDecoder().decode(new Uint8Array(at(), p, n).slice());
  const shut = sys.fd_close; sys.fd_close = (fd) => (fd < 3 ? 0 : shut(fd)); // input and output stay open
  const times = (f, a, m, how) => { if (!f) return W.ERRNO_NOENT; const t = now(); if (how & 3) f.atime = how & 2 ? t : a; if (how & 12) f.mtime = how & 8 ? t : m; return 0; };
  sys.path_filestat_set_times = (fd, _, p, n, a, m, how) => times(w.fds[fd].path_lookup(text(p, n), 1).inode_obj, a, m, how);
  sys.fd_filestat_set_times = (fd, a, m, how) => times(w.fds[fd].file || w.fds[fd].dir, a, m, how);
  const poll = sys.poll_oneoff; sys.poll_oneoff = (...x) => { nap && nap(); return poll(...x); };
  return w;
}
/** files: [{ path, text or bytes }] */
export function tree(files, root = new Map()) {
  for (const f of files) { let here = root; const parts = f.path.split('/'); const name = parts.pop(); for (const p of parts) { if (!here.has(p)) here.set(p, new Directory(new Map())); here = here.get(p).contents; } here.set(name, new File(f.bytes || new TextEncoder().encode(f.text || ''))); }
  return root;
}
export const flat = (map, base = '', out = new Map()) => { for (const [n, x] of map) { if (x instanceof Directory) flat(x.contents, base + n + '/', out); else out.set(base + n, x.data); } return out; };
const same = (a, b) => a.length === b.length && a.every((x, i) => x === b[i]);
/** Remembers the files. The answer lists those that are new, different or gone by then. */
export function watch(root) {
  const old = new Map([...flat(root)].map(([k, v]) => [k, v.slice()]));
  return () => { const changed = []; const all = flat(root); for (const path of [...old.keys()]) if (!all.has(path)) { changed.push({ path, gone: true }); old.delete(path); } for (const [path, bytes] of all) { const o = old.get(path); if (!o || !same(o, bytes)) { changed.push({ path, bytes: bytes.slice() }); old.set(path, bytes.slice()); } } return changed; };
}
export { Directory, File, PreopenDirectory };
