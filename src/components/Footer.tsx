import React from 'react';
import { ArrowLeft, Skull, Shield, Zap } from 'lucide-react';
import { audioEngine } from '../services/audioEngine';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-zinc-950 border-t border-zinc-800 py-12 px-4 font-mono text-xs text-zinc-400">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
        
        {/* Col 1: Brand & Tagline */}
        <div className="md:col-span-2 space-y-3">
          <div className="flex items-center gap-2">
            <Skull className="w-6 h-6 text-red-600 animate-pulse" />
            <span className="text-lg font-black text-red-500 tracking-wider uppercase text-shadow-red">
              DO NOT REACT
            </span>
          </div>
          <p className="text-zinc-400 text-xs font-sans leading-relaxed max-w-sm">
            An interactive gamified survival horror educational platform designed to teach React 18, JSX, hooks, state immutability, and Virtual DOM Fiber reconciliation through cartoon zombie challenges.
          </p>
          <div className="pt-2">
            <a
              href="https://tormento-learning-games.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => audioEngine.playButtonClick()}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-red-950/80 hover:bg-red-900 border border-red-600 hover:border-red-500 text-red-200 hover:text-white font-bold transition-all shadow-[0_0_15px_rgba(220,38,38,0.4)]"
            >
              <ArrowLeft className="w-4 h-4 text-red-400" />
              &lt; Return Home to Tormento Arcade
            </a>
          </div>
        </div>

        {/* Col 2: Navigation Links */}
        <div>
          <h4 className="font-bold text-white uppercase mb-3 text-xs tracking-wider">NAVIGATE</h4>
          <ul className="space-y-2 text-zinc-400 text-xs font-sans">
            <li><a href="#hero" className="hover:text-red-400 transition-colors">1. Hero Playground</a></li>
            <li><a href="#curriculum-section" className="hover:text-red-400 transition-colors">2. Progression Syllabus</a></li>
            <li><a href="#archetypes" className="hover:text-red-400 transition-colors">3. Survivor Archetypes</a></li>
            <li><a href="#download-section" className="hover:text-red-400 transition-colors">4. Platform Utilities</a></li>
            <li><a href="#login-section" className="hover:text-red-400 transition-colors">5. Save Portal</a></li>
          </ul>
        </div>

        {/* Col 3: Tech Stack */}
        <div>
          <h4 className="font-bold text-white uppercase mb-3 text-xs tracking-wider">TECHNOLOGY</h4>
          <ul className="space-y-2 text-zinc-400 text-xs font-sans">
            <li className="flex items-center gap-1.5"><Shield className="w-3.5 h-3.5 text-cyan-400" /> React 18 Concurrent Fiber</li>
            <li className="flex items-center gap-1.5"><Zap className="w-3.5 h-3.5 text-amber-400" /> Web Audio API Synthesizer</li>
            <li className="flex items-center gap-1.5"><Skull className="w-3.5 h-3.5 text-emerald-400" /> Tailwind CSS 4.0</li>
          </ul>
        </div>

      </div>

      <div className="max-w-7xl mx-auto pt-6 border-t border-zinc-900 flex flex-col sm:flex-row items-center justify-between text-[11px] text-zinc-500 gap-2">
        <div>
          © {new Date().getFullYear()} DO NOT REACT — Tormento Learning Games. All rights reserved.
        </div>
        <div>
          <a
            href="https://tormento-learning-games.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-red-400 underline"
          >
            https://tormento-learning-games.vercel.app/
          </a>
        </div>
      </div>
    </footer>
  );
};
