import InnerPage from '@/components/landing/InnerPage';
import { FeatureCard, CTABanner } from '@/components/landing/PageParts';
import { Dumbbell, TrendingDown, Bot, Target, BarChart3, Zap, Brain, Sparkles } from 'lucide-react';

export const metadata = { title: 'Inteligência Artificial · GymOS', description: 'IA nativa para montar treinos, prever evasão, responder alunos e gerar insights.' };

const features = [
  { icon: Dumbbell, title: 'IA monta treinos', desc: 'Gera treinos personalizados por aluno, objetivo, nível, histórico e lesões. O professor revisa e ajusta antes de enviar.', color: 'blue' as const },
  { icon: TrendingDown, title: 'IA prevê evasão', desc: 'Analisa padrões de engajamento e sinaliza alunos com alto risco de cancelamento antes que aconteça.', color: 'emerald' as const },
  { icon: Bot, title: 'IA responde alunos', desc: 'Assistente conversacional 24/7 para dúvidas, agendamentos, suporte e lembretes via WhatsApp e app.', color: 'cyan' as const },
  { icon: Target, title: 'IA cria campanhas', desc: 'Gera campanhas de reativação e upsell segmentadas automaticamente, com copy e oferta otimizadas.', color: 'amber' as const },
  { icon: BarChart3, title: 'IA analisa faturamento', desc: 'Identifica gargalos de receita, sazonalidade e oportunidades de crescimento em cada unidade.', color: 'blue' as const },
  { icon: Zap, title: 'IA gera insights', desc: 'Recomendações acionáveis entregues no dashboard todos os dias, em linguagem simples.', color: 'emerald' as const },
];

export default function AIPage() {
  return (
    <InnerPage
      eyebrow="Inteligência Artificial"
      title={<>A IA que trabalha <span className="gradient-text">enquanto você treina</span></>}
      subtitle="Não é mais um chatbot. É um copiloto que entende sua academia, aprende com seus dados e age por você — 24 horas por dia."
    >
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {features.map((f, i) => (
          <FeatureCard key={i} icon={<f.icon className="w-5 h-5" />} title={f.title} desc={f.desc} color={f.color} delay={i * 0.06} />
        ))}
      </div>

      <div className="mt-16 p-8 rounded-3xl glass-light relative overflow-hidden">
        <div className="absolute -top-20 -right-20 w-64 h-64 rounded-full bg-blue-500/10 blur-[100px] pointer-events-none" />
        <div className="relative grid md:grid-cols-2 gap-8 items-center">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-500/15 text-xs font-medium text-cyan-400 mb-4">
              <Brain className="w-3.5 h-3.5" /> Exemplo real
            </div>
            <h3 className="text-2xl font-bold text-white mb-3">Campanha de retenção automática</h3>
            <p className="text-slate-400 leading-relaxed mb-4">
              A IA detectou 12 alunos com risco de evasão, criou uma campanha com 15% de desconto
              e agendou o envio via WhatsApp. Resultado projetado: <span className="text-emerald-400 font-semibold">+R$ 4.280</span> em receita recuperada.
            </p>
            <ul className="space-y-2 text-sm text-slate-300">
              <li>· 12 alunos sinalizados automaticamente</li>
              <li>· Copy da campanha gerada pela IA</li>
              <li>· Envio agendado para 9h do dia seguinte</li>
              <li>· Métricas de conversão em tempo real</li>
            </ul>
          </div>
          <div className="p-5 rounded-2xl glass">
            <div className="flex items-center gap-3 pb-3 border-b border-white/5 mb-3">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-400 flex items-center justify-center">
                <Sparkles className="w-4 h-4 text-white" />
              </div>
              <div>
                <div className="text-sm font-bold text-white">GymOS AI</div>
                <div className="text-[10px] text-emerald-400">online</div>
              </div>
            </div>
            <div className="space-y-2.5">
              <div className="max-w-[85%] px-3 py-2 rounded-xl glass-light text-xs text-slate-200">
                Detectei 12 alunos com risco de evasão. Quer que eu crie uma campanha?
              </div>
              <div className="ml-auto max-w-[70%] px-3 py-2 rounded-xl bg-blue-500/20 text-xs text-white">
                Sim, com 15% de desconto.
              </div>
              <div className="max-w-[85%] px-3 py-2 rounded-xl glass-light text-xs text-slate-200">
                Campanha criada. Envio amanhã às 9h. Receita projetada: +R$ 4.280.
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-24">
        <CTABanner title="Coloque a IA para trabalhar na sua academia" desc="Comece grátis hoje e veja a IA agir nos seus dados em minutos." />
      </div>
    </InnerPage>
  );
}
