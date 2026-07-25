import React from 'react';
import { GitFork, Key, Package, ArrowDown } from 'lucide-react';

export const ComponentTreeVisualizer: React.FC = () => {
  return (
    <div className="bg-zinc-950 border border-zinc-800 rounded-xl p-4 font-mono text-xs text-zinc-300">
      <div className="flex items-center justify-between border-b border-zinc-800 pb-3 mb-3">
        <div className="flex items-center gap-2 text-purple-400 font-bold tracking-wider uppercase">
          <GitFork className="w-4 h-4" />
          Component Tree & Prop Composition Hierarchy
        </div>
        <span className="px-2 py-0.5 rounded bg-zinc-900 border border-zinc-700 text-purple-300 text-[10px]">
          Declarative Composition
        </span>
      </div>

      <div className="space-y-3">
        {/* Parent Node */}
        <div className="bg-zinc-900/90 p-3 rounded-lg border border-purple-800/60 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Package className="w-4 h-4 text-purple-400" />
            <span className="font-bold text-zinc-100">&lt;DefenseFacility /&gt;</span>
            <span className="text-zinc-500 text-[11px]">(Parent Container)</span>
          </div>
          <div className="text-[10px] text-purple-300 bg-purple-950/60 px-2 py-0.5 rounded border border-purple-800">
            Holds State & Context
          </div>
        </div>

        <div className="flex justify-center text-zinc-600">
          <ArrowDown className="w-4 h-4 animate-bounce" />
        </div>

        {/* Children Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <div className="bg-zinc-900/70 p-3 rounded-lg border border-zinc-800">
            <div className="flex items-center justify-between mb-1.5">
              <span className="font-semibold text-cyan-300">&lt;SecurityBarricade /&gt;</span>
              <span className="text-[10px] text-zinc-400">Child A</span>
            </div>
            <div className="text-[10px] text-zinc-400 space-y-1">
              <div>Props: <code className="text-emerald-400">status="locked"</code></div>
              <div>Props: <code className="text-emerald-400">integrity={95}</code></div>
            </div>
          </div>

          <div className="bg-zinc-900/70 p-3 rounded-lg border border-zinc-800">
            <div className="flex items-center justify-between mb-1.5">
              <span className="font-semibold text-amber-300">&lt;ZombieList /&gt;</span>
              <span className="text-[10px] text-zinc-400">Child B</span>
            </div>
            <div className="text-[10px] text-zinc-400 space-y-1">
              <div className="flex items-center gap-1">
                <Key className="w-3 h-3 text-amber-400" /> Key tracking: <code className="text-amber-300">zombie.id</code>
              </div>
              <div>Renders dynamic horde map with stable keys</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
