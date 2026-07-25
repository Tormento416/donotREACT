export interface LessonTopic {
  id: string;
  title: string;
  concept: string;
  description: string;
  horrorContext: string;
  initialCode: string;
  solutionCode: string;
  hint: string;
  explanation: string;
  antiPatternWarning: string;
  testFunction: (code: string) => { success: boolean; message: string; jumpScareType?: 'mild' | 'severe' | 'catastrophic' };
}

export interface CoreModule {
  id: number;
  title: string;
  subtitle: string;
  description: string;
  icon: string;
  topics: LessonTopic[];
}

export interface GameStats {
  sanity: number; // 0 - 100
  flashlightBattery: number; // 0 - 100
  zombieDistance: number; // meters away (0 = caught, 50 = safe)
  health: number; // 0 - 100
  ammo: number; // 0 - 30
  score: number;
}

export interface JumpScareState {
  active: boolean;
  type: 'mild' | 'severe' | 'catastrophic';
  title: string;
  message: string;
  zombieVariant: 'stalker' | 'screamer' | 'mutant' | 'crawler';
}

export type VisualizerTab = 'vdom' | 'state' | 'tree' | 'none';
