import { h, icon, iconBtn, clear, overlay, closeTop, overlayOpen, menu, dialog, confirmBox, promptBox, toast, labels } from './lib/dom.js';
import { t, L } from './lib/i18n.js';
import { call, onBack, onFlush, openUrl, pickFile, shareFile, fs } from './lib/bridge.js';
import { settings, setSetting, loadAll, projects, progress, streak, createProject, deleteProject, saveProjects, onChange, dayKey, dirOf } from './lib/store.js';
import { IDE, nameError } from './ide.js';
import { importZip, zipProject } from './zip.js';
import { learnView, courseView, lessonView, nextLesson, line, doneCount } from './learn.js';
import { practiceView, problemView, dailyCard } from './practice.js';
import { labView, certView, assignView, assignEdit, assignOne, checkAssignment, field } from './tools.js';
import { TEMPLATES } from './content/templates.js';

import { gitDialog, cloneDialog, ensureSignIn, soon } from './gitui.js';
import { aiSettings } from './ai.js';
import * as gh from './github.js';
import { running, engines, setRam } from './engine.js';
import { LANGS, byKind, langName } from './langs.js';
import { langOf } from './editor.js';
import { CONFIG } from './config.js';

const root = document.getElementById('app');
const app = { info: {}, ide: null, stack: [], lastRuns: {}, leaving: null };
const TITLES = { home: 'CodeTakhti', projects: () => t('My projects'), learn: () => t('Learn'), course: () => t('Learn'), lesson: () => t('Learn'), practice: () => t('Practice'), problem: () => t('Practice'), lab: () => t('Lab record'), certs: () => t('Certificates'), assign: () => t('Assignments'), 'assign-edit': () => t('Assignment'), 'assign-one': () => t('Assignment'), help: () => t('Help and shortcuts'), about: () => t('About') };
const TABS = [['home', 'home', () => t('Home')], ['projects', 'code', () => t('Code')], ['learn', 'book', () => t('Learn')], ['practice', 'target', () => t('Practice')]];
const TAB_OF = { course: 'learn', lesson: 'learn', problem: 'practice', certs: 'learn', ide: 'projects', lab: 'projects' };

const head = h('header', { class: 'top' }); const main = h('main', { id: 'main', tabindex: '-1' }); const foot = h('nav', { class: 'bottom' });
root.append(head, main, foot);

app.current = () => app.stack[app.stack.length - 1];
app.onLeave = (f) => { app.leaving = f; };
app.header = () => {
  const cur = app.current(); if (!cur) return;
  const ide = cur.view === 'ide' ? app.ide : null; const title = ide ? ide.p.name : typeof TITLES[cur.view] === 'function' ? TITLES[cur.view]() : TITLES[cur.view];
  const deep = app.stack.length > 1 && !ide;
  clear(head, iconBtn('menu', t('Menu'), openDrawer), deep ? iconBtn('back', t('Back'), () => app.back()) : null, h('div', { class: 'title' + (cur.view === 'home' ? ' brand' : '') }, title),
    ide ? [ide.tabs.length ? iconBtn('tools', 'Tools', async () => (await import('./see/tools.js')).openTools(ide)) : null, h('button', { type: 'button', class: 'btn primary run' + (running() ? ' stop' : ''), onclick: () => ide.run() }, icon(running() ? 'stop' : 'play', 18), running() ? t('Stop') : t('Run')), ide.panel.hidden ? iconBtn('split', t('Show output'), () => ide.togglePanel(true)) : null, iconBtn('more', t('Project menu'), ideMenu)] : iconBtn('gear', t('Settings'), openSettings));
};
function drawFoot() {
  const cur = app.current(); const at = TAB_OF[cur.view] || cur.view; foot.setAttribute('aria-label', t('Main sections'));
  clear(foot, TABS.map(([v, ic, l]) => h('button', { type: 'button', class: at === v ? 'on' : '', 'aria-current': at === v ? 'page' : null, onclick: () => app.root(v) }, icon(ic, 22), h('span', null, l()))));
}
async function render() {
  const { view, params = {} } = app.current(); document.body.dataset.view = view; const tick = (app.tick = (app.tick || 0) + 1);
  app.header(); drawFoot();
  if (view === 'ide') { clear(main, app.ide.el); return; }
  const V = { home: homeView, projects: projectsView, learn: learnView, course: courseView, lesson: lessonView, practice: practiceView, problem: problemView, lab: labView, certs: certView, assign: assignView, 'assign-edit': assignEdit, 'assign-one': assignOne, help: helpView, about: aboutView };
  const el = await V[view](app, params); if (tick !== app.tick) return;
  clear(main, el); main.scrollTop = app.current().scroll || 0;
}
function leave() { if (app.leaving) { const f = app.leaving; app.leaving = null; f(); } const c = app.current(); if (c) { c.scroll = main.scrollTop; if (c.view === 'ide' && app.ide) { const e = running(); if (e) e.stop(); if (app.ide.chrome) app.ide.chrome.end(); app.ide.saveNow(); } } }
app.nav = (view, params, replace) => { leave(); if (replace) app.stack.pop(); app.stack.push({ view, params }); return render(); };
app.root = (view) => { const c = app.current(); if (c && c.view === view && app.stack.length === 1) { main.scrollTo({ top: 0, behavior: settings.calm ? 'auto' : 'smooth' }); return undefined; } leave(); app.stack = view === 'home' ? [{ view }] : [{ view: 'home' }, { view }]; return render(); };
app.back = () => { if (app.stack.length < 2) return false; leave(); app.stack.pop(); render(); return true; };
app.refresh = () => { if (app.current().view !== 'ide') { leave(); return render(); } app.header(); drawFoot(); return undefined; };
app.openProject = async (p, file) => {
  leave(); if (app.ide && app.ide.p !== p) { app.ide.destroy(); app.ide = null; }
  if (!app.ide) { app.ide = new IDE(p, app); app.stack = [{ view: 'home' }, { view: 'projects' }, { view: 'ide' }]; await render(); if (file) p.last = file; await app.ide.open(); } else { app.stack = [{ view: 'home' }, { view: 'projects' }, { view: 'ide' }]; await render(); if (file) app.ide.openFile(file); }
  app.header();
};
app.git = (ide) => gitDialog(app, ide);
onBack(() => { if (overlayOpen()) return closeTop(); const c = app.current(); if (c && c.view === 'ide' && app.ide && !app.ide.panel.hidden && window.innerWidth < 900) { app.ide.togglePanel(false); app.header(); return true; } return app.back(); });
onFlush(() => { if (app.ide) app.ide.saveNow(); });

