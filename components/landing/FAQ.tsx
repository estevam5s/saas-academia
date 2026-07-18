'use client';
import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

const faqs = [
  {
    q: 'Preciso instalar algo na academia?',
    a: 'Não. O GymOS é 100% web. Você acessa de qualquer navegador, em qualquer dispositivo. O app do aluno e do professor são nativos para iOS e Android.',
  },
  {
    q: 'Como funciona a migração dos meus alunos?',
    a: 'Você importa via planilha CSV ou conectamos sua base existente. Nossa equipe de onboarding ajuda na migração completa, sem custo adicional nos planos anuais.',
  },
  {
    q: 'O app é white label de verdade?',
    a: 'Sim. O app sai com sua marca, suas cores, seu logo e seu domínio personalizado. Seus alunos não veem a marca GymOS em lugar nenhum.',
  },
  {
    q: 'Como funciona a cobrança automática?',
    a: 'Geramos cobranças via PIX, cartão de crédito e boleto automaticamente, conforme o vencimento. Lembretes são enviados por WhatsApp e push. Inadimplência é tratada com fluxos de recuperação automáticos.',
  },
  {
    q: 'A IA realmente monta treinos sozinha?',
    a: 'Sim. A IA considera objetivo, nível, histórico de treinos, lesões e disponibilidade. O professor pode revisar e ajustar antes de enviar para o aluno. É um copiloto, não uma substituição.',
  },
  {
    q: 'Funciona para redes com várias unidades?',
    a: 'Sim. O GymOS suporta multiempresa e multiunidade nativamente. Você gerencia todas as unidades em um único painel, com indicadores consolidados e por unidade.',
  },
  {
    q: 'Tem API para integração com meu sistema?',
    a: 'Sim. Oferecemos API REST completa e webhooks para todos os eventos do sistema. Você pode integrar com seu ERP, CRM, marketing e ferramentas de pagamento.',
  },
  {
    q: 'Quanto tempo leva para começar a usar?',
    a: 'Menos de 2 minutos para criar a conta. A maioria das academias está operando 100% no GymOS em até 7 dias, com alunos importados e cobranças configuradas.',
  },
];

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="relative py-24 md:py-32">
      <div className="max-w-3xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-xs font-semibold text-accent-cyan uppercase tracking-widest">
            FAQ
          </span>
          <h2 className="mt-4 text-4xl md:text-5xl font-bold tracking-tight text-white">
            Perguntas
            <span className="gradient-text"> frequentes</span>
          </h2>
        </div>

        <div className="space-y-3">
          {faqs.map((f, i) => (
            <div
              key={i}
              className={`rounded-2xl glass-light overflow-hidden transition-all duration-300 ${
                open === i ? 'bg-white/8' : 'hover:bg-white/5'
              }`}
            >
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="w-full flex items-center justify-between gap-4 p-5 text-left"
                aria-expanded={open === i}
              >
                <span className="text-sm md:text-base font-semibold text-white">{f.q}</span>
                <ChevronDown
                  className={`w-5 h-5 text-accent-cyan flex-shrink-0 transition-transform duration-300 ${
                    open === i ? 'rotate-180' : ''
                  }`}
                />
              </button>
              <div
                className="grid transition-all duration-300"
                style={{
                  gridTemplateRows: open === i ? '1fr' : '0fr',
                }}
              >
                <div className="overflow-hidden">
                  <p className="px-5 pb-5 text-sm text-slate-400 leading-relaxed">{f.a}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
