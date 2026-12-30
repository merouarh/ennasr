import { useTranslations } from 'next-intl';
import { Photo } from '@/components/ui/photo';
import { Link } from '@/i18n/navigation';

export function AboutPreview() {
  const t = useTranslations('home.about');
  return (
    <section className="shell section grid items-center gap-x-16 gap-y-12 md:grid-cols-2 lg:grid-cols-[1.05fr_1fr]">
      <div className="relative pb-16 pe-12 lg:pe-20">
        <div className="arc aspect-[4/5]"><Photo image="consultation" sizes="(min-width: 768px) 45vw, 90vw" reveal className="object-[35%_50%]" label={false} /></div>
        <div className="absolute end-0 bottom-0 aspect-square w-[46%] overflow-hidden rounded-full border-[10px] border-bg"><Photo image="newbornFeet" sizes="24vw" label={false} /></div>
      </div>
      <div>
        <h2 className="h-section">{t('title')}</h2>
        <p className="lead mt-5">{t('text')}</p>
        <dl className="mt-8 space-y-6 border-s-[3px] border-teal ps-6">
          <div><dt className="font-display text-xl font-bold">{t('missionTitle')}</dt><dd className="mt-1 text-muted">{t('missionText')}</dd></div>
          <div><dt className="font-display text-xl font-bold">{t('philosophyTitle')}</dt><dd className="mt-1 text-muted">{t('philosophyText')}</dd></div>
        </dl>
        <Link href="/about" className="btn btn-primary mt-9">{t('link')}</Link>
      </div>
    </section>
  );
}
