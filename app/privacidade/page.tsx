import InnerPage from '@/components/landing/InnerPage';
import { Lock } from 'lucide-react';

export const metadata = { title: 'Privacidade · GymOS', description: 'Política de privacidade do GymOS.' };

const sections = [
  { h: '1. Introdução', p: 'A GymOS Tecnologia Ltda ("nós", "nosso") respeita sua privacidade e está comprometida em proteger seus dados pessoais em conformidade com a LGPD (Lei 13.709/2018).' },
  { h: '2. Dados que coletamos', p: 'Coletamos dados de cadastro (nome, email, telefone), dados de operação (alunos, pagamentos, treinos) e dados de uso (logs, métricas). Coletamos apenas o necessário para a prestação do Serviço.' },
  { h: '3. Base legal', p: 'Tratamos seus dados com base no consentimento, na execução de contrato, no cumprimento de obrigações legais e em nossos legítimos interesses comerciais.' },
  { h: '4. Como usamos seus dados', p: 'Utilizamos os dados para prestar o Serviço, processar pagamentos, enviar comunicações, melhorar a plataforma e cumprir obrigações legais.' },
  { h: '5. Compartilhamento', p: 'Não vendemos seus dados. Compartilhamos apenas com processadores essenciais (gateways de pagamento, provedores de nuvem) e quando exigido por lei.' },
  { h: '6. Seus direitos', p: 'Você pode acessar, corrigir, portar, anonimizar ou excluir seus dados, além de revogar consentimento. Para exercer seus direitos, contato@gymos.com.br.' },
  { h: '7. Segurança', p: 'Aplicamos criptografia em trânsito e em repouso, controle de acesso, monitoramento contínuo e auditorias de segurança. Mais detalhes em nossa página de Segurança.' },
  { h: '8. Retenção', p: 'Mantemos seus dados pelo tempo necessário para a prestação do Serviço e cumprimento de obrigações legais. Após o encerramento, removemos em até 90 dias.' },
  { h: '9. Transferência internacional', p: 'Alguns processadores estão fora do Brasil. Garantimos que a transferência segue as salvaguardas da LGPD e do ANPD.' },
  { h: '10. Alterações', p: 'Esta política pode ser atualizada. Notificaremos sobre mudanças materiais. O uso continuado implica aceitação.' },
  { h: '11. Contato do DPO', p: 'Nosso Encarregado de Dados pode ser contatado em dpo@gymos.com.br para qualquer questão relacionada a privacidade.' },
];

export default function PrivacidadePage() {
  return (
    <InnerPage
      eyebrow="Legal"
      title={<>Política de <span className="gradient-text">privacidade</span></>}
      subtitle="Última atualização: 1º de outubro de 2025."
    >
      <div className="max-w-3xl space-y-8">
        <div className="flex items-center gap-3 p-5 rounded-2xl glass-light">
          <Lock className="w-6 h-6 text-cyan-400" />
          <p className="text-sm text-slate-400">
            Sua privacidade é prioridade. Seguimos a LGPD à risca.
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
