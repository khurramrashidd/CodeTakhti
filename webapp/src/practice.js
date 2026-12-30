import { h, icon, clear, toast, inline, confirmBox } from './lib/dom.js';
import { t, L, en } from './lib/i18n.js';
import { fs } from './lib/bridge.js';
import { progress, saveProgress, markActive, dayKey, settings, setSetting } from './lib/store.js';
import { PROBLEMS, LEVELS } from './content/problems.js';
import { TryBox, runTests } from './trybox.js';
import { LANGS, langName, answerFile } from './langs.js';
import { errorCard } from './console.js';
import { explain } from './content/errors.js';
import { explainWithAI } from './ai.js';
import { written } from './phpkind.js';
import { goValue } from './goshow.js';

export const solved = (p) => !!(progress.problems[p.id] || {}).solved;
/** Languages that have practice problems, in the order of the language list. */
export const PRACTICE = Object.keys(LANGS).filter((k) => PROBLEMS.some((p) => p.lang === k));
export const problemsOf = (lang) => PROBLEMS.filter((p) => p.lang === lang);
/** The same problem for everybody who uses this language on the same date, without a server. */
export function dailyProblem(key = dayKey(), lang = settings.lastLang) {
  const day = Math.floor(Date.parse(key + 'T00:00:00Z') / 864e5); const list = problemsOf(PRACTICE.includes(lang) ? lang : 'py');
  return list[(day * 17) % list.length];
}
export const dailyDone = (key = dayKey()) => !!progress.daily[key];
let filter = { lang: 'all', open: false };
export function practiceView(app, { lang } = {}) {
  if (lang) filter = { lang, open: false };
  const list = h('div'); const chips = h('div', { class: 'chips' });
  const draw = () => {
    clear(chips, [['all', t('All')], ...PRACTICE.map((k) => [k, langName(k)])].map(([k, l]) => h('button', { type: 'button', class: 'chip' + (filter.lang === k ? ' on' : ''), 'aria-pressed': String(filter.lang === k), onclick: () => { filter.lang = k; draw(); } }, l)), h('button', { type: 'button', class: 'chip' + (filter.open ? ' on' : ''), 'aria-pressed': String(filter.open), onclick: () => { filter.open = !filter.open; draw(); } }, t('Not solved')));
    const shown = PROBLEMS.filter((p) => (filter.lang === 'all' || p.lang === filter.lang) && !(filter.open && solved(p)));
    clear(list, [1, 2, 3].map((lv) => { const items = shown.filter((p) => p.lv === lv); return items.length ? h('section', null, h('h2', null, L(LEVELS[lv])), h('ul', { class: 'rows' }, items.map((p) => h('li', null, h('button', { type: 'button', class: 'lesson-row' + (solved(p) ? ' done' : ''), onclick: () => app.nav('problem', { id: p.id }) }, h('span', { class: 'num' }, solved(p) ? icon('check', 16) : ''), h('span', { class: 'grow' }, L(p.t)), h('span', { class: 'muted small' }, langName(p.lang))))))) : null; }), shown.length ? null : h('p', { class: 'pad' }, t('You have solved everything here.')));
  };
  draw(); const n = PROBLEMS.filter(solved).length;
  return h('div', { class: 'page' }, h('p', { class: 'lead' }, t('{n} of {m} solved', { n, m: PROBLEMS.length })), dailyCard(app), chips, list);
}
export function dailyCard(app) {
  const p = dailyProblem(); const ok = dailyDone();
  return h('button', { type: 'button', class: 'daily' + (ok ? ' done' : ''), onclick: () => app.nav('problem', { id: p.id, daily: true }) }, icon(ok ? 'check' : 'target', 26), h('span', { class: 'grow' }, h('b', null, ok ? t("Today's challenge is done") : t("Today's challenge")), h('span', { class: 'muted' }, `${L(p.t)}, ${langName(p.lang)}, ${L(LEVELS[p.lv])}`)), icon('next', 18));
}
const show = (v, lang) => (lang === 'go' ? goValue(v) : lang === 'php' ? written(v) : lang === 'py' ? JSON.stringify(v, null, 1).replace(/\n\s*/g, ' ').replace(/\[ /g, '[').replace(/ \]/g, ']').replace(/\btrue\b/g, 'True').replace(/\bfalse\b/g, 'False').replace(/\bnull\b/g, 'None') : JSON.stringify(v));
const callText = (x, lang) => (x.types ? x.say : x.call ? x.call : x.fn ? `${x.fn}(${x.args.map((a) => show(a, lang)).join(', ')})` : x.stdin);

