'use client';

import { useState, useEffect, useRef } from 'react';
import anime from 'animejs';
import {
  Mail, ChevronLeft, ChevronRight, Bell, Search, HelpCircle, LogOut,
  Menu, X, Plus, Download, Calendar,
} from 'lucide-react';
import { routeGroups } from '@/components/dashboard/routes';
import { DashboardContent } from '@/components/dashboard/DashboardContent';
import { RouteView } from '@/components/dashboard/RouteView';

export default function DashboardPage() {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeRoute, setActiveRoute] = useState('Dashboard');
  const [search, setSearch] = useState('');
  const contentRef = useRef<HTMLDivElement>(null);

  // Anime.js page transition on route change
  useEffect(() => {
    if (!contentRef.current) return;
    anime({
      targets: contentRef.current,
      opacity: [0, 1],
      translateY: [10, 0],
      duration: 400,
      easing: 'easeOutCubic',
    });
  }, [activeRoute]);

  // Sidebar collapse animation
  const toggleCollapse = () => {
    setCollapsed(!collapsed);
    setTimeout(() => {
      if (contentRef.current) {
        anime({
          targets: contentRef.current,
          opacity: [0.5, 1],
          duration: 300,
          easing: 'easeOutCubic',
        });
      }
    }, 50);
  };

  const filteredGroups = search
    ? routeGroups
        .map((g) => ({
          ...g,
          items: g.items.filter((i) => i.label.toLowerCase().includes(search.toLowerCase())),
        }))
        .filter((g) => g.items.length > 0)
    : routeGroups;

  return (
    <div className="min-h-screen bg-[#050505] text-white flex">
      {/* Sidebar (desktop) */}
      <aside
        className={`${
          collapsed ? 'w-20' : 'w-64'
        } hidden md:flex flex-col border-r border-white/8 bg-white/[0.01] transition-all duration-300 sticky top-0 h-screen overflow-hidden shrink-0 relative`}
      >
        {/* Logo */}
        <div className="flex items-center gap-2 px-4 py-5 border-b border-white/8 shrink-0">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white shrink-0">
            <Mail className="h-5 w-5 text-black" strokeWidth={2.5} />
          </div>
          {!collapsed && <span className="text-lg font-semibold tracking-tight">MailFlow</span>}
        </div>

        {/* Collapse button */}
        <button
          onClick={toggleCollapse}
          className="absolute top-[72px] -right-3 z-20 flex h-6 w-6 items-center justify-center rounded-full glass-strong border border-white/10 hover:border-lime-400/50 transition-colors"
          aria-label="Toggle sidebar"
        >
          {collapsed ? <ChevronRight className="h-3.5 w-3.5" /> : <ChevronLeft className="h-3.5 w-3.5" />}
        </button>

        {/* Search */}
        {!collapsed && (
          <div className="px-3 py-3 shrink-0">
            <div className="flex items-center gap-2 glass rounded-full px-3 py-2 text-sm">
              <Search className="h-3.5 w-3.5 text-white/40" />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Buscar rotas..."
                className="bg-transparent outline-none text-xs text-white placeholder:text-white/30 w-full"
              />
            </div>
          </div>
        )}

        {/* Nav groups */}
        <nav className="flex-1 overflow-y-auto px-3 py-2 space-y-4 dash-scroll">
          {filteredGroups.map((group) => (
            <div key={group.label}>
              {!collapsed && (
                <div className="text-[10px] text-white/30 mono-label mb-2 px-3">{group.label.toUpperCase()}</div>
              )}
              <div className="space-y-0.5">
                {group.items.map((item) => (
                  <button
                    key={item.label}
                    onClick={() => setActiveRoute(item.label)}
                    className={`sidebar-item w-full ${activeRoute === item.label ? 'active' : ''} ${collapsed ? 'justify-center' : ''}`}
                    title={collapsed ? item.label : ''}
                  >
                    <item.icon className="h-4 w-4 shrink-0" />
                    {!collapsed && <span className="flex-1 text-left truncate text-[13px]">{item.label}</span>}
                  </button>
                ))}
              </div>
            </div>
          ))}
          {filteredGroups.length === 0 && !collapsed && (
            <div className="text-xs text-white/30 px-3 py-4 text-center">Nenhuma rota encontrada</div>
          )}
        </nav>

        {/* User */}
        <div className="border-t border-white/8 p-3 shrink-0">
          <div className={`flex items-center gap-2 ${collapsed ? 'justify-center' : ''}`}>
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-purple-600 text-white text-xs font-bold shrink-0">
              MC
            </div>
            {!collapsed && (
              <div className="flex-1 min-w-0">
                <div className="text-xs font-medium truncate">Marina Costa</div>
                <div className="text-[10px] text-white/40 truncate">marina@nebula.io</div>
              </div>
            )}
            {!collapsed && <LogOut className="h-3.5 w-3.5 text-white/40 hover:text-red-400 cursor-pointer" />}
          </div>
        </div>
      </aside>

      {/* Mobile sidebar overlay */}
      {mobileOpen && (
        <div className="md:hidden fixed inset-0 z-50">
          <div className="absolute inset-0 bg-black/60" onClick={() => setMobileOpen(false)} />
          <aside className="absolute left-0 top-0 w-72 h-full bg-[#0a0a0a] border-r border-white/8 flex flex-col">
            <div className="flex items-center justify-between px-4 py-5 border-b border-white/8">
              <div className="flex items-center gap-2">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white">
                  <Mail className="h-5 w-5 text-black" strokeWidth={2.5} />
                </div>
                <span className="text-lg font-semibold">MailFlow</span>
              </div>
              <button onClick={() => setMobileOpen(false)}><X className="h-5 w-5" /></button>
            </div>
            <div className="px-3 py-3">
              <div className="flex items-center gap-2 glass rounded-full px-3 py-2 text-sm">
                <Search className="h-3.5 w-3.5 text-white/40" />
                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Buscar rotas..."
                  className="bg-transparent outline-none text-xs text-white placeholder:text-white/30 w-full"
                />
              </div>
            </div>
            <nav className="flex-1 overflow-y-auto px-3 py-2 space-y-4">
              {filteredGroups.map((group) => (
                <div key={group.label}>
                  <div className="text-[10px] text-white/30 mono-label mb-2 px-3">{group.label.toUpperCase()}</div>
                  <div className="space-y-0.5">
                    {group.items.map((item) => (
                      <button
                        key={item.label}
                        onClick={() => { setActiveRoute(item.label); setMobileOpen(false); }}
                        className={`sidebar-item w-full ${activeRoute === item.label ? 'active' : ''}`}
                      >
                        <item.icon className="h-4 w-4 shrink-0" />
                        <span className="flex-1 text-left truncate text-[13px]">{item.label}</span>
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </nav>
          </aside>
        </div>
      )}

      {/* Main content */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Topbar */}
        <header className="sticky top-0 z-30 flex items-center gap-3 px-4 sm:px-6 py-3 border-b border-white/8 bg-[#050505]/80 backdrop-blur-xl">
          <button className="md:hidden p-2" onClick={() => setMobileOpen(true)}>
            <Menu className="h-5 w-5" />
          </button>
          <div className="flex items-center gap-2 text-sm text-white/40">
            <span>MailFlow</span>
            <span>/</span>
            <span className="text-white">{activeRoute}</span>
          </div>
          <div className="flex-1" />
          <div className="hidden sm:flex items-center gap-2 glass rounded-full px-4 py-2 text-sm text-white/40 w-56">
            <Search className="h-4 w-4" />
            <span className="text-xs">Buscar...</span>
            <span className="ml-auto text-[10px] glass px-1.5 py-0.5 rounded">⌘K</span>
          </div>
          <button className="relative p-2 glass rounded-lg hover:bg-white/10 transition-colors">
            <Bell className="h-4 w-4" />
            <span className="absolute top-1 right-1 h-2 w-2 rounded-full bg-lime-400" />
          </button>
          <button className="p-2 glass rounded-lg hover:bg-white/10 transition-colors">
            <HelpCircle className="h-4 w-4" />
          </button>
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-purple-600 text-white text-xs font-bold">
            MC
          </div>
        </header>

        {/* Content */}
        <main ref={contentRef} className="flex-1 p-4 sm:p-6 lg:p-8 overflow-y-auto">
          <RouteView route={activeRoute}>
            <DashboardContent route={activeRoute} />
          </RouteView>
        </main>
      </div>
    </div>
  );
}
