import React, { useState } from 'react';
import { ArrowLeft, PlayCircle, CheckCircle, Share2, PauseCircle } from 'lucide-react';
import { Screen } from '../types';

interface MeditationProps {
  onBack: () => void;
}

export const Meditation: React.FC<MeditationProps> = ({ onBack }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isCompleted, setIsCompleted] = useState(false);

  return (
    <div className="h-full flex flex-col bg-white">
      {/* Top Image Area */}
      <div className="relative h-1/3 w-full">
        <img 
          src="https://picsum.photos/seed/meditationNature/800/600" 
          alt="Peaceful nature" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 to-white"></div>
        <button 
          onClick={onBack}
          className="absolute top-12 left-6 bg-white/30 backdrop-blur-md p-2 rounded-full text-white hover:bg-white/40 transition-colors"
        >
          <ArrowLeft size={24} />
        </button>
      </div>

      {/* Content Area */}
      <div className="flex-1 px-8 -mt-10 relative z-10 overflow-y-auto pb-24">
        <div className="bg-white rounded-3xl p-6 shadow-xl mb-6">
          <div className="flex justify-between items-center mb-4">
            <span className="text-brand-purple font-bold tracking-wider text-xs uppercase">Verset du jour</span>
            <button className="text-gray-400 hover:text-brand-blue">
              <Share2 size={20} />
            </button>
          </div>
          
          <h2 className="text-3xl font-heading font-bold text-gray-800 mb-4 leading-tight">
            "Une réponse douce calme la fureur..."
          </h2>
          <p className="text-gray-500 font-medium text-right">— Proverbes 15:1</p>
        </div>

        <div className="space-y-6">
          {/* Audio Player */}
          <div className="bg-gray-50 rounded-2xl p-4 flex items-center justify-between border border-gray-100">
            <div className="flex items-center gap-3">
              <button 
                onClick={() => setIsPlaying(!isPlaying)}
                className="w-12 h-12 rounded-full bg-brand-purple text-white flex items-center justify-center shadow-md active:scale-95 transition-transform"
              >
                {isPlaying ? <PauseCircle size={28} fill="currentColor" className="text-white"/> : <PlayCircle size={28} fill="currentColor" className="text-white"/>}
              </button>
              <div>
                <p className="font-bold text-gray-800 text-sm">Écouter la méditation</p>
                <p className="text-xs text-gray-500">4:20 • Audio guidé</p>
              </div>
            </div>
            <div className="h-8 w-24 flex items-center gap-1">
               {[...Array(6)].map((_, i) => (
                 <div key={i} className={`w-1 bg-brand-purple rounded-full ${isPlaying ? 'animate-pulse' : ''}`} style={{height: `${Math.random() * 100}%`}}></div>
               ))}
            </div>
          </div>

          {/* Explanation */}
          <div>
            <h3 className="font-bold text-gray-800 text-lg mb-2">Comprendre</h3>
            <p className="text-gray-600 leading-relaxed text-sm">
              Dans un monde où tout va vite et où les clashs sur les réseaux sont fréquents, la douceur est une super-puissance. 
              Répondre avec calme ne veut pas dire être faible, mais maîtriser sa force. Aujourd'hui, on regarde comment tes paroles peuvent changer l'atmosphère autour de toi.
            </p>
          </div>

          {/* Challenge */}
          <div className="bg-yellow-50 border border-yellow-100 rounded-2xl p-5">
            <h3 className="font-bold text-yellow-800 mb-2 flex items-center gap-2">
              ⚡ Challenge du jour
            </h3>
            <p className="text-yellow-700 text-sm">
              Aujourd'hui, si quelqu'un t'énerve (en vrai ou en ligne), prends 5 secondes avant de répondre et choisis un mot gentil à la place.
            </p>
          </div>

          {/* Complete Button */}
          <button 
            onClick={() => setIsCompleted(true)}
            disabled={isCompleted}
            className={`w-full py-4 rounded-xl font-bold flex items-center justify-center gap-2 transition-all ${
              isCompleted 
                ? 'bg-green-100 text-green-600 cursor-default' 
                : 'bg-brand-dark text-white shadow-lg active:scale-95'
            }`}
          >
            {isCompleted ? (
              <>
                <CheckCircle size={20} /> Médité !
              </>
            ) : (
              "Marquer comme médité"
            )}
          </button>
        </div>
      </div>
    </div>
  );
};