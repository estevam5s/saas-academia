import InnerPage from '@/components/landing/InnerPage';
import { FeatureCard, CTABanner } from '@/components/landing/PageParts';
import { Users, CreditCard, Calendar, Dumbbell, QrCode, BarChart3, Receipt, Smartphone } from 'lucide-react';

export const metadata = { title: 'Academias · GymOS', description: 'Gestão completa para academias de musculação e fitness.' };

const features = [
  { icon: Users, title: 'CRM de alunos', desc: 'Perfil completo, histórico, treinos e pagamentos centralizados.', color: 'blue' as const },
  { icon: CreditCard, title: 'Mensalidades automáticas', desc: 'Cobrança recorrente via PIX, cartão e boleto sem intervenção manual.', color: 'emerald' as const },
  { icon: QrCode, title: 'Check-in QR Code', desc: 'Catraca integrada com QR Code e biometria para fluxo zero fila.', color: 'cyan' as const },
  { icon: Dumbbell, title: 'Treinos por IA', desc: 'Monte treinos personalizados em segundos, adaptados a cada aluno.', color: 'amber' as const },
  { icon: Calendar, title: 'Agenda de aulas', desc: 'Calendário de aulas coletivas e avaliações físicas integrado.', color: 'blue' as const },
  { icon: Receipt, title: 'Controle financeiro', desc: 'Fluxo de caixa, inadimplência e DRE por unidade em tempo real.', color: 'emerald' as const },
  { icon: Smartphone, title: 'App do aluno', desc: 'App white label com treinos, agenda e pagamentos com sua marca.', color: 'cyan' as const },
  { icon: BarChart3, title: 'Dashboard executivo', desc: 'Indicadores de receita, retenção e ocupação em tempo real.', color: 'amber' as const },
];

export default function AcademiasPage() {
  return (
    <InnerPage
      eyebrow="Soluções · Academias"
      title={<>A gestão que <span className="gradient-text">academias de musculação</span> precisam</>}
      subtitle="Do primeiro aluno à milésima matrícula, o GymOS acompanha o crescimento da sua academia sem planilhas, sem caos e sem perdas."
    >
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {features.map((f, i) => (
          <FeatureCard key={i} icon={<f.icon className="w-5 h-5" />} title={f.title} desc={f.desc} color={f.color} delay={i * 0.05} />
        ))}
      </div>
      <div className="mt-24"><CTABanner title="Sua academia no próximo nível" desc="Junte-se a milhares de academias que já escalaram com o GymOS." /></div>
    </InnerPage>
  );
}
