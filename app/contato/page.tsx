import InnerPage from '@/components/landing/InnerPage';
import ContatoForm from './ContatoForm';
import { Mail, Phone, MapPin, MessageSquare } from 'lucide-react';

export const metadata = { title: 'Contato · GymOS', description: 'Fale com o time do GymOS.' };

export default function ContatoPage() {
  return (
    <InnerPage
      eyebrow="Contato"
      title={<>Vamos <span className="gradient-text">conversar</span></>}
      subtitle="Seja para vendas, suporte, parceria ou imprensa — nosso time responde em até 24 horas."
    >
      <div className="grid lg:grid-cols-2 gap-8">
        <ContatoForm />

        <div className="space-y-4">
          {[
            { icon: Mail, title: 'Email', value: 'contato@gymos.com.br', desc: 'Resposta em até 24h' },
            { icon: Phone, title: 'Telefone', value: '+55 11 4000-0000', desc: 'Seg a Sex, 9h às 18h' },
            { icon: MessageSquare, title: 'WhatsApp', value: '+55 11 99999-0000', desc: 'Atendimento comercial' },
            { icon: MapPin, title: 'Endereço', value: 'São Paulo, Brasil', desc: 'Av. Paulista, 1000' },
          ].map((c, i) => (
            <div key={i} className="p-5 rounded-2xl glass-light hover:bg-white/8 hover:-translate-y-0.5 transition-all duration-300">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-blue-500/15 border border-blue-500/20 flex items-center justify-center">
                  <c.icon className="w-5 h-5 text-cyan-400" />
                </div>
                <div>
                  <div className="text-xs text-slate-500">{c.title}</div>
                  <div className="text-sm font-semibold text-white">{c.value}</div>
                  <div className="text-xs text-slate-500">{c.desc}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </InnerPage>
  );
}
