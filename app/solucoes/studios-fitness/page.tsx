import InnerPage from '@/components/landing/InnerPage';
import { FeatureCard, CTABanner } from '@/components/landing/PageParts';
import { Calendar, Users, CreditCard, Dumbbell, Smartphone, QrCode, MessageSquare, BarChart3 } from 'lucide-react';

export const metadata = { title: 'Estúdios fitness · GymOS', description: 'Gestão para estúdios fitness, pilates e treinos personalizados.' };

const features = [
  { icon: Calendar, title: 'Agenda inteligente', desc: 'Agendamento de sessões e classes com confirmação automática.', color: 'cyan' as const },
  { icon: Users, title: 'Gestão de clientes', desc: 'CRM com perfil, histórico e preferências de cada cliente.', color: 'blue' as const },
  { icon: CreditCard, title: 'Planos e pacotes', desc: 'Venda pacotes de sessões e mensalidades com cobrança automática.', color: 'emerald' as const },
  { icon: Dumbbell, title: 'Treinos personalizados', desc: 'Monte treinos por IA adaptados ao objetivo de cada cliente.', color: 'amber' as const },
  { icon: Smartphone, title: 'App com sua marca', desc: 'App white label para agendamento e acompanhamento de evolução.', color: 'cyan' as const },
  { icon: QrCode, title: 'Check-in por app', desc: 'Confirmação de presença pelo app, sem papel nem caderno.', color: 'blue' as const },
  { icon: MessageSquare, title: 'Lembretes automáticos', desc: 'WhatsApp e push para reduzir no-shows em até 70%.', color: 'amber' as const },
  { icon: BarChart3, title: 'Indicadores de ocupação', desc: 'Veja ocupação por horário, professor e modalidade.', color: 'emerald' as const },
];

export default function StudiosPage() {
  return (
    <InnerPage
      eyebrow="Soluções · Estúdios fitness"
      title={<>Estúdios fitness <span className="gradient-text">sem no-show</span></>}
      subtitle="Agendamento, cobrança e acompanhamento de evolução integrados. Seus clientes sentem uma experiência premium do primeiro contato."
    >
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {features.map((f, i) => (
          <FeatureCard key={i} icon={<f.icon className="w-5 h-5" />} title={f.title} desc={f.desc} color={f.color} delay={i * 0.05} />
        ))}
      </div>
      <div className="mt-24"><CTABanner title="Estúdio mais rentável, clientes mais felizes" desc="Comece grátis hoje e veja a diferença em semanas." /></div>
    </InnerPage>
  );
}
