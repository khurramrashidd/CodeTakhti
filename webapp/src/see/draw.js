// Small SVG helpers for the pictures: memory, flowcharts, diagrams, charts.
import { h, icon, toast } from '../lib/dom.js';
import { saveFile, shareFile } from '../lib/bridge.js';

const NS = 'http://www.w3.org/2000/svg';
export function s(tag, attrs, ...children) {
  const el = document.createElementNS(NS, tag);
  for (const [k, v] of Object.entries(attrs || {})) if (v !== undefined && v !== null && v !== false) { if (k.startsWith('on')) el.addEventListener(k.slice(2), v); else el.setAttribute(k, v); }
  for (const c of children.flat(9)) if (c !== null && c !== undefined && c !== false) el.append(c instanceof Node ? c : String(c));
  return el;
}
export const CH = 7.25; // width of one letter of the 12 px code font
export const cut = (v, n) => { v = String(v); return v.length > n ? v.slice(0, n - 1) + '…' : v; };
/** Wide signs, such as Hindi and Chinese ones, need more room than Latin letters. */
export const wide = (v) => { let n = 0; for (const c of String(v)) { const p = c.codePointAt(0); n += /\p{M}/u.test(c) ? 0 : p > 0x10ff ? 1.75 : p > 0x2ff ? 1.25 : 1; } return n * CH; };
export const text = (x, y, v, cls = '', extra) => s('text', { x, y, class: 'dt ' + cls, ...extra }, v);
export const box = (x, y, w, hh, cls = '', r = 4) => s('rect', { x, y, width: Math.max(0, w), height: Math.max(0, hh), rx: r, class: 'db ' + cls });
/** A bent line from the side of one box to the side of another. */
export function arrow(x1, y1, x2, y2, cls = '') {
  const back = x2 < x1 + 8; const m = back ? 34 : Math.max(18, Math.min(60, (x2 - x1) / 2));
  return s('path', { d: `M${x1} ${y1}C${x1 + m} ${y1} ${x2 - m} ${y2} ${x2 - 1} ${y2}`, class: 'da ' + cls, 'marker-end': 'url(#ct-tip)' });
}
export function sheet(w, hh, label, ...children) {
  return s('svg', { xmlns: NS, viewBox: `0 0 ${Math.ceil(w)} ${Math.ceil(hh)}`, width: Math.ceil(w), height: Math.ceil(hh), class: 'drawing', role: 'img', 'aria-label': label },
    s('defs', null, s('marker', { id: 'ct-tip', viewBox: '0 0 8 8', refX: 7, refY: 4, markerWidth: 7, markerHeight: 7, orient: 'auto-start-reverse' }, s('path', { d: 'M0 0L8 4L0 8z', class: 'dtip' }))), children);
}
const KEEP = ['fill', 'stroke', 'stroke-width', 'stroke-dasharray', 'opacity', 'font-size', 'font-weight', 'font-style', 'text-anchor', 'dominant-baseline'];
/** The picture with its colours written into it, so it looks the same outside the app. */
export function plain(svg) {
  const copy = svg.cloneNode(true); const a = [svg, ...svg.querySelectorAll('*')]; const b = [copy, ...copy.querySelectorAll('*')];
  a.forEach((el, i) => { const c = getComputedStyle(el); for (const k of KEEP) { const v = c.getPropertyValue(k); if (v) b[i].setAttribute(k, v); } if (el.tagName === 'text') b[i].setAttribute('font-family', /mono/i.test(c.fontFamily) ? 'monospace' : 'sans-serif'); b[i].removeAttribute('class'); });
  copy.insertBefore(s('rect', { width: '100%', height: '100%', fill: getComputedStyle(document.documentElement).getPropertyValue('--code-bg').trim() || '#fff' }), copy.firstChild); return new XMLSerializer().serializeToString(copy);
}
export async function toPng(svg) {
  const w = +svg.getAttribute('width'); const hh = +svg.getAttribute('height'); const k = Math.min(2, 4000 / w, 6000 / hh, Math.sqrt(16e6 / (w * hh)));
  const img = new Image(); img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(plain(svg)); await img.decode();
  const c = h('canvas', { width: Math.round(w * k), height: Math.round(hh * k) }); c.getContext('2d').drawImage(img, 0, 0, c.width, c.height); return c.toDataURL('image/png').split(',')[1];
}
/** A picture that can be moved, made larger or smaller, saved and shared. */
export function board(svg, name = 'picture', { fit = false } = {}) {
  let k = 1; const w = +svg.getAttribute('width'); const hh = +svg.getAttribute('height'); const area = h('div', { class: 'board-area', tabindex: '0' }, svg);
  const size = () => { svg.style.width = w * k + 'px'; svg.style.height = hh * k + 'px'; }; const by = (f) => () => { k = Math.max(0.3, Math.min(3, k * f)); size(); };
  const png = (send) => async () => { try { const b = await toPng(svg); if (send) await shareFile(`${name}.png`, 'image/png', b); else if (await saveFile(`${name}.png`, 'image/png', b)) toast('Saved to this phone'); } catch (e) { toast(e.message, 'bad'); } };
  const b = (l, ic, f) => h('button', { type: 'button', class: 'icon-btn', 'aria-label': l, title: l, onclick: f }, ic === '-' || ic === '+' ? h('b', { class: 'zoom-sign' }, ic === '-' ? '−' : '+') : icon(ic, 20));
  const el = h('div', { class: 'board' }, area, h('div', { class: 'board-bar' }, b('Smaller', '-', by(0.8)), b('Larger', '+', by(1.25)), b('Save picture', 'save', png(false)), b('Share picture', 'share', png(true))));
  if (fit) setTimeout(() => { if (area.clientWidth && w > area.clientWidth) { k = Math.max(0.58, (area.clientWidth - 8) / w); size(); } }, 0);
  return el;
}
