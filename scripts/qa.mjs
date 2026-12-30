/**
 * End-to-end checks against a running production server (npm run build && npm start).
 *   layout  every page and language at 9 widths: overflow, one h1, lang/dir, broken images, console errors
 *   axe     every page and language in light and dark: WCAG 2.2 A/AA
 *   links   every internal link answers 200; SEO tags are unique and complete
 *   flows   language, theme, menu, filters, lightbox, FAQ, contact links, carousel, keyboard
 * For the static build, set BASE_URL to its address including the folder, e.g. https://merouarh.github.io/ennasr
 * Run one group with: node scripts/qa.mjs layout   (axe also takes languages: axe fr,ar)
 */
import { createRequire } from 'node:module';
import { chromium } from 'playwright';
const { AxeBuilder } = createRequire(import.meta.url)('@axe-core/playwright');

const base = process.env.BASE_URL ?? 'http://localhost:3000';
/** Folder the site is served from, e.g. /ennasr on GitHub Pages. */
const folder = new URL(base).pathname.replace(/\/$/, '');
const trim = (url) => url.replace(/\/$/, '');
const at = (end) => (url) => trim(url.pathname).endsWith(end);
const only = process.argv[2];
const widths = [320, 360, 390, 430, 768, 1024, 1280, 1440, 1920, 2560];
const slugs = { home: ['', '', ''], about: ['a-propos', 'about'], specialities: ['specialites', 'specialities'], team: ['equipe-medicale', 'medical-team'], technology: ['equipements', 'equipment'], partners: ['accords-partenaires', 'partners'], quality: ['qualite', 'quality'], gallery: ['galerie', 'gallery'], faq: ['faq', 'faq'], contact: ['contact', 'contact'] };
const paths = ['fr', 'ar', 'en'].flatMap((l) => [
  ...Object.values(slugs).map((s) => `/${l}/${s[l === 'fr' ? 0 : 1]}`.replace(/\/$/, '')),
  `/${l}/${l === 'fr' ? 'specialites' : 'specialities'}/laboratoire-analyse-medicale`,
]);
const failures = [];
const fail = (group, msg) => failures.push(`[${group}] ${msg}`);
const ok = (group, cond, msg) => { if (!cond) fail(group, msg); };

async function pool(items, size, fn) {
  const queue = [...items];
  await Promise.all(Array.from({ length: size }, async () => { for (let i = queue.shift(); i !== undefined; i = queue.shift()) await fn(i); }));
}

const browser = await chromium.launch();
/** Groups that do not check pictures skip them, which keeps runs short. */
const skipImages = (ctx) => ctx.route(/_next\/image/, (r) => r.abort());

/** React has attached its handlers, so clicks will work. */
const hydrated = (page) => page.waitForFunction(() => Object.keys(document.querySelector('header button') ?? {}).some((k) => k.startsWith('__reactProps')));

