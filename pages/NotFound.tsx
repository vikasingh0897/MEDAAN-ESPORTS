import React from 'react';
import { Link } from 'react-router-dom';
import ScrollReveal from '../components/ScrollReveal';

const NotFound: React.FC = () => {
  return (
    <div className="min-h-[80vh] bg-medaan-bg flex items-center justify-center px-4 relative overflow-hidden pt-20 pb-20">
      
      {/* Background Effects */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-b from-[#07070A] via-[#0A0A0E] to-black"></div>
        {/* Cyber Grid Pattern */}
        <div className="absolute inset-0 opacity-10 pointer-events-none" 
             style={{ 
               backgroundImage: 'linear-gradient(rgba(255, 46, 99, 0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(255, 46, 99, 0.3) 1px, transparent 1px)', 
               backgroundSize: '60px 60px',
               perspective: '1000px',
               transform: 'rotateX(60deg) scale(2) translateY(-10%)'
             }}>
        </div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-medaan-accent/10 rounded-full blur-[120px]"></div>
      </div>

      <div className="relative z-10 text-center w-full max-w-4xl mx-auto">
        <ScrollReveal animation="animate-zoom-in">
          {/* Glitch text effect container */}
          <div className="relative inline-block mb-6">
            <h1 className="font-display font-black text-[10rem] md:text-[15rem] leading-none text-transparent bg-clip-text bg-gradient-to-b from-white to-gray-600 drop-shadow-2xl select-none">
              404
            </h1>
            <h1 className="absolute top-0 left-1 font-display font-black text-[10rem] md:text-[15rem] leading-none text-medaan-accent opacity-50 mix-blend-screen animate-pulse select-none">
              404
            </h1>
            <h1 className="absolute top-0 -left-1 font-display font-black text-[10rem] md:text-[15rem] leading-none text-medaan-primary opacity-50 mix-blend-screen animate-pulse select-none" style={{ animationDelay: '0.2s' }}>
              404
            </h1>
          </div>
          
          <div className="mb-12">
            <span className="inline-block px-4 py-1 border border-medaan-accent/30 bg-medaan-accent/10 text-medaan-accent font-bold uppercase tracking-[0.3em] text-sm mb-6 rounded-none">Error Detected</span>
            <h2 className="text-3xl md:text-5xl font-display font-bold text-white uppercase tracking-wider mb-6">
              Player Out of Bounds
            </h2>
            <p className="text-gray-400 text-lg md:text-xl font-light max-w-2xl mx-auto">
              The page you are looking for has been moved, deleted, or never existed in this arena. Return to the safe zone.
            </p>
          </div>

          <div className="flex justify-center">
             <Link to="/">
              <button className="px-12 py-5 bg-medaan-primary hover:bg-medaan-primary/90 text-white font-display text-xl uppercase tracking-widest skew-x-[-12deg] shadow-[0_0_30px_rgba(91,44,247,0.4)] transition-all hover:scale-105 border border-white/20 group relative overflow-hidden">
                <div className="absolute inset-0 bg-white/20 translate-x-full group-hover:translate-x-0 transition-transform duration-300"></div>
                <span className="skew-x-[12deg] relative z-10 flex items-center gap-3">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" /></svg>
                  Back to Base
                </span>
              </button>
            </Link>
          </div>
        </ScrollReveal>
      </div>

    </div>
  );
};

export default NotFound;
