import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

const FAQS = [
  {
    question: "What is your typical project timeline?",
    answer: "Project timelines vary based on complexity. A standard MVP typically takes 6-8 weeks, while enterprise-scale AI platforms can take 3-6 months. We use agile sprints to deliver functional software every two weeks."
  },
  {
    question: "Do you provide post-launch support?",
    answer: "Yes. All our plans include an initial support period, and we offer dedicated SLAs for ongoing maintenance, server monitoring, and continuous model retraining."
  },
  {
    question: "Who owns the intellectual property (IP)?",
    answer: "You do. Upon project completion and final payment, all source code, trained models, and intellectual property are fully transferred to your organization."
  },
  {
    question: "Can you integrate AI into our existing legacy systems?",
    answer: "Absolutely. A core part of our expertise is building custom APIs and middleware that allow state-of-the-art AI models to communicate seamlessly with legacy enterprise systems."
  },
  {
    question: "How do you ensure data security and privacy?",
    answer: "We adhere to strict data security protocols including end-to-end encryption, SOC2 compliance standards, and deploying models on private clouds or on-premise servers to ensure your data never leaves your control."
  }
];

export function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section className="py-32 relative bg-brand-black">
      <div className="container mx-auto px-6 relative z-10">
        
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold mb-6"
          >
            Frequently Asked <span className="text-gradient">Questions</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-gray-400 text-lg"
          >
            Everything you need to know about our services, process, and billing.
          </motion.p>
        </div>

        <div className="max-w-3xl mx-auto space-y-4">
          {FAQS.map((faq, index) => {
            const isOpen = index === openIndex;

            return (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className={`glass border transition-all duration-300 rounded-2xl overflow-hidden ${
                  isOpen ? 'border-brand-blue/50 bg-white/5' : 'border-white/10 hover:border-white/20'
                }`}
              >
                <button
                  className="w-full px-8 py-6 text-left flex items-center justify-between focus:outline-none"
                  onClick={() => setOpenIndex(isOpen ? -1 : index)}
                >
                  <span className={`text-lg font-semibold transition-colors ${isOpen ? 'text-white' : 'text-gray-300'}`}>
                    {faq.question}
                  </span>
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center transition-transform duration-300 ${isOpen ? 'rotate-180 bg-brand-blue/20 text-brand-blue' : 'glass text-gray-400'}`}>
                    <ChevronDown className="w-5 h-5" />
                  </div>
                </button>
                
                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <div className="px-8 pb-6 text-gray-400 leading-relaxed border-t border-white/5 pt-4">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
