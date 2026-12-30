// The coding screen: files, tabs, editor, output, preview, steps and tools.
import { h, icon, iconBtn, clear, dialog, confirmBox, promptBox, menu, toast, overlay, inView } from './lib/dom.js';
import { t, L } from './lib/i18n.js';
import { fs, toB64, fromB64, textToB64, b64ToText, saveFile, shareFile, pickFile, copyText } from './lib/bridge.js';
import { settings, setSetting, dirOf, touchProject, saveProjects, snapshot, historyList, historyText, isText, badName, queued, markActive } from './lib/store.js';
import * as ed from './editor.js';
import { engines, running } from './engine.js';
import { LANGS, RUNNABLE } from './langs.js';
import { indentBraces } from './indent.js';
import { preparePreview, originOf, guardJs } from './preview.js';
import { Tip, buildSite, isCode, isTs } from './typed.js';
import { PhpSite, GoSite, hasPhp, isPhp } from './phpsite.js';
import { addressBar } from './address.js';
import { goEntry } from './workers/go/source.js';
import { isWebPhp, parts } from './phpkind.js';
import { Console, errorCard } from './console.js';
import { explain } from './content/errors.js';
import { explainWithAI } from './ai.js';
import { zipProject } from './zip.js';
import { StepView } from './see/stepview.js';

export const nameError = (n) => ({ 'name-empty': t('Type a name'), 'name-long': t('This name is too long'), 'name-bad': t('These characters cannot be used in a name') }[badName(n)] || '');
const TAKEN = () => t('That name is already used');
const dirname = (p) => (p.includes('/') ? p.slice(0, p.lastIndexOf('/') + 1) : '');
/** Tools that need the whole screen of a phone. */
const LARGE = new Set(['Flowchart', 'Classes', 'Types', 'Charts', 'Playground', 'Animation', 'Three screens', 'Notebook', 'ER diagram', 'Table designer', 'Practice', 'Two views', 'Settings', 'Algorithms', 'Form', 'CRUD', 'Contest', 'Code maker', 'API tester', 'Window', 'Drawing']);
const wide = () => window.innerWidth >= 900;

export class IDE {
  constructor(project, app) {
    this.p = project; this.app = app;
    this.files = new Map(); this.tabs = []; this.active = null; this.saveTimer = 0; this.liveTimer = 0;
    this.pane = 'console'; this.size = 'fit'; this.preset = ''; this.lastRun = null; this.dead = false;
    this.onRepl = (v) => this.repl(v);
    this.con = new Console({ onAnswer: (v) => { const e = running(); if (e) e.answer(v); }, onRepl: this.onRepl, onLine: (e) => this.jump(e), onAI: (e) => this.askAI(e) });
    this.host = h('div', { class: 'ed-host' }); this.tip = new Tip(); this.codeText = new Map();
    this.tabBar = h('div', { class: 'tabs', role: 'tablist', 'aria-label': t('Open files') });
    this.explorer = h('aside', { class: 'explorer', 'aria-label': t('Files') });
    this.paneBar = h('div', { class: 'pane-bar' });
    this.paneBody = h('div', { class: 'pane-body' });
    this.panel = h('section', { class: 'panel', 'aria-label': t('Output') }, this.paneBar, this.paneBody);
    this.panel.hidden = true;
    this.keys = this.keyRow();
    this.statusBar = h('div', { class: 'status', dir: 'ltr' });
    this.work = h('div', { class: 'work' }, h('div', { class: 'code-side' }, this.tabBar, this.host, this.tip.el, this.keys), this.divider(), this.panel);
    this.el = h('div', { class: 'ide' }, this.explorer, this.work, this.statusBar);
    this.onMessage = (e) => this.fromPreview(e);
    window.addEventListener('message', this.onMessage);
    this.onResize = () => this.layout();
    window.addEventListener('resize', this.onResize);
    this.layout();
  }
  async open() {
    await this.reload();
    const first = this.p.last && this.files.has(this.p.last) ? this.p.last : ['main.py', 'index.php', 'index.html', 'script.js', ...RUNNABLE.map((k) => LANGS[k].main), 'practice.sql'].find((f) => this.files.has(f)) || [...this.files.keys()].filter(isText).sort()[0];
    const restore = (this.p.tabs || []).filter((x) => this.files.has(x) && x !== first).slice(0, 5);
    for (const x of restore) await this.openFile(x, false);
    if (first) await this.openFile(first); else this.draw();
  }
  async reload() {
    this.files.clear(); this.codeText.clear();
    for (const f of await fs.list(dirOf(this.p.id))) this.files.set(f.path, f);
    this.drawExplorer();
  }
  destroy() {
    this.dead = true;
    this.stop(); this.saveNow(); if (this.chrome) this.chrome.end();
    window.removeEventListener('message', this.onMessage); window.removeEventListener('resize', this.onResize);
    if (this.view) this.view.destroy();
    this.el.remove();
  }
  layout() {
    this.el.classList.toggle('wide', wide()); this.el.classList.toggle('split', wide() && settings.split);
    if (wide() && settings.split && this.panel.hidden && this.tabs.length) this.showPane(this.pane);
  }

  // ---- files and tabs ----
  path(f) { return `${dirOf(this.p.id)}/${f}`; }
  tab(path) { return this.tabs.find((x) => x.path === path); }
  text(path) { const x = this.tab(path); return x ? (x === this.active && this.view ? this.view.state.doc.toString() : x.state.doc.toString()) : null; }
  async read(path) { const open = this.text(path); return open !== null ? open : fs.read(this.path(path)); }
  stateOf(x, text) { return ed.makeState(text, x.path, { onEdit: () => this.edited(x), onMove: () => this.drawStatus(), keys: this.bindings(), typed: ed.langOf(x.path) === 'ts' ? this.typedFor(x.path) : null }); }
  /** What the TypeScript compiler has to know about the project. Closed files are read once. */
  typedFor(path) { return { path, tip: this.tip, web: () => this.isSite(), files: () => this.codeFiles() }; }
  isSite() { return [...this.files.keys()].some((f) => /\.html?$/i.test(f)); }
  async codeFiles() {
    const out = {}; const list = [...this.files.values()].filter((f) => !f.dir && isCode(f.path) && (f.size || 0) < 4e5).slice(0, 150);
    for (const f of list) { let s = this.text(f.path); if (s === null) { s = this.codeText.get(f.path); if (s === undefined) { try { s = await fs.read(this.path(f.path)); } catch { continue; } this.codeText.set(f.path, s); } } out[f.path] = s; }
    return out;
  }
  async openFile(path, show = true) {
    let x = this.tab(path);
    if (!x) {
      if (!isText(path)) { this.viewBinary(path); return; }
      if ((this.files.get(path) || {}).size > 1.5e6) { toast(t('This file is too large to edit here'), 'bad'); return; }
      const text = await fs.read(this.path(path));
      if (this.dead) return;
      x = { path, dirty: false, state: null };
      x.state = this.stateOf(x, text);
      this.tabs.push(x);
    }
    if (show) this.show(x);
  }
  show(x) {
    if (this.active && this.view) this.active.state = this.view.state;
    this.active = x;
    if (!this.view) this.view = ed.createEditor(this.host, x.state); else this.view.setState(x.state); if (this.onShow) setTimeout(() => { if (this.onShow && !this.dead) this.onShow(); }, 0);
    const lang = ed.langOf(x.path); if (lang !== this.keyLang) { this.keyLang = lang; const row = this.keyRow(); this.keys.replaceWith(row); this.keys = row; }
    ed.applySettings(this.view, x.path); const typed = lang === 'ts' && !settings.low; this.tip.show(typed); if (typed) this.tip.later(this.view, this.typedFor(x.path));
    this.p.last = x.path; this.p.tabs = this.tabs.map((y) => y.path);
    queued('meta/last', () => saveProjects());
    this.draw(); this.app.header();
  }
  async closeTab(x) {
    await this.save(x);
    const i = this.tabs.indexOf(x); if (i < 0) return;
    this.tabs.splice(i, 1);
    if (this.active === x) {
      const n = this.tabs[Math.min(i, this.tabs.length - 1)];
      this.active = null;
      if (n) this.show(n); else { this.view.destroy(); this.view = null; this.tip.show(false); this.draw(); }
    } else this.draw();
  }
  edited(x) {
    if (this.liveCss && this.frameOn && /\.css$/i.test(x.path)) { clearTimeout(this.cssTimer); this.cssTimer = setTimeout(() => import('./see/web.js').then((m) => m.liveEdit(this)), 60); }
    if (this.toolDraw && this.pane === 'tool' && !this.panel.hidden) { clearTimeout(this.toolTimer); this.toolTimer = setTimeout(() => { if (!this.dead && this.toolDraw && this.active === x) try { this.toolDraw(); } catch { /* the code is half written */ } }, 600); }
    if (!x.dirty) { x.dirty = true; this.drawTabs(); }
    ed.mark && this.marked && (this.marked = false);
    clearTimeout(this.saveTimer);
    this.saveTimer = setTimeout(() => this.saveNow().then(() => this.live()), 700);
    this.drawStatus();
  }
  async save(x) {
    if (!x || !x.dirty) return;
    const text = this.text(x.path); x.dirty = false;
    try {
      await queued(this.path(x.path), () => fs.write(this.path(x.path), text));
      this.codeText.set(x.path, text); const f = this.files.get(x.path) || { path: x.path }; f.size = text.length; this.files.set(x.path, f);
      const now = Date.now();
      if (now - (x.snap || 0) > 120000) { x.snap = now; snapshot(this.p.id, x.path, text, 'auto'); }
      if (now - this.p.updated > 5000) touchProject(this.p); if (this.chrome) this.chrome.saved();
    } catch (e) { x.dirty = true; toast(t('Not saved: {why}', { why: e.message }), 'bad'); }
    if (!this.dead) this.drawTabs();
  }
  saveNow() { clearTimeout(this.saveTimer); return Promise.all(this.tabs.map((x) => this.save(x))); }
  async keep() { // manual save also stores a version
    await this.saveNow();
    if (this.active) await snapshot(this.p.id, this.active.path, this.text(this.active.path), 'manual');
    toast(t('Saved'));
  }
  viewBinary(path) {
    const f = this.files.get(path); const isImg = /\.(png|jpe?g|gif|webp|bmp|ico)$/i.test(path);
    const box = h('div', { class: 'center' }, h('p', { class: 'muted' }, isImg ? t('Opening...') : t('This file type cannot be edited here.')));
    dialog(path.split('/').pop(), box, [{ label: t('Share'), run: () => { this.shareOne(path); } }]);
    if (isImg && f.size < 8e6) fs.readB64(this.path(path)).then((b) => { const ext = path.split('.').pop().toLowerCase(); box.replaceChildren(h('img', { class: 'bin-img', src: `data:image/${ext === 'jpg' ? 'jpeg' : ext};base64,${b}`, alt: path }), h('p', { class: 'muted' }, `${Math.ceil(f.size / 1024)} KB`)); });
  }

