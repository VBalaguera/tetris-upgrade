import { isStarted, type GameState } from "./engine";
import { getLevel, ROWS_PER_LEVEL } from "./levels";
import type { PieceType } from "./pieces";
import { gameReducer, type GameAction } from "./reducer";
import { getSkin, SKINS, stepSkin, type Skin } from "./skins";

export type DebugSettings = {
  piece: PieceType | null;
  skin: Skin | null;
  hasGravity: boolean;
};

export type TetrisState = {
  game: GameState;
  debug: DebugSettings;
};

export type DebugAction =
  | { type: "debugPiece"; piece: PieceType | null }
  | { type: "debugLevel"; step: -1 | 1 }
  | { type: "debugSkin"; step: -1 | 1 }
  | { type: "debugGravity" };

export type TetrisAction = GameAction | DebugAction;

export const INITIAL_DEBUG: DebugSettings = {
  piece: null,
  skin: null,
  hasGravity: true,
};

export const createTetris = (game: GameState): TetrisState => ({
  game,
  debug: INITIAL_DEBUG,
});

export const getCurrentSkin = ({ game, debug }: TetrisState): Skin =>
  debug.skin ?? getSkin(getLevel(game.rows), SKINS);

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
  return isStarted(game.status) && rows >= 0 ? { ...game, rows } : game;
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
    case "debugSkin":
      return {
        game,
        debug: {
          ...debug,
          skin: stepSkin(getCurrentSkin(state), action.step, SKINS),
        },
      };
    case "debugGravity":
      return { game, debug: { ...debug, hasGravity: !debug.hasGravity } };
    case "restart":
      return {
        game: gameReducer(game, action),
        debug: { ...debug, skin: null },
      };
    default: {
      const updated = gameReducer(game, forcePiece(action, debug.piece));
      const isNewGame = game.status === "over" && updated.status === "playing";
      return {
        game: updated,
        debug: isNewGame ? { ...debug, skin: null } : debug,
      };
    }
  }
};
