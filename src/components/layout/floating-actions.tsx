'use client';

import clsx from 'clsx';
import { ArrowUp, Phone } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { useEffect, useState } from 'react';
import { WhatsAppIcon } from '@/components/ui/icons';
import { primaryPhone, whatsappLink } from '@/config/clinic';

/** On phones these wait until the hero's own buttons have scrolled away. */
export function FloatingActions() {
  const t = useTranslations('common');
  const [past, setPast] = useState(false);
  const whatsapp = whatsappLink(t('whatsappGreeting'));

  useEffect(() => {
    const onScroll = () => setPast(window.scrollY > 700);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <aside aria-label={t('quickActions')} className="pointer-events-none fixed inset-x-4 bottom-[max(1rem,env(safe-area-inset-bottom))] z-30 flex items-end justify-between md:inset-x-6 md:bottom-6">
      <button
        type="button" onClick={() => window.scrollTo({ top: 0 })} aria-label={t('backToTop')} tabIndex={past ? 0 : -1} aria-hidden={!past}
        className={clsx('glass grid size-12 place-items-center rounded-full border border-line text-ink shadow-lift transition-[opacity,transform] duration-300', past ? 'pointer-events-auto opacity-100' : 'translate-y-4 opacity-0')}
      ><ArrowUp aria-hidden className="size-5" /></button>
      <div className="flex flex-col items-end gap-3">
        {whatsapp && (
          <a href={whatsapp} target="_blank" rel="noopener noreferrer" aria-label={`${t('whatsappLabel')} ${t('newTab')}`} className={clsx('pointer-events-auto relative grid size-14 place-items-center rounded-full bg-[#25d366] text-[#08361a] shadow-lift transition-[scale,opacity] hover:scale-108', !past && 'max-md:invisible max-md:opacity-0')}>
            <span aria-hidden className="wa-pulse absolute inset-0 rounded-full bg-[#25d366]" /><WhatsAppIcon className="relative size-7" />
          </a>
        )}
        <a href={`tel:${primaryPhone.tel}`} className={clsx('btn btn-primary min-h-14 shadow-lift transition-[opacity,transform] md:hidden', past ? 'pointer-events-auto' : 'translate-y-4 opacity-0')} tabIndex={past ? 0 : -1} aria-hidden={!past}>
          <Phone aria-hidden />{t('callShort')}
        </a>
      </div>
    </aside>
  );
}
