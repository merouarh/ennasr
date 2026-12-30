'use client';

import clsx from 'clsx';
import { ChevronDown, Menu, Phone } from 'lucide-react';
import { useLocale, useTranslations } from 'next-intl';
import { useCallback, useEffect, useRef, useState } from 'react';
import { Flag } from '@/components/ui/icons';
import { Logo } from '@/components/ui/logo';
import { clinic, primaryPhone } from '@/config/clinic';
import { Link, usePathname } from '@/i18n/navigation';
import { LanguageLinks, languageNames } from './language-links';
import { MobileMenu } from './mobile-menu';
import { contactNav, moreNav, primaryNav, type NavItem } from './nav-items';
import { ThemeToggle } from './theme-toggle';
import { useDismiss } from './use-dismiss';

export function isActive(pathname: string, href: string) {
  return href === '/' ? pathname === '/' : pathname === href || pathname.startsWith(`${href}/`);
}

const panel = 'glass absolute top-full mt-3 min-w-52 rounded-2xl border border-line p-2 text-ink shadow-lift page-in';
const panelLink = 'flex min-h-11 items-center gap-3 rounded-xl px-3 py-2 font-medium hover:bg-tint aria-[current]:bg-accent-soft';

export function Header() {
  const t = useTranslations('nav');
  const c = useTranslations('common');
  const locale = useLocale();
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState<'more' | 'lang' | 'menu' | null>(null);
  const moreRef = useRef<HTMLDivElement>(null);
  const langRef = useRef<HTMLDivElement>(null);
  const menuButton = useRef<HTMLButtonElement>(null);
  const close = useCallback(() => setOpen(null), []);
  const closeMenu = useCallback(() => { setOpen(null); menuButton.current?.focus(); }, []);
  useDismiss(moreRef, open === 'more', close);
  useDismiss(langRef, open === 'lang', close);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const hover = scrolled ? 'hover:bg-tint' : 'hover:bg-white/15';
  const linkClass = clsx('relative flex min-h-11 items-center rounded-full px-3 text-[0.9375rem] font-medium whitespace-nowrap transition-colors xl:px-3.5', hover);
  const marker = <span aria-hidden className="underline-in absolute inset-x-3 bottom-1 h-[3px] rounded-full bg-teal xl:inset-x-3.5" />;
  const navLink = (item: NavItem) => {
    const active = isActive(pathname, item.href);
    return <li key={item.key}><Link href={item.href} aria-current={active ? 'page' : undefined} className={linkClass}>{t(item.key)}{active && marker}</Link></li>;
  };
  const moreActive = moreNav.some((i) => isActive(pathname, i.href));

  return (
    <>
      <header className={clsx('fixed inset-x-0 top-0 z-40 transition-[padding] duration-300', scrolled ? 'pt-2' : 'on-night pt-3 lg:pt-5')}>
        <div className="mx-auto max-w-[88rem] px-2 sm:px-4">
          <div className={clsx('flex items-center gap-2 rounded-full border ps-2 pe-2 transition-[background-color,box-shadow,color,border-color] duration-300', scrolled ? 'glass border-line py-1.5 text-ink shadow-lift' : 'border-transparent py-2 text-white')}>
            <Link href="/" aria-label={t('logoHome')} className="flex items-center gap-2.5 rounded-full pe-1 sm:gap-3 sm:pe-2">
              <Logo className="size-12 xl:size-14" />
              <span aria-hidden className="hidden font-display text-[0.9375rem] sm:text-[1.0625rem] leading-tight font-bold min-[22.5rem]:block lg:hidden xl:block">
                {locale === 'ar' ? <>عيادة النصر<br />الشلف</> : <>Clinique Ennasr<br />Chlef</>}
              </span>
            </Link>

            <nav aria-label={t('main')} className="mx-auto hidden lg:block">
              <ul className="flex items-center">
                {primaryNav.map(navLink)}
                <li>
                  <div ref={moreRef} className="relative">
                    <button type="button" aria-expanded={open === 'more'} aria-controls="more-menu" onClick={() => setOpen(open === 'more' ? null : 'more')} className={clsx(linkClass, 'gap-1')}>
                      {t('more')}<ChevronDown aria-hidden className={clsx('size-4 transition-transform', open === 'more' && 'rotate-180')} />{moreActive && marker}
                    </button>
                    {open === 'more' && (
                      <ul id="more-menu" className={clsx(panel, 'start-0')}>
                        {moreNav.map((i) => <li key={i.key}><Link href={i.href} onClick={close} aria-current={isActive(pathname, i.href) ? 'page' : undefined} className={panelLink}>{t(i.key)}</Link></li>)}
                      </ul>
                    )}
                  </div>
                </li>
                {navLink(contactNav)}
              </ul>
            </nav>

            <div className="ms-auto flex items-center gap-1 lg:ms-0">
              <div ref={langRef} className="relative">
                <button type="button" aria-expanded={open === 'lang'} aria-controls="lang-menu" onClick={() => setOpen(open === 'lang' ? null : 'lang')} className={clsx('flex min-h-11 items-center gap-2 rounded-full px-3 text-[0.9375rem] font-medium transition-colors', hover)}>
                  <span className="sr-only">{t('language')}: </span>
                  <Flag locale={locale} className="h-4 w-6 rounded-[3px] ring-1 ring-black/10" />
                  <span className="max-sm:sr-only lg:max-2xl:sr-only">{languageNames[locale]}</span>
                  <ChevronDown aria-hidden className={clsx('size-4 transition-transform', open === 'lang' && 'rotate-180')} />
                </button>
                {open === 'lang' && <ul id="lang-menu" className={clsx(panel, 'end-0')}><LanguageLinks className={panelLink} onNavigate={close} /></ul>}
              </div>
              <ThemeToggle className={hover} />
              <a href={`tel:${primaryPhone.tel}`} aria-label={c('callNumber', { number: primaryPhone.display })} className="btn btn-teal hidden min-h-11 px-3 py-2 md:inline-flex xl:px-5">
                <Phone aria-hidden /><span className="num hidden xl:inline">{primaryPhone.display}</span>
              </a>
              <button ref={menuButton} type="button" aria-label={t('openMenu')} aria-expanded={open === 'menu'} onClick={() => setOpen('menu')} className={clsx('grid size-11 place-items-center rounded-full transition-colors lg:hidden', hover)}>
                <Menu aria-hidden className="size-6" />
              </button>
            </div>
          </div>
        </div>
      </header>
      <MobileMenu open={open === 'menu'} onClose={closeMenu} pathname={pathname} name={clinic.name[locale]} />
    </>
  );
}
