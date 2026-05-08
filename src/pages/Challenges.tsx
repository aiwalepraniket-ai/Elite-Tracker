import React from 'react';
import { motion } from 'motion/react';
import { Trophy, Shield, Rocket, Heart, Star, ChevronRight } from 'lucide-react';

const challenges = [
  { id: 1, name: 'Morning Hydrator', desc: 'Drink 500ml within 30 min of waking', icon: '🌅', progress: 60, days: '4/7 days', color: 'bg-orange-50', text: 'text-orange-600' },
  { id: 2, name: 'Rainbow Week', desc: 'Log 5 different beverages daily', icon: '🌈', progress: 20, days: '1/5 days', color: 'bg-purple-50', text: 'text-purple-600' },
  { id: 3, name: 'Streak Master', desc: 'Hit your goal 10 days in a row', icon: '🔥', progress: 80, days: '8/10 days', color: 'bg-red-50', text: 'text-red-600' },
  { id: 4, name: 'Consistency King', desc: 'Log water every 2 hours', icon: '👑', progress: 0, days: '0/3 days', color: 'bg-amber-50', text: 'text-amber-600' },
];

interface Props {
  isDarkMode: boolean;
}

const Challenges: React.FC<Props> = ({ isDarkMode }) => {
  return (
    <div className="space-y-8 pb-12 animate-in fade-in slide-in-from-right-4 duration-500">
      <div className="flex justify-between items-center px-2">
        <div>
          <h2 className={`text-2xl font-bold leading-tight font-display tracking-tight uppercase transition-colors ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>Elite <span className="text-sky-500">Badges</span></h2>
          <p className="text-slate-400 text-xs font-bold uppercase tracking-wider mt-1 opacity-60">Credential Verification</p>
        </div>
        <div className={`w-14 h-14 rounded-[24px] flex items-center justify-center border shadow-premium transition-colors ${isDarkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-100'}`}>
           <Trophy className="w-7 h-7 text-amber-500" />
        </div>
      </div>

      <div className="space-y-5">
        {challenges.map((challenge, i) => (
          <motion.div 
            key={challenge.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className={`glass-card p-6 group hover:shadow-xl transition-all cursor-pointer relative overflow-hidden border-2 ${isDarkMode ? 'bg-slate-900/40 border-slate-800 shadow-none' : 'bg-white border-white'}`}
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-sky-500/5 blur-3xl opacity-0 group-hover:opacity-100 transition-opacity" />
            <div className="relative z-10 flex gap-6 items-center">
              <div className={`w-16 h-16 ${challenge.color.includes('bg-') && isDarkMode ? 'bg-slate-950' : challenge.color} rounded-[24px] flex items-center justify-center text-3xl shadow-inline border-2 transition-all duration-500 ${isDarkMode ? 'border-white/5 group-hover:border-sky-500/50' : 'border-white group-hover:border-sky-200'} group-hover:scale-110 group-hover:rotate-3`}>
                {challenge.icon}
              </div>
              <div className="flex-1">
                <div className="flex justify-between items-start mb-1.5">
                  <h3 className={`font-black text-base tracking-tight font-display uppercase transition-colors ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>{challenge.name}</h3>
                  <span className={`text-[8px] font-black uppercase tracking-[0.3em] px-2.5 py-1.5 rounded-xl border transition-all ${isDarkMode ? 'bg-slate-950 text-sky-400 border-white/5 shadow-inner' : 'bg-slate-50 text-slate-500 border-slate-100 shadow-sm'}`}>{challenge.days}</span>
                </div>
                <p className="text-slate-500 text-[10px] font-bold leading-tight opacity-70 uppercase tracking-widest">{challenge.desc}</p>
              </div>
            </div>

            <div className="mt-8 flex items-center gap-5 relative z-10">
              <div className={`flex-1 h-3 rounded-full overflow-hidden shadow-inner p-0.5 transition-colors ${isDarkMode ? 'bg-slate-950' : 'bg-slate-100'}`}>
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: `${challenge.progress}%` }}
                  transition={{ duration: 2, delay: 0.5, ease: [0.34, 1.56, 0.64, 1] }}
                  className={`h-full ${challenge.text.replace('text', 'bg')} rounded-full shadow-[0_0_12px_rgba(0,0,0,0.2)]`}
                />
              </div>
              <div className={`w-10 h-10 rounded-2xl flex items-center justify-center transition-all duration-500 ${isDarkMode ? 'bg-slate-950 text-slate-500 group-hover:bg-sky-500 group-hover:text-white' : 'bg-slate-50 text-slate-400 group-hover:bg-slate-900 group-hover:text-white'}`}>
                <ChevronRight className="w-5 h-5 transition-all group-hover:translate-x-0.5" />
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <motion.div 
        whileHover={{ scale: 1.01 }}
        className={`p-10 rounded-[48px] space-y-6 relative overflow-hidden transition-all duration-700 border-2 ${isDarkMode ? 'bg-sky-500 border-sky-400/30 text-white shadow-premium' : 'bg-slate-950 border-white/10 text-white shadow-premium'}`}
      >
        <div className="absolute top-0 right-0 p-4 opacity-5 translate-x-1/4 -translate-y-1/4">
          <Shield className="w-48 h-48 stroke-[4]" />
        </div>
        <div className="relative z-10 space-y-4">
          <div className="flex items-center gap-3">
            <div className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
            <h3 className="text-2xl font-black leading-tight font-display uppercase tracking-tight">System Authority</h3>
          </div>
          <p className="text-[10px] font-black leading-relaxed uppercase tracking-[0.3em] opacity-60">
            Current tracking efficiency: <span className="text-white opacity-100">Top 4%</span> of active users. Manual verification complete.
          </p>
          <motion.button 
            whileTap={{ scale: 0.95 }}
            className={`px-10 py-4 rounded-[24px] font-black text-[10px] uppercase tracking-[0.3em] transition-all shadow-xl ${isDarkMode ? 'bg-slate-950 text-white hover:bg-slate-900' : 'bg-white text-slate-950 hover:bg-slate-100'}`}
          >
            Access Ranking Vault
          </motion.button>
        </div>
      </motion.div>
    </div>
  );
};

export default Challenges;
