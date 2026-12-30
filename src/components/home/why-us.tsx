import { Clock, Cpu, HandHeart, ShieldCheck, Timer, UsersRound } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { Counter } from '@/components/ui/counter';
import { stats } from '@/data/stats';

const features = [
  { key: 'availability', Icon: Clock }, { key: 'professionals', Icon: UsersRound }, { key: 'technology', Icon: Cpu },
  { key: 'speed', Icon: Timer }, { key: 'comfort', Icon: HandHeart }, { key: 'safety', Icon: ShieldCheck },
] as const;

export function WhyUs() {
  const t = useTranslations('home');
  const shown = stats.filter((s) => s.value !== null);
  return (
    <section className="shell section">
      <div className="grid gap-x-16 gap-y-10 lg:grid-cols-[0.6fr_1fr]">
        <h2 className="h-section lg:sticky lg:top-32 lg:self-start">{t('why.title')}</h2>
        <ul className="grid gap-x-12 sm:grid-cols-2">
          {features.map(({ key, Icon }) => (
            <li key={key} className="flex gap-5 border-t border-line py-7">
              <span className="grid size-13 shrink-0 place-items-center rounded-full bg-accent-soft text-accent-ink"><Icon aria-hidden className="size-6" strokeWidth={1.75} /></span>
              <div><h3 className="text-xl">{t(`why.items.${key}.title`)}</h3><p className="mt-1.5 text-muted">{t(`why.items.${key}.text`)}</p></div>
            </li>
          ))}
        </ul>
      </div>
      <h2 className="sr-only">{t('stats.title')}</h2>
      <dl className="arc-end mt-14 grid grid-cols-2 gap-px bg-line lg:grid-cols-4">
        {shown.map((s) => (
          <div key={s.key} className="flex flex-col-reverse justify-end bg-tint p-6 lg:p-9">
            <dt className="mt-2 text-muted">{t(`stats.${s.key}`)}</dt>
            <dd className="font-latin-num text-6xl leading-none font-bold text-primary lg:text-7xl"><Counter value={s.value ?? 0} /></dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
