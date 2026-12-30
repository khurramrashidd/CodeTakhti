// Lab records, assignments and certificates.
import { h, icon, clear, dialog, toast, confirmBox } from './lib/dom.js';
import { t, L, en } from './lib/i18n.js';
import { fs, printHtml, shareFile, saveFile, pickFile, copyText, textToB64, b64ToText, fromB64, toB64 } from './lib/bridge.js';
import { settings, setSetting, progress, saveProgress, projects, saveProjects, createProject, dirOf, isText, newId, queued } from './lib/store.js';
import { deflateSync, inflateSync, strToU8, strFromU8 } from 'fflate';
import { labHtml, certHtml } from './print.js';
import { TRACKS, doneCount } from './learn.js';
import { runTests } from './trybox.js';
import { resultList } from './practice.js';
import { PROBLEMS } from './content/problems.js';
import { langOf, LANG_NAME } from './editor.js';
import { LANGS, RUNNABLE, langName } from './langs.js';

export const field = (label, value, set, o = {}) => h('label', { class: 'field' }, h('span', null, label), h(o.rows ? 'textarea' : 'input', { type: o.type || (o.rows ? null : 'text'), rows: o.rows, value: value || '', placeholder: o.hint, oninput: (e) => set(e.target.value), dir: o.code ? 'ltr' : null, class: o.code ? 'mono' : '', autocapitalize: o.code ? 'off' : null, spellcheck: o.code ? 'false' : null }));
const dateText = (d = new Date()) => new Intl.DateTimeFormat('en-IN', { day: 'numeric', month: 'long', year: 'numeric' }).format(d);

// ---- lab record ----
export async function labView(app, { pid } = {}) {
  const p = projects.find((x) => x.id === pid);
  if (!p) return h('div', { class: 'page' }, h('p', { class: 'lead' }, t('A lab record puts your aim, program and output into one neat PDF for your file.')), h('h2', null, t('Choose a project')), projects.length ? h('ul', { class: 'rows' }, projects.map((x) => h('li', null, h('button', { type: 'button', class: 'lesson-row', onclick: () => app.nav('lab', { pid: x.id }) }, icon('folder', 20), h('span', { class: 'grow' }, x.name), icon('next', 16))))) : h('p', { class: 'muted' }, t('You have no projects yet. Write a program first.')));
  const s = settings.student; const all = (await fs.list(dirOf(p.id))).filter((f) => !f.dir && isText(f.path) && f.size < 200000).map((f) => f.path).sort();
  const last = app.lastRuns[p.id];
  const d = (p.lab = { no: '', title: p.name, aim: '', theory: '', steps: '', result: '', date: dateText(), output: '', ...p.lab });
  if (last && last.output) d.output = last.output;
  let files = new Set((d.files || []).filter((f) => all.includes(f))); if (!files.size) files = new Set(all.filter((f) => LANGS[langOf(f)] || /\.(html|css|sql)$/i.test(f)).slice(0, 4));
  const images = last ? last.images || [] : [];
  const st = (k) => (v) => { s[k] = v; setSetting('student', s); }; const set = (k) => (v) => { d[k] = v; queued('lab', () => saveProjects()); };
  const make = async () => {
    if (!d.title.trim()) { toast(t('Type a title'), 'bad'); return; } if (!files.size) { toast(t('Choose at least one file'), 'bad'); return; }
    d.files = [...files]; await saveProjects();
    const list = []; for (const f of all) if (files.has(f)) list.push({ path: f, text: await fs.read(`${dirOf(p.id)}/${f}`) });
    try { await printHtml(`${d.no ? `Experiment ${d.no} ` : ''}${d.title}`, labHtml({ ...d, name: s.name, roll: s.roll, cls: s.cls, college: s.college, subject: s.subject, files: list, images }), 16); } catch (e) { toast(e.message, 'bad'); }
  };
  return h('div', { class: 'page form' }, h('p', { class: 'lead' }, p.name),
    h('fieldset', null, h('legend', null, t('About you (saved for next time)')), field(t('Name'), s.name, st('name')), field(t('Roll number'), s.roll, st('roll')), field(t('Class or semester'), s.cls, st('cls')), field(t('School or college'), s.college, st('college')), field(t('Subject'), s.subject, st('subject'))),
    h('fieldset', null, h('legend', null, t('This experiment')), field(t('Experiment number'), d.no, set('no')), field(t('Title'), d.title, set('title')), field(t('Date'), d.date, set('date')), field(t('Aim'), d.aim, set('aim'), { rows: 2 }), field(t('Theory (optional)'), d.theory, set('theory'), { rows: 4 }), field(t('Algorithm (optional)'), d.steps, set('steps'), { rows: 4 })),
    h('fieldset', null, h('legend', null, t('Program files')), all.map((f) => h('label', { class: 'check' }, h('input', { type: 'checkbox', checked: files.has(f), onchange: (e) => { if (e.target.checked) files.add(f); else files.delete(f); } }), f))),
    h('fieldset', null, h('legend', null, t('Output')), last ? null : h('p', { class: 'hint' }, t('Run the program first and the output is filled in for you.')), field(t('Output text'), d.output, set('output'), { rows: 6, code: true }), images.length ? h('p', { class: 'hint' }, t('{n} charts from the last run will be added.', { n: images.length })) : null, field(t('Conclusion'), d.result, set('result'), { rows: 2 })),
    h('button', { class: 'btn primary wide', type: 'button', onclick: make }, icon('print', 20), t('Make PDF')), h('p', { class: 'hint' }, t('On the next screen choose "Save as PDF", or pick your printer.')));
}

