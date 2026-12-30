import { useTranslations } from 'next-intl';
import { WeekRoster } from '@/components/ui/week-roster';
import { Link } from '@/i18n/navigation';

export function TeamPreview() {
  const t = useTranslations('home.team');
  return (
    <section className="shell section">
      <h2 className="h-section max-w-3xl">{t('title')}</h2>
      <p className="lead mt-4 mb-10">{t('text')}</p>
      <WeekRoster />
      <Link href="/team" className="btn btn-outline mt-9">{t('link')}</Link>
    </section>
  );
}
