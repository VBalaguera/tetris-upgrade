import { useEffect } from "react";

export type KeyBindings = Record<string, () => void>;

const hasModifier = (event: KeyboardEvent): boolean =>
  event.ctrlKey || event.metaKey || event.altKey;

const isOnButton = ({ target }: KeyboardEvent): boolean =>
  target instanceof Element && target.closest("button") !== null;

const useKeyBindings = (
  bindings: KeyBindings,
  capturedKey: string | null = null,
  buttonsKeepKey = false,
) => {
  useEffect(() => {
    const capture = (event: KeyboardEvent) => {
      if (event.key !== capturedKey) return;
      if (buttonsKeepKey && isOnButton(event)) return;
      event.preventDefault();
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (hasModifier(event)) return;
      capture(event);
      if (!event.repeat) bindings[event.key.toLowerCase()]?.();
    };
    const handleKeyUp = (event: KeyboardEvent) => {
      if (!hasModifier(event)) capture(event);
    };
    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("keyup", handleKeyUp);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("keyup", handleKeyUp);
    };
  }, [bindings, capturedKey, buttonsKeepKey]);
};

export default useKeyBindings;
