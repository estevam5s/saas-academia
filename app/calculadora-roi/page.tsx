import InnerPage from '@/components/landing/InnerPage';
import ROICalculator from './ROICalculator';

export const metadata = { title: 'Calculadora de ROI · GymOS', description: 'Calcule o retorno de usar o GymOS na sua academia.' };

export default function CalculadoraROIPage() {
  return (
    <InnerPage
      eyebrow="Calculadora de ROI"
      title={<>Quanto sua academia <span className="gradient-text">ganha com o GymOS</span></>}
      subtitle="Ajuste os valores para ver o impacto financeiro real de automatizar sua academia."
    >
      <ROICalculator />
    </InnerPage>
  );
}
