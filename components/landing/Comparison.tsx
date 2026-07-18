'use client';
import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { X, Check, ArrowRight } from 'lucide-react';

const rows = [
  { label: 'Gestão de alunos', before: 'Planilhas e caderno', after: 'CRM completo' },
  { label: 'Cobranças', before: 'Manual, esquece', after: 'Automático PIX/cartão/boleto' },
  { label: 'Check-in', before: 'Lista de papel', after: 'QR Code + biometria' },
  { label: 'Treinos', before: 'Montados manualmente', after: 'Gerados por IA' },
  { label: 'Indicadores', before: 'Nenhum', after: 'Dashboard em tempo real' },
  { label: 'Retenção', before: 'Reativa, descobre tarde', after: 'IA prevê evasão' },
  { label: 'App do aluno', before: 'Não tem', after: 'White label nativo' },
  { label: 'Multiunidade', before: 'Impossível', after: 'Um painel, N unidades' },
];

export default function Comparison() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section ref={ref} className="relative py-24 md:py-32">
      <div className="max-w-5xl mx-auto px-6">
        <motion.div
          className="text-center max-w-3xl mx-auto mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: 'easeOut' }}
        >
          <span className="text-xs font-semibold text-accent-cyan uppercase tracking-widest">
            Antes vs depois
          </span>
          <h2 className="mt-4 text-4xl md:text-5xl font-bold tracking-tight text-white">
            De caos operacional
            <span className="gradient-text"> a máquina de crescimento</span>
          </h2>
        </motion.div>

        <motion.div
          className="rounded-3xl glass overflow-hidden"
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: 'easeOut', delay: 0.15 }}
        >
          <div className="grid grid-cols-12 px-6 py-4 border-b border-white/5 bg-bg-surface/40">
            <div className="col-span-4 text-xs font-semibold text-slate-400 uppercase tracking-wider">Área</div>
            <div className="col-span-4 text-xs font-semibold text-red-400/80 uppercase tracking-wider flex items-center gap-1.5">
              <X className="w-3.5 h-3.5" /> Antes
            </div>
            <div className="col-span-4 text-xs font-semibold text-emerald-400 uppercase tracking-wider flex items-center gap-1.5">
              <Check className="w-3.5 h-3.5" /> Depois
            </div>
          </div>

          {rows.map((r, i) => (
            <motion.div
              key={i}
              className="grid grid-cols-12 px-6 py-4 border-b border-white/5 last:border-0 hover:bg-white/[0.03] transition-colors"
              initial={{ opacity: 0, x: -20 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.5, ease: 'easeOut', delay: 0.3 + i * 0.08 }}
            >
              <div className="col-span-4 text-sm font-medium text-white flex items-center">{r.label}</div>
              <div className="col-span-4 text-sm text-slate-500 flex items-center gap-2">
                <X className="w-3.5 h-3.5 text-red-400/60 flex-shrink-0" />
                {r.before}
              </div>
              <div className="col-span-4 text-sm text-slate-200 flex items-center gap-2">
                <Check className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0" />
                {r.after}
              </div>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          className="mt-8 text-center"
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5, delay: 0.8 }}
        >
          <a href="#cta" className="inline-flex items-center gap-2 text-sm font-semibold text-cyan-400 hover:text-white transition-colors group">
            Começar a transformação
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
