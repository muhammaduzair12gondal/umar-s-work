import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Check, Zap, X } from 'lucide-react';
import { PLANS } from '../../data/siteData';

function PlanCard({ plan, onOpen }) {
  return (
    <motion.button
      type="button"
      onClick={() => onOpen(plan)}
      whileHover={{ y: -6 }}
      className={`relative glass rounded-3xl p-8 border w-full text-left transition-all duration-300 ${
        plan.slug === 'professional' ? 'border-brand-blue/50 shadow-[0_0_30px_rgba(0,246,255,0.15)]' : 'border-white/10 hover:border-white/20'
      }`}
    >
      {plan.slug === 'professional' && (
        <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-gradient-to-r from-brand-blue to-brand-purple text-white text-xs font-bold uppercase tracking-wider py-1 px-4 rounded-full shadow-lg">
          <Zap className="w-3 h-3 inline-block mr-1" /> Most Popular
        </div>
      )}
      <h3 className="text-2xl font-bold text-white mb-3">{plan.title}</h3>
      <p className="text-gray-400 text-sm mb-6">{plan.description}</p>
      <div className="mb-8 flex items-end gap-2">
        <span className="text-4xl font-bold text-white">{plan.price}</span>
        {plan.price !== 'Custom' && <span className="text-gray-500 text-sm">/ starting</span>}
      </div>
      <ul className="space-y-3 text-gray-300 mb-8">
        {plan.features.map((feature) => (
          <li key={feature} className="flex items-start gap-3">
            <span className="mt-1 inline-flex h-2.5 w-2.5 rounded-full bg-brand-blue" />
            <span>{feature}</span>
          </li>
        ))}
      </ul>
      <div className="inline-flex items-center gap-2 text-sm font-semibold text-brand-blue">
        View Plan Details <ArrowRight className="w-4 h-4" />
      </div>
    </motion.button>
  );
}

function PlanModal({ plan, onClose }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 bg-black/85 backdrop-blur-xl flex items-start justify-center p-4 sm:p-8 overflow-y-auto"
    >
      <motion.div
        initial={{ y: 40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 40, opacity: 0 }}
        transition={{ duration: 0.35 }}
        className="relative w-full max-w-5xl bg-brand-black/95 rounded-[2rem] border border-white/10 overflow-hidden shadow-[0_40px_120px_rgba(0,0,0,0.7)]"
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute top-6 right-6 z-20 w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white hover:bg-white/10 transition"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="relative overflow-hidden bg-gradient-to-br from-brand-blue via-brand-purple to-slate-900 px-6 pt-20 pb-12 sm:px-10">
          <div className="absolute inset-0 bg-black/30" />
          <div className="relative z-10">
            <p className="text-sm uppercase tracking-[0.24em] text-brand-cyan mb-4">{plan.title} Package</p>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">{plan.title}</h2>
            <p className="text-gray-200 text-lg max-w-3xl leading-relaxed">{plan.description}</p>
          </div>
        </div>

        <div className="p-6 sm:p-10 space-y-10">
          <div className="grid gap-6 lg:grid-cols-3">
            <div className="glass rounded-3xl p-6 border border-white/10">
              <p className="text-sm uppercase tracking-[0.16em] text-brand-purple mb-3">Investment</p>
              <p className="text-4xl font-bold text-white">{plan.price}</p>
            </div>
            <div className="glass rounded-3xl p-6 border border-white/10">
              <p className="text-sm uppercase tracking-[0.16em] text-brand-purple mb-3">Delivery</p>
              <p className="text-white">{plan.timeline}</p>
            </div>
            <div className="glass rounded-3xl p-6 border border-white/10">
              <p className="text-sm uppercase tracking-[0.16em] text-brand-purple mb-3">Support</p>
              <p className="text-white">{plan.support}</p>
            </div>
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            <div className="glass rounded-3xl p-6 border border-white/10">
              <h4 className="text-lg font-semibold text-white mb-4">Technology Stack</h4>
              <p className="text-gray-300 leading-relaxed">{plan.technology}</p>
            </div>
            <div className="glass rounded-3xl p-6 border border-white/10">
              <h4 className="text-lg font-semibold text-white mb-4">Maintenance</h4>
              <p className="text-gray-300 leading-relaxed">{plan.maintenance}</p>
            </div>
          </div>

          <div className="glass rounded-3xl p-6 border border-white/10">
            <h4 className="text-lg font-semibold text-white mb-4">What’s Included</h4>
            <div className="grid gap-3">
              {plan.features.map((feature) => (
                <div key={feature} className="flex items-start gap-3 text-gray-300">
                  <span className="mt-1 inline-flex h-2.5 w-2.5 rounded-full bg-brand-blue" />
                  <span>{feature}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            <h4 className="text-2xl font-semibold text-white">Frequently Asked Questions</h4>
            <div className="grid gap-4">
              {plan.faqs.map((faq) => (
                <div key={faq.question} className="glass rounded-3xl p-6 border border-white/10">
                  <p className="text-white font-semibold mb-2">{faq.question}</p>
                  <p className="text-gray-300 leading-relaxed">{faq.answer}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <a href="#contact" className="btn-premium w-full rounded-full bg-gradient-to-r from-brand-blue to-brand-purple text-white py-4 text-center">Request Quote</a>
            <button type="button" onClick={onClose} className="w-full rounded-full border border-white/10 bg-white/5 text-white py-4 hover:bg-white/10 transition">Back to Pricing</button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export function Pricing() {
  const [activePlan, setActivePlan] = useState(null);

  return (
    <section id="pricing" className="py-32 relative bg-brand-black">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-lg h-[300px] bg-brand-blue/10 blur-[150px] pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-6 border border-brand-purple/30"
          >
            <span className="text-sm text-brand-purple font-medium">Pricing Plans</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-bold mb-6"
          >
            Transparent <span className="text-gradient">Investment</span>
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto items-start">
          {PLANS.map((plan) => (
            <PlanCard key={plan.slug} plan={plan} onOpen={setActivePlan} />
          ))}
        </div>
      </div>

      <AnimatePresence>
        {activePlan && <PlanModal plan={activePlan} onClose={() => setActivePlan(null)} />}
      </AnimatePresence>
    </section>
  );
}
