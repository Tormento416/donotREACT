import React from 'react';
import type { LessonTopic } from '../types/game';
import { audioEngine } from '../services/audioEngine';
import { Shield, Volume2, VolumeX, ArrowLeft, Skull, Zap, Gamepad2 } from 'lucide-react';

interface NavbarProps {
  currentModuleId: number;
  currentTopic: LessonTopic;
  onSelectTopic: (moduleId: number, topicId: string) => void;
  isMuted: boolean;
  onToggleMute: () => void;
  isGameMode: boolean;
  onToggleGameMode: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentTopic,
  isMuted,
  onToggleMute,
  isGameMode,
  onToggleGameMode,
}) => {
  return (
    <header className="bg-zinc-950 border-b border-red-900/60 sticky top-0 z-40 px-4 py-3 shadow-[0_4px_25px_rgba(0,0,0,0.8)]">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        
        {/* Left: Top Left Return Home & Main Title */}
        <div className="flex items-center gap-4 w-full md:w-auto justify-between md:justify-start">
          <a
            href="https://tormento-learning-games.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => audioEngine.playButtonClick()}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-red-950/80 hover:bg-red-900 border border-red-600 hover:border-red-500 text-red-200 hover:text-white text-xs font-mono font-bold tracking-wider transition-all hover:scale-105 active:scale-95 shadow-[0_0_15px_rgba(220,38,38,0.4)]"
          >
            <ArrowLeft className="w-4 h-4 text-red-400" />
            &lt; Return Home
          </a>

          <button
            onClick={() => {
              audioEngine.playButtonClick();
              onToggleGameMode();
            }}
            className="flex items-center gap-2 group text-left"
          >
            <div className="relative">
              <Skull className="w-7 h-7 text-red-600 animate-pulse group-hover:scale-110 transition-transform" />
              <Zap className="w-3.5 h-3.5 text-amber-400 absolute -bottom-1 -right-1" />
            </div>
            <div>
              <h1 className="text-lg font-black tracking-widest text-red-500 font-mono uppercase text-shadow-red leading-none flex items-center gap-1.5">
                DO NOT REACT
              </h1>
              <p className="text-[10px] font-mono text-zinc-400 tracking-tight flex items-center gap-1">
                <span>STATUS:</span>
                <span className="text-red-400 font-bold">
                  {isGameMode ? `PLAYING: ${currentTopic.title}` : "LANDING HUB"}
                </span>
              </p>
            </div>
          </button>
        </div>

        {/* Center: Quick Section Navigation Links */}
        {!isGameMode ? (
          <nav className="flex items-center gap-4 overflow-x-auto max-w-full py-1 font-mono text-xs text-zinc-400">
            <a href="#hero" className="hover:text-red-400 transition-colors whitespace-nowrap">Hero</a>
            <a href="#curriculum-section" className="hover:text-red-400 transition-colors whitespace-nowrap">Curriculum</a>
            <a href="#archetypes" className="hover:text-red-400 transition-colors whitespace-nowrap">Archetypes</a>
            <a href="#download-section" className="hover:text-red-400 transition-colors whitespace-nowrap">Downloads</a>
            <a href="#login-section" className="hover:text-red-400 transition-colors whitespace-nowrap">Portal</a>
          </nav>
        ) : (
          <div className="flex items-center gap-2">
            <button
              onClick={() => {
                audioEngine.playButtonClick();
                onToggleGameMode();
              }}
              className="px-3.5 py-1.5 rounded-lg bg-zinc-900 border border-zinc-700 hover:border-red-500 text-zinc-300 hover:text-white font-mono text-xs flex items-center gap-1.5 transition-all"
            >
              <Gamepad2 className="w-4 h-4 text-amber-400" />
              BACK TO LANDING HUB
            </button>
          </div>
        )}

        {/* Right: Audio Control & Fiber Status */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => {
              onToggleMute();
              audioEngine.playButtonClick();
            }}
            className={`p-2 rounded-lg border font-mono text-xs flex items-center gap-1.5 transition-all ${
              isMuted
                ? 'bg-zinc-900 border-zinc-700 text-zinc-500'
                : 'bg-red-950/60 border-red-600 text-red-300 shadow-[0_0_10px_rgba(220,38,38,0.3)]'
            }`}
            title={isMuted ? "Unmute Audio" : "Mute Sound FX"}
          >
            {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4 text-red-400" />}
            <span className="hidden sm:inline">{isMuted ? "MUTED" : "HORROR AUDIO ON"}</span>
          </button>

          <div className="hidden lg:flex items-center gap-1.5 px-3 py-1 bg-zinc-900 border border-emerald-900/80 rounded text-[11px] font-mono text-emerald-400">
            <Shield className="w-3.5 h-3.5" />
            <span>FIBER TREE: SECURE</span>
          </div>
        </div>

      </div>
    </header>
  );
};
