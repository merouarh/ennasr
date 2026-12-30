import { Mail, MapPin, Phone } from 'lucide-react';
import { useLocale, useTranslations } from 'next-intl';
import { Crescents } from '@/components/ui/crescent-frame';
import { Logo } from '@/components/ui/logo';
import { SocialLinks } from '@/components/ui/social-links';
import { clinic, mapLinks } from '@/config/clinic';
import { images } from '@/data/images';
import { specialities } from '@/data/specialities';
import { Link } from '@/i18n/navigation';
import { allNav } from './nav-items';

const hasStock = Object.values(images).some((i) => i.stock);
const link = 'inline-flex min-h-9 items-center py-1 text-white/80 underline-offset-4 hover:text-white hover:underline';

export function Footer() {
  const t = useTranslations();
  const locale = useLocale();
  const [user, domain] = clinic.email.split('@');
  return (
    <footer className="on-night relative overflow-hidden bg-[#0b0a24] pb-28 text-white md:pb-10">
      <Crescents className="-end-52 -top-40 size-[34rem] opacity-[0.07]" />
      <div className="shell relative grid gap-x-10 gap-y-12 pt-16 sm:grid-cols-2 lg:grid-cols-[1.3fr_0.8fr_1.1fr_1.2fr] lg:pt-20">
        <div>
          <Logo className="size-20" glow={false} />
          <p className="mt-5 font-display text-xl font-bold">{clinic.name[locale]}</p>
          <p className="mt-2 max-w-xs text-white/75">{t('footer.tagline')}</p>
          <SocialLinks className="mt-5" />
        </div>
        <nav aria-label={t('footer.clinic')}>
          <h2 className="text-lg">{t('footer.clinic')}</h2>
          <ul className="mt-3">{allNav.map((i) => <li key={i.key}><Link href={i.href} className={link}>{t(`nav.${i.key}`)}</Link></li>)}</ul>
        </nav>
        <nav aria-label={t('footer.care')}>
          <h2 className="text-lg">{t('footer.care')}</h2>
          <ul className="mt-3">{specialities.map((s) => <li key={s.slug}><Link href={{ pathname: '/specialities/[slug]', params: { slug: s.slug } }} className={link}>{s.title[locale]}</Link></li>)}</ul>
        </nav>
        <div>
          <h2 className="text-lg">{t('footer.contact')}</h2>
          <ul className="mt-3 space-y-3 text-white/85">
            {clinic.phones.map((p) => (
              <li key={p.tel}><a href={`tel:${p.tel}`} className="inline-flex min-h-9 items-center gap-3 text-lg font-semibold text-white hover:underline"><Phone aria-hidden className="size-5 text-teal" /><span className="num">{p.display}</span></a></li>
            ))}
            <li><a href={`mailto:${clinic.email}`} className="inline-flex min-h-9 items-center gap-3 hover:underline"><Mail aria-hidden className="size-5 shrink-0 text-teal" /><span dir="ltr">{user}@<wbr />{domain}</span></a></li>
            <li><a href={mapLinks.view} target="_blank" rel="noopener noreferrer" className="inline-flex items-start gap-3 hover:underline"><MapPin aria-hidden className="mt-1 size-5 shrink-0 text-teal" /><span>{clinic.address[locale]}<span className="sr-only"> {t('common.newTab')}</span></span></a></li>
          </ul>
          <p className="mt-4 font-semibold">{t('common.hoursValue')}</p>
        </div>
      </div>
      <div className="shell relative mt-12 space-y-1 text-sm text-white/70">
        <p className="border-t border-white/15 pt-6">{t('footer.disclaimer')}</p>
        {hasStock && <p>{t('footer.stockNote')}</p>}
        <p>{t('footer.rights', { year: String(new Date().getFullYear()) })}</p>
      </div>
    </footer>
  );
}
