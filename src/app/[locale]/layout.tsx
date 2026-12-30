import type { Viewport } from 'next';
import { notFound } from 'next/navigation';
import { hasLocale, NextIntlClientProvider } from 'next-intl';
import { getMessages, getTranslations, setRequestLocale } from 'next-intl/server';
import { FloatingActions } from '@/components/layout/floating-actions';
import { Footer } from '@/components/layout/footer';
import { Header } from '@/components/layout/header';
import { Providers } from '@/components/layout/providers';
import { JsonLd } from '@/components/ui/json-ld';
import { isRtl, routing } from '@/i18n/routing';
import { fontVariables } from '@/lib/fonts';
import { clinicJsonLd } from '@/lib/seo';
import { themeScript } from '@/lib/theme-script';
import '../globals.css';

export const generateStaticParams = () => routing.locales.map((locale) => ({ locale }));
export const viewport: Viewport = { width: 'device-width', initialScale: 1, themeColor: '#15143f', viewportFit: 'cover' };

export default async function LocaleLayout({ children, params }: LayoutProps<'/[locale]'>) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);
  const t = await getTranslations('nav');
  // Only the namespaces used by client components are sent to the browser.
  const { nav, common, team, gallery, faq, contact, partners, technology } = await getMessages();

  return (
    <html lang={locale} dir={isRtl(locale) ? 'rtl' : 'ltr'} className={fontVariables} data-scroll-behavior="smooth" suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: themeScript }} /></head>
      <body>
        <NextIntlClientProvider messages={{ nav, common, team, gallery, faq, contact, partners, technology }}>
          <Providers>
            <a href="#content" className="fixed start-4 top-3 z-[60] -translate-y-24 rounded-full bg-white px-5 py-3 font-semibold text-indigo focus:translate-y-0">{t('skip')}</a>
            <Header />
            <main id="content" tabIndex={-1} className="outline-none">{children}</main>
            <Footer />
            <FloatingActions />
          </Providers>
        </NextIntlClientProvider>
        <JsonLd data={clinicJsonLd(locale)} />
      </body>
    </html>
  );
}