export function resultList(r, tests, lang, open = 2) {
  return h('ul', { class: 'results' }, r.results.map((x, i) => h('li', { class: x.ok ? 'ok' : 'no' }, icon(x.ok ? 'check' : 'close', 18), h('div', { class: 'grow' }, h('b', null, tests[i].types ? `${t('Types')}: ${tests[i].say}` : i < open ? t('Test {n}', { n: i + 1 }) : t('Hidden test {n}', { n: i + 1 - open })), i < open && !x.ok ? h('pre', { dir: 'ltr' }, `${tests[i].fn ? '' : t('Input') + ':\n'}${callText(tests[i], lang)}\n${t('Expected')}: ${tests[i].fn ? (tests[i].gives || show(tests[i].want, lang)) : '\n' + tests[i].want}\n${x.error ? `${x.error.type}: ${x.error.msg}` : `${t('Got')}: ${tests[i].fn ? x.got : '\n' + (x.got || t('(nothing)'))}`}`) : null, i >= open && !x.ok ? h('p', { class: 'muted small' }, tests[i].types ? x.error.msg : x.error ? `${x.error.type}: ${x.error.msg}` : t('Think about unusual input: zero, empty, negative or repeated values.')) : null))));
}
export function problemView(app, { id, daily }) {
  const p = PROBLEMS.find((x) => x.id === id); const file = answerFile(p.lang); if (settings.lastLang !== p.lang) setSetting('lastLang', p.lang); const path = `practice/${id}.txt`; let timer;
  const page = h('article', { class: 'page lesson' }); let box;
  const save = () => { clearTimeout(timer); timer = setTimeout(() => fs.write(path, box.code()).catch(() => {}), 500); };
  const out = h('div', { 'aria-live': 'polite' }); const hintBox = h('p', { class: 'hint-box', hidden: true }, inline(L(p.hint)));
  const btn = h('button', { class: 'btn primary', type: 'button', onclick: () => check() }, t('Check my answer'));
  async function check() {
    btn.disabled = true; clear(out, h('p', { class: 'muted' }, t(LANGS[p.lang].check || 'Checking...')));
    try {
      const r = await runTests(p.lang, box.code(), p.tests); const s = (progress.problems[id] = progress.problems[id] || { tries: 0 }); s.tries++;
      if (r.stopped) { clear(out); return; }
      if (r.error) { clear(out, h('pre', { class: 'con-err', dir: 'ltr' }, r.error.text), errorCard(r.error, explain(r.error, p.lang), { onAI: (e) => explainWithAI({ code: box.code(), error: e.text, lang: langName(p.lang), task: en(p.d) }) })); saveProgress(); return; }
      const good = r.results.filter((x) => x.ok).length; const all = good === p.tests.length; const first = all && !s.solved;
      if (all) { s.solved = s.solved || Date.now(); if ((daily || dailyProblem().id === id)) progress.daily[dayKey()] = id; markActive(5); } else markActive(1);
      const bad = r.results.find((x) => x.error);
      clear(out, h('div', { class: 'quiz-end' + (all ? ' ok' : '') }, h('p', null, h('b', null, all ? t('All tests passed.') : t('{n} of {m} tests passed', { n: good, m: p.tests.length })), all && first ? ' ' + t('Well done!') : '')), resultList(r, p.tests, p.lang), bad ? errorCard(bad.error, explain(bad.error, p.lang), {}) : null,
        all ? null : h('button', { class: 'btn small', type: 'button', onclick: () => explainWithAI({ code: box.code(), error: r.results.map((x, i) => (x.ok ? '' : p.tests[i].types ? `Type test failed: ${p.tests[i].say} (${x.error.msg})` : `${callText(p.tests[i], p.lang)} should give ${JSON.stringify(p.tests[i].want)} but gave ${x.error ? x.error.type + ': ' + x.error.msg : x.got}`)).filter(Boolean).slice(0, 2).join('\n'), lang: langName(p.lang), task: en(p.d) }) }, t('Ask AI for a hint')));
      saveProgress();
    } catch (e) { clear(out, h('p', { class: 'field-error' }, e.message)); } finally { btn.disabled = false; }
  }
  (async () => {
    let start = p.start; try { if (await fs.exists(path)) start = await fs.read(path); } catch { /* use starter */ }
    if (!page.isConnected && page.dataset.left) return;
    box = new TryBox({ files: { [file]: start }, onOpen: false, onEdit: save, task: en(p.d) });
    slot.replaceWith(box.el);
  })();
  const slot = h('p', { class: 'muted' }, t('Opening...'));
  app.onLeave(() => { page.dataset.left = '1'; clearTimeout(timer); if (box) { fs.write(path, box.code()).catch(() => {}); box.destroy(); } });
  page.append(...[h('p', { class: 'muted' }, `${daily ? t("Today's challenge") + ', ' : ''}${langName(p.lang)}, ${L(LEVELS[p.lv])}`), h('h1', null, L(p.t)), h('p', null, inline(L(p.d))), h('div', { class: 'examples', dir: 'ltr' }, p.tests.slice(0, 2).map((x) => h('pre', null, x.fn ? `${callText(x, p.lang)}  =  ${(x.gives || show(x.want, p.lang))}` : `${t('Input')}:\n${x.stdin}\n${t('Output')}:\n${x.want.split('\n').slice(0, 3).join('\n')}${x.want.split('\n').length > 3 ? '\n...' : ''}`))), slot,
    h('div', { class: 'row' }, btn, h('button', { class: 'btn', type: 'button', onclick: () => { hintBox.hidden = !hintBox.hidden; } }, t('Hint')), h('button', { class: 'btn', type: 'button', onclick: async () => { if (await confirmBox(t('Start over?'), t('Your code for this problem will be replaced with the starter code.'), t('Start over'), t('Cancel'), true)) { box.set(p.start); toast(t('Starter code restored')); } } }, t('Reset'))), hintBox, out]);
  return page;
}
