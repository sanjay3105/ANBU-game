import { create } from 'zustand';

export type GameScreen =
  | 'splash'
  | 'intro'
  | 'game'
  | 'score'
  | 'message'
  | 'final';

export type EndingType = string;

export interface Choice {
  chapter: number;
  trait: string;
  points: number;
}

export interface GameMetrics {
  memScore: number;
  memAttempts: number;
  puzzleCorrect: number;
  reflexHits: number;
  reflexMiss: number;
  reflexScore: number;
}

interface GameState {
  // Identity
  player: string;
  friend: string;
  journeyId: string;

  // Navigation
  screen: GameScreen;

  // Scoring & traits
  choices: Choice[];
  metrics: GameMetrics;
  finalScore: number;
  ending: EndingType;

  // Setters
  setPlayer: (name: string) => void;
  setFriend: (name: string) => void;
  setJourneyId: (id: string) => void;
  setScreen: (screen: GameScreen) => void;
  addChoice: (choice: Choice) => void;
  addScore: (pts: number) => void;
  setMetrics: (metrics: Partial<GameMetrics>) => void;
  setEnding: (ending: EndingType) => void;
  reset: () => void;
}

const defaultMetrics: GameMetrics = {
  memScore: 0,
  memAttempts: 0,
  puzzleCorrect: 0,
  reflexHits: 0,
  reflexMiss: 0,
  reflexScore: 0,
};

export const useGameStore = create<GameState>((set) => ({
  player: '',
  friend: '',
  journeyId: '',
  screen: 'splash',
  choices: [],
  metrics: { ...defaultMetrics },
  finalScore: 0,
  ending: '',

  setPlayer: (name) => set({ player: name }),
  setFriend: (name) => set({ friend: name }),
  setJourneyId: (id) => set({ journeyId: id }),
  setScreen: (screen) => set({ screen }),
  addChoice: (choice) =>
    set((s) => ({
      choices: [...s.choices, choice],
      finalScore: s.finalScore + choice.points,
    })),
  addScore: (pts) => set((s) => ({ finalScore: s.finalScore + pts })),
  setMetrics: (m) => set((s) => ({ metrics: { ...s.metrics, ...m } })),
  setEnding: (ending) => set({ ending }),
  reset: () =>
    set({
      player: '',
      friend: '',
      journeyId: '',
      screen: 'splash',
      choices: [],
      metrics: { ...defaultMetrics },
      finalScore: 0,
      ending: '',
    }),
}));
