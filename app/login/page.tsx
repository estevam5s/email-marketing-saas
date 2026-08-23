'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Mail, Lock, Eye, EyeOff, ArrowRight, CheckCircle2, AlertCircle, Sparkles } from 'lucide-react';
import anime from 'animejs';
import { loadTurnstile, ensureHuman, TURNSTILE_SITE_KEY } from "@/lib/turnstile-client";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('usuario@usuario.com');
  const [password, setPassword] = useState('usuario123');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');


  useEffect(() => { loadTurnstile(); }, []);
  useEffect(() => {
    anime({
      targets: '[data-login="card"]',
      opacity: [0, 1],
      translateY: [40, 0],
      duration: 800,
      easing: 'easeOutExpo',
    });
    anime({
      targets: '[data-login="logo"]',
      opacity: [0, 1],
      scale: [0.8, 1],
      duration: 600,
      easing: 'easeOutExpo',
    });
    anime({
      targets: '[data-login="field"]',
      opacity: [0, 1],
      translateX: [-20, 0],
      duration: 600,
      delay: anime.stagger(120, { start: 300 }),
      easing: 'easeOutCubic',
    });
    anime({
      targets: '[data-login="btn"]',
      opacity: [0, 1],
      translateY: [20, 0],
      duration: 600,
      delay: 700,
      easing: 'easeOutCubic',
    });
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    if (typeof (e as any)?.preventDefault === "function") (e as any).preventDefault();
    const __h = await ensureHuman(); if (!__h.ok) { try { (setError as any)(__h.reason || "Verificação anti-robô falhou."); } catch {} return; }

    e.preventDefault();
    setError('');
    setLoading(true);

    setTimeout(() => {
      if (email === 'usuario@usuario.com' && password === 'usuario123') {
        anime({
          targets: '[data-login="card"]',
          opacity: [1, 0],
          scale: [1, 0.95],
          duration: 400,
          easing: 'easeInCubic',
          complete: () => router.push('/dashboard'),
        });
      } else {
        setError('Credenciais inválidas. Use usuario@usuario.com / usuario123');
        setLoading(false);
        anime({
          targets: '[data-login="card"]',
          translateX: [
            { value: -10, duration: 80 },
            { value: 10, duration: 80 },
            { value: -10, duration: 80 },
            { value: 0, duration: 80 },
          ],
          easing: 'easeInOutSine',
        });
      }
    }, 800);
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden bg-[#050505]">
      {/* Background */}
      <div className="absolute inset-0 grid-bg-blue opacity-30" />
      <div className="absolute top-[10%] left-[10%] w-[400px] h-[400px] rounded-full opacity-30 animate-float" style={{ background: 'radial-gradient(circle, rgba(0,56,255,0.5) 0%, transparent 70%)', filter: 'blur(60px)' }} />
      <div className="absolute bottom-[10%] right-[10%] w-[350px] h-[350px] rounded-full opacity-20 animate-float-reverse" style={{ background: 'radial-gradient(circle, rgba(204,255,0,0.4) 0%, transparent 70%)', filter: 'blur(70px)' }} />

      <div className="relative w-full max-w-md">
        {/* Logo */}
        <a href="/" data-login="logo" className="flex items-center justify-center gap-2 mb-8 opacity-0">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white">
            <Mail className="h-6 w-6 text-black" strokeWidth={2.5} />
          </div>
          <span className="text-xl font-bold tracking-tight">MailFlow</span>
        </a>

        {/* Card */}
        <div data-login="card" className="glass-strong rounded-3xl p-8 shadow-2xl opacity-0">
          <div className="text-center mb-8">
            <h1 className="text-2xl font-bold tracking-tight">Bem-vindo de volta</h1>
            <p className="text-sm text-white/50 mt-2">Entre na sua conta para continuar</p>
          </div>

          {/* Demo credentials banner */}
          <div className="glass rounded-2xl p-4 mb-6 border-l-2 border-lime-400">
            <div className="flex items-center gap-2 mb-2">
              <Sparkles className="h-4 w-4 text-lime-400" />
              <span className="text-xs font-medium text-lime-400">CREDENCIAIS DE DEMO</span>
            </div>
            <div className="space-y-1 text-xs text-white/60">
              <div className="flex items-center gap-2">
                <Mail className="h-3 w-3 text-white/40" />
                <span>usuario@usuario.com</span>
              </div>
              <div className="flex items-center gap-2">
                <Lock className="h-3 w-3 text-white/40" />
                <span>usuario123</span>
              </div>
            </div>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            <div data-login="field" className="opacity-0">
              <label className="text-xs text-white/40 mono-label mb-2 block">EMAIL</label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-white/30" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full glass rounded-xl pl-11 pr-4 py-3 text-sm text-white placeholder:text-white/30 outline-none focus:border-lime-400/50 transition-colors"
                  placeholder="seu@email.com"
                  required
                />
              </div>
            </div>

            <div data-login="field" className="opacity-0">
              <label className="text-xs text-white/40 mono-label mb-2 block">SENHA</label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-white/30" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full glass rounded-xl pl-11 pr-11 py-3 text-sm text-white placeholder:text-white/30 outline-none focus:border-lime-400/50 transition-colors"
                  placeholder="••••••••"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-white/30 hover:text-white/60"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            <div data-login="field" className="flex items-center justify-between opacity-0">
              <label className="flex items-center gap-2 text-sm text-white/60 cursor-pointer">
                <input type="checkbox" className="rounded accent-lime-400" />
                Lembrar de mim
              </label>
              <a href="#" className="text-sm text-lime-400 hover:underline">Esqueceu a senha?</a>
            </div>

            {error && (
              <div className="flex items-center gap-2 text-sm text-red-400 glass rounded-xl p-3 border border-red-500/20">
                <AlertCircle className="h-4 w-4 shrink-0" />
                {error}
              </div>
            )}

            {TURNSTILE_SITE_KEY && (
              <div className="cf-turnstile" data-sitekey={TURNSTILE_SITE_KEY} data-theme="auto" data-language="pt-br" data-size="flexible" />
            )}
            <button
              type="submit"
              data-login="btn"
              disabled={loading}
              className="btn-pill btn-primary w-full justify-center opacity-0 disabled:opacity-50 disabled:cursor-not-allowed"
              style={{ padding: '14px 24px' }}
            >
              {loading ? (
                <>
                  <div className="h-4 w-4 border-2 border-black/30 border-t-black rounded-full animate-spin" />
                  Entrando...
                </>
              ) : (
                <>
                  Entrar no dashboard
                  <ArrowRight className="h-4 w-4" />
                </>
              )}
            </button>
          </form>

          {/* Divider */}
          <div className="flex items-center gap-3 my-6">
            <div className="flex-1 h-px bg-white/10" />
            <span className="text-xs text-white/30">ou</span>
            <div className="flex-1 h-px bg-white/10" />
          </div>

          {/* Social */}
          <div className="grid grid-cols-2 gap-3">
            <button className="btn-pill btn-secondary justify-center text-xs">
              <svg className="h-4 w-4" viewBox="0 0 24 24"><path fill="currentColor" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/><path fill="currentColor" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/><path fill="currentColor" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/><path fill="currentColor" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/></svg>
              Google
            </button>
            <button className="btn-pill btn-secondary justify-center text-xs">
              <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor"><path d="M16.365 1.43c0 1.14-.493 2.27-1.177 3.08-.744.9-1.99 1.57-2.987 1.57-.12 0-.23-.02-.3-.03-.01-.06-.04-.22-.04-.39 0-1.15.572-2.27 1.206-2.98.804-.94 2.142-1.64 3.248-1.68.03.13.04.28.04.43zm4.565 15.71c-.03.07-.463 1.58-1.518 3.12-.945 1.34-1.94 2.71-3.43 2.71-1.517 0-1.9-.88-3.63-.88-1.698 0-2.302.91-3.67.91-1.377 0-2.327-1.262-3.428-2.81C2.16 19.85 1.5 16.62 1.5 13.56c0-4.945 3.244-7.583 6.43-7.583 1.51 0 2.77.99 3.72.99.9 0 2.302-1.05 4.003-1.05.65 0 2.983.06 4.523 2.27-.116.073-2.535 1.48-2.535 4.54 0 3.566 3.123 4.836 3.153 4.846z"/></svg>
              Apple
            </button>
          </div>

          <p className="text-center text-sm text-white/50 mt-6">
            Não tem conta? <a href="#" className="text-lime-400 hover:underline">Criar conta grátis</a>
          </p>
        </div>

        {/* Trust */}
        <div className="mt-6 flex items-center justify-center gap-4 text-xs text-white/30">
          <span className="flex items-center gap-1.5">
            <CheckCircle2 className="h-3 w-3 text-lime-400/70" />
            LGPD
          </span>
          <span className="flex items-center gap-1.5">
            <CheckCircle2 className="h-3 w-3 text-lime-400/70" />
            GDPR
          </span>
          <span className="flex items-center gap-1.5">
            <CheckCircle2 className="h-3 w-3 text-lime-400/70" />
            SOC 2
          </span>
        </div>
      </div>
    </div>
  );
}