  // ---- drawing ----
  draw() {
    this.drawTabs(); this.drawExplorer(); this.drawStatus();
    this.host.classList.toggle('empty', !this.active);
    const old = this.host.querySelector('.ed-empty'); if (old) old.remove();
    if (!this.active) this.host.append(h('div', { class: 'ed-empty' }, h('p', null, t('No file is open.')), h('button', { class: 'btn primary', type: 'button', onclick: () => this.newFile() }, t('Create a file'))));
  }
  drawTabs() {
    clear(this.tabBar, wide() ? null : iconBtn('folder', t('Files'), () => this.openExplorer(), { class: 'tab-files' }),
      h('div', { class: 'tab-scroll' }, this.tabs.map((x) => h('div', { class: 'tab' + (x === this.active ? ' on' : ''), role: 'presentation' },
        h('button', { type: 'button', role: 'tab', 'aria-selected': String(x === this.active), onclick: () => this.show(x), title: x.path }, x.path.split('/').pop(), x.dirty ? h('span', { class: 'dot', 'aria-label': t('not saved yet') }) : null),
        h('button', { type: 'button', class: 'tab-x', 'aria-label': t('Close {name}', { name: x.path }), onclick: () => this.closeTab(x) }, icon('close', 15))))),
      iconBtn('plus', t('New file'), () => this.newFile()));
    const on = this.tabBar.querySelector('.tab.on'); if (on) on.scrollIntoView({ inline: 'nearest', block: 'nearest' });
  }
  drawStatus() {
    if (!this.active || !this.view) { clear(this.statusBar, h('span', null, this.p.name)); return; }
    const s = this.view.state; const pos = s.selection.main.head; const line = s.doc.lineAt(pos);
    const words = `${t('Line')} ${line.number}, ${t('column')} ${pos - line.from + 1}`;
    clear(this.statusBar, h('span', null, ed.LANG_NAME[ed.langOf(this.active.path)]), h('span', null, words), this.p.git ? h('button', { type: 'button', class: 'status-btn', onclick: () => this.app.git(this) }, icon('git', 14), this.p.git.branch) : null, h('span', { class: 'grow' }), h('span', { class: 'brand-mini' }, 'Ibtidaa Tech'));
  }
  tree() {
    const root = { dirs: new Map(), files: [] };
    for (const f of [...this.files.values()].sort((a, b) => a.path.localeCompare(b.path, undefined, { numeric: true }))) {
      const parts = f.path.split('/'); let at = root;
      const n = f.dir ? parts.length : parts.length - 1;
      for (let i = 0; i < n; i++) { if (!at.dirs.has(parts[i])) at.dirs.set(parts[i], { dirs: new Map(), files: [], path: parts.slice(0, i + 1).join('/') }); at = at.dirs.get(parts[i]); }
      if (!f.dir) at.files.push(f);
    }
    return root;
  }
  drawExplorer(target = this.explorer, after = () => {}) {
    this.openDirs = this.openDirs || new Set();
    const node = (d) => [...[...d.dirs].map(([name, x]) => h('div', { class: 'tree-dir' }, h('div', { class: 'tree-row' },
      h('button', { type: 'button', class: 'tree-name', 'aria-expanded': String(!this.openDirs.has('-' + x.path)), onclick: () => { const k = '-' + x.path; if (this.openDirs.has(k)) this.openDirs.delete(k); else this.openDirs.add(k); this.drawExplorer(target, after); } }, icon(this.openDirs.has('-' + x.path) ? 'next' : 'down', 14), icon('folder', 17), name),
      iconBtn('more', t('Options for {name}', { name }), () => this.dirMenu(x.path))), this.openDirs.has('-' + x.path) ? null : h('div', { class: 'tree-in' }, node(x)))),
      ...d.files.map((f) => h('div', { class: 'tree-row' + (this.active && this.active.path === f.path ? ' on' : '') },
        h('button', { type: 'button', class: 'tree-name', onclick: () => { this.openFile(f.path); after(); } }, icon('file', 17), f.path.split('/').pop()),
        iconBtn('more', t('Options for {name}', { name: f.path }), () => this.fileMenu(f.path))))];
    clear(target, h('div', { class: 'exp-head' }, h('h2', null, this.p.name), iconBtn('file', t('New file'), () => this.newFile()), iconBtn('folder', t('New folder'), () => this.newFolder()), iconBtn('upload', t('Add a file from this phone'), () => this.importFile())),
      this.files.size ? h('div', { class: 'tree' }, node(this.tree())) : h('p', { class: 'muted pad' }, t('This project is empty. Create a file to begin.')));
    this.sheetDraw = target === this.explorer ? this.sheetDraw : () => this.drawExplorer(target, after);
    if (target === this.explorer && this.sheetDraw) this.sheetDraw();
  }
  openExplorer() {
    const box = h('aside', { class: 'drawer files', 'aria-label': t('Files'), tabindex: '-1' });
    const api = overlay(box, { side: 'left', onClose: () => { this.sheetDraw = null; } });
    this.drawExplorer(box, () => api.close());
  }
  keyRow() {
    const own = LANGS[this.active && ed.langOf(this.active.path)]; const all = (own && own.keys) || ['Tab', '(', ')', '[', '{', '"', "'", ':', '=', ';', '<', '>', '/', '_', '#', '+', '-', '*', '!', '&', '|', '%', ',', '.', '$', '`', '\\'];
    const btn = (k, label, ic, big) => h('button', { type: 'button', class: 'key' + (big ? ' big' : ''), 'aria-label': label || k, onpointerdown: (e) => e.preventDefault(), onclick: () => this.view && ed.keyTap(this.view, k) }, ic ? icon(ic, 18) : k);
    return h('div', { class: 'keyrow', role: 'toolbar', 'aria-label': t('Coding keys'), dir: 'ltr' }, btn('Undo', t('Undo'), 'undo'), btn('Redo', t('Redo'), 'redo'), all.map((k) => btn(k, k === 'Tab' ? t('Tab') : '', null, k === 'Tab')), btn('Left', t('Left'), 'back'), btn('Right', t('Right'), 'next'), btn('Up', t('Up'), 'up'), btn('Down', t('Down'), 'down'), btn('Comment', t('Comment line'), 'info'), btn('Suggest', t('Suggestions'), 'bulb'));
  }
  divider() {
    const el = h('div', { class: 'divider', role: 'separator', tabindex: '0', 'aria-label': t('Resize output') });
    const set = (v) => { this.ratio = Math.max(0.15, Math.min(0.85, v)); this.work.style.setProperty('--ratio', this.ratio); };
    el.addEventListener('pointerdown', (e) => {
      el.setPointerCapture(e.pointerId); this.el.classList.add('dragging');
      const move = (m) => { const r = this.work.getBoundingClientRect(); set(this.el.classList.contains('split') ? (r.right - m.clientX) / r.width : (r.bottom - m.clientY) / r.height); };
      const up = () => { el.removeEventListener('pointermove', move); this.el.classList.remove('dragging'); };
      el.addEventListener('pointermove', move); el.addEventListener('pointerup', up, { once: true }); el.addEventListener('pointercancel', up, { once: true });
    });
    el.addEventListener('keydown', (e) => { const d = { ArrowUp: 0.05, ArrowLeft: 0.05, ArrowDown: -0.05, ArrowRight: -0.05 }[e.key]; if (d) { e.preventDefault(); set((this.ratio || 0.5) + d); } });
    return el;
  }

