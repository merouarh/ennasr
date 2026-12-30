import { midwives } from './team';
import { specialities } from './specialities';

export interface Stat { key: 'hours' | 'days' | 'services' | 'midwives' | 'patients' | 'doctors'; value: number | null }

/** Verified figures only. A null value is hidden: fill it in once the clinic confirms it. */
export const stats: Stat[] = [
  { key: 'hours', value: 24 },
  { key: 'days', value: 7 },
  { key: 'services', value: specialities.length },
  { key: 'midwives', value: midwives.length },
  { key: 'patients', value: null },
  { key: 'doctors', value: null },
];
