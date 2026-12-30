import type { StaticPathname } from '@/i18n/routing';

export interface NavItem { key: 'home' | 'about' | 'specialities' | 'team' | 'technology' | 'partners' | 'quality' | 'gallery' | 'faq' | 'contact'; href: StaticPathname }

export const primaryNav: NavItem[] = [
  { key: 'home', href: '/' },
  { key: 'about', href: '/about' },
  { key: 'specialities', href: '/specialities' },
  { key: 'team', href: '/team' },
  { key: 'technology', href: '/technology' },
];
export const moreNav: NavItem[] = [
  { key: 'gallery', href: '/gallery' },
  { key: 'partners', href: '/partners' },
  { key: 'quality', href: '/quality' },
  { key: 'faq', href: '/faq' },
];
export const contactNav: NavItem = { key: 'contact', href: '/contact' };
export const allNav: NavItem[] = [...primaryNav, ...moreNav, contactNav];
