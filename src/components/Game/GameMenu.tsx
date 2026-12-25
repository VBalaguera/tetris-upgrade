import { DIFFICULTIES, DIFFICULTY_NAMES } from "../../game/difficulties";
import type { GameActions } from "../../hooks/useTetris";

type GameMenuProps = Pick<GameActions, "select" | "restart">;

const GameMenu = ({ select, restart }: GameMenuProps) => (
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
);

export default GameMenu;
