import React from 'react';
import { audioEngine } from '../services/audioEngine';
import { Swords, Cloud, Download, Key, Play, ShieldAlert, Sparkles, Terminal } from 'lucide-react';

interface HeroSectionProps {
  onStartGame: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onStartGame }) => {
  return (
    <section id="hero" className="relative py-12 md:py-20 overflow-hidden">
      {/* Background Glow Effects */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[350px] bg-red-600/15 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-1/3 right-10 w-[400px] h-[250px] bg-emerald-500/15 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 relative z-10">
        
        {/* Gamified Title Banner */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-red-950/80 border border-red-600/80 text-red-300 text-xs font-mono tracking-widest uppercase mb-6 shadow-[0_0_20px_rgba(239,68,68,0.3)] animate-pulse">
            <ShieldAlert className="w-4 h-4 text-red-500" />
            UNIVERSAL ZOMBIE REACT SURVIVAL COURSE
          </div>

          <h1 className="text-4xl sm:text-6xl font-black text-white font-mono tracking-tight uppercase leading-none mb-4 drop-shadow-[0_0_25px_rgba(239,68,68,0.5)]">
            DO NOT REACT <span className="text-red-500">—</span>
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 via-amber-400 to-emerald-400">
              UNDEAD OPERATING PROCEDURE
            </span>
          </h1>

          <p className="text-zinc-300 text-base sm:text-lg font-sans leading-relaxed">
            Master modern React 18 through hands-on code challenges in an underground facility overrun by goofy cartoon zombies! Fix broken components, balance state, and prevent memory leaks before the horde breaches!
          </p>

          {/* Tagline & CTA Buttons */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            
            {/* ⚔️ Primary CTA */}
            <button
              onClick={() => {
                audioEngine.playButtonClick();
                onStartGame();
              }}
              className="group px-8 py-4 bg-gradient-to-r from-red-600 via-red-500 to-red-700 hover:from-red-500 hover:to-red-600 text-white font-mono font-extrabold text-sm tracking-wider rounded-xl shadow-[0_0_30px_rgba(239,68,68,0.6)] border border-red-400 transition-all hover:scale-105 active:scale-95 flex items-center gap-3"
            >
              <Swords className="w-5 h-5 text-amber-300 group-hover:rotate-12 transition-transform" />
              ⚔️ START PLAYING (GUEST MODE)
            </button>

            {/* ☁️ Secondary CTA */}
            <a
              href="#login-section"
              onClick={() => audioEngine.playButtonClick()}
              className="px-6 py-4 bg-zinc-900/90 hover:bg-zinc-800 border border-zinc-700 hover:border-amber-500 text-amber-300 font-mono font-bold text-xs tracking-wider rounded-xl transition-all hover:scale-105 active:scale-95 flex items-center gap-2"
            >
              <Cloud className="w-4 h-4 text-amber-400" />
              ☁️ SAVE PROGRESS (SIGN UP)
            </a>

            {/* 💻 Download CTA */}
            <a
              href="#download-section"
              onClick={() => audioEngine.playButtonClick()}
              className="px-5 py-3.5 bg-zinc-900/80 hover:bg-zinc-800 border border-zinc-800 hover:border-cyan-500 text-cyan-300 font-mono text-xs tracking-wider rounded-xl transition-all flex items-center gap-2"
            >
              <Download className="w-4 h-4 text-cyan-400" />
              💻 DESKTOP APP
            </a>

            {/* 🔑 Log In */}
            <a
              href="#login-section"
              onClick={() => audioEngine.playButtonClick()}
              className="px-5 py-3.5 bg-zinc-900/80 hover:bg-zinc-800 border border-zinc-800 hover:border-zinc-600 text-zinc-300 font-mono text-xs tracking-wider rounded-xl transition-all flex items-center gap-2"
            >
              <Key className="w-4 h-4 text-zinc-400" />
              LOG IN
            </a>
          </div>

        </div>

        {/* Interactive Battle Simulator & Code Playground */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-zinc-950/80 border-2 border-red-900/60 rounded-2xl p-6 sm:p-8 shadow-[0_0_50px_rgba(0,0,0,0.9)] relative">
          
          {/* Cartoon Zombie Interactive Visual Element */}
          <div className="lg:col-span-6 flex flex-col items-center justify-center text-center">
            <div className="relative group">
              <div className="absolute inset-0 bg-gradient-to-r from-red-600 to-emerald-500 rounded-full blur-2xl opacity-40 group-hover:opacity-60 transition-opacity" />
              
              <img
                src="/assets/cartoon_zombie_hero.png"
                alt="Cartoon Zombie Mascot"
                className="relative w-72 sm:w-80 h-auto object-contain rounded-2xl drop-shadow-[0_0_35px_rgba(16,185,129,0.5)] transform group-hover:scale-105 transition-transform duration-500"
              />
            </div>

            <div className="mt-4 inline-flex items-center gap-2 px-3 py-1 bg-emerald-950/80 border border-emerald-600/80 rounded-full text-emerald-300 font-mono text-xs">
              <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
              <span>CARTOON UNDEAD SUBJECT: PROFESSOR FIBER</span>
            </div>

            <p className="text-zinc-400 text-xs mt-2 font-mono">
              "Write pure immutable React state or I'll jump-scare your terminal!"
            </p>
          </div>

          {/* Gamified HUD & Mini Sandbox Preview */}
          <div className="lg:col-span-6 space-y-4">
            
            {/* HUD Indicators */}
            <div className="grid grid-cols-3 gap-3 font-mono text-xs">
              <div className="bg-zinc-900/90 p-3 rounded-lg border border-red-900/60">
                <div className="text-zinc-500 text-[10px] uppercase font-bold">SANITY METER</div>
                <div className="text-lg font-extrabold text-cyan-400 mt-1">95%</div>
              </div>
              <div className="bg-zinc-900/90 p-3 rounded-lg border border-amber-900/60">
                <div className="text-zinc-500 text-[10px] uppercase font-bold">FLASHLIGHT</div>
                <div className="text-lg font-extrabold text-amber-400 mt-1">100%</div>
              </div>
              <div className="bg-zinc-900/90 p-3 rounded-lg border border-emerald-900/60">
                <div className="text-zinc-500 text-[10px] uppercase font-bold">ZOMBIES</div>
                <div className="text-lg font-extrabold text-emerald-400 mt-1">35m AWAY</div>
              </div>
            </div>

            {/* Live Interactive Sandbox Preview */}
            <div className="bg-black border border-zinc-800 rounded-xl p-4 font-mono text-xs">
              <div className="flex items-center justify-between text-zinc-400 pb-2 mb-2 border-b border-zinc-800">
                <span className="flex items-center gap-1.5 text-emerald-400 font-bold">
                  <Terminal className="w-4 h-4 text-emerald-400" />
                  INTERACTIVE BATTLE PLAYGROUND
                </span>
                <span className="text-[10px] text-zinc-500">React 18 JSX</span>
              </div>

              <pre className="text-emerald-400 text-[11px] leading-relaxed bg-zinc-900/60 p-3 rounded border border-zinc-800 overflow-x-auto">
{`function DefenseBarricade({ locked }) {
  const [integrity, setIntegrity] = useState(100);
  
  return (
    <div className="barricade">
      <h3>STATUS: {locked ? "SECURE" : "BREACHED"}</h3>
      <p>Integrity: {integrity}%</p>
    </div>
  );
}`}
              </pre>

              <button
                onClick={() => {
                  audioEngine.playButtonClick();
                  onStartGame();
                }}
                className="mt-3 w-full py-2.5 bg-gradient-to-r from-red-600 to-amber-600 hover:from-red-500 hover:to-amber-500 text-white font-bold rounded-lg flex items-center justify-center gap-2 text-xs tracking-wider border border-red-400 shadow-md transition-transform active:scale-95"
              >
                <Play className="w-4 h-4 fill-white" />
                ENTER FULL CONTAINMENT ZONE & SOLVE
              </button>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
