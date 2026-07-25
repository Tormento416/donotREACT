import React from 'react';
import { Activity, Layers, Cpu, CheckCircle, AlertCircle } from 'lucide-react';

interface VDomVisualizerProps {
  currentCode: string;
  isPassing: boolean;
}

export const VDomVisualizer: React.FC<VDomVisualizerProps> = ({ isPassing }) => {
  return (
    <div className="bg-zinc-950 border border-zinc-800 rounded-xl p-4 font-mono text-xs text-zinc-300">
      <div className="flex items-center justify-between border-b border-zinc-800 pb-3 mb-3">
        <div className="flex items-center gap-2 text-emerald-400 font-bold tracking-wider uppercase">
          <Cpu className="w-4 h-4" />
          Virtual DOM & Fiber Reconciliation Engine
        </div>
        <span className="px-2 py-0.5 rounded bg-zinc-900 border border-zinc-700 text-zinc-400 text-[10px]">
          React 18 Concurrent Fiber
        </span>
      </div>

      {/* Reconciliation Pipeline Visualizer */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-4">
        {/* Phase 1: Trigger / Work Loop */}
        <div className="bg-zinc-900/80 p-3 rounded-lg border border-zinc-800 flex flex-col justify-between">
          <div>
            <div className="text-amber-400 font-semibold mb-1 flex items-center gap-1.5">
              <Activity className="w-3.5 h-3.5" /> 1. Trigger Render Phase
            </div>
            <p className="text-zinc-400 text-[11px]">
              Component invoked or state/prop change queued in WorkLoop.
            </p>
          </div>
          <div className="mt-2 text-[10px] text-zinc-500 bg-black/50 p-1.5 rounded border border-zinc-800">
            Status: <span className="text-emerald-400 font-bold">QUEUED</span>
          </div>
        </div>

        {/* Phase 2: Reconciliation & Diffing */}
        <div className="bg-zinc-900/80 p-3 rounded-lg border border-zinc-800 flex flex-col justify-between">
          <div>
            <div className="text-cyan-400 font-semibold mb-1 flex items-center gap-1.5">
              <Layers className="w-3.5 h-3.5" /> 2. VDOM Diffing (Fiber Tree)
            </div>
            <p className="text-zinc-400 text-[11px]">
              Comparing current vs workInProgress Fiber nodes to isolate changes.
            </p>
          </div>
          <div className="mt-2 text-[10px] text-zinc-500 bg-black/50 p-1.5 rounded border border-zinc-800">
            Algorithm: <span className="text-cyan-300">O(n) Heuristic Diffing</span>
          </div>
        </div>

        {/* Phase 3: Commit Phase */}
        <div className="bg-zinc-900/80 p-3 rounded-lg border border-zinc-800 flex flex-col justify-between">
          <div>
            <div className="text-purple-400 font-semibold mb-1 flex items-center gap-1.5">
              {isPassing ? <CheckCircle className="w-3.5 h-3.5 text-emerald-400" /> : <AlertCircle className="w-3.5 h-3.5 text-red-400" />}
              3. Commit Phase to Real DOM
            </div>
            <p className="text-zinc-400 text-[11px]">
              Applying DOM mutations and executing layout effects (`useLayoutEffect`).
            </p>
          </div>
          <div className="mt-2 text-[10px] text-zinc-500 bg-black/50 p-1.5 rounded border border-zinc-800">
            DOM Mutation: <span className={isPassing ? "text-emerald-400 font-bold" : "text-red-400 font-bold"}>
              {isPassing ? "SYNC SUCCESSFUL" : "MUTATION LEAK / ERROR"}
            </span>
          </div>
        </div>
      </div>

      {/* Dynamic Interactive Fiber Node Tree Diagram */}
      <div className="bg-black/80 p-3 rounded-lg border border-zinc-800">
        <div className="text-zinc-400 text-[11px] mb-2 font-semibold flex items-center justify-between">
          <span>Active Fiber Tree Nodes:</span>
          <span className="text-xs text-zinc-500">Tag: HostComponent & FunctionalComponent</span>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3 py-2">
          {/* Fiber Root */}
          <div className="flex flex-col items-center">
            <div className="px-3 py-1.5 bg-red-950/80 border border-red-700 text-red-300 rounded font-bold text-[11px]">
              FiberRootNode
            </div>
            <div className="w-0.5 h-3 bg-zinc-700" />
            <div className="px-3 py-1.5 bg-zinc-900 border border-zinc-700 text-zinc-300 rounded text-[11px]">
              &lt;App /&gt;
            </div>
            <div className="w-0.5 h-3 bg-zinc-700" />
            <div className="flex gap-2">
              <div className="px-2.5 py-1 bg-zinc-900 border border-emerald-600/60 text-emerald-300 rounded text-[10px]">
                &lt;DefenseHUD /&gt;
              </div>
              <div className="px-2.5 py-1 bg-zinc-900 border border-cyan-600/60 text-cyan-300 rounded text-[10px]">
                &lt;BarricadeModule /&gt;
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
