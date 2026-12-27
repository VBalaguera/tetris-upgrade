import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import createRepeater, {
  REPEAT_DELAY,
  REPEAT_INTERVAL,
} from "./createRepeater";

describe("repeater", () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it("acts at once and repeats only after the delay", () => {
    const action = vi.fn();
    createRepeater().press("left", action);
    expect(action).toHaveBeenCalledTimes(1);
    vi.advanceTimersByTime(REPEAT_DELAY - 1);
    expect(action).toHaveBeenCalledTimes(1);
    vi.advanceTimersByTime(1 + REPEAT_INTERVAL * 3);
    expect(action).toHaveBeenCalledTimes(5);
  });

  it("stops on release", () => {
    const action = vi.fn();
    const release = createRepeater().press("left", action);
    release();
    vi.advanceTimersByTime(1000);
    expect(action).toHaveBeenCalledTimes(1);
  });

  it("follows the last control and ignores the release of the previous", () => {
    const left = vi.fn();
    const right = vi.fn();
    const repeater = createRepeater();
    const releaseLeft = repeater.press("left", left);
    repeater.press("right", right);
    releaseLeft();
    vi.advanceTimersByTime(REPEAT_DELAY);
    expect(left).toHaveBeenCalledTimes(1);
    expect(right).toHaveBeenCalledTimes(2);
  });

  it("resumes the control still held when the last one is released", () => {
    const left = vi.fn();
    const repeater = createRepeater();
    const releaseLeft = repeater.press("left", left);
    const releaseDown = repeater.press("down", vi.fn());
    vi.advanceTimersByTime(REPEAT_DELAY - 1);
    releaseDown();
    expect(left).toHaveBeenCalledTimes(1);
    vi.advanceTimersByTime(REPEAT_INTERVAL * 2);
    expect(left).toHaveBeenCalledTimes(3);
    releaseLeft();
    vi.advanceTimersByTime(1000);
    expect(left).toHaveBeenCalledTimes(3);
  });

  it("keeps the initial delay of a control that is resumed early", () => {
    const left = vi.fn();
    const repeater = createRepeater();
    repeater.press("left", left);
    vi.advanceTimersByTime(50);
    const releaseDown = repeater.press("down", vi.fn());
    vi.advanceTimersByTime(40);
    releaseDown();
    vi.advanceTimersByTime(REPEAT_DELAY - 91);
    expect(left).toHaveBeenCalledTimes(1);
    vi.advanceTimersByTime(1);
    expect(left).toHaveBeenCalledTimes(2);
  });

  it("repeats until every input holding the control is released", () => {
    const left = vi.fn();
    const repeater = createRepeater();
    const releaseFirst = repeater.press("left", left);
    const releaseSecond = repeater.press("left", left);
    releaseFirst();
    vi.advanceTimersByTime(REPEAT_DELAY);
    expect(left).toHaveBeenCalledTimes(3);
    releaseSecond();
    vi.advanceTimersByTime(1000);
    expect(left).toHaveBeenCalledTimes(3);
  });

  it("ignores the release of a cancelled press", () => {
    const down = vi.fn();
    const repeater = createRepeater();
    const releaseFirst = repeater.press("down", down);
    repeater.cancel("down");
    vi.advanceTimersByTime(1000);
    expect(down).toHaveBeenCalledTimes(1);
    repeater.press("down", down);
    releaseFirst();
    vi.advanceTimersByTime(REPEAT_DELAY);
    expect(down).toHaveBeenCalledTimes(3);
  });

  it("cancels every held control at once", () => {
    const left = vi.fn();
    const repeater = createRepeater();
    repeater.press("left", left);
    const releaseDown = repeater.press("down", vi.fn());
    repeater.cancelAll();
    releaseDown();
    vi.advanceTimersByTime(1000);
    expect(left).toHaveBeenCalledTimes(1);
  });

  it("stops when the action itself cancels the control", () => {
    const repeater = createRepeater();
    const action = vi.fn(() => repeater.cancel("down"));
    repeater.press("down", action);
    vi.advanceTimersByTime(1000);
    expect(action).toHaveBeenCalledTimes(1);
  });
});
