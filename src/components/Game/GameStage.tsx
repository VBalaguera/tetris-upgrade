import { getVisibleBoard, type GameState } from "../../game/engine";
import CellGrid from "./CellGrid";

type GameStageProps = {
  game: GameState;
};

const GameStage = ({ game }: GameStageProps) => (
  <div className="stage">
    <div className="board">
      <div className="board__frame" />
      <CellGrid className="grid" board={getVisibleBoard(game)} />
      {game.status === "over" && (
        <p className="board__message" role="status">
          Game over
        </p>
      )}
    </div>
  </div>
);

export default GameStage;
