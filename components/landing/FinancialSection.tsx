'use client';
import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { TrendingUp, TrendingDown, DollarSign, Wallet, AlertCircle, PiggyBank } from 'lucide-react';

const kpis = [
  { icon: DollarSign, label: 'Receita do mês', value: 'R$ 680K', trend: '+12,4%', up: true, colorClass: 'bg-emerald-500/15 border-emerald-500/20 text-emerald-400' },
  { icon: Wallet, label: 'Despesas', value: 'R$ 360K', trend: '+4,1%', up: false, colorClass: 'bg-amber-500/15 border-amber-500/20 text-amber-400' },
  { icon: AlertCircle, label: 'Inadimplência', value: '2,8%', trend: '-1,2%', up: true, colorClass: 'bg-blue-500/15 border-blue-500/20 text-blue-400' },
  { icon: PiggyBank, label: 'Margem líquida', value: '47,1%', trend: '+3,4%', up: true, colorClass: 'bg-cyan-500/15 border-cyan-500/20 text-cyan-400' },
];

const revenue = [320, 340, 380, 360, 420, 450, 480, 510, 540, 580, 620, 680];
const expenses = [180, 190, 210, 200, 230, 240, 260, 270, 290, 310, 330, 360];
const months = ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez'];

export default function FinancialSection() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="financial" ref={ref} className="relative py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          className="text-center max-w-3xl mx-auto mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: 'easeOut' }}
        >
          <span className="text-xs font-semibold text-emerald-400 uppercase tracking-widest">
            Gestão financeira
          </span>
          <h2 className="mt-4 text-4xl md:text-5xl font-bold tracking-tight text-white">
            Cada real entra, sai e
            <span className="gradient-text-green"> fica rastreado</span>
          </h2>
          <p className="mt-5 text-lg text-slate-400">
            Receitas, despesas, mensalidades, inadimplência e projeções — tudo automatizado e visível em tempo real.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-5">
          {/* Chart card */}
          <motion.div
            className="lg:col-span-2 p-6 rounded-2xl glass-light"
            initial={{ opacity: 0, y: 40 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, ease: 'easeOut', delay: 0.15 }}
          >
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-base font-semibold text-white">Fluxo de caixa</h3>
                <p className="text-xs text-slate-500">Receitas vs despesas · 2025</p>
              </div>
              <div className="flex gap-3 text-[11px]">
                <span className="flex items-center gap-1.5 text-slate-300">
                  <span className="w-2 h-2 rounded-full bg-emerald-400" /> Receitas
                </span>
                <span className="flex items-center gap-1.5 text-slate-300">
                  <span className="w-2 h-2 rounded-full bg-red-400" /> Despesas
                </span>
              </div>
            </div>

            <div className="flex items-end justify-between gap-2 h-56 mb-2">
              {months.map((m, i) => (
                <div key={i} className="flex-1 flex flex-col items-center gap-1">
                  <div className="w-full flex items-end justify-center gap-1 h-full">
                    <motion.div
                      className="w-2.5 rounded-t-md bg-gradient-to-t from-emerald-500/40 to-emerald-400 origin-bottom"
                      style={{ height: `${(revenue[i] / 700) * 100}%` }}
                      initial={{ scaleY: 0 }}
                      animate={inView ? { scaleY: 1 } : {}}
                      transition={{ duration: 0.8, delay: 0.3 + i * 0.04, ease: 'easeOut' }}
                    />
                    <motion.div
                      className="w-2.5 rounded-t-md bg-gradient-to-t from-red-500/40 to-red-400 origin-bottom"
                      style={{ height: `${(expenses[i] / 700) * 100}%` }}
                      initial={{ scaleY: 0 }}
                      animate={inView ? { scaleY: 1 } : {}}
                      transition={{ duration: 0.8, delay: 0.4 + i * 0.04, ease: 'easeOut' }}
                    />
                  </div>
                  <span className="text-[9px] text-slate-600">{m}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* KPI cards */}
          <div className="grid gap-4">
            {kpis.map((k, i) => (
              <motion.div
                key={i}
                className="p-4 rounded-2xl glass-light hover:bg-white/8 transition-colors"
                initial={{ opacity: 0, x: 30 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, ease: 'easeOut', delay: 0.2 + i * 0.1 }}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className={`w-10 h-10 rounded-xl border flex items-center justify-center ${k.colorClass}`}>
                      <k.icon className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-xs text-slate-400">{k.label}</div>
                      <div className="text-lg font-bold text-white">{k.value}</div>
                    </div>
                  </div>
                  <span className={`text-xs font-semibold flex items-center gap-0.5 ${k.up ? 'text-emerald-400' : 'text-red-400'}`}>
                    {k.up ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                    {k.trend}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
