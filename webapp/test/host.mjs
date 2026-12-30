// Opens the workspace in Chromium on top of the app's real Java code (DevHost).
import { chromium } from 'playwright';
import { spawn } from 'node:child_process';
import { mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
export async function open({ width = 390, height = 780, mobile = true, scale = 2, http, dark, classes = process.env.DEV_CLASSES, chrome = process.env.CHROME } = {}) {
  const port = 20000 + Math.floor(Math.random() * 20000); const dir = mkdtempSync(path.join(tmpdir(), 'takhti-'));
  const java = spawn('java', ['-cp', classes, 'com.ibtidaatech.codetakhti.DevHost', path.resolve('../android/app/src/main/assets/www'), dir, String(port)], { env: { ...process.env } });
  await new Promise((r, j) => { java.stdout.on('data', (d) => /ready/.test(d) && r()); java.stderr.on('data', (d) => /Exception|Error/.test(d) && console.log('JAVA', String(d))); java.on('exit', j); });
  const browser = await chromium.launch({ executablePath: chrome, args: ['--use-fake-ui-for-media-stream', '--use-fake-device-for-media-stream'] });
  const ctx = await browser.newContext({ viewport: { width, height }, hasTouch: mobile, isMobile: mobile, deviceScaleFactor: scale, colorScheme: dark ? 'dark' : 'light', permissions: ['camera'] });
  const page = await ctx.newPage(); const log = []; const calls = []; const mock = { pick: null, saved: [], shared: [], printed: [], opened: [], clip: '' };
  page.on('console', (m) => { if (['error', 'warning'].includes(m.type())) log.push(`${m.type()}: ${m.text()} @${m.location().url}`); }); page.on('pageerror', (e) => log.push('pageerror: ' + e.message + '\n' + (e.stack || '').slice(0, 600)));
  await ctx.route(/codetakhti\.invalid/, async (route) => { try { const r = await fetch(`http://127.0.0.1:${port}/route?u=${encodeURIComponent(route.request().url())}`); await route.fulfill({ status: r.status, headers: Object.fromEntries(r.headers), body: Buffer.from(await r.arrayBuffer()) }); } catch { route.abort().catch(() => {}); } });
  const PASS = 'pass-' + Math.random();
  const android = { 'app.info': () => ({ version: '1.0.0', build: 1, ramMb: 6000, lowRam: false, sdk: 35 }), 'app.ready': () => true, 'app.theme': () => true, 'app.openUrl': (a) => { mock.opened.push(a.url); return true; }, 'site.open': (a) => { mock.site = a; return true; }, 'site.end': async () => { mock.site = null; await fetch(`http://127.0.0.1:${port}/end`); return true; }, 'clip.set': (a) => { mock.clip = a.text; return true; }, 'clip.get': () => mock.clip, 'file.pick': () => mock.pick, 'file.save': (a) => { mock.saved.push(a); return true; }, 'file.share': (a) => { mock.shared.push(a); return true; }, print: (a) => { mock.printed.push(a); return true; } };
  await ctx.exposeBinding('__host', async (src, pass, id, method, args) => {
    if (pass !== PASS) { calls.push(['REFUSED', method, src.frame.url()]); return; }
    calls.push([method, args]); let ok = true; let value;
    try {
      const a = JSON.parse(args); const over = http && http(method, a);
      if (over !== undefined && over !== false && over !== null) value = await over;
      else { const r = await (await fetch(`http://127.0.0.1:${port}/call`, { method: 'POST', body: JSON.stringify({ method, args: a }) })).json(); if (r.android) { if (!android[method]) throw new Error('no ' + method); value = await android[method](a); } else { ok = r.ok; value = r.value; } }
    } catch (e) { ok = false; value = e.message; }
    await page.evaluate(([i, o, v]) => window.__ct.reply(i, o, v), [id, ok, value === undefined ? null : value]).catch(() => {});
  });
  await ctx.addInitScript(() => { window.CTNative = { post: (p, i, m, a) => { window.__host(p, i, m, a); } }; });
  const restart = async () => { await page.goto('https://app.codetakhti.invalid/'); await page.evaluate((p) => { window.__ctPass = p; window.__ctStart && window.__ctStart(); }, PASS); }; await restart();
  let open = true; (async () => { while (open) { try { const v = await (await fetch(`http://127.0.0.1:${port}/visits`)).json(); if (v) page.evaluate((m) => { window.__ct.visit(m); }, v).catch(() => {}); } catch { if (open) await new Promise((r) => { setTimeout(r, 200); }); } } })();
  const native = async (method, args) => (await (await fetch(`http://127.0.0.1:${port}/call`, { method: 'POST', body: JSON.stringify({ method, args }) })).json()).value;
  return { restart, port, page, ctx, log, calls, mock, dir, native, close: async () => { open = false; await browser.close(); java.kill(); } };
}
export const code = (page, text) => page.evaluate((t) => { const v = document.querySelector('.ed-host .cm-content').cmTile?.view || document.querySelector('.ed-host .cm-content').cmView?.view; v.dispatch({ changes: { from: 0, to: v.state.doc.length, insert: t } }); }, text);
/** window.TS in the page: the compiler and the runner, joined as in engine.js. */
export const typescript = (page) => page.evaluate(() => {
  if (window.TS) return;
  window.TS = {
    n: 1, asked: {}, ask(job, d) { if (!this.m) { this.m = new Worker('/ts-worker.js'); this.m.onmessage = ({ data }) => { this.asked[data.n](data); delete this.asked[data.n]; }; } const n = this.n++; const t = performance.now(); return new Promise((r, j) => { this.asked[n] = (x) => { this.took = Math.round(performance.now() - t); if (x.error !== undefined) j(new Error(x.error)); else r(x.value); }; this.m.postMessage({ ...d, job, n }); }); },
    async run(files, entry = 'main.ts', stdin = [], sid = '') { const t = performance.now(); const made = await this.ask('compile', { files, entry }); const compile = this.took; if (made.error) return { ...made, out: '', compile }; return { ...(await this.go({ job: 'modules', ...made, stdin, sid })), compile, ms: Math.round(performance.now() - t) }; },
    async tests(code, tests) { const made = await this.ask('tests', { code, tests }); if (made.error) return made; return this.go({ job: 'moduleTests', ...made, tests }); },
    go(d) { this.w = this.w || new Worker('/js-worker.js'); let out = ''; let err = ''; return new Promise((r) => { this.w.onmessage = ({ data: m }) => { if (m.type === 'out') out += m.text; else if (m.type === 'err' || m.type === 'warn') err += m.text; else if (m.type === 'done') r({ ...(m.value || { error: { type: 'FATAL', msg: m.error, text: m.error } }), out, err }); }; this.w.postMessage({ id: 1, sid: '', ...d }); }); },
  };
});
