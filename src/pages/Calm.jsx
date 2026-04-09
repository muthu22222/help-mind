import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Hexagon, Pause, Play, RotateCcw } from 'lucide-react';

export default function Calm() {
  const [isActive, setIsActive] = useState(false);
  const [phase, setPhase] = useState('Standby'); 
  const [timer, setTimer] = useState(0);

  // Tactical Breathing Sequence (Box breathing or 4-7-8 adapted)
  useEffect(() => {
    let interval;
    if (isActive) {
      interval = setInterval(() => {
        setTimer(p => {
          const newTime = p + 1;
          if (newTime <= 4) setPhase('Inhale');
          else if (newTime <= 11) setPhase('Hold');
          else if (newTime <= 19) setPhase('Exhale');
          else return 0; 
          return newTime;
        });
      }, 1000);
    } else {
      setPhase('Standby');
      setTimer(0);
    }
    return () => clearInterval(interval);
  }, [isActive]);

  const toggle = () => setIsActive(!isActive);
  const reset = () => { setIsActive(false); setTimer(0); setPhase('Standby'); };

  let scale = 1;
  if (isActive) {
    if (timer <= 4) scale = 1 + (timer / 4) * 0.8; 
    else if (timer <= 11) scale = 1.8;
    else if (timer <= 19) scale = 1.8 - ((timer - 11) / 8) * 0.8;
  }

  return (
    <motion.div 
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      className="max-w-4xl mx-auto pb-24 md:pb-0 h-[80vh] flex flex-col items-center justify-center relative"
    >
      <div className="absolute top-0 w-full text-center py-6">
        <h1 className="text-3xl font-black uppercase text-white tracking-widest flex items-center justify-center gap-3">
          <Hexagon className="w-8 h-8 text-cyan-400" />
          Regulation Protocol
        </h1>
        <p className="text-cyan-600 font-bold uppercase tracking-widest mt-2 text-xs">Tactical Breathing Sequence Activated</p>
      </div>

      <div className="relative flex items-center justify-center w-80 h-80 my-10">
        {/* Animated breathing elements */}
        <motion.div 
          animate={{ scale }}
          transition={{ duration: 1, ease: "easeInOut" }}
          className="absolute inset-0 m-auto w-40 h-40 rounded-full border border-cyan-500/50 outline outline-4 outline-cyan-500/10 shadow-[0_0_50px_rgba(34,211,238,0.2)]"
        />
        <motion.div 
          animate={{ scale: scale * 0.7 }}
          transition={{ duration: 1, ease: "easeInOut" }}
          className="absolute inset-0 m-auto w-48 h-48 border border-blue-500/30 rounded-full border-dashed"
          style={{ animation: 'spin 10s linear infinite' }}
        />
        
        {/* Core hexagon */}
        <div className="absolute inset-0 m-auto w-32 h-32 bg-slate-900 border-2 border-cyan-500 shadow-[0_0_20px_rgba(34,211,238,0.5)] flex items-center justify-center z-10 clip-hexagon">
          <AnimatePresence mode="wait">
            <motion.span
              key={phase}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.2 }}
              className="text-center font-black uppercase tracking-widest text-cyan-400 drop-shadow-[0_0_5px_rgba(34,211,238,0.8)]"
            >
              {phase}
            </motion.span>
          </AnimatePresence>
        </div>
      </div>

      <div className="flex items-center gap-4 mt-8 z-10 w-full justify-center">
        <button 
          onClick={toggle}
          className="bg-cyan-600 hover:bg-cyan-500 text-white w-48 py-4 rounded-lg font-bold uppercase tracking-wider flex items-center justify-center gap-3 transition-transform active:scale-95 shadow-[0_0_15px_rgba(34,211,238,0.4)] cursor-pointer"
        >
          {isActive ? <><Pause className="w-5 h-5"/> Suspend</> : <><Play className="w-5 h-5"/> Initiate</>}
        </button>
        <button 
          onClick={reset}
          title="Reset"
          className="bg-slate-900 border border-slate-700 hover:border-cyan-500 text-slate-400 hover:text-cyan-400 p-4 rounded-lg transition-all cursor-pointer glow-hover"
        >
          <RotateCcw className="w-5 h-5" />
        </button>
      </div>

      <div className="mt-12 glass-panel p-6 rounded-xl max-w-md w-full text-center border-l-4 border-l-cyan-500">
        <p className="font-bold text-slate-300 uppercase tracking-widest text-xs mb-3">Protocol Steps:</p>
        <ol className="text-left text-sm font-mono text-cyan-500 space-y-2 ml-4">
          <li>1. INTAKE OXYGEN: 4 SEC</li>
          <li>2. RETAIN PRESSURE: 7 SEC</li>
          <li>3. RELEASE GRADUAL: 8 SEC</li>
        </ol>
      </div>

      <style dangerouslySetInnerHTML={{__html: `
        .clip-hexagon {
          clip-path: polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%);
        }
        @keyframes spin { 100% { transform: rotate(360deg); } }
      `}}/>
    </motion.div>
  );
}
