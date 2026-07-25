import React, { useState } from 'react';
import { CORE_MODULES } from '../data/modules';
import { audioEngine } from '../services/audioEngine';
import { BookOpen, ChevronRight, Award, Flame, Target, Play } from 'lucide-react';

interface CurriculumSectionProps {
  onSelectUnit: (unitId: number) => void;
}

export const CurriculumSection: React.FC<CurriculumSectionProps> = ({ onSelectUnit }) => {
  const [activeUnitId, setActiveUnitId] = useState<number>(1);
  const activeModule = CORE_MODULES.find((m) => m.id === activeUnitId) || CORE_MODULES[0];

  return (
    <section id="curriculum-section" className="py-16 bg-zinc-950/60 border-t border-zinc-800 relative">
      <div className="max-w-7xl mx-auto px-4">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-950/80 border border-amber-600/80 text-amber-300 font-mono text-xs mb-3">
            <BookOpen className="w-3.5 h-3.5 text-amber-400" />
            3. PROGRESSION SYLLABUS & CURRICULUM
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white font-mono uppercase tracking-tight">
            REACT SURVIVAL SYLLABUS
          </h2>
          <p className="text-zinc-400 text-sm mt-2 font-sans">
            Toggle between progression units to master React architecture from basic JSX syntax to advanced Server Components.
          </p>
        </div>

        {/* Interactive Unit Switcher Tabs */}
        <div className="flex items-center justify-center gap-2 flex-wrap mb-8">
          {CORE_MODULES.map((mod) => (
            <button
              key={mod.id}
              onClick={() => {
                audioEngine.playButtonClick();
                setActiveUnitId(mod.id);
              }}
              className={`px-5 py-2.5 rounded-xl font-mono text-xs font-bold transition-all border ${
                activeUnitId === mod.id
                  ? 'bg-red-950/80 border-red-500 text-red-300 shadow-[0_0_15px_rgba(239,68,68,0.4)] scale-105'
                  : 'bg-zinc-900 border-zinc-800 text-zinc-400 hover:text-zinc-200 hover:border-zinc-700'
              }`}
            >
              Unit {mod.id}: {mod.title.split(':')[1] || mod.title}
            </button>
          ))}
        </div>

        {/* Active Unit Details Card */}
        <div className="bg-zinc-900/90 border-2 border-red-900/60 rounded-2xl p-6 sm:p-8 shadow-2xl mb-12">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-zinc-800 pb-4 mb-6">
            <div>
              <div className="text-xs font-mono text-red-400 font-bold uppercase tracking-wider">
                ACTIVE UNIT {activeModule.id} MILESTONES
              </div>
              <h3 className="text-2xl font-bold text-white font-mono mt-1">
                {activeModule.title}
              </h3>
              <p className="text-zinc-400 text-xs mt-1 font-sans">
                {activeModule.description}
              </p>
            </div>

            <button
              onClick={() => {
                audioEngine.playButtonClick();
                onSelectUnit(activeModule.id);
              }}
              className="px-6 py-2.5 bg-gradient-to-r from-red-600 to-red-700 hover:from-red-500 hover:to-red-600 text-white font-mono font-bold text-xs rounded-xl shadow-lg border border-red-400 transition-all flex items-center gap-2 shrink-0"
            >
              <Play className="w-4 h-4 fill-white" />
              PLAY UNIT {activeModule.id}
            </button>
          </div>

          {/* Topics Breakdown Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {activeModule.topics.map((topic, idx) => (
              <div
                key={topic.id}
                className="bg-black/60 border border-zinc-800 hover:border-red-900/80 rounded-xl p-4 transition-colors"
              >
                <div className="flex items-center gap-2 text-amber-400 font-mono text-xs font-bold mb-1">
                  <ChevronRight className="w-4 h-4 text-red-500" />
                  [Topic {idx + 1}]: {topic.title}
                </div>
                <div className="text-xs text-zinc-300 font-sans mt-1">
                  <span className="font-mono text-cyan-400 font-bold">Concept: </span>
                  {topic.concept}
                </div>
                <div className="text-xs text-zinc-400 font-sans mt-1">
                  <span className="font-mono text-emerald-400 font-bold">Outcome: </span>
                  {topic.explanation}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Gamification Mechanics Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          <div className="bg-zinc-900/80 p-5 rounded-xl border border-zinc-800">
            <div className="flex items-center gap-3 text-red-400 font-mono text-sm font-bold mb-2">
              <Flame className="w-5 h-5 text-red-500" />
              Daily Quests
            </div>
            <p className="text-zinc-400 text-xs leading-relaxed font-sans">
              Complete daily mini-challenges (e.g., refactoring class components or fixing state mutation bugs) to maintain your survivor streak.
            </p>
          </div>

          <div className="bg-zinc-900/80 p-5 rounded-xl border border-zinc-800">
            <div className="flex items-center gap-3 text-amber-400 font-mono text-sm font-bold mb-2">
              <Target className="w-5 h-5 text-amber-500" />
              Mini-Challenges
            </div>
            <p className="text-zinc-400 text-xs leading-relaxed font-sans">
              Solve rapid-fire component bugs before cartoon zombies breach your terminal's security perimeter.
            </p>
          </div>

          <div className="bg-zinc-900/80 p-5 rounded-xl border border-zinc-800">
            <div className="flex items-center gap-3 text-emerald-400 font-mono text-sm font-bold mb-2">
              <Award className="w-5 h-5 text-emerald-500" />
              Major Milestones
            </div>
            <p className="text-zinc-400 text-xs leading-relaxed font-sans">
              Deploy facility-wide Context providers and Server Components to earn full React Master Certification badges.
            </p>
          </div>

        </div>

      </div>
    </section>
  );
};
