import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Brain, CheckCircle2, XCircle, Flame, ArrowRight } from 'lucide-react';

const CBT_PUZZLES = [
  {
    thought: "I failed my presentation. I am completely useless at everything.",
    options: [
      { text: "I should probably just quit my job.", correct: false },
      { text: "I made mistakes, but I can practice and do better next time.", correct: true },
      { text: "Everyone was laughing at me.", correct: false }
    ],
    explanation: "This negative thought uses 'All-or-Nothing' thinking and labelism. Identifying that you made mistakes without labeling your entire worth is much healthier."
  },
  {
    thought: "My friend didn't reply to my text. They must hate me.",
    options: [
      { text: "They are probably just busy and will reply later.", correct: true },
      { text: "I should never text them again.", correct: false },
      { text: "Nobody actually likes me anyway.", correct: false }
    ],
    explanation: "This is 'Mind Reading' and 'Jumping to Conclusions'. It's much more realistic that they are simply busy, rather than assuming negative intent."
  },
  {
    thought: "I feel so anxious. Something terrible is definitely going to happen.",
    options: [
      { text: "I am having anxious feelings, but that doesn't mean danger is real.", correct: true },
      { text: "I need to hide right now.", correct: false },
      { text: "I'm losing my mind.", correct: false }
    ],
    explanation: "This is 'Emotional Reasoning' (I feel it, so it must be true). Recognizing anxiety as just a feeling helps break the panic cycle."
  },
  {
    thought: "I am late for this meeting. Everything is ruined today.",
    options: [
      { text: "I failed today, I should go home.", correct: false },
      { text: "I can apologize for being late and still contribute.", correct: true },
      { text: "I never do anything right.", correct: false }
    ],
    explanation: "This thought demonstrates 'Catastrophizing'. One small mistake doesn't ruin the entire day or invalidate your ability to participate."
  },
  {
    thought: "I didn't get the promotion. I will be stuck in this role forever.",
    options: [
      { text: "I missed this opportunity, but I can ask for feedback to grow.", correct: true },
      { text: "They always favor other people over me.", correct: false },
      { text: "I'm clearly not smart enough.", correct: false }
    ],
    explanation: "This is 'Overgeneralization' (predicting the future negatively). Reframing it as a temporary setback opens the door for growth."
  },
  {
    thought: "I forgot to reply to that email yesterday. I'm so irresponsible.",
    options: [
      { text: "I am a terrible employee.", correct: false },
      { text: "I made a mistake, but I will reply now and set a reminder for the future.", correct: true },
      { text: "My boss is definitely going to fire me over this.", correct: false }
    ],
    explanation: "Calling yourself irresponsible is 'Labeling'. Focus on the action (forgetting an email) and the solution (replying now), rather than judging your whole character."
  },
  {
    thought: "They looked at me weird when I walked in. They definitely think I look stupid.",
    options: [
      { text: "I should go change my clothes.", correct: false },
      { text: "I don't know what they are thinking, they might just be distracted.", correct: true },
      { text: "Everyone is always judging me.", correct: false }
    ],
    explanation: "This is a classic example of 'Mind Reading'. You cannot know what someone is thinking based on a glance; they could be thinking about their own problems."
  },
  {
    thought: "I only lost 1 pound this week instead of 2. This diet is a complete failure.",
    options: [
      { text: "I should just give up and eat whatever I want.", correct: false },
      { text: "Any progress is good progress, and 1 pound is still a step forward.", correct: true },
      { text: "I can never stick to anything properly.", correct: false }
    ],
    explanation: "This is 'All-Or-Nothing' thinking. Missing a perfect goal doesn't mean the entire effort is a failure. Small progress is still progress."
  },
  {
    thought: "If I don't get an A on this exam, I'm never going to get into a good college.",
    options: [
      { text: "One grade does not determine my entire educational future.", correct: true },
      { text: "I might as well drop out now.", correct: false },
      { text: "I am destined to work a terrible job.", correct: false }
    ],
    explanation: "This is 'Magnification' or Catastrophizing. While the exam feels important, blowing the consequences out of proportion creates unnecessary panic."
  },
  {
    thought: "I feel so overwhelmed by my to-do list, I can't even start.",
    options: [
      { text: "I'll never get this done, it's impossible.", correct: false },
      { text: "I just need to pick one small task and start there.", correct: true },
      { text: "I'm just too lazy to handle this.", correct: false }
    ],
    explanation: "This is 'Emotional Reasoning'. Reframing it to focus on a single manageable action breaks the paralysis of feeling overwhelmed."
  }
];

