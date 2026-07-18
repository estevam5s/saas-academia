'use client';
import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Activity, Users, DollarSign, TrendingUp, Calendar, Bell, Dumbbell,
  ArrowUpRight, ArrowDownRight, MoreHorizontal, CheckCircle2, Clock,
  Star, Zap, Search, Settings, LogOut, ChevronDown, Menu, X,
  CreditCard, QrCode, MessageSquare, BarChart3, FileText, Code2,
  Sparkles, User, Target, AlertCircle, Wallet, PiggyBank
} from 'lucide-react';
import Image from 'next/image';

const sidebarItems = [
  { icon: Activity, label: 'Dashboard', active: true },
  { icon: Users, label: 'Alunos' },
  { icon: DollarSign, label: 'Financeiro' },
  { icon: Calendar, label: 'Agenda' },
  { icon: Dumbbell, label: 'Treinos' },
  { icon: QrCode, label: 'Check-in' },
  { icon: MessageSquare, label: 'Mensagens' },
  { icon: BarChart3, label: 'Relatórios' },
  { icon: Sparkles, label: 'GymOS AI' },
  { icon: Code2, label: 'Integrações' },
  { icon: Settings, label: 'Configurações' },
];

const kpis = [
  { icon: DollarSign, label: 'Receita mensal', value: 'R$ 284.350', trend: '+12,4%', up: true, colorClass: 'bg-emerald-500/15 text-emerald-400' },
  { icon: Users, label: 'Alunos ativos', value: '1.842', trend: '+86', up: true, colorClass: 'bg-blue-500/15 text-blue-400' },
  { icon: CheckCircle2, label: 'Check-ins hoje', value: '412', trend: '+18%', up: true, colorClass: 'bg-cyan-500/15 text-cyan-400' },
  { icon: TrendingUp, label: 'Taxa de renovação', value: '94,2%', trend: '+3,1%', up: true, colorClass: 'bg-amber-500/15 text-amber-400' },
];

const revenueData = [320, 340, 380, 360, 420, 450, 480, 510, 540, 580, 620, 680];
const expenseData = [180, 190, 210, 200, 230, 240, 260, 270, 290, 310, 330, 360];
const months = ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez'];

const upcomingClasses = [
  { t: '06:00', n: 'Funcional', c: 'Coach Rafael', count: 18, max: 25, color: 'bg-blue-400' },
  { t: '07:30', n: 'CrossFit', c: 'Coach Marina', count: 22, max: 25, color: 'bg-emerald-400' },
  { t: '09:00', n: 'Pilates', c: 'Coach Bia', count: 8, max: 12, color: 'bg-amber-400' },
  { t: '10:30', n: 'Musculação', c: 'Livre', count: 45, max: 80, color: 'bg-cyan-400' },
  { t: '18:00', n: 'HIIT', c: 'Coach Rafael', count: 24, max: 30, color: 'bg-blue-400' },
];

const topCoaches = [
  { n: 'Marina Souza', v: '94%', students: 142, dot: 'bg-amber-400', avatar: 'MS' },
  { n: 'Rafael Lima', v: '91%', students: 128, dot: 'bg-blue-400', avatar: 'RL' },
  { n: 'Bia Castro', v: '88%', students: 96, dot: 'bg-emerald-400', avatar: 'BC' },
];

const recentCheckins = [
  { n: 'Carlos Eduardo', t: '09:42', method: 'QR', avatar: 'CE' },
  { n: 'Mariana Alves', t: '09:38', method: 'Biometria', avatar: 'MA' },
  { n: 'Pedro Henrique', t: '09:31', method: 'QR', avatar: 'PH' },
  { n: 'Juliana Santos', t: '09:25', method: 'App', avatar: 'JS' },
  { n: 'Lucas Oliveira', t: '09:18', method: 'QR', avatar: 'LO' },
];

const aiAlerts = [
  { icon: AlertCircle, title: '12 alunos com risco de evasão', desc: 'Recomendado: campanha de retenção', color: 'amber' },
  { icon: TrendingUp, title: 'Receita projetada +12% em outubro', desc: 'Baseado em renovações ativas', color: 'emerald' },
  { icon: Target, title: '3 alunos prontos para upsell', desc: 'Plano anual recomendado', color: 'cyan' },
];

