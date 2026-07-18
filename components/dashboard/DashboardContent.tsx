'use client';

import { useState } from 'react';
import {
  Mail, Send, Users, Clock, CheckCircle2, AlertCircle, Plus, Search, Filter,
  Upload, Download, Edit, Copy, Trash2, MoreHorizontal, Play, Pause, Sparkles,
  TrendingUp, MousePointer, Eye, Zap, Flame, Shield, KeyRound, Server, Plug,
  Code2, Webhook, BookOpen, Bot, Wand2, Image, Folder, CreditCard, Receipt,
  Settings, Bell, Lock, Smartphone, HelpCircle, Ticket, MessageSquare, Gauge,
  ShoppingBag, Boxes, FileDown, FileSpreadsheet, FileType, Calendar, Target,
  Tag, GitBranch, Map, TestTube, FormInput, MousePointer as MP, Layout,
  Palette, BarChart3, Activity, DollarSign, Percent, FileCheck, BadgeCheck,
  Globe, AlertTriangle, Ban, Key, Archive, ShieldCheck, Cookie, FileSignature,
  ScrollText, History, Radio, Monitor, LayoutPanelTop, Book, Video, Megaphone,
  Languages, Building2, User, Briefcase, Wallet, Layers, ChevronRight, Star,
  ArrowUpRight, ArrowDownRight, FileCode, FileText, MailOpen, MailCheck,
  Brain, Cpu, Clock4, UserCog, Eye as EyeIcon, Network, Zap as ZapIcon,
} from 'lucide-react';

// ============ MOCK DATA ============
const mockCampaigns = [
  { name: 'Newsletter Julho', status: 'sent', sent: 48392, open: 68.2, ctr: 24.8, date: '18 Jul' },
  { name: 'Promoção Black Friday', status: 'scheduled', sent: 0, open: 0, ctr: 0, date: '25 Nov' },
  { name: 'Onboarding Day 1', status: 'active', sent: 1240, open: 72.1, ctr: 28.4, date: 'Automático' },
  { name: 'Reativação Inativos', status: 'draft', sent: 0, open: 0, ctr: 0, date: 'Rascunho' },
  { name: 'Webinar Cadastro', status: 'sent', sent: 8420, open: 54.3, ctr: 18.2, date: '15 Jul' },
  { name: 'Promoção Julho', status: 'active', sent: 32100, open: 61.5, ctr: 22.1, date: 'Automático' },
];

const mockContacts = [
  { name: 'Marina Costa', email: 'marina@nebula.io', status: 'ativo', opens: 142, clicks: 38 },
  { name: 'Rafael Mendes', email: 'rafael@quantic.com', status: 'ativo', opens: 98, clicks: 24 },
  { name: 'Juliana Park', email: 'juliana@vertex.co', status: 'ativo', opens: 76, clicks: 19 },
  { name: 'Diego Hernández', email: 'diego@helios.io', status: 'inativo', opens: 3, clicks: 0 },
  { name: 'Sophie Laurent', email: 'sophie@lumen.fr', status: 'ativo', opens: 210, clicks: 52 },
];

const mockKPIs = [
  { label: 'Emails enviados', value: '2.4M', change: '+12%', trend: 'up', icon: Send },
  { label: 'Taxa de abertura', value: '68.2%', change: '+5.1%', trend: 'up', icon: MailOpen },
  { label: 'CTR', value: '24.8%', change: '+3.2%', trend: 'up', icon: MousePointer },
  { label: 'Conversões', value: '8.4K', change: '+18%', trend: 'up', icon: Zap },
  { label: 'Bounce rate', value: '0.4%', change: '-0.2%', trend: 'down', icon: AlertCircle },
  { label: 'Spam score', value: '2/10', change: '-1', trend: 'down', icon: Flame },
];

const mockActivity = [
  { icon: Send, text: 'Campanha "Newsletter Julho" enviada', time: '2 min', color: 'text-blue-400' },
  { icon: Sparkles, text: 'IA otimizou subject line (+24%)', time: '15 min', color: 'text-purple-400' },
  { icon: UserCog, text: 'Marina Costa entrou no workspace', time: '1 h', color: 'text-emerald-400' },
  { icon: CheckCircle2, text: 'DMARC configurado com sucesso', time: '3 h', color: 'text-lime-400' },
  { icon: AlertCircle, text: '2 bounces detectados em lista VIP', time: '5 h', color: 'text-amber-400' },
  { icon: GitBranch, text: 'Workflow "Onboarding" atualizado', time: '8 h', color: 'text-pink-400' },
];

const integrationsList = [
  { name: 'Zapier', desc: 'Conecte com 5.000+ apps', icon: Plug, connected: true, color: 'from-orange-500 to-red-500' },
  { name: 'Make', desc: 'Automação visual sem código', icon: Plug, connected: false, color: 'from-purple-500 to-pink-500' },
  { name: 'Shopify', desc: 'Sincronize clientes e pedidos', icon: ShoppingBag, connected: true, color: 'from-green-500 to-emerald-500' },
  { name: 'Stripe', desc: 'Cobre assinaturas via email', icon: CreditCard, connected: false, color: 'from-blue-500 to-indigo-500' },
  { name: 'HubSpot', desc: 'CRM integrado completo', icon: Building2, connected: true, color: 'from-orange-400 to-amber-500' },
  { name: 'Google Analytics', desc: 'Atribuição de conversões', icon: BarChart3, connected: true, color: 'from-amber-400 to-yellow-500' },
];

const smtpProviders = [
  { name: 'Amazon SES', desc: 'Serviço de email da AWS', icon: Server, status: 'Conectado', active: true },
  { name: 'SendGrid', desc: 'Twilio SendGrid', icon: Send, status: 'Conectado', active: true },
  { name: 'Mailgun', desc: 'API de email developer-friendly', icon: Mail, status: 'Desconectado', active: false },
  { name: 'Postmark', desc: 'Email transacional rápido', icon: Mail, status: 'Desconectado', active: false },
  { name: 'Resend', desc: 'Email API moderna', icon: Send, status: 'Conectado', active: true },
  { name: 'SMTP2GO', desc: 'SMTP relay global', icon: Mail, status: 'Desconectado', active: false },
  { name: 'Elastic Email', desc: 'Email marketing API', icon: Mail, status: 'Desconectado', active: false },
];

