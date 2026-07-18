import InnerPage from '@/components/landing/InnerPage';
import { CTABanner } from '@/components/landing/PageParts';
import { MapPin, Briefcase, ArrowRight } from 'lucide-react';

export const metadata = { title: 'Carreiras · GymOS', description: 'Trabalhe no GymOS.' };

const roles = [
  { title: 'Engenheiro de Software Sênior (Full Stack)', team: 'Engenharia', location: 'Remoto · Brasil', type: 'CLT' },
  { title: 'Product Designer', team: 'Produto', location: 'São Paulo · Híbrido', type: 'CLT' },
  { title: 'Gerente de Produto', team: 'Produto', location: 'Remoto · Brasil', type: 'CLT' },
  { title: 'Engenheiro de Dados', team: 'Dados', location: 'Remoto · Brasil', type: 'CLT' },
  { title: 'Account Executive', team: 'Vendas', location: 'São Paulo · Presencial', type: 'CLT' },
  { title: 'Customer Success Manager', team: 'CS', location: 'Remoto · Brasil', type: 'CLT' },
];

export default function CarreirasPage() {
  return (
    <InnerPage
      eyebrow="Carreiras"
      title={<>Venha construir o futuro do <span className="gradient-text">fitness brasileiro</span></>}
      subtitle="Procuramos pessoas que amam resolver problemas reais e querem impactar milhares de academias no Brasil e no mundo."
    >
      <div className="space-y-3">
        {roles.map((r, i) => (
          <a
            key={i}
            href="#"
            className="group flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 rounded-2xl glass-light hover:bg-white/8 hover:-translate-y-0.5 transition-all duration-300"
          >
            <div>
              <h3 className="text-base font-semibold text-white group-hover:text-cyan-400 transition-colors">{r.title}</h3>
              <div className="flex flex-wrap items-center gap-3 mt-2 text-xs text-slate-500">
                <span>{r.team}</span>
                <span className="flex items-center gap-1"><MapPin className="w-3 h-3" />{r.location}</span>
                <span className="flex items-center gap-1"><Briefcase className="w-3 h-3" />{r.type}</span>
              </div>
            </div>
            <ArrowRight className="w-5 h-5 text-slate-500 group-hover:text-cyan-400 group-hover:translate-x-1 transition-all" />
          </a>
        ))}
      </div>

      <div className="mt-24"><CTABanner title="Não encontrou a vaga certa?" desc="Mande seu perfil para o nosso time de talentos." primaryLabel="Enviar currículo" primaryHref="/contato" secondaryLabel="Ver cultura" secondaryHref="/sobre" /></div>
    </InnerPage>
  );
}
