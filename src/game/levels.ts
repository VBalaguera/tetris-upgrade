import { DIFFICULTIES, type Difficulty } from "./difficulties";

export const ROWS_PER_LEVEL = 10;
const MIN_INTERVAL = 50;

export const getLevel = (rows: number): number =>
  1 + Math.floor(rows / ROWS_PER_LEVEL);

export const getInterval = (difficulty: Difficulty, level: number): number => {
  const { interval, speedUpPerLevel } = DIFFICULTIES[difficulty];
  return Math.max(
    MIN_INTERVAL,
    Math.round(interval * (1 - speedUpPerLevel) ** (level - 1)),
  );
};
