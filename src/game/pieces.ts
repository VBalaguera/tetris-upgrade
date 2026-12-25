export type PieceType = "I" | "J" | "L" | "O" | "S" | "T" | "Z";
export type Offset = readonly [row: number, col: number];
export type Shape = readonly Offset[];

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
    [[0, 2], [1, 2], [2, 1], [2, 2]],
    [[1, 1], [2, 1], [2, 2], [2, 3]],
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

export const PIECE_COLORS: Record<PieceType, string> = {
  I: "rgb(100, 34, 101)",
  J: "rgb(238, 170, 31)",
  L: "rgb(16, 154, 72)",
  O: "rgb(153, 27, 30)",
  S: "rgb(179, 90, 39)",
  T: "rgb(38, 59, 130)",
  Z: "rgb(0, 90, 157)",
};

export const randomPiece = (): PieceType =>
  PIECE_TYPES[Math.floor(Math.random() * PIECE_TYPES.length)];
