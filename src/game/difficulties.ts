export type Difficulty = "easy" | "normal" | "hard" | "hardest" | "extreme";

type DifficultySettings = {
  label: string;
  interval: number;
  speedUpPerLevel: number;
  pointsFactor: number;
};

const DEFAULT_SPEED_UP = 0.05;

export const DIFFICULTIES: Record<Difficulty, DifficultySettings> = {
  easy: {
    label: "Easy",
    interval: 1000,
    speedUpPerLevel: DEFAULT_SPEED_UP,
    pointsFactor: 1,
  },
  normal: {
    label: "Normal",
    interval: 800,
    speedUpPerLevel: DEFAULT_SPEED_UP,
    pointsFactor: 3,
  },
  hard: {
    label: "Hard",
    interval: 500,
    speedUpPerLevel: DEFAULT_SPEED_UP,
    pointsFactor: 6,
  },
  hardest: {
    label: "Hardest",
    interval: 300,
    speedUpPerLevel: DEFAULT_SPEED_UP,
    pointsFactor: 7.5,
  },
  extreme: {
    label: "Extreme",
    interval: 100,
    speedUpPerLevel: DEFAULT_SPEED_UP,
    pointsFactor: 10,
  },
};

export const DIFFICULTY_NAMES = Object.keys(DIFFICULTIES) as Difficulty[];
