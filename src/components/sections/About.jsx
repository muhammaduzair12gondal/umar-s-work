import React from 'react';
import { motion } from 'framer-motion';
import { Target, Lightbulb, Globe2, Briefcase, Users, CheckCircle2 } from 'lucide-react';

export function About() {
  return (
    <section id="about" className="py-32 relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(56,189,248,0.18),_transparent_25%),radial-gradient(circle_at_bottom_right,_rgba(157,78,221,0.14),_transparent_20%)] pointer-events-none" />
      <div className="absolute top-0 left-1/2 w-[400px] h-[400px] translate-x-[-50%] bg-brand-blue/10 blur-[140px]" />
      <div className="absolute bottom-10 right-0 w-[300px] h-[300px] bg-brand-purple/10 blur-[120px]" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <div>
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-6 border border-brand-blue/30">
                <span className="text-sm text-brand-blue font-medium">AI Software Agency</span>
              </div>
              <h2 className="text-4xl md:text-5xl font-bold mb-6">
                Muhammad Umer — AI Engineer, Full Stack Developer, Software Engineer
              </h2>
              <p className="text-gray-300 text-lg leading-relaxed max-w-2xl">
                I build premium AI-driven software products, modern web applications, and automation systems for ambitious businesses. Every solution is engineered to deliver measurable growth, elegant user experiences, and scalable cloud performance.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 gap-6">
              <div className="glass p-6 rounded-3xl border border-white/10 hover:border-brand-blue/30 transition-colors">
                <div className="w-12 h-12 rounded-xl bg-brand-blue/10 flex items-center justify-center mb-4">
                  <Target className="w-6 h-6 text-brand-blue" />
                </div>
                <h3 className="text-xl font-semibold text-white mb-2">AI Solutions</h3>
                <p className="text-gray-400 text-sm">Custom models, automation, and AI services designed to unlock new capabilities for your business.</p>
              </div>
              <div className="glass p-6 rounded-3xl border border-white/10 hover:border-brand-purple/30 transition-colors">
                <div className="w-12 h-12 rounded-xl bg-brand-purple/10 flex items-center justify-center mb-4">
                  <Lightbulb className="w-6 h-6 text-brand-purple" />
                </div>
                <h3 className="text-xl font-semibold text-white mb-2">Modern UI/UX</h3>
                <p className="text-gray-400 text-sm">Futuristic interfaces that feel premium and keep users engaged across touchpoints.</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative w-full aspect-square max-h-[520px] glass rounded-[2.5rem] border border-white/10 p-8 overflow-hidden bg-brand-black/60">
              <div className="absolute inset-0 bg-[linear-gradient(135deg,_rgba(0,246,255,0.08)_0%,_transparent_30%),linear-gradient(315deg,_rgba(157,78,221,0.1)_0%,_transparent_25%)]" />
              <div className="absolute -top-12 left-1/2 w-[220px] h-[220px] rounded-full bg-brand-blue/15 blur-[120px]" />
              <div className="absolute bottom-8 right-8 w-[180px] h-[180px] rounded-full bg-brand-purple/15 blur-[100px]" />
              <div className="absolute inset-0 grid grid-cols-6 gap-4 opacity-20">
                {Array.from({ length: 8 }).map((_, index) => (
                  <div key={index} className="h-full rounded-3xl bg-white/5" />
                ))}
              </div>
              <div className="relative h-full flex flex-col justify-between">
                <div className="flex items-center justify-between gap-4 mb-6">
                  <div className="glass p-4 rounded-3xl border border-white/10 flex items-center gap-3">
                    <Briefcase className="w-5 h-5 text-brand-blue" />
                    <div>
                      <p className="text-sm text-gray-400">Projects Delivered</p>
                      <p className="text-xl font-bold text-white">250+</p>
                    </div>
                  </div>
                  <div className="glass p-4 rounded-3xl border border-white/10 flex items-center gap-3">
                    <Users className="w-5 h-5 text-brand-purple" />
                    <div>
                      <p className="text-sm text-gray-400">Global Clients</p>
                      <p className="text-xl font-bold text-white">15+</p>
                    </div>
                  </div>
                </div>
                <div className="glass p-6 rounded-[2rem] border border-white/10 bg-black/50 backdrop-blur-xl shadow-[0_20px_60px_rgba(0,0,0,0.25)]">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-12 h-12 rounded-3xl bg-brand-blue/10 flex items-center justify-center">
                      <Globe2 className="w-6 h-6 text-brand-blue" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-400 uppercase tracking-[0.16em]">Featured Capability</p>
                      <p className="text-lg font-semibold text-white">Cloud-ready AI systems</p>
                    </div>
                  </div>
                  <p className="text-gray-400 leading-relaxed">AI-led software built for modern operations, rapid scaling, and premium user experiences.</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
