import InnerPage from '@/components/landing/InnerPage';
import { CTABanner } from '@/components/landing/PageParts';
import { Newspaper, Download, Mail } from 'lucide-react';

export const metadata = { title: 'Imprensa · GymOS', description: 'Kit de imprensa e contato para jornalistas.' };

export default function ImprensaPage() {
  return (
    <InnerPage
      eyebrow="Imprensa"
      title={<>Kit de imprensa <span className="gradient-text">GymOS</span></>}
      subtitle="Recursos, logos e contatos para jornalistas e parceiros de mídia."
    >
      <div className="grid sm:grid-cols-3 gap-4">
        {[
          { icon: Newspaper, title: 'Notas oficiais', desc: 'Comunicados e anúncios recentes do GymOS.', color: 'blue' as const },
          { icon: Download, title: 'Kit de logos', desc: 'Logos em PNG, SVG e versões para claro e escuro.', color: 'cyan' as const },
          { icon: Mail, title: 'Contato de imprensa', desc: 'imprensa@gymos.com.br · resposta em 24h.', color: 'emerald' as const },
        ].map((c, i) => (
          <div key={i} className="p-6 rounded-2xl glass-light hover:bg-white/8 hover:-translate-y-1 transition-all duration-300">
            <c.icon className="w-7 h-7 text-cyan-400 mb-3" />
            <h3 className="text-base font-semibold text-white mb-1.5">{c.title}</h3>
            <p className="text-sm text-slate-400">{c.desc}</p>
          </div>
        ))}
      </div>

      <div className="mt-24"><CTABanner title="Cobrindo o GymOS?" desc="Entre em contato com nosso time de comunicação." primaryLabel="Falar com imprensa" primaryHref="mailto:imprensa@gymos.com.br" /></div>
    </InnerPage>
  );
}
