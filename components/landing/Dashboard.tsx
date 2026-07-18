'use client';
import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Activity, Users, DollarSign, TrendingUp, Bell } from 'lucide-react';

const kpis = [
  { icon: DollarSign, label: 'Receita', value: 'R$ 680K', colorClass: 'bg-emerald-500/15 text-emerald-400' },
  { icon: Users, label: 'Alunos', value: '1.842', colorClass: 'bg-blue-500/15 text-blue-400' },
  { icon: Activity, label: 'Check-ins', value: '412', colorClass: 'bg-cyan-500/15 text-cyan-400' },
  { icon: TrendingUp, label: 'Retenção', value: '94,2%', colorClass: 'bg-amber-500/15 text-amber-400' },
];

export default function Dashboard() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="dashboard" ref={ref} className="relative py-24 md:py-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          className="text-center max-w-3xl mx-auto mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: 'easeOut' }}
        >
          <span className="text-xs font-semibold text-accent-cyan uppercase tracking-widest">
            Dashboard premium
          </span>
          <h2 className="mt-4 text-4xl md:text-5xl font-bold tracking-tight text-white">
            Toda a sua academia,
            <span className="gradient-text"> em qualquer tela</span>
          </h2>
          <p className="mt-5 text-lg text-slate-400">
            Laptop, tablet ou celular. O mesmo painel, a mesma profundidade, a mesma clareza.
          </p>
        </motion.div>

        {/* Laptop */}
        <motion.div
          className="mx-auto max-w-4xl"
          initial={{ opacity: 0, y: 60 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9, ease: 'easeOut', delay: 0.2 }}
        >
          <div className="relative">
            <div className="absolute -inset-6 bg-gradient-to-r from-accent-blue/10 to-accent-cyan/10 blur-[80px] -z-10 pointer-events-none" />
            <div className="rounded-t-2xl glass border border-white/5 overflow-hidden shadow-2xl shadow-black/50">
              <div className="flex items-center gap-2 px-4 py-2.5 bg-bg-surface/80 border-b border-white/5">
                <div className="flex gap-1.5">
                  <div className="w-2.5 h-2.5 rounded-full bg-red-400/70" />
                  <div className="w-2.5 h-2.5 rounded-full bg-amber-400/70" />
                  <div className="w-2.5 h-2.5 rounded-full bg-emerald-400/70" />
                </div>
                <div className="flex-1 mx-4 h-5 rounded-md bg-bg-base/60 flex items-center justify-center text-[9px] text-slate-500 font-mono">
                  app.gymos.com.br/dashboard/executivo
                </div>
              </div>
              <div className="p-5 md:p-6 bg-bg-base min-h-[300px]">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h3 className="text-base font-bold text-white">Dashboard executivo</h3>
                    <p className="text-[10px] text-slate-500">Visão consolidada · 3 unidades</p>
                  </div>
                  <div className="flex gap-1.5">
                    {['Hoje', 'Semana', 'Mês', 'Ano'].map((t, i) => (
                      <span key={i} className={`text-[10px] px-2.5 py-1 rounded-md ${i === 2 ? 'bg-accent-blue/20 text-cyan-400' : 'glass-light text-slate-400'}`}>{t}</span>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-4 gap-3 mb-4">
                  {kpis.map((k, i) => (
                    <div key={i} className="p-3 rounded-xl glass-light">
                      <div className={`w-7 h-7 rounded-lg flex items-center justify-center mb-2 ${k.colorClass}`}>
                        <k.icon className="w-3.5 h-3.5" />
                      </div>
                      <div className="text-base font-bold text-white">{k.value}</div>
                      <div className="text-[9px] text-slate-500">{k.label}</div>
                    </div>
                  ))}
                </div>

                <div className="grid grid-cols-3 gap-3">
                  <div className="col-span-2 p-3 rounded-xl glass-light">
                    <div className="text-[10px] text-slate-500 mb-2">Faturamento por unidade</div>
                    <div className="flex items-end justify-between gap-1.5 h-24">
                      {[60, 75, 50, 85, 70, 90, 65, 80].map((h, i) => (
                        <div key={i} className="flex-1 rounded-t bg-gradient-to-t from-accent-blue/30 to-cyan-400" style={{ height: `${h}%` }} />
                      ))}
                    </div>
                  </div>
                  <div className="p-3 rounded-xl glass-light">
                    <div className="text-[10px] text-slate-500 mb-2 flex items-center gap-1"><Bell className="w-2.5 h-2.5" /> Alertas</div>
                    <div className="space-y-1.5">
                      {['Inadimplência 2,8%', '12 alunos em risco', 'Receita +12%'].map((a, i) => (
                        <div key={i} className="text-[10px] text-slate-300 flex items-center gap-1.5">
                          <span className="w-1 h-1 rounded-full bg-cyan-400" /> {a}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="h-2 bg-gradient-to-b from-bg-elevated to-bg-surface rounded-b-2xl" />
            <div className="h-1.5 bg-bg-elevated mx-auto w-1/3 rounded-b-2xl" />
          </div>
        </motion.div>

        {/* Tablet + Phone row */}
        <div className="mt-12 grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {/* Tablet */}
          <motion.div
            className="flex justify-center"
            initial={{ opacity: 0, y: 50 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, ease: 'easeOut', delay: 0.45 }}
          >
            <div className="relative w-64 h-40 rounded-2xl bg-bg-surface border-[5px] border-bg-elevated shadow-2xl shadow-black/40 overflow-hidden">
              <div className="p-3 bg-bg-base h-full">
                <div className="text-[9px] text-slate-500 mb-2">Agenda · Hoje</div>
                <div className="space-y-1.5">
                  {[
                    { t: '06:00', n: 'Funcional', c: 'bg-blue-400' },
                    { t: '07:30', n: 'CrossFit', c: 'bg-emerald-400' },
                    { t: '09:00', n: 'Pilates', c: 'bg-amber-400' },
                    { t: '10:30', n: 'Musculação', c: 'bg-cyan-400' },
                  ].map((a, i) => (
                    <div key={i} className="flex items-center gap-2 text-[9px]">
                      <span className="text-slate-500 font-mono w-8">{a.t}</span>
                      <div className={`w-0.5 h-4 rounded-full ${a.c}`} />
                      <span className="text-white">{a.n}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Phone */}
          <motion.div
            className="flex justify-center"
            initial={{ opacity: 0, y: 50 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, ease: 'easeOut', delay: 0.6 }}
          >
            <div className="relative w-32 h-56 rounded-[1.5rem] bg-bg-surface border-[4px] border-bg-elevated shadow-2xl shadow-black/40 overflow-hidden">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-12 h-3 bg-bg-elevated rounded-b-xl z-10" />
              <div className="p-2 pt-5 bg-gradient-to-b from-bg-surface to-bg-base h-full">
                <div className="text-[8px] text-slate-500 mb-1.5">Receita</div>
                <div className="text-sm font-bold text-white">R$ 680K</div>
                <div className="text-[8px] text-emerald-400 mb-2">+12,4%</div>
                <div className="flex items-end gap-0.5 h-16">
                  {[40, 55, 48, 70, 62, 85, 95].map((h, i) => (
                    <div key={i} className="flex-1 rounded-t bg-gradient-to-t from-emerald-500/30 to-emerald-400" style={{ height: `${h}%` }} />
                  ))}
                </div>
                <div className="mt-2 p-1.5 rounded-md glass-light">
                  <div className="text-[8px] text-slate-500">Check-ins</div>
                  <div className="text-[10px] font-bold text-white">412 hoje</div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
