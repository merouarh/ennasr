/**
 * Builds the site as plain files in out/, for hosts without Node.js such as GitHub Pages.
 * NEXT_PUBLIC_SITE_URL is required: its path (/ennasr) is the folder the site is served from.
 * It then does what src/proxy.ts does on a server: localised addresses and the language redirect.
 */
import { spawnSync } from 'node:child_process';
import { existsSync, readdirSync, readFileSync, renameSync, rmSync, writeFileSync } from 'node:fs';

if (!process.env.NEXT_PUBLIC_SITE_URL) throw new Error('Set NEXT_PUBLIC_SITE_URL to the public address of the site');
const basePath = new URL(process.env.NEXT_PUBLIC_SITE_URL).pathname.replace(/\/$/, '');
const build = spawnSync(process.execPath, ['node_modules/next/dist/bin/next', 'build'], { stdio: 'inherit', env: { ...process.env, STATIC_BASE_PATH: basePath } });
if (build.status !== 0) process.exit(build.status ?? 1);

// On Windows, Next writes preload files as __next.a/b/c.txt but browsers ask for __next.a.b.c.txt. No effect on Linux.
const entries = readdirSync('out', { recursive: true }).map((p) => p.replaceAll('\\', '/'));
for (const file of entries) {
  const [, dir, rest] = file.match(/^(.*\/)?(__next\.[^/]+\/.+\.txt)$/) ?? [];
  if (rest) renameSync(`out/${file}`, `out/${dir ?? ''}${rest.replaceAll('/', '.')}`);
}
for (const folder of entries.filter((p) => /(^|\/)__next\.[^/.]+$/.test(p))) rmSync(`out/${folder}`, { recursive: true });

// Next writes out/fr/about, while links point to /fr/a-propos: rename using the table in routing.ts.
const routing = readFileSync('src/i18n/routing.ts', 'utf8');
const rows = [...routing.matchAll(/'\/([a-z]+)': \{ fr: '\/([^']+)', ar: '\/([^']+)', en: '\/([^']+)' \}/g)];
if (!rows.length) throw new Error('No localised addresses found in src/i18n/routing.ts');
for (const [, folder, fr, ar, en] of rows) {
  for (const [locale, slug] of Object.entries({ fr, ar, en })) {
    if (slug !== folder) renameSync(`out/${locale}/${folder}`, `out/${locale}/${slug}`);
    if (!existsSync(`out/${locale}/${slug}/index.html`)) throw new Error(`Missing page ${locale}/${slug}`);
  }
}

// Entry page: saved language, then browser language, then French.
writeFileSync('out/index.html', `<!DOCTYPE html>
<html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>Clinique Ennasr Chlef | عيادة النصر الشلف</title>
<script>
var all = ['fr', 'ar', 'en'], saved = (document.cookie.match(/(?:^|; )NEXT_LOCALE=(\\w+)/) || [])[1];
var wanted = [saved].concat(navigator.languages || []).map(function (l) { return String(l).slice(0, 2).toLowerCase(); });
location.replace('${basePath}/' + (wanted.filter(function (l) { return all.indexOf(l) > -1; })[0] || 'fr') + '/');
</script>
<noscript><meta http-equiv="refresh" content="0; url=${basePath}/fr/"></noscript>
</head><body><p><a href="${basePath}/fr/">Français</a> <a href="${basePath}/ar/" lang="ar">العربية</a> <a href="${basePath}/en/" lang="en">English</a></p></body></html>
`);

// Unknown addresses: French page, or the visitor's language when the address starts with it.
const notFound = readFileSync('out/fr/404/index.html', 'utf8');
writeFileSync('out/404.html', notFound.replace('<head>', `<head><script>var m = location.pathname.slice(${basePath.length}).match(/^\\/(ar|en)\\//); if (m) location.replace('${basePath}/' + m[1] + '/404/');</script>`));
writeFileSync('out/.nojekyll', '');
console.log('Static site ready in out/');
