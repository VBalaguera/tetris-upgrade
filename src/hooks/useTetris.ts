import { useEffect, useMemo, useReducer, type Dispatch } from "react";
import { createTetris, tetrisReducer, type TetrisAction } from "../game/debug";
import type { Difficulty } from "../game/difficulties";
import { createGame } from "../game/engine";
import { getInterval, getLevel } from "../game/levels";
import { randomPiece, type PieceType } from "../game/pieces";
import createRepeater, { type Repeater } from "./createRepeater";
import useInterval from "./useInterval";
import useKeyBindings, {
  type Control,
  type KeyBindings,
} from "./useKeyBindings";

const DROP_KEY = " ";

const createActions = (dispatch: Dispatch<TetrisAction>) => ({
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

const createDebugActions = (dispatch: Dispatch<TetrisAction>) => ({
  setPiece: (piece: PieceType | null) =>
    dispatch({ type: "debugPiece", piece }),
  stepLevel: (step: -1 | 1) => dispatch({ type: "debugLevel", step }),
  toggleGravity: () => dispatch({ type: "debugGravity" }),
});

export type GameActions = ReturnType<typeof createActions>;
export type DebugActions = ReturnType<typeof createDebugActions>;

const createControls = (actions: GameActions, repeater: Repeater) =>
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

const createKeyBindings = (
  controls: Controls,
  actions: GameActions,
): KeyBindings => ({
  a: controls.left,
  d: controls.right,
  w: controls.rotate,
  s: controls.down,
  e: controls.hold,
  [DROP_KEY]: controls.drop,
  p: controls.start,
  r: actions.restart,
});

const useTetris = () => {
  const [state, dispatch] = useReducer(tetrisReducer, undefined, () =>
    createTetris(createGame()),
  );
  const { game, debug } = state;
  const isPlaying = game.status === "playing";
  const level = getLevel(game.rows);

  const { actions, debugActions, repeater, controls, keyBindings } =
    useMemo(() => {
      const actions = createActions(dispatch);
      const debugActions = createDebugActions(dispatch);
      const repeater = createRepeater();
      const controls = createControls(actions, repeater);
      const keyBindings = createKeyBindings(controls, actions);
      return { actions, debugActions, repeater, controls, keyBindings };
    }, []);

  useInterval(
    actions.moveDown,
    isPlaying && debug.hasGravity ? getInterval(game.difficulty, level) : null,
    game.spawns,
  );
  useKeyBindings(
    keyBindings,
    game.status === "idle" ? null : DROP_KEY,
    !isPlaying,
  );

  useEffect(() => {
    repeater.cancel("down");
  }, [repeater, game.spawns]);

  useEffect(() => {
    const handleContextMenu = (event: MouseEvent) => {
      if (!event.defaultPrevented) repeater.cancelAll();
    };
    window.addEventListener("blur", repeater.cancelAll);
    document.addEventListener("visibilitychange", repeater.cancelAll);
    document.addEventListener("contextmenu", handleContextMenu);
    return () => {
      window.removeEventListener("blur", repeater.cancelAll);
      document.removeEventListener("visibilitychange", repeater.cancelAll);
      document.removeEventListener("contextmenu", handleContextMenu);
      repeater.cancelAll();
    };
  }, [repeater, isPlaying]);

  return {
    game,
    debug,
    level,
    actions,
    debugActions,
    controls,
  };
};

export default useTetris;
