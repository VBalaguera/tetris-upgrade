import type { KeyboardEvent } from "react";
import type { GameActions } from "../../hooks/useTetris";

type TouchControlsProps = Pick<
  GameActions,
  "moveLeft" | "moveRight" | "moveDown" | "rotate" | "hold" | "hardDrop"
>;

const ignoreHeldEnter = (event: KeyboardEvent) => {
  if (event.repeat && event.key === "Enter") event.preventDefault();
};

const TouchControls = ({
  moveLeft,
  moveRight,
  moveDown,
  rotate,
  hold,
  hardDrop,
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
    <div>
      <button type="button" onClick={hold}>
        Hold: E
      </button>
      <button type="button" onClick={moveDown}>
        Down: S
      </button>
      <button type="button" onClick={hardDrop} onKeyDown={ignoreHeldEnter}>
        Drop: Space
      </button>
    </div>
  </div>
);

export default TouchControls;
