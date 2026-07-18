import InnerPage from '@/components/landing/InnerPage';
import { Search, BookOpen, Monitor, CreditCard, Users, Zap } from 'lucide-react';

export const metadata = { title: 'Central de ajuda · GymOS', description: 'Tutoriais e respostas para suas dúvidas.' };

const categories = [
  { icon: Users, title: 'Gestão de alunos', count: 24, color: 'blue' as const },
  { icon: CreditCard, title: 'Financeiro e cobranças', count: 18, color: 'emerald' as const },
  { icon: Zap, title: 'Treinos e IA', count: 15, color: 'amber' as const },
  { icon: Monitor, title: 'Check-in e acesso', count: 12, color: 'cyan' as const },
  { icon: BookOpen, title: 'Primeiros passos', count: 20, color: 'blue' as const },
  { icon: Users, title: 'Conta e permissões', count: 9, color: 'emerald' as const },
];

export default function AjudaPage() {
  return (
    <InnerPage
      eyebrow="Central de ajuda"
      title={<>Como podemos <span className="gradient-text">ajudar?</span></>}
      subtitle="Tutoriais, guias e respostas para as dúvidas mais comuns sobre o GymOS."
    >
      <div className="relative max-w-2xl mb-12">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
        <input
          type="text"
          placeholder="Busque por palavra-chave..."
          className="w-full h-14 pl-12 pr-4 rounded-2xl bg-bg-base/60 border border-white/10 text-white placeholder:text-slate-500 focus:border-cyan-500/50 focus:outline-none transition-colors"
        />
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {categories.map((c, i) => (
          <a
            key={i}
            href="#"
            className="group p-6 rounded-2xl glass-light hover:bg-white/8 hover:-translate-y-1 transition-all duration-300"
          >
            <c.icon className={`w-7 h-7 text-${c.color}-400 mb-3`} />
            <h3 className="text-base font-semibold text-white mb-1">{c.title}</h3>
            <p className="text-xs text-slate-500">{c.count} artigos</p>
          </a>
        ))}
      </div>
    </InnerPage>
  );
}
