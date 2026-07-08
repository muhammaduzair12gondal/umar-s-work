import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Bot, Cpu, Database, Network } from 'lucide-react';

export function Hero() {
  return (
    <section id="home" className="relative min-h-screen pt-32 pb-20 overflow-hidden flex items-center">
      {/* Background Animated Blobs */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-brand-purple/20 blur-[120px] animate-pulse" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-brand-blue/20 blur-[120px] animate-pulse" style={{ animationDelay: '2s' }} />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          
          {/* Left Content */}
          <div className="flex-1 text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-8 border border-brand-blue/30">
                <span className="w-2 h-2 rounded-full bg-brand-blue animate-ping" />
                <span className="text-sm text-brand-blue font-medium tracking-wide">AI-Powered Software Agency</span>
              </div>
              
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight mb-6">
                Building <span className="text-gradient">AI Solutions</span><br />
                That Transform Businesses
              </h1>
              
              <p className="text-lg md:text-xl text-gray-400 mb-10 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
                We engineer state-of-the-art artificial intelligence and custom software solutions to accelerate your growth, optimize operations, and dominate your industry.
              </p>
              
              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
                <button className="w-full sm:w-auto px-8 py-4 rounded-full bg-gradient-to-r from-brand-blue to-brand-purple text-white font-medium text-lg hover:shadow-[0_0_30px_rgba(0,246,255,0.4)] transition-all duration-300 transform hover:-translate-y-1 flex items-center justify-center gap-2">
                  Get Started <ArrowRight className="w-5 h-5" />
                </button>
                <button className="w-full sm:w-auto px-8 py-4 rounded-full glass text-white font-medium text-lg hover:bg-white/10 transition-all duration-300">
                  Book Consultation
                </button>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-8 mt-16 pt-10 border-t border-white/10">
                <div>
                  <h4 className="text-3xl font-bold text-white mb-1">98%</h4>
                  <p className="text-sm text-gray-400">Client Success</p>
                </div>
                <div>
                  <h4 className="text-3xl font-bold text-white mb-1">50+</h4>
                  <p className="text-sm text-gray-400">AI Models Deployed</p>
                </div>
                <div>
                  <h4 className="text-3xl font-bold text-white mb-1">24/7</h4>
                  <p className="text-sm text-gray-400">Expert Support</p>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right Visuals */}
          <div className="flex-1 relative w-full max-w-2xl lg:max-w-none">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 0.2 }}
              className="relative"
            >
              {/* Main Dashboard Mockup */}
              <div className="relative z-10 glass rounded-2xl border border-white/10 p-2 shadow-2xl overflow-hidden bg-brand-black/50 backdrop-blur-xl">
                <div className="h-8 border-b border-white/10 flex items-center px-4 gap-2 mb-4 bg-white/5">
                  <div className="w-3 h-3 rounded-full bg-red-500/80" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                  <div className="w-3 h-3 rounded-full bg-green-500/80" />
                </div>
                {/* Mockup Inner Content */}
                <div className="p-4 grid grid-cols-3 gap-4">
                  <div className="col-span-2 h-32 rounded-xl bg-gradient-to-r from-brand-blue/20 to-transparent border border-brand-blue/20 relative overflow-hidden flex items-end p-4">
                    <svg className="w-full h-16 text-brand-blue" viewBox="0 0 100 30" preserveAspectRatio="none">
                      <path d="M0,30 L0,15 Q10,5 20,20 T40,10 T60,25 T80,5 T100,15 L100,30 Z" fill="currentColor" fillOpacity="0.2" />
                      <path d="M0,15 Q10,5 20,20 T40,10 T60,25 T80,5 T100,15" fill="none" stroke="currentColor" strokeWidth="2" />
                    </svg>
                  </div>
                  <div className="col-span-1 h-32 rounded-xl bg-white/5 border border-white/10 p-4 flex flex-col justify-center items-center">
                    <div className="w-16 h-16 rounded-full border-4 border-brand-purple border-t-transparent animate-spin" />
                  </div>
                  <div className="col-span-3 h-24 rounded-xl bg-white/5 border border-white/10 p-4 flex items-center justify-between">
                    <div className="space-y-2">
                      <div className="w-32 h-2 bg-white/20 rounded-full" />
                      <div className="w-48 h-2 bg-white/10 rounded-full" />
                    </div>
                    <Bot className="w-8 h-8 text-brand-purple" />
                  </div>
                </div>
              </div>

              {/* Floating Icons */}
              <motion.div 
                animate={{ y: [0, -15, 0] }} 
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -top-10 -right-10 w-20 h-20 rounded-2xl glass flex items-center justify-center border border-brand-blue/30 shadow-[0_0_30px_rgba(0,246,255,0.2)] z-20"
              >
                <Network className="w-10 h-10 text-brand-blue" />
              </motion.div>
              
              <motion.div 
                animate={{ y: [0, 20, 0] }} 
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                className="absolute -bottom-10 -left-10 w-24 h-24 rounded-2xl glass flex items-center justify-center border border-brand-purple/30 shadow-[0_0_30px_rgba(157,78,221,0.2)] z-20"
              >
                <Database className="w-12 h-12 text-brand-purple" />
              </motion.div>
              
            </motion.div>
          </div>

        </div>
      </div>
      
      {/* Scroll Indicator */}
      <motion.div 
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 hidden md:flex"
      >
        <span className="text-xs text-gray-500 uppercase tracking-widest font-semibold">Scroll</span>
        <div className="w-[1px] h-12 bg-gradient-to-b from-brand-blue to-transparent" />
      </motion.div>
    </section>
  );
}
