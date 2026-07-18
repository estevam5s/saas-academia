'use client';
import { useEffect, useRef, useState } from 'react';
import { motion, useInView, animate } from 'framer-motion';

const stats = [
  { value: 8, suffix: 'M+', label: 'Check-ins processados', desc: 'Todos os meses' },
  { value: 120, suffix: 'K+', label: 'Alunos ativos', desc: 'Em 45 países' },
  { value: 99.9, suffix: '%', label: 'Uptime garantido', desc: 'SLA enterprise' },
  { value: 45, suffix: '', label: 'Países atendidos', desc: 'Português, inglês, espanhol' },
  { value: 95, suffix: '%', label: 'Retenção de alunos', desc: 'Média das academias GymOS' },
  { value: 4, suffix: 'K+', label: 'Academias conectadas', desc: 'De estúdios a redes' },
];

function Counter({ value, suffix }: { value: number; suffix: string }) {
  const [display, setDisplay] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, value, {
      duration: 2,
      ease: 'easeOut',
      onUpdate: (v) => setDisplay(v),
    });
    return () => controls.stop();
  }, [inView, value]);

  return (
    <span ref={ref} className="text-4xl md:text-5xl font-extrabold text-white">
      {Number.isInteger(value) ? Math.round(display) : display.toFixed(1)}
      <span className="text-2xl md:text-3xl font-bold gradient-text-green">{suffix}</span>
    </span>
  );
}

export default function Statistics() {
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
            Números
          </span>
          <h2 className="mt-4 text-4xl md:text-5xl font-bold tracking-tight text-white">
            Resultados que falam
            <span className="gradient-text"> por si</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {stats.map((s, i) => (
            <motion.div
              key={i}
              className="group relative p-6 md:p-8 rounded-2xl glass-light hover:bg-white/8 hover:-translate-y-1 transition-all duration-300 overflow-hidden"
              initial={{ opacity: 0, y: 30, scale: 0.95 }}
              animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
              transition={{ duration: 0.6, ease: 'easeOut', delay: i * 0.1 }}
            >
              <div className="absolute -top-10 -right-10 w-32 h-32 rounded-full bg-blue-500/5 blur-2xl opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="relative">
                <Counter value={s.value} suffix={s.suffix} />
                <div className="mt-2 text-sm font-semibold text-white">{s.label}</div>
                <div className="text-xs text-slate-500 mt-0.5">{s.desc}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
