import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, ShieldCheck, Globe2, Layers, Rocket } from 'lucide-react';

const COMPANIES = [
  { name: 'Lumina Labs', icon: Sparkles, color: 'text-brand-blue' },
  { name: 'Nova Finance', icon: ShieldCheck, color: 'text-brand-purple' },
  { name: 'Atlas Systems', icon: Globe2, color: 'text-cyan-400' },
  { name: 'Helix Health', icon: Layers, color: 'text-emerald-400' },
  { name: 'AeroGrid', icon: Rocket, color: 'text-violet-400' },
];

export function TrustedBy() {
  return (
    <section className="py-12 border-y border-white/5 bg-brand-black/50 relative z-20">
      <div className="container mx-auto px-6">
        <p className="text-center text-sm font-semibold text-gray-500 uppercase tracking-widest mb-8">
          Trusted by ambitious businesses across AI, finance, healthcare, and logistics
        </p>
        
        <div className="flex flex-wrap justify-center items-center gap-10 md:gap-16">
          {COMPANIES.map((company, index) => {
            const Icon = company.icon;
            return (
              <motion.div
                key={company.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="flex items-center gap-3 group"
              >
                <div className="w-10 h-10 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 group-hover:text-white transition-colors duration-300">
                  <Icon className={`w-5 h-5 ${company.color}`} />
                </div>
                <span className="text-lg font-semibold text-gray-300 group-hover:text-white transition-colors duration-300">
                  {company.name}
                </span>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
