'use client';
import { useState } from 'react';
import { Send, CheckCircle2 } from 'lucide-react';

export default function ContatoForm() {
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <div className="p-8 rounded-3xl glass-light">
      {sent ? (
        <div className="flex flex-col items-center justify-center h-full text-center py-12">
          <div className="w-16 h-16 rounded-full bg-emerald-500/20 flex items-center justify-center mb-4">
            <CheckCircle2 className="w-8 h-8 text-emerald-400" />
          </div>
          <h3 className="text-xl font-bold text-white mb-2">Mensagem enviada!</h3>
          <p className="text-slate-400">Nosso time entrará em contato em até 24 horas.</p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-slate-400 mb-1.5">Nome</label>
              <input
                type="text"
                required
                placeholder="Seu nome"
                className="w-full h-11 px-4 rounded-xl bg-bg-base/60 border border-white/10 text-white placeholder:text-slate-600 focus:border-cyan-500/50 focus:outline-none transition-colors"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-400 mb-1.5">Empresa</label>
              <input
                type="text"
                placeholder="Nome da academia"
                className="w-full h-11 px-4 rounded-xl bg-bg-base/60 border border-white/10 text-white placeholder:text-slate-600 focus:border-cyan-500/50 focus:outline-none transition-colors"
              />
            </div>
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-400 mb-1.5">Email</label>
            <input
              type="email"
              required
              placeholder="voce@email.com"
              className="w-full h-11 px-4 rounded-xl bg-bg-base/60 border border-white/10 text-white placeholder:text-slate-600 focus:border-cyan-500/50 focus:outline-none transition-colors"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-400 mb-1.5">Assunto</label>
            <select
              className="w-full h-11 px-4 rounded-xl bg-bg-base/60 border border-white/10 text-white focus:border-cyan-500/50 focus:outline-none transition-colors"
            >
              <option>Vendas</option>
              <option>Suporte</option>
              <option>Parceria</option>
              <option>Imprensa</option>
              <option>Outro</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-400 mb-1.5">Mensagem</label>
            <textarea
              required
              rows={4}
              placeholder="Como podemos ajudar?"
              className="w-full px-4 py-3 rounded-xl bg-bg-base/60 border border-white/10 text-white placeholder:text-slate-600 focus:border-cyan-500/50 focus:outline-none transition-colors resize-none"
            />
          </div>
          <button
            type="submit"
            className="group w-full h-12 rounded-xl bg-gradient-to-r from-blue-500 to-cyan-400 text-white font-semibold flex items-center justify-center gap-2 hover:shadow-lg hover:shadow-blue-500/40 hover:-translate-y-0.5 transition-all duration-300"
          >
            Enviar mensagem
            <Send className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </form>
      )}
    </div>
  );
}
