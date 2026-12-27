import type { Controls } from "../hooks/useTetris";

type PadButtonSpec = {
  name: string;
  label: string;
  text?: string;
  control: keyof Controls;
};

export const PAD_GROUPS: Record<string, readonly PadButtonSpec[]> = {
  cross: [
    { name: "up", label: "Drop", control: "drop" },
    { name: "left", label: "Left", control: "left" },
    { name: "right", label: "Right", control: "right" },
    { name: "down", label: "Down", control: "down" },
  ],
  system: [
    {
      name: "select",
      label: "Select difficulty",
      text: "SELECT",
      control: "select",
    },
    { name: "start", label: "Start or pause", text: "START", control: "start" },
  ],
  actions: [
    { name: "b", label: "Hold", text: "B", control: "hold" },
    { name: "a", label: "Rotate", text: "A", control: "rotate" },
  ],
};
