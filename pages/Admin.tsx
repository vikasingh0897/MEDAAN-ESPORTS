import React, { useState } from 'react';
import { TOURNAMENTS } from '../constants';
import Button from '../components/Button';

const Admin: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'tournaments' | 'teams'>('tournaments');

  return (
    <div className="py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto animate-fade-in">
      <div className="flex justify-between items-center mb-8">
        <h1 className="font-display text-3xl font-bold">Organizer Dashboard</h1>
        <Button size="sm" variant="secondary">Create New</Button>
      </div>

      <div className="flex gap-4 mb-8 border-b border-white/10">
        <button
          onClick={() => setActiveTab('tournaments')}
          className={`pb-4 px-2 font-medium text-sm transition-colors relative ${activeTab === 'tournaments' ? 'text-medaan-secondary' : 'text-gray-400 hover:text-white'}`}
        >
          Tournaments
          {activeTab === 'tournaments' && <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-medaan-secondary animate-fade-in"></div>}
        </button>
        <button
          onClick={() => setActiveTab('teams')}
          className={`pb-4 px-2 font-medium text-sm transition-colors relative ${activeTab === 'teams' ? 'text-medaan-secondary' : 'text-gray-400 hover:text-white'}`}
        >
          Teams
          {activeTab === 'teams' && <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-medaan-secondary animate-fade-in"></div>}
        </button>
      </div>

      <div className="bg-gray-900 border border-white/5 rounded-xl overflow-hidden animate-fade-in-up">
        {activeTab === 'tournaments' && (
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-black/50 text-gray-400 text-xs uppercase">
                <tr>
                  <th className="px-6 py-4">Title</th>
                  <th className="px-6 py-4">Game</th>
                  <th className="px-6 py-4">Date</th>
                  <th className="px-6 py-4">Status</th>
                  <th className="px-6 py-4">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {TOURNAMENTS.map((t) => (
                  <tr key={t.id} className="hover:bg-white/5 transition-colors">
                    <td className="px-6 py-4 font-medium text-white">{t.title}</td>
                    <td className="px-6 py-4 text-gray-400">{t.game}</td>
                    <td className="px-6 py-4 text-gray-400">{t.date}</td>
                    <td className="px-6 py-4">
                      <span className={`px-2 py-1 rounded text-xs font-bold ${t.status === 'Ongoing' ? 'bg-medaan-accent/20 text-medaan-accent' : 'bg-gray-800 text-gray-300'}`}>
                        {t.status}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <button className="text-medaan-secondary hover:underline text-sm mr-4">Edit</button>
                      <button className="text-red-500 hover:underline text-sm">Delete</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
        
        {activeTab === 'teams' && (
          <div className="p-8 text-center text-gray-400 animate-pulse">
            Team management module loading...
          </div>
        )}
      </div>
    </div>
  );
};

export default Admin;