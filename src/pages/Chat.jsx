import { useState, useRef, useEffect, useContext } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Target, Phone, AlertTriangle, XCircle, Crosshair, Zap, Activity, ShieldAlert } from 'lucide-react';
import { AppContext } from '../App';
import { generateChatResponse, detectCrisis, detectEmotion } from '../lib/gemini';

const INITIAL_MESSAGE = {
  id: 'init-1',
  sender: 'ai',
  text: "System Online. Aegis AI active. How can I assist you with your mental readiness today?",
  emotion: 'neutral',
  timestamp: Date.now()
};

export default function Chat() {
  const { apiKey } = useContext(AppContext);
  const [messages, setMessages] = useState([INITIAL_MESSAGE]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [crisisMode, setCrisisMode] = useState(false);
  const messagesEndRef = useRef(null);
  
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping, crisisMode]);

  const handleSend = async () => {
    if (!input.trim() || isTyping) return;
    
    const userText = input.trim();
    setInput('');
    
    const newUserMsg = {
      id: Date.now().toString(),
      sender: 'user',
      text: userText,
      emotion: detectEmotion(userText),
      timestamp: Date.now()
    };
    
    setMessages(prev => [...prev, newUserMsg]);

    if (detectCrisis(userText)) {
      setCrisisMode(true);
      return;
    }

    setIsTyping(true);

    try {
      if (!apiKey) {
        throw new Error("API module offline. Configure API Key in Settings to restore connection.");
      }

      const historyToPass = messages.filter(m => m.id !== 'init-1' && !m.isError);
      const formattedHistory = historyToPass.map(msg => ({
        role: msg.role || (msg.sender === 'user' ? 'user' : 'model'),
        parts: msg.parts || [{ text: msg.text }]
      }));
      
      const responseText = await generateChatResponse(apiKey, formattedHistory, userText);
      
      const newAiMsg = {
        id: (Date.now() + 1).toString(),
        sender: 'ai',
        text: responseText,
        emotion: 'neutral',
        timestamp: Date.now()
      };
      
      setMessages(prev => [...prev, newAiMsg]);
    } catch (error) {
      const errorMsg = {
        id: (Date.now() + 1).toString(),
        sender: 'ai',
        text: `Error: ${error.message}`,
        emotion: 'neutral',
        isError: true,
        timestamp: Date.now()
      };
      setMessages(prev => [...prev, errorMsg]);
    } finally {
      setIsTyping(false);
    }
  };

  const [showPrivacyBlur, setShowPrivacyBlur] = useState(false);

  // Compute dynamic suggestions based on last user or AI message
  const lastMsg = messages[messages.length - 1];
  let suggestions = [];
  if (lastMsg.id === 'init-1') {
    suggestions = [
      { text: 'I feel anxious 😰', emoji: '😰' },
      { text: 'I feel sad 😔', emoji: '😔' },
      { text: 'I feel stressed 😓', emoji: '😓' },
      { text: 'I feel lonely 🧍', emoji: '🧍' },
    ];
  } else if (lastMsg.emotion === 'anxious' || lastMsg.text.toLowerCase().includes('anxious') || lastMsg.text.toLowerCase().includes('stress')) {
    suggestions = [
      { text: 'Help me calm down', emoji: '🌿' },
      { text: 'Breathing exercise', emoji: '🌬️' },
      { text: 'Why do I feel this way?', emoji: '🧠' }
    ];
  } else if (lastMsg.emotion === 'sad' || lastMsg.text.toLowerCase().includes('sad')) {
    suggestions = [
      { text: 'Talk about it', emoji: '🗣️' },
      { text: 'Motivate me', emoji: '💪' },
      { text: 'Give me advice', emoji: '💡' }
    ];
  } else {
    suggestions = [
      { text: 'Tell me more', emoji: '✨' },
      { text: 'I need to relax', emoji: '🌿' },
      { text: 'Change topic', emoji: '🔄' }
    ];
  }

  const handleSuggestionClick = (text) => {
    setInput(text);
    // Use a short timeout to let state update before sending
    setTimeout(() => {
      document.getElementById('send-button').click();
    }, 100);
  };

  return (
    <div className={`flex flex-col h-full max-w-4xl mx-auto pb-20 md:pb-0 relative ${showPrivacyBlur ? 'blur-md grayscale' : ''} transition-all duration-300`}>
      
      {/* Header */}
      <div className="glass-panel border-b border-slate-700/50 p-4 flex items-center justify-between rounded-t-xl z-10 sticky top-0">
        <div className="flex items-center gap-3">
          <div className="relative">
            <div className="w-10 h-10 rounded-lg bg-slate-800 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
              <Zap className="w-5 h-5" />
            </div>
          </div>
          <div>
            <h2 className="font-bold uppercase tracking-wider text-white flex items-center gap-2">
              Aegis Terminal 
              {lastMsg.emotion && lastMsg.emotion !== 'neutral' && (
                <span className="bg-slate-800 border border-slate-600 text-cyan-400 px-2 py-0.5 rounded text-[10px] tracking-widest uppercase ml-2 animate-pulse">
                  DETECTED: {lastMsg.emotion}
                </span>
              )}
            </h2>
            <p className="text-[10px] text-cyan-500 font-bold tracking-widest uppercase">Secure Channel Est.</p>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-2">
          <button 
            onClick={() => setShowPrivacyBlur(!showPrivacyBlur)}
            className="text-[10px] font-bold uppercase tracking-widest px-3 py-1.5 bg-slate-800 text-slate-300 hover:text-white rounded border border-slate-600 transition-colors"
          >
            {showPrivacyBlur ? 'Unhide' : 'Privacy Hide'}
          </button>
          <button 
            onClick={() => setCrisisMode(true)}
            className="text-[10px] font-bold uppercase tracking-widest px-3 py-1.5 bg-red-900/50 text-red-300 hover:bg-red-600 hover:text-white rounded border border-red-500 transition-colors shadow-[0_0_10px_rgba(220,38,38,0.4)]"
          >
            PANIC🚨
          </button>
        </div>
      </div>

      {/* Chat Area */}
      <div className="flex-1 overflow-y-auto p-4 space-y-6 scroll-smooth">
        <AnimatePresence>
          {messages.map((msg) => (
            <MessageBubble key={msg.id} msg={msg} />
          ))}
          
          {isTyping && (
            <motion.div 
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="flex justify-start"
            >
              <div className="chat-bubble-ai px-5 py-4 flex items-center gap-2">
                <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-cyan-500 mr-2">Neural Scan</span>
                <div className="w-1 h-3 bg-cyan-400 typing-wave"></div>
                <div className="w-1 h-3 bg-purple-400 typing-wave" style={{ animationDelay: '0.2s' }}></div>
                <div className="w-1 h-3 bg-cyan-400 typing-wave" style={{ animationDelay: '0.4s' }}></div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Smart Suggestion Buttons inside chat flow */}
        {!isTyping && (
           <motion.div 
             initial={{ opacity: 0, y: 15 }}
             animate={{ opacity: 1, y: 0 }}
             transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
             className="px-2 pb-2 pt-2 flex gap-2 overflow-x-auto relative z-20 no-scrollbar mt-4" 
             style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
           >
             {suggestions.map((s, idx) => (
               <button
                 key={idx}
                 onClick={() => handleSuggestionClick(s.text)}
                 className="whitespace-nowrap px-4 py-2 bg-slate-800/80 border border-cyan-500/30 text-cyan-400 rounded-lg text-[10px] font-bold uppercase tracking-widest hover:bg-cyan-500/20 hover:border-cyan-400 transition-all cursor-pointer shadow-sm shadow-cyan-900/20 flex items-center gap-1.5"
               >
                 <span>{s.emoji}</span> {s.text}
               </button>
             ))}
           </motion.div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <div className="p-4 bg-transparent mt-auto relative z-20">
        <div className="relative group">
          <div className="absolute -inset-0.5 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-xl blur opacity-20 group-focus-within:opacity-100 transition duration-500"></div>
          <div className="relative bg-slate-900 border border-slate-700 focus-within:border-cyan-500/50 shadow-xl rounded-xl flex items-end p-1 transition-all">
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault();
                  handleSend();
                }
              }}
              placeholder="Enter command or query..."
              className="flex-1 bg-transparent max-h-32 min-h-[50px] resize-none px-5 py-3.5 focus:outline-none text-slate-100 placeholder-slate-600 font-mono text-sm"
              rows={1}
            />
            <button 
              id="send-button"
              onClick={handleSend}
              disabled={!input.trim() || isTyping}
              className="m-2 p-2 bg-slate-800 hover:bg-slate-700 border border-slate-600 hover:border-cyan-400 active:scale-95 disabled:opacity-50 disabled:active:scale-100 text-cyan-400 rounded-lg transition-all cursor-pointer glow-hover flex-shrink-0"
            >
              <Target className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Crisis Modal */}
      <AnimatePresence>
        {crisisMode && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/90 backdrop-blur-md"
          >
            <motion.div 
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              className="bg-slate-900 rounded-xl max-w-md w-full overflow-hidden shadow-[0_0_50px_rgba(220,38,38,0.3)] border border-red-500/50"
            >
              <div className="bg-red-600/20 p-6 text-center relative border-b border-red-500/30">
                <button onClick={() => setCrisisMode(false)} className="absolute top-4 right-4 text-red-400 hover:text-red-300 transition-colors cursor-pointer">
                  <XCircle className="w-6 h-6" />
                </button>
                <ShieldAlert className="w-12 h-12 text-red-500 mx-auto mb-3 animate-pulse" />
                <h3 className="text-2xl font-black uppercase text-red-500 tracking-wider">Critical Alert</h3>
              </div>
              <div className="p-6 space-y-6">
                <p className="text-slate-300 text-center font-medium">
                  Severe distress detected. Aegis protocol mandates immediate contact with support personnel.
                </p>
                <div className="space-y-3">
                  <a href="tel:9152987821" className="flex items-center justify-center gap-3 w-full bg-red-900/40 hover:bg-red-800/60 border border-red-500/30 text-red-400 font-bold py-4 rounded-lg transition-colors uppercase tracking-widest text-sm">
                    <Phone className="w-5 h-5" /> AASRA (India)
                  </a>
                  <a href="tel:112" className="flex items-center justify-center gap-3 w-full bg-slate-800 hover:bg-slate-700 border border-slate-600 text-slate-300 font-bold py-4 rounded-lg transition-colors uppercase tracking-widest text-sm">
                    <AlertTriangle className="w-5 h-5" /> Emergency (112)
                  </a>
                </div>
                <div className="text-center pt-2">
                  <button onClick={() => setCrisisMode(false)} className="text-slate-500 hover:text-slate-300 text-xs font-bold uppercase transition-colors cursor-pointer tracking-widest">
                    Abort Override
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function MessageBubble({ msg }) {
  const isUser = msg.sender === 'user';
  
  return (
    <motion.div 
      initial={{ opacity: 0, x: isUser ? 20 : -20, scale: 0.98 }}
      animate={{ opacity: 1, x: 0, scale: 1 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}
    >
      <div 
        className={`max-w-[85%] md:max-w-[75%] px-5 py-4 relative group
          ${isUser ? 'chat-bubble-user text-cyan-50' : 'chat-bubble-ai text-slate-200'}
          ${msg.isError ? 'border-red-500/50 bg-red-900/10 text-red-300' : ''}
        `}
      >
        <p className={`whitespace-pre-wrap leading-relaxed ${isUser ? 'font-medium' : ''}`}>{msg.text}</p>
        
        <div className={`flex items-center gap-2 mt-3 p-1 text-[10px] uppercase tracking-widest font-bold ${isUser ? 'text-cyan-500 justify-end' : 'text-purple-400'}`}>
          {!isUser && <Activity className="w-3 h-3" />}
          {isUser && <Crosshair className="w-3 h-3" />}
          <span>
            {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
          </span>
        </div>
      </div>
    </motion.div>
  );
}
