import { useEffect, useMemo, useReducer } from "react";
import { createTetris, getCurrentSkin, tetrisReducer } from "../game/debug";
import { createGame } from "../game/engine";
import { getInterval, getLevel } from "../game/levels";
import {
  createActions,
  createControls,
  createDebugActions,
  createKeyBindings,
  DROP_KEY,
} from "./controls";
import createRepeater from "./createRepeater";
import useInterval from "./useInterval";
import useKeyBindings from "./useKeyBindings";
import useRepeaterRelease from "./useRepeaterRelease";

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
      const keyBindings = createKeyBindings(controls, actions, debugActions);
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

  useRepeaterRelease(repeater, isPlaying);

  return {
    game,
    debug,
    level,
    skin: getCurrentSkin(state),
    actions,
    debugActions,
    controls,
  };
};

export default useTetris;