// ---- certificates ----
const hash = async (s) => [...new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s)))].slice(0, 5).map((b) => b.toString(16).padStart(2, '0')).join('').toUpperCase();
export function certView(app) {
  const s = settings.student;
  return h('div', { class: 'page' }, h('p', { class: 'lead' }, t('Finish every lesson of a course to get its certificate as a PDF.')), field(t('Your name on the certificate'), s.name, (v) => { s.name = v; setSetting('student', s); }),
    TRACKS.map((tr) => { const n = doneCount(tr); const ok = n === tr.items.length; return h('section', { class: 'cert' + (ok ? ' ok' : '') }, h('h2', null, L(tr.t)), h('p', { class: 'muted' }, t('{n} of {m} lessons done', { n, m: tr.items.length })), ok ? h('button', { class: 'btn primary', type: 'button', onclick: async () => {
      if (!s.name.trim()) { toast(t('Type your name first'), 'bad'); return; }
      const at = new Date(Math.max(...tr.items.map((l) => progress.lessons[l.id].at))); let c = progress.certs.find((x) => x.track === tr.id && x.name === s.name.trim());
      if (!c) { c = { track: tr.id, name: s.name.trim(), id: 'CT-' + await hash(`${tr.id}|${s.name.trim()}|${at.getTime()}`) }; progress.certs.push(c); await saveProgress(); }
      try { await printHtml(`CodeTakhti certificate ${s.name}`, certHtml({ name: c.name, course: en(tr.t), lessons: tr.items.length, topics: tr.items.filter((_, i) => i % 2 === 0).map((l) => en(l.t)).join(', '), date: dateText(at), id: c.id })); } catch (e) { toast(e.message, 'bad'); }
    } }, icon('award', 20), t('Make certificate')) : h('button', { class: 'btn', type: 'button', onclick: () => app.nav('learn') }, t('Continue learning'))); }),
    h('p', { class: 'hint' }, t('The certificate says that it was made on your own phone. It is a record of your learning, not a verified document.')));
}