// ---- home ----
async function homeView() {
  const p = projects[0]; let peek = ['print("Namaste, world!")']; let name = '';
  if (p) { name = p.last || ''; try { const f = p.last && (await fs.exists(`${dirOf(p.id)}/${p.last}`)) ? await fs.read(`${dirOf(p.id)}/${p.last}`) : ''; const ls = f.split('\n').filter((x) => x.trim()).slice(0, 5); peek = ls.length ? ls : [t('This file is empty')]; } catch { /* show the default */ } }
  const n = streak(); const days = []; const d = new Date(); d.setDate(d.getDate() - 6); const fmt = new Intl.DateTimeFormat(settings.lang === 'hi' ? 'hi-IN' : 'en-IN', { weekday: 'narrow' });
  for (let i = 0; i < 7; i++) { days.push([fmt.format(d), !!progress.days[dayKey(d)], i === 6]); d.setDate(d.getDate() + 1); }
  const nx = nextLesson();
  return h('div', { class: 'page home' },
    h('section', { class: 'takhti' }, h('div', { class: 'handle', 'aria-hidden': 'true' }), h('div', { class: 'takhti-top' }, h('h1', null, p ? p.name : t('Write your first program')), name ? h('span', { dir: 'ltr' }, name) : null), h('pre', { dir: 'ltr', 'aria-label': t('First lines of the file') }, peek.map((l) => h('span', null, l.slice(0, 80) + '\n'))),
      h('div', { class: 'row' }, h('button', { class: 'btn gold', type: 'button', onclick: () => (p ? app.openProject(p) : start(TEMPLATES[0])) }, p ? t('Continue') : t('Start writing')), h('button', { class: 'btn chalk', type: 'button', onclick: newProject }, t('New project')))),
    h('section', { class: 'streak' }, h('div', null, h('b', null, n === 0 ? t('Start a streak today') : n === 1 ? t('1 day in a row') : t('{n} days in a row', { n })), h('p', { class: 'muted small' }, progress.days[dayKey()] ? t('You practised today.') : n ? t('Run some code today to keep it going.') : t('Run code on two days in a row to build one.'))), h('ol', { class: 'week' }, days.map(([l, on, now]) => h('li', { class: (on ? 'on' : '') + (now ? ' now' : ''), 'aria-label': `${l}: ${on ? t('practised') : t('not yet')}` }, h('i'), h('span', { 'aria-hidden': 'true' }, l))))),
    dailyCard(app),
    nx ? h('section', { class: 'nextup' }, h('h2', null, L(nx.tr.t)), line(doneCount(nx.tr), nx.tr.items.length), h('button', { type: 'button', class: 'lesson-row next', onclick: () => app.nav('lesson', { track: nx.tr.id, id: nx.l.id }) }, h('span', { class: 'num' }, nx.tr.items.indexOf(nx.l) + 1), h('span', { class: 'grow' }, L(nx.l.t)), icon('next', 16))) : null,
    h('section', null, h('h2', null, t('For class')), h('ul', { class: 'rows' }, [['print', t('Make a lab record PDF'), () => app.nav('lab', {})], ['people', t('Assignments'), () => app.nav('assign')], ['db', t('Practise SQL'), () => start(TEMPLATES.find((x) => x.id === 'sql'))]].map(([ic, l, f]) => h('li', null, h('button', { type: 'button', class: 'lesson-row', onclick: f }, icon(ic, 20), h('span', { class: 'grow' }, l), icon('next', 16)))))),
    brandFoot());
}
const brandFoot = () => h('footer', { class: 'brand-foot' }, h('b', null, 'Ibtidaa Tech'), h('p', { class: 'muted' }, t('From beginning to impact.')), h('p', { class: 'sdg' }, h('span', null, 'SDG 4'), t('Quality Education')));

