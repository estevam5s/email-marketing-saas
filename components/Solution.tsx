'use client';

import { CheckCircle2, Zap, Brain, Shield, BarChart3, Workflow } from 'lucide-react';

const solutions = [
  {
    icon: Brain,
    title: 'IA que escreve por você',
    desc: 'Gere assuntos, conteúdo e CTAs otimizados em segundos. A IA aprende com cada envio.',
  },
  {
    icon: Zap,
    title: 'Envio em massa escalável',
    desc: '10 bilhões de emails enviados com 99.99% de deliverability. Sem gargalos, sem limites.',
  },
  {
    icon: Workflow,
    title: 'Automações visuais',
    desc: 'Workflows drag-and-drop com gatilhos, condições, esperas e ramificações ilimitadas.',
  },
  {
    icon: BarChart3,
    title: 'Analytics em tempo real',
    desc: 'Mapas de calor, CTR, open rate, bounce, spam score e reputação — tudo ao vivo.',
  },
  {
    icon: Shield,
    title: 'Entregabilidade garantida',
    desc: 'SPF, DKIM, DMARC configurados automaticamente. Reputação monitorada 24/7.',
  },
  {
    icon: CheckCircle2,
    title: 'Conformidade automática',
    desc: 'LGPD e GDPR nativos. Consentimento, opt-out, auditoria e exportação de dados.',
  },
];

export default function Solution() {
  return (
    <section className="section-gap">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="max-w-3xl anime-reveal">
          <div className="eyebrow text-blue-400/80 mb-4">A SOLUÇÃO</div>
          <h2 className="section-title text-balance">
            Uma plataforma que faz
            <span className="gradient-text-blue"> tudo por você</span>
          </h2>
          <p className="mt-5 text-lg text-white/50 leading-relaxed text-pretty">
            Da criação ao envio, da segmentação ao analytics — a MailFlow automatiza
            cada etapa do seu funil de email marketing com inteligência artificial.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {solutions.map((s) => (
            <div key={s.title} className="feature-card group">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-500/10 border border-blue-500/20 mb-4 group-hover:bg-blue-500/20 transition-colors">
                <s.icon className="h-5 w-5 text-blue-400" />
              </div>
              <h3 className="text-base font-semibold mb-2">{s.title}</h3>
              <p className="text-sm text-white/50 leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
