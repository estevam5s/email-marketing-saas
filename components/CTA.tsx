'use client';

import { ArrowRight, CheckCircle2 } from 'lucide-react';

export default function CTA() {
  return (
    <section className="section-gap">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="relative rounded-3xl overflow-hidden">
          {/* Background */}
          <div
            className="absolute inset-0"
            style={{
              background:
                'radial-gradient(ellipse at 30% 20%, rgba(37,99,235,0.4) 0%, transparent 50%), radial-gradient(ellipse at 70% 80%, rgba(139,92,246,0.3) 0%, transparent 50%), linear-gradient(135deg, #0a0a0a 0%, #050505 100%)',
            }}
          />
          <div
            className="absolute inset-0 opacity-20"
            style={{
              backgroundImage:
                'linear-gradient(to right, rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.05) 1px, transparent 1px)',
              backgroundSize: '40px 40px',
            }}
          />

          <div className="relative px-6 py-16 sm:px-12 sm:py-24 text-center">
            <div className="badge badge-blue mb-6">
              <span className="h-1.5 w-1.5 rounded-full bg-blue-400 animate-pulse" />
              Disponível agora
            </div>

            <h2 className="display-title text-balance max-w-3xl mx-auto">
              <span className="gradient-text">Comece a enviar</span>
              <br />
              em 5 minutos
            </h2>

            <p className="mt-6 text-lg text-white/60 max-w-xl mx-auto text-pretty">
              Crie sua conta gratuita, importe seus contatos e dispare a primeira
              campanha ainda hoje. Sem cartão, sem contrato, sem fricção.
            </p>

            <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-3">
              <a href="#" className="btn-pill btn-primary group text-base" style={{ padding: '14px 28px' }}>
                Começar grátis agora
                <ArrowRight className="h-4 w-4 group-hover:translate-x-0.5 transition-transform" />
              </a>
              <a href="#" className="btn-pill btn-secondary text-base" style={{ padding: '14px 28px' }}>
                Falar com vendas
              </a>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-white/40">
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400/70" />
                14 dias de Pro grátis
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400/70" />
                Cancele quando quiser
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400/70" />
                Suporte em português
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