// ---- projects ----
async function start(tpl, name) { const p = await createProject(name || uniqueName(L(tpl.t)), tpl.kind, tpl.files); if (tpl.first) p.last = tpl.first; await app.openProject(p); }
app.startTemplate = start;
function uniqueName(base) { let n = base; let i = 2; while (projects.some((p) => p.name === n)) n = `${base} ${i++}`; return n; }
function newProject() {
  let api; const item = (x, small) => h('button', { type: 'button', class: 'sheet-item', 'aria-label': small ? null : L(x.t), onclick: async () => { api.close(); const n = await promptBox(t('New project'), t('Project name'), uniqueName(L(x.t)), t('Create'), t('Cancel'), (v) => nameError(v) || (projects.some((p) => p.name === v) ? t('That name is already used') : '')); if (n) start(x, n); } }, icon(x.icon, 20), h('span', null, small ? [L(x.t), h('small', null, L(x.d))] : byKind(x.kind) ? langName(byKind(x.kind)) : L(x.t)));
  dialog(t('New project'), h('div', null, h('div', { class: 'starters' }, TEMPLATES.filter((x) => x.plain).map((x) => item(x))), h('h3', null, t('Ready examples')), TEMPLATES.filter((x) => !x.plain).map((x) => item(x, true)),
    h('hr'), h('button', { type: 'button', class: 'sheet-item', onclick: () => { api.close(); cloneDialog(app); } }, icon('git', 20), h('span', null, t('Clone from GitHub'), h('small', null, gh.clientId() ? t('Your own or any public repository') : t('Any public repository')))), h('button', { type: 'button', class: 'sheet-item', onclick: () => { api.close(); openZip(); } }, icon('upload', 20), h('span', null, t('Open a ZIP file'), h('small', null, t('From this phone'))))), [], { ref: (a) => { api = a; }, class: 'tall' });
}
async function openZip() { try { const f = await pickFile(); if (!f) return; toast(t('Opening...')); app.openProject(await importZip(f.name, f.data)); } catch (e) { toast(e.message === 'zip-empty' ? t('There are no files in this ZIP.') : e.message === 'zip-large' ? t('This ZIP is too large for a phone.') : t('This file is not a ZIP, or it is damaged.'), 'bad'); } }
const ago = (ts) => { const f = new Intl.RelativeTimeFormat(settings.lang === 'hi' ? 'hi' : 'en', { numeric: 'auto' }); const m = Math.round((ts - Date.now()) / 6e4); return Math.abs(m) < 60 ? f.format(m, 'minute') : Math.abs(m) < 1440 ? f.format(Math.round(m / 60), 'hour') : f.format(Math.round(m / 1440), 'day'); };
function projectsView() {
  const KIND = { web: t('Website'), sql: 'SQL', code: t('Files') }; const kindName = (k) => (byKind(k) ? langName(byKind(k)) : KIND[k] || '');
  return h('div', { class: 'page' }, h('div', { class: 'row' }, h('button', { class: 'btn primary', type: 'button', onclick: newProject }, icon('plus', 20), t('New project'))), projects.length ? h('ul', { class: 'rows' }, projects.map((p) => h('li', { class: 'project' }, h('button', { type: 'button', class: 'lesson-row', onclick: () => app.openProject(p) }, icon(p.kind === 'web' ? 'globe' : p.kind === 'sql' ? 'db' : 'code', 20), h('span', { class: 'grow' }, p.name, h('small', null, `${kindName(p.kind)}${p.git ? ', GitHub' : ''}, ${ago(p.updated)}`))), iconBtn('more', t('Options for {name}', { name: p.name }), () => projectMenu(p))))) : h('p', { class: 'pad muted' }, t('Your projects will appear here. Start with an empty program, a website or a ready example.')));
}
function projectMenu(p) {
  menu(p.name, [{ icon: 'edit', label: t('Rename'), run: async () => { const n = await promptBox(t('Rename'), t('Project name'), p.name, t('Rename'), t('Cancel'), (v) => (v.trim() ? '' : t('Type a name'))); if (n) { p.name = n; await saveProjects(); app.refresh(); } } },
    { icon: 'copy', label: t('Duplicate'), run: async () => { const q = await createProject(uniqueName(p.name), p.kind, {}, { last: p.last }); await fs.remove(dirOf(q.id)); await fs.copy(dirOf(p.id), dirOf(q.id)); app.refresh(); } }, { icon: 'share', label: t('Share as ZIP'), run: async () => { try { await shareFile(`${p.name}.zip`, 'application/zip', await zipProject(p)); } catch (e) { toast(e.message, 'bad'); } } },
    { icon: 'print', label: t('Make a lab record PDF'), run: () => app.nav('lab', { pid: p.id }) }, { icon: 'trash', label: t('Delete'), danger: true, run: async () => { if (await confirmBox(t('Delete {name}?', { name: p.name }), p.git ? t('It will be deleted from this phone. The copy on GitHub stays.') : t('All files and old versions will be deleted from this phone. This cannot be undone.'), t('Delete'), t('Cancel'), true)) { if (app.ide && app.ide.p === p) { app.ide.dead = true; app.ide.tabs = []; app.ide.destroy(); app.ide = null; } await deleteProject(p); toast(t('Deleted')); if (app.current().view === 'ide') { app.stack = [{ view: 'home' }, { view: 'projects' }]; render(); } else app.refresh(); } } }]);
}
function ideMenu() {
  const i = app.ide; const p = i.p; if (i.lastRun) app.lastRuns[p.id] = i.lastRun; const a = i.active; const isPy = a && a.path.endsWith('.py');
  menu(p.name, [a ? { icon: 'tools', label: 'Tools', hint: 'See, check and make things for this language', run: async () => (await import('./see/tools.js')).openTools(i) } : null, { icon: 'globe', label: 'Open in Chrome', hint: 'The website, or your code with its output', run: () => i.openInChrome() }, p.assign ? { icon: 'check', label: t('Check and send assignment'), run: () => checkAssignment(app, i) } : null, (LANGS[langOf(a ? a.path : '')] || {}).trace ? { icon: 'steps', label: t('Run step by step'), hint: t('See every variable change'), run: () => i.run({ trace: true }) } : null, a && /\.php$/i.test(a.path) ? { icon: 'globe', label: t('Run as a web page'), run: () => i.run({ as: 'web' }) } : null, a && /\.php$/i.test(a.path) ? { icon: 'code', label: t('Run in the console'), run: () => i.run({ as: 'console' }) } : null, a ? { icon: 'search', label: t('Find and replace'), run: () => i.find() } : null, a ? { icon: 'brush', label: t('Format code'), run: () => i.format() } : null, a ? { icon: 'clock', label: t('Version history'), run: () => i.history() } : null,
    { icon: 'keyboard', label: t('Ready-made input'), hint: t('Lines the program reads first'), run: async () => { let v = i.preset; const ok = await dialog(t('Ready-made input'), h('div', null, field(t('One answer on each line'), v, (x) => { v = x; }, { rows: 5, code: true }), h('p', { class: 'hint' }, t('Useful when you run the same program many times. Leave it empty to type while the program runs.'))), [{ label: t('Cancel'), value: false }, { label: t('Save'), value: true, kind: 'primary' }]); if (ok) i.preset = v.replace(/\n+$/, ''); } },
    i.files.has('practice.db') ? { icon: 'db', label: t('Reset the database'), run: () => i.resetDb() } : null, { icon: 'git', label: 'GitHub', hint: p.git ? `${p.git.owner}/${p.git.repo}` : gh.clientId() ? t('Upload, update, publish a website') : t('Coming soon'), run: () => gitDialog(app, i) }, { icon: 'print', label: t('Make a lab record PDF'), run: () => { if (i.lastRun) app.lastRuns[p.id] = i.lastRun; app.nav('lab', { pid: p.id }); } }, { icon: 'share', label: t('Share as ZIP'), run: () => i.exportZip(true) }, { icon: 'save', label: t('Save ZIP to this phone'), run: () => i.exportZip(false) }, { icon: 'gear', label: t('Settings'), run: openSettings }, { icon: 'close', label: t('Close project'), run: () => { app.stack = [{ view: 'home' }, { view: 'ide' }]; app.root('projects'); } }]);
}

