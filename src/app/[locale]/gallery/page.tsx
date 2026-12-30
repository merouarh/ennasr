import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { GalleryBrowser } from '@/components/pages/gallery-browser';
import { CtaSection } from '@/components/ui/cta-section';
import { PageHero } from '@/components/ui/page-hero';
import { gallery } from '@/data/gallery';
import { images } from '@/data/images';
import type { Locale } from '@/i18n/routing';
import { pageMetadata } from '@/lib/seo';

export async function generateMetadata({ params }: PageProps<'/[locale]/gallery'>): Promise<Metadata> {
  return pageMetadata((await params).locale as Locale, 'gallery', '/gallery');
}

export default async function Page({ params }: PageProps<'/[locale]/gallery'>) {
  const locale = (await params).locale as Locale;
  setRequestLocale(locale);
  const t = await getTranslations('gallery');
  return (
    <>
      <PageHero title={t('title')} intro={t('intro')} image="room" />
      <section className="shell section">
        {gallery.some((g) => images[g.image].stock) && <p className="mb-8 max-w-3xl border-s-[3px] border-teal ps-5 text-muted">{t('notice')}</p>}
        <GalleryBrowser />
      </section>
      <CtaSection />
    </>
  );
}
