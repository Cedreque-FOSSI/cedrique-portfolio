import React from 'react';
import { motion } from 'framer-motion';
import { ChevronRight } from 'lucide-react';

const Hero = () => {
  return (
    <section id="accueil" className="relative pt-40 pb-24 px-6 flex flex-col items-center text-center overflow-hidden">
      {/* Background Glows */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-primary/20 rounded-full blur-[120px] -z-10" />
      <div className="absolute bottom-0 right-0 w-[300px] h-[300px] bg-secondary/10 rounded-full blur-[80px] -z-10" />
      
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <span className="px-4 py-2 rounded-full bg-white/5 border border-white/10 text-xs font-semibold mb-8 inline-block text-primary">
          DISPONIBLE POUR PROJETS EN 2026 🚀
        </span>
        <h1 className="text-5xl md:text-8xl font-black mb-8 tracking-tight">
          Cédrique Dev — <br />
          <span className="gradient-text">Solutions Web Premium</span>
        </h1>
        <p className="text-gray-400 text-lg md:text-2xl max-w-3xl mx-auto mb-12 leading-relaxed">
          Je transforme vos idées en expériences digitales exceptionnelles. Spécialisé en applications web modernes et performance.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-5 justify-center items-center">
          <a href="#contact" className="w-full sm:w-auto px-10 py-5 bg-primary hover:bg-primary/90 rounded-2xl font-bold transition-all flex items-center justify-center gap-3 shadow-lg shadow-primary/20 hover:scale-105">
            Démarrer un projet
            <ChevronRight size={20} />
          </a>
          <a href="#projets" className="w-full sm:w-auto px-10 py-5 bg-white/5 hover:bg-white/10 border border-white/10 rounded-2xl font-bold transition-all hover:scale-105">
            Voir mes réalisations
          </a>
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;