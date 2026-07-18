'use client';

import { useState } from 'react';
import { Check, ArrowRight, Sparkles, Zap, Building2, Star } from 'lucide-react';
import Navbar from '@/components/Navbar';
import AnimatedBackground from '@/components/AnimatedBackground';
import Footer from '@/components/Footer';

const plans = [
  {
    name: 'Free',
    icon: Star,
    price: { monthly: 0, yearly: 0 },
    desc: 'Para começar e testar a plataforma',
    features: [
      '1.000 emails/mês',
      '500 contatos',
      'Editor drag-and-drop',
      '50 templates',
      'Automações básicas',
      'Analytics essencial',
      'Suporte por email',
    ],
    cta: 'Começar grátis',
    highlight: false,
  },
  {
    name: 'Pro',
    icon: Zap,
    price: { monthly: 99, yearly: 79 },
    desc: 'Para times em crescimento',
    features: [
      'Emails ilimitados',
      'Até 25K contatos',
      'Todos os editores',
      '200+ templates',
      'Automações ilimitadas',
      'IA Studio completo',
      'Testes A/B',
      'Segmentação avançada',
      'Analytics completo',
      'SPF/DKIM/DMARC',
      'Suporte prioritário',
    ],
    cta: 'Assinar Pro',
    highlight: true,
  },
  {
    name: 'Business',
    icon: Building2,
    price: { monthly: 299, yearly: 249 },
    desc: 'Para empresas estabelecidas',
    features: [
      'Tudo do Pro',
      'Até 100K contatos',
      'Multi workspace',
      'White label',
      'Time & permissões',
      'API + Webhooks',
      'SMTP Relay',
      'Integrações premium',
      'Relatórios automáticos',
      'Suporte 24/7',
    ],
    cta: 'Falar com vendas',
    highlight: false,
  },
  {
    name: 'Enterprise',
    icon: Sparkles,
    price: { monthly: null, yearly: null },
    desc: 'Para operações de grande escala',
    features: [
      'Tudo do Business',
      'Contatos ilimitados',
      'SLA garantido',
      'Gerente dedicado',
      'Onboarding customizado',
      'SSO & SAML',
      'DPA & DPIA',
      'Infra dedicada',
      'Auditoria completa',
      'Suporte em português',
    ],
    cta: 'Contatar vendas',
    highlight: false,
  },
];

export default function PricingPage() {
  const [yearly, setYearly] = useState(true);

  return (
    <>
      <AnimatedBackground />
      <Navbar />
      <main className="relative z-10 pt-32 pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          {/* Header */}
          <div className="text-center max-w-3xl mx-auto mb-12">
            <div className="eyebrow text-lime-400/80 mb-4">PREÇOS</div>
            <h1 className="display-title text-balance">
              Planos que <span className="gradient-text-blue">escalam</span> com você
            </h1>
            <p className="mt-6 text-lg text-white/50 text-pretty">
              Comece grátis. Faça upgrade quando precisar. Sem taxas escondidas,
              sem contrato, sem surpresas.
            </p>

            {/* Billing toggle */}
            <div className="mt-8 inline-flex items-center gap-3 glass rounded-full p-1">
              <button
                onClick={() => setYearly(false)}
                className={`px-5 py-2 rounded-full text-sm font-medium transition-colors ${!yearly ? 'bg-white text-black' : 'text-white/60'}`}
              >
                Mensal
              </button>
              <button
                onClick={() => setYearly(true)}
                className={`px-5 py-2 rounded-full text-sm font-medium transition-colors ${yearly ? 'bg-white text-black' : 'text-white/60'}`}
              >
                Anual
                <span className="ml-2 badge badge-lime" style={{ padding: '1px 6px', fontSize: 9 }}>-20%</span>
              </button>
            </div>
          </div>

          {/* Plans grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {plans.map((plan) => (
              <div
                key={plan.name}
                className={`pricing-card rounded-3xl p-8 ${
                  plan.highlight
                    ? 'glass-strong border-2 border-lime-400/40 glow-lime relative'
                    : 'glass border border-white/8'
                }`}
              >
                {plan.highlight && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <span className="badge badge-lime" style={{ padding: '4px 14px', fontSize: 11 }}>
                      <Sparkles className="h-3 w-3" />
                      MAIS POPULAR
                    </span>
                  </div>
                )}

                <div className="flex items-center gap-2 mb-2">
                  <div className={`flex h-9 w-9 items-center justify-center rounded-xl ${
                    plan.highlight ? 'bg-lime-400/20' : 'bg-white/5'
                  }`}>
                    <plan.icon className={`h-5 w-5 ${plan.highlight ? 'text-lime-400' : 'text-white/60'}`} />
                  </div>
                  <h3 className="text-lg font-bold">{plan.name}</h3>
                </div>
                <p className="text-xs text-white/40 mb-6">{plan.desc}</p>

                {/* Price */}
                <div className="mb-6">
                  {plan.price.monthly === null ? (
                    <div>
                      <span className="text-3xl font-bold">Sob consulta</span>
                      <div className="text-xs text-white/40 mt-1">Contato com vendas</div>
                    </div>
                  ) : (
                    <div className="flex items-end gap-1">
                      <span className="text-4xl font-bold">
                        R$ {yearly ? plan.price.yearly : plan.price.monthly}
                      </span>
                      <span className="text-sm text-white/40 mb-1">/mês</span>
                    </div>
                  )}
                  {yearly && plan.price.monthly !== null && plan.price.monthly > 0 && (
                    <div className="text-xs text-lime-400 mt-1">
                      Economize R$ {(plan.price.monthly - plan.price.yearly) * 12}/ano
                    </div>
                  )}
                </div>

                {/* CTA */}
                <button className={`pricing-cta btn-pill w-full justify-center mb-6 transition-colors ${
                  plan.highlight ? 'btn-primary' : 'btn-secondary'
                }`}>
                  {plan.cta}
                  <ArrowRight className="h-4 w-4" />
                </button>

                {/* Features */}
                <ul className="space-y-3">
                  {plan.features.map((f, i) => (
                    <li key={i} className="flex items-start gap-2.5 text-sm text-white/70">
                      <Check className="h-4 w-4 text-lime-400 mt-0.5 shrink-0" />
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* FAQ teaser */}
          <div className="mt-20 text-center">
            <p className="text-sm text-white/40">
              Precisa de algo customizado? <a href="#" className="text-lime-400 hover:underline">Fale com nosso time</a>
            </p>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
