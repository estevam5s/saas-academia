import InnerPage from '@/components/landing/InnerPage';
import { Shield } from 'lucide-react';

export const metadata = { title: 'Termos de uso · GymOS', description: 'Termos de uso da plataforma GymOS.' };

const sections = [
  { h: '1. Aceitação dos termos', p: 'Ao acessar e utilizar a plataforma GymOS ("Serviço"), você concorda com os termos e condições aqui descritos. Se não concordar, não utilize o Serviço.' },
  { h: '2. Definições', p: '"Usuário" refere-se a qualquer pessoa que acesse o Serviço. "Cliente" refere-se ao Usuário que possui uma conta ativa. "Conteúdo" inclui dados, informações e materiais fornecidos pelo Cliente.' },
  { h: '3. Cadastro e conta', p: 'Para utilizar os recursos pagos, é necessário criar uma conta. Você concorda em fornecer informações verdadeiras e manter a segurança de suas credenciais. É responsável por todas as atividades realizadas com sua conta.' },
  { h: '4. Uso permitido', p: 'O Serviço destina-se à gestão de academias, estúdios fitness e estabelecimentos correlatos. É proibido utilizar a plataforma para atividades ilegais, fraudulentas ou que violem direitos de terceiros.' },
  { h: '5. Pagamentos e cobranças', p: 'Os planos pagos são cobrados mensalmente ou anualmente, conforme escolha do Cliente. O não pagamento pode resultar na suspensão do acesso. Reembolsos seguem nossa política específica.' },
  { h: '6. Propriedade intelectual', p: 'Todo o código, design, marcas e conteúdos do GymOS são de propriedade da GymOS Tecnologia Ltda. O Cliente mantém a propriedade dos dados que inserir na plataforma.' },
  { h: '7. Privacidade e dados', p: 'O tratamento de dados pessoais segue nossa Política de Privacidade e a LGPD. Os dados do Cliente não são vendidos a terceiros.' },
  { h: '8. Suspensão e rescisão', p: 'Reservamo-nos o direito de suspender ou encerrar contas que violem estes Termos. O Cliente pode cancelar a qualquer momento, sem prejuízo de obrigações já vencidas.' },
  { h: '9. Limitação de responsabilidade', p: 'O Serviço é fornecido "como está". Não garantemos ausência de interrupções ou erros. Nossa responsabilidade está limitada ao valor pago nos últimos 12 meses.' },
  { h: '10. Alterações', p: 'Estes Termos podem ser atualizados periodicamente. Notificaremos os Clientes sobre mudanças materiais. O uso continuado após a atualização implica aceitação.' },
  { h: '11. Lei aplicável', p: 'Estes Termos são regidos pela legislação brasileira. Fica eleito o foro da Comarca de São Paulo/SP para dirimir eventuais controvérsias.' },
];

export default function TermosPage() {
  return (
    <InnerPage
      eyebrow="Legal"
      title={<>Termos de <span className="gradient-text">uso</span></>}
      subtitle="Última atualização: 1º de outubro de 2025."
    >
      <div className="max-w-3xl space-y-8">
        <div className="flex items-center gap-3 p-5 rounded-2xl glass-light">
          <Shield className="w-6 h-6 text-cyan-400" />
          <p className="text-sm text-slate-400">
            Estes termos regulam o uso da plataforma GymOS. Leia com atenção.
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
