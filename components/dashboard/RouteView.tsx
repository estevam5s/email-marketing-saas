'use client';

import { useEffect, useRef } from 'react';
import anime from 'animejs';

/**
 * Wrapper that applies a staggered anime.js entrance to all
 * children with class `route-anim`. Re-runs when `route` changes.
 */
export function RouteView({ route, children }: { route: string; children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const items = el.querySelectorAll('.route-anim');
    if (!items.length) return;
    anime({
      targets: items,
      opacity: [0, 1],
      translateY: [24, 0],
      duration: 600,
      delay: anime.stagger(50, { start: 80 }),
      easing: 'easeOutCubic',
    });
  }, [route]);

  return <div ref={ref}>{children}</div>;
}
