import { useState } from "react";
import "./DevTools.css";
import DevPanel, { type DevPanelProps } from "./DevPanel";

const DevTools = (props: DevPanelProps) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        className="dev-toggle"
        aria-pressed={isOpen}
        onMouseDown={(event) => event.preventDefault()}
        onClick={() => setIsOpen(!isOpen)}
      >
        DEV
      </button>
      {isOpen && <DevPanel {...props} />}
    </>
  );
};

export default DevTools;
