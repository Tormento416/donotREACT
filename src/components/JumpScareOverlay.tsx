import React, { useEffect } from 'react';
import type { JumpScareState } from '../types/game';
import { audioEngine } from '../services/audioEngine';
import { AlertTriangle, RefreshCw, Skull } from 'lucide-react';

interface JumpScareOverlayProps {
  scare: JumpScareState;
  disableStrobe?: boolean;
  onDismiss: () => void;
}

export const JumpScareOverlay: React.FC<JumpScareOverlayProps> = ({
  scare,
  disableStrobe = false,
  onDismiss,
}) => {
  useEffect(() => {
    if (scare.active) {
      // Play high-impact jump scare audio immediately!
      audioEngine.playJumpScare(scare.type);
    }
  }, [scare]);

  if (!scare.active) return null;

  const getHorrorImage = () => {
    switch (scare.zombieVariant) {
      case 'screamer':
        return '/assets/jumpscare_screamer.png';
      case 'mutant':
        return '/assets/jumpscare_mutant.png';
      case 'crawler':
        return '/assets/jumpscare_crawler.png';
      default:
        return '/assets/jumpscare_stalker.png';
    }
  };

  return (
    <div
      className={`fixed inset-0 z-50 flex items-center justify-center bg-black select-none overflow-hidden ${
        disableStrobe ? '' : 'animate-shake'
      }`}
    >
      {/* Full-Screen Terrifying Horror Jump Scare Image */}
      <div className="absolute inset-0 z-0">
        <img
          src={getHorrorImage()}
          alt="Terrifying Horror Jump Scare"
          className="w-full h-full object-cover object-center filter contrast-125 brightness-110 scale-105"
        />
        {/* Red Strobe Overlay (Disabled if disableStrobe is true) */}
        {!disableStrobe && (
          <div className="absolute inset-0 bg-red-600/30 mix-blend-color-burn animate-pulse" />
        )}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_transparent_0%,_#000000_85%)]" />
        <div className="absolute inset-0 bg-scanlines opacity-50 pointer-events-none" />
      </div>

      {/* Main Scare Content Card Overlay */}
      <div className="relative z-10 max-w-2xl w-full mx-4 p-6 sm:p-8 bg-zinc-950/90 border-2 border-red-600 rounded-2xl shadow-[0_0_80px_rgba(220,38,38,0.95)] backdrop-blur-md text-center flex flex-col items-center">
        
        {/* Top Warning Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-red-950 border border-red-500 text-red-300 text-xs font-mono tracking-widest uppercase mb-4">
          <AlertTriangle className="w-4 h-4 text-red-500" />
          CRITICAL REACT ANTI-PATTERN BREACH
        </div>

        {/* Terrifying Skull Icon Header */}
        <div className="mb-2">
          <Skull className="w-16 h-16 text-red-600 drop-shadow-[0_0_20px_rgba(239,68,68,1)]" />
        </div>

        {/* Terrifying Title & Cause */}
        <h2 className="text-2xl sm:text-4xl font-extrabold text-red-500 tracking-wider font-mono uppercase drop-shadow-[0_0_20px_rgba(239,68,68,0.9)] mb-2">
          {scare.title}
        </h2>

        <p className="text-zinc-200 text-xs sm:text-sm leading-relaxed font-sans max-w-xl mb-6 bg-red-950/60 p-4 rounded-xl border border-red-800/80 text-left font-mono">
          {scare.message}
        </p>

        {/* Dismiss Button */}
        <button
          onClick={() => {
            audioEngine.playButtonClick();
            onDismiss();
          }}
          className="group relative inline-flex items-center justify-center gap-3 px-8 py-3.5 bg-gradient-to-r from-red-700 via-red-600 to-red-800 hover:from-red-600 hover:to-red-700 text-white font-mono font-bold tracking-wider text-xs sm:text-sm rounded-xl shadow-[0_0_30px_rgba(220,38,38,0.8)] transition-all hover:scale-105 active:scale-95 border border-red-400"
        >
          <RefreshCw className="w-5 h-5 group-hover:rotate-180 transition-transform duration-500 text-amber-300" />
          RECOVER REACT FIBER TREE & RETRY
        </button>
      </div>

    </div>
  );
};
