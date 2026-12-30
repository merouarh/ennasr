import { useTranslations } from 'next-intl';
import { CallButton } from '@/components/ui/actions';
import { Crescents } from '@/components/ui/crescent-frame';
import { Link } from '@/i18n/navigation';

export default function NotFound() {
  const t = useTranslations('notFound');
  return (
    <section className="night-bg on-night relative grid min-h-svh place-items-center overflow-hidden text-center text-white">
      <Crescents className="top-1/2 left-1/2 size-[min(130vw,52rem)] -translate-1/2 opacity-20" />
      <div className="shell relative py-40">
        <h1 className="h-page">{t('title')}</h1>
        <p className="mx-auto mt-5 max-w-lg text-lg text-white/80">{t('text')}</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3"><Link href="/" className="btn btn-teal">{t('home')}</Link><CallButton className="btn-ghost" /></div>
      </div>
    </section>
  );
}
