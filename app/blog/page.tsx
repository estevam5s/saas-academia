import InnerPage from '@/components/landing/InnerPage';
import { CTABanner } from '@/components/landing/PageParts';
import { ArrowRight, Calendar } from 'lucide-react';

export const metadata = { title: 'Blog · GymOS', description: 'Insights, novidades e histórias sobre gestão de academias.' };

const posts = [
  { tag: 'Gestão', title: 'Como reduzir inadimplência em academias com automação', date: '28 Set 2025', read: '6 min', color: 'blue' },
  { tag: 'IA', title: 'IA prevê evasão de alunos: como funciona na prática', date: '22 Set 2025', read: '8 min', color: 'cyan' },
  { tag: 'Financeiro', title: 'Fluxo de caixa de academia: o guia completo 2025', date: '15 Set 2025', read: '12 min', color: 'emerald' },
  { tag: 'Retenção', title: '5 estratégias para aumentar a retenção de alunos', date: '10 Set 2025', read: '5 min', color: 'amber' },
  { tag: 'Produto', title: 'Novidades do GymOS: check-in por biometria', date: '03 Set 2025', read: '4 min', color: 'blue' },
  { tag: 'Cases', title: 'Como a IronForge cresceu 3x em 18 meses com o GymOS', date: '28 Ago 2025', read: '7 min', color: 'cyan' },
];

export default function BlogPage() {
  return (
    <InnerPage
      eyebrow="Blog"
      title={<>Insights para <span className="gradient-text">escalar sua academia</span></>}
      subtitle="Histórias, dados e estratégias de quem entende de academia e tecnologia."
    >
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {posts.map((p, i) => (
          <a
            key={i}
            href="#"
            className="group p-6 rounded-2xl glass-light hover:bg-white/8 hover:-translate-y-1 transition-all duration-300 block"
          >
            <div className="flex items-center justify-between mb-4">
              <span className={`text-xs font-semibold px-2.5 py-1 rounded-full bg-${p.color}-500/15 text-${p.color}-400`}>{p.tag}</span>
              <span className="text-xs text-slate-500 flex items-center gap-1"><Calendar className="w-3 h-3" />{p.date}</span>
            </div>
            <h3 className="text-base font-semibold text-white leading-snug mb-4 group-hover:text-cyan-400 transition-colors">
              {p.title}
            </h3>
            <div className="flex items-center justify-between text-xs text-slate-500">
              <span>{p.read} de leitura</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </div>
          </a>
        ))}
      </div>

      <div className="mt-24"><CTABanner title="Receba novos conteúdos no seu email" desc="Assine nossa newsletter semanal." primaryLabel="Assinar newsletter" secondaryLabel="Ver todos os posts" secondaryHref="#" /></div>
    </InnerPage>
  );
}