// ---- side panels ----
function openDrawer() {
  let api; const go = (f) => () => { api.close(); f(); };
  const items = [['home', t('Home'), () => app.root('home')], ['code', t('My projects'), () => app.root('projects')], ['book', t('Learn'), () => app.root('learn')], ['target', t('Practice'), () => app.root('practice')], null, ['people', t('Assignments'), () => app.nav('assign')], ['print', t('Lab record'), () => app.nav('lab', {})], ['award', t('Certificates'), () => app.nav('certs')], null, ['gear', t('Settings'), openSettings], ['keyboard', t('Help and shortcuts'), () => app.nav('help')], ['info', t('About'), () => app.nav('about')]];
  const box = h('nav', { class: 'drawer', 'aria-label': t('Menu'), tabindex: '-1' }, h('div', { class: 'drawer-head' }, h('b', null, 'CodeTakhti'), h('span', null, 'Ibtidaa Tech')), items.map((x) => (x ? h('button', { type: 'button', class: 'drawer-item', onclick: go(x[2]) }, icon(x[0], 21), x[1]) : h('hr'))), h('p', { class: 'sdg' }, h('span', null, 'SDG 4'), t('Quality Education')));
  api = overlay(box, { side: 'left' });
}
function openSettings() {
  const box = h('aside', { class: 'drawer right', 'aria-label': t('Settings'), tabindex: '-1' }); const api = overlay(box, { side: 'right' });
  const set = async (k, v, redraw = true) => { await setSetting(k, v); if (redraw) { const y = box.scrollTop; draw(); box.scrollTop = y; } };
  const toggle = (k, label, hint) => h('label', { class: 'switch' }, h('span', { class: 'grow' }, label, hint ? h('small', null, hint) : null), h('input', { type: 'checkbox', role: 'switch', checked: settings[k], onchange: (e) => set(k, e.target.checked) }), h('i', { 'aria-hidden': 'true' }));
  const choice = (k, label, opts) => h('div', { class: 'choice', role: 'radiogroup', 'aria-label': label }, h('span', { class: 'label' }, label), h('div', { class: 'chips' }, opts.map(([v, l]) => h('button', { type: 'button', role: 'radio', class: 'chip' + (settings[k] === v ? ' on' : ''), 'aria-checked': String(settings[k] === v), onclick: () => set(k, v) }, l))));
  const draw = async () => {
    const signed = await gh.signedIn().catch(() => false);
    clear(box, h('div', { class: 'dialog-head' }, h('h2', null, t('Settings')), iconBtn('close', t('Close'), () => api.close())),
      h('h3', null, t('Language and look')), choice('lang', 'Language / भाषा', [['en', 'English'], ['hi', 'हिन्दी']]), choice('theme', t('Theme'), [['light', t('Light')], ['dark', t('Dark')]]), choice('uiScale', t('Text size'), [[0.9, t('Small')], [1, t('Normal')], [1.15, t('Large')], [1.3, t('Largest')]]),
      h('h3', null, t('Editor')), choice('fontSize', t('Code size'), [[12, '12'], [14, '14'], [16, '16'], [18, '18'], [22, '22']]), choice('tabSize', t('Spaces in a tab'), [[2, '2'], [4, '4'], [8, '8']]), toggle('wrap', t('Wrap long lines')), toggle('suggest', t('Suggestions while typing')), toggle('live', t('Refresh web preview by itself')), toggle('split', t('Code and output side by side on wide screens')),
      h('h3', null, t('Easier to use')), toggle('dyslexic', t('Dyslexia-friendly font'), t('OpenDyslexic for menus and lessons')), toggle('contrast', t('High contrast')), toggle('calm', t('Less movement')), toggle('low', t('Low data and low memory'), t('Blocks internet files in previews, keeps fewer old versions and frees memory after each run')),
      h('h3', null, 'GitHub'), h('div', { class: 'row pad-x' }, signed ? h('button', { class: 'btn', type: 'button', onclick: async () => { await gh.signOut(); toast(t('Signed out')); draw(); } }, t('Sign out')) : gh.clientId() ? h('button', { class: 'btn', type: 'button', onclick: async () => { if (await ensureSignIn()) draw(); } }, t('Sign in')) : soon()),
      h('h3', null, t('AI help')), h('p', { class: 'hint' }, t('Optional. Uses your own key from Gemini, Groq, OpenRouter or OpenAI.')), h('div', { class: 'row pad-x' }, h('button', { class: 'btn', type: 'button', onclick: aiSettings }, icon('key', 18), t('AI settings'))),
      h('h3', null, t('About this app')), h('dl', { class: 'facts' }, h('dt', null, t('Version')), h('dd', null, app.info.version || '-'), h('dt', null, t('Build')), h('dd', null, String(app.info.build || '-'))));
  };
  draw();
}
const versionText = () => `${t('Version')} ${app.info.version || '-'}, ${t('build')} ${app.info.build || '-'}`;
function applyLook() {
  const r = document.documentElement; r.lang = settings.lang; labels.close = t('Close'); r.dataset.theme = settings.contrast ? 'contrast' : settings.theme; r.classList.toggle('calm', settings.calm); r.classList.toggle('dys', settings.dyslexic); r.style.setProperty('--scale', settings.uiScale); r.style.setProperty('--code-size', settings.fontSize + 'px');
  const dark = settings.theme === 'dark' || settings.contrast; if (applyLook.dark !== dark) { applyLook.dark = dark; call('app.theme', { dark }); }
}
let lastLang;
onChange((w) => { if (w !== 'settings') return; applyLook(); if (app.ide) app.ide.settingsChanged(); if (lastLang !== settings.lang) { lastLang = settings.lang; if (app.ide) { const p = app.ide.p; const open = app.current().view === 'ide'; app.ide.saveNow().then(() => { app.ide.destroy(); app.ide = null; if (open) app.openProject(p); else app.refresh(); }); } else app.refresh(); } });

