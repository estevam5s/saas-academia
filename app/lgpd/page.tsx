import InnerPage from '@/components/landing/InnerPage';
import { FileText } from 'lucide-react';

export const metadata = { title: 'LGPD · GymOS', description: 'Como o GymOS cumpre a LGPD.' };

const sections = [
  { h: 'O que é a LGPD', p: 'A Lei Geral de Proteção de Dados (Lei 13.709/2018) regula o tratamento de dados pessoais no Brasil. O GymOS cumpre integralmente a LGPD como controlador e processador.' },
  { h: 'Nossa postura', p: 'Atuamos como processador de dados dos nossos Clientes e como controlador dos dados de usuários da plataforma. Em ambas as funções, seguimos os princípios da LGPD.' },
  { h: 'Princípios que seguimos', p: 'Finalidade, adequação, necessidade, livre acesso, qualidade, transparência, segurança, prevenção, não discriminação e responsabilização.' },
  { h: 'Bases legais', p: 'Tratamos dados com base em consentimento, execução de contrato, cumprimento de obrigação legal, exercício regular de direitos e legítimo interesse.' },
  { h: 'Direitos do titular', p: 'O titular pode acessar, corrigir, portar, eliminar, opor-se e revogar consentimento. Facilitamos o exercício de todos os direitos via dpo@gymos.com.br.' },
  { h: 'Encarregado (DPO)', p: 'Nosso Encarregado pelo Tratamento de Dados Pessoais está disponível em dpo@gymos.com.br para comunicação com titulares e a ANPD.' },
  { h: 'Transferência internacional', p: 'Quando transferimos dados para fora do Brasil, utilizamos as salvaguardas previstas na LGPD: cláusulas contratuais, certificações e consentimento específico.' },
  { h: 'Medidas de segurança', p: 'Criptografia em trânsito (TLS 1.3) e em repouso (AES-256), controle de acesso baseado em função, monitoramento 24/7, backups criptografados e auditorias periódicas.' },
  { h: 'Resposta a incidentes', p: 'Possuímos plano de resposta a incidentes. Em caso de incidente que possa causar risco aos titulares, comunicamos à ANPD e aos afetados no prazo legal.' },
  { h: 'Contrato com clientes', p: 'Celebramos Termo de Confidencialidade e Tratamento de Dados com todos os Clientes, definindo responsabilidades de controlador e processador.' },
];

export default function LGPDPage() {
  return (
    <InnerPage
      eyebrow="Legal"
      title={<>LGPD no <span className="gradient-text">GymOS</span></>}
      subtitle="Como cumprimos a Lei Geral de Proteção de Dados."
    >
      <div className="max-w-3xl space-y-8">
        <div className="flex items-center gap-3 p-5 rounded-2xl glass-light">
          <FileText className="w-6 h-6 text-cyan-400" />
          <p className="text-sm text-slate-400">
            Conformidade LGPD é um compromisso contínuo do GymOS.
          </p>
        </div>
        {sections.map((s, i) => (
          <div key={i}>
            <h2 className="text-lg font-semibold text-white mb-2">{s.h}</h2>
            <p className="text-slate-400 leading-relaxed">{s.p}</p>
          </div>
        ))}
      </div>
    </InnerPage>
  );
}
