'use client';

import './globals.css';
import { Inter, JetBrains_Mono } from 'next/font/google';

import ChatwootLoader from "./ChatwootLoader";
const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
});

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR" className={`${inter.variable} ${jetbrainsMono.variable}`}>
      <head>
        <title>MailFlow — Plataforma de Email Marketing com IA</title>
        <meta name="description" content="A plataforma de Email Marketing mais completa do mercado. Automações, IA, analytics avançado, editor drag-and-drop, testes A/B e muito mais. Experimente grátis." />
        <meta name="keywords" content="email marketing, automação de email, campanhas de email, newsletter, email marketing brasil, email marketing IA" />
        <meta name="robots" content="index, follow" />
        <link rel="canonical" href="https://mailflow.app" />

        {/* Open Graph */}
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://mailflow.app" />
        <meta property="og:title" content="MailFlow — Plataforma de Email Marketing com IA" />
        <meta property="og:description" content="A plataforma de Email Marketing mais completa do mercado. Automações, IA, analytics avançado, editor drag-and-drop, testes A/B e muito mais." />
        <meta property="og:image" content="https://mailflow.app/og-image.png" />
        <meta property="og:site_name" content="MailFlow" />
        <meta property="og:locale" content="pt_BR" />

        {/* Twitter */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:site" content="@mailflow" />
        <meta name="twitter:title" content="MailFlow — Plataforma de Email Marketing com IA" />
        <meta name="twitter:description" content="A plataforma de Email Marketing mais completa do mercado." />
        <meta name="twitter:image" content="https://mailflow.app/og-image.png" />

        {/* PWA / App */}
        <meta name="theme-color" content="#050505" />
        <meta name="application-name" content="MailFlow" />
        <link rel="manifest" href="/manifest.json" />

        {/* Structured Data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@graph': [
                {
                  '@type': 'Organization',
                  '@id': 'https://mailflow.app/#organization',
                  name: 'MailFlow',
                  url: 'https://mailflow.app',
                  logo: 'https://mailflow.app/logo.png',
                  sameAs: ['https://twitter.com/mailflow', 'https://linkedin.com/company/mailflow'],
                },
                {
                  '@type': 'SoftwareApplication',
                  name: 'MailFlow',
                  applicationCategory: 'BusinessApplication',
                  operatingSystem: 'Web',
                  description: 'Plataforma de Email Marketing com IA, automações avançadas e analytics completo.',
                  url: 'https://mailflow.app',
                  offers: {
                    '@type': 'Offer',
                    price: '0',
                    priceCurrency: 'BRL',
                    description: 'Plano gratuito disponível',
                  },
                },
              ],
            }),
          }}
        />
      </head>
      <body className={`${inter.className} antialiased bg-[#050505] text-white overflow-x-hidden`}>
        {children}
              <ChatwootLoader />
      </body>
    </html>
  );
}
