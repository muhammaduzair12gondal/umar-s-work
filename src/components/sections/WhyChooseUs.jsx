import React from 'react';
import { motion } from 'framer-motion';
import { Users, Zap, ShieldCheck, Maximize, Clock, Code } from 'lucide-react';

const TIMELINE_ITEMS = [
  {
    icon: Users,
    title: 'Expert Team',
    description: 'Our engineers are vetted top 1% talent from leading tech companies, bringing unparalleled expertise to your project.',
    year: '01'
  },
  {
    icon: Zap,
    title: 'Fast Delivery',
    description: 'Agile methodologies and automated pipelines ensure we ship high-quality software faster than traditional agencies.',
    year: '02'
  },
  {
    icon: ShieldCheck,
    title: 'Enterprise Security',
    description: 'Bank-grade encryption, SOC2 compliance, and rigorous penetration testing come standard with all our solutions.',
    year: '03'
  },
  {
    icon: Maximize,
    title: 'Scalable Solutions',
    description: 'Cloud-native architectures designed to seamlessly scale from 100 to 100,000,000 concurrent users without breaking a sweat.',
    year: '04'
  },
  {
    icon: Clock,
    title: '24/7 Support',
    description: 'Dedicated account managers and technical support teams available around the clock to ensure your operations never halt.',
    year: '05'
  },
  {
    icon: Code,
    title: 'Modern Technologies',
    description: 'We leverage the bleeding edge of the tech stack—from React and Rust to advanced LLMs and specialized AI models.',
    year: '06'
  }
];

export function WhyChooseUs() {
  return (
    <section className="py-32 relative overflow-hidden bg-brand-black/80 border-y border-white/5">
      {/* Background gradient line */}
      <div className="absolute left-1/2 top-0 bottom-0 w-[1px] bg-gradient-to-b from-transparent via-brand-purple/30 to-transparent hidden lg:block" />

      <div className="container mx-auto px-6 relative z-10">
        
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold mb-6"
          >
            Why Choose <span className="text-gradient">Nexus.AI</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-gray-400 text-lg"
          >
            We don't just build software; we build competitive advantages. Here is why the world's most ambitious companies partner with us.
          </motion.p>
        </div>

        <div className="max-w-5xl mx-auto relative">
          {TIMELINE_ITEMS.map((item, index) => {
            const isEven = index % 2 === 0;
            const Icon = item.icon;
            
            return (
              <motion.div 
                key={item.title}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className={`relative flex flex-col lg:flex-row items-center gap-8 mb-16 lg:mb-24 ${isEven ? 'lg:flex-row-reverse' : ''}`}
              >
                {/* Center Node for Desktop */}
                <div className="hidden lg:flex absolute left-1/2 -translate-x-1/2 w-12 h-12 rounded-full glass border border-brand-purple/50 items-center justify-center z-10 shadow-[0_0_20px_rgba(157,78,221,0.3)]">
                  <span className="text-sm font-bold text-white">{item.year}</span>
                </div>

                {/* Content Side */}
                <div className={`flex-1 w-full ${isEven ? 'lg:text-left' : 'lg:text-right'}`}>
                  <div className={`glass p-8 rounded-3xl border border-white/5 hover:border-white/20 transition-all group relative overflow-hidden ${isEven ? 'lg:mr-12' : 'lg:ml-12'}`}>
                    <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-brand-purple to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                    
                    <div className={`w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center mb-6 border border-white/10 ${isEven ? 'mr-auto' : 'ml-auto'}`}>
                      <Icon className="w-7 h-7 text-brand-purple" />
                    </div>
                    
                    <h3 className="text-2xl font-bold text-white mb-4 flex items-center gap-4 justify-between lg:justify-start">
                      {item.title}
                      <span className="lg:hidden text-brand-purple font-mono text-sm">{item.year}</span>
                    </h3>
                    <p className="text-gray-400 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>

                {/* Empty Side for Desktop alignment */}
                <div className="hidden lg:block flex-1" />
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
