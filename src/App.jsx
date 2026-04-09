import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import { useState, useEffect, createContext, useContext } from 'react';
import { BarChart2, MessageSquare, Book, Settings as SettingsIcon, Activity, Zap, BrainCircuit, Target, Shield, Grid } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';

import Dashboard from './pages/Dashboard';
import Chat from './pages/Chat';
import Journal from './pages/Journal';
import Calm from './pages/Calm';
import Settings from './pages/Settings';
import Login from './pages/Login';
import Puzzle from './pages/Puzzle';

export const AppContext = createContext();

export default function App() {
  const [apiKey, setApiKey] = useState(localStorage.getItem('gemini_api_key') || '');
  const [darkMode, setDarkMode] = useState(true); // Forced dark mode for this aesthetic
  const [moodEntries, setMoodEntries] = useState(JSON.parse(localStorage.getItem('mood_entries') || '[]'));
  
  // Start unauthenticated every time the link is opened or page refreshed
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  
  const [isBooting, setIsBooting] = useState(true);
  
  useEffect(() => {
    // Cinematic generic delay 3.5s for loading visuals
    const timer = setTimeout(() => setIsBooting(false), 3500);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    localStorage.setItem('mood_entries', JSON.stringify(moodEntries));
  }, [moodEntries]);

  const addMoodEntry = (powerVal) => {
    setMoodEntries(prev => [...prev.slice(-30), { day: new Date().toLocaleDateString('en-US', {weekday:'short'})[0], power: powerVal }]);
  };

  const AnimatedRoutes = () => {
    const location = useLocation();
    return (
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/chat" element={<Chat />} />
          <Route path="/journal" element={<Journal />} />
          <Route path="/calm" element={<Calm />} />
          <Route path="/config" element={<Settings />} />
          <Route path="/puzzle" element={<Puzzle />} />
          <Route path="/" element={<Dashboard />} />
        </Routes>
      </AnimatePresence>
    );
  };

  return (
    <Router>
      <AppContext.Provider value={{ apiKey, setApiKey, darkMode, setDarkMode, moodEntries, addMoodEntry, setIsAuthenticated }}>
        <AnimatePresence mode="wait">
          {isBooting ? (
            <motion.div key="boot" className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950 font-mono overflow-hidden">
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-cyan-900/10 via-slate-950 to-slate-950"></div>
              
              <div className="relative flex flex-col items-center">
                <motion.div 
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: [0.8, 1, 1], opacity: [0, 1, 0.8], rotate: [0, 90, 180] }}
                  transition={{ duration: 3, ease: 'easeInOut' }}
                  className="w-32 h-32 border border-cyan-500/20 flex items-center justify-center transform hover:rotate-180 transition-transform duration-1000"
                >
                  <motion.div 
                    animate={{ rotate: -360 }}
                    transition={{ duration: 4, repeat: Infinity, ease: 'linear' }}
                    className="absolute w-full h-full border-t border-cyan-400 opacity-50"
                  />
                  <Zap className="w-10 h-10 text-cyan-400 filter drop-shadow-[0_0_15px_rgba(34,211,238,0.8)]" />
                </motion.div>

                <div className="mt-12 text-center overflow-hidden">
                  <motion.div
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.5, duration: 0.8 }}
                    className="flex flex-col gap-2"
                  >
                    <span className="text-cyan-500 text-xs tracking-[0.4em] uppercase font-bold">Aegis Protocol</span>
                    <h1 className="text-white text-3xl font-black tracking-widest uppercase">help-minds</h1>
                    <div className="mt-4 flex flex-col items-center gap-1">
                      <div className="h-[1px] w-48 bg-slate-800 overflow-hidden relative">
                        <motion.div 
                          className="absolute top-0 left-0 h-full bg-cyan-400 shadow-[0_0_10px_rgba(34,211,238,1)]"
                          initial={{ width: "0%" }}
                          animate={{ width: "100%" }}
                          transition={{ duration: 2.8, ease: "easeInOut" }}
                        />
                      </div>
                      <span className="text-slate-600 text-[8px] uppercase tracking-widest mt-2">{'>'} Establishing Neural Hook...</span>
                    </div>
                  </motion.div>
                </div>
              </div>
            </motion.div>
          ) : !isAuthenticated ? (
            <motion.div key="login" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <Login />
            </motion.div>
          ) : (
            <motion.div 
              key="main-app"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
              className="min-h-screen font-sans relative overflow-x-hidden"
            >
              <div className="fixed inset-0 pointer-events-none z-[-1] overflow-hidden">
                <div className="neo-blob w-96 h-96 bg-cyan-600/20 top-[-10%] left-[-10%] drift" style={{ animationDuration: '25s' }}></div>
                <div className="neo-blob w-[500px] h-[500px] bg-purple-600/10 bottom-[-20%] right-[-10%]" style={{ animationDuration: '30s', animationDelay: '-10s' }}></div>
                <div className="neo-blob w-64 h-64 bg-blue-600/10 top-[40%] right-[20%]" style={{ animationDuration: '20s', animationDelay: '-5s' }}></div>
              </div>
              <div className="flex flex-col h-screen overflow-hidden absolute inset-0 pb-24 md:pb-28">
                {/* Main Content Area */}
                <main className="flex-1 overflow-x-hidden overflow-y-auto relative p-4 md:p-8 z-10 w-full md:pl-28">
                  <AnimatedRoutes />
                </main>
              </div>
              <Navigation />
            </motion.div>
          )}
        </AnimatePresence>
      </AppContext.Provider>
    </Router>
  );
}

