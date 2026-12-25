import { h, icon, clear, toast, md, inline } from './lib/dom.js';
import { t, L } from './lib/i18n.js';
import { progress, saveProgress, markActive, settings } from './lib/store.js';
import { PYTHON } from './content/lessons-python.js';
import { WEB } from './content/lessons-web.js';
import { TryBox } from './trybox.js';
import { clientId } from './github.js';

export const TRACKS = [
  { id: 'python', t: ['Python from zero', 'Python शुरुआत से'], d: ['From your first line to charts', 'पहली लाइन से चार्ट तक'], items: PYTHON },
  { id: 'web', t: ['Make websites', 'वेबसाइट बनाएँ'], d: ['HTML, CSS and JavaScript, up to publishing', 'HTML, CSS और JavaScript, प्रकाशन तक'], items: WEB },
];
export const PASS = 2;
export const lessonDone = (l) => (progress.lessons[l.id] || {}).best >= PASS;
export const doneCount = (tr) => tr.items.filter(lessonDone).length;
export function nextLesson() { for (const tr of [...TRACKS].sort((a, b) => (doneCount(b) > 0 && doneCount(b) < b.items.length) - (doneCount(a) > 0 && doneCount(a) < a.items.length))) { const l = tr.items.find((x) => !lessonDone(x)); if (l) return { tr, l }; } return null; }
/** The company's launch line: a teal start, a gold ring at the end. */
export const line = (n, of, label) => h('div', { class: 'launch', role: 'img', 'aria-label': label || t('{n} of {m} done', { n, m: of }) }, h('i', { style: { width: `${of ? (n / of) * 100 : 0}%` } }));

export function learnView(app) {
  return h('div', { class: 'page' }, TRACKS.map((tr) => {
    const n = doneCount(tr); const next = tr.items.find((x) => !lessonDone(x));
    return h('section', { class: 'track' }, h('h2', null, L(tr.t)), h('p', { class: 'muted' }, L(tr.d)), line(n, tr.items.length), h('p', { class: 'muted small' }, t('{n} of {m} lessons done', { n, m: tr.items.length })),
      n === tr.items.length ? h('button', { class: 'btn primary', type: 'button', onclick: () => app.nav('certs') }, t('Get your certificate')) : null,
      h('ol', { class: 'lessons' }, tr.items.map((l, i) => h('li', null, h('button', { type: 'button', class: 'lesson-row' + (lessonDone(l) ? ' done' : l === next ? ' next' : ''), onclick: () => app.nav('lesson', { track: tr.id, id: l.id }) },
        h('span', { class: 'num' }, lessonDone(l) ? icon('check', 16) : i + 1), h('span', { class: 'grow' }, L(l.t)), l === next ? h('span', { class: 'tag' }, t('Next')) : null)))));
  }));
}
export function lessonView(app, { track, id }) {
  const tr = TRACKS.find((x) => x.id === track); const i = tr.items.findIndex((x) => x.id === id); const l = tr.items[i];
  const files = typeof l.code === 'string' ? { 'main.py': l.code + '\n' } : l.code;
  const box = new TryBox({ files, name: L(l.t), onOpen: (p) => app.openProject(p), task: l.task[0] });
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
  return h('article', { class: 'page lesson', lang: settings.lang }, h('p', { class: 'muted' }, t('Lesson {n} of {m}', { n: i + 1, m: tr.items.length })), h('h1', null, L(l.t)), l.github && !clientId() ? h('p', { class: 'hint-box' }, t('GitHub sign-in is coming soon in an update. Until then you can share your site as a ZIP. The steps below show how publishing will work.')) : null, md(L(l.b)), h('h2', null, t('Try it')), box.el, h('div', { class: 'task' }, h('h3', null, t('Your turn')), h('p', null, inline(L(l.task)))), quiz);
}
