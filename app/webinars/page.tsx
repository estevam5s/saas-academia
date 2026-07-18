import InnerPage from '@/components/landing/InnerPage';
import { Calendar, Clock, Play } from 'lucide-react';

export const metadata = { title: 'Webinars · GymOS', description: 'Webinars sob demanda e ao vivo.' };

const webinars = [
  { title: 'Como reduzir inadimplência com automação', date: '10 Out 2025', time: '19h', status: 'ao vivo' },
  { title: 'IA na gestão de academias: casos reais', date: '17 Out 2025', time: '19h', status: 'agendado' },
  { title: 'Retenção 95%: o playbook completo', date: '24 Out 2025', time: '19h', status: 'agendado' },
  { title: 'Multiunidade sem caos', date: 'sob demanda', time: '45 min', status: 'gravado' },
  { title: 'Check-in sem fila: a engenharia', date: 'sob demanda', time: '32 min', status: 'gravado' },
  { title: 'Financeiro de academia do zero', date: 'sob demanda', time: '58 min', status: 'gravado' },
];

export default function WebinarsPage() {
  return (
    <InnerPage
      eyebrow="Webinars"
      title={<>Aprenda com quem <span className="gradient-text">já escalou</span></>}
      subtitle="Webinars ao vivo e sob demanda com gestores, coaches e especialistas em operação de academias."
    >
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {webinars.map((w, i) => (
          <a key={i} href="#" className="group p-6 rounded-2xl glass-light hover:bg-white/8 hover:-translate-y-1 transition-all duration-300">
            <div className="flex items-center justify-between mb-4">
              <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${
                w.status === 'ao vivo' ? 'bg-red-500/15 text-red-400' :
                w.status === 'agendado' ? 'bg-blue-500/15 text-blue-400' :
                'bg-emerald-500/15 text-emerald-400'
              }`}>{w.status}</span>
              <Play className="w-5 h-5 text-slate-500 group-hover:text-cyan-400 transition-colors" />
            </div>
            <h3 className="text-base font-semibold text-white mb-3 group-hover:text-cyan-400 transition-colors">{w.title}</h3>
            <div className="flex items-center gap-4 text-xs text-slate-500">
              <span className="flex items-center gap-1"><Calendar className="w-3 h-3" />{w.date}</span>
              <span className="flex items-center gap-1"><Clock className="w-3 h-3" />{w.time}</span>
            </div>
          </a>
        ))}
      </div>
    </InnerPage>
  );
}
