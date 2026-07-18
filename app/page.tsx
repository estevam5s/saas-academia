import AnimatedBackground from '@/components/landing/AnimatedBackground';
import Navbar from '@/components/landing/Navbar';
import Hero from '@/components/landing/Hero';
import LogoCloud from '@/components/landing/LogoCloud';
import Problem from '@/components/landing/Problem';
import Solution from '@/components/landing/Solution';
import Dashboard from '@/components/landing/Dashboard';
import Features from '@/components/landing/Features';
import AISection from '@/components/landing/AISection';
import FinancialSection from '@/components/landing/FinancialSection';
import AppPreview from '@/components/landing/AppPreview';
import Timeline from '@/components/landing/Timeline';
import Comparison from '@/components/landing/Comparison';
import Statistics from '@/components/landing/Statistics';
import Testimonials from '@/components/landing/Testimonials';
import FAQ from '@/components/landing/FAQ';
import CTA from '@/components/landing/CTA';
import Footer from '@/components/landing/Footer';

export const metadata = {
  metadataBase: new URL('https://gymos.com.br'),
  title: 'GymOS · Gestão Inteligente para Academias',
  description: 'Plataforma completa de gestão para academias, estúdios fitness e boxes de CrossFit. Alunos, financeiro, treinos, check-ins e IA em um só lugar.',
  keywords: ['gestão de academias', 'software para academias', 'gestão fitness', 'CRM academia', 'check-in QR', 'IA treinos'],
  authors: [{ name: 'GymOS' }],
  alternates: { canonical: 'https://gymos.com.br/' },
  openGraph: {
    title: 'GymOS · Gestão Inteligente para Academias',
    description: 'A plataforma que transforma sua academia em uma máquina de crescimento.',
    url: 'https://gymos.com.br/',
    siteName: 'GymOS',
    locale: 'pt_BR',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'GymOS · Gestão Inteligente para Academias',
    description: 'A plataforma que transforma sua academia em uma máquina de crescimento.',
  },
  robots: { index: true, follow: true },
};

export default function Home() {
  return (
    <>
      <AnimatedBackground />
      <Navbar />
      <main className="relative">
        <Hero />
        <LogoCloud />
        <Problem />
        <Solution />
        <Dashboard />
        <Features />
        <AISection />
        <FinancialSection />
        <AppPreview />
        <Timeline />
        <Comparison />
        <Statistics />
        <Testimonials />
        <FAQ />
        <CTA />
      </main>
      <Footer />
    </>
  );
}
