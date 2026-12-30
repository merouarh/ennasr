import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { DoctorsDirectory } from '@/components/pages/doctors-directory';
import { CtaSection } from '@/components/ui/cta-section';
import { PageHero } from '@/components/ui/page-hero';
import { WeekRoster } from '@/components/ui/week-roster';
import type { Locale } from '@/i18n/routing';
import { pageMetadata } from '@/lib/seo';

export async function generateMetadata({ params }: PageProps<'/[locale]/team'>): Promise<Metadata> {
  return pageMetadata((await params).locale as Locale, 'team', '/team');
}

export default async function Page({ params }: PageProps<'/[locale]/team'>) {
  const locale = (await params).locale as Locale;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: 'team' });
  return (
    <>
      <PageHero title={t('title')} intro={t('intro')} image="whiteCoat" />
      <section className="shell section"><h2 className="h-section mb-7">{t('doctorsTitle')}</h2><DoctorsDirectory /></section>
      <section className="bg-tint"><div className="shell section"><h2 className="h-section">{t('midwivesTitle')}</h2><p className="lead mt-3 mb-9">{t('midwivesText')}</p><WeekRoster /></div></section>
      <CtaSection />
    </>
  );
}
