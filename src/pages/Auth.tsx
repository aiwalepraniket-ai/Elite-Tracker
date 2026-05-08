import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Droplets, Mail, Lock, User as UserIcon, ArrowRight, Activity, ChevronRight } from 'lucide-react';
import { api } from '../lib/api';

interface Props {
  onAuthSuccess: (user: any) => void;
}

const Auth: React.FC<Props> = ({ onAuthSuccess }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    weight: 70,
    activityLevel: 'moderate'
  });

  const handleInputChange = (field: string, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (error) setError('');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (loading) return;
    
    // Gmail validation
    const emailLower = formData.email.toLowerCase().trim();
    if (!emailLower.endsWith('@gmail.com')) {
      setError('Please use a valid @gmail.com address');
      return;
    }

    setLoading(true);
    setError('');
    
    try {
      let response;
      if (isLogin) {
        response = await api.auth.login({ email: emailLower, password: formData.password });
      } else {
        response = await api.auth.register({ ...formData, email: emailLower });
      }
      
      if (response && response.user) {
        if (response.token) {
          localStorage.setItem('token', response.token);
        }
        onAuthSuccess(response.user);
      } else {
        throw new Error('Authentication failed: No user data received');
      }
    } catch (e: any) {
      console.error('Auth Error:', e);
      let msg = e.message || 'An unexpected error occurred';
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F3F7FA] flex flex-col justify-center px-8 max-w-[430px] mx-auto font-sans relative overflow-hidden">
      {/* Dynamic Background Elements */}
      <div className="absolute top-[-10%] right-[-20%] w-[100%] h-[40%] bg-sky-200/20 rounded-full blur-[100px]" />
      <div className="absolute bottom-[-10%] left-[-20%] w-[100%] h-[40%] bg-indigo-200/20 rounded-full blur-[100px]" />

      <div className="relative space-y-10">
        <div className="text-center space-y-6">
          <motion.div 
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="w-20 h-20 icon-gradient-blue rounded-[28px] shadow-2xl shadow-sky-200 flex items-center justify-center mx-auto"
          >
            <Droplets className="w-10 h-10 text-white" />
          </motion.div>
          <div className="space-y-1">
            <h1 className="text-4xl font-bold text-slate-900 tracking-tighter font-display uppercase">Elite <span className="text-sky-500">Tracker</span></h1>
            <p className="text-slate-400 font-bold text-[10px] uppercase tracking-[0.3em]">Access Authorized Systems</p>
          </div>
        </div>

        <motion.div 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="glass-card p-8 border border-white/40"
        >
          <form onSubmit={handleSubmit} className="space-y-4">
            <AnimatePresence mode="wait">
              {!isLogin && (
                <motion.div 
                  key="name"
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="space-y-1 overflow-hidden"
                >
                  <div className="relative">
                    <UserIcon className="absolute left-5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-300" />
                    <input
                      type="text"
                      placeholder="Display Name"
                      required={!isLogin}
                      className="w-full bg-slate-50 border border-slate-100 py-4.5 pl-12 pr-5 rounded-3xl focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:bg-white transition-all font-bold text-slate-900 placeholder:text-slate-300 text-sm"
                      value={formData.name}
                      onChange={e => handleInputChange('name', e.target.value)}
                    />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <div className="relative">
              <Mail className="absolute left-5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-300" />
              <input
                type="email"
                placeholder="Gmail Address"
                required
                className="w-full bg-slate-50 border border-slate-100 py-4.5 pl-12 pr-5 rounded-3xl focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:bg-white transition-all font-bold text-slate-900 placeholder:text-slate-300 text-sm"
                value={formData.email}
                onChange={e => handleInputChange('email', e.target.value)}
              />
            </div>

            <div className="relative">
              <Lock className="absolute left-5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-300" />
              <input
                type="password"
                placeholder="Secure Password"
                required
                className="w-full bg-slate-50 border border-slate-100 py-4.5 pl-12 pr-5 rounded-3xl focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:bg-white transition-all font-bold text-slate-900 placeholder:text-slate-300 text-sm"
                value={formData.password}
                onChange={e => handleInputChange('password', e.target.value)}
              />
            </div>

            {!isLogin && (
               <motion.div 
                 initial={{ opacity: 0 }}
                 animate={{ opacity: 1 }}
                 className="grid grid-cols-2 gap-3"
               >
                  <div className="relative">
                    <Activity className="absolute left-4 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-300" />
                    <input
                      type="number"
                      placeholder="Weight"
                      className="w-full bg-slate-50 border border-slate-100 py-4 pl-10 pr-4 rounded-[24px] focus:outline-none focus:ring-2 focus:ring-sky-500/20 transition-all font-bold text-slate-900 placeholder:text-slate-300 text-xs"
                      value={formData.weight}
                      onChange={e => handleInputChange('weight', parseInt(e.target.value))}
                    />
                  </div>
                  <div className="relative">
                    <select
                      className="w-full bg-slate-50 border border-slate-100 py-4 px-5 rounded-[24px] focus:outline-none focus:ring-2 focus:ring-sky-500/20 transition-all font-bold text-slate-900 appearance-none text-xs cursor-pointer"
                      value={formData.activityLevel}
                      onChange={e => handleInputChange('activityLevel', e.target.value)}
                    >
                      <option value="sedentary">Sedentary</option>
                      <option value="moderate">Moderate</option>
                      <option value="active">Active</option>
                    </select>
                  </div>
               </motion.div>
            )}

            {error && (
              <motion.div 
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-red-50 p-4 rounded-3xl border border-red-100 flex flex-col gap-2"
              >
                <div className="flex items-center gap-2">
                   <Lock className="w-3 h-3 text-red-500" />
                   <p className="text-red-600 text-[10px] font-bold">
                    {error}
                  </p>
                </div>
                
                {error.includes('already registered') && !isLogin && (
                  <button 
                    type="button"
                    onClick={() => setIsLogin(true)}
                    className="w-full bg-white text-sky-600 py-2 rounded-xl text-[9px] font-bold uppercase tracking-widest border border-sky-100"
                  >
                    Switch to Login
                  </button>
                )}
              </motion.div>
            )}

            <motion.button
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.99 }}
              type="submit"
              disabled={loading}
              className="w-full bg-slate-900 text-white py-5 rounded-[28px] font-bold text-base shadow-xl disabled:opacity-70 transition-all flex items-center justify-center gap-2 mt-2 group"
            >
              {loading ? (
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <>
                  <span>{isLogin ? 'Sign In Systems' : 'Initialize Profile'}</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </>
              )}
            </motion.button>
          </form>
        </motion.div>

        <div className="text-center font-bold">
          <button 
            onClick={() => setIsLogin(!isLogin)}
            className="text-slate-400 text-[10px] uppercase tracking-[0.2em] hover:text-sky-500 transition-colors"
          >
            {isLogin ? "Create your account" : "Back to login"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Auth;
