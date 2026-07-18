import InnerPage from '@/components/landing/InnerPage';
import { FeatureCard, CTABanner } from '@/components/landing/PageParts';
import { Dumbbell, Calendar, Users, CreditCard, QrCode, BarChart3, Trophy, Zap } from 'lucide-react';

export const metadata = { title: 'Boxes de CrossFit · GymOS', description: 'Gestão para boxes de CrossFit com WODs, rankings e planos.' };

const features = [
  { icon: Dumbbell, title: 'WODs e treinos', desc: 'Distribua WODs do dia para todos os alunos direto no app.', color: 'amber' as const },
  { icon: Calendar, title: 'Agenda de classes', desc: 'Capacidade por classe com lista de espera automática.', color: 'cyan' as const },
  { icon: Users, title: 'Comunidade', desc: 'Rankings de presença, PRs e desafios para engajar a comunidade.', color: 'blue' as const },
  { icon: CreditCard, title: 'Planos ilimitados', desc: 'Planos unlimited, punch cards e drop-ins com cobrança automática.', color: 'emerald' as const },
  { icon: QrCode, title: 'Check-in rápido', desc: 'QR Code na entrada do box para check-in em segundos.', color: 'cyan' as const },
  { icon: BarChart3, title: 'Indicadores do box', desc: 'Ocupação por horário, ticket médio e retenção por plano.', color: 'blue' as const },
  { icon: Trophy, title: 'Rankings e PRs', desc: 'Registre personal records e crie leaderboards do seu box.', color: 'amber' as const },
  { icon: Zap, title: 'Drop-ins e visitantes', desc: 'Cobrança avulsa para drop-ins com check-in pelo app.', color: 'emerald' as const },
];

export default function CrossfitPage() {
  return (
    <InnerPage
      eyebrow="Soluções · Boxes de CrossFit"
      title={<>Boxes de CrossFit <span className="gradient-text">com comunidade ativa</span></>}
      subtitle="WODs, rankings, planos e check-in pensados para a cultura CrossFit. Sua comunidade mais engajada, sua operação mais leve."
    >
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {features.map((f, i) => (
          <FeatureCard key={i} icon={<f.icon className="w-5 h-5" />} title={f.title} desc={f.desc} color={f.color} delay={i * 0.05} />
        ))}
      </div>
      <div className="mt-24"><CTABanner title="Seu box, mais forte" desc="Gestão completa para boxes de CrossFit. Comece grátis." /></div>
    </InnerPage>
  );
}
