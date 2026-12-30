// Small DOM helpers. No framework: views are functions that return elements.
export function h(tag, props, ...children) {
  const el = document.createElement(tag);
  if (props) {
    for (const [k, v] of Object.entries(props)) {
      if (v === undefined || v === null || v === false) continue;
      if (k === 'class') el.className = v;
      else if (k === 'style' && typeof v === 'object') Object.assign(el.style, v);
      else if (k.startsWith('on')) el.addEventListener(k.slice(2).toLowerCase(), v);
      else if (k === 'value') el.value = v;
      else if (k === 'checked' || k === 'disabled' || k === 'selected' || k === 'hidden') el[k] = !!v;
      else el.setAttribute(k, v === true ? '' : v);
    }
  }
  add(el, children);
  return el;
}
function add(el, children) {
  for (const c of children) {
    if (c === null || c === undefined || c === false) continue;
    if (Array.isArray(c)) add(el, c);
    else el.append(c instanceof Node ? c : String(c));
  }
}
export function clear(el, ...children) { el.replaceChildren(); add(el, children); return el; }

const P = {
  flow: 'M8.500 3.500h7v4h-7zM12 7.500v3M12 10.500l5 4-5 4-5-4zM12 18.500v2', memory: 'M3.500 5.500h6v13h-6zM3.500 12h6M15 8.500h5.500v7H15zM9.500 15c3 0 2.500-3 5.500-3',
  menu: 'M4 7h16M4 12h16M4 17h16', close: 'M6 6l12 12M18 6L6 18', back: 'M15 5l-7 7 7 7', next: 'M9 5l7 7-7 7', down: 'M5 9l7 7 7-7', up: 'M5 15l7-7 7 7',
  play: 'M7 4.5v15l12-7.5z', stop: 'M6.5 6.5h11v11h-11z', gear: 'M12 9a3 3 0 100 6 3 3 0 000-6zM19.4 13.5l1.8 1.4-1.9 3.3-2.2-.9a7.6 7.6 0 01-2.5 1.5L14.2 21h-4.400l-.4-2.200a7.6 7.6 0 01-2.5-1.500l-2.2.9-1.9-3.3 1.8-1.400a7.6 7.6 0 010-3L2.8 9.100l1.9-3.3 2.2.9a7.6 7.6 0 012.5-1.500L9.8 3h4.400l.4 2.200a7.6 7.6 0 012.5 1.500l2.2-.9 1.9 3.3-1.8 1.400a7.6 7.6 0 010 3z',
  home: 'M4 11l8-7 8 7v9h-5.500v-6h-5v6H4z', code: 'M8.5 7L3.5 12l5 5M15.5 7l5 5-5 5', book: 'M12 6.500C10 5 7 4.5 4 4.500v14c3 0 6 .5 8 2 2-1.5 5-2 8-2v-14c-3 0-6 .5-8 2zM12 6.500v14', check: 'M5 12.500l4.5 4.500L19 7.5',
  target: 'M12 3.500a8.5 8.5 0 100 17 8.5 8.5 0 000-17zM12 8a4 4 0 100 8 4 4 0 000-8z', plus: 'M12 5v14M5 12h14', more: 'M12 5.500v.01M12 12v.01M12 18.500v.01', file: 'M6 3.500h8l4 4v13H6zM14 3.500v4h4', folder: 'M3.5 6h6l2 2.500h9v10h-17z',
  trash: 'M5 7h14M9.5 7V4.500h5V7M7 7l1 13h8l1-13', edit: 'M4 20l1-4.500L16 4.500l3.5 3.500L8.5 19z', share: 'M12 15V4M8 7.500L12 3.500l4 4M5 12v8h14v-8', save: 'M12 4v11M8 11.500l4 4 4-4M5 19.500h14', upload: 'M12 16V5M8 8.500l4-4 4 4M5 19.500h14',
  git: 'M7 5a2 2 0 100 4 2 2 0 000-4zM7 15a2 2 0 100 4 2 2 0 000-4zM17 7a2 2 0 100 4 2 2 0 000-4zM7 9v6M17 11c0 3-4 3-8 4.5', clock: 'M12 3.500a8.5 8.5 0 100 17 8.5 8.5 0 000-17zM12 7.500V12l3.5 2', search: 'M10.5 4a6.5 6.5 0 100 13 6.5 6.5 0 000-13zM15.5 15.500L20 20',
  tools: 'M14.6 6.200a4.200 4.200 0 00-5.500 5.200L4 16.500V20h3.500l5.100-5.100a4.200 4.200 0 005.200-5.500l-2.600 2.600-2.500-.7-.7-2.500z', steps: 'M4 18h5v-4h5v-4h5V6', brush: 'M4 7h16M4 12h10M4 17h13', bulb: 'M9 17.500h6M10 20.500h4M12 3.500a6 6 0 00-3.5 10.800c.6.5 1 1.2 1 2h5c0-.8.4-1.5 1-2A6 6 0 0012 3.500z', flame: 'M12 3c1 3.5 5 5.5 5 10a5 5 0 01-10 0c0-2 1-3.2 2-4 .2 1.5 1 2.2 1.7 2.500C10.5 8.5 11 5.5 12 3z',
  award: 'M12 3.500a5.5 5.5 0 100 11 5.5 5.5 0 000-11zM8.5 13.500L7 21l5-2.5 5 2.5-1.5-7.5', people: 'M9 5a3 3 0 100 6 3 3 0 000-6zM3 19c0-3.5 2.5-5.5 6-5.500s6 2 6 5.500M16 5.500a3 3 0 010 5.500M17.5 14c2.2.6 3.5 2.3 3.5 5', print: 'M7 9V4h10v5M7 17H4V9h16v8h-3M7 14h10v6H7z', qr: 'M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h2.500v2.500H14zM17.5 17.500H20V20h-2.500z',
  db: 'M5 6c0-1.5 3-2.5 7-2.500S19 4.5 19 6s-3 2.5-7 2.500S5 7.5 5 6zM5 6v12c0 1.5 3 2.5 7 2.500s7-1 7-2.500V6M5 12c0 1.5 3 2.5 7 2.500s7-1 7-2.5', info: 'M12 3.500a8.5 8.5 0 100 17 8.5 8.5 0 000-17zM12 11v5.500M12 7.500v.01', split: 'M4 5h16v14H4zM12.5 5v14', phone: 'M8 3h8v18H8zM11 18h2', tablet: 'M5 4h14v16H5zM11 17.500h2', globe: 'M12 3.500a8.5 8.5 0 100 17 8.5 8.5 0 000-17zM3.5 12h17M12 3.500c5 5 5 12 0 17M12 3.500c-5 5-5 12 0 17', refresh: 'M19 12a7 7 0 11-2-5M17.5 3.500V7.500h-4', key: 'M8 11.500a4 4 0 100 8 4 4 0 000-8zM11 12.500L19.5 4M16 7.500l3 3', expand: 'M5 10V5h5M19 14v5h-5M5 5l6 6M19 19l-6-6', undo: 'M8 5L4 9l4 4M4 9h9a6 6 0 010 12h-3', redo: 'M16 5l4 4-4 4M20 9h-9a6 6 0 000 12h3', copy: 'M8.5 8.500h11v11h-11zM15 8.500V4.500H4.500V15h4', keyboard: 'M3 7h18v11H3zM7 10.500v.01M10.5 10.500v.01M14 10.500v.01M17.5 10.500v.01M8 14.500h8',
};
export function icon(name, size = 22) {
  const s = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  s.setAttribute('viewBox', '0 0 24 24'); s.setAttribute('width', size); s.setAttribute('height', size);
  s.setAttribute('aria-hidden', 'true'); s.setAttribute('class', 'ic' + (name === 'play' || name === 'stop' ? ' solid' : name === 'more' ? ' dots' : ''));
  const p = document.createElementNS('http://www.w3.org/2000/svg', 'path');
  p.setAttribute('d', P[name] || P.info); s.append(p);
  return s;
}
export const iconBtn = (name, label, onclick, extra = {}) => h('button', { type: 'button', 'aria-label': label, title: label, onclick, ...extra, class: 'icon-btn ' + (extra.class || '') }, icon(name));