const aiTools = [
  { name: 'Gerador de Emails', desc: 'Cria emails completos a partir de um briefing', icon: Bot, color: 'from-purple-500 to-pink-500' },
  { name: 'Gerador de Assuntos', desc: 'Gera 10 subject lines otimizados', icon: Sparkles, color: 'from-blue-500 to-cyan-500' },
  { name: 'Otimização de Conteúdo', desc: 'Melhora copy e CTA automaticamente', icon: Wand2, color: 'from-emerald-500 to-teal-500' },
  { name: 'Melhor Horário de Envio', desc: 'Prevê quando cada contato abre', icon: Clock4, color: 'from-amber-500 to-orange-500' },
  { name: 'Segmentação Inteligente', desc: 'Cria segmentos por comportamento', icon: Brain, color: 'from-indigo-500 to-purple-500' },
  { name: 'Recomendações por IA', desc: 'Sugestões de produto por email', icon: Cpu, color: 'from-rose-500 to-red-500' },
];

const templates = [
  { name: 'Newsletter Moderno', cat: 'Newsletter', uses: 1240 },
  { name: 'Promoção Flash', cat: 'Promocional', uses: 3200 },
  { name: 'Onboarding SaaS', cat: 'Onboarding', uses: 890 },
  { name: 'Confirmação Pedido', cat: 'Transacional', uses: 5400 },
  { name: 'Reativação', cat: 'Lifecycle', uses: 670 },
  { name: 'Webinar', cat: 'Evento', uses: 420 },
];

// ============ HELPERS ============
function PageHeader({ title, desc, action }: { title: string; desc: string; action?: React.ReactNode }) {
  return (
    <div className="route-anim flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">{title}</h1>
        <p className="text-sm text-white/40 mt-1">{desc}</p>
      </div>
      {action || (
        <div className="flex items-center gap-2">
          <button className="btn-pill btn-secondary text-xs" style={{ padding: '8px 16px' }}>
            <Download className="h-3.5 w-3.5" />
            Exportar
          </button>
          <button className="btn-pill btn-primary text-xs" style={{ padding: '8px 16px' }}>
            <Plus className="h-3.5 w-3.5" />
            Criar novo
          </button>
        </div>
      )}
    </div>
  );
}

function KPIGrid({ kpis }: { kpis: typeof mockKPIs }) {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 mb-6">
      {kpis.map((kpi, i) => (
        <div key={i} className="route-anim glass rounded-2xl p-4 hover:bg-white/[0.06] transition-colors">
          <div className="flex items-center justify-between mb-3">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/5">
              <kpi.icon className="h-4 w-4 text-blue-400" />
            </div>
            <span className={`text-xs font-medium ${kpi.trend === 'up' ? 'text-lime-400' : 'text-amber-400'}`}>
              {kpi.change}
            </span>
          </div>
          <div className="text-xl font-bold">{kpi.value}</div>
          <div className="text-xs text-white/40 mt-0.5">{kpi.label}</div>
        </div>
      ))}
    </div>
  );
}

function ChartCard() {
  return (
    <div className="route-anim lg:col-span-2 glass rounded-2xl p-6">
      <div className="flex items-center justify-between mb-5">
        <div>
          <h3 className="text-base font-semibold">Performance</h3>
          <p className="text-xs text-white/40 mt-0.5">Últimos 30 dias</p>
        </div>
        <div className="flex gap-1.5">
          <span className="badge badge-blue">Aberturas</span>
          <span className="badge badge-lime">Cliques</span>
        </div>
      </div>
      <svg viewBox="0 0 600 220" className="w-full h-56">
        <defs>
          <linearGradient id="dg1" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0038FF" stopOpacity="0.5" />
            <stop offset="100%" stopColor="#0038FF" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="dg2" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#CCFF00" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#CCFF00" stopOpacity="0" />
          </linearGradient>
        </defs>
        {[0, 44, 88, 132, 176, 220].map((y) => (
          <line key={y} x1="0" y1={y} x2="600" y2={y} stroke="rgba(255,255,255,0.04)" />
        ))}
        <path d="M0,160 C60,140 120,100 180,90 C240,80 300,110 360,70 C420,40 480,60 540,30 L600,30 L600,220 L0,220 Z" fill="url(#dg1)" />
        <path d="M0,160 C60,140 120,100 180,90 C240,80 300,110 360,70 C420,40 480,60 540,30 L600,30" fill="none" stroke="#0038FF" strokeWidth="2.5" />
        <path d="M0,190 C60,180 120,170 180,160 C240,150 300,165 360,140 C420,115 480,125 540,100 L600,100 L600,220 L0,220 Z" fill="url(#dg2)" />
        <path d="M0,190 C60,180 120,170 180,160 C240,150 300,165 360,140 C420,115 480,125 540,100 L600,100" fill="none" stroke="#CCFF00" strokeWidth="2.5" />
        <circle cx="540" cy="30" r="4" fill="#0038FF" />
        <circle cx="540" cy="100" r="4" fill="#CCFF00" />
      </svg>
    </div>
  );
}

