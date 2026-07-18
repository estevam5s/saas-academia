import InnerPage from '@/components/landing/InnerPage';
import { FeatureCard, CTABanner } from '@/components/landing/PageParts';
import { Code2, Webhook, Key, Shield, Zap, FileJson } from 'lucide-react';

export const metadata = { title: 'API & Webhooks · GymOS', description: 'Integre o GymOS com seu stack via API REST e webhooks.' };

const features = [
  { icon: Code2, title: 'API REST completa', desc: 'Todos os recursos do GymOS acessíveis via endpoints REST documentados.', color: 'blue' as const },
  { icon: Webhook, title: 'Webhooks em tempo real', desc: 'Receba eventos de check-in, pagamento, matrícula e evasão instantaneamente.', color: 'cyan' as const },
  { icon: Key, title: 'Autenticação OAuth', desc: 'API keys e OAuth2 com escopos por integração e rotação de chaves.', color: 'emerald' as const },
  { icon: Shield, title: 'Rate limiting inteligente', desc: 'Limites por integração com backoff automático e filas.', color: 'amber' as const },
  { icon: Zap, title: 'Baixa latência', desc: 'Resposta média abaixo de 80ms, com edge caching global.', color: 'blue' as const },
  { icon: FileJson, title: 'SDKs oficiais', desc: 'SDKs em JavaScript, Python e PHP para acelerar sua integração.', color: 'emerald' as const },
];

export default function ApiPage() {
  return (
    <InnerPage
      eyebrow="API & Webhooks"
      title={<>Conecte o GymOS ao <span className="gradient-text">seu stack</span></>}
      subtitle="API REST completa e webhooks em tempo real para integrar com seu ERP, CRM, marketing, pagamentos e ferramentas internas."
    >
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {features.map((f, i) => (
          <FeatureCard key={i} icon={<f.icon className="w-5 h-5" />} title={f.title} desc={f.desc} color={f.color} delay={i * 0.06} />
        ))}
      </div>

      <div className="mt-16 p-6 rounded-2xl glass-light overflow-x-auto">
        <div className="text-xs text-slate-500 mb-3">Exemplo de requisição</div>
        <pre className="text-xs font-mono text-slate-300 leading-relaxed"><code>{`curl -X POST https://api.gymos.com.br/v1/check-ins \\
  -H "Authorization: Bearer gos_live_..." \\
  -H "Content-Type: application/json" \\
  -d '{
    "aluno_id": "aluno_8f3a",
    "unidade_id": "unit_001",
    "metodo": "qr_code"
  }'

# Resposta 201 Created
{
  "id": "chk_9b2c",
  "aluno_id": "aluno_8f3a",
  "status": "liberado",
  "criado_em": "2025-10-01T14:32:11Z"
}`}</code></pre>
      </div>

      <div className="mt-24">
        <CTABanner title="Integre o GymOS ao seu stack" desc="Acesse a documentação completa e gere sua API key." primaryLabel="Ver documentação" primaryHref="/docs" secondaryLabel="Falar com vendas" secondaryHref="/contato" />
      </div>
    </InnerPage>
  );
}
