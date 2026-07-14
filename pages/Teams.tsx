import React from 'react';
import { TEAMS, COMPANY_DETAILS } from '../constants';
import ScrollReveal from '../components/ScrollReveal';

const Teams: React.FC = () => {
  return (
    <div className="py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      
      {/* ------------------- MANAGEMENT SECTION ------------------- */}
      <ScrollReveal animation="animate-slide-in-left">
        <div className="mb-16 text-center">
            <h1 className="font-display text-4xl font-bold mb-4">Team Management</h1>
            <p className="text-gray-400 max-w-2xl mx-auto">The operational leadership driving our esports division.</p>
        </div>
      </ScrollReveal>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-24 max-w-5xl mx-auto">
        {COMPANY_DETAILS.management.map((manager, idx) => (
           <ScrollReveal key={idx} animation="animate-fade-in-up" delay={`${idx * 150}ms`}>
             <div className="bg-[#0F0F13] border border-white/10 p-8 rounded-2xl flex flex-col items-center text-center hover:border-medaan-primary/50 transition-all group h-full">
                <div className="w-32 h-32 rounded-full mb-6 overflow-hidden shadow-[0_0_20px_rgba(255,255,255,0.05)] group-hover:shadow-[0_0_20px_rgba(91,44,247,0.3)] transition-all border-2 border-white/10 group-hover:border-medaan-primary/50">
                    {(manager as any).image ? (
                        <img src={(manager as any).image} alt={manager.name} className="w-full h-full object-cover object-top team-avatar" />
                    ) : (
                        <div className="w-full h-full bg-white/5 flex items-center justify-center">
                             <span className="font-display text-3xl font-bold text-gray-500 group-hover:text-medaan-primary transition-colors">{manager.name.charAt(0)}</span>
                        </div>
                    )}
                </div>
                <h3 className="font-display text-2xl text-white mb-2">{manager.name}</h3>
                <p className="text-medaan-secondary text-xs font-bold uppercase tracking-widest mb-6 border-b border-white/10 pb-4 w-full">{manager.role}</p>
                <p className="text-gray-400 leading-relaxed font-light text-sm">{manager.bio}</p>
             </div>
           </ScrollReveal>
        ))}
      </div>

      <div className="border-t border-white/10 my-16"></div>

      {/* ------------------- ROSTER SECTION ------------------- */}
      <ScrollReveal animation="animate-slide-in-left">
        <div className="mb-12">
            <h1 className="font-display text-4xl font-bold mb-4">Official Lineups</h1>
            <p className="text-gray-400">Meet the elite players representing Medaan Esports.</p>
        </div>
      </ScrollReveal>
      
      <div className="space-y-12">
        {TEAMS.map((team, idx) => (
          <ScrollReveal key={team.id} animation="animate-fade-in-up" delay={`${idx * 200}ms`}>
            <div className="bg-gray-900/50 border border-white/10 rounded-2xl p-8 backdrop-blur-sm transition-all hover:bg-gray-900 hover:border-medaan-primary/30">
              <div className="flex flex-col md:flex-row items-center gap-8 mb-8">
                <img src={team.logo} alt={team.name} className="w-24 h-24 rounded-full border-4 border-medaan-primary shadow-[0_0_20px_rgba(91,44,247,0.3)]" />
                <div className="text-center md:text-left">
                  <h2 className="font-display text-3xl font-bold text-white mb-2">{team.name}</h2>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
                {team.roster.map((member) => (
                  <div key={member.id} className="bg-black/40 p-4 rounded-xl border border-white/5 hover:border-medaan-primary/50 transition-all hover:-translate-y-1 group team-member">
                    <div className="flex flex-col items-center text-center gap-3">
                      <div className="w-24 h-24 rounded-full overflow-hidden border-2 border-white/10 group-hover:border-medaan-secondary transition-all shadow-lg relative">
                         {member.image ? (
                             <img src={member.image} alt={member.name} className="w-full h-full object-cover object-top team-avatar" />
                         ) : (
                             <div className="w-full h-full bg-gradient-to-br from-gray-700 to-gray-800 flex items-center justify-center">
                                 <span className="font-bold text-gray-400 group-hover:text-white text-xl">{member.ign.charAt(0)}</span>
                             </div>
                         )}
                      </div>
                      <div>
                        <p className="font-bold text-white text-base group-hover:text-medaan-secondary transition-colors">{member.ign}</p>
                        <p className="text-xs text-gray-500 mb-1 team-name">{member.name}</p>
                        <p className="text-xs text-medaan-accent font-bold uppercase tracking-wider team-role">{member.role}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </ScrollReveal>
        ))}
      </div>
    </div>
  );
};

export default Teams;