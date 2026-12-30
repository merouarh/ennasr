import { defineRouting } from 'next-intl/routing';

export const locales = ['fr', 'ar', 'en'] as const;
export type Locale = (typeof locales)[number];

/** Arabic uses short Latin slugs so links stay readable when shared by message. */
export const routing = defineRouting({
  locales,
  defaultLocale: 'fr',
  localePrefix: 'always',
  localeCookie: { maxAge: 60 * 60 * 24 * 365 },
  // hreflang is emitted once, by src/lib/seo.ts and app/sitemap.ts.
  alternateLinks: false,
  pathnames: {
    '/': '/',
    '/about': { fr: '/a-propos', ar: '/about', en: '/about' },
    '/specialities': { fr: '/specialites', ar: '/specialities', en: '/specialities' },
    '/specialities/[slug]': {
      fr: '/specialites/[slug]',
      ar: '/specialities/[slug]',
      en: '/specialities/[slug]',
    },
    '/team': { fr: '/equipe-medicale', ar: '/medical-team', en: '/medical-team' },
    '/technology': { fr: '/equipements', ar: '/equipment', en: '/equipment' },
    '/partners': { fr: '/accords-partenaires', ar: '/partners', en: '/partners' },
    '/quality': { fr: '/qualite', ar: '/quality', en: '/quality' },
    '/gallery': { fr: '/galerie', ar: '/gallery', en: '/gallery' },
    '/faq': '/faq',
    '/contact': '/contact',
  },
});

export type AppPathname = keyof typeof routing.pathnames;
export type StaticPathname = Exclude<AppPathname, '/specialities/[slug]'>;

export const isRtl = (locale: string) => locale === 'ar';
