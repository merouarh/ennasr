'use client';

import clsx from 'clsx';
import { Plus, Search, X } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { useState } from 'react';

/** Ignores case, French accents and Arabic vowel marks or alef variants. */
const normalise = (s: string) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f\u064b-\u0655\u0640]/g, '').replace(/[أإآ]/g, 'ا').replace(/ة/g, 'ه').replace(/ى/g, 'ي');

export function FaqList({ items }: { items: { q: string; a: string }[] }) {
  const t = useTranslations('faq');
  const [query, setQuery] = useState('');
  const [open, setOpen] = useState<number | null>(0);
  const words = normalise(query).split(/\s+/).filter(Boolean);
  const shown = items.map((item, id) => ({ ...item, id })).filter((i) => words.every((w) => normalise(`${i.q} ${i.a}`).includes(w)));

  return (
    <div>
      <label htmlFor="faq-search" className="font-semibold">{t('search')}</label>
      <div className="relative mt-2">
        <Search aria-hidden className="absolute start-4 top-1/2 size-5 -translate-y-1/2 text-muted" />
        <input id="faq-search" type="text" inputMode="search" autoComplete="off" value={query} onChange={(e) => setQuery(e.target.value)} placeholder={t('searchPlaceholder')} className="field ps-12 pe-12" />
        {query && <button type="button" onClick={() => setQuery('')} aria-label={t('clear')} className="absolute end-1 top-1/2 grid size-11 -translate-y-1/2 place-items-center rounded-full"><X aria-hidden className="size-5" /></button>}
      </div>
      <p aria-live="polite" className="mt-3 text-muted">{shown.length ? t('count', { count: shown.length }) : t('none')}</p>
      <div className="mt-6 border-t border-line">
        {shown.map((i) => {
          const on = open === i.id;
          return (
            <div key={i.id} className="border-b border-line">
              <h2 className="text-lg md:text-xl">
                <button type="button" id={`faq-q-${i.id}`} aria-expanded={on} aria-controls={`faq-a-${i.id}`} onClick={() => setOpen(on ? null : i.id)} className="flex w-full items-center justify-between gap-4 py-5 text-start md:py-6">
                  {i.q}<span className={clsx('grid size-10 shrink-0 place-items-center rounded-full transition-colors duration-300', on ? 'bg-primary text-on-primary' : 'bg-accent-soft text-accent-ink')}><Plus aria-hidden className={clsx('size-5 transition-transform duration-300', on && 'rotate-45')} /></span>
                </button>
              </h2>
              <div id={`faq-a-${i.id}`} role="region" aria-labelledby={`faq-q-${i.id}`} inert={!on} className={clsx('grid transition-[grid-template-rows,opacity] duration-400 ease-out', on ? 'grid-rows-[1fr]' : 'grid-rows-[0fr] opacity-0')}>
                <div className="overflow-hidden"><p className="max-w-2xl pb-7 text-lg text-muted">{i.a}</p></div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
