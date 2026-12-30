import Image from 'next/image';
import { useLocale, useTranslations } from 'next-intl';
import { CallButton, WhatsAppButton } from '@/components/ui/actions';
import { CrescentFrame } from '@/components/ui/crescent-frame';
import { images } from '@/data/images';

/** A tinted clinic interior sets the scene; the crescents of the logo hold the human moment. */
export function Hero() {
  const t = useTranslations();
  const locale = useLocale();
  const { src, alt } = images.hero;
  return (
    <section className="on-night relative isolate overflow-hidden bg-navy text-white">
      <Image src={images.operatingRoom.src} alt="" fill sizes="100vw" quality={60} preload loading="eager" placeholder="blur" className="-z-20 object-cover rtl:-scale-x-100" />
      <div aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(100deg,rgb(21_20_63/0.96)_15%,rgb(47_45_130/0.84)_55%,rgb(47_45_130/0.55))] rtl:bg-[linear-gradient(260deg,rgb(21_20_63/0.96)_15%,rgb(47_45_130/0.84)_55%,rgb(47_45_130/0.55))]" />
      <svg aria-hidden viewBox="0 0 1600 200" preserveAspectRatio="none" className="absolute inset-x-0 bottom-22 -z-10 h-24 w-full opacity-60 max-md:hidden rtl:-scale-x-100">
        <path className="pulse-line" pathLength={1} fill="none" stroke="#4abbb5" strokeWidth="2.5" vectorEffect="non-scaling-stroke" d="M0 120H420l22-34 26 34h40l18 22 34-124 36 158 22-56h48l28-28 28 28H1600" />
      </svg>
      <div className="shell grid items-center gap-x-8 pt-24 pb-32 md:min-h-[min(100svh,58rem)] md:grid-cols-[1.12fr_1fr] md:pt-28 md:pb-36">
        <div className="relative z-10 max-md:order-2 max-md:mt-3">
          <h1 className="h-hero">{t('home.heroTitle')}</h1>
          <p className="mt-5 max-w-xl text-lg text-white/90 lg:mt-7 lg:text-xl">{t('home.heroText')}</p>
          <div className="mt-7 flex flex-wrap gap-3 max-xs:flex-col lg:mt-9"><CallButton /><WhatsAppButton /></div>
        </div>
        <div className="relative mx-auto w-[min(78vw,21rem)] md:w-full md:max-w-[38rem] md:translate-x-[4%] md:rtl:-translate-x-[4%]">
          <CrescentFrame onNight sway>
            <Image src={src} alt={alt[locale]} fill sizes="(min-width: 768px) 42vw, 60vw" loading="eager" placeholder="blur" className="object-cover object-[78%_50%] rtl:-scale-x-100" />
          </CrescentFrame>
          <p className="absolute start-0 bottom-[10%] flex items-center gap-2.5 rounded-full bg-white px-4 py-2.5 font-semibold text-navy shadow-lift md:px-5 md:py-3">
            <span aria-hidden className="relative flex size-3"><span className="absolute inset-0 animate-ping rounded-full bg-teal" /><span className="relative size-3 rounded-full bg-[#1f8f89]" /></span>
            {t('common.emergency')}
          </p>
        </div>
      </div>
    </section>
  );
}
