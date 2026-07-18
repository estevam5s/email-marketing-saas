'use client';

import { Sparkles, Bot, FileText, TrendingUp, Mail, Wand2, ArrowRight } from 'lucide-react';

const aiCapabilities = [
  { icon: Bot, title: 'Geração de emails', desc: 'Descreva o objetivo e a IA escreve o email completo — copy, estrutura, CTA.' },
  { icon: Mail, title: 'Assuntos otimizados', desc: '10 variações de subject line otimizadas para abertura, com score preditivo.' },
  { icon: FileText, title: 'Conteúdo inteligente', desc: 'Copywriting que aprende com suas campanhas anteriores e seu tom de voz.' },
  { icon: TrendingUp, title: 'Otimização de conversão', desc: 'A IA ajusta CTAs, layout e timing automaticamente para maximizar conversão.' },
];

export default function AISection() {
  return (
    <section id="ai" className="section-gap relative">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left: visual */}
          <div className="relative">
            <div className="glass-strong rounded-2xl p-6 overflow-hidden">
              <div className="flex items-center justify-between mb-5">
                <div className="flex items-center gap-2">
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-blue-500 to-purple-600">
                    <Sparkles className="h-4 w-4 text-white" />
                  </div>
                  <span className="text-sm font-medium">IA Studio</span>
                </div>
                <div className="badge badge-purple">
                  <Wand2 className="h-3 w-3" />
                  Gerando...
                </div>
              </div>

              {/* Prompt input */}
              <div className="glass rounded-xl p-3 mb-4">
                <div className="text-xs text-white/40 mono-label mb-1.5">BRIEFING</div>
                <div className="text-sm text-white/80">
                  Email de boas-vindas para novos assinantes do plano Pro.
                  Tom amigável, destaque para os recursos de IA.
                </div>
              </div>

              {/* Generated output */}
              <div className="space-y-3">
                <div className="glass rounded-xl p-3 border-l-2 border-blue-500">
                  <div className="text-[10px] text-blue-400 mono-label mb-1">ASSUNTO GERADO · SCORE 94</div>
                  <div className="text-sm text-white/90">Bem-vindo ao MailFlow 🚀 Seus primeiros envios são por nossa conta</div>
                </div>
                <div className="glass rounded-xl p-3 border-l-2 border-emerald-500">
                  <div className="text-[10px] text-emerald-400 mono-label mb-1">PREHEADER</div>
                  <div className="text-sm text-white/90">Comece a criar campanhas com IA em menos de 5 minutos</div>
                </div>
                <div className="glass rounded-xl p-3 border-l-2 border-purple-500">
                  <div className="text-[10px] text-purple-400 mono-label mb-1">CORPO</div>
                  <div className="text-sm text-white/70 leading-relaxed">
                    Olá! Que bom ter você com a gente. Com o plano Pro você tem
                    acesso ao IA Studio, automações ilimitadas e analytics avançado...
                  </div>
                </div>
                <div className="glass rounded-xl p-3 border-l-2 border-amber-500">
                  <div className="text-[10px] text-amber-400 mono-label mb-1">CTA SUGERIDO</div>
                  <div className="text-sm text-white/90">Criar primeira campanha →</div>
                </div>
              </div>

              <div className="mt-4 flex items-center gap-2">
                <button className="btn-pill btn-primary text-xs" style={{ padding: '6px 14px' }}>
                  Usar este email
                </button>
                <button className="btn-pill btn-secondary text-xs" style={{ padding: '6px 14px' }}>
                  Gerar outra versão
                </button>
              </div>
            </div>
          </div>

          {/* Right: text */}
          <div className="anime-reveal">
            <div className="eyebrow text-purple-400/80 mb-4">INTELIGÊNCIA ARTIFICIAL</div>
            <h2 className="section-title text-balance">
              IA que escreve, otimiza e
              <span className="gradient-text-blue"> converte por você</span>
            </h2>
            <p className="mt-5 text-lg text-white/50 leading-relaxed text-pretty">
              Não mais assistência — a IA da MailFlow gera campanhas completas,
              otimiza assuntos, ajusta conteúdo e melhora conversão
              continuamente, aprendendo com cada envio.
            </p>

            <div className="mt-8 space-y-3">
              {aiCapabilities.map((c) => (
                <div key={c.title} className="feature-card flex items-start gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500/20 to-purple-500/20 border border-purple-500/20">
                    <c.icon className="h-5 w-5 text-purple-400" />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold mb-1">{c.title}</h3>
                    <p className="text-xs text-white/50 leading-relaxed">{c.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <a href="#" className="btn-pill btn-primary mt-8 group">
              Experimentar a IA
              <ArrowRight className="h-4 w-4 group-hover:translate-x-0.5 transition-transform" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
