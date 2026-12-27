import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type MouseEvent,
  type PointerEvent,
} from "react";
import { hasModifier, type Control, type Release } from "./useKeyBindings";

const ENTER = "Enter";

const usePadButton = (control: Control) => {
  const [isPressed, setIsPressed] = useState(false);
  const releases = useRef(new Map<number | string, Release | void>());

  const press = (source: number | string) => {
    releases.current.set(source, control());
    setIsPressed(true);
  };

  const release = (source: number | string) => {
    releases.current.get(source)?.();
    releases.current.delete(source);
    setIsPressed(releases.current.size > 0);
  };

  const releaseAll = useCallback(() => {
    releases.current.forEach((releaseSource) => releaseSource?.());
    releases.current.clear();
    setIsPressed(false);
  }, []);

  useEffect(() => {
    window.addEventListener("blur", releaseAll);
    document.addEventListener("visibilitychange", releaseAll);
    return () => {
      window.removeEventListener("blur", releaseAll);
      document.removeEventListener("visibilitychange", releaseAll);
      releaseAll();
    };
  }, [releaseAll]);

  const handlePointerDown = (event: PointerEvent<HTMLButtonElement>) => {
    if (event.button !== 0) return;
    if (event.isPrimary) releaseAll();
    event.currentTarget.setPointerCapture(event.pointerId);
    press(event.pointerId);
  };

  const handlePointerEnd = (event: PointerEvent) => release(event.pointerId);

  const handleKeyDown = (event: KeyboardEvent) => {
    if (event.key !== ENTER || hasModifier(event)) {
      release(ENTER);
      return;
    }
    event.preventDefault();
    if (!event.repeat) press(ENTER);
  };

  const handleClick = (event: MouseEvent) => {
    if (event.detail === 0) control()?.();
  };

  return {
    isPressed,
    handlers: {
      onPointerDown: handlePointerDown,
      onPointerUp: handlePointerEnd,
      onPointerCancel: handlePointerEnd,
      onLostPointerCapture: handlePointerEnd,
      onMouseDown: (event: MouseEvent) => event.preventDefault(),
      onContextMenu: (event: MouseEvent) => event.preventDefault(),
      onKeyDown: handleKeyDown,
      onKeyUp: (event: KeyboardEvent) => {
        if (event.key === ENTER) release(ENTER);
      },
      onBlur: () => release(ENTER),
      onClick: handleClick,
    },
  };
};

export default usePadButton;
