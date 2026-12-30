import clsx from 'clsx';
import { useLocale, useTranslations } from 'next-intl';
import { MedicalIcon } from '@/components/ui/icons';
import { Photo } from '@/components/ui/photo';
import type { ImageKey } from '@/data/images';
import { specialitiesIn, type SpecialityGroup } from '@/data/specialities';
import { Link } from '@/i18n/navigation';

const panels: { group: SpecialityGroup; image: ImageKey; className: string; shape: string }[] = [
  { group: 'family', image: 'pregnancy', className: 'md:col-span-6 lg:col-span-5 lg:row-span-2', shape: 'arc' },
  { group: 'heart', image: 'stethoscope', className: 'md:col-span-6 lg:col-span-7', shape: 'rounded-3xl' },
  { group: 'surgery', image: 'operatingRoom', className: 'md:col-span-3 lg:col-span-4', shape: 'rounded-3xl' },
  { group: 'diagnosis', image: 'testTubes', className: 'md:col-span-3 lg:col-span-3', shape: 'rounded-3xl' },
];

export function SpecialitiesPreview() {
  const t = useTranslations();
  const locale = useLocale();
  return (
    <section className="bg-tint">
      <div className="shell section">
        <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-4">
          <div><h2 className="h-section">{t('home.specialities.title')}</h2><p className="lead mt-3">{t('home.specialities.text')}</p></div>
          <Link href="/specialities" className="text-link">{t('home.specialities.link')}</Link>
        </div>
        <div className="mt-10 grid gap-4 md:grid-cols-6 lg:grid-cols-12 lg:gap-5">
          {panels.map(({ group, image, className, shape }) => (
            <article key={group} className={clsx('on-night group relative isolate flex min-h-80 flex-col justify-end overflow-hidden bg-navy p-6 text-white lg:p-8', shape, group === 'family' && 'min-h-[30rem]', className)}>
              <div className="absolute inset-0 -z-20 transition-transform duration-700 ease-out group-hover:scale-105"><Photo image={image} sizes="(min-width: 1024px) 45vw, 100vw" label={false} decorative /></div>
              <div aria-hidden className="absolute inset-0 -z-10 bg-linear-to-t from-navy via-navy/80 to-navy/15" />
              <h3 className="text-2xl lg:text-3xl">{t(`specialities.groups.${group}.title`)}</h3>
              <p className="mt-1.5 text-white/85">{t(`specialities.groups.${group}.text`)}</p>
              <ul className="mt-5 flex flex-wrap gap-2">
                {specialitiesIn(group).map((s) => (
                  <li key={s.slug}>
                    <Link href={{ pathname: '/specialities/[slug]', params: { slug: s.slug } }} className="flex min-h-11 items-center gap-2 rounded-full bg-white/15 px-4 py-1.5 font-medium backdrop-blur-md transition-colors hover:bg-white hover:text-navy">
                      <MedicalIcon name={s.icon} className="size-[1.125rem] shrink-0" />{s.title[locale]}
                    </Link>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
