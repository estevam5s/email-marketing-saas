'use client';

import { BarChart3, Eye, Mail, MousePointer, TrendingUp, AlertCircle, Activity, Flame } from 'lucide-react';

export default function AnalyticsSection() {
  return (
    <section id="analytics" className="section-gap">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="max-w-3xl mb-12 anime-reveal">
          <div className="eyebrow text-emerald-400/80 mb-4">ANALYTICS</div>
          <h2 className="section-title text-balance">
            Métricas que importam,
            <span className="gradient-text-blue"> em tempo real</span>
          </h2>
          <p className="mt-5 text-lg text-white/50 leading-relaxed text-pretty">
            Mapas de calor, CTR, open rate, bounce, spam score, reputação do domínio.
            Dashboards customizáveis com exportação em CSV, JSON e PDF.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {/* Big chart card */}
          <div className="lg:col-span-2 glass-strong rounded-2xl p-6">
            <div className="flex items-center justify-between mb-5">
              <div>
                <div className="text-xs text-white/40 mono-label mb-1">PERFORMANCE</div>
                <h3 className="text-base font-semibold">Últimos 30 dias</h3>
              </div>
              <div className="flex gap-1.5">
                <span className="badge badge-blue">Aberturas 68%</span>
                <span className="badge badge-purple">Cliques 24%</span>
              </div>
            </div>

            <svg viewBox="0 0 600 220" className="w-full h-56">
              <defs>
                <linearGradient id="ag1" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#60a5fa" stopOpacity="0.5" />
                  <stop offset="100%" stopColor="#60a5fa" stopOpacity="0" />
                </linearGradient>
                <linearGradient id="ag2" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#a78bfa" stopOpacity="0.4" />
                  <stop offset="100%" stopColor="#a78bfa" stopOpacity="0" />
                </linearGradient>
              </defs>
              {[0, 44, 88, 132, 176, 220].map((y) => (
                <line key={y} x1="0" y1={y} x2="600" y2={y} stroke="rgba(255,255,255,0.04)" />
              ))}
              <path
                d="M0,160 C60,140 120,100 180,90 C240,80 300,110 360,70 C420,40 480,60 540,30 L600,30 L600,220 L0,220 Z"
                fill="url(#ag1)"
              />
              <path
                d="M0,160 C60,140 120,100 180,90 C240,80 300,110 360,70 C420,40 480,60 540,30 L600,30"
                fill="none" stroke="#60a5fa" strokeWidth="2.5"
              />
              <path
                d="M0,190 C60,180 120,170 180,160 C240,150 300,165 360,140 C420,115 480,125 540,100 L600,100 L600,220 L0,220 Z"
                fill="url(#ag2)"
              />
              <path
                d="M0,190 C60,180 120,170 180,160 C240,150 300,165 360,140 C420,115 480,125 540,100 L600,100"
                fill="none" stroke="#a78bfa" strokeWidth="2.5"
              />
              {/* Dots */}
              <circle cx="540" cy="30" r="4" fill="#60a5fa" />
              <circle cx="540" cy="100" r="4" fill="#a78bfa" />
            </svg>

            <div className="grid grid-cols-4 gap-3 mt-5 pt-5 border-t border-white/8">
              {[
                { icon: Mail, label: 'Enviados', value: '2.4M' },
                { icon: Eye, label: 'Abertos', value: '1.6M' },
                { icon: MousePointer, label: 'Cliques', value: '595K' },
                { icon: TrendingUp, label: 'Conversões', value: '8.4K' },
              ].map((m) => (
                <div key={m.label}>
                  <m.icon className="h-4 w-4 text-white/40 mb-1.5" />
                  <div className="text-lg font-bold">{m.value}</div>
                  <div className="text-xs text-white/40">{m.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Heatmap */}
          <div className="glass-strong rounded-2xl p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <Flame className="h-4 w-4 text-orange-400" />
                <span className="text-sm font-medium">Mapa de calor</span>
              </div>
            </div>
            <div className="space-y-1.5">
              {[
                { w: '95%', c: 'bg-red-500/80' },
                { w: '88%', c: 'bg-orange-500/70' },
                { w: '76%', c: 'bg-amber-500/60' },
                { w: '62%', c: 'bg-yellow-500/50' },
                { w: '48%', c: 'bg-emerald-500/40' },
                { w: '35%', c: 'bg-blue-500/30' },
                { w: '22%', c: 'bg-blue-500/20' },
                { w: '12%', c: 'bg-white/10' },
              ].map((row, i) => (
                <div key={i} className="flex items-center gap-2">
                  <div className="flex-1 h-6 rounded relative overflow-hidden bg-white/5">
                    <div
                      className={`h-full ${row.c} rounded transition-all`}
                      style={{ width: row.w }}
                    />
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-4 text-xs text-white/40">
              Cliques por seção do email
            </div>
          </div>
        </div>

        {/* KPI strip */}
        <div className="mt-4 grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { icon: Activity, label: 'Open Rate', value: '68.2%', trend: '+5.1%', color: 'text-emerald-400' },
            { icon: MousePointer, label: 'CTR', value: '24.8%', trend: '+3.2%', color: 'text-emerald-400' },
            { icon: AlertCircle, label: 'Bounce Rate', value: '0.4%', trend: '-0.2%', color: 'text-emerald-400' },
            { icon: TrendingUp, label: 'Spam Score', value: '2/10', trend: '-1', color: 'text-emerald-400' },
          ].map((kpi) => (
            <div key={kpi.label} className="feature-card">
              <div className="flex items-center justify-between mb-2">
                <kpi.icon className="h-4 w-4 text-white/50" />
                <span className={`text-xs ${kpi.color}`}>{kpi.trend}</span>
              </div>
              <div className="text-2xl font-bold">{kpi.value}</div>
              <div className="text-xs text-white/40">{kpi.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
