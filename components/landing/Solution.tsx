'use client';
import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Boxes, Check } from 'lucide-react';

const pillars = [
  'Alunos, matrículas e assinaturas em um único CRM',
  'Cobrança automática via PIX, cartão e boleto',
  'Check-in por QR Code, biometria e catraca',
  'Treinos montados por IA e avaliação física completa',
  'Agenda, calendário e gestão de professores',
  'Dashboard executivo com indicadores em tempo real',
  'Aplicativo do aluno e do professor com a sua marca',
  'API, webhooks e integrações com seu stack',
];

export default function Solution() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section ref={ref} className="relative py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, ease: 'easeOut' }}
            >
              <span className="text-xs font-semibold text-cyan-400 uppercase tracking-widest">
                A solução
              </span>
              <h2 className="mt-4 text-4xl md:text-5xl font-bold tracking-tight text-white leading-tight">
                Toda a operação da sua academia
                <span className="gradient-text-green"> em um só lugar</span>
              </h2>
              <p className="mt-5 text-lg text-slate-400 leading-relaxed">
                O GymOS centraliza alunos, financeiro, treinos, agenda e inteligência artificial
                em uma plataforma única. Sem planilhas, sem caos, sem perdas.
              </p>
            </motion.div>

            <div className="mt-8 grid sm:grid-cols-2 gap-x-6 gap-y-3">
              {pillars.map((p, i) => (
                <motion.div
                  key={i}
                  className="flex items-start gap-2.5"
                  initial={{ opacity: 0, x: -20 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.5, ease: 'easeOut', delay: 0.2 + i * 0.08 }}
                >
                  <div className="mt-0.5 w-5 h-5 rounded-md bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center flex-shrink-0">
                    <Check className="w-3 h-3 text-emerald-400" strokeWidth={3} />
                  </div>
                  <span className="text-sm text-slate-300 leading-snug">{p}</span>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Visual */}
          <motion.div
            className="relative"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.8, ease: 'easeOut', delay: 0.2 }}
          >
            <div className="absolute -inset-8 bg-gradient-to-br from-emerald-500/10 via-cyan-500/10 to-blue-500/10 blur-[80px] -z-10 pointer-events-none" />
            <div className="relative p-8 rounded-3xl glass shadow-2xl shadow-black/40">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-emerald-500 to-cyan-400 flex items-center justify-center">
                  <Boxes className="w-6 h-6 text-white" />
                </div>
                <div>
                  <div className="text-sm font-bold text-white">Plataforma unificada</div>
                  <div className="text-xs text-slate-500">8 módulos · 1 assinatura</div>
                </div>
              </div>

              <div className="relative h-72 flex items-center justify-center">
                <div className="absolute w-32 h-32 rounded-full bg-gradient-to-br from-blue-500/20 to-cyan-500/20 blur-2xl animate-pulse-glow" />
                <div className="absolute w-24 h-24 rounded-full border border-cyan-500/30 animate-spin-slow" />
                <div className="absolute w-40 h-40 rounded-full border border-white/5" />

                <div className="relative z-10 w-20 h-20 rounded-2xl bg-gradient-to-br from-blue-500 to-cyan-400 flex items-center justify-center shadow-xl shadow-blue-500/40">
                  <Boxes className="w-9 h-9 text-white" />
                </div>

                {[
                  { label: 'Alunos', angle: 0, color: 'bg-blue-400' },
                  { label: 'Financeiro', angle: 60, color: 'bg-emerald-400' },
                  { label: 'Treinos', angle: 120, color: 'bg-amber-400' },
                  { label: 'Agenda', angle: 180, color: 'bg-cyan-400' },
                  { label: 'Check-in', angle: 240, color: 'bg-blue-400' },
                  { label: 'IA', angle: 300, color: 'bg-emerald-400' },
                ].map((m, i) => {
                  const rad = (m.angle * Math.PI) / 180;
                  const x = Math.cos(rad) * 110;
                  const y = Math.sin(rad) * 110;
                  return (
                    <div
                      key={i}
                      className="absolute w-14 h-14 rounded-xl glass-light flex flex-col items-center justify-center text-[9px] font-medium text-white"
                      style={{ transform: `translate(${x}px, ${y}px)` }}
                    >
                      <div className={`w-2 h-2 rounded-full ${m.color} mb-1`} />
                      {m.label}
                    </div>
                  );
                })}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
