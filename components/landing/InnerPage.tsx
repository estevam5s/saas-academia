'use client';
import { motion } from 'framer-motion';
import { ReactNode } from 'react';
import Navbar from '@/components/landing/Navbar';
import Footer from '@/components/landing/Footer';
import AnimatedBackground from '@/components/landing/AnimatedBackground';

interface InnerPageProps {
  eyebrow?: string;
  title: ReactNode;
  subtitle?: string;
  children: ReactNode;
}

export default function InnerPage({ eyebrow, title, subtitle, children }: InnerPageProps) {
  return (
    <>
      <AnimatedBackground />
      <Navbar />
      <main className="relative pt-32 pb-20">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            className="max-w-3xl mb-16"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
          >
            {eyebrow && (
              <span className="text-xs font-semibold text-accent-cyan uppercase tracking-widest">
                {eyebrow}
              </span>
            )}
            <h1 className="mt-4 text-4xl md:text-6xl font-extrabold tracking-tight text-white leading-[1.1]">
              {title}
            </h1>
            {subtitle && (
              <p className="mt-6 text-lg text-slate-400 leading-relaxed max-w-2xl">
                {subtitle}
              </p>
            )}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2, ease: 'easeOut' }}
          >
            {children}
          </motion.div>
        </div>
      </main>
      <Footer />
    </>
  );
}