export default function Puzzle() {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selected, setSelected] = useState(null);
  const [showFeedback, setShowFeedback] = useState(false);
  const [streak, setStreak] = useState(0);
  const [bestStreak, setBestStreak] = useState(0);

  const puzzle = CBT_PUZZLES[currentIdx];

  const handleSelect = (idx, isCorrect) => {
    if (showFeedback) return;
    
    setSelected(idx);
    setShowFeedback(true);
    
    if (isCorrect) {
      const newStreak = streak + 1;
      setStreak(newStreak);
      if (newStreak > bestStreak) setBestStreak(newStreak);
    } else {
      setStreak(0);
    }
  };

  const nextPuzzle = () => {
    setSelected(null);
    setShowFeedback(false);
    setCurrentIdx((prev) => (prev + 1) % CBT_PUZZLES.length);
  };

  const containerVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } }
  };

  return (
    <motion.div 
      initial="hidden" animate="show" variants={containerVariants}
      className="max-w-4xl mx-auto h-full flex flex-col justify-center py-10"
    >
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl md:text-4xl font-black text-white uppercase tracking-wider flex items-center gap-3 font-mono">
            Neural Reframe
          </h1>
          <p className="text-slate-500 uppercase tracking-[0.2em] text-[10px] font-bold mt-1">Cognitive Restructuring Protocol</p>
        </div>
        
        {/* Streak Counter */}
        <div className="neo-glass px-4 py-2 rounded-xl flex items-center gap-3 border border-orange-500/30 shadow-[0_0_15px_rgba(249,115,22,0.1)]">
          <Flame className={`w-5 h-5 ${streak > 0 ? 'text-orange-500 animate-pulse' : 'text-slate-600'}`} />
          <div className="flex flex-col">
            <span className="text-[9px] uppercase tracking-widest font-bold text-slate-400">Current Streak</span>
            <span className="font-mono text-white text-sm font-black">{streak}</span>
          </div>
        </div>
      </div>

      <div className="neo-glass rounded-[32px] p-8 md:p-12 relative overflow-hidden flex flex-col items-center">
        {/* Background glow specific to card */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-cyan-500/10 rounded-full blur-[100px] pointer-events-none"></div>

        <motion.div 
          key={currentIdx}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="w-full relative z-10"
        >
          {/* Target Thought */}
          <div className="mb-10 text-center">
             <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-red-500/10 border border-red-500/30 mb-4">
                <Brain className="w-6 h-6 text-red-400" />
             </div>
             <p className="text-slate-400 text-xs font-bold uppercase tracking-[0.2em] mb-2">Subject Target Thought</p>
             <h2 className="text-2xl md:text-3xl font-bold text-white leading-relaxed">"{puzzle.thought}"</h2>
          </div>

          {/* Options */}
          <div className="flex flex-col gap-4 max-w-2xl mx-auto w-full">
            {puzzle.options.map((opt, idx) => {
              const isSelected = selected === idx;
              let btnClass = "bg-slate-900/50 border-slate-700 hover:border-cyan-400 hover:bg-cyan-900/20 text-slate-300";
              
              if (showFeedback) {
                if (opt.correct) {
                  btnClass = "bg-green-900/20 border-green-500 text-white shadow-[0_0_20px_rgba(34,197,94,0.3)]";
                } else if (isSelected) {
                  btnClass = "bg-red-900/20 border-red-500 text-slate-400 opacity-60";
                } else {
                  btnClass = "bg-slate-900/20 border-slate-800 text-slate-600 opacity-40";
                }
              } else if (isSelected) {
                 btnClass = "border-cyan-400";
              }

              return (
                <button
                  key={idx}
                  disabled={showFeedback}
                  onClick={() => handleSelect(idx, opt.correct)}
                  className={`w-full p-4 rounded-xl border text-left transition-all duration-300 flex items-center justify-between group ${btnClass}`}
                >
                  <span className="font-medium text-sm leading-relaxed">{opt.text}</span>
                  {!showFeedback && <div className="w-4 h-4 rounded-full border border-slate-600 group-hover:border-cyan-400 transition-colors"></div>}
                  {showFeedback && opt.correct && <CheckCircle2 className="w-5 h-5 text-green-400" />}
                  {showFeedback && !opt.correct && isSelected && <XCircle className="w-5 h-5 text-red-500" />}
                </button>
              );
            })}
          </div>

          {/* Feedback Section */}
          <AnimatePresence>
            {showFeedback && (
              <motion.div
                initial={{ opacity: 0, y: 20, height: 0 }}
                animate={{ opacity: 1, y: 0, height: 'auto' }}
                className="mt-8 overflow-hidden max-w-2xl mx-auto w-full"
              >
                <div className={`p-6 rounded-2xl border ${puzzle.options[selected].correct ? 'bg-green-900/10 border-green-500/30' : 'bg-slate-800/50 border-slate-700/50'}`}>
                  <h3 className={`font-bold uppercase tracking-widest text-xs mb-3 ${puzzle.options[selected].correct ? 'text-green-400' : 'text-slate-300'}`}>
                    {puzzle.options[selected].correct ? 'Optimal Reframe Selected' : 'Suboptimal Reframe'}
                  </h3>
                  <p className="text-slate-300 text-sm leading-relaxed mb-6">
                    {puzzle.explanation}
                  </p>
                  <button 
                    onClick={nextPuzzle}
                    className="neo-btn bg-transparent border border-cyan-500 text-cyan-400 hover:text-white flex items-center gap-2"
                  >
                    Load Next Protocol <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </motion.div>
  );
}
