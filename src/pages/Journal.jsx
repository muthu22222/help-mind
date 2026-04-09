import { useState, useContext, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AppContext } from '../App';
import { Cpu, Edit3, HardDrive, Trash2, Calendar, FileCode, Zap } from 'lucide-react';
import { generateChatResponse } from '../lib/gemini';

export default function Journal() {
  const { apiKey } = useContext(AppContext);
  const [entries, setEntries] = useState(JSON.parse(localStorage.getItem('journal_entries') || '[]'));
  const [currentEntry, setCurrentEntry] = useState('');
  const [isEditing, setIsEditing] = useState(false);
  const [isAiLoading, setIsAiLoading] = useState(false);
  const [aiFeedback, setAiFeedback] = useState('');

  useEffect(() => {
    localStorage.setItem('journal_entries', JSON.stringify(entries));
  }, [entries]);

  const handleSave = () => {
    if (!currentEntry.trim()) return;
    
    const newEntry = {
      id: Date.now().toString(),
      text: currentEntry,
      date: new Date().toISOString(),
      aiFeedback: aiFeedback
    };

    setEntries([newEntry, ...entries]);
    setCurrentEntry('');
    setAiFeedback('');
    setIsEditing(false);
  };

  const handleGetFeedback = async () => {
    if (!currentEntry.trim() || !apiKey) return;
    setIsAiLoading(true);
    setAiFeedback('');
    try {
      const prompt = `I am recording an entry in my personal log. This is what I wrote:\n\n"${currentEntry}"\n\nPlease provide a brief, analytical, and encouraging psychological reflection using CBT/DBT principles. Focus on validating my state and offering a direct perspective shift if necessary. Keep it under 3 sentences and professional.`;
      const response = await generateChatResponse(apiKey, [], prompt);
      setAiFeedback(response);
    } catch (error) {
      setAiFeedback('Diagnostic failed. Module connection error.');
    } finally {
      setIsAiLoading(false);
    }
  };

  const deleteEntry = (id) => {
    setEntries(entries.filter(e => e.id !== id));
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }} 
      exit={{ opacity: 0 }}
      className="max-w-6xl mx-auto pb-24 md:pb-0 h-[85vh] flex flex-col md:flex-row gap-6"
    >
      {/* Sidebar: Past Entries */}
      <div className="md:w-1/3 flex flex-col space-y-4">
        <div className="flex items-center justify-between mb-2">
          <div>
            <h1 className="text-2xl font-black uppercase tracking-wider flex items-center gap-2 text-white">
              <FileCode className="w-6 h-6 text-cyan-400" />
              Mind Logs
            </h1>
            <p className="text-xs uppercase tracking-widest text-slate-500 font-bold mt-1">Encrypted personal records</p>
          </div>
          <button 
            onClick={() => { setIsEditing(true); setCurrentEntry(''); setAiFeedback(''); }}
            className={`w-10 h-10 rounded-lg border flex items-center justify-center transition-all cursor-pointer glow-hover ${isEditing ? 'bg-slate-800 border-slate-700 text-slate-500' : 'bg-slate-900 border-cyan-500 hover:bg-cyan-900/20 text-cyan-400 shadow-[0_0_10px_rgba(34,211,238,0.2)]'}`}
          >
            <Edit3 className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto pr-2 space-y-3">
          <AnimatePresence>
            {entries.length === 0 && !isEditing ? (
              <div className="text-center p-8 border border-dashed border-slate-700 bg-slate-900/50 rounded-xl flex flex-col items-center justify-center text-slate-500">
                <HardDrive className="w-8 h-8 mb-3 opacity-50" />
                <p className="font-bold uppercase tracking-widest text-sm">No records found.</p>
                <p className="text-xs mt-2 uppercase tracking-wide">Initiate a new entry.</p>
              </div>
            ) : (
              entries.map((entry) => (
                <motion.div
                  key={entry.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  className="bg-slate-900 border-l-[3px] border-l-slate-700 hover:border-l-cyan-400 p-4 rounded-r-xl shadow-sm border-y border-r border-slate-800 group transition-all relative overflow-hidden"
                >
                  <p className="text-[10px] uppercase font-bold text-slate-500 mb-2 flex items-center gap-1.5">
                    <Calendar className="w-3 h-3 text-cyan-500" /> 
                    {new Date(entry.date).toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })}
                  </p>
                  <p className="text-slate-300 text-sm line-clamp-3 mb-3 font-medium">
                    {entry.text}
                  </p>
                  <div className="flex items-center justify-between mt-2 pt-3 border-t border-slate-800">
                    <div className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-widest text-slate-500">
                      {entry.aiFeedback && <Cpu className="w-3 h-3 text-cyan-400" />}
                      {entry.aiFeedback ? 'Analyzed' : 'Raw Data'}
                    </div>
                    <button 
                      onClick={() => deleteEntry(entry.id)}
                      className="opacity-0 group-hover:opacity-100 text-red-500 hover:text-red-400 transition-opacity cursor-pointer p-1"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </motion.div>
              ))
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Main Editor Area */}
      <div className={`md:flex-1 glass-panel rounded-xl border border-slate-700/50 overflow-hidden flex flex-col ${!isEditing && entries.length > 0 ? 'hidden md:flex opacity-50 pointer-events-none' : ''}`}>
        <div className="p-4 border-b border-slate-700/50 flex justify-between items-center bg-slate-900/50">
          <p className="text-xs tracking-widest uppercase font-bold text-slate-500 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-cyan-500"></span> Input Stream Active
          </p>
          <div className="flex items-center gap-3">
            <button
              onClick={handleGetFeedback}
              disabled={!currentEntry.trim() || isAiLoading || !apiKey}
              className="px-4 py-2 text-[10px] tracking-widest uppercase bg-slate-800 border border-indigo-500/30 text-indigo-400 rounded-md hover:border-indigo-400 font-bold flex items-center gap-2 transition-all cursor-pointer disabled:opacity-50"
            >
              <Cpu className="w-3.5 h-3.5" /> Analyze
            </button>
            <button
              onClick={handleSave}
              disabled={!currentEntry.trim()}
              className="px-5 py-2 text-[10px] tracking-widest uppercase bg-cyan-600 hover:bg-cyan-500 text-white rounded-md font-bold flex items-center gap-2 transition-all cursor-pointer disabled:opacity-50"
            >
              <HardDrive className="w-3.5 h-3.5" /> Commit
            </button>
          </div>
        </div>
        
        <div className="flex-1 p-6 flex flex-col relative bg-slate-900/30">
          <textarea
            value={currentEntry}
            onChange={(e) => setCurrentEntry(e.target.value)}
            placeholder="Initialize cognitive dump..."
            className="flex-1 w-full bg-transparent resize-none focus:outline-none text-slate-200 leading-relaxed text-lg placeholder-slate-700 font-mono"
          />

          {/* AI Feedback Overlay */}
          <AnimatePresence>
            {(aiFeedback || isAiLoading) && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 20 }}
                className="absolute bottom-6 left-6 right-6"
              >
                <div className="bg-slate-900 border border-cyan-500/30 rounded-xl p-5 shadow-[0_0_30px_rgba(0,0,0,0.8)] relative overflow-hidden">
                  <div className="absolute top-0 left-0 w-1 h-full bg-cyan-500 shadow-[0_0_10px_rgba(34,211,238,0.8)]"></div>
                  <div className="flex items-start gap-4 ml-2">
                    <div className="text-cyan-400 shrink-0 mt-0.5 animate-pulse">
                      <Zap className="w-5 h-5" />
                    </div>
                    <div className="flex-1">
                      <h4 className="text-[10px] uppercase tracking-widest font-bold text-cyan-500 mb-2">Aegis AI Analysis Output</h4>
                      {isAiLoading ? (
                        <div className="flex gap-1.5 mt-2">
                          <div className="w-1.5 h-4 bg-cyan-500 typing-dot"></div>
                          <div className="w-1.5 h-4 bg-cyan-500 typing-dot" style={{ animationDelay: '0.2s' }}></div>
                          <div className="w-1.5 h-4 bg-cyan-500 typing-dot" style={{ animationDelay: '0.4s' }}></div>
                        </div>
                      ) : (
                        <p className="text-sm text-slate-300 leading-relaxed font-medium">
                          {aiFeedback}
                        </p>
                      )}
                    </div>
                    {!isAiLoading && (
                      <button onClick={() => setAiFeedback('')} className="text-slate-500 hover:text-white transition-colors p-1 cursor-pointer">
                         ✕
                      </button>
                    )}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </motion.div>
  );
}
