import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { CallButton, WhatsAppButton } from '@/components/ui/actions';
import { CtaSection } from '@/components/ui/cta-section';
import { MedicalIcon } from '@/components/ui/icons';
import { JsonLd } from '@/components/ui/json-ld';
import { PageHero } from '@/components/ui/page-hero';
import { clinic } from '@/config/clinic';
import { getSpeciality, specialities, specialitiesIn } from '@/data/specialities';
import { Link } from '@/i18n/navigation';
import type { Locale } from '@/i18n/routing';
import { absoluteUrl, buildMetadata } from '@/lib/seo';

type Props = PageProps<'/[locale]/specialities/[slug]'>;

export const dynamicParams = false;
export const generateStaticParams = () => specialities.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale: l, slug } = await params;
  const locale = l as Locale;
  const s = getSpeciality(slug);
  if (!s) return {};
  return buildMetadata({ locale, href: { pathname: '/specialities/[slug]', params: { slug } }, title: s.title[locale], description: `${s.short[locale]} ${clinic.name[locale]}. ${clinic.address[locale]}.` });
}

export default async function Page({ params }: Props) {
  const { locale: l, slug } = await params;
  const locale = l as Locale;
  setRequestLocale(locale);
  const s = getSpeciality(slug);
  if (!s) notFound();
  const t = await getTranslations('specialities');
  const nav = await getTranslations('nav');
  const related = specialitiesIn(s.group).filter((r) => r.slug !== s.slug);
  const others = related.length ? related : specialities.filter((r) => r.slug !== s.slug).slice(0, 4);
  return (
    <>
      <PageHero title={s.title[locale]} intro={s.short[locale]} image={s.image} parent={{ href: '/specialities', label: nav('specialities') }}><CallButton /><WhatsAppButton /></PageHero>
      <div className="shell section grid gap-x-16 gap-y-12 lg:grid-cols-[1fr_22rem]">
        <div className="space-y-14">
          <p className="max-w-3xl text-xl leading-relaxed lg:text-2xl">{s.description[locale]}</p>
          <section>
            <h2 className="h-section">{t('covers')}</h2>
            <ul className="mt-7 grid gap-x-10 sm:grid-cols-2">{s.covers[locale].map((c) => <li key={c} className="flex items-center gap-4 border-t border-line py-4 text-lg font-medium"><span className="grid size-10 shrink-0 place-items-center rounded-full bg-accent-soft text-accent-ink"><MedicalIcon name={s.icon} className="size-5" /></span>{c}</li>)}</ul>
            <p className="mt-5 max-w-2xl text-muted">{t('coversNote')}</p>
          </section>
          <section className="arc-end bg-tint p-7 pb-14 lg:p-10 lg:pb-16">
            <h2 className="h-section">{t('prepare')}</h2>
            <ul className="mt-6 space-y-4 text-lg">{s.prepare[locale].map((p) => <li key={p} className="flex gap-4"><span aria-hidden className="mt-2.5 size-2.5 shrink-0 rounded-full bg-teal" />{p}</li>)}</ul>
          </section>
          <p className="max-w-3xl text-muted">{t('disclaimer')}</p>
        </div>
        <aside className="grid content-start gap-10 md:grid-cols-2 lg:sticky lg:top-32 lg:grid-cols-1 lg:self-start">
          <div className="rounded-3xl bg-accent-soft p-7">
            <h2 className="text-2xl">{t('askTitle')}</h2><p className="mt-2">{t('askText')}</p>
            <div className="mt-5 flex flex-col gap-3"><CallButton className="btn-primary" /><WhatsAppButton className="btn-outline" /></div>
          </div>
          <nav aria-label={related.length ? t('related') : t('all')}>
            <h2 className="text-xl">{related.length ? t('related') : t('all')}</h2>
            <ul className="mt-3">
              {others.map((r) => <li key={r.slug}><Link href={{ pathname: '/specialities/[slug]', params: { slug: r.slug } }} className="flex min-h-12 items-center gap-3 border-b border-line py-2 font-medium hover:text-primary"><MedicalIcon name={r.icon} className="size-5 text-accent-ink" />{r.title[locale]}</Link></li>)}
            </ul>
            <Link href="/specialities" className="text-link mt-3">{t('all')}</Link>
          </nav>
        </aside>
      </div>
      <CtaSection />
      <JsonLd data={{ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
        { '@type': 'ListItem', position: 1, name: nav('home'), item: absoluteUrl('/', locale) },
        { '@type': 'ListItem', position: 2, name: t('title'), item: absoluteUrl('/specialities', locale) },
        { '@type': 'ListItem', position: 3, name: s.title[locale] },
      ] }} />
    </>
  );
}
