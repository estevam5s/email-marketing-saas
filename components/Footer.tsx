'use client';

import { Mail, Twitter, Linkedin, Github, Globe, ArrowRight, Moon, Sun } from 'lucide-react';
import { useState } from 'react';

const footerLinks = {
  Produto: ['Recursos', 'Automações', 'IA Studio', 'Analytics', 'Integrações', 'API & SDKs', 'White Label'],
  Soluções: ['E-commerce', 'SaaS', 'Agências', 'Startups', 'Enterprise', 'Marketing', 'Vendas'],
  Recursos: ['Documentação', 'Guia de email marketing', 'Blog', 'Webinars', 'Templates', 'Calculadora de ROI', 'Status'],
  Empresa: ['Sobre nós', 'Carreiras', 'Imprensa', 'Parceiros', 'Contato', 'Termos', 'Privacidade'],
};

export default function Footer() {
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');

  return (
    <footer className="border-t border-white/8 bg-white/[0.01] pt-20 pb-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        {/* Top: brand + newsletter */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 pb-12 dotted-divider">
          {/* Brand */}
          <div>
            <a href="#" className="flex items-center gap-2 mb-4">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white">
                <Mail className="h-5 w-5 text-black" strokeWidth={2.5} />
              </div>
              <span className="text-lg font-semibold tracking-tight">MailFlow</span>
            </a>
            <p className="text-sm text-white/50 leading-relaxed max-w-xs">
              A plataforma de email marketing mais completa do mercado.
              Com IA, automações e analytics de nível empresarial.
            </p>
            <div className="flex items-center gap-3 mt-6">
              {[Twitter, Linkedin, Github, Globe].map((Icon, i) => (
                <a key={i} href="#" className="footer-social text-white/60">
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Newsletter */}
          <div>
            <div className="eyebrow text-white/40 mb-3">NEWSLETTER</div>
            <h3 className="text-xl font-bold mb-2">Receba dicas de email marketing</h3>
            <p className="text-sm text-white/50 mb-5">
              Conteúdo prático sobre automação, IA e conversão. Sem spam.
            </p>
            <form className="flex gap-2" onSubmit={(e) => e.preventDefault()}>
              <input
                type="email"
                placeholder="seu@email.com"
                className="flex-1 glass rounded-full px-5 py-3 text-sm text-white placeholder:text-white/30 outline-none focus:border-lime-400/50 transition-colors"
              />
              <button type="submit" className="btn-pill btn-primary group">
                Inscrever
                <ArrowRight className="h-4 w-4 group-hover:translate-x-0.5 transition-transform" />
              </button>
            </form>
          </div>
        </div>

        {/* Link columns */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 py-12 dotted-divider">
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <div className="text-xs text-white/40 mono-label mb-4">{category.toUpperCase()}</div>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link}>
                    <a href="#" className="footer-link">{link}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="mt-8 pt-8 border-t border-white/8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-xs text-white/40">
            © 2026 MailFlow Technologies Inc. · Todos os direitos reservados.
          </div>
          <div className="flex items-center gap-6 text-xs text-white/40">
            <a href="#" className="hover:text-white transition-colors">Termos</a>
            <a href="#" className="hover:text-white transition-colors">Privacidade</a>
            <a href="#" className="hover:text-white transition-colors">LGPD</a>
            <a href="#" className="hover:text-white transition-colors">GDPR</a>
            {/* Theme toggle (footer.md style) */}
            <button
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              className="footer-social text-white/60"
              aria-label="Toggle theme"
            >
              {theme === 'dark' ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
            </button>
            <div className="flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-lime-400 animate-pulse" />
              Sistemas operacionais
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
