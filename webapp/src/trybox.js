// A small editor with Run, used inside lessons, practice and assignments.
import { h, icon, clear, toast } from './lib/dom.js';
import { t } from './lib/i18n.js';
import { fs } from './lib/bridge.js';
import { createProject, markActive } from './lib/store.js';
import * as ed from './editor.js';
import { py, js, running } from './engine.js';
import { Console } from './console.js';
import { explainWithAI } from './ai.js';
import { guardJs, prepareHtml, originOf } from './preview.js';

export class TryBox {
  constructor({ files, onOpen, name, onEdit, stdin, task }) {
    this.files = { ...files }; this.names = Object.keys(files); this.at = this.names[0]; this.name = name; this.onOpen = onOpen; this.onEdit = onEdit; this.stdin = stdin; this.task = task;
    this.web = this.names.some((n) => n.endsWith('.html')); this.states = {};
    const lang = ed.langOf(this.at);
    this.con = new Console({ onAnswer: (v) => { const e = running(); if (e) e.answer(v); }, onLine: (e) => { if (e.file && this.files[e.file] !== undefined) this.show(e.file); ed.mark(this.view, e.line, 'ct-err-line'); ed.goTo(this.view, e.line, false); }, onAI: (e) => explainWithAI({ code: this.code(e.file), error: e.text, lang: ed.LANG_NAME[lang], task }) });
    this.runBtn = h('button', { class: 'btn primary run', type: 'button', onclick: () => this.run() }, icon('play', 18), t('Run'));
    this.tabs = h('div', { class: 'try-tabs' }); this.host = h('div', { class: 'try-host', dir: 'ltr' });
    this.out = h('div', { class: 'try-out', hidden: true });
    this.el = h('div', { class: 'trybox' }, h('div', { class: 'try-head' }, this.tabs, this.onOpen === false ? null : h('button', { class: 'btn small ghost', type: 'button', onclick: () => this.toProject() }, t('Open as project')), this.runBtn), this.host, this.out);
    this.view = ed.createEditor(this.host, this.state(this.at)); this.drawTabs();
    this.onMessage = (e) => { if (!this.frame || e.source !== this.frame.contentWindow || !e.data || e.data.takhti !== 1) return; const m = e.data; if (m.type === 'log') this.con.write(String(m.text) + '\n', m.level === 'err' ? 'err' : 'out'); else if (m.type === 'error') this.con.error({ type: String(m.error.type), msg: String(m.error.msg), text: String(m.error.text), line: +m.error.line || null, file: m.error.file && String(m.error.file) }, 'js'); this.con.el.hidden = false; };
    window.addEventListener('message', this.onMessage);
  }
  state(n) { if (!this.states[n]) this.states[n] = ed.makeState(this.files[n], n, { onEdit: () => this.onEdit && this.onEdit(this.code()), keys: [{ key: 'Mod-Enter', run: () => { this.run(); return true; } }] }); return this.states[n]; }
  drawTabs() { clear(this.tabs, this.names.length > 1 ? this.names.map((n) => h('button', { type: 'button', class: 'try-tab' + (n === this.at ? ' on' : ''), 'aria-pressed': String(n === this.at), onclick: () => this.show(n) }, n)) : h('span', { class: 'muted' }, this.at)); }
  show(n) { this.states[this.at] = this.view.state; this.at = n; this.view.setState(this.state(n)); this.drawTabs(); }
  code(n = this.at) { const s = n === this.at ? this.view.state : this.states[n]; return s ? s.doc.toString() : this.files[n]; }
  set(text) { ed.setText(this.view, text); }
  all() { return Object.fromEntries(this.names.map((n) => [n, this.code(n)])); }
  button(on) { clear(this.runBtn, icon(on ? 'stop' : 'play', 18), on ? t('Stop') : t('Run')); this.runBtn.classList.toggle('stop', on); }
  async run() {
    if (running()) { running().stop(); return; }
    markActive(1); this.out.hidden = false; ed.mark(this.view, null, '', false);
    if (document.activeElement && window.innerWidth < 900) document.activeElement.blur();
    if (this.web) return this.runWeb();
    this.con.clear(); clear(this.out, this.con.el); const c = this.con; const lang = ed.langOf(this.at); const E = lang === 'js' ? js : py;
    if (!E.warm) c.note(lang === 'py' ? t('Starting Python. The first run takes a few seconds.') : t('Starting...'), 'dim start');
    const gone = () => { const s = c.log.querySelector('.start'); if (s) s.remove(); };
    this.button(true);
    try {
      const code = this.code(); let r;
      if (lang === 'js') { const g = guardJs(code, false); if (g.error) r = { error: { ...g.error, file: this.at, text: `SyntaxError: ${g.error.msg}` } }; }
      r = r || await E.run({ job: 'run', files: lang === 'js' ? {} : [], entry: this.at, code }, { out: (m) => c.write(m.text), err: (m) => c.write(m.text, 'err'), warn: (m) => c.write(m.text, 'warn'), echo: (m) => c.write(m.text + '\n', 'in'), image: (m) => c.image(m.b64), ask: () => c.ask(), ready: gone, status: (m) => { if (m.text === 'packages') c.note(t('Loading NumPy, Pandas or Matplotlib...'), 'dim start'); else gone(); } });
      gone(); c.stopAsking();
      if (r.stopped) c.note(t('Stopped.'), 'dim'); else if (r.error) { c.error(r.error, lang); if (r.error.line) ed.mark(this.view, r.error.line, 'ct-err-line', false); } else if (!c.text && !c.images.length) c.note(t('Finished. The program printed nothing.'), 'dim');
      this.result = { output: c.text, error: r.error };
    } catch (e) { c.note(e.message, 'bad'); }
    this.button(false);
    this.out.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  }
  async runWeb() {
    const dir = 'preview/lesson'; const problems = [];
    if (await fs.exists(dir)) await fs.remove(dir);
    for (const [n, text] of Object.entries(this.all())) await fs.write(`${dir}/${n}`, n.endsWith('.html') ? prepareHtml(text, n, problems) : n.endsWith('.js') ? (() => { const g = guardJs(text, false); if (g.error) problems.push({ ...g.error, file: n }); return g.code; })() : text);
    if (!this.frame) this.frame = h('iframe', { class: 'try-frame', title: t('Web preview'), sandbox: 'allow-scripts allow-same-origin allow-forms allow-modals allow-popups' });
    this.con.clear(); this.con.el.hidden = true;
    if (!this.frame.isConnected) clear(this.out, this.frame, this.con.el);
    for (const x of problems) if (!x.soft) { this.con.el.hidden = false; this.con.error({ ...x, text: `${x.type}: ${x.msg}` }, 'js'); }
    this.frame.src = `${originOf('lesson')}/index.html?v=${Date.now()}`;
    this.out.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  }
  async toProject() { const p = await createProject(this.name || t('My project'), this.web ? 'web' : 'python', this.all()); toast(t('Project created')); this.onOpen(p); }
  destroy() { window.removeEventListener('message', this.onMessage); const e = running(); if (e) e.stop(); this.view.destroy(); }
}
export async function runTests(lang, code, tests) {
  const E = lang === 'js' ? js : py;
  if (lang === 'js') { const g = guardJs(code, false); if (g.error) return { error: { ...g.error, text: `SyntaxError: ${g.error.msg}` }, results: [] }; }
  const r = await E.run({ job: 'tests', code, tests }, {}, 12000);
  if (r.stopped === 'timeout') return { error: { type: 'Timeout', msg: '', line: null, text: t('Time limit: the program did not finish in 12 seconds.') }, results: [] };
  if (r.stopped) return { stopped: true, results: [] };
  return r;
}
