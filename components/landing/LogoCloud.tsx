'use client';
import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const logos = [
  'IronForge', 'PulseFit', 'CrossBox Pro', 'VitalStudio',
  'PowerHouse', 'ZenPilates', 'TitanGym', 'FlowAthletics',
];

export default function LogoCloud() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-40px' });

  return (
    <section className="relative py-16 border-y border-white/5">
      <div className="max-w-7xl mx-auto px-6">
        <motion.p
          className="text-center text-xs font-medium text-slate-500 uppercase tracking-widest mb-8"
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6 }}
        >
          Mais de 4.000 academias confiam no GymOS
        </motion.p>
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-x-6 gap-y-8 items-center">
          {logos.map((logo, i) => (
            <motion.div
              key={i}
              className="flex items-center justify-center gap-2 text-slate-500 hover:text-white transition-colors duration-300"
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.08, ease: 'easeOut' }}
            >
              <div className="w-6 h-6 rounded-md bg-gradient-to-br from-slate-600 to-slate-800 flex items-center justify-center text-[10px] font-bold text-white">
                {logo[0]}
              </div>
              <span className="text-sm font-semibold tracking-tight whitespace-nowrap">{logo}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
