export const REPEAT_DELAY = 200;
export const REPEAT_INTERVAL = 50;

type Press = {
  id: string;
  action: () => void;
  startedAt: number;
};

const createRepeater = () => {
  let held: Press[] = [];
  let timer: ReturnType<typeof setTimeout> | undefined;

  const repeatAfter = (delay: number) => {
    clearTimeout(timer);
    timer = setTimeout(() => {
      repeatAfter(REPEAT_INTERVAL);
      held.at(-1)?.action();
    }, delay);
  };

  const keepOnly = (isKept: (press: Press) => boolean) => {
    const previous = held.at(-1);
    held = held.filter(isKept);
    const active = held.at(-1);
    if (!active) clearTimeout(timer);
    else if (active !== previous) {
      const waited = Date.now() - active.startedAt;
      repeatAfter(Math.max(REPEAT_INTERVAL, REPEAT_DELAY - waited));
    }
  };

  const press = (id: string, action: () => void) => {
    const current: Press = { id, action, startedAt: Date.now() };
    held.push(current);
    repeatAfter(REPEAT_DELAY);
    action();
    return () => keepOnly((other) => other !== current);
  };

  const cancel = (id: string) => keepOnly((other) => other.id !== id);

  const cancelAll = () => keepOnly(() => false);

  return { press, cancel, cancelAll };
};

export type Repeater = ReturnType<typeof createRepeater>;

export default createRepeater;
