'use client';
import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Star, Quote } from 'lucide-react';

const testimonials = [
  {
    name: 'Rafael Lima',
    role: 'Fundador · IronForge Box',
    text: 'Migrei de 4 planilhas para o GymOS e recuperei 14 horas por semana. A inadimplência caiu de 11% para 2,8% em 3 meses.',
    avatar: 'RL',
    colorClass: 'bg-blue-500/20 border-blue-500/30 text-blue-300',
  },
  {
    name: 'Marina Souza',
    role: 'CEO · PulseFit Studios',
    text: 'A IA prevê evasão antes de acontecer. Recuperamos R$ 42 mil em mensalidades que teríamos perdido no primeiro trimestre.',
    avatar: 'MS',
    colorClass: 'bg-emerald-500/20 border-emerald-500/30 text-emerald-300',
  },
  {
    name: 'Carlos Eduardo',
    role: 'Dono · CrossBox Pro (3 unidades)',
    text: 'Gerencio 3 unidades no mesmo painel. O white label deixou o app com a nossa cara — os alunos nem sabem que é GymOS.',
    avatar: 'CE',
    colorClass: 'bg-amber-500/20 border-amber-500/30 text-amber-300',
  },
  {
    name: 'Bianca Castro',
    role: 'Head Coach · VitalStudio',
    text: 'Os treinos gerados por IA são melhores do que eu montava manualmente. Meus alunos evoluíram mais rápido e ficaram mais engajados.',
    avatar: 'BC',
    colorClass: 'bg-cyan-500/20 border-cyan-500/30 text-cyan-300',
  },
  {
    name: 'Pedro Henrique',
    role: 'Sócio · PowerHouse Gym',
    text: 'O check-in por QR Code acabou com a fila da recepção. O fluxo de caixa atualiza sozinho. Não volto para o jeito antigo nem pago.',
    avatar: 'PH',
    colorClass: 'bg-blue-500/20 border-blue-500/30 text-blue-300',
  },
  {
    name: 'Juliana Santos',
    role: 'Diretora · ZenPilates Network',
    text: 'O dashboard executivo me mostra tudo o que preciso em 30 segundos. Decisão baseada em dado, não em achismo.',
    avatar: 'JS',
    colorClass: 'bg-emerald-500/20 border-emerald-500/30 text-emerald-300',
  },
];

export default function Testimonials() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="testimonials" ref={ref} className="relative py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          className="text-center max-w-3xl mx-auto mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: 'easeOut' }}
        >
          <span className="text-xs font-semibold text-accent-cyan uppercase tracking-widest">
            Depoimentos
          </span>
          <h2 className="mt-4 text-4xl md:text-5xl font-bold tracking-tight text-white">
            Quem usa, recomenda.
            <span className="gradient-text"> Quem recomenda, escala.</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              className="group relative p-6 rounded-2xl glass-light hover:bg-white/8 hover:-translate-y-1 transition-all duration-300"
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, ease: 'easeOut', delay: i * 0.1 }}
            >
              <Quote className="absolute top-5 right-5 w-8 h-8 text-white/5" />
              <div className="flex gap-0.5 mb-4">
                {[1, 2, 3, 4, 5].map((s) => (
                  <Star key={s} className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                ))}
              </div>
              <p className="text-sm text-slate-300 leading-relaxed mb-5">
                &ldquo;{t.text}&rdquo;
              </p>
              <div className="flex items-center gap-3 pt-4 border-t border-white/5">
                <div className={`w-10 h-10 rounded-full border flex items-center justify-center text-xs font-bold ${t.colorClass}`}>
                  {t.avatar}
                </div>
                <div>
                  <div className="text-sm font-semibold text-white">{t.name}</div>
                  <div className="text-xs text-slate-500">{t.role}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
