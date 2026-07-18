'use client';

import { Star, Quote } from 'lucide-react';

const testimonials = [
  {
    quote: 'Migramos de Mailchimp para a MailFlow e nossa taxa de abertura subiu 34% no primeiro mês. A IA de subject lines é simplesmente absurda.',
    name: 'Marina Costa',
    role: 'Head of Growth',
    company: 'Nebula',
    avatar: 'MC',
    color: 'from-blue-500 to-indigo-600',
  },
  {
    quote: 'O workflow builder é o melhor que já usei. Conseguimos automatizar todo o funil de onboarding em uma tarde. Antes eram semanas.',
    name: 'Rafael Mendes',
    role: 'CMO',
    company: 'Quantic',
    avatar: 'RM',
    color: 'from-emerald-500 to-teal-600',
  },
  {
    quote: 'Entregabilidade impecável. Nossos emails finalmente chegam na caixa de entrada, não no spam. O monitoramento de reputação salva vidas.',
    name: 'Juliana Park',
    role: 'Email Marketing Lead',
    company: 'Vertex',
    avatar: 'JP',
    color: 'from-purple-500 to-pink-600',
  },
  {
    quote: 'A API é um sonho. Documentação clara, SDKs decentes, webhooks em tempo real. Integramos com nosso CRM em um dia.',
    name: 'Diego Hernández',
    role: 'Staff Engineer',
    company: 'Helios',
    avatar: 'DH',
    color: 'from-amber-500 to-orange-600',
  },
  {
    quote: 'Os analytics são outro nível. Mapas de calor em email? Nunca tinha visto. Conseguimos otimizar CTAs que ninguém clicava.',
    name: 'Sophie Laurent',
    role: 'VP Marketing',
    company: 'Lumen',
    avatar: 'SL',
    color: 'from-cyan-500 to-blue-600',
  },
  {
    quote: 'White label perfeito. Nossos clientes pensam que a plataforma é nossa. Multi workspace isola tudo, suporte é rápido.',
    name: 'Anderson Wu',
    role: 'CEO',
    company: 'Cobalt Agency',
    avatar: 'AW',
    color: 'from-rose-500 to-red-600',
  },
];

export default function Testimonials() {
  return (
    <section className="section-gap">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="max-w-3xl mb-12">
          <div className="eyebrow text-amber-400/80 mb-4">DEPOIMENTOS</div>
          <h2 className="section-title text-balance">
            Times que transformaram
            <span className="gradient-text-blue"> seus resultados</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {testimonials.map((t) => (
            <div key={t.name} className="feature-card flex flex-col">
              <Quote className="h-6 w-6 text-white/20 mb-4" />
              <p className="text-sm text-white/80 leading-relaxed flex-1">{t.quote}</p>
              <div className="flex items-center gap-1 mt-4 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                ))}
              </div>
              <div className="flex items-center gap-3 pt-4 border-t border-white/8">
                <div className={`flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br ${t.color} text-white text-xs font-bold`}>
                  {t.avatar}
                </div>
                <div>
                  <div className="text-sm font-medium">{t.name}</div>
                  <div className="text-xs text-white/40">{t.role} · {t.company}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
