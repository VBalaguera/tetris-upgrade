import { useEffect } from "react";

export type KeyBindings = Record<string, () => void>;

const useKeyBindings = (bindings: KeyBindings) => {
  useEffect(() => {
    const handleKeyUp = (event: KeyboardEvent) => {
      if (event.ctrlKey || event.metaKey || event.altKey) return;
      bindings[event.key.toLowerCase()]?.();
    };
    document.addEventListener("keyup", handleKeyUp);
    return () => document.removeEventListener("keyup", handleKeyUp);
  }, [bindings]);
};

export default useKeyBindings;
