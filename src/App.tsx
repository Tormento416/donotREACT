import { useState, useEffect } from 'react';
import { CORE_MODULES } from './data/modules';
import type { GameStats, JumpScareState, VisualizerTab } from './types/game';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { CurriculumSection } from './components/CurriculumSection';
import { ArchetypeSection } from './components/ArchetypeSection';
import { PlatformSection } from './components/PlatformSection';
import { AuthPortalSection } from './components/AuthPortalSection';
import { Footer } from './components/Footer';
import { PhotosensitivityWarningModal } from './components/PhotosensitivityWarningModal';
import { GameHUD } from './components/GameHUD';
import { JumpScareOverlay } from './components/JumpScareOverlay';
import { CodeSandbox } from './components/CodeEditor/CodeSandbox';
import { VDomVisualizer } from './components/Visualizers/VDomVisualizer';
import { StateInspector } from './components/Visualizers/StateInspector';
import { ComponentTreeVisualizer } from './components/Visualizers/ComponentTreeVisualizer';
import { audioEngine } from './services/audioEngine';
import confetti from 'canvas-confetti';
import { BookOpen, CheckCircle, ChevronRight, Cpu, Database, Eye, GitFork, ShieldCheck, Skull } from 'lucide-react';

export function App() {
  // Navigation & View Mode State
  const [isGameMode, setIsGameMode] = useState<boolean>(false);
  const [isWarningModalOpen, setIsWarningModalOpen] = useState<boolean>(false);
  const [disableStrobe, setDisableStrobe] = useState<boolean>(false);
  const [targetUnitId, setTargetUnitId] = useState<number>(1);

  const [currentModuleId, setCurrentModuleId] = useState<number>(1);
  const [currentTopicId, setCurrentTopicId] = useState<string>(CORE_MODULES[0].topics[0].id);

  // Audio State
  const [isMuted, setIsMuted] = useState<boolean>(false);

  // Survival Stats
  const [stats, setStats] = useState<GameStats>({
    sanity: 85,
    flashlightBattery: 90,
    zombieDistance: 35,
    health: 100,
    ammo: 15,
    score: 0
  });

  // Jump Scare State
  const [scare, setScare] = useState<JumpScareState>({
    active: false,
    type: 'severe',
    title: '',
    message: '',
    zombieVariant: 'stalker'
  });

  // Active Visualizer Tab
  const [activeVisualizer, setActiveVisualizer] = useState<VisualizerTab>('vdom');

  // Track Passing Topics
  const [completedTopics, setCompletedTopics] = useState<Record<string, boolean>>({});

  const currentModule = CORE_MODULES.find((m) => m.id === currentModuleId) || CORE_MODULES[0];
  const currentTopic = currentModule.topics.find((t) => t.id === currentTopicId) || currentModule.topics[0];

  // Periodic heartbeat sound effect tick
  useEffect(() => {
    const timer = setInterval(() => {
      if (isGameMode && stats.zombieDistance < 20) {
        audioEngine.playHeartbeat();
      }
      if (Math.random() < 0.2) {
        audioEngine.playGeigerClick();
      }
    }, 4000);
    return () => clearInterval(timer);
  }, [isGameMode, stats.zombieDistance]);

  const handleSelectTopic = (moduleId: number, topicId: string) => {
    setCurrentModuleId(moduleId);
    setCurrentTopicId(topicId);
  };

  const handleRequestStartGame = (unitId: number = 1) => {
    setTargetUnitId(unitId);
    setIsWarningModalOpen(true);
  };

  const handleProceedToGame = () => {
    setCurrentModuleId(targetUnitId);
    setCurrentTopicId(CORE_MODULES.find((m) => m.id === targetUnitId)?.topics[0].id || CORE_MODULES[0].topics[0].id);
    setIsWarningModalOpen(false);
    setIsGameMode(true);
  };

  const handleToggleMute = () => {
    const nextMuted = !isMuted;
    setIsMuted(nextMuted);
    audioEngine.setMuted(nextMuted);
  };

  const triggerJumpScare = (type: 'mild' | 'severe' | 'catastrophic', title: string, message: string) => {
    const variants: ('stalker' | 'screamer' | 'mutant' | 'crawler')[] = ['screamer', 'mutant', 'crawler', 'stalker'];
    const randomVariant = variants[Math.floor(Math.random() * variants.length)];

    setScare({
      active: true,
      type,
      title,
      message,
      zombieVariant: randomVariant
    });

    // Penalize survival stats on scare
    setStats((prev) => ({
      ...prev,
      sanity: Math.max(10, prev.sanity - 15),
      zombieDistance: Math.max(5, prev.zombieDistance - 8),
      health: Math.max(20, prev.health - 10)
    }));
  };

  const handleExerciseSuccess = () => {
    setCompletedTopics((prev) => ({ ...prev, [currentTopic.id]: true }));
    
    // Reward survival stats
    setStats((prev) => ({
      ...prev,
      sanity: Math.min(100, prev.sanity + 10),
      flashlightBattery: Math.min(100, prev.flashlightBattery + 15),
      zombieDistance: Math.min(50, prev.zombieDistance + 10),
      ammo: Math.min(30, prev.ammo + 5),
      score: prev.score + 250
    }));

    // Trigger celebration if all topics in module are completed
    const allModuleTopicsDone = currentModule.topics.every(
      (t) => completedTopics[t.id] || t.id === currentTopic.id
    );

    if (allModuleTopicsDone) {
      confetti({
        particleCount: 120,
        spread: 80,
        origin: { y: 0.6 }
      });
    }
  };

  const isCurrentTopicDone = !!completedTopics[currentTopic.id];

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 flex flex-col font-sans selection:bg-red-900 selection:text-white">
      
      {/* Photosensitivity Safety Warning Modal */}
      <PhotosensitivityWarningModal
        isOpen={isWarningModalOpen}
        disableStrobe={disableStrobe}
        onToggleDisableStrobe={setDisableStrobe}
        onProceed={handleProceedToGame}
      />

      {/* Jump Scare Modal with Audio & Strobe Preference */}
      <JumpScareOverlay
        scare={scare}
        disableStrobe={disableStrobe}
        onDismiss={() => setScare((prev) => ({ ...prev, active: false }))}
      />

      {/* Global Navbar */}
      <Navbar
        currentModuleId={currentModuleId}
        currentTopic={currentTopic}
        onSelectTopic={handleSelectTopic}
        isMuted={isMuted}
        onToggleMute={handleToggleMute}
        isGameMode={isGameMode}
        onToggleGameMode={() => setIsGameMode(!isGameMode)}
      />

      {!isGameMode ? (
        /* UNIVERSAL GAMIFIED LANDING PAGE FRAMEWORK VIEW */
        <div className="flex-1 flex flex-col">
          {/* Section 2: Hero & Interactive Engagement */}
          <HeroSection onStartGame={() => handleRequestStartGame(1)} />

          {/* Section 3: Progression Syllabus & Curriculum */}
          <CurriculumSection onSelectUnit={(unitId) => handleRequestStartGame(unitId)} />

          {/* Section 4: Archetype / Survivor Path Showcase */}
          <ArchetypeSection />

          {/* Section 5: Platform & Utility Access */}
          <PlatformSection />

          {/* Section 6: Authentication & Persistence Portal */}
          <AuthPortalSection onStartGame={() => handleRequestStartGame(1)} />

          {/* Section 7: Footer */}
          <Footer />
        </div>
      ) : (
        /* FULL INTERACTIVE SURVIVAL GAME ARENA VIEW */
        <main className="flex-1 max-w-7xl w-full mx-auto p-4 sm:p-6 flex flex-col">
          
          {/* Game Survival HUD */}
          <GameHUD stats={stats} />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 flex-1">
            
            {/* Left Column: Topics Sidebar & Concept Explanation */}
            <div className="lg:col-span-5 flex flex-col gap-6">
              
              {/* Topic Navigation List */}
              <div className="bg-zinc-950 border border-zinc-800 rounded-xl p-4 shadow-xl font-mono text-xs">
                <div className="flex items-center justify-between border-b border-zinc-800 pb-3 mb-3">
                  <div className="flex items-center gap-2 text-red-400 font-bold uppercase tracking-wider">
                    <Skull className="w-4 h-4" />
                    {currentModule.title}
                  </div>
                  <span className="text-[10px] text-zinc-500">
                    {Object.keys(completedTopics).length}/{CORE_MODULES.reduce((acc, m) => acc + m.topics.length, 0)} Solved
                  </span>
                </div>

                <div className="space-y-1.5">
                  {currentModule.topics.map((t) => {
                    const isDone = !!completedTopics[t.id];
                    const isActive = t.id === currentTopicId;
                    return (
                      <button
                        key={t.id}
                        onClick={() => {
                          audioEngine.playButtonClick();
                          setCurrentTopicId(t.id);
                        }}
                        className={`w-full p-2.5 rounded-lg flex items-center justify-between text-left transition-all border ${
                          isActive
                            ? 'bg-red-950/70 border-red-500 text-red-200 font-bold shadow-[0_0_12px_rgba(239,68,68,0.3)]'
                            : 'bg-zinc-900/60 border-zinc-800/80 text-zinc-400 hover:text-zinc-200 hover:border-zinc-700'
                        }`}
                      >
                        <div className="flex items-center gap-2">
                          {isDone ? (
                            <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                          ) : (
                            <ChevronRight className="w-4 h-4 text-red-500 shrink-0" />
                          )}
                          <span>{t.title}</span>
                        </div>
                        {isDone && (
                          <span className="px-2 py-0.5 rounded bg-emerald-950 border border-emerald-700 text-emerald-300 text-[9px] uppercase">
                            CLEARED
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Educational Concept Breakdown */}
              <div className="bg-zinc-950 border border-zinc-800 rounded-xl p-5 shadow-xl flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2 text-amber-400 font-mono text-xs font-bold uppercase tracking-wider border-b border-zinc-800 pb-3 mb-3">
                    <BookOpen className="w-4 h-4 text-amber-400" />
                    CORE REACT CONCEPT & NARRATIVE
                  </div>

                  <h2 className="text-xl font-bold text-zinc-100 font-mono mb-2">
                    {currentTopic.title}
                  </h2>

                  <div className="p-3 bg-red-950/30 border border-red-900/50 rounded-lg text-xs text-red-200 font-sans italic leading-relaxed mb-4">
                    "{currentTopic.horrorContext}"
                  </div>

                  <div className="space-y-3 text-xs text-zinc-300 leading-relaxed font-sans">
                    <div>
                      <span className="font-bold font-mono text-cyan-400 uppercase">React Technical Core: </span>
                      {currentTopic.concept}
                    </div>
                    <div>
                      <span className="font-bold font-mono text-emerald-400 uppercase">Description: </span>
                      {currentTopic.description}
                    </div>
                    <div>
                      <span className="font-bold font-mono text-purple-400 uppercase">Architectural Lesson: </span>
                      {currentTopic.explanation}
                    </div>
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-zinc-800 flex items-center justify-between text-[11px] font-mono text-zinc-500">
                  <span className="flex items-center gap-1">
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" /> FIBER ENGINE ACTIVE
                  </span>
                  <span className="text-amber-400">REACT 18 READY</span>
                </div>
              </div>

            </div>

            {/* Right Column: Code Editor & React Visualizer Tabs */}
            <div className="lg:col-span-7 flex flex-col gap-6">
              
              {/* Visualizer Selector Bar */}
              <div className="bg-zinc-950 border border-zinc-800 rounded-xl p-2 flex items-center justify-between gap-2 overflow-x-auto">
                <span className="text-[11px] font-mono text-zinc-500 uppercase px-2 flex items-center gap-1">
                  <Eye className="w-3.5 h-3.5 text-cyan-400" /> React Internal Visualizer:
                </span>

                <div className="flex items-center gap-1.5">
                  <button
                    onClick={() => {
                      audioEngine.playButtonClick();
                      setActiveVisualizer('vdom');
                    }}
                    className={`px-3 py-1.5 rounded-lg text-xs font-mono flex items-center gap-1.5 transition-all ${
                      activeVisualizer === 'vdom'
                        ? 'bg-emerald-950 border border-emerald-600 text-emerald-300 font-bold'
                        : 'bg-zinc-900 text-zinc-400 border border-zinc-800 hover:text-white'
                    }`}
                  >
                    <Cpu className="w-3.5 h-3.5" /> Virtual DOM
                  </button>

                  <button
                    onClick={() => {
                      audioEngine.playButtonClick();
                      setActiveVisualizer('state');
                    }}
                    className={`px-3 py-1.5 rounded-lg text-xs font-mono flex items-center gap-1.5 transition-all ${
                      activeVisualizer === 'state'
                        ? 'bg-cyan-950 border border-cyan-600 text-cyan-300 font-bold'
                        : 'bg-zinc-900 text-zinc-400 border border-zinc-800 hover:text-white'
                    }`}
                  >
                    <Database className="w-3.5 h-3.5" /> State & Immutability
                  </button>

                  <button
                    onClick={() => {
                      audioEngine.playButtonClick();
                      setActiveVisualizer('tree');
                    }}
                    className={`px-3 py-1.5 rounded-lg text-xs font-mono flex items-center gap-1.5 transition-all ${
                      activeVisualizer === 'tree'
                        ? 'bg-purple-950 border border-purple-600 text-purple-300 font-bold'
                        : 'bg-zinc-900 text-zinc-400 border border-zinc-800 hover:text-white'
                    }`}
                  >
                    <GitFork className="w-3.5 h-3.5" /> Component Tree
                  </button>
                </div>
              </div>

              {/* Active Visualizer Card */}
              {activeVisualizer === 'vdom' && <VDomVisualizer currentCode={currentTopic.initialCode} isPassing={isCurrentTopicDone} />}
              {activeVisualizer === 'state' && <StateInspector stats={stats} hasMutationError={scare.active} />}
              {activeVisualizer === 'tree' && <ComponentTreeVisualizer />}

              {/* Interactive Code Sandbox */}
              <div className="flex-1 min-h-[420px]">
                <CodeSandbox
                  topic={currentTopic}
                  onSuccess={handleExerciseSuccess}
                  onErrorScare={triggerJumpScare}
                />
              </div>

            </div>

          </div>

        </main>
      )}

    </div>
  );
}

export default App;
