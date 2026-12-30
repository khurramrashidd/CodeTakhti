// Output panel shared by the editor, lessons and practice.
import { h, icon, iconBtn, clear } from './lib/dom.js';
import { t, L } from './lib/i18n.js';
import { explain } from './content/errors.js';

export class Console {
  constructor({ onAnswer, onRepl, onLine, onAI } = {}) {
    this.cb = { onAnswer, onRepl, onLine, onAI };
    this.log = h('div', { class: 'con-log', role: 'log', 'aria-live': 'polite', 'aria-label': t('Output'), dir: 'ltr', tabindex: '0' });
    this.input = h('input', { type: 'text', class: 'con-input', autocapitalize: 'off', autocomplete: 'off', autocorrect: 'off', spellcheck: 'false', enterkeyhint: 'send', 'aria-label': t('Type input for the program') });
    this.form = h('form', { class: 'con-form', onsubmit: (e) => { e.preventDefault(); this.submit(); } }, h('span', { class: 'con-prompt', 'aria-hidden': 'true' }, '>'), this.input, h('button', { class: 'btn small primary', type: 'submit' }, t('Enter')), this.endBtn = h('button', { class: 'btn small', type: 'button', hidden: true, title: t('Tell the program that there is no more input (Ctrl + D)'), onclick: () => this.finishInput() }, t('End')));
    this.el = h('div', { class: 'console' }, this.log, this.form);
    this.asking = false; this.past = []; this.at = 0; this.text = '';
    this.input.addEventListener('keydown', (e) => {
      if (this.asking && e.ctrlKey && e.key.toLowerCase() === 'd' && this.cb.onEnd) { e.preventDefault(); this.finishInput(); return; }
      if (this.asking || (e.key !== 'ArrowUp' && e.key !== 'ArrowDown')) return;
      e.preventDefault();
      this.at = Math.max(0, Math.min(this.past.length, this.at + (e.key === 'ArrowUp' ? -1 : 1)));
      this.input.value = this.past[this.at] || '';
    });
    this.form.hidden = !onRepl;
    this.mode();
  }
  mode() { this.input.placeholder = this.asking ? t('The program is waiting. Type here.') : t('Try one line of code'); this.form.classList.toggle('asking', this.asking); this.endBtn.hidden = !(this.asking && this.cb.onEnd); }
  finishInput() { if (!this.asking) return; if (this.input.value) { this.submit(); return; } this.stopAsking(); this.note(t('End of input'), 'dim'); this.cb.onEnd(); }
  submit() {
    const v = this.input.value; this.input.value = '';
    if (this.asking) { this.asking = false; this.mode(); this.write(v + '\n', 'in'); this.form.hidden = !this.cb.onRepl; this.cb.onAnswer(v); return; }
    if (!v.trim() || !this.cb.onRepl) return;
    this.past.push(v); this.at = this.past.length;
    this.write(`>>> ${v}\n`, 'in'); this.cb.onRepl(v);
  }
  /** The line for typing can stand below a picture for a while. This brings it back. */
  home() { this.el.append(this.form); }
  ask() { this.asking = true; this.form.hidden = false; this.mode(); this.input.focus({ preventScroll: true }); this.end(); }
  stopAsking() { this.asking = false; this.form.hidden = !this.cb.onRepl; this.mode(); }
  end() { this.log.scrollTop = this.log.scrollHeight; }
  near() { return this.log.scrollHeight - this.log.scrollTop - this.log.clientHeight < 80; }
  /** Shows a tall item from its top, so the heading of an error or chart is never above the edge. */
  show(el) { this.end(); const over = this.log.getBoundingClientRect().top + 8 - el.getBoundingClientRect().top; if (over > 0) this.log.scrollTop -= over; }
  write(text, kind = 'out') {
    if (!text) return;
    if (kind !== 'note') this.text += text;
    const near = this.near();
    const last = this.log.lastChild;
    if (last && last.dataset && last.dataset.kind === kind && last.textContent.length < 20000) last.append(text);
    else this.log.append(h('span', { class: 'con-' + kind, 'data-kind': kind }, text));
    while (this.log.childNodes.length > 1200) this.log.firstChild.remove();
    if (near) this.end();
  }
  image(b64) { const img = h('img', { class: 'con-img', src: 'data:image/png;base64,' + b64, alt: t('Chart drawn by the program') }); this.log.append(img); this.images = [...(this.images || []), b64]; setTimeout(() => this.show(img), 50); }
  note(text, kind = '') { const near = this.near(); this.log.append(h('div', { class: 'con-note ' + kind }, text)); if (near) this.end(); }
  node(el) { this.log.append(el); this.end(); }
  clear() { clear(this.log); this.text = ''; this.images = []; this.stopAsking(); }
  /** Explains the first compiler warning that we know. The rest are only printed. */
  warnings(list, lang) { for (const w of list || []) { const x = explain(w, lang); if (x.known) { const near = this.near(); const card = warningCard(w, x, { onLine: this.cb.onLine }); this.log.append(card); if (near) setTimeout(() => this.show(card), 20); return; } } }
  error(err, lang, { quiet } = {}) {
    const x = explain(err, lang);
    if (!quiet && err.text) this.write(err.text.replace(/\n?$/, '\n'), 'err');
    const card = errorCard(err, x, this.cb); this.log.append(card);
    setTimeout(() => this.show(card), 20);
  }
}
/** The program ran, but the compiler saw something that is probably a mistake. */
export function warningCard(w, x, cb) { const card = errorCard(w, x, cb); card.classList.add('warn'); return card; }
export function errorCard(err, x, { onLine, onAI } = {}) {
  return h('div', { class: 'err-card' },
    h('div', { class: 'err-head' }, icon('bulb', 20), h('b', null, L(x.title)), err.line ? h('span', { class: 'err-line' }, `${err.file ? err.file + ', ' : ''}${t('line')} ${err.line}`) : null),
    h('p', null, L(x.why)), h('p', { class: 'err-fix' }, h('b', null, t('Try this') + ': '), L(x.fix)),
    (err.line && onLine) || onAI ? h('div', { class: 'row' }, err.line && onLine ? h('button', { class: 'btn small', type: 'button', onclick: () => onLine(err) }, t('Go to line {n}', { n: err.line })) : null, onAI ? h('button', { class: 'btn small', type: 'button', onclick: () => onAI(err) }, t('Ask AI to explain')) : null) : null);
}
