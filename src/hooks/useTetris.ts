import { useMemo, useReducer, type Dispatch } from "react";
import type { Difficulty } from "../game/difficulties";
import { createGame } from "../game/engine";
import { getInterval, getLevel } from "../game/levels";
import { randomPiece } from "../game/pieces";
import { gameReducer, type GameAction } from "../game/reducer";
import useInterval from "./useInterval";
import useKeyBindings, { type KeyBindings } from "./useKeyBindings";

const DROP_KEY = " ";

const createActions = (dispatch: Dispatch<GameAction>) => ({
  select: (difficulty: Difficulty) =>
    dispatch({
      type: "select",
      difficulty,
      first: randomPiece(),
      next: randomPiece(),
    }),
  moveDown: () => dispatch({ type: "down", following: randomPiece() }),
  hardDrop: () => dispatch({ type: "drop", following: randomPiece() }),
  hold: () => dispatch({ type: "hold", following: randomPiece() }),
  moveLeft: () => dispatch({ type: "left" }),
  moveRight: () => dispatch({ type: "right" }),
  rotate: () => dispatch({ type: "rotate" }),
  restart: () => dispatch({ type: "restart" }),
});

export type GameActions = ReturnType<typeof createActions>;

const createKeyBindings = (actions: GameActions): KeyBindings => ({
  a: actions.moveLeft,
  d: actions.moveRight,
  w: actions.rotate,
  s: actions.moveDown,
  e: actions.hold,
  [DROP_KEY]: actions.hardDrop,
  r: actions.restart,
});

const useTetris = () => {
  const [state, dispatch] = useReducer(gameReducer, undefined, createGame);
  const actions = useMemo(() => createActions(dispatch), []);
  const keyBindings = useMemo(() => createKeyBindings(actions), [actions]);
  const isPlaying = state.status === "playing";
  const level = getLevel(state.rows);

  useInterval(
    actions.moveDown,
    isPlaying ? getInterval(state.difficulty, level) : null,
    state.spawns,
  );
  useKeyBindings(
    keyBindings,
    state.status === "idle" ? null : DROP_KEY,
    !isPlaying,
  );

  return { state, level, actions };
};

export default useTetris;
