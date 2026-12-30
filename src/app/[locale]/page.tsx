import type { Metadata } from 'next';
import { setRequestLocale } from 'next-intl/server';
import { AboutPreview } from '@/components/home/about-preview';
import { GalleryPreview } from '@/components/home/gallery-preview';
import { Hero } from '@/components/home/hero';
import { QuickInfo } from '@/components/home/quick-info';
import { SpecialitiesPreview } from '@/components/home/specialities-preview';
import { TeamPreview } from '@/components/home/team-preview';
import { TechnologyPreview } from '@/components/home/technology-preview';
import { WhyUs } from '@/components/home/why-us';
import { CtaSection } from '@/components/ui/cta-section';
import type { Locale } from '@/i18n/routing';
import { pageMetadata } from '@/lib/seo';

export async function generateMetadata({ params }: PageProps<'/[locale]'>): Promise<Metadata> {
  return pageMetadata((await params).locale as Locale, 'home', '/');
}

export default async function HomePage({ params }: PageProps<'/[locale]'>) {
  setRequestLocale((await params).locale as Locale);
  return (
    <>
      <Hero />
      <QuickInfo />
      <AboutPreview />
      <SpecialitiesPreview />
      <TeamPreview />
      <TechnologyPreview />
      <WhyUs />
      <GalleryPreview />
      <CtaSection />
    </>
  );
}
