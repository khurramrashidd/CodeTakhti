// graphics.h from Turbo C: a small header, and the drawing itself on a picture of 640 x 480 with 16 colours.
const F = (name, args, op, pass, ret) => `static inline ${ret || 'void'} ${name}(${args.join(', ') || 'void'}) { ${ret ? 'return ' : ''}${ret === 'unsigned' ? '(unsigned)' : ''}__ct_draw(${[op, ...pass, ...Array(6 - pass.length).fill(0)].join(', ')}); }`;
const I = (...n) => n.map((x) => 'int ' + x);
export const HEADER = `/* graphics.h of CodeTakhti */
#ifndef _CT_GRAPHICS_H
#define _CT_GRAPHICS_H
#include <stdlib.h>
#include <unistd.h>
#include <conio.h>
#ifdef __cplusplus
extern "C" {
#endif
__attribute__((import_module("ct"), import_name("draw"))) int __ct_draw(int, int, int, int, int, int, int);
enum { BLACK, BLUE, GREEN, CYAN, RED, MAGENTA, BROWN, LIGHTGRAY, DARKGRAY, LIGHTBLUE, LIGHTGREEN, LIGHTCYAN, LIGHTRED, LIGHTMAGENTA, YELLOW, WHITE, BLINK = 128 };
enum { DETECT, CGA, MCGA, EGA, EGA64, EGAMONO, IBM8514, HERCMONO, ATT400, VGA, PC3270, VGALO = 0, VGAMED = 1, VGAHI = 2 };
enum { SOLID_LINE, DOTTED_LINE, CENTER_LINE, DASHED_LINE, USERBIT_LINE, NORM_WIDTH = 1, THICK_WIDTH = 3 };
enum { EMPTY_FILL, SOLID_FILL, LINE_FILL, LTSLASH_FILL, SLASH_FILL, BKSLASH_FILL, LTBKSLASH_FILL, HATCH_FILL, XHATCH_FILL, INTERLEAVE_FILL, WIDE_DOT_FILL, CLOSE_DOT_FILL, USER_FILL };
enum { DEFAULT_FONT, TRIPLEX_FONT, SMALL_FONT, SANS_SERIF_FONT, GOTHIC_FONT, HORIZ_DIR = 0, VERT_DIR = 1, LEFT_TEXT = 0, CENTER_TEXT = 1, RIGHT_TEXT = 2, BOTTOM_TEXT = 0, TOP_TEXT = 2 };
enum { COPY_PUT, XOR_PUT, OR_PUT, AND_PUT, NOT_PUT, grOk = 0, TOP_ON = 1, TOP_OFF = 0, HORIZ = 0, MAXCOLORS = 15 };
struct viewporttype { int left, top, right, bottom, clip; };
struct arccoordstype { int x, y, xstart, ystart, xend, yend; };
struct palettetype { unsigned char size; signed char colors[16]; };
static inline void initgraph(int *d, int *m, const char *p) { (void)p; if (d) *d = VGA; if (m) *m = VGAHI; __ct_draw(1, 0, 0, 0, 0, 0, 0); }
static inline void detectgraph(int *d, int *m) { *d = VGA; *m = VGAHI; }
static inline int graphresult(void) { return grOk; }
static inline const char *grapherrormsg(int e) { (void)e; return "No error"; }
${[F('closegraph', [], 2, []), F('cleardevice', [], 3, []), F('clearviewport', [], 3, []), F('graphdefaults', [], 1, []), F('setcolor', I('c'), 4, ['c']), F('getcolor', [], 5, [], 'int'), F('setbkcolor', I('c'), 6, ['c']), F('getbkcolor', [], 7, [], 'int'), F('setlinestyle', ['int s', 'unsigned p', 'int t'], 8, ['s', '(int)p', 't']), F('setfillstyle', I('s', 'c'), 9, ['s', 'c']), F('floodfill', I('x', 'y', 'c'), 10, ['x', 'y', 'c']), F('putpixel', I('x', 'y', 'c'), 11, ['x', 'y', 'c']), F('getpixel', I('x', 'y'), 12, ['x', 'y'], 'unsigned'), F('line', I('a', 'b', 'c', 'd'), 13, ['a', 'b', 'c', 'd']), F('lineto', I('x', 'y'), 14, ['x', 'y']), F('linerel', I('x', 'y'), 15, ['x', 'y']), F('moveto', I('x', 'y'), 16, ['x', 'y']), F('moverel', I('x', 'y'), 17, ['x', 'y']), F('rectangle', I('a', 'b', 'c', 'd'), 18, ['a', 'b', 'c', 'd']), F('bar', I('a', 'b', 'c', 'd'), 19, ['a', 'b', 'c', 'd']), F('bar3d', I('a', 'b', 'c', 'd', 'e', 't'), 20, ['a', 'b', 'c', 'd', 'e', 't']), F('circle', I('x', 'y', 'r'), 21, ['x', 'y', 'r']), F('ellipse', I('x', 'y', 's', 'e', 'a', 'b'), 22, ['x', 'y', 's', 'e', 'a', 'b']), F('fillellipse', I('x', 'y', 'a', 'b'), 23, ['x', 'y', 'a', 'b']), F('arc', I('x', 'y', 's', 'e', 'r'), 22, ['x', 'y', 's', 'e', 'r', 'r']), F('pieslice', I('x', 'y', 's', 'e', 'r'), 24, ['x', 'y', 's', 'e', 'r', 'r']), F('sector', I('x', 'y', 's', 'e', 'a', 'b'), 24, ['x', 'y', 's', 'e', 'a', 'b']), F('settextstyle', I('f', 'd', 's'), 27, ['f', 'd', 's']), F('settextjustify', I('h', 'v'), 28, ['h', 'v']), F('getx', [], 31, [], 'int'), F('gety', [], 32, [], 'int'), F('kbhit', [], 34, [], 'int'), F('setwritemode', I('m'), 37, ['m']), F('setactivepage', I('p'), 0, ['p']), F('setvisualpage', I('p'), 0, ['p'])].join('\n')}
static inline void drawpoly(int n, const int *p) { __ct_draw(25, n, (int)p, 0, 0, 0, 0); }
static inline void fillpoly(int n, const int *p) { __ct_draw(26, n, (int)p, 0, 0, 0, 0); }
static inline void outtextxy(int x, int y, const char *s) { __ct_draw(29, x, y, (int)s, 0, 0, 0); }
static inline void outtext(const char *s) { __ct_draw(30, (int)s, 0, 0, 0, 0, 0); }
static inline int textwidth(const char *s) { return __ct_draw(35, (int)s, 0, 0, 0, 0, 0); }
static inline int textheight(const char *s) { return __ct_draw(36, (int)s, 0, 0, 0, 0, 0); }
static inline int getmaxx(void) { return 639; }
static inline int getmaxy(void) { return 479; }
static inline int getmaxcolor(void) { return 15; }
static inline int getgraphmode(void) { return VGAHI; }
static inline void setviewport(int a, int b, int c, int d, int clip) { __ct_draw(38, a, b, c, d, clip, 0); }
static inline unsigned imagesize(int a, int b, int c, int d) { return (unsigned)((abs(c - a) + 1) * (abs(d - b) + 1) + 8); }
static inline void getimage(int a, int b, int c, int d, void *p) { __ct_draw(39, a, b, c, d, (int)p, 0); }
static inline void putimage(int x, int y, const void *p, int op) { __ct_draw(40, x, y, (int)p, op, 0, 0); }
static inline void delay(unsigned ms) { __ct_draw(33, 0, 0, 0, 0, 0, 0); usleep(ms * 1000); }
static inline void sound(unsigned f) { (void)f; }
static inline void nosound(void) {}
#ifdef __cplusplus
}
#endif
#endif
`;
export const DOS = `#ifndef _CT_DOS_H
#define _CT_DOS_H
#ifndef _CT_GRAPHICS_H
#include <unistd.h>
static inline void delay(unsigned ms) { usleep(ms * 1000); }
static inline void sound(unsigned f) { (void)f; }
static inline void nosound(void) {}
#endif
#endif
`;
const W = 640; const H = 480; const PATTERN = [[0, 0, 0, 0, 0, 0, 0, 0], [255, 255, 255, 255, 255, 255, 255, 255], [255, 255, 0, 0, 255, 255, 0, 0], [1, 2, 4, 8, 16, 32, 64, 128], [0xe0, 0xc1, 0x83, 7, 14, 28, 56, 112], [0xf0, 0x78, 0x3c, 0x1e, 0x0f, 0x87, 0xc3, 0xe1], [0xa5, 0xd2, 0x69, 0xb4, 0x5a, 0x2d, 0x96, 0x4b], [255, 0x88, 0x88, 0x88, 255, 0x88, 0x88, 0x88], [0x81, 0x42, 0x24, 0x18, 0x18, 0x24, 0x42, 0x81], [0xcc, 0x33, 0xcc, 0x33, 0xcc, 0x33, 0xcc, 0x33], [0x80, 0, 8, 0, 0x80, 0, 8, 0], [0x88, 0, 0x22, 0, 0x88, 0, 0x22, 0]];
const DASH = [0xffff, 0xcccc, 0xf878, 0xf8f8];
export class Drawing {
  constructor(send, memory) { this.send = send; this.memory = memory; this.px = new Uint8Array(W * H); this.on = false; this.last = 0; this.dirty = false; this.reset(); }
  reset() { Object.assign(this, { color: 15, back: 0, style: 0, bits: 0xffff, thick: 1, fill: 1, fillColor: 15, x: 0, y: 0, font: 0, dir: 0, size: 1, jh: 0, jv: 2, xor: false, view: [0, 0, W - 1, H - 1, 1] }); }
  show(now) { if (!this.on || (!this.dirty && !now)) return; const t = performance.now(); if (!now && t - this.last < 40) return; this.last = t; this.dirty = false; this.send({ type: 'draw', w: W, h: H, back: this.back, px: this.px.slice() }); }
  dot(x, y, c) { const v = this.view; x += v[0]; y += v[1]; if (x < 0 || y < 0 || x >= W || y >= H || (v[4] && (x > v[2] || y > v[3] || x < v[0] || y < v[1]))) return; const i = y * W + x; this.px[i] = this.xor ? this.px[i] ^ c : c; }
  at(x, y) { x += this.view[0]; y += this.view[1]; return x < 0 || y < 0 || x >= W || y >= H ? 0 : this.px[y * W + x]; }
  pen(x, y, c = this.color) { if (this.thick > 1) { for (let i = -1; i <= 1; i++) for (let j = -1; j <= 1; j++) this.dot(x + i, y + j, c); } else this.dot(x, y, c); }
  line(a, b, c, d) { const dx = Math.abs(c - a); const dy = -Math.abs(d - b); if (dx - dy > 50000) return; const sx = a < c ? 1 : -1; const sy = b < d ? 1 : -1; let e = dx + dy; let n = 0; const bits = this.style === 4 ? this.bits : DASH[this.style] ?? 0xffff; for (;;) { if ((bits >> (15 - (n++ & 15))) & 1) this.pen(a, b); if (a === c && b === d) break; const e2 = 2 * e; if (e2 >= dy) { e += dy; a += sx; } if (e2 <= dx) { e += dx; b += sy; } } }
  row(x1, x2, y) { if (x1 > x2) [x1, x2] = [x2, x1]; x1 = Math.max(x1, -this.view[0]); x2 = Math.min(x2, W); const p = PATTERN[this.fill] || PATTERN[1]; const v = this.view; for (let x = x1; x <= x2; x++) this.dot(x, y, (p[(y + v[1]) & 7] >> (7 - ((x + v[0]) & 7))) & 1 ? this.fillColor : this.back); }
  bar(a, b, c, d) { if (b > d) [b, d] = [d, b]; for (let y = Math.max(b, -this.view[1]); y <= Math.min(d, H); y++) this.row(a, c, y); }
  round(x, y, s, e, a, b, put) { if (a > 5000 || b > 5000) return; while (e < s) e += 360; const full = e - s >= 360; const n = Math.max(8, Math.ceil((Math.max(a, b) * Math.PI * 2 * Math.min(360, e - s)) / 360 * 1.3)); let lx; let ly; const go = (t) => { const X = Math.round(x + a * Math.cos(t)); const Y = Math.round(y - b * Math.sin(t)); if (X !== lx || Y !== ly) put(X, Y); lx = X; ly = Y; }; for (let i = 0; i <= n; i++) go(((s + ((full ? 360 : e - s) * i) / n) * Math.PI) / 180); }
  poly(p) { const ys = p.map((q) => q[1]); const lo = Math.max(Math.min(...ys), -this.view[1]); const hi = Math.min(Math.max(...ys), H); for (let y = lo; y <= hi; y++) { const xs = []; p.forEach((q, i) => { const r = p[(i + 1) % p.length]; if ((q[1] <= y && r[1] > y) || (r[1] <= y && q[1] > y)) xs.push(q[0] + ((y - q[1]) / (r[1] - q[1])) * (r[0] - q[0])); }); xs.sort((m, n) => m - n); for (let i = 0; i + 1 < xs.length; i += 2) this.row(Math.ceil(xs[i]), Math.floor(xs[i + 1]), y); } }
  flood(x, y, edge) { const v = this.view; const X = x + v[0]; const Y = y + v[1]; if (X < 0 || Y < 0 || X >= W || Y >= H || this.px[Y * W + X] === edge) return; const seen = new Uint8Array(W * H); const stack = [[X, Y]]; const ok = (a, b) => a >= 0 && b >= 0 && a < W && b < H && !seen[b * W + a] && this.px[b * W + a] !== edge && (!v[4] || (a >= v[0] && a <= v[2] && b >= v[1] && b <= v[3])); const p = PATTERN[this.fill] || PATTERN[1]; const spans = []; while (stack.length) { const [a, b] = stack.pop(); if (!ok(a, b)) continue; let l = a; while (ok(l - 1, b)) l--; let r = a; while (ok(r + 1, b)) r++; for (let i = l; i <= r; i++) seen[b * W + i] = 1; spans.push([l, r, b]); for (const n of [b - 1, b + 1]) { let run = false; for (let i = l; i <= r; i++) { const g = ok(i, n); if (g && !run) stack.push([i, n]); run = g; } } } for (const [l, r, b] of spans) for (let i = l; i <= r; i++) this.px[b * W + i] = (p[b & 7] >> (7 - (i & 7))) & 1 ? this.fillColor : this.back; }
  text(s) { let e = s; const m = new Uint8Array(this.memory()); while (m[e] && e - s < 500) e++; return new TextDecoder().decode(m.slice(s, e)); }
  get unit() { return 8 * Math.max(1, this.size) * (this.font ? 1.6 : 1); }
  write(x, y, t) {
    const u = this.unit; const w = Math.round(u * t.length * (this.font ? 0.75 : 1)); const hh = Math.round(u); if (!t || typeof OffscreenCanvas === 'undefined' || w > 4000) return w; const c = new OffscreenCanvas(w + 4, hh + 4); const g = c.getContext('2d', { willReadFrequently: true }); g.fillStyle = '#fff'; g.textBaseline = 'middle'; const face = ['monospace', 'serif', 'sans-serif', 'sans-serif', 'cursive'][this.font] || 'monospace'; g.font = `${this.font ? '' : 'bold '}${Math.round(u * 1.05)}px ${face}`; const cell = w / t.length; if (this.font) { const real = g.measureText(t).width; g.setTransform(real > w ? w / real : 1, 0, 0, 1, 0, 0); g.fillText(t, 0, hh / 2 + 1); } else [...t].forEach((q, i) => { const r = g.measureText(q).width; g.fillText(q, i * cell + Math.max(0, (cell - r) / 2), hh / 2 + 1, cell); }); const d = g.getImageData(0, 0, w, hh).data; const [tw, th] = this.dir ? [hh, w] : [w, hh]; const ox = x - (this.jh === 1 ? tw >> 1 : this.jh === 2 ? tw : 0); const oy = y - (this.jv === 1 ? th >> 1 : this.jv === 0 ? th : 0); for (let j = 0; j < hh; j++) for (let i = 0; i < w; i++) if (d[(j * w + i) * 4 + 3] > 110) { if (this.dir) this.dot(ox + j, oy + w - 1 - i, this.color); else this.dot(ox + i, oy + j, this.color); } return w;
  }
  points(n, p) { const v = new DataView(this.memory()); return Array.from({ length: Math.min(n, 5000) }, (_, i) => [v.getInt32(p + i * 8, true), v.getInt32(p + i * 8 + 4, true)]); }
  run(op, a, b, c, d, e, f) {
    if (op === 1) { this.on = true; this.reset(); this.px.fill(0); this.dirty = true; this.begun = performance.now(); this.show(true); return 0; } if (!this.on && op !== 2) { this.on = true; this.begun = performance.now(); } this.dirty = this.dirty || (op >= 3 && op <= 30 && ![4, 5, 7, 8, 9, 12, 16, 17, 27, 28].includes(op)) || op === 40;
    switch (op) {
      case 2: this.show(true); this.on = false; break; case 3: this.px.fill(this.back); this.x = this.y = 0; break; case 4: this.color = a & 15; break; case 5: return this.color; case 6: { const old = this.back; this.back = a & 15; for (let i = 0; i < this.px.length; i++) if (this.px[i] === old) this.px[i] = this.back; break; } case 7: return this.back; case 8: this.style = a; this.bits = b & 0xffff; this.thick = c; break; case 9: this.fill = a; this.fillColor = b & 15; break; case 10: this.flood(a, b, c & 15); break; case 11: this.dot(a, b, c & 15); break; case 12: return this.at(a, b);
      case 13: this.line(a, b, c, d); break; case 14: this.line(this.x, this.y, a, b); this.x = a; this.y = b; break; case 15: this.line(this.x, this.y, this.x + a, this.y + b); this.x += a; this.y += b; break; case 16: this.x = a; this.y = b; break; case 17: this.x += a; this.y += b; break; case 18: this.line(a, b, c, b); this.line(c, b, c, d); this.line(c, d, a, d); this.line(a, d, a, b); break; case 19: this.bar(a, b, c, d); break;
      case 20: { this.bar(a, b, c, d); this.run(18, a, b, c, d); const h2 = Math.round(e * 0.75); this.line(c, d, c + e, d - h2); this.line(c + e, d - h2, c + e, b - h2); if (f) { this.line(a, b, a + e, b - h2); this.line(a + e, b - h2, c + e, b - h2); this.line(c, b, c + e, b - h2); } break; } case 21: this.round(a, b, 0, 360, c, c, (x, y) => this.pen(x, y)); break; case 22: this.round(a, b, c, d, e, f, (x, y) => this.pen(x, y)); break;
      case 23: for (let y = -d; y <= d; y++) { const w = Math.round(c * Math.sqrt(Math.max(0, 1 - (y * y) / (d * d || 1)))); this.row(a - w, a + w, b + y); } this.round(a, b, 0, 360, c, d, (x, y) => this.pen(x, y)); break; case 24: { const p = [[a, b]]; this.round(a, b, c, d, e, f, (x, y) => p.push([x, y])); this.poly(p); this.round(a, b, c, d, e, f, (x, y) => this.pen(x, y)); if ((d - c) % 360 !== 0) { const z = p[p.length - 1]; this.line(a, b, p[1][0], p[1][1]); this.line(a, b, z[0], z[1]); } break; }
      case 25: { const p = this.points(a, b); for (let i = 1; i < p.length; i++) this.line(...p[i - 1], ...p[i]); break; } case 26: { const p = this.points(a, b); this.poly(p); for (let i = 0; i < p.length; i++) this.line(...p[i], ...p[(i + 1) % p.length]); break; } case 27: this.font = a; this.dir = b; this.size = c; break; case 28: this.jh = a; this.jv = b; break; case 29: this.write(a, b, this.text(c)); break; case 30: { const w = this.write(this.x, this.y, this.text(a)); this.x += w; break; } case 31: return this.x; case 32: return this.y; case 33: this.show(true); return 0; case 34: this.show(); return performance.now() - this.begun > 15000 ? 1 : 0; case 35: return Math.round(this.unit * this.text(a).length * (this.font ? 0.75 : 1)); case 36: return Math.round(this.unit); case 37: this.xor = a === 1; break; case 38: this.view = [a, b, c, d, e]; this.x = this.y = 0; break;
      case 39: { const v = new DataView(this.memory()); const m = new Uint8Array(this.memory()); const x = Math.min(a, c); const y = Math.min(b, d); const w = Math.abs(c - a) + 1; const h2 = Math.abs(d - b) + 1; if (e + 8 + w * h2 > m.length || w * h2 > 1e6) break; v.setInt32(e, w, true); v.setInt32(e + 4, h2, true); for (let j = 0; j < h2; j++) for (let i = 0; i < w; i++) m[e + 8 + j * w + i] = this.at(x + i, y + j); break; }
      case 40: { const v = new DataView(this.memory()); const m = new Uint8Array(this.memory()); const w = v.getInt32(c, true); const h2 = v.getInt32(c + 4, true); if (w <= 0 || h2 <= 0 || w > 2000 || h2 > 2000) break; const old = this.xor; this.xor = false; for (let j = 0; j < h2; j++) for (let i = 0; i < w; i++) { const p = m[c + 8 + j * w + i]; const q = this.at(a + i, b + j); this.dot(a + i, b + j, (d === 1 ? q ^ p : d === 2 ? q | p : d === 3 ? q & p : d === 4 ? ~p & 15 : p) & 15); } this.xor = old; break; } default: }
    this.show(); return 0;
  }
}
