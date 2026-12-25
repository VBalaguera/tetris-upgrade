import { useCallback, useEffect, useReducer } from "react";
import { DIFFICULTIES, type Difficulty } from "../game/difficulties";
import {
  createGame,
  moveDown,
  moveSideways,
  rotate,
  selectDifficulty,
  type GameState,
} from "../game/engine";
import { randomPiece, type PieceType } from "../game/pieces";

type Action =
  | {
      type: "select";
      difficulty: Difficulty;
      first: PieceType;
      next: PieceType;
    }
  | { type: "down"; following: PieceType }
  | { type: "left" }
  | { type: "right" }
  | { type: "rotate" }
  | { type: "restart" };

const reducer = (state: GameState, action: Action): GameState => {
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

const useTetris = () => {
  const [state, dispatch] = useReducer(reducer, undefined, createGame);
  const { status, difficulty } = state;

  const select = useCallback((selected: Difficulty) => {
    dispatch({
      type: "select",
      difficulty: selected,
      first: randomPiece(),
      next: randomPiece(),
    });
  }, []);
  const down = useCallback(
    () => dispatch({ type: "down", following: randomPiece() }),
    [],
  );
  const left = useCallback(() => dispatch({ type: "left" }), []);
  const right = useCallback(() => dispatch({ type: "right" }), []);
  const turn = useCallback(() => dispatch({ type: "rotate" }), []);
  const restart = useCallback(() => dispatch({ type: "restart" }), []);

  useEffect(() => {
    if (status !== "playing") return;
    const timer = setInterval(down, DIFFICULTIES[difficulty].interval);
    return () => clearInterval(timer);
  }, [status, difficulty, down]);

  useEffect(() => {
    const actions: Record<string, () => void> = {
      a: left,
      d: right,
      w: turn,
      s: down,
      r: restart,
    };
    const handleKeyUp = (event: KeyboardEvent) => {
      if (event.ctrlKey || event.metaKey || event.altKey) return;
      actions[event.key.toLowerCase()]?.();
    };
    document.addEventListener("keyup", handleKeyUp);
    return () => document.removeEventListener("keyup", handleKeyUp);
  }, [left, right, turn, down, restart]);

  return { state, select, down, left, right, turn, restart };
};

export default useTetris;
