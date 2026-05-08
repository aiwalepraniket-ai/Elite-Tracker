import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Plus, Pencil, Trash2, Droplets, Clock, TrendingUp } from 'lucide-react';
import { api } from '../lib/api';
import { User, Beverage, WaterLog, StatsSummary } from '../types';
import confetti from 'canvas-confetti';

interface Props {
  user: User;
  isDarkMode: boolean;
}

const LiquidCircle = ({ percentage, score, isDarkMode }: { percentage: number; score: number; isDarkMode: boolean }) => {
  return (
    <div className="relative w-80 h-80 flex items-center justify-center">
      {/* Dynamic Ambient Background Glow */}
      <motion.div 
        animate={{ 
          opacity: [0.1, 0.2, 0.1],
          scale: [1, 1.1, 1]
        }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className={`absolute inset-0 rounded-full blur-[100px] ${isDarkMode ? 'bg-sky-400' : 'bg-sky-300'}`} 
      />
      
      {/* Scanning Rings HUD */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className={`w-[290px] h-[290px] rounded-full border border-dashed animate-[spin_60s_linear_infinite] opacity-20 ${isDarkMode ? 'border-white' : 'border-slate-400'}`} />
        <div className={`absolute w-[270px] h-[270px] rounded-full border border-dotted animate-[spin_40s_linear_infinite_reverse] opacity-10 ${isDarkMode ? 'border-white' : 'border-slate-400'}`} />
      </div>

      {/* Progress Ring with Glow */}
      <svg className="absolute inset-0 w-full h-full -rotate-90 scale-[0.98]">
        <defs>
          <linearGradient id="ringGradient" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#0EA5E9" />
            <stop offset="100%" stopColor="#38BDF8" />
          </linearGradient>
          <filter id="glow">
            <feGaussianBlur stdDeviation="4" result="coloredBlur"/>
            <feMerge>
                <feMergeNode in="coloredBlur"/>
                <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
        </defs>
        <circle
          cx="160" cy="160" r="148"
          className={`fill-none stroke-[2] transition-colors ${isDarkMode ? 'stroke-slate-800/50' : 'stroke-slate-100'}`}
        />
        <motion.circle
          cx="160" cy="160" r="148"
          className="fill-none stroke-[6] stroke-round"
          stroke="url(#ringGradient)"
          style={{ 
            strokeDasharray: "930", 
            strokeDashoffset: 930 * (1 - percentage),
            filter: "url(#glow)"
          }}
          initial={{ strokeDashoffset: 930 }}
          animate={{ strokeDashoffset: 930 * (1 - Math.min(percentage, 1)) }}
          transition={{ duration: 2.5, ease: [0.34, 1.56, 0.64, 1] }}
        />
      </svg>

      {/* Primary Vessel Container */}
      <div className={`relative w-64 h-64 rounded-full overflow-hidden border-[6px] transition-all duration-700 ${isDarkMode ? 'bg-[#070A13] border-slate-900 shadow-[inset_0_0_60px_rgba(0,0,0,0.8),0_20px_40px_rgba(0,0,0,0.4)]' : 'bg-white border-white shadow-premium'}`}>
        {/* Fill Layer with Dynamic Waves */}
        <motion.div 
          className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-sky-700 via-sky-500 to-sky-400"
          initial={{ height: 0 }}
          animate={{ height: `${Math.min(percentage * 100, 100)}%` }}
          transition={{ duration: 3, ease: [0.16, 1, 0.3, 1] }}
        >
          {/* Detailed Wave Pattern */}
          <div className="absolute top-0 left-0 w-[400%] h-20 -translate-y-[90%] overflow-hidden opacity-90 mix-blend-screen">
             <div className="flex w-full animate-wave">
                {[1, 2, 3, 4].map(i => (
                  <svg key={i} viewBox="0 0 100 20" className="w-1/4 h-full fill-sky-400">
                    <path d="M0 20 V10 Q25 0 50 10 T100 10 V20 H0 Z" />
                  </svg>
                ))}
             </div>
          </div>
          <div className="absolute top-0 left-0 w-[400%] h-24 -translate-y-[80%] opacity-40 overflow-hidden mix-blend-overlay">
             <div className="flex w-full animate-wave-reverse">
                {[1, 2, 3, 4].map(i => (
                  <svg key={i} viewBox="0 0 100 25" className="w-1/4 h-full fill-sky-300">
                    <path d="M0 25 V15 Q25 5 50 15 T100 15 V25 H0 Z" />
                  </svg>
                ))}
             </div>
          </div>
          <div className="absolute top-0 left-0 w-[400%] h-16 -translate-y-[70%] opacity-20 overflow-hidden">
             <div className="flex w-full animate-wave-slow">
                {[1, 2, 3, 4].map(i => (
                  <svg key={i} viewBox="0 0 100 20" className="w-1/4 h-full fill-white">
                    <path d="M0 20 V10 Q25 0 50 10 T100 10 V20 H0 Z" />
                  </svg>
                ))}
             </div>
          </div>
        </motion.div>

        {/* Content Interface */}
        <div className="absolute inset-0 flex flex-col items-center justify-center z-30">
          <div className="text-center group">
            <motion.div 
              initial={{ opacity: 0, letterSpacing: "0.2em" }}
              animate={{ opacity: 0.4, letterSpacing: "0.5em" }}
              className={`text-[8px] font-black uppercase mb-1 ${isDarkMode ? 'text-white' : 'text-slate-950'}`}
            >
              Efficiency
            </motion.div>
            <div className="relative flex flex-col items-center">
              <span className={`text-8xl font-black font-display tracking-tight transition-all duration-500 leading-none ${isDarkMode ? 'text-white drop-shadow-[0_0_15px_rgba(255,255,255,0.2)]' : 'text-slate-950'}`}>
                {score}
              </span>
              <div className="mt-4 flex gap-2">
                {[1, 2, 3, 4, 5].map(i => (
                  <div key={i} className={`h-1 w-6 rounded-full transition-all duration-1000 ${i/5 <= percentage ? 'bg-sky-500 shadow-[0_0_10px_rgba(14,165,233,1)]' : 'bg-slate-500/10'}`} />
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Tactical Crosshair Overlay */}
        <div className="absolute inset-0 border border-white/5 pointer-events-none z-40 opacity-20">
          <div className="absolute top-1/2 left-0 w-4 h-px bg-white" />
          <div className="absolute top-1/2 right-0 w-4 h-px bg-white" />
          <div className="absolute top-0 left-1/2 w-px h-4 bg-white" />
          <div className="absolute bottom-0 left-1/2 w-px h-4 bg-white" />
        </div>
      </div>

      {/* HUD Label */}
      <div className="absolute top-2 left-1/2 -translate-x-1/2">
        <div className={`px-4 py-1.5 rounded-full border-2 text-[9px] font-black uppercase tracking-[0.3em] backdrop-blur-md shadow-2xl transition-all ${isDarkMode ? 'bg-slate-900/80 border-slate-800 text-sky-400' : 'bg-white border-slate-100 text-slate-500'}`}>
          Active Analysis Mode
        </div>
      </div>
    </div>
  );
};

const Dashboard: React.FC<Props> = ({ user, isDarkMode }) => {
  const [summary, setSummary] = useState<StatsSummary | null>(null);
  const [logs, setLogs] = useState<WaterLog[]>([]);
  const [beverages, setBeverages] = useState<Beverage[]>([]);
  const [showAddModal, setShowAddModal] = useState(false);
  const [selectedBev, setSelectedBev] = useState<Beverage | null>(null);
  const [amount, setAmount] = useState(250);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    const [summaryData, logsData, bevsData] = await Promise.all([
      api.stats.getSummary(),
      api.logs.getToday(),
      api.beverages.getAll()
    ]);
    setSummary(summaryData);
    setLogs(logsData);
    setBeverages(bevsData);
    if (bevsData.length > 0) setSelectedBev(bevsData[0]);
  };

  const handleAddLog = async () => {
    if (!selectedBev) return;
    await api.logs.add({
      beverageId: selectedBev.id,
      amountMl: amount,
    });
    setShowAddModal(false);
    fetchData();
    
    // Trigger confetti if goal reached
    if (summary && summary.today_hydrated + (amount * selectedBev.hydration_ratio) >= summary.goal) {
      confetti({
        particleCount: 150,
        spread: 80,
        origin: { y: 0.7 },
        colors: ['#0EA5E9', '#0369A1', '#22C55E', '#BAE6FD']
      });
    }
  };

  const handleDeleteLog = async (id: number) => {
    await api.logs.delete(id);
    fetchData();
  };

  if (!summary) return null;

  const hydrationScore = summary.hydration_score || 0;
  const remaining = Math.max(summary.goal - summary.today_hydrated, 0);
  const isGoalReached = remaining <= 0;

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="relative flex flex-col items-center gap-4 py-8">
        <LiquidCircle percentage={summary.percentage} score={hydrationScore} isDarkMode={isDarkMode} />
        
        {/* Goal Indicator HUD */}
        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="flex flex-col items-center gap-6 -mt-10 relative z-20"
        >
          <div className="flex items-center gap-10 bg-white/40 dark:bg-white/5 backdrop-blur-md px-10 py-5 rounded-[32px] border border-white/50 dark:border-white/5 shadow-premium">
            <div className="text-center group cursor-default">
              <p className={`text-[8px] font-black uppercase tracking-[0.4em] mb-2 transition-colors ${isDarkMode ? 'text-slate-500 group-hover:text-sky-400' : 'text-slate-400 group-hover:text-sky-600'}`}>Current</p>
              <div className="flex items-baseline gap-1">
                <p className={`text-3xl font-black font-display leading-none transition-colors ${isDarkMode ? 'text-white' : 'text-slate-950'}`}>{Math.round(summary.today_hydrated)}</p>
                <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">ml</span>
              </div>
            </div>
            
            <div className={`w-px h-10 transition-colors ${isDarkMode ? 'bg-white/5' : 'bg-slate-200'}`} />
            
            <div className="text-center group cursor-default">
              <p className={`text-[8px] font-black uppercase tracking-[0.4em] mb-2 transition-colors ${isDarkMode ? 'text-slate-500 group-hover:text-emerald-400' : 'text-slate-400 group-hover:text-emerald-600'}`}>Delta</p>
              <div className="flex items-baseline gap-1">
                <p className={`text-3xl font-black font-display leading-none transition-colors ${isDarkMode ? 'text-white' : 'text-slate-950'}`}>{Math.round(remaining)}</p>
                <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">ml</span>
              </div>
            </div>
          </div>

          <motion.div 
            whileHover={{ scale: 1.02 }}
            className={`px-6 py-2.5 rounded-full border flex items-center gap-3 transition-all duration-500 ${
              isGoalReached 
                ? (isDarkMode ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400 shadow-[0_0_20px_rgba(16,185,129,0.1)]' : 'bg-emerald-50 border-emerald-200 text-emerald-700 shadow-sm')
                : (isDarkMode ? 'bg-sky-500/10 border-sky-500/30 text-sky-400' : 'bg-sky-50 border-sky-100 text-sky-700')
            }`}
          >
            <div className={`w-1.5 h-1.5 rounded-full animate-pulse ${isGoalReached ? 'bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,1)]' : 'bg-sky-500'}`} />
            <span className="text-[8px] font-black uppercase tracking-[0.3em]">
              {isGoalReached ? 'Daily Objective: Compromised / Secured' : `T-Minus ${Math.round(remaining)}ml to Objective`}
            </span>
          </motion.div>
        </motion.div>
      </div>

      {/* Bento Stats Grid */}
      <div className="grid grid-cols-2 gap-4">
        <motion.div 
          whileHover={{ y: -4, scale: 1.02 }}
          className="glass-card p-6 flex flex-col justify-between overflow-hidden relative group"
        >
          <div className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-all duration-500 ${isDarkMode ? 'bg-sky-500/10 text-sky-400 group-hover:bg-sky-500 group-hover:text-white' : 'bg-sky-50 text-sky-600 group-hover:bg-slate-900 group-hover:text-white'}`}>
            <Droplets className="w-6 h-6" />
          </div>
          <div className="mt-8">
            <p className="text-slate-400 font-black text-[8px] uppercase tracking-[0.4em]">Volume Protocol</p>
            <h3 className={`text-4xl font-black font-display mt-2 transition-colors ${isDarkMode ? 'text-white' : 'text-slate-950'}`}>{Math.round(summary.today_hydrated)}<span className="text-xs font-bold text-slate-500 ml-1 tracking-widest">ML</span></h3>
            <div className="w-full h-1 bg-slate-50 rounded-full mt-6 overflow-hidden dark:bg-white/5">
               <motion.div 
                 initial={{ width: 0 }}
                 animate={{ width: `${Math.min(summary.percentage * 100, 100)}%` }}
                 className="h-full bg-sky-500 rounded-full shadow-[0_0_15px_rgba(14,165,233,0.6)]"
               />
            </div>
          </div>
          <div className="absolute top-0 right-0 w-24 h-24 bg-sky-500/5 blur-3xl rounded-full -translate-y-12 translate-x-12" />
        </motion.div>

        <motion.div 
          whileHover={{ y: -4, scale: 1.02 }}
          className="glass-card p-6 flex flex-col justify-between overflow-hidden relative group"
        >
          <div className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-all duration-500 ${isDarkMode ? 'bg-emerald-500/10 text-emerald-400 group-hover:bg-emerald-500 group-hover:text-white' : 'bg-emerald-50 text-emerald-600 group-hover:bg-slate-900 group-hover:text-white'}`}>
            <TrendingUp className="w-6 h-6" />
          </div>
          <div className="mt-8">
            <p className="text-slate-400 font-black text-[8px] uppercase tracking-[0.4em]">Capacity Limit</p>
            <h3 className={`text-4xl font-black font-display mt-2 transition-colors ${isDarkMode ? 'text-white' : 'text-slate-950'}`}>{summary.goal}<span className="text-xs font-bold text-slate-500 ml-1 tracking-widest">ML</span></h3>
            <p className="text-[8px] font-black text-emerald-500 uppercase mt-6 tracking-[0.2em] flex items-center gap-1.5">
              <span className="w-1 h-1 rounded-full bg-emerald-500" />
              Optimal Parameter
            </p>
          </div>
          <div className="absolute top-0 right-0 w-24 h-24 bg-emerald-500/5 blur-3xl rounded-full -translate-y-12 translate-x-12" />
        </motion.div>
      </div>

      {/* Main Action Bar */}
      <div className={`glass-card p-2 flex items-center h-24 overflow-hidden relative group transition-all duration-500 ${isDarkMode ? 'hover:bg-slate-800/80' : 'hover:bg-[#FCFDFF]'}`}>
        <div className="flex-1 px-6">
          <h3 className={`font-bold text-xl tracking-tighter font-display uppercase transition-colors ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>Authorize Log</h3>
          <p className="text-slate-400 font-bold text-[9px] uppercase tracking-[0.2em] mt-1">Manual Update System</p>
        </div>
        <motion.button 
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setShowAddModal(true)}
          className={`h-full px-10 flex items-center gap-3 font-bold text-sm tracking-widest uppercase transition-all duration-300 rounded-[32px] ${isDarkMode ? 'bg-white text-slate-900 hover:bg-sky-400 hover:text-white' : 'bg-slate-900 text-white hover:bg-sky-600'}`}
        >
          <span>Track</span>
          <Plus className="w-5 h-5 group-hover:rotate-90 transition-transform duration-500" />
        </motion.button>
        {/* Background glow for button area */}
        <div className="absolute right-0 top-1/2 -translate-y-1/2 w-32 h-32 bg-sky-500/10 blur-3xl pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity" />
      </div>

      {/* History List */}
      <div className="space-y-6">
        <div className="flex justify-between items-end px-4">
          <div>
            <h3 className={`font-bold text-xl tracking-tight font-display uppercase transition-colors ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>Timeline</h3>
            <p className="text-slate-400 font-bold text-[9px] uppercase tracking-[0.25em] mt-1">Log Verification Sequence</p>
          </div>
          <div className={`px-4 py-1.5 rounded-full border text-[10px] font-bold uppercase tracking-widest ${isDarkMode ? 'bg-slate-800 border-slate-700 text-slate-400' : 'bg-white border-slate-100 text-slate-500'}`}>
            {logs.length} Operations
          </div>
        </div>
        
        <div className="grid grid-cols-1 gap-4 pb-24 px-1">
          <AnimatePresence initial={false} mode="popLayout">
            {logs.length === 0 ? (
            <div className="py-24 glass-card border-none flex flex-col items-center justify-center gap-6 relative overflow-hidden group">
                <div className="absolute inset-0 bg-gradient-to-b from-sky-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className={`w-24 h-24 rounded-[32px] flex items-center justify-center text-4xl shadow-inner transition-colors ${isDarkMode ? 'bg-slate-900 text-slate-700' : 'bg-slate-50 text-slate-200'}`}>
                  <Clock className="w-12 h-12 opacity-20" strokeWidth={1} />
                </div>
                <div className="text-center space-y-2 relative z-10">
                  <p className="text-slate-400 font-extrabold text-[10px] uppercase tracking-[0.4em]">Zero Active Records</p>
                  <p className="text-[9px] font-bold text-slate-500 uppercase tracking-widest opacity-40">System Idle Post-Verification</p>
                </div>
              </div>
            ) : logs.map((log, idx) => (
              <motion.div 
                key={log.id}
                layout
                initial={{ opacity: 0, scale: 0.9, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, x: -20 }}
                transition={{ duration: 0.4, delay: idx * 0.05, ease: [0.23, 1, 0.32, 1] }}
                className="glass-card p-5 flex items-center gap-5 hover:border-sky-500/30 group relative overflow-hidden"
              >
                <div className={`w-16 h-16 rounded-[22px] flex items-center justify-center text-3xl transition-all duration-500 ${isDarkMode ? 'bg-slate-900 shadow-inner group-hover:bg-sky-900/40' : 'bg-slate-50 shadow-inner group-hover:bg-sky-50'}`}>
                  {log.beverage_icon}
                  {/* Subtle accent dot */}
                  <div className="absolute top-4 right-4 w-1.5 h-1.5 rounded-full bg-sky-500 opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <h4 className={`font-bold tracking-tight text-base transition-colors ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>{log.beverage_name}</h4>
                  </div>
                  <div className="flex items-center gap-2 mt-1.5">
                    <Clock className="w-3 h-3 text-slate-400" />
                    <p className="text-slate-400 font-bold text-[9px] uppercase tracking-widest">
                      {new Date(log.logged_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <span className={`text-2xl font-black font-display transition-colors ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>{log.amount_ml}</span>
                  <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest mt-0.5">ML Logged</p>
                </div>
                
                {/* Delete overlay */}
                <div className="absolute right-0 top-0 bottom-0 w-16 bg-red-500/0 hover:bg-red-500 group-hover:bg-red-500/0 flex items-center justify-center translate-x-12 hover:translate-x-0 transition-all duration-300">
                  <button 
                    onClick={() => handleDeleteLog(log.id)}
                    className="w-full h-full flex items-center justify-center text-white p-4"
                  >
                    <Trash2 className="w-5 h-5" />
                  </button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>

      {/* Add Modal */}
      <AnimatePresence>
        {showAddModal && (
          <div className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center p-0 sm:p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowAddModal(false)}
              className="absolute inset-0 bg-slate-950/60 backdrop-blur-sm" 
            />
            <motion.div 
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className={`relative w-full max-w-[430px] rounded-t-[40px] sm:rounded-[40px] p-8 shadow-2xl space-y-8 transition-colors duration-500 ${isDarkMode ? 'bg-slate-900' : 'bg-white'}`}
              onClick={e => e.stopPropagation()}
            >
              <div className="flex justify-between items-center">
                <h2 className={`text-2xl font-bold font-display uppercase tracking-tight transition-colors ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>Log <span className="text-sky-500">Hydrate</span></h2>
                <div className={`px-6 py-3 rounded-[22px] font-bold text-xl font-display shadow-inner border transition-colors ${isDarkMode ? 'bg-slate-800 text-white border-slate-700' : 'bg-slate-50 text-slate-900 border-slate-100'}`}>
                  {amount}ml
                </div>
              </div>

              {/* Amount Presets */}
              <div className="grid grid-cols-4 gap-3">
                {[150, 250, 350, 500].map(p => (
                  <button
                    key={p}
                    onClick={() => setAmount(p)}
                    className={`py-4 rounded-3xl font-bold transition-all text-sm ${
                      amount === p 
                        ? (isDarkMode ? 'bg-sky-500 text-white shadow-xl shadow-sky-900/40' : 'bg-slate-900 text-white shadow-xl shadow-slate-200') 
                        : (isDarkMode ? 'bg-slate-800 text-slate-500 hover:bg-slate-700' : 'bg-slate-50 text-slate-400 hover:bg-slate-100')
                    }`}
                  >
                    {p}
                  </button>
                ))}
              </div>

              {/* Beverage Picker */}
              <div className="space-y-4">
                <p className="text-slate-400 font-bold uppercase text-[10px] tracking-widest px-1">Select Source</p>
                <div className="grid grid-cols-5 gap-4">
                  {beverages.map(bev => (
                    <button
                      key={bev.id}
                      onClick={() => setSelectedBev(bev)}
                      className={`aspect-square rounded-3xl flex items-center justify-center text-3xl transition-all border ${
                        selectedBev?.id === bev.id 
                          ? (isDarkMode ? 'bg-slate-800 shadow-xl border-sky-500/50 scale-110' : 'bg-white shadow-premium border-sky-100 scale-110') 
                          : (isDarkMode ? 'bg-slate-800 grayscale opacity-40 hover:opacity-100 border-transparent' : 'bg-slate-50 grayscale opacity-40 hover:opacity-100 border-transparent')
                      }`}
                    >
                      {bev.icon}
                    </button>
                  ))}
                </div>
              </div>

              <button 
                onClick={handleAddLog}
                className={`w-full py-5 rounded-[28px] font-bold text-lg shadow-2xl active:scale-[0.98] transition-all flex items-center justify-center gap-2 ${isDarkMode ? 'bg-white text-slate-900 hover:bg-slate-100' : 'bg-slate-900 text-white hover:bg-slate-800'}`}
              >
                <span>Authorize Log</span>
                <Plus className="w-5 h-5" />
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Dashboard;
