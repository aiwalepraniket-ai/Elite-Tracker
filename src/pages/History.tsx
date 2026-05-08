import React from 'react';
import { motion } from 'motion/react';
import { Calendar as CalendarIcon, ChevronLeft, ChevronRight, CheckCircle2, Circle } from 'lucide-react';

interface Props {
  isDarkMode: boolean;
}

const History: React.FC<Props> = ({ isDarkMode }) => {
  const days = Array.from({ length: 30 }, (_, i) => ({
    date: i + 1,
    status: i % 3 === 0 ? 'full' : (i % 5 === 0 ? 'none' : 'partial'),
  }));

  const months = ['January', 'February', 'March', 'April', 'May', 'June'];

  return (
    <div className="space-y-8 pb-12 animate-in fade-in slide-in-from-right-4 duration-500">
      <div className="flex justify-between items-center px-2">
        <div>
          <h2 className={`text-2xl font-bold leading-tight font-display tracking-tight uppercase transition-colors ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>Hydration <span className="text-sky-500">Log</span></h2>
          <p className="text-slate-400 text-xs font-bold uppercase tracking-wider mt-1 opacity-60">Log Verification History</p>
        </div>
      </div>

      <div className={`glass-card p-8 space-y-8 transition-all border-2 ${isDarkMode ? 'border-sky-500/10 bg-slate-900/40' : 'border-white bg-[#FDFEFE]'}`}>
        <div className="flex justify-between items-center px-2">
          <motion.button whileTap={{ scale: 0.9 }} className={`p-3 transition-colors rounded-2xl ${isDarkMode ? 'bg-slate-800 text-slate-500 hover:bg-slate-700' : 'bg-slate-50 text-slate-400 hover:bg-slate-100'}`}><ChevronLeft className="w-5 h-5" /></motion.button>
          <div className="text-center">
            <h3 className={`font-black font-display uppercase tracking-[0.2em] text-sm transition-colors ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>May 2026</h3>
            <p className="text-[8px] font-bold text-sky-500 uppercase tracking-widest mt-1">Calendar Verified</p>
          </div>
          <motion.button whileTap={{ scale: 0.9 }} className={`p-3 transition-colors rounded-2xl ${isDarkMode ? 'bg-slate-800 text-slate-500 hover:bg-slate-700' : 'bg-slate-50 text-slate-400 hover:bg-slate-100'}`}><ChevronRight className="w-5 h-5" /></motion.button>
        </div>

        <div className="grid grid-cols-7 gap-3">
          {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((d, i) => (
            <div key={`${d}-${i}`} className="text-center text-[10px] font-black text-slate-400 uppercase tracking-[0.3em] pb-2">{d}</div>
          ))}
          {days.map((day, i) => (
            <motion.div 
              key={i}
              whileHover={{ scale: 1.1, y: -2 }}
              className={`aspect-square rounded-[18px] flex items-center justify-center text-xs font-black transition-all cursor-pointer ${
                day.status === 'full' ? 'bg-sky-500 text-white shadow-lg shadow-sky-500/20' :
                day.status === 'partial' ? (isDarkMode ? 'bg-sky-500/10 text-sky-400 border border-sky-500/30' : 'bg-sky-50 text-sky-600 border border-sky-100') :
                (isDarkMode ? 'bg-slate-800/40 text-slate-600 border border-slate-700/50' : 'bg-slate-50 text-slate-300 border border-slate-100/50')
              }`}
            >
              {day.date}
            </motion.div>
          ))}
        </div>

        <div className={`flex justify-around pt-4 border-t transition-colors ${isDarkMode ? 'border-slate-700' : 'border-slate-50'}`}>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-sky-500 rounded-full" />
            <span className={`text-[10px] font-bold uppercase transition-colors ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>Goal Met</span>
          </div>
          <div className="flex items-center gap-2">
            <div className={`w-3 h-3 border rounded-full ${isDarkMode ? 'bg-sky-500/20 border-sky-500/30' : 'bg-sky-100 border-sky-200'}`} />
            <span className={`text-[10px] font-bold uppercase transition-colors ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>Partial</span>
          </div>
          <div className="flex items-center gap-2">
            <div className={`w-3 h-3 border rounded-full ${isDarkMode ? 'bg-slate-900 border-slate-800' : 'bg-slate-50 border-slate-100'}`} />
            <span className={`text-[10px] font-bold uppercase transition-colors ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>Missed</span>
          </div>
        </div>
      </div>

      <div className="space-y-4">
        <h3 className={`font-bold text-xl tracking-tighter font-display uppercase px-2 transition-colors ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>Timeline Milestones</h3>
        {[
          { title: '7 Day Streak', date: 'May 4', icon: CheckCircle2, color: 'text-emerald-500' },
          { title: 'Goal Hit: 120%', date: 'May 3', icon: CheckCircle2, color: 'text-sky-500' },
          { title: 'Morning Routine', date: 'May 1', icon: CheckCircle2, color: 'text-emerald-500' },
        ].map((item, i) => (
          <div key={i} className={`p-5 rounded-[28px] border shadow-sm flex items-center gap-4 transition-colors ${isDarkMode ? 'bg-slate-800/50 border-slate-700' : 'bg-white border-slate-50'}`}>
            <div className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-colors ${isDarkMode ? 'bg-slate-900' : 'bg-sky-50'}`}>
              <item.icon className={`w-6 h-6 ${item.color}`} />
            </div>
            <div>
              <h4 className={`font-bold tracking-tight transition-colors ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>{item.title}</h4>
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{item.date}</p>
            </div>
            <ChevronRight className={`w-5 h-5 ml-auto ${isDarkMode ? 'text-slate-600' : 'text-slate-200'}`} />
          </div>
        ))}
      </div>
    </div>
  );
};

export default History;
