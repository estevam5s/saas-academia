import InnerPage from '@/components/landing/InnerPage';
import { FeatureCard, CTABanner } from '@/components/landing/PageParts';
import { Dumbbell, Calendar, TrendingUp, Bell, MessageSquare, Target, Smartphone, User } from 'lucide-react';

export const metadata = { title: 'Aplicativo · GymOS', description: 'App do aluno e do professor com a sua marca. White label nativo.' };

const studentFeatures = [
  { icon: Dumbbell, title: 'Treinos no bolso', desc: 'Treino do dia, histórico e progressão de carga visíveis no app.', color: 'blue' as const },
  { icon: Calendar, title: 'Agendamento', desc: 'Agende aulas, avaliações e personal direto pelo app.', color: 'cyan' as const },
  { icon: TrendingUp, title: 'Evolução', desc: 'Acompanhe medidas, fotos e bioimpedância ao longo do tempo.', color: 'emerald' as const },
  { icon: Bell, title: 'Pagamentos', desc: 'Receba lembretes e pague mensalidades via PIX sem sair do app.', color: 'amber' as const },
];

const coachFeatures = [
  { icon: User, title: 'Lista de alunos', desc: 'Veja quem treina hoje, histórico e progressão de cada aluno.', color: 'blue' as const },
  { icon: Calendar, title: 'Agenda do coach', desc: 'Gerencie horários, avaliações e personal de qualquer lugar.', color: 'cyan' as const },
  { icon: Target, title: 'Avaliações', desc: 'Registre medidas, fotos e bioimpedância direto no app.', color: 'emerald' as const },
  { icon: MessageSquare, title: 'Mensagens', desc: 'Converse com alunos e envie lembretes em massa.', color: 'amber' as const },
];

export default function AplicativoPage() {
  return (
    <InnerPage
      eyebrow="Aplicativo"
      title={<>Sua academia no bolso de <span className="gradient-text">cada aluno e professor</span></>}
      subtitle="Apps nativos white label para iOS e Android. Treinos, agenda, evolução e pagamentos — tudo com a sua marca, suas cores e seu domínio."
    >
      <div className="space-y-16">
        <div>
          <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
            <Smartphone className="w-5 h-5 text-cyan-400" /> App do aluno
          </h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {studentFeatures.map((f, i) => (
              <FeatureCard key={i} icon={<f.icon className="w-5 h-5" />} title={f.title} desc={f.desc} color={f.color} delay={i * 0.05} />
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
            <Dumbbell className="w-5 h-5 text-emerald-400" /> App do professor
          </h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {coachFeatures.map((f, i) => (
              <FeatureCard key={i} icon={<f.icon className="w-5 h-5" />} title={f.title} desc={f.desc} color={f.color} delay={i * 0.05} />
            ))}
          </div>
        </div>
      </div>

      <div className="mt-24">
        <CTABanner title="Seu app, sua marca, em 7 dias" desc="Publicamos nas lojas com a identidade da sua academia." />
      </div>
    </InnerPage>
  );
}
