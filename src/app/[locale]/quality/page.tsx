import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { FileBadge, HeartPulse, ShieldCheck, Sparkles, UsersRound } from 'lucide-react';
import { CtaSection } from '@/components/ui/cta-section';
import { PageHero } from '@/components/ui/page-hero';
import { certificates, commitments } from '@/data/quality';
import { Link } from '@/i18n/navigation';
import type { Locale } from '@/i18n/routing';
import { pageMetadata } from '@/lib/seo';

export async function generateMetadata({ params }: PageProps<'/[locale]/quality'>): Promise<Metadata> {
  return pageMetadata((await params).locale as Locale, 'quality', '/quality');
}

export default async function Page({ params }: PageProps<'/[locale]/quality'>) {
  const locale = (await params).locale as Locale;
  setRequestLocale(locale);
  const t = await getTranslations('quality');
  const nav = await getTranslations('nav');
  const icons = { medical: HeartPulse, safety: ShieldCheck, hygiene: Sparkles, staff: UsersRound };
  return (
    <>
      <PageHero title={t('title')} intro={t('intro')} image="gloves" />
      <section className="shell section">
        <h2 className="h-section">{t('commitmentsTitle')}</h2><p className="lead mt-3">{t('commitmentsText')}</p>
        <ul className="mt-10">
          {commitments.map((key) => {
            const Icon = icons[key];
            return (
              <li key={key} className="grid gap-x-10 gap-y-5 border-t border-line py-9 md:grid-cols-[4rem_1fr_1fr] lg:py-12">
                <span className="grid size-16 place-items-center rounded-full bg-accent-soft text-accent-ink"><Icon aria-hidden className="size-8" strokeWidth={1.6} /></span>
                <div><h3 className="text-2xl lg:text-3xl">{t(`items.${key}.title`)}</h3><p className="mt-2 text-lg text-muted">{t(`items.${key}.text`)}</p></div>
                <ul className="space-y-2.5 text-lg">{(t.raw(`items.${key}.points`) as string[]).map((p) => <li key={p} className="flex gap-3"><span aria-hidden className="mt-2.5 size-2 shrink-0 rounded-full bg-teal" />{p}</li>)}</ul>
              </li>
            );
          })}
        </ul>
      </section>
      <section className="bg-tint"><div className="shell section">
        <h2 className="h-section">{t('certTitle')}</h2>
        {certificates.length ? (
          <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{certificates.map((c) => <li key={c.title.fr} className="rounded-3xl border border-line bg-surface p-7"><FileBadge aria-hidden className="size-9 text-accent-ink" strokeWidth={1.5} /><h3 className="mt-4 text-xl">{c.documentUrl ? <a href={c.documentUrl} className="underline">{c.title[locale]}</a> : c.title[locale]}</h3><p className="mt-1 text-muted">{t('issuedBy', { issuer: c.issuer, year: String(c.year) })}</p></li>)}</ul>
        ) : <p className="lead mt-4">{t('certEmpty')}</p>}
        <p className="mt-6 max-w-2xl">{t('certAsk')}</p><Link href="/contact" className="btn btn-outline mt-6">{nav('contact')}</Link>
      </div></section>
      <CtaSection />
    </>
  );
}
