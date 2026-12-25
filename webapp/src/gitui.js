import { h, icon, clear, dialog, toast, confirmBox } from './lib/dom.js';
import { t } from './lib/i18n.js';
import { openUrl, copyText } from './lib/bridge.js';
import * as gh from './github.js';
import { isText } from './lib/store.js';

const wait = (text) => h('p', { class: 'muted busy' }, text);
/** Until the GitHub app has a Client ID, only public repositories can be cloned and updated. */
export const soon = () => h('div', null, h('p', null, t('Uploading to GitHub and publishing websites will arrive in an update.')), h('p', null, t('You can already clone any public repository, and share your project as a ZIP.')));
/** Shows the sign-in card inside a box; resolves to the GitHub user or null. */
export async function ensureSignIn() {
  if (await gh.signedIn()) return true;
  if (!gh.clientId()) { await dialog(t('GitHub sign-in is coming soon'), soon()); return false; }
  let api; let over = false; const body = h('div', null, wait(t('Asking GitHub for a code...')));
  const shown = dialog(t('Sign in to GitHub'), body, [], { ref: (a) => { api = a; } }).then(() => { over = true; });
  try {
    const user = await gh.signIn((code, url) => {
      clear(body, h('ol', { class: 'plain' }, h('li', null, t('Copy this code')), h('li', null, t('Open GitHub, sign in, and paste it')), h('li', null, t('Come back here')))), body.append(h('div', { class: 'big-code', dir: 'ltr' }, code), h('div', { class: 'row' }, h('button', { class: 'btn primary', type: 'button', onclick: () => { copyText(code); openUrl(url); } }, t('Copy code and open GitHub'))), wait(t('Waiting for GitHub...')), h('p', { class: 'hint' }, t('CodeTakhti asks for access to your repositories so that it can clone, push and publish. The sign-in is encrypted on this phone.')));
    }, () => over);
    if (!user) return false;
    api.close(); toast(t('Signed in as {name}', { name: user.login })); return true;
  } catch (e) { if (!over) clear(body, h('p', { class: 'field-error' }, e.message)); await shown; return false; }
}
export async function cloneDialog(app) {
  let api; const input = h('input', { type: 'text', placeholder: 'owner/repository', autocapitalize: 'off', spellcheck: 'false', dir: 'ltr', autofocus: true }); const msg = h('div', { 'aria-live': 'polite' }); const list = h('div');
  const go = async (r) => {
    const x = typeof r === 'string' ? gh.parseRepo(r) : r; if (!x) { clear(msg, h('p', { class: 'field-error' }, t('Write it like owner/repository, or paste the GitHub link.'))); return; }
    clear(msg, wait(t('Reading repository...')));
    try { const p = await gh.clone(x, (s) => clear(msg, wait(s))); api.close(); toast(t('Project created')); app.openProject(p); } catch (e) { clear(msg, h('p', { class: 'field-error' }, e.message)); }
  };
  input.addEventListener('keydown', (e) => { if (e.key === 'Enter') go(input.value); });
  const mine = async () => {
    if (!(await ensureSignIn())) return;
    clear(list, wait(t('Loading...')));
    try { const rs = await gh.myRepos(); clear(list, h('h3', null, t('Your repositories')), rs.map((r) => h('button', { type: 'button', class: 'sheet-item', onclick: () => go({ owner: r.owner.login, repo: r.name }) }, icon('git', 18), h('span', null, r.full_name, h('small', null, r.private ? t('private') : t('public')))))); } catch (e) { clear(list, h('p', { class: 'field-error' }, e.message)); }
  };
  dialog(t('Clone from GitHub'), h('div', null, h('label', { class: 'field' }, h('span', null, t('Repository')), input), h('div', { class: 'row' }, h('button', { class: 'btn primary', type: 'button', onclick: () => go(input.value) }, t('Clone')), gh.clientId() ? h('button', { class: 'btn', type: 'button', onclick: mine }, t('Choose from mine')) : null), msg, list), [], { ref: (a) => { api = a; }, class: 'tall' });
}
const KIND = () => ({ added: t('new'), changed: t('changed'), deleted: t('deleted') });
export async function gitDialog(app, ide) {
  const p = ide.p; const body = h('div'); await ide.saveNow();
  const run = async (text, f) => { clear(body, wait(text)); try { await f((s) => clear(body, wait(s))); } catch (e) { if (e.message === 'behind') { clear(body, h('p', null, t('GitHub has newer changes. Get them first, then push.')), h('button', { class: 'btn primary', type: 'button', onclick: doPull }, t('Get changes'))); return; } clear(body, h('p', { class: 'field-error' }, e.message), h('button', { class: 'btn', type: 'button', onclick: draw }, t('Back'))); } };
  const doPull = () => run(t('Checking for changes...'), async (s) => { const r = await gh.pull(p, s); await ide.reload(); await ide.refreshOpen([...ide.files.keys()].filter(isText)); for (const x of [...ide.tabs]) if (!ide.files.has(x.path)) { x.dirty = false; await ide.closeTab(x); } if (r.conflicts.length) await dialog(t('Some files changed in both places'), h('div', null, h('p', null, t('Your version is kept. The GitHub version is saved next to it, so you can compare and join them:')), h('ul', null, r.conflicts.map((c) => h('li', { dir: 'ltr' }, `${c.path}  /  ${c.copy}`))))); toast(r.updated || r.conflicts.length ? t('{n} files updated', { n: r.updated }) : t('Already up to date')); await draw(); });
  const draw = async () => {
    clear(body, wait(t('Loading...'))); const signed = await gh.signedIn();
    if (!p.git && !gh.clientId()) { clear(body, h('h3', null, t('GitHub sign-in is coming soon')), soon()); return; }
    if (!p.git) {
      let name = p.name.trim().replace(/[^\w.-]+/g, '-').replace(/^-+|-+$/g, '').toLowerCase() || 'my-project'; let priv = false;
      clear(body, h('p', null, t('Put this project on GitHub to back it up, share it and publish websites.')), h('label', { class: 'field' }, h('span', null, t('Repository name')), h('input', { type: 'text', value: name, dir: 'ltr', autocapitalize: 'off', oninput: (e) => { name = e.target.value.trim(); } })), h('label', { class: 'check' }, h('input', { type: 'checkbox', onchange: (e) => { priv = e.target.checked; } }), t('Private (only you can see it)')), h('p', { class: 'hint' }, t('Public repositories can be read by everyone. Check that there are no passwords or keys in your files.')),
        h('button', { class: 'btn primary', type: 'button', onclick: async () => { if (!/^[\w.-]{1,100}$/.test(name)) { toast(t('Use letters, numbers, - and _ in the name'), 'bad'); return; } if (!(await ensureSignIn())) return; await run(t('Creating repository...'), async (s) => { await gh.publishNew(p, name, priv, s); toast(t('Uploaded to GitHub')); app.header(); ide.drawStatus(); await draw(); }); } }, t('Create repository'))); return;
    }
    const g = p.git; let changes;
    try { changes = await gh.status(p); } catch (e) { clear(body, h('p', { class: 'field-error' }, e.message)); return; }
    let msg = ''; const kinds = KIND();
    clear(body, h('p', null, h('button', { class: 'link', type: 'button', dir: 'ltr', onclick: () => openUrl(g.url) }, `${g.owner}/${g.repo}`), ' ', h('span', { class: 'muted' }, `(${g.branch})`)), h('div', { class: 'row' }, h('button', { class: 'btn', type: 'button', onclick: doPull }, icon('save', 18), t('Get changes')), changes.length || !ide.files.has('index.html') || !gh.clientId() ? null : h('button', { class: 'btn', type: 'button', onclick: publish }, icon('globe', 18), g.site ? t('Website address') : t('Publish website')), signed ? h('button', { class: 'btn', type: 'button', onclick: async () => { if (await confirmBox(t('Sign out of GitHub?'), t('Your projects stay on this phone.'), t('Sign out'), t('Cancel'))) { await gh.signOut(); toast(t('Signed out')); draw(); } } }, t('Sign out')) : null),
      changes.length ? [h('h3', null, t('{n} files changed', { n: changes.length })), h('ul', { class: 'changes', dir: 'ltr' }, changes.slice(0, 100).map((c) => h('li', { class: c.kind }, h('span', { class: 'tag' }, kinds[c.kind]), c.path))), !gh.clientId() ? soon() : [h('label', { class: 'field' }, h('span', null, t('What did you change?')), h('input', { type: 'text', placeholder: t('For example: Added login page'), oninput: (e) => { msg = e.target.value; } })), h('button', { class: 'btn primary', type: 'button', onclick: async () => { if (!msg.trim()) { toast(t('Describe the change first'), 'bad'); return; } if (!(await ensureSignIn())) return; await run(t('Uploading...'), async (s) => { await gh.push(p, msg.trim(), changes, s); toast(t('Uploaded to GitHub')); await draw(); }); } }, icon('upload', 18), t('Commit and push'))]] : h('p', { class: 'muted' }, t('Everything is on GitHub. Nothing to upload.')));
  };
  const publish = async () => { if (!(await ensureSignIn())) return; await run(t('Publishing...'), async () => { const url = await gh.pages(p); clear(body, h('p', null, t('Your website address:')), h('p', { class: 'big-code small', dir: 'ltr' }, url), h('div', { class: 'row' }, h('button', { class: 'btn primary', type: 'button', onclick: () => openUrl(url) }, t('Open')), h('button', { class: 'btn', type: 'button', onclick: () => { copyText(url); toast(t('Copied')); } }, t('Copy'))), h('p', { class: 'hint' }, t('GitHub needs a minute or two before a new site opens. After every push it updates by itself.'))); }); };
  dialog('GitHub', body, [], { class: 'tall' }); await draw();
}

