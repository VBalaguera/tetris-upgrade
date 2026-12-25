import { DIFFICULTIES, type Difficulty } from "./difficulties";

const ROW_POINTS = [0, 40, 100, 300, 1200];
const DROP_REFERENCE = 20;

type ScoredMove = {
  cleared: number;
  level: number;
  dropped: number;
  difficulty: Difficulty;
};

export const getPoints = ({
  cleared,
  level,
  dropped,
  difficulty,
}: ScoredMove): number =>
  Math.round(
    ROW_POINTS[cleared] *
      level *
      (1 + dropped / DROP_REFERENCE) *
      DIFFICULTIES[difficulty].pointsFactor,
  );
