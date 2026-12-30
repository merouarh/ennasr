/**
 * Regenerates derived assets:
 *   - logo crops and icons, from the untouched original logo_ennasr.jpg
 *   - temporary stock photos listed in scripts/stock-manifest.json (skips existing files)
 *   - the social sharing image
 * Run: npm run assets
 */
import fs from 'node:fs/promises';
import { existsSync } from 'node:fs';
import sharp from 'sharp';

const LOGO = 'logo_ennasr.jpg';
// Square around the mark. The original artwork is only cropped, never redrawn.
const CROP = { left: 231, top: 280, width: 820, height: 820 };
const disc = (s) => Buffer.from(`<svg width="${s}" height="${s}"><circle cx="${s / 2}" cy="${s / 2}" r="${s / 2}" fill="#fff"/></svg>`);
const mark = (s) => sharp(LOGO).extract(CROP).resize(s, s).ensureAlpha().composite([{ input: disc(s), blend: 'dest-in' }]).png().toBuffer();

async function logo() {
  await fs.mkdir('public/logo', { recursive: true });
  await fs.writeFile('public/logo/ennasr-mark.png', await mark(512));
  await fs.writeFile('src/app/icon.png', await mark(192));
  await sharp(await mark(180)).flatten({ background: '#ffffff' }).png().toFile('src/app/apple-icon.png');
  const png = await mark(48);
  const head = Buffer.alloc(22);
  head.writeUInt16LE(1, 2); head.writeUInt16LE(1, 4);
  head[6] = 48; head[7] = 48; head.writeUInt16LE(1, 10); head.writeUInt16LE(32, 12);
  head.writeUInt32LE(png.length, 14); head.writeUInt32LE(22, 18);
  await fs.writeFile('src/app/favicon.ico', Buffer.concat([head, png]));
}

async function stock() {
  await fs.mkdir('public/images/stock', { recursive: true });
  const list = JSON.parse(await fs.readFile('scripts/stock-manifest.json', 'utf8'));
  await Promise.all(list.map(async ({ file, photo, width = 1800, crop }) => {
    const out = `public/images/stock/${file}`;
    if (existsSync(out)) return;
    const res = await fetch(`https://images.unsplash.com/photo-${photo}?fm=jpg&q=90&w=${width}`);
    if (!res.ok) throw new Error(`${file}: HTTP ${res.status}`);
    let img = sharp(Buffer.from(await res.arrayBuffer()));
    if (crop) {
      const { width: w, height: h } = await img.metadata();
      img = img.extract({ left: Math.round(crop[0] * w), top: Math.round(crop[1] * h), width: Math.round(crop[2] * w), height: Math.round(crop[3] * h) });
    }
    await img.jpeg({ quality: 82, mozjpeg: true }).toFile(out);
  }));
}

async function og() {
  const arcs = `<svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="g"><stop offset="0" stop-color="#15143f" stop-opacity=".97"/><stop offset="1" stop-color="#2f2d82" stop-opacity=".72"/></linearGradient></defs>
  <rect width="1200" height="630" fill="url(#g)"/><g fill="#fff" font-family="Segoe UI, Arial, sans-serif"><text x="80" y="300" font-size="68" font-weight="700">Clinique Ennasr</text><text x="80" y="380" font-size="68" font-weight="700">Chlef</text><text x="80" y="450" font-size="32" fill="#a8e2de">24h/24, 7j/7</text></g></svg>`;
  await sharp('public/images/stock/hero.jpg').resize(1200, 630)
    .composite([{ input: Buffer.from(arcs) }, { input: await mark(400), left: 720, top: 115 }])
    .jpeg({ quality: 84 }).toFile('public/og.jpg');
}

await Promise.all([logo(), stock()]);
await og();
console.log('assets ready');
