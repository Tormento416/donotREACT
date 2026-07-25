import React from 'react';
import { Database, ShieldAlert, ShieldCheck, RefreshCw } from 'lucide-react';
import type { GameStats } from '../../types/game';

interface StateInspectorProps {
  stats: GameStats;
  hasMutationError: boolean;
}

export const StateInspector: React.FC<StateInspectorProps> = ({ stats, hasMutationError }) => {
  return (
    <div className="bg-zinc-950 border border-zinc-800 rounded-xl p-4 font-mono text-xs text-zinc-300">
      <div className="flex items-center justify-between border-b border-zinc-800 pb-3 mb-3">
        <div className="flex items-center gap-2 text-cyan-400 font-bold tracking-wider uppercase">
          <Database className="w-4 h-4" />
          React State & Immutability Monitor
        </div>
        {hasMutationError ? (
          <span className="flex items-center gap-1 px-2.5 py-0.5 rounded bg-red-950 border border-red-600 text-red-400 text-[10px] animate-pulse">
            <ShieldAlert className="w-3 h-3" /> MUTATION VIOLATION
          </span>
        ) : (
          <span className="flex items-center gap-1 px-2.5 py-0.5 rounded bg-emerald-950 border border-emerald-600 text-emerald-400 text-[10px]">
            <ShieldCheck className="w-3 h-3" /> IMMUTABILITY VALIDATED
          </span>
        )}
      </div>

      {/* State Snapshot Matrix */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-2 mb-3">
        <div className="bg-zinc-900/80 p-2.5 rounded border border-zinc-800">
          <div className="text-zinc-500 text-[10px] uppercase">State: Sanity</div>
          <div className="text-lg font-bold text-cyan-400 mt-0.5">{stats.sanity}%</div>
        </div>
        <div className="bg-zinc-900/80 p-2.5 rounded border border-zinc-800">
          <div className="text-zinc-500 text-[10px] uppercase">State: Battery</div>
          <div className="text-lg font-bold text-amber-400 mt-0.5">{stats.flashlightBattery}%</div>
        </div>
        <div className="bg-zinc-900/80 p-2.5 rounded border border-zinc-800">
          <div className="text-zinc-500 text-[10px] uppercase">Derived: Threat</div>
          <div className="text-lg font-bold text-red-400 mt-0.5">{stats.zombieDistance}m</div>
        </div>
        <div className="bg-zinc-900/80 p-2.5 rounded border border-zinc-800">
          <div className="text-zinc-500 text-[10px] uppercase">State: Ammo</div>
          <div className="text-lg font-bold text-emerald-400 mt-0.5">{stats.ammo} rounds</div>
        </div>
      </div>

      {/* Immutability Rule Breakdown */}
      <div className="bg-zinc-900/60 p-3 rounded-lg border border-zinc-800">
        <div className="text-zinc-400 font-semibold mb-1 flex items-center gap-1.5">
          <RefreshCw className="w-3.5 h-3.5 text-cyan-400" />
          React State Update Rule:
        </div>
        <p className="text-zinc-400 text-[11px] leading-relaxed">
          Never mutate state variables directly (e.g. <code className="text-red-400">state.count = 5</code>). Always return a new object or array reference (e.g. <code className="text-emerald-400">setCount(prev =&gt; prev + 1)</code> or spread <code className="text-emerald-400">{`{ ...state, count: 5 }`}</code>) so React can detect reference changes and re-render safely!
        </p>
      </div>
    </div>
  );
};
