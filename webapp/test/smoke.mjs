import { open } from './host.mjs';
const s = await open(); const { page, log } = s;
await page.waitForSelector('.dialog'); await page.screenshot({ path: '/tmp/s0.png' });
await page.click('.dialog-foot button:first-child'); await page.waitForTimeout(300); await page.screenshot({ path: '/tmp/s1.png' });
await page.click('.takhti .btn.gold'); await page.waitForSelector('.cm-content'); await page.waitForTimeout(500); await page.screenshot({ path: '/tmp/s2.png' });
const t0 = Date.now(); await page.click('.top .run'); await page.waitForFunction(() => /Finished|stopped/.test(document.querySelector('.con-log')?.textContent || ''), null, { timeout: 60000 }); console.log('run ms', Date.now() - t0, await page.textContent('.con-log'));
await page.screenshot({ path: '/tmp/s3.png' });
console.log(log.join('\n')); await s.close();
