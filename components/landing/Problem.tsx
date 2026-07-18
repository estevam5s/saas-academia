'use client';
import { useRef } from 'react';
import { motion, useInView, type Variants } from 'framer-motion';
import {
  ClipboardList, Users, DollarSign, BarChart3, FileSpreadsheet, AlertTriangle,
} from 'lucide-react';

const problems = [
  { icon: ClipboardList, title: 'Gestão manual e travada', desc: 'Cadernos, planilhas e WhatsApp não escalam. Cada aluno vira um processo operacional.' },
  { icon: Users, title: 'Perda silenciosa de alunos', desc: 'Sem dados, você descobre a evasão só quando o pagamento deixa de cair.' },
  { icon: DollarSign, title: 'Cobranças atrasadas', desc: 'Inadimplência cresce porque ninguém lembra de cobrar na hora certa.' },
  { icon: FileSpreadsheet, title: 'Planilhas que não conversam', desc: 'Financeiro de um lado, treinos do outro. Visão fragmentada, decisões erradas.' },
  { icon: BarChart3, title: 'Indicadores inexistentes', desc: 'Sem métricas em tempo real, você gerencia no escuro.' },
  { icon: AlertTriangle, title: 'Baixa retenção', desc: 'Alunos desengajados cancelam antes de você perceber que sumiram.' },
];

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
};

const item: Variants = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
};

export default function Problem() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section ref={ref} className="relative py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          className="text-center max-w-3xl mx-auto mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: 'easeOut' }}
        >
          <span className="text-xs font-semibold text-red-400/80 uppercase tracking-widest">
            O problema
          </span>
          <h2 className="mt-4 text-4xl md:text-5xl font-bold tracking-tight text-white">
            Academias perdem dinheiro<br />
            <span className="gradient-text">todos os dias</span> sem saber
          </h2>
          <p className="mt-5 text-lg text-slate-400">
            A maioria das academias ainda gerencia a operação com ferramentas que não foram feitas para escalar.
            O resultado é prejuízo silencioso.
          </p>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"
          variants={container}
          initial="hidden"
          animate={inView ? 'show' : 'hidden'}
        >
          {problems.map((p, i) => (
            <motion.div
              key={i}
              variants={item}
              className="group relative p-6 rounded-2xl glass-light hover:bg-white/8 hover:-translate-y-1 transition-all duration-300"
            >
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-red-500/0 to-red-500/0 group-hover:from-red-500/5 transition-all duration-500" />
              <div className="relative">
                <div className="w-11 h-11 rounded-xl bg-red-500/10 border border-red-500/20 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                  <p.icon className="w-5 h-5 text-red-400" />
                </div>
                <h3 className="text-base font-semibold text-white mb-2">{p.title}</h3>
                <p className="text-sm text-slate-400 leading-relaxed">{p.desc}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
