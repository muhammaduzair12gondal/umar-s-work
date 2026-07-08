import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, Quote, ChevronLeft, ChevronRight } from 'lucide-react';

const TESTIMONIALS = [
  {
    id: 1,
    name: 'Sarah Jenkins',
    company: 'TechFlow Solutions',
    country: 'United States',
    rating: 5,
    review: "Nexus AI completely transformed our customer service operations. Their custom LLM integration reduced our response times by 80% and increased customer satisfaction scores to an all-time high.",
    image: 'SJ'
  },
  {
    id: 2,
    name: 'Marcus Chen',
    company: 'Global Logistics Inc',
    country: 'Singapore',
    rating: 5,
    review: "The supply chain automation system they built is nothing short of revolutionary. We've seen a 30% reduction in operational costs within the first quarter of deployment. Truly a world-class team.",
    image: 'MC'
  },
  {
    id: 3,
    name: 'Elena Rodriguez',
    company: 'FinServe Healthcare',
    country: 'Spain',
    rating: 5,
    review: "Security and compliance were our top concerns. Nexus AI not only met our rigorous standards but exceeded them. Their proactive approach to architecture design gave us complete peace of mind.",
    image: 'ER'
  }
];

export function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setDirection(1);
      setCurrentIndex((prev) => (prev + 1) % TESTIMONIALS.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const slideVariants = {
    enter: (direction) => ({
      x: direction > 0 ? 1000 : -1000,
      opacity: 0
    }),
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1
    },
    exit: (direction) => ({
      zIndex: 0,
      x: direction < 0 ? 1000 : -1000,
      opacity: 0
    })
  };

  const paginate = (newDirection) => {
    setDirection(newDirection);
    if (newDirection === 1) {
      setCurrentIndex((prev) => (prev + 1) % TESTIMONIALS.length);
    } else {
      setCurrentIndex((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
    }
  };

  return (
    <section className="py-32 relative bg-brand-black/80 border-y border-white/5 overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-brand-purple/5 blur-[150px] rounded-full pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-6 border border-brand-purple/30"
          >
            <span className="text-sm text-brand-purple font-medium">Client Success</span>
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-bold mb-6"
          >
            Trusted by <span className="text-gradient">Visionaries</span>
          </motion.h2>
        </div>

        <div className="max-w-4xl mx-auto relative h-[400px] sm:h-[300px]">
          <AnimatePresence initial={false} custom={direction} mode="wait">
            <motion.div
              key={currentIndex}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ x: { type: "spring", stiffness: 300, damping: 30 }, opacity: { duration: 0.2 } }}
              className="absolute inset-0"
            >
              <div className="h-full glass rounded-3xl border border-white/10 p-8 md:p-12 flex flex-col items-center text-center relative">
                <Quote className="absolute top-8 left-8 w-12 h-12 text-white/5" />
                
                <div className="flex gap-1 mb-6">
                  {[...Array(TESTIMONIALS[currentIndex].rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-yellow-500 fill-yellow-500" />
                  ))}
                </div>
                
                <p className="text-xl md:text-2xl text-gray-200 leading-relaxed mb-8 italic">
                  "{TESTIMONIALS[currentIndex].review}"
                </p>
                
                <div className="mt-auto flex flex-col items-center">
                  <div className="w-14 h-14 rounded-full bg-gradient-to-br from-brand-blue to-brand-purple p-[2px] mb-4">
                    <div className="w-full h-full rounded-full bg-brand-black flex items-center justify-center font-bold text-lg text-white">
                      {TESTIMONIALS[currentIndex].image}
                    </div>
                  </div>
                  <h4 className="text-lg font-bold text-white">{TESTIMONIALS[currentIndex].name}</h4>
                  <p className="text-brand-blue text-sm">
                    {TESTIMONIALS[currentIndex].company} <span className="text-gray-500 mx-1">•</span> <span className="text-gray-400">{TESTIMONIALS[currentIndex].country}</span>
                  </p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Controls */}
          <div className="absolute top-1/2 -translate-y-1/2 -left-4 md:-left-12 lg:-left-20">
            <button 
              onClick={() => paginate(-1)}
              className="w-12 h-12 rounded-full glass border border-white/10 flex items-center justify-center text-white hover:bg-white/10 hover:border-brand-blue transition-all"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
          </div>
          <div className="absolute top-1/2 -translate-y-1/2 -right-4 md:-right-12 lg:-right-20">
            <button 
              onClick={() => paginate(1)}
              className="w-12 h-12 rounded-full glass border border-white/10 flex items-center justify-center text-white hover:bg-white/10 hover:border-brand-blue transition-all"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>
        </div>

        {/* Indicators */}
        <div className="flex justify-center gap-3 mt-12">
          {TESTIMONIALS.map((_, index) => (
            <button
              key={index}
              onClick={() => {
                setDirection(index > currentIndex ? 1 : -1);
                setCurrentIndex(index);
              }}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                index === currentIndex ? 'bg-brand-blue w-8' : 'bg-white/20 hover:bg-white/40'
              }`}
            />
          ))}
        </div>

      </div>
    </section>
  );
}
