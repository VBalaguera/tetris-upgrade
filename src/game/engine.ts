import type { Difficulty } from "./difficulties";
import { getLevel } from "./levels";
import { ROTATIONS, type Offset, type PieceType } from "./pieces";
import { getPoints } from "./scoring";

export const COLUMNS = 10;
export const ROWS = 20;
const SPAWN_COLUMN = 4;

export type Cell = PieceType | null;
export type Board = readonly (readonly Cell[])[];
export type GameStatus = "idle" | "playing" | "paused" | "over";

export type ActivePiece = {
  type: PieceType;
  rotation: number;
  row: number;
  col: number;
  turnCol: number;
};

export type GameState = {
  board: Board;
  piece: ActivePiece | null;
  next: PieceType | null;
  held: PieceType | null;
  canHold: boolean;
  spawns: number;
  rows: number;
  score: number;
  difficulty: Difficulty;
  status: GameStatus;
};

const createRow = (): Cell[] => Array<Cell>(COLUMNS).fill(null);

const createBoard = (): Board => Array.from({ length: ROWS }, createRow);

const spawnPiece = (type: PieceType): ActivePiece => ({
  type,
  rotation: 0,
  row: 0,
  col: SPAWN_COLUMN,
  turnCol: SPAWN_COLUMN,
});

export const getPieceCells = ({
  type,
  rotation,
  row,
  col,
}: Omit<ActivePiece, "turnCol">): Offset[] =>
  ROTATIONS[type][rotation].map(([r, c]) => [row + r, col + c]);

const collides = (board: Board, piece: ActivePiece): boolean =>
  getPieceCells(piece).some(
    ([row, col]) =>
      row >= ROWS || col < 0 || col >= COLUMNS || board[row][col] !== null,
  );

const moveInsideWalls = (piece: ActivePiece): ActivePiece => {
  const cols = getPieceCells(piece).map(([, col]) => col);
  const left = Math.min(...cols);
  const right = Math.max(...cols);
  if (left < 0) return { ...piece, col: piece.col - left };
  if (right >= COLUMNS) {
    return { ...piece, col: piece.col - (right - COLUMNS + 1) };
  }
  return piece;
};

const mergePiece = (board: Board, piece: ActivePiece): Board => {
  const merged = board.map((row) => [...row]);
  getPieceCells(piece).forEach(([row, col]) => {
    merged[row][col] = piece.type;
  });
  return merged;
};

const clearRows = (board: Board): { board: Board; cleared: number } => {
  const remaining = board.filter((row) => row.some((cell) => cell === null));
  const cleared = ROWS - remaining.length;
  return {
    board: [...Array.from({ length: cleared }, createRow), ...remaining],
    cleared,
  };
};

export const createGame = (): GameState => ({
  board: createBoard(),
  piece: null,
  next: null,
  held: null,
  canHold: true,
  spawns: 0,
  rows: 0,
  score: 0,
  difficulty: "easy",
  status: "idle",
});

export const selectDifficulty = (
  state: GameState,
  difficulty: Difficulty,
  first: PieceType,
  next: PieceType,
): GameState => {
  if (state.status === "playing") return { ...state, status: "paused" };
  if (state.status === "paused") {
    return { ...state, difficulty, status: "playing" };
  }
  return {
    ...createGame(),
    piece: spawnPiece(first),
    next,
    difficulty,
    status: "playing",
  };
};

export const moveSideways = (state: GameState, delta: -1 | 1): GameState => {
  if (state.status !== "playing" || !state.piece) return state;
  const col = state.piece.col + delta;
  const piece = { ...state.piece, col, turnCol: col };
  return collides(state.board, piece) ? state : { ...state, piece };
};

export const rotate = (state: GameState): GameState => {
  if (state.status !== "playing" || !state.piece) return state;
  const { type, rotation, col, turnCol } = state.piece;
  const turned = {
    ...state.piece,
    rotation: (rotation + 1) % ROTATIONS[type].length,
  };
  const piece = [turnCol, col]
    .map((column) => moveInsideWalls({ ...turned, col: column }))
    .find((candidate) => !collides(state.board, candidate));
  return piece ? { ...state, piece } : state;
};

const lockPiece = (
  state: GameState,
  piece: ActivePiece,
  following: PieceType,
  dropped = 0,
): GameState => {
  const { board, cleared } = clearRows(mergePiece(state.board, piece));
  const spawned = spawnPiece(state.next ?? following);
  return {
    ...state,
    board,
    piece: spawned,
    next: following,
    canHold: true,
    spawns: state.spawns + 1,
    rows: state.rows + cleared,
    score:
      state.score +
      getPoints({
        cleared,
        level: getLevel(state.rows),
        dropped,
        difficulty: state.difficulty,
      }),
    status: collides(board, spawned) ? "over" : state.status,
  };
};

export const moveDown = (
  state: GameState,
  following: PieceType,
): GameState => {
  if (state.status !== "playing" || !state.piece) return state;
  const lowered = { ...state.piece, row: state.piece.row + 1 };
  if (collides(state.board, lowered)) {
    return lockPiece(state, state.piece, following);
  }
  const landed = collides(state.board, { ...lowered, row: lowered.row + 1 });
  return landed
    ? lockPiece(state, lowered, following)
    : { ...state, piece: lowered };
};

export const hardDrop = (
  state: GameState,
  following: PieceType,
): GameState => {
  if (state.status !== "playing" || !state.piece) return state;
  const { board, piece } = state;
  let dropped = 0;
  while (!collides(board, { ...piece, row: piece.row + dropped + 1 })) {
    dropped += 1;
  }
  return lockPiece(
    state,
    { ...piece, row: piece.row + dropped },
    following,
    dropped,
  );
};

export const holdPiece = (
  state: GameState,
  following: PieceType,
): GameState => {
  if (state.status !== "playing" || !state.piece || !state.canHold) {
    return state;
  }
  const piece = spawnPiece(state.held ?? state.next ?? following);
  return {
    ...state,
    piece,
    next: state.held ? state.next : following,
    held: state.piece.type,
    canHold: false,
    spawns: state.spawns + 1,
    status: collides(state.board, piece) ? "over" : state.status,
  };
};

export const getVisibleBoard = ({ board, piece }: GameState): Board =>
  piece ? mergePiece(board, piece) : board;
