import InnerPage from '@/components/landing/InnerPage';
import PricingPlans from './PricingPlans';
import { Check, ArrowRight } from 'lucide-react';

export const metadata = { title: 'Preços · GymOS', description: 'Planos e preços do GymOS para academias.' };

const comparisonRows = [
  ['Alunos', '200', '1.000', 'Ilimitado'],
  ['Unidades', '1', '1', 'Ilimitado'],
  ['Cobrança PIX', '✓', '✓', '✓'],
  ['Cobrança cartão', '—', '✓', '✓'],
  ['IA para treinos', '—', '✓', '✓'],
  ['IA para evasão', '—', '✓', '✓'],
  ['App white label', '—', '✓', '✓'],
  ['Multiunidade', '—', '—', '✓'],
  ['API e webhooks', '—', 'Básico', 'Completo'],
  ['SLA 99,9%', '—', '—', '✓'],
  ['Suporte', 'Email', 'Prioritário', 'Dedicado'],
];

export default function PrecosPage() {
  return (
    <InnerPage
      eyebrow="Preços"
      title={<>Planos que <span className="gradient-text">crescem com você</span></>}
      subtitle="Comece grátis por 14 dias. Sem cartão de crédito. Cancele quando quiser."
    >
      <PricingPlans />

      <div className="mt-20">
        <h3 className="text-2xl font-bold text-white mb-6 text-center">Compare os planos</h3>
        <div className="overflow-x-auto rounded-3xl glass">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-white/5">
                <th className="text-left p-5 text-slate-400 font-medium">Recurso</th>
                <th className="p-5 text-blue-400 font-semibold">Starter</th>
                <th className="p-5 text-cyan-400 font-semibold">Pro</th>
                <th className="p-5 text-emerald-400 font-semibold">Enterprise</th>
              </tr>
            </thead>
            <tbody>
              {comparisonRows.map((row, i) => (
                <tr key={i} className="border-b border-white/5 last:border-0 hover:bg-white/[0.03]">
                  <td className="p-5 text-slate-300">{row[0]}</td>
                  <td className="p-5 text-center text-slate-400">{row[1]}</td>
                  <td className="p-5 text-center text-slate-400">{row[2]}</td>
                  <td className="p-5 text-center text-slate-400">{row[3]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </InnerPage>
  );
}
