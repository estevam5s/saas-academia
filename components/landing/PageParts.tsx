'use client';
import { motion } from 'framer-motion';
import { ReactNode } from 'react';

interface FeatureCardProps {
  icon: ReactNode;
  title: string;
  desc: string;
  color?: 'blue' | 'cyan' | 'emerald' | 'amber';
  delay?: number;
}

const colorMap = {
  blue: 'bg-blue-500/15 border-blue-500/20 text-blue-400',
  cyan: 'bg-cyan-500/15 border-cyan-500/20 text-cyan-400',
  emerald: 'bg-emerald-500/15 border-emerald-500/20 text-emerald-400',
  amber: 'bg-amber-500/15 border-amber-500/20 text-amber-400',
};

export function FeatureCard({ icon, title, desc, color = 'cyan', delay = 0 }: FeatureCardProps) {
  return (
    <motion.div
      className="group relative p-6 rounded-2xl glass-light hover:bg-white/8 hover:-translate-y-1 transition-all duration-300 overflow-hidden"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.6, delay, ease: 'easeOut' }}
    >
      <div className="absolute -top-12 -right-12 w-32 h-32 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-2xl"
        style={{ background: `radial-gradient(circle, ${color === 'blue' ? 'rgba(59,130,246,0.12)' : color === 'emerald' ? 'rgba(16,185,129,0.12)' : color === 'cyan' ? 'rgba(6,182,212,0.12)' : 'rgba(245,158,11,0.12)'}, transparent)` }}
      />
      <div className="relative">
        <div className={`w-11 h-11 rounded-xl border flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300 ${colorMap[color]}`}>
          {icon}
        </div>
        <h3 className="text-base font-semibold text-white mb-1.5">{title}</h3>
        <p className="text-sm text-slate-400 leading-relaxed">{desc}</p>
      </div>
    </motion.div>
  );
}

interface SectionHeadingProps {
  eyebrow?: string;
  title: ReactNode;
  subtitle?: string;
  center?: boolean;
}

export function SectionHeading({ eyebrow, title, subtitle, center }: SectionHeadingProps) {
  return (
    <motion.div
      className={center ? 'text-center max-w-3xl mx-auto mb-16' : 'max-w-3xl mb-16'}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.7, ease: 'easeOut' }}
    >
      {eyebrow && (
        <span className="text-xs font-semibold text-accent-cyan uppercase tracking-widest">
          {eyebrow}
        </span>
      )}
      <h2 className="mt-4 text-3xl md:text-5xl font-bold tracking-tight text-white leading-tight">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-5 text-lg text-slate-400 leading-relaxed">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}

interface CTABannerProps {
  title: string;
  desc: string;
  primaryLabel?: string;
  primaryHref?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
}

export function CTABanner({
  title,
  desc,
  primaryLabel = 'Começar teste grátis',
  primaryHref = '/precos',
  secondaryLabel = 'Agendar demonstração',
  secondaryHref = '/contato',
}: CTABannerProps) {
  return (
    <motion.div
      className="relative rounded-[2rem] overflow-hidden p-10 md:p-16 text-center"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.8, ease: 'easeOut' }}
    >
      <div className="absolute inset-0 bg-gradient-to-br from-bg-surface via-bg-elevated to-bg-surface" />
      <div className="absolute inset-0 grid-pattern opacity-30" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-blue-500/15 blur-[100px] pointer-events-none" />

      <div className="relative">
        <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight text-white leading-[1.1]">
          {title}
        </h2>
        <p className="mt-5 text-lg text-slate-400 max-w-xl mx-auto">{desc}</p>
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href={primaryHref}
            className="group w-full sm:w-auto px-8 py-4 rounded-2xl bg-gradient-to-r from-blue-500 to-cyan-400 text-white font-semibold text-base shadow-xl shadow-blue-500/30 hover:shadow-2xl hover:shadow-blue-500/50 hover:-translate-y-0.5 transition-all duration-300"
          >
            {primaryLabel}
          </a>
          <a
            href={secondaryHref}
            className="w-full sm:w-auto px-8 py-4 rounded-2xl glass-light text-white font-semibold text-base hover:bg-white/10 hover:-translate-y-0.5 transition-all duration-300"
          >
            {secondaryLabel}
          </a>
        </div>
      </div>
    </motion.div>
  );
}
