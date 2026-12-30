import type { MetadataRoute } from 'next';
import { specialities } from '@/data/specialities';
import { locales, type StaticPathname } from '@/i18n/routing';
import { absoluteUrl, languageAlternates, type AppHref } from '@/lib/seo';

const pages: StaticPathname[] = ['/', '/about', '/specialities', '/team', '/technology', '/partners', '/quality', '/gallery', '/faq', '/contact'];

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const hrefs: AppHref[] = [...pages, ...specialities.map((s) => ({ pathname: '/specialities/[slug]' as const, params: { slug: s.slug } }))];
  return hrefs.flatMap((href) => locales.map((locale) => ({ url: absoluteUrl(href, locale), alternates: { languages: languageAlternates(href) } })));
}
