# Clinique Ennasr Chlef: working instructions

Website of a real clinic. Full brief: PROMPT.md. Setup and content guide: README.md.

## Hard rules

1. Never invent clinic facts: doctors, qualifications, statistics, partners, certificates, prices, equipment models, history, opening claims beyond 24/7. If data is missing, leave it `null` or use the existing labelled placeholders, and list it in the README table "Before going live".
2. WhatsApp uses the clinic's mobile number (0558 42 42 42) at the owner's request. Do not switch it to another number without confirmation.
3. Never modify, redraw, recolour or delete `logo_ennasr.jpg`. The site uses a crop on its original white ground, inside a white disc, in both themes.
4. Stock photos keep `stock: true`, which prints the "Illustrative image" label. Never present them as the clinic or its team. If a photo is used with `label={false}`, the footer note must still cover it.
5. Medical text is general, cautious and tells people to call in an emergency. `covers` lists describe a field, not guaranteed services.
6. No appointment button or request form: the owner had them removed. Contact is by phone, WhatsApp and email.

## Architecture

- Next.js 16 App Router, static for every locale. Request interception lives in `src/proxy.ts` (not middleware.ts). Next 16 differs from older versions: read `node_modules/next/dist/docs` before using an API.
- Two builds: `npm run build` (Node server) and `npm run build:static` (GitHub Pages, no proxy, served from `/ennasr`). Never hard-code root paths such as `/logo/x.png` in components: import images, use `Link`. `scripts/build-static.mjs` reads the address table in `routing.ts`, so keep its one-line-per-page format.
- Server Components by default. Add `'use client'` only for interaction. Client components can read only the message namespaces passed in `src/app/[locale]/layout.tsx`.
- Facts in `src/config/clinic.ts`, structured content in `src/data`, interface texts in `src/messages`. No hard-coded copy in components.
- Links: use `Link` from `@/i18n/navigation` with internal route names. New routes go in `src/i18n/routing.ts`, `nav-items.ts`, `sitemap.ts`, `meta` in the three message files, and `slugs` in `scripts/qa.mjs`.

## Design system

- Tokens are CSS variables at the top of `src/app/globals.css`. Use token classes (`bg-surface`, `text-muted`, `bg-primary`), not raw colours. Brand: indigo #2F2D82, teal #4ABBB5, violet #6564A2. Teal fails contrast as text on white: use `text-accent-ink`.
- Dark theme has its own values under `[data-theme='dark']`. Primary becomes teal with navy text.
- Signature: the two crescents of the logo (`CrescentFrame`, `Crescents`) and the single large rounded corner (`.arc`, `.arc-end`). Keep them for key images; do not add other ornament.
- Dark sections take `night-bg on-night`, which also sets focus colours.
- Type: Red Hat Display and Red Hat Text for Latin, Cairo for Arabic. Sizes: `h-hero`, `h-page`, `h-section`, `lead`. No all-caps labels above headings, no arrows appended to links.
- Motion is sparing. Animate transform and opacity on HTML elements or whole `<svg>` nodes, not on inner SVG groups in a loop (they repaint every frame). Respect reduced motion. Never hide content behind an entrance animation.

## Languages

- French, Arabic, English must stay complete. French uses a narrow no-break space before ? ! ; and a no-break space before a colon.
- Use logical classes (`ms-`, `pe-`, `start-`, `text-start`). Wrap phone numbers in `num`. Mirror directional icons with `flip-rtl`.
- Arabic is written for readers in Algeria, not translated word for word.

## Responsive, accessibility, SEO

- Must hold from 320 to 2560 px with no horizontal scroll. Touch targets 44 px for main controls.
- WCAG 2.2 AA: one h1, no skipped heading levels, visible focus, dialogs use `useModal`, popovers use `useDismiss`.
- Each page needs a unique title and description through `pageMetadata` or `buildMetadata`. Structured data must match visible facts.

## Before finishing any change

```bash
npm run typecheck && npm run lint && npm run build
npm start                          # in another terminal
node scripts/qa.mjs layout         # also: axe, links, flows
node scripts/shots.mjs "name:/ar:390:dark:full"   # writes .qa/name.jpg, then look at it
```

Run at most two QA groups at once; more overloads a laptop and causes false timeouts. `EXPECT_SEO=1` checks canonical and hreflang, and needs a build with `NEXT_PUBLIC_SITE_URL` set. Report only what was actually tested.
