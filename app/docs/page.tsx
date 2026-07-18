import InnerPage from '@/components/landing/InnerPage';
import { Code2, BookOpen, Webhook, Key, Terminal, FileJson } from 'lucide-react';

export const metadata = { title: 'Documentação · GymOS', description: 'Documentação técnica da API GymOS.' };

const sections = [
  { icon: BookOpen, title: 'Introdução', desc: 'Conceitos básicos e autenticação.', color: 'blue' as const },
  { icon: Key, title: 'Autenticação', desc: 'API keys, OAuth2 e escopos.', color: 'cyan' as const },
  { icon: Code2, title: 'Endpoints', desc: 'Referência completa da API REST.', color: 'emerald' as const },
  { icon: Webhook, title: 'Webhooks', desc: 'Eventos e assinaturas em tempo real.', color: 'amber' as const },
  { icon: Terminal, title: 'SDKs', desc: 'JavaScript, Python e PHP.', color: 'blue' as const },
  { icon: FileJson, title: 'Exemplos', desc: 'Casos de uso prontos para copiar.', color: 'emerald' as const },
];

export default function DocsPage() {
  return (
    <InnerPage
      eyebrow="Documentação"
      title={<>Tudo que você precisa para <span className="gradient-text">integrar</span></>}
      subtitle="Documentação técnica completa da API e webhooks do GymOS."
    >
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {sections.map((s, i) => (
          <a
            key={i}
            href="#"
            className="group p-6 rounded-2xl glass-light hover:bg-white/8 hover:-translate-y-1 transition-all duration-300"
          >
            <s.icon className={`w-7 h-7 text-${s.color}-400 mb-3`} />
            <h3 className="text-base font-semibold text-white mb-1">{s.title}</h3>
            <p className="text-sm text-slate-400">{s.desc}</p>
          </a>
        ))}
      </div>

      <div className="mt-12 p-6 rounded-2xl glass-light overflow-x-auto">
        <div className="text-xs text-slate-500 mb-3">Primeira requisição</div>
        <pre className="text-xs font-mono text-slate-300 leading-relaxed"><code>{`import { GymOS } from '@gymos/sdk';

const client = new GymOS({ apiKey: process.env.GYMOS_API_KEY });

const checkins = await client.checkins.list({
  unidade_id: 'unit_001',
  data: '2025-10-01',
});

console.log(checkins.data);`}</code></pre>
      </div>
    </InnerPage>
  );
}
