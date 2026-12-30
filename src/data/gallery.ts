import type { ImageKey } from './images';

export const galleryCategories = ['rooms', 'equipment', 'operating', 'reception', 'maternity', 'laboratory'] as const;
export type GalleryCategory = (typeof galleryCategories)[number];

export interface GalleryItem { image: ImageKey; category: GalleryCategory }

export const gallery: GalleryItem[] = [
  { image: 'operatingRoom', category: 'operating' },
  { image: 'newbornFeet', category: 'maternity' },
  { image: 'reception', category: 'reception' },
  { image: 'room', category: 'rooms' },
  { image: 'ultrasound', category: 'equipment' },
  { image: 'laboratory', category: 'laboratory' },
  { image: 'incubator', category: 'equipment' },
  { image: 'ward', category: 'rooms' },
  { image: 'newborn', category: 'maternity' },
  { image: 'operatingRoom2', category: 'operating' },
  { image: 'testTubes', category: 'laboratory' },
  { image: 'monitor', category: 'equipment' },
];