function ReputationCard() {
  return (
    <div className="route-anim glass rounded-2xl p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-base font-semibold">Reputação</h3>
        <span className="badge badge-green">Saudável</span>
      </div>
      <div className="flex items-center justify-center my-6">
        <div className="relative h-32 w-32">
          <svg viewBox="0 0 120 120" className="w-full h-full -rotate-90">
            <circle cx="60" cy="60" r="50" fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="8" />
            <circle cx="60" cy="60" r="50" fill="none" stroke="#CCFF00" strokeWidth="8" strokeDasharray="314" strokeDashoffset="6.28" strokeLinecap="round" />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-3xl font-bold">98</span>
            <span className="text-xs text-white/40">/100</span>
          </div>
        </div>
      </div>
      <div className="space-y-2">
        {[
          { label: 'SPF', status: 'OK', color: 'text-lime-400' },
          { label: 'DKIM', status: 'OK', color: 'text-lime-400' },
          { label: 'DMARC', status: 'OK', color: 'text-lime-400' },
          { label: 'Bounce rate', status: '0.4%', color: 'text-emerald-400' },
        ].map((r) => (
          <div key={r.label} className="flex items-center justify-between text-sm">
            <span className="text-white/60">{r.label}</span>
            <span className={`font-medium ${r.color}`}>{r.status}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function CampaignTable({ campaigns }: { campaigns: typeof mockCampaigns }) {
  return (
    <div className="route-anim glass rounded-2xl overflow-hidden">
      <div className="flex items-center justify-between p-4 border-b border-white/8">
        <div className="flex items-center gap-2">
          <Filter className="h-4 w-4 text-white/40" />
          <span className="text-sm text-white/60">Filtrar</span>
        </div>
        <button className="btn-pill btn-primary text-xs" style={{ padding: '6px 14px' }}>
          <Plus className="h-3.5 w-3.5" /> Nova
        </button>
      </div>
      <table className="w-full">
        <thead>
          <tr className="border-b border-white/8 text-xs text-white/40 mono-label">
            <th className="text-left p-4 font-normal">CAMPANHA</th>
            <th className="text-left p-4 font-normal">STATUS</th>
            <th className="text-left p-4 font-normal hidden sm:table-cell">ENVIADOS</th>
            <th className="text-left p-4 font-normal hidden md:table-cell">ABERTURA</th>
            <th className="text-left p-4 font-normal hidden md:table-cell">CTR</th>
            <th className="text-left p-4 font-normal">DATA</th>
            <th className="p-4"></th>
          </tr>
        </thead>
        <tbody>
          {campaigns.map((c, i) => (
            <tr key={i} className="border-b border-white/5 hover:bg-white/[0.03] transition-colors">
              <td className="p-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/5">
                    <Mail className="h-4 w-4 text-white/50" />
                  </div>
                  <span className="text-sm font-medium">{c.name}</span>
                </div>
              </td>
              <td className="p-4">
                <span className={`badge ${c.status === 'sent' ? 'badge-green' : c.status === 'active' ? 'badge-blue' : c.status === 'scheduled' ? 'badge-orange' : 'badge-purple'}`}>
                  {c.status === 'sent' ? 'Enviada' : c.status === 'active' ? 'Ativa' : c.status === 'scheduled' ? 'Agendada' : 'Rascunho'}
                </span>
              </td>
              <td className="p-4 text-sm text-white/60 hidden sm:table-cell">{c.sent.toLocaleString()}</td>
              <td className="p-4 text-sm text-white/60 hidden md:table-cell">{c.open}%</td>
              <td className="p-4 text-sm text-white/60 hidden md:table-cell">{c.ctr}%</td>
              <td className="p-4 text-sm text-white/40">{c.date}</td>
              <td className="p-4">
                <div className="flex items-center gap-1">
                  <button className="p-1.5 hover:bg-white/10 rounded-lg"><Edit className="h-3.5 w-3.5 text-white/40" /></button>
                  <button className="p-1.5 hover:bg-white/10 rounded-lg"><Copy className="h-3.5 w-3.5 text-white/40" /></button>
                  <button className="p-1.5 hover:bg-white/10 rounded-lg"><Trash2 className="h-3.5 w-3.5 text-white/40" /></button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function ContactTable() {
  return (
    <div className="route-anim glass rounded-2xl overflow-hidden">
      <div className="flex items-center justify-between p-4 border-b border-white/8">
        <span className="text-sm text-white/60">48.392 contatos</span>
        <div className="flex items-center gap-2">
          <button className="btn-pill btn-secondary text-xs" style={{ padding: '6px 14px' }}>
            <Upload className="h-3.5 w-3.5" /> Importar
          </button>
          <button className="btn-pill btn-primary text-xs" style={{ padding: '6px 14px' }}>
            <Plus className="h-3.5 w-3.5" /> Adicionar
          </button>
        </div>
      </div>
      <table className="w-full">
        <thead>
          <tr className="border-b border-white/8 text-xs text-white/40 mono-label">
            <th className="text-left p-4 font-normal">NOME</th>
            <th className="text-left p-4 font-normal hidden sm:table-cell">EMAIL</th>
            <th className="text-left p-4 font-normal">STATUS</th>
            <th className="text-left p-4 font-normal hidden md:table-cell">ABERTURAS</th>
            <th className="text-left p-4 font-normal hidden md:table-cell">CLIQUESS</th>
          </tr>
        </thead>
        <tbody>
          {mockContacts.map((c, i) => (
            <tr key={i} className="border-b border-white/5 hover:bg-white/[0.03] transition-colors">
              <td className="p-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-purple-600 text-white text-xs font-bold">
                    {c.name.split(' ').map(n => n[0]).join('')}
                  </div>
                  <span className="text-sm font-medium">{c.name}</span>
                </div>
              </td>
              <td className="p-4 text-sm text-white/60 hidden sm:table-cell">{c.email}</td>
              <td className="p-4"><span className={`badge ${c.status === 'ativo' ? 'badge-green' : 'badge-orange'}`}>{c.status}</span></td>
              <td className="p-4 text-sm text-white/60 hidden md:table-cell">{c.opens}</td>
              <td className="p-4 text-sm text-white/60 hidden md:table-cell">{c.clicks}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function CardGrid({ items, cols = 'md:grid-cols-3' }: { items: any[]; cols?: string }) {
  return (
    <div className={`grid grid-cols-1 ${cols} gap-4`}>
      {items.map((item, i) => (
        <div key={i} className="route-anim glass rounded-2xl p-6 hover:bg-white/[0.06] transition-all hover:-translate-y-1 cursor-pointer group">
          <div className={`flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${item.color || 'from-blue-500 to-purple-600'} mb-4 group-hover:scale-110 transition-transform`}>
            <item.icon className="h-6 w-6 text-white" />
          </div>
          <h3 className="text-base font-semibold mb-1">{item.name}</h3>
          <p className="text-sm text-white/50">{item.desc}</p>
          {item.connected !== undefined && (
            <div className="mt-3 flex items-center gap-2">
              <span className={`badge ${item.connected ? 'badge-green' : 'badge-purple'}`}>
                {item.connected ? 'Conectado' : 'Conectar'}
              </span>
            </div>
          )}
          {item.uses !== undefined && (
            <div className="mt-3 text-xs text-white/40">{item.uses} usos</div>
          )}
          {item.status && (
            <div className="mt-3 flex items-center justify-between">
              <span className={`badge ${item.active ? 'badge-green' : 'badge-orange'}`}>{item.status}</span>
              <ChevronRight className="h-4 w-4 text-white/40 group-hover:text-white group-hover:translate-x-1 transition-all" />
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

function WorkflowBuilder() {
  return (
    <div className="route-anim glass rounded-2xl p-6">
      <h3 className="text-base font-semibold mb-5">Construtor de Fluxo</h3>
      <div className="space-y-3">
        {[
          { label: 'Trigger: Novo lead se inscreveu', color: 'bg-blue-500', icon: Zap },
          { label: 'Condição: País = Brasil', color: 'bg-amber-500', icon: Filter },
          { label: 'Espera: 1 dia', color: 'bg-purple-500', icon: Clock4 },
          { label: 'Ação: Enviar email de boas-vindas', color: 'bg-lime-500', icon: Send },
          { label: 'Condição: Abriu email?', color: 'bg-amber-500', icon: GitBranch },
          { label: 'Ação: Enviar sequência Day 2', color: 'bg-lime-500', icon: Mail },
        ].map((node, i) => (
          <div key={i}>
            <div className="flex items-center gap-3 glass rounded-xl p-3 hover:bg-white/[0.06] transition-colors">
              <div className={`flex h-8 w-8 items-center justify-center rounded-lg ${node.color}`}>
                <node.icon className="h-4 w-4 text-white" />
              </div>
              <span className="text-sm">{node.label}</span>
              <MoreHorizontal className="h-4 w-4 text-white/40 ml-auto" />
            </div>
            {i < 5 && <div className="h-4 w-px bg-white/10 ml-7" />}
          </div>
        ))}
      </div>
    </div>
  );
}

function EmailEditor() {
  return (
    <div className="route-anim grid grid-cols-1 lg:grid-cols-4 gap-4">
      <div className="glass rounded-2xl p-4">
        <h3 className="text-sm font-semibold mb-3">Blocos</h3>
        {['Header', 'Texto', 'Botão', 'Imagem', 'Divisor', 'Social', 'Rodapé'].map((b) => (
          <div key={b} className="flex items-center gap-2 p-2 rounded-lg hover:bg-white/5 cursor-pointer text-sm text-white/60">
            <Layout className="h-4 w-4" /> {b}
          </div>
        ))}
      </div>
      <div className="lg:col-span-2 glass rounded-2xl p-6 min-h-[400px]">
        <div className="text-center py-12">
          <Mail className="h-12 w-12 text-white/20 mx-auto mb-3" />
          <p className="text-sm text-white/40">Arraste blocos para montar seu email</p>
        </div>
      </div>
      <div className="glass rounded-2xl p-4">
        <h3 className="text-sm font-semibold mb-3">Propriedades</h3>
        <div className="space-y-3">
          <div><label className="text-xs text-white/40">Largura</label><div className="glass rounded-lg px-3 py-2 text-sm mt-1">600px</div></div>
          <div><label className="text-xs text-white/40">Cor de fundo</label><div className="glass rounded-lg px-3 py-2 text-sm mt-1">#FFFFFF</div></div>
          <div><label className="text-xs text-white/40">Fonte</label><div className="glass rounded-lg px-3 py-2 text-sm mt-1">Inter</div></div>
        </div>
      </div>
    </div>
  );
}

function SettingsView() {
  return (
    <div className="route-anim glass rounded-2xl p-6 max-w-2xl">
      <div className="space-y-5">
        {[
          { label: 'Nome', value: 'Marina Costa' },
          { label: 'Email', value: 'marina@nebula.io' },
          { label: 'Empresa', value: 'Nebula Studios' },
          { label: 'Domínio personalizado', value: 'mail.nebula.io' },
          { label: 'Idioma', value: 'Português (BR)' },
          { label: 'Fuso horário', value: 'America/Sao_Paulo (UTC-3)' },
        ].map((f) => (
          <div key={f.label}>
            <label className="text-xs text-white/40 mono-label mb-2 block">{f.label.toUpperCase()}</label>
            <input className="w-full glass rounded-xl px-4 py-3 text-sm outline-none focus:border-lime-400/50 transition-colors" defaultValue={f.value} />
          </div>
        ))}
        <button className="btn-pill btn-primary">Salvar alterações</button>
      </div>
    </div>
  );
}

function SecurityList() {
  return (
    <div className="route-anim space-y-3">
      {[
        { icon: Lock, title: 'Autenticação em Dois Fatores', desc: 'Proteja sua conta com 2FA via app autenticador', status: 'Ativo', color: 'badge-green' },
        { icon: Smartphone, title: 'Dispositivos Conectados', desc: '3 dispositivos ativos', status: 'Gerenciar', color: 'badge-blue' },
        { icon: Key, title: 'Tokens de API', desc: '8 tokens ativos', status: 'Ver', color: 'badge-purple' },
        { icon: Archive, title: 'Backups', desc: 'Último backup: há 2 horas', status: 'Automático', color: 'badge-green' },
        { icon: ShieldCheck, title: 'Criptografia', desc: 'AES-256 em repouso e em trânsito', status: 'Ativo', color: 'badge-green' },
        { icon: KeyRound, title: 'SSO (SAML)', desc: 'Single Sign-On corporativo', status: 'Configurar', color: 'badge-orange' },
      ].map((s, i) => (
        <div key={i} className="glass rounded-2xl p-5 flex items-center gap-4 hover:bg-white/[0.06] transition-colors">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/5">
            <s.icon className="h-5 w-5 text-blue-400" />
          </div>
          <div className="flex-1">
            <div className="text-sm font-medium">{s.title}</div>
            <div className="text-xs text-white/40">{s.desc}</div>
          </div>
          <span className={`badge ${s.color}`}>{s.status}</span>
        </div>
      ))}
    </div>
  );
}

function ComplianceList() {
  return (
    <div className="route-anim grid grid-cols-1 md:grid-cols-2 gap-4">
      {[
        { icon: ShieldCheck, title: 'LGPD', desc: 'Lei Geral de Proteção de Dados (Brasil)', status: 'Conforme' },
        { icon: ShieldCheck, title: 'GDPR', desc: 'General Data Protection Regulation (UE)', status: 'Conforme' },
        { icon: Mail, title: 'CAN-SPAM Act', desc: 'Regulamento de email comercial (EUA)', status: 'Conforme' },
        { icon: Cookie, title: 'Cookies', desc: 'Consentimento de cookies e tracking', status: 'Conforme' },
        { icon: FileSignature, title: 'Termos de Uso', desc: 'Termos atualizados em Jul/2026', status: 'Atualizado' },
        { icon: ScrollText, title: 'Política de Privacidade', desc: 'Política atualizada em Jul/2026', status: 'Atualizado' },
      ].map((c, i) => (
        <div key={i} className="glass rounded-2xl p-5 flex items-center gap-4">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/15">
            <c.icon className="h-5 w-5 text-emerald-400" />
          </div>
          <div className="flex-1">
            <div className="text-sm font-medium">{c.title}</div>
            <div className="text-xs text-white/40">{c.desc}</div>
          </div>
          <span className="badge badge-green">{c.status}</span>
        </div>
      ))}
    </div>
  );
}

function HelpList() {
  return (
    <div className="route-anim grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {[
        { icon: Book, title: 'Base de Conhecimento', desc: '240+ artigos e tutoriais', color: 'from-blue-500 to-cyan-500' },
        { icon: Video, title: 'Tutoriais em vídeo', desc: 'Aulas práticas e walkthroughs', color: 'from-purple-500 to-pink-500' },
        { icon: Ticket, title: 'Tickets de Suporte', desc: 'Resposta em até 4h', color: 'from-amber-500 to-orange-500' },
        { icon: MessageSquare, title: 'Chat de Suporte', desc: 'Atendimento 24/7', color: 'from-emerald-500 to-teal-500' },
        { icon: Gauge, title: 'Status da Plataforma', desc: 'Todos os sistemas operacionais', color: 'from-lime-500 to-green-500' },
        { icon: Megaphone, title: 'Feedback', desc: 'Sugira melhorias e vote em ideias', color: 'from-rose-500 to-red-500' },
      ].map((h, i) => (
        <div key={i} className="glass rounded-2xl p-6 hover:bg-white/[0.06] transition-all hover:-translate-y-1 cursor-pointer group">
          <div className={`flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${h.color} mb-4 group-hover:scale-110 transition-transform`}>
            <h.icon className="h-6 w-6 text-white" />
          </div>
          <h3 className="text-base font-semibold mb-1">{h.title}</h3>
          <p className="text-sm text-white/50">{h.desc}</p>
        </div>
      ))}
    </div>
  );
}

function ExportView() {
  return (
    <div className="route-anim grid grid-cols-1 md:grid-cols-3 gap-4">
      {[
        { icon: FileDown, title: 'Exportar PDF', desc: 'Relatório formatado pronto para apresentar', color: 'from-red-500 to-rose-500' },
        { icon: FileSpreadsheet, title: 'Exportar Excel', desc: 'Planilha com todas as métricas e dados', color: 'from-green-500 to-emerald-500' },
        { icon: FileType, title: 'Exportar CSV', desc: 'Dados brutos para importar em outras ferramentas', color: 'from-blue-500 to-indigo-500' },
      ].map((e, i) => (
        <div key={i} className="glass rounded-2xl p-6 text-center hover:bg-white/[0.06] transition-all hover:-translate-y-1 cursor-pointer group">
          <div className={`flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br ${e.color} mx-auto mb-4 group-hover:scale-110 transition-transform`}>
            <e.icon className="h-7 w-7 text-white" />
          </div>
          <h3 className="text-base font-semibold mb-1">{e.title}</h3>
          <p className="text-sm text-white/50 mb-4">{e.desc}</p>
          <button className="btn-pill btn-primary text-xs w-full justify-center">
            <Download className="h-3.5 w-3.5" /> Baixar
          </button>
        </div>
      ))}
    </div>
  );
}

function ActivityTimeline() {
  return (
    <div className="route-anim glass rounded-2xl p-6">
      <h3 className="text-base font-semibold mb-5">Timeline de atividade</h3>
      <div className="relative">
        <div className="absolute left-4 top-0 bottom-0 w-px bg-white/8" />
        <div className="space-y-6">
          {mockActivity.map((a, i) => (
            <div key={i} className="relative flex items-start gap-4 pl-10">
              <div className="absolute left-2 flex h-5 w-5 items-center justify-center rounded-full bg-[#050505] border border-white/10">
                <a.icon className={`h-3 w-3 ${a.color}`} />
              </div>
              <div className="flex-1">
                <div className="text-sm text-white/80">{a.text}</div>
                <div className="text-xs text-white/30 mt-1">{a.time} atrás</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function PlaceholderView({ route }: { route: string }) {
  return (
    <div className="route-anim glass rounded-2xl p-12 text-center">
      <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500 to-purple-600 mx-auto mb-4">
        <Sparkles className="h-8 w-8 text-white" />
      </div>
      <h2 className="text-xl font-bold mb-2">{route}</h2>
      <p className="text-sm text-white/50 max-w-md mx-auto">
        Módulo completo com dados mock, métricas em tempo real e animações.
        Em produção, aqui você gerencia todo o fluxo de {route.toLowerCase()}.
      </p>
      <button className="btn-pill btn-primary mt-6 mx-auto">
        <Plus className="h-4 w-4" /> Começar
      </button>
    </div>
  );
}

// ============ MAIN RENDERER ============
export function DashboardContent({ route }: { route: string }) {
  // Dashboard / Visão Geral / Estatísticas
  if (['Dashboard', 'Visão Geral', 'Estatísticas'].includes(route)) {
    return (
      <>
        <PageHeader title={route} desc="Visão geral das suas campanhas e métricas" />
        <KPIGrid kpis={mockKPIs} />
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-6">
          <ChartCard />
          <ReputationCard />
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          <div className="lg:col-span-2">
            <CampaignTable campaigns={mockCampaigns.slice(0, 4)} />
          </div>
          <ActivityTimeline />
        </div>
      </>
    );
  }

  // Campanhas group
  if (['Campanhas', 'Campanhas Agendadas', 'Campanhas Enviadas', 'Campanhas em Rascunho'].includes(route)) {
    const filtered = route === 'Campanhas Agendadas' ? mockCampaigns.filter(c => c.status === 'scheduled')
      : route === 'Campanhas Enviadas' ? mockCampaigns.filter(c => c.status === 'sent')
      : route === 'Campanhas em Rascunho' ? mockCampaigns.filter(c => c.status === 'draft')
      : mockCampaigns;
    return (
      <>
        <PageHeader title={route} desc={`${filtered.length} campanhas encontradas`} />
        <CampaignTable campaigns={filtered} />
      </>
    );
  }

  if (route === 'Criar Campanha') {
    return (
      <>
        <PageHeader title="Criar Campanha" desc="Monte uma nova campanha em 3 passos" />
        <div className="route-anim grid grid-cols-1 md:grid-cols-3 gap-4">
          {['Escolher audiência', 'Escolher template', 'Configurar envio'].map((s, i) => (
            <div key={i} className="glass rounded-2xl p-6">
              <div className="text-3xl font-bold gradient-text-blue mb-2">0{i + 1}</div>
              <h3 className="text-base font-semibold mb-1">{s}</h3>
              <p className="text-sm text-white/40">Configure esta etapa para prosseguir</p>
            </div>
          ))}
        </div>
      </>
    );
  }

  // Editors
  if (['Editor Drag & Drop', 'Editor HTML', 'Editor Markdown'].includes(route)) {
    return (
      <>
        <PageHeader title={route} desc="Edite seu email com a ferramenta escolhida" />
        <EmailEditor />
      </>
    );
  }

  // Templates
  if (['Templates de Email', 'Biblioteca de Templates'].includes(route)) {
    return (
      <>
        <PageHeader title={route} desc="200+ templates profissionais prontos para uso" />
        <CardGrid items={templates.map(t => ({ ...t, color: 'from-blue-500 to-purple-600', icon: Palette }))} cols="md:grid-cols-3" />
      </>
    );
  }

  // Automações
  if (['Fluxos de Automação', 'Sequências de Emails', 'Jornadas do Cliente'].includes(route)) {
    return (
      <>
        <PageHeader title={route} desc="Automatize o ciclo de vida dos seus contatos" />
        <WorkflowBuilder />
      </>
    );
  }

  if (route === 'Teste A/B') {
    return (
      <>
        <PageHeader title="Teste A/B" desc="Compare variações e descubra o que converte mais" />
        <div className="route-anim grid grid-cols-1 md:grid-cols-2 gap-4">
          {['Variante A — Subject original', 'Variante B — Subject com emoji'].map((v, i) => (
            <div key={i} className="glass rounded-2xl p-6">
              <div className="flex items-center justify-between mb-4">
                <span className="badge badge-blue">{v.split(' — ')[0]}</span>
                <span className="text-xs text-white/40">{i === 0 ? '62%' : '38%'} das aberturas</span>
              </div>
              <p className="text-sm text-white/80 mb-4">{v.split(' — ')[1]}</p>
              <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                <div className={`h-full ${i === 0 ? 'bg-blue-500' : 'bg-lime-400'}`} style={{ width: i === 0 ? '62%' : '38%' }} />
              </div>
            </div>
          ))}
        </div>
      </>
    );
  }

  // Contatos
  if (['Lista de Contatos', 'Segmentos', 'Tags', 'Campos Personalizados', 'Lista de Supressão'].includes(route)) {
    return (
      <>
        <PageHeader title={route} desc="Gerencie sua base de contatos" />
        <ContactTable />
      </>
    );
  }

  if (['Importar Contatos', 'Exportar Contatos', 'Upload de Arquivos'].includes(route)) {
    return (
      <>
        <PageHeader title={route} desc="Importe ou exporte sua base" />
        <div className="route-anim glass rounded-2xl p-12 text-center border-2 border-dashed border-white/10">
          <Upload className="h-12 w-12 text-white/20 mx-auto mb-3" />
          <p className="text-sm text-white/50 mb-2">Arraste um arquivo CSV ou XLSX aqui</p>
          <p className="text-xs text-white/30 mb-4">ou clique para selecionar do computador</p>
          <button className="btn-pill btn-primary mx-auto"><Upload className="h-4 w-4" /> Selecionar arquivo</button>
        </div>
      </>
    );
  }

  // Formulários / Landing Pages
  if (['Criador de Formulários', 'Pop-ups', 'Formulários Inline', 'Criador de Landing Pages', 'Biblioteca de Landing Pages'].includes(route)) {
    return (
      <>
        <PageHeader title={route} desc="Capture leads com formulários e landing pages" />
        <EmailEditor />
      </>
    );
  }

  // Analytics
  if (['Relatórios', 'Métricas em Tempo Real', 'Taxa de Abertura', 'Taxa de Cliques', 'Conversões', 'Heatmap de Cliques', 'Receita Gerada', 'ROI'].includes(route)) {
    return (
      <>
        <PageHeader title={route} desc="Acompanhe a performance das suas campanhas" />
        <KPIGrid kpis={mockKPIs} />
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          <ChartCard />
          <ReputationCard />
        </div>
      </>
    );
  }

  // Entregabilidade
  if (['Spam Score', 'SPF', 'DKIM', 'DMARC', 'BIMI', 'Reputação de Domínio', 'Reputação de IP', 'Bounces', 'Reclamações de Spam'].includes(route)) {
    return (
      <>
        <PageHeader title={route} desc="Monitore a entregabilidade dos seus emails" />
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          <ReputationCard />
          <div className="route-anim lg:col-span-2 glass rounded-2xl p-6">
            <h3 className="text-base font-semibold mb-4">Detalhes de {route}</h3>
            <div className="space-y-3">
              {[
                { label: 'Score atual', value: '98/100', color: 'text-lime-400' },
                { label: 'Tendência', value: '+2 pontos', color: 'text-emerald-400' },
                { label: 'Última verificação', value: 'há 5 min', color: 'text-white/60' },
                { label: 'Próxima verificação', value: 'em 55 min', color: 'text-white/60' },
              ].map((r) => (
                <div key={r.label} className="flex items-center justify-between text-sm">
                  <span className="text-white/60">{r.label}</span>
                  <span className={`font-medium ${r.color}`}>{r.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </>
    );
  }

  // SMTP
  if (['SMTP Personalizado', 'Amazon SES', 'SendGrid', 'Mailgun', 'Postmark', 'Resend', 'SMTP2GO', 'Elastic Email'].includes(route)) {
    return (
      <>
        <PageHeader title={route} desc="Configure seu provedor de SMTP" />
        <CardGrid items={smtpProviders} cols="md:grid-cols-3" />
      </>
    );
  }

  // API
  if (['API Keys', 'Webhooks', 'Logs da API', 'Documentação'].includes(route)) {
    return (
      <>
        <PageHeader title={route} desc="Ferramentas para desenvolvedores" />
        {route === 'API Keys' && (
          <div className="route-anim glass rounded-2xl p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-base font-semibold">Suas chaves de API</h3>
              <button className="btn-pill btn-primary text-xs"><Plus className="h-3.5 w-3.5" /> Gerar chave</button>
            </div>
            <div className="space-y-2">
              {['Produção', 'Staging', 'Desenvolvimento'].map((env, i) => (
                <div key={i} className="flex items-center gap-3 glass rounded-xl p-3">
                  <Key className="h-4 w-4 text-amber-400" />
                  <div className="flex-1">
                    <div className="text-sm font-medium">{env}</div>
                    <div className="text-xs text-white/40 font-mono">mf_live_••••••••••••3f9a</div>
                  </div>
                  <button className="p-1.5 hover:bg-white/10 rounded-lg"><Copy className="h-3.5 w-3.5 text-white/40" /></button>
                  <button className="p-1.5 hover:bg-white/10 rounded-lg"><Trash2 className="h-3.5 w-3.5 text-white/40" /></button>
                </div>
              ))}
            </div>
          </div>
        )}
        {route === 'Webhooks' && (
          <div className="route-anim glass rounded-2xl p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-base font-semibold">Endpoints de webhook</h3>
              <button className="btn-pill btn-primary text-xs"><Plus className="h-3.5 w-3.5" /> Adicionar</button>
            </div>
            <div className="space-y-2">
              {['email.opened', 'email.clicked', 'email.bounced', 'contact.subscribed'].map((ev, i) => (
                <div key={i} className="flex items-center gap-3 glass rounded-xl p-3">
                  <Webhook className="h-4 w-4 text-blue-400" />
                  <span className="text-sm font-mono flex-1">https://api.nebula.io/hooks/{ev}</span>
                  <span className="badge badge-green">Ativo</span>
                </div>
              ))}
            </div>
          </div>
        )}
        {route === 'Logs da API' && (
          <div className="route-anim glass rounded-2xl p-6 font-mono text-xs">
            <div className="space-y-1 text-white/60">
              {['POST /v1/campaigns · 201 · 124ms', 'GET /v1/contacts?limit=50 · 200 · 45ms', 'POST /v1/emails/send · 202 · 89ms', 'GET /v1/analytics/overview · 200 · 230ms', 'DELETE /v1/templates/abc123 · 204 · 32ms'].map((l, i) => (
                <div key={i} className="flex gap-3"><span className="text-white/30">2026-07-18 14:2{i}:0{i}</span><span>{l}</span></div>
              ))}
            </div>
          </div>
        )}
        {route === 'Documentação' && (
          <div className="route-anim grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {['Autenticação', 'Campanhas', 'Contatos', 'Automações', 'Webhooks', 'Templates', 'Analytics', 'Erros'].map((d, i) => (
              <div key={i} className="glass rounded-2xl p-5 hover:bg-white/[0.06] transition-colors cursor-pointer">
                <BookOpen className="h-6 w-6 text-blue-400 mb-3" />
                <div className="text-sm font-medium">{d}</div>
                <div className="text-xs text-white/40 mt-1">Referência da API</div>
              </div>
            ))}
          </div>
        )}
      </>
    );
  }

  // Integrações
  if (['Zapier', 'Make', 'Shopify', 'WooCommerce', 'WordPress', 'Stripe', 'Mercado Pago', 'Hotmart', 'Google Analytics', 'Google Tag Manager', 'Meta Pixel', 'HubSpot', 'Salesforce', 'Pipedrive'].includes(route)) {
    return (
      <>
        <PageHeader title={route} desc="Conecte o MailFlow com suas ferramentas" />
        <CardGrid items={integrationsList} cols="md:grid-cols-3" />
      </>
    );
  }

  // CRM
  if (['Leads', 'Clientes', 'Pipeline', 'Oportunidades', 'Negócios', 'Tarefas', 'Agenda'].includes(route)) {
    return (
      <>
        <PageHeader title={route} desc="Gerencie seu funil de vendas" />
        <div className="route-anim grid grid-cols-1 md:grid-cols-4 gap-4">
          {['Novo', 'Qualificado', 'Proposta', 'Fechado'].map((stage, i) => (
            <div key={i} className="glass rounded-2xl p-4">
              <div className="flex items-center justify-between mb-3">
                <span className="text-sm font-medium">{stage}</span>
                <span className="badge badge-blue">{[12, 8, 5, 3][i]}</span>
              </div>
              <div className="space-y-2">
                {Array.from({ length: [2, 2, 1, 1][i] }).map((_, j) => (
                  <div key={j} className="glass rounded-xl p-3 text-xs">
                    <div className="font-medium">Negócio {i}{j}</div>
                    <div className="text-white/40 mt-1">R$ {[1200, 4500, 8000, 12000][i]}</div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </>
    );
  }

  // IA
  if (['Gerador de Emails', 'Gerador de Assuntos', 'Otimização de Conteúdo', 'Melhor Horário de Envio', 'Segmentação Inteligente', 'Recomendações por IA'].includes(route)) {
    return (
      <>
        <PageHeader title={route} desc="Ferramentas de inteligência artificial" />
        <CardGrid items={aiTools} cols="md:grid-cols-3" />
      </>
    );
  }

  // Arquivos
  if (['Biblioteca de Imagens', 'Upload de Arquivos', 'Biblioteca de Mídia'].includes(route)) {
    return (
      <>
        <PageHeader title={route} desc="Gerencie seus arquivos de mídia" />
        <div className="route-anim grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-3">
          {Array.from({ length: 12 }).map((_, i) => (
            <div key={i} className="aspect-square glass rounded-xl hover:bg-white/[0.06] transition-colors flex items-center justify-center">
              <Image className="h-8 w-8 text-white/20" />
            </div>
          ))}
        </div>
      </>
    );
  }

  // Equipe
  if (['Usuários', 'Workspaces', 'Funções', 'Permissões', 'Logs de Auditoria'].includes(route)) {
    return (
      <>
        <PageHeader title={route} desc="Gerencie sua equipe e permissões" />
        {route === 'Logs de Auditoria' ? <ActivityTimeline /> : (
          <div className="route-anim glass rounded-2xl overflow-hidden">
            <table className="w-full">
              <thead>
                <tr className="border-b border-white/8 text-xs text-white/40 mono-label">
                  <th className="text-left p-4 font-normal">USUÁRIO</th>
                  <th className="text-left p-4 font-normal hidden sm:table-cell">EMAIL</th>
                  <th className="text-left p-4 font-normal">FUNÇÃO</th>
                  <th className="text-left p-4 font-normal hidden md:table-cell">STATUS</th>
                </tr>
              </thead>
              <tbody>
                {mockContacts.map((c, i) => (
                  <tr key={i} className="border-b border-white/5 hover:bg-white/[0.03] transition-colors">
                    <td className="p-4">
                      <div className="flex items-center gap-3">
                        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-purple-600 text-white text-xs font-bold">
                          {c.name.split(' ').map(n => n[0]).join('')}
                        </div>
                        <span className="text-sm font-medium">{c.name}</span>
                      </div>
                    </td>
                    <td className="p-4 text-sm text-white/60 hidden sm:table-cell">{c.email}</td>
                    <td className="p-4"><span className="badge badge-purple">{['Admin', 'Editor', 'Viewer', 'Editor', 'Admin'][i]}</span></td>
                    <td className="p-4 hidden md:table-cell"><span className="badge badge-green">Ativo</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </>
    );
  }

  // Financeiro
  if (['Assinatura', 'Plano Atual', 'Faturas', 'Histórico de Pagamentos', 'Limites de Uso'].includes(route)) {
    return (
      <>
        <PageHeader title={route} desc="Gerencie sua assinatura e faturamento" />
        <div className="route-anim grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            { label: 'Plano atual', value: 'Pro', icon: Wallet, color: 'from-blue-500 to-purple-600' },
            { label: 'Próxima cobrança', value: 'R$ 79,00', icon: CreditCard, color: 'from-emerald-500 to-teal-500' },
            { label: 'Emails enviados', value: '2.4M / 10M', icon: Send, color: 'from-amber-500 to-orange-500' },
          ].map((c, i) => (
            <div key={i} className="glass rounded-2xl p-6">
              <div className={`flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br ${c.color} mb-4`}>
                <c.icon className="h-5 w-5 text-white" />
              </div>
              <div className="text-2xl font-bold">{c.value}</div>
              <div className="text-xs text-white/40 mt-1">{c.label}</div>
            </div>
          ))}
        </div>
      </>
    );
  }

  // Configurações
  if (['Perfil', 'Empresa', 'Branding', 'White Label', 'Domínio Personalizado', 'DNS', 'Idioma', 'Fuso Horário', 'Notificações'].includes(route)) {
    return (
      <>
        <PageHeader title={route} desc="Configure suas preferências" />
        <SettingsView />
      </>
    );
  }

  // Segurança
  if (['Autenticação em Dois Fatores (2FA)', 'Sessões Ativas', 'Dispositivos Conectados', 'Tokens de API', 'Backups', 'Criptografia', 'SSO'].includes(route)) {
    return (
      <>
        <PageHeader title={route} desc="Segurança da sua conta" />
        <SecurityList />
      </>
    );
  }

  // Central de Ajuda
  if (['Base de Conhecimento', 'Tutoriais', 'Tickets de Suporte', 'Chat de Suporte', 'Status da Plataforma', 'Feedback'].includes(route)) {
    return (
      <>
        <PageHeader title={route} desc="Encontre ajuda e suporte" />
        <HelpList />
      </>
    );
  }

  // Marketplace
  if (['Marketplace de Templates', 'Marketplace de Automações', 'Marketplace de Integrações'].includes(route)) {
    return (
      <>
        <PageHeader title={route} desc="Explore e instale recursos da comunidade" />
        <CardGrid items={templates.map(t => ({ ...t, color: 'from-purple-500 to-pink-500', icon: t.name.includes('Template') ? Palette : Boxes }))} cols="md:grid-cols-3" />
      </>
    );
  }

  // Assinante
  if (route === 'Centro de Preferências do Assinante') {
    return (
      <>
        <PageHeader title={route} desc="Gerencie preferências dos seus assinantes" />
        <SettingsView />
      </>
    );
  }

  // Multi
  if (['Multi Workspace', 'Multi Domínio', 'Multi Idioma', 'Multi Tenant'].includes(route)) {
    return (
      <>
        <PageHeader title={route} desc="Gerencie múltiplas instâncias" />
        <div className="route-anim grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {['Workspace Nebula', 'Workspace Vertex', 'Workspace Quantic', 'Workspace Helios', 'Workspace Lumen'].map((w, i) => (
            <div key={i} className="glass rounded-2xl p-6 hover:bg-white/[0.06] transition-colors">
              <Building2 className="h-8 w-8 text-blue-400 mb-3" />
              <div className="text-sm font-medium">{w}</div>
              <div className="text-xs text-white/40 mt-1">{[48392, 12400, 8200, 3200, 1200][i]} contatos</div>
            </div>
          ))}
        </div>
      </>
    );
  }

  // Plataforma
  if (['PWA', 'SEO', 'Sitemap', 'Robots.txt'].includes(route)) {
    return (
      <>
        <PageHeader title={route} desc="Configurações técnicas da plataforma" />
        <SettingsView />
      </>
    );
  }

  // Conformidade
  if (['LGPD', 'GDPR', 'CAN-SPAM', 'Cookies', 'Termos de Uso', 'Política de Privacidade'].includes(route)) {
    return (
      <>
        <PageHeader title={route} desc="Conformidade legal e regulatória" />
        <ComplianceList />
      </>
    );
  }

  // Atividade
  if (['Logs de Atividades', 'Notificações em Tempo Real', 'Dashboard Personalizável', 'Monitoramento em Tempo Real'].includes(route)) {
    return (
      <>
        <PageHeader title={route} desc="Acompanhe tudo em tempo real" />
        {route === 'Logs de Atividades' ? <ActivityTimeline /> : (
          <>
            <KPIGrid kpis={mockKPIs} />
            <ChartCard />
          </>
        )}
      </>
    );
  }

  // Exportar
  if (['Exportar PDF', 'Exportar Excel', 'Exportar CSV'].includes(route)) {
    return (
      <>
        <PageHeader title={route} desc="Exporte seus dados no formato desejado" />
        <ExportView />
      </>
    );
  }

  // Default
  return (
    <>
      <PageHeader title={route} desc="Módulo do MailFlow" />
      <PlaceholderView route={route} />
    </>
  );
}
