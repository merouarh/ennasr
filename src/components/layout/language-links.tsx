'use client';

import { useParams } from 'next/navigation';
import { useLocale } from 'next-intl';
import type { ComponentProps } from 'react';
import { Flag } from '@/components/ui/icons';
import { Link, usePathname } from '@/i18n/navigation';
import { locales, type Locale } from '@/i18n/routing';

export const languageNames: Record<Locale, string> = { ar: 'العربية', fr: 'Français', en: 'English' };

/** Links to the current page in each language. */
export function LanguageLinks({ className, onNavigate }: { className: string; onNavigate?: () => void }) {
  const locale = useLocale();
  const pathname = usePathname();
  const params = useParams<{ slug?: string }>();
  const href = (params.slug ? { pathname, params: { slug: params.slug } } : pathname) as ComponentProps<typeof Link>['href'];
  return locales.map((l) => (
    <li key={l}>
      <Link href={href} locale={l} lang={l} hrefLang={l} aria-current={l === locale ? 'true' : undefined} className={className} onClick={onNavigate} scroll={false}>
        <Flag locale={l} className="h-4 w-6 shrink-0 rounded-[3px] ring-1 ring-black/10" />{languageNames[l]}
      </Link>
    </li>
  ));
}
