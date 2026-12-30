'use client';

import clsx from 'clsx';
import { AnimatePresence, m } from 'motion/react';
import { useLocale, useTranslations } from 'next-intl';
import { useRef, useState, type KeyboardEvent } from 'react';
import { CrescentFrame } from '@/components/ui/crescent-frame';
import { MedicalIcon } from '@/components/ui/icons';
import { Photo } from '@/components/ui/photo';
import { equipment } from '@/data/equipment';

export function TechnologyShowcase() {
  const t = useTranslations();
  const locale = useLocale();
  const [index, setIndex] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const item = equipment[index] ?? equipment[0]!;

  function onKeyDown(e: KeyboardEvent) {
    const last = equipment.length - 1;
    const next = { ArrowDown: index === last ? 0 : index + 1, ArrowUp: index === 0 ? last : index - 1, Home: 0, End: last }[e.key];
    if (next === undefined) return;
    e.preventDefault();
    setIndex(next);
    tabs.current[next]?.focus();
  }

  return (
    <div className="grid items-center gap-x-16 gap-y-10 md:grid-cols-2">
      <div role="tabpanel" id="equipment-panel" aria-labelledby={`equipment-${item.id}`} className="text-center md:order-2">
        <CrescentFrame onNight sway className="mx-auto w-full max-w-[21rem] md:max-w-[32rem]">
          <AnimatePresence initial={false}>
            <m.div key={item.id} initial={{ opacity: 0, scale: 1.12 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }} className="absolute inset-0">
              <Photo image={item.image} sizes="(min-width: 768px) 30vw, 60vw" label={false} />
            </m.div>
          </AnimatePresence>
        </CrescentFrame>
        <p className="mx-auto mt-5 min-h-14 max-w-md text-lg text-white/90">{item.purpose[locale]}</p>
      </div>
      <div role="tablist" aria-orientation="vertical" aria-label={t('technology.choose')} onKeyDown={onKeyDown} className="max-md:grid max-md:grid-cols-2 max-md:gap-2">
        {equipment.map((e, i) => {
          const on = i === index;
          return (
            <button
              key={e.id} ref={(n) => { tabs.current[i] = n; }} type="button" role="tab" id={`equipment-${e.id}`} aria-selected={on} aria-controls="equipment-panel" tabIndex={on ? 0 : -1} onClick={() => setIndex(i)}
              className={clsx('flex w-full items-center gap-3 text-start font-display font-semibold transition-colors max-md:min-h-14 max-md:rounded-2xl max-md:border max-md:px-3.5 max-md:py-2.5 max-xs:flex-col max-xs:items-start max-xs:gap-2 max-md:break-words md:gap-5 md:border-b md:border-white/15 md:py-4 md:text-2xl lg:py-5 lg:text-3xl', on ? 'text-white max-md:border-teal max-md:bg-white/12' : 'text-white/65 hover:text-white max-md:border-white/20')}
            >
              <span className={clsx('grid size-9 shrink-0 place-items-center rounded-full transition-colors md:size-12', on ? 'bg-teal text-navy' : 'bg-white/10')}><MedicalIcon name={e.icon} className="size-5 md:size-6" /></span>{e.title[locale]}
            </button>
          );
        })}
      </div>
    </div>
  );
}
