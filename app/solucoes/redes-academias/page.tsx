import InnerPage from '@/components/landing/InnerPage';
import { FeatureCard, CTABanner } from '@/components/landing/PageParts';
import { Building2, Users, CreditCard, BarChart3, Palette, Shield, Globe, Zap } from 'lucide-react';

export const metadata = { title: 'Redes de academias · GymOS', description: 'Gestão multiunidade para redes de academias.' };

const features = [
  { icon: Building2, title: 'Multiunidade nativa', desc: 'Gerencie todas as unidades em um único painel, com indicadores consolidados.', color: 'blue' as const },
  { icon: BarChart3, title: 'Indicadores consolidados', desc: 'Receita, retenção e ocupação por unidade e consolidado em tempo real.', color: 'cyan' as const },
  { icon: Users, title: 'Permissões por unidade', desc: 'Cada gestor enxerga apenas sua unidade; a matriz vê tudo.', color: 'emerald' as const },
  { icon: CreditCard, title: 'Financeiro consolidado', desc: 'Fluxo de caixa, DRE e inadimplência por unidade e consolidado.', color: 'amber' as const },
  { icon: Palette, title: 'White label por rede', desc: 'App e painel com a marca da sua rede em todas as unidades.', color: 'blue' as const },
  { icon: Shield, title: 'Isolamento de dados', desc: 'Cada unidade com dados isolados e segurança enterprise.', color: 'emerald' as const },
  { icon: Globe, title: 'Domínio personalizado', desc: 'Acesso via app.suarede.com.br com SSL e hospedagem inclusos.', color: 'cyan' as const },
  { icon: Zap, title: 'Padronização total', desc: 'Planos, cobranças e processos padronizados em toda a rede.', color: 'amber' as const },
];

export default function RedesPage() {
  return (
    <InnerPage
      eyebrow="Soluções · Redes de academias"
      title={<>Redes de academias <span className="gradient-text">no controle total</span></>}
      subtitle="Da primeira à centésima unidade, o GymOS padroniza processos, consolida indicadores e mantém cada unidade no eixo — sem perder a identidade da rede."
    >
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {features.map((f, i) => (
          <FeatureCard key={i} icon={<f.icon className="w-5 h-5" />} title={f.title} desc={f.desc} color={f.color} delay={i * 0.05} />
        ))}
      </div>
      <div className="mt-24"><CTABanner title="Escale sua rede com previsibilidade" desc="Gestão multiunidade completa para redes de academias." primaryLabel="Falar com vendas" primaryHref="/contato" /></div>
    </InnerPage>
  );
}
