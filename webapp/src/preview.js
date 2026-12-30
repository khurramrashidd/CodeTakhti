// Prepares a safe copy of a web project: console hook plus a guard in every loop.
import * as acorn from 'acorn';
import { full as walk } from 'acorn-walk';
import { fs } from './lib/bridge.js';
import { dirOf, settings } from './lib/store.js';

export const originOf = (pid) => `https://${pid}.preview.codetakhti.invalid`;

export function parseJs(code, module) {
  return acorn.parse(code, { ecmaVersion: 'latest', sourceType: module ? 'module' : 'script', allowHashBang: true, allowReturnOutsideFunction: !module, allowAwaitOutsideFunction: true });
}
/** Returns {code, error}. Adds no new lines, so error line numbers stay correct. */
export function guardJs(code, module) {
  let tree;
  try { tree = parseJs(code, module); } catch (e) {
    if (!module) { try { tree = parseJs(code, true); } catch { /* report the first error */ } }
    if (!tree) return { code, error: { type: 'SyntaxError', msg: e.message.replace(/\s*\(\d+:\d+\)$/, ''), line: e.loc ? e.loc.line : null } };
  }
  const add = [];
  walk(tree, (n) => {
    if (!/^(For|While|DoWhile|ForIn|ForOf)Statement$/.test(n.type)) return;
    const b = n.body;
    if (b.type === 'BlockStatement') add.push([b.start + 1, '__takhtiLoop();']);
    else { add.push([b.start, '{__takhtiLoop();']); add.push([b.end, '}', 1]); }
  });
  add.sort((a, b) => b[0] - a[0] || (b[2] || 0) - (a[2] || 0));
  let out = code;
  for (const [at, text] of add) out = out.slice(0, at) + text + out.slice(at);
  return { code: out, error: null };
}
const lineAt = (s, i) => s.slice(0, i).split('\n').length;

/** php: the page belongs to a PHP site, so its forms and requests go to our small server. 'all': every address does. */
export function prepareHtml(html, file, problems, php) {
  let out = html.replace(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi, (all, attrs, body, at) => {
    if (/\bsrc\s*=/i.test(attrs) || !body.trim()) return all;
    const type = (attrs.match(/\btype\s*=\s*["']?([^"'\s>]+)/i) || [])[1] || '';
    if (type && !/javascript|module/i.test(type)) return all;
    const g = guardJs(body, /module/i.test(type));
    if (g.error) problems.push({ ...g.error, file, line: g.error.line ? g.error.line + lineAt(html, at + all.indexOf('>') + 1) - 1 : null });
    return `<script${attrs}>${g.code}</script>`;
  });
  const block = settings.low ? '<meta http-equiv="Content-Security-Policy" content="default-src \'self\' \'unsafe-inline\' \'unsafe-eval\' data: blob:">' : '';
  const hook = `${block}<script src="/__ct/hook.js"${php ? ` data-php="${php === 'all' ? 'all' : 'page'}"` : ''}></script>`;
  if (/<head\b[^>]*>/i.test(out)) out = out.replace(/<head\b[^>]*>/i, (m) => m + hook);
  else if (/<html\b[^>]*>/i.test(out)) out = out.replace(/<html\b[^>]*>/i, (m) => m + hook);
  else if (/<!doctype[^>]*>/i.test(out)) out = out.replace(/<!doctype[^>]*>/i, (m) => m + hook);
  else out = hook + out;
  if (!/<meta[^>]+name=["']?viewport/i.test(html)) problems.push({ type: 'NoViewport', msg: '', file, line: null, soft: true });
  return out;
}
/** files: [{path, text}] of the project's text files. */
export async function preparePreview(pid, files, php) {
  const problems = [];
  const dir = `preview/${pid}`;
  if (await fs.exists(dir)) await fs.remove(dir);
  const modules = new Set();
  for (const f of files) {
    if (/\.html?$/i.test(f.path)) for (const m of f.text.matchAll(/<script\b[^>]*type\s*=\s*["']?module[^>]*>/gi)) { const s = m[0].match(/src\s*=\s*["']([^"']+)/i); if (s) modules.add(s[1].replace(/^\.?\//, '')); }
  }
  for (const f of files) {
    if (/\.html?$/i.test(f.path)) await fs.write(`${dir}/${f.path}`, prepareHtml(f.text, f.path, problems, php));
    else if (/\.m?js$/i.test(f.path)) {
      const g = guardJs(f.text, modules.has(f.path) || /^\s*(import|export)\s/m.test(f.text));
      if (g.error) problems.push({ ...g.error, file: f.path });
      await fs.write(`${dir}/${f.path}`, g.code);
    }
  }
  return problems;
}
export const projectPath = (pid, p) => `${dirOf(pid)}/${p}`;
