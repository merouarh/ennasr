'use client';

import { MapPin } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { useState } from 'react';
import { Crescents } from '@/components/ui/crescent-frame';
import { mapLinks } from '@/config/clinic';

/** Google Maps loads only on request, which keeps the page light and private by default. */
export function MapPanel({ address }: { address: string }) {
  const t = useTranslations('contact');
  const [shown, setShown] = useState(false);
  if (shown) return <iframe src={mapLinks.embed} title={t('mapTitle')} className="size-full border-0" referrerPolicy="no-referrer-when-downgrade" allowFullScreen />;
  return (
    <div className="night-bg on-night relative grid size-full place-items-center overflow-hidden p-6 text-center text-white">
      <Crescents className="top-1/2 left-1/2 size-[34rem] -translate-1/2 opacity-25" />
      <div className="relative">
        <MapPin aria-hidden className="mx-auto size-12 text-teal" strokeWidth={1.5} />
        <p className="mx-auto mt-3 max-w-64 font-display text-xl font-semibold">{address}</p>
        <button type="button" onClick={() => setShown(true)} className="btn btn-teal mt-6">{t('loadMap')}</button>
        <p className="mx-auto mt-4 max-w-64 text-sm text-white/80">{t('mapNote')}</p>
      </div>
    </div>
  );
}
