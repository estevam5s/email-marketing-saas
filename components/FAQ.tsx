'use client';

import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

const faqs = [
  {
    q: 'Como funciona o plano gratuito?',
    a: 'Você pode enviar até 1.000 emails por mês para até 500 contatos gratuitamente, com acesso a todos os editores, automações básicas e analytics. Sem cartão de crédito necessário.',
  },
  {
    q: 'A IA realmente gera emails completos?',
    a: 'Sim. Descreva o objetivo da campanha em uma frase e a IA gera assunto, preheader, corpo, CTA e sugestões de imagem. Tudo editável e otimizado com base na sua performance histórica.',
  },
  {
    q: 'Como é tratada a entregabilidade?',
    a: 'Configuramos SPF, DKIM e DMARC automaticamente no seu domínio. Monitoramos reputação 24/7, gerenciamos bounces e mantemos relações com os principais provedores (Gmail, Outlook, Apple) para garantir inbox placement.',
  },
  {
    q: 'A plataforma é compatível com LGPD e GDPR?',
    a: 'Sim. Consentimento, opt-out automático, exportação e deleção de dados, logs de auditoria e DPIA estão disponíveis nativamente em todos os planos.',
  },
  {
    q: 'Existe limite de envios?',
    a: 'Os planos pagos não têm limite de volume — você paga por contato ativo, não por email enviado. A infraestrutura escala automaticamente para bilhões de envios.',
  },
  {
    q: 'Posso usar minha própria marca (white label)?',
    a: 'Sim. Nos planos Business e Enterprise você pode usar seu próprio domínio, logo, cores e remover qualquer menção à MailFlow. Multi workspace isola clientes.',
  },
  {
    q: 'Como funciona a API e os webhooks?',
    a: 'Oferecemos REST API completa com SDKs para JavaScript, Python, Go, PHP, Ruby e Java. Webhooks disparam em tempo real para abertura, clique, bounce, reclamação e conversão.',
  },
  {
    q: 'Existe suporte em português?',
    a: 'Sim. Suporte 24/7 em português, inglês e espanhol. Planos Enterprise incluem gerente de conta dedicado e SLA com tempo de resposta garantido.',
  },
];

function FAQItem({ faq, isOpen, onToggle }: { faq: typeof faqs[0]; isOpen: boolean; onToggle: () => void }) {
  return (
    <div className="glass rounded-2xl overflow-hidden">
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between p-5 text-left hover:bg-white/[0.02] transition-colors"
      >
        <span className="text-base font-medium pr-4">{faq.q}</span>
        <ChevronDown
          className={`h-5 w-5 text-white/40 shrink-0 transition-transform duration-300 ${
            isOpen ? 'rotate-180' : ''
          }`}
        />
      </button>
      <div
        className="overflow-hidden transition-all duration-300 ease-out"
        style={{ maxHeight: isOpen ? '300px' : '0px' }}
      >
        <div className="px-5 pb-5 text-sm text-white/60 leading-relaxed">
          {faq.a}
        </div>
      </div>
    </div>
  );
}

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="section-gap">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <div className="text-center mb-12">
          <div className="eyebrow text-white/40 mb-4">FAQ</div>
          <h2 className="section-title text-balance">
            Perguntas
            <span className="gradient-text-blue"> frequentes</span>
          </h2>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <FAQItem
              key={i}
              faq={faq}
              isOpen={openIndex === i}
              onToggle={() => setOpenIndex(openIndex === i ? null : i)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
