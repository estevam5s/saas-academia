'use client';
import { useEffect, useRef, useState } from 'react';
import { motion, useInView, type Variants } from 'framer-motion';
import { Sparkles, Brain, TrendingDown, Bot, Target, BarChart3, Zap, Dumbbell } from 'lucide-react';

const aiFeatures = [
  { icon: Dumbbell, title: 'IA monta treinos', desc: 'Gera treinos personalizados por aluno, objetivo, nível e histórico.' },
  { icon: TrendingDown, title: 'IA prevê evasão', desc: 'Sinaliza alunos com alto risco de cancelamento antes que aconteça.' },
  { icon: Bot, title: 'IA responde alunos', desc: 'Assistente conversacional 24/7 para dúvidas, agendamentos e suporte.' },
  { icon: Target, title: 'IA cria campanhas', desc: 'Gera campanhas de reativação e upsell segmentadas automaticamente.' },
  { icon: BarChart3, title: 'IA analisa faturamento', desc: 'Identifica gargalos de receita e oportunidades de crescimento.' },
  { icon: Zap, title: 'IA gera insights', desc: 'Recomendações acionáveis entregues no dashboard todos os dias.' },
];

const chatMessages = [
  { role: 'ai', text: 'Detectei 12 alunos com risco de evasão. Quer que eu crie uma campanha de retenção?' },
  { role: 'user', text: 'Sim, com desconto de 15% no próximo mês.' },
  { role: 'ai', text: 'Campanha criada. 12 mensagens serão enviadas via WhatsApp amanhã às 9h. Receita projetada: +R$ 4.280.' },
];

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
};

const item: Variants = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: 'easeOut' } },
};

export default function AISection() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  const [activeChat, setActiveChat] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveChat((p) => (p + 1) % chatMessages.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="ai" ref={ref} className="relative py-24 md:py-32 overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full bg-accent-blue/5 blur-[150px] -z-10 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          className="text-center max-w-3xl mx-auto mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: 'easeOut' }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-light text-xs font-medium text-accent-cyan mb-4">
            <Sparkles className="w-3.5 h-3.5" /> Inteligência Artificial nativa
          </div>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-white">
            A IA que trabalha
            <span className="gradient-text"> enquanto você treina</span>
          </h2>
          <p className="mt-5 text-lg text-slate-400">
            Não é mais um chatbot. É um copiloto que entende sua academia e age por você.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-10 items-center">
          {/* AI Chat mockup */}
          <motion.div
            className="relative order-2 lg:order-1"
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, ease: 'easeOut', delay: 0.2 }}
          >
            <div className="absolute -inset-6 bg-gradient-to-br from-accent-blue/15 to-accent-cyan/10 blur-[80px] -z-10 pointer-events-none" />
            <div className="relative p-6 rounded-3xl glass shadow-2xl shadow-black/40">
              <div className="flex items-center gap-3 pb-4 border-b border-white/5">
                <div className="relative w-10 h-10 rounded-xl bg-gradient-to-br from-accent-blue to-accent-cyan flex items-center justify-center">
                  <Brain className="w-5 h-5 text-white" />
                  <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full bg-accent-emerald border-2 border-bg-surface" />
                </div>
                <div>
                  <div className="text-sm font-bold text-white">GymOS AI</div>
                  <div className="text-[10px] text-accent-emerald">online · analisando dados</div>
                </div>
              </div>

              <div className="py-4 space-y-3 min-h-[260px]">
                {chatMessages.map((m, i) => (
                  <motion.div
                    key={i}
                    className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}
                    initial={{ opacity: 0.2 }}
                    animate={{ opacity: i <= activeChat ? 1 : 0.2 }}
                    transition={{ duration: 0.5 }}
                  >
                    <div
                      className={`max-w-[85%] px-4 py-2.5 rounded-2xl text-xs leading-relaxed ${
                        m.role === 'user'
                          ? 'bg-accent-blue/20 text-white rounded-br-sm'
                          : 'glass-light text-slate-200 rounded-bl-sm'
                      }`}
                    >
                      {m.text}
                    </div>
                  </motion.div>
                ))}
              </div>

              <div className="flex items-center gap-2 pt-3 border-t border-white/5">
                <div className="flex-1 h-9 rounded-xl glass-light px-3 flex items-center text-[11px] text-slate-500">
                  Pergunte algo ao GymOS AI...
                </div>
                <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-accent-blue to-accent-cyan flex items-center justify-center">
                  <Sparkles className="w-4 h-4 text-white" />
                </div>
              </div>
            </div>
          </motion.div>

          {/* AI features grid */}
          <motion.div
            className="order-1 lg:order-2 grid sm:grid-cols-2 gap-4"
            variants={container}
            initial="hidden"
            animate={inView ? 'show' : 'hidden'}
          >
            {aiFeatures.map((f, i) => (
              <motion.div
                key={i}
                variants={item}
                className="group p-5 rounded-2xl glass-light hover:bg-white/8 hover:-translate-y-1 transition-all duration-300"
              >
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-accent-blue/20 to-accent-cyan/20 border border-cyan-500/20 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                  <f.icon className="w-5 h-5 text-cyan-400" />
                </div>
                <h3 className="text-sm font-semibold text-white mb-1">{f.title}</h3>
                <p className="text-xs text-slate-400 leading-relaxed">{f.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
