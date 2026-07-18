'use client';

import { useState, useEffect } from 'react';
import { Menu, X, Mail } from 'lucide-react';

const navLinks = [
  { label: 'Recursos', href: '#features' },
  { label: 'Automações', href: '#automations' },
  { label: 'IA', href: '#ai' },
  { label: 'Analytics', href: '#analytics' },
  { label: 'Integrações', href: '#integrations' },
  { label: 'Preços', href: '/pricing' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'py-3' : 'py-5'}`}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <nav className={`flex items-center justify-between rounded-full px-4 py-2.5 transition-all duration-300 ${scrolled ? 'glass-strong shadow-lg shadow-black/40' : 'bg-transparent'}`}>
          <a href="/" className="flex items-center gap-2 group">
            <div className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-white">
              <Mail className="h-5 w-5 text-black" strokeWidth={2.5} />
              <div className="absolute inset-0 rounded-xl bg-lime-400/30 blur-md -z-10 opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
            <span className="text-lg font-semibold tracking-tight">MailFlow</span>
          </a>

          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <a key={link.href} href={link.href} className="px-4 py-2 text-sm text-white/70 hover:text-white transition-colors rounded-full hover:bg-white/5">
                {link.label}
              </a>
            ))}
          </div>

          <div className="hidden lg:flex items-center gap-2">
            <a href="/login" className="px-4 py-2 text-sm text-white/70 hover:text-white transition-colors">Entrar</a>
            <a href="/login" className="btn-pill btn-primary text-sm" style={{ padding: '8px 18px' }}>Começar grátis</a>
          </div>

          <button className="lg:hidden p-2 text-white" onClick={() => setMobileOpen(!mobileOpen)} aria-label="Menu">
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </nav>

        {mobileOpen && (
          <div className="lg:hidden mt-2 glass-strong rounded-2xl p-4">
            <div className="flex flex-col gap-1">
              {navLinks.map((link) => (
                <a key={link.href} href={link.href} onClick={() => setMobileOpen(false)} className="px-4 py-3 text-sm text-white/80 hover:text-white hover:bg-white/5 rounded-xl transition-colors">
                  {link.label}
                </a>
              ))}
              <div className="h-px bg-white/10 my-2" />
              <a href="/login" className="px-4 py-3 text-sm text-white/80 hover:text-white">Entrar</a>
              <a href="/login" className="btn-pill btn-primary text-sm justify-center mt-2">Começar grátis</a>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
