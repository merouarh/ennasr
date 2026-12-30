'use client';

import clsx from 'clsx';
import { useLocale, useTranslations } from 'next-intl';
import { useSyncExternalStore } from 'react';
import { midwives, weekDays, type WeekDay } from '@/data/team';

const never = () => () => {};
const jsDays: WeekDay[] = ['sun', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat'];
function clinicToday(): WeekDay {
  const short = new Intl.DateTimeFormat('en-US', { weekday: 'short', timeZone: 'Africa/Algiers' }).format(new Date()).toLowerCase();
  return jsDays.find((d) => d === short) ?? 'sat';
}

/** The verified midwife week, Saturday to Friday, with today marked in the visitor's browser. */
export function WeekRoster() {
  const t = useTranslations('team');
  const locale = useLocale();
  const today = useSyncExternalStore(never, clinicToday, () => null);
  const blocks = [
    ...midwives.map((w) => ({ id: w.id, name: w.name[locale], role: t('midwife'), days: w.days })),
    { id: 'shared', name: t('shared'), role: midwives.map((w) => w.name[locale]).join(locale === 'ar' ? '، ' : ', '), days: weekDays.filter((d) => !midwives.some((w) => w.days.includes(d))) },
  ];
  return (
    <ul className="grid gap-3 md:grid-cols-8">
      {blocks.map((b) => {
        const active = today !== null && b.days.includes(today);
        return (
          <li key={b.id} className={clsx('flex flex-col overflow-hidden rounded-[1.75rem] border transition-colors', 'md:col-span-2', active ? 'border-primary bg-primary text-on-primary' : 'border-line bg-surface')}>
            <div className="flex">
              {b.days.map((d) => (
                <span key={d} className={clsx('flex-1 border-b px-2 py-3 text-center text-[0.9375rem] font-semibold', active ? 'border-current/25' : 'border-line', d === today && 'bg-teal text-navy dark:bg-white')}>
                  {t(`days.${d}`)}{d === today && <span className="block text-xs font-medium">{t('today')}</span>}
                </span>
              ))}
            </div>
            <div className="flex flex-1 flex-col justify-end px-5 py-5 md:min-h-32">
              <p className={clsx('font-display font-bold', b.id === 'shared' ? 'text-lg leading-snug' : 'text-2xl lg:text-3xl')}>{b.name}</p>
              <p className={clsx('mt-1 text-[0.9375rem]', !active && 'text-muted')}>{b.role}</p>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
