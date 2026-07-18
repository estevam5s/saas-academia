import InnerPage from '@/components/landing/InnerPage';
import { FeatureCard, CTABanner } from '@/components/landing/PageParts';
import { Target, Users, Globe, Zap, Heart, Shield } from 'lucide-react';

export const metadata = { title: 'Sobre nós · GymOS', description: 'A história e missão do GymOS.' };

const values = [
  { icon: Target, title: 'Foco no problema real', desc: 'Construímos para o dono de academia, não para o investidor.', color: 'blue' as const },
  { icon: Users, title: 'Cliente no centro', desc: 'Cada decisão começa ouvindo quem usa o produto todos os dias.', color: 'cyan' as const },
  { icon: Globe, title: 'Brasil primeiro', desc: 'Feito no Brasil, para o Brasil. PIX, LGPD e realidade local nativos.', color: 'emerald' as const },
  { icon: Zap, title: 'Velocidade', desc: 'Lançamos melhorias toda semana. A plataforma evolui com você.', color: 'amber' as const },
  { icon: Heart, title: 'Paixão pelo fitness', desc: 'Somos atletas, coaches e pessoas que vivem o movimento.', color: 'blue' as const },
  { icon: Shield, title: 'Confiança', desc: 'Segurança, privacidade e disponibilidade como prioridade absoluta.', color: 'emerald' as const },
];

export default function SobrePage() {
  return (
    <InnerPage
      eyebrow="Sobre nós"
      title={<>Construímos o <span className="gradient-text">sistema que queríamos ter</span></>}
      subtitle="O GymOS nasceu em 2023, dentro de uma academia. Hoje atendemos mais de 4.000 academias em 45 países — mas a missão é a mesma: acabar com o caos operacional."
    >
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-16">
        {values.map((f, i) => (
          <FeatureCard key={i} icon={<f.icon className="w-5 h-5" />} title={f.title} desc={f.desc} color={f.color} delay={i * 0.06} />
        ))}
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { v: '4.000+', l: 'Academias conectadas' },
          { v: '120K+', l: 'Alunos ativos' },
          { v: '45', l: 'Países atendidos' },
          { v: '99,9%', l: 'Uptime garantido' },
        ].map((s, i) => (
          <div key={i} className="p-6 rounded-2xl glass-light text-center">
            <div className="text-3xl font-extrabold gradient-text">{s.v}</div>
            <div className="text-sm text-slate-400 mt-1">{s.l}</div>
          </div>
        ))}
      </div>

      <div className="mt-24"><CTABanner title="Faça parte da história" desc="Junte-se a milhares de academias que já escalaram com o GymOS." /></div>
    </InnerPage>
  );
}
