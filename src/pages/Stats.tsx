import React from 'react';
import { motion } from 'motion/react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { Flame, Trophy, Percent, Droplet } from 'lucide-react';

const data = [
  { day: 'Mon', value: 2100 },
  { day: 'Tue', value: 2400 },
  { day: 'Wed', value: 1800 },
  { day: 'Thu', value: 2600 },
  { day: 'Fri', value: 2200 },
  { day: 'Sat', value: 1500 },
  { day: 'Sun', value: 2800 },
];

const beverageBreakdown = [
  { name: 'Water', value: 70, color: '#0EA5E9' },
  { name: 'Coffee', value: 15, color: '#92400E' },
  { name: 'Tea', value: 10, color: '#059669' },
  { name: 'Soda', value: 5, color: '#EF4444' },
];

interface Props {
  isDarkMode: boolean;
}

const Stats: React.FC<Props> = ({ isDarkMode }) => {
  return (
    <div className="space-y-8 pb-12 animate-in fade-in slide-in-from-right-4 duration-500">
      <div className="px-2">
        <h2 className={`text-2xl font-bold leading-tight font-display tracking-tight uppercase transition-colors ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>Performance <span className="text-sky-500">Analysis</span></h2>
        <p className="text-slate-400 text-xs font-bold uppercase tracking-wider mt-1 opacity-60">System Metrics & Vital Data</p>
      </div>

      <div className="grid grid-cols-2 gap-4">
        {[
          { label: 'AVG DAILY', value: '2.4L', icon: Droplet, color: 'text-sky-500', bg: isDarkMode ? 'bg-sky-500/10' : 'bg-sky-50' },
          { label: 'BEST STREAK', value: '12 DAYS', icon: Flame, color: 'text-orange-500', bg: isDarkMode ? 'bg-orange-500/10' : 'bg-orange-50' },
          { label: 'GOAL SUCCESS', value: '85%', icon: Percent, color: 'text-emerald-500', bg: isDarkMode ? 'bg-emerald-500/10' : 'bg-emerald-50' },
          { label: 'CREDENTIALS', value: '8 TOTAL', icon: Trophy, color: 'text-amber-500', bg: isDarkMode ? 'bg-amber-500/10' : 'bg-amber-50' },
        ].map((stat, i) => (
          <motion.div 
            whileHover={{ scale: 1.02, y: -2 }}
            key={i} 
            className={`glass-card p-6 flex flex-col gap-6 border-2 transition-all ${isDarkMode ? 'bg-slate-900/40 border-slate-800' : 'border-white bg-[#FDFEFE]'}`}
          >
            <div className={`w-12 h-12 ${stat.bg} rounded-[22px] flex items-center justify-center border border-white/50 dark:border-white/5 shadow-sm`}>
              <stat.icon className={`w-6 h-6 ${stat.color}`} />
            </div>
            <div>
              <p className="text-[9px] font-black text-slate-400 uppercase tracking-[0.25em]">{stat.label}</p>
              <p className={`text-2xl font-black font-display mt-1 transition-colors ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>{stat.value}</p>
            </div>
          </motion.div>
        ))}
      </div>

      <div className={`glass-card p-8 space-y-8 transition-all border-2 ${isDarkMode ? 'bg-slate-950/40 border-slate-800' : 'bg-[#FCFDFF] border-white'}`}>
        <div className="flex justify-between items-end px-2">
           <div>
             <h3 className={`font-black text-xl tracking-tight uppercase font-display transition-colors ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>Weekly Intake</h3>
             <p className="text-[9px] font-black text-sky-500 uppercase tracking-widest mt-1">Intake Variance Log</p>
           </div>
           <div className={`px-4 py-1.5 rounded-full border text-[9px] font-black uppercase tracking-widest ${isDarkMode ? 'bg-slate-800 border-slate-700 text-slate-400' : 'bg-slate-50 border-slate-100 text-slate-400'}`}>
              L7-Reports
           </div>
        </div>
        <div className="h-64 w-full px-2">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data}>
              <defs>
                <linearGradient id="barGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#38BDF8" stopOpacity={1}/>
                  <stop offset="100%" stopColor="#0EA5E9" stopOpacity={0.8}/>
                </linearGradient>
              </defs>
              <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#94A3B8', fontWeight: '900' }} />
              <Tooltip 
                cursor={{ fill: isDarkMode ? 'rgba(255,255,255,0.05)' : '#F1F5F9' }} 
                contentStyle={{ 
                  borderRadius: '24px', 
                  border: isDarkMode ? '1px solid #334155' : '1px solid #F1F5F9', 
                  boxShadow: '0 30px 60px -12px rgba(0,0,0,0.1)', 
                  padding: '16px',
                  backgroundColor: isDarkMode ? '#0F172A' : '#FFFFFF',
                  color: isDarkMode ? '#FFFFFF' : '#0F172A'
                }} 
              />
              <Bar dataKey="value" fill="url(#barGradient)" radius={[14, 14, 14, 14]} barSize={28} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className={`glass-card p-8 space-y-6 transition-colors ${isDarkMode ? 'bg-slate-800/50 border-slate-700 shadow-none' : ''}`}>
        <h3 className={`font-bold text-lg tracking-tight uppercase font-display transition-colors ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>Inflow Distribution</h3>
        <div className="flex items-center gap-8">
            <div className="h-44 w-1/2 relative">
                <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                    <Pie
                        data={beverageBreakdown}
                        innerRadius={50}
                        outerRadius={75}
                        paddingAngle={10}
                        dataKey="value"
                        stroke="none"
                    >
                        {beverageBreakdown.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                    </Pie>
                    </PieChart>
                </ResponsiveContainer>
                <div className="absolute inset-0 flex items-center justify-center">
                   <div className={`w-12 h-12 rounded-full flex items-center justify-center transition-colors ${isDarkMode ? 'bg-slate-900' : 'bg-slate-50'}`}>
                     <Droplet className="w-5 h-5 text-sky-500" />
                   </div>
                </div>
            </div>
            <div className="w-1/2 space-y-4">
                {beverageBreakdown.map((bev, index) => (
                    <div key={index} className="flex items-center gap-3 group">
                        <div className="w-3.5 h-3.5 rounded-full shadow-sm" style={{ backgroundColor: bev.color }} />
                        <div className="flex-1">
                          <p className={`text-[11px] font-bold leading-none transition-colors ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>{bev.name}</p>
                          <p className="text-[9px] font-black text-slate-400 uppercase mt-1 tracking-tighter">{bev.value}%</p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
      </div>
    </div>
  );
};

export default Stats;
