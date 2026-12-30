'use client';

import clsx from 'clsx';
import { Handshake, Pause, Play } from 'lucide-react';
import Image from 'next/image';
import { useTranslations } from 'next-intl';
import { useState } from 'react';
import { partners, placeholderSlots } from '@/data/partners';

/** Two identical halves move by exactly half the track, so the loop has no visible jump. */
export function PartnersCarousel() {
  const t = useTranslations('partners');
  const [paused, setPaused] = useState(false);
  const base = partners.length ? partners : Array.from({ length: placeholderSlots }, () => null);
  const half = Array.from({ length: Math.ceil(8 / base.length) }, () => base).flat();
  const tile = 'me-4 flex h-32 w-56 shrink-0 items-center justify-center rounded-3xl p-5 md:me-6 md:h-36 md:w-64';
  return (
    <div>
      <div dir="ltr" role="region" aria-label={t('listTitle')} tabIndex={0} className="group overflow-hidden motion-reduce:overflow-x-auto [mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)]">
        <ul className={clsx('flex w-max animate-[marquee_42s_linear_infinite] py-2 group-hover:[animation-play-state:paused] group-focus:[animation-play-state:paused]', paused && '[animation-play-state:paused]')}>
          {[...half, ...half].map((p, i) => (
            <li key={i} aria-hidden={i >= base.length} className={clsx(tile, p ? 'border border-line bg-white' : 'border-2 border-dashed border-control/60')}>
              {p ? <Image src={p.logo} alt={p.name} width={p.width} height={p.height} className="max-h-full w-auto object-contain" /> : <span dir="auto" className="text-center text-sm font-medium text-muted"><Handshake aria-hidden className="mx-auto mb-2 size-7 text-accent-ink" strokeWidth={1.5} />{t('placeholder')}</span>}
            </li>
          ))}
        </ul>
      </div>
      <div className="shell"><button type="button" onClick={() => setPaused(!paused)} className="chip mt-5 inline-flex items-center gap-2 motion-reduce:hidden">{paused ? <Play aria-hidden className="size-4" /> : <Pause aria-hidden className="size-4" />}{t(paused ? 'play' : 'pause')}</button></div>
    </div>
  );
}
