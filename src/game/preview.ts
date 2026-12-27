import type { Board } from "./board";
import { getJoins, ROTATIONS, type PieceType } from "./pieces";

export const PREVIEW_SIZE = 4;

export type Preview = {
  board: Board;
  shiftRow: number;
  shiftCol: number;
};

const getShift = (positions: number[]): number =>
  positions.length > 0
    ? (PREVIEW_SIZE - 1 - Math.max(...positions) - Math.min(...positions)) / 2
    : 0;

export const getPreview = (type: PieceType | null): Preview => {
  const shape = type ? ROTATIONS[type][0] : [];
  return {
    board: Array.from({ length: PREVIEW_SIZE }, (_, row) =>
      Array.from({ length: PREVIEW_SIZE }, (_, col) =>
        type && shape.some(([r, c]) => r === row && c === col)
          ? { type, joins: getJoins(shape, [row, col]) }
          : null,
      ),
    ),
    shiftRow: getShift(shape.map(([row]) => row)),
    shiftCol: getShift(shape.map(([, col]) => col)),
  };
};
