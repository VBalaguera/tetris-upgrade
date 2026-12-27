import { useEffect, useRef } from "react";
import type { GameStatus } from "../game/engine";

const useGameFocus = (status: GameStatus) => {
  const section = useRef<HTMLElement>(null);
  const isPlaying = status === "playing";
  const isOver = status === "over";

  useEffect(() => {
    if (isPlaying) section.current?.scrollIntoView({ block: "nearest" });
  }, [isPlaying]);

  useEffect(() => {
    if (isOver && document.activeElement instanceof HTMLElement) {
      document.activeElement.blur();
    }
  }, [isOver]);

  return section;
};

export default useGameFocus;