async function layout() {
  await pool(paths, 3, async (path) => {
    const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 }, reducedMotion: 'reduce' });
    const page = await ctx.newPage();
    page.on('console', (m) => { if (m.type() === 'error') fail('layout', `${path} console: ${m.text().slice(0, 200)}`); });
    page.on('pageerror', (e) => fail('layout', `${path} error: ${e.message.slice(0, 200)}`));
    await page.goto(base + path);
    const lang = path.slice(1, 3);
    const head = await page.evaluate(() => ({ lang: document.documentElement.lang, dir: document.documentElement.dir, h1: document.querySelectorAll('h1').length, levels: [...document.querySelectorAll('main :is(h1,h2,h3,h4)')].map((h) => +h.tagName[1]) }));
    ok('layout', head.lang === lang && head.dir === (lang === 'ar' ? 'rtl' : 'ltr'), `${path} lang/dir ${head.lang} ${head.dir}`);
    ok('layout', head.h1 === 1, `${path} has ${head.h1} h1`);
    head.levels.forEach((l, i) => { if (i && l > head.levels[i - 1] + 1) fail('layout', `${path} heading jump h${head.levels[i - 1]} to h${l}`); });
    for (const width of widths) {
      await page.setViewportSize({ width, height: width < 700 ? 800 : 900 });
      await page.waitForFunction((w) => innerWidth === w, width);
      await page.evaluate(() => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))));
      const bad = await page.evaluate(() => {
        const w = document.documentElement.clientWidth;
        const out = [];
        if (document.documentElement.scrollWidth > w) out.push(`page scrolls to ${document.documentElement.scrollWidth}`);
        // Text or controls cut by the viewport, ignoring clipped decoration and the carousel.
        for (const el of document.querySelectorAll('h1,h2,h3,p,a,button,label,input,select,textarea,dt,dd')) {
          if (el.closest('[aria-hidden=true],.sr-only,[class*=marquee]') || getComputedStyle(el).position === 'fixed') continue;
          const r = el.getBoundingClientRect();
          if (r.width && r.height && (r.right > w + 1 || r.left < -1)) out.push(`${el.tagName} "${el.textContent.trim().slice(0, 30)}" ${Math.round(r.left)}..${Math.round(r.right)}`);
          if (/^(H1|H2|H3|A|BUTTON)$/.test(el.tagName) && el.scrollWidth > el.clientWidth + 2 && getComputedStyle(el).display !== 'inline') out.push(`text spills in ${el.tagName} "${el.textContent.trim().slice(0, 30)}"`);
        }
        return out.slice(0, 4);
      });
      bad.forEach((b) => fail('layout', `${path} @${width}: ${b}`));
    }
    await page.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 800) { scrollTo(0, y); await new Promise((r) => setTimeout(r, 40)); } });
    await page.waitForFunction(() => [...document.images].every((i) => i.complete), null, { timeout: 20000 }).catch(() => {});
    const broken = await page.evaluate(() => [...document.images].filter((i) => !i.complete || !i.naturalWidth).map((i) => i.currentSrc || i.src));
    broken.forEach((b) => fail('layout', `${path} broken image ${b}`));
    await ctx.close();
  });
}

async function axe() {
  const langs = process.argv[3]?.split(',');
  await pool(paths.filter((p) => !langs || langs.includes(p.slice(1, 3))), 3, async (path) => {
    const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 }, reducedMotion: 'reduce' });
    await skipImages(ctx);
    const page = await ctx.newPage();
    await page.goto(base + path);
    await hydrated(page);
    for (const theme of ['light', 'dark']) {
      await page.evaluate((t) => { document.documentElement.dataset.theme = t; scrollTo(0, 0); }, theme);
      await page.waitForTimeout(100);
      // axe scrolls while measuring and then misreads what lies behind the fixed header,
      // so the header's own contrast is measured here, at the top and after scrolling.
      for (const y of [0, 1200]) {
        await page.evaluate((v) => scrollTo(0, v), y);
        const measure = () => page.evaluate(() => {
          const el = document.querySelector('header nav a:not([aria-current])');
          const r = el.getBoundingClientRect();
          const rgb = (c) => { const x = document.createElement('canvas').getContext('2d'); x.fillStyle = c; x.fillRect(0, 0, 1, 1); return [...x.getImageData(0, 0, 1, 1).data]; };
          const lum = (c) => c.slice(0, 3).map((v) => v / 255).map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4)).reduce((n, v, i) => n + v * [0.2126, 0.7152, 0.0722][i], 0);
          const back = document.elementsFromPoint(r.x + 4, r.y + 4).map((n) => rgb(getComputedStyle(n).backgroundColor)).find((c) => c[3] > 200);
          const [hi, lo] = [lum(rgb(getComputedStyle(el).color)), lum(back)].sort((m, n) => n - m);
          return (hi + 0.05) / (lo + 0.05);
        });
        // The header restyles on the scroll event: give it up to two seconds.
        let ratio = 0;
        for (let i = 0; i < 20 && ratio < 4.5; i++) { await page.waitForTimeout(100); ratio = await measure(); }
        ok('axe', ratio >= 4.5, `${path} ${theme} header contrast ${ratio.toFixed(2)} at ${y}px`);
      }
      await page.evaluate(() => scrollTo(0, 0));
      const scan = () => new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa']);
      const violations = [...(await scan().exclude('header').analyze()).violations, ...(await scan().include('header').disableRules('color-contrast').analyze()).violations];
      for (const v of violations) fail('axe', `${path} ${theme} ${v.id} x${v.nodes.length}: ${v.nodes[0].target} ${v.nodes[0].any[0]?.message ?? ''}`.slice(0, 330));
    }
    await ctx.close();
  });
}

