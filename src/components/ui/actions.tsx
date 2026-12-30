import clsx from 'clsx';
import { Phone } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { primaryPhone, whatsappLink } from '@/config/clinic';
import { WhatsAppIcon } from './icons';

export function CallButton({ className = 'btn-teal' }: { className?: string }) {
  const t = useTranslations('common');
  return <a href={`tel:${primaryPhone.tel}`} className={clsx('btn', className)}><Phone aria-hidden />{t('call')}</a>;
}

/** Renders nothing if no WhatsApp number is configured. */
export function WhatsAppButton({ className = 'btn-ghost' }: { className?: string }) {
  const t = useTranslations('common');
  const url = whatsappLink(t('whatsappGreeting'));
  if (!url) return null;
  return (
    <a href={url} target="_blank" rel="noopener noreferrer" className={clsx('btn', className)}>
      <WhatsAppIcon />{t('whatsapp')}<span className="sr-only">{t('newTab')}</span>
    </a>
  );
}
