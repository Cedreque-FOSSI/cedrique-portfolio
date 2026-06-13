import React from 'react';
import { Layout, Rocket, Wrench, ShieldCheck, Zap, BarChart3 } from 'lucide-react';

const services = [
  { icon: <Layout />, title: "Web Design UI/UX", desc: "Design moderne, minimaliste et orienté utilisateur pour une image de marque forte." },
  { icon: <Rocket />, title: "FullStack Dev", desc: "Développement d'applications complexes, scalables et ultra-performantes." },
  { icon: <Zap />, title: "Optimisation Web", desc: "Amélioration drastique de la vitesse de chargement et du SEO technique." },
  { icon: <ShieldCheck />, title: "Maintenance & Sécurité", desc: "Mises à jour régulières et protection contre les vulnérabilités." },
  { icon: <BarChart3 />, title: "Digitalisation CRM", desc: "Mise en place d'outils type Salesforce ou CRM sur mesure pour vos ventes." },
  { icon: <Wrench />, title: "Support Technique", desc: "Accompagnement continu pour l'évolution de vos outils numériques." }
];

const Services = () => {
  return (
    <section id="services" className="py-32 px-6 bg-dark-lighter">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-24">
          <h2 className="text-4xl md:text-6xl font-black mb-8 italic">Mes Expertises</h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg leading-relaxed">
            Une approche centrée sur les résultats pour transformer votre présence numérique en véritable levier de croissance.
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
          {services.map((s, i) => (
            <div key={i} className="group p-10 rounded-[2.5rem] bg-dark border border-white/5 hover:border-primary/30 transition-all duration-500 hover:-translate-y-2">
              <div className="w-16 h-16 bg-primary/5 rounded-[1.5rem] flex items-center justify-center text-primary mb-8 group-hover:bg-primary group-hover:text-white transition-all duration-500">
                {React.cloneElement(s.icon, { size: 28 })}
              </div>
              <h3 className="text-2xl font-bold mb-4">{s.title}</h3>
              <p className="text-gray-500 leading-relaxed text-sm group-hover:text-gray-400 transition-colors">
                {s.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;