async function links() {
  const seen = new Set(paths); const queue = [...paths]; const titles = new Map(); const descriptions = new Map();
  while (queue.length) {
    await pool(queue.splice(0), 8, async (path) => {
      const res = await fetch(base + path, { redirect: folder ? 'follow' : 'manual' });
      if (res.status !== 200) return fail('links', `${path} answered ${res.status}`);
      const html = await res.text();
      const title = html.match(/<title>(.*?)<\/title>/)?.[1]; const desc = html.match(/<meta name="description" content="(.*?)"/)?.[1];
      ok('links', title && !titles.has(title), `${path} title missing or shared: ${title}`); titles.set(title, path);
      ok('links', desc && !descriptions.has(desc), `${path} description missing or shared`); descriptions.set(desc, path);
      if (process.env.EXPECT_SEO) {
        ok('links', html.includes('rel="canonical"'), `${path} no canonical`);
        ok('links', (html.match(/hrefLang="[^"]+"[^>]*href="https/gi) ?? []).length >= 4, `${path} hreflang incomplete`);
      }
      for (const [, href] of html.matchAll(/<a [^>]*?href="(\/[^"#?]*)/g)) {
        if (!href.startsWith(`${folder}/`)) { fail('links', `${path} links outside the site: ${href}`); continue; }
        const next = trim(href.slice(folder.length)); if (!seen.has(next)) { seen.add(next); queue.push(next); }
      }
    });
  }
  for (const f of ['/sitemap.xml', '/robots.txt', '/og.jpg', '/favicon.ico', '/icon.png']) ok('links', (await fetch(base + f)).status === 200, `${f} missing`);
  ok('links', (await fetch(`${base}/fr/nope`)).status === 404, 'unknown page is not a 404');
  for (const [locale, expected] of [['ar-DZ', '/ar'], ['en-GB', '/en'], ['de-DE', '/fr']]) {
    const ctx = await browser.newContext({ locale }); const page = await ctx.newPage();
    await page.goto(base); await page.waitForURL(at(expected), { timeout: 8000 }).catch(() => fail('links', `${locale} browser sent to ${page.url()}`));
    await ctx.close();
  }
  const lost = await browser.newPage();
  for (const l of ['fr', 'ar', 'en']) {
    await lost.goto(`${base}/${l}/nope`); await lost.locator('h1').waitFor({ timeout: 8000 }).catch(() => {});
    ok('links', await lost.evaluate(() => document.documentElement.lang) === l && await lost.locator('h1').count() === 1, `${l} not found page is wrong`);
  }
  console.log(`links: ${seen.size} internal URLs`);
}

