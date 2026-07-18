import InnerPage from '@/components/landing/InnerPage';
import { FeatureCard, CTABanner } from '@/components/landing/PageParts';
import { Calendar, ClipboardCheck, TrendingUp, CreditCard, Smartphone, MessageSquare, Users, BarChart3 } from 'lucide-react';

export const metadata = { title: 'Pilates · GymOS', description: 'Gestão para estúdios de pilates com avaliações e evolução.' };

const features = [
  { icon: Calendar, title: 'Agenda por sessão', desc: 'Agendamento de sessões individuais e em grupo com confirmação automática.', color: 'cyan' as const },
  { icon: ClipboardCheck, title: 'Avaliações posturais', desc: 'Registre avaliação postural, flexibilidade e evolução por aluno.', color: 'blue' as const },
  { icon: TrendingUp, title: 'Evolução do aluno', desc: 'Gráficos de progresso de flexibilidade, força e postura.', color: 'emerald' as const },
  { icon: CreditCard, title: 'Planos e pacotes', desc: 'Pacotes de 10 sessões, mensalidades e combos com cobrança automática.', color: 'amber' as const },
  { icon: Smartphone, title: 'App do aluno', desc: 'App white label para agendamento e acompanhamento de evolução.', color: 'cyan' as const },
  { icon: MessageSquare, title: 'Lembretes anti-no-show', desc: 'Confirmação de presença 24h antes via WhatsApp e push.', color: 'amber' as const },
  { icon: Users, title: 'Gestão de professores', desc: 'Atribuição de alunos, agenda e comissionamento por sessão.', color: 'blue' as const },
  { icon: BarChart3, title: 'Indicadores do estúdio', desc: 'Ocupação, taxa de retorno e receita por modalidade.', color: 'emerald' as const },
];

export default function PilatesPage() {
  return (
    <InnerPage
      eyebrow="Soluções · Pilates"
      title={<>Pilates com <span className="gradient-text-green">evolução visível</span></>}
      subtitle="Avaliações posturais, agendamento por sessão e acompanhamento de evolução. Seus alunos veem o progresso, você vê a retenção crescer."
    >
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {features.map((f, i) => (
          <FeatureCard key={i} icon={<f.icon className="w-5 h-5" />} title={f.title} desc={f.desc} color={f.color} delay={i * 0.05} />
        ))}
      </div>
      <div className="mt-24"><CTABanner title="Pilates mais rentável, alunos mais fiéis" desc="Gestão completa para estúdios de pilates. Comece grátis." /></div>
    </InnerPage>
  );
}
