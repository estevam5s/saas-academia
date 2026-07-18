import InnerPage from '@/components/landing/InnerPage';
import { Activity, Clock, RefreshCw, AlertCircle } from 'lucide-react';

export const metadata = { title: 'SLA · GymOS', description: 'Acordo de Nível de Serviço do GymOS.' };

const sections = [
  { h: '1. Disponibilidade', p: 'Comprometemo-nos com 99,9% de disponibilidade mensal do Serviço, excluindo janelas de manutenção programada e eventos de força maior.' },
  { h: '2. Cálculo da disponibilidade', p: 'Disponibilidade = (Minutos no mês - Minutos de indisponibilidade) / Minutos no mês. Indisponibilidade é medida pelo nosso monitoramento sintético.' },
  { h: '3. Manutenção programada', p: 'Janelas de manutenção são agendadas com mínimo 72h de antecedência, em horários de baixo uso (madrugada), e não contam para o SLA.' },
  { h: '4. Exclusões', p: 'Não contam para o SLA: problemas de conectividade do Cliente, uso indevido, eventos de força maior, ataques de terceiros e indisponibilidades de provedores externos.' },
  { h: '5. Resposta a incidentes', p: 'Para incidentes críticos: tempo de resposta de até 15 minutos e comunicação contínua até a resolução. Post-mortem entregue em até 5 dias úteis.' },
  { h: '6. Créditos por SLA', p: 'Se o SLA não for cumprido: 99,0% a 99,89% = 10% de crédito; 95,0% a 98,99% = 25% de crédito; abaixo de 95% = 50% de crédito na próxima fatura.' },
  { h: '7. Solicitação de crédito', p: 'Créditos devem ser solicitados em até 30 dias após o incidente, com descrição do período de indisponibilidade. Créditos não são acumulativos nem transferíveis.' },
  { h: '8. Suporte', p: 'Planos Pro e Enterprise incluem suporte prioritário. O Enterprise inclui um gerente de conta dedicado e canal exclusivo de suporte.' },
];

export default function SLAPage() {
  return (
    <InnerPage
      eyebrow="Legal"
      title={<>Acordo de Nível de <span className="gradient-text">Serviço</span></>}
      subtitle="Nosso compromisso com a disponibilidade do GymOS."
    >
      <div className="max-w-3xl space-y-8">
        <div className="grid sm:grid-cols-3 gap-4">
          {[
            { icon: Activity, label: 'Uptime garantido', value: '99,9%' },
            { icon: Clock, label: 'Resposta crítica', value: '15 min' },
            { icon: RefreshCw, label: 'Janela de manutenção', value: '72h aviso' },
          ].map((c, i) => (
            <div key={i} className="p-5 rounded-2xl glass-light text-center">
              <c.icon className="w-6 h-6 text-cyan-400 mx-auto mb-2" />
              <div className="text-2xl font-bold text-white">{c.value}</div>
              <div className="text-xs text-slate-500">{c.label}</div>
            </div>
          ))}
        </div>

        {sections.map((s, i) => (
          <div key={i}>
            <h2 className="text-lg font-semibold text-white mb-2">{s.h}</h2>
            <p className="text-slate-400 leading-relaxed">{s.p}</p>
          </div>
        ))}

        <div className="flex items-start gap-3 p-5 rounded-2xl bg-amber-500/10 border border-amber-500/20">
          <AlertCircle className="w-5 h-5 text-amber-400 flex-shrink-0 mt-0.5" />
          <p className="text-sm text-slate-300">
            O SLA de 99,9% aplica-se apenas a clientes dos planos Pro e Enterprise. O plano Starter possui SLA de 99,5%.
          </p>
        </div>
      </div>
    </InnerPage>
  );
}
