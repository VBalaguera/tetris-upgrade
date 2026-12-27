import { useEffect } from "react";
import type { Repeater } from "./createRepeater";

const useRepeaterRelease = (repeater: Repeater, isPlaying: boolean) => {
  useEffect(() => {
    const handleContextMenu = (event: MouseEvent) => {
      if (!event.defaultPrevented) repeater.cancelAll();
    };
    window.addEventListener("blur", repeater.cancelAll);
    document.addEventListener("visibilitychange", repeater.cancelAll);
    document.addEventListener("contextmenu", handleContextMenu);
    return () => {
      window.removeEventListener("blur", repeater.cancelAll);
      document.removeEventListener("visibilitychange", repeater.cancelAll);
      document.removeEventListener("contextmenu", handleContextMenu);
      repeater.cancelAll();
    };
  }, [repeater, isPlaying]);
};

export default useRepeaterRelease;
