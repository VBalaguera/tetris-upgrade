import type { Control } from "../../hooks/useKeyBindings";
import usePadButton from "../../hooks/usePadButton";

type PadButtonProps = {
  name: string;
  label: string;
  text?: string;
  control: Control;
};

const PadButton = ({ name, label, text, control }: PadButtonProps) => {
  const { isPressed, handlers } = usePadButton(control);

  return (
    <button
      type="button"
      className={`pad-button pad-button--${name}`}
      aria-label={label}
      data-pressed={isPressed || undefined}
      {...handlers}
    >
      {text}
    </button>
  );
};

export default PadButton;
