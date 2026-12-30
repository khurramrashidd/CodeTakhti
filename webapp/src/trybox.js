// A small editor with Run, used inside lessons, practice and assignments.
import { h, icon, clear, toast } from './lib/dom.js';
import { t } from './lib/i18n.js';
import { fs } from './lib/bridge.js';
import { createProject, markActive, settings } from './lib/store.js';
import * as ed from './editor.js';
import { engines, running } from './engine.js';
import { LANGS } from './langs.js';
import { Console } from './console.js';
import { explainWithAI } from './ai.js';
import { guardJs, prepareHtml, originOf } from './preview.js';
import { Tip, buildSite, isTs } from './typed.js';
import { PhpSite, GoSite, isPhp } from './phpsite.js';
import { addressBar } from './address.js';
import { goEntry } from './workers/go/source.js';
import { isWebPhp } from './phpkind.js';

export class TryBox {
  constructor({ files, onOpen, name, onEdit, stdin, task }) {
    this.files = { ...files }; this.names = Object.keys(files); this.at = this.names[0]; this.name = name; this.onOpen = onOpen; this.onEdit = onEdit; this.stdin = stdin; this.task = task;
    this.php = this.names.some(isPhp); this.go = this.names.some((n) => n.endsWith('.go')); this.web = (!this.go && this.names.some((n) => n.endsWith('.html'))) || (this.php && onOpen !== false && this.names.some((n) => isPhp(n) && isWebPhp(files[n]))); this.states = {}; this.made = new Map();
    const lang = ed.langOf(this.at);
    this.con = new Console({ onAnswer: (v) => { const e = running(); if (e) e.answer(v); }, onLine: (e) => { if (e.file && this.files[e.file] !== undefined) this.show(e.file); ed.mark(this.view, e.line, 'ct-err-line'); ed.goTo(this.view, e.line, false); }, onAI: (e) => explainWithAI({ code: this.code(e.file), error: e.text, lang: ed.LANG_NAME[lang], task }) });
    this.runBtn = h('button', { class: 'btn primary run', type: 'button', onclick: () => this.run() }, icon('play', 18), t('Run'));
    this.tabs = h('div', { class: 'try-tabs' }); this.host = h('div', { class: 'try-host', dir: 'ltr' });
    this.out = h('div', { class: 'try-out', hidden: true });
    this.el = h('div', { class: 'trybox' }, h('div', { class: 'try-head' }, this.tabs, this.onOpen === false ? null : h('button', { class: 'btn small ghost', type: 'button', onclick: () => this.toProject() }, t('Open as project')), this.runBtn), this.host, this.out);
    this.tip = new Tip(); this.host.after(this.tip.el); this.view = ed.createEditor(this.host, this.state(this.at)); this.drawTabs(); this.help();
    this.onMessage = (e) => { if (!this.frame || e.source !== this.frame.contentWindow || !e.data || e.data.takhti !== 1) return; const m = e.data; if (m.type === 'php') { this.phpAnswer(m); return; } if (m.type === 'log') this.con.write(String(m.text) + '\n', m.level === 'err' ? 'err' : 'out'); else if (m.type === 'error') { const er = { type: String(m.error.type), msg: String(m.error.msg), text: String(m.error.text), ...(this.place || ((file, line) => ({ file, line })))(m.error.file && String(m.error.file), +m.error.line || null) }; this.con.error(er, er.file && isTs(er.file) ? 'ts' : 'js'); } this.con.el.hidden = false; };
    window.addEventListener('message', this.onMessage);
  }
  typed(n) { return { path: n, tip: this.tip, web: () => this.web, files: async () => this.all() }; }
  /** The line about types, under TypeScript files only. */
  help() { const on = ed.langOf(this.at) === 'ts' && !settings.low; this.tip.show(on); if (on) this.tip.later(this.view, this.typed(this.at)); }
  state(n) { if (!this.states[n]) this.states[n] = ed.makeState(this.files[n], n, { typed: ed.langOf(n) === 'ts' ? this.typed(n) : null, onEdit: () => this.onEdit && this.onEdit(this.code()), keys: [{ key: 'Mod-Enter', run: () => { this.run(); return true; } }] }); return this.states[n]; }
  drawTabs() { clear(this.tabs, this.names.length > 1 ? this.names.map((n) => h('button', { type: 'button', class: 'try-tab' + (n === this.at ? ' on' : ''), 'aria-pressed': String(n === this.at), onclick: () => this.show(n) }, n)) : h('span', { class: 'muted' }, this.at)); }
  show(n) { this.states[this.at] = this.view.state; this.at = n; this.view.setState(this.state(n)); this.drawTabs(); this.help(); }
  code(n = this.at) { const s = n === this.at ? this.view.state : this.states[n]; return s ? s.doc.toString() : this.files[n]; }
  set(text) { ed.setText(this.view, text); }
  all() { return Object.fromEntries(this.names.map((n) => [n, this.code(n)])); }
  button(on) { clear(this.runBtn, icon(on ? 'stop' : 'play', 18), on ? t('Stop') : t('Run')); this.runBtn.classList.toggle('stop', on); }
  async run() {
    if (running()) { running().stop(); return; }
    markActive(1); this.out.hidden = false; ed.mark(this.view, null, '', false);
    if (document.activeElement && window.innerWidth < 900) document.activeElement.blur();
    if (this.web) return this.runWeb();
    const gos = this.names.filter((n) => n.endsWith('.go')); const go = gos.length ? goEntry(new Map(gos.map((n) => [n, this.code(n)])), gos.includes(this.at) ? this.at : gos.includes('main.go') ? 'main.go' : gos[0]) : null; const server = !!go && go.server && this.onOpen !== false; const entry = go ? go.file : this.at; this.con.clear(); clear(this.out, this.con.el); this.con.el.hidden = false; const c = this.con; const lang = ed.langOf(entry); const E = engines[lang]; c.cb.onEnd = LANGS[lang].compiler ? () => { E.endInput(); } : null;
    if (!E.warm) c.note(t(LANGS[lang].wait || 'Starting...'), 'dim start');
    const gone = () => { const s = c.log.querySelector('.start'); if (s) s.remove(); };
    this.button(true);
    try {
      const code = this.code(entry); let r;
      if (lang === 'js') { const g = guardJs(code, false); if (g.error) r = { error: { ...g.error, file: this.at, text: `SyntaxError: ${g.error.msg}` } }; }
      r = r || await E.run({ job: 'run', files: lang === 'js' ? {} : LANGS[lang].compiler || LANGS[lang].typed ? (server ? this.disk() : this.names.map((n) => ({ path: n, text: this.code(n) }))).filter((f) => f.path !== entry) : [], entry, code, server }, { files: (m) => this.wrote(m.files), out: (m) => c.write(m.text), err: (m) => c.write(m.text, 'err'), warn: (m) => c.write(m.text, 'warn'), echo: (m) => c.write(m.text + '\n', 'in'), image: (m) => c.image(m.b64), clear: () => c.clear(), ask: () => c.ask(), ready: gone, status: (m) => { if (m.text === 'packages') c.note(t('Loading NumPy, Pandas or Matplotlib...'), 'dim start'); else gone(); if (m.text === 'running' && server) this.openSite(E); } });
      gone(); c.stopAsking(); if (server && this.frame) { this.frame.remove(); if (this.addr) this.addr.el.remove(); }
      if (r.stopped) c.note(t('Stopped.'), 'dim'); else if (r.error) { c.error(r.error, lang); if (r.error.line) ed.mark(this.view, r.error.line, 'ct-err-line', false); } else { if (!c.text && !c.images.length && !server) c.note(t('Finished. The program printed nothing.'), 'dim'); c.warnings(r.warnings, lang); }
      this.result = { output: c.text, error: r.error };
    } catch (e) { c.note(e.message, 'bad'); }
    this.button(false);
    this.out.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  }
  makeFrame() { if (!this.frame) this.frame = h('iframe', { class: 'try-frame', title: t('Web preview'), sandbox: 'allow-scripts allow-same-origin allow-forms allow-modals allow-popups' }); }
  /** The page of a program that is a web server, above its console. */
  async openSite(engine) { const dir = 'preview/lesson'; if (await fs.exists(dir)) await fs.remove(dir); await fs.write(`${dir}/__server`, '1'); if (!engine.job) return; this.makeFrame(); this.addr = this.addr || addressBar((path) => { if (this.frame.isConnected) this.frame.src = originOf('lesson') + path; }); this.addr.show(originOf('lesson') + '/'); this.site = new GoSite({ pid: 'lesson', engine, moved: (url) => this.addr.show(url) }); clear(this.out, this.addr.el, this.frame, this.con.el); this.frame.src = originOf('lesson') + '/'; this.out.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); }
  async runWeb() { if (this.making) return; this.making = true; try { await this.makeWeb(); } finally { this.making = false; } }
  async makeWeb() {
    const dir = 'preview/lesson'; const problems = [];
    if (await fs.exists(dir)) await fs.remove(dir);
    let site; try { site = await buildSite(Object.entries(this.all()).map(([path, text]) => ({ path, text }))); } catch (e) { toast(e.message, 'bad'); return; } this.place = site.place; problems.push(...site.problems);
    for (const { path: n, text } of site.files) await fs.write(`${dir}/${n}`, n.endsWith('.html') ? prepareHtml(text, n, problems, this.php) : n.endsWith('.js') ? (() => { const g = guardJs(text, false); if (g.error) problems.push({ ...g.error, file: n }); return g.code; })() : text);
    this.makeFrame(); this.con.clear(); this.con.el.hidden = true;
    if (!this.frame.isConnected) clear(this.out, this.frame, this.con.el);
    for (const x of problems) if (!x.soft) { this.con.el.hidden = false; this.con.error({ ...x, text: x.text || `${x.type}: ${x.msg}` }, /^TS\d/.test(x.type) ? 'ts' : 'js'); }
    if (this.php) { this.site = this.site || new PhpSite({ pid: 'lesson', files: async () => this.disk(), saved: async (list) => this.wrote(list), note: (e) => { this.con.el.hidden = false; if (e.soft) { this.con.write(e.text + (e.file ? ` in ${e.file} on line ${e.line}` : '') + '\n', 'warn'); this.con.warnings([e], 'php'); } else this.con.error(e, 'php'); } }); this.site.loaded = null; this.site.held = null; }
    this.frame.src = this.php ? `${originOf('lesson')}/${this.names.find((n) => /^index\.(php|html)$/.test(n)) || this.names[0]}` : `${originOf('lesson')}/index.html?v=${Date.now()}`;
    this.out.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  }
  wrote(list) { for (const f of list) if (f.gone) this.made.delete(f.path); else this.made.set(f.path, f.bytes); }
  /** The files of the lesson with those that a program wrote since, such as a database. */
  disk() { return [...[...this.made].filter(([n]) => !this.names.includes(n)).map(([path, bytes]) => ({ path, bytes })), ...Object.entries(this.all()).map(([path, text]) => ({ path, text }))]; }
  async phpAnswer(m) { const from = originOf('lesson'); let ok = false; try { ok = new URL(m.url).origin === from; } catch { /* not an address */ } if (!this.site || !ok) return; const a = await this.site.answer(m); if (this.frame.isConnected) this.frame.contentWindow.postMessage({ takhti: 1, type: 'php', id: m.id, ...a }, from); }
  async toProject() { const p = await createProject(this.name || t('My project'), this.php ? 'php' : this.go ? 'go' : this.web ? 'web' : LANGS[ed.langOf(this.at)].kind, this.all()); toast(t('Project created')); this.onOpen(p); }
  destroy() { window.removeEventListener('message', this.onMessage); const e = running(); if (e) e.stop(); this.view.destroy(); }
}
export async function runTests(lang, code, tests) {
  const E = engines[lang];
  if (lang === 'js') { const g = guardJs(code, false); if (g.error) return { error: { ...g.error, text: `SyntaxError: ${g.error.msg}` }, results: [] }; }
  const r = await E.run({ job: 'tests', code, tests, lang }, {}, 12000);
  if (r.stopped === 'timeout') return { error: { type: 'Timeout', msg: '', line: null, text: t('Time limit: the program did not finish in 12 seconds.') }, results: [] };
  if (r.stopped) return { stopped: true, results: [] };
  return r;
}
