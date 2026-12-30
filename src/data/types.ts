import type { Locale } from '@/i18n/routing';

/** A string in every supported language. TypeScript rejects missing translations. */
export type L10n = Record<Locale, string>;
export type L10nList = Record<Locale, string[]>;
