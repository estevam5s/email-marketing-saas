'use client';

import { Shield, KeyRound, Lock, FileCheck, Globe, History, CheckCircle2 } from 'lucide-react';

const securityFeatures = [
  { icon: KeyRound, title: 'SPF', desc: 'Sender Policy Framework configurado automaticamente.' },
  { icon: Lock, title: 'DKIM', desc: 'Assinatura criptográfica de emails garantida.' },
  { icon: FileCheck, title: 'DMARC', desc: 'Políticas de autenticação e relatórios agregados.' },
  { icon: Shield, title: 'Criptografia', desc: 'TLS em trânsito, AES-256 em repouso.' },
  { icon: Globe, title: 'LGPD', desc: 'Conformidade total com a lei brasileira.' },
  { icon: FileCheck, title: 'GDPR', desc: 'Compliance europeu nativo com DPIA.' },
  { icon: History, title: 'Auditoria', desc: 'Log completo de todas as ações do time.' },
  { icon: Lock, title: '2FA & SSO', desc: 'Autenticação em dois fatores e SSO empresarial.' },
];

export default function SecuritySection() {
  return (
    <section className="section-gap">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="glass-strong rounded-3xl p-8 sm:p-12 overflow-hidden relative">
          {/* Glow */}
          <div
            className="absolute -top-20 -right-20 w-80 h-80 rounded-full opacity-20"
            style={{
              background: 'radial-gradient(circle, rgba(16,185,129,0.6) 0%, transparent 70%)',
              filter: 'blur(60px)',
            }}
          />

          <div className="relative">
            <div className="max-w-3xl mb-12">
              <div className="eyebrow text-emerald-400/80 mb-4">SEGURANÇA & CONFORMIDADE</div>
              <h2 className="section-title text-balance">
                Segurança de nível empresarial,
                <span className="gradient-text-blue"> conformidade nativa</span>
              </h2>
              <p className="mt-5 text-lg text-white/50 leading-relaxed text-pretty">
                Autenticação SPF, DKIM, DMARC configurados automaticamente.
                Criptografia ponta a ponta, LGPD e GDPR nativos. Auditoria completa.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {securityFeatures.map((s) => (
                <div key={s.title} className="glass rounded-xl p-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-500/10 border border-emerald-500/20 mb-3">
                    <s.icon className="h-5 w-5 text-emerald-400" />
                  </div>
                  <h3 className="text-sm font-semibold mb-1">{s.title}</h3>
                  <p className="text-xs text-white/45 leading-relaxed">{s.desc}</p>
                </div>
              ))}
            </div>

            {/* Compliance badges */}
            <div className="mt-10 pt-8 border-t border-white/8 flex flex-wrap items-center gap-6">
              <div className="text-xs text-white/40 mono-label">CERTIFICAÇÕES</div>
              {['SOC 2 Type II', 'ISO 27001', 'LGPD', 'GDPR', 'HIPAA Ready'].map((cert) => (
                <div key={cert} className="flex items-center gap-2 text-sm text-white/70">
                  <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                  {cert}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
