import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { MedicalIcon } from '@/components/ui/icons';
import { CtaSection } from '@/components/ui/cta-section';
import { PageHero } from '@/components/ui/page-hero';
import { Photo } from '@/components/ui/photo';
import { specialitiesIn, specialityGroups } from '@/data/specialities';
import { Link } from '@/i18n/navigation';
import type { Locale } from '@/i18n/routing';
import { pageMetadata } from '@/lib/seo';

export async function generateMetadata({ params }: PageProps<'/[locale]/specialities'>): Promise<Metadata> {
  return pageMetadata((await params).locale as Locale, 'specialities', '/specialities');
}

export default async function Page({ params }: PageProps<'/[locale]/specialities'>) {
  const locale = (await params).locale as Locale;
  setRequestLocale(locale);
  const t = await getTranslations('specialities');
  return (
    <>
      <PageHero title={t('title')} intro={t('intro')} image="stethoscope">
        <nav aria-label={t('jump')} className="contents">
          {specialityGroups.map((g) => <a key={g} href={`#${g}`} className="btn btn-ghost min-h-11 px-5 py-2">{t(`groups.${g}.title`)}</a>)}
        </nav>
      </PageHero>
      {specialityGroups.map((g, i) => {
        const items = specialitiesIn(g);
        return (
          <section key={g} id={g} className={i % 2 ? 'bg-tint' : undefined}>
            <div className="shell section grid gap-x-14 gap-y-10 lg:grid-cols-[minmax(0,0.42fr)_1fr]">
              <div className="lg:sticky lg:top-32 lg:self-start"><h2 className="h-section">{t(`groups.${g}.title`)}</h2><p className="lead mt-3">{t(`groups.${g}.text`)}</p></div>
              <ul className={`grid gap-5 sm:grid-cols-2 ${items.length === 1 ? 'sm:grid-cols-1' : ''}`}>
                {items.map((s, n) => {
                  const wide = items.length % 2 === 1 && n === 0;
                  return (
                    <li key={s.slug} className={wide ? 'sm:col-span-full' : undefined}>
                      <Link href={{ pathname: '/specialities/[slug]', params: { slug: s.slug } }} className={`group flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-surface transition-shadow hover:shadow-lift ${wide ? 'md:flex-row md:rounded-ss-[6rem]' : ''}`}>
                        <div className={`relative overflow-hidden ${wide ? 'aspect-[16/9] md:aspect-auto md:min-h-72 md:w-1/2' : 'aspect-[16/10]'}`}><div className="absolute inset-0 transition-transform duration-700 ease-out group-hover:scale-105"><Photo image={s.image} sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 92vw" /></div></div>
                        <div className={`flex-1 p-6 ${wide ? 'md:self-center lg:p-9' : ''}`}>
                          <MedicalIcon name={s.icon} className="size-8 text-accent-ink" />
                          <h3 className={`mt-3 ${wide ? 'text-2xl lg:text-3xl' : 'text-xl'}`}><span className="underline decoration-transparent decoration-2 underline-offset-8 transition-colors group-hover:decoration-teal">{s.title[locale]}</span></h3>
                          <p className="mt-2 text-muted">{s.short[locale]}</p>
                        </div>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          </section>
        );
      })}
      <CtaSection />
    </>
  );
}
