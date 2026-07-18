import InnerPage from '@/components/landing/InnerPage';
import { FeatureCard } from '@/components/landing/PageParts';
import { Shield, Lock, Key, Eye, Server, AlertTriangle } from 'lucide-react';

export const metadata = { title: 'Segurança · GymOS', description: 'Segurança e conformidade no GymOS.' };

const features = [
  { icon: Lock, title: 'Criptografia', desc: 'TLS 1.3 em trânsito e AES-256 em repouso para todos os dados.', color: 'blue' as const },
  { icon: Key, title: 'Controle de acesso', desc: 'RBAC, SSO e autenticação multifator disponíveis.', color: 'cyan' as const },
  { icon: Eye, title: 'Monitoramento 24/7', desc: 'Detecção de intrusão e resposta a incidentes em tempo real.', color: 'emerald' as const },
  { icon: Server, title: 'Infraestrutura', desc: 'Hospedagem em data centers tier III com redundância total.', color: 'amber' as const },
  { icon: Shield, title: 'Conformidade', desc: 'LGPD, ISO 27001 em implementação e auditorias periódicas.', color: 'blue' as const },
  { icon: AlertTriangle, title: 'Resposta a incidentes', desc: 'Plano de resposta documentado e comunicação à ANPD.', color: 'emerald' as const },
];

export default function SegurancaPage() {
  return (
    <InnerPage
      eyebrow="Legal"
      title={<>Segurança <span className="gradient-text">em primeiro lugar</span></>}
      subtitle="Sua academia confia os dados dos seus alunos ao GymOS. Levamos essa responsabilidade a sério."
    >
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {features.map((f, i) => (
          <FeatureCard key={i} icon={<f.icon className="w-5 h-5" />} title={f.title} desc={f.desc} color={f.color} delay={i * 0.06} />
        ))}
      </div>

      <div className="mt-12 p-8 rounded-3xl glass-light">
        <h3 className="text-xl font-bold text-white mb-4">Práticas técnicas</h3>
        <div className="grid sm:grid-cols-2 gap-4 text-sm text-slate-300">
          {[
            'Backups criptografados diários com retenção de 30 dias',
            'Testes de penetração trimestrais por terceiros',
            'Programa de disclosure responsável (bug bounty)',
            'Hardening contínuo e gestão de vulnerabilidades',
            'Segmentação de rede e princípio do menor privilégio',
            'Logs auditáveis com retenção de 12 meses',
          ].map((p, i) => (
            <div key={i} className="flex items-start gap-2">
              <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-cyan-400 flex-shrink-0" />
              {p}
            </div>
          ))}
        </div>
      </div>
    </InnerPage>
  );
}
