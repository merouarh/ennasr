'use client';

import clsx from 'clsx';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { AnimatePresence, m } from 'motion/react';
import Image from 'next/image';
import { useLocale, useTranslations } from 'next-intl';
import { useCallback, useEffect, useRef, useState } from 'react';
import { useModal } from '@/components/layout/use-modal';
import { Photo } from '@/components/ui/photo';
import { gallery, galleryCategories, type GalleryItem } from '@/data/gallery';
import { images } from '@/data/images';
import { isRtl } from '@/i18n/routing';

const ratios = ['aspect-[4/3]', 'aspect-[4/5]', 'aspect-[3/2]', 'aspect-square', 'aspect-[4/5]', 'aspect-[4/3]'];

export function GalleryBrowser() {
  const t = useTranslations('gallery');
  const locale = useLocale();
  const [filter, setFilter] = useState<'all' | GalleryItem['category']>('all');
  const [index, setIndex] = useState<number | null>(null);
  const opener = useRef<HTMLElement | null>(null);
  const items = gallery.filter((g) => filter === 'all' || g.category === filter);
  const close = useCallback(() => { setIndex(null); opener.current?.focus(); }, []);

  return (
    <>
      <div role="group" aria-label={t('filterLabel')} className="flex flex-wrap gap-2">
        {(['all', ...galleryCategories] as const).map((c) => <button key={c} type="button" aria-pressed={c === filter} onClick={() => setFilter(c)} className="chip">{t(`categories.${c}`)}</button>)}
      </div>
      <ul key={filter} className="page-in mt-8 columns-1 gap-4 xs:columns-2 lg:columns-3 lg:gap-6">
        {items.map((g, i) => (
          <li key={g.image} className="mb-4 break-inside-avoid lg:mb-6">
            <button
              type="button" onClick={(e) => { opener.current = e.currentTarget; setIndex(i); }}
              className={clsx('group relative block w-full overflow-hidden rounded-3xl', ratios[i % ratios.length], i === 0 && 'rounded-ss-[7rem]')}
            >
              <div className="absolute inset-0 transition-transform duration-700 ease-out group-hover:scale-105"><Photo image={g.image} sizes="(min-width: 1024px) 30vw, (min-width: 416px) 48vw, 92vw" label={false} decorative /></div>
              <span className="absolute inset-x-0 bottom-0 flex flex-wrap items-center gap-2 bg-linear-to-t from-navy/85 to-transparent p-4 pt-14 text-start text-white">
                <span className="font-display text-lg font-semibold">{t(`categories.${g.category}`)}</span>
                {images[g.image].stock && <StockTag />}
                <span className="sr-only">{t('open', { title: images[g.image].alt[locale] })}</span>
              </span>
            </button>
          </li>
        ))}
      </ul>
      <Lightbox items={items} index={index} onIndex={setIndex} onClose={close} />
    </>
  );
}

function StockTag() {
  const c = useTranslations('common');
  return <span className="rounded-full bg-white/20 px-2.5 py-0.5 text-xs font-medium backdrop-blur-sm">{c('stockImage')}</span>;
}

function Lightbox({ items, index, onIndex, onClose }: { items: GalleryItem[]; index: number | null; onIndex: (i: number) => void; onClose: () => void }) {
  const t = useTranslations('gallery');
  const locale = useLocale();
  const rtl = isRtl(locale);
  const ref = useRef<HTMLDivElement>(null);
  const touchX = useRef<number | null>(null);
  const open = index !== null;
  useModal(ref, open, onClose);
  const go = useCallback((step: number) => { if (index !== null) onIndex((index + step + items.length) % items.length); }, [index, items.length, onIndex]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') go(rtl ? -1 : 1);
      if (e.key === 'ArrowLeft') go(rtl ? 1 : -1);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open, go, rtl]);

  const item = index === null ? undefined : items[index];
  const data = item && images[item.image];
  const arrow = 'grid size-12 shrink-0 place-items-center rounded-full bg-white/12 transition-colors hover:bg-white hover:text-navy';
  return (
    <AnimatePresence>
      {data && item && index !== null && (
        <m.div
          ref={ref} role="dialog" aria-modal="true" aria-label={t('dialog')} tabIndex={-1}
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }}
          className="on-night fixed inset-0 z-50 flex flex-col bg-[#0b0a24]/96 text-white outline-none"
          onTouchStart={(e) => { touchX.current = e.touches[0]?.clientX ?? null; }}
          onTouchEnd={(e) => {
            const from = touchX.current; const to = e.changedTouches[0]?.clientX;
            touchX.current = null;
            if (from === null || to === undefined || Math.abs(to - from) < 50) return;
            go((to < from) === rtl ? -1 : 1);
          }}
        >
          <div className="flex items-center justify-between p-4"><p aria-live="polite">{t('counter', { current: index + 1, total: items.length })}</p><button type="button" onClick={onClose} aria-label={t('close')} className={arrow}><X aria-hidden /></button></div>
          <div className="relative min-h-0 flex-1" onClick={onClose}>
            <AnimatePresence initial={false} mode="popLayout">
              <m.div key={item.image} initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }} className="absolute inset-0">
                <Image src={data.src} alt={data.alt[locale]} fill sizes="100vw" className="object-contain px-4" />
              </m.div>
            </AnimatePresence>
          </div>
          <div className="flex items-center justify-between gap-4 p-4 sm:justify-center sm:gap-8">
            <button type="button" onClick={() => go(-1)} aria-label={t('previous')} className={arrow}><ChevronLeft aria-hidden className="flip-rtl" /></button>
            <p className="max-w-xl flex-1 text-center sm:flex-none">{data.alt[locale]} {data.stock && <StockTag />}</p>
            <button type="button" onClick={() => go(1)} aria-label={t('next')} className={arrow}><ChevronRight aria-hidden className="flip-rtl" /></button>
          </div>
        </m.div>
      )}
    </AnimatePresence>
  );
}
