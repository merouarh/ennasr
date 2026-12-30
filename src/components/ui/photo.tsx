import clsx from 'clsx';
import Image from 'next/image';
import { useLocale, useTranslations } from 'next-intl';
import { images, type ImageKey } from '@/data/images';

/** Fills its parent. Stock photos carry a visible "Illustrative image" label. */
export function Photo({ image, sizes, className, priority, label = true, reveal = false, decorative = false }: {
  image: ImageKey; sizes: string; className?: string; priority?: boolean; label?: boolean; reveal?: boolean; decorative?: boolean;
}) {
  const locale = useLocale();
  const t = useTranslations('common');
  const data = images[image];
  return (
    <div className={clsx('relative size-full overflow-hidden', reveal && 'photo-reveal')}>
      <Image
        src={data.src} alt={decorative ? '' : data.alt[locale]} fill sizes={sizes} placeholder="blur"
        preload={priority} loading={priority ? 'eager' : 'lazy'}
        className={clsx('object-cover', className)} style={{ objectPosition: data.position }}
      />
      {label && data.stock && (
        <span className="absolute bottom-3 start-3 rounded-full bg-navy/80 px-3 py-1 text-xs font-medium text-white">{t('stockImage')}</span>
      )}
    </div>
  );
}
