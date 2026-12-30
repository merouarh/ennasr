import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import clsx from 'clsx';
import { CtaSection } from '@/components/ui/cta-section';
import { MedicalIcon } from '@/components/ui/icons';
import { PageHero } from '@/components/ui/page-hero';
import { Photo } from '@/components/ui/photo';
import { equipment } from '@/data/equipment';
import type { Locale } from '@/i18n/routing';
import { pageMetadata } from '@/lib/seo';

export async function generateMetadata({ params }: PageProps<'/[locale]/technology'>): Promise<Metadata> {
  return pageMetadata((await params).locale as Locale, 'technology', '/technology');
}

export default async function Page({ params }: PageProps<'/[locale]/technology'>) {
  const locale = (await params).locale as Locale;
  setRequestLocale(locale);
  const t = await getTranslations('technology');
  return (
    <>
      <PageHero title={t('title')} intro={t('intro')} image="ultrasound">
        <nav aria-label={t('choose')} className="contents">{equipment.map((e) => <a key={e.id} href={`#${e.id}`} className="btn btn-ghost min-h-11 px-5 py-2">{e.title[locale]}</a>)}</nav>
      </PageHero>
      <div className="shell section space-y-[clamp(4.5rem,10vw,9rem)]">
        {equipment.map((e, i) => (
          <section key={e.id} id={e.id} className="grid items-center gap-x-14 gap-y-8 md:grid-cols-2 lg:grid-cols-[1.25fr_1fr]">
            <div className={clsx('aspect-[4/3] md:aspect-[4/5] lg:aspect-[5/4]', i % 2 ? 'arc-end md:order-2' : 'arc')}><Photo image={e.image} sizes="(min-width: 1024px) 52vw, (min-width: 768px) 46vw, 92vw" reveal /></div>
            <div>
              <MedicalIcon name={e.icon} className="size-10 text-accent-ink" />
              <h2 className="h-section mt-4">{e.title[locale]}</h2>
              <p className="lead mt-3">{e.description[locale]}</p>
              <dl className="mt-7 space-y-5">
                <div className="border-t border-line pt-5"><dt className="font-display text-lg font-bold">{t('purpose')}</dt><dd className="mt-1 text-muted">{e.purpose[locale]}</dd></div>
                <div className="border-t border-line pt-5"><dt className="font-display text-lg font-bold">{t('patient')}</dt><dd className="mt-1 text-muted">{e.patient[locale]}</dd></div>
              </dl>
            </div>
          </section>
        ))}
      </div>
      <CtaSection />
    </>
  );
}
