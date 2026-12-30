import { h, icon, clear, toast, md, inline } from './lib/dom.js';
import { t, L } from './lib/i18n.js';
import { progress, saveProgress, markActive, settings, setSetting } from './lib/store.js';
import { PYTHON } from './content/lessons-python.js';
import { WEB } from './content/lessons-web.js';
import { C } from './content/lessons-c.js';
import { CPP } from './content/lessons-cpp.js';
import { JAVA } from './content/lessons-java.js';
import { TS } from './content/lessons-ts.js';
import { GO } from './content/lessons-go.js';
import { PHP } from './content/lessons-php.js';
import { PROBLEMS } from './content/problems.js';
import { LINKS } from './content/links.js';
import { TEMPLATES } from './content/templates.js';
import { LANGS, langName } from './langs.js';
import { TryBox } from './trybox.js';
import { clientId } from './github.js';

export const TRACKS = [
  { id: 'python', t: ['Python from zero', 'Python शुरुआत से'], d: ['From your first line to charts', 'पहली लाइन से चार्ट तक'], items: PYTHON, lang: 'py', tpl: 'py' },
  { id: 'c', t: 'C from zero', d: 'From printf to pointers, structures and files', items: C, lang: 'c', tpl: 'c' },
  { id: 'cpp', t: 'C++ from zero', d: 'From cout to classes, templates and the STL', items: CPP, lang: 'cpp', tpl: 'cpp' },
  { id: 'java', t: 'Java from zero', d: 'From println to classes, collections and threads', items: JAVA, lang: 'java', tpl: 'java' },
  { id: 'ts', t: 'TypeScript from zero', d: 'From the first types to generics, classes and web pages', items: TS, lang: 'ts', tpl: 'ts' },
  { id: 'go', t: 'Go from zero', d: 'From fmt.Println to goroutines and web servers', items: GO, lang: 'go', tpl: 'go' },
  { id: 'php', t: 'PHP from zero', d: 'From echo to forms, sessions and a database', items: PHP, lang: 'php', tpl: 'php' },
  { id: 'web', t: ['Make websites', 'वेबसाइट बनाएँ'], d: ['HTML, CSS and JavaScript, up to publishing', 'HTML, CSS और JavaScript, प्रकाशन तक'], items: WEB, lang: 'js', tpl: 'web' },
];
export const PASS = 2;
export const lessonDone = (l) => (progress.lessons[l.id] || {}).best >= PASS;
export const doneCount = (tr) => tr.items.filter(lessonDone).length;
export function nextLesson() { for (const tr of [...TRACKS].sort((a, b) => (b.lang === settings.lastLang) - (a.lang === settings.lastLang) || (doneCount(b) > 0 && doneCount(b) < b.items.length) - (doneCount(a) > 0 && doneCount(a) < a.items.length))) { const l = tr.items.find((x) => !lessonDone(x)); if (l) return { tr, l }; } return null; }
/** The company's launch line: a teal start, a gold ring at the end. */
export const line = (n, of, label) => h('div', { class: 'launch', role: 'img', 'aria-label': label || t('{n} of {m} done', { n, m: of }) }, h('i', { style: { width: `${of ? (n / of) * 100 : 0}%` } }));