// ---- assignments ----
let data = null; // {made:[{...assignment, works:[]}], got:[]}
const load = async () => { if (!data) { try { data = (await fs.exists('meta/assignments.json')) ? JSON.parse(await fs.read('meta/assignments.json')) : { made: [] }; } catch { data = { made: [] }; } } return data; };
const save = () => { const s = JSON.stringify(data); return queued('assign', () => fs.write('meta/assignments.json', s)); };
const b64url = (b) => toB64(b).replaceAll('+', '-').replaceAll('/', '_').replace(/=+$/, '');
export const pack = (a) => { const { works, ...x } = a; return 'CTA1:' + b64url(deflateSync(strToU8(JSON.stringify(x)), { level: 9 })); };
export function unpack(text) {
  let raw = null;
  try { raw = fromB64(String(text).trim().match(/CTA1:([\w-]+)/)[1].replaceAll('-', '+').replaceAll('_', '/')); } catch { /* reported below */ }
  if (raw && raw.length > 200000) throw new Error(t('This assignment is too large.'));
  let a = null;
  try { a = JSON.parse(strFromU8(inflateSync(raw))); } catch { /* reported below */ }
  return clean(a);
}
function clean(a) {
  if (!a || typeof a.title !== 'string' || !RUNNABLE.includes(a.lang)) throw new Error(t('This is not a CodeTakhti assignment.'));
  const str = (v, n) => String(v || '').slice(0, n);
  return { id: str(a.id, 40), title: str(a.title, 120), by: str(a.by, 80), text: str(a.text, 5000), due: str(a.due, 20), lang: a.lang, start: str(a.start, 20000), tests: (Array.isArray(a.tests) ? a.tests : []).slice(0, 30).map((x) => (x.fn ? { fn: str(x.fn, 60), args: Array.isArray(x.args) ? x.args : [], want: x.want === undefined ? null : x.want } : x.types ? { types: str(x.types, 3000), say: str(x.say, 300), use: (Array.isArray(x.use) ? x.use : []).slice(0, 5).map((v) => str(v, 60)) } : { stdin: str(x.stdin, 5000), want: str(x.want, 10000) })) };
}
export async function assignView(app) {
  await load(); const mine = projects.filter((p) => p.assign);
  return h('div', { class: 'page' },
    h('section', null, h('h2', null, t('For students')), h('p', { class: 'muted' }, t('Get an assignment from your teacher as a QR code, a file or a text code.')), h('div', { class: 'row' }, h('button', { class: 'btn primary', type: 'button', onclick: () => scan(app) }, icon('qr', 20), t('Scan QR')), h('button', { class: 'btn', type: 'button', onclick: () => openFile(app) }, t('Open file')), h('button', { class: 'btn', type: 'button', onclick: () => paste(app) }, t('Paste code'))),
      mine.length ? h('ul', { class: 'rows' }, mine.map((p) => h('li', null, h('button', { type: 'button', class: 'lesson-row', onclick: () => app.openProject(p) }, icon('file', 20), h('span', { class: 'grow' }, p.assign.title, h('small', null, [p.assign.by, p.assign.due ? `${t('due')} ${p.assign.due}` : ''].filter(Boolean).join(', '))), icon('next', 16))))) : null),
    h('section', null, h('h2', null, t('For teachers')), h('p', { class: 'muted' }, t('Create an assignment, share it, and check the work your students send back. Everything stays on your phone.')), h('button', { class: 'btn primary', type: 'button', onclick: () => app.nav('assign-edit', {}) }, icon('plus', 20), t('New assignment')),
      data.made.length ? h('ul', { class: 'rows' }, data.made.map((a) => h('li', null, h('button', { type: 'button', class: 'lesson-row', onclick: () => app.nav('assign-one', { id: a.id }) }, icon('people', 20), h('span', { class: 'grow' }, a.title, h('small', null, t('{n} submissions', { n: a.works.length }))), icon('next', 16))))) : null));
}
export async function assignEdit(app, { id }) {
  await load(); const old = data.made.find((x) => x.id === id);
  const a = old ? structuredClone(old) : { id: newId(), title: '', by: settings.student.name || '', text: '', due: '', lang: 'py', start: '', tests: [{ stdin: '', want: '' }], works: [] };
  const tests = h('div'); const page = h('div', { class: 'page form' });
  const drawTests = () => clear(tests, a.tests.map((x, i) => (x.fn ? h('pre', { class: 'code-block', dir: 'ltr' }, `${x.fn}(${x.args.map((v) => JSON.stringify(v)).join(', ')}) = ${JSON.stringify(x.want)}`) : x.types ? h('pre', { class: 'code-block', dir: 'ltr' }, x.say) : h('div', { class: 'test-edit' }, h('b', null, t('Test {n}', { n: i + 1 })), field(t('What the student types (one per line)'), x.stdin, (v) => { x.stdin = v; }, { rows: 2, code: true }), field(t('What the program must print'), x.want, (v) => { x.want = v; }, { rows: 2, code: true }), a.tests.length > 1 ? h('button', { class: 'btn small', type: 'button', onclick: () => { a.tests.splice(i, 1); drawTests(); } }, t('Remove')) : null))), a.tests[0] && a.tests[0].fn ? null : h('button', { class: 'btn small', type: 'button', onclick: () => { a.tests.push({ stdin: '', want: '' }); drawTests(); } }, t('Add a test')));
  const draw = () => {
    clear(page, h('button', { class: 'btn', type: 'button', onclick: () => pickProblem((p) => { Object.assign(a, { title: L(p.t), text: L(p.d).replaceAll('`', ''), lang: p.lang, start: p.start, tests: structuredClone(p.tests) }); draw(); }) }, t('Start from a practice problem')),
      field(t('Title'), a.title, (v) => { a.title = v; }), field(t('Teacher'), a.by, (v) => { a.by = v; }), field(t('Instructions'), a.text, (v) => { a.text = v; }, { rows: 5 }), field(t('Due date (optional)'), a.due, (v) => { a.due = v; }, { type: 'date' }),
      h('label', { class: 'field' }, h('span', null, t('Language')), h('select', { onchange: (e) => { a.lang = e.target.value; } }, RUNNABLE.map((k) => h('option', { value: k, selected: a.lang === k }, langName(k))))), field(t('Starter code (optional)'), a.start, (v) => { a.start = v; }, { rows: 5, code: true }),
      h('h2', null, t('Tests')), h('p', { class: 'hint' }, t('The first test is shown to students. The others are hidden on screen, but a determined student could find them in the file.')), tests,
      h('button', { class: 'btn primary wide', type: 'button', onclick: async () => {
        if (!a.title.trim()) { toast(t('Type a title'), 'bad'); return; }
        a.tests = a.tests.filter((x) => x.fn || x.types || x.want.trim()); const i = data.made.findIndex((x) => x.id === a.id); if (i >= 0) data.made[i] = a; else data.made.unshift(a);
        await save(); app.nav('assign-one', { id: a.id }, true);
      } }, t('Save assignment'))); drawTests();
  };
  draw(); return page;
}
function pickProblem(done) { let api; dialog(t('Practice problems'), h('div', null, PROBLEMS.map((p) => h('button', { type: 'button', class: 'sheet-item', onclick: () => { api.close(); done(p); } }, icon('target', 18), h('span', null, L(p.t), h('small', null, langName(p.lang)))))), [], { ref: (x) => { api = x; }, class: 'tall' }); }
export async function assignOne(app, { id }) {
  await load(); const a = data.made.find((x) => x.id === id); if (!a) return h('p', { class: 'page' }, t('This assignment was deleted.'));
  const list = h('div'); const code = pack(a);
  const draw = () => clear(list, a.works.length ? [h('div', { class: 'table-wrap' }, h('table', { class: 'data' }, h('thead', null, h('tr', null, [t('Roll number'), t('Name'), t('Tests passed'), ''].map((x) => h('th', null, x)))), h('tbody', null, a.works.map((w) => h('tr', null, h('td', null, w.roll), h('td', null, w.name), h('td', null, w.checked ? `${w.passed}/${w.total}` : t('not checked')), h('td', null, h('button', { class: 'btn small', type: 'button', onclick: () => view(w) }, t('Open')))))))), h('div', { class: 'row' }, h('button', { class: 'btn', type: 'button', onclick: checkAll }, t('Check all again')), h('button', { class: 'btn', type: 'button', onclick: csv }, t('Marks as CSV')))] : h('p', { class: 'muted' }, t('No submissions yet. Students send you a .ctwork file; add it here.')));
  const check = async (w) => { const r = await runTests(a.lang, w.code, a.tests); w.checked = true; w.total = a.tests.length; w.passed = r.results.filter((x) => x.ok).length; w.error = r.error ? r.error.text : ''; return r; };
  const checkAll = async () => { for (const w of a.works) { toast(t('Checking {name}...', { name: w.name || w.roll })); try { await check(w); } catch (e) { w.error = e.message; } } await save(); draw(); toast(t('All checked')); };
  const view = (w) => dialog(w.name || w.roll, h('div', null, h('p', { class: 'muted' }, `${w.roll} ${new Date(w.at).toLocaleString('en-IN')}`), h('pre', { class: 'code-block', dir: 'ltr' }, w.code), w.error ? h('pre', { class: 'con-err' }, w.error) : null), [{ label: t('Delete'), kind: 'danger', run: async () => { a.works.splice(a.works.indexOf(w), 1); await save(); draw(); return true; } }], { class: 'tall' });
  const csv = async () => { const q = (s) => { const x = String(s ?? ''); return `"${(/^[=+\-@]/.test(x) ? "'" + x : x).replaceAll('"', '""')}"`; }; const text = '\ufeff' + [['Roll number', 'Name', 'Passed', 'Total', 'Submitted'], ...a.works.map((w) => [w.roll, w.name, w.passed, w.total, new Date(w.at).toLocaleString('en-IN')])].map((r) => r.map(q).join(',')).join('\r\n'); try { if (await saveFile(`${a.title} marks.csv`, 'text/csv', textToB64(text))) toast(t('Saved to this phone')); } catch (e) { toast(e.message, 'bad'); } };
  const add = async () => { try { const f = await pickFile(); if (!f) return; const w = JSON.parse(b64ToText(f.data)); if (w.kind !== 'ctwork') throw new Error(t('This is not a CodeTakhti submission.')); if (w.aid !== a.id) throw new Error(t('This work is for another assignment: {name}', { name: String(w.title).slice(0, 80) })); const x = { name: String(w.name || '').slice(0, 80), roll: String(w.roll || '').slice(0, 40), code: String(w.code || '').slice(0, 100000), at: +w.at || Date.now() }; toast(t('Checking...')); try { await check(x); } catch (e) { x.error = e.message; } const i = a.works.findIndex((y) => y.roll === x.roll && y.name === x.name); if (i >= 0) a.works[i] = x; else a.works.push(x); await save(); draw(); toast(t('Added {name}', { name: x.name || x.roll })); } catch (e) { toast(e instanceof SyntaxError ? t('This is not a CodeTakhti submission.') : e.message, 'bad'); } };
  const qrBox = h('div', { class: 'qr' });
  if (code.length <= 1400) { const { default: qrcode } = await import('qrcode-generator'); const q = qrcode(0, 'L'); q.addData(code); q.make(); const n = q.getModuleCount(); const c = h('canvas', { width: String((n + 8) * 6), height: String((n + 8) * 6), role: 'img', 'aria-label': t('QR code for this assignment') }); const g = c.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, c.width, c.height); g.fillStyle = '#000'; for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (q.isDark(y, x)) g.fillRect((x + 4) * 6, (y + 4) * 6, 6, 6); qrBox.append(c, h('p', { class: 'muted' }, t('Students open Assignments and tap Scan QR.'))); } else qrBox.append(h('p', { class: 'muted' }, t('This assignment is too long for a QR code. Share it as a file.')));
  draw();
  return h('div', { class: 'page' }, h('h1', null, a.title), a.text ? h('p', null, a.text) : null, qrBox, h('div', { class: 'row' }, h('button', { class: 'btn primary', type: 'button', onclick: () => shareFile(`${a.title}.ctassign`, 'application/octet-stream', textToB64(code)).catch((e) => toast(e.message, 'bad')) }, icon('share', 20), t('Share file')), h('button', { class: 'btn', type: 'button', onclick: () => { copyText(code); toast(t('Copied')); } }, t('Copy code')), h('button', { class: 'btn', type: 'button', onclick: () => app.nav('assign-edit', { id }) }, t('Edit')), h('button', { class: 'btn danger', type: 'button', onclick: async () => { if (await confirmBox(t('Delete {name}?', { name: a.title }), t('The assignment and all its submissions will be deleted from this phone.'), t('Delete'), t('Cancel'), true)) { data.made.splice(data.made.indexOf(a), 1); await save(); app.back(); } } }, t('Delete'))), h('h2', null, t('Submissions')), h('button', { class: 'btn primary', type: 'button', onclick: add }, icon('plus', 20), t('Add a submission')), list);
}
async function begin(app, a) {
  const have = projects.find((p) => p.assign && p.assign.id === a.id);
  const ok = await dialog(a.title, h('div', null, h('p', { class: 'muted' }, [a.by, LANG_NAME[a.lang], a.due ? `${t('due')} ${a.due}` : ''].filter(Boolean).join(', ')), h('p', { class: 'pre' }, a.text), have ? h('p', { class: 'hint' }, t('You already started this assignment.')) : null), have ? [{ label: t('Open my work'), value: 'open', kind: 'primary' }] : [{ label: t('Not now'), value: false }, { label: t('Start'), value: true, kind: 'primary' }]);
  if (ok === 'open') app.openProject(have); else if (ok) app.openProject(await createProject(a.title, LANGS[a.lang].kind, { [LANGS[a.lang].main]: a.start || '' }, { assign: a }));
}
async function openFile(app) { try { const f = await pickFile(); if (f) await begin(app, unpack(b64ToText(f.data))); } catch (e) { toast(e.message, 'bad'); } }
async function paste(app) { let v = ''; const ok = await dialog(t('Paste code'), h('div', null, field(t('The code starts with CTA1:'), '', (x) => { v = x; }, { rows: 5, code: true })), [{ label: t('Cancel'), value: false }, { label: t('Open'), value: true, kind: 'primary' }]); if (ok) try { await begin(app, unpack(v)); } catch (e) { toast(e.message, 'bad'); } }
async function scan(app) {
  const { default: jsQR } = await import('jsqr'); let stream; let on = true; let api; const video = h('video', { class: 'cam', playsinline: true, muted: true }); video.muted = true; const msg = h('p', { class: 'muted', role: 'status' }, t('Point the camera at the QR code.'));
  const c = document.createElement('canvas'); const g = c.getContext('2d', { willReadFrequently: true });
  dialog(t('Scan QR'), h('div', null, video, msg), [], { ref: (x) => { api = x; } }).then(() => { on = false; if (stream) stream.getTracks().forEach((x) => x.stop()); });
  try { stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment', width: { ideal: 1280 } } }); } catch { video.remove(); msg.textContent = t('The camera is not available. Allow it in Android settings, or ask for the file or code.'); return; }
  if (!on) { stream.getTracks().forEach((x) => x.stop()); return; }
  video.srcObject = stream; await video.play();
  const loop = () => {
    if (!on) return;
    if (video.videoWidth) { const s = Math.min(1, 900 / video.videoWidth); c.width = video.videoWidth * s; c.height = video.videoHeight * s; g.drawImage(video, 0, 0, c.width, c.height); const r = jsQR(g.getImageData(0, 0, c.width, c.height).data, c.width, c.height, { inversionAttempts: 'dontInvert' }); if (r && r.data) { try { const a = unpack(r.data); api.close(); begin(app, a); return; } catch (e) { msg.textContent = t('This QR code is not a CodeTakhti assignment.'); } } }
    setTimeout(loop, 160);
  };
  loop();
}
/** Student side: check the open project against its assignment, then send it. */
export async function checkAssignment(app, ide) {
  const a = ide.p.assign; await ide.saveNow(); const file = ide.active && langOf(ide.active.path) === a.lang ? ide.active.path : LANGS[a.lang].main; const code = await ide.read(file); const s = settings.student;
  const box = h('div', { 'aria-live': 'polite' }, h('p', { class: 'muted' }, t('Checking...')));
  const send = async () => { if (!s.name.trim()) { toast(t('Type your name first'), 'bad'); return undefined; } setSetting('student', s); try { await shareFile(`${a.title} ${s.roll || s.name}.ctwork`, 'application/octet-stream', textToB64(JSON.stringify({ kind: 'ctwork', aid: a.id, title: a.title, name: s.name.trim(), roll: s.roll.trim(), code, at: Date.now() }))); return true; } catch (e) { toast(e.message, 'bad'); return undefined; } };
  dialog(a.title, h('div', null, h('p', { class: 'pre' }, a.text), h('h3', null, `${t('Checking {name}', { name: file })}`), box, field(t('Name'), s.name, (v) => { s.name = v; }), field(t('Roll number'), s.roll, (v) => { s.roll = v; })), [{ label: t('Send to teacher'), kind: 'primary', run: send }], { class: 'tall' });
  if (!a.tests.length) { box.replaceChildren(h('p', null, t('This assignment has no automatic tests.'))); return; }
  try { const r = await runTests(a.lang, code, a.tests); const good = r.results.filter((x) => x.ok).length; box.replaceChildren(r.error ? h('pre', { class: 'con-err', dir: 'ltr' }, r.error.text) : h('p', null, h('b', null, t('{n} of {m} tests passed', { n: good, m: a.tests.length }))), r.error ? '' : resultList(r, a.tests, a.lang, 1)); } catch (e) { box.replaceChildren(h('p', { class: 'field-error' }, e.message)); }
}
