'use client';

import { useEffect, useRef } from 'react';

const logos = [
  'Nebula', 'Quantic', 'Vertex', 'Helios', 'Lumen', 'Cobalt', 'Apex', 'Strata', 'Nimbus', 'Orbit',
];

export default function LogoStrip() {
  const trackRef = useRef<HTMLDivElement>(null);

  return (
    <section className="py-14 border-y border-white/5 bg-white/[0.01]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <p className="text-center text-xs text-white/40 mono-label mb-8">
          Mais de 500 mil empresas confiam na MailFlow
        </p>
        <div className="marquee-container">
          <div className="flex items-center gap-12 animate-marquee" style={{ width: 'max-content' }}>
            {[...logos, ...logos].map((logo, i) => (
              <div
                key={i}
                className="flex items-center gap-2 text-white/30 hover:text-white/60 transition-colors whitespace-nowrap"
              >
                <div className="h-6 w-6 rounded-md bg-white/10 flex items-center justify-center">
                  <div className="h-2.5 w-2.5 rounded-sm bg-white/40" />
                </div>
                <span className="text-lg font-semibold tracking-tight">{logo}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
