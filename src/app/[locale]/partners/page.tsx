import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { PartnersCarousel } from '@/components/pages/partners-carousel';
import { CallButton } from '@/components/ui/actions';
import { CtaSection } from '@/components/ui/cta-section';
import { PageHero } from '@/components/ui/page-hero';
import { clinic, showPlaceholders } from '@/config/clinic';
import { partners } from '@/data/partners';
import type { Locale } from '@/i18n/routing';
import { pageMetadata } from '@/lib/seo';

export async function generateMetadata({ params }: PageProps<'/[locale]/partners'>): Promise<Metadata> {
  return pageMetadata((await params).locale as Locale, 'partners', '/partners');
}

export default async function Page({ params }: PageProps<'/[locale]/partners'>) {
  const locale = (await params).locale as Locale;
  setRequestLocale(locale);
  const t = await getTranslations('partners');
  const steps = t.raw('steps') as { title: string; text: string }[];
  const carousel = partners.length > 0 || showPlaceholders;
  return (
    <>
      <PageHero title={t('title')} intro={t('intro')} image="consultation"><CallButton /></PageHero>
      <section className="section overflow-hidden">
        <div className="shell"><h2 className="h-section">{t('listTitle')}</h2>{!partners.length && <p className="lead mt-4">{t(carousel ? 'pending' : 'pendingHidden')}</p>}</div>
        {carousel && <div className="mt-9"><PartnersCarousel /></div>}
      </section>
      <section className="bg-tint"><div className="shell section">
        <h2 className="h-section">{t('howTitle')}</h2>
        <ol className="mt-10 grid gap-9 md:grid-cols-3">{steps.map((s, i) => <li key={s.title} className="border-t-[3px] border-teal pt-6"><span aria-hidden className="font-latin-num text-5xl font-bold text-primary">{i + 1}</span><h3 className="mt-3 text-xl">{s.title}</h3><p className="mt-2 text-muted">{s.text}</p></li>)}</ol>
      </div></section>
      <section className="shell section flex flex-wrap items-center justify-between gap-8"><div className="max-w-2xl"><h2 className="h-section">{t('becomeTitle')}</h2><p className="lead mt-3">{t('becomeText')}</p></div><a href={`mailto:${clinic.email}`} className="btn btn-primary">{t('becomeCta')}</a></section>
      <CtaSection />
    </>
  );
}
