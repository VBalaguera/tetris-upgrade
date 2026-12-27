import type { MouseEvent } from "react";
import {
  DIFFICULTIES,
  DIFFICULTY_NAMES,
  type Difficulty,
} from "../../game/difficulties";
import type { GameActions } from "../../hooks/useTetris";

type GameMenuProps = Pick<GameActions, "select" | "restart"> & {
  difficulty: Difficulty;
};

const releaseFocus = (event: MouseEvent<HTMLButtonElement>) => {
  if (event.detail > 0) event.currentTarget.blur();
};

const GameMenu = ({ difficulty, select, restart }: GameMenuProps) => (
  <div className="game-menu">
    {DIFFICULTY_NAMES.map((name) => (
      <button
        key={name}
        type="button"
        aria-pressed={name === difficulty}
        onClick={(event) => {
          releaseFocus(event);
          select(name);
        }}
      >
        {DIFFICULTIES[name].label}
      </button>
    ))}
    <button
      type="button"
      onClick={(event) => {
        releaseFocus(event);
        restart();
      }}
    >
      Restart
    </button>
  </div>
);

export default GameMenu;
