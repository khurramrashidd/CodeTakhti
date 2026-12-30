// Takes the Play Store screenshots from the real workspace. Run from webapp: node test/store.mjs
import { open } from './host.mjs';
import { mkdirSync } from 'node:fs';
const OUT = '../store/screenshots'; mkdirSync(OUT, { recursive: true });
const PY = `marks = {"Asha": 82, "Ravi": 74, "Meera": 91}

for name, mark in marks.items():
    grade = "A" if mark >= 80 else "B"
    print(f"{name:6} {mark}  grade {grade}")

average = sum(marks.values()) / len(marks)
print(f"Average: {average:.1f}")
`;
const BROKEN = `marks = [82, 74, 91]
total = 0
for m in marks:
    total = total + m
average = totl / len(marks)
print("Average:", average)
`;
const kit = (s, prefix) => {
  const { page } = s; page.setDefaultTimeout(30000);
  const btn = (t, root = '') => page.locator(`${root} button`, { hasText: t }).or(page.locator(`${root} button[aria-label="${t}"]`)).first(); const wait = (ms) => page.waitForTimeout(ms);
  const clear = async () => { await page.evaluate(() => document.activeElement?.blur()); await page.waitForFunction(() => !document.querySelector('.toast')?.textContent, null, { timeout: 8000 }).catch(() => {}); await wait(350); };
  return { page, btn, wait,
    shot: async (n) => { await clear(); await page.screenshot({ path: `${OUT}/${prefix}-${n}.png` }); },
    nav: async (t) => { await page.click('.top .icon-btn[aria-label="Menu"]'); await btn(t, '.drawer').click(); await wait(250); },
    make: async (tpl, name) => { await page.click('.top .icon-btn[aria-label="Menu"]'); await btn('Home', '.drawer').click(); await page.waitForSelector('.takhti'); await btn('New project', '.takhti').click(); await btn(tpl, '.dialog').click(); await page.fill('.dialog input', name); await btn('Create', '.dialog-foot').click(); await page.waitForSelector('.ide .cm-content'); await wait(300); },
    type: async (x) => { await page.click('.ed-host .cm-content', { position: { x: 60, y: 14 } }); await page.keyboard.press('Control+a'); await page.keyboard.press('Delete'); await page.evaluate((t) => { const e = document.querySelector('.ed-host .cm-content'); const d = new DataTransfer(); d.setData('text/plain', t); e.dispatchEvent(new ClipboardEvent('paste', { clipboardData: d, bubbles: true, cancelable: true })); }, x); await page.keyboard.press('Control+Home'); await wait(200); },
    run: async () => { await page.click('.top .run'); await wait(300); }, idle: () => page.waitForFunction(() => document.querySelector('.top .run')?.textContent === 'Run', null, { timeout: 60000 }) };
};
{ const s = await open({ width: 405, height: 720, scale: 1080 / 405 }); const k = kit(s, 'phone'); const { page, btn } = k;
  await page.click('.dialog-foot button:first-child');
  await k.make('Portfolio page', 'My portfolio'); await k.run(); await k.wait(1500); await k.shot('4-website');
  await k.make('Data and charts', 'Class marks chart'); await k.run(); await page.waitForSelector('.panel .con-img', { timeout: 60000 }); await k.idle(); await page.click('.pane-bar .icon-btn[aria-label="Larger output"]'); await k.wait(200); await k.shot('3-chart');
  await k.make('Python program', 'Report card'); await k.type(BROKEN); await k.run(); await page.waitForSelector('.err-card'); await k.idle(); await k.shot('5-error');
  await k.type(PY); await k.run(); await page.waitForFunction(() => /Average: 82/.test(document.querySelector('.panel .con-log')?.textContent || '')); await k.idle(); await k.shot('2-python');
  await k.nav('Learn'); await k.btn('Python from zero', '.courses').click(); await page.waitForSelector('.lessons'); await page.locator('.lessons .lesson-row').nth(6).click(); await page.waitForSelector('.trybox .cm-content'); await k.wait(300); await k.shot('6-lesson');
  await k.nav('Practice'); await btn('Add two numbers', '.rows').click(); await page.waitForSelector('.trybox .cm-content'); await page.locator('.trybox .cm-content').click(); await page.keyboard.press('Control+a'); await page.keyboard.insertText('def add(a, b):\n    return a + b\n'); await btn('Check my answer').click(); await page.waitForSelector('.quiz-end.ok'); await k.shot('7-practice');
  await k.nav('Home'); await k.shot('1-home'); console.log('phone log', s.log.filter((l) => !/404/.test(l)).slice(0, 3)); await s.close(); }
{ const s = await open({ width: 405, height: 720, scale: 1080 / 405 }); const { page } = s; await page.click('.dialog-foot button:nth-child(2)'); await page.waitForTimeout(400); await page.click('.bottom button:nth-child(3)'); await page.waitForTimeout(250); await page.locator('.course').first().click(); await page.waitForSelector('.lessons'); await page.locator('.lessons .lesson-row').nth(3).click(); await page.waitForSelector('.trybox .cm-content'); await page.waitForTimeout(400); await page.screenshot({ path: `${OUT}/phone-8-hindi.png` }); await s.close(); }
{ const s = await open({ width: 1280, height: 720, scale: 1.5, mobile: false }); const k = kit(s, 'tablet'); const { page } = k;
  await page.click('.dialog-foot button:first-child');
  await k.make('Portfolio page', 'My portfolio'); await k.run(); await k.wait(1500); await k.shot('2-website');
  await k.make('Data and charts', 'Class marks chart'); await k.run(); await page.waitForSelector('.panel .con-img', { timeout: 60000 }); await k.idle(); await k.shot('3-chart');
  await k.make('Python program', 'Report card'); await k.type(PY); await k.run(); await page.waitForFunction(() => /Average: 82/.test(document.querySelector('.panel .con-log')?.textContent || '')); await k.idle(); await k.shot('1-python');
  await k.nav('Learn'); await k.btn('Python from zero', '.courses').click(); await page.waitForSelector('.lessons'); await page.locator('.lessons .lesson-row').nth(6).click(); await page.waitForSelector('.trybox .cm-content'); await k.shot('4-lesson'); console.log('tablet log', s.log.filter((l) => !/404/.test(l)).slice(0, 3)); await s.close(); }
