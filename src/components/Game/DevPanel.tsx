import type { DebugSettings } from "../../game/debug";
import { SKIN_DETAILS, type Skin } from "../../game/skins";
import type { DebugActions } from "../../hooks/controls";
import DevStepper from "./DevStepper";
import PiecePicker from "./PiecePicker";

export type DevPanelProps = {
  debug: DebugSettings;
  level: number;
  skin: Skin;
  canChangeLevel: boolean;
  actions: DebugActions;
};

const DevPanel = ({
  debug,
  level,
  skin,
  canChangeLevel,
  actions,
}: DevPanelProps) => (
  <div className="dev" onMouseDown={(event) => event.preventDefault()}>
    <PiecePicker selected={debug.piece} select={actions.setPiece} />
    <div className="dev__line">
      <DevStepper
        name="level"
        symbols={["-", "+"]}
        step={actions.stepLevel}
        isPreviousDisabled={!canChangeLevel || level === 1}
        isNextDisabled={!canChangeLevel}
      >
        Level {level}
      </DevStepper>
      <DevStepper
        name="style"
        symbols={["<", ">"]}
        step={actions.stepSkin}
        className="dev-step dev-step--skin"
      >
        {SKIN_DETAILS[skin].label}
      </DevStepper>
      <button
        type="button"
        aria-pressed={debug.hasGravity}
        onClick={actions.toggleGravity}
      >
        Gravity: {debug.hasGravity ? "on" : "off"}
      </button>
    </div>
  </div>
);

export default DevPanel;
