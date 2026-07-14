import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Button from '../components/Button';
import ScrollReveal from '../components/ScrollReveal';
import { TOURNAMENTS, SERVICES, PARTNERS, COLLABORATIONS } from '../constants';
import { TournamentStatus } from '../types';

const Home: React.FC = () => {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const featuredTournaments = TOURNAMENTS.slice(0, 3);

  return (
    <div className="overflow-x-hidden bg-medaan-bg selection:bg-medaan-accent selection:text-white">
      
      {/* ------------------- HERO SECTION ------------------- */}
      <section className="relative min-h-screen flex items-center px-4 md:px-12 lg:px-24 overflow-hidden pt-20">
        
        {/* Dynamic Background */}
        <div className="absolute inset-0 z-0">
          {/* Main Hero Image */}
          <div className="absolute inset-0 bg-black">
             <img 
              src="https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=2070&auto=format&fit=crop" 
              alt="Esports Arena" 
              className="w-full h-full object-cover object-center opacity-40 animate-fade-in scale-105"
              style={{ transform: `scale(${1.05 + scrollY * 0.0002})` }}
            />
          </div>
          
          {/* Overlay Gradients */}
          <div className="absolute inset-0 bg-gradient-to-r from-black via-black/90 to-black/30"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-[#07070A] via-transparent to-transparent"></div>

          {/* Floating Background Particles with Parallax */}
          <div 
            className="absolute top-1/4 right-1/4 w-32 h-32 bg-medaan-primary/20 rounded-full blur-[80px] animate-float will-change-transform"
            style={{ transform: `translateY(${scrollY * 0.2}px)` }}
          ></div>
          <div 
            className="absolute bottom-1/3 left-1/3 w-48 h-48 bg-medaan-secondary/20 rounded-full blur-[100px] animate-float-delayed will-change-transform"
            style={{ transform: `translateY(-${scrollY * 0.1}px)` }}
          ></div>
          <div 
            className="absolute top-1/2 right-10 w-24 h-24 border border-medaan-accent/20 rounded-full animate-spin-slow opacity-30 will-change-transform"
            style={{ transform: `translateY(${scrollY * 0.15}px) rotate(${scrollY * 0.1}deg)` }}
          ></div>
          <div 
            className="absolute bottom-20 left-20 w-40 h-40 border-2 border-dashed border-medaan-primary/20 rounded-full animate-spin-reverse-slow opacity-30 will-change-transform"
            style={{ transform: `translateY(-${scrollY * 0.2}px) rotate(-${scrollY * 0.1}deg)` }}
          ></div>

          {/* Cyber Grid Pattern */}
          <div className="absolute inset-0 opacity-20 pointer-events-none" 
               style={{ 
                 backgroundImage: 'linear-gradient(rgba(91, 44, 247, 0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(91, 44, 247, 0.3) 1px, transparent 1px)', 
                 backgroundSize: '60px 60px',
                 perspective: '1000px',
                 transform: `rotateX(60deg) scale(1.5) translateY(${scrollY * 0.1}px)`
               }}>
          </div>
        </div>

        {/* Hero Content - MAXIMIZED WIDTH */}
        <div className="relative z-10 w-full max-w-[95%] mx-auto">
          
          <div className="flex flex-col items-start text-left w-full">
            {/* Animated Badge */}
            <div className="mb-10 animate-fade-in-down">
              <div className="inline-flex items-center gap-4 px-6 py-3 rounded-full bg-white/5 border border-white/10 backdrop-blur-md hover:bg-white/10 transition-colors group cursor-default">
                <span className="relative flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-medaan-accent opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-medaan-accent group-hover:bg-medaan-secondary transition-colors"></span>
                </span>
                <span className="text-medaan-gold font-bold tracking-[0.3em] text-sm uppercase group-hover:text-white transition-colors">The Ultimate Esports Platform</span>
              </div>
            </div>

            {/* Main Title - SPREAD OUT */}
            <div className="mb-12 animate-zoom-in w-full">
               <h1 className="font-display font-black text-white uppercase drop-shadow-2xl flex flex-col w-full">
                {/* Responsive massive text that fills width but isn't squeezed */}
                <span className="text-6xl md:text-8xl lg:text-[9rem] xl:text-[11rem] leading-[0.9] text-transparent bg-clip-text bg-gradient-to-br from-white via-gray-200 to-gray-500 tracking-wide hover:tracking-widest transition-all duration-700">
                  Medaan
                </span>
                <span className="text-6xl md:text-8xl lg:text-[9rem] xl:text-[11rem] leading-[0.9] text-medaan-primary relative tracking-widest mt-2 md:mt-4">
                  ESPORTS
                  <span className="absolute inset-0 text-transparent bg-clip-text bg-gradient-to-r from-medaan-primary via-medaan-secondary to-medaan-primary animate-pulse opacity-50 blur-xl">ESPORTS</span>
                </span>
              </h1>
            </div>

            {/* Subtitle - Wide and Readable */}
            <div className="w-full max-w-4xl border-l-4 border-medaan-accent pl-8 py-2 mb-16 animate-fade-in-up delay-100 bg-gradient-to-r from-black/50 to-transparent backdrop-blur-sm">
              <p className="text-gray-200 text-xl md:text-3xl font-light leading-relaxed tracking-wide">
                Dominate the arena. <span className="text-white font-bold">Compete</span> in daily scrims, join high-stakes <span className="text-medaan-secondary font-bold">tournaments</span>, and build your legacy.
              </p>
            </div>

            {/* CTAs - Wide spacing */}
            <div className="flex flex-col sm:flex-row gap-8 animate-fade-in-up delay-200 w-full">
              <Link to="/tournaments" className="w-full sm:w-auto">
                <button className="w-full sm:w-auto px-12 py-6 bg-medaan-primary text-white font-display text-2xl uppercase tracking-[0.15em] skew-x-[-12deg] hover:bg-medaan-primary/90 hover:scale-105 transition-all duration-300 shadow-[0_0_40px_rgba(91,44,247,0.5)] border border-white/10 group relative overflow-hidden">
                  <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 bg-gradient-to-r from-transparent via-white/20 to-transparent"></div>
                  <span className="skew-x-[12deg] inline-block">Join Tournaments</span>
                </button>
              </Link>
              <Link to="/about" className="w-full sm:w-auto">
                <button className="w-full sm:w-auto px-12 py-6 bg-transparent border border-white/30 text-white font-display text-2xl uppercase tracking-[0.15em] skew-x-[-12deg] hover:border-medaan-gold hover:text-medaan-gold transition-all duration-300 hover:bg-white/5 relative overflow-hidden group">
                  <div className="absolute inset-0 bg-medaan-gold/10 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
                  <span className="skew-x-[12deg] inline-block relative z-10">Discover More</span>
                </button>
              </Link>
            </div>
          </div>

        </div>
        
        {/* Scroll Indicator */}
        <div className="absolute bottom-12 right-12 animate-bounce-gentle flex items-center gap-4 opacity-60 hidden lg:flex">
          <span className="text-xs uppercase tracking-[0.4em] text-white font-bold">Scroll Down</span>
          <div className="h-[1px] w-24 bg-gradient-to-r from-white to-transparent"></div>
        </div>
      </section>

      {/* ------------------- STATS HUD ------------------- */}
      <div className="border-y border-white/10 bg-[#020203] relative z-20">
        <div className="w-full px-6 md:px-12 lg:px-24">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-white/10 border-x border-white/10">
            {[
              { label: 'Active Players', value: '10k+', color: 'text-medaan-secondary' },
              { label: 'Tournaments', value: '30+', color: 'text-medaan-primary' },
              { label: 'Prize Pool', value: '3 Lakh+', color: 'text-medaan-gold' },
              { label: 'Pro Teams', value: '1800+', color: 'text-medaan-accent' },
            ].map((stat, idx) => (
              <ScrollReveal key={idx} animation="animate-fade-in-up" delay={`${idx * 100}ms`}>
                <div className="py-10 px-8 text-left group hover:bg-white/5 transition-colors cursor-default relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-20 h-20 bg-white/5 rounded-bl-full -translate-y-full translate-x-full group-hover:translate-y-0 group-hover:translate-x-0 transition-transform duration-500"></div>
                  <p className={`text-5xl md:text-6xl font-display font-black ${stat.color} mb-3 drop-shadow-lg tracking-tight`}>{stat.value}</p>
                  <p className="text-sm text-gray-400 uppercase tracking-[0.3em] font-bold group-hover:text-white transition-colors">{stat.label}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>

      {/* ------------------- FEATURED TOURNAMENTS ------------------- */}
      <section className="py-32 relative bg-[#07070A]">
        {/* Full width background decoration */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#0a0a0a_1px,transparent_1px),linear-gradient(to_bottom,#0a0a0a_1px,transparent_1px)] bg-[size:6rem_6rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-30"></div>

        <div className="w-full px-6 md:px-12 lg:px-24 relative z-10">
          <ScrollReveal animation="animate-slide-in-left">
            <div className="flex flex-col lg:flex-row justify-between items-end mb-20 gap-8 border-b border-white/10 pb-10">
              <div className="max-w-5xl">
                <span className="text-medaan-accent font-bold tracking-[0.2em] text-sm uppercase mb-4 block">Live Action</span>
                <h2 className="font-display text-6xl md:text-8xl font-black uppercase text-white leading-[0.9] tracking-tight">
                  Featured <span className="text-transparent bg-clip-text bg-gradient-to-r from-medaan-primary to-medaan-secondary">Battles</span>
                </h2>
              </div>
              <Link to="/tournaments" className="group flex items-center gap-4 px-8 py-4 border border-white/20 hover:border-medaan-primary hover:bg-medaan-primary/10 transition-all duration-300 rounded-none skew-x-[-10deg] whitespace-nowrap">
                <span className="text-base font-bold uppercase tracking-widest text-white skew-x-[10deg]">View All Events</span>
                <svg className="w-5 h-5 text-medaan-primary group-hover:translate-x-2 transition-transform skew-x-[10deg]" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
              </Link>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {featuredTournaments.map((t, idx) => (
              <ScrollReveal key={t.id} animation="animate-fade-in-up" delay={`${idx * 150}ms`}>
                <div className="group relative bg-[#0F0F13] border border-white/5 overflow-hidden transition-all duration-500 hover:border-medaan-primary/50 hover:shadow-2xl hover:shadow-medaan-primary/10 hover:-translate-y-2">
                  
                  {/* Image */}
                  <div className="h-72 relative overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0F0F13] via-transparent to-transparent z-10"></div>
                    <img src={t.image} alt={t.title} className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700" />
                    
                    <div className="absolute top-0 left-0 p-6 z-20 w-full flex justify-between items-start">
                       <span className={`px-4 py-2 text-xs font-bold uppercase tracking-widest border backdrop-blur-md ${
                         t.status === TournamentStatus.ONGOING 
                           ? 'bg-medaan-accent/90 border-medaan-accent text-white animate-pulse' 
                           : t.status === TournamentStatus.UPCOMING
                             ? 'bg-medaan-gold/90 border-medaan-gold text-black'
                             : 'bg-black/70 border-white/20 text-white'
                       }`}>
                         {t.status}
                       </span>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-8 relative z-20">
                    <h3 className="font-display text-4xl font-bold text-white mb-4 uppercase leading-[0.9] group-hover:text-medaan-primary transition-colors">{t.title}</h3>
                    <div className="w-16 h-1 bg-medaan-secondary mb-6 group-hover:w-full transition-all duration-500"></div>
                    
                    <div className="grid grid-cols-2 gap-6 mb-8">
                      <div>
                        <p className="text-xs text-gray-500 uppercase tracking-widest mb-2">Game Title</p>
                        <p className="text-white font-bold text-lg">{t.game}</p>
                      </div>
                      <div>
                         <p className="text-xs text-gray-500 uppercase tracking-widest mb-2">Date</p>
                         <p className="text-white font-bold text-lg">{t.date}</p>
                      </div>
                    </div>
                    
                    <div className="flex justify-between items-end">
                      <div>
                        <p className="text-xs text-medaan-primary uppercase tracking-widest mb-1 font-bold">Prize Pool</p>
                        <p className="font-display text-3xl text-white">{t.prizePool}</p>
                      </div>
                      <Link to="/contact">
                        <Button size="md" variant={t.status === TournamentStatus.COMPLETED ? 'outline' : 'primary'} className="rounded-none skew-x-[-10deg]" as="div">
                          <span className="skew-x-[10deg] tracking-widest uppercase text-sm font-bold">{t.status === TournamentStatus.COMPLETED ? 'Results' : 'Register'}</span>
                        </Button>
                      </Link>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ------------------- ECOSYSTEM / SERVICES ------------------- */}
      <section className="py-32 relative overflow-hidden bg-black">
        <div className="w-full px-6 md:px-12 lg:px-24 relative z-10">
          <div className="flex flex-col xl:flex-row gap-20 mb-20">
            <div className="xl:w-1/3">
               <ScrollReveal animation="animate-slide-in-left">
                 <span className="text-medaan-gold font-bold uppercase tracking-[0.3em] text-sm mb-6 block">The Ecosystem</span>
                 <h2 className="font-display text-6xl md:text-7xl font-black uppercase text-white leading-none mb-8">
                   Everything you need to <span className="text-transparent bg-clip-text bg-gradient-to-r from-medaan-primary to-medaan-accent">Go Pro</span>
                 </h2>
                 <p className="text-gray-400 text-xl leading-relaxed mb-10 font-light">
                   Medani Esports is more than a platform. It's a complete ecosystem designed to take you from amateur to professional through structured competition and support.
                 </p>
                 <Link to="/services">
                   <Button variant="outline" size="lg" className="rounded-none skew-x-[-10deg] border-medaan-secondary text-medaan-secondary hover:bg-medaan-secondary hover:text-black py-4 px-10">
                     <span className="skew-x-[10deg] tracking-widest uppercase">Explore Services</span>
                   </Button>
                 </Link>
               </ScrollReveal>
            </div>

            <div className="xl:w-2/3 grid grid-cols-1 md:grid-cols-2 gap-8">
              {SERVICES.map((service, idx) => (
                <ScrollReveal key={idx} animation="animate-zoom-in" delay={`${idx * 150}ms`}>
                  <div className="group bg-[#0A0A0E] p-10 border border-white/5 hover:border-medaan-primary transition-all hover:bg-white/[0.03] flex flex-col justify-between h-full relative overflow-hidden">
                    {/* Hover Glow Background */}
                    <div className="absolute -right-10 -bottom-10 w-40 h-40 bg-medaan-primary/10 rounded-full blur-3xl group-hover:bg-medaan-primary/20 transition-all duration-500"></div>
                    
                    <div className="relative z-10">
                      <div className="flex justify-between items-start mb-8">
                        <div className="w-14 h-14 bg-white/5 rounded-none skew-x-[-10deg] flex items-center justify-center group-hover:bg-medaan-primary group-hover:text-white transition-colors border border-white/10 group-hover:scale-110 duration-300 shadow-lg">
                          <span className="font-display text-2xl font-bold skew-x-[10deg]">{idx + 1}</span>
                        </div>
                        <span className="text-white/20 group-hover:text-medaan-primary/50 transition-colors transform group-hover:rotate-12 duration-300">
                          <svg className="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
                        </span>
                      </div>
                      <h3 className="font-display text-3xl font-bold text-white mb-4 uppercase group-hover:text-medaan-secondary transition-colors tracking-wide">{service.title}</h3>
                      <p className="text-gray-500 text-base leading-relaxed">{service.description}</p>
                    </div>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ------------------- PARTNERS ------------------- */}
      <section className="py-24 border-t border-white/5 bg-[#050505]">
        <div className="w-full px-6 md:px-12 lg:px-24">
           <ScrollReveal>
             <div className="flex flex-col items-center justify-center gap-12 text-center">
               <div className="max-w-xl mb-8">
                 <h4 className="font-display text-5xl text-white uppercase mb-4 tracking-tight">Our Partners</h4>
                 <p className="text-gray-500 text-lg tracking-wide font-light">Brands powering the next generation of esports athletes.</p>
               </div>
               
               <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16 opacity-80 hover:opacity-100 transition-opacity">
                 {PARTNERS.map((partner) => (
                    <div key={partner.id} className="flex flex-col items-center gap-4 group cursor-pointer transition-all duration-500 hover:scale-105">
                      <div className="w-16 h-16 md:w-20 md:h-20 bg-white rounded-full flex items-center justify-center shadow-[0_0_20px_rgba(255,255,255,0.1)] group-hover:shadow-[0_0_40px_rgba(255,255,255,0.4)] transition-shadow">
                          {partner.logo ? (
                              <img src={partner.logo} alt={partner.name} className="w-full h-full object-cover rounded-full" />
                          ) : (
                              <span className="text-black font-black text-xl md:text-2xl">{partner.name.charAt(0)}</span>
                          )}
                      </div>
                      <span className="font-display text-lg md:text-xl font-bold text-white tracking-widest uppercase">{partner.name}</span>
                    </div>
                 ))}
               </div>
             </div>
           </ScrollReveal>
        </div>
      </section>

       {/* ------------------- COLLABORATIONS ------------------- */}
       <section className="py-24 border-t border-white/5 bg-[#07070A]">
        <div className="w-full px-6 md:px-12 lg:px-24">
           <ScrollReveal>
             <div className="flex flex-col items-center justify-center gap-12 text-center">
               <div className="max-w-xl mb-8">
                 <h4 className="font-display text-4xl text-white uppercase mb-4 tracking-tight">Collaborations</h4>
                 <p className="text-gray-500 text-lg tracking-wide font-light">Working together with key players in the industry.</p>
               </div>
               
               <div className="flex flex-wrap justify-center items-center gap-8 md:gap-12 opacity-80 hover:opacity-100 transition-opacity">
                 {COLLABORATIONS.map((collab) => (
                    <div key={collab.id} className="flex items-center gap-2 group cursor-pointer transition-all duration-300 hover:text-medaan-secondary">
                      <span className="w-2 h-2 bg-medaan-accent rounded-full"></span>
                      <span className="font-bold text-lg text-gray-300 group-hover:text-white tracking-wider uppercase">{collab.name}</span>
                    </div>
                 ))}
               </div>
             </div>
           </ScrollReveal>
        </div>
      </section>

      {/* ------------------- FINAL CTA ------------------- */}
      <section className="py-40 relative overflow-hidden flex items-center">
        {/* Background Effects */}
        <div className="absolute inset-0 bg-medaan-bg"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-medaan-primary/10 via-transparent to-transparent"></div>
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-10"></div>
        
        <div className="w-full px-6 md:px-12 lg:px-24 relative z-10">
          <ScrollReveal animation="animate-fade-in-up">
            <div className="max-w-6xl">
              <h2 className="font-display text-7xl md:text-9xl font-black text-white mb-10 uppercase leading-[0.85] tracking-tight">
                Ready to <br/>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-medaan-accent to-red-600">Dominate?</span>
              </h2>
              <div className="flex flex-col md:flex-row items-start gap-12 mt-16">
                 <p className="text-gray-400 text-2xl max-w-2xl font-light leading-relaxed">
                   Join thousands of gamers competing daily for glory and rewards. Your journey to pro starts here.
                 </p>
                 <Link to="/tournaments">
                  <button className="px-16 py-8 bg-medaan-accent hover:bg-red-600 text-white font-display text-3xl uppercase tracking-widest skew-x-[-10deg] shadow-[0_0_40px_rgba(255,46,99,0.5)] transition-all hover:scale-105 border border-white/20 group relative overflow-hidden">
                    <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
                    <span className="skew-x-[10deg] relative z-10">Start Competing Now</span>
                  </button>
                </Link>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
};

export default Home;