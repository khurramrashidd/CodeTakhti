import { h } from './lib/dom.js';
import { t } from './lib/i18n.js';

/** The address line above the pages of a program that is a web server. open(path) loads another page. */
export function addressBar(open) {
  const input = h('input', { class: 'addr-in', type: 'text', value: '/', 'aria-label': t('Address'), autocapitalize: 'off', autocomplete: 'off', autocorrect: 'off', spellcheck: 'false', enterkeyhint: 'go' });
  const el = h('form', { class: 'address', onsubmit: (e) => { e.preventDefault(); const p = input.value.trim().replace(/^(https?:\/\/)?localhost(:\d+)?/i, ''); input.blur(); open(p[0] === '/' ? p : '/' + p); } }, h('span', { class: 'muted' }, 'localhost'), input, h('button', { class: 'btn small', type: 'submit' }, t('Open')));
  return { el, show(url) { if (document.activeElement === input) return; const u = new URL(url); let s = u.pathname + u.search; try { s = decodeURI(s); } catch { /* as it is */ } input.value = s; } };
}
