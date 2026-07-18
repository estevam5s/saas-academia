import InnerPage from '@/components/landing/InnerPage';
import { FeatureCard, CTABanner } from '@/components/landing/PageParts';
import { DollarSign, Wallet, AlertCircle, PiggyBank, Receipt, TrendingUp, CreditCard, BarChart3 } from 'lucide-react';

export const metadata = { title: 'Financeiro · GymOS', description: 'Gestão financeira completa para academias: receitas, despesas, cobranças e fluxo de caixa.' };

const features = [
  { icon: DollarSign, title: 'Receitas automatizadas', desc: 'Mensalidades geradas e cobradas automaticamente via PIX, cartão e boleto.', color: 'emerald' as const },
  { icon: Wallet, title: 'Despesas organizadas', desc: 'Lançamentos, categorias e conciliação sem planilhas.', color: 'amber' as const },
  { icon: AlertCircle, title: 'Controle de inadimplência', desc: 'Fluxos automáticos de recuperação com lembretes progressivos.', color: 'blue' as const },
  { icon: PiggyBank, title: 'Margem e projeções', desc: 'Veja margem líquida por unidade e projeções de receita em tempo real.', color: 'cyan' as const },
  { icon: Receipt, title: 'Cobrança automática', desc: 'PIX, cartão e boleto com recorrencia e recuperação inteligente.', color: 'emerald' as const },
  { icon: TrendingUp, title: 'Fluxo de caixa', desc: 'Entradas e saídas consolidadas por unidade e por período.', color: 'blue' as const },
  { icon: CreditCard, title: 'Gateways integrados', desc: 'Stripe, Mercado Pago, Pagar.me e outros prontos para uso.', color: 'cyan' as const },
  { icon: BarChart3, title: 'Relatórios financeiros', desc: 'DRE, fluxo de caixa, inadimplência e rentabilidade exportáveis.', color: 'amber' as const },
];

export default function FinanceiroPage() {
  return (
    <InnerPage
      eyebrow="Gestão financeira"
      title={<>Cada real entra, sai e <span className="gradient-text-green">fica rastreado</span></>}
      subtitle="Receitas, despesas, mensalidades, inadimplência e projeções — tudo automatizado e visível em tempo real, por unidade e consolidado."
    >
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {features.map((f, i) => (
          <FeatureCard key={i} icon={<f.icon className="w-5 h-5" />} title={f.title} desc={f.desc} color={f.color} delay={i * 0.05} />
        ))}
      </div>

      <div className="mt-24">
        <CTABanner title="Financeiro sem planilhas. Sem caos." desc="Automatize cobranças e acompanhe cada real em tempo real." />
      </div>
    </InnerPage>
  );
}
