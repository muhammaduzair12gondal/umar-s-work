import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MessageCircle, Send } from 'lucide-react';
import { FaLinkedin, FaGithub } from 'react-icons/fa';

const CONTACT_LINKS = [
  {
    label: 'WhatsApp',
    value: '+92 345 0650761',
    href: 'https://wa.me/923450650761',
    icon: MessageCircle,
    description: 'Start a secure WhatsApp conversation instantly.'
  },
  {
    label: 'Phone',
    value: '+92 345 0650761',
    href: 'tel:+923450650761',
    icon: Phone,
    description: 'Call directly for urgent project inquiries.'
  },
  {
    label: 'Email',
    value: 'm.umer.dev.ai@gmail.com',
    href: 'mailto:m.umer.dev.ai@gmail.com',
    icon: Mail,
    description: 'Send requirements and get a fast response.'
  },
  {
    label: 'LinkedIn',
    value: 'Muhammad Umer',
    href: 'https://www.linkedin.com/in/muhammad-umer-a39319369',
    icon: FaLinkedin,
    description: 'View professional background and connect.'
  },
  {
    label: 'GitHub',
    value: 'muhammadumer611',
    href: 'https://github.com/muhammadumer611',
    icon: FaGithub,
    description: 'Review code samples and technical case studies.'
  }
];

export function Contact() {
  return (
    <section id="contact" className="py-32 relative bg-brand-black border-t border-white/5 overflow-hidden">
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-brand-blue/10 blur-[140px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-brand-purple/10 blur-[120px] rounded-full pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold mb-6"
          >
            Let's Build Your Next <span className="text-gradient">AI Solution</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-gray-400 text-lg"
          >
            Reach out directly to discuss high-impact AI systems, modern web and mobile experiences, or automation projects with a premium engineering partner.
          </motion.p>
        </div>

        <div className="flex flex-col lg:flex-row gap-16 max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex-1 space-y-12"
          >
            <div>
              <h3 className="text-2xl font-bold text-white mb-6">Reach Out Directly</h3>
              <p className="text-gray-400 leading-relaxed mb-8">
                Choose the best channel for your project and get a premium response from Muhammad Umer, a specialist in AI and full stack systems.
              </p>
            </div>

            <div className="space-y-4">
              {CONTACT_LINKS.map((item) => {
                const Icon = item.icon;
                return (
                  <a
                    key={item.label}
                    href={item.href}
                    target="_blank"
                    rel="noreferrer"
                    className="group block glass rounded-3xl border border-white/10 p-6 transition-all hover:border-brand-blue/30 hover:-translate-y-1"
                  >
                    <div className="flex items-center gap-4 mb-3">
                      <div className="w-12 h-12 rounded-3xl bg-brand-black/60 border border-white/10 flex items-center justify-center text-brand-blue transition-colors group-hover:bg-brand-blue/10">
                        <Icon className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="text-sm text-gray-400 uppercase tracking-[0.2em]">{item.label}</p>
                        <p className="text-lg font-semibold text-white">{item.value}</p>
                      </div>
                    </div>
                    <p className="text-gray-400 text-sm">{item.description}</p>
                  </a>
                );
              })}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex-1"
          >
            <form className="glass rounded-3xl p-8 md:p-10 border border-white/10" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-6">
                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-2">First Name</label>
                  <input type="text" placeholder="John" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:border-brand-blue/50 focus:bg-white/10 transition-all" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-2">Last Name</label>
                  <input type="text" placeholder="Doe" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:border-brand-blue/50 focus:bg-white/10 transition-all" />
                </div>
              </div>

              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-400 mb-2">Email Address</label>
                <input type="email" placeholder="john@company.com" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:border-brand-blue/50 focus:bg-white/10 transition-all" />
              </div>

              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-400 mb-2">Company / Project</label>
                <input type="text" placeholder="Company Inc." className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:border-brand-blue/50 focus:bg-white/10 transition-all" />
              </div>

              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-400 mb-2">Message</label>
                <textarea rows="4" placeholder="Tell us about your project goals..." className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:border-brand-blue/50 focus:bg-white/10 transition-all resize-none"></textarea>
              </div>

              <button type="submit" className="w-full py-4 rounded-xl bg-gradient-to-r from-brand-blue to-brand-purple text-white font-bold text-lg hover:shadow-[0_0_20px_rgba(0,246,255,0.4)] transition-all duration-300 transform hover:-translate-y-1 flex items-center justify-center gap-2">
                Send Message <Send className="w-5 h-5" />
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
