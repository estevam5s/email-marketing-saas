'use client';

import { Workflow, Mail, Clock, GitBranch, UserPlus, Send, CheckCircle2, Filter } from 'lucide-react';

const nodes = [
  { icon: UserPlus, label: 'Trigger: Novo lead', sub: 'Quando um lead é criado', color: 'blue', x: 0, y: 1 },
  { icon: Filter, label: 'Segmentar', sub: 'Por interesse', color: 'purple', x: 1, y: 0 },
  { icon: Clock, label: 'Esperar', sub: '2 horas', color: 'amber', x: 1, y: 2 },
  { icon: Mail, label: 'Enviar email', sub: 'Boas-vindas', color: 'emerald', x: 2, y: 0 },
  { icon: GitBranch, label: 'Condição', sub: 'Abriu?', color: 'pink', x: 2, y: 2 },
  { icon: Send, label: 'Enviar follow-up', sub: 'Se não abriu', color: 'blue', x: 3, y: 2 },
  { icon: CheckCircle2, label: 'Marcar convertido', sub: 'Fim do fluxo', color: 'emerald', x: 3, y: 0 },
];

const colorMap: Record<string, string> = {
  blue: 'bg-blue-500/15 border-blue-500/30 text-blue-400',
  purple: 'bg-purple-500/15 border-purple-500/30 text-purple-400',
  amber: 'bg-amber-500/15 border-amber-500/30 text-amber-400',
  emerald: 'bg-emerald-500/15 border-emerald-500/30 text-emerald-400',
  pink: 'bg-pink-500/15 border-pink-500/30 text-pink-400',
};

export default function AutomationSection() {
  return (
    <section id="automations" className="section-gap">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left: text */}
          <div className="anime-reveal">
            <div className="eyebrow text-purple-400/80 mb-4">AUTOMAÇÕES</div>
            <h2 className="section-title text-balance">
              Workflows visuais com
              <span className="gradient-text-blue"> lógica ilimitada</span>
            </h2>
            <p className="mt-5 text-lg text-white/50 leading-relaxed text-pretty">
              Construa jornadas de email complexas com um builder drag-and-drop.
              Gatilhos, condições, esperas, ramificações e integrações — tudo visual,
              tudo em tempo real.
            </p>

            <ul className="mt-8 space-y-3">
              {[
                'Gatilhos: signup, compra, comportamento, webhook, API',
                'Condições: if/else, split, branching multi-caminho',
                'Esperas: tempo, até evento, janela de horário',
                'Ações: enviar email, atualizar contato, webhook, delay',
                'Testes A/B automáticos dentro do workflow',
              ].map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm text-white/70">
                  <CheckCircle2 className="h-4 w-4 text-emerald-400 mt-0.5 shrink-0" />
                  {item}
                </li>
              ))}
            </ul>

            <a href="#" className="btn-pill btn-primary mt-8 group">
              Ver automações
            </a>
          </div>

          {/* Right: workflow visual */}
          <div className="relative">
            <div className="glass-strong rounded-2xl p-6 overflow-hidden">
              <div className="flex items-center justify-between mb-5">
                <div className="flex items-center gap-2">
                  <Workflow className="h-4 w-4 text-purple-400" />
                  <span className="text-sm font-medium">Jornada: Onboarding</span>
                </div>
                <div className="badge badge-purple">
                  <span className="h-1.5 w-1.5 rounded-full bg-purple-400 animate-pulse" />
                  Ativo
                </div>
              </div>

              {/* Workflow canvas */}
              <div className="relative h-[420px] bg-white/[0.02] rounded-xl border border-white/5 overflow-hidden">
                {/* Grid */}
                <div
                  className="absolute inset-0 opacity-30"
                  style={{
                    backgroundImage:
                      'radial-gradient(circle, rgba(255,255,255,0.08) 1px, transparent 1px)',
                    backgroundSize: '20px 20px',
                  }}
                />

                {/* SVG connectors */}
                <svg className="absolute inset-0 w-full h-full pointer-events-none" style={{ zIndex: 1 }}>
                  <defs>
                    <marker id="arrow" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
                      <path d="M0,0 L6,3 L0,6 Z" fill="rgba(255,255,255,0.2)" />
                    </marker>
                  </defs>
                  {/* Trigger → Segmentar */}
                  <path d="M 130 210 C 180 210, 180 110, 230 110" stroke="rgba(255,255,255,0.15)" strokeWidth="1.5" fill="none" strokeDasharray="4 4" markerEnd="url(#arrow)" />
                  {/* Trigger → Esperar */}
                  <path d="M 130 210 C 180 210, 180 310, 230 310" stroke="rgba(255,255,255,0.15)" strokeWidth="1.5" fill="none" strokeDasharray="4 4" markerEnd="url(#arrow)" />
                  {/* Segmentar → Enviar email */}
                  <path d="M 360 110 C 410 110, 410 110, 460 110" stroke="rgba(255,255,255,0.15)" strokeWidth="1.5" fill="none" strokeDasharray="4 4" markerEnd="url(#arrow)" />
                  {/* Esperar → Condição */}
                  <path d="M 360 310 C 410 310, 410 310, 460 310" stroke="rgba(255,255,255,0.15)" strokeWidth="1.5" fill="none" strokeDasharray="4 4" markerEnd="url(#arrow)" />
                  {/* Enviar email → Marcado convertido */}
                  <path d="M 590 110 C 640 110, 640 110, 690 110" stroke="rgba(255,255,255,0.15)" strokeWidth="1.5" fill="none" strokeDasharray="4 4" markerEnd="url(#arrow)" />
                  {/* Condição → follow-up */}
                  <path d="M 590 310 C 640 310, 640 310, 690 310" stroke="rgba(255,255,255,0.15)" strokeWidth="1.5" fill="none" strokeDasharray="4 4" markerEnd="url(#arrow)" />
                </svg>

                {/* Nodes */}
                {nodes.map((node, i) => {
                  const positions = [
                    { left: '4%', top: '46%' },
                    { left: '38%', top: '18%' },
                    { left: '38%', top: '70%' },
                    { left: '72%', top: '18%' },
                    { left: '72%', top: '70%' },
                    { left: '100%', top: '70%' },
                    { left: '100%', top: '18%' },
                  ];
                  return (
                    <div
                      key={i}
                      className="absolute z-10"
                      style={positions[i]}
                    >
                      <div className={`glass-strong rounded-xl px-3 py-2.5 border ${colorMap[node.color]} animate-float`} style={{ animationDelay: `${i * 0.4}s`, animationDuration: '8s' }}>
                        <div className="flex items-center gap-2">
                          <node.icon className="h-4 w-4" />
                          <div>
                            <div className="text-xs font-medium whitespace-nowrap">{node.label}</div>
                            <div className="text-[10px] text-white/40 whitespace-nowrap">{node.sub}</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