const payments = [
  { n: 'Mariana Alves', method: 'PIX', value: 'R$ 189,90', status: 'pago', time: '09:42' },
  { n: 'Carlos Eduardo', method: 'Cartão', value: 'R$ 149,90', status: 'pago', time: '09:15' },
  { n: 'Pedro Henrique', method: 'Boleto', value: 'R$ 129,90', status: 'pendente', time: '08:50' },
  { n: 'Juliana Santos', method: 'PIX', value: 'R$ 189,90', status: 'pago', time: '08:32' },
];

export default function DashboardPage() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-bg-base flex">
      {/* Sidebar */}
      <aside
        className={`fixed lg:sticky top-0 left-0 h-screen w-64 bg-bg-surface/60 backdrop-blur-xl border-r border-white/5 flex flex-col z-50 transition-transform duration-300 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        <div className="flex items-center justify-between p-5 border-b border-white/5">
          <a href="/" className="flex items-center gap-2.5 group">
            <div className="relative h-8 w-8 flex-shrink-0">
              <Image src="/images/logo.png" alt="GymOS" fill className="object-contain" sizes="32px" />
            </div>
            <span className="text-lg font-bold text-white">
              Gym<span className="text-cyan-400">OS</span>
            </span>
          </a>
          <button onClick={() => setSidebarOpen(false)} className="lg:hidden text-slate-400">
            <X className="w-5 h-5" />
          </button>
        </div>

        <nav className="flex-1 p-3 space-y-1 overflow-y-auto">
          {sidebarItems.map((item, i) => (
            <a
              key={i}
              href="#"
              className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                item.active
                  ? 'bg-blue-500/15 text-cyan-400 border border-blue-500/20'
                  : 'text-slate-400 hover:bg-white/5 hover:text-white'
              }`}
            >
              <item.icon className="w-4 h-4" />
              {item.label}
            </a>
          ))}
        </nav>

        <div className="p-3 border-t border-white/5">
          <div className="flex items-center gap-3 p-2 rounded-lg hover:bg-white/5 transition-colors cursor-pointer">
            <div className="w-9 h-9 rounded-full bg-gradient-to-br from-amber-400 to-emerald-400 flex items-center justify-center text-xs font-bold text-white">
              RL
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-sm font-semibold text-white truncate">Rafael Lima</div>
              <div className="text-xs text-slate-500 truncate">IronForge Box</div>
            </div>
            <LogOut className="w-4 h-4 text-slate-500" />
          </div>
        </div>
      </aside>

      {/* Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/60 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Main */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Top bar */}
        <header className="sticky top-0 z-30 bg-bg-surface/60 backdrop-blur-xl border-b border-white/5">
          <div className="flex items-center justify-between gap-4 p-4">
            <div className="flex items-center gap-3">
              <button
                onClick={() => setSidebarOpen(true)}
                className="lg:hidden text-slate-400 hover:text-white"
              >
                <Menu className="w-5 h-5" />
              </button>
              <div>
                <h1 className="text-lg font-bold text-white">Dashboard</h1>
                <p className="text-xs text-slate-500">Bom dia, Rafael · Outubro 2025</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="hidden md:flex items-center gap-2 px-3 py-2 rounded-xl bg-bg-base/60 border border-white/5 text-sm text-slate-500 w-64">
                <Search className="w-4 h-4" />
                <span className="text-xs">Buscar alunos, aulas...</span>
              </div>
              <button className="relative p-2 rounded-xl hover:bg-white/5 transition-colors">
                <Bell className="w-5 h-5 text-slate-400" />
                <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-red-400" />
              </button>
              <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl glass-light cursor-pointer hover:bg-white/8 transition-colors">
                <span className="text-xs text-slate-400">Unidade:</span>
                <span className="text-xs font-semibold text-white">IronForge SP</span>
                <ChevronDown className="w-3.5 h-3.5 text-slate-500" />
              </div>
            </div>
          </div>
        </header>

        {/* Content */}
        <main className="flex-1 p-4 md:p-6 space-y-6 overflow-y-auto">
          {/* KPI cards */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {kpis.map((k, i) => (
              <motion.div
                key={i}
                className="p-5 rounded-2xl glass-light hover:bg-white/8 transition-colors"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
              >
                <div className="flex items-center justify-between mb-3">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${k.colorClass}`}>
                    <k.icon className="w-5 h-5" />
                  </div>
                  <span className={`text-xs font-semibold flex items-center gap-0.5 ${k.up ? 'text-emerald-400' : 'text-red-400'}`}>
                    {k.up ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
                    {k.trend}
                  </span>
                </div>
                <div className="text-2xl font-bold text-white">{k.value}</div>
                <div className="text-xs text-slate-500 mt-0.5">{k.label}</div>
              </motion.div>
            ))}
          </div>

          {/* Chart + AI */}
          <div className="grid lg:grid-cols-3 gap-4">
            {/* Revenue chart */}
            <motion.div
              className="lg:col-span-2 p-6 rounded-2xl glass-light"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="text-base font-semibold text-white">Faturamento</h3>
                  <p className="text-xs text-slate-500">Receitas vs despesas · 2025</p>
                </div>
                <div className="flex gap-2">
                  {['M', 'T', 'A'].map((t, i) => (
                    <span key={i} className={`text-xs px-2.5 py-1 rounded-md ${i === 1 ? 'bg-blue-500/20 text-cyan-400' : 'glass-light text-slate-500'}`}>{t}</span>
                  ))}
                </div>
              </div>

              <div className="flex gap-4 mb-4 text-xs">
                <span className="flex items-center gap-1.5 text-slate-300">
                  <span className="w-2 h-2 rounded-full bg-emerald-400" /> Receitas
                </span>
                <span className="flex items-center gap-1.5 text-slate-300">
                  <span className="w-2 h-2 rounded-full bg-red-400" /> Despesas
                </span>
              </div>

              <div className="flex items-end justify-between gap-2 h-56">
                {months.map((m, i) => (
                  <div key={i} className="flex-1 flex flex-col items-center gap-1 group">
                    <div className="w-full flex items-end justify-center gap-1 h-full">
                      <div
                        className="w-2.5 rounded-t-md bg-gradient-to-t from-emerald-500/40 to-emerald-400 origin-bottom transition-all duration-300 group-hover:from-emerald-500/60"
                        style={{ height: `${(revenueData[i] / 700) * 100}%` }}
                      />
                      <div
                        className="w-2.5 rounded-t-md bg-gradient-to-t from-red-500/40 to-red-400 origin-bottom transition-all duration-300 group-hover:from-red-500/60"
                        style={{ height: `${(expenseData[i] / 700) * 100}%` }}
                      />
                    </div>
                    <span className="text-[9px] text-slate-600">{m}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* AI Alerts */}
            <motion.div
              className="p-6 rounded-2xl glass-light"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
            >
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-cyan-400 flex items-center justify-center">
                  <Sparkles className="w-4 h-4 text-white" />
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-white">GymOS AI</h3>
                  <p className="text-[10px] text-emerald-400">online · 3 insights hoje</p>
                </div>
              </div>

              <div className="space-y-3">
                {aiAlerts.map((a, i) => (
                  <div key={i} className="p-3 rounded-xl bg-bg-base/40 border border-white/5 hover:border-white/10 transition-colors">
                    <div className="flex items-start gap-2">
                      <div className={`w-7 h-7 rounded-lg bg-${a.color}-500/15 flex items-center justify-center flex-shrink-0`}>
                        <a.icon className={`w-3.5 h-3.5 text-${a.color}-400`} />
                      </div>
                      <div>
                        <div className="text-xs font-semibold text-white">{a.title}</div>
                        <div className="text-[10px] text-slate-500 mt-0.5">{a.desc}</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <button className="w-full mt-4 h-9 rounded-xl bg-gradient-to-r from-blue-500 to-cyan-400 text-white text-xs font-semibold hover:shadow-lg hover:shadow-blue-500/40 transition-all">
                Ver todos os insights
              </button>
            </motion.div>
          </div>

          {/* Second row */}
          <div className="grid lg:grid-cols-3 gap-4">
            {/* Upcoming classes */}
            <motion.div
              className="p-6 rounded-2xl glass-light"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.5 }}
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-sm font-semibold text-white flex items-center gap-2">
                  <Clock className="w-4 h-4 text-cyan-400" /> Próximas aulas
                </h3>
                <a href="#" className="text-xs text-cyan-400 hover:underline">Ver agenda</a>
              </div>
              <div className="space-y-3">
                {upcomingClasses.map((a, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <span className="text-xs text-slate-500 font-mono w-10">{a.t}</span>
                    <div className={`w-1 h-10 rounded-full ${a.color}`} />
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-medium text-white">{a.n}</div>
                      <div className="text-xs text-slate-500">{a.c}</div>
                    </div>
                    <div className="text-xs text-slate-400">
                      {a.count}/{a.max}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Top coaches */}
            <motion.div
              className="p-6 rounded-2xl glass-light"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.6 }}
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-sm font-semibold text-white flex items-center gap-2">
                  <Star className="w-4 h-4 text-amber-400" /> Top professores
                </h3>
                <a href="#" className="text-xs text-cyan-400 hover:underline">Ver todos</a>
              </div>
              <div className="space-y-3">
                {topCoaches.map((p, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <span className="text-xs text-slate-500 font-mono w-3">{i + 1}</span>
                    <div className={`w-9 h-9 rounded-full ${p.dot}/20 border ${p.dot}/30 flex items-center justify-center text-xs font-bold text-white`}>
                      {p.avatar}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-medium text-white">{p.n}</div>
                      <div className="text-xs text-slate-500">{p.students} alunos</div>
                    </div>
                    <span className="text-sm font-semibold text-emerald-400">{p.v}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Recent checkins */}
            <motion.div
              className="p-6 rounded-2xl glass-light"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.7 }}
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-sm font-semibold text-white flex items-center gap-2">
                  <QrCode className="w-4 h-4 text-cyan-400" /> Check-ins recentes
                </h3>
                <a href="#" className="text-xs text-cyan-400 hover:underline">Ver todos</a>
              </div>
              <div className="space-y-3">
                {recentCheckins.map((c, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500/30 to-cyan-500/30 flex items-center justify-center text-[10px] font-bold text-white">
                      {c.avatar}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-medium text-white truncate">{c.n}</div>
                      <div className="text-xs text-slate-500">{c.method}</div>
                    </div>
                    <span className="text-xs text-slate-500 font-mono">{c.t}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Payments table */}
          <motion.div
            className="p-6 rounded-2xl glass-light"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.8 }}
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-semibold text-white flex items-center gap-2">
                <CreditCard className="w-4 h-4 text-emerald-400" /> Pagamentos recentes
              </h3>
              <a href="#" className="text-xs text-cyan-400 hover:underline">Ver financeiro</a>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-white/5 text-xs text-slate-500">
                    <th className="text-left p-3 font-medium">Aluno</th>
                    <th className="text-left p-3 font-medium">Método</th>
                    <th className="text-left p-3 font-medium">Valor</th>
                    <th className="text-left p-3 font-medium">Status</th>
                    <th className="text-left p-3 font-medium">Horário</th>
                  </tr>
                </thead>
                <tbody>
                  {payments.map((p, i) => (
                    <tr key={i} className="border-b border-white/5 last:border-0 hover:bg-white/[0.03] transition-colors">
                      <td className="p-3 text-white font-medium">{p.n}</td>
                      <td className="p-3 text-slate-400">{p.method}</td>
                      <td className="p-3 text-white font-semibold">{p.value}</td>
                      <td className="p-3">
                        <span className={`text-xs px-2 py-1 rounded-full ${
                          p.status === 'pago'
                            ? 'bg-emerald-500/15 text-emerald-400'
                            : 'bg-amber-500/15 text-amber-400'
                        }`}>
                          {p.status}
                        </span>
                      </td>
                      <td className="p-3 text-slate-500 font-mono text-xs">{p.time}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>

          {/* Financial summary */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { icon: Wallet, label: 'Despesas do mês', value: 'R$ 360K', colorClass: 'bg-amber-500/15 text-amber-400' },
              { icon: AlertCircle, label: 'Inadimplência', value: '2,8%', colorClass: 'bg-blue-500/15 text-blue-400' },
              { icon: PiggyBank, label: 'Margem líquida', value: '47,1%', colorClass: 'bg-cyan-500/15 text-cyan-400' },
              { icon: Target, label: 'Meta de outubro', value: '92%', colorClass: 'bg-emerald-500/15 text-emerald-400' },
            ].map((k, i) => (
              <motion.div
                key={i}
                className="p-5 rounded-2xl glass-light hover:bg-white/8 transition-colors"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.9 + i * 0.05 }}
              >
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-3 ${k.colorClass}`}>
                  <k.icon className="w-5 h-5" />
                </div>
                <div className="text-2xl font-bold text-white">{k.value}</div>
                <div className="text-xs text-slate-500 mt-0.5">{k.label}</div>
              </motion.div>
            ))}
          </div>
        </main>
      </div>
    </div>
  );
}