/** All courses, the one in use first. */
export function learnView(app) {
  const first = TRACKS.find((tr) => tr.lang === settings.lastLang); const list = first ? [first, ...TRACKS.filter((x) => x !== first)] : TRACKS;
  return h('div', { class: 'page' }, h('p', { class: 'lead' }, t('Each course joins short lessons, a place to run the code, and practice problems.')), h('ul', { class: 'courses' }, list.map((tr) => { const n = doneCount(tr);
    return h('li', null, h('button', { type: 'button', class: 'course', onclick: () => app.nav('course', { track: tr.id }) }, h('span', { class: 'grow' }, h('b', null, L(tr.t)), h('small', null, L(tr.d)), line(n, tr.items.length), h('small', null, t('{n} of {m} lessons done', { n, m: tr.items.length }))), icon('next', 18))); })));
}
export function courseView(app, { track }) {
  const tr = TRACKS.find((x) => x.id === track); const n = doneCount(tr); const next = tr.items.find((x) => !lessonDone(x)); const open = (l) => app.nav('lesson', { track: tr.id, id: l.id });
  const mine = PROBLEMS.filter((p) => p.lang === tr.lang); const solved = mine.filter((p) => (progress.problems[p.id] || {}).solved).length; const tpl = TEMPLATES.find((x) => x.id === tr.tpl);
  return h('div', { class: 'page track' }, h('h1', null, L(tr.t)), h('p', { class: 'muted' }, L(tr.d)), line(n, tr.items.length), h('p', { class: 'muted small' }, t('{n} of {m} lessons done', { n, m: tr.items.length })),
    next ? h('button', { class: 'btn primary', type: 'button', onclick: () => open(next) }, n ? t('Continue') : t('Start the course')) : h('button', { class: 'btn primary', type: 'button', onclick: () => app.nav('certs') }, t('Get your certificate')),
    h('ul', { class: 'rows hand' }, h('li', null, h('button', { type: 'button', class: 'lesson-row', onclick: () => app.startTemplate(tpl) }, icon(tpl.icon, 20), h('span', { class: 'grow' }, tr.tpl === 'web' ? t('Make your own website') : t('Write your own {lang} program', { lang: langName(tr.lang) })), icon('next', 16))),
      h('li', null, h('button', { type: 'button', class: 'lesson-row', onclick: () => app.nav('practice', { lang: tr.lang }) }, icon('target', 20), h('span', { class: 'grow' }, t('{lang} practice problems', { lang: langName(tr.lang) }), h('small', null, t('{n} of {m} solved', { n: solved, m: mine.length }))), icon('next', 16)))),
    h('h2', null, t('Lessons')), h('ol', { class: 'lessons' }, tr.items.map((l, i) => h('li', null, h('button', { type: 'button', class: 'lesson-row' + (lessonDone(l) ? ' done' : l === next ? ' next' : ''), onclick: () => open(l) },
      h('span', { class: 'num' }, lessonDone(l) ? icon('check', 16) : i + 1), h('span', { class: 'grow' }, L(l.t)), l === next ? h('span', { class: 'tag' }, t('Next')) : null)))));
}
/** Practice problems that use what this lesson teaches. */
function linked(app, l) {
  const ps = (l.practise || LINKS[l.id] || []).map((id) => PROBLEMS.find((p) => p.id === id)).filter(Boolean); if (!ps.length) return null;
  return h('section', { class: 'linked' }, h('h2', null, t('Practise this')), h('ul', { class: 'rows' }, ps.map((p) => { const ok = !!(progress.problems[p.id] || {}).solved; return h('li', null, h('button', { type: 'button', class: 'lesson-row' + (ok ? ' done' : ''), onclick: () => app.nav('problem', { id: p.id }) }, h('span', { class: 'num' }, ok ? icon('check', 16) : icon('target', 16)), h('span', { class: 'grow' }, L(p.t)), icon('next', 16))); })));
}
export function lessonView(app, { track, id }) {
  const tr = TRACKS.find((x) => x.id === track); const i = tr.items.findIndex((x) => x.id === id); const l = tr.items[i];
  const files = typeof l.code === 'string' ? { [LANGS[tr.lang].main]: l.code + '\n' } : l.code;
  const box = new TryBox({ files, name: L(l.t), onOpen: (p) => app.openProject(p), task: Array.isArray(l.task) ? l.task[0] : l.task });
  if (settings.lastLang !== tr.lang) setSetting('lastLang', tr.lang);
  app.onLeave(() => box.destroy());
  const quiz = h('div', { class: 'quiz' });
  const answers = {};
  const drawQuiz = () => {
    clear(quiz, h('h2', null, t('Check yourself')), h('p', { class: 'muted' }, t('Answer {n} of {m} correctly to finish the lesson.', { n: PASS, m: l.q.length })), l.q.map((q, qi) => {
      const [en, hi, opts, right, wEn, wHi] = q; const picked = answers[qi];
      return h('fieldset', { class: 'question' }, h('legend', null, inline(L([en, hi]))), opts.map((o, oi) => h('button', { type: 'button', class: 'option' + (picked === undefined ? '' : oi === right ? ' right' : oi === picked ? ' wrong' : ''), disabled: picked !== undefined, dir: Array.isArray(o) ? null : 'ltr', onclick: () => { answers[qi] = oi; drawQuiz(); check(); quiz.querySelectorAll('.question')[qi].querySelector('.why').focus({ preventScroll: true }); } }, Array.isArray(o) ? L(o) : h('code', null, o), picked !== undefined && oi === right ? icon('check', 18) : null)),
        picked === undefined ? null : h('p', { class: 'why', tabindex: '-1', role: 'status' }, h('b', null, picked === right ? t('Correct.') : t('Not quite.')), ' ', L([wEn, wHi])));
    }), Object.keys(answers).length === l.q.length ? result() : null);
  };
  const score = () => l.q.filter((q, qi) => answers[qi] === q[3]).length;
  const result = () => { const ok = score() >= PASS; const nx = tr.items[i + 1]; return h('div', { class: 'quiz-end' + (ok ? ' ok' : '') }, h('p', null, h('b', null, t('{n} of {m} correct', { n: score(), m: l.q.length })), ok ? '. ' + t('Lesson finished.') : '. ' + t('Read the lesson once more and try again.')), ok ? (nx ? h('button', { class: 'btn primary', type: 'button', onclick: () => app.nav('lesson', { track, id: nx.id }, true) }, t('Next lesson')) : h('button', { class: 'btn primary', type: 'button', onclick: () => app.nav('certs') }, t('Get your certificate'))) : h('button', { class: 'btn', type: 'button', onclick: () => { for (const k of Object.keys(answers)) delete answers[k]; drawQuiz(); } }, t('Try again'))); };
  const check = () => {
    if (Object.keys(answers).length < l.q.length) return;
    const old = progress.lessons[l.id] || {}; const was = lessonDone(l);
    progress.lessons[l.id] = { best: Math.max(old.best || 0, score()), at: old.best >= PASS ? old.at : Date.now() };
    markActive(3); saveProgress(); if (!was && lessonDone(l)) toast(t('Lesson finished.'));
  };
  drawQuiz();
  return h('article', { class: 'page lesson', lang: settings.lang }, h('p', { class: 'muted' }, t('Lesson {n} of {m}', { n: i + 1, m: tr.items.length })), h('h1', null, L(l.t)), l.github && !clientId() ? h('p', { class: 'hint-box' }, t('GitHub sign-in is coming soon in an update. Until then you can share your site as a ZIP. The steps below show how publishing will work.')) : null, md(L(l.b)), h('h2', null, t('Try it')), box.el, h('div', { class: 'task' }, h('h3', null, t('Your turn')), h('p', null, inline(L(l.task)))), quiz, linked(app, l));
}
