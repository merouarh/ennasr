/** Screenshots for visual review. Usage: node scripts/shots.mjs "fr:/fr:1440:light:full" ... (server must be running) */
import { mkdirSync } from 'node:fs';
import { chromium } from 'playwright';
const base = process.env.BASE_URL ?? 'http://localhost:3000';
mkdirSync('.qa', { recursive: true });
const browser = await chromium.launch();
await Promise.all(process.argv.slice(2).map(async (spec) => {
  const [name, path, width, theme, mode] = spec.split(':');
  const w = Number(width);
  const ctx = await browser.newContext({ viewport: { width: w, height: w < 700 ? 844 : w < 1100 ? 1100 : 900 }, colorScheme: theme, reducedMotion: 'reduce' });
  const page = await ctx.newPage();
  await page.goto(base + path, { waitUntil: 'load' });
  if (mode === 'full') {
    await page.evaluate(async () => { document.documentElement.style.scrollBehavior = 'auto'; for (let y = 0; y < document.body.scrollHeight; y += 700) { scrollTo(0, y); await new Promise((r) => setTimeout(r, 60)); } scrollTo(0, 0); });
    await page.waitForFunction(() => [...document.images].every((i) => i.complete), null, { timeout: 15000 }).catch(() => {});
  }
  await page.waitForTimeout(500);
  await page.screenshot({ path: `.qa/${name}.jpg`, type: 'jpeg', quality: 70, fullPage: mode === 'full' });
  await ctx.close();
}));
await browser.close();
