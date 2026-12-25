import type { Difficulty } from "./difficulties";
import {
  createGame,
  hardDrop,
  holdPiece,
  moveDown,
  moveSideways,
  rotate,
  selectDifficulty,
  type GameState,
} from "./engine";
import type { PieceType } from "./pieces";

export type GameAction =
  | {
      type: "select";
      difficulty: Difficulty;
      first: PieceType;
      next: PieceType;
    }
  | { type: "down"; following: PieceType }
  | { type: "drop"; following: PieceType }
  | { type: "hold"; following: PieceType }
  | { type: "left" }
  | { type: "right" }
  | { type: "rotate" }
  | { type: "restart" };

export const gameReducer = (
  state: GameState,
  action: GameAction,
): GameState => {
  switch (action.type) {
    case "select":
      return selectDifficulty(
        state,
        action.difficulty,
        action.first,
        action.next,
      );
    case "down":
      return moveDown(state, action.following);
    case "drop":
      return hardDrop(state, action.following);
    case "hold":
      return holdPiece(state, action.following);
    case "left":
      return moveSideways(state, -1);
    case "right":
      return moveSideways(state, 1);
    case "rotate":
      return rotate(state);
    case "restart":
      return createGame();
  }
};
