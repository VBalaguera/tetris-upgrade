import "./Gamepad.css";
import { PAD_GROUPS } from "../../data/padGroups";
import type { Controls } from "../../hooks/useTetris";
import PadButton from "./PadButton";

type GamepadProps = {
  controls: Controls;
};

const Gamepad = ({ controls }: GamepadProps) => (
  <div className="pad">
    {Object.entries(PAD_GROUPS).map(([group, buttons]) => (
      <div key={group} className={`pad-${group}`}>
        {buttons.map(({ control, ...button }) => (
          <PadButton
            key={button.name}
            {...button}
            control={controls[control]}
          />
        ))}
      </div>
    ))}
  </div>
);

export default Gamepad;
