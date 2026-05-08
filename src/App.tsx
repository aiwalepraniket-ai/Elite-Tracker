import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Home as HomeIcon, 
  BarChart2, 
  Trophy, 
  Calendar, 
  User as UserIcon,
  Droplets,
  Plus,
  Settings,
  LogOut,
  ChevronRight,
  Moon,
  Sun
} from 'lucide-react';
import { api } from './lib/api';
import { User, Beverage, WaterLog, StatsSummary } from './types';
import confetti from 'canvas-confetti';

// --- Components ---
import Navigation from './components/Navigation';
import Dashboard from './pages/Dashboard';
import Stats from './pages/Stats';
import Challenges from './pages/Challenges';
import History from './pages/History';
import Profile from './pages/Profile';
import Auth from './pages/Auth';

export default function App() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('home');
  const [isDarkMode, setIsDarkMode] = useState(() => {
    const saved = localStorage.getItem('darkMode');
    return saved ? JSON.parse(saved) : false;
  });

  useEffect(() => {
    localStorage.setItem('darkMode', JSON.stringify(isDarkMode));
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  useEffect(() => {
    checkAuth();
  }, []);

  const handleAuthSuccess = (userData: User) => {
    setUser(userData);
  };

  const checkAuth = async () => {
    try {
      const data = await api.auth.me();
      setUser(data);
    } catch (e) {
      setUser(null);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    // In a real app, clear cookie on server or locally
    document.cookie = 'token=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;';
    localStorage.removeItem('token');
    setUser(null);
    setActiveTab('home');
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-sky-50">
        <motion.div 
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
        >
          <Droplets className="w-12 h-12 text-sky-500" />
        </motion.div>
      </div>
    );
  }

  if (!user) {
    return <Auth onAuthSuccess={handleAuthSuccess} />;
  }

  return (
    <div className={`min-h-screen pb-24 max-w-[430px] mx-auto relative overflow-hidden flex flex-col font-sans transition-colors duration-500 ${isDarkMode ? 'bg-[#030408] text-white' : 'bg-[#F2F5F8] text-slate-900 shadow-2xl shadow-slate-300'}`}>
      
      {/* Background Ambience */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        <div className={`absolute top-0 right-0 w-[500px] h-[500px] rounded-full blur-[120px] opacity-20 transition-colors ${isDarkMode ? 'bg-sky-500/20' : 'bg-sky-400/10'}`} />
        <div className={`absolute bottom-0 left-0 w-[500px] h-[500px] rounded-full blur-[120px] opacity-20 transition-colors ${isDarkMode ? 'bg-blue-500/20' : 'bg-blue-400/10'}`} />
        <div className="absolute inset-0 opacity-[0.03] mix-blend-overlay grain-texture pointer-events-none" />
      </div>

      <header className={`px-8 pt-12 pb-8 flex justify-between items-center sticky top-0 z-[60] backdrop-blur-2xl transition-colors duration-500 border-b ${isDarkMode ? 'bg-[#030408]/80 border-white/5' : 'bg-[#F8FAFC]/80 border-slate-100'}`}>
        <div className="space-y-1 relative z-10">
          <div className="flex items-center gap-2">
            <h1 className={`text-2xl font-black tracking-tighter leading-none font-display uppercase transition-colors ${isDarkMode ? 'text-white' : 'text-slate-950'}`}>Elite<span className="text-sky-500">Hydrate</span></h1>
          </div>
          <div className="flex items-center gap-2 opacity-50">
             <div className="w-1 h-1 rounded-full bg-sky-500 animate-pulse shadow-[0_0_8px_rgba(14,165,233,1)]" />
             <p className={`font-black text-[7px] uppercase tracking-[0.5em] ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>Operational State: Active</p>
          </div>
        </div>
        <motion.button 
          whileHover={{ scale: 1.05, rotate: 2 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setActiveTab('profile')}
          className={`w-14 h-14 rounded-[26px] shadow-sm flex items-center justify-center border-2 transition-all relative z-10 ${isDarkMode ? 'bg-slate-900 border-white/5 hover:border-sky-500/50' : 'bg-white border-white hover:border-sky-300 shadow-premium'}`}
        >
          <div className={`w-10 h-10 rounded-[18px] flex items-center justify-center text-xl shadow-inner border transition-colors ${isDarkMode ? 'bg-slate-950 border-white/5' : 'bg-slate-50 border-slate-100'}`}>
             {user.animal_avatar || '👤'}
          </div>
          {/* Unread dot */}
          <div className="absolute top-1 right-1 w-3 h-3 bg-red-500 rounded-full border-2 border-white dark:border-slate-900" />
        </motion.button>
      </header>

      <main className="flex-1 px-6 pt-2 overflow-y-auto">
        <AnimatePresence mode="wait">
          {activeTab === 'home' && (
            <motion.div
              key="home"
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: -10 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            >
              <Dashboard user={user} isDarkMode={isDarkMode} />
            </motion.div>
          )}
          {activeTab === 'stats' && (
            <motion.div
              key="stats"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
            >
              <Stats isDarkMode={isDarkMode} />
            </motion.div>
          )}
          {activeTab === 'challenges' && (
            <motion.div
              key="challenges"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
            >
              <Challenges isDarkMode={isDarkMode} />
            </motion.div>
          )}
          {activeTab === 'history' && (
            <motion.div
              key="history"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
            >
              <History isDarkMode={isDarkMode} />
            </motion.div>
          )}
          {activeTab === 'profile' && (
            <motion.div
              key="profile"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              transition={{ duration: 0.3 }}
            >
              <Profile 
                user={user} 
                onLogout={handleLogout} 
                isDarkMode={isDarkMode} 
                onToggleDarkMode={() => setIsDarkMode(!isDarkMode)} 
                onUpdateUser={(updatedUser) => setUser({ ...user, ...updatedUser })}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <Navigation activeTab={activeTab} onTabChange={setActiveTab} isDarkMode={isDarkMode} />
    </div>
  );
}
