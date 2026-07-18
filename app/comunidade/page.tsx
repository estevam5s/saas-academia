import InnerPage from '@/components/landing/InnerPage';
import { MessageSquare, Users, Calendar, Trophy } from 'lucide-react';

export const metadata = { title: 'Comunidade · GymOS', description: 'Junte-se à comunidade GymOS.' };

export default function ComunidadePage() {
  return (
    <InnerPage
      eyebrow="Comunidade"
      title={<>Junte-se a milhares de <span className="gradient-text">gestores de academia</span></>}
      subtitle="Troque experiências, tire dúvidas e aprenda com quem já escalou com o GymOS."
    >
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { icon: MessageSquare, title: 'Fórum', value: '12.4K membros', color: 'blue' as const },
          { icon: Users, title: 'Grupos regionais', value: '38 grupos', color: 'cyan' as const },
          { icon: Calendar, title: 'Eventos', value: '4 por mês', color: 'emerald' as const },
          { icon: Trophy, title: 'Desafios', value: '2 ativos', color: 'amber' as const },
        ].map((c, i) => (
          <div key={i} className="p-6 rounded-2xl glass-light hover:bg-white/8 hover:-translate-y-1 transition-all duration-300">
            <c.icon className={`w-7 h-7 text-${c.color}-400 mb-3`} />
            <div className="text-2xl font-bold text-white">{c.value}</div>
            <div className="text-sm text-slate-400">{c.title}</div>
          </div>
        ))}
      </div>
    </InnerPage>
  );
}
