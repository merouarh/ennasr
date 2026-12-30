'use client';

import clsx from 'clsx';
import { AnimatePresence, m } from 'motion/react';
import { useLocale, useTranslations } from 'next-intl';
import { useState } from 'react';
import { Photo } from '@/components/ui/photo';
import { showPlaceholders } from '@/config/clinic';
import { doctorFilters, doctors, type DoctorEntry, type DoctorFilter } from '@/data/team';

const entries = doctors.filter((d) => showPlaceholders || !d.placeholder);

function DoctorCard({ doctor }: { doctor: DoctorEntry }) {
  const t = useTranslations('team');
  const locale = useLocale();
  const open = doctor.placeholder;
  return (
    <article className={clsx('flex h-full flex-col rounded-3xl p-5', open ? 'border-2 border-dashed border-control/60' : 'border border-line bg-surface')}>
      <div className="relative mx-auto size-40 overflow-hidden rounded-full bg-accent-soft">
        {!open && doctor.photo ? <Photo image={doctor.photo} sizes="10rem" label={false} /> : (
          <svg viewBox="0 0 160 160" aria-hidden className="size-full text-accent-ink/45" fill="currentColor"><circle cx="80" cy="62" r="27" /><path d="M24 160c2-34 26-54 56-54s54 20 56 54z" /></svg>
        )}
      </div>
      <h3 className="mt-5 text-center text-xl">{open ? t('placeholderName') : doctor.name[locale]}</h3>
      <p className="mt-1 text-center font-medium text-accent-ink">{t(`filters.${doctor.speciality}`)}</p>
      {open ? (
        <><p className="mx-auto mt-4 rounded-full bg-tint px-3 py-1 text-sm font-semibold">{t('placeholderBadge')}</p><p className="mt-3 text-center text-[0.9375rem] text-muted">{t('placeholderText')}</p></>
      ) : (
        <div className="mt-4 space-y-3 text-[0.9375rem]">
          {doctor.bio && <p className="text-muted">{doctor.bio[locale]}</p>}
          <p><strong>{t('daysLabel')}: </strong>{doctor.days.length ? doctor.days.map((d) => t(`days.${d}`)).join(locale === 'ar' ? '، ' : ', ') : t('daysUnknown')}</p>
          {doctor.qualifications && <div><strong>{t('qualifications')}</strong><ul className="mt-1 list-disc ps-5 text-muted">{doctor.qualifications[locale].map((q) => <li key={q}>{q}</li>)}</ul></div>}
          {doctor.links?.map((l) => <a key={l.url} href={l.url} target="_blank" rel="noopener noreferrer" className="text-link me-4">{l.label}</a>)}
        </div>
      )}
    </article>
  );
}

export function DoctorsDirectory() {
  const t = useTranslations('team');
  const [filter, setFilter] = useState<DoctorFilter>('all');
  if (!entries.length) return <p className="lead">{t('empty')}</p>;
  const shown = entries.filter((d) => filter === 'all' || d.speciality === filter);
  return (
    <>
      <div role="group" aria-label={t('filterLabel')} className="flex flex-wrap gap-2">
        {doctorFilters.map((f) => <button key={f} type="button" aria-pressed={f === filter} onClick={() => setFilter(f)} className="chip">{t(`filters.${f}`)}</button>)}
      </div>
      <p aria-live="polite" className="mt-5 text-muted">{t('results', { count: shown.length })}</p>
      <ul className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
        <AnimatePresence mode="popLayout" initial={false}>
          {shown.map((d) => (
            <m.li key={d.id} initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.94 }} transition={{ duration: 0.28 }}><DoctorCard doctor={d} /></m.li>
          ))}
        </AnimatePresence>
      </ul>
    </>
  );
}
