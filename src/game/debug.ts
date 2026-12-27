import type { GameState } from "./engine";
import { ROWS_PER_LEVEL } from "./levels";
import type { PieceType } from "./pieces";
import { gameReducer, type GameAction } from "./reducer";

export type DebugSettings = {
  piece: PieceType | null;
  hasGravity: boolean;
};

export type TetrisState = {
  game: GameState;
  debug: DebugSettings;
};

export type DebugAction =
  | { type: "debugPiece"; piece: PieceType | null }
  | { type: "debugLevel"; step: -1 | 1 }
  | { type: "debugGravity" };

export type TetrisAction = GameAction | DebugAction;

export const INITIAL_DEBUG: DebugSettings = {
  piece: null,
  hasGravity: true,
};

export const createTetris = (game: GameState): TetrisState => ({
  game,
  debug: INITIAL_DEBUG,
});

const forcePiece = (
  action: GameAction,
  piece: PieceType | null,
): GameAction => {
  if (piece === null) return action;
  if ("following" in action) return { ...action, following: piece };
  if ("first" in action) return { ...action, first: piece, next: piece };
  return action;
};

const changeLevel = (game: GameState, step: -1 | 1): GameState => {
  const rows = game.rows + step * ROWS_PER_LEVEL;
  const isStarted = game.status === "playing" || game.status === "paused";
  return isStarted && rows >= 0 ? { ...game, rows } : game;
};

export const tetrisReducer = (
  state: TetrisState,
  action: TetrisAction,
): TetrisState => {
  const { game, debug } = state;
  switch (action.type) {
    case "debugPiece":
      return {
        game: action.piece && game.next ? { ...game, next: action.piece } : game,
        debug: { ...debug, piece: action.piece },
      };
    case "debugLevel":
      return { game: changeLevel(game, action.step), debug };
    case "debugGravity":
      return { game, debug: { ...debug, hasGravity: !debug.hasGravity } };
    default:
      return { game: gameReducer(game, forcePiece(action, debug.piece)), debug };
  }
};
