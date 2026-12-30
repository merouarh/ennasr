import clsx from 'clsx';
import Image from 'next/image';
import mark from '../../../public/logo/ennasr-mark.png';

/** The original mark on its original white ground, so it reads the same in both themes. */
export function Logo({ className, glow = true }: { className?: string; glow?: boolean }) {
  return (
    <span className={clsx('relative block shrink-0', className)}>
      {glow && <span aria-hidden className="logo-glow absolute inset-0 rounded-full bg-teal blur-md" />}
      <Image src={mark} alt="" sizes="96px" loading="eager" className="logo-float relative size-full rounded-full" />
    </span>
  );
}
