'use client';

import clsx from 'clsx';
import { Moon, Sun } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { flushSync } from 'react-dom';

export const THEME_KEY = 'ennasr-theme';

/** The current theme lives on <html data-theme>. CSS shows the right icon and label. */
export function ThemeToggle({ className }: { className?: string }) {
  const t = useTranslations('nav');

  function toggle(e: React.MouseEvent<HTMLButtonElement>) {
    const root = document.documentElement;
    const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
    const apply = () => {
      root.dataset.theme = next;
      try { localStorage.setItem(THEME_KEY, next); } catch { /* storage blocked: applies to this visit only */ }
    };
    if (!document.startViewTransition || matchMedia('(prefers-reduced-motion: reduce)').matches) return apply();
    const box = e.currentTarget.getBoundingClientRect();
    const x = box.left + box.width / 2;
    const y = box.top + box.height / 2;
    const r = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    document.startViewTransition(() => flushSync(apply)).ready.then(() => {
      root.animate(
        { clipPath: [`circle(0 at ${x}px ${y}px)`, `circle(${r}px at ${x}px ${y}px)`] },
        { duration: 550, easing: 'cubic-bezier(0.22, 1, 0.36, 1)', pseudoElement: '::view-transition-new(root)' },
      );
    }).catch(() => {});
  }

  return (
    <button type="button" onClick={toggle} className={clsx('grid size-11 place-items-center rounded-full transition-colors', className)}>
      <Moon aria-hidden className="size-5 dark:hidden" /><Sun aria-hidden className="hidden size-5 dark:block" />
      <span className="sr-only dark:hidden">{t('themeToDark')}</span><span className="sr-only hidden dark:block">{t('themeToLight')}</span>
    </button>
  );
}
