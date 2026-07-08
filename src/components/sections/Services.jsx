import React, { useRef, useState } from 'react';
import { motion, AnimatePresence, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { ArrowRight, MessageSquare, Code2, Globe, Smartphone, PenTool, Cloud, Network, Workflow, X } from 'lucide-react';
import { SERVICES } from '../../data/siteData';

function ServiceCard({ service, index, onClick }) {
  const ref = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const mouseXSpring = useSpring(x);
  const mouseYSpring = useSpring(y);
  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ['15deg', '-15deg']);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ['-15deg', '15deg']);

  const handleMouseMove = (e) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    x.set(mouseX / rect.width - 0.5);
    y.set(mouseY / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      style={{ perspective: 1000 }}
      className="h-full"
    >
      <motion.button
        ref={ref}
        type="button"
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        onClick={() => onClick(service)}
        style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
        className="group relative h-full glass p-8 rounded-3xl border border-white/10 hover:border-white/20 transition-colors duration-500 flex flex-col text-left w-full"
      >
        <div className={`absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-20 bg-gradient-to-br ${service.hero.banner} blur-2xl`} />
        <div className="relative z-10">
          <div className={`w-16 h-16 rounded-3xl p-1 mb-6 bg-gradient-to-br ${service.hero.banner}`}>
            <div className="w-full h-full rounded-3xl bg-brand-black/80 flex items-center justify-center text-white text-lg font-semibold">{service.category[0]}</div>
          </div>
          <h3 className="text-2xl font-bold text-white mb-4">{service.title}</h3>
          <p className="text-gray-400 text-sm leading-relaxed mb-8">{service.description}</p>
          <div className="inline-flex items-center gap-2 text-sm font-medium text-brand-blue">
            Learn More <ArrowRight className="w-4 h-4" />
          </div>
        </div>
      </motion.button>
    </motion.div>
  );
}

function ServiceModal({ service, onClose }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 bg-black/80 backdrop-blur-xl flex items-start justify-center p-4 sm:p-8 overflow-y-auto"
    >
      <motion.div
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 50, opacity: 0 }}
        transition={{ duration: 0.35 }}
        className="relative w-full max-w-5xl bg-brand-black/95 border border-white/10 rounded-[2rem] shadow-[0_40px_120px_rgba(0,0,0,0.6)] overflow-hidden"
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute top-6 right-6 z-20 w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white hover:bg-white/10 transition"
        >
          <X className="w-5 h-5" />
        </button>

        <div className={`relative overflow-hidden px-6 pt-20 pb-12 sm:px-10 ${service.hero.banner}`}>
          <div className="absolute inset-0 bg-gradient-to-r from-black/40 via-black/10 to-black/40" />
          <div className="absolute top-10 left-10 w-44 h-44 rounded-full bg-white/10 blur-3xl" />
          <div className="absolute bottom-0 right-0 w-48 h-48 rounded-full bg-white/5 blur-3xl" />
          <div className="relative z-10">
            <p className="text-sm uppercase tracking-[0.32em] text-brand-cyan mb-4">{service.hero.subtitle}</p>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">{service.hero.title}</h2>
            <p className="text-gray-300 max-w-3xl text-lg leading-relaxed">{service.hero.summary}</p>
          </div>
        </div>

        <div className="p-6 sm:p-10 space-y-10">
          <div className="grid gap-6 lg:grid-cols-2">
            <div className="glass rounded-3xl p-6 border border-white/10">
              <h3 className="text-xl font-semibold text-white mb-4">Core Technologies</h3>
              <ul className="grid gap-3">
                {service.details.technologies.map((item) => (
                  <li key={item} className="rounded-2xl bg-white/5 p-4 text-gray-300">{item}</li>
                ))}
              </ul>
            </div>
            <div className="glass rounded-3xl p-6 border border-white/10">
              <h3 className="text-xl font-semibold text-white mb-4">Why This Service Matters</h3>
              <p className="text-gray-400 leading-relaxed">{service.details.fullDescription}</p>
            </div>
          </div>

          <div className="grid gap-6 lg:grid-cols-3">
            <div className="glass rounded-3xl p-6 border border-white/10">
              <h4 className="text-lg font-semibold text-white mb-3">Benefits</h4>
              <ul className="space-y-3 text-gray-300">
                {service.details.benefits.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span className="mt-1 inline-flex h-2.5 w-2.5 rounded-full bg-brand-blue" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="glass rounded-3xl p-6 border border-white/10">
              <h4 className="text-lg font-semibold text-white mb-3">Industries</h4>
              <div className="flex flex-wrap gap-3">
                {service.details.industries.map((item) => (
                  <span key={item} className="rounded-full bg-white/5 px-4 py-2 text-sm text-gray-300">{item}</span>
                ))}
              </div>
            </div>
            <div className="glass rounded-3xl p-6 border border-white/10">
              <h4 className="text-lg font-semibold text-white mb-3">Timeline</h4>
              <ul className="space-y-3 text-gray-300">
                {service.details.timeline.map((item) => (
                  <li key={item.phase}>
                    <p className="text-sm text-brand-blue font-semibold">{item.phase}</p>
                    <p className="text-sm leading-relaxed">{item.detail}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="space-y-6">
            <h3 className="text-2xl font-semibold text-white">Frequently Asked Questions</h3>
            <div className="grid gap-4">
              {service.details.faqs.map((faq) => (
                <div key={faq.question} className="glass rounded-3xl p-6 border border-white/10">
                  <p className="text-white font-semibold mb-2">{faq.question}</p>
                  <p className="text-gray-300 leading-relaxed">{faq.answer}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <a href="#contact" className="btn-premium w-full rounded-full bg-gradient-to-r from-brand-blue to-brand-purple text-white py-4 text-center">Contact Muhammad</a>
            <button type="button" onClick={onClose} className="w-full rounded-full border border-white/10 bg-white/5 text-white py-4 hover:bg-white/10 transition">Back to Services</button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export function Services() {
  const [activeService, setActiveService] = useState(null);

  return (
    <section id="services" className="py-32 relative bg-brand-black">
      <div className="absolute inset-x-0 -top-12 h-72 bg-brand-purple/10 blur-3xl" />
      <div className="absolute inset-x-0 bottom-0 h-72 bg-brand-blue/10 blur-3xl" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-6 border border-brand-blue/30"
          >
            <span className="text-sm text-brand-blue font-medium">Our Expertise</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-bold mb-6"
          >
            Capabilities That Drive <span className="text-gradient">Disruption</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-gray-400 text-lg"
          >
            Explore premium services delivered with refined process, cutting-edge technology, and enterprise-level quality.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
          {SERVICES.map((service, index) => (
            <ServiceCard key={service.slug} service={service} index={index} onClick={setActiveService} />
          ))}
        </div>
      </div>

      <AnimatePresence>
        {activeService && <ServiceModal service={activeService} onClose={() => setActiveService(null)} />}
      </AnimatePresence>
    </section>
  );
}
