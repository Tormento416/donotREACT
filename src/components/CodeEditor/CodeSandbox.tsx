import React, { useState, useEffect } from 'react';
import type { LessonTopic } from '../../types/game';
import { audioEngine } from '../../services/audioEngine';
import { Play, RotateCcw, HelpCircle, CheckCircle2, AlertOctagon, Terminal, Sparkles } from 'lucide-react';

interface CodeSandboxProps {
  topic: LessonTopic;
  onSuccess: () => void;
  onErrorScare: (type: 'mild' | 'severe' | 'catastrophic', title: string, message: string) => void;
}

export const CodeSandbox: React.FC<CodeSandboxProps> = ({
  topic,
  onSuccess,
  onErrorScare,
}) => {
  const [code, setCode] = useState(topic.initialCode);
  const [feedback, setFeedback] = useState<{ success: boolean; message: string } | null>(null);
  const [showHint, setShowHint] = useState(false);

  useEffect(() => {
    setCode(topic.initialCode);
    setFeedback(null);
    setShowHint(false);
  }, [topic]);

  const handleRunCode = () => {
    audioEngine.playButtonClick();
    const result = topic.testFunction(code);
    
    if (result.success) {
      audioEngine.playCodeSuccess();
      setFeedback({ success: true, message: result.message });
      onSuccess();
    } else {
      audioEngine.playCodeError();
      setFeedback({ success: false, message: result.message });
      
      if (result.jumpScareType) {
        // Trigger terrifying jump scare with audio & visuals!
        onErrorScare(
          result.jumpScareType,
          "UNDEAD BREACH CAUSED BY REACT ANTI-PATTERN!",
          result.message
        );
      }
    }
  };

  const handleReset = () => {
    audioEngine.playButtonClick();
    setCode(topic.initialCode);
    setFeedback(null);
  };

  const handleFillSolution = () => {
    audioEngine.playButtonClick();
    setCode(topic.solutionCode);
    setFeedback({ success: true, message: "SOLUTION AUTO-FILLED: Click Compile & Run to execute!" });
  };

  return (
    <div className="bg-zinc-950 border border-zinc-800 rounded-xl p-4 shadow-2xl font-mono flex flex-col h-full">
      
      {/* Terminal Header */}
      <div className="flex items-center justify-between border-b border-zinc-800 pb-3 mb-3">
        <div className="flex items-center gap-2 text-zinc-300 font-bold text-xs">
          <Terminal className="w-4 h-4 text-red-500" />
          <span>REACT_FIBER_TERMINAL.jsx</span>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={handleReset}
            className="px-2.5 py-1 rounded bg-zinc-900 border border-zinc-700 hover:border-zinc-500 text-zinc-400 hover:text-white text-[11px] flex items-center gap-1 transition-all"
            title="Reset to Initial Code"
          >
            <RotateCcw className="w-3 h-3" /> RESET
          </button>
          <button
            onClick={handleFillSolution}
            className="px-2.5 py-1 rounded bg-zinc-900 border border-emerald-800/80 hover:border-emerald-500 text-emerald-400 text-[11px] flex items-center gap-1 transition-all"
          >
            <Sparkles className="w-3 h-3" /> RECOVER SOLUTION
          </button>
        </div>
      </div>

      {/* Code Editor TextArea */}
      <div className="relative flex-1 min-h-[280px] bg-black border border-zinc-800 rounded-lg p-3 overflow-hidden focus-within:border-red-600 transition-colors">
        <textarea
          value={code}
          onChange={(e) => setCode(e.target.value)}
          spellCheck={false}
          className="w-full h-full bg-transparent text-emerald-400 font-mono text-xs leading-relaxed focus:outline-none resize-none scrollbar-thin"
          placeholder="// Type your React code here..."
        />
      </div>

      {/* Anti-Pattern Warning Banner */}
      <div className="mt-3 p-2.5 bg-red-950/40 border border-red-900/60 rounded flex items-start gap-2 text-[11px]">
        <AlertOctagon className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />
        <div className="text-zinc-300">
          <span className="text-red-400 font-bold uppercase">Anti-Pattern Warning: </span>
          {topic.antiPatternWarning}
        </div>
      </div>

      {/* Run & Hint Action Toolbar */}
      <div className="mt-4 flex flex-col sm:flex-row items-center justify-between gap-3">
        <button
          onClick={() => setShowHint(!showHint)}
          className="text-zinc-400 hover:text-amber-400 text-xs flex items-center gap-1 transition-colors self-start sm:self-auto"
        >
          <HelpCircle className="w-4 h-4 text-amber-500" />
          {showHint ? "Hide Hint" : "Need Emergency Hint?"}
        </button>

        <button
          onClick={handleRunCode}
          className="w-full sm:w-auto px-6 py-2.5 bg-gradient-to-r from-red-700 via-red-600 to-red-800 hover:from-red-600 hover:to-red-700 text-white font-bold text-xs tracking-wider rounded-lg shadow-[0_0_20px_rgba(220,38,38,0.5)] flex items-center justify-center gap-2 border border-red-500 transition-all hover:scale-105 active:scale-95"
        >
          <Play className="w-4 h-4 fill-white" />
          COMPILE & RUN REACT FIX
        </button>
      </div>

      {/* Hint Drawer */}
      {showHint && (
        <div className="mt-3 p-3 bg-amber-950/40 border border-amber-800/80 rounded-lg text-amber-200 text-xs leading-relaxed animate-fadeIn">
          <span className="font-bold text-amber-400">HINT: </span>
          {topic.hint}
        </div>
      )}

      {/* Feedback Message */}
      {feedback && (
        <div
          className={`mt-3 p-3 rounded-lg border text-xs flex items-start gap-2 ${
            feedback.success
              ? 'bg-emerald-950/60 border-emerald-600 text-emerald-300'
              : 'bg-red-950/80 border-red-600 text-red-300'
          }`}
        >
          {feedback.success ? (
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
          ) : (
            <AlertOctagon className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />
          )}
          <div>{feedback.message}</div>
        </div>
      )}
    </div>
  );
};
