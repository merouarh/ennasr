import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { Ear, HeartHandshake, Shield, Target } from 'lucide-react';
import { CallButton } from '@/components/ui/actions';
import { CtaSection } from '@/components/ui/cta-section';
import { PageHero } from '@/components/ui/page-hero';
import { Photo } from '@/components/ui/photo';
import { Link } from '@/i18n/navigation';
import type { Locale } from '@/i18n/routing';
import { pageMetadata } from '@/lib/seo';

export async function generateMetadata({ params }: PageProps<'/[locale]/about'>): Promise<Metadata> {
  return pageMetadata((await params).locale as Locale, 'about', '/about');
}

export default async function Page({ params }: PageProps<'/[locale]/about'>) {
  const locale = (await params).locale as Locale;
  setRequestLocale(locale);
  const t = await getTranslations('about');
  const points = t.raw('patientPoints') as string[];
  const values = [{ key: 'respect', Icon: Shield }, { key: 'listening', Icon: Ear }, { key: 'rigour', Icon: Target }, { key: 'solidarity', Icon: HeartHandshake }] as const;
  return (
    <>
      <PageHero title={t('title')} intro={t('intro')} image="careHands" />
      <section className="shell section grid items-center gap-x-16 gap-y-10 md:grid-cols-[1fr_0.85fr]">
        <div>
          <h2 className="h-section">{t('storyTitle')}</h2>
          <p className="lead mt-6">{t('story1')}</p>
          <p className="lead mt-4">{t('story2')}</p>
        </div>
        <div className="arc aspect-[4/5]"><Photo image="newborn" sizes="(min-width: 768px) 42vw, 92vw" reveal className="object-[70%_50%]" /></div>
      </section>
      <section className="shell grid gap-4 md:grid-cols-2 lg:gap-6">
        <div className="on-night night-bg arc p-8 pt-20 text-white lg:p-12 lg:pt-28"><h2 className="h-section">{t('missionTitle')}</h2><p className="mt-4 text-xl text-white/90">{t('missionText')}</p></div>
        <div className="arc-end bg-accent-soft p-8 pb-20 lg:p-12 lg:pb-28"><h2 className="h-section">{t('visionTitle')}</h2><p className="mt-4 text-xl">{t('visionText')}</p></div>
      </section>
      <section className="shell section">
        <h2 className="h-section">{t('valuesTitle')}</h2>
        <ul className="mt-10 grid gap-x-10 gap-y-9 sm:grid-cols-2 lg:grid-cols-4">
          {values.map(({ key, Icon }) => (
            <li key={key} className="border-t-[3px] border-teal pt-6"><Icon aria-hidden className="size-8 text-accent-ink" strokeWidth={1.6} /><h3 className="mt-4 text-xl">{t(`values.${key}.title`)}</h3><p className="mt-2 text-muted">{t(`values.${key}.text`)}</p></li>
          ))}
        </ul>
      </section>
      <section className="bg-tint">
        <div className="shell section grid items-center gap-x-16 gap-y-12 lg:grid-cols-2">
          <div className="arc-end aspect-[3/2] lg:aspect-[5/6]"><Photo image="consultation" sizes="(min-width: 1024px) 45vw, 92vw" reveal /></div>
          <div className="grid gap-x-10 gap-y-12 md:grid-cols-2 lg:grid-cols-1">
            <div>
              <h2 className="h-section">{t('patientTitle')}</h2><p className="lead mt-4">{t('patientText')}</p>
              <ul className="mt-5 space-y-2.5">{points.map((p) => <li key={p} className="flex gap-3 font-medium"><span aria-hidden className="mt-2.5 size-2 shrink-0 rounded-full bg-teal" />{p}</li>)}</ul>
            </div>
            <div><h2 className="h-section">{t('excellenceTitle')}</h2><p className="lead mt-4">{t('excellenceText')}</p></div>
          </div>
        </div>
      </section>
      <section className="shell section grid gap-x-14 gap-y-14 md:grid-cols-2">
        <div>
          <div className="aspect-[3/2] overflow-hidden rounded-3xl"><Photo image="operatingRoom" sizes="(min-width: 768px) 45vw, 92vw" /></div>
          <h2 className="mt-7 text-2xl lg:text-3xl">{t('infraTitle')}</h2><p className="mt-3 text-muted">{t('infraText')}</p><Link href="/technology" className="text-link mt-2">{t('infraLink')}</Link>
        </div>
        <div className="md:mt-24">
          <div className="aspect-[3/2] overflow-hidden rounded-3xl"><Photo image="whiteCoat" sizes="(min-width: 768px) 45vw, 92vw" /></div>
          <h2 className="mt-7 text-2xl lg:text-3xl">{t('teamTitle')}</h2><p className="mt-3 text-muted">{t('teamText')}</p><Link href="/team" className="text-link mt-2">{t('teamLink')}</Link>
        </div>
      </section>
      <section className="shell pb-[clamp(4rem,9vw,8rem)]">
        <div className="flex flex-wrap items-center justify-between gap-8 rounded-[2rem] bg-accent-soft p-8 lg:p-12"><div className="max-w-2xl"><h2 className="h-section">{t('availabilityTitle')}</h2><p className="mt-3 text-lg">{t('availabilityText')}</p></div><CallButton className="btn-primary" /></div>
      </section>
      <CtaSection />
    </>
  );
}
