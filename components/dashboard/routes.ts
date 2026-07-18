import {
  LayoutDashboard, BarChart3, Activity, Mail, Plus, Clock, Send, FileEdit,
  FileCode, FileText, Layout, Workflow, GitBranch, Map, TestTube,
  Users, Target, Tag, ListPlus, Upload, Download, Ban, FormInput, MousePointer,
  FileBarChart, Zap, Eye, MousePointerClick, DollarSign, Percent, Flame, Shield,
  KeyRound, FileCheck, Globe, Server, Database, Code2, Webhook, BookOpen,
  Plug, ShoppingCart, Store, CreditCard, Building2, TrendingUp, CheckCircle,
  Calendar, Bot, Sparkles, Image, Folder, UserCog, Layers, Receipt, Wallet,
  Settings, User, Briefcase, Palette, Globe2, Bell, Lock,
  Smartphone, Key, Archive, HelpCircle, Video, Ticket,
  MessageSquare, Gauge, Megaphone, ShoppingBag, Boxes, MailCheck, Languages,
  Search, ShieldCheck, Cookie,
  FileSignature, ScrollText, History, Radio, LayoutPanelTop, Monitor, FileDown,
  FileSpreadsheet, FileType, MailOpen, ListChecks, Filter,
  GitMerge, Route, Clock4, BarChart2, LineChart, PieChart,
  Network, Cpu, Brain, Wand2, CalendarClock, FileSearch,
  FolderUp, FolderOpen, FolderPlus, ShieldQuestion,
  Building, BadgeCheck,
  Moon, Sun, AlertTriangle, Check, X, ChevronRight, ChevronDown,
} from 'lucide-react';

export type RouteItem = { icon: any; label: string };
export type RouteGroup = { label: string; items: RouteItem[] };