function Navigation() {
  const location = useLocation();
  
  const navItems = [
    { icon: Activity, label: 'Overview', path: '/dashboard' },
    { icon: BrainCircuit, label: 'Journal', path: '/journal' },
    { icon: Target, label: 'Regulate', path: '/calm' },
    { icon: Grid, label: 'Puzzles', path: '/puzzle' },
    { icon: Shield, label: 'System Config', path: '/config' },
  ];

  return (
    <nav className="fixed bottom-6 left-1/2 -translate-x-1/2 md:translate-x-0 md:bottom-auto md:top-1/2 md:-translate-y-1/2 md:left-6 z-50 px-2 md:px-0 flex">
      <motion.div 
        initial={{ x: -50, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="neo-glass rounded-2xl md:rounded-[32px] px-4 py-3 md:px-4 md:py-8 flex md:flex-col items-center justify-between gap-2 md:gap-8 shadow-[0_10px_40px_rgba(34,211,238,0.15)] relative"
      >
        {/* Explore More text module (now vertical for desktop) */}
        <div className="hidden md:flex flex-col items-center justify-center pb-6 mb-2 border-b border-slate-700/50">
          <Zap className="w-5 h-5 text-cyan-400 mb-2 filter drop-shadow-[0_0_8px_rgba(34,211,238,0.8)]" />
          <span className="text-[9px] text-slate-500 uppercase tracking-widest font-bold rotate-180" style={{ writingMode: 'vertical-rl' }}>Menu</span>
        </div>

        {navItems.map((item) => {
          const isActive = location.pathname === item.path;
          const Icon = item.icon;
          return (
            <Link 
              key={item.path} 
              to={item.path}
              className="relative group flex flex-col items-center justify-center p-2 md:p-3"
            >
              {/* Active Dot Underneath / Beside */}
              {isActive && (
                <motion.div 
                  layoutId="nav-indicator"
                  className="absolute -bottom-1 md:-right-2 md:bottom-auto md:top-1/2 md:-translate-y-1/2 left-1/2 md:left-auto -translate-x-1/2 md:translate-x-0 w-1.5 h-1.5 md:w-1.5 md:h-6 bg-cyan-400 rounded-full shadow-[0_0_8px_rgba(34,211,238,0.8)] glow-hover"
                />
              )}

              {/* Hover/Active Background Bubble */}
              <div className={`absolute inset-0 rounded-xl transition-colors duration-300 ${isActive ? 'bg-cyan-500/10' : 'group-hover:bg-slate-800/60'}`} />

              {/* Icon Animation */}
              <motion.div 
                whileHover={{ scale: 1.15 }}
                whileTap={{ scale: 0.9 }}
                className="relative z-10"
              >
                <Icon className={`w-6 h-6 md:w-7 md:h-7 transition-all duration-300 ${isActive ? 'text-cyan-400 stroke-[2.5px] drop-shadow-[0_0_8px_rgba(34,211,238,0.6)]' : 'text-slate-400 stroke-[2px] group-hover:text-white'}`} />
              </motion.div>
              
              {/* Floating Tooltip Label (Desktop Sidebar) */}
              <div className="absolute left-16 opacity-0 group-hover:opacity-100 transition-opacity duration-300 hidden md:flex items-center pointer-events-none z-50">
                <div className="bg-slate-900 border border-slate-700 text-cyan-50 text-[10px] uppercase font-bold tracking-widest px-3 py-1.5 rounded-lg shadow-[0_0_30px_rgba(0,0,0,0.8)] relative whitespace-nowrap">
                  {item.label}
                  <div className="absolute top-1/2 -left-1 -translate-y-1/2 w-2 h-2 bg-slate-900 border-l border-b border-slate-700 rotate-45"></div>
                </div>
              </div>
            </Link>
          );
        })}
      </motion.div>
    </nav>
  );
}
