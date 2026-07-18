'use client';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Sparkles, Building2, Zap, ArrowRight } from 'lucide-react';

const plans = [
  {
    name: 'Starter',
    icon: Zap,
    desc: 'Para academias começando a organizar a operação.',
    monthly: 147,
    annual: 127,
    color: 'blue' as const,
    features: [
      'Até 200 alunos',
      'Gestão de alunos e matrículas',
      'Cobrança via PIX e boleto',
      'Check-in QR Code',
      'Agenda de aulas',
      '1 unidade',
      'Suporte por email',
    ],
  },
  {
    name: 'Pro',
    icon: Sparkles,
    desc: 'Para academias que querem escalar com IA.',
    monthly: 297,
    annual: 247,
    color: 'cyan' as const,
    popular: true,
    features: [
      'Até 1.000 alunos',
      'Tudo do Starter +',
      'IA para treinos e evasão',
      'Cobrança via cartão',
      'App do aluno white label',
      'Avaliação física completa',
      'CRM e mensagens',
      'Suporte prioritário',
    ],
  },
  {
    name: 'Enterprise',
    icon: Building2,
    desc: 'Para redes e franquias multiunidade.',
    monthly: null,
    annual: null,
    color: 'emerald' as const,
    features: [
      'Alunos ilimitados',
      'Tudo do Pro +',
      'Multiempresa e multiunidade',
      'White label total + domínio',
      'API e webhooks completos',
      'SSO e permissões avançadas',
      'SLA 99,9% garantido',
      'Gerente de conta dedicado',
    ],
  },
];

export default function PricingPlans() {
  const [annual, setAnnual] = useState(true);

  return (
    <>
      <div className="flex items-center justify-center gap-3 mb-12">
        <span className={`text-sm font-medium ${!annual ? 'text-white' : 'text-slate-500'}`}>Mensal</span>
        <button
          onClick={() => setAnnual(!annual)}
          className="relative w-14 h-7 rounded-full bg-bg-elevated border border-white/10 transition-colors"
          aria-label="Alternar cobrança"
        >
          <motion.div
            className="absolute top-0.5 w-6 h-6 rounded-full bg-gradient-to-br from-blue-500 to-cyan-400"
            animate={{ left: annual ? '30px' : '2px' }}
            transition={{ type: 'spring', stiffness: 500, damping: 30 }}
          />
        </button>
        <span className={`text-sm font-medium ${annual ? 'text-white' : 'text-slate-500'}`}>
          Anual <span className="text-xs text-emerald-400">-15%</span>
        </span>
      </div>

      <div className="grid lg:grid-cols-3 gap-5 items-start">
        {plans.map((p, i) => (
          <motion.div
            key={i}
            className={`group relative p-8 rounded-3xl transition-all duration-300 ${
              p.popular
                ? 'glass border-2 border-cyan-500/40 hover:border-cyan-400/60 hover:-translate-y-2'
                : 'glass-light hover:bg-white/8 hover:-translate-y-2'
            }`}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: i * 0.1, ease: 'easeOut' }}
            whileHover={{ scale: 1.02 }}
          >
            {p.popular && (
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-gradient-to-r from-blue-500 to-cyan-400 text-xs font-bold text-white shadow-lg shadow-blue-500/40">
                Mais popular
              </div>
            )}

            <div className="flex items-center gap-3 mb-4">
              <div className={`w-11 h-11 rounded-xl bg-${p.color}-500/15 border border-${p.color}-500/20 flex items-center justify-center group-hover:scale-110 transition-transform`}>
                <p.icon className={`w-5 h-5 text-${p.color}-400`} />
              </div>
              <div>
                <h3 className="text-lg font-bold text-white">{p.name}</h3>
              </div>
            </div>

            <p className="text-sm text-slate-400 mb-6 min-h-[40px]">{p.desc}</p>

            <div className="mb-6">
              {p.monthly !== null ? (
                <>
                  <div className="flex items-baseline gap-1">
                    <span className="text-4xl font-extrabold text-white">
                      R$ {annual ? p.annual : p.monthly}
                    </span>
                    <span className="text-sm text-slate-500">/mês</span>
                  </div>
                  {annual && (
                    <div className="text-xs text-emerald-400 mt-1">
                      Economia de R$ {(p.monthly - p.annual) * 12}/ano
                    </div>
                  )}
                </>
              ) : (
                <div className="text-3xl font-extrabold gradient-text">Sob consulta</div>
              )}
            </div>

            <a
              href={p.monthly !== null ? '#' : '/contato'}
              className={`group/btn block w-full h-12 rounded-xl font-semibold text-sm text-center leading-[3rem] transition-all duration-300 ${
                p.popular
                  ? 'bg-gradient-to-r from-blue-500 to-cyan-400 text-white hover:shadow-lg hover:shadow-blue-500/40'
                  : 'glass-light text-white hover:bg-white/10'
              }`}
            >
              <span className="inline-flex items-center gap-1.5">
                {p.monthly !== null ? 'Começar grátis' : 'Falar com vendas'}
                <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
              </span>
            </a>

            <ul className="mt-6 space-y-3">
              {p.features.map((f, j) => (
                <li key={j} className="flex items-start gap-2.5 text-sm text-slate-300">
                  <div className={`mt-0.5 w-4 h-4 rounded-md bg-${p.color}-500/15 border border-${p.color}-500/30 flex items-center justify-center flex-shrink-0`}>
                    <Check className={`w-2.5 h-2.5 text-${p.color}-400`} strokeWidth={3} />
                  </div>
                  {f}
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </>
  );
}