  // ---- file actions ----
  async newFile(dir = this.active ? dirname(this.active.path) : '', start = '') {
    const n = await promptBox(t('New file'), t('File name, for example main.py'), dir + start, t('Create'), t('Cancel'), (v) => nameError(v) || (this.files.has(v) ? TAKEN() : ''));
    if (!n) return;
    const body = /\.html?$/i.test(n) ? '<!DOCTYPE html>\n<html lang="en">\n<head>\n  <meta charset="UTF-8">\n  <meta name="viewport" content="width=device-width, initial-scale=1">\n  <title>My page</title>\n</head>\n<body>\n\n</body>\n</html>\n' : '';
    await this.try(async () => { await fs.write(this.path(n), body); await this.reload(); await this.openFile(n); });
  }
  async newFolder(dir = '') {
    const n = await promptBox(t('New folder'), t('Folder name'), dir, t('Create'), t('Cancel'), (v) => nameError(v) || ([...this.files.keys()].some((f) => f === v || f.startsWith(v + '/')) ? TAKEN() : ''));
    if (n) await this.try(async () => { await fs.mkdir(this.path(n)); await this.reload(); });
  }
  async importFile(dir = '') {
    await this.try(async () => {
      const f = await pickFile(); if (!f) return;
      let name = dir + f.name.replace(/[\\/:*?"<>|]/g, '_'); let i = 1; const orig = name;
      while (this.files.has(name)) { const d = orig.lastIndexOf('.'); name = d > 0 ? `${orig.slice(0, d)}-${i++}${orig.slice(d)}` : `${orig}-${i++}`; }
      await fs.writeB64(this.path(name), f.data); await this.reload(); toast(t('Added {name}', { name }));
      if (isText(name)) await this.openFile(name);
    });
  }
  async try(f) { try { await f(); } catch (e) { toast(e.message, 'bad'); } }
  dirMenu(path) {
    menu(path, [{ icon: 'file', label: t('New file here'), run: () => this.newFile(path + '/') }, { icon: 'upload', label: t('Add a file from this phone'), run: () => this.importFile(path + '/') }, { icon: 'edit', label: t('Rename'), run: () => this.rename(path, true) }, { icon: 'trash', label: t('Delete'), danger: true, run: () => this.remove(path, true) }]);
  }
  fileMenu(path) {
    menu(path, [{ icon: 'edit', label: t('Rename'), run: () => this.rename(path) }, { icon: 'copy', label: t('Duplicate'), run: () => this.duplicate(path) }, isText(path) ? { icon: 'clock', label: t('Version history'), run: () => this.history(path) } : null, { icon: 'share', label: t('Share this file'), run: () => this.shareOne(path) }, { icon: 'save', label: t('Save to this phone'), run: () => this.saveOne(path) }, { icon: 'trash', label: t('Delete'), danger: true, run: () => this.remove(path) }]);
  }
  async rename(path, isDir) {
    const n = await promptBox(t('Rename'), t('New name'), path, t('Rename'), t('Cancel'), (v) => nameError(v) || (v !== path && [...this.files.keys()].some((f) => f === v || f.startsWith(v + '/')) ? TAKEN() : ''));
    if (!n || n === path) return;
    await this.try(async () => {
      await this.saveNow(); await fs.move(this.path(path), this.path(n));
      for (const x of [...this.tabs]) {
        const to = x.path === path ? n : isDir && x.path.startsWith(path + '/') ? n + x.path.slice(path.length) : null; if (!to) continue;
        const text = this.text(x.path); x.path = to; x.state = this.stateOf(x, text);
        if (x === this.active) { this.active = null; this.view.setState(x.state); this.active = x; ed.applySettings(this.view, to); this.p.last = to; }
      }
      await this.reload(); this.draw(); this.app.header(); saveProjects();
    });
  }
  async duplicate(path) {
    await this.try(async () => { await this.saveNow(); const d = path.lastIndexOf('.'); const cut = d > path.lastIndexOf('/') + 1 ? d : path.length; let i = 1; let n; do { n = `${path.slice(0, cut)}-copy${i > 1 ? i : ''}${path.slice(cut)}`; i++; } while (this.files.has(n)); await fs.copy(this.path(path), this.path(n)); await this.reload(); await this.openFile(n); });
  }
  async remove(path, isDir) {
    if (!(await confirmBox(t('Delete {name}?', { name: path }), isDir ? t('The folder and everything inside it will be deleted.') : t('The file will be deleted from this project.'), t('Delete'), t('Cancel'), true))) return;
    await this.try(async () => {
      for (const x of this.tabs.filter((y) => y.path === path || (isDir && y.path.startsWith(path + '/')))) { if (!isDir) await snapshot(this.p.id, x.path, this.text(x.path), 'delete'); x.dirty = false; await this.closeTab(x); }
      await fs.remove(this.path(path)); await this.reload(); toast(t('Deleted'));
    });
  }
  async shareOne(path) { await this.try(async () => { await this.saveNow(); await shareFile(path.split('/').pop(), isText(path) ? 'text/plain' : 'application/octet-stream', await fs.readB64(this.path(path))); }); }
  async saveOne(path) { await this.try(async () => { await this.saveNow(); if (await saveFile(path.split('/').pop(), 'application/octet-stream', await fs.readB64(this.path(path)))) toast(t('Saved to this phone')); }); }
  async exportZip(share) {
    await this.try(async () => { await this.saveNow(); const b = await zipProject(this.p); const name = `${this.p.name}.zip`; if (share) await shareFile(name, 'application/zip', b); else if (await saveFile(name, 'application/zip', b)) toast(t('Saved to this phone')); });
  }
  quickOpen() {
    const input = h('input', { type: 'search', placeholder: t('Type part of a file name'), autofocus: true, 'aria-label': t('Find a file') }); const list = h('div', { class: 'quick' }); let api;
    const draw = () => { const q = input.value.toLowerCase(); clear(list, [...this.files.values()].filter((f) => !f.dir && f.path.toLowerCase().includes(q)).slice(0, 30).map((f) => h('button', { type: 'button', class: 'sheet-item', onclick: () => { api.close(); this.openFile(f.path); } }, icon('file', 18), f.path))); };
    input.addEventListener('input', draw); input.addEventListener('keydown', (e) => { if (e.key === 'Enter') { const b = list.querySelector('button'); if (b) b.click(); } }); draw();
    dialog(t('Open file'), h('div', null, input, list), [], { ref: (a) => { api = a; } });
  }

  // ---- history ----
  async history(path = this.active && this.active.path) {
    if (!path) return;
    await this.saveNow();
    const items = (await historyList(this.p.id)).filter((x) => x.path === path); let api;
    const why = { auto: t('while editing'), manual: t('saved by you'), run: t('before a run'), delete: t('before deleting'), restore: t('before restoring'), format: t('before formatting') };
    const fmt = new Intl.DateTimeFormat(settings.lang === 'hi' ? 'hi-IN' : 'en-IN', { day: 'numeric', month: 'short', hour: 'numeric', minute: '2-digit' });
    dialog(t('Version history'), h('div', null, h('p', { class: 'muted' }, path), items.length ? items.map((x) => h('button', { type: 'button', class: 'sheet-item', onclick: () => { api.close(); this.compare(path, x, fmt.format(x.at)); } }, icon('clock', 18), h('span', null, fmt.format(x.at), h('small', null, `${why[x.why] || ''}, ${t('{n} characters', { n: x.size })}`)))) : h('p', null, t('No versions yet. A version is kept each time you run, and while you edit.'))), [], { ref: (a) => { api = a; }, class: 'tall' });
  }
  async compare(path, item, when) {
    const old = await historyText(this.p.id, item.id); const now = await this.read(path).catch(() => ''); const box = h('div', { class: 'diff' });
    if (old === now) box.append(h('p', { class: 'pad' }, t('This version is the same as the file now.')));
    setTimeout(() => { if (old !== now) ed.diffView(box, now, old, path); }, 0);
    const yes = await dialog(when, h('div', null, h('p', { class: 'muted' }, t('Green lines are in this old version. Red lines are in the file now.')), box), [{ label: t('Close'), value: false }, { label: t('Restore this version'), value: true, kind: 'primary' }], { class: 'full' });
    if (!yes) return;
    await snapshot(this.p.id, path, now, 'restore');
    if (this.tab(path)) { this.show(this.tab(path)); ed.setText(this.view, old); await this.saveNow(); } else { await fs.write(this.path(path), old); await this.reload(); await this.openFile(path); }
    toast(t('Version restored'));
  }

  // ---- for the tools ----
  /** Replaces the text of a file. In an open file Undo brings the old text back. */
  async replaceText(path, text) { if (this.active && this.active.path === path) { ed.setText(this.view, text); await this.saveNow(); } else { snapshot(this.p.id, path, await this.read(path), 'run'); await this.writeFile(path, text); } }
  async writeFile(path, text) { await this.saveNow(); await fs.write(this.path(path), text); this.codeText.delete(path); const x = this.tab(path); if (!this.files.has(path)) await this.reload(); else this.files.get(path).size = text.length; if (x) await this.refreshOpen([path]); }
  /** Adds a file under a free name and opens it. Gives the name. */
  async addFile(path, text, show = true) { const d = path.lastIndexOf('.'); let n = path; let i = 2; while (this.files.has(n)) n = `${path.slice(0, d)}${i++}${path.slice(d)}`; await this.writeFile(n, text); if (show) { await this.openFile(n); toast(`Added ${n}`); if (!wide()) this.togglePanel(false); this.app.header(); } return n; }

  // ---- format ----
  async format() {
    if (!this.active) return;
    const lang = ed.langOf(this.active.path); const code = this.text(this.active.path); let out;
    try {
      if (lang === 'py') { if (!engines.py.warm) toast(t('Preparing Python...')); const r = await engines.py.run({ job: 'format', code }, {}, 60000); if (r.stopped) return; if (!r.ok) throw new Error(r.error); out = r.code; } else if (['js', 'html', 'css', 'json', 'md', 'php'].includes(lang)) { const { formatWeb } = await import('./format.js'); out = await formatWeb(code, lang); } else if (lang === 'ts') { const r = await engines.ts.mind.ask('format', { code, size: Math.min(settings.tabSize, 2) }); if (!r.ok) throw new Error(r.error); out = r.code; } else if (lang === 'go') { if (running()) { toast(t('Stop the program first')); return; } if (!engines.go.warm) toast(t(LANGS.go.wait)); const r = await engines.go.run({ job: 'format', path: this.active.path, files: [...(await this.texts((f) => f.endsWith('.go')))].map(([path, text]) => ({ path, text })) }, {}, 60000); if (r.stopped) return; if (r.error) { this.markError(r.error, this.active.path); throw new Error(`${r.error.line ? t('line {n}', { n: r.error.line }) + ': ' : ''}${r.error.msg}`); } out = r.code; } else if (LANGS[lang] && LANGS[lang].compiler) out = indentBraces(code, settings.tabSize); else { toast(t('This kind of file cannot be formatted')); return; }
    } catch (e) { toast(t('Fix this first: {why}', { why: e.message.split('\n')[0] }), 'bad'); return; }
    if (out === code) { toast(t('Already neat')); return; }
    await snapshot(this.p.id, this.active.path, code, 'format'); ed.setText(this.view, out); toast(t('Formatted'));
  }

  // ---- running ----
  target() {
    const a = this.active && this.active.path; const lang = a ? ed.langOf(a) : '';
    const pages = [...this.files.keys()].filter((f) => /\.html?$/i.test(f)).sort((x, y) => (x === 'index.html' ? -1 : y === 'index.html' ? 1 : x.localeCompare(y)));
    if (/\.h$/i.test(a || '') && ![...this.files.keys()].some((f) => f.endsWith('.c'))) { const main = this.mainFile('cpp', a); if (main) return { kind: 'cpp', file: main }; } // a header in a C++ project
    if (lang === 'php') return { kind: 'php', file: a };
    const go = [...this.files.keys()].filter((f) => f.endsWith('.go')); if (go.length && (lang === 'go' || this.files.has('go.mod') || this.files.has('main.go'))) return { kind: 'go', file: lang === 'go' ? a : this.files.has('main.go') ? 'main.go' : go.sort()[0] };
    if (LANGS[lang] && LANGS[lang].compiler) { const main = this.mainFile(lang, a); return main ? { kind: lang, file: main } : { kind: lang, file: a }; }
    if (lang === 'py' || lang === 'sql') return { kind: lang, file: a };
    if (lang === 'html' && /\.html?$/i.test(a)) return { kind: 'web', file: a };
    if (hasPhp(this.files.keys()) && (this.files.has('index.php') || !pages.length) && !/^(js|ts)$/.test(this.files.has('index.php') ? '' : lang)) return { kind: 'php', file: ['index.php', 'main.php'].find((f) => this.files.has(f)) || [...this.files.keys()].filter(isPhp).sort()[0] };
    if (lang === 'ts' && !pages.length) { const main = /\.d\.[cm]?ts$/i.test(a) ? [...this.files.keys()].filter(isTs).sort((x) => (x === LANGS.ts.main ? -1 : 1))[0] : a; if (main) return { kind: 'ts', file: main }; } // a file with types only
    if (lang === 'js' && !pages.length) return { kind: 'js', file: a };
    if (pages.length) return { kind: 'web', file: pages[0] };
    for (const k of RUNNABLE) { const p = [...this.files.keys()].filter((f) => f.endsWith('.' + LANGS[k].ext[0])).sort((x) => (x === LANGS[k].main ? -1 : 1))[0]; if (p) return { kind: k, file: p }; }
    return null;
  }
  /** A PHP file is a web page or a program. A file that others take in is run through them. */
  async phpTarget(file, as) {
    if (as) return { kind: as === 'web' ? 'web' : 'php', file };
    const texts = await this.texts(isPhp); const base = (f) => f.split('/').pop(); const takes = (f, g) => f !== g && parts(texts.get(f) || '').some((p) => base(p) === base(g)); const seen = new Set();
    while (!seen.has(file)) { seen.add(file); if (/^(index|main)\.php$/i.test(base(file))) break; const by = [...texts.keys()].filter((f) => !seen.has(f) && takes(f, file)).sort((a, b) => /index|main/i.test(b) - /index|main/i.test(a) || a.localeCompare(b))[0]; if (by) file = by; }
    return { kind: isWebPhp(texts.get(file) || '') || [...texts].some(([f, s]) => takes(file, f) && isWebPhp(s)) ? 'web' : 'php', file };
  }
  /** A Go file belongs to a program or a package. A package is run through the program of the project. */
  async goTarget(file) {
    return { kind: 'go', ...goEntry(await this.texts((f) => f.endsWith('.go')), file) };
  }
  /** The text of all files that fit, as they are in the editor. */
  async texts(want) { const out = new Map(); for (const f of [...this.files.values()].filter((x) => !x.dir && want(x.path) && (x.size || 0) < 4e5).slice(0, 80)) { let s = this.text(f.path); if (s === null) s = this.codeText.get(f.path); if (s === undefined) { s = await fs.read(this.path(f.path)); this.codeText.set(f.path, s); } out.set(f.path, s); } return out; }
  /** A header, or a file without main(), is run through the project's main file. */
  mainFile(lang, a) {
    const src = '.' + LANGS[lang].ext[0]; const own = (f) => { const x = this.tab(f); const s = x ? this.text(f) : ''; return /(^|[;}\s])main\s*\(/.test(s); };
    if (a.endsWith(src) && own(a)) return a;
    return [...this.files.keys()].filter((f) => f.endsWith(src) && f !== a).sort((x) => (x === LANGS[lang].main ? -1 : 1))[0];
  }
  get busy() { return !!running() || (this.pane === 'preview' && this.frameOn); }
  async run({ trace = false, as } = {}) {
    if (running()) { this.stop(); return; }
    let target = this.target(); if (target && target.kind === 'php') target = await this.phpTarget(target.file, as); if (target && target.kind === 'go') target = await this.goTarget(target.file);
    if (!target) { toast(t('Open a program or a web page to run'), 'bad'); return; }
    if (trace && target.kind === 'web' && isPhp(target.file)) { try { await (await import('./see/phptools.js')).tracePage(this, trace, target.file); } catch (e) { toast(e.message, 'bad'); } return; }
    if (trace && target.kind === 'web' && !this.site) { const { tracePage } = await import('./see/script.js'); try { await tracePage(this, trace); } catch (e) { toast(e.message, 'bad'); } return; }
    if (trace && !(LANGS[target.kind] || {}).trace) { toast(t('Step by step is for programs')); return; }
    await this.saveNow(); markActive(1);
    if (this.view) ed.mark(this.view, null);
    if (this.active) snapshot(this.p.id, this.active.path, this.text(this.active.path), 'run');
    if (!wide() && document.activeElement) document.activeElement.blur();
    if (target.kind === 'web') return this.runWeb(target.file);
    if (target.kind === 'sql') return this.runSql(target.file);
    return this.runCode(target, trace);
  }
  async projectFiles(filter) {
    const out = [];
    for (const f of this.files.values()) {
      if (f.dir || !filter(f)) continue;
      if (isText(f.path)) out.push({ path: f.path, text: await this.read(f.path) }); else out.push({ path: f.path, bytes: fromB64(await fs.readB64(this.path(f.path))) });
    }
    return out;
  }
  /** Pictures of programs that use graphics.h, or windows of Swing. */
  async drawn(m) { if (this.picture && this.picture.for === this.runs) { this.picture.draw(m); return; } this.waiting = m; if (this.picturing) return; this.picturing = true; const { picture } = await import('./see/native.js'); this.picture = picture(this); this.picture.for = this.runs; this.picturing = false; this.picture.draw(this.waiting); if (this.con.asking) this.picture.ask(); }
  /** The windows of a Java program. */
  async windows(m) { this.wins = this.wins && this.wins.run === this.runs ? this.wins : { run: this.runs, wait: import('./see/swing.js') }; const w = this.wins; const { windowsOf } = await w.wait; if (this.wins !== w || w.over) return; w.view = w.view || windowsOf(this, engines.java); if (m.type === 'dialog') w.view.dialog(m.n, m.json); else w.view.draw(m.json); }
  async runCode({ kind, file, server }, trace) {
    this.runs = (this.runs || 0) + 1; this.picture = null; this.con.clear(); this.showPane('console'); this.steps = null; if (this.frameOn && kind === 'go') { this.frame.src = 'about:blank'; this.frameOn = false; }
    const code = await this.read(file); const E = engines[kind]; const c = this.con; const began = Date.now(); const lang = LANGS[kind];
    this.con.cb.lang = kind; this.con.cb.onEnd = lang.compiler ? () => { E.endInput(); } : null; this.con.cb.onRepl = lang.repl ? this.onRepl : null; this.con.stopAsking(); if (settings.lastLang !== kind) setSetting('lastLang', kind);
    if (kind === 'js') {
      const g = guardJs(code, false);
      if (g.error) { c.error({ ...g.error, file, text: `SyntaxError: ${g.error.msg}` }, 'js'); this.markError(g.error, file); this.finish(); return; }
    }
    if (kind === 'java' && this.p.min_java) { const { tooNew } = await import('./see/versions.js'); const e = tooNew(code, 'java', this.p.min_java, file); if (e) { c.error(e, kind); this.markError(e, file); this.finish(); return; } }
    if (!E.warm) c.note(t(lang.wait || 'Starting...'), 'dim start');
    const files = kind !== 'js' ? await this.projectFiles((f) => (f.size || 0) < 8e6) : Object.fromEntries((await this.projectFiles((f) => /\.(js|json)$/i.test(f.path))).map((f) => [f.path, f.text]));
    let run = code; if (kind === 'js' && trace) { const { instrument } = await import('./see/jstrace.js'); run = instrument(code, { file }).code; for (const f of Object.keys(files)) if (f !== file && /\.[cm]?js$/i.test(f)) files[f] = instrument(files[f], { file: f }).code; }
    let table; const look = trace === 'look'; if (kind === 'php' && trace) { const { recordPhp, lookPhp } = await import('./see/phptrace.js'); const m = (look ? lookPhp : recordPhp)([[file, code], ...files.filter((f) => f.path !== file && f.text !== undefined && isPhp(f.path)).map((f) => [f.path, f.text])]); table = m.table; run = m.files.get(file); for (const f of files) if (m.files.has(f.path)) f.text = m.files.get(f.path); }
    const p = E.run({ look, job: 'run', lang: kind, files, entry: file, code: run, trace: look ? false : table || trace, std: this.p.std && this.p.std[kind], server, stdin: this.preset ? this.preset.split('\n') : [] }, {
      out: (m) => c.write(m.text), err: (m) => c.write(m.text, 'err'), warn: (m) => c.write(m.text, 'warn'), echo: (m) => c.write(m.text + '\n', 'in'), image: (m) => c.image(m.b64), draw: (m) => this.drawn(m), window: (m) => this.windows(m), dialog: (m) => this.windows(m), clear: () => c.clear(), ask: () => { c.ask(); if (this.picture) this.picture.ask(); },
      files: (m) => { this.keeping = (this.keeping || Promise.resolve()).then(() => (this.dead ? null : this.keepFiles(m.files))).catch((e) => toast(e.message, 'bad')); },
      ready: () => { const s = c.log.querySelector('.start'); if (s) s.remove(); }, status: (m) => { if (m.text === 'running' && server) this.openSite(E); if (m.text === 'packages') c.note(t('Loading NumPy, Pandas or Matplotlib...'), 'dim start'); else { const s = c.log.querySelector('.start'); if (s) s.remove(); } },
    });
    this.app.header();
    let r;
    try { r = await p; } catch (e) { c.note(t('The engine stopped: {why}', { why: e.message }), 'bad'); this.finish(); return; }
    if (this.dead) return;
    c.stopAsking(); if (this.wins) { this.wins.over = true; if (this.wins.view) this.wins.view.end(); }
    this.lastRun = { file, code, output: c.text, images: c.images || [], error: r.error, stopped: r.stopped, at: Date.now(), web: !!server }; if (server) { this.frameOn = false; if (this.frame) this.frame.src = 'about:blank'; this.showPane('console'); }
    if (r.stopped) c.note(t('Stopped.'), 'dim');
    else {
      if (r.files && r.files.length) { await this.keepFiles(r.files); for (const [gone, text] of [[false, 'Saved by the program: {names}'], [true, 'Deleted by the program: {names}']]) { const names = r.files.filter((f) => !!f.gone === gone).map((f) => f.path).join(', '); if (names) c.note(t(text, { names }), 'dim'); } }
      if (r.seen) { const { showArrays } = await import('./see/phptools.js'); showArrays(this, r.seen, table); }
      if (r.memory) { const { memoryReport } = await import('./see/native.js'); memoryReport(this, r); }
      if (r.error && r.error.type !== 'StepLimit') { c.error(r.error, kind); this.markError(r.error, file); } else c.note(`${t('Finished in {n} s', { n: ((Date.now() - began) / 1000).toFixed(1) })}${r.exit ? `, ${t('exit code')} ${r.exit}` : ''}`, 'dim');
      if (!r.error) c.warnings(r.warnings, kind);
      if (trace && r.steps && r.steps.length && !r.steps.some((x) => x.line)) c.note('Write some code first.', 'dim'); else if (trace && r.steps && r.steps.length) { if (r.error && r.error.type === 'StepLimit') c.note(t('Only the first {n} steps were recorded.', { n: r.steps.length }), 'dim'); this.openSteps({ steps: r.steps, nodes: r.nodes, lanes: r.lanes, life: r.life, text: r.text, lang: kind, code: kind === 'js' ? Object.values(files).join('\n') || code : [code, ...files.filter((f) => f.text && f.path !== file && ed.langOf(f.path) === kind).map((f) => f.text)].join('\n') }, trace === true ? undefined : trace); }
    }
    this.finish();
  }
  /** Files that a program wrote or deleted. */
  async keepFiles(list) {
    for (const f of list) if (!f.gone) await fs.writeB64(this.path(f.path), toB64(f.bytes)); else { const x = this.tab(f.path); if (x) { x.dirty = false; await this.closeTab(x); } if (await fs.exists(this.path(f.path))) await fs.remove(this.path(f.path)); }
    await this.reload(); await this.refreshOpen(list.filter((f) => !f.gone).map((f) => f.path));
  }
  /** The preview of a program that is a web server. */
  async openSite(engine) {
    const pid = this.p.id; const dir = `preview/${pid}`; if (await fs.exists(dir)) await fs.remove(dir); await fs.write(`${dir}/__server`, '1'); if (this.dead || !engine.job) return;
    this.makeFrame(); const at = this.again && this.site instanceof GoSite ? this.site.at : ''; this.again = false; if (!this.addr) { this.addr = addressBar((path) => { if (this.frameOn) this.frame.src = originOf(this.p.id) + path; }); this.sizes.after(this.addr.el); } this.addr.el.hidden = false; this.site = new GoSite({ pid, engine, has: (f) => this.files.has(f), moved: (url) => this.addr.show(url) }); this.addr.show(at || originOf(pid) + '/'); this.page = null; this.webErrors = 0; this.frameOn = true; this.goText = JSON.stringify([...(await this.texts((f) => f.endsWith('.go')))]); this.frame.src = at || originOf(pid) + '/'; this.showPane('preview'); this.app.header(); if (this.chrome) this.chrome.saved();
  }
  /** The round arrow: loads the page again. A Go program that was changed starts again. */
  async reloadPage() {
    await this.saveNow(); if (!(this.site instanceof GoSite)) { this.runWeb(this.page, false, true); return; } const e = running(); const now = JSON.stringify([...(await this.texts((f) => f.endsWith('.go')))]);
    if (e && now !== this.goText) { e.stop(); await new Promise((r) => { setTimeout(r, 60); }); this.again = true; this.run(); return; } if (this.frameOn) this.frame.src = this.site.at || originOf(this.p.id) + '/';
  }
  finish() { if (!this.dead) { this.app.header(); this.drawPaneBar(); if (this.chrome) this.chrome.saved(); } }
  async openInChrome() { try { await (await import('./see/chrome.js')).openInChrome(this); } catch (e) { toast(e.message, 'bad'); if (window.__ctTest) throw e; } }
  async refreshOpen(paths) { for (const path of paths) { const x = this.tab(path); if (!x) continue; const text = await fs.read(this.path(path)); if (x === this.active) ed.setText(this.view, text); else x.state = this.stateOf(x, text); x.dirty = false; } }
  markError(err, file) {
    const f = err.file || file;
    if (err.line && this.active && this.active.path === f) { ed.mark(this.view, err.line, 'ct-err-line'); }
  }
  async jump(err) {
    if (err.file && (!this.active || this.active.path !== err.file) && this.files.has(err.file)) await this.openFile(err.file);
    if (!this.view) return;
    if (!wide()) this.togglePanel(false);
    ed.mark(this.view, err.line, 'ct-err-line'); ed.goTo(this.view, err.line);
  }
  async askAI(err) { const f = (err.file && this.files.has(err.file) && err.file) || (this.lastRun && this.lastRun.file) || (this.active && this.active.path); explainWithAI({ code: await this.read(f), error: err.text || `${err.type}: ${err.msg}`, lang: ed.LANG_NAME[ed.langOf(f)], path: f }); }
  stop() {
    const e = running();
    if (e) { e.stop(); return; }
    if (this.frameOn) { this.frame.src = 'about:blank'; this.frameOn = false; this.app.header(); this.drawPaneBar(); }
  }
  async repl(code) {
    if (running()) return;
    if (this.pane === 'console' && this.con.cb.lang === 'web' && this.frameOn) { this.frame.contentWindow.postMessage({ takhti: 1, type: 'eval', code }, '*'); return; }
    const kind = this.con.cb.lang === 'js' ? 'js' : 'py'; const E = engines[kind]; const c = this.con;
    if (!E.warm) c.note(t('Starting...'), 'dim start');
    const p = E.run({ job: 'repl', code }, { out: (m) => c.write(m.text), err: (m) => c.write(m.text, 'err'), image: (m) => c.image(m.b64), ask: () => c.ask(), ready: () => { const s = c.log.querySelector('.start'); if (s) s.remove(); }, status: () => {} });
    this.app.header();
    try { const r = await p; if (r.error) c.write(r.error.text + '\n', 'err'); if (r.stopped) c.note(t('Stopped.'), 'dim'); } catch (e) { c.note(e.message, 'bad'); }
    this.finish();
  }

  // ---- web preview ----
  /** The little server behind a PHP site. */
  phpSite() {
    return new PhpSite({
      pid: this.p.id, files: () => this.projectFiles((f) => (f.size || 0) < 8e6), saved: async (list) => { if (!this.dead) await this.keepFiles(list); },
      note: (e) => { if (this.dead) return; if (e.soft) { this.con.write(e.text + (e.file ? ` in ${e.file} on line ${e.line}` : '') + '\n', 'warn'); this.con.warnings([e], 'php'); this.webErrors++; } else if (++this.webErrors <= 20) this.con.error(e, 'php'); this.markError(e, this.page); this.drawPaneBar(); },
    });
  }
  async phpAnswer(m) {
    const site = this.site; const from = originOf(this.p.id); let ok = false; try { ok = new URL(m.url).origin === from; } catch { /* not an address */ } if (!site || !ok) return;
    const { id } = m; const late = setTimeout(() => { if (!this.dead) this.app.header(); }, 250); const a = await site.answer(m); clearTimeout(late); if (this.dead || this.site !== site || !this.frameOn) return; this.frame.contentWindow.postMessage({ takhti: 1, type: 'php', id, ...a }, from); this.app.header();
  }
  makeFrame() {
    if (!this.frame) {
      this.frame = h('iframe', { class: 'frame', title: t('Web preview'), sandbox: 'allow-scripts allow-same-origin allow-forms allow-modals allow-popups allow-popups-to-escape-sandbox', allow: 'fullscreen' });
      this.frameBox = h('div', { class: 'frame-box' }, this.frame);
      this.sizes = h('div', { class: 'sizes', role: 'group', 'aria-label': t('Screen size') });
      this.previewPane = h('div', { class: 'preview' }, this.sizes, this.frameBox);
      new ResizeObserver(() => this.fitFrame()).observe(this.frameBox);
    }
  }
  async runWeb(file, quiet, again) {
    this.makeFrame(); if (this.addr) this.addr.el.hidden = true; const php = hasPhp(this.files.keys()); if (!php) this.site = null; else if (!this.site || this.site instanceof GoSite) this.site = this.phpSite(); if (this.site) this.site.hooks = this.hooks;
    this.page = file; this.con.cb.onRepl = this.onRepl; this.con.cb.onEnd = null; this.con.clear(); this.con.cb.lang = 'web'; this.webErrors = 0;
    const src = await this.projectFiles((f) => /\.(html?|[cm]?jsx?|[cm]?tsx?)$/i.test(f.path) && (f.size || 0) < 3e6); const typed = src.some((f) => isTs(f.path)); if (typed && !engines.ts.warm && !quiet) { this.showPane('console'); this.con.note(t(LANGS.ts.wait), 'dim start'); }
    // A live refresh and a tap on Run may come together. They take turns, and only the last one is shown.
    const turn = (this.webTurn = (this.webTurn || 0) + 1); const make = async () => { const site = await buildSite(src); return { place: site.place, problems: [...site.problems, ...(await preparePreview(this.p.id, site.files, php, this.hooks))] }; }; this.webLine = (this.webLine || Promise.resolve()).catch(() => {}).then(make);
    let made; try { made = await this.webLine; } catch (e) { this.con.note(t('The engine stopped: {why}', { why: e.message }), 'bad'); return; } if (turn !== this.webTurn) { this.loud = this.loud || !quiet; return; }
    if (this.loud) quiet = false; this.loud = false; this.place = made.place; const { problems } = made; const start = this.con.log.querySelector('.start'); if (start) start.remove();
    if (this.dead) return;
    for (const x of problems.slice(0, 20)) if (!x.soft) { this.con.error({ ...x, text: x.text || `${x.type}: ${x.msg}` }, /^TS\d/.test(x.type) ? 'ts' : 'js'); this.webErrors++; this.markError(x, x.file); }
    this.frameOn = true;
    const at = `${originOf(this.p.id)}/${file.split('/').map(encodeURIComponent).join('/')}`; if (this.site) { this.site.loaded = null; this.site.held = null; if (!quiet && !again) this.site.at = ''; } // PHP sees the address, so nothing is added to it
    this.frame.src = this.site ? this.site.at || at : `${at}?v=${Date.now()}`;
    if (!quiet || this.panel.hidden) this.showPane('preview'); else this.drawPaneBar();
    this.lastRun = { file, code: await this.read(file), output: '', images: [], error: null, at: Date.now(), web: true };
    this.app.header();
  }
  live() { if (this.liveCss && this.active && /\.css$/i.test(this.active.path)) return; if (!settings.live || settings.low || !this.frameOn || this.panel.hidden || this.dead) return; clearTimeout(this.liveTimer); this.liveTimer = setTimeout(() => { if (this.site instanceof GoSite) return; if (this.frameOn && this.active && ['html', 'css', 'js', 'ts', 'json'].includes(ed.langOf(this.active.path))) this.runWeb(this.page, true); else if (this.site && this.frameOn && this.active && isPhp(this.active.path)) this.livePhp(); }, 400); }
  /** A half-written PHP file would only show a mistake, so the page waits until PHP can read it. */
  async livePhp() { if (running()) return; const r = await engines.php.run({ job: 'check', code: this.text(this.active.path) }, {}, 5000).catch(() => null); if (r && r.ok && this.frameOn && !this.dead) this.runWeb(this.page, true); }
  fromPreview(e) {
    if (!this.frame || e.source !== this.frame.contentWindow || !e.data || e.data.takhti !== 1) return;
    const m = e.data;
    if (m.type === 'tool') { this.fromTool(m); return; } if (m.type === 'net') { if (this.onNet) this.onNet(m); return; }
    if (m.type === 'php') { this.phpAnswer(m); return; }
    if (m.type === 'log') this.con.write(String(m.text).slice(0, 20000) + '\n', m.level === 'err' ? 'err' : m.level === 'warn' ? 'warn' : 'out');
    else if (m.type === 'clear') this.con.clear(); else if (m.type === 'loaded') { this.pageReady = true; if (this.onPage) this.onPage(m); }
    else if (m.type === 'error' && m.error) { const er = { type: String(m.error.type), msg: String(m.error.msg), text: String(m.error.text), line: +m.error.line || null, file: m.error.file ? String(m.error.file) : null }; Object.assign(er, this.place ? this.place(er.file, er.line) : null); if (++this.webErrors <= 20) { if (er.type !== 'SyntaxError' || !this.con.text.includes('SyntaxError')) this.con.error(er, er.file && isTs(er.file) ? 'ts' : 'js'); this.markError(er, this.page); } }
    this.lastRun && (this.lastRun.output = this.con.text);
    this.drawPaneBar();
  }
  // ---- the tools inside the page, see see/page-tools.js ----
  fromTool(m) { if (m.event) { if (this.onTool) this.onTool(m.event, m.data); return; } const f = this.asked && this.asked.get(m.id); if (f) { this.asked.delete(m.id); if (m.error) f[1](new Error(m.error)); else f[0](m.value); } }
  /** Calls a tool in the page of the preview. */
  async inPage(fn, ...args) {
    if (!this.frameOn) throw new Error('Run the website first'); if (!this.pageTools) this.pageTools = await (await fetch('/page-tools.js')).text(); const w = this.frame.contentWindow; this.asked = this.asked || new Map(); const id = `t${(this.askedN = (this.askedN || 0) + 1)}`;
    return new Promise((ok, no) => { this.asked.set(id, [ok, no]); setTimeout(() => { if (this.asked.delete(id)) no(new Error('The page did not answer. Run it again.')); }, 6000); w.postMessage({ takhti: 1, type: 'eval', code: this.pageTools + ';undefined' }, '*'); w.postMessage({ takhti: 1, type: 'tool', id, fn, args }, '*'); });
  }
  /** Runs the website with what a tool needs in it, and waits until it is there. */
  async openPage(hooks = { stamp: true }) {
    const t0 = this.target(); if (t0 && t0.kind === 'go') { if (!this.frameOn) { this.run(); } } this.hooks = { ...this.hooks, ...hooks }; const pages = [...this.files.keys()].filter((f) => /\.html?$/i.test(f)); const own = this.active && /\.html?$/i.test(this.active.path) ? this.active.path : null; const file = own || (this.page && this.files.has(this.page) ? this.page : pages.includes('index.html') ? 'index.html' : pages[0]) || (t0 && t0.kind === 'php' ? t0.file : null); if (!file && !(t0 && t0.kind === 'go')) throw new Error('This project has no web page');
    await this.saveNow(); if (running() && !(t0 && t0.kind === 'go')) throw new Error('Stop the program first'); this.makeFrame(); if (!this.previewPane.isConnected && this.pane !== 'preview') { const { pane } = this; this.showPane('preview'); this.showPane(pane); } // a page loads only when its frame is in the screen
    this.pageReady = false; if (!(t0 && t0.kind === 'go')) await this.runWeb(file, true); for (let i = 0; i < 200 && !this.pageReady; i++) await new Promise((r) => { setTimeout(r, 50); }); return file;
  }
  fitFrame() {
    if (!this.frameBox || !this.frameBox.clientWidth) return;
    const w = { fit: 0, phone: 375, tablet: 768, desktop: 1280 }[this.size]; const box = this.frameBox.clientWidth; const f = this.frame.style;
    if (!w) { f.width = '100%'; f.height = '100%'; f.transform = ''; f.marginLeft = '0'; return; }
    const s = Math.min(1, (box - 16) / w); f.width = w + 'px'; f.height = this.frameBox.clientHeight / s + 'px'; f.transform = `scale(${s})`; f.transformOrigin = '0 0'; f.marginLeft = Math.max(0, (box - w * s) / 2) + 'px';
  }
  drawSizes() {
    clear(this.sizes, h('button', { type: 'button', class: 'chip', title: 'Open in Chrome', 'aria-label': 'Open in Chrome', onclick: () => this.openInChrome() }, icon('globe', 16), 'Chrome'), [['fit', t('Fit'), 'expand'], ['phone', t('Phone'), 'phone'], ['tablet', t('Tablet'), 'tablet'], ['desktop', t('Computer'), 'split']].map(([k, l, ic]) => h('button', { type: 'button', class: 'chip' + (this.size === k ? ' on' : ''), 'aria-pressed': String(this.size === k), onclick: () => { this.size = k; this.drawSizes(); this.fitFrame(); } }, icon(ic, 16), l)), iconBtn('refresh', t('Reload preview'), () => this.reloadPage()));
  }

  // ---- SQL ----
  async runSql(file) {
    this.con.clear(); this.con.cb.lang = 'sql'; const dbFile = 'practice.db'; const code = await this.read(file);
    const db = this.files.has(dbFile) ? fromB64(await fs.readB64(this.path(dbFile))) : null; this.app.header();
    let r; const p = engines.sql.run({ job: 'run', code, db }, {}, 20000); this.app.header();
    try { r = await p; } catch (e) { this.showPane('console'); this.con.note(e.message, 'bad'); this.finish(); return; }
    if (r.stopped) { this.showPane('console'); this.con.note(r.stopped === 'timeout' ? t('The query took too long and was stopped.') : t('Stopped.'), 'bad'); this.finish(); return; }
    if (r.commands) { const { keepPast } = await import('./see/sql.js'); keepPast(this, db, file); } await fs.writeB64(this.path(dbFile), toB64(r.bytes)); if (!this.files.has(dbFile)) await this.reload();
    this.lastRun = { file, code, output: r.tables.map((x) => [x.cols.join(' | '), ...x.rows.map((row) => row.map((v) => (v === null ? 'NULL' : v)).join(' | '))].join('\n')).join('\n\n') + (r.error ? `\n${r.error.text}` : ''), images: [], error: r.error, tables: r.tables, at: Date.now() };
    const table = (x) => h('div', { class: 'table-wrap' }, h('table', { class: 'data' }, h('thead', null, h('tr', null, x.cols.map((c) => h('th', null, c)))), h('tbody', null, x.rows.map((row) => h('tr', null, row.map((v) => h('td', v === null ? { class: 'null' } : null, v === null ? 'NULL' : String(v)))))))); 
    this.tables = h('div', { class: 'sql-out', dir: 'ltr' }, r.error ? errorCard(r.error, explain(r.error, 'sql'), { onAI: (e) => this.askAI(e) }) : null, r.error ? h('p', { class: 'con-err' }, r.error.text) : null,
      r.tables.map((x) => h('div', null, h('p', { class: 'muted' }, x.count > x.rows.length ? t('{n} rows, first 200 shown', { n: x.count }) : t('{n} rows', { n: x.count })), table(x))), !r.error && !r.tables.length ? h('p', null, t('Done. {n} commands ran, {m} rows changed.', { n: r.ran, m: r.changedRows })) : null, r.tables.length || r.schema.length ? h('div', { class: 'row' }, [['award', 'Chart', 'chartTool'], ['git', 'ER diagram', 'erTool'], ['save', 'CSV', 'csvTool']].map(([ic, l, f]) => h('button', { type: 'button', class: 'btn small', onclick: async () => { try { await (await import('./see/sql.js'))[f](this); } catch (e) { toast(e.message, 'bad'); } } }, icon(ic, 18), l))) : null,
      h('h3', null, t('Tables in this database')), r.schema.length ? r.schema.map((s) => h('p', { class: 'schema' }, h('b', null, s.name), ` (${s.cols.join(', ')}) `, h('span', { class: 'muted' }, t('{n} rows', { n: s.rows })))) : h('p', { class: 'muted' }, t('No tables yet.')));
    this.showPane('tables'); this.finish();
  }
  async resetDb() { if (this.files.has('practice.db') && await confirmBox(t('Reset the database?'), t('All tables in practice.db will be removed. Your .sql files stay.'), t('Reset'), t('Cancel'), true)) { const { keepPast, readDb } = await import('./see/sql.js'); keepPast(this, await readDb(this), t('Reset the database')); await fs.remove(this.path('practice.db')); await this.reload(); toast(t('Database is empty now')); } }

  // ---- step by step ----
  /** The marked lines of all open files. */
  stops() { const out = {}; for (const x of this.tabs) out[x.path] = ed.stopsOf(x === this.active && this.view ? this.view.state : x.state); return out; }
  openSteps(trace, view) {
    this.steps = new StepView({ trace, view: view || (this.steps && this.steps.view), name: this.p.name, code: trace.code || '', stops: () => this.stops(), onStep: (st) => this.showStep(st) });
    if (!wide() && (view === 'table' || view === 'calls')) this.el.classList.add('max'); this.showPane('steps');
  }
  showStep(st) {
    if (!st.line) return; if (this.active && this.active.path === st.file) ed.mark(this.view, st.line, 'ct-step-line'); else if (this.files.has(st.file) && this.opening !== st.file) { this.opening = st.file; this.openFile(st.file).then(() => { this.opening = null; if (this.steps) { const now = this.steps.steps[this.steps.at]; if (this.active.path === now.file) ed.mark(this.view, now.line, 'ct-step-line'); } }); }
  }
  /** A tool shows its result in a tab of its own, next to the console. */
  showTool(title, el) { this.toolTitle = title; this.tool = h('div', { class: 'tool' }, el); this.pane = 'tool'; if (!wide() && LARGE.has(title)) this.el.classList.add('max'); this.showPane('tool'); this.app.header(); return this.tool; }

  // ---- output panel ----
  showPane(name) {
    if (name === 'console' && !this.con.el.contains(this.con.form)) this.con.home(); this.pane = name; this.panel.hidden = false; this.el.classList.add('has-panel'); this.drawPaneBar();
    const body = { console: this.con.el, preview: this.previewPane, steps: this.steps && this.steps.el, tables: this.tables, tool: this.tool }[name];
    // Keep the preview frame in the page: moving an iframe reloads it.
    if (this.previewPane && !this.previewPane.isConnected) this.paneBody.append(this.previewPane);
    for (const c of [...this.paneBody.children]) { if (c === this.previewPane) c.hidden = name !== 'preview'; else if (c !== body) c.remove(); }
    if (body && !body.isConnected) this.paneBody.append(body);
    if (name === 'preview') { this.drawSizes(); this.fitFrame(); }
  }
  drawPaneBar() {
    const tabs = [this.previewPane ? ['preview', t('Preview')] : null, ['console', this.webErrors && this.con.cb.lang === 'web' ? `${t('Console')} (${this.webErrors})` : t('Console')], this.tables ? ['tables', t('Tables')] : null, this.steps ? ['steps', t('Steps')] : null, this.tool ? ['tool', this.toolTitle] : null].filter(Boolean);
    const row = h('div', { class: 'pane-tabs', role: 'tablist' }, tabs.map(([k, l]) => h('button', { type: 'button', role: 'tab', class: 'pane-tab' + (k === this.pane ? ' on' : ''), 'aria-selected': String(k === this.pane), onclick: () => this.showPane(k) }, l)));
    clear(this.paneBar, row,
      this.pane === 'console' ? iconBtn('copy', t('Copy output'), () => { copyText(this.con.text); toast(t('Copied')); }) : null, this.pane === 'console' ? iconBtn('trash', t('Clear output'), () => this.con.clear()) : null,
      this.el.classList.contains('split') ? null : iconBtn(this.el.classList.contains('max') ? 'down' : 'up', this.el.classList.contains('max') ? t('Smaller output') : t('Larger output'), () => { this.el.classList.toggle('max'); this.drawPaneBar(); }), iconBtn('close', t('Hide output'), () => this.togglePanel(false))); inView(row, '.on');
  }
  togglePanel(on = this.panel.hidden) { if (on) this.showPane(this.pane); else { this.panel.hidden = true; this.el.classList.remove('has-panel', 'max'); if (this.view) ed.mark(this.view, null, '', false); } }

  // ---- keyboard ----
  bindings() {
    const f = (fn) => () => { fn(); return true; };
    return [{ key: 'Mod-s', run: f(() => this.keep()) }, { key: 'Mod-Enter', run: f(() => this.run()) }, { key: 'F5', run: f(() => this.run()) }, { key: 'F10', run: f(() => this.run({ trace: true })) }, { key: 'Shift-Alt-f', run: f(() => this.format()) }];
  }
  shortcut(e) {
    const m = e.ctrlKey || e.metaKey; const k = e.key.toLowerCase(); let did = true;
    if (k === 'f5' || (m && k === 'enter')) this.run(); else if (e.key === 'F10') this.run({ trace: true }); else if (m && k === 's') this.keep(); else if (m && k === 'p') this.quickOpen(); else if (m && k === 'j') this.togglePanel();
    else if (m && k === 'b') { if (wide()) this.explorer.hidden = !this.explorer.hidden; else this.openExplorer(); } else if (m && k === 'w') { if (this.active) this.closeTab(this.active); } else if (m && k === 'n') this.newFile(); else if (e.shiftKey && e.altKey && k === 'f') this.format();
    else if (m && /^[1-9]$/.test(k)) { const x = this.tabs[+k - 1]; if (x) this.show(x); } else did = false;
    return did;
  }
  find() { if (this.view) { ed.openSearchPanel(this.view); } }
  settingsChanged() { if (this.view && this.active) ed.applySettings(this.view, this.active.path); this.layout(); }
}
export { L, saveFile, textToB64, b64ToText };
