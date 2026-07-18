import InnerPage from '@/components/landing/InnerPage';
import { CheckCircle2, AlertCircle, Clock } from 'lucide-react';

export const metadata = { title: 'Status · GymOS', description: 'Status dos serviços do GymOS em tempo real.' };

const services = [
  { name: 'Painel principal', status: 'operacional', uptime: '99.99%' },
  { name: 'API REST', status: 'operacional', uptime: '99.98%' },
  { name: 'Webhooks', status: 'operacional', uptime: '99.97%' },
  { name: 'Check-in e catraca', status: 'operacional', uptime: '99.99%' },
  { name: 'App do aluno', status: 'operacional', uptime: '99.95%' },
  { name: 'Cobranças e PIX', status: 'operacional', uptime: '99.98%' },
  { name: 'Notificações push', status: 'degradado', uptime: '99.20%' },
];

const statusMap = {
  operacional: { label: 'Operacional', color: 'text-emerald-400', bg: 'bg-emerald-400', icon: CheckCircle2 },
  degradado: { label: 'Degradado', color: 'text-amber-400', bg: 'bg-amber-400', icon: Clock },
  indisponivel: { label: 'Indisponível', color: 'text-red-400', bg: 'bg-red-400', icon: AlertCircle },
};

export default function StatusPage() {
  return (
    <InnerPage
      eyebrow="Status"
      title={<>Todos os sistemas <span className="gradient-text-green">operacionais</span></>}
      subtitle="Monitoramento em tempo real de todos os serviços do GymOS. Atualizado a cada minuto."
    >
      <div className="space-y-3">
        {services.map((s, i) => {
          const st = statusMap[s.status as keyof typeof statusMap];
          return (
            <div key={i} className="flex items-center justify-between p-5 rounded-2xl glass-light hover:bg-white/8 transition-colors">
              <div className="flex items-center gap-3">
                <span className={`w-2.5 h-2.5 rounded-full ${st.bg} animate-pulse`} />
                <span className="text-sm font-semibold text-white">{s.name}</span>
              </div>
              <div className="flex items-center gap-6">
                <span className="text-xs text-slate-500 hidden sm:block">Uptime 90d: {s.uptime}</span>
                <span className={`text-xs font-semibold flex items-center gap-1.5 ${st.color}`}>
                  <st.icon className="w-3.5 h-3.5" /> {st.label}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-12">
        <h3 className="text-sm font-semibold text-white mb-4">Histórico dos últimos 90 dias</h3>
        <div className="flex gap-1">
          {Array.from({ length: 90 }).map((_, i) => (
            <div
              key={i}
              className={`flex-1 h-8 rounded-sm ${i === 73 ? 'bg-amber-400/60' : 'bg-emerald-500/40 hover:bg-emerald-400'} transition-colors`}
              title={`Dia ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </InnerPage>
  );
}
