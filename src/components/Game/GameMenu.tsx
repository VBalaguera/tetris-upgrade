import type { MouseEvent } from "react";
import {
  DIFFICULTIES,
  DIFFICULTY_NAMES,
  type Difficulty,
} from "../../game/difficulties";
import type { GameActions } from "../../hooks/useTetris";

type GameMenuProps = Pick<GameActions, "select" | "restart">;

const GameMenu = ({ select, restart }: GameMenuProps) => {
  const handleSelect = (
    event: MouseEvent<HTMLButtonElement>,
    difficulty: Difficulty,
  ) => {
    if (event.detail > 0) event.currentTarget.blur();
    select(difficulty);
  };

  return (
    <div className="game_start">
      {DIFFICULTY_NAMES.map((name) => (
        <button
          key={name}
          type="button"
          onClick={(event) => handleSelect(event, name)}
        >
          {DIFFICULTIES[name].label}
        </button>
      ))}
      <button type="button" onClick={restart}>
        Restart: R
      </button>
    </div>
  );
};

export default GameMenu;
