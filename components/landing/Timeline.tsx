'use client';
import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { UserPlus, Upload, Zap, TrendingUp } from 'lucide-react';

const steps = [
  { n: '01', icon: UserPlus, title: 'Cadastre sua academia', desc: 'Crie sua conta em 2 minutos. Configure planos, valores e unidades.' },
  { n: '02', icon: Upload, title: 'Importe seus alunos', desc: 'Importe via planilha ou conecte sua base. Histórico e pagamentos migrados.' },
  { n: '03', icon: Zap, title: 'Automatize a operação', desc: 'Cobranças, check-ins, lembretes e treinos passam a rodar sozinhos.' },
  { n: '04', icon: TrendingUp, title: 'Escale seu negócio', desc: 'Acompanhe indicadores, abra unidades e cresça com previsibilidade.' },
];

export default function Timeline() {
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
          <span className="text-xs font-semibold text-accent-cyan uppercase tracking-widest">
            Como funciona
          </span>
          <h2 className="mt-4 text-4xl md:text-5xl font-bold tracking-tight text-white">
            Do cadastro ao crescimento
            <span className="gradient-text"> em 4 passos</span>
          </h2>
        </motion.div>

        <div className="relative">
          {/* Line */}
          <motion.div
            className="hidden lg:block absolute top-12 left-0 right-0 h-px bg-gradient-to-r from-blue-500/0 via-cyan-500/40 to-emerald-500/0 origin-left"
            initial={{ scaleX: 0 }}
            animate={inView ? { scaleX: 1 } : {}}
            transition={{ duration: 1.5, ease: 'easeOut' }}
          />

          <div className="grid lg:grid-cols-4 gap-8 lg:gap-4">
            {steps.map((s, i) => (
              <motion.div
                key={i}
                className="relative"
                initial={{ opacity: 0, x: -40 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.7, ease: 'easeOut', delay: 0.2 + i * 0.15 }}
              >
                <div className="flex flex-col items-center text-center">
                  <div className="relative mb-6">
                    <div className="w-24 h-24 rounded-2xl glass-light border border-white/10 flex items-center justify-center group hover:border-cyan-400/40 transition-colors">
                      <s.icon className="w-9 h-9 text-cyan-400" />
                    </div>
                    <div className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-cyan-400 flex items-center justify-center text-xs font-bold text-white shadow-lg shadow-blue-500/40">
                      {s.n}
                    </div>
                  </div>
                  <h3 className="text-lg font-semibold text-white mb-2">{s.title}</h3>
                  <p className="text-sm text-slate-400 leading-relaxed max-w-xs">{s.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
