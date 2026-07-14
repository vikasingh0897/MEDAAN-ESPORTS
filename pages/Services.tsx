import React from 'react';
import { Link } from 'react-router-dom';
import { SERVICES, UPCOMING_SERVICES, TARGET_AUDIENCE } from '../constants';
import Button from '../components/Button';
import ScrollReveal from '../components/ScrollReveal';

const Services: React.FC = () => {
  
  const getServiceLink = (title: string) => {
    const t = title.toLowerCase();
    if (t.includes('tournament')) return '/tournaments';
    if (t.includes('team')) return '/teams';
    return '/contact';
  };

  return (
    <div className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <ScrollReveal animation="animate-fade-in-down">
        <div className="text-center mb-16">
          <h1 className="font-display text-5xl font-bold mb-6">Our Services</h1>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            We provide end-to-end solutions for gamers, teams, and tournament organizers.
          </p>
        </div>
      </ScrollReveal>

      {/* Current Services */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-32">
        {SERVICES.map((service, idx) => (
          <ScrollReveal key={service.id} animation="animate-zoom-in" delay={`${idx * 150}ms`}>
            <div className="bg-white/5 border border-white/5 p-8 rounded-2xl hover:bg-white/10 transition-all hover:border-medaan-primary/30 group h-full flex flex-col items-start">
              <div className="w-12 h-12 bg-gradient-to-tr from-medaan-primary to-medaan-secondary rounded-lg mb-6 flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                 <span className="font-display text-2xl font-bold text-black">{service.title.charAt(0)}</span>
              </div>
              <h3 className="font-display text-2xl font-bold mb-4 group-hover:text-medaan-secondary transition-colors">{service.title}</h3>
              <p className="text-gray-400 mb-8 leading-relaxed flex-grow">{service.description}</p>
              <Link to={getServiceLink(service.title)}>
                <Button variant="outline" size="sm" className="rounded-none skew-x-[-10deg]">
                  <span className="skew-x-[10deg]">Learn More</span>
                </Button>
              </Link>
            </div>
          </ScrollReveal>
        ))}
      </div>

      {/* Target Audience */}
      <div className="mb-32">
         <ScrollReveal animation="animate-fade-in-up">
           <h2 className="font-display text-4xl text-white mb-12 text-center uppercase">Target Audience</h2>
         </ScrollReveal>
         <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-6xl mx-auto">
           {TARGET_AUDIENCE.map((item, idx) => (
              <ScrollReveal key={idx} animation="animate-zoom-in" delay={`${idx * 100}ms`}>
                 <div className="bg-[#0A0A0E] border border-white/10 p-8 rounded-xl flex items-center justify-center text-center h-full hover:border-medaan-secondary/50 transition-colors group w-full min-h-[120px]">
                    <span className="text-white font-bold text-2xl md:text-3xl group-hover:text-medaan-secondary transition-colors tracking-widest uppercase">{item}</span>
                 </div>
              </ScrollReveal>
           ))}
         </div>
      </div>

      {/* Upcoming Services */}
      <div className="relative">
        <div className="absolute inset-0 bg-medaan-primary/5 blur-[100px] -z-10"></div>
        <ScrollReveal animation="animate-fade-in-up">
           <h2 className="font-display text-4xl text-white mb-12 text-center uppercase">Coming Soon</h2>
        </ScrollReveal>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
           {UPCOMING_SERVICES.map((service, idx) => (
             <ScrollReveal key={service.id} animation="animate-fade-in-up" delay={`${idx * 150}ms`}>
               <div className="bg-[#0A0A0E] border border-dashed border-white/10 p-8 rounded-xl opacity-80 hover:opacity-100 hover:border-medaan-gold/30 transition-all">
                  <div className="mb-4">
                     <span className="text-xs font-bold bg-medaan-gold/20 text-medaan-gold px-2 py-1 rounded uppercase tracking-wider">Future</span>
                  </div>
                  <h3 className="font-display text-xl font-bold text-white mb-2">{service.title}</h3>
                  <p className="text-gray-500 text-sm">{service.description}</p>
               </div>
             </ScrollReveal>
           ))}
        </div>
      </div>

    </div>
  );
};

export default Services;