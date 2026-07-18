import InnerPage from '@/components/landing/InnerPage';
import { FeatureCard, CTABanner } from '@/components/landing/PageParts';
import { Users, CreditCard, Calendar, Dumbbell, QrCode, ClipboardCheck, MessageSquare, BarChart3, Receipt, Smartphone, ScanLine, FileText, Code2, Palette, Sparkles } from 'lucide-react';

export const metadata = { title: 'Recursos · GymOS', description: 'Todos os recursos da plataforma GymOS para gestão de academias.' };

const groups = [
  { icon: Users, title: 'Gestão de alunos', desc: 'CRM completo com perfil, histórico, treinos e pagamentos de cada aluno em um só lugar.', color: 'blue' as const },
  { icon: CreditCard, title: 'Financeiro', desc: 'Mensalidades, cobranças, inadimplência e fluxo de caixa automatizados.', color: 'emerald' as const },
  { icon: Calendar, title: 'Agenda inteligente', desc: 'Calendário de aulas, agendamento de avaliações e gestão de horários.', color: 'cyan' as const },
  { icon: Dumbbell, title: 'Treinos', desc: 'Monte treinos por IA, adapte por aluno e acompanhe a evolução.', color: 'amber' as const },
  { icon: Sparkles, title: 'Inteligência Artificial', desc: 'IA monta treinos, prevê evasão e gera insights de negócio.', color: 'blue' as const },
  { icon: QrCode, title: 'Check-in QR Code', desc: 'Acesso por QR Code, biometria e catraca integrada.', color: 'cyan' as const },
  { icon: ClipboardCheck, title: 'Avaliação física', desc: 'Bioimpedância, medidas corporais, fotos de evolução e relatórios.', color: 'emerald' as const },
  { icon: MessageSquare, title: 'CRM e mensagens', desc: 'Dispare mensagens, lembretes e campanhas por WhatsApp e push.', color: 'amber' as const },
  { icon: BarChart3, title: 'Analytics', desc: 'Indicadores em tempo real, relatórios e dashboards executivos.', color: 'blue' as const },
  { icon: Receipt, title: 'Cobranças e PIX', desc: 'PIX, cartão e boleto com cobrança automática e recuperação.', color: 'emerald' as const },
  { icon: Smartphone, title: 'App do aluno', desc: 'Aplicativo white label com treinos, agenda e evolução.', color: 'cyan' as const },
  { icon: ScanLine, title: 'Controle de acesso', desc: 'Catraca, biometria e QR Code com validação em tempo real.', color: 'amber' as const },
  { icon: FileText, title: 'Relatórios', desc: 'Relatórios financeiros, operacionais e de retenção exportáveis.', color: 'blue' as const },
  { icon: Code2, title: 'API e Webhooks', desc: 'Integre com seu stack, automatize fluxos e receba eventos.', color: 'emerald' as const },
  { icon: Palette, title: 'White Label', desc: 'Sua marca, suas cores, seu domínio. Multiempresa e multiunidade.', color: 'cyan' as const },
];

export default function RecursosPage() {
  return (
    <InnerPage
      eyebrow="Recursos"
      title={<>Tudo que sua academia precisa, <span className="gradient-text">numa só plataforma</span></>}
      subtitle="15 módulos integrados que substituem planilhas, sistemas avulsos e processos manuais. Cada recurso foi desenhado para escalar com sua operação."
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {groups.map((f, i) => (
          <FeatureCard key={i} icon={<f.icon className="w-5 h-5" />} title={f.title} desc={f.desc} color={f.color} delay={i * 0.05} />
        ))}
      </div>

      <div className="mt-24">
        <CTABanner title="Pronto para conhecer tudo isso?" desc="Comece grátis hoje. Sem cartão de crédito, sem complicação." />
      </div>
    </InnerPage>
  );
}
