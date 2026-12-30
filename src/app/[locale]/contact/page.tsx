import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { Mail, Phone } from 'lucide-react';
import { MapPanel } from '@/components/pages/map-panel';
import { CallButton, WhatsAppButton } from '@/components/ui/actions';
import { PageHero } from '@/components/ui/page-hero';
import { SocialLinks } from '@/components/ui/social-links';
import { clinic, mapLinks } from '@/config/clinic';
import type { Locale } from '@/i18n/routing';
import { pageMetadata } from '@/lib/seo';

export async function generateMetadata({ params }: PageProps<'/[locale]/contact'>): Promise<Metadata> {
  return pageMetadata((await params).locale as Locale, 'contact', '/contact');
}

export default async function Page({ params }: PageProps<'/[locale]/contact'>) {
  const locale = (await params).locale as Locale;
  setRequestLocale(locale);
  const t = await getTranslations('contact');
  const c = await getTranslations('common');
  return (
    <>
      <PageHero title={t('title')} intro={t('intro')} image="reception"><CallButton /><WhatsAppButton /></PageHero>
      <div className="shell section grid gap-x-16 gap-y-12 md:grid-cols-2">
        <section>
          <h2 className="flex items-center gap-3 text-2xl"><Phone aria-hidden className="size-6 text-accent-ink" />{t('phoneTitle')}</h2>
          <ul className="mt-3 space-y-1">{clinic.phones.map((p) => <li key={p.tel}><a href={`tel:${p.tel}`} aria-label={c('callNumber', { number: p.display })} className="font-latin-num num inline-block py-1 text-3xl font-bold text-primary underline-offset-8 hover:underline lg:text-4xl">{p.display}</a></li>)}</ul>
          <p className="mt-2 text-muted">{c('hoursValue')}</p>
        </section>
        {clinic.whatsapp && <section><h2 className="text-2xl">{t('whatsappTitle')}</h2><p className="mt-2 mb-4 text-muted">{t('whatsappText')}</p><WhatsAppButton className="btn-primary" /></section>}
        <section><h2 className="flex items-center gap-3 text-2xl"><Mail aria-hidden className="size-6 text-accent-ink" />{t('emailTitle')}</h2><p className="mt-2 text-muted">{t('emailText')}</p><a href={`mailto:${clinic.email}`} dir="ltr" className="text-link break-all">{clinic.email}</a></section>
        <section><h2 className="text-2xl">{t('followTitle')}</h2><SocialLinks tone="light" className="mt-4" /></section>
        <section className="flex flex-wrap items-center justify-between gap-5 rounded-3xl bg-accent-soft p-7 md:col-span-full lg:p-9"><div><h2 className="text-2xl">{t('emergencyTitle')}</h2><p className="mt-2">{t('emergencyText')}</p></div><CallButton className="btn-primary" /></section>
      </div>
      <section className="bg-tint"><div className="shell section grid items-center gap-x-14 gap-y-8 md:grid-cols-[0.7fr_1fr]">
        <div>
          <h2 className="h-section">{t('locationTitle')}</h2>
          <address className="mt-4 text-xl not-italic">{clinic.name[locale]}<br />{clinic.address[locale]}</address>
          <div className="mt-7 flex flex-wrap gap-3">
            <a href={mapLinks.directions} target="_blank" rel="noopener noreferrer" className="btn btn-primary">{c('directions')}<span className="sr-only">{c('newTab')}</span></a>
            <a href={mapLinks.view} target="_blank" rel="noopener noreferrer" className="btn btn-outline">{t('openMaps')}<span className="sr-only">{c('newTab')}</span></a>
          </div>
        </div>
        <div className="arc h-[26rem]"><MapPanel address={clinic.address[locale]} /></div>
      </div></section>
    </>
  );
}
