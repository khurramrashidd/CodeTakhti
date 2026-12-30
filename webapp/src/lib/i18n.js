import { settings } from './store.js';
import { HI } from '../content/ui-hi.js';
export const t = (en, vars) => {
  let s = settings.lang === 'hi' ? HI[en] || en : en;
  if (vars) for (const k of Object.keys(vars)) s = s.replaceAll('{' + k + '}', vars[k]);
  return s;
};
/** Content pairs are [English, Hindi]; plain strings are the same in both. */
/** The English side, for certificates and for questions to the AI. */
export const en = (x) => (Array.isArray(x) ? x[0] : x);
export const L = (pair) => (Array.isArray(pair) ? pair[settings.lang === 'hi' ? 1 : 0] || pair[0] : pair);
