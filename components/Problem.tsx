'use client';

import { useEffect, useRef } from 'react';
import { AlertTriangle, Clock, X, Mail, TrendingDown, ShieldAlert } from 'lucide-react';

const problems = [
  {
    icon: Clock,
    title: 'Criação manual demorada',
    desc: 'Horas perdidas escrevendo emails, ajustando templates e revisando conteúdo sem ajuda inteligente.',
  },
  {
    icon: TrendingDown,
    title: 'Baixa entregabilidade',
    desc: 'Emails caindo em spam, reputação do domínio comprometida e baixas taxas de abertura.',
  },
  {
    icon: AlertTriangle,
    title: 'Falta de segmentação',
    desc: 'Envios genéricos para listas inteiras, sem personalização, sem critérios, sem inteligência.',
  },
  {
    icon: ShieldAlert,
    title: 'Conformidade complexa',
    desc: 'LGPD, GDPR, SPF, DKIM, DMARC — configurar tudo isso manualmente é um pesadelo.',
  },
];

export default function Problem() {
  return (
    <section className="section-gap">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="max-w-3xl anime-reveal">
          <div className="eyebrow text-red-400/70 mb-4">O PROBLEMA</div>
          <h2 className="section-title text-balance">
            Email marketing tradicional é
            <span className="text-red-400/80"> lento, caro e ineficiente</span>
          </h2>
          <p className="mt-5 text-lg text-white/50 leading-relaxed text-pretty">
            As ferramentas legadas travam times em processos manuais, entregabilidade incerta
            e analytics superficial. Resultado: campanhas que não convertem.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {problems.map((p) => (
            <div
              key={p.title}
              className="feature-card group"
              style={{ borderColor: 'rgba(239,68,68,0.1)' }}
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-red-500/10 border border-red-500/20 mb-4">
                <p.icon className="h-5 w-5 text-red-400" />
              </div>
              <h3 className="text-base font-semibold mb-2">{p.title}</h3>
              <p className="text-sm text-white/50 leading-relaxed">{p.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
