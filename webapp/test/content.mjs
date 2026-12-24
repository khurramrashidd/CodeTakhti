// Runs every lesson example and every practice answer in the real engines.
import { open } from './host.mjs';
import { build } from 'esbuild';
await build({ stdin: { contents: "export {PYTHON} from './src/content/lessons-python.js';export {WEB} from './src/content/lessons-web.js';export {PROBLEMS} from './src/content/problems.js';export {TEMPLATES} from './src/content/templates.js';", resolveDir: '.' }, bundle: true, format: 'esm', platform: 'node', outfile: '/tmp/content.mjs' });
const { PYTHON, WEB, PROBLEMS, TEMPLATES } = await import('/tmp/content.mjs');
const s = await open(); const { page } = s; let bad = 0; const fail = (...x) => { bad++; console.log('FAIL', ...x); };
await page.click('.dialog-foot button:first-child');
const job = (kind, data) => page.evaluate(([k, d]) => new Promise((res) => { window.W = window.W || {}; const go = (w) => { let out = ''; let img = 0; w.onmessage = ({ data: m }) => { if (m.type === 'out' || m.type === 'err') out += m.text; if (m.type === 'image') img++; if (m.type === 'done') res({ ...m, out, img }); if (m.type === 'fatal') res({ error: m.text }); }; w.postMessage({ ...d, id: 1, sid: '' }); }; if (!W[k]) W[k] = new Worker(k === 'py' ? '/py-worker.js' : '/js-worker.js', k === 'py' ? { type: 'module' } : undefined); go(W[k]); }), [kind, data]);
for (const l of PYTHON) { const r = await job('py', { job: 'run', files: [], entry: 'main.py', code: l.code, stdin: l.stdin ? l.stdin.split('\n') : [] }); if (r.error || r.value.error) fail(l.id, r.error || r.value.error.text); else if (!r.out.trim()) fail(l.id, 'no output'); if (process.argv[2] === '-v') console.log('---', l.id, r.img ? r.img + ' chart' : '', '\n' + r.out); }
let tests = 0;
for (const p of PROBLEMS) {
  const r = await job(p.lang, { job: 'tests', code: p.sol, tests: p.tests }); tests += p.tests.length;
  if (r.error || r.value.error || r.value.results.some((x) => !x.ok)) fail(p.id, JSON.stringify(r).slice(0, 500));
  const b = await job(p.lang, { job: 'tests', code: p.start, tests: p.tests }); if (b.error) fail(p.id, 'starter', b.error); else if (!b.value.error && b.value.results.every((x) => x.ok)) fail(p.id, 'starter already passes');
}
const wp = PROBLEMS.find((p) => p.id === 'p03'); const withPrompt = await job('py', { job: 'tests', code: 'p=float(input("P: "))\nr=float(input("R: "))\nt=float(input("T: "))\nprint(p*r*t/100)', tests: wp.tests }); if (withPrompt.value.results.some((x) => !x.ok)) fail('prompt text counted as output', JSON.stringify(withPrompt.value));
for (const t of TEMPLATES.filter((x) => x.kind === 'python')) { const files = Object.entries(t.files).map(([path, text]) => ({ path, text })); const r = await job('py', { job: 'run', files, entry: 'main.py', code: t.files['main.py'], stdin: t.id === 'game' ? Array.from({ length: 50 }, (_, i) => String(i + 1)) : [] }); if (r.error || r.value.error) fail('template', t.id, r.error || r.value.error.text); }
console.log(`${PYTHON.length} Python lessons, ${WEB.length} web lessons listed, ${PROBLEMS.length} problems, ${tests} tests, ${bad} failures`);
await s.close(); process.exit(bad ? 1 : 0);
