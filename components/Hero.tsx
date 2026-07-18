'use client';

import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Play, Mail, Send, Users, BarChart3, Workflow, Sparkles, CheckCircle2, TrendingUp, Zap } from 'lucide-react';
import { useHeroLoad } from '@/hooks/use-anime';

export default function Hero() {
  const heroRef = useRef<HTMLDivElement>(null);
  const mockupRef = useRef<HTMLDivElement>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useHeroLoad();

  useEffect(() => {
    const handleMouse = (e: MouseEvent) => {
      if (!heroRef.current) return;
      const rect = heroRef.current.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      setMousePos({ x, y });
    };
    const el = heroRef.current;
    el?.addEventListener('mousemove', handleMouse);
    return () => el?.removeEventListener('mousemove', handleMouse);
  }, []);

  return (
    <section ref={heroRef} className="relative pt-32 pb-20 sm:pt-40 sm:pb-28 overflow-hidden">
      {/* Grid background (hero.md style) */}
      <div className="absolute inset-0 grid-bg-blue opacity-40 pointer-events-none" />
      {/* Gradient orbs */}
      <div className="absolute top-[10%] left-[10%] w-[500px] h-[500px] rounded-full opacity-30 animate-float pointer-events-none" style={{ background: 'radial-gradient(circle, rgba(0,56,255,0.5) 0%, transparent 70%)', filter: 'blur(60px)' }} />
      <div className="absolute bottom-[10%] right-[10%] w-[400px] h-[400px] rounded-full opacity-20 animate-float-reverse pointer-events-none" style={{ background: 'radial-gradient(circle, rgba(204,255,0,0.4) 0%, transparent 70%)', filter: 'blur(70px)' }} />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        {/* Announcement pill */}
        <div className="flex justify-center mb-8">
          <a href="#" data-hero="pill" className="group inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-xs text-white/70 hover:text-white transition-colors opacity-0">
            <span className="badge badge-lime" style={{ padding: '2px 8px', fontSize: 10 }}>NOVO</span>
            <span>IA Studio — gera campanhas completas</span>
            <ArrowRight className="h-3 w-3 group-hover:translate-x-0.5 transition-transform" />
          </a>
        </div>

        {/* Headline — hero.md bold uppercase style */}
        <div className="max-w-5xl mx-auto text-center">
          <h1 className="display-title text-balance">
            <span data-hero="title-line" className="block opacity-0">Email marketing</span>
            <span data-hero="title-line" className="block opacity-0 gradient-text-blue">com inteligência artificial</span>
          </h1>
          <p data-hero="subtitle" className="mt-8 text-lg sm:text-xl text-white/60 leading-relaxed max-w-2xl mx-auto text-pretty opacity-0">
            Crie, automatize e analise campanhas profissionais em minutos.
            Da criação com IA ao envio em massa, da segmentação ao analytics —
            tudo em uma plataforma única.
          </p>

          {/* CTAs */}
          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-3">
            <a href="#" data-hero="cta" className="btn-pill btn-primary group opacity-0">
              Começar grátis
              <ArrowRight className="h-4 w-4 group-hover:translate-x-0.5 transition-transform" />
            </a>
            <a href="#" data-hero="cta" className="btn-pill btn-outline-white group opacity-0">
              <Play className="h-3.5 w-3.5" />
              Ver demonstração
            </a>
          </div>

          {/* Trust line */}
          <div data-hero="trust" className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-white/40 opacity-0">
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="h-3.5 w-3.5 text-lime-400" />
              Sem cartão de crédito
            </span>
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="h-3.5 w-3.5 text-lime-400" />
              14 dias grátis
            </span>
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="h-3.5 w-3.5 text-lime-400" />
              Setup em 5 minutos
            </span>
          </div>
        </div>

        {/* Mockup — 3D dashboard */}
        <div ref={mockupRef} className="mt-16 sm:mt-20 perspective-1000" style={{ transformStyle: 'preserve-3d' }}>
          <div
            data-hero="mockup"
            className="relative mx-auto max-w-6xl opacity-0"
            style={{
              transform: `rotateX(${5 + mousePos.y * 4}deg) rotateY(${mousePos.x * -6}deg)`,
              transition: 'transform 0.1s ease-out',
              transformStyle: 'preserve-3d',
            }}
          >
            {/* Glow */}
            <div className="absolute -inset-10 -z-10 opacity-50" style={{ background: 'radial-gradient(ellipse at center, rgba(0,56,255,0.5) 0%, transparent 70%)', filter: 'blur(40px)' }} />

            {/* Dashboard window */}
            <div className="glass-strong rounded-2xl overflow-hidden shadow-2xl shadow-blue-500/20 border border-white/10">
              {/* Chrome */}
              <div className="flex items-center justify-between px-4 py-3 border-b border-white/8 bg-white/[0.02]">
                <div className="flex items-center gap-1.5">
                  <div className="h-3 w-3 rounded-full bg-red-400/70" />
                  <div className="h-3 w-3 rounded-full bg-yellow-400/70" />
                  <div className="h-3 w-3 rounded-full bg-green-400/70" />
                </div>
                <div className="flex items-center gap-2 text-xs text-white/40 mono-label">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  app.mailflow.io/dashboard
                </div>
                <div className="w-12" />
              </div>

              {/* Dashboard body */}
              <div className="flex">
                {/* Sidebar */}
                <div className="hidden md:flex flex-col w-56 border-r border-white/8 bg-white/[0.01] p-4 gap-1">
                  <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-white/5">
                    <Mail className="h-4 w-4 text-blue-400" />
                    <span className="text-sm font-medium">Campanhas</span>
                  </div>
                  {[
                    { icon: Send, label: 'Envios' },
                    { icon: Users, label: 'Contatos' },
                    { icon: Workflow, label: 'Automações' },
                    { icon: BarChart3, label: 'Analytics' },
                    { icon: Sparkles, label: 'IA Studio' },
                  ].map((item) => (
                    <div key={item.label} className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm text-white/50 hover:text-white hover:bg-white/5 transition-colors">
                      <item.icon className="h-4 w-4" />
                      {item.label}
                    </div>
                  ))}
                  <div className="mt-auto pt-4">
                    <div className="glass rounded-xl p-3">
                      <div className="text-xs text-white/60 mb-2">Reputação do domínio</div>
                      <div className="flex items-end gap-1">
                        <span className="text-2xl font-bold text-lime-400">98</span>
                        <span className="text-xs text-white/40 mb-1">/100</span>
                      </div>
                      <div className="h-1.5 bg-white/10 rounded-full mt-2 overflow-hidden">
                        <div className="h-full w-[98%] bg-gradient-to-r from-lime-400 to-lime-300 rounded-full" />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Main */}
                <div className="flex-1 p-5 bg-gradient-to-br from-white/[0.02] to-transparent">
                  <div className="flex items-center justify-between mb-5">
                    <div>
                      <div className="text-xs text-white/40 mono-label mb-1">DASHBOARD</div>
                      <h3 className="text-lg font-semibold">Visão geral</h3>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="badge badge-green">
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" /> Ativo
                      </div>
                      <div className="glass rounded-lg px-3 py-1.5 text-xs text-white/60">Últimos 30 dias</div>
                    </div>
                  </div>

                  {/* KPIs */}
                  <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-5">
                    {[
                      { label: 'Emails enviados', value: '2.4M', change: '+12%', icon: Send },
                      { label: 'Taxa de abertura', value: '68.2%', change: '+5.1%', icon: Mail },
                      { label: 'CTR', value: '24.8%', change: '+3.2%', icon: TrendingUp },
                      { label: 'Conversões', value: '8.4K', change: '+18%', icon: Zap },
                    ].map((kpi) => (
                      <div key={kpi.label} className="glass rounded-xl p-3" style={{ transform: 'translateZ(40px)' }}>
                        <div className="flex items-center justify-between mb-2">
                          <kpi.icon className="h-4 w-4 text-blue-400/70" />
                          <span className="text-[10px] text-lime-400 font-medium">{kpi.change}</span>
                        </div>
                        <div className="text-xl font-bold">{kpi.value}</div>
                        <div className="text-[11px] text-white/40">{kpi.label}</div>
                      </div>
                    ))}
                  </div>

                  {/* Chart + workflow */}
                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-3">
                    <div className="lg:col-span-2 glass rounded-xl p-4">
                      <div className="flex items-center justify-between mb-3">
                        <div className="text-sm font-medium">Performance da campanha</div>
                        <div className="flex gap-1.5">
                          <span className="badge badge-blue" style={{ fontSize: 10, padding: '2px 8px' }}>Aberturas</span>
                          <span className="badge badge-purple" style={{ fontSize: 10, padding: '2px 8px' }}>Cliques</span>
                        </div>
                      </div>
                      <svg viewBox="0 0 400 140" className="w-full h-32">
                        <defs>
                          <linearGradient id="g1" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor="#0038FF" stopOpacity="0.5" />
                            <stop offset="100%" stopColor="#0038FF" stopOpacity="0" />
                          </linearGradient>
                          <linearGradient id="g2" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor="#CCFF00" stopOpacity="0.3" />
                            <stop offset="100%" stopColor="#CCFF00" stopOpacity="0" />
                          </linearGradient>
                        </defs>
                        {[0, 35, 70, 105, 140].map((y) => (
                          <line key={y} x1="0" y1={y} x2="400" y2={y} stroke="rgba(255,255,255,0.05)" />
                        ))}
                        <path d="M0,100 C50,80 100,60 150,50 C200,40 250,55 300,30 C350,15 400,25 400,25 L400,140 L0,140 Z" fill="url(#g1)" />
                        <path d="M0,100 C50,80 100,60 150,50 C200,40 250,55 300,30 C350,15 400,25 400,25" fill="none" stroke="#0038FF" strokeWidth="2" />
                        <path d="M0,120 C50,110 100,95 150,85 C200,75 250,90 300,70 C350,55 400,60 400,60 L400,140 L0,140 Z" fill="url(#g2)" />
                        <path d="M0,120 C50,110 100,95 150,85 C200,75 250,90 300,70 C350,55 400,60 400,60" fill="none" stroke="#CCFF00" strokeWidth="2" />
                      </svg>
                    </div>

                    <div className="glass rounded-xl p-4">
                      <div className="text-sm font-medium mb-3">Workflow ativo</div>
                      <div className="space-y-2">
                        {[
                          { label: 'Trigger: Novo lead', color: 'bg-blue-500' },
                          { label: 'Espera 1 dia', color: 'bg-amber-500' },
                          { label: 'Enviar email', color: 'bg-lime-500' },
                          { label: 'Verificar abertura', color: 'bg-purple-500' },
                        ].map((node, i) => (
                          <div key={i}>
                            <div className="flex items-center gap-2 glass rounded-lg px-2.5 py-2 text-xs">
                              <span className={`h-2 w-2 rounded-full ${node.color}`} />
                              {node.label}
                            </div>
                            {i < 3 && <div className="h-3 w-px bg-white/10 ml-3" />}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Floating cards */}
            <div data-hero="float-card" className="absolute -left-4 sm:-left-12 top-1/4 glass-strong rounded-2xl p-4 shadow-xl hidden sm:block animate-float opacity-0" style={{ transform: 'translateZ(80px)' }}>
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-lime-500/20">
                  <CheckCircle2 className="h-5 w-5 text-lime-400" />
                </div>
                <div>
                  <div className="text-sm font-medium">Campanha enviada</div>
                  <div className="text-xs text-white/40">12.480 contatos · 98% entregues</div>
                </div>
              </div>
            </div>
            <div data-hero="float-card" className="absolute -right-4 sm:-right-12 bottom-1/4 glass-strong rounded-2xl p-4 shadow-xl hidden sm:block animate-float-reverse opacity-0" style={{ transform: 'translateZ(80px)' }}>
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-500/20">
                  <Sparkles className="h-5 w-5 text-blue-400" />
                </div>
                <div>
                  <div className="text-sm font-medium">IA otimizou assunto</div>
                  <div className="text-xs text-white/40">+24% aberturas previstas</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
