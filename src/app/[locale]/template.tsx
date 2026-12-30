'use client';

import { useEffect, useState, type ReactNode } from 'react';

let navigated = false;

/** Fades pages in after client navigation. The first load is never delayed. */
export default function Template({ children }: { children: ReactNode }) {
  const [animate] = useState(() => navigated);
  useEffect(() => { navigated = true; }, []);
  return <div className={animate ? 'page-in' : undefined}>{children}</div>;
}
