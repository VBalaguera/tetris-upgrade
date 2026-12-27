import { useState } from "react";
import "./DevTools.css";
import type { DebugSettings } from "../../game/debug";
import { PIECE_TYPES } from "../../game/pieces";
import type { DebugActions } from "../../hooks/useTetris";
import PieceIcon from "./PieceIcon";

type DevToolsProps = {
  debug: DebugSettings;
  level: number;
  canChangeLevel: boolean;
  actions: DebugActions;
};

const DevTools = ({
  debug,
  level,
  canChangeLevel,
  actions,
}: DevToolsProps) => {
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
      {isOpen && (
        <div className="dev" onMouseDown={(event) => event.preventDefault()}>
          <p className="dev__title">Next piece</p>
          <div className="dev__pieces">
            <button
              type="button"
              aria-pressed={debug.piece === null}
              onClick={() => actions.setPiece(null)}
            >
              Rand
            </button>
            {PIECE_TYPES.map((type) => (
              <button
                key={type}
                type="button"
                aria-label={type}
                aria-pressed={debug.piece === type}
                onClick={() => actions.setPiece(type)}
              >
                <PieceIcon type={type} />
              </button>
            ))}
          </div>
          <div className="dev__line">
            <div className="dev-step">
              <button
                type="button"
                aria-label="Previous level"
                disabled={!canChangeLevel || level === 1}
                onClick={() => actions.stepLevel(-1)}
              >
                -
              </button>
              <span>Level {level}</span>
              <button
                type="button"
                aria-label="Next level"
                disabled={!canChangeLevel}
                onClick={() => actions.stepLevel(1)}
              >
                +
              </button>
            </div>
            <button
              type="button"
              aria-pressed={debug.hasGravity}
              onClick={actions.toggleGravity}
            >
              Gravity: {debug.hasGravity ? "on" : "off"}
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default DevTools;
