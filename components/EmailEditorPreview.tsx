'use client';

import { Layout, Code2, FileText, MousePointerClick, Image, Type, Square, Columns } from 'lucide-react';

export default function EmailEditorPreview() {
  return (
    <section className="section-gap">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="max-w-3xl mb-12 anime-reveal">
          <div className="eyebrow text-emerald-400/80 mb-4">EDITOR DE EMAILS</div>
          <h2 className="section-title text-balance">
            Três editores, uma
            <span className="gradient-text-blue"> experiência perfeita</span>
          </h2>
          <p className="mt-5 text-lg text-white/50 leading-relaxed text-pretty">
            Drag-and-drop visual, HTML puro ou Markdown — escolha o editor
            certo para cada tarefa. Preview em tempo real em todos os clientes de email.
          </p>
        </div>

        {/* Editor mockup */}
        <div className="glass-strong rounded-2xl overflow-hidden shadow-2xl">
          {/* Toolbar */}
          <div className="flex items-center justify-between px-4 py-3 border-b border-white/8 bg-white/[0.02]">
            <div className="flex items-center gap-2">
              <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-emerald-500/20">
                <Layout className="h-4 w-4 text-emerald-400" />
              </div>
              <span className="text-sm font-medium">Newsletter — Julho 2026</span>
              <span className="badge badge-green ml-2">Rascunho</span>
            </div>
            <div className="flex items-center gap-1.5">
              <div className="flex rounded-lg bg-white/5 p-0.5">
                <button className="px-2.5 py-1 text-xs rounded-md bg-white/10 text-white">Visual</button>
                <button className="px-2.5 py-1 text-xs rounded-md text-white/50">HTML</button>
                <button className="px-2.5 py-1 text-xs rounded-md text-white/50">Markdown</button>
              </div>
              <button className="btn-pill btn-primary text-xs" style={{ padding: '6px 14px' }}>Enviar</button>
            </div>
          </div>

          <div className="flex min-h-[520px]">
            {/* Blocks sidebar */}
            <div className="hidden md:flex flex-col w-48 border-r border-white/8 bg-white/[0.01] p-3 gap-2">
              <div className="text-xs text-white/40 mono-label mb-1">BLOCOS</div>
              {[
                { icon: Type, label: 'Texto' },
                { icon: Image, label: 'Imagem' },
                { icon: Square, label: 'Botão' },
                { icon: Columns, label: 'Colunas' },
                { icon: MousePointerClick, label: 'CTA' },
                { icon: Layout, label: 'Container' },
              ].map((b) => (
                <div key={b.label} className="flex items-center gap-2 px-2.5 py-2 rounded-lg text-xs text-white/60 hover:bg-white/5 hover:text-white cursor-grab transition-colors">
                  <b.icon className="h-3.5 w-3.5" />
                  {b.label}
                </div>
              ))}
            </div>

            {/* Canvas */}
            <div className="flex-1 p-6 sm:p-10 bg-white/[0.01] flex items-start justify-center overflow-auto">
              <div className="w-full max-w-md bg-white rounded-xl shadow-xl overflow-hidden">
                {/* Email header */}
                <div className="p-6 text-center bg-gradient-to-br from-blue-600 to-indigo-700 text-white">
                  <div className="text-xs opacity-80 mono-label mb-2">MAILFLOW</div>
                  <h3 className="text-xl font-bold">Suas métricas de Julho</h3>
                  <p className="text-xs opacity-80 mt-1">Confira como foi seu mês</p>
                </div>
                {/* Email body */}
                <div className="p-6 space-y-4 text-black">
                  <p className="text-sm text-gray-600">Olá, João!</p>
                  <p className="text-sm text-gray-600">
                    Seu mês foi incrível. Você enviou <strong>48 campanhas</strong> com
                    uma taxa de abertura média de <strong>68%</strong>.
                  </p>
                  {/* Stat block */}
                  <div className="grid grid-cols-2 gap-3 my-4">
                    <div className="bg-blue-50 rounded-lg p-3 text-center">
                      <div className="text-2xl font-bold text-blue-600">68%</div>
                      <div className="text-xs text-gray-500">Abertura</div>
                    </div>
                    <div className="bg-emerald-50 rounded-lg p-3 text-center">
                      <div className="text-2xl font-bold text-emerald-600">24%</div>
                      <div className="text-xs text-gray-500">CTR</div>
                    </div>
                  </div>
                  {/* CTA */}
                  <div className="text-center my-6">
                    <div className="inline-block bg-blue-600 text-white text-sm font-medium px-6 py-3 rounded-full">
                      Ver relatório completo
                    </div>
                  </div>
                  <p className="text-xs text-gray-400 text-center pt-4 border-t border-gray-100">
                    MailFlow · São Paulo, Brasil
                  </p>
                </div>
              </div>
            </div>

            {/* Right panel: settings */}
            <div className="hidden lg:flex flex-col w-56 border-l border-white/8 bg-white/[0.01] p-3 gap-3">
              <div className="text-xs text-white/40 mono-label mb-1">CONFIGURAÇÕES</div>
              {[
                { label: 'Assunto', value: 'Suas métricas de Julho 📊' },
                { label: 'Preheader', value: 'Confira como foi seu mês' },
                { label: 'Remetente', value: 'contato@mailflow.io' },
                { label: 'Reply-to', value: 'suporte@mailflow.io' },
              ].map((s) => (
                <div key={s.label} className="glass rounded-lg p-2.5">
                  <div className="text-[10px] text-white/40 mono-label mb-1">{s.label}</div>
                  <div className="text-xs text-white/80 truncate">{s.value}</div>
                </div>
              ))}
              <div className="glass rounded-lg p-2.5">
                <div className="text-[10px] text-white/40 mono-label mb-2">TESTE A/B</div>
                <div className="flex items-center gap-2">
                  <div className="h-1.5 flex-1 bg-white/10 rounded-full overflow-hidden">
                    <div className="h-full w-1/2 bg-blue-500" />
                  </div>
                  <span className="text-[10px] text-white/50">50/50</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
