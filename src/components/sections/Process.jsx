import React from 'react';
import { motion } from 'framer-motion';
import { Search, Map, PenTool, Code2, TestTube2, Rocket, HeartHandshake } from 'lucide-react';

const STEPS = [
  { icon: Search, title: 'Discovery', desc: 'Deep dive into your business needs, goals, and technical requirements.' },
  { icon: Map, title: 'Planning', desc: 'Architectural design, technology selection, and roadmap creation.' },
  { icon: PenTool, title: 'Design', desc: 'Premium UI/UX prototyping and user flow optimization.' },
  { icon: Code2, title: 'Development', desc: 'Agile sprints building robust, scalable, and secure code.' },
  { icon: TestTube2, title: 'Testing', desc: 'Rigorous QA, automated testing, and security audits.' },
  { icon: Rocket, title: 'Deployment', desc: 'Seamless CI/CD deployment to high-availability cloud infrastructure.' },
  { icon: HeartHandshake, title: 'Support', desc: 'Ongoing maintenance, performance monitoring, and iterative upgrades.' }
];

export function Process() {
  return (
    <section id="process" className="py-32 relative bg-brand-black/80 border-y border-white/5 overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        
        <div className="text-center max-w-3xl mx-auto mb-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-6 border border-brand-blue/30"
          >
            <span className="text-sm text-brand-blue font-medium">How We Work</span>
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-bold mb-6"
          >
            Our Development <span className="text-gradient">Process</span>
          </motion.h2>
        </div>

        <div className="relative max-w-6xl mx-auto">
          {/* Connecting Line */}
          <div className="absolute top-1/2 left-0 right-0 h-1 bg-white/5 -translate-y-1/2 hidden lg:block" />
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-7 gap-8 lg:gap-4 relative">
            {STEPS.map((step, index) => {
              const Icon = step.icon;
              return (
                <motion.div
                  key={step.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="relative flex flex-col items-center group"
                >
                  {/* Animated Connecting Line Overlay (Active State) */}
                  {index < STEPS.length - 1 && (
                    <motion.div 
                      className="absolute top-1/2 left-[50%] right-[-50%] h-1 bg-gradient-to-r from-brand-blue to-brand-purple -translate-y-1/2 hidden lg:block origin-left z-0"
                      initial={{ scaleX: 0 }}
                      whileInView={{ scaleX: 1 }}
                      viewport={{ once: true, margin: "-100px" }}
                      transition={{ duration: 1, delay: 0.5 + (index * 0.2) }}
                    />
                  )}

                  <div className="w-16 h-16 rounded-2xl glass border border-white/20 flex items-center justify-center mb-6 relative z-10 group-hover:border-brand-blue/50 group-hover:shadow-[0_0_20px_rgba(0,246,255,0.3)] transition-all duration-300 bg-brand-black">
                    <Icon className="w-8 h-8 text-white group-hover:text-brand-blue transition-colors" />
                  </div>
                  
                  <div className="text-center lg:mt-4">
                    <h4 className="text-xl font-bold text-white mb-2">{step.title}</h4>
                    <p className="text-sm text-gray-400 leading-relaxed max-w-[200px] mx-auto lg:mx-0">
                      {step.desc}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}
