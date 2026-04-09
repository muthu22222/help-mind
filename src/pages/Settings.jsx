import { useContext, useState } from 'react';
import { AppContext } from '../App';
import { motion } from 'framer-motion';
import { Key, ShieldAlert, CheckCircle2, Sliders } from 'lucide-react';

export default function Settings() {
  const { apiKey, setApiKey } = useContext(AppContext);
  const [inputKey, setInputKey] = useState(apiKey);
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    localStorage.setItem('gemini_api_key', inputKey);
    setApiKey(inputKey);
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }} 
      animate={{ opacity: 1, y: 0 }} 
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.4 }}
      className="max-w-3xl mx-auto pb-24 md:pb-0 font-sans"
    >
      <div className="mb-10">
        <h1 className="text-3xl font-black uppercase text-white tracking-widest flex items-center gap-3">
          <Sliders className="w-8 h-8 text-cyan-400" />
          System Config
        </h1>
        <p className="text-slate-500 font-bold uppercase tracking-widest text-xs mt-2">Manage backend connections and protocols</p>
      </div>

      <div className="space-y-6">
        {/* API Key Section */}
        <section className="glass-panel border-l-4 border-l-cyan-500 rounded-xl overflow-hidden relative group">
          <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/5 blur-3xl group-hover:bg-cyan-500/10 transition-colors"></div>
          <div className="border-b border-slate-800 p-6 flex items-start gap-4">
            <div className="bg-slate-900 border border-slate-700 p-3 rounded-lg text-cyan-400">
              <Key className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-lg font-bold uppercase tracking-wider text-slate-200 mb-1">API Authorization Key</h2>
              <p className="text-sm text-slate-500 font-medium max-w-xl line-clamp-2">
                Aegis AI requires a valid Google Generative API token to function. Credentials are stored securely in local browser storage.
              </p>
            </div>
          </div>
          <div className="p-6 relative z-10">
            <div className="flex gap-3 max-w-xl">
              <input 
                type="password"
                value={inputKey}
                onChange={(e) => setInputKey(e.target.value)}
                placeholder="Enter Access Token..."
                className="flex-1 bg-slate-900 border border-slate-700 focus:border-cyan-400 rounded-lg px-4 py-3 outline-none transition-all text-cyan-100 font-mono text-sm placeholder-slate-600 shadow-inner"
              />
              <button 
                onClick={handleSave}
                className="bg-cyan-600 hover:bg-cyan-500 text-white px-8 py-3 rounded-lg font-bold uppercase tracking-widest transition-all cursor-pointer glow-hover flex items-center gap-2"
              >
                {saved ? <><CheckCircle2 className="w-4 h-4" /> Saved</> : 'Verify'}
              </button>
            </div>
          </div>
        </section>

        {/* Global Interface Section */}
        <section className="glass-panel rounded-xl overflow-hidden">
          <div className="p-6 flex items-center justify-between">
            <div className="flex items-start gap-4">
              <div className="bg-slate-900 border border-slate-700 p-3 rounded-lg text-blue-400">
                <Sliders className="w-6 h-6" />
              </div>
              <div>
                <h2 className="text-lg font-bold uppercase tracking-wider text-slate-200 mb-1">Operating Mode</h2>
                <p className="text-sm text-slate-500 font-medium">System is locked to High-Contrast Tactical interface.</p>
              </div>
            </div>
            
            <div className="bg-slate-900 border border-cyan-500 text-cyan-400 font-bold tracking-widest uppercase text-[10px] px-3 py-1.5 rounded">
              LOCKED
            </div>
          </div>
        </section>

        {/* Disclaimer */}
        <section className="bg-red-900/10 border border-red-500/30 rounded-xl p-6 flex items-start gap-4 shadow-[inset_0_0_20px_rgba(220,38,38,0.05)]">
          <ShieldAlert className="w-6 h-6 text-red-500 shrink-0 mt-0.5" />
          <div>
            <h3 className="font-bold text-red-400 uppercase tracking-widest mb-1 text-sm">Medical Disclaimer Protocol</h3>
            <p className="text-sm text-slate-400 leading-relaxed font-medium">
              Aegis is an experimental cognitive readiness tool and is <strong className="text-red-300">not</strong> certified for medical, psychological, or psychiatric evaluation. In an emergency, initiate contact with local emergency personnel immediately.
            </p>
          </div>
        </section>
      </div>
    </motion.div>
  );
}
