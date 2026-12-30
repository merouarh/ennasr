import { useTranslations } from 'next-intl';
import { Photo } from '@/components/ui/photo';
import type { ImageKey } from '@/data/images';
import { Link } from '@/i18n/navigation';

const picks: { image: ImageKey; className: string }[] = [
  { image: 'reception', className: 'col-span-2 row-span-2 arc' },
  { image: 'newborn', className: 'rounded-3xl' },
  { image: 'laboratory', className: 'row-span-2 rounded-3xl' },
  { image: 'room', className: 'rounded-3xl' },
];

export function GalleryPreview() {
  const t = useTranslations('home.gallery');
  return (
    <section className="shell pb-[clamp(4rem,9vw,8rem)]">
      <div className="flex flex-wrap items-end justify-between gap-4"><h2 className="h-section">{t('title')}</h2><Link href="/gallery" className="text-link">{t('link')}</Link></div>
      <div className="mt-9 grid auto-rows-[11rem] grid-cols-2 gap-3 md:auto-rows-[14rem] md:grid-cols-4 lg:auto-rows-[17rem] lg:gap-5">
        {picks.map((p) => <div key={p.image} className={`overflow-hidden ${p.className}`}><Photo image={p.image} sizes="(min-width: 768px) 50vw, 100vw" /></div>)}
      </div>
    </section>
  );
}
