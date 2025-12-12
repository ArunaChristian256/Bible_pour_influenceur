import React from 'react';
import { BookOpen, Check } from 'lucide-react';

export const AnnualPlan: React.FC = () => {
  const weekDays = ['L', 'M', 'M', 'J', 'V', 'S', 'D'];
  const currentDay = 3; // Wednesday

  return (
    <div className="h-full bg-gray-50 flex flex-col pb-24">
      <div className="bg-white p-6 pt-12 shadow-sm rounded-b-3xl z-10">
        <h2 className="text-2xl font-heading font-bold text-gray-800 mb-2">Plan Jeunesse</h2>
        <p className="text-gray-500 text-sm mb-6">Objectif : Lire le Nouveau Testament en 1 an.</p>
        
        {/* Calendar Strip */}
        <div className="flex justify-between items-center mb-2">
          {weekDays.map((day, index) => {
            const isToday = index === currentDay;
            const isPast = index < currentDay;
            return (
              <div key={index} className="flex flex-col items-center gap-2">
                <span className="text-xs font-bold text-gray-400">{day}</span>
                <div className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold border-2 transition-all
                  ${isToday 
                    ? 'bg-brand-gold border-brand-gold text-white shadow-lg scale-110' 
                    : isPast 
                      ? 'bg-green-100 border-green-100 text-green-600'
                      : 'bg-white border-gray-100 text-gray-400'
                  }`}
                >
                  {isPast ? <Check size={16} /> : 12 + index}
                </div>
              </div>
            )
          })}
        </div>
      </div>

      <div className="flex-1 p-6 overflow-y-auto space-y-4">
        <h3 className="font-bold text-gray-800 ml-1">Lecture d'aujourd'hui</h3>
        
        <div className="bg-white p-5 rounded-2xl shadow-sm border-l-4 border-brand-purple flex items-center justify-between">
          <div>
            <h4 className="font-bold text-lg text-gray-800">Matthieu 5</h4>
            <p className="text-sm text-gray-500">Les Béatitudes</p>
          </div>
          <button className="bg-brand-purple/10 text-brand-purple px-4 py-2 rounded-lg font-bold text-sm hover:bg-brand-purple hover:text-white transition-colors">
            Lire
          </button>
        </div>

        <div className="bg-white p-5 rounded-2xl shadow-sm border-l-4 border-brand-blue flex items-center justify-between opacity-70">
          <div>
            <h4 className="font-bold text-lg text-gray-800">Psaume 23</h4>
            <p className="text-sm text-gray-500">L'Éternel est mon berger</p>
          </div>
          <button className="text-gray-400 px-4 py-2 rounded-lg font-bold text-sm border border-gray-200">
            Fait
          </button>
        </div>

        <div className="mt-6 bg-gradient-to-br from-indigo-900 to-purple-900 rounded-2xl p-6 text-white text-center">
            <BookOpen size={32} className="mx-auto mb-3 text-brand-gold" />
            <h4 className="font-bold text-lg mb-2">Tu es à jour !</h4>
            <p className="text-indigo-200 text-sm">Continue comme ça, ta constance inspire.</p>
        </div>
      </div>
    </div>
  );
};