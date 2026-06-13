
import React, { useState, useEffect } from 'react';
import { 
  Globe, Layout, Cloud, Zap, Mail, Phone, MessageSquare, 
  Github, ExternalLink, Menu, X, ChevronRight, Award, CheckCircle2, Sparkles
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { profile, experiences, skills, services, projects } from './data';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-white/80 backdrop-blur-xl border-b border-slate-200 py-3 shadow-sm' : 'bg-transparent py-5'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <div className="text-2xl font-black tracking-tighter flex items-center gap-2">
          <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-blue-200">C</div>
          <span className="text-slate-900">Cédrique<span className="text-blue-600">Dev</span></span>
        </div>
        
        <div className="hidden md:flex gap-8 text-sm font-bold text-slate-600">
          {['Accueil', 'Services', 'Expérience', 'Projets', 'Contact'].map(item => (
            <a key={item} href={`#${item.toLowerCase()}`} className="hover:text-blue-600 transition-colors uppercase tracking-widest text-[11px]">{item}</a>
          ))}
        </div>

        <button className="md:hidden text-slate-900" onClick={() => setIsMenuOpen(!isMenuOpen)}>
          {isMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="md:hidden bg-white border-b border-slate-200 shadow-xl"
          >
            <div className="flex flex-col p-6 gap-4 font-bold text-slate-600">
              {['Accueil', 'Services', 'Expérience', 'Projets', 'Contact'].map(item => (
                <a key={item} href={`#${item.toLowerCase()}`} onClick={() => setIsMenuOpen(false)} className="hover:text-blue-600">{item}</a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => (
  <section id="accueil" className="pt-40 pb-24 px-6 relative bg-gradient-to-b from-blue-50 to-white overflow-hidden">
    <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-16">
      <div className="flex-1 text-center md:text-left z-10">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-100 text-blue-700 text-xs font-black uppercase tracking-widest mb-8"
        >
          <Sparkles size={14} /> Expert Salesforce & Web Fullstack
        </motion.div>
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-5xl md:text-8xl font-black text-slate-900 leading-[0.9] mb-8"
        >
          Design <br/>
          <span className="text-blue-600">Performant.</span>
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-slate-500 text-lg md:text-xl max-w-xl mb-12 leading-relaxed font-medium"
        >
          Salut, je suis <span className="text-slate-900 font-bold">{profile.name}</span>. Je transforme vos idées en applications web d'exception avec React et Salesforce.
        </motion.p>
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start"
        >
          <a href="#contact" className="btn-primary flex items-center justify-center gap-2">Démarrer un projet <ChevronRight size={18} /></a>
          <a href="#projets" className="btn-secondary">Voir mes travaux</a>
        </motion.div>
      </div>

      <motion.div 
        initial={{ opacity: 0, x: 50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8 }}
        className="relative flex-shrink-0"
      >
        <div className="w-72 h-72 md:w-[450px] md:h-[450px] rounded-[40px] overflow-hidden border-8 border-white shadow-2xl rotate-3 hover:rotate-0 transition-transform duration-500 z-10 relative">
          <img src={profile.photo} alt={profile.name} className="w-full h-full object-cover" />
        </div>
        <div className="absolute -top-10 -right-10 w-40 h-40 bg-yellow-400/20 rounded-full blur-3xl" />
        <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-blue-400/20 rounded-full blur-3xl" />
      </motion.div>
    </div>
  </section>
);

const ServiceCard = ({ icon: Icon, title, desc, index, color }) => {
  const colors = {
    blue: "bg-blue-50 text-blue-600 border-blue-100",
    emerald: "bg-emerald-50 text-emerald-600 border-emerald-100",
    indigo: "bg-indigo-50 text-indigo-600 border-indigo-100",
    orange: "bg-orange-50 text-orange-600 border-orange-100",
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      className={`premium-card p-10 border-t-4 ${color === 'blue' ? 'border-t-blue-500' : color === 'emerald' ? 'border-t-emerald-500' : color === 'indigo' ? 'border-t-indigo-500' : 'border-t-orange-500'}`}
    >
      <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-8 ${colors[color]} border shadow-sm`}>
        <Icon size={32} />
      </div>
      <h3 className="text-2xl font-black text-slate-900 mb-4 leading-tight">{title}</h3>
      <p className="text-slate-500 leading-relaxed font-medium text-sm">{desc}</p>
    </motion.div>
  );
};

const ExperienceItem = ({ exp, i }) => (
  <motion.div 
    initial={{ opacity: 0, x: -20 }}
    whileInView={{ opacity: 1, x: 0 }}
    className="relative pl-12 pb-12 border-l-2 border-slate-100 last:pb-0"
  >
    <div className="absolute left-[-9px] top-0 w-4 h-4 rounded-full bg-white border-4 border-blue-600 shadow-sm" />
    <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
      <span className="text-blue-600 font-black text-xs uppercase tracking-widest">{exp.period}</span>
      <h4 className="text-2xl font-black text-slate-900 mt-2">{exp.company}</h4>
      <h5 className="text-lg font-bold text-slate-400 mb-4">{exp.role}</h5>
      <p className="text-slate-500 leading-relaxed font-medium">{exp.desc}</p>
    </div>
  </motion.div>
);

const ProjectCard = ({ project, color }) => (
  <motion.div 
    initial={{ opacity: 0, scale: 0.95 }}
    whileInView={{ opacity: 1, scale: 1 }}
    className="premium-card group"
  >
    <div className="aspect-[4/3] relative overflow-hidden bg-slate-100">
      <img src={project.image} alt={project.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
      <div className={`absolute inset-0 bg-gradient-to-t opacity-0 group-hover:opacity-90 transition-opacity flex items-center justify-center gap-4 ${color === 'rose' ? 'from-rose-600/90 to-rose-400/80' : 'from-blue-600/90 to-blue-400/80'}`}>
        <button className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-slate-900 hover:scale-110 transition-transform"><ExternalLink size={20} /></button>
        <button className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-slate-900 hover:scale-110 transition-transform"><Github size={20} /></button>
      </div>
    </div>
    <div className="p-8">
      <div className={`text-[10px] font-black uppercase tracking-[0.2em] mb-2 ${color === 'rose' ? 'text-rose-500' : 'text-blue-500'}`}>{project.type}</div>
      <h3 className="text-2xl font-black text-slate-900 mb-4">{project.title}</h3>
      <p className="text-slate-500 text-sm font-medium mb-6 leading-relaxed line-clamp-2">{project.desc}</p>
      <div className="flex flex-wrap gap-2">
        {project.tech.map(t => <span key={t} className="px-3 py-1 bg-slate-50 border border-slate-100 rounded-lg text-[10px] text-slate-500 font-bold uppercase tracking-wider">{t}</span>)}
      </div>
    </div>
  </motion.div>
);

const SectionHeader = ({ title, subtitle, centered = true }) => (
  <div className={`mb-20 ${centered ? 'text-center' : 'text-left'}`}>
    <h4 className="text-blue-600 font-black uppercase tracking-[0.3em] text-[10px] mb-4">{subtitle}</h4>
    <h2 className="text-4xl md:text-6xl font-black text-slate-900 tracking-tighter leading-none">{title}</h2>
  </div>
);

const App = () => {
  const IconMap = { Globe, Layout, Cloud, Zap };
  const serviceColors = ['blue', 'emerald', 'indigo', 'orange'];

  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />

      {/* Services */}
      <section id="services" className="py-32 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <SectionHeader subtitle="Expertise" title="Services Digitaux" />
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((s, i) => <ServiceCard key={s.title} {...s} icon={IconMap[s.icon]} index={i} color={serviceColors[i % 4]} />)}
          </div>
        </div>
      </section>

      {/* Expérience */}
      <section id="expérience" className="py-32 px-6 bg-slate-50">
        <div className="max-w-4xl mx-auto">
          <SectionHeader subtitle="Parcours" title="Expériences" centered={false} />
          <div className="mt-16">
            {experiences.map((exp, i) => <ExperienceItem key={i} exp={exp} i={i} />)}
          </div>
        </div>
      </section>

      {/* Projets */}
      <section id="projets" className="py-32 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <SectionHeader subtitle="Portfolio" title="Projets Récents" />
          <div className="grid md:grid-cols-2 gap-10">
            {projects.map((p, i) => <ProjectCard key={p.title} project={p} color={i % 2 === 0 ? 'blue' : 'rose'} />)}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-32 px-6 bg-slate-900 text-white overflow-hidden relative">
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-600/20 blur-[120px] rounded-full" />
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="flex flex-col md:flex-row gap-20 items-center">
            <div className="flex-1">
              <h2 className="text-5xl md:text-8xl font-black leading-[0.9] tracking-tighter mb-10">Créons le futur <br/><span className="text-blue-500 underline decoration-8 underline-offset-8">ensemble.</span></h2>
              <div className="space-y-10 mt-16 text-left">
                <a href={`mailto:${profile.email}`} className="flex items-center gap-6 group">
                  <div className="w-20 h-20 bg-white/10 rounded-[30px] flex items-center justify-center group-hover:bg-blue-600 transition-all duration-500"><Mail size={32} /></div>
                  <div>
                    <div className="text-slate-400 text-xs font-black uppercase tracking-widest mb-1">Email Professionnel</div>
                    <div className="text-2xl font-bold">{profile.email}</div>
                  </div>
                </a>
                <a href={`https://wa.me/${profile.phone.replace(/\+/g, '').replace(/\s+/g, '')}`} className="flex items-center gap-6 group">
                  <div className="w-20 h-20 bg-white/10 rounded-[30px] flex items-center justify-center group-hover:bg-emerald-500 transition-all duration-500"><MessageSquare size={32} /></div>
                  <div>
                    <div className="text-slate-400 text-xs font-black uppercase tracking-widest mb-1">WhatsApp Business</div>
                    <div className="text-2xl font-bold">{profile.phone}</div>
                  </div>
                </a>
              </div>
            </div>
            <div className="flex-1 w-full bg-white text-slate-900 p-12 rounded-[40px] shadow-2xl">
              <form className="space-y-8">
                <div className="space-y-3">
                  <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Nom Complet</label>
                  <input type="text" className="w-full p-5 bg-slate-50 border-none rounded-2xl focus:ring-2 focus:ring-blue-500 font-bold" placeholder="Jacob Cédrique" />
                </div>
                <div className="space-y-3">
                  <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Objet du projet</label>
                  <input type="text" className="w-full p-5 bg-slate-50 border-none rounded-2xl focus:ring-2 focus:ring-blue-500 font-bold" placeholder="E-commerce, SaaS, Salesforce..." />
                </div>
                <button className="w-full py-6 bg-blue-600 text-white rounded-2xl font-black text-lg uppercase tracking-widest shadow-xl shadow-blue-200 hover:bg-blue-700 transition-all">Envoyer le message</button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-16 bg-white border-t border-slate-100 text-center">
        <div className="flex justify-center gap-8 mb-10 text-slate-400">
           <Github className="hover:text-blue-600 transition-colors cursor-pointer" />
           <Globe className="hover:text-blue-600 transition-colors cursor-pointer" />
           <Cloud className="hover:text-blue-600 transition-colors cursor-pointer" />
        </div>
        <p className="text-slate-400 font-bold text-sm tracking-widest uppercase">© 2026 {profile.name} — Fabriqué avec passion au Cameroun</p>
      </footer>

      {/* WhatsApp Float */}
      <a 
        href={`https://wa.me/${profile.phone.replace(/\+/g, '').replace(/\s+/g, '')}`} 
        target="_blank" 
        rel="noopener noreferrer"
        className="fixed bottom-10 right-10 w-20 h-20 bg-emerald-500 rounded-full flex items-center justify-center text-white shadow-2xl hover:scale-110 active:scale-95 transition-all z-50 group border-4 border-white"
      >
        <MessageSquare size={36} fill="white" />
        <span className="absolute right-24 bg-white text-slate-900 px-6 py-3 rounded-2xl text-sm font-black shadow-xl opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap border border-slate-100">Contactez-moi !</span>
      </a>
    </div>
  );
};

export default App;
