'use client';
import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Smartphone, Dumbbell, Calendar, TrendingUp, Bell, CheckCircle2, User, MessageSquare } from 'lucide-react';

export default function AppPreview() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="app" ref={ref} className="relative py-24 md:py-32 overflow-hidden">
      <div className="absolute top-1/3 left-1/4 w-[500px] h-[500px] rounded-full bg-cyan-500/5 blur-[120px] -z-10 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          className="text-center max-w-3xl mx-auto mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: 'easeOut' }}
        >
          <span className="text-xs font-semibold text-cyan-400 uppercase tracking-widest">
            Aplicativo
          </span>
          <h2 className="mt-4 text-4xl md:text-5xl font-bold tracking-tight text-white">
            Sua academia no bolso de
            <span className="gradient-text"> cada aluno e professor</span>
          </h2>
          <p className="mt-5 text-lg text-slate-400">
            Apps nativos white label. Treinos, agenda, evolução e pagamentos — com a sua marca.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 lg:gap-20 items-center perspective-2000">
          {/* Student phone */}
          <motion.div
            className="flex flex-col items-center"
            initial={{ opacity: 0, y: 60 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.9, ease: 'easeOut', delay: 0.2 }}
          >
            <div className="mb-6 text-center">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/15 text-xs font-medium text-cyan-400 mb-2">
                <User className="w-3 h-3" /> App do aluno
              </div>
              <h3 className="text-xl font-bold text-white">Treinos, agenda e evolução</h3>
            </div>
            <PhoneMockup variant="student" />
          </motion.div>

          {/* Teacher phone */}
          <motion.div
            className="flex flex-col items-center"
            initial={{ opacity: 0, y: 60 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.9, ease: 'easeOut', delay: 0.4 }}
          >
            <div className="mb-6 text-center">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/15 text-xs font-medium text-emerald-400 mb-2">
                <Dumbbell className="w-3 h-3" /> App do professor
              </div>
              <h3 className="text-xl font-bold text-white">Alunos, agenda e avaliações</h3>
            </div>
            <PhoneMockup variant="teacher" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function PhoneMockup({ variant }: { variant: 'student' | 'teacher' }) {
  const isStudent = variant === 'student';
  return (
    <div className="relative">
      <div className="absolute -inset-4 bg-gradient-to-b from-blue-500/15 to-cyan-500/10 blur-[60px] -z-10 pointer-events-none" />
      <div className="relative w-[260px] h-[540px] rounded-[2.5rem] bg-bg-surface border-[6px] border-bg-elevated shadow-2xl shadow-black/50 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-28 h-6 bg-bg-elevated rounded-b-2xl z-20" />

        <div className="h-full flex flex-col bg-gradient-to-b from-bg-surface to-bg-base">
          <div className="flex items-center justify-between px-6 pt-3 pb-2 text-[10px] text-slate-400">
            <span>9:41</span>
            <span className="flex gap-1">
              <span className="w-3 h-2 rounded-sm bg-slate-600" />
              <span className="w-3 h-2 rounded-sm bg-slate-600" />
            </span>
          </div>

          <div className="flex-1 px-4 py-3 overflow-hidden">
            {isStudent ? (
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-[10px] text-slate-500">Olá,</div>
                    <div className="text-sm font-bold text-white">Mariana Alves</div>
                  </div>
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-amber-400 to-emerald-400" />
                </div>

                <div className="p-3 rounded-xl bg-gradient-to-br from-blue-500/20 to-cyan-500/15 border border-cyan-500/20">
                  <div className="text-[9px] text-cyan-400 font-medium">Treino de hoje</div>
                  <div className="text-sm font-bold text-white mt-0.5">Hipertrofia B</div>
                  <div className="flex items-center gap-1 mt-1.5 text-[9px] text-slate-300">
                    <Dumbbell className="w-2.5 h-2.5" /> 4 exercícios · 45 min
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div className="p-2.5 rounded-lg glass-light">
                    <Calendar className="w-3 h-3 text-cyan-400 mb-1" />
                    <div className="text-[9px] text-slate-500">Próxima aula</div>
                    <div className="text-[11px] font-semibold text-white">07:30 CrossFit</div>
                  </div>
                  <div className="p-2.5 rounded-lg glass-light">
                    <TrendingUp className="w-3 h-3 text-emerald-400 mb-1" />
                    <div className="text-[9px] text-slate-500">Evolução</div>
                    <div className="text-[11px] font-semibold text-white">+2,1kg massa</div>
                  </div>
                </div>

                <div className="p-3 rounded-lg glass-light">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[10px] font-semibold text-white">Progresso semanal</span>
                    <span className="text-[9px] text-emerald-400">4/5 treinos</span>
                  </div>
                  <div className="flex gap-1">
                    {[1, 2, 3, 4, 5].map((d) => (
                      <div key={d} className={`flex-1 h-1.5 rounded-full ${d <= 4 ? 'bg-emerald-400' : 'bg-white/10'}`} />
                    ))}
                  </div>
                </div>

                <div className="p-2.5 rounded-lg bg-amber-500/10 border border-amber-500/20 flex items-center gap-2">
                  <Bell className="w-3 h-3 text-amber-400" />
                  <span className="text-[10px] text-slate-300">Pagamento confirmado · PIX</span>
                </div>
              </div>
            ) : (
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-[10px] text-slate-500">Coach</div>
                    <div className="text-sm font-bold text-white">Rafael Lima</div>
                  </div>
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-cyan-400" />
                </div>

                <div className="p-3 rounded-xl glass-light">
                  <div className="text-[9px] text-slate-500 mb-2">Alunos hoje</div>
                  <div className="text-2xl font-bold text-white">18</div>
                  <div className="flex items-center gap-1 text-[9px] text-emerald-400">
                    <TrendingUp className="w-2.5 h-2.5" /> +4 vs ontem
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="text-[9px] font-semibold text-slate-400 uppercase tracking-wider">Próximos</div>
                  {[
                    { t: '10:00', n: 'Carlos Eduardo', type: 'Treino A' },
                    { t: '11:00', n: 'Juliana Santos', type: 'Avaliação' },
                    { t: '14:00', n: 'Pedro Henrique', type: 'Treino C' },
                  ].map((a, i) => (
                    <div key={i} className="flex items-center gap-2 p-2 rounded-lg glass-light">
                      <span className="text-[9px] text-slate-500 font-mono w-9">{a.t}</span>
                      <div className="flex-1">
                        <div className="text-[11px] font-medium text-white">{a.n}</div>
                        <div className="text-[9px] text-slate-500">{a.type}</div>
                      </div>
                      <CheckCircle2 className="w-3 h-3 text-emerald-400" />
                    </div>
                  ))}
                </div>

                <div className="p-2.5 rounded-lg bg-blue-500/10 border border-blue-500/20 flex items-center gap-2">
                  <MessageSquare className="w-3 h-3 text-cyan-400" />
                  <span className="text-[10px] text-slate-300">3 novas mensagens</span>
                </div>
              </div>
            )}
          </div>

          <div className="flex justify-around py-3 border-t border-white/5 bg-bg-surface/60">
            <Dumbbell className={`w-4 h-4 ${isStudent ? 'text-cyan-400' : 'text-slate-500'}`} />
            <Calendar className={`w-4 h-4 ${!isStudent ? 'text-cyan-400' : 'text-slate-500'}`} />
            <Smartphone className="w-4 h-4 text-slate-500" />
          </div>
        </div>
      </div>
    </div>
  );
}
