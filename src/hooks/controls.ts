import type { Dispatch } from "react";
import type { TetrisAction } from "../game/debug";
import type { Difficulty } from "../game/difficulties";
import { randomPiece, type PieceType } from "../game/pieces";
import type { Repeater } from "./createRepeater";
import type { Control, KeyBindings } from "./useKeyBindings";

export const DROP_KEY = " ";

export const createActions = (dispatch: Dispatch<TetrisAction>) => ({
  select: (difficulty: Difficulty) =>
    dispatch({
      type: "select",
      difficulty,
      first: randomPiece(),
      next: randomPiece(),
    }),
  start: () =>
    dispatch({ type: "start", first: randomPiece(), next: randomPiece() }),
  nextDifficulty: () => dispatch({ type: "nextDifficulty" }),
  moveDown: () => dispatch({ type: "down", following: randomPiece() }),
  hardDrop: () => dispatch({ type: "drop", following: randomPiece() }),
  hold: () => dispatch({ type: "hold", following: randomPiece() }),
  moveLeft: () => dispatch({ type: "left" }),
  moveRight: () => dispatch({ type: "right" }),
  rotate: () => dispatch({ type: "rotate" }),
  restart: () => dispatch({ type: "restart" }),
});

export const createDebugActions = (dispatch: Dispatch<TetrisAction>) => ({
  setPiece: (piece: PieceType | null) =>
    dispatch({ type: "debugPiece", piece }),
  stepLevel: (step: -1 | 1) => dispatch({ type: "debugLevel", step }),
  stepSkin: (step: -1 | 1) => dispatch({ type: "debugSkin", step }),
  toggleGravity: () => dispatch({ type: "debugGravity" }),
});

export type GameActions = ReturnType<typeof createActions>;
export type DebugActions = ReturnType<typeof createDebugActions>;

export const createControls = (actions: GameActions, repeater: Repeater) =>
  ({
    left: () => repeater.press("left", actions.moveLeft),
    right: () => repeater.press("right", actions.moveRight),
    down: () => repeater.press("down", actions.moveDown),
    drop: actions.hardDrop,
    rotate: actions.rotate,
    hold: actions.hold,
    start: actions.start,
    select: actions.nextDifficulty,
  }) satisfies Record<string, Control>;

export type Controls = ReturnType<typeof createControls>;

export const createKeyBindings = (
  controls: Controls,
  actions: GameActions,
  debugActions: DebugActions,
): KeyBindings => ({
  a: controls.left,
  d: controls.right,
  w: controls.rotate,
  s: controls.down,
  e: controls.hold,
  [DROP_KEY]: controls.drop,
  p: controls.start,
  r: actions.restart,
  ...(import.meta.env.DEV_TOOLS && { q: () => debugActions.stepSkin(1) }),
});
