import { lazy, Suspense, useEffect, useRef } from "react";
import "./Game.css";
import "./skins/elektronika.css";
import { getVisibleBoard } from "../../game/engine";
import { getSkin, SKINS } from "../../game/skins";
import useTetris from "../../hooks/useTetris";
import CellGrid from "./CellGrid";
import GameHeader from "./GameHeader";
import GameMenu from "./GameMenu";
import Gamepad from "./Gamepad";
import KeyLegend from "./KeyLegend";
import PiecePanel from "./PiecePanel";

const DevTools = import.meta.env.DEV ? lazy(() => import("./DevTools")) : null;

const Game = () => {
  const { game, debug, level, actions, debugActions, controls } = useTetris();
  const skin = getSkin(level, SKINS);
  const section = useRef<HTMLElement>(null);
  const isPlaying = game.status === "playing";
  const isOver = game.status === "over";

  useEffect(() => {
    if (isPlaying) section.current?.scrollIntoView({ block: "nearest" });
  }, [isPlaying]);

  useEffect(() => {
    if (isOver && document.activeElement instanceof HTMLElement) {
      document.activeElement.blur();
    }
  }, [isOver]);

  return (
    <section ref={section} className="game" id="game">
      <GameHeader score={game.score} level={level} rows={game.rows} />
      <GameMenu
        difficulty={game.difficulty}
        select={actions.select}
        restart={actions.restart}
      />
      <div className="stage" data-skin={skin}>
        <div className="board">
          <CellGrid className="grid" board={getVisibleBoard(game)} />
          {isOver && (
            <p className="board__message" role="status">
              Game over
            </p>
          )}
        </div>
      </div>
      <div className="panels" data-skin={skin}>
        <PiecePanel label="Next" type={game.next} />
        <PiecePanel label="Hold" type={game.held} isDimmed={!game.canHold} />
      </div>
      <KeyLegend />
      <Gamepad controls={controls} />
      {DevTools && (
        <Suspense>
          <DevTools
            debug={debug}
            level={level}
            canChangeLevel={
              game.status === "playing" || game.status === "paused"
            }
            actions={debugActions}
          />
        </Suspense>
      )}
    </section>
  );
};

export default Game;
