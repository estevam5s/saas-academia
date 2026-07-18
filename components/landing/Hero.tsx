'use client';
import { useEffect, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import {
  Users, DollarSign, TrendingUp, Calendar, Bell, Activity,
  ArrowUpRight, ArrowDownRight, MoreHorizontal, CheckCircle2,
  Clock, Star, Zap, Dumbbell
} from 'lucide-react';

const kpis = [
  { icon: DollarSign, label: 'Receita mensal', value: 'R$ 284K', trend: '+12,4%', up: true, colorClass: 'bg-emerald-500/15 text-emerald-400' },
  { icon: Users, label: 'Alunos ativos', value: '1.842', trend: '+86', up: true, colorClass: 'bg-blue-500/15 text-blue-400' },
  { icon: CheckCircle2, label: 'Check-ins hoje', value: '412', trend: '+18%', up: true, colorClass: 'bg-cyan-500/15 text-cyan-400' },
  { icon: TrendingUp, label: 'Renovação', value: '94,2%', trend: '+3,1%', up: true, colorClass: 'bg-amber-500/15 text-amber-400' },
];

const sidebarItems = [
  { icon: Activity, label: 'Dashboard', active: true },
  { icon: Users, label: 'Alunos' },
  { icon: DollarSign, label: 'Financeiro' },
  { icon: Calendar, label: 'Agenda' },
  { icon: Zap, label: 'Treinos' },
  { icon: TrendingUp, label: 'Relatórios' },
];

const upcomingClasses = [
  { t: '06:00', n: 'Funcional', c: 'Coach Rafael', color: 'bg-blue-400' },
  { t: '07:30', n: 'CrossFit', c: 'Coach Marina', color: 'bg-emerald-400' },
  { t: '09:00', n: 'Pilates', c: 'Coach Bia', color: 'bg-amber-400' },
];

const topCoaches = [
  { n: 'Marina S.', v: '94%', dot: 'bg-amber-400' },
  { n: 'Rafael L.', v: '91%', dot: 'bg-blue-400' },
  { n: 'Bia C.', v: '88%', dot: 'bg-emerald-400' },
];

const chartBars = [42, 58, 51, 67, 74, 62, 80, 72, 88, 79, 95, 110];
const chartMonths = ['J','F','M','A','M','J','J','A','S','O','N','D'];

export default function Hero() {
  const heroRef = useRef<HTMLDivElement>(null);
  const mockupRef = useRef<HTMLDivElement>(null);
  const inView = useInView(heroRef, { once: true });

  useEffect(() => {
    let raf = 0;
    const handleScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const scroll = window.scrollY;
        if (mockupRef.current && scroll < 1000) {
          const rotate = scroll * 0.02;
          const translateY = scroll * 0.15;
          const scale = Math.max(0.85, 1 - scroll * 0.0003);
          mockupRef.current.style.transform = `perspective(2000px) rotateX(${12 + rotate * 0.3}deg) translateY(${translateY * 0.3}px) scale(${scale})`;
        }
      });
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section ref={heroRef} className="relative min-h-screen pt-32 pb-20 overflow-hidden">
      {/* Cinematic background layers */}
      <div className="absolute inset-0 -z-10 pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-b from-blue-500/5 via-transparent to-transparent" />
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[900px] h-[500px] bg-blue-500/10 rounded-full blur-[140px]" />
        <div className="absolute top-1/3 right-1/4 w-[400px] h-[400px] bg-cyan-500/10 rounded-full blur-[120px]" />
      </div>

      <div className="max-w-7xl mx-auto px-6">
        {/* Headline */}
        <div className="text-center max-w-5xl mx-auto">
          <motion.div
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-light text-xs font-medium text-cyan-400 mb-2"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-400" />
            </span>
            Plataforma completa · IA nativa · White Label
          </motion.div>

          <motion.h1
            className="text-5xl md:text-7xl lg:text-[5.5rem] font-extrabold tracking-tight leading-[1.05]"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.15, ease: 'easeOut' }}
          >
            <span className="block text-white">A plataforma que</span>
            <span className="block gradient-text">transforma sua academia</span>
            <span className="block text-white">em uma máquina de crescimento</span>
          </motion.h1>

          <motion.p
            className="mt-8 text-lg md:text-xl text-slate-400 max-w-3xl mx-auto leading-relaxed"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4, ease: 'easeOut' }}
          >
            Gestão de alunos, financeiro, treinos, check-ins e IA — tudo em um só lugar.
            Feito para academias, estúdios fitness e boxes que querem escalar sem caos.
          </motion.p>

          <motion.div
            className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6, ease: 'easeOut' }}
          >
            <a
              href="#cta"
              className="group relative w-full sm:w-auto px-8 py-4 rounded-2xl bg-gradient-to-r from-blue-500 to-cyan-400 text-white font-semibold text-base shadow-xl shadow-blue-500/30 hover:shadow-2xl hover:shadow-blue-500/50 hover:-translate-y-0.5 transition-all duration-300"
            >
              <span className="relative z-10 flex items-center justify-center gap-2">
                Começar teste grátis
                <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </span>
            </a>
            <a
              href="#dashboard"
              className="group w-full sm:w-auto px-8 py-4 rounded-2xl glass-light text-white font-semibold text-base hover:bg-white/10 hover:-translate-y-0.5 transition-all duration-300 flex items-center justify-center gap-2"
            >
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              Ver demonstração
            </a>
          </motion.div>

          <motion.div
            className="mt-6 flex items-center justify-center gap-6 text-xs text-slate-500"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.8 }}
          >
            <span className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> Sem cartão de crédito</span>
            <span className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> 14 dias grátis</span>
            <span className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> Suporte em português</span>
          </motion.div>
        </div>

        {/* Giant Mockup */}
        <motion.div
          ref={mockupRef}
          className="mt-16 md:mt-20 perspective-2000"
          initial={{ opacity: 0, y: 80, scale: 0.92 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 1.2, delay: 0.5, ease: 'easeOut' }}
        >
          <div
            className="relative mx-auto max-w-6xl preserve-3d"
            style={{ transform: 'perspective(2000px) rotateX(12deg)' }}
          >
            {/* Glow behind mockup */}
            <div className="absolute -inset-10 bg-gradient-to-r from-blue-500/20 via-cyan-500/15 to-emerald-500/10 blur-[100px] -z-10 pointer-events-none" />

            {/* Browser chrome */}
            <div className="rounded-t-2xl glass border-b border-white/5 overflow-hidden shadow-2xl shadow-black/60">
              {/* Top bar */}
              <div className="flex items-center gap-2 px-4 py-3 bg-bg-surface/80 backdrop-blur-xl border-b border-white/5">
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-red-400/70" />
                  <div className="w-3 h-3 rounded-full bg-amber-400/70" />
                  <div className="w-3 h-3 rounded-full bg-emerald-400/70" />
                </div>
                <div className="flex-1 mx-4 h-6 rounded-md bg-bg-base/60 border border-white/5 flex items-center justify-center text-[10px] text-slate-500 font-mono">
                  app.gymos.com.br/dashboard
                </div>
                <div className="flex items-center gap-2 text-slate-500">
                  <Bell className="w-3.5 h-3.5" />
                  <MoreHorizontal className="w-3.5 h-3.5" />
                </div>
              </div>

              {/* App body */}
              <div className="grid grid-cols-12 bg-bg-base min-h-[520px]">
                {/* Sidebar */}
                <aside className="col-span-2 hidden md:flex flex-col gap-1 p-3 border-r border-white/5 bg-bg-surface/40">
                  <div className="flex items-center gap-2 px-2 py-3">
                    <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-blue-500 to-cyan-400 flex items-center justify-center">
                      <Dumbbell className="w-4 h-4 text-white" />
                    </div>
                    <span className="text-sm font-bold text-white">GymOS</span>
                  </div>
                  {sidebarItems.map((item, i) => (
                    <div
                      key={i}
                      className={`flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs font-medium transition-colors ${
                        item.active
                          ? 'bg-blue-500/15 text-cyan-400 border border-blue-500/20'
                          : 'text-slate-400 hover:bg-white/5'
                      }`}
                    >
                      <item.icon className="w-3.5 h-3.5" />
                      {item.label}
                    </div>
                  ))}
                  <div className="mt-auto p-2 rounded-lg glass-light">
                    <div className="text-[10px] text-slate-400">Plano</div>
                    <div className="text-xs font-semibold text-white">Enterprise</div>
                  </div>
                </aside>

                {/* Main content */}
                <main className="col-span-12 md:col-span-10 p-4 md:p-6">
                  {/* Header row */}
                  <div className="flex items-center justify-between mb-5">
                    <div>
                      <h2 className="text-lg font-bold text-white">Visão geral</h2>
                      <p className="text-xs text-slate-500">Bom dia, Coach Rafael · Outubro 2025</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="hidden md:flex items-center gap-1 px-3 py-1.5 rounded-lg glass-light text-xs text-slate-300">
                        <Calendar className="w-3 h-3" /> Outubro
                      </div>
                      <div className="w-8 h-8 rounded-full bg-gradient-to-br from-amber-400 to-emerald-400" />
                    </div>
                  </div>

                  {/* KPI cards */}
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-5">
                    {kpis.map((k, i) => (
                      <div key={i} className="p-3.5 rounded-xl glass-light hover:bg-white/8 transition-colors">
                        <div className="flex items-center justify-between mb-2">
                          <div className={`w-7 h-7 rounded-lg flex items-center justify-center ${k.colorClass}`}>
                            <k.icon className="w-3.5 h-3.5" />
                          </div>
                          <span className={`text-[10px] font-semibold flex items-center gap-0.5 ${k.up ? 'text-emerald-400' : 'text-red-400'}`}>
                            {k.up ? <ArrowUpRight className="w-2.5 h-2.5" /> : <ArrowDownRight className="w-2.5 h-2.5" />}
                            {k.trend}
                          </span>
                        </div>
                        <div className="text-lg font-bold text-white">{k.value}</div>
                        <div className="text-[10px] text-slate-500">{k.label}</div>
                      </div>
                    ))}
                  </div>

                  {/* Chart + side panel */}
                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-3">
                    {/* Chart */}
                    <div className="lg:col-span-2 p-4 rounded-xl glass-light">
                      <div className="flex items-center justify-between mb-4">
                        <div>
                          <h3 className="text-sm font-semibold text-white">Faturamento</h3>
                          <p className="text-[10px] text-slate-500">Últimos 12 meses</p>
                        </div>
                        <div className="flex gap-1.5">
                          {['M', 'T', 'A'].map((t, i) => (
                            <span key={i} className={`text-[10px] px-2 py-0.5 rounded ${i === 1 ? 'bg-blue-500/20 text-cyan-400' : 'text-slate-500'}`}>{t}</span>
                          ))}
                        </div>
                      </div>
                      <div className="flex items-end justify-between gap-1.5 h-32">
                        {chartBars.map((h, i) => (
                          <div key={i} className="flex-1 flex flex-col items-center gap-1 group">
                            <div className="w-full rounded-t-md bg-gradient-to-t from-blue-500/30 to-cyan-500/60 hover:from-blue-500/50 hover:to-cyan-400 transition-all duration-300" style={{ height: `${h}%` }} />
                            <span className="text-[8px] text-slate-600">{chartMonths[i]}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Side panel */}
                    <div className="space-y-3">
                      {/* Próximas aulas */}
                      <div className="p-3.5 rounded-xl glass-light">
                        <h3 className="text-xs font-semibold text-white mb-2.5 flex items-center gap-1.5">
                          <Clock className="w-3 h-3 text-cyan-400" /> Próximas aulas
                        </h3>
                        <div className="space-y-2">
                          {upcomingClasses.map((a, i) => (
                            <div key={i} className="flex items-center gap-2 text-[10px]">
                              <span className="text-slate-500 font-mono w-9">{a.t}</span>
                              <div className={`w-1 h-6 rounded-full ${a.color}`} />
                              <div>
                                <div className="text-white font-medium">{a.n}</div>
                                <div className="text-slate-500">{a.c}</div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Ranking */}
                      <div className="p-3.5 rounded-xl glass-light">
                        <h3 className="text-xs font-semibold text-white mb-2.5 flex items-center gap-1.5">
                          <Star className="w-3 h-3 text-amber-400" /> Top professores
                        </h3>
                        <div className="space-y-2">
                          {topCoaches.map((p, i) => (
                            <div key={i} className="flex items-center gap-2 text-[10px]">
                              <span className="text-slate-500 font-mono w-3">{i + 1}</span>
                              <div className={`w-5 h-5 rounded-full ${p.dot}/30 border ${p.dot}/40`} />
                              <span className="text-white flex-1">{p.n}</span>
                              <span className="text-emerald-400 font-semibold">{p.v}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </main>
              </div>
            </div>

            {/* Floating cards */}
            <motion.div
              className="absolute -left-4 md:-left-12 top-1/4 hidden lg:block"
              animate={{ y: [0, -14, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div className="p-3.5 rounded-2xl glass shadow-2xl shadow-black/40 w-56">
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-8 h-8 rounded-lg bg-emerald-500/20 flex items-center justify-center">
                    <DollarSign className="w-4 h-4 text-emerald-400" />
                  </div>
                  <div>
                    <div className="text-[10px] text-slate-400">PIX recebido</div>
                    <div className="text-sm font-bold text-white">R$ 189,90</div>
                  </div>
                </div>
                <div className="text-[10px] text-slate-500">Mariana Alves · Plano Anual</div>
              </div>
            </motion.div>

            <motion.div
              className="absolute -right-4 md:-right-10 top-1/3 hidden lg:block"
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div className="p-3.5 rounded-2xl glass shadow-2xl shadow-black/40 w-56">
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-8 h-8 rounded-lg bg-blue-500/20 flex items-center justify-center">
                    <CheckCircle2 className="w-4 h-4 text-blue-400" />
                  </div>
                  <div>
                    <div className="text-[10px] text-slate-400">Check-in QR</div>
                    <div className="text-sm font-bold text-white">Carlos Eduardo</div>
                  </div>
                </div>
                <div className="flex items-center gap-1 text-[10px] text-emerald-400">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  Acesso liberado · 09:42
                </div>
              </div>
            </motion.div>

            <motion.div
              className="absolute right-1/4 -bottom-6 hidden lg:block"
              animate={{ y: [0, -16, 0] }}
              transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut', delay: 1.5 }}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <div className="p-3.5 rounded-2xl glass shadow-2xl shadow-black/40 w-60">
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-8 h-8 rounded-lg bg-amber-500/20 flex items-center justify-center">
                    <Zap className="w-4 h-4 text-amber-400" />
                  </div>
                  <div>
                    <div className="text-[10px] text-slate-400">IA · Treino gerado</div>
                    <div className="text-sm font-bold text-white">Hipertrofia B</div>
                  </div>
                </div>
                <div className="text-[10px] text-slate-500">4 exercícios · 45 min · adaptado</div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
