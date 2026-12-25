export type Difficulty = "easy" | "normal" | "hard" | "hardest" | "extreme";

type DifficultySettings = {
  label: string;
  interval: number;
  pointsPerRow: number;
};

export const DIFFICULTIES: Record<Difficulty, DifficultySettings> = {
  easy: { label: "Easy", interval: 1000, pointsPerRow: 10 },
  normal: { label: "Normal", interval: 800, pointsPerRow: 30 },
  hard: { label: "Hard", interval: 500, pointsPerRow: 60 },
  hardest: { label: "Hardest", interval: 300, pointsPerRow: 75 },
  extreme: { label: "Extreme", interval: 100, pointsPerRow: 100 },
};

export const DIFFICULTY_NAMES = Object.keys(DIFFICULTIES) as Difficulty[];
