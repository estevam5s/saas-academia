import InnerPage from '@/components/landing/InnerPage';
import { FeatureCard, CTABanner } from '@/components/landing/PageParts';
import { Palette, Globe, Building2, Users, Smartphone, Shield } from 'lucide-react';

export const metadata = { title: 'White Label · GymOS', description: 'Sua marca, suas cores, seu domínio. Multiempresa e multiunidade.' };

const features = [
  { icon: Palette, title: 'Sua identidade visual', desc: 'Logo, cores e tipografia da sua academia em todo o app e painel.', color: 'blue' as const },
  { icon: Globe, title: 'Seu domínio', desc: 'Acesso via app.suaacademia.com.br, com SSL e hospedagem inclusos.', color: 'cyan' as const },
  { icon: Building2, title: 'Multiunidade', desc: 'Gerencie várias unidades em um único painel, com indicadores consolidados.', color: 'emerald' as const },
  { icon: Users, title: 'Multiempresa', desc: 'Cada empresa com seus usuários, permissões e dados isolados.', color: 'amber' as const },
  { icon: Smartphone, title: 'Apps nas lojas', desc: 'Publicação na App Store e Google Play com a sua marca.', color: 'blue' as const },
  { icon: Shield, title: 'Isolamento de dados', desc: 'Cada unidade enxerga apenas seus próprios dados, com segurança enterprise.', color: 'emerald' as const },
];

export default function WhiteLabelPage() {
  return (
    <InnerPage
      eyebrow="White Label"
      title={<>Sua marca na frente. <span className="gradient-text">A tecnologia por trás.</span></>}
      subtitle="O GymOS sai com a identidade da sua academia. Seus alunos não veem nossa marca em lugar nenhum — só a sua."
    >
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {features.map((f, i) => (
          <FeatureCard key={i} icon={<f.icon className="w-5 h-5" />} title={f.title} desc={f.desc} color={f.color} delay={i * 0.06} />
        ))}
      </div>

      <div className="mt-24">
        <CTABanner title="Coloque a sua marca no app hoje" desc="White label disponível a partir do plano Pro." primaryLabel="Ver planos" />
      </div>
    </InnerPage>
  );
}
