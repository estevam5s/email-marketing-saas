'use client';

import { ReactNode } from 'react';
import { useScrollReveal } from '@/hooks/use-anime';

/**
 * Wraps children and applies anime.js scroll-reveal to
 * any descendant element with class `anime-reveal`.
 * Supports `data-delay` attribute for stagger.
 */
export default function ScrollReveal({ children }: { children: ReactNode }) {
  const ref = useScrollReveal<HTMLDivElement>();
  return (
    <div ref={ref} className="contents">
      {children}
    </div>
  );
}