// ---- help and about ----
function helpView() {
  const keys = [['Ctrl + Enter / F5', t('Run or stop')], ['F10', t('Run step by step')], ['Ctrl + S', t('Save a version')], ['Ctrl + F', t('Find and replace')], ['Shift + Alt + F', t('Format code')], ['Ctrl + /', t('Comment line')], ['Ctrl + P', t('Open file')], ['Ctrl + N', t('New file')], ['Ctrl + B', t('Show or hide files')], ['Ctrl + J', t('Show or hide output')], ['Ctrl + 1 ... 9', t('Go to a tab')], ['Ctrl + W', t('Close tab')], ['Ctrl + Z / Y', t('Undo or redo')]];
  const q = [['What do the tools do?', 'The button with the spanner shows ten tools for the language of the open file: pictures of memory and calls, dry-run tables, flowcharts, diagrams, checks, code makers and a version helper. Open a file and tap it. The pictures can be saved.'], ['How does Open in Chrome work?', 'It shows a running website in the browser of this phone, without internet. For other programs it makes a page with the code, the output and the charts. The address contains a secret code, only this phone can reach it, and it stops when you close the project. Pages made by PHP or Go load only while Chrome stays in the window that CodeTakhti opened, because Android puts apps in the background to sleep.'], [t('Which Python packages work?'), t('The standard library, NumPy, Pandas and Matplotlib. Other packages cannot be installed, and programs that open windows (Tkinter, Pygame) do not run.')], [t('Does it work without internet?'), t('Yes. Coding, running, lessons, practice and PDFs work offline. GitHub, AI help and websites that load internet files need a connection.')], [t('My program never stops'), t('Tap Stop. The program is ended at once, and loops in web pages are stopped after 4 seconds.')], [t('Where are my files?'), t('Inside CodeTakhti on this phone. Uninstalling the app deletes them, so save a ZIP or use GitHub for work you want to keep.')], [t('Why is the first run slow?'), t('The language itself has to start, which takes a few seconds. Later runs are quick until the app is closed.')], [t('What works in TypeScript?'), t('TypeScript 6 with strict checking, as in new projects. While you write, mistakes are underlined, and the line below the code tells what each name is. import and export work between your files, and a tsconfig.json in the project changes how strict the check is. In a website, script.ts becomes script.js when you tap Run. npm packages, Node.js and React are not available.')], [t('What works in C?'), t('The standard library, your own .h and .c files, and reading and writing files in the project. conio.h has clrscr(), getch() and getche(), and graphics.h draws on a picture as in Turbo C. windows.h and threads do not work. The tools choose C89 to C23. If a program reads until the end of input, tap End.')], [t('What works in C++?'), t('C++17 with the whole standard library: string, vector, map, algorithm, exceptions, templates and files. bits/stdc++.h works, and so do iostream.h from older books and graphics.h. thread and windows.h do not work. The tools choose C++11 to C++23. The first C++ program after opening the app takes a little longer.')], [t('What works in Java?'), t('The Java 25 language with the Java 21 library: Scanner, collections, streams, records, dates, files and threads. Packages and several files work too. Swing windows, JUnit tests and JDBC work with our own small versions of these libraries, and JDBC keeps its tables in a SQLite file. Applets, JavaFX and network classes do not work. About 4,000 method calls fit inside each other, fewer than on a computer.')], [t('What works in Go?'), t('Go 1.27 with its own compiler and nearly the whole standard library, goroutines, generics, several packages with go.mod, and files. A server with http.ListenAndServe opens in the preview: links, forms, cookies and JSON work offline. Files that end with _test.go run their tests and benchmarks, and Format code also adds missing imports. Packages from the internet such as Gin or GORM, https, database/sql, os/exec and cgo are not available. Goroutines take turns on one processor core.')], [t('What works in PHP?'), t('PHP 8.4 in two ways. A program with readline and echo runs in the console. A file that makes HTML opens in the preview with a small web server on your phone: links, forms, uploads, cookies, sessions, redirects and JSON all work offline. If the app chose the wrong way, the project menu has the other one. SQLite works through PDO, and Hindi text through the mb_ functions. Programs with mysqli, or PDO for MySQL, run too: their database is a SQLite file in the project, so rare MySQL commands may differ. curl, mail, GD pictures, XML, Composer and frameworks such as Laravel are not available.')]];
  return h('div', { class: 'page' }, h('h2', null, t('Questions')), q.map(([a, b]) => h('details', null, h('summary', null, a), h('p', null, b))), h('h2', null, t('Keyboard shortcuts')), h('p', { class: 'muted' }, t('For a Bluetooth or USB keyboard.')), h('table', { class: 'data keys' }, h('tbody', null, keys.map(([k, l]) => h('tr', null, h('td', { dir: 'ltr' }, h('kbd', null, k)), h('td', null, l))))));
}
async function licenceText(title, files) { const all = await Promise.all(files.map((f) => fetch(f).then((r) => (r.ok ? r.text() : '')))); dialog(title, h('pre', { class: 'licence', dir: 'ltr' }, all.join('\n\n')), [], { class: 'tall' }); }
function aboutView() {
  const links = [['Website', 'https://ibtidaatech.com/'], ['YouTube', 'https://www.youtube.com/@IbtidaaTech'], ['Instagram', 'https://www.instagram.com/ibtidaatech/'], ['LinkedIn', 'https://www.linkedin.com/company/ibtidaatech/'], ['WhatsApp', 'https://whatsapp.com/channel/0029Vb6R2Pq0wajovObeUw1d'], ['ibtidaatech@gmail.com', 'mailto:ibtidaatech@gmail.com']];
  const lic = [['Go: compiler, linker and standard library', 'BSD 3-Clause'], ['zstddec with Zstandard', 'MIT, BSD 3-Clause'], ['PHP and the Zend Engine', 'PHP License 3.01, Zend Engine License 2.00'], ['libmbfl and libbcmath, parts of PHP', 'LGPL 2.1'], ['PCRE2, timelib and xxHash, parts of PHP', 'BSD, MIT'], ['SQLite', 'Public domain'], ['Prettier plugin for PHP', 'MIT'], ['php-parser', 'BSD 3-Clause'], ['Java compiler and library (OpenJDK)', 'GPL 2 with Classpath Exception'], ['TeaVM and teavm-javac, which bring the Java compiler to the phone', 'Apache 2.0'], ['TypeScript', 'Apache 2.0'], ['Clang, LLVM and LLD (YoWASP build)', 'Apache 2.0 with LLVM exception'], ['libc++, libc++abi and libunwind (LLVM)', 'Apache 2.0 with LLVM exception'], ['wasi-libc', 'Apache 2.0 with LLVM exception, MIT, BSD'], ['Python and Pyodide', 'PSF License, MPL 2.0'], ['NumPy, Pandas', 'BSD 3-Clause'], ['Matplotlib', 'Matplotlib License (BSD style)'], ['CodeMirror, Acorn, fflate, browser_wasi_shim, sql.js, Prettier, autopep8, qrcode-generator', 'MIT'], ['jsQR', 'Apache 2.0'], ['Source Serif, Source Sans, JetBrains Mono, OpenDyslexic', 'SIL Open Font License 1.1'], ['Flutter', 'BSD 3-Clause']];
  return h('div', { class: 'page' }, h('h1', null, 'CodeTakhti'), h('p', null, t('Write, run and learn code on your phone.')), h('p', { class: 'muted' }, versionText()), h('p', null, t('Designed and developed by Ibtidaa Tech.')), h('p', null, t('A takhti is the wooden board on which generations of children learned to write. This one is for code.')),
    h('h2', null, t('Sustainable Development Goal')), h('ul', { class: 'goals' }, [[4, t('Quality Education'), t('Free lessons and tools that work offline. No laptop needed.')]].map(([n, a, b]) => h('li', null, h('span', { class: 'goal' }, n), h('span', null, h('b', null, a), h('small', null, b))))),
    h('h2', null, t('Follow and contact')), h('div', { class: 'row' }, links.map(([l, u]) => h('button', { class: 'btn small', type: 'button', onclick: () => openUrl(u) }, l))), h('h2', null, t('Privacy')), h('p', null, t('Your code stays on this phone. There are no ads, no tracking and no account. Data leaves the phone only when you use GitHub, AI help, sharing, or a program that opens the internet. The app also asks Google Play whether a newer version is ready.')), h('button', { class: 'link', type: 'button', onclick: () => openUrl(CONFIG.privacyUrl) }, t('Privacy policy')),
    h('h2', null, t('Open-source software')), h('table', { class: 'data' }, h('tbody', null, lic.map(([a, b]) => h('tr', null, h('td', null, a), h('td', null, b))))),
    h('p', null, 'The source code of the Java parts is free for everyone. We changed the packing, one small part of the compiler, so that it keeps the names of variables, and added java.lang.IO. JUnit, JDBC and Swing in this app are our own small versions and contain no code of the originals.'),
    h('p', null, t('We changed the Go tools so that they fit on a phone, and connected web servers and the step-by-step view to the app. Go is a trademark of Google, and this app is not made or approved by Google.')),
    h('p', null, t('This product includes PHP software, freely available from www.php.net/software. We compiled it for phones. Our changes are in the source code of CodeTakhti.')),
    h('div', { class: 'row' }, h('button', { class: 'btn small', type: 'button', onclick: () => licenceText('Java', ['/java/LICENSE.txt', '/java/ADDITIONAL_LICENSE_INFO.txt', '/java/ASSEMBLY_EXCEPTION.txt', '/java/NOTICES.txt']) }, t('Java licence')), h('button', { class: 'btn small', type: 'button', onclick: () => licenceText('C, C++', ['/c/LICENSE.txt']) }, t('C and C++ licence')), h('button', { class: 'btn small', type: 'button', onclick: () => licenceText('TypeScript', ['/ts/LICENSE.txt', '/ts/NOTICES.txt']) }, t('TypeScript licence')), h('button', { class: 'btn small', type: 'button', onclick: () => licenceText('Go', ['/go/LICENSE.txt']) }, t('Go licence')), h('button', { class: 'btn small', type: 'button', onclick: () => licenceText('PHP', ['/php/LICENSE.txt', '/php/NOTICES.txt']) }, t('PHP licence')), h('button', { class: 'btn small', type: 'button', onclick: () => openUrl('https://github.com/openjdk/jdk21u') }, t('Java library source')), h('button', { class: 'btn small', type: 'button', onclick: () => openUrl('https://github.com/Vsprocessing/teavm-javac') }, t('Java compiler source'))), brandFoot());
}

