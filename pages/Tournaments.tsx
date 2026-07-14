import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { TOURNAMENTS } from '../constants';
import Button from '../components/Button';
import ScrollReveal from '../components/ScrollReveal';
import { TournamentStatus } from '../types';

const Tournaments: React.FC = () => {
  const [filter, setFilter] = useState<TournamentStatus | 'ALL'>('ALL');

  const filteredTournaments = filter === 'ALL' 
    ? TOURNAMENTS 
    : TOURNAMENTS.filter(t => t.status === filter);

  const getStatusColor = (status: TournamentStatus) => {
    switch(status) {
      case TournamentStatus.UPCOMING: return 'text-medaan-secondary border-medaan-secondary';
      case TournamentStatus.ONGOING: return 'text-medaan-accent border-medaan-accent animate-pulse';
      case TournamentStatus.COMPLETED: return 'text-gray-400 border-gray-400';
    }
  };

  return (
    <div className="py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-4">
        <ScrollReveal animation="animate-slide-in-left">
          <div>
             <h1 className="font-display text-4xl font-bold mb-2">Tournaments</h1>
             <p className="text-gray-400">Compete, Win, Conquer. Join the action today.</p>
          </div>
        </ScrollReveal>
        
        <ScrollReveal animation="animate-fade-in" delay="200ms">
          <div className="flex gap-2 bg-white/5 p-1 rounded-full">
            {['ALL', TournamentStatus.UPCOMING, TournamentStatus.ONGOING, TournamentStatus.COMPLETED].map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f as any)}
                className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all ${filter === f ? 'bg-white text-black' : 'text-gray-400 hover:text-white'}`}
              >
                {f}
              </button>
            ))}
          </div>
        </ScrollReveal>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredTournaments.map((tournament, idx) => (
          <ScrollReveal key={tournament.id} animation="animate-fade-in-up" delay={`${idx * 100}ms`}>
            <div className="group bg-gray-900 border border-white/5 rounded-2xl overflow-hidden hover:border-medaan-primary/50 transition-all duration-300 hover:shadow-2xl hover:shadow-medaan-primary/10 hover:-translate-y-2">
              <div className="h-48 overflow-hidden relative">
                <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors z-10"></div>
                <img src={tournament.image} alt={tournament.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                <div className="absolute top-4 right-4 px-3 py-1 bg-black/80 backdrop-blur rounded-full border border-white/10 z-20">
                   <span className={`text-xs font-bold uppercase tracking-wider ${getStatusColor(tournament.status).split(' ')[0]}`}>
                     {tournament.status}
                   </span>
                </div>
              </div>
              
              <div className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <div>
                     <h3 className="font-display text-xl font-bold text-white mb-1 group-hover:text-medaan-secondary transition-colors">{tournament.title}</h3>
                     <p className="text-gray-400 text-sm">{tournament.game}</p>
                  </div>
                </div>
                
                <div className="flex justify-between items-center py-4 border-t border-white/5 border-b mb-6">
                  <div>
                    <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">Prize Pool</p>
                    <p className="font-bold text-medaan-accent">{tournament.prizePool}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">Date</p>
                    <p className="font-bold text-white">{new Date(tournament.date).toLocaleDateString()}</p>
                  </div>
                </div>

                {tournament.status === TournamentStatus.COMPLETED ? (
                  <Link to="/contact" className="block w-full">
                    <Button fullWidth variant="outline" as="div">
                      View Results
                    </Button>
                  </Link>
                ) : (
                  <Link to="/contact" className="block w-full">
                    <Button fullWidth variant="primary" as="div">
                      Register Now
                    </Button>
                  </Link>
                )}
              </div>
            </div>
          </ScrollReveal>
        ))}
      </div>
    </div>
  );
};

export default Tournaments;