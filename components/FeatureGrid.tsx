'use client';

import {
  Mail, Send, Users, Workflow, BarChart3, Sparkles, FileText, Code2,
  Layout, MousePointerClick, GitBranch, Target, Upload, FormInput,
  TestTube, Bot, Clock, Globe, Shield, KeyRound, Webhook, Terminal,
  RefreshCw, Building2, UserCog, Layers, Palette, FileBarChart,
  Download, History, Lock, FileCheck, Zap, Eye, MousePointer,
  TrendingUp, AlertCircle, Server, Database, Plug, MailCheck,
} from 'lucide-react';

const features = [
  { icon: Mail, title: 'Criação de campanhas', desc: 'Crie campanhas profissionais em minutos com workflow guiado.' },
  { icon: Layout, title: 'Editor drag-and-drop', desc: 'Monte emails visuais arrastando blocos. Sem código.' },
  { icon: Code2, title: 'Editor HTML', desc: 'Controle total com editor HTML para desenvolvedores.' },
  { icon: FileText, title: 'Editor Markdown', desc: 'Escreva emails em Markdown com preview em tempo real.' },
  { icon: Palette, title: 'Templates profissionais', desc: 'Centenas de templates prontos para todas as ocasiões.' },
  { icon: Workflow, title: 'Automações', desc: 'Workflows visuais com gatilhos, condições e ramificações.' },
  { icon: GitBranch, title: 'Workflows', desc: 'Branches condicionais, loops e lógica avançada.' },
  { icon: Target, title: 'Segmentação avançada', desc: 'Filtros inteligentes por comportamento, dados e tempo.' },
  { icon: Users, title: 'Listas inteligentes', desc: 'Listas dinâmicas que se atualizam automaticamente.' },
  { icon: Upload, title: 'Importação de contatos', desc: 'CSV, API, integrações. Validação automática de emails.' },
  { icon: FormInput, title: 'Formulários', desc: 'Crie formulários de captura com validação e anti-spam.' },
  { icon: Layout, title: 'Landing pages', desc: 'Páginas de destino integradas às suas campanhas.' },
  { icon: MousePointerClick, title: 'Popups', desc: 'Popups e exit-intents com gatilhos comportamentais.' },
  { icon: TestTube, title: 'Testes A/B', desc: 'Teste assuntos, conteúdo, CTAs e horários automaticamente.' },
  { icon: Bot, title: 'IA para geração de emails', desc: 'Gere emails completos a partir de um briefing.' },
  { icon: Sparkles, title: 'IA para assuntos', desc: 'Sugestões de subject lines otimizadas para abertura.' },
  { icon: FileText, title: 'IA para conteúdo', desc: 'Copywriting inteligente que converte.' },
  { icon: TrendingUp, title: 'IA para conversão', desc: 'Otimização automática baseada em performance histórica.' },
  { icon: Send, title: 'Envio em massa', desc: 'Bilhões de emails com infraestrutura escalável.' },
  { icon: Clock, title: 'Disparos programados', desc: 'Agende envios com fuso horário inteligente.' },
  { icon: BarChart3, title: 'Analytics completos', desc: 'Métricas em tempo real, exportáveis e customizáveis.' },
  { icon: Eye, title: 'Mapas de calor', desc: 'Veja onde usuários clicam e scrollam em cada email.' },
  { icon: MailCheck, title: 'Taxa de abertura', desc: 'Tracking preciso com pixel e click tracking.' },
  { icon: MousePointer, title: 'CTR', desc: 'Click-through rate por link, por segmento, por campanha.' },
  { icon: AlertCircle, title: 'Bounce Rate', desc: 'Gestão automática de bounces e limpeza de listas.' },
  { icon: Shield, title: 'Spam Score', desc: 'Verificação de conteúdo antes do envio.' },
  { icon: Server, title: 'Reputação do domínio', desc: 'Monitoramento contínuo de IP e domínio.' },
  { icon: MailCheck, title: 'Entregabilidade', desc: 'Garantia de inbox placement nos principais provedores.' },
  { icon: KeyRound, title: 'SPF', desc: 'Configuração automática de Sender Policy Framework.' },
  { icon: Lock, title: 'DKIM', desc: 'Assinatura criptográfica de emails garantida.' },
  { icon: FileCheck, title: 'DMARC', desc: 'Políticas de autenticação e relatórios agregados.' },
  { icon: Webhook, title: 'Webhooks', desc: 'Eventos em tempo real para seu sistema.' },
  { icon: Terminal, title: 'API REST', desc: 'API completa e documentada para integrações.' },
  { icon: Server, title: 'SMTP', desc: 'Relay SMTP para envios transacionais.' },
  { icon: Plug, title: 'Integrações', desc: '200+ integrações nativas com suas ferramentas.' },
  { icon: Database, title: 'CRM', desc: 'Sincronização bidirecional com CRMs líderes.' },
  { icon: Users, title: 'Leads', desc: 'Captura, qualificação e nutrição de leads.' },
  { icon: GitBranch, title: 'Funis', desc: 'Funis visuais com etapas e automações.' },
  { icon: UserCog, title: 'Time', desc: 'Permissões, papéis e colaboração em equipe.' },
  { icon: Building2, title: 'Multi Workspace', desc: 'Múltiplos workspaces isolados por cliente.' },
  { icon: Layers, title: 'White Label', desc: 'Marca própria, domínio customizado e cores.' },
  { icon: FileBarChart, title: 'Relatórios', desc: 'Relatórios automáticos enviados por email.' },
  { icon: BarChart3, title: 'Dashboards', desc: 'Dashboards customizáveis com widgets.' },
  { icon: Download, title: 'Exportações', desc: 'Exporte dados em CSV, JSON, PDF e via API.' },
  { icon: History, title: 'Auditoria', desc: 'Log completo de todas as ações do time.' },
  { icon: Shield, title: 'Segurança', desc: 'Criptografia em trânsito e repouso, 2FA, SSO.' },
  { icon: FileCheck, title: 'LGPD', desc: 'Conformidade total com a lei brasileira.' },
  { icon: Globe, title: 'GDPR', desc: 'Compliance europeu nativo com DPIA.' },
];

export default function FeatureGrid() {
  return (
    <section id="features" className="section-gap">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="max-w-3xl mb-14 anime-reveal">
          <div className="eyebrow text-white/40 mb-4">RECURSOS</div>
          <h2 className="section-title text-balance">
            Tudo o que você precisa,
            <span className="gradient-text-blue"> nada faltando</span>
          </h2>
          <p className="mt-5 text-lg text-white/50 leading-relaxed text-pretty">
            Uma plataforma completa com cada funcionalidade que uma operação
            séria de email marketing exige — do criativo à entregabilidade.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3">
          {features.map((f) => (
            <div key={f.title} className="feature-card group">
              <div className="flex items-start gap-3">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white/5 border border-white/10 group-hover:bg-blue-500/10 group-hover:border-blue-500/20 transition-colors">
                  <f.icon className="h-4 w-4 text-white/70 group-hover:text-blue-400 transition-colors" />
                </div>
                <div>
                  <h3 className="text-sm font-semibold mb-1">{f.title}</h3>
                  <p className="text-xs text-white/45 leading-relaxed">{f.desc}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
