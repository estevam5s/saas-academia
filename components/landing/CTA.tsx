'use client';
import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { ArrowUpRight, CheckCircle2 } from 'lucide-react';

const ctaItems = [
  { label: 'Sem cartão de crédito' },
  { label: 'Migração assistida' },
  { label: 'Suporte em português' },
  { label: 'Cancele quando quiser' },
];

export default function CTA() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="cta" ref={ref} className="relative py-24 md:py-32">
      <div className="max-w-5xl mx-auto px-6">
        <motion.div
          className="relative rounded-[2rem] overflow-hidden"
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        >
          <div className="absolute inset-0 bg-gradient-to-br from-bg-surface via-bg-elevated to-bg-surface" />
          <div className="absolute inset-0 grid-pattern opacity-30" />
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-blue-500/15 blur-[100px] pointer-events-none" />
          <div className="absolute bottom-0 right-1/4 w-[400px] h-[200px] bg-cyan-500/10 blur-[80px] pointer-events-none" />

          <div className="relative p-10 md:p-16 text-center">
            <motion.div
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-light text-xs font-medium text-cyan-400 mb-6"
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-400" />
              </span>
              14 dias grátis · sem cartão de crédito
            </motion.div>

            <motion.h2
              className="text-4xl md:text-6xl font-extrabold tracking-tight text-white leading-[1.1]"
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.3 }}
            >
              Comece a transformar
              <br />
              <span className="gradient-text">sua academia hoje</span>
            </motion.h2>

            <motion.p
              className="mt-6 text-lg text-slate-400 max-w-xl mx-auto"
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              Junte-se a mais de 4.000 academias que já escalaram com o GymOS.
              Configuração em minutos, resultado em semanas.
            </motion.p>

            <motion.div
              className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4"
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.5 }}
            >
              <a
                href="#"
                className="group w-full sm:w-auto px-8 py-4 rounded-2xl bg-gradient-to-r from-blue-500 to-cyan-400 text-white font-semibold text-base shadow-xl shadow-blue-500/30 hover:shadow-2xl hover:shadow-blue-500/50 hover:-translate-y-0.5 transition-all duration-300"
              >
                <span className="flex items-center justify-center gap-2">
                  Criar conta grátis
                  <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </span>
              </a>
              <a
                href="#"
                className="w-full sm:w-auto px-8 py-4 rounded-2xl glass-light text-white font-semibold text-base hover:bg-white/10 hover:-translate-y-0.5 transition-all duration-300"
              >
                Agendar demonstração
              </a>
            </motion.div>

            <motion.div
              className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-slate-500"
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ duration: 0.6, delay: 0.7 }}
            >
              {ctaItems.map((c, i) => (
                <span key={i} className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> {c.label}
                </span>
              ))}
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
