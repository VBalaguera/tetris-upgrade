import { useMemo, useReducer, type Dispatch } from "react";
import { DIFFICULTIES, type Difficulty } from "../game/difficulties";
import { createGame } from "../game/engine";
import { randomPiece } from "../game/pieces";
import { gameReducer, type GameAction } from "../game/reducer";
import useInterval from "./useInterval";
import useKeyBindings, { type KeyBindings } from "./useKeyBindings";

const createActions = (dispatch: Dispatch<GameAction>) => ({
  select: (difficulty: Difficulty) =>
    dispatch({
      type: "select",
      difficulty,
      first: randomPiece(),
      next: randomPiece(),
    }),
  moveDown: () => dispatch({ type: "down", following: randomPiece() }),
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
  r: actions.restart,
});

const useTetris = () => {
  const [state, dispatch] = useReducer(gameReducer, undefined, createGame);
  const actions = useMemo(() => createActions(dispatch), []);
  const keyBindings = useMemo(() => createKeyBindings(actions), [actions]);
  const isPlaying = state.status === "playing";

  useInterval(
    actions.moveDown,
    isPlaying ? DIFFICULTIES[state.difficulty].interval : null,
  );
  useKeyBindings(keyBindings);

  return { state, actions };
};

export default useTetris;
