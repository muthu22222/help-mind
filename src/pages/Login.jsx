import { useState, useContext } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Shield, Lock, User, ArrowRight, Zap } from 'lucide-react';
import { AppContext } from '../App';

export default function Login() {
  const navigate = useNavigate();
  const { setIsAuthenticated } = useContext(AppContext);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleLogin = (e) => {
    e.preventDefault();
    if (!email || !password) return;
    
    setIsSubmitting(true);
    // Simulate network authentication delay
    setTimeout(() => {
      setIsAuthenticated(true);
      navigate('/');
    }, 1500);
  };

  return (
    <div className="flex w-full h-screen items-center justify-center p-4 relative overflow-hidden bg-[#05070e]">
      
      {/* Background Ambience */}
      <div className="absolute inset-0 m-auto w-[600px] h-[600px] border border-cyan-500/10 rounded-full border-dashed animate-spin-slow opacity-30"></div>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-cyan-600/10 blur-[120px] rounded-full pointer-events-none"></div>

      <motion.div 
        initial={{ opacity: 0, y: 20, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="w-full max-w-md relative z-10"
      >
        <div className="glass-panel p-8 md:p-10 rounded-2xl border border-slate-700/50 shadow-[0_0_50px_rgba(0,0,0,0.8)] relative overflow-hidden group">
          
          {/* Top Edge Glow */}
          <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-cyan-500 to-transparent opacity-50"></div>

          {/* Header */}
          <div className="flex flex-col items-center mb-10 text-center">
            <div className="w-14 h-14 bg-slate-900 border border-cyan-400/50 shadow-[0_0_20px_rgba(34,211,238,0.2)] rounded-2xl flex items-center justify-center mb-4 text-cyan-400">
              <Shield className="w-7 h-7" />
            </div>
            <h1 className="text-2xl font-black uppercase tracking-[0.2em] text-white">
              help<span className="text-cyan-400 font-light">-</span>minds
            </h1>
            <p className="text-[10px] text-slate-500 uppercase tracking-widest font-bold mt-2">
              Identity Verification Required
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-5">
            {/* Input Group: Email */}
            <div className="space-y-1 group/input">
              <label className="text-[10px] uppercase font-bold tracking-widest text-slate-400 group-focus-within/input:text-cyan-400 transition-colors flex items-center justify-between">
                <span>Operative ID</span>
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-500">
                  <User className="h-4 w-4" />
                </div>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter email..."
                  required
                  className="w-full bg-slate-900/80 border border-slate-700 focus:border-cyan-500 text-white rounded-lg pl-10 pr-4 py-3 placeholder-slate-600 focus:outline-none transition-all shadow-inner font-mono text-sm"
                />
              </div>
            </div>

            {/* Input Group: Password */}
            <div className="space-y-1 group/input">
              <label className="text-[10px] uppercase font-bold tracking-widest text-slate-400 group-focus-within/input:text-cyan-400 transition-colors flex items-center justify-between">
                <span>Passcode</span>
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-500">
                  <Lock className="h-4 w-4" />
                </div>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  required
                  className="w-full bg-slate-900/80 border border-slate-700 focus:border-cyan-500 text-white rounded-lg pl-10 pr-4 py-3 placeholder-slate-600 focus:outline-none transition-all shadow-inner font-mono text-sm tracking-widest"
                />
              </div>
            </div>

            <div className="pt-2">
              <button
                type="submit"
                disabled={isSubmitting || !email || !password}
                className="w-full relative group overflow-hidden bg-cyan-600 hover:bg-cyan-500 disabled:bg-slate-800 disabled:hover:bg-slate-800 text-white disabled:text-slate-500 py-3.5 rounded-lg font-bold uppercase tracking-widest transition-all cursor-pointer shadow-[0_0_15px_rgba(34,211,238,0.3)] disabled:shadow-none flex items-center justify-center gap-2 text-sm"
              >
                {isSubmitting ? (
                  <>
                    <Zap className="w-4 h-4 animate-pulse text-cyan-400" />
                    <span>Verifying...</span>
                  </>
                ) : (
                  <>
                    Authenticate <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </>
                )}
                
                {/* Glow sweep effect */}
                {!isSubmitting && (
                  <div className="absolute inset-0 -translate-x-full group-hover:animate-[shimmer_1.5s_infinite] bg-gradient-to-r from-transparent via-white/20 to-transparent pointer-events-none"></div>
                )}
              </button>
            </div>
          </form>

          {/* Footer Text */}
          <div className="mt-8 text-center border-t border-slate-800/50 pt-6">
            <p className="text-[10px] uppercase text-slate-500 tracking-widest font-bold">
              Secure Local Environment
            </p>
          </div>
        </div>
      </motion.div>

      <style dangerouslySetInnerHTML={{__html: `
        @keyframes shimmer {
          100% { transform: translateX(100%); }
        }
        .animate-spin-slow {
          animation: spin 30s linear infinite;
        }
      `}}/>
    </div>
  );
}
