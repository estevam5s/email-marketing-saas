'use client';

import { Terminal, Webhook, Server, Code2, Copy, ArrowRight } from 'lucide-react';

const codeSnippet = `// Enviar uma campanha via API
const response = await fetch(
  'https://api.mailflow.io/v1/campaigns/send',
  {
    method: 'POST',
    headers: {
      'Authorization': 'Bearer mf_live_...',
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      campaign_id: 'cmp_8f2a...',
      segment_id: 'seg_3c1b...',
      schedule: 'now',
      ab_test: {
        variants: ['A', 'B'],
        split: 0.5,
      },
    }),
  }
);

const result = await response.json();
// { id: 'snd_...', status: 'queued', recipients: 48392 }`;

const apiFeatures = [
  { icon: Code2, title: 'SDKs oficiais', desc: 'JavaScript, Python, Go, PHP, Ruby, Java' },
  { icon: Webhook, title: 'Webhooks', desc: 'Eventos em tempo real: abertura, clique, bounce' },
  { icon: Server, title: 'SMTP Relay', desc: 'Envios transacionais via SMTP padrão' },
  { icon: Terminal, title: 'REST API', desc: 'API completa com rate limit generoso' },
];

export default function APISection() {
  return (
    <section className="section-gap">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left: text */}
          <div className="anime-reveal">
            <div className="eyebrow text-blue-400/80 mb-4">DESENVOLVEDORES</div>
            <h2 className="section-title text-balance">
              API completa,
              <span className="gradient-text-blue"> documentação impecável</span>
            </h2>
            <p className="mt-5 text-lg text-white/50 leading-relaxed text-pretty">
              Integre email marketing ao seu produto em minutos. SDKs oficiais,
              webhooks em tempo real, SMTP relay e REST API com documentação interativa.
            </p>

            <div className="mt-8 grid grid-cols-2 gap-3">
              {apiFeatures.map((f) => (
                <div key={f.title} className="feature-card">
                  <f.icon className="h-5 w-5 text-blue-400 mb-2" />
                  <h3 className="text-sm font-semibold mb-1">{f.title}</h3>
                  <p className="text-xs text-white/45">{f.desc}</p>
                </div>
              ))}
            </div>

            <a href="#" className="btn-pill btn-primary mt-8 group">
              Ver documentação
              <ArrowRight className="h-4 w-4 group-hover:translate-x-0.5 transition-transform" />
            </a>
          </div>

          {/* Right: code window */}
          <div className="glass-strong rounded-2xl overflow-hidden shadow-2xl">
            <div className="flex items-center justify-between px-4 py-3 border-b border-white/8 bg-white/[0.02]">
              <div className="flex items-center gap-1.5">
                <div className="h-3 w-3 rounded-full bg-red-400/70" />
                <div className="h-3 w-3 rounded-full bg-yellow-400/70" />
                <div className="h-3 w-3 rounded-full bg-green-400/70" />
              </div>
              <div className="text-xs text-white/40 mono-label">send-campaign.ts</div>
              <button className="text-white/40 hover:text-white">
                <Copy className="h-3.5 w-3.5" />
              </button>
            </div>
            <div className="p-5 overflow-auto">
              <pre className="text-xs leading-relaxed font-mono">
                <code>
                  {codeSnippet.split('\n').map((line, i) => (
                    <div key={i} className="flex">
                      <span className="text-white/20 select-none w-8 shrink-0">{i + 1}</span>
                      <span className="text-white/80 whitespace-pre">{line || ' '}</span>
                    </div>
                  ))}
                </code>
              </pre>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
