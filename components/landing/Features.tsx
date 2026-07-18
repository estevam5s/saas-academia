'use client';
import { useRef } from 'react';
import { motion, useInView, type Variants } from 'framer-motion';
import {
  Users, CreditCard, Calendar, Dumbbell, Sparkles, QrCode,
  ClipboardCheck, MessageSquare, BarChart3, Receipt, Smartphone,
  ScanLine, FileText, Code2, Palette,
} from 'lucide-react';

const features = [
  { icon: Users, title: 'Gestão de alunos', desc: 'CRM completo com perfil, histórico, treinos e pagamentos de cada aluno.', color: 'blue' },
  { icon: CreditCard, title: 'Financeiro', desc: 'Mensalidades, cobranças, inadimplência e fluxo de caixa automatizados.', color: 'emerald' },
  { icon: Calendar, title: 'Agenda inteligente', desc: 'Calendário de aulas, agendamento de avaliações e gestão de horários.', color: 'cyan' },
  { icon: Dumbbell, title: 'Treinos', desc: 'Monte treinos por IA, adapte por aluno e acompanhe a evolução.', color: 'amber' },
  { icon: Sparkles, title: 'Inteligência Artificial', desc: 'IA monta treinos, prevê evasão e gera insights de negócio.', color: 'blue' },
  { icon: QrCode, title: 'Check-in QR Code', desc: 'Acesso por QR Code, biometria e catraca integrada.', color: 'cyan' },
  { icon: ClipboardCheck, title: 'Avaliação física', desc: 'Bioimpedância, medidas corporais, fotos de evolução e relatórios.', color: 'emerald' },
  { icon: MessageSquare, title: 'CRM e mensagens', desc: 'Dispare mensagens, lembretes e campanhas por WhatsApp e push.', color: 'amber' },
  { icon: BarChart3, title: 'Analytics', desc: 'Indicadores em tempo real, relatórios e dashboards executivos.', color: 'blue' },
  { icon: Receipt, title: 'Cobranças e PIX', desc: 'PIX, cartão e boleto com cobrança automática e recuperação.', color: 'emerald' },
  { icon: Smartphone, title: 'App do aluno', desc: 'Aplicativo white label com treinos, agenda e evolução.', color: 'cyan' },
  { icon: ScanLine, title: 'Controle de acesso', desc: 'Catraca, biometria e QR Code com validação em tempo real.', color: 'amber' },
  { icon: FileText, title: 'Relatórios', desc: 'Relatórios financeiros, operacionais e de retenção exportáveis.', color: 'blue' },
  { icon: Code2, title: 'API e Webhooks', desc: 'Integre com seu stack, automatize fluxos e receba eventos.', color: 'emerald' },
  { icon: Palette, title: 'White Label', desc: 'Sua marca, suas cores, seu domínio. Multiempresa e multiunidade.', color: 'cyan' },
];

const colorMap: Record<string, string> = {
  blue: 'bg-blue-500/15 border-blue-500/20 text-blue-400',
  emerald: 'bg-emerald-500/15 border-emerald-500/20 text-emerald-400',
  cyan: 'bg-cyan-500/15 border-cyan-500/20 text-cyan-400',
  amber: 'bg-amber-500/15 border-amber-500/20 text-amber-400',
};

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.06 } },
};

const item: Variants = {
  hidden: { opacity: 0, y: 40, scale: 0.95 },
  show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.55, ease: 'easeOut' } },
};

export default function Features() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });

  return (
    <section id="features" ref={ref} className="relative py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          className="text-center max-w-3xl mx-auto mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: 'easeOut' }}
        >
          <span className="text-xs font-semibold text-accent-cyan uppercase tracking-widest">
            Recursos
          </span>
          <h2 className="mt-4 text-4xl md:text-5xl font-bold tracking-tight text-white">
            Tudo que sua academia precisa,
            <span className="gradient-text"> nada do que não precisa</span>
          </h2>
          <p className="mt-5 text-lg text-slate-400">
            15 módulos integrados que substituem planilhas, sistemas avulsos e processos manuais.
          </p>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
          variants={container}
          initial="hidden"
          animate={inView ? 'show' : 'hidden'}
        >
          {features.map((f, i) => (
            <motion.div
              key={i}
              variants={item}
              className="group relative p-6 rounded-2xl glass-light hover:bg-white/8 hover:-translate-y-1 transition-all duration-300 overflow-hidden"
            >
              <div className="absolute -top-12 -right-12 w-32 h-32 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-2xl"
                style={{ background: `radial-gradient(circle, ${f.color === 'blue' ? 'rgba(59,130,246,0.12)' : f.color === 'emerald' ? 'rgba(16,185,129,0.12)' : f.color === 'cyan' ? 'rgba(6,182,212,0.12)' : 'rgba(245,158,11,0.12)'}, transparent)` }}
              />
              <div className="relative">
                <div className={`w-11 h-11 rounded-xl border flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300 ${colorMap[f.color]}`}>
                  <f.icon className="w-5 h-5" />
                </div>
                <h3 className="text-base font-semibold text-white mb-1.5">{f.title}</h3>
                <p className="text-sm text-slate-400 leading-relaxed">{f.desc}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
