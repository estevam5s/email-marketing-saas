'use client';

import { useEffect, useRef, useState } from 'react';

const stats = [
  { value: 99.99, suffix: '%', label: 'Deliverability', decimals: 2 },
  { value: 10, suffix: 'B', label: 'Emails enviados', decimals: 0 },
  { value: 500, suffix: 'K', label: 'Empresas ativas', decimals: 0 },
  { value: 120, suffix: '+', label: 'Países atendidos', decimals: 0 },
  { value: 99.98, suffix: '%', label: 'Uptime garantido', decimals: 2 },
];

function useCountUp(target: number, decimals: number, duration = 2000) {
  const [value, setValue] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !started.current) {
          started.current = true;
          const start = performance.now();
          const tick = (now: number) => {
            const p = Math.min((now - start) / duration, 1);
            const eased = 1 - Math.pow(1 - p, 3);
            setValue(target * eased);
            if (p < 1) requestAnimationFrame(tick);
            else setValue(target);
          };
          requestAnimationFrame(tick);
        }
      },
      { threshold: 0.3 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [target, duration]);

  return { value: value.toFixed(decimals), ref };
}

function StatItem({ stat, index }: { stat: typeof stats[0]; index: number }) {
  const { value, ref } = useCountUp(stat.value, stat.decimals);
  return (
    <div
      ref={ref}
      className="text-center sm:text-left"
      style={{ animationDelay: `${index * 100}ms` }}
    >
      <div className="stat-number gradient-text-blue">
        {value}
        <span className="text-white/40">{stat.suffix}</span>
      </div>
      <div className="mt-2 text-sm text-white/50">{stat.label}</div>
    </div>
  );
}

export default function Stats() {
  return (
    <section className="section-gap">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 md:gap-4 anime-reveal">
          {stats.map((stat, i) => (
            <StatItem key={stat.label} stat={stat} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
