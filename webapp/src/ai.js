// Optional AI help with the student's own key. Nothing is sent until they agree and tap.
import { h, dialog, toast, md } from './lib/dom.js';
import { t } from './lib/i18n.js';
import { call, http, openUrl } from './lib/bridge.js';
import { settings, setSetting } from './lib/store.js';
import { CONFIG } from './config.js';

export const PROVIDERS = {
  gemini: { name: 'Google Gemini', keyUrl: 'https://aistudio.google.com/apikey', model: 'gemini-flash-latest' },
  groq: { name: 'Groq', keyUrl: 'https://console.groq.com/keys', base: 'https://api.groq.com/openai/v1', model: '' },
  openrouter: { name: 'OpenRouter', keyUrl: 'https://openrouter.ai/settings/keys', base: 'https://openrouter.ai/api/v1', model: '' },
  openai: { name: 'OpenAI', keyUrl: 'https://platform.openai.com/api-keys', base: 'https://api.openai.com/v1', model: '' },
};
function problem(r) {
  if (r.status === 401 || r.status === 403 || (r.status === 400 && /api key/i.test(r.body))) return t('The key was not accepted. Check it in AI settings.');
  if (r.status === 429) return t('The free limit is used up for now. Try again later.');
  if (r.status === 404) return t('This model is not available. Load the model list in AI settings and pick another.');
  return t('The AI service answered with an error ({n}).', { n: r.status }) + ' ' + ((r.data && r.data.error && r.data.error.message) || '').slice(0, 200);
}
export async function models(id) {
  const p = PROVIDERS[id];
  const r = await http(p.base ? `${p.base}/models` : 'https://generativelanguage.googleapis.com/v1beta/models?pageSize=200');
  if (r.status !== 200) throw new Error(problem(r));
  const ids = p.base ? r.data.data.map((m) => m.id) : r.data.models.filter((m) => (m.supportedGenerationMethods || []).includes('generateContent')).map((m) => m.name.replace('models/', ''));
  return ids.sort();
}
export async function ask(prompt) {
  const { provider, model } = settings.ai; const p = PROVIDERS[provider];
  if (!model) throw new Error(t('Choose a model in AI settings first.'));
  let r; let text;
  if (p.base) {
    r = await http(`${p.base}/chat/completions`, { method: 'POST', json: { model, messages: [{ role: 'user', content: prompt }] } });
    if (r.status !== 200) throw new Error(problem(r));
    text = r.data.choices && r.data.choices[0] && r.data.choices[0].message.content;
  } else {
    r = await http(`https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`, { method: 'POST', json: { contents: [{ role: 'user', parts: [{ text: prompt }] }] } });
    if (r.status !== 200) throw new Error(problem(r));
    const c = r.data.candidates && r.data.candidates[0];
    text = c && c.content && (c.content.parts || []).map((x) => x.text || '').join('');
  }
  if (!text) throw new Error(t('The AI sent an empty answer. Try again.'));
  return text;
}
export async function aiSettings() {
  const has = {};
  for (const id of Object.keys(PROVIDERS)) has[id] = await call('secret.has', { name: id }).catch(() => false);
  let provider = settings.ai.provider;
  const body = h('div');
  const draw = () => {
    const p = PROVIDERS[provider];
    const key = h('input', { type: 'password', autocomplete: 'off', placeholder: has[provider] ? t('A key is saved. Paste a new one to replace it.') : t('Paste your key here') });
    const model = h('input', { type: 'text', value: provider === settings.ai.provider ? settings.ai.model : p.model, list: 'ai-models', autocapitalize: 'off', spellcheck: 'false' });
    const dl = h('datalist', { id: 'ai-models' });
    const pick = h('select', { hidden: true, 'aria-label': t('Models'), onchange: () => { model.value = pick.value; } });
    const save = async () => {
      if (key.value.trim()) { await call('secret.set', { name: provider, value: key.value.trim() }); has[provider] = true; key.value = ''; key.placeholder = t('A key is saved. Paste a new one to replace it.'); }
      await setSetting('ai', { provider, model: model.value.trim() });
    };
    body.replaceChildren(
      h('label', { class: 'field' }, h('span', null, t('AI service')), h('select', { onchange: (e) => { provider = e.target.value; draw(); } }, Object.entries(PROVIDERS).map(([id, x]) => h('option', { value: id, selected: id === provider }, x.name + (has[id] ? ' ✓' : ''))))),
      h('p', { class: 'hint' }, t('You use your own key from this service. It is encrypted on this phone and is only ever sent to this service.')),
      h('button', { class: 'link', type: 'button', onclick: () => openUrl(p.keyUrl) }, t('Get a key from {name}', { name: p.name })),
      h('label', { class: 'field' }, h('span', null, t('Key')), key), h('label', { class: 'field' }, h('span', null, t('Model')), model, dl), pick,
      h('div', { class: 'row' },
        h('button', { class: 'btn primary', type: 'button', onclick: async () => { await save(); toast(t('Saved')); } }, t('Save')),
        h('button', { class: 'btn', type: 'button', onclick: async (e) => {
          e.target.disabled = true;
          try { await save(); const ids = await models(provider); pick.replaceChildren(...ids.map((x) => h('option', { value: x, selected: x === model.value }, x))); pick.hidden = false; if (!model.value && ids[0]) model.value = ids[0]; toast(t('{n} models found', { n: ids.length })); } catch (x) { toast(x.message, 'bad'); }
          e.target.disabled = false;
        } }, t('Load models')),
        has[provider] ? h('button', { class: 'btn', type: 'button', onclick: async () => { await call('secret.clear', { name: provider }); has[provider] = false; draw(); toast(t('Key removed')); } }, t('Remove key')) : null));
  };
  draw();
  return dialog(t('AI settings'), body);
}
/** Harmful or wrong answers can be reported to Ibtidaa Tech. The person sees the text before it is sent. */
async function report(answer) {
  const text = answer.slice(0, 1200); let why = '';
  const ok = await dialog(t('Report this answer'), h('div', null, h('p', null, t('This opens an email to Ibtidaa Tech. Only your note and the AI answer below are in it.')), h('label', { class: 'field' }, h('span', null, t('What is wrong with it?')), h('textarea', { rows: '3', oninput: (e) => { why = e.target.value; } })), h('pre', { class: 'code-block' }, text)), [{ label: t('Cancel'), value: false }, { label: t('Open email'), value: true, kind: 'primary' }]);
  if (ok) openUrl(`mailto:${CONFIG.email}?subject=${encodeURIComponent('CodeTakhti: report an AI answer')}&body=${encodeURIComponent(`Problem: ${why}\n\nAI service: ${PROVIDERS[settings.ai.provider].name} (${settings.ai.model})\n\nAnswer:\n${text}`)}`);
}
export async function explainWithAI({ code, error, lang, path, task }) {
  if (!(await call('secret.has', { name: settings.ai.provider }))) {
    toast(t('Add your own AI key first')); await aiSettings();
    if (!(await call('secret.has', { name: settings.ai.provider }))) return;
  }
  if (!settings.aiAgreed) {
    const ok = await dialog(t('Send this code to {name}?', { name: PROVIDERS[settings.ai.provider].name }), h('div', null, h('p', null, t('To explain the error, your code and the error message are sent to the AI service you chose. Do not send passwords or private data.'))), [{ label: t('Cancel'), value: false }, { label: t('Send'), value: true, kind: 'primary' }]);
    if (!ok) return;
    setSetting('aiAgreed', true);
  }
  const body = h('div', { class: 'ai-answer', 'aria-live': 'polite' }, h('p', { class: 'muted' }, t('Thinking...')));
  dialog(t('AI explanation'), body, [], { class: 'tall' });
  const src = code.length > 12000 ? code.slice(0, 12000) + '\n... (cut)' : code;
  const prompt = `You are a patient programming teacher for school and college students in India.
A student's ${lang} program${path ? ` (${path})` : ''} has a problem.${task ? `\nThe exercise: ${task}` : ''}
${error ? `The error:\n${error}` : 'There is no error message, but the result is not what the student expects.'}

The code:
\`\`\`
${src}
\`\`\`

Explain in ${settings.lang === 'hi' ? 'simple Hindi (Devanagari), keeping code words in English' : 'simple English'}:
1. what went wrong, in one or two sentences, naming the line;
2. why it happens;
3. how to fix it, showing only the corrected line or lines.
Do not rewrite the whole program${task ? ' and do not give the full solution to the exercise' : ''}. Keep it under 180 words.`;
  try { const answer = await ask(prompt); body.replaceChildren(...md(answer), h('p', { class: 'hint' }, t('AI can be wrong. Check the answer by running your code.')), h('button', { class: 'link', type: 'button', onclick: () => report(answer) }, t('Report this answer'))); } catch (e) { body.replaceChildren(h('p', { class: 'field-error' }, e.message), h('button', { class: 'btn', type: 'button', onclick: aiSettings }, t('AI settings'))); }
}
