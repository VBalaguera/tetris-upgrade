import type { ReactNode } from "react";

type DevStepperProps = {
  name: string;
  symbols: readonly [previous: string, next: string];
  step: (delta: -1 | 1) => void;
  className?: string;
  isPreviousDisabled?: boolean;
  isNextDisabled?: boolean;
  children: ReactNode;
};

const DevStepper = ({
  name,
  symbols: [previous, next],
  step,
  className = "dev-step",
  isPreviousDisabled = false,
  isNextDisabled = false,
  children,
}: DevStepperProps) => (
  <div className={className}>
    <button
      type="button"
      aria-label={`Previous ${name}`}
      disabled={isPreviousDisabled}
      onClick={() => step(-1)}
    >
      {previous}
    </button>
    <span>{children}</span>
    <button
      type="button"
      aria-label={`Next ${name}`}
      disabled={isNextDisabled}
      onClick={() => step(1)}
    >
      {next}
    </button>
  </div>
);

export default DevStepper;
