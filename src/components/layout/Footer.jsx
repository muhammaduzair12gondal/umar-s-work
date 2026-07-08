import React from 'react';
import { Cpu, ArrowRight, Mail, Phone, MessageCircle } from 'lucide-react';
import { FaLinkedin, FaGithub } from 'react-icons/fa';

export function Footer() {
  return (
    <footer className="bg-brand-black border-t border-white/10 pt-20 pb-10 relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-3xl h-[200px] bg-brand-blue/10 blur-[100px] pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="space-y-6">
            <a href="#home" className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-brand-blue to-brand-purple p-[1px]">
                <div className="w-full h-full rounded-xl bg-brand-black flex items-center justify-center">
                  <Cpu className="text-white w-6 h-6" />
                </div>
              </div>
              <span className="text-xl font-bold tracking-wider">Muhammad<span className="text-brand-blue"> Umer</span></span>
            </a>
            <p className="text-gray-400 text-sm leading-relaxed">
              AI Engineer and Full Stack Developer crafting high-impact web, mobile, and automation systems for global clients.
            </p>
            <div className="grid gap-4">
              <a href="mailto:m.umer.dev.ai@gmail.com" className="flex items-center gap-3 text-gray-300 hover:text-white transition-colors">
                <Mail className="w-4 h-4 text-brand-blue" /> m.umer.dev.ai@gmail.com
              </a>
              <a href="tel:+923450650761" className="flex items-center gap-3 text-gray-300 hover:text-white transition-colors">
                <Phone className="w-4 h-4 text-brand-purple" /> +92 345 0650761
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-6 text-lg">Services</h3>
            <ul className="space-y-4">
              <li><a href="#services" className="text-gray-400 hover:text-white transition-colors text-sm">AI Solutions</a></li>
              <li><a href="#services" className="text-gray-400 hover:text-white transition-colors text-sm">Web Applications</a></li>
              <li><a href="#services" className="text-gray-400 hover:text-white transition-colors text-sm">Mobile Apps</a></li>
              <li><a href="#services" className="text-gray-400 hover:text-white transition-colors text-sm">Automation</a></li>
              <li><a href="#services" className="text-gray-400 hover:text-white transition-colors text-sm">Cloud Ready Apps</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-6 text-lg">Company</h3>
            <ul className="space-y-4">
              <li><a href="#about" className="text-gray-400 hover:text-white transition-colors text-sm">About</a></li>
              <li><a href="#portfolio" className="text-gray-400 hover:text-white transition-colors text-sm">Portfolio</a></li>
              <li><a href="#pricing" className="text-gray-400 hover:text-white transition-colors text-sm">Pricing</a></li>
              <li><a href="#contact" className="text-gray-400 hover:text-white transition-colors text-sm">Contact</a></li>
              <li><a href="https://www.linkedin.com/in/muhammad-umer-a39319369" className="text-gray-400 hover:text-white transition-colors text-sm">LinkedIn</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-6 text-lg">Connect</h3>
            <div className="space-y-4">
              <a href="https://wa.me/923450650761" className="flex items-center gap-3 text-gray-300 hover:text-white transition-colors">
                <MessageCircle className="w-4 h-4 text-brand-cyan" /> WhatsApp Chat
              </a>
              <a href="https://github.com/muhammadumer611" className="flex items-center gap-3 text-gray-300 hover:text-white transition-colors">
                <FaGithub className="w-4 h-4 text-brand-blue" /> GitHub Profile
              </a>
              <a href="https://www.linkedin.com/in/muhammad-umer-a39319369" className="flex items-center gap-3 text-gray-300 hover:text-white transition-colors">
                <FaLinkedin className="w-4 h-4 text-brand-purple" /> LinkedIn Profile
              </a>
            </div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row items-center justify-between pt-8 border-t border-white/10">
          <p className="text-gray-500 text-sm mb-4 md:mb-0">
            &copy; {new Date().getFullYear()} Muhammad Umer. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <a href="mailto:m.umer.dev.ai@gmail.com" className="text-gray-500 hover:text-white text-sm transition-colors">Email</a>
            <a href="https://wa.me/923450650761" className="text-gray-500 hover:text-white text-sm transition-colors">WhatsApp</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
