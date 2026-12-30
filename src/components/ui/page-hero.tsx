import { useTranslations } from 'next-intl';
import type { ReactNode } from 'react';
import type { ImageKey } from '@/data/images';
import { Link } from '@/i18n/navigation';
import { CrescentFrame } from './crescent-frame';
import { Photo } from './photo';

/** Dark opening band shared by inner pages: text beside a picture held by the crescents. */
export function PageHero({ title, intro, image, parent, children }: {
  title: string; intro: string; image: ImageKey; parent?: { href: '/specialities'; label: string }; children?: ReactNode;
}) {
  const t = useTranslations('nav');
  return (
    <section className="night-bg on-night relative overflow-hidden text-white">
      <div className="shell grid items-center gap-x-12 pt-28 pb-14 md:grid-cols-[1fr_minmax(16rem,0.62fr)] md:pt-32 md:pb-16 lg:min-h-[32rem] lg:pt-36">
        <div className="relative z-10 max-w-3xl max-md:order-2">
          <nav aria-label={t('breadcrumb')}>
            <ol className="flex flex-wrap items-center gap-x-2 text-[0.9375rem] text-white/75">
              <li><Link href="/" className="inline-flex min-h-9 items-center underline-offset-4 hover:underline">{t('home')}</Link></li>
              {parent && <li className="flex items-center gap-2"><span aria-hidden>/</span><Link href={parent.href} className="inline-flex min-h-9 items-center underline-offset-4 hover:underline">{parent.label}</Link></li>}
              <li className="flex items-center gap-2" aria-current="page"><span aria-hidden>/</span>{title}</li>
            </ol>
          </nav>
          <h1 className="h-page mt-3">{title}</h1>
          <p className="mt-5 max-w-xl text-lg text-white/85 md:text-xl">{intro}</p>
          {children && <div className="mt-8 flex flex-wrap gap-3">{children}</div>}
        </div>
        <CrescentFrame onNight sway className="mb-6 ms-auto w-[min(58vw,17rem)] max-md:-me-6 md:mb-0 md:w-full md:max-w-[27rem]">
          <Photo image={image} sizes="(min-width: 768px) 20rem, 40vw" priority label={false} />
        </CrescentFrame>
      </div>
    </section>
  );
}
