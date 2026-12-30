import { Clock, MapPin, PhoneCall, Stethoscope } from 'lucide-react';
import { useLocale, useTranslations } from 'next-intl';
import { clinic, mapLinks, primaryPhone } from '@/config/clinic';
import { specialities } from '@/data/specialities';
import { Link } from '@/i18n/navigation';

const link = 'text-link text-start leading-snug';

export function QuickInfo() {
  const t = useTranslations('home.quick');
  const c = useTranslations('common');
  const nav = useTranslations('nav');
  const locale = useLocale();
  const items = [
    { Icon: Clock, title: t('emergencyTitle'), body: t('emergencyText'), action: <a className={link} href={`tel:${primaryPhone.tel}`}>{c('callShort')}</a> },
    { Icon: MapPin, title: t('addressTitle'), body: clinic.address[locale], action: <a className={link} href={mapLinks.directions} target="_blank" rel="noopener noreferrer">{c('directions')}<span className="sr-only"> {c('newTab')}</span></a> },
    { Icon: Stethoscope, title: t('servicesTitle'), body: t('servicesText', { count: specialities.length }), action: <Link className={link} href="/specialities">{c('learnMore')}</Link> },
    { Icon: PhoneCall, title: t('contactTitle'), body: <>{clinic.phones.map((p) => <span key={p.tel} className="block"><span className="num">{p.display}</span></span>)}</>, action: <Link className={link} href="/contact">{nav('contact')}</Link> },
  ];
  return (
    <section aria-label={t('title')} className="shell relative z-10 -mt-20">
      <ul className="grid overflow-hidden rounded-[1.75rem] rounded-ss-[4.5rem] border border-line bg-surface shadow-lift sm:grid-cols-2 lg:grid-cols-4">
        {items.map(({ Icon, title, body, action }, i) => (
          <li key={title} className={`flex flex-col border-line p-6 lg:p-8 ${i ? 'max-sm:border-t' : 'ps-9 lg:ps-10'} ${i > 1 ? 'sm:max-lg:border-t' : ''} ${i % 2 ? 'sm:max-lg:border-s' : ''} ${i ? 'lg:border-s' : ''}`}>
            <Icon aria-hidden className="size-7 text-accent-ink" strokeWidth={1.75} />
            <h2 className="mt-4 text-xl">{title}</h2>
            <div className="mt-1.5 mb-2 text-muted">{body}</div>
            <div className="mt-auto">{action}</div>
          </li>
        ))}
      </ul>
    </section>
  );
}
