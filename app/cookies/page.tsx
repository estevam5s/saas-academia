import InnerPage from '@/components/landing/InnerPage';
import { Cookie } from 'lucide-react';

export const metadata = { title: 'Cookies · GymOS', description: 'Política de cookies do GymOS.' };

const sections = [
  { h: 'O que são cookies', p: 'Cookies são pequenos arquivos de texto armazenados no seu navegador quando você visita um site. Eles ajudam a lembrar suas preferências e melhorar sua experiência.' },
  { h: 'Cookies que usamos', p: 'Usamos cookies essenciais (necessários para o funcionamento), de performance (ajudam a entender uso) e de marketing (para comunicação relevante).' },
  { h: 'Cookies essenciais', p: 'Permitir login, manter sessão, garantir segurança e permitir o carrinho. Não podem ser desativados.' },
  { h: 'Cookies de performance', p: 'Coletam informações anônimas sobre como você usa o site, para que possamos melhorá-lo. Podem ser desativados.' },
  { h: 'Cookies de marketing', p: 'Usados para entregar anúncios relevantes. Podem ser desativados a qualquer momento.' },
  { h: 'Gerenciar cookies', p: 'Você pode gerenciar ou desativar cookies nas configurações do seu navegador. Desativar cookies pode afetar a funcionalidade do site.' },
  { h: 'Cookies de terceiros', p: 'Usamos serviços de terceiros (analytics, marketing) que podem definir seus próprios cookies. Consulte as políticas desses serviços.' },
];

export default function CookiesPage() {
  return (
    <InnerPage
      eyebrow="Legal"
      title={<>Política de <span className="gradient-text">cookies</span></>}
      subtitle="Última atualização: 1º de outubro de 2025."
    >
      <div className="max-w-3xl space-y-8">
        <div className="flex items-center gap-3 p-5 rounded-2xl glass-light">
          <Cookie className="w-6 h-6 text-cyan-400" />
          <p className="text-sm text-slate-400">
            Usamos cookies para melhorar sua experiência no GymOS.
          </p>
        </div>
        {sections.map((s, i) => (
          <div key={i}>
            <h2 className="text-lg font-semibold text-white mb-2">{s.h}</h2>
            <p className="text-slate-400 leading-relaxed">{s.p}</p>
          </div>
        ))}
      </div>
    </InnerPage>
  );
}
