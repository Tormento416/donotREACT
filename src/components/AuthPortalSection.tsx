import React, { useState } from 'react';
import { audioEngine } from '../services/audioEngine';
import { Key, User, Lock, ArrowRight, Play, CheckCircle2 } from 'lucide-react';

interface AuthPortalSectionProps {
  onStartGame: () => void;
}

export const AuthPortalSection: React.FC<AuthPortalSectionProps> = ({ onStartGame }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [activeUser, setActiveUser] = useState<string | null>(null);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    audioEngine.playButtonClick();
    if (username.trim()) {
      setActiveUser(username.trim());
      setIsLoggedIn(true);
      audioEngine.playCodeSuccess();
    }
  };

  const handleGuestLogin = () => {
    audioEngine.playButtonClick();
    setActiveUser('Guest Survivor');
    setIsLoggedIn(true);
  };

  return (
    <section id="login-section" className="py-16 bg-zinc-950 border-t border-zinc-800 relative">
      <div className="max-w-7xl mx-auto px-4">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-950/80 border border-red-600/80 text-red-300 font-mono text-xs mb-3">
            <Key className="w-3.5 h-3.5 text-red-400" />
            6. AUTHENTICATION & PERSISTENCE PORTAL
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white font-mono uppercase tracking-tight">
            SAVE & RESUME SURVIVAL STATE
          </h2>
          <p className="text-zinc-400 text-sm mt-2 font-sans">
            Authenticate to sync your module achievements, custom hooks, and high scores across sessions.
          </p>
        </div>

        <div className="max-w-xl mx-auto bg-zinc-900/90 border-2 border-red-900/60 rounded-2xl p-6 sm:p-8 shadow-2xl">
          
          {!isLoggedIn ? (
            /* Inline Portal Form */
            <form onSubmit={handleLogin} className="space-y-4 font-mono text-xs">
              <div className="text-center pb-3 border-b border-zinc-800">
                <h3 className="text-lg font-bold text-white uppercase">SURVIVOR CREDENTIAL PORTAL</h3>
                <p className="text-zinc-400 text-[11px] mt-1 font-sans">
                  Enter username or initialize a guest session.
                </p>
              </div>

              <div>
                <label className="block text-zinc-300 font-bold mb-1.5 uppercase">SURVIVOR USERNAME</label>
                <div className="relative">
                  <User className="w-4 h-4 text-zinc-500 absolute left-3 top-3" />
                  <input
                    type="text"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    placeholder="e.g. FiberMaster99"
                    required
                    className="w-full bg-black border border-zinc-700 focus:border-red-500 text-white pl-9 pr-3 py-2.5 rounded-lg focus:outline-none transition-colors"
                  />
                </div>
              </div>

              <div>
                <label className="block text-zinc-300 font-bold mb-1.5 uppercase">PASSCODE / CLEARANCE</label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-zinc-500 absolute left-3 top-3" />
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    required
                    className="w-full bg-black border border-zinc-700 focus:border-red-500 text-white pl-9 pr-3 py-2.5 rounded-lg focus:outline-none transition-colors"
                  />
                </div>
              </div>

              <div className="pt-2 space-y-3">
                <button
                  type="submit"
                  className="w-full py-3 bg-gradient-to-r from-red-600 to-red-700 hover:from-red-500 hover:to-red-600 text-white font-bold tracking-wider rounded-lg shadow-lg border border-red-400 flex items-center justify-center gap-2 transition-transform active:scale-95"
                >
                  <Key className="w-4 h-4 text-amber-300" />
                  AUTHENTICATE & SAVE SESSION
                </button>

                <button
                  type="button"
                  onClick={handleGuestLogin}
                  className="w-full py-2.5 bg-zinc-800 hover:bg-zinc-700 text-zinc-300 font-bold rounded-lg border border-zinc-700 flex items-center justify-center gap-2 transition-colors"
                >
                  CONTINUE AS GUEST SURVIVOR
                </button>
              </div>
            </form>
          ) : (
            /* Active Session View */
            <div className="text-center space-y-4 font-mono">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-emerald-950 border border-emerald-700 text-emerald-300 rounded-full text-xs">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                SESSION AUTHENTICATED
              </div>

              <h3 className="text-2xl font-bold text-white uppercase">
                WELCOME BACK, <span className="text-red-400">{activeUser}</span>
              </h3>

              <div className="p-4 bg-black/60 rounded-xl border border-zinc-800 text-xs text-zinc-300 space-y-2 text-left">
                <div className="flex justify-between border-b border-zinc-800 pb-1.5">
                  <span className="text-zinc-500">SURVIVAL STATUS:</span>
                  <span className="text-emerald-400 font-bold">READY FOR DISPATCH</span>
                </div>
                <div className="flex justify-between border-b border-zinc-800 pb-1.5">
                  <span className="text-zinc-500">MODULE PROGRESS:</span>
                  <span className="text-cyan-400 font-bold">UNLOCKED ALL 5 UNITS</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-zinc-500">FIBER ENGINE CLEARANCE:</span>
                  <span className="text-amber-400 font-bold">LEVEL 4 SECURITY</span>
                </div>
              </div>

              <button
                onClick={() => {
                  audioEngine.playButtonClick();
                  onStartGame();
                }}
                className="w-full py-3.5 bg-gradient-to-r from-red-600 via-amber-600 to-emerald-600 hover:from-red-500 hover:to-emerald-500 text-white font-extrabold text-xs tracking-wider rounded-xl shadow-xl border border-amber-400 flex items-center justify-center gap-2 transition-transform active:scale-95"
              >
                <Play className="w-4 h-4 fill-white" />
                ENTER GAME ARENA & CONTINUATION
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}

        </div>

      </div>
    </section>
  );
};