async function flows() {
  const G = 'flows';
  const run = (name, opts, fn) => async () => {
    const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 }, reducedMotion: 'reduce', ...opts });
    await skipImages(ctx);
    const page = await ctx.newPage(); page.setDefaultTimeout(8000); page.setDefaultNavigationTimeout(30000);
    const goto = page.goto.bind(page); page.goto = async (...a) => { const r = await goto(...a); await hydrated(page); return r; };
    page.on('pageerror', (e) => fail(G, `${name} error: ${e.message}`));
    try { await fn(page, ctx); } catch (e) { fail(G, `${name}: ${e.message.split('\n').slice(0, 3).join(' ')}`); }
    await ctx.close();
  };
  const phone = { viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true };
  const cases = [
    run('language', {}, async (page, ctx) => {
      await page.goto(`${base}/fr/specialites/ecg`, { waitUntil: 'load' });
      await page.locator('header [aria-controls=lang-menu]').click();
      await page.locator('#lang-menu a[lang=ar]').click();
      await page.waitForURL(at('/ar/specialities/ecg'));
      ok(G, await page.evaluate(() => document.documentElement.dir) === 'rtl', 'language: dir not rtl after switch');
      await page.waitForFunction(() => document.title.includes('تخطيط'));
      await page.goto(base); ok(G, trim(page.url()).endsWith('/ar'), `language: preference not kept, ${page.url()}`);
      ok(G, (await ctx.cookies()).some((c) => c.name === 'NEXT_LOCALE' && c.expires > Date.now() / 1000 + 86400), 'language: cookie is session only');
    }),
    run('theme', { colorScheme: 'dark', reducedMotion: 'no-preference' }, async (page) => {
      await page.goto(`${base}/fr`, { waitUntil: 'load' });
      const theme = () => page.evaluate(() => document.documentElement.dataset.theme);
      ok(G, await theme() === 'dark', 'theme: system preference ignored');
      await page.getByRole('button', { name: 'Activer le mode clair' }).click(); await page.waitForTimeout(700);
      ok(G, await theme() === 'light', 'theme: toggle failed');
      await page.reload(); ok(G, await theme() === 'light', 'theme: not persisted');
      await page.getByRole('link', { name: 'La clinique', exact: true }).first().click(); await page.waitForURL(at('/a-propos'));
      ok(G, await theme() === 'light', 'theme: lost on navigation');
    }),
    ...['fr', 'ar'].map((l) => run(`menu ${l}`, phone, async (page) => {
      await page.goto(`${base}/${l}`, { waitUntil: 'load' });
      const opener = page.locator('header button[aria-expanded]').last();
      await opener.tap();
      const dialog = page.getByRole('dialog'); await dialog.waitFor(); await page.waitForTimeout(500);
      const box = await dialog.boundingBox(); ok(G, box.x >= -1 && box.x + box.width <= 391, `menu ${l}: off screen ${JSON.stringify(box)}`);
      const small = await dialog.locator('a,button').evaluateAll((n) => n.filter((x) => x.getBoundingClientRect().height < 44).length); ok(G, !small, `menu ${l}: ${small} small targets`);
      for (let i = 0; i < 25; i++) await page.keyboard.press('Tab');
      ok(G, await page.evaluate(() => !!document.activeElement.closest('[role=dialog]')), `menu ${l}: focus escaped`);
      await page.keyboard.press('Escape'); await dialog.waitFor({ state: 'detached' });
      ok(G, await opener.evaluate((n) => n === document.activeElement), `menu ${l}: focus not restored`);
      await opener.tap(); await dialog.waitFor(); await dialog.locator('nav a').nth(8).tap();
      await page.waitForURL(at('/faq')); await dialog.waitFor({ state: 'detached' });
    })),
    run('more menu', {}, async (page) => {
      await page.goto(`${base}/en`, { waitUntil: 'load' });
      const b = page.locator('[aria-controls=more-menu]'); await b.focus(); await page.keyboard.press('Enter'); await page.locator('#more-menu').waitFor();
      await page.keyboard.press('Escape'); await page.locator('#more-menu').waitFor({ state: 'detached' });
      await b.click(); await page.locator('#more-menu a').first().click(); await page.waitForURL(at('/gallery'));
    }),
    run('doctors', {}, async (page) => {
      await page.goto(`${base}/en/medical-team`, { waitUntil: 'load' });
      ok(G, await page.locator('main article').count() === 5, 'doctors: expected 5 cards');
      for (const f of ['Gynaecology', 'Paediatrics', 'Surgery', 'Cardiology', 'Orthopaedics']) { await page.getByRole('button', { name: f, exact: true }).click(); await page.waitForTimeout(450); ok(G, await page.locator('main article').count() === 1, `doctors: ${f} filter`); }
      ok(G, await page.getByText('Today', { exact: true }).count() === 1, 'roster: today not marked once');
    }),
    ...['en', 'ar'].map((l) => run(`gallery ${l}`, {}, async (page) => {
      await page.goto(`${base}/${l}/gallery`, { waitUntil: 'load' });
      await page.locator('main .chip').nth(5).click(); ok(G, await page.locator('main ul.page-in > li').count() === 2, `gallery ${l}: maternity filter`);
      await page.locator('main .chip').first().click();
      const first = page.locator('main ul.page-in button').first(); await first.click();
      const d = page.getByRole('dialog'); await d.waitFor(); const count = () => d.locator('p').first().innerText(); const a = await count();
      await page.keyboard.press(l === 'ar' ? 'ArrowLeft' : 'ArrowRight'); await page.waitForTimeout(350); const b = await count(); ok(G, a !== b && b.startsWith('2'), `gallery ${l}: arrow key, ${a} then ${b}`);
      await d.locator('button').nth(1).click(); await page.waitForTimeout(350); ok(G, (await count()) === a, `gallery ${l}: previous button`);
      await page.keyboard.press('Escape'); await d.waitFor({ state: 'detached' }); ok(G, await first.evaluate((n) => n === document.activeElement), `gallery ${l}: focus not restored`);
    })),
    run('faq', {}, async (page) => {
      await page.goto(`${base}/fr/faq`, { waitUntil: 'load' });
      const q = page.locator('main button[aria-expanded]'); ok(G, await q.count() === 5, 'faq: 5 questions');
      await q.nth(2).focus(); await page.keyboard.press('Enter'); ok(G, await q.nth(2).getAttribute('aria-expanded') === 'true' && await q.nth(0).getAttribute('aria-expanded') === 'false', 'faq: accordion');
      await page.locator('#faq-search').fill('ASSURANCES acceptees'); ok(G, await q.count() === 1, `faq: accent-free search gave ${await q.count()}`);
      await page.locator('#faq-search').fill('zzz'); ok(G, await q.count() === 0, 'faq: empty state');
    }),
    ...[320, 360, 390, 430, 768].flatMap((w) => ['fr', 'ar'].map((l) => run(`sidebar ${l} ${w}`, { viewport: { width: w, height: w < 400 ? 640 : 844 }, hasTouch: true, reducedMotion: 'no-preference' }, async (page) => {
      await page.goto(`${base}/${l}`, { waitUntil: 'load' });
      const d = page.getByRole('dialog'); await page.locator('header button[aria-expanded]').last().tap(); await d.waitFor(); await page.waitForTimeout(700);
      const box = await d.boundingBox(); const share = box.width / w;
      ok(G, w < 480 ? share >= 0.75 && share <= 0.8 : share < 0.6, `sidebar ${l} ${w}: covers ${Math.round(share * 100)}%`);
      ok(G, Math.abs(l === 'ar' ? box.x : box.x + box.width - w) < 1, `sidebar ${l} ${w}: not against the edge`);
      ok(G, await d.evaluate((n) => { const s = n.querySelector('nav').parentElement; s.scrollTop = 9999; return s.scrollWidth <= s.clientWidth; }) && await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), `sidebar ${l} ${w}: horizontal overflow`);
      const cut = await d.locator('a, button').evaluateAll((n) => n.filter((x) => { const r = x.getBoundingClientRect(), p = x.closest('[role=dialog]').getBoundingClientRect(); return r.left < p.left || r.right > p.right || x.scrollWidth > x.clientWidth + 1; }).length); ok(G, !cut, `sidebar ${l} ${w}: ${cut} controls cut`);
      const x = await d.locator('button').first().boundingBox(); ok(G, x.y >= 0 && x.width >= 44 && x.height >= 44, `sidebar ${l} ${w}: close button`);
      await d.locator('button').first().tap(); await d.waitFor({ state: 'detached' });
      await page.locator('header button[aria-expanded]').last().tap(); await d.waitFor(); await page.waitForTimeout(500);
      await page.touchscreen.tap(l === 'ar' ? w - 15 : 15, 400); await d.waitFor({ state: 'detached' });
    }))),
    run('no appointment', {}, async (page) => {
      for (const p of ['/fr', '/fr/contact', '/fr/faq', '/fr/specialites/ecg', '/en', '/ar/contact']) {
        await page.goto(base + p, { waitUntil: 'load' });
        ok(G, await page.locator('form, [href*="rendez-vous"], .lucide-calendar-check').count() === 0, `${p}: appointment feature left`);
        const hrefs = await page.locator('a').evaluateAll((n) => n.map((e) => e.href));
        ok(G, hrefs.includes('tel:+213558424242'), `${p}: no phone link`);
        const wa = hrefs.filter((h) => h.includes('wa.me')); ok(G, wa.length > 1 && wa.every((h) => /^https:\/\/wa\.me\/\d{10,15}\?text=./.test(h)), `${p}: whatsapp links ${wa}`);
      }
    }),
    run('contact links', {}, async (page) => {
      await page.goto(`${base}/fr/contact`, { waitUntil: 'load' });
      const hrefs = await page.locator('a').evaluateAll((n) => n.map((a) => ({ h: a.getAttribute('href'), t: a.target, r: a.rel })));
      for (const h of ['tel:+213558424242', 'tel:+21320653131', 'mailto:clinique.ennasr.chlef@gmail.com']) ok(G, hrefs.some((x) => x.h === h), `missing ${h}`);
      ok(G, hrefs.filter((x) => x.t === '_blank').every((x) => x.r.includes('noopener')), 'external link without noopener');
      await page.getByRole('button', { name: 'Afficher la carte' }).click(); ok(G, await page.locator('iframe').count() === 1, 'map did not load');
    }),
    run('home', { ...phone, reducedMotion: 'no-preference' }, async (page) => {
      await page.goto(`${base}/fr`, { waitUntil: 'load' });
      await page.locator('#equipment-couveuses, #equipment-incubators').first().tap(); ok(G, await page.locator('#equipment-incubators').getAttribute('aria-selected') === 'true', 'equipment tabs');
      const n = page.locator('dd .tabular-nums').first(); await n.scrollIntoViewIfNeeded(); await page.waitForTimeout(1900); ok(G, await n.innerText() === '24', `counter ended at ${await n.innerText()}`);
      await page.getByRole('button', { name: 'Revenir en haut' }).tap(); await page.waitForFunction(() => scrollY < 5);
    }),
    run('carousel', { reducedMotion: 'no-preference' }, async (page) => {
      await page.goto(`${base}/en/partners`, { waitUntil: 'load' });
      const ul = page.locator('[class*=marquee]'); const x = () => ul.evaluate((n) => new DOMMatrix(getComputedStyle(n).transform).e); await ul.evaluate((n) => n.parentElement.scrollIntoView()); await page.mouse.move(5, 5);
      const a = await x(); await page.waitForTimeout(400); const b = await x(); ok(G, b < a, 'carousel: not moving');
      await page.getByRole('button', { name: 'Pause' }).click(); const c = await x(); await page.waitForTimeout(300); ok(G, c === await x(), 'carousel: pause failed');
    }),
    run('skip link', {}, async (page) => { await page.goto(`${base}/en`, { waitUntil: 'load' }); await page.keyboard.press('Tab'); ok(G, await page.evaluate(() => document.activeElement.getAttribute('href')) === '#content', 'skip link is not first'); }),
  ];
  await pool(cases, 3, (start) => start());
}

const groups = { layout, axe, links, flows };
const started = Date.now();
for (const [name, fn] of Object.entries(groups)) if (!only || only === name) await fn();
await browser.close();
console.log(failures.length ? failures.join('\n') : 'all checks passed');
console.log(`${only ?? 'all'}: ${failures.length} failures in ${Math.round((Date.now() - started) / 1000)}s`);
process.exit(failures.length ? 1 : 0);
