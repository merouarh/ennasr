'use client';

import clsx from 'clsx';
import { X } from 'lucide-react';
import { AnimatePresence, m } from 'motion/react';
import { useLocale, useTranslations } from 'next-intl';
import { useEffect, useRef } from 'react';
import { CallButton, WhatsAppButton } from '@/components/ui/actions';
import { Crescents } from '@/components/ui/crescent-frame';
import { Logo } from '@/components/ui/logo';
import { Link } from '@/i18n/navigation';
import { isRtl } from '@/i18n/routing';
import { isActive } from './header';
import { LanguageLinks } from './language-links';
import { allNav } from './nav-items';
import { useModal } from './use-modal';

export function MobileMenu({ open, onClose, pathname, name }: { open: boolean; onClose: () => void; pathname: string; name: string }) {
  const t = useTranslations('nav');
  const offset = isRtl(useLocale()) ? '-100%' : '100%';
  const ref = useRef<HTMLDivElement>(null);
  useModal(ref, open, onClose);

  useEffect(() => {
    if (!open) return;
    const wide = matchMedia('(min-width: 64rem)');
    wide.addEventListener('change', onClose);
    return () => wide.removeEventListener('change', onClose);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-50 overflow-hidden lg:hidden">
          <m.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose} className="absolute inset-0 bg-navy/50" />
          <m.div
            ref={ref} role="dialog" aria-modal="true" aria-label={t('main')} tabIndex={-1}
            initial={{ x: offset }} animate={{ x: 0 }} exit={{ x: offset }} transition={{ type: 'tween', duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
            className="night-bg on-night absolute inset-y-0 end-0 flex w-[78vw] max-w-sm flex-col overflow-hidden shadow-2xl text-white outline-none"
          >
            <Crescents className="-end-40 -bottom-24 size-96 opacity-15" />
            <div className="relative flex items-center justify-between gap-2 px-4 pt-4 pb-2">
              <span className="flex min-w-0 items-center gap-2.5 font-display text-[0.9375rem] leading-tight font-bold"><Logo className="size-11" glow={false} />{name}</span>
              <button type="button" onClick={onClose} aria-label={t('closeMenu')} className="grid size-11 shrink-0 place-items-center rounded-full bg-white/10 hover:bg-white/20"><X aria-hidden className="size-6" /></button>
            </div>
            {/* Only this part scrolls, so the close button stays in view on short screens. */}
            <div className="relative flex min-h-0 flex-1 flex-col overflow-y-auto overscroll-contain">
              <nav aria-label={t('main')} className="px-3 py-2">
                <ul>
                  {allNav.map((i) => {
                    const active = isActive(pathname, i.href);
                    return (
                      <li key={i.key}>
                        <Link href={i.href} onClick={onClose} aria-current={active ? 'page' : undefined} className={clsx('flex min-h-12 items-center rounded-2xl px-4 font-display text-xl font-semibold hover:bg-white/10', active && 'bg-white/12 text-[#8fe3de]')}>{t(i.key)}</Link>
                      </li>
                    );
                  })}
                </ul>
              </nav>
              <div className="mt-auto space-y-5 px-4 pt-3 pb-8">
                <ul className="flex flex-wrap gap-2" aria-label={t('language')}>
                  <LanguageLinks onNavigate={onClose} className="flex min-h-11 items-center gap-2 rounded-full border border-white/30 px-3.5 text-sm font-medium aria-[current]:border-teal aria-[current]:bg-white/12" />
                </ul>
                <div className="flex flex-col gap-3" onClick={(e) => { if ((e.target as HTMLElement).closest('a')) onClose(); }}><CallButton /><WhatsAppButton /></div>
              </div>
            </div>
          </m.div>
        </div>
      )}
    </AnimatePresence>
  );
}
