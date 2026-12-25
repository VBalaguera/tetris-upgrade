import { useEffect } from "react";
import "./Game.css";
import { DIFFICULTIES, DIFFICULTY_NAMES } from "../../game/difficulties";
import { getVisibleBoard } from "../../game/engine";
import useTetris from "../../hooks/useTetris";
import CellGrid from "./CellGrid";
import NextPiece from "./NextPiece";

const Game = () => {
  const { state, select, down, left, right, turn, restart } = useTetris();
  const isOver = state.status === "over";

  useEffect(() => {
    if (isOver) window.alert("lol game over");
  }, [isOver]);

  return (
    <div>
      <section className="game" id="game">
        <div className="section9-score-difficulty">
          <h1>Now, play</h1>
          <h3>
            Score:
            <span className="score">{isOver ? "end" : state.score}</span>.
          </h3>
          <h5>
            This is an unfinished build. Basic controls are linked to specific
            keystroks on desktop. Touch controls are also available on mobile.
          </h5>
        </div>

        <div className="game_start">
          {DIFFICULTY_NAMES.map((name) => (
            <button key={name} type="button" onClick={() => select(name)}>
              {DIFFICULTIES[name].label}
            </button>
          ))}
          <button type="button" onClick={restart}>
            Restart: R
          </button>
        </div>

        <div className="container">
          <CellGrid className="grid" board={getVisibleBoard(state)} />
          <NextPiece type={state.next} />
        </div>

        <div className="controls">
          <div className="mobile-controls">
            <div className="mobile-controls-left-up">
              <button type="button" onClick={turn}>
                Rotate: W
              </button>
            </div>
            <div className="mobile-controls-left-down">
              <button type="button" onClick={left}>
                Left: A
              </button>
              <button type="button" onClick={right}>
                Right: D
              </button>
            </div>
            <div className="mobile-controls-up-right">
              <button type="button" onClick={down}>
                Down: S
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Game;
