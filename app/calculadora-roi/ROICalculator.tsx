'use client';
import { useState } from 'react';
import { TrendingUp, DollarSign, Users, Clock } from 'lucide-react';

export default function ROICalculator() {
  const [alunos, setAlunos] = useState(300);
  const [mensalidade, setMensalidade] = useState(180);
  const [inadimplencia, setInadimplencia] = useState(11);
  const [horasAdmin, setHorasAdmin] = useState(14);

  const receitaMensal = alunos * mensalidade;
  const perdaInadimplencia = (receitaMensal * inadimplencia) / 100;
  const recuperacaoInadimplencia = perdaInadimplencia * 0.7;
  const valorHora = 80;
  const economiaTempo = horasAdmin * valorHora * 4;
  const retencaoExtra = receitaMensal * 0.05;
  const roiMensal = recuperacaoInadimplencia + economiaTempo + retencaoExtra;
  const custoGymOS = 497;
  const roiLiquido = roiMensal - custoGymOS;
  const roiPercentual = (roiLiquido / custoGymOS) * 100;

  const inputs = [
    { label: 'Número de alunos', value: alunos, set: setAlunos, min: 50, max: 5000, step: 10, suffix: ' alunos' },
    { label: 'Mensalidade média', value: mensalidade, set: setMensalidade, min: 80, max: 500, step: 10, prefix: 'R$ ' },
    { label: 'Inadimplência atual', value: inadimplencia, set: setInadimplencia, min: 0, max: 40, step: 1, suffix: '%' },
    { label: 'Horas/semana em tarefas administrativas', value: horasAdmin, set: setHorasAdmin, min: 2, max: 40, step: 1, suffix: 'h' },
  ];

  const results = [
    { icon: DollarSign, label: 'Receita recuperada (inadimplência)', value: recuperacaoInadimplencia, color: 'emerald' as const },
    { icon: Clock, label: 'Economia de tempo (R$/mês)', value: economiaTempo, color: 'cyan' as const },
    { icon: Users, label: 'Receita de retenção extra', value: retencaoExtra, color: 'blue' as const },
    { icon: TrendingUp, label: 'ROI líquido mensal', value: roiLiquido, color: 'amber' as const, highlight: true },
  ];

  return (
    <div className="grid lg:grid-cols-2 gap-8">
      {/* Inputs */}
      <div className="space-y-6 p-8 rounded-3xl glass-light">
        {inputs.map((inp, i) => (
          <div key={i}>
            <div className="flex items-center justify-between mb-2">
              <label className="text-sm font-medium text-slate-300">{inp.label}</label>
              <span className="text-sm font-bold text-white">
                {inp.prefix || ''}{inp.value}{inp.suffix || ''}
              </span>
            </div>
            <input
              type="range"
              min={inp.min}
              max={inp.max}
              step={inp.step}
              value={inp.value}
              onChange={(e) => inp.set(Number(e.target.value))}
              className="w-full h-2 rounded-full appearance-none bg-bg-base cursor-pointer accent-cyan-400"
            />
          </div>
        ))}
      </div>

      {/* Results */}
      <div className="space-y-4">
        {results.map((r, i) => (
          <div
            key={i}
            className={`p-5 rounded-2xl transition-all duration-300 ${
              r.highlight
                ? 'glass border border-cyan-500/30 glow-blue'
                : 'glass-light hover:bg-white/8'
            }`}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-xl bg-${r.color}-500/15 border border-${r.color}-500/20 flex items-center justify-center`}>
                  <r.icon className={`w-5 h-5 text-${r.color}-400`} />
                </div>
                <span className="text-sm text-slate-300">{r.label}</span>
              </div>
              <span className={`text-lg font-bold ${r.highlight ? 'gradient-text-green' : 'text-white'}`}>
                R$ {Math.round(r.value).toLocaleString('pt-BR')}
              </span>
            </div>
          </div>
        ))}

        <div className="p-6 rounded-2xl bg-gradient-to-br from-blue-500/10 to-cyan-500/10 border border-cyan-500/20 text-center">
          <div className="text-xs text-slate-400 mb-1">Retorno sobre o investimento</div>
          <div className="text-4xl font-extrabold gradient-text-green">{roiPercentual.toFixed(0)}%</div>
          <div className="text-xs text-slate-500 mt-1">ao mês, após o custo do GymOS</div>
        </div>
      </div>
    </div>
  );
}
