import { useEffect } from "react";
import "./Game.css";
import { getVisibleBoard } from "../../game/engine";
import useTetris from "../../hooks/useTetris";
import CellGrid from "./CellGrid";
import GameHeader from "./GameHeader";
import GameMenu from "./GameMenu";
import NextPiece from "./NextPiece";
import TouchControls from "./TouchControls";

const Game = () => {
  const { state, actions } = useTetris();
  const isOver = state.status === "over";

  useEffect(() => {
    if (isOver) window.alert("lol game over");
  }, [isOver]);

  return (
    <section className="game" id="game">
      <GameHeader score={state.score} isOver={isOver} />
      <GameMenu select={actions.select} restart={actions.restart} />
      <div className="container">
        <CellGrid className="grid" board={getVisibleBoard(state)} />
        <NextPiece type={state.next} />
      </div>
      <TouchControls
        moveLeft={actions.moveLeft}
        moveRight={actions.moveRight}
        moveDown={actions.moveDown}
        rotate={actions.rotate}
      />
    </section>
  );
};

export default Game;
