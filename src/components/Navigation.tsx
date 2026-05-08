import React from 'react';
import { Home, BarChart2, Trophy, Calendar, User } from 'lucide-react';
import { motion } from 'motion/react';

interface Props {
  activeTab: string;
  onTabChange: (tab: string) => void;
  isDarkMode: boolean;
}

const Navigation: React.FC<Props> = ({ activeTab, onTabChange, isDarkMode }) => {
  const tabs = [
    { id: 'home', icon: Home, label: 'Central' },
    { id: 'stats', icon: BarChart2, label: 'Scope' },
    { id: 'challenges', icon: Trophy, label: 'Vault' },
    { id: 'history', icon: Calendar, label: 'Archive' },
    { id: 'profile', icon: User, label: 'Bio' },
  ];

  return (
    <nav className="fixed bottom-10 left-1/2 -translate-x-1/2 w-[calc(100%-48px)] max-w-[400px] z-50">
      <div className={`h-20 rounded-[32px] p-2 flex items-center justify-between transition-all duration-500 relative overflow-hidden backdrop-blur-3xl border-2 ${isDarkMode ? 'bg-slate-900/60 border-white/5 shadow-[0_32px_64px_-16px_rgba(0,0,0,0.6)]' : 'bg-white/80 border-white shadow-[0_32px_64px_-16px_rgba(15,23,42,0.12)]'}`}>
        {/* Dynamic Glow Refraction */}
        <div className={`absolute inset-0 opacity-10 ${isDarkMode ? 'bg-gradient-to-tr from-sky-500/0 via-sky-500 to-sky-500/0' : 'bg-gradient-to-tr from-sky-400/0 via-sky-400 to-sky-400/0'}`} />
        
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          
          return (
            <button
              key={tab.id}
              onClick={() => onTabChange(tab.id)}
              className="flex-1 relative flex flex-col items-center justify-center h-full group outline-none"
            >
              <div className="relative z-10 flex flex-col items-center transition-transform duration-300 group-hover:scale-110">
                <Icon 
                  className={`w-5 h-5 transition-all duration-500 ${
                    isActive 
                      ? (isDarkMode ? 'text-sky-400 drop-shadow-[0_0_8px_rgba(56,189,248,0.5)]' : 'text-slate-950') 
                      : (isDarkMode ? 'text-slate-600 group-hover:text-slate-400' : 'text-slate-400 group-hover:text-slate-600')
                  }`} 
                  strokeWidth={isActive ? 2.5 : 2}
                />
                <span className={`text-[7px] font-black uppercase tracking-[0.4em] mt-2 transition-all duration-500 ${
                  isActive 
                    ? (isDarkMode ? 'text-sky-400' : 'text-slate-950') 
                    : 'text-slate-500 opacity-0 group-hover:opacity-40'
                }`}>
                  {tab.label}
                </span>
              </div>
              
              {isActive && (
                <motion.div
                  layoutId="activeTabIndicator"
                  className={`absolute bottom-1 w-12 h-1 rounded-full ${isDarkMode ? 'bg-sky-500 shadow-[0_0_15px_rgba(14,165,233,1)]' : 'bg-slate-950'}`}
                  transition={{ type: "spring", bounce: 0.3, duration: 0.6 }}
                />
              )}
            </button>
          );
        })}
      </div>
    </nav>
  );
};

export default Navigation;
