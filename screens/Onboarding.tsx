import React from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';

interface OnboardingProps {
  onComplete: () => void;
}

export const Onboarding: React.FC<OnboardingProps> = ({ onComplete }) => {
  return (
    <div className="h-full flex flex-col relative bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 text-white overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-[-20%] right-[-20%] w-80 h-80 bg-white/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-[-10%] left-[-10%] w-60 h-60 bg-brand-gold/20 rounded-full blur-3xl"></div>

      <div className="flex-1 flex flex-col items-center justify-center p-8 z-10">
        <div className="w-full aspect-square relative mb-8">
           <img 
            src="https://picsum.photos/seed/bibleReading/800/800" 
            alt="Reading" 
            className="w-full h-full object-cover rounded-3xl shadow-2xl rotate-3 border-4 border-white/20"
          />
          <div className="absolute -bottom-6 -right-4 bg-white text-brand-purple p-4 rounded-2xl shadow-xl flex items-center gap-2 animate-bounce">
            <Sparkles size={20} className="text-brand-gold fill-brand-gold" />
            <span className="font-heading font-bold text-lg">Inspirant !</span>
          </div>
        </div>

        <h1 className="text-4xl font-heading font-bold text-center leading-tight mb-4">
          Comprends.<br/>
          Médite.<br/>
          <span className="text-brand-gold">Influence.</span>
        </h1>
        
        <p className="text-white/80 text-center text-lg mb-8 max-w-xs">
          Ta dose quotidienne de sagesse pour briller dans ta génération.
        </p>

        <div className="w-full space-y-4">
          <button 
            onClick={onComplete}
            className="w-full bg-white text-brand-purple font-bold text-lg py-4 rounded-2xl shadow-lg border-b-4 border-gray-200 active:border-b-0 active:translate-y-1 transition-all flex items-center justify-center gap-2"
          >
            C'est parti ! <ArrowRight size={20} />
          </button>
          
          <button className="w-full bg-transparent border-2 border-white/30 text-white font-semibold text-lg py-3 rounded-2xl hover:bg-white/10 transition-colors">
            J'ai déjà un compte
          </button>
        </div>
      </div>
    </div>
  );
};