export const labels = { close: 'Close' };
// ---- overlays: one stack, so the Android back button always closes the top one ----
const stack = [];
export const overlayOpen = () => stack.length > 0;
export function closeTop() { const top = stack[stack.length - 1]; if (top) top.close(); return !!top; }
document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && closeTop()) e.preventDefault(); });
export function overlay(el, { onClose, side } = {}) {
  const before = document.activeElement;
  const root = h('div', { class: 'overlay' + (side ? ' side-' + side : '') }, h('div', { class: 'scrim', onclick: () => api.close() }), el);
  const api = {
    root,
    close(value) {
      const i = stack.indexOf(api);
      if (i < 0) return;
      stack.splice(i, 1);
      root.remove();
      if (before && before.isConnected && before.focus) before.focus({ preventScroll: true });
      onClose && onClose(value);
    },
  };
  stack.push(api);
  root.addEventListener('keydown', (e) => {
    if (e.key === 'Tab') {
      const f = [...el.querySelectorAll('button,input,select,textarea,a[href],[tabindex="0"]')].filter((x) => !x.disabled && x.offsetParent);
      if (!f.length) return;
      if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
      else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
    }
  });
  document.body.append(root);
  const first = el.querySelector('[autofocus]') || el;
  first.focus({ preventScroll: true });
  return api;
}
export function dialog(title, body, actions = [], opts = {}) {
  return new Promise((resolve) => {
    let api;
    const id = 'd' + Math.random().toString(36).slice(2);
    const el = h('div', { class: 'dialog ' + (opts.class || ''), role: 'dialog', 'aria-modal': 'true', 'aria-labelledby': id, tabindex: '-1' },
      h('div', { class: 'dialog-head' }, h('h2', { id }, title), iconBtn('close', labels.close, () => api.close())),
      h('div', { class: 'dialog-body' }, body),
      actions.length ? h('div', { class: 'dialog-foot' }, actions.map((a) => h('button', {
        type: 'button', class: 'btn ' + (a.kind || ''),
        onclick: async () => { const v = a.run ? await a.run() : a.value; if (v !== undefined) api.close(v); },
      }, a.label))) : null);
    api = overlay(el, { onClose: resolve });
    if (opts.ref) opts.ref(api);
  });
}
export const confirmBox = (title, text, yes, no, danger) => dialog(title, h('p', null, text), [{ label: no, value: false }, { label: yes, value: true, kind: danger ? 'danger' : 'primary' }]).then((v) => v === true);
export function promptBox(title, label, value, yes, no, check) {
  const input = h('input', { type: 'text', value: value || '', autofocus: true, autocapitalize: 'off', autocomplete: 'off', spellcheck: 'false' });
  const err = h('p', { class: 'field-error', role: 'alert' });
  const go = () => { const v = input.value.trim(); const bad = check ? check(v) : (v ? '' : ' '); err.textContent = bad || ''; return bad ? undefined : v; };
  let api;
  input.addEventListener('keydown', (e) => { if (e.key === 'Enter') { const v = go(); if (v !== undefined) api.close(v); } });
  const p = dialog(title, h('label', { class: 'field' }, h('span', null, label), input, err), [{ label: no, value: null }, { label: yes, kind: 'primary', run: go }], { ref: (a) => { api = a; } });
  setTimeout(() => { input.focus(); const dot = input.value.lastIndexOf('.'); input.setSelectionRange(0, dot > 0 ? dot : input.value.length); }, 30);
  return p.then((v) => v || null);
}
export function menu(title, items) {
  let api;
  const el = h('div', { class: 'sheet', role: 'dialog', 'aria-label': title, tabindex: '-1' }, h('h2', { class: 'sheet-title' }, title),
    items.filter(Boolean).map((it) => h('button', { type: 'button', class: 'sheet-item' + (it.danger ? ' danger' : ''), onclick: () => { api.close(); it.run(); } }, icon(it.icon || 'next', 20), h('span', null, it.label, it.hint ? h('small', null, it.hint) : null))));
  api = overlay(el, { side: 'bottom' });
  return api;
}
let toastTimer;
export function toast(text, kind = '') {
  let el = document.querySelector('.toast');
  if (!el) { el = h('div', { class: 'toast', role: 'status', 'aria-live': 'polite' }); document.body.append(el); }
  el.className = 'toast show ' + kind; el.textContent = text;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { el.className = 'toast'; }, kind === 'bad' ? 5200 : 2800);
}
// Tiny, safe Markdown: paragraphs, bullet lists, `code`, **bold** and fenced blocks. Never uses innerHTML.
export function md(text) {
  const out = [];
  const parts = String(text).split(/```[\w-]*\n?/);
  parts.forEach((part, i) => {
    if (i % 2) { out.push(h('pre', { class: 'code-block', dir: 'ltr' }, part.replace(/\n$/, ''))); return; }
    for (const block of part.split(/\n{2,}/)) {
      if (!block.trim()) continue;
      const lines = block.trim().split('\n');
      if (lines.every((l) => /^\s*([-*]|\d+\.)\s+/.test(l))) out.push(h(/^\s*\d/.test(lines[0]) ? 'ol' : 'ul', null, lines.map((l) => h('li', null, inline(l.replace(/^\s*([-*]|\d+\.)\s+/, ''))))));
      else if (/^#{1,4}\s/.test(lines[0])) { out.push(h('h3', null, inline(lines[0].replace(/^#+\s*/, '')))); if (lines[1]) out.push(h('p', null, inline(lines.slice(1).join(' ')))); }
      else out.push(h('p', null, inline(lines.join(' '))));
    }
  });
  return out;
}
export function inline(s) {
  return s.split(/(``.+?``|`[^`]+`|\*\*[^*]+\*\*)/).map((p) => (p.startsWith('``') ? h('code', { dir: 'ltr' }, p.slice(2, -2).trim()) : p.startsWith('`') && p.length > 1 ? h('code', { dir: 'ltr' }, p.slice(1, -1)) : p.startsWith('**') ? h('b', null, p.slice(2, -2)) : p));
}
/** Scrolls a row sideways until the chosen button can be seen whole. */
export function inView(row, sel) { const go = () => { const el = row.querySelector(sel); if (!el) return; const a = el.offsetLeft - row.offsetLeft; const b = a + el.offsetWidth; if (a < row.scrollLeft) row.scrollLeft = a - 12; else if (b > row.scrollLeft + row.clientWidth) row.scrollLeft = b - row.clientWidth + 12; }; if (row.isConnected && row.clientWidth) go(); else requestAnimationFrame(go); }
