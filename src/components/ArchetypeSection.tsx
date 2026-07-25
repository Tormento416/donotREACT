import React from 'react';
import { Shield, Zap, Cpu, Code2, Users, Sparkles } from 'lucide-react';

export const ArchetypeSection: React.FC = () => {
  const archetypes = [
    {
      title: "Component Constructor",
      badge: "Architecture Specialist",
      icon: Code2,
      color: "text-red-400 border-red-800 bg-red-950/40",
      description: "Masters of JSX structure and modular component composition. Builds impenetrable layout barricades.",
      traits: ["Declarative JSX", "Functional Props", "Composition Patterns"]
    },
    {
      title: "State Specialist",
      badge: "Immutability Guardian",
      icon: Zap,
      color: "text-amber-400 border-amber-800 bg-amber-950/40",
      description: "Controls component state transitions safely without direct mutations or stale closure bugs.",
      traits: ["useState Mastery", "Spread Immutability", "useReducer State Machines"]
    },
    {
      title: "Hook Hunter",
      badge: "Side-Effect Tracker",
      icon: Shield,
      color: "text-emerald-400 border-emerald-800 bg-emerald-950/40",
      description: "Tracks external sensors, WebSocket data streams, and cleans up memory leaks before zombie breaches.",
      traits: ["useEffect Cleanups", "Custom Hooks", "External API Sync"]
    },
    {
      title: "Performance Paladin",
      badge: "VDom Optimizer",
      icon: Cpu,
      color: "text-cyan-400 border-cyan-800 bg-cyan-950/40",
      description: "Optimizes Virtual DOM fiber reconciliation, caching calculations with useMemo to maintain 60 FPS.",
      traits: ["Virtual DOM Diffing", "useMemo & useCallback", "Stable List Keys"]
    }
  ];

  return (
    <section id="archetypes" className="py-16 bg-zinc-950 relative">
      <div className="max-w-7xl mx-auto px-4">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/80 border border-cyan-600/80 text-cyan-300 font-mono text-xs mb-3">
            <Users className="w-3.5 h-3.5 text-cyan-400" />
            4. ARCHETYPE & SURVIVOR PATH SHOWCASE
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white font-mono uppercase tracking-tight">
            CHOOSE YOUR REACT SPECIALIZATION
          </h2>
          <p className="text-zinc-400 text-sm mt-2 font-sans">
            Select a specialized survivor path tailored to your frontend mastery goals.
          </p>
        </div>

        {/* Cartoon Zombie Horde Feature Graphic */}
        <div className="mb-10 flex justify-center">
          <div className="relative group max-w-md">
            <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-emerald-500 rounded-2xl blur-xl opacity-30 group-hover:opacity-50 transition-opacity" />
            <img
              src="/assets/cartoon_zombie_horde.png"
              alt="Cartoon Zombie Horde"
              className="relative w-full h-auto object-contain rounded-xl border border-zinc-800 shadow-xl transform group-hover:scale-102 transition-transform duration-300"
            />
          </div>
        </div>

        {/* Archetypes Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {archetypes.map((arch, idx) => {
            const Icon = arch.icon;
            return (
              <div
                key={idx}
                className="bg-zinc-900/80 border border-zinc-800 hover:border-zinc-700 rounded-xl p-5 flex flex-col justify-between transition-all hover:-translate-y-1 shadow-lg"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <div className={`p-2.5 rounded-lg border ${arch.color}`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-[10px] font-mono text-zinc-500 uppercase">
                      {arch.badge}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-white font-mono mb-1">
                    {arch.title}
                  </h3>

                  <p className="text-zinc-400 text-xs leading-relaxed font-sans mb-4">
                    {arch.description}
                  </p>
                </div>

                <div className="border-t border-zinc-800/80 pt-3 space-y-1.5 font-mono text-[11px]">
                  {arch.traits.map((trait, tIdx) => (
                    <div key={tIdx} className="flex items-center gap-1.5 text-zinc-300">
                      <Sparkles className="w-3 h-3 text-amber-400 shrink-0" />
                      <span>{trait}</span>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
