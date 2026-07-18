import InnerPage from '@/components/landing/InnerPage';
import { FeatureCard, CTABanner } from '@/components/landing/PageParts';
import { Users, Dumbbell, Calendar, CreditCard, Smartphone, MessageSquare, BarChart3, Zap } from 'lucide-react';

export const metadata = { title: 'Personal trainers · GymOS', description: 'Gestão para personal trainers autônomos.' };

const features = [
  { icon: Users, title: 'CRM de alunos', desc: 'Perfil, histórico, treinos e pagamentos de cada aluno em um só lugar.', color: 'blue' as const },
  { icon: Dumbbell, title: 'Treinos por IA', desc: 'Monte treinos personalizados em segundos, adaptados a cada aluno.', color: 'amber' as const },
  { icon: Calendar, title: 'Agenda de sessões', desc: 'Agendamento, remarcacoes e lembretes automáticos via WhatsApp.', color: 'cyan' as const },
  { icon: CreditCard, title: 'Cobrança recorrente', desc: 'Mensalidades e pacotes com cobrança automática via PIX e cartão.', color: 'emerald' as const },
  { icon: Smartphone, title: 'App para alunos', desc: 'App com sua marca para treinos, agenda e evolução.', color: 'cyan' as const },
  { icon: MessageSquare, title: 'Comunicação direta', desc: 'Chat com alunos e disparo de lembretes em massa.', color: 'amber' as const },
  { icon: BarChart3, title: 'Indicadores pessoais', desc: 'Receita, taxa de retorno e ocupação da sua agenda.', color: 'blue' as const },
  { icon: Zap, title: 'Automação total', desc: 'Do agendamento ao pagamento, tudo roda sozinho.', color: 'emerald' as const },
];

export default function PersonalPage() {
  return (
    <InnerPage
      eyebrow="Soluções · Personal trainers"
      title={<>Personal trainers <span className="gradient-text">sem papelada</span></>}
      subtitle="Menos tempo administrando, mais tempo treinando. O GymOS automatiza agenda, cobrança e treinos para você focar no que importa."
    >
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {features.map((f, i) => (
          <FeatureCard key={i} icon={<f.icon className="w-5 h-5" />} title={f.title} desc={f.desc} color={f.color} delay={i * 0.05} />
        ))}
      </div>
      <div className="mt-24"><CTABanner title="Sua agenda cheia, sua operação leve" desc="Gestão completa para personal trainers. Comece grátis." /></div>
    </InnerPage>
  );
}
