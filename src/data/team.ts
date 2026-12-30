import type { ImageKey } from './images';
import type { L10n, L10nList } from './types';

export const doctorFilters = ['all', 'gynecology', 'paediatrics', 'surgery', 'cardiology', 'orthopaedics'] as const;
export type DoctorFilter = (typeof doctorFilters)[number];
export type DoctorSpeciality = Exclude<DoctorFilter, 'all'>;

export const weekDays = ['sat', 'sun', 'mon', 'tue', 'wed', 'thu', 'fri'] as const;
export type WeekDay = (typeof weekDays)[number];

/** A real doctor. Publish only details the doctor and the clinic have approved. */
export interface Doctor {
  id: string;
  placeholder?: false;
  name: L10n;
  speciality: DoctorSpeciality;
  photo?: ImageKey;
  days: WeekDay[];
  bio?: L10n;
  qualifications?: L10nList;
  /** Only verified professional profiles. */
  links?: { label: string; url: string }[];
}

/** Reserved slot, rendered as "Profile to be completed". */
export interface DoctorPlaceholder { id: string; placeholder: true; speciality: DoctorSpeciality }

export type DoctorEntry = Doctor | DoctorPlaceholder;

/** Replace each placeholder with a Doctor object. See README, "Add a doctor". */
export const doctors: DoctorEntry[] = [
  { id: 'gynecology-1', placeholder: true, speciality: 'gynecology' },
  { id: 'paediatrics-1', placeholder: true, speciality: 'paediatrics' },
  { id: 'surgery-1', placeholder: true, speciality: 'surgery' },
  { id: 'cardiology-1', placeholder: true, speciality: 'cardiology' },
  { id: 'orthopaedics-1', placeholder: true, speciality: 'orthopaedics' },
];

export interface Midwife { id: string; name: L10n; days: WeekDay[] }

/** Verified schedule. Friday is shared between all three. */
export const midwives: Midwife[] = [
  { id: 'nassira', name: { fr: 'Nassira', ar: 'نصيرة', en: 'Nassira' }, days: ['sat', 'sun'] },
  { id: 'meriem', name: { fr: 'Meriem', ar: 'مريم', en: 'Meriem' }, days: ['mon', 'tue'] },
  { id: 'sara', name: { fr: 'Sara', ar: 'سارة', en: 'Sara' }, days: ['wed', 'thu'] },
];
