import clsx from 'clsx';
import { useTranslations } from 'next-intl';
import { clinic } from '@/config/clinic';
import { FacebookIcon, InstagramIcon } from './icons';

export function SocialLinks({ className, tone = 'night' }: { className?: string; tone?: 'night' | 'light' }) {
  const t = useTranslations('common');
  const items = [{ key: 'instagram', Icon: InstagramIcon }, { key: 'facebook', Icon: FacebookIcon }] as const;
  return (
    <ul className={clsx('flex flex-wrap gap-3', className)}>
      {items.map(({ key, Icon }) => (
        <li key={key}>
          <a href={clinic.social[key]} target="_blank" rel="noopener noreferrer" className={clsx('inline-flex min-h-11 items-center gap-2.5 rounded-full border px-4 font-medium transition-colors', tone === 'night' ? 'border-white/30 hover:bg-white hover:text-navy' : 'border-control hover:bg-tint')}>
            <Icon className="size-5" />{t(key)}<span className="sr-only">{t('newTab')}</span>
          </a>
        </li>
      ))}
    </ul>
  );
}
