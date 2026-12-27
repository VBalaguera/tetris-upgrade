import { useEffect } from "react";

export type Release = () => void;
export type Control = () => Release | void;

export type KeyBindings = Record<string, Control>;

type Modifiers = Pick<KeyboardEvent, "ctrlKey" | "metaKey" | "altKey">;

export const hasModifier = (event: Modifiers): boolean =>
  event.ctrlKey || event.metaKey || event.altKey;

const isOnButton = ({ target }: KeyboardEvent): boolean =>
  target instanceof Element && target.closest("button") !== null;

const useKeyBindings = (
  bindings: KeyBindings,
  capturedKey: string | null = null,
  buttonsKeepKey = false,
) => {
  useEffect(() => {
    const held = new Map<string, Release | void>();
    const releaseHeld = () => {
      held.forEach((release) => release?.());
      held.clear();
    };
    const capture = (event: KeyboardEvent) => {
      if (event.key !== capturedKey) return;
      if (buttonsKeepKey && isOnButton(event)) return;
      event.preventDefault();
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (hasModifier(event)) {
        releaseHeld();
        return;
      }
      capture(event);
      const control = bindings[event.key.toLowerCase()];
      if (event.repeat || !control) return;
      held.set(event.code, control());
    };
    const handleKeyUp = (event: KeyboardEvent) => {
      held.get(event.code)?.();
      held.delete(event.code);
      if (!hasModifier(event)) capture(event);
    };
    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("keyup", handleKeyUp);
    return () => {
      releaseHeld();
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("keyup", handleKeyUp);
    };
  }, [bindings, capturedKey, buttonsKeepKey]);
};

export default useKeyBindings;
