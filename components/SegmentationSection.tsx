'use client';

import { Target, Users, MapPin, Calendar, ShoppingBag, Mail, Filter, Plus } from 'lucide-react';

const filters = [
  { icon: MapPin, label: 'País', value: 'igual a Brasil', op: 'AND' },
  { icon: Calendar, label: 'Idade', value: 'maior que 25', op: 'AND' },
  { icon: ShoppingBag, label: 'Comprou nos últimos', value: '30 dias', op: 'AND' },
  { icon: Mail, label: 'Abriu campanha', value: 'Promoção Julho', op: 'AND' },
];

export default function SegmentationSection() {
  return (
    <section className="section-gap">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left: visual */}
          <div className="relative order-2 lg:order-1">
            <div className="glass-strong rounded-2xl p-6">
              <div className="flex items-center justify-between mb-5">
                <div className="flex items-center gap-2">
                  <Filter className="h-4 w-4 text-blue-400" />
                  <span className="text-sm font-medium">Segmento: Clientes ativos</span>
                </div>
                <div className="badge badge-blue">
                  <Users className="h-3 w-3" />
                  48.392 contatos
                </div>
              </div>

              {/* Filter builder */}
              <div className="space-y-2">
                {filters.map((f, i) => (
                  <div
                    key={i}
                    className="flex items-center gap-2 glass rounded-xl p-3"
                  >
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-500/10 border border-blue-500/20">
                      <f.icon className="h-4 w-4 text-blue-400" />
                    </div>
                    <div className="flex-1 flex items-center gap-2 text-sm">
                      <span className="text-white/80 font-medium">{f.label}</span>
                      <span className="text-white/30 text-xs px-1.5 py-0.5 rounded bg-white/5">{f.op}</span>
                      <span className="text-white/60">{f.value}</span>
                    </div>
                    <button className="text-white/30 hover:text-red-400 text-xs">×</button>
                  </div>
                ))}

                <button className="w-full flex items-center justify-center gap-2 glass rounded-xl p-3 text-sm text-white/50 hover:text-white hover:bg-white/5 transition-colors border-dashed border border-white/10">
                  <Plus className="h-4 w-4" />
                  Adicionar condição
                </button>
              </div>

              {/* Result preview */}
              <div className="mt-5 pt-5 border-t border-white/8">
                <div className="flex items-center justify-between">
                  <div className="text-xs text-white/40 mono-label">RESULTADO</div>
                  <div className="text-xs text-emerald-400">48.392 contatos · 12% do total</div>
                </div>
                <div className="mt-3 h-2 bg-white/5 rounded-full overflow-hidden">
                  <div className="h-full w-[12%] bg-gradient-to-r from-blue-500 to-blue-400 rounded-full" />
                </div>
              </div>
            </div>
          </div>

          {/* Right: text */}
          <div className="order-1 lg:order-2 anime-reveal">
            <div className="eyebrow text-blue-400/80 mb-4">SEGMENTAÇÃO</div>
            <h2 className="section-title text-balance">
              Filtros inteligentes que
              <span className="gradient-text-blue"> encontram qualquer audiência</span>
            </h2>
            <p className="mt-5 text-lg text-white/50 leading-relaxed text-pretty">
              Segmente por comportamento, dados demográficos, engajamento,
              compras, lifecycle stage e qualquer atributo customizado.
              Listas dinâmicas que se atualizam sozinhas.
            </p>

            <div className="mt-8 grid grid-cols-2 gap-4">
              {[
                { title: 'Comportamental', desc: 'Cliques, aberturas, scrolls, tempo na página' },
                { title: 'Demográfico', desc: 'País, idade, gênero, idioma, cargo' },
                { title: 'Transacional', desc: 'Compras, valor gasto, frequência, recência' },
                { title: 'Lifecycle', desc: 'Novo, ativo, inativo, churn, reativação' },
              ].map((item) => (
                <div key={item.title} className="feature-card">
                  <Target className="h-5 w-5 text-blue-400 mb-2" />
                  <h3 className="text-sm font-semibold mb-1">{item.title}</h3>
                  <p className="text-xs text-white/45">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
