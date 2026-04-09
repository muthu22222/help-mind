import { useContext, useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { AreaChart, Area, ResponsiveContainer, YAxis, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar as RechartsRadar } from 'recharts';
import { Zap, Shield, Radar, Target, BatteryCharging, Flame, Activity, Crosshair, BrainCircuit, TerminalSquare, AlertTriangle, Fingerprint, Lock, Cpu, Wifi } from 'lucide-react';
import { AppContext } from '../App';

export default function Dashboard() {
  const navigate = useNavigate();
  const { moodEntries } = useContext(AppContext);
  const [showMoodPopup, setShowMoodPopup] = useState(false);
  const [readiness, setReadiness] = useState(0);
  const [terminalText, setTerminalText] = useState("> System Boot...\n> Establishing Neural Link...\n> Link Active.");

  useEffect(() => {
    const lastCheck = sessionStorage.getItem('daily_mood_check');
    if (!lastCheck) {
      setTimeout(() => setShowMoodPopup(true), 1500);
    }
    
    // Animate readiness
    let start = 0;
    const interval = setInterval(() => {
      start += 2;
      if (start >= 84) {
        clearInterval(interval);
        setReadiness(84);
      } else {
        setReadiness(start);
      }
    }, 20);

    // Simulate Terminal output
    const messages = [
      "> Decrypting local engrams...",
      "> Stabilizing cognitive frequency...",
      "> Routine check: All sensors NOMINAL.",
      "> Detecting slight elevated cortisol levels.",
      "> Recommendation: Regulate breathing.",
      "> Audio environment analysis: Quiet.",
      "> Neural synchronization complete."
    ];
    let msgIndex = 0;
    const termInterval = setInterval(() => {
      if (msgIndex < messages.length) {
        setTerminalText(prev => prev + "\n" + messages[msgIndex]);
        msgIndex++;
      }
    }, 2000);

    return () => {
      clearInterval(interval);
      clearInterval(termInterval);
    };
  }, []);

  const handleMoodSelect = (moodVal) => {
    sessionStorage.setItem('daily_mood_check', 'done');
    setShowMoodPopup(false);
  };

  const chartData = moodEntries.length > 3 ? moodEntries : [
    { day: 'M', power: 4 }, { day: 'T', power: 5 }, { day: 'W', power: 3 }, 
    { day: 'T', power: 8 }, { day: 'F', power: 7 }, { day: 'S', power: 9 }
  ];

  const radarData = [
    { subject: 'Focus', A: 120, fullMark: 150 },
    { subject: 'Calm', A: 98, fullMark: 150 },
    { subject: 'Energy', A: 86, fullMark: 150 },
    { subject: 'Logic', A: 130, fullMark: 150 },
    { subject: 'Empathy', A: 110, fullMark: 150 },
    { subject: 'Resilience', A: 95, fullMark: 150 },
  ];

  const gridVariants = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { staggerChildren: 0.15, delayChildren: 0.1 } }
  };
  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } }
  };

  return (
    <motion.div 
      initial="hidden" animate="show" variants={gridVariants}
      className="max-w-7xl mx-auto pb-4 md:pb-0 h-full flex flex-col relative"
    >
      {/* Massive Global Background Brain & Grid */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none -z-10 flex items-center justify-center opacity-10">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cyber-hacker.png')] mix-blend-overlay opacity-30"></div>
        <motion.div 
          animate={{ scale: [1, 1.05, 1], rotate: [0, 1, -1, 0] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          className="relative w-[800px] h-[800px]"
        >
          <BrainCircuit className="w-full h-full text-cyan-500 absolute drop-shadow-[0_0_30px_rgba(34,211,238,0.8)]" strokeWidth={0.5} />
          <motion.div animate={{ opacity: [0.2, 0.8, 0.2] }} transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}>
            <BrainCircuit className="w-full h-full text-blue-400 absolute" strokeWidth={1} />
          </motion.div>
          <motion.div 
            animate={{ top: ['-20%', '120%'] }}
            transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
            className="absolute left-0 w-full h-[5px] bg-cyan-300 shadow-[0_0_40px_rgba(34,211,238,1)] z-10 blur-[1px]"
          />
        </motion.div>
      </div>

      {/* Top Header */}
      <motion.div variants={itemVariants} className="flex justify-between items-center mb-6 mt-2 border-b border-cyan-500/20 pb-4">
        <div>
          <h1 className="text-3xl md:text-4xl font-black text-white uppercase tracking-wider flex items-center gap-3 font-mono">
            help-minds
            <span className="flex items-center gap-2 px-3 py-1 bg-cyan-500/20 text-cyan-400 text-[10px] rounded border border-cyan-500/50 relative overflow-hidden group">
              <span className="relative z-10 font-bold tracking-widest flex items-center gap-1"><Wifi className="w-3 h-3 animate-pulse"/> LINK ACTIVE</span>
            </span>
          </h1>
          <p className="text-slate-500 uppercase tracking-[0.2em] text-[10px] font-bold mt-1">emotion and stress detector</p>
        </div>
        <div className="hidden md:flex gap-4">
          <div className="text-right">
            <p className="text-[10px] text-cyan-500 font-mono tracking-widest">ENCRYPTION LEVEL</p>
            <p className="text-white font-black uppercase text-sm">Military Grade AES-256</p>
          </div>
          <Lock className="w-8 h-8 text-cyan-600/50" />
        </div>
      </motion.div>

      {/* Modern Bento Grid Layout */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-5 w-full relative z-10">
        
        {/* Core Readiness (Large Span) */}
        <motion.div 
          variants={itemVariants}
          className="md:col-span-8 glass-panel rounded-xl p-6 flex flex-col md:flex-row items-center gap-8 relative overflow-hidden group backdrop-blur-xl bg-slate-900/60 border border-cyan-500/30"
        >
          <div className="absolute -left-20 -top-20 w-64 h-64 bg-cyan-600/20 blur-3xl rounded-full pointer-events-none"></div>
          
          <div className="relative flex items-center justify-center w-40 h-40 shrink-0">
            <svg className="w-40 h-40 transform -rotate-90">
              <circle cx="80" cy="80" r="70" stroke="currentColor" strokeWidth="8" fill="transparent" className="text-slate-800" />
              <circle cx="80" cy="80" r="70" stroke="currentColor" strokeWidth="8" fill="transparent" 
                strokeDasharray="440" 
                strokeDashoffset={440 - (440 * readiness) / 100} 
                className="text-cyan-400 transition-all duration-1000 ease-out drop-shadow-[0_0_10px_rgba(34,211,238,0.8)]" 
              />
            </svg>
            <div className="absolute flex flex-col items-center">
              <span className="text-4xl font-black text-white font-mono">{readiness}%</span>
            </div>
            <motion.div animate={{ rotate: 360 }} transition={{ duration: 15, repeat: Infinity, ease: 'linear' }} className="absolute inset-0 border border-slate-600 border-dashed rounded-full pointer-events-none opacity-50" />
            <motion.div animate={{ rotate: -360 }} transition={{ duration: 25, repeat: Infinity, ease: 'linear' }} className="absolute -inset-4 border border-cyan-500/20 rounded-full pointer-events-none opacity-50" />
          </div>
          
          <div className="flex-1 text-center md:text-left relative z-10 w-full">
            <h2 className="text-xl font-bold uppercase tracking-widest text-slate-300 mb-2 flex items-center justify-center md:justify-start gap-2 font-mono">
              <Cpu className="w-5 h-5 text-cyan-400" /> Cognitive Processors
            </h2>
            <p className="text-slate-400 text-xs mb-6 max-w-sm tracking-wider leading-relaxed">
              Neural limits operating within safe thresholds. Adrenaline baseline stable. Subconscious stress detected at minimal levels. 
            </p>
            <div className="flex flex-wrap gap-4 justify-center md:justify-start">
              <button 
                onClick={() => navigate('/chat')}
                className="neo-btn flex items-center gap-2 border border-cyan-400 text-white shadow-[0_0_20px_rgba(34,211,238,0.2)]"
              >
                <TerminalSquare className="w-4 h-4" /> Initialize Link
              </button>
              <button 
                onClick={() => navigate('/calm')}
                className="neo-btn flex items-center gap-2 border border-slate-600 text-slate-300 before:!bg-transparent hover:border-cyan-400 hover:text-white"
              >
                <Activity className="w-4 h-4" /> Stabilize
              </button>
            </div>
          </div>
        </motion.div>

        {/* Live Terminal Data Feed */}
        <motion.div 
          variants={itemVariants}
          className="md:col-span-4 glass-panel rounded-xl flex flex-col relative overflow-hidden bg-[#020617] border border-cyan-900 min-h-[300px]"
        >
          <div className="bg-slate-900 border-b border-cyan-900 px-4 py-2 flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-red-500"></div>
            <div className="w-2 h-2 rounded-full bg-yellow-500"></div>
            <div className="w-2 h-2 rounded-full bg-green-500"></div>
            <span className="text-[9px] text-slate-500 font-mono tracking-widest uppercase ml-2">Sys_Log.exe</span>
          </div>
          <div className="p-4 flex-1 overflow-auto">
            <pre className="text-green-500 font-mono text-[10px] sm:text-xs leading-relaxed whitespace-pre-wrap flex flex-col justify-end min-h-full">
              {terminalText}
              <motion.span animate={{ opacity: [1, 0, 1] }} transition={{ duration: 0.8, repeat: Infinity }} className="inline-block w-2 h-4 bg-green-500 ml-1 translate-y-1"></motion.span>
            </pre>
          </div>
        </motion.div>

        {/* Radar Biometrics Chart */}
        <motion.div 
          variants={itemVariants}
          className="md:col-span-4 glass-panel rounded-xl p-6 relative overflow-hidden bg-slate-900/60 min-h-[250px] border border-cyan-500/20 flex flex-col items-center justify-center"
        >
          <h3 className="absolute top-4 left-4 font-bold text-slate-400 uppercase tracking-widest text-[10px] flex items-center gap-2 font-mono">
            <Fingerprint className="w-3 h-3 text-cyan-400" /> Biometric Signature
          </h3>
          <div className="w-full h-full mt-6">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart cx="50%" cy="50%" outerRadius="70%" data={radarData}>
                <PolarGrid stroke="#0f172a" />
                <PolarAngleAxis dataKey="subject" tick={{ fill: '#38bdf8', fontSize: 10 }} />
                <PolarRadiusAxis angle={30} domain={[0, 150]} tick={false} axisLine={false} />
                <RechartsRadar name="User" dataKey="A" stroke="#22d3ee" fill="#22d3ee" fillOpacity={0.3} />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* Advanced Gamification / Biological Necessities Tracker */}
        <motion.div 
          variants={itemVariants}
          className="md:col-span-8 glass-panel rounded-xl p-6 relative overflow-hidden bg-slate-900/60 border border-cyan-500/20"
        >
          <h3 className="font-bold text-slate-400 uppercase tracking-widest text-[10px] flex items-center gap-2 font-mono mb-6">
            <Target className="w-3 h-3 text-cyan-400" /> Maintenance Protocols
          </h3>
          
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
             {/* Hydration */}
             <div className="bg-slate-950/80 p-4 rounded border border-slate-800 flex flex-col gap-2 relative group hover:border-cyan-500/50 transition-colors">
               <div className="flex justify-between items-center w-full">
                 <span className="text-[10px] text-cyan-500 font-mono font-bold uppercase tracking-widest">H2O INFUSION</span>
                 <span className="text-white text-xs font-black font-mono">65%</span>
               </div>
               <div className="w-full h-1 bg-slate-800 rounded overflow-hidden">
                 <div className="h-full bg-cyan-500 w-[65%] shadow-[0_0_10px_rgba(34,211,238,0.8)]"></div>
               </div>
             </div>
             
             {/* Sleep */}
             <div className="bg-slate-950/80 p-4 rounded border border-slate-800 flex flex-col gap-2 relative group hover:border-purple-500/50 transition-colors">
               <div className="flex justify-between items-center w-full">
                 <span className="text-[10px] text-purple-400 font-mono font-bold uppercase tracking-widest">REM CYCLE</span>
                 <span className="text-white text-xs font-black font-mono">4.5 Hrs</span>
               </div>
               <div className="w-full h-1 bg-slate-800 rounded overflow-hidden">
                 <div className="h-full bg-purple-500 w-[40%] shadow-[0_0_10px_rgba(168,85,247,0.8)]"></div>
               </div>
             </div>

             {/* Exercise */}
             <div className="bg-slate-950/80 p-4 rounded border border-slate-800 flex flex-col gap-2 relative group hover:border-orange-500/50 transition-colors">
               <div className="flex justify-between items-center w-full">
                 <span className="text-[10px] text-orange-500 font-mono font-bold uppercase tracking-widest">KINETIC OUTPUT</span>
                 <span className="text-white text-xs font-black font-mono">ACTIVE</span>
               </div>
               <div className="w-full h-1 bg-slate-800 rounded overflow-hidden">
                 <div className="h-full bg-orange-500 w-[100%] shadow-[0_0_10px_rgba(249,115,22,0.8)]"></div>
               </div>
             </div>
          </div>
        </motion.div>

        {/* Deep Acoustic Therapy */}
        <motion.div 
          variants={itemVariants}
          className="md:col-span-12 glass-panel rounded-xl p-6 relative overflow-hidden bg-slate-900/60 border border-cyan-500/20"
        >
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-bold text-slate-400 uppercase tracking-widest text-[10px] flex items-center gap-2 font-mono">
              <Activity className="w-3 h-3 text-cyan-400" /> Neural Acoustics Generator
            </h3>
            <span className="text-[9px] text-slate-500 font-mono uppercase tracking-widest">Frequency Modulation</span>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {['Alpha Waves (10Hz)','Deep Delta (2Hz)','Brown Noise','Binaural Focus'].map((track, i) => (
              <div key={i} className="border border-slate-700 bg-slate-950 p-4 rounded hover:bg-slate-800 hover:border-cyan-400 transition-colors cursor-pointer group flex flex-col items-center justify-center gap-3">
                <div className="w-10 h-10 rounded-full border border-slate-600 group-hover:border-cyan-400 flex items-center justify-center text-slate-500 group-hover:text-cyan-400 group-hover:shadow-[0_0_15px_rgba(34,211,238,0.4)]">
                  <div className="w-3 h-3 bg-current rounded-sm"></div>
                </div>
                <span className="text-[10px] font-mono text-center text-slate-400 group-hover:text-white">{track}</span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Analytics Graph Bottom */}
        <motion.div 
          variants={itemVariants}
          className="md:col-span-12 glass-panel rounded-xl p-6 relative overflow-hidden min-h-[300px] bg-slate-900/60 border border-cyan-500/20"
        >
          <div className="flex items-center justify-between mb-6 z-10 relative">
            <h3 className="font-bold text-slate-400 uppercase tracking-widest text-[10px] flex items-center gap-2 font-mono">
              <Radar className="w-3 h-3 text-cyan-400" /> Neural Fluctuation Memory
            </h3>
            <span className="text-[9px] px-2 py-1 bg-slate-800 rounded border border-slate-700 text-cyan-500 font-bold uppercase tracking-widest animate-pulse">Recording...</span>
          </div>
          
          <div className="h-48 w-full absolute bottom-0 left-0 right-0 z-0">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="chartGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#22d3ee" stopOpacity={0.4}/>
                    <stop offset="100%" stopColor="#22d3ee" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <YAxis hide domain={['dataMin - 2', 'dataMax + 2']} />
                <Area 
                  type="monotone" 
                  dataKey="power" 
                  stroke="#22d3ee" 
                  strokeWidth={2} 
                  fill="url(#chartGradient)" 
                  animationDuration={1500}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
          <div className="absolute bottom-4 left-6 z-10 font-mono text-[9px] text-cyan-700 uppercase tracking-widest">
            x_axis: Trajectory / y_axis: Output Variance
          </div>
        </motion.div>

        {/* Hard Override Button */}
        <motion.div variants={itemVariants} className="md:col-span-12 group cursor-pointer relative w-full mt-4 pb-20">
            <div className="absolute inset-0 bg-red-600/20 blur hover:bg-red-600/40 transition-colors"></div>
            <div 
              onClick={() => navigate('/chat')}
              className="relative w-full border border-red-500/50 bg-slate-900/90 py-5 rounded-xl flex items-center justify-between px-8 text-red-500 hover:text-white hover:bg-red-900 transition-all shadow-[inset_0_0_20px_rgba(220,38,38,0.2)]"
            >
              <div className="flex items-center gap-4">
                <AlertTriangle className="w-8 h-8 animate-pulse" />
                <div className="text-left">
                  <h3 className="font-black uppercase tracking-[0.3em] text-lg">Initiate Hard Override</h3>
                  <p className="text-[10px] uppercase font-mono tracking-widest opacity-70">Bypass standard protocols for immediate emotional intervention</p>
                </div>
              </div>
              <div className="font-mono text-2xl font-black opacity-30 hidden sm:block">SYS_BRK</div>
            </div>
        </motion.div>

      </div>

      {/* Daily Mood Check-In Modal */}
      <AnimatePresence>
        {showMoodPopup && (
          <motion.div init={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-950/90 backdrop-blur-xl">
            <motion.div initial={{ scale: 0.9, y: 20 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.9, y: 20 }} className="bg-slate-900 border border-slate-700 max-w-sm w-full overflow-hidden shadow-[0_0_50px_rgba(0,0,0,1)] p-8 text-center relative pointer-events-auto filter drop-shadow-2xl rounded-none">
              <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-cyan-500 to-transparent"></div>
              <div className="absolute top-2 left-2 text-[8px] font-mono text-cyan-600">AUTH: REQ</div>
              <div className="absolute top-2 right-2 text-[8px] font-mono text-cyan-600">TERMINAL: 1A</div>
              <Crosshair className="w-10 h-10 text-cyan-400 mx-auto mb-4 animate-[spin_4s_linear_infinite]" />
              <h3 className="text-xl font-black uppercase text-white tracking-[0.2em] mb-2 font-mono">Biometric Status</h3>
              <p className="text-slate-500 font-mono text-[9px] uppercase mb-8">Supply psychological telemetry</p>
              
              <div className="flex justify-center gap-3 mb-8">
                {['😓','😐','🙂','🚀'].map((emoji, i) => (
                  <button key={i} onClick={() => handleMoodSelect(emoji)} className="w-14 h-14 bg-slate-950 border border-slate-800 hover:border-cyan-500 text-2xl flex items-center justify-center hover:scale-110 transition-all cursor-pointer shadow-[inset_0_0_10px_rgba(0,0,0,0.5)] filter grayscale hover:grayscale-0">
                    {emoji}
                  </button>
                ))}
              </div>
              <button onClick={() => setShowMoodPopup(false)} className="text-slate-600 text-[9px] font-mono uppercase tracking-widest hover:text-cyan-400 transition-colors cursor-pointer block mx-auto hover:bg-slate-800 px-4 py-2">Bypass &gt;_</button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
