import type { GameActions } from "../../hooks/useTetris";

type TouchControlsProps = Pick<
  GameActions,
  "moveLeft" | "moveRight" | "moveDown" | "rotate"
>;

const TouchControls = ({
  moveLeft,
  moveRight,
  moveDown,
  rotate,
}: TouchControlsProps) => (
  <div className="mobile-controls">
    <div>
      <button type="button" onClick={rotate}>
        Rotate: W
      </button>
    </div>
    <div>
      <button type="button" onClick={moveLeft}>
        Left: A
      </button>
      <button type="button" onClick={moveRight}>
        Right: D
      </button>
    </div>
    <div className="mobile-controls-up-right">
      <button type="button" onClick={moveDown}>
        Down: S
      </button>
    </div>
  </div>
);

export default TouchControls;
