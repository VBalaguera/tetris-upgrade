import { useEffect } from "react";
import "./Game.css";
import "./skins/elektronika.css";
import { getVisibleBoard } from "../../game/engine";
import { getSkin, SKINS } from "../../game/skins";
import useTetris from "../../hooks/useTetris";
import CellGrid from "./CellGrid";
import GameHeader from "./GameHeader";
import GameMenu from "./GameMenu";
import PiecePanel from "./PiecePanel";
import TouchControls from "./TouchControls";

const Game = () => {
  const { state, level, actions } = useTetris();
  const isOver = state.status === "over";

  useEffect(() => {
    if (!isOver) return;
    if (document.activeElement instanceof HTMLElement) {
      document.activeElement.blur();
    }
    window.alert("lol game over");
  }, [isOver]);

  return (
    <section className="game" id="game">
      <GameHeader
        score={state.score}
        level={level}
        rows={state.rows}
        isOver={isOver}
      />
      <GameMenu select={actions.select} restart={actions.restart} />
      <div className="container" data-skin={getSkin(level, SKINS)}>
        <div className="board">
          <CellGrid className="grid" board={getVisibleBoard(state)} />
        </div>
        <div className="panels">
          <PiecePanel label="Next" type={state.next} />
          <PiecePanel
            label="Hold"
            type={state.held}
            isDimmed={!state.canHold}
          />
        </div>
      </div>
      <TouchControls
        moveLeft={actions.moveLeft}
        moveRight={actions.moveRight}
        moveDown={actions.moveDown}
        rotate={actions.rotate}
        hold={actions.hold}
        hardDrop={actions.hardDrop}
      />
    </section>
  );
};

export default Game;
