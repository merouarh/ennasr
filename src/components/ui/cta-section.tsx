import { useTranslations } from 'next-intl';
import { clinic } from '@/config/clinic';
import { WhatsAppButton } from './actions';
import { Crescents } from './crescent-frame';

/** Closing section: the phone numbers are the headline act. */
export function CtaSection() {
  const t = useTranslations();
  return (
    <section className="night-bg on-night relative overflow-hidden text-white">
      <Crescents className="-end-48 -bottom-64 size-[46rem] opacity-20 max-md:-bottom-32 max-md:-end-40 max-md:size-[28rem]" />
      <div className="shell section relative">
        <h2 className="h-section max-w-2xl">{t('cta.title')}</h2>
        <p className="mt-4 max-w-xl text-lg text-white/85">{t('cta.text')}</p>
        <ul className="mt-10 flex flex-col gap-x-16 gap-y-4 lg:flex-row">
          {clinic.phones.map((p) => (
            <li key={p.tel}>
              <a href={`tel:${p.tel}`} aria-label={t('common.callNumber', { number: p.display })} className="font-latin-num num inline-block border-b-4 border-teal/50 pb-1 text-[clamp(2.1rem,1.2rem+4.2vw,4.5rem)] leading-tight font-bold tracking-tight transition-colors hover:border-teal">{p.display}</a>
            </li>
          ))}
        </ul>
        <div className="mt-10 flex flex-wrap gap-3"><WhatsAppButton className="btn-teal" /></div>
      </div>
    </section>
  );
}
