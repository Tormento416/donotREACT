import React from 'react';
import type { GameStats } from '../types/game';
import { Brain, BatteryCharging, Radio, Shield, Crosshair, AlertTriangle } from 'lucide-react';

interface GameHUDProps {
  stats: GameStats;
}

export const GameHUD: React.FC<GameHUDProps> = ({ stats }) => {
  return (
    <div className="bg-zinc-950/90 border border-zinc-800 rounded-xl p-4 shadow-xl font-mono text-xs mb-6">
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        
        {/* Sanity Gauge */}
        <div className="bg-zinc-900/80 p-3 rounded-lg border border-cyan-900/60 relative overflow-hidden">
          <div className="flex items-center justify-between mb-1 text-cyan-400">
            <span className="flex items-center gap-1.5 font-bold uppercase tracking-wider text-[11px]">
              <Brain className="w-4 h-4 text-cyan-400" />
              SANITY METER
            </span>
            <span className="font-bold text-cyan-300">{stats.sanity}%</span>
          </div>
          <div className="w-full bg-zinc-950 h-2 rounded-full overflow-hidden border border-cyan-900">
            <div 
              className={`h-full transition-all duration-500 ${
                stats.sanity < 30 ? 'bg-red-600 animate-pulse' : 'bg-gradient-to-r from-cyan-600 to-cyan-400'
              }`}
              style={{ width: `${stats.sanity}%` }}
            />
          </div>
        </div>

        {/* Flashlight Battery */}
        <div className="bg-zinc-900/80 p-3 rounded-lg border border-amber-900/60 relative overflow-hidden">
          <div className="flex items-center justify-between mb-1 text-amber-400">
            <span className="flex items-center gap-1.5 font-bold uppercase tracking-wider text-[11px]">
              <BatteryCharging className="w-4 h-4 text-amber-400" />
              FLASHLIGHT
            </span>
            <span className="font-bold text-amber-300">{stats.flashlightBattery}%</span>
          </div>
          <div className="w-full bg-zinc-950 h-2 rounded-full overflow-hidden border border-amber-900">
            <div 
              className="h-full bg-gradient-to-r from-amber-600 to-amber-400 transition-all duration-500"
              style={{ width: `${stats.flashlightBattery}%` }}
            />
          </div>
        </div>

        {/* Zombie Radar Proximity */}
        <div className="bg-zinc-900/80 p-3 rounded-lg border border-red-900/60 relative overflow-hidden">
          <div className="flex items-center justify-between mb-1 text-red-400">
            <span className="flex items-center gap-1.5 font-bold uppercase tracking-wider text-[11px]">
              <Radio className="w-4 h-4 text-red-500 animate-spin-slow" />
              UNDEAD HORDE
            </span>
            <span className={`font-bold ${stats.zombieDistance < 15 ? 'text-red-500 animate-bounce' : 'text-red-400'}`}>
              {stats.zombieDistance}m AWAY
            </span>
          </div>
          <div className="w-full bg-zinc-950 h-2 rounded-full overflow-hidden border border-red-900">
            <div 
              className={`h-full transition-all duration-500 ${
                stats.zombieDistance < 15 ? 'bg-red-600 animate-pulse' : 'bg-gradient-to-r from-red-800 to-red-500'
              }`}
              style={{ width: `${Math.min(100, (50 - stats.zombieDistance) * 2)}%` }}
            />
          </div>
        </div>

        {/* Health & Ammo */}
        <div className="bg-zinc-900/80 p-3 rounded-lg border border-emerald-900/60 flex items-center justify-between">
          <div>
            <div className="text-zinc-500 text-[10px] uppercase font-bold flex items-center gap-1">
              <Shield className="w-3.5 h-3.5 text-emerald-400" /> VACCINE HEALTH
            </div>
            <div className="text-base font-bold text-emerald-400 mt-0.5">{stats.health}%</div>
          </div>
          <div className="border-l border-zinc-800 pl-3">
            <div className="text-zinc-500 text-[10px] uppercase font-bold flex items-center gap-1">
              <Crosshair className="w-3.5 h-3.5 text-amber-400" /> AMMO
            </div>
            <div className="text-base font-bold text-amber-400 mt-0.5">{stats.ammo} RDS</div>
          </div>
        </div>

      </div>

      {stats.zombieDistance < 10 && (
        <div className="mt-3 p-2 bg-red-950/80 border border-red-600 rounded flex items-center justify-center gap-2 text-red-300 font-bold animate-pulse text-[11px]">
          <AlertTriangle className="w-4 h-4 text-red-500" />
          WARNING: UNDEAD BREACH IMMINENT! SOLVE THE REACT EXERCISE TO PUSH THEM BACK!
        </div>
      )}
    </div>
  );
};
