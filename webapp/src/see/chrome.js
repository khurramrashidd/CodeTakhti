// "Open in Chrome": the running website, or a page with the code and its output, in the browser of the phone.
// Android has the small server (SiteServer.java). Requests for PHP and Go come here and are answered by the engine.
import { highlightCode, tagHighlighter, tags as T } from '@lezer/highlight';
import { call, fs, fromB64, onVisit, toB64 } from '../lib/bridge.js';
import { saveProjects, isText } from '../lib/store.js';
import { toast } from '../lib/dom.js';
import { engines } from '../engine.js';
import { LANGS } from '../langs.js';
import { langOf, LANG_NAME, parserOf } from '../editor.js';
import { sql } from '@codemirror/lang-sql';
import { buildSite, isTs } from '../typed.js';
import { GoSite, hasPhp, isPhp } from '../phpsite.js';
import { t } from '../lib/i18n.js';

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const home = (ide) => `chrome/${ide.p.id}`;

// ---- which address ----
/** The name in the address: from the project, with a secret part that other apps cannot guess. */
async function nameOf(p) {
  if (!p.site) {
    const code = [...crypto.getRandomValues(new Uint8Array(12))].map((b) => 'abcdefghijkmnpqrstuvwxyz23456789'[b & 31]).join('');
    p.site = `${p.name.toLowerCase().normalize('NFKD').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 24).replace(/-$/, '') || 'project'}-${code}`; await saveProjects();
  }
  return p.site;
}
const show = (path) => '/' + path.split('/').map(encodeURIComponent).join('/').replace(/(^|\/)index\.(html|php)$/i, '$1');
const partOf = (url) => { try { const u = new URL(url); return u.pathname + u.search; } catch { return '/'; } };

