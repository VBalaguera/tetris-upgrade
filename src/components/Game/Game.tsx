import { lazy, Suspense } from "react";
import "./Game.css";
import { isStarted } from "../../game/engine";
import { getSkinStep } from "../../game/skins";
import useGameFocus from "../../hooks/useGameFocus";
import useTetris from "../../hooks/useTetris";
import GameHeader from "./GameHeader";
import GameMenu from "./GameMenu";
import Gamepad from "./Gamepad";
import GamePanels from "./GamePanels";
import GameStage from "./GameStage";
import KeyLegend from "./KeyLegend";
import VersionSign from "./VersionSign";

import.meta.glob("./skins/*.css", { eager: true });

const DevTools = import.meta.env.DEV_TOOLS ? lazy(() => import("./DevTools")) : null;

const Game = () => {
  const { game, debug, level, skin, actions, debugActions, controls } =
    useTetris();
  const section = useGameFocus(game.status);

  return (
    <section
      ref={section}
      className="game"
      id="game"
      data-skin={skin}
      data-step={getSkinStep(level)}
    >
      <GameHeader score={game.score} level={level} rows={game.rows} />
      <GameMenu
        difficulty={game.difficulty}
        select={actions.select}
        restart={actions.restart}
      />
      <VersionSign skin={skin} />
      <GameStage game={game} />
      <GamePanels next={game.next} held={game.held} canHold={game.canHold} />
      <KeyLegend />
      <Gamepad controls={controls} />
      {DevTools && (
        <Suspense>
          <DevTools
            debug={debug}
            level={level}
            skin={skin}
            canChangeLevel={isStarted(game.status)}
            actions={debugActions}
          />
        </Suspense>
      )}
    </section>
  );
};

export default Game;
