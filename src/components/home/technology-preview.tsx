import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';
import { TechnologyShowcase } from './technology-showcase';

export function TechnologyPreview() {
  const t = useTranslations('home.technology');
  return (
    <section className="night-bg on-night overflow-hidden text-white">
      <div className="shell section">
        <h2 className="h-section max-w-3xl">{t('title')}</h2>
        <p className="mt-4 mb-10 text-lg text-white/85 lg:mb-6">{t('text')}</p>
        <TechnologyShowcase />
        <Link href="/technology" className="btn btn-ghost mt-10">{t('link')}</Link>
      </div>
    </section>
  );
}
