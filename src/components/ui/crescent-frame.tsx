import clsx from 'clsx';
import type { ReactNode } from 'react';

/**
 * Brand device: the two crescents of the logo, scaled up to hold a round picture.
 * Paths are traced from the logo's geometry, in a view box cropped to the mark.
 */
export function CrescentFrame({ children, className, onNight = false, sway = false }: {
  children: ReactNode; className?: string; onNight?: boolean; sway?: boolean;
}) {
  return (
    <div className={clsx('relative aspect-square', className)}>
      <div className="lens-in absolute left-[13.5%] top-[14.6%] size-[68.3%] overflow-hidden rounded-full">{children}</div>
      <svg viewBox="0 0 820 820" aria-hidden className={clsx('pointer-events-none absolute inset-0 size-full overflow-visible', sway && 'arc-sway')}>
        <g>
          <path className="arc-group arc-teal fill-teal" d="M601 187A314 314 0 1 0 349 697A298 298 0 1 1 601 187Z" />
          <path className={clsx('arc-group arc-indigo', onNight ? 'fill-[#8583cf]' : 'fill-indigo dark:fill-[#8583cf]')} d="M412 38A372 372 0 1 1 113 637A356 356 0 1 0 412 38Z" />
        </g>
      </svg>
    </div>
  );
}

/** Same crescents without a picture, for backgrounds. */
export function Crescents({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 820 820" aria-hidden className={clsx('pointer-events-none absolute', className)}>
      <g>
        <path className="fill-teal" d="M601 187A314 314 0 1 0 349 697A298 298 0 1 1 601 187Z" />
        <path className="fill-[#8583cf]" d="M412 38A372 372 0 1 1 113 637A356 356 0 1 0 412 38Z" />
      </g>
    </svg>
  );
}
