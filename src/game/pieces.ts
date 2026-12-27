export type PieceType = "I" | "J" | "L" | "O" | "S" | "T" | "Z";
export type Offset = readonly [row: number, col: number];
export type Shape = readonly Offset[];
export type Side = "n" | "e" | "s" | "w";

export const PIECE_TYPES: readonly PieceType[] = [
  "I",
  "J",
  "L",
  "O",
  "S",
  "T",
  "Z",
];

export const ROTATIONS: Record<PieceType, readonly Shape[]> = {
  I: [
    [[0, 1], [1, 1], [2, 1], [3, 1]],
    [[1, 0], [1, 1], [1, 2], [1, 3]],
  ],
  J: [
    [[0, 1], [0, 2], [1, 1], [2, 1]],
    [[1, 0], [1, 1], [1, 2], [2, 2]],
    [[0, 1], [1, 1], [2, 0], [2, 1]],
    [[0, 0], [1, 0], [1, 1], [1, 2]],
  ],
  L: [
    [[0, 1], [0, 2], [1, 2], [2, 2]],
    [[0, 3], [1, 1], [1, 2], [1, 3]],
    [[0, 2], [1, 2], [2, 2], [2, 3]],
    [[1, 1], [1, 2], [1, 3], [2, 1]],
  ],
  O: [[[0, 0], [0, 1], [1, 0], [1, 1]]],
  S: [
    [[0, 0], [1, 0], [1, 1], [2, 1]],
    [[1, 1], [1, 2], [2, 0], [2, 1]],
  ],
  T: [
    [[0, 1], [1, 0], [1, 1], [1, 2]],
    [[0, 1], [1, 1], [1, 2], [2, 1]],
    [[1, 0], [1, 1], [1, 2], [2, 1]],
    [[0, 1], [1, 0], [1, 1], [2, 1]],
  ],
  Z: [
    [[0, 1], [1, 0], [1, 1], [2, 0]],
    [[1, 0], [1, 1], [2, 1], [2, 2]],
  ],
};

export const FLAT_ROTATION: Record<PieceType, number> = {
  I: 1,
  J: 3,
  L: 1,
  O: 0,
  S: 1,
  T: 0,
  Z: 1,
};

const SIDES: readonly Side[] = ["n", "e", "s", "w"];

export const SIDE_OFFSETS: Record<Side, Offset> = {
  n: [-1, 0],
  e: [0, 1],
  s: [1, 0],
  w: [0, -1],
};

export const OPPOSITE_SIDES: Record<Side, Side> = {
  n: "s",
  e: "w",
  s: "n",
  w: "e",
};

export const getJoins = (shape: Shape, [row, col]: Offset): Side[] =>
  SIDES.filter((side) => {
    const [down, right] = SIDE_OFFSETS[side];
    return shape.some(([r, c]) => r === row + down && c === col + right);
  });

export const randomPiece = (): PieceType =>
  PIECE_TYPES[Math.floor(Math.random() * PIECE_TYPES.length)];
