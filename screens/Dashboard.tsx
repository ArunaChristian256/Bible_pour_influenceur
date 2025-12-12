import React from 'react';
import { Flame, Play, MessageCircle, Calendar, Users, Trophy } from 'lucide-react';
import { Screen } from '../types';

interface DashboardProps {
  onNavigate: (screen: Screen) => void;
}

export const Dashboard: React.FC<DashboardProps> = ({ onNavigate }) => {
  return (
    <div className="h-full overflow-y-auto pb-24 bg-gray-50">
      {/* Header */}
      <header className="p-6 pt-12 bg-white rounded-b-3xl shadow-sm">
        <div className="flex justify-between items-start mb-4">
          <div>
            <p className="text-gray-500 font-medium">Bonjour, <span className="text-brand-purple font-bold">Christian</span> 👋</p>
            <h1 className="text-2xl font-heading font-bold text-gray-800 mt-1">Prêt à influencer ?</h1>
          </div>
          <div className="bg-orange-100 text-orange-600 px-3 py-1 rounded-full flex items-center gap-1 font-bold text-sm">
            <Flame size={16} className="fill-orange-600" />
            <span>12 Jours</span>
          </div>
        </div>

        {/* Daily Progress Card */}
        <div className="bg-gradient-to-r from-brand-purple to-indigo-600 rounded-2xl p-6 text-white shadow-lg shadow-indigo-200 relative overflow-hidden">
          <div className="absolute right-0 top-0 w-32 h-32 bg-white/10 rounded-full blur-2xl -mr-10 -mt-10"></div>
          
          <div className="relative z-10">
            <div className="flex justify-between items-center mb-4">
              <span className="bg-white/20 px-3 py-1 rounded-full text-xs font-semibold backdrop-blur-sm">Méditation du jour</span>
              <Trophy size={18} className="text-brand-gold fill-brand-gold" />
            </div>
            <h2 className="text-xl font-bold mb-2">La force de la douceur</h2>
            <p className="text-indigo-100 text-sm mb-4">Proverbes 15:1 • 5 min</p>
            
            <button 
              onClick={() => onNavigate(Screen.MEDITATION)}
              className="bg-white text-indigo-600 w-full py-3 rounded-xl font-bold flex items-center justify-center gap-2 shadow-md active:scale-95 transition-transform"
            >
              <Play size={18} className="fill-indigo-600" />
              Commencer
            </button>
          </div>
        </div>
      </header>

      {/* Stats Row */}
      <div className="grid grid-cols-2 gap-4 px-6 mt-6">
        <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 flex flex-col items-center text-center">
          <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center text-green-600 mb-2">
            <Calendar size={20} />
          </div>
          <span className="text-2xl font-bold text-gray-800">85%</span>
          <span className="text-xs text-gray-500">Hebdomadaire</span>
        </div>
        <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 flex flex-col items-center text-center">
          <div className="w-10 h-10 rounded-full bg-purple-100 flex items-center justify-center text-purple-600 mb-2">
            <Trophy size={20} />
          </div>
          <span className="text-lg font-bold text-gray-800">Disciple</span>
          <span className="text-xs text-gray-500">Niveau actuel</span>
        </div>
      </div>

      {/* Quick Actions Grid */}
      <div className="px-6 mt-6">
        <h3 className="font-heading font-bold text-gray-800 text-lg mb-4">Raccourcis</h3>
        <div className="grid grid-cols-2 gap-4">
          <button 
            onClick={() => onNavigate(Screen.CHAT)}
            className="p-4 bg-white rounded-2xl border border-gray-100 shadow-sm flex flex-col gap-3 hover:border-brand-blue/50 transition-colors text-left group"
          >
            <div className="w-10 h-10 rounded-full bg-blue-50 text-brand-blue flex items-center justify-center group-hover:scale-110 transition-transform">
              <MessageCircle size={20} />
            </div>
            <div>
              <span className="block font-bold text-gray-800">Mini GPT</span>
              <span className="text-xs text-gray-500">Pose ta question</span>
            </div>
          </button>

          <button 
            onClick={() => onNavigate(Screen.PLAN)}
            className="p-4 bg-white rounded-2xl border border-gray-100 shadow-sm flex flex-col gap-3 hover:border-pink-500/50 transition-colors text-left group"
          >
            <div className="w-10 h-10 rounded-full bg-pink-50 text-pink-500 flex items-center justify-center group-hover:scale-110 transition-transform">
              <Calendar size={20} />
            </div>
            <div>
              <span className="block font-bold text-gray-800">Plan annuel</span>
              <span className="text-xs text-gray-500">Suivre la lecture</span>
            </div>
          </button>

           <button 
            onClick={() => onNavigate(Screen.COMMUNITY)}
            className="col-span-2 p-4 bg-gradient-to-r from-teal-400 to-emerald-500 rounded-2xl shadow-md flex items-center justify-between text-white group"
          >
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center backdrop-blur-sm group-hover:scale-110 transition-transform">
                <Users size={20} />
              </div>
              <div>
                <span className="block font-bold">Communauté</span>
                <span className="text-xs text-teal-100">Rejoindre le challenge du mois</span>
              </div>
            </div>
            <div className="bg-white/20 px-3 py-1 rounded-full text-xs font-bold backdrop-blur-sm">
              Nouveau
            </div>
          </button>
        </div>
      </div>
    </div>
  );
};