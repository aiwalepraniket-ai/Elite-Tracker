import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { User, Settings, Bell, Palette, Globe, LogOut, ShieldCheck, HelpCircle, ChevronRight, Share2, Download, Moon, Sun } from 'lucide-react';
import { User as UserType } from '../types';
import { api } from '../lib/api';

interface Props {
  user: UserType;
  onLogout: () => void;
  isDarkMode: boolean;
  onToggleDarkMode: () => void;
  onUpdateUser: (user: UserType) => void;
}

const Profile: React.FC<Props> = ({ user, onLogout, isDarkMode, onToggleDarkMode, onUpdateUser }) => {
  const [isEditing, setIsEditing] = React.useState(false);
  const [isAvatarEditing, setIsAvatarEditing] = React.useState(false);
  const [isReminderEditing, setIsReminderEditing] = React.useState(false);
  const [weight, setWeight] = React.useState(user.weight_kg);
  const [goal, setGoal] = React.useState(user.daily_goal_ml);
  const [remindersEnabled, setRemindersEnabled] = React.useState(user.reminders_enabled === 1);
  const [interval, setInterval] = React.useState(user.reminder_interval_hours || 2);
  const [sleepStart, setSleepStart] = React.useState(user.sleep_start || '22:00');
  const [sleepEnd, setSleepEnd] = React.useState(user.sleep_end || '07:00');
  const [saving, setSaving] = React.useState(false);

  const animalAvatars = ['🐼', '🦁', '🐳', '🦊', '🐨', '🐵', '🐯', '🐸', '🐘', '🦉', '🦋', '🐢'];

  const suggestedGoal = weight * 35;

  const handleSave = async () => {
    setSaving(true);
    try {
      const updatedUser = await api.auth.updateMe({
        weight_kg: weight,
        daily_goal_ml: goal
      });
      onUpdateUser(updatedUser);
      setIsEditing(false);
    } catch (e) {
      console.error(e);
    } finally {
      setSaving(false);
    }
  };

  const handleAvatarUpdate = async (avatar: string) => {
    setSaving(true);
    try {
      const updatedUser = await api.auth.updateMe({
        animal_avatar: avatar
      });
      onUpdateUser(updatedUser);
      setIsAvatarEditing(false);
    } catch (e) {
      console.error(e);
    } finally {
      setSaving(false);
    }
  };

  const handleSaveReminders = async () => {
    setSaving(true);
    try {
      const updatedUser = await api.auth.updateMe({
        reminders_enabled: remindersEnabled,
        reminder_interval_hours: interval,
        sleep_start: sleepStart,
        sleep_end: sleepEnd
      });
      onUpdateUser(updatedUser);
      setIsReminderEditing(false);
    } catch (e) {
      console.error(e);
    } finally {
      setSaving(false);
    }
  };

  const sections = [
    {
      title: 'Preferences',
      items: [
        { icon: User, label: 'Identity Avatar', value: user.animal_avatar || '🐼', color: 'text-indigo-500', bg: 'bg-indigo-50', onClick: () => setIsAvatarEditing(true) },
        { icon: Bell, label: 'Reminder Protocol', value: user.reminders_enabled ? `Every ${user.reminder_interval_hours}h` : 'Disabled', color: 'text-sky-500', bg: 'bg-sky-50', onClick: () => setIsReminderEditing(true) },
        { icon: Palette, label: 'Appearance', value: 'Sky Blue / Dark', color: 'text-purple-500', bg: 'bg-purple-50' },
        { icon: Globe, label: 'Units', value: 'Milliliters (ml)', color: 'text-emerald-500', bg: 'bg-emerald-50' },
      ]
    },
    {
      title: 'Statistics Control',
      items: [
        { icon: Share2, label: 'Apple Health', value: 'Sync Active', color: 'text-rose-500', bg: 'bg-rose-50' },
        { icon: Download, label: 'Export Data', value: 'CSV Format', color: 'text-amber-500', bg: 'bg-amber-50' },
      ]
    }
  ];

  return (
    <div className="space-y-8 pb-12 animate-in slide-in-from-bottom-8 duration-500">
      <div className={`glass-card p-10 text-center relative overflow-hidden group border-2 ${isDarkMode ? 'border-sky-500/20 bg-slate-900/40' : 'border-white bg-white/40'}`}>
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-40 h-1 bg-sky-500 rounded-b-full opacity-60" />
        <div className="relative z-10">
          <motion.div 
            whileHover={{ scale: 1.05, rotate: 5 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setIsAvatarEditing(true)}
            className={`w-32 h-32 rounded-[48px] flex items-center justify-center text-6xl shadow-2xl mx-auto mb-8 border-4 cursor-pointer transition-all ${isDarkMode ? 'bg-[#0F172A] border-slate-800 hover:border-sky-500' : 'bg-white border-white hover:border-sky-400'} shadow-sky-500/10`}
          >
            {user.animal_avatar || '👤'}
          </motion.div>
          <h2 className={`text-3xl font-black tracking-tight font-display uppercase transition-colors ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>{user.name}</h2>
          <div className="flex items-center justify-center gap-2 mt-3 opacity-50">
            <p className={`font-bold text-[9px] uppercase tracking-[0.3em] ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>{user.email}</p>
          </div>
          
          <div className="flex justify-center gap-12 mt-12 bg-slate-500/5 py-6 px-4 rounded-[32px] border border-white/5 dark:border-white/0">
            <div className="text-center group/item cursor-pointer" onClick={() => setIsEditing(true)}>
              <p className={`text-2xl font-black leading-none font-display transition-colors ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>{user.weight_kg}<span className="text-xs text-sky-500 ml-0.5">kg</span></p>
              <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest mt-2 group-hover/item:text-sky-500 transition-colors">Physical Mass</p>
            </div>
            <div className={`w-px h-10 transition-colors ${isDarkMode ? 'bg-slate-700' : 'bg-slate-200'}`} />
            <div className="text-center">
              <p className={`text-2xl font-black leading-none font-display capitalize transition-colors ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>{user.activity_level}</p>
              <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest mt-2">Active Protocol</p>
            </div>
          </div>
        </div>
        
        {/* Background Decorative Elem */}
        <div className="absolute -bottom-12 -right-12 w-48 h-48 bg-sky-500/5 blur-3xl rounded-full" />
        <div className="absolute -top-12 -left-12 w-48 h-48 bg-blue-500/5 blur-3xl rounded-full" />
      </div>

      <AnimatePresence>
        {isEditing && (
          <div className="fixed inset-0 z-[100] flex items-end justify-center sm:items-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsEditing(false)}
              className="absolute inset-0 bg-slate-950/60 backdrop-blur-sm"
            />
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              className={`relative w-full max-w-md rounded-[40px] p-8 space-y-8 transition-colors ${isDarkMode ? 'bg-slate-900' : 'bg-white'}`}
            >
              <div className="space-y-2">
                <h3 className={`text-2xl font-bold font-display uppercase tracking-tight ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>Update <span className="text-sky-500">Physical Vitals</span></h3>
                <p className="text-slate-400 text-xs font-bold uppercase tracking-widest">Adjust your metrics for precise calculation</p>
              </div>

              <div className="space-y-6">
                <div className="space-y-3">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1">Current Weight (kg)</label>
                  <input 
                    type="number"
                    value={weight}
                    onChange={(e) => setWeight(Number(e.target.value))}
                    className={`w-full p-5 rounded-3xl font-display text-xl font-bold outline-none border transition-all ${isDarkMode ? 'bg-slate-800 border-slate-700 text-white focus:border-sky-500' : 'bg-slate-50 border-slate-100 text-slate-900 focus:border-sky-500'}`}
                  />
                </div>

                <div className="space-y-3">
                  <div className="flex justify-between items-end ml-1">
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Hydration Goal (ml)</label>
                    <button 
                      onClick={() => setGoal(suggestedGoal)}
                      className="text-[9px] font-bold text-sky-500 uppercase tracking-widest hover:underline"
                    >
                      Use Suggested: {suggestedGoal}ml
                    </button>
                  </div>
                  <input 
                    type="number"
                    value={goal}
                    onChange={(e) => setGoal(Number(e.target.value))}
                    className={`w-full p-5 rounded-3xl font-display text-xl font-bold outline-none border transition-all ${isDarkMode ? 'bg-slate-800 border-slate-700 text-white focus:border-sky-500' : 'bg-slate-50 border-slate-100 text-slate-900 focus:border-sky-500'}`}
                  />
                </div>
              </div>

              <div className={`p-5 rounded-3xl border flex items-center gap-4 transition-colors ${isDarkMode ? 'bg-sky-500/10 border-sky-500/30' : 'bg-sky-50 border-sky-100'}`}>
                <div className="w-10 h-10 bg-sky-500 rounded-2xl flex items-center justify-center text-white shadow-lg shadow-sky-500/40">
                  <Settings className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-[10px] font-bold text-sky-500 uppercase tracking-widest">Formula Applied</p>
                  <p className={`font-bold text-xs ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>35ml per kg based on standard protocol</p>
                </div>
              </div>

              <div className="flex gap-4">
                <button 
                  onClick={() => setIsEditing(false)}
                  className={`flex-1 py-5 rounded-3xl font-bold text-sm uppercase tracking-widest transition-colors ${isDarkMode ? 'bg-slate-800 text-slate-400 hover:bg-slate-700' : 'bg-slate-100 text-slate-400 hover:bg-slate-200'}`}
                >
                  Cancel
                </button>
                <button 
                  onClick={handleSave}
                  disabled={saving}
                  className="flex-1 bg-slate-900 text-white py-5 rounded-3xl font-bold text-sm uppercase tracking-widest shadow-xl shadow-slate-200 hover:bg-slate-800 transition-all flex items-center justify-center gap-2"
                >
                  {saving ? 'Syncing...' : 'Confirm Sync'}
                </button>
              </div>
            </motion.div>
          </div>
        )}

        {isAvatarEditing && (
          <div className="fixed inset-0 z-[100] flex items-end justify-center sm:items-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsAvatarEditing(false)}
              className="absolute inset-0 bg-slate-950/60 backdrop-blur-sm"
            />
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              className={`relative w-full max-w-md rounded-[40px] p-8 space-y-8 transition-colors ${isDarkMode ? 'bg-slate-900' : 'bg-white'}`}
            >
              <div className="space-y-2 text-center">
                <h3 className={`text-2xl font-bold font-display uppercase tracking-tight ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>Choose Your <span className="text-sky-500">Spirit Animal</span></h3>
                <p className="text-slate-400 text-xs font-bold uppercase tracking-widest">Choose an avatar that represents your path</p>
              </div>

              <div className="grid grid-cols-4 gap-4">
                {animalAvatars.map((avatar) => (
                  <motion.button
                    key={avatar}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={() => handleAvatarUpdate(avatar)}
                    className={`aspect-square rounded-[24px] flex items-center justify-center text-3xl border transition-all ${
                      user.animal_avatar === avatar 
                        ? 'bg-sky-500 border-sky-400 shadow-lg shadow-sky-500/30' 
                        : (isDarkMode ? 'bg-slate-800 border-slate-700 hover:border-slate-600' : 'bg-slate-50 border-slate-100 hover:border-slate-200 shadow-inner')
                    }`}
                  >
                    {avatar}
                  </motion.button>
                ))}
              </div>

              <button 
                onClick={() => setIsAvatarEditing(false)}
                className={`w-full py-5 rounded-3xl font-bold text-sm uppercase tracking-widest transition-colors ${isDarkMode ? 'bg-slate-800 text-slate-400 hover:bg-slate-700' : 'bg-slate-100 text-slate-400 hover:bg-slate-200'}`}
              >
                Close Tactical View
              </button>
            </motion.div>
          </div>
        )}

        {isReminderEditing && (
          <div className="fixed inset-0 z-[100] flex items-end justify-center sm:items-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsReminderEditing(false)}
              className="absolute inset-0 bg-slate-950/60 backdrop-blur-sm"
            />
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              className={`relative w-full max-w-md rounded-[40px] p-8 space-y-8 transition-colors ${isDarkMode ? 'bg-slate-900' : 'bg-white'}`}
            >
              <div className="space-y-2">
                <h3 className={`text-2xl font-bold font-display uppercase tracking-tight ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>Reminder <span className="text-sky-500">Parameters</span></h3>
                <p className="text-slate-400 text-xs font-bold uppercase tracking-widest">Configure your tactical hydration cues</p>
              </div>

              <div className="space-y-6">
                <div className="flex items-center justify-between p-4 rounded-2xl border bg-slate-500/5 dark:border-slate-700">
                  <div className="flex items-center gap-3">
                    <Bell className={`w-5 h-5 ${remindersEnabled ? 'text-sky-500' : 'text-slate-400'}`} />
                    <p className={`font-bold text-sm uppercase tracking-tight ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>Active Protocol</p>
                  </div>
                  <button 
                    onClick={() => setRemindersEnabled(!remindersEnabled)}
                    className={`w-12 h-6 rounded-full relative transition-colors ${remindersEnabled ? 'bg-sky-500' : 'bg-slate-200 dark:bg-slate-700'}`}
                  >
                    <motion.div 
                      animate={{ x: remindersEnabled ? 24 : 0 }}
                      className="absolute left-1 top-1 w-4 h-4 bg-white rounded-full shadow-sm"
                    />
                  </button>
                </div>

                <div className="space-y-3">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1">Frequency (Hours)</label>
                  <input 
                    type="number"
                    step="0.5"
                    value={interval}
                    onChange={(e) => setInterval(Number(e.target.value))}
                    className={`w-full p-4 rounded-2xl font-display text-lg font-bold outline-none border transition-all ${isDarkMode ? 'bg-slate-800 border-slate-700 text-white focus:border-sky-500' : 'bg-slate-50 border-slate-200 text-slate-900 focus:border-sky-500'}`}
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-3">
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1">Blackout Start</label>
                    <input 
                      type="time"
                      value={sleepStart}
                      onChange={(e) => setSleepStart(e.target.value)}
                      className={`w-full p-4 rounded-2xl font-display text-sm font-bold outline-none border transition-all ${isDarkMode ? 'bg-slate-800 border-slate-700 text-white focus:border-sky-500' : 'bg-slate-50 border-slate-200 text-slate-900 focus:border-sky-500'}`}
                    />
                  </div>
                  <div className="space-y-3">
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1">Blackout End</label>
                    <input 
                      type="time"
                      value={sleepEnd}
                      onChange={(e) => setSleepEnd(e.target.value)}
                      className={`w-full p-4 rounded-2xl font-display text-sm font-bold outline-none border transition-all ${isDarkMode ? 'bg-slate-800 border-slate-700 text-white focus:border-sky-500' : 'bg-slate-50 border-slate-200 text-slate-900 focus:border-sky-500'}`}
                    />
                  </div>
                </div>
              </div>

              <div className="flex gap-4">
                <button 
                  onClick={() => setIsReminderEditing(false)}
                  className={`flex-1 py-5 rounded-3xl font-bold text-sm uppercase tracking-widest transition-colors ${isDarkMode ? 'bg-slate-800 text-slate-400 hover:bg-slate-700' : 'bg-slate-100 text-slate-400 hover:bg-slate-200'}`}
                >
                  Abort
                </button>
                <button 
                  onClick={handleSaveReminders}
                  disabled={saving}
                  className="flex-1 bg-slate-900 text-white py-5 rounded-3xl font-bold text-sm uppercase tracking-widest shadow-xl shadow-slate-200 hover:bg-slate-800 transition-all flex items-center justify-center gap-2"
                >
                  {saving ? 'Syncing...' : 'Deploy Protocol'}
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <div className="space-y-8">
        {sections.map((section, idx) => (
          <div key={idx} className="space-y-4">
            <h3 className="px-5 text-[9px] font-bold text-slate-400 uppercase tracking-[0.25em]">{section.title}</h3>
            <div className={`glass-card divide-y overflow-hidden transition-colors ${isDarkMode ? 'bg-slate-800/50 border-slate-700 divide-slate-700' : 'divide-slate-50 border-slate-50'}`}>
              {section.items.map((item, i) => (
                <button 
                  key={i} 
                  onClick={item.onClick || (item.label === 'Appearance' ? onToggleDarkMode : undefined)}
                  className={`w-full flex items-center gap-5 p-6 transition-colors group ${isDarkMode ? 'hover:bg-slate-700/50' : 'hover:bg-slate-50/50'}`}
                >
                  <div className={`w-11 h-11 ${item.bg} rounded-[18px] flex items-center justify-center transition-transform group-hover:scale-110 shadow-sm border border-white/50`}>
                    <item.icon className={`w-5 h-5 ${item.color}`} />
                  </div>
                  <div className="text-left flex-1">
                    <p className={`font-bold text-sm tracking-tight transition-colors ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>{item.label}</p>
                    <p className="text-[9px] font-bold text-slate-400 uppercase mt-0.5 tracking-wide">{item.label === 'Appearance' ? (isDarkMode ? 'Dark Protocol' : 'Light Matrix') : item.value}</p>
                  </div>
                  {item.label === 'Appearance' ? (
                    <div className={`w-12 h-6 rounded-full relative transition-colors ${isDarkMode ? 'bg-sky-500' : 'bg-slate-200'}`}>
                      <motion.div 
                        animate={{ x: isDarkMode ? 24 : 0 }}
                        className="absolute left-1 top-1 w-4 h-4 bg-white rounded-full shadow-sm"
                      />
                    </div>
                  ) : (
                    <ChevronRight className="w-4 h-4 text-slate-200 group-hover:text-slate-400 transition-all group-hover:translate-x-0.5" />
                  )}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className={`glass-card overflow-hidden transition-all duration-500 border-2 ${isDarkMode ? 'bg-red-500/5 border-red-500/20' : 'bg-red-50/20 border-red-100/50'}`}>
        <button 
          onClick={onLogout}
          className={`w-full flex items-center gap-5 p-7 text-red-500 transition-colors group ${isDarkMode ? 'hover:bg-red-900/30' : 'hover:bg-red-100/40'}`}
        >
          <div className="w-12 h-12 bg-red-100 rounded-[22px] flex items-center justify-center transition-all group-hover:scale-110 shadow-sm border border-white dark:bg-red-900/50 dark:border-red-500/20">
            <LogOut className="w-5 h-5" />
          </div>
          <p className="font-bold text-base tracking-widest uppercase font-display">Terminate Protocol</p>
          <ChevronRight className="w-5 h-5 text-red-200 ml-auto group-hover:translate-x-1 transition-transform" />
        </button>
      </div>

      <div className="text-center pb-8 space-y-3 opacity-40">
        <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest flex items-center justify-center gap-2">
          <ShieldCheck className="w-3.5 h-3.5" /> Encryption Verified: AES-256
        </p>
        <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">Build v2.4.1 // Professional Edition</p>
      </div>
    </div>
  );
};

export default Profile;