// ---- what the browser gets ----
/** Ready copies of files that need work first: TypeScript becomes JavaScript. */
async function writeSite(ide) {
  const dir = home(ide); if (await fs.exists(dir)) await fs.remove(dir); if (![...ide.files.keys()].some(isTs)) return;
  const all = await ide.projectFiles((f) => /\.(html?|[cm]?jsx?|[cm]?tsx?)$/i.test(f.path) && (f.size || 0) < 3e6); const old = new Map(all.map((f) => [f.path, f.text])); const made = await buildSite(all);
  for (const f of made.files) if (f.text !== old.get(f.path)) await fs.write(`${dir}/${f.path}`, f.text);
}
const styles = { 'k-key': [T.keyword, T.modifier, T.operatorKeyword, T.controlKeyword], 'k-str': [T.string, T.special(T.string), T.regexp, T.attributeValue], 'k-num': [T.number, T.bool, T.null, T.atom, T.unit], 'k-com': [T.comment, T.docString, T.meta], 'k-fun': [T.function(T.variableName), T.function(T.propertyName), T.definition(T.function(T.variableName))], 'k-typ': [T.className, T.typeName, T.tagName, T.namespace, T.heading], 'k-pro': [T.propertyName, T.attributeName, T.labelName] };
const painter = tagHighlighter(Object.entries(styles).flatMap(([c, l]) => l.map((tag) => ({ tag, class: c }))));
function codeHtml(path, text) {
  const lang = langOf(path); const code = text.replace(/\r\n?/g, '\n').replace(/\n+$/, ''); let line = ''; const lines = []; const put = (s, c) => { line += c ? `<span class="${c}">${esc(s)}</span>` : esc(s); }; const next = () => { lines.push(line); line = ''; };
  let parser = null; try { parser = lang === 'sql' ? sql().language.parser : parserOf(lang); } catch { /* plain text */ }
  if (parser && code.length < 200000) highlightCode(code, parser.parse(code), painter, put, next); else for (const [i, l] of code.split('\n').entries()) { if (i) next(); put(l); } next();
  return `<ol class="code">${lines.map((l) => `<li>${l || ' '}</li>`).join('')}</ol>`;
}
const CSS = `:root{--ink:#10223f;--ink2:#4a5a75;--paper:#f6f8fb;--panel:#fff;--line:#d9dfea;--blue:#1f4e96;--gold:#d9a12b;--err:#b3261e;--key:#1f4e96;--str:#177a6f;--num:#9a5b00;--com:#6a768c;--fun:#7a3e9d;--typ:#a8324a;--pro:#35608f;color-scheme:light dark}
@media(prefers-color-scheme:dark){:root{--ink:#e8eef8;--ink2:#a3b3cc;--paper:#0e1828;--panel:#16243a;--line:#2a3c5a;--blue:#8db6f2;--gold:#e6b34a;--err:#ff9d94;--key:#8db6f2;--str:#7fd1b9;--num:#f0bd6a;--com:#8494ae;--fun:#cda6ee;--typ:#f29bab;--pro:#a5c6ef}}
*{box-sizing:border-box}body{margin:0;background:var(--paper);color:var(--ink);font:1rem/1.55 system-ui,"Noto Sans",sans-serif}header{border-bottom:3px solid var(--gold);background:var(--panel);padding:1.2rem 0 1rem}main,header>div,footer{max-width:60rem;margin:0 auto;padding:0 1.1rem}h1{font:600 1.6rem/1.25 Georgia,"Noto Serif",serif;margin:0;overflow-wrap:anywhere}header p,footer,.hint{color:var(--ink2);margin:.25rem 0 0}h2{font-size:1.15rem;margin:1.8rem 0 .6rem}.top{display:flex;align-items:center;gap:1rem;margin-top:1.8rem}.top h2{margin:0;flex:1;min-width:0;overflow-wrap:anywhere}button{font:inherit;color:var(--blue);background:var(--panel);border:1px solid var(--line);border-radius:6px;min-height:2.6rem;padding:.2rem .9rem}button:focus-visible{outline:3px solid var(--gold);outline-offset:2px}
pre,.code{font:.875rem/1.6 ui-monospace,"Roboto Mono","Noto Sans Mono",monospace;font-variant-ligatures:none;background:var(--panel);border:1px solid var(--line);border-radius:6px;margin:.6rem 0 0}pre{padding:.8rem 1rem;white-space:pre-wrap;overflow-wrap:anywhere}.code{list-style:none;counter-reset:n;padding:.7rem 0;overflow-x:auto}.code li{counter-increment:n;white-space:pre;padding-right:1rem;width:max-content}.code li::before{content:counter(n);display:inline-block;width:2.8rem;padding-right:.9rem;text-align:right;color:var(--com);user-select:none}
.k-key{color:var(--key);font-weight:700}.k-str{color:var(--str)}.k-num{color:var(--num)}.k-com{color:var(--com)}.k-fun{color:var(--fun)}.k-typ{color:var(--typ);font-weight:600}.k-pro{color:var(--pro)}.err{color:var(--err)}img{display:block;max-width:100%;height:auto;background:#fff;border-radius:6px;margin:.8rem 0}
.wide{overflow-x:auto}table{border-collapse:collapse;margin:.6rem 0;font-variant-numeric:tabular-nums}th,td{border-bottom:1px solid var(--line);padding:.4rem .9rem .4rem 0;text-align:left;vertical-align:top}th{color:var(--ink2)}td.n,th.n{text-align:right}footer{padding-top:1.5rem;padding-bottom:2.5rem}@media print{button{display:none}.code li{width:auto;white-space:pre-wrap}body{background:none}}`;
const COPY = "document.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;var t=[].map.call(document.getElementById(b.dataset.of).querySelectorAll('li'),function(l){return l.textContent===' '?'':l.textContent}).join('\\n');navigator.clipboard.writeText(t).then(function(){b.textContent='Copied';setTimeout(function(){b.textContent='Copy'},1500)})});";
/** The page for a program that is not a website: output first, then the code. */
async function writePage(ide, target) {
  const last = ide.lastRun; const kind = LANG_NAME[target.kind] || target.kind; const group = target.kind === 'c' || target.kind === 'cpp' ? ['c', 'cpp'] : [target.kind]; const others = [...ide.files.values()].filter((f) => !f.dir && f.path !== target.file && isText(f.path) && group.includes(langOf(f.path)) && (f.size || 0) < 200000).map((f) => f.path).sort();
  const texts = [[target.file, last.code]]; if (target.kind !== 'sql') for (const f of others.slice(0, 20)) texts.push([f, await ide.read(f)]);
  const cell = (v) => `<td${typeof v === 'number' ? ' class="n"' : ''}>${v === null ? '<i>NULL</i>' : esc(v)}</td>`;
  const table = (x) => `<div class="wide"><table><thead><tr>${x.cols.map((c, i) => `<th${x.rows.length && x.rows.every((r) => r[i] === null || typeof r[i] === 'number') ? ' class="n"' : ''}>${esc(c)}</th>`).join('')}</tr></thead><tbody>${x.rows.map((r) => `<tr>${r.map(cell).join('')}</tr>`).join('')}</tbody></table></div>${x.count > x.rows.length ? `<p class="hint">${x.count} rows, the first ${x.rows.length} are shown.</p>` : ''}`;
  const images = (last.images || []).map((b) => `<img alt="Chart made by the program" src="data:image/png;base64,${b}">`); const drawn = ide.pane && ide.picture && ide.picture.for === ide.runs && ide.picture.image ? ide.picture.image() : null; if (drawn) images.push(`<img alt="Drawing made by the program" src="${drawn}">`);
  const text = last.tables ? '' : (last.output || '').replace(/\s+$/, ''); const err = last.error && last.error.type !== 'StepLimit' ? last.error.text || `${last.error.type}: ${last.error.msg}` : ''; const out = `${text ? `<pre>${esc(text)}</pre>` : ''}${(last.tables || []).map(table).join('')}${images.join('')}${err ? `<pre class="err">${esc(err)}</pre>` : ''}`;
  const when = new Intl.DateTimeFormat('en-IN', { dateStyle: 'medium', timeStyle: 'short' }).format(last.at);
  await fs.write(`${home(ide)}/index.html`, `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${esc(ide.p.name)}</title><style>${CSS}</style></head><body><header><div><h1>${esc(ide.p.name)}</h1><p>${esc(kind)}, run on ${esc(when)}</p></div></header><main><h2>Output</h2>${out || '<p class="hint">The program printed nothing.</p>'}${texts.map(([f, s], i) => `<div class="top"><h2>${esc(f)}</h2><button type="button" data-of="c${i}">Copy</button></div><div id="c${i}">${codeHtml(f, s)}</div>`).join('')}</main><footer>Made with CodeTakhti by Ibtidaa Tech</footer><script>${COPY}</script></body></html>`);
}

