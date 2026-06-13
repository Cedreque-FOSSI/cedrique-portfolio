import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Github } from 'lucide-react';
import { projects } from '../data';

const ProjectCard = ({ project, index }) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ delay: index * 0.1, duration: 0.5 }}
    viewport={{ once: true }}
    className="card-glow rounded-[2rem] p-8 flex flex-col h-full group"
  >
    <div className="mb-6 flex justify-between items-start">
      <span className="text-[10px] font-black text-primary tracking-[0.2em] uppercase bg-primary/10 px-3 py-1 rounded-full border border-primary/20">
        {project.category}
      </span>
      <div className="flex gap-3">
        <ExternalLink size={20} className="text-gray-500 hover:text-white transition-colors cursor-pointer" />
      </div>
    </div>
    
    <h3 className="text-2xl font-bold mb-4 group-hover:text-primary transition-colors">{project.title}</h3>
    <p className="text-gray-400 text-sm leading-relaxed mb-8 flex-grow">{project.description}</p>
    
    <div className="flex flex-wrap gap-2 pt-6 border-t border-white/5">
      {project.tech.map(t => (
        <span key={t} className="text-[10px] font-medium px-3 py-1.5 bg-white/5 rounded-lg border border-white/5 text-gray-400">
          {t}
        </span>
      ))}
    </div>
  </motion.div>
);

const Projects = () => {
  return (
    <section id="projets" className="py-32 px-6 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
        <div className="max-w-2xl">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 italic tracking-tight">Réalisations Réelles</h2>
          <p className="text-gray-400 text-lg">
            Une sélection de projets concrets livrés pour des clients variés, de la startup à l'institution.
          </p>
        </div>
        <a href="https://github.com" className="group flex items-center gap-3 px-6 py-3 bg-white/5 rounded-2xl border border-white/10 hover:border-primary/50 transition-all font-semibold">
          Explorer plus sur GitHub
          <Github size={20} className="group-hover:text-primary transition-colors" />
        </a>
      </div>
      
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
        {projects.map((p, i) => (
          <ProjectCard key={p.title} project={p} index={i} />
        ))}
      </div>
    </section>
  );
};

export default Projects;