import {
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

  const handlePointerDown = (event: PointerEvent<HTMLButtonElement>) => {
    if (event.button !== 0) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    press(event.pointerId);
  };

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
      onLostPointerCapture: (event: PointerEvent) => release(event.pointerId),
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
