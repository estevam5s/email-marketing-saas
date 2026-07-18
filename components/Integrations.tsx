'use client';

import { Plug, ArrowRight } from 'lucide-react';

const integrations = [
  { name: 'Shopify', letter: 'S', color: 'from-emerald-500 to-green-600' },
  { name: 'Salesforce', letter: 'SF', color: 'from-blue-500 to-blue-600' },
  { name: 'HubSpot', letter: 'H', color: 'from-orange-500 to-amber-600' },
  { name: 'Stripe', letter: 'St', color: 'from-indigo-500 to-purple-600' },
  { name: 'Zapier', letter: 'Z', color: 'from-orange-500 to-red-600' },
  { name: 'Slack', letter: 'Sl', color: 'from-purple-500 to-pink-600' },
  { name: 'Notion', letter: 'N', color: 'from-gray-600 to-gray-800' },
  { name: 'Airtable', letter: 'A', color: 'from-amber-500 to-yellow-600' },
  { name: 'Segment', letter: 'Se', color: 'from-emerald-500 to-teal-600' },
  { name: 'Pipedrive', letter: 'P', color: 'from-green-500 to-emerald-600' },
  { name: 'WordPress', letter: 'W', color: 'from-blue-500 to-indigo-600' },
  { name: 'Webflow', letter: 'Wf', color: 'from-blue-400 to-cyan-600' },
];

export default function Integrations() {
  return (
    <section id="integrations" className="section-gap">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl anime-reveal">
            <div className="eyebrow text-cyan-400/80 mb-4">INTEGRAÇÕES</div>
            <h2 className="section-title text-balance">
              Conecte com as ferramentas
              <span className="gradient-text-blue"> que você já usa</span>
            </h2>
            <p className="mt-5 text-lg text-white/50 leading-relaxed text-pretty">
              200+ integrações nativas. CRM, e-commerce, analytics, automação.
              Tudo sincronizado em tempo real.
            </p>
          </div>
          <a href="#" className="btn-pill btn-secondary group shrink-0">
            Ver todas
            <ArrowRight className="h-4 w-4 group-hover:translate-x-0.5 transition-transform" />
          </a>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {integrations.map((int) => (
            <div key={int.name} className="feature-card group flex flex-col items-center text-center">
              <div className={`h-12 w-12 rounded-xl bg-gradient-to-br ${int.color} flex items-center justify-center text-white font-bold text-sm mb-3 group-hover:scale-110 transition-transform`}>
                {int.letter}
              </div>
              <div className="text-xs font-medium">{int.name}</div>
            </div>
          ))}
        </div>

        <div className="mt-6 text-center">
          <div className="inline-flex items-center gap-2 text-sm text-white/40">
            <Plug className="h-4 w-4" />
            + 188 outras integrações nativas
          </div>
        </div>
      </div>
    </section>
  );
}
