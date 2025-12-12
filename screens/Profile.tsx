import React from 'react';
import { Settings, Award, Zap, Book } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';

export const Profile: React.FC = () => {
  const data = [
    { name: 'L', mins: 15 },
    { name: 'M', mins: 30 },
    { name: 'M', mins: 45 },
    { name: 'J', mins: 20 },
    { name: 'V', mins: 10 },
    { name: 'S', mins: 60 },
    { name: 'D', mins: 25 },
  ];

  return (
    <div className="h-full bg-gray-50 pb-24 overflow-y-auto">
      {/* Header Profile */}
      <div className="bg-white p-6 pt-12 rounded-b-3xl shadow-sm mb-6">
        <div className="flex justify-between items-start mb-6">
          <h2 className="text-2xl font-heading font-bold text-gray-800">Mon Profil</h2>
          <button className="p-2 bg-gray-100 rounded-full hover:bg-gray-200">
            <Settings size={20} className="text-gray-600" />
          </button>
        </div>

        <div className="flex items-center gap-4">
          <div className="w-20 h-20 rounded-full border-4 border-brand-purple p-1">
            <img 
              src="https://picsum.photos/seed/profile/200/200" 
              alt="Profile" 
              className="w-full h-full rounded-full object-cover"
            />
          </div>
          <div>
            <h3 className="text-xl font-bold text-gray-800">Christian Dupond</h3>
            <p className="text-sm text-gray-500">Disciple en progression</p>
            <div className="flex gap-2 mt-2">
              <span className="bg-purple-100 text-purple-700 text-xs px-2 py-1 rounded-md font-bold">Lvl 5</span>
              <span className="bg-brand-gold/20 text-yellow-700 text-xs px-2 py-1 rounded-md font-bold">Premium</span>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Chart */}
      <div className="px-6 mb-6">
        <h3 className="font-bold text-gray-800 mb-4 flex items-center gap-2">
          <Zap size={18} className="text-brand-gold fill-brand-gold" /> Activité (minutes)
        </h3>
        <div className="bg-white p-4 rounded-2xl shadow-sm h-64 border border-gray-100">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data}>
              <XAxis dataKey="name" tick={{fontSize: 12, fill: '#9CA3AF'}} axisLine={false} tickLine={false} />
              <YAxis hide />
              <Tooltip 
                cursor={{fill: 'transparent'}}
                contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)' }}
              />
              <Bar dataKey="mins" radius={[6, 6, 6, 6]}>
                {data.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.mins > 40 ? '#8B5CF6' : '#E5E7EB'} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Badges */}
      <div className="px-6 mb-6">
        <h3 className="font-bold text-gray-800 mb-4 flex items-center gap-2">
          <Award size={18} className="text-brand-blue" /> Mes Badges
        </h3>
        <div className="grid grid-cols-3 gap-3">
          <div className="bg-white p-3 rounded-xl shadow-sm border border-gray-100 flex flex-col items-center text-center gap-2">
            <div className="w-10 h-10 bg-yellow-100 rounded-full flex items-center justify-center text-xl">🔥</div>
            <span className="text-xs font-bold text-gray-700">7 Jours</span>
          </div>
          <div className="bg-white p-3 rounded-xl shadow-sm border border-gray-100 flex flex-col items-center text-center gap-2">
            <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center text-xl">📚</div>
            <span className="text-xs font-bold text-gray-700">Erudit</span>
          </div>
          <div className="bg-gray-100 p-3 rounded-xl flex flex-col items-center text-center gap-2 opacity-60 grayscale">
            <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center text-xl">🚀</div>
            <span className="text-xs font-bold text-gray-500">Mission</span>
          </div>
        </div>
      </div>

       {/* Settings List */}
       <div className="px-6 pb-6">
        <div className="bg-white rounded-2xl shadow-sm overflow-hidden border border-gray-100">
           <button className="w-full p-4 flex items-center justify-between hover:bg-gray-50 text-left border-b border-gray-50">
              <div className="flex items-center gap-3">
                 <Book size={18} className="text-gray-400" />
                 <span className="text-sm font-medium text-gray-700">Version de Bible</span>
              </div>
              <span className="text-xs text-brand-purple font-bold">Louis Segond 1910</span>
           </button>
           <button className="w-full p-4 flex items-center justify-between hover:bg-gray-50 text-left">
              <div className="flex items-center gap-3">
                 <Settings size={18} className="text-gray-400" />
                 <span className="text-sm font-medium text-gray-700">Notifications</span>
              </div>
              <span className="w-2 h-2 bg-red-500 rounded-full"></span>
           </button>
        </div>
       </div>

    </div>
  );
};