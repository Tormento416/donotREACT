import React, { useState, useEffect } from 'react';
import { audioEngine } from '../services/audioEngine';
import { Eye, EyeOff, ShieldAlert, CheckCircle2, Clock } from 'lucide-react';

interface PhotosensitivityWarningModalProps {
  isOpen: boolean;
  disableStrobe: boolean;
  onToggleDisableStrobe: (disable: boolean) => void;
  onProceed: () => void;
}

export const PhotosensitivityWarningModal: React.FC<PhotosensitivityWarningModalProps> = ({
  isOpen,
  disableStrobe,
  onToggleDisableStrobe,
  onProceed,
}) => {
  const [countdown, setCountdown] = useState<number>(5);

  useEffect(() => {
    let timer: ReturnType<typeof setInterval>;
    if (isOpen) {
      setCountdown(5);
      timer = setInterval(() => {
        setCountdown((prev) => {
          if (prev <= 1) {
            clearInterval(timer);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 backdrop-blur-lg select-none p-4 animate-fadeIn">
      
      {/* Background Red Glow */}
      <div className="absolute inset-0 bg-red-950/30 pointer-events-none" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_transparent_0%,_#000000_90%)] pointer-events-none" />

      <div className="relative z-10 max-w-xl w-full bg-zinc-950 border-2 border-red-600 rounded-2xl p-6 sm:p-8 shadow-[0_0_80px_rgba(220,38,38,0.7)] text-center flex flex-col items-center">
        
        {/* Warning Icon Badge */}
        <div className="p-3 bg-red-950 border border-red-600 rounded-full mb-4 animate-pulse">
          <ShieldAlert className="w-10 h-10 text-red-500" />
        </div>

        {/* Title */}
        <h2 className="text-2xl sm:text-3xl font-black text-red-500 tracking-wider font-mono uppercase mb-2">
          SAFETY & PHOTOSENSITIVITY WARNING
        </h2>

        {/* Warning Text */}
        <div className="bg-red-950/40 border border-red-900/80 rounded-xl p-4 text-xs sm:text-sm text-zinc-200 font-sans leading-relaxed text-left space-y-2 mb-6">
          <p>
            <strong className="text-red-400 font-mono uppercase">CAUTION: </strong>
            This interactive survival game contains sudden full-screen horror jump scares, loud audio stingers, and flashing red strobe visual effects.
          </p>
          <p className="text-zinc-300">
            If you have epilepsy, photosensitivity, or a heart condition, please take caution or enable the reduced intensity mode below.
          </p>
        </div>

        {/* Strobe Effect Toggle Switch */}
        <div className="w-full bg-zinc-900 border border-zinc-800 rounded-xl p-4 mb-6 flex items-center justify-between font-mono text-xs text-left">
          <div className="flex items-center gap-3">
            {disableStrobe ? (
              <EyeOff className="w-5 h-5 text-amber-400 shrink-0" />
            ) : (
              <Eye className="w-5 h-5 text-cyan-400 shrink-0" />
            )}
            <div>
              <div className="font-bold text-white uppercase">
                {disableStrobe ? "STROBE EFFECTS DISABLED" : "STROBE EFFECTS ENABLED"}
              </div>
              <div className="text-[11px] text-zinc-400">
                {disableStrobe ? "Flashing red strobe lights are turned off." : "Standard horror visual strobe flashes."}
              </div>
            </div>
          </div>

          <label className="relative inline-flex items-center cursor-pointer">
            <input
              type="checkbox"
              checked={disableStrobe}
              onChange={(e) => {
                audioEngine.playButtonClick();
                onToggleDisableStrobe(e.target.checked);
              }}
              className="sr-only peer"
            />
            <div className="w-11 h-6 bg-zinc-800 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-zinc-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-amber-600"></div>
          </label>
        </div>

        {/* Countdown & Action Button */}
        <div className="w-full">
          {countdown > 0 ? (
            <div className="w-full py-3.5 bg-zinc-900 border border-zinc-700 text-zinc-400 font-mono text-xs font-bold rounded-xl flex items-center justify-center gap-2">
              <Clock className="w-4 h-4 text-amber-400 animate-spin" />
              PLEASE READ WARNING ({countdown}s...)
            </div>
          ) : (
            <button
              onClick={() => {
                audioEngine.playButtonClick();
                onProceed();
              }}
              className="w-full py-3.5 bg-gradient-to-r from-red-600 via-red-500 to-red-700 hover:from-red-500 hover:to-red-600 text-white font-mono font-extrabold text-xs sm:text-sm tracking-wider rounded-xl shadow-[0_0_25px_rgba(239,68,68,0.7)] border border-red-400 flex items-center justify-center gap-2 transition-transform active:scale-95 animate-pulse"
            >
              <CheckCircle2 className="w-5 h-5 text-amber-300" />
              I UNDERSTAND — PROCEED TO GAME ARENA
            </button>
          )}
        </div>

      </div>

    </div>
  );
};
