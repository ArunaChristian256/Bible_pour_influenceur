import React from 'react';
import { Home, Book, MessageCircle, Users, User } from 'lucide-react';
import { Screen } from '../types';

interface BottomNavProps {
  currentScreen: Screen;
  onNavigate: (screen: Screen) => void;
}

export const BottomNav: React.FC<BottomNavProps> = ({ currentScreen, onNavigate }) => {
  const navItems = [
    { screen: Screen.DASHBOARD, icon: Home, label: 'Accueil' },
    { screen: Screen.BIBLE, icon: Book, label: 'Bible' },
    { screen: Screen.CHAT, icon: MessageCircle, label: 'Coach', highlight: true },
    { screen: Screen.COMMUNITY, icon: Users, label: 'Social' },
    { screen: Screen.PROFILE, icon: User, label: 'Profil' },
  ];

  return (
    <div className="absolute bottom-0 left-0 right-0 bg-white border-t border-gray-100 px-4 py-2 pb-6 flex justify-between items-end z-50">
      {navItems.map((item) => {
        const isActive = currentScreen === item.screen;
        const Icon = item.icon;
        
        if (item.highlight) {
          return (
            <button
              key={item.label}
              onClick={() => onNavigate(item.screen)}
              className="relative -top-5 flex flex-col items-center justify-center"
            >
              <div className={`w-14 h-14 rounded-full flex items-center justify-center shadow-lg transition-transform active:scale-95 ${isActive ? 'bg-brand-dark text-white ring-4 ring-brand-blue/30' : 'bg-brand-purple text-white'}`}>
                <Icon size={24} />
              </div>
              <span className="text-xs font-semibold text-brand-purple mt-1">{item.label}</span>
            </button>
          );
        }

        return (
          <button
            key={item.label}
            onClick={() => onNavigate(item.screen)}
            className={`flex flex-col items-center justify-center p-2 transition-colors ${isActive ? 'text-brand-purple' : 'text-gray-400 hover:text-gray-600'}`}
          >
            <Icon size={24} strokeWidth={isActive ? 2.5 : 2} />
            <span className={`text-[10px] font-medium mt-1 ${isActive ? 'text-brand-purple' : 'text-gray-400'}`}>{item.label}</span>
          </button>
        );
      })}
    </div>
  );
};