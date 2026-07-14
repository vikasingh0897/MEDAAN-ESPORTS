import React from 'react';
import { COMPANY_DETAILS, PARTNERS, PROBLEMS_SOLVED, UNIQUE_POINTS, GOALS } from '../constants';
import ScrollReveal from '../components/ScrollReveal';

const About: React.FC = () => {
  return (
    <div className="py-16 md:py-24 bg-medaan-bg overflow-hidden relative">
      {/* Background Ambience */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
          <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] bg-medaan-primary/10 rounded-full blur-[100px]"></div>
          <div className="absolute bottom-[-10%] left-[-10%] w-[600px] h-[600px] bg-medaan-secondary/5 rounded-full blur-[120px]"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* ------------------- HEADER ------------------- */}
        <ScrollReveal animation="animate-fade-in-down">
          <div className="text-center mb-24">
            <div className="inline-block px-4 py-1 mb-6 border border-medaan-gold/30 rounded-full bg-medaan-gold/5 backdrop-blur-sm">
               <span className="text-medaan-gold font-bold uppercase tracking-[0.2em] text-xs">Est. {COMPANY_DETAILS.founded} • {COMPANY_DETAILS.location}</span>
            </div>
            <h1 className="font-display text-5xl md:text-7xl font-bold mb-8 uppercase text-white leading-tight">
              Revolutionizing <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-medaan-primary via-medaan-glow to-medaan-secondary">Indian Esports</span>
            </h1>
            <p className="text-2xl text-gray-300 leading-relaxed font-light max-w-4xl mx-auto">
              {COMPANY_DETAILS.description}
            </p>
          </div>
        </ScrollReveal>

        {/* ------------------- THE STORY ------------------- */}
        <div className="mb-32 relative">
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-medaan-primary/5 to-transparent blur-3xl -z-10"></div>
          <ScrollReveal animation="animate-zoom-in">
            <div className="bg-[#0F0F13]/80 backdrop-blur-md border border-white/10 p-8 md:p-12 rounded-3xl relative overflow-hidden">
               <div className="absolute top-0 left-0 w-2 h-full bg-gradient-to-b from-medaan-primary to-medaan-secondary"></div>
               <h2 className="font-display text-4xl text-white mb-8 uppercase">The Origin Story</h2>
               <div className="prose prose-lg prose-invert max-w-none text-gray-400 leading-relaxed font-light">
                 <p>{COMPANY_DETAILS.story}</p>
               </div>
            </div>
          </ScrollReveal>
        </div>

        {/* ------------------- PROBLEMS & SOLUTIONS ------------------- */}
        <div className="mb-32">
          <div className="flex flex-col md:flex-row gap-16">
            <div className="md:w-1/2">
               <ScrollReveal animation="animate-slide-in-left">
                  <h2 className="font-display text-4xl text-white mb-10 uppercase">Problems We Solve</h2>
                  <div className="space-y-6">
                    {PROBLEMS_SOLVED.map((item, idx) => (
                      <div key={idx} className="flex gap-4 p-4 rounded-xl hover:bg-white/5 transition-colors border border-transparent hover:border-white/5">
                        <div className="w-10 h-10 rounded-full bg-green-500/20 flex items-center justify-center flex-shrink-0 text-green-400">
                          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                        </div>
                        <div>
                          <h4 className="text-xl font-bold text-white mb-1">{item.title}</h4>
                          <p className="text-gray-400 text-sm">{item.desc}</p>
                        </div>
                      </div>
                    ))}
                  </div>
               </ScrollReveal>
            </div>
            <div className="md:w-1/2">
               <ScrollReveal animation="animate-slide-in-right" delay="200ms">
                  <h2 className="font-display text-4xl text-white mb-10 uppercase">Why Medaan?</h2>
                  <div className="space-y-6">
                    {UNIQUE_POINTS.map((item, idx) => (
                      <div key={idx} className="flex gap-4 p-4 rounded-xl bg-gradient-to-r from-medaan-primary/10 to-transparent border-l-4 border-medaan-primary">
                        <div className="w-10 h-10 rounded-full bg-medaan-primary/20 flex items-center justify-center flex-shrink-0 text-medaan-primary">
                          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
                        </div>
                        <div>
                          <h4 className="text-xl font-bold text-white mb-1">{item.title}</h4>
                          <p className="text-gray-400 text-sm">{item.desc}</p>
                        </div>
                      </div>
                    ))}
                  </div>
               </ScrollReveal>
            </div>
          </div>
        </div>

        {/* ------------------- ROADMAP ------------------- */}
        <div className="mb-32">
          <ScrollReveal>
            <h2 className="font-display text-4xl text-white mb-12 text-center uppercase">Strategic Roadmap</h2>
          </ScrollReveal>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <ScrollReveal animation="animate-fade-in-up" delay="100ms">
              <div className="bg-[#0A0A0E] border border-white/10 p-8 rounded-2xl h-full relative overflow-hidden group hover:border-medaan-secondary/50 transition-colors">
                <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                  <span className="font-display text-6xl font-bold text-medaan-secondary">01</span>
                </div>
                <h3 className="font-display text-2xl text-medaan-secondary mb-6 uppercase tracking-wider">Short Term</h3>
                <ul className="space-y-4">
                  {GOALS.shortTerm.map((goal, i) => (
                    <li key={i} className="flex items-start gap-3 text-gray-300">
                      <span className="w-1.5 h-1.5 rounded-full bg-medaan-secondary mt-2.5"></span>
                      <span>{goal}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </ScrollReveal>
            <ScrollReveal animation="animate-fade-in-up" delay="300ms">
              <div className="bg-[#0A0A0E] border border-white/10 p-8 rounded-2xl h-full relative overflow-hidden group hover:border-medaan-gold/50 transition-colors">
                <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                  <span className="font-display text-6xl font-bold text-medaan-gold">02</span>
                </div>
                <h3 className="font-display text-2xl text-medaan-gold mb-6 uppercase tracking-wider">Long Term</h3>
                <ul className="space-y-4">
                  {GOALS.longTerm.map((goal, i) => (
                    <li key={i} className="flex items-start gap-3 text-gray-300">
                      <span className="w-1.5 h-1.5 rounded-full bg-medaan-gold mt-2.5"></span>
                      <span>{goal}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </ScrollReveal>
          </div>
        </div>

        {/* ------------------- FOUNDERS ------------------- */}
        <div className="mb-32">
          <ScrollReveal>
            <h2 className="font-display text-4xl text-white mb-16 text-center uppercase">Visionary Leadership</h2>
          </ScrollReveal>
          
          <div className="grid grid-cols-1 gap-12">
            {COMPANY_DETAILS.founders.map((founder, idx) => (
              <ScrollReveal key={idx} animation="animate-fade-in-up" delay={`${idx * 200}ms`}>
                <div className="group relative bg-[#0F0F13] border border-white/10 rounded-2xl hover:border-medaan-primary/50 transition-all hover:bg-white/5 overflow-hidden flex flex-col md:flex-row shadow-2xl">
                  
                  {/* Image Container */}
                  <div className="w-full md:w-1/3 h-[500px] md:h-auto relative flex-shrink-0">
                      {founder.image.length > 2 ? (
                        <>
                        <img 
                          src={founder.image} 
                          alt={founder.name} 
                          className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                          onError={(e) => {
                             e.currentTarget.style.display = 'none';
                             e.currentTarget.parentElement?.querySelector('.fallback')?.classList.remove('hidden');
                          }}
                        />
                        <div className="fallback hidden w-full h-full bg-gradient-to-br from-medaan-primary to-purple-900 flex items-center justify-center">
                            <span className="text-8xl font-display font-bold text-white/50">{founder.name.charAt(0)}</span>
                        </div>
                        </>
                      ) : (
                        <div className="w-full h-full bg-gradient-to-br from-medaan-primary to-purple-900 flex items-center justify-center">
                            <span className="text-8xl font-display font-bold text-white/50">{founder.name.charAt(0)}</span>
                        </div>
                      )}
                      
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0F0F13] via-transparent to-transparent md:bg-gradient-to-r md:from-transparent md:via-transparent md:to-[#0F0F13]/40 pointer-events-none"></div>
                  </div>

                  {/* Text Content */}
                  <div className="p-8 md:p-12 flex flex-col justify-center md:w-2/3">
                    <div className="mb-8">
                      <h3 className="text-4xl md:text-5xl font-display font-bold text-white mb-2">{founder.name}</h3>
                      <p className="text-medaan-secondary text-sm font-bold uppercase tracking-[0.2em]">{founder.role}</p>
                    </div>
                    
                    <div className="h-0.5 w-20 bg-medaan-primary mb-8 group-hover:w-32 transition-all duration-500"></div>
                    
                    <p className="text-gray-300 leading-relaxed text-base md:text-lg font-light">
                      {founder.bio}
                    </p>
                  </div>

                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>

        {/* ------------------- MANAGEMENT ------------------- */}
        <div className="mb-32">
           <ScrollReveal>
             <h3 className="font-display text-2xl text-gray-500 mb-10 text-center uppercase tracking-widest">Operations & Management</h3>
           </ScrollReveal>
           <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {COMPANY_DETAILS.management.map((person, idx) => (
              <ScrollReveal key={idx} animation="animate-zoom-in" delay={`${idx * 150}ms`}>
                 <div className="bg-[#0A0A0E] p-6 rounded-xl border border-white/5 hover:border-white/20 transition-colors">
                    <div className="flex items-center gap-4 mb-4">
                        {(person as any).image ? (
                            <img src={(person as any).image} alt={person.name} className="w-16 h-16 rounded-full object-cover object-top border-2 border-medaan-primary/30" />
                        ) : (
                            <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center text-xl font-bold text-gray-500">{person.name[0]}</div>
                        )}
                       <div>
                         <h4 className="text-xl font-bold text-white">{person.name}</h4>
                         <p className="text-medaan-accent text-xs font-bold uppercase tracking-wider">{person.role}</p>
                       </div>
                    </div>
                    <p className="text-gray-500 text-sm leading-relaxed">{person.bio}</p>
                 </div>
              </ScrollReveal>
            ))}
           </div>
        </div>

        {/* ------------------- PARTNERS ------------------- */}
        <div className="mb-20 text-center">
            <ScrollReveal>
                <h2 className="font-display text-3xl text-white mb-10 uppercase">Partnerships</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
                    {PARTNERS.map((partner) => {
                        const Tag = partner.url ? 'a' : 'div';
                        const props = partner.url ? { href: partner.url, target: '_blank', rel: 'noopener noreferrer' } : {};
                        
                        return (
                            <Tag 
                                key={partner.id} 
                                {...props}
                                className={`group block w-full bg-[#0F0F13] border border-white/10 p-6 hover:border-medaan-primary/50 transition-all hover:bg-white/5 relative overflow-hidden rounded-xl ${partner.url ? 'cursor-pointer' : ''}`}
                            >
                                <div className="flex items-center gap-6 text-left">
                                    <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-[0_0_20px_rgba(255,255,255,0.1)] group-hover:shadow-[0_0_40px_rgba(255,255,255,0.4)] transition-shadow flex-shrink-0">
                                        {partner.logo ? (
                                        <img src={partner.logo} alt={partner.name} className="w-full h-full object-cover rounded-full" />
                                        ) : (
                                        <span className="text-black font-black text-xl">{partner.name.charAt(0)}</span>
                                        )}
                                    </div>
                                    <div className="flex-grow">
                                        <div className="flex items-center justify-between">
                                            <h3 className="font-display text-xl font-bold text-white mb-1 tracking-widest group-hover:text-medaan-secondary transition-colors uppercase">{partner.name}</h3>
                                        </div>
                                        <p className="text-medaan-primary text-sm font-bold uppercase tracking-wider mb-1">{partner.role}</p>
                                    </div>
                                </div>
                            </Tag>
                        );
                    })}
                </div>
            </ScrollReveal>
        </div>

      </div>
    </div>
  );
};

export default About;