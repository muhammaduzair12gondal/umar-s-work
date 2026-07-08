import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Layers, Code, Bot, Smartphone, Cpu, X } from 'lucide-react';
import { PROJECTS } from '../../data/siteData';

const CATEGORIES = ['All', 'AI', 'Web', 'Mobile', 'Dashboard', 'Automation'];
const ICON_MAP = {
  AI: Bot,
  Web: Code,
  Mobile: Smartphone,
  Dashboard: Layers,
  Automation: Cpu,
};

function PortfolioCard({ project, onOpen }) {
  const Icon = ICON_MAP[project.category] || Code;

  return (
    <motion.button
      type="button"
      onClick={() => onOpen(project)}
      whileHover={{ y: -5 }}
      className="group relative rounded-3xl overflow-hidden glass border border-white/10 text-left w-full"
    >
      <div className={`h-64 w-full relative overflow-hidden bg-gradient-to-br ${project.gradient}`}>
        <div className="absolute inset-0 bg-black/20" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 glass rounded-full flex items-center justify-center transform transition-transform duration-500 group-hover:scale-110">
          <Icon className="w-12 h-12 text-white/80" />
        </div>
        <div className="absolute top-4 left-4 px-4 py-1 rounded-full glass border border-white/20 bg-black/40">
          <span className="text-xs uppercase tracking-[0.18em] text-white/80">{project.category}</span>
        </div>
      </div>

      <div className="p-8">
        <h3 className="text-2xl font-bold text-white mb-3">{project.title}</h3>
        <p className="text-gray-400 mb-6 leading-relaxed">{project.description}</p>
        <div className="flex flex-wrap gap-2">
          {project.details.technologies.slice(0, 4).map((tech) => (
            <span key={tech} className="rounded-full bg-white/5 px-4 py-2 text-xs text-gray-300">{tech}</span>
          ))}
        </div>
      </div>
    </motion.button>
  );
}

function ProjectModal({ project, onClose }) {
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
        className="relative w-full max-w-6xl bg-brand-black/95 rounded-[2rem] border border-white/10 overflow-hidden shadow-[0_40px_120px_rgba(0,0,0,0.7)]"
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute top-6 right-6 z-20 w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white hover:bg-white/10 transition"
        >
          <X className="w-5 h-5" />
        </button>

        <div className={`relative overflow-hidden px-6 pt-20 pb-12 sm:px-10 ${project.gradient}`}>
          <div className="absolute inset-0 bg-black/40" />
          <div className="relative z-10">
            <p className="text-sm uppercase tracking-[0.24em] text-brand-cyan mb-4">{project.category} Case Study</p>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">{project.title}</h2>
            <p className="text-gray-300 text-lg max-w-3xl leading-relaxed">{project.description}</p>
          </div>
        </div>

        <div className="p-6 sm:p-10 space-y-10">
          <div className="grid gap-6 lg:grid-cols-3">
            <div className="glass rounded-3xl p-6 border border-white/10">
              <h4 className="text-lg font-semibold text-white mb-3">Problem</h4>
              <p className="text-gray-300 leading-relaxed">{project.details.problem}</p>
            </div>
            <div className="glass rounded-3xl p-6 border border-white/10">
              <h4 className="text-lg font-semibold text-white mb-3">Solution</h4>
              <p className="text-gray-300 leading-relaxed">{project.details.solution}</p>
            </div>
            <div className="glass rounded-3xl p-6 border border-white/10">
              <h4 className="text-lg font-semibold text-white mb-3">Results</h4>
              <p className="text-gray-300 leading-relaxed">{project.details.results}</p>
            </div>
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            <div className="glass rounded-3xl p-6 border border-white/10">
              <h4 className="text-lg font-semibold text-white mb-3">Features</h4>
              <ul className="space-y-3 text-gray-300">
                {project.details.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3">
                    <span className="mt-1 inline-flex h-2.5 w-2.5 rounded-full bg-brand-blue" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="glass rounded-3xl p-6 border border-white/10">
              <h4 className="text-lg font-semibold text-white mb-3">Architecture</h4>
              <p className="text-gray-300 leading-relaxed">{project.details.architecture}</p>
            </div>
          </div>

          <div className="grid gap-6 lg:grid-cols-3">
            <div className="glass rounded-3xl p-6 border border-white/10">
              <h4 className="text-lg font-semibold text-white mb-3">Tech Stack</h4>
              <ul className="space-y-2 text-gray-300">
                {project.details.technologies.map((tech) => (
                  <li key={tech} className="rounded-full bg-white/5 px-3 py-2 text-sm">{tech}</li>
                ))}
              </ul>
            </div>
            <div className="glass rounded-3xl p-6 border border-white/10">
              <h4 className="text-lg font-semibold text-white mb-3">Challenges</h4>
              <p className="text-gray-300 leading-relaxed">{project.details.challenges}</p>
            </div>
            <div className="glass rounded-3xl p-6 border border-white/10">
              <h4 className="text-lg font-semibold text-white mb-3">Gallery</h4>
              <div className="space-y-3">
                {project.details.gallery.map((item) => (
                  <div key={item.title} className="rounded-3xl bg-white/5 p-4">
                    <p className="text-sm font-semibold text-white">{item.title}</p>
                    <p className="text-gray-400 text-sm">{item.caption}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            <a href={project.details.github} target="_blank" rel="noreferrer" className="btn-premium rounded-full bg-gradient-to-r from-brand-blue to-brand-purple text-white py-4 text-center">GitHub</a>
            <a href={project.details.demo} target="_blank" rel="noreferrer" className="rounded-full border border-white/10 bg-white/5 text-white py-4 text-center hover:bg-white/10 transition">Live Demo</a>
            <a href="#contact" className="rounded-full border border-white/10 bg-white/5 text-white py-4 text-center hover:bg-white/10 transition">Contact for Proposal</a>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export function Portfolio() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [activeProject, setActiveProject] = useState(null);

  const filteredProjects = PROJECTS.filter((project) =>
    activeCategory === 'All' ? true : project.category === activeCategory
  );

  return (
    <section id="portfolio" className="py-32 relative bg-brand-black">
      <div className="absolute inset-x-0 -top-12 h-72 bg-brand-blue/10 blur-3xl" />
      <div className="absolute inset-x-0 bottom-0 h-72 bg-brand-purple/10 blur-3xl" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
          <div className="max-w-2xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-6 border border-brand-purple/30"
            >
              <span className="text-sm text-brand-purple font-medium">Selected Work</span>
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-4xl md:text-5xl font-bold mb-6"
            >
              Featured <span className="text-gradient">Case Studies</span>
            </motion.h2>
          </div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex flex-wrap gap-2"
          >
            {CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={`px-6 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                  activeCategory === category
                    ? 'bg-white text-brand-black shadow-[0_0_15px_rgba(255,255,255,0.25)]'
                    : 'glass text-gray-400 hover:text-white hover:bg-white/10 border-white/10'
                }`}
              >
                {category}
              </button>
            ))}
          </motion.div>
        </div>

        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <PortfolioCard key={project.slug} project={project} onOpen={setActiveProject} />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      <AnimatePresence>
        {activeProject && <ProjectModal project={activeProject} onClose={() => setActiveProject(null)} />}
      </AnimatePresence>
    </section>
  );
}
