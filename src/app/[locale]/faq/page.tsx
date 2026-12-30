import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { FaqList } from '@/components/pages/faq-list';
import { CallButton, WhatsAppButton } from '@/components/ui/actions';
import { JsonLd } from '@/components/ui/json-ld';
import { PageHero } from '@/components/ui/page-hero';
import { CtaSection } from '@/components/ui/cta-section';
import type { Locale } from '@/i18n/routing';
import { pageMetadata } from '@/lib/seo';

export async function generateMetadata({ params }: PageProps<'/[locale]/faq'>): Promise<Metadata> {
  return pageMetadata((await params).locale as Locale, 'faq', '/faq');
}

export default async function Page({ params }: PageProps<'/[locale]/faq'>) {
  const locale = (await params).locale as Locale;
  setRequestLocale(locale);
  const t = await getTranslations('faq');
  const items = t.raw('items') as { q: string; a: string }[];
  return (
    <>
      <PageHero title={t('title')} intro={t('intro')} image="reception" />
      <div className="shell section grid gap-x-16 gap-y-12 lg:grid-cols-[1fr_22rem]">
        <FaqList items={items} />
        <aside className="self-start rounded-3xl bg-accent-soft p-7 lg:sticky lg:top-32"><h2 className="text-2xl">{t('moreTitle')}</h2><p className="mt-2">{t('moreText')}</p><div className="mt-5 flex flex-col gap-3 sm:flex-row lg:flex-col"><CallButton className="btn-primary" /><WhatsAppButton className="btn-outline" /></div></aside>
      </div>
      <CtaSection />
      <JsonLd data={{ '@context': 'https://schema.org', '@type': 'FAQPage', inLanguage: locale, mainEntity: items.map((i) => ({ '@type': 'Question', name: i.q, acceptedAnswer: { '@type': 'Answer', text: i.a } })) }} />
    </>
  );
}
