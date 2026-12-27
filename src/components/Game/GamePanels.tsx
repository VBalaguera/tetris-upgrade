import type { GameState } from "../../game/engine";
import PiecePanel from "./PiecePanel";

type GamePanelsProps = Pick<GameState, "next" | "held" | "canHold">;

const GamePanels = ({ next, held, canHold }: GamePanelsProps) => (
  <div className="panels">
    <PiecePanel label="Next" type={next} />
    <PiecePanel label="Hold" type={held} isDimmed={!canHold} />
  </div>
);

export default GamePanels;