export const routeGroups: RouteGroup[] = [
  {
    label: 'Painel',
    items: [
      { icon: LayoutDashboard, label: 'Dashboard' },
      { icon: BarChart3, label: 'Visão Geral' },
      { icon: Activity, label: 'Estatísticas' },
    ],
  },
  {
    label: 'Campanhas',
    items: [
      { icon: Mail, label: 'Campanhas' },
      { icon: Plus, label: 'Criar Campanha' },
      { icon: Clock, label: 'Campanhas Agendadas' },
      { icon: Send, label: 'Campanhas Enviadas' },
      { icon: FileEdit, label: 'Campanhas em Rascunho' },
      { icon: FileCode, label: 'Editor HTML' },
      { icon: FileText, label: 'Editor Markdown' },
      { icon: Layout, label: 'Editor Drag & Drop' },
      { icon: Palette, label: 'Templates de Email' },
      { icon: Layout, label: 'Biblioteca de Templates' },
    ],
  },
  {
    label: 'Automações',
    items: [
      { icon: Workflow, label: 'Fluxos de Automação' },
      { icon: GitBranch, label: 'Sequências de Emails' },
      { icon: Map, label: 'Jornadas do Cliente' },
      { icon: TestTube, label: 'Teste A/B' },
    ],
  },
  {
    label: 'Contatos',
    items: [
      { icon: Users, label: 'Lista de Contatos' },
      { icon: Target, label: 'Segmentos' },
      { icon: Tag, label: 'Tags' },
      { icon: ListPlus, label: 'Campos Personalizados' },
      { icon: Upload, label: 'Importar Contatos' },
      { icon: Download, label: 'Exportar Contatos' },
      { icon: Ban, label: 'Lista de Supressão' },
    ],
  },
  {
    label: 'Formulários',
    items: [
      { icon: FormInput, label: 'Criador de Formulários' },
      { icon: MousePointer, label: 'Pop-ups' },
      { icon: FormInput, label: 'Formulários Inline' },
    ],
  },
  {
    label: 'Landing Pages',
    items: [
      { icon: Layout, label: 'Criador de Landing Pages' },
      { icon: Layout, label: 'Biblioteca de Landing Pages' },
    ],
  },
  {
    label: 'Analytics',
    items: [
      { icon: FileBarChart, label: 'Relatórios' },
      { icon: Activity, label: 'Métricas em Tempo Real' },
      { icon: MailOpen, label: 'Taxa de Abertura' },
      { icon: MousePointerClick, label: 'Taxa de Cliques' },
      { icon: CheckCircle, label: 'Conversões' },
      { icon: Eye, label: 'Heatmap de Cliques' },
      { icon: DollarSign, label: 'Receita Gerada' },
      { icon: Percent, label: 'ROI' },
    ],
  },
  {
    label: 'Entregabilidade',
    items: [
      { icon: Flame, label: 'Spam Score' },
      { icon: Shield, label: 'SPF' },
      { icon: KeyRound, label: 'DKIM' },
      { icon: FileCheck, label: 'DMARC' },
      { icon: BadgeCheck, label: 'BIMI' },
      { icon: Globe, label: 'Reputação de Domínio' },
      { icon: Server, label: 'Reputação de IP' },
      { icon: AlertTriangle, label: 'Bounces' },
      { icon: Ban, label: 'Reclamações de Spam' },
    ],
  },
  {
    label: 'SMTP',
    items: [
      { icon: Server, label: 'SMTP Personalizado' },
      { icon: Send, label: 'Amazon SES' },
      { icon: Mail, label: 'SendGrid' },
      { icon: Send, label: 'Mailgun' },
      { icon: Mail, label: 'Postmark' },
      { icon: Send, label: 'Resend' },
      { icon: Mail, label: 'SMTP2GO' },
      { icon: Mail, label: 'Elastic Email' },
    ],
  },
  {
    label: 'API',
    items: [
      { icon: Key, label: 'API Keys' },
      { icon: Webhook, label: 'Webhooks' },
      { icon: Code2, label: 'Logs da API' },
      { icon: BookOpen, label: 'Documentação' },
    ],
  },
  {
    label: 'Integrações',
    items: [
      { icon: Plug, label: 'Zapier' },
      { icon: Plug, label: 'Make' },
      { icon: ShoppingCart, label: 'Shopify' },
      { icon: ShoppingCart, label: 'WooCommerce' },
      { icon: Globe, label: 'WordPress' },
      { icon: CreditCard, label: 'Stripe' },
      { icon: CreditCard, label: 'Mercado Pago' },
      { icon: CreditCard, label: 'Hotmart' },
      { icon: BarChart3, label: 'Google Analytics' },
      { icon: BarChart3, label: 'Google Tag Manager' },
      { icon: BarChart3, label: 'Meta Pixel' },
      { icon: Building2, label: 'HubSpot' },
      { icon: Building2, label: 'Salesforce' },
      { icon: Building2, label: 'Pipedrive' },
    ],
  },
  {
    label: 'CRM',
    items: [
      { icon: Users, label: 'Leads' },
      { icon: CheckCircle, label: 'Clientes' },
      { icon: GitBranch, label: 'Pipeline' },
      { icon: TrendingUp, label: 'Oportunidades' },
      { icon: DollarSign, label: 'Negócios' },
      { icon: CheckCircle, label: 'Tarefas' },
      { icon: Calendar, label: 'Agenda' },
    ],
  },
  {
    label: 'IA',
    items: [
      { icon: Bot, label: 'Gerador de Emails' },
      { icon: Sparkles, label: 'Gerador de Assuntos' },
      { icon: Wand2, label: 'Otimização de Conteúdo' },
      { icon: Clock4, label: 'Melhor Horário de Envio' },
      { icon: Brain, label: 'Segmentação Inteligente' },
      { icon: Cpu, label: 'Recomendações por IA' },
    ],
  },
  {
    label: 'Arquivos',
    items: [
      { icon: Image, label: 'Biblioteca de Imagens' },
      { icon: FolderUp, label: 'Upload de Arquivos' },
      { icon: Folder, label: 'Biblioteca de Mídia' },
    ],
  },
  {
    label: 'Equipe',
    items: [
      { icon: Users, label: 'Usuários' },
      { icon: Building2, label: 'Workspaces' },
      { icon: Shield, label: 'Funções' },
      { icon: Lock, label: 'Permissões' },
      { icon: ScrollText, label: 'Logs de Auditoria' },
    ],
  },
  {
    label: 'Financeiro',
    items: [
      { icon: CreditCard, label: 'Assinatura' },
      { icon: Wallet, label: 'Plano Atual' },
      { icon: Receipt, label: 'Faturas' },
      { icon: History, label: 'Histórico de Pagamentos' },
      { icon: Gauge, label: 'Limites de Uso' },
    ],
  },
  {
    label: 'Configurações',
    items: [
      { icon: User, label: 'Perfil' },
      { icon: Building2, label: 'Empresa' },
      { icon: Palette, label: 'Branding' },
      { icon: Layers, label: 'White Label' },
      { icon: Globe, label: 'Domínio Personalizado' },
      { icon: Server, label: 'DNS' },
      { icon: Languages, label: 'Idioma' },
      { icon: Clock, label: 'Fuso Horário' },
      { icon: Bell, label: 'Notificações' },
    ],
  },
  {
    label: 'Segurança',
    items: [
      { icon: Lock, label: 'Autenticação em Dois Fatores (2FA)' },
      { icon: Monitor, label: 'Sessões Ativas' },
      { icon: Smartphone, label: 'Dispositivos Conectados' },
      { icon: Key, label: 'Tokens de API' },
      { icon: Archive, label: 'Backups' },
      { icon: ShieldCheck, label: 'Criptografia' },
      { icon: KeyRound, label: 'SSO' },
    ],
  },
  {
    label: 'Central de Ajuda',
    items: [
      { icon: BookOpen, label: 'Base de Conhecimento' },
      { icon: Video, label: 'Tutoriais' },
      { icon: Ticket, label: 'Tickets de Suporte' },
      { icon: MessageSquare, label: 'Chat de Suporte' },
      { icon: Gauge, label: 'Status da Plataforma' },
      { icon: Megaphone, label: 'Feedback' },
    ],
  },
  {
    label: 'Marketplace',
    items: [
      { icon: ShoppingBag, label: 'Marketplace de Templates' },
      { icon: Boxes, label: 'Marketplace de Automações' },
      { icon: Plug, label: 'Marketplace de Integrações' },
    ],
  },
  {
    label: 'Assinante',
    items: [
      { icon: MailCheck, label: 'Centro de Preferências do Assinante' },
    ],
  },
  {
    label: 'Multi',
    items: [
      { icon: Building2, label: 'Multi Workspace' },
      { icon: Globe, label: 'Multi Domínio' },
      { icon: Languages, label: 'Multi Idioma' },
      { icon: Building2, label: 'Multi Tenant' },
    ],
  },
  {
    label: 'Plataforma',
    items: [
      { icon: Smartphone, label: 'PWA' },
      { icon: Search, label: 'SEO' },
      { icon: FileText, label: 'Sitemap' },
      { icon: FileText, label: 'Robots.txt' },
    ],
  },
  {
    label: 'Conformidade',
    items: [
      { icon: ShieldCheck, label: 'LGPD' },
      { icon: ShieldCheck, label: 'GDPR' },
      { icon: Mail, label: 'CAN-SPAM' },
      { icon: Cookie, label: 'Cookies' },
      { icon: FileSignature, label: 'Termos de Uso' },
      { icon: ScrollText, label: 'Política de Privacidade' },
    ],
  },
  {
    label: 'Atividade',
    items: [
      { icon: History, label: 'Logs de Atividades' },
      { icon: Radio, label: 'Notificações em Tempo Real' },
      { icon: LayoutPanelTop, label: 'Dashboard Personalizável' },
      { icon: Monitor, label: 'Monitoramento em Tempo Real' },
    ],
  },
  {
    label: 'Exportar',
    items: [
      { icon: FileDown, label: 'Exportar PDF' },
      { icon: FileSpreadsheet, label: 'Exportar Excel' },
      { icon: FileType, label: 'Exportar CSV' },
    ],
  },
];

export const allRoutes: string[] = routeGroups.flatMap(g => g.items.map(i => i.label));
