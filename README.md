# Clinique Ennasr Chlef (عيادة النصر الشلف)

Multilingual website for Clinique Ennasr, a private clinic in Chlef, Algeria, open 24 hours a day. Ten pages plus one page per speciality, in French, Arabic (right to left) and English, with light and dark themes. The original brief is in [PROMPT.md](PROMPT.md); rules for contributors and AI sessions are in [CLAUDE.md](CLAUDE.md).

## Before going live

These items need an answer from the clinic. The site works without them and never shows invented data in their place.

| Missing item | What visitors see now | Where to add it |
| --- | --- | --- |
| Confirmation that 0558 42 42 42 is on WhatsApp | WhatsApp buttons open a chat with that number | `NEXT_PUBLIC_WHATSAPP_NUMBER` or `src/config/clinic.ts` |
| Doctors: names, photos, days, qualifications | Cards marked "Profile to be completed" | `src/data/team.ts` |
| Real photos of the clinic | Stock photos marked "Illustrative image" | `src/data/images.ts` |
| Partner organisations and logos | Slots marked "Partner logo to come" | `src/data/partners.ts` |
| Official certificates | A sentence saying none is displayed | `src/data/quality.ts` |
| Patient and doctor counts | Hidden | `src/data/stats.ts` |
| Google Maps listing link | Links search for the clinic by name and address | `googleMapsUrl` in `src/config/clinic.ts` |
| Domain name | No canonical or hreflang tags | `NEXT_PUBLIC_SITE_URL` |

Please also have the clinic check: the Latin spelling of the midwives' names (Nassira, Meriem, Sara were supplied in Arabic only), the medical texts, and that the phone numbers work from abroad as +213 558 42 42 42 and +213 20 65 31 31.

To launch before doctors and partners are ready, set `showPlaceholders` to `false` in `src/config/clinic.ts`. The placeholder cards are then replaced by a short message.

## Technology

| Tool | Why |
| --- | --- |
| Next.js 16 (App Router), React 19 | Every page is prerendered to static HTML: fast, and readable by search engines |
| TypeScript, strict | A missing translation or wrong link is a build error |
| Tailwind CSS 4 | Styling on top of the design tokens in `globals.css` |
| next-intl | Translations, localised URLs and saved language choice |
| Motion | Menu, gallery, filters and counters. Simple effects use CSS |
| Lucide | Icons. WhatsApp, Facebook, Instagram and the flags are drawn in `icons.tsx` |
| Playwright, axe | Automated checks |

There is no backend, database or form: visitors reach the clinic by phone, WhatsApp or email.

## Install and run

Requires Node.js 20.9 or later.

```bash
npm install
npm run dev        # http://localhost:3000
```

| Command | Purpose |
| --- | --- |
| `npm run dev` | Development server |
| `npm run build` | Production build |
| `npm run build:static` | Plain files in `out/` for hosts without Node.js. Needs `NEXT_PUBLIC_SITE_URL` |
| `npm start` | Serve the production build |
| `npm run typecheck` / `npm run lint` | Static checks |
| `npm run test:e2e` | Browser checks, with `npm start` running in another terminal. First time: `npx playwright install chromium` |
| `npm run assets` | Rebuild logo crops, icons and the sharing image |

**OneDrive:** the project sits in a synced folder. OneDrive can lock build files, and `npm run build` then stops with `EPERM: operation not permitted`. Delete the `.next` folder and build again, or pause syncing. Moving the project to a folder such as `C:\dev\ennasr` avoids this and makes installs and builds faster.

## Configuration

Copy `.env.example` to `.env.local`, or set the variables at your host. They are read at build time, so rebuild after a change.

- `NEXT_PUBLIC_SITE_URL`: public address without a trailing slash. Turns on canonical and hreflang tags and sets sitemap URLs.
- `NEXT_PUBLIC_WHATSAPP_NUMBER`: optional. Digits only with country code. Replaces the default number in `src/config/clinic.ts`.

## Deploy

**GitHub Pages (current):** every push to `main` builds and publishes https://merouarh.github.io/ennasr/ through `.github/workflows/pages.yml`. In the repository settings, Pages > Source must be "GitHub Actions". The workflow runs `npm run build:static`, which writes plain files to `out/`. In this mode photos are not resized for small screens and security headers are not sent. For a custom domain, change `NEXT_PUBLIC_SITE_URL` in the workflow.

**Vercel:** import the repository, add the variables above, deploy. No other setup is needed.

**Your own server:** run `npm ci && npm run build && npm start` behind a reverse proxy with HTTPS. For plain file hosting, use `npm run build:static` with `NEXT_PUBLIC_SITE_URL` set, and upload `out/`.

After launch, submit `/sitemap.xml` in Google Search Console and create or claim the clinic's Google Business Profile.

## Folder structure

```
logo_ennasr.jpg          Original logo. Never edit.
public/logo, images      Logo crop and photos
scripts/                 Asset builder, screenshots, browser checks
src/app/[locale]/        One folder per page, plus sitemap and robots in src/app
src/components/layout    Header, menus, footer, floating buttons
src/components/ui        Shared parts (crescent frame, page hero, photo, roster)
src/components/home      Homepage sections
src/components/pages     Interactive parts of the other pages
src/config/clinic.ts     Phones, address, social links, WhatsApp
src/data/                Specialities, equipment, team, gallery, partners, quality, stats
src/i18n/                Languages and localised URLs
src/messages/            Interface texts: fr.json, ar.json, en.json
```

## Update content

**Clinic information.** Edit `src/config/clinic.ts`. Phone numbers also appear in the `faq` and `meta.contact` texts of the three message files.

**Add a doctor.** In `src/data/team.ts`, replace the matching placeholder:

```ts
{
  id: 'dr-example',
  name: { fr: 'Dr …', ar: 'د. …', en: 'Dr …' },
  speciality: 'cardiology',
  days: ['sun', 'tue'],
  photo: 'drExample',            // optional, a key from src/data/images.ts
  bio: { fr: '…', ar: '…', en: '…' },                    // optional
  qualifications: { fr: ['…'], ar: ['…'], en: ['…'] },   // optional
},
```

Publish only what the doctor and the clinic have approved.

**Replace a photo.** Put the file (JPG, about 1800 px wide) in `public/images/clinic`, change the import in `src/data/images.ts`, update the three alt texts and set `stock` to `false`. The "Illustrative image" label disappears.

**Add a partner.** Put the logo in `public/images/partners` and add an entry to `src/data/partners.ts`.

**Texts and translations.** Interface texts are in `src/messages`; keep the same keys in all three files. Medical texts are in `src/data`, with the three languages side by side.

## Photo sources

All current photos are temporary, from [Unsplash](https://unsplash.com/license) (free for commercial use). Source identifiers are in `scripts/stock-manifest.json`. None shows the clinic or its staff.

## Maintenance

- Monthly: `npm outdated`, then update, build and run `npm run test:e2e`.
- After any change to texts or layout, check Arabic and a 360 px wide screen.
