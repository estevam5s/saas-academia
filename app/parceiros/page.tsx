import InnerPage from '@/components/landing/InnerPage';
import { FeatureCard, CTABanner } from '@/components/landing/PageParts';
import { Handshake, Store, Code, TrendingUp, Users, Globe } from 'lucide-react';

export const metadata = { title: 'Parceiros · GymOS', description: 'Programa de parceiros do GymOS.' };

const programs = [
  { icon: Store, title: 'Revendas', desc: 'Revenda o GymOS para academias da sua região e ganhe comissão recorrente.', color: 'blue' as const },
  { icon: Code, title: 'Integradores', desc: 'Crie integrações e automações sobre a API do GymOS.', color: 'cyan' as const },
  { icon: TrendingUp, title: 'Afiliados', desc: 'Indique academias e ganhe uma fatia da receita recorrente.', color: 'emerald' as const },
  { icon: Users, title: 'Consultores', desc: 'Ofereça implementação e consultoria para seus clientes.', color: 'amber' as const },
  { icon: Globe, title: 'Internacional', desc: 'Leve o GymOS para novos mercados e países.', color: 'blue' as const },
  { icon: Handshake, title: 'Tecnologia', desc: 'Parcerias com gateways, catracas e wearables.', color: 'emerald' as const },
];

export default function ParceirosPage() {
  return (
    <InnerPage
      eyebrow="Parceiros"
      title={<>Cresça <span className="gradient-text">junto com o GymOS</span></>}
      subtitle="Programas de parceria para revendas, integradores, afiliados e consultores que querem gerar receita recorrente com o GymOS."
    >
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {programs.map((f, i) => (
          <FeatureCard key={i} icon={<f.icon className="w-5 h-5" />} title={f.title} desc={f.desc} color={f.color} delay={i * 0.06} />
        ))}
      </div>
      <div className="mt-24"><CTABanner title="Vire parceiro GymOS" desc="Comece a gerar receita recorrente hoje." primaryLabel="Quero ser parceiro" primaryHref="/contato" /></div>
    </InnerPage>
  );
}