// ---- keyboard, window size, start ----
document.addEventListener('keydown', (e) => { if (e.defaultPrevented || overlayOpen()) return; if (app.current() && app.current().view === 'ide' && app.ide.shortcut(e)) e.preventDefault(); });
let tallest = 0; let lastW = 0;
const size = () => { if (window.innerWidth !== lastW) { tallest = 0; lastW = window.innerWidth; } tallest = Math.max(tallest, window.innerHeight); document.body.classList.toggle('kb', window.innerHeight < tallest * 0.75 && window.innerHeight < 620); };
window.addEventListener('resize', size); size();
document.addEventListener('visibilitychange', () => { if (document.hidden && app.ide) app.ide.saveNow(); });

async function welcome() {
  await dialog('CodeTakhti', h('div', null, h('p', null, 'Choose your language. You can change it later in Settings.'), h('p', null, 'अपनी भाषा चुनें। इसे बाद में Settings में बदल सकते हैं।')), [{ label: 'English', run: () => { setSetting('lang', 'en'); return true; }, kind: 'primary' }, { label: 'हिन्दी', run: () => { setSetting('lang', 'hi'); return true; }, kind: 'primary' }]);
  setSetting('welcomed', true);
}
(async () => {
  try { app.info = await call('app.info'); setRam(app.info.ramMb); } catch { /* not important */ }
  await loadAll(app.info); lastLang = settings.lang; applyLook();
  app.stack = [{ view: 'home' }]; await render();
  await call('app.ready');
  if (!settings.welcomed) welcome();
  if (!settings.low) setTimeout(() => { if (!running()) (engines[settings.lastLang] || engines.py).start(); }, 2500); // warm up the last language, so the first run is quick
})();

