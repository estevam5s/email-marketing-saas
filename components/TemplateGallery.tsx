'use client';

import { Palette, ArrowRight } from 'lucide-react';

const templates = [
  { name: 'Newsletter', category: 'Conteúdo', color: 'from-blue-500 to-indigo-600' },
  { name: 'Promoção', category: 'Vendas', color: 'from-rose-500 to-pink-600' },
  { name: 'Boas-vindas', category: 'Onboarding', color: 'from-emerald-500 to-teal-600' },
  { name: 'Transacional', category: 'Sistema', color: 'from-amber-500 to-orange-600' },
  { name: 'Evento', category: 'Marketing', color: 'from-purple-500 to-violet-600' },
  { name: 'Reativação', category: 'Lifecycle', color: 'from-cyan-500 to-blue-600' },
];

export default function TemplateGallery() {
  return (
    <section className="section-gap">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl anime-reveal">
            <div className="eyebrow text-amber-400/80 mb-4">TEMPLATES</div>
            <h2 className="section-title text-balance">
              Centenas de templates
              <span className="gradient-text-blue"> prontos para usar</span>
            </h2>
            <p className="mt-5 text-lg text-white/50 leading-relaxed text-pretty">
              Templates profissionais para cada ocasião. Personalize com sua marca
              em segundos ou crie do zero.
            </p>
          </div>
          <a href="#" className="btn-pill btn-secondary group shrink-0">
            Ver todos os templates
            <ArrowRight className="h-4 w-4 group-hover:translate-x-0.5 transition-transform" />
          </a>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {templates.map((t) => (
            <div key={t.name} className="group cursor-pointer">
              <div className="aspect-[3/4] rounded-2xl overflow-hidden glass-strong relative card-3d">
                {/* Template preview */}
                <div className={`absolute inset-0 bg-gradient-to-br ${t.color} opacity-20`} />
                <div className="absolute inset-0 p-4 flex flex-col">
                  <div className="h-2 w-12 bg-white/30 rounded-full mb-2" />
                  <div className="h-1.5 w-20 bg-white/20 rounded-full mb-4" />
                  <div className="space-y-1.5 flex-1">
                    <div className="h-1 w-full bg-white/15 rounded-full" />
                    <div className="h-1 w-4/5 bg-white/15 rounded-full" />
                    <div className="h-1 w-3/5 bg-white/15 rounded-full" />
                  </div>
                  <div className="h-6 w-20 bg-white/25 rounded-full mt-2" />
                </div>
                {/* Hover overlay */}
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <span className="text-xs text-white font-medium glass-strong px-3 py-1.5 rounded-full">
                    Usar template
                  </span>
                </div>
              </div>
              <div className="mt-3">
                <div className="text-sm font-medium">{t.name}</div>
                <div className="text-xs text-white/40">{t.category}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