// ---- answers for the browser ----
const page = (status, title, text) => ({ status, headers: [['Content-Type', 'text/html; charset=utf-8']], body: new TextEncoder().encode(`<!DOCTYPE html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${esc(title)}</title></head><body style="font:1rem system-ui,sans-serif;padding:1.5rem"><h1 style="font-size:1.3rem">${esc(title)}</h1><p>${esc(text)}</p></body></html>`) });
let shown = null; // the project that the browser shows
async function visit(m) {
  let a; const ide = shown;
  try {
    if (!ide || ide.dead || !ide.site) a = page(503, 'Not running', 'Tap Run in CodeTakhti, then load this page again.');
    else { a = await ide.site.visit({ ...m, body: fromB64(m.body || '') }); if (a.stopped) a = a.stopped === 'gone' ? page(503, 'Not running', 'The program has ended. Tap Run in CodeTakhti, then load this page again.') : page(504, 'No answer', 'The page did not finish in 30 seconds. A loop may never end.'); }
  } catch (e) { a = page(500, 'The page could not be made', e.message); }
  if (ide && !ide.dead) ide.app.header();
  await call('site.answer', { id: m.id, status: a.status, headers: a.headers, body: toB64(new Uint8Array(a.body || [])) }).catch(() => {});
}

// ---- opening ----
const wait = (ms) => new Promise((r) => { setTimeout(r, ms); });
async function ready(ide) {
  let target = ide.target(); if (!target) return null; const web = target.kind === 'web' || ide.p.kind === 'web';
  if (target.kind === 'php') target = await ide.phpTarget(target.file); else if (target.kind === 'go') target = await ide.goTarget(target.file);
  if (target.kind === 'go' && target.server) {
    if (!(ide.site instanceof GoSite) || !engines.go.job) { toast('Starting the program'); const done = ide.run(); let over = false; Promise.resolve(done).then(() => { over = true; }); for (let i = 0; i < 1800 && !over && !(ide.site instanceof GoSite && ide.frameOn && engines.go.job); i++) await wait(100); if (over || ide.dead || !(ide.site instanceof GoSite)) return null; }
    return { kind: 'program', path: ide.site.at ? partOf(ide.site.at) : '/' };
  }
  if (target.kind === 'web' || (web && target.kind !== 'web' && ide.isSite() && /^(js|ts)$/.test(target.kind))) {
    const now = ide.frameOn && ide.page && ide.files.has(ide.page) ? ide.page : target.file;
    if (hasPhp(ide.files.keys())) { if (!ide.site || ide.site instanceof GoSite) ide.site = ide.phpSite(); ide.site.loaded = null; return { kind: 'php', path: ide.frameOn && ide.site.at ? partOf(ide.site.at) : show(now) }; }
    await writeSite(ide); return { kind: 'files', path: show(now) };
  }
  const l = ide.lastRun; const code = await ide.read(target.file);
  if (!l || l.file !== target.file || l.code !== code || l.stopped || l.web) { toast('Running the program first'); const from = Date.now(); await ide.run(); const n = ide.lastRun; if (ide.dead || !n || n.at < from || n.stopped || n.file !== target.file) return null; }
  await writePage(ide, target); return { kind: 'page', path: '/', target };
}
/** Starts the address for this project and gives it back, or null when there is nothing to show. */
export async function address(ide) {
  await ide.saveNow(); const r = await ready(ide); if (!r) { if (!ide.dead && !ide.target()) toast(t('Open a program or a web page to run'), 'bad'); return null; }
  onVisit(visit); shown = ide; ide.chrome = { ...r, site: ide.site, saved: () => again(ide), end: () => { shown = shown === ide ? null : shown; ide.chrome = null; call('site.end').catch(() => {}); } };
  return (await call('site.start', { project: ide.p.id, name: await nameOf(ide.p), kind: r.kind })) + r.path;
}
/** After a change in the editor, pages that are open in the browser load again. */
function again(ide) {
  const c = ide.chrome; if (!c) return; clearTimeout(c.timer);
  c.timer = setTimeout(async () => { if (ide.dead || ide.chrome !== c) return; try { if (c.kind === 'files') await writeSite(ide); else if (c.kind === 'php' && ide.site) ide.site.loaded = null; else if (c.kind === 'program') { if (c.site === ide.site || !engines.go.job) return; c.site = ide.site; } else if (c.kind === 'page') { if (!ide.lastRun || ide.lastRun.at === c.at) return; c.at = ide.lastRun.at; if (ide.lastRun.file === c.target.file) await writePage(ide, c.target); } await call('site.changed'); } catch { /* a half-written file: the next save tries again */ } }, 300);
}
export async function openInChrome(ide) {
  const url = await address(ide); if (!url) return; if (ide.dead || ide.app.current().view !== 'ide') { if (ide.chrome) ide.chrome.end(); return; } // the person left while it was made ready
 
  await call('site.open', { url, awake: ide.chrome.kind === 'php' || ide.chrome.kind === 'program' });
}
