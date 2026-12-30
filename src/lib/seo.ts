import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import { clinic } from '@/config/clinic';
import { getPathname } from '@/i18n/navigation';
import { locales, routing, type Locale, type StaticPathname } from '@/i18n/routing';

const fromVercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;
/** null until a deployment URL is known: canonical and hreflang tags are then omitted. */
export const configuredUrl =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, '') || (fromVercel ? `https://${fromVercel}` : null);
export const siteUrl = configuredUrl ?? 'http://localhost:3000';

export type AppHref = StaticPathname | { pathname: '/specialities/[slug]'; params: { slug: string } };
export type PageKey = 'home' | 'about' | 'specialities' | 'team' | 'technology' | 'partners' | 'quality' | 'gallery' | 'faq' | 'contact';

export const absoluteUrl = (href: AppHref, locale: Locale) => siteUrl + getPathname({ href, locale });

export function languageAlternates(href: AppHref): Record<string, string> {
  const entries = locales.map((l) => [l === 'en' ? 'en' : `${l}-DZ`, absoluteUrl(href, l)]);
  return Object.fromEntries([...entries, ['x-default', absoluteUrl(href, routing.defaultLocale)]]);
}

const ogLocale: Record<Locale, string> = { fr: 'fr_DZ', ar: 'ar_DZ', en: 'en_US' };

export function buildMetadata(o: { locale: Locale; href: AppHref; title: string; description: string; absoluteTitle?: boolean }): Metadata {
  const { locale, href, title, description, absoluteTitle } = o;
  const siteName = clinic.name[locale];
  const fullTitle = absoluteTitle ? title : `${title} | ${siteName}`;
  return {
    metadataBase: new URL(siteUrl),
    title: { absolute: fullTitle },
    description,
    alternates: configuredUrl ? { canonical: absoluteUrl(href, locale), languages: languageAlternates(href) } : undefined,
    openGraph: {
      type: 'website', siteName, title: fullTitle, description, locale: ogLocale[locale],
      alternateLocale: locales.filter((l) => l !== locale).map((l) => ogLocale[l]),
      url: configuredUrl ? absoluteUrl(href, locale) : undefined,
      images: [{ url: '/og.jpg', width: 1200, height: 630, alt: siteName }],
    },
    twitter: { card: 'summary_large_image', title: fullTitle, description, images: ['/og.jpg'] },
    formatDetection: { telephone: false },
  };
}

export async function pageMetadata(locale: Locale, page: PageKey, href: StaticPathname): Promise<Metadata> {
  const t = await getTranslations({ locale, namespace: 'meta' });
  return buildMetadata({ locale, href, title: t(`${page}.title`), description: t(`${page}.description`), absoluteTitle: page === 'home' });
}

export function clinicJsonLd(locale: Locale) {
  return {
    '@context': 'https://schema.org',
    '@type': 'MedicalClinic',
    '@id': `${siteUrl}/#clinic`,
    name: clinic.name[locale],
    alternateName: locale === 'ar' ? clinic.name.fr : clinic.name.ar,
    url: absoluteUrl('/', locale),
    logo: `${siteUrl}/logo/ennasr-mark.png`,
    image: `${siteUrl}/og.jpg`,
    telephone: clinic.phones.map((p) => p.tel),
    email: clinic.email,
    address: { '@type': 'PostalAddress', streetAddress: 'Hay Ennasr, Radar, Zone 11', addressLocality: 'Chlef', addressRegion: 'Chlef', addressCountry: 'DZ' },
    openingHoursSpecification: {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
      opens: '00:00', closes: '23:59',
    },
    medicalSpecialty: ['Obstetric', 'Gynecologic', 'Pediatric', 'Cardiovascular', 'Surgical', 'LaboratoryScience'],
    sameAs: [clinic.social.facebook, clinic.social.instagram],
  };
